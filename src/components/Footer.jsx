import React from "react";
import { GitCommit, Globe, Mail, Heart } from "lucide-react";
import { personal } from "../mock";

const quick = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#cv", label: "CV" },
  { href: "#contact", label: "Contact" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-white/5 bg-[#080c14]">
      <div className="container-custom py-14">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 grid place-items-center text-emerald-400 mono text-sm font-semibold">M</span>
              <span className="display text-lg font-semibold">Mudita<span className="text-emerald-400">.</span></span>
            </div>
            <p className="mt-4 text-slate-400 text-sm max-w-sm">
              Full Stack Developer crafting reliable, polished web products on MERN & Laravel.
            </p>
          </div>

          <div>
            <div className="mono text-[11px] uppercase tracking-wider text-slate-500">Quick Links</div>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {quick.map((q) => (
                <li key={q.href}>
                  <a href={q.href} className="text-slate-300 text-sm hover:text-emerald-400 transition-colors">
                    {q.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mono text-[11px] uppercase tracking-wider text-slate-500">Connect</div>
            <div className="mt-4 flex items-center gap-3">
              <a href={personal.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="w-10 h-10 rounded-lg border border-white/10 grid place-items-center text-slate-300 hover:text-emerald-400 hover:border-emerald-400/40 transition-colors">
                <GitCommit size={16} />
              </a>
              <a href={personal.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-lg border border-white/10 grid place-items-center text-slate-300 hover:text-emerald-400 hover:border-emerald-400/40 transition-colors">
                <Globe size={16} />
              </a>
              <a href={personal.socials.email} aria-label="Email" className="w-10 h-10 rounded-lg border border-white/10 grid place-items-center text-slate-300 hover:text-emerald-400 hover:border-emerald-400/40 transition-colors">
                <Mail size={16} />
              </a>
            </div>
            <p className="mt-5 text-slate-500 text-xs">{personal.email}</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3">
          <span className="mono text-[12px] text-slate-500">
            © {new Date().getFullYear()} Mudita. All rights reserved.
          </span>
          <span className="mono text-[12px] text-slate-500 flex items-center gap-1.5">
            Built with <Heart size={12} className="text-emerald-400" /> · React, Tailwind,
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;