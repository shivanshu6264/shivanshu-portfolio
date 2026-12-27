import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, github } from "@/lib/projects";
import Artwork from "@/components/Artwork";
import { GitIcon } from "@/components/Icons";
import { Reveal } from "@/components/Motion";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function findProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await findProject(props);
  const url = "/projects/" + p.slug;
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: {
      title: p.name + " | Shivanshu Tiwari",
      description: p.summary,
      url,
    },
  };
}
export default async function ProjectPage(props: Props) {
  const p = await findProject(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap case">
      <Link prefetch={false} className="text-link" href="/#projects">
        <ArrowLeft size={17} /> All projects
      </Link>
      <div className="overview">
        <div>
          <div className="category">{p.category}</div>
          <h1>
            {p.name}
            <span>.</span>
          </h1>
          <p>{p.summary}</p>
          <a className="btn primary" href={github + "/" + p.repo}>
            <GitIcon /> View on GitHub <ArrowUpRight size={16} />
          </a>
        </div>
        <Artwork slug={p.slug} />
      </div>
      <div className="pair">
        <div>
          <h2>Problem</h2>
          <p>{p.problem}</p>
        </div>
        <div>
          <h2>Solution</h2>
          <p>{p.solution}</p>
        </div>
      </div>
      <h2>Key features</h2>
      <Reveal className="cards">
        {p.features.map(([feature, detail]) => (
          <div key={feature} className="panel">
            <h3>{feature}</h3>
            <p>{detail}</p>
          </div>
        ))}
      </Reveal>
      <h2>Architecture</h2>
      <figure className="panel">
        <ol className="architecture" aria-label="Data flow">
          {p.flow.map(([step, detail], i) => (
            <li key={step}>
              <strong>{step}</strong>
              {detail}
              {i !== p.flow.length - 1 && <ArrowRight size={17} />}
            </li>
          ))}
        </ol>
        <figcaption>{p.note}</figcaption>
      </figure>
      <h2>Tech stack</h2>
      <ul className="tags">
        {p.stack.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <footer>
        <Link prefetch={false} className="text-link" href="/#projects">
          <ArrowLeft size={16} /> All projects
        </Link>
        <Link className="text-link" href={"/projects/" + next.slug}>
          Next · {next.name} <ArrowRight size={16} />
        </Link>
      </footer>
    </article>
  );
}
