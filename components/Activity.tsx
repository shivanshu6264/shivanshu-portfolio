import { GitCommitHorizontal, ArrowUpRight } from "lucide-react";
import { github } from "@/lib/projects";
import { getActivity } from "@/lib/activity";
import { GitIcon } from "./Icons";

const formatDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

export default async function Activity() {
  const updates = await getActivity();
  if (!updates.length) return null;
  return (
    <section className="wrap section" aria-labelledby="activity-title">
      <div className="heading">
        <h2 id="activity-title">
          <GitIcon />
          GitHub activity
        </h2>
        <a className="text-link" href={github}>
          Profile <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="panel updates">
        {updates.map(({ id, repo, href, date, title }) => (
          <a key={id} href={href}>
            <GitCommitHorizontal size={21} />
            <strong>{repo}</strong>
            <span>{title}</span>
            <time dateTime={date}>{formatDate.format(new Date(date))}</time>
            <ArrowUpRight size={17} />
          </a>
        ))}
      </div>
    </section>
  );
}
