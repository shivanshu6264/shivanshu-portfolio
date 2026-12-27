type PublicEvent = {
  id?: string;
  public?: boolean;
  type?: string;
  created_at?: string;
  repo?: { name?: string };
  payload?: {
    head?: string;
    action?: string;
    number?: number;
    ref_type?: string;
  };
};

function toUpdate(event: PublicEvent) {
  const name = event?.repo?.name;
  const payload = event?.payload;
  if (
    event?.public !== true ||
    !event.id ||
    !event.created_at ||
    !Number.isFinite(Date.parse(event.created_at)) ||
    !name ||
    !/^[\w-]+\/[\w.-]+$/.test(name) ||
    !payload
  )
    return null;

  const repo = name.split("/")[1];
  const url = "https://github.com/" + name;
  const base = { id: event.id, repo, date: event.created_at };
  // Build links from public identifiers. Do not display arbitrary commit text.
  if (
    event.type === "PushEvent" &&
    payload.head &&
    /^[a-f0-9]{40}$/.test(payload.head)
  ) {
    return {
      ...base,
      href: url + "/commit/" + payload.head,
      title: "Pushed changes · " + payload.head.slice(0, 7),
    };
  }
  if (
    event.type === "PullRequestEvent" &&
    payload.number &&
    Number.isInteger(payload.number) &&
    ["opened", "reopened", "closed"].includes(payload.action ?? "")
  ) {
    const action =
      payload.action === "opened"
        ? "Opened"
        : payload.action === "reopened"
          ? "Reopened"
          : "Closed";
    return {
      ...base,
      href: url + "/pull/" + payload.number,
      title: action + " pull request #" + payload.number,
    };
  }
  if (
    event.type === "CreateEvent" &&
    ["branch", "tag", "repository"].includes(payload.ref_type ?? "")
  ) {
    return { ...base, href: url, title: "Created a " + payload.ref_type };
  }
  return null;
}

export async function getActivity() {
  try {
    const response = await fetch(
      "https://api.github.com/users/shivanshu6264/events/public?per_page=30",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "shivanshu-portfolio",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) return [];
    const events: unknown = await response.json();
    if (!Array.isArray(events)) return [];
    return events
      .map(toUpdate)
      .filter((item) => item !== null)
      .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
      .slice(0, 3);
  } catch {
    return [];
  }
}
