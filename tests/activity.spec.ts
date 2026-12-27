import { test, expect } from "@playwright/test";
import { getActivity } from "../lib/activity";

const originalFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test("feed requests hourly revalidation and returns the latest public entries", async () => {
  const event = {
    type: "PushEvent",
    public: true,
    repo: { name: "example/test" },
    payload: { head: "a".repeat(40) },
  };
  const events = [1, 3, 2, 4].map((id) => ({
    ...event,
    id: String(id),
    created_at: "2026-01-0" + id + "T00:00:00Z",
  }));
  let request: RequestInit | undefined;
  globalThis.fetch = async (_, options) => {
    request = options;
    return Response.json([
      ...events,
      { ...events[3], id: "5", public: false },
      null,
      {},
    ]);
  };
  const updates = await getActivity();
  expect(request?.next?.revalidate).toBe(3600);
  expect(updates.map((event) => event.id)).toEqual(["4", "3", "2"]);
  expect(updates[0].href).toBe(
    "https://github.com/example/test/commit/" + "a".repeat(40),
  );
});

test("unavailable, invalid and empty GitHub responses yield no activity", async () => {
  for (const response of [
    new Response(null, { status: 403 }),
    new Response("invalid"),
    Response.json({}),
    Response.json([]),
  ]) {
    globalThis.fetch = async () => response;
    expect(await getActivity()).toEqual([]);
  }
  globalThis.fetch = async () => {
    throw new Error("Offline");
  };
  expect(await getActivity()).toEqual([]);
});
