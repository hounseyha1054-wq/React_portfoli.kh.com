// pages/Home.jsx
import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Layers,
  MapPin,
  Palette,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";
import { socialLinks } from "../data/social";
import profileImg from "../assets/admin.jpg";
import { projects } from "../data/projects";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Fast, responsive websites and web apps built with React, Vue, and modern Tailwind CSS.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Clean, accessible interfaces crafted with visual hierarchy and attention to every detail.",
  },
  {
    icon: Smartphone,
    title: "Mobile App",
    desc: "Cross-platform Android & iOS applications engineered smoothly with Flutter and Dart.",
  },
];

const skillGroups = [
  {
    icon: Code2,
    label: "Languages",
    skills: ["C", "C++", "Dart", "JavaScript", "TypeScript", "Python", "PHP"],
  },
  {
    icon: Layers,
    label: "Web & Frameworks",
    skills: ["HTML5", "CSS3", "React.js", "Next.js", "Vue.js", "Tailwind CSS", "Node.js", "Express.js", "Laravel"],
  },
  {
    icon: Smartphone,
    label: "Mobile & API",
    skills: ["Flutter (Android & iOS)", "REST API Integration"],
  },
  {
    icon: Database,
    label: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "MS SQL Server", "Oracle", "MS Access"],
  },
  {
    icon: Wrench,
    label: "Dev Tools & AI",
    skills: ["Git & GitHub", "Postman", "VS Code", "Android Studio", "Generative AI"],
  },
  {
    icon: Cpu,
    label: "Soft Skills & Office",
    skills: [
      "Project Management",
      "Teamwork",
      "Leadership",
      "Communication",
      "Critical Thinking",
      "MS Office Suite",
    ],
  },
];

const featuredProjects = projects.filter((p) => p.featured);

function Home() {
  useEffect(() => {
    AOS.init({ duration: 850, once: true, easing: "ease-out-cubic", offset: 60 });
  }, []);

  return (
    <div className="bg-zinc-950 text-white overflow-hidden">
      {/* ══════════════════ HERO ══════════════════ */}
      <section className="min-h-[calc(100vh-73px)] flex items-center relative overflow-hidden bg-grid-pattern">
        {/* Ambient background glows */}
        <div className="absolute -top-40 -left-40 w-[560px] h-[560px] bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] bg-fuchsia-600/12 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 w-full relative">
          <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">
            {/* ── Left ── */}
            <div className="space-y-7">
              <div
                data-aos="fade-up"
                data-aos-delay="80"
                className="inline-flex items-center gap-2.5 bg-white/[0.04] backdrop-blur-md px-4 py-2 rounded-full border border-white/10"
              >
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-xs sm:text-sm font-medium text-zinc-300">
                  Available for Internship
                </span>
              </div>

              <h1
                data-aos="fade-up"
                data-aos-delay="150"
                className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.06] tracking-tight"
              >
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  SEyha
                </span>
              </h1>

              <p
                data-aos="fade-up"
                data-aos-delay="220"
                className="text-lg sm:text-xl text-zinc-400 font-normal max-w-lg leading-relaxed"
              >
                Creative Full-Stack &amp; Mobile Developer crafting modern,
                user-centered digital experiences for web and mobile.
              </p>

              <div
                data-aos="fade-up"
                data-aos-delay="290"
                className="flex flex-wrap gap-4 pt-1"
              >
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-zinc-950 font-semibold rounded-full hover:bg-zinc-100 transition-all active:scale-95 text-sm sm:text-base shadow-lg shadow-white/10"
                >
                  View My Work
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://www.canva.com/design/DAHLffEaN_k/78TUUStPioLtDbfO1ctN4Q/edit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/15 bg-white/[0.02] hover:border-white/40 hover:bg-white/[0.06] font-semibold rounded-full transition-all text-sm sm:text-base"
                >
                  <Download className="w-4 h-4 text-violet-400" />
                  Download CV
                </a>
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="360"
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-zinc-400 hover:text-white hover:border-violet-500/40 hover:bg-violet-500/10 transition-all font-medium"
                    >
                      <Icon className="w-4 h-4" />
                      {s.label}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* ── Right: Photo ── */}
            <div
              data-aos="fade-left"
              data-aos-delay="200"
              className="relative flex justify-center md:justify-end"
            >
              <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
                {/* Ambient glow */}
                <div className="absolute -inset-4 bg-gradient-to-br from-violet-500/25 via-fuchsia-500/20 to-pink-500/20 rounded-[2rem] blur-2xl" />

                <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/15 bg-zinc-900 shadow-2xl">
                  <img
                    src={profileImg}
                    alt="SEyha portrait"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
                </div>

                {/* Floating card — top right */}
                <div
                  data-aos="fade-up"
                  data-aos-delay="450"
                  className="absolute -top-4 right-0 sm:-right-6 bg-zinc-900/90 backdrop-blur-xl border border-white/15 rounded-2xl px-4 py-3 shadow-2xl"
                >
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                    Status
                  </p>
                  <p className="font-semibold text-sm mt-0.5 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Seeking Internship
                  </p>
                </div>

                {/* Floating card — bottom left */}
                <div
                  data-aos="fade-up"
                  data-aos-delay="550"
                  className="absolute -bottom-4 left-0 sm:-left-6 bg-zinc-900/90 backdrop-blur-xl border border-white/15 rounded-2xl px-5 py-3.5 shadow-2xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 border border-violet-500/30 flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-violet-400" />
                    </div>
                    <div>
                      <p className="text-[11px] text-zinc-400">Projects Built</p>
                      <p className="font-bold text-lg leading-none mt-0.5">
                        {projects.length}+
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <span className="text-[10px] tracking-[0.22em] uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </section>

      {/* ══════════════════ ABOUT SNIPPET ══════════════════ */}
      <section id="about" className="py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5" data-aos="fade-right">
              <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">
                Who I Am
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
                About Me
              </h2>
              <div className="h-1 w-16 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full mb-6" />
              <div className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300">
                  <GraduationCap className="w-3.5 h-3.5 text-violet-400" />
                  Norton University
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300">
                  <MapPin className="w-3.5 h-3.5 text-fuchsia-400" />
                  Phnom Penh, Cambodia
                </span>
              </div>
            </div>

            <div
              className="md:col-span-7 space-y-5 text-zinc-300 text-lg leading-relaxed"
              data-aos="fade-left"
              data-aos-delay="120"
            >
              <p>
                I&apos;m a final year Software Development student at Norton
                University, Cambodia. I&apos;m passionate about building full-stack
                web and mobile apps that are both beautiful and functional.
              </p>
              <p className="text-zinc-400">
                My goal is to become a professional web developer and eventually
                lead my own tech product. I turn ideas into elegant digital
                solutions that deliver real user value.
              </p>
              <Link
                to="/aboutme"
                className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 font-medium transition-colors pt-1"
              >
                More about me
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ FEATURED WORK ══════════════════ */}
      <section className="py-24 border-t border-white/10 bg-zinc-900/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div data-aos="fade-up">
              <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">
                Selected Projects
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Featured Work
              </h2>
            </div>
            <Link
              to="/portfolio"
              data-aos="fade-up"
              className="inline-flex items-center gap-2 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors"
            >
              View all {projects.length} projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {featuredProjects.map((project, index) => (
              <div
                key={project.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group bg-zinc-950 rounded-3xl overflow-hidden border border-white/10 hover:border-violet-500/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden shrink-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-zinc-950/85 backdrop-blur-sm border border-white/10 rounded-full text-xs font-medium text-violet-300">
                    {project.category}
                  </span>
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-violet-400 transition-colors">
                    {project.title}
                  </h3>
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
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ SERVICES ══════════════════ */}
      <section className="py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p
              data-aos="fade-up"
              className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3"
            >
              What I Do
            </p>
            <h2
              data-aos="fade-up"
              data-aos-delay="80"
              className="text-4xl md:text-5xl font-bold tracking-tight"
            >
              What I Offer
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  data-aos="fade-up"
                  data-aos-delay={80 + i * 100}
                  className="group bg-zinc-900/70 border border-white/10 rounded-3xl p-8 md:p-9 hover:border-violet-500/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 border border-violet-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-violet-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10" data-aos="fade-up">
            <Link
              to="/service"
              className="inline-flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 font-medium transition-colors"
            >
              See all services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════ SKILLS BENTO ══════════════════ */}
      <section className="py-24 border-t border-white/10 bg-zinc-900/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p
              data-aos="fade-up"
              className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3"
            >
              My Stack
            </p>
            <h2
              data-aos="fade-up"
              data-aos-delay="80"
              className="text-4xl md:text-5xl font-bold tracking-tight"
            >
              Skills &amp; Technologies
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group, gi) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.label}
                  data-aos="fade-up"
                  data-aos-delay={gi * 60}
                  className="bg-zinc-950 border border-white/10 rounded-3xl p-7 hover:border-violet-500/35 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-violet-400" />
                    </div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-200">
                      {group.label}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-white/[0.04] border border-white/10 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-violet-500/50 hover:text-white transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════ CTA ══════════════════ */}
      <section className="py-24 border-t border-white/10 px-6">
        <div
          className="max-w-5xl mx-auto rounded-[2rem] border border-white/15 bg-gradient-to-br from-violet-950/40 via-zinc-900 to-fuchsia-950/30 p-10 sm:p-16 text-center relative overflow-hidden"
          data-aos="fade-up"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-4">
            Open to Work
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-5 leading-tight">
            Let&apos;s create something amazing together
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg mb-9 max-w-xl mx-auto">
            I&apos;m currently open for internships, freelance projects, and
            creative collaborations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contactme"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-zinc-950 font-semibold text-sm sm:text-base rounded-full hover:bg-zinc-100 active:scale-95 transition-all shadow-lg shadow-white/10"
            >
              Hire Me Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 hover:border-white/50 font-semibold text-sm sm:text-base rounded-full transition-all"
            >
              See My Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
