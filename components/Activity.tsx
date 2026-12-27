import { GitCommitHorizontal, ArrowUpRight } from "lucide-react";
import { github } from "@/lib/projects";
import { GitIcon } from "./Icons";

// Public milestones, pinned to the reviewed commits so the page needs no token.
const updates = [
  [
    "GoldMate-AI",
    "d55f409",
    "26 Dec 2026",
    "Documented the simulation and its limits",
  ],
  [
    "ragscope",
    "b36ca0e",
    "24 Dec 2026",
    "Compared retrieval with four passages and two",
  ],
  [
    "careerlens-ai",
    "b322e40",
    "31 Oct 2026",
    "Added automated tests and coverage",
  ],
];
export default function Activity() {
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
        {updates.map(([repo, hash, date, title]) => (
          <a key={repo} href={github + "/" + repo + "/commit/" + hash}>
            <GitCommitHorizontal size={21} />
            <strong>{repo}</strong>
            <span>{title}</span>
            <time>{date}</time>
            <ArrowUpRight size={17} />
          </a>
        ))}
      </div>
    </section>
  );
}
