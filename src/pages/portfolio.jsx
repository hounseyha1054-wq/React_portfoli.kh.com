// pages/Portfolio.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowRight, ArrowUpRight, FolderGit2, ExternalLink } from "lucide-react";
import { projectCategories, projects } from "../data/projects";

function Portfolio() {
  const [active, setActive] = useState("All");

  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: "ease-out-cubic", offset: 60 });
  }, []);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  const countFor = (cat) =>
    cat === "All"
      ? projects.length
      : projects.filter((p) => p.category === cat).length;

  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      {/* ── HEADER ── */}
      <section className="pt-20 pb-14 px-6 relative overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-violet-600/12 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative" data-aos="fade-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">
            My Work
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-5">
            My Portfolio
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
            Selected web, mobile, and backend projects I&apos;ve built. Each one
            solved a real problem and sharpened my craft.
          </p>
        </div>
      </section>

      {/* ── FILTER TABS ── */}
      <div className="max-w-7xl mx-auto px-6 pb-12" data-aos="fade-up">
        <div className="flex flex-wrap justify-center gap-2.5">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all border ${
                active === cat
                  ? "bg-violet-600 border-violet-600 text-white shadow-lg shadow-violet-600/25"
                  : "bg-white/[0.02] border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  active === cat
                    ? "bg-white/20 text-white"
                    : "bg-white/5 text-zinc-500"
                }`}
              >
                {countFor(cat)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── GRID ── */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group bg-zinc-900/80 rounded-3xl overflow-hidden border border-white/10 hover:border-violet-500/45 hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden shrink-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/15 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-zinc-950/85 backdrop-blur-sm border border-white/10 rounded-full text-xs font-medium text-violet-300">
                    {project.category}
                  </span>
                </div>

                {/* Desktop hover CTA */}
                <div className="hidden md:flex absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  {project.liveDemo ? (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 bg-violet-600 text-white font-semibold rounded-2xl text-sm hover:bg-violet-500 active:scale-95 transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  ) : (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 bg-white text-zinc-950 font-semibold rounded-2xl text-sm hover:bg-zinc-100 active:scale-95 transition-all"
                    >
                      <FolderGit2 className="w-4 h-4" />
                      View on GitHub
                    </a>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="p-7 flex flex-col flex-1">
                <h2 className="text-lg font-semibold mb-2 group-hover:text-violet-400 transition-colors">
                  {project.title}
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed flex-1 mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-white/5 text-zinc-300 border border-white/10 px-3 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10">
                  {project.liveDemo ? (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors"
                    >
                      Live Demo
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-violet-400 transition-colors"
                    >
                      View on GitHub
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24 text-zinc-500 text-lg">
            No projects in this category yet.
          </div>
        )}
      </div>

      {/* ── CTA ── */}
      <div className="border-t border-white/10 py-20 px-6">
        <div
          className="max-w-5xl mx-auto rounded-[2rem] border border-white/15 bg-gradient-to-br from-violet-950/35 via-zinc-900 to-fuchsia-950/25 p-10 sm:p-16 text-center"
          data-aos="fade-up"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">
            Next Step
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-5">
            Have a project in mind?
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg mb-9 max-w-xl mx-auto">
            Let&apos;s work together and build something clean, fast, and impactful.
          </p>
          <Link
            to="/contactme"
            className="inline-flex items-center gap-2 px-9 py-4 bg-white text-zinc-950 font-semibold rounded-full hover:bg-zinc-100 active:scale-95 transition-all shadow-lg shadow-white/10"
          >
            Let&apos;s Talk
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
