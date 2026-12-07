import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Code2,
  Database,
  Palette,
  Server,
  Smartphone,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Build modern, responsive, and fast websites using React.js, Vue.js, and Tailwind CSS.",
    tags: ["React.js", "Next.js", "Vue.js", "Tailwind CSS", "HTML5 / CSS3"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Design clean, user-friendly interfaces with strong visual hierarchy and smooth usability.",
    tags: ["Figma", "Wireframing", "Prototyping"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Develop cross-platform mobile apps for Android and iOS using Flutter and Dart.",
    tags: ["Flutter", "Dart", "Android", "iOS"],
  },
  {
    icon: Server,
    title: "Backend Development",
    desc: "Build secure and scalable backend systems and REST APIs using Node.js, Express, and Laravel.",
    tags: ["Node.js", "TypeScript", "Express.js", "Laravel", "PHP", "REST API"],
  },
  {
    icon: Database,
    title: "Database Design",
    desc: "Design and manage reliable schemas for web and mobile apps across SQL and NoSQL databases.",
    tags: ["PostgreSQL", "MySQL", "MongoDB", "MS SQL Server", "Oracle"],
  },
  {
    icon: Bot,
    title: "AI-Assisted Development",
    desc: "Leverage modern AI tools and generative AI workflows to accelerate delivery and build smarter apps.",
    tags: ["AI Tools", "Generative AI", "Python"],
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discover & Plan",
    desc: "Clarify goals, user flows, and visual structure before writing a single line of code.",
  },
  {
    step: "02",
    title: "Design & Build",
    desc: "Craft clean responsive UI components paired with structured APIs and databases.",
  },
  {
    step: "03",
    title: "Test & Deliver",
    desc: "Verify edge cases, responsiveness, and performance across desktop and mobile devices.",
  },
];

function Service() {
  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      {/* ── HEADER ── */}
      <section className="pt-20 pb-14 px-6 relative overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[360px] bg-violet-600/12 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto text-center relative" data-aos="fade-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">
            What I Do
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-5">
            My Services
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg max-w-xl mx-auto">
            From frontend interfaces to mobile apps and backend APIs — here&apos;s
            how I can help bring your idea to life.
          </p>
        </div>
      </section>

      {/* ── CARDS ── */}
      <section className="pb-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                data-aos="fade-up"
                data-aos-delay={index * 80}
                className="group bg-zinc-900/75 border border-white/10 p-8 rounded-3xl hover:border-violet-500/45 hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 border border-violet-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-violet-400" />
                </div>
                <h2 className="text-xl font-semibold mb-3">{service.title}</h2>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-1">
                  {service.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-white/5 text-zinc-300 px-3 py-1 rounded-full border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-20 px-6 border-t border-white/10 bg-zinc-900/35">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12" data-aos="fade-up">
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-2">
              Workflow
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">How I Work</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {processSteps.map((item, i) => (
              <div
                key={item.step}
                data-aos="fade-up"
                data-aos-delay={i * 90}
                className="bg-zinc-950 border border-white/10 rounded-3xl p-8"
              >
                <span className="text-xs font-bold tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/25 px-3 py-1 rounded-full">
                  STEP {item.step}
                </span>
                <h3 className="text-xl font-semibold mt-5 mb-2.5">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 border-t border-white/10">
        <div
          className="max-w-4xl mx-auto rounded-[2rem] border border-white/15 bg-gradient-to-br from-violet-950/35 via-zinc-900 to-fuchsia-950/25 p-10 sm:p-14 text-center"
          data-aos="fade-up"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Interested in working together?
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg mb-8 max-w-lg mx-auto">
            Reach out to discuss your project, internship opportunity, or team
            collaboration.
          </p>
          <Link
            to="/contactme"
            className="inline-flex items-center gap-2 px-9 py-4 bg-white text-zinc-950 font-semibold rounded-full hover:bg-zinc-100 active:scale-95 transition-all shadow-lg shadow-white/10"
          >
            Let&apos;s Talk
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Service;
