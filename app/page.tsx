import Link from "next/link";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  Mail,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
  BadgeCheck,
  Database,
  Server,
  Braces,
  BrainCircuit,
  Library,
  Wrench,
} from "lucide-react";
import { GitIcon, LinkedIcon } from "@/components/Icons";
import Knot from "@/components/Knot";
import { Magnetic, Reveal } from "@/components/Motion";
import Activity from "@/components/Activity";
import Artwork from "@/components/Artwork";
import { projects, github, email, linkedin } from "@/lib/projects";

export const metadata = { alternates: { canonical: "/" } };
// Retry the feed on the next hourly regeneration even if the first fetch failed.
export const revalidate = 3600;
const skills = [
  [Braces, "Programming Languages", "Python, SQL"],
  [
    BrainCircuit,
    "Generative AI",
    "LLMs, Prompt Engineering, RAG, Embeddings, Semantic Search, LLM Evaluation, LLM-as-Judge, Tracing",
  ],
  [
    Library,
    "AI Frameworks & Libraries",
    "Google GenAI SDK, LangChain, Scikit-learn, FAISS",
  ],
  [Server, "Backend Development", "FastAPI, REST APIs, Pydantic, PDF Parsing"],
  [Database, "Databases", "PostgreSQL, SQLite"],
  [Wrench, "Tools", "Git, GitHub, Docker, VS Code"],
] as const;
const social = [
  ["GitHub", github, GitIcon],
  ["LinkedIn", linkedin, LinkedIcon],
  ["Email Shivanshu", "mailto:" + email, Mail],
] as const;
export default function Home() {
  return (
    <>
      <section id="home" className="hero">
        <div className="wrap stage">
          <div className="intro">
            <div className="status">
              <span>Open to work</span>
              <span>
                <MapPin size={15} /> Bengaluru, India
              </span>
            </div>
            <h1>
              Shivanshu Tiwari<span>.</span>
            </h1>
            <p className="role">
              Python <span>/</span> Gen AI Developer
            </p>
            <p className="summary">
              I build Python APIs and AI tools that match résumés to jobs and
              check whether AI answers hold up against their sources.
            </p>
            <div className="actions">
              <Magnetic>
                <a href="#projects" className="btn primary">
                  View projects <ArrowDown size={18} />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  className="btn"
                  href="/resume.pdf"
                  download="ShivanshuAIResumeIMP.pdf"
                >
                  <Download size={18} /> Résumé
                </a>
              </Magnetic>
            </div>
            <div className="social">
              {social.map(([label, href, Icon]) => (
                <a href={href} key={label} aria-label={label} title={label}>
                  <Icon size={21} />
                </a>
              ))}
            </div>
          </div>
          <Knot />
        </div>
      </section>
      <section className="wrap projects" id="projects">
        <div className="heading">
          <h2>
            Featured projects<span>.</span>
          </h2>
          <a href={github} className="text-link">
            View GitHub <ArrowUpRight size={17} />
          </a>
        </div>
        <Reveal className="cards">
          {projects.map((p) => (
            <Magnetic key={p.slug} tilt>
              <Link className="panel project" href={"/projects/" + p.slug}>
                <Artwork slug={p.slug} />
                <div className="details">
                  <h3>
                    {p.name}
                    <ArrowUpRight size={21} />
                  </h3>
                  <p>{p.summary}</p>
                  <ul className="tags">
                    {p.stack.slice(0, 3).map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </Link>
            </Magnetic>
          ))}
        </Reveal>
      </section>
      <section className="wrap section" id="about">
        <h2>
          About me<span>.</span>
        </h2>
        <Reveal className="bento">
          <article className="panel bio">
            <p>
              I graduated from Technocrats Institute of Technology &amp; Science
              in Bhopal with a B.Tech in Computer Science and Engineering (AI
              &amp; ML).
            </p>
            <p>
              I like working on the parts of an AI application that people can
              check for themselves. In CareerLens, that means showing the résumé
              evidence behind a match. In RAGScope, it means tracing an answer
              back to the passages the model saw.
            </p>
          </article>
          <article className="panel">
            <h3>
              <BriefcaseBusiness />
              Experience
            </h3>
            <strong>Python Full Stack Development Intern</strong>
            <p>TAP Academy · Bengaluru, India</p>
            <p>July 2026 – December 2026</p>
            <p>
              I developed backend features and REST APIs using Python and
              FastAPI. I built responsive interfaces with React, Next.js and
              Tailwind CSS and applied full-stack development concepts in
              hands-on assignments and projects.
            </p>
          </article>
          <article className="panel education">
            <h3>
              <GraduationCap />
              Education
            </h3>
            <ul>
              <li>
                <strong>
                  B.Tech in Computer Science and Engineering (AI &amp; ML)
                </strong>
                <p>Technocrats Institute of Technology &amp; Science, Bhopal</p>
                <p>2022 – 2026 · 74.1%</p>
              </li>
              <li>
                <strong>Higher Secondary School (Class XII), MP Board</strong>
                <p>Government Higher Secondary School, Khatkhari, Rewa</p>
                <p>2021 – 2022 · 85%</p>
              </li>
              <li>
                <strong>Secondary School (Class X), MP Board</strong>
                <p>Mahatma Gandhi Higher Secondary School, Patehara, Rewa</p>
                <p>2019 – 2020 · 70%</p>
              </li>
            </ul>
          </article>
          <article className="panel">
            <h3>
              <BadgeCheck />
              Certification
            </h3>
            <strong>Microsoft Certified: Azure Fundamentals (AZ-900)</strong>
            <a
              className="text-link"
              href="https://www.credly.com/badges/8fdcb694-e8a1-42c4-9904-7ab31e8ced29"
            >
              Verify on Credly <ArrowUpRight size={16} />
            </a>
          </article>
        </Reveal>
      </section>
      <section className="wrap section" id="skills">
        <h2>
          Skills<span>.</span>
        </h2>
        <Reveal className="skills">
          {skills.map(([Icon, title, items]) => (
            <article className="panel" key={title}>
              <h3>
                <Icon />
                {title}
              </h3>
              <p>{items}</p>
            </article>
          ))}
        </Reveal>
      </section>
      <Activity />
      <section className="wrap section" id="contact">
        <Reveal className="panel contact">
          <h2>
            Get in touch<span>.</span>
          </h2>
          <p>I’m open to Python, backend and generative AI roles.</p>
          <div className="actions">
            <Magnetic>
              <a className="btn primary" href={"mailto:" + email}>
                <Mail size={18} />
                {email}
              </a>
            </Magnetic>
            <a className="text-link" href={linkedin}>
              <LinkedIcon />
              LinkedIn
            </a>
            <a className="text-link" href={github}>
              <GitIcon />
              GitHub
            </a>
          </div>
        </Reveal>
      </section>
      <footer className="wrap">
        <span>Shivanshu Tiwari</span>
        <a className="text-link" href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
