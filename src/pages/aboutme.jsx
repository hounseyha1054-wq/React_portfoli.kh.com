import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, Download, GraduationCap, MapPin } from "lucide-react";
import profileImg from "../assets/admin.jpg";
import { projects } from "../data/projects";

const skillCategories = [
  {
    label: "Languages",
    skills: ["C", "C++", "Dart", "JavaScript", "TypeScript", "Python", "PHP"],
  },
  {
    label: "Web & Frameworks",
    skills: ["HTML5", "CSS3", "React.js", "Vue.js", "Tailwind CSS", "Node.js", "Express.js", "Laravel"],
  },
  {
    label: "Mobile & API",
    skills: ["Flutter (Android & iOS)", "REST API Integration"],
  },
  {
    label: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "MS SQL Server", "Oracle", "MS Access"],
  },
  {
    label: "Dev Tools",
    skills: ["Git & GitHub", "Postman", "VS Code", "Android Studio"],
  },
  {
    label: "AI & Tech",
    skills: ["AI Tools & Generative AI", "AI-Assisted Development"],
  },
];

const stats = [
  { value: `${projects.length}+`, label: "Projects Built" },
  { value: "2+", label: "Happy Clients" },
  { value: "3+", label: "Years Learning" },
  { value: "100%", label: "Commitment" },
];

const highlights = [
  {
    icon: GraduationCap,
    eyebrow: "Education",
    title: "Norton University, Cambodia",
    desc: "Final year B.Sc. student majoring in Software Development — building full-stack web applications and cross-platform mobile apps.",
  },
  {
    icon: Briefcase,
    eyebrow: "Career Goal",
    title: "Seeking Software Internship",
    desc: "Ready to contribute to real-world engineering teams, sharpen production skills, and eventually lead my own tech product.",
  },
];

function AboutMe() {
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: "ease-out-cubic" });
  }, []);

  const visibleSkills =
    activeTab === "All"
      ? skillCategories.flatMap((c) => c.skills)
      : skillCategories.find((c) => c.label === activeTab)?.skills ?? [];

  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      {/* ── HERO ── */}
      <section className="pt-20 pb-20 px-6 relative overflow-hidden">
        <div className="absolute -top-24 right-0 w-[460px] h-[460px] bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-14 lg:gap-16 items-center">
            {/* Photo */}
            <div data-aos="fade-right" className="relative flex justify-center">
              <div className="relative w-72 h-72 md:w-96 md:h-96">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 blur-2xl opacity-30 scale-110" />
                <img
                  src={profileImg}
                  alt="SEyha"
                  className="relative w-full h-full object-cover rounded-full border-4 border-white/10 shadow-2xl"
                />
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-zinc-900/95 backdrop-blur-md border border-white/15 rounded-full px-5 py-2 flex items-center gap-2 shadow-xl">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-zinc-200">
                    Open to Internship
                  </span>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="space-y-6" data-aos="fade-left" data-aos-delay="120">
              <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
                About Me
              </p>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  SEyha
                </span>
              </h1>
              <p className="text-zinc-300 leading-relaxed text-lg">
                I&apos;m a final year Software Development student at Norton
                University, Cambodia. I love building modern, full-stack web
                and mobile applications that are both beautiful and functional.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                My goal is to become a professional web developer and eventually
                lead my own tech product. I turn ideas into elegant digital
                solutions that deliver real user value.
              </p>

              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <MapPin className="w-4 h-4 text-violet-400" />
                <span>Phnom Penh, Cambodia</span>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/contactme"
                  className="inline-flex items-center gap-2 px-7 py-3 bg-white text-zinc-950 font-semibold rounded-full hover:bg-zinc-100 active:scale-95 transition-all"
                >
                  Contact Me
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://www.canva.com/design/DAHLffEaN_k/78TUUStPioLtDbfO1ctN4Q/edit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3 border border-white/20 hover:border-white/50 font-semibold rounded-full transition-all"
                >
                  <Download className="w-4 h-4 text-violet-400" />
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-14 border-y border-white/10" data-aos="fade-up">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-zinc-900/70 border border-white/10 rounded-2xl py-8 px-4 hover:border-violet-500/35 transition-all"
              >
                <p className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-zinc-400 mt-2 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION & FOCUS ── */}
      <section className="py-20 px-6 border-b border-white/10 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12" data-aos="fade-up">
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-2">
              Background
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Education &amp; Focus
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={idx * 100}
                  className="bg-zinc-950 border border-white/10 rounded-3xl p-8 hover:border-violet-500/35 transition-all"
                >
                  <div className="w-11 h-11 rounded-2xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-violet-400" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-1.5">
                    {item.eyebrow}
                  </p>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="py-20 px-6" data-aos="fade-up">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-2 text-center">
            What I Know
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
            Technical Skills
          </h2>

          {/* Tab Bar */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {["All", ...skillCategories.map((c) => c.label)].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveTab(label)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all border ${
                  activeTab === label
                    ? "bg-violet-600 border-violet-600 text-white shadow-lg shadow-violet-600/25"
                    : "border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Skills Pills */}
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {visibleSkills.map((skill) => (
              <span
                key={skill}
                className="px-5 py-2.5 bg-zinc-900/80 border border-white/10 rounded-full text-sm font-medium text-zinc-200 hover:border-violet-500/50 hover:bg-violet-500/10 transition-all"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutMe;
