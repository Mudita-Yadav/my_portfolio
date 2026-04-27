import React, { useEffect, useState } from "react";
import { ArrowRight, Briefcase, GitCommit, Globe, Mail, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { personal } from "../mock";

const TypedSubtitle = ({ phrases }) => {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[idx % phrases.length];
    const speed = deleting ? 40 : 75;
    const timer = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setIdx((i) => i + 1);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [text, deleting, idx, phrases]);

  return (
    <span className="caret mono text-emerald-300/90">{text}</span>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden">
      <div className="hero-bg">
        <div className="blob-3" />
      </div>
      <div className="grid-overlay" />

      <div className="container-custom relative z-10 pt-28 pb-16 md:pt-32 md:pb-20 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="kicker reveal">Portfolio · 2026</div>
            <h1 className="display reveal mt-5 text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.02]">
              Hi, I’m <span className="text-emerald-400">{personal.name}</span>.
              <br />
              I craft <span className="italic font-medium text-slate-200">scalable</span> web
              <br className="hidden sm:block" /> experiences, end-to-end.
            </h1>

            <p className="reveal mt-6 text-base md:text-lg text-slate-400 max-w-xl">
              {personal.tagline}
            </p>

            <div className="reveal mt-4 h-7 text-sm md:text-base">
              <TypedSubtitle phrases={personal.subtitles} />
            </div>

            <div className="reveal mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-semibold btn-glow px-5 w-full sm:w-auto"
              >
                <a href="#projects" className="flex items-center justify-center gap-2">
                  View Projects <ArrowRight size={18} />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                className="relative overflow-hidden bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:text-white px-4 sm:px-6 w-full sm:w-auto group transition-all duration-300"
                style={{
                  boxShadow: "0 0 20px -5px rgba(16,185,129,0.2), inset 0 0 10px -5px rgba(16,185,129,0.1)"
                }}
              >
                <a href="tel:8882358903" className="flex items-center justify-center gap-2 relative z-10">
                  <Briefcase size={18} className="group-hover:-rotate-12 transition-transform duration-300" />
                  <span className="font-semibold tracking-wide">Hire Me</span>
                </a>
              </Button>
            </div>

            <div className="reveal mt-10 flex items-center gap-5 text-slate-400">
              <a href={personal.socials.github} target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors" aria-label="GitHub"><GitCommit size={20} /></a>
              <a href={personal.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors" aria-label="LinkedIn"><Globe size={20} /></a>
              <a href={personal.socials.email} className="hover:text-emerald-400 transition-colors" aria-label="Email"><Mail size={20} /></a>
              <span className="h-4 w-px bg-slate-700" />
              <span className="mono text-xs text-slate-500">Based in {personal.location}</span>
            </div>
          </div>

          <div className="lg:col-span-5 reveal">
            <div className="glass rounded-2xl p-5 md:p-6 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="mono text-[11px] text-slate-500">~/mudita/portfolio.jsx</span>
              </div>
              <pre className="mono text-[12.5px] leading-6 mt-4 text-slate-300 whitespace-pre-wrap">
                <span className="text-slate-500">{`// full-stack, one commit at a time`}</span>{"\n"}
                <span className="text-emerald-400">const</span> mudita = {"{"}{"\n"}
                role: <span className="text-amber-300">'Full Stack Developer'</span>,{"\n"}
                stack: [<span className="text-amber-300">'MERN'</span>, <span className="text-amber-300">'Laravel'</span>, <span className="text-amber-300">'Angular'</span>],{"\n"}
                db: [<span className="text-amber-300">'MongoDB'</span>, <span className="text-amber-300">'MySQL'</span>],{"\n"}
                ops: [<span className="text-amber-300">'CI/CD'</span>, <span className="text-amber-300">'VPS'</span>, <span className="text-amber-300">'Vercel'</span>],{"\n"}
                loves: <span className="text-amber-300">'clean APIs & pixel-perfect UIs'</span>,{"\n"}
                status: <span className="text-emerald-400">'available-for-hire'</span>,{"\n"}
                {"}"};
              </pre>
              <div className="mt-5 flex items-center gap-2 text-xs text-emerald-400">
                <Sparkles size={14} />
                <span className="mono">Open to full-time, contract & freelance.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-slate-500 text-xs mono flex flex-col items-center gap-2">
        <span>scroll</span>
        <span className="w-px h-8 bg-gradient-to-b from-emerald-400/60 to-transparent animate-pulse" />
      </div>
    </section>
  );
};

export default Hero;