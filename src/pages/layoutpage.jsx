import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { socialLinks } from "../data/social";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/service", label: "Services" },
  { to: "/aboutme", label: "About Me" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contactme", label: "Contact" },
];

const LayoutPage = () => {
  const { pathname } = useLocation();
  const [openMenuPath, setOpenMenuPath] = useState(null);
  const isOpen = openMenuPath === pathname;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="bg-zinc-950 text-white flex flex-col min-h-screen">
      {/* ══════════════════ NAVBAR ══════════════════ */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 flex items-center justify-center shadow-lg shadow-violet-500/25 group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-bold tracking-tight">SEyha</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mt-0.5">
                Developer
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full px-2 py-1.5"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-white/10 text-white shadow-sm"
                      : "text-zinc-400 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Hire Me — Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/contactme"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-white text-zinc-950 font-semibold rounded-full text-sm hover:bg-zinc-100 active:scale-95 transition-all shadow-lg shadow-white/10"
            >
              Hire Me
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setOpenMenuPath(isOpen ? null : pathname)}
            className="md:hidden text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-white/10 bg-zinc-950/95 backdrop-blur-xl py-6 px-6">
            <div className="flex flex-col gap-2 text-base font-medium">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setOpenMenuPath(null)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-2xl transition-colors ${
                      isActive
                        ? "bg-violet-500/15 text-white border border-violet-500/30"
                        : "text-zinc-400 hover:text-white hover:bg-white/5"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contactme"
                onClick={() => setOpenMenuPath(null)}
                className="mt-3 inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-zinc-950 font-semibold rounded-full text-sm active:scale-95 transition-all"
              >
                Hire Me
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ══════════════════ PAGE CONTENT ══════════════════ */}
      <main className="flex-1 pt-[73px]">
        <Outlet />
      </main>

      {/* ══════════════════ FOOTER ══════════════════ */}
      <footer className="border-t border-white/10 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-12 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-5 space-y-5">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 flex items-center justify-center shadow-md shadow-violet-500/20">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="text-xl font-bold tracking-tight">SEyha</span>
              </Link>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
                Final year Software Development student at Norton University, Cambodia.
                Building clean, responsive web and mobile experiences.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-zinc-300 hover:text-white hover:border-violet-500/40 hover:bg-violet-500/10 transition-all"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {s.label}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-5">
                Navigation
              </p>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-zinc-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-5">
                Get In Touch
              </p>
              <ul className="space-y-3.5 text-sm text-zinc-400">
                <li>
                  <a
                    href="mailto:hounseyha1054@gmail.com"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-violet-400 shrink-0" />
                    hounseyha1054@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+855016903850"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-violet-400 shrink-0" />
                    +855 016 903 850
                  </a>
                </li>
                <li className="inline-flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-violet-400 shrink-0" />
                  Phnom Penh, Cambodia
                </li>
                <li className="pt-2">
                  <Link
                    to="/contactme"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xs font-semibold rounded-full hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-violet-600/20"
                  >
                    Send a Message
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} SEyha. All rights reserved.</p>
            <p className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open for Internship &amp; Freelance
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LayoutPage;
