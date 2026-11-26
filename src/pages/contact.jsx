import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon } from "../components/SocialIcons";
import { socialLinks } from "../data/social";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hounseyha1054@gmail.com",
    href: "mailto:hounseyha1054@gmail.com",
    copyable: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+855 016 903 850",
    href: "tel:+855016903850",
    copyable: true,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Phnom Penh, Cambodia",
    href: null,
    copyable: false,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/hounseyha1054-wq",
    href: "https://github.com/hounseyha1054-wq",
    copyable: false,
  },
];

function ContactMe() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedLabel, setCopiedLabel] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: "ease-out-cubic" });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(""), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("https://formspree.io/f/mrpeqyzd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSent(true);
      } else {
        setError("Something went wrong sending your message. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      {/* ── HEADER ── */}
      <section className="pt-20 pb-14 px-6 text-center relative overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[660px] h-[340px] bg-violet-600/12 rounded-full blur-3xl pointer-events-none" />
        <div className="relative" data-aos="fade-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">
            Get In Touch
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-4">
            Let&apos;s Work Together
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg max-w-xl mx-auto">
            Have an internship opportunity, project in mind, or just want to say
            hi? My inbox is always open.
          </p>
        </div>
      </section>

      {/* ── MAIN GRID ── */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8">
          {/* ── LEFT: Contact Info ── */}
          <div className="md:col-span-2 space-y-6" data-aos="fade-right">
            <div className="bg-zinc-900/80 border border-white/10 rounded-3xl p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Contact Details</h2>
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available
                </span>
              </div>

              {contactInfo.map((item) => {
                const Icon = item.icon;
                const isCopied = copiedLabel === item.label;
                return (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-violet-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-zinc-500 uppercase tracking-widest mb-0.5">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={
                              item.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="text-sm font-medium text-zinc-200 hover:text-violet-400 transition-colors break-all"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-zinc-200">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>

                    {item.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.label, item.value)}
                        title={`Copy ${item.label}`}
                        aria-label={`Copy ${item.label}`}
                        className="p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:border-violet-500/40 transition-all shrink-0"
                      >
                        {isCopied ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="bg-zinc-900/80 border border-white/10 rounded-3xl p-8">
              <h2 className="text-xl font-semibold mb-5">Follow Me</h2>
              <div className="grid grid-cols-3 gap-3">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center gap-2 py-3.5 px-2 rounded-2xl bg-white/[0.04] border border-white/10 text-xs font-medium text-zinc-300 hover:text-white hover:bg-violet-600/15 hover:border-violet-500/45 transition-all"
                    >
                      <Icon className="w-4 h-4 text-violet-400" />
                      {s.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── RIGHT: Form ── */}
          <div
            className="md:col-span-3"
            data-aos="fade-left"
            data-aos-delay="120"
          >
            <div className="bg-zinc-900/80 border border-white/10 rounded-3xl p-8 md:p-10">
              <h2 className="text-xl font-semibold mb-8">Send a Message</h2>

              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold">Message Sent!</h3>
                  <p className="text-zinc-400 max-w-sm">
                    Thanks for reaching out. I&apos;ll get back to you as soon
                    as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-4 px-6 py-2.5 border border-white/20 rounded-full text-sm hover:border-white/50 transition-all"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-sm text-rose-300"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs text-zinc-400 uppercase tracking-widest mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-violet-500 focus:bg-violet-500/5 transition-all text-sm placeholder:text-zinc-600"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs text-zinc-400 uppercase tracking-widest mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-violet-500 focus:bg-violet-500/5 transition-all text-sm placeholder:text-zinc-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs text-zinc-400 uppercase tracking-widest mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      required
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-violet-500 focus:bg-violet-500/5 transition-all text-sm placeholder:text-zinc-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs text-zinc-400 uppercase tracking-widest mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows="6"
                      placeholder="Tell me about your project or opportunity..."
                      required
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-violet-500 focus:bg-violet-500/5 transition-all text-sm placeholder:text-zinc-600 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 rounded-xl font-semibold transition-all active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg shadow-violet-600/20"
                  >
                    {loading ? (
                      <>
                        <svg
                          className="animate-spin w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v8z"
                          />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactMe;
