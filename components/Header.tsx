"use client";
import {
  ArrowUpRight,
  CornerDownLeft,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { projects } from "@/lib/projects";
import { Mark } from "./Icons";

const sections = ["Home", "Projects", "About", "Skills", "Contact"].map(
  (name) => ({ name, href: "/#" + name.toLowerCase() }),
);
const commands = [
  ...sections,
  ...projects.map((p) => ({ name: p.name, href: "/projects/" + p.slug })),
  { name: "Download résumé", href: "/resume.pdf" },
];
function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
export default function Header() {
  const path = usePathname();
  const [active, setActive] = useState("Home");
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const results = commands.filter((c) =>
    normalize(c.name).includes(normalize(query.trim())),
  );
  function open() {
    setMenu(false);
    setQuery("");
    setSelected(0);
    dialog.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
      if (event.key === "Escape" && menu) {
        setMenu(false);
        toggle.current?.focus();
      }
    };
    const hide = (e: Event) => {
      if (e.target instanceof Element && !e.target.closest("header"))
        setMenu(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", hide);
    document.addEventListener("focusin", hide);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", hide);
      document.removeEventListener("focusin", hide);
    };
  }, [menu]);
  useEffect(() => {
    const scroll = () => {
      const current = sections
        .filter((s) => {
          const el = document.getElementById(s.name.toLowerCase());
          return el && el.getBoundingClientRect().top <= innerHeight * 0.31;
        })
        .at(-1);
      setActive(
        path !== "/"
          ? path.startsWith("/projects/")
            ? "Projects"
            : ""
          : innerHeight + scrollY >= document.documentElement.scrollHeight - 3
            ? "Contact"
            : (current?.name ?? "Home"),
      );
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, [path]);
  useEffect(() => {
    const media = matchMedia(
      "(pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    const move = (e: PointerEvent) => {
      if (glow.current && media.matches)
        glow.current.style.transform =
          "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div ref={glow} aria-hidden="true" className="glow" />
      <header>
        <div className="wrap bar">
          <Link
            href="/#home"
            className="mark"
            aria-label="Shivanshu Tiwari home"
            onClick={() => setMenu(false)}
          >
            <Mark />
          </Link>
          <nav id="navigation" aria-label="Main" className={menu ? "open" : ""}>
            {sections.map((s) => (
              <Link
                key={s.name}
                href={s.href}
                onClick={() => setMenu(false)}
                aria-current={active === s.name ? "location" : undefined}
              >
                {s.name}
              </Link>
            ))}
          </nav>
          <div className="controls">
            <button
              type="button"
              className="shortcut"
              aria-label="Ctrl K command palette"
              aria-keyshortcuts="Control+k Meta+k"
              aria-haspopup="dialog"
              onClick={open}
            >
              <Search size={16} />
              <kbd>Ctrl K</kbd>
            </button>
            <button
              type="button"
              aria-label="Toggle light and dark theme"
              className="theme"
              onClick={() => {
                const root = document.documentElement;
                root.dataset.theme =
                  root.dataset.theme === "light" ? "dark" : "light";
                try {
                  localStorage.setItem("theme", root.dataset.theme);
                } catch {}
              }}
            >
              <Sun size={20} />
              <Moon size={20} />
            </button>
            <button
              ref={toggle}
              type="button"
              className="menu"
              aria-expanded={menu}
              aria-controls="navigation"
              aria-label={menu ? "Close navigation" : "Open navigation"}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      </header>
      <dialog
        ref={dialog}
        aria-label="Command palette"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="palette">
          <div className="search">
            <Search size={21} />
            <input
              ref={input}
              role="combobox"
              aria-autocomplete="list"
              aria-expanded="true"
              aria-controls="commands"
              aria-activedescendant={
                results.length ? "item-" + selected : undefined
              }
              placeholder="Search pages and projects…"
              aria-label="Search pages and projects"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelected(0);
              }}
              onKeyDown={(e) => {
                if (!results.length) return;
                if (e.key === "Enter") {
                  e.preventDefault();
                  document.getElementById("item-" + selected)?.click();
                }
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  const i =
                    (selected +
                      (e.key === "ArrowDown" ? 1 : -1) +
                      results.length) %
                    results.length;
                  setSelected(i);
                  document
                    .getElementById("item-" + i)
                    ?.scrollIntoView({ block: "nearest", behavior: "instant" });
                }
              }}
            />
            <button
              aria-label="Close palette"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <div id="commands" role="listbox" aria-label="Results">
            {results.map((c, i) => (
              <a
                role="option"
                tabIndex={-1}
                aria-selected={selected === i}
                key={c.href}
                id={"item-" + i}
                href={c.href}
                download={
                  c.href.endsWith(".pdf") ? "Shivanshu-Tiwari.pdf" : undefined
                }
                onPointerMove={() => setSelected(i)}
                onClick={() => dialog.current?.close()}
              >
                {c.name}
                {selected === i ? (
                  <CornerDownLeft size={16} />
                ) : (
                  <ArrowUpRight size={16} />
                )}
              </a>
            ))}
          </div>
          {!results.length && (
            <p role="status">No results. Try “projects” or “résumé”.</p>
          )}
        </div>
      </dialog>
    </>
  );
}
