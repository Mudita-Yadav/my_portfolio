import React, { useEffect, useRef, useState } from "react";
import { aboutText, personal, workspaceImage } from "../mock";
import { Check } from "lucide-react";

const highlights = [
  "MERN Stack (React, Node, Express, MongoDB)",
  "Laravel + MySQL + REST APIs",
  "CI/CD, VPS hosting, Vercel, Netlify",
  "Payment gateway & domain (GoDaddy) setup",
];

function useCountUp(target, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    const numeric = parseFloat(target);
    if (isNaN(numeric)) { setCount(target); return; }
    const suffix = target.toString().replace(/[0-9.]/g, "");
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * numeric * 10) / 10;
      setCount(current % 1 === 0 ? `${Math.round(current)}${suffix}` : `${current}${suffix}`);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

function StatCard({ value, label, delay, inView }) {
  const animated = useCountUp(value, 1400, inView);
  return (
    <div
      className="glass rounded-xl px-4 py-4 stat-card"
      style={{
        animationDelay: `${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0) scale(1)" : "translateY(16px) scale(0.95)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }}
    >
      <div className="display text-2xl font-semibold text-emerald-400 tabular-nums">
        {inView ? animated : "0"}
      </div>
      <div className="mono text-[11px] uppercase tracking-wider text-slate-500 mt-1">{label}</div>
    </div>
  );
}

const About = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-8px) rotate(1deg); }
          66% { transform: translateY(4px) rotate(-1deg); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(250%) skewX(-12deg); }
        }
        @keyframes orb-pulse {
          0%, 100% { opacity: 0.18; transform: scale(1); }
          50% { opacity: 0.32; transform: scale(1.08); }
        }
        @keyframes dot-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-28px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(28px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes check-pop {
          0%   { opacity: 0; transform: scale(0.4) translateX(-8px); }
          70%  { transform: scale(1.15) translateX(0); }
          100% { opacity: 1; transform: scale(1) translateX(0); }
        }
        @keyframes border-spin {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .about-text-col.visible .kicker   { animation: fade-up 0.5s ease 0.05s both; }
        .about-text-col.visible h2        { animation: slide-in-left 0.65s ease 0.18s both; }
        .about-text-col.visible .about-p  { animation: fade-up 0.55s ease 0.32s both; }

        .highlight-item { opacity: 0; }
        .about-text-col.visible .highlight-item { animation: check-pop 0.45s cubic-bezier(.34,1.56,.64,1) both; }
        .about-text-col.visible .highlight-item:nth-child(1) { animation-delay: 0.52s; }
        .about-text-col.visible .highlight-item:nth-child(2) { animation-delay: 0.62s; }
        .about-text-col.visible .highlight-item:nth-child(3) { animation-delay: 0.72s; }
        .about-text-col.visible .highlight-item:nth-child(4) { animation-delay: 0.82s; }

        .image-col.visible { animation: slide-in-right 0.7s ease 0.1s both; }

        .workspace-card { transition: transform 0.4s ease, box-shadow 0.4s ease; }
        .workspace-card:hover { transform: translateY(-4px) rotate(0.3deg); }

        .shimmer-bar {
          position: absolute; inset: 0; overflow: hidden; border-radius: inherit; pointer-events: none;
        }
        .shimmer-bar::after {
          content: ''; position: absolute; top: 0; left: -100%; width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
          animation: shimmer 3.5s ease-in-out infinite;
          animation-delay: 1.2s;
        }

        .availability-dot {
          width: 8px; height: 8px; border-radius: 50%; background: #34d399;
          animation: dot-blink 2s ease-in-out infinite;
          flex-shrink: 0;
        }

        .orb {
          position: absolute; border-radius: 50%; pointer-events: none;
          animation: orb-pulse 4s ease-in-out infinite;
        }

        .floating-card { animation: float 6s ease-in-out infinite; }

        .highlight-item:hover .check-icon {
          transform: scale(1.25) rotate(8deg);
          transition: transform 0.2s ease;
        }
        .check-icon { transition: transform 0.2s ease; }

        .gradient-border {
          position: absolute; inset: -1px; border-radius: 1rem; z-index: 0; pointer-events: none;
          background: linear-gradient(135deg, rgba(52,211,153,0.3), transparent 50%, rgba(56,189,248,0.2));
          opacity: 0; transition: opacity 0.4s ease;
        }
        .workspace-card:hover .gradient-border { opacity: 1; }
      `}</style>

      <section id="about" className="section-pad relative" ref={sectionRef}>

        {/* Ambient background orbs */}
        <div className="orb" style={{ width: 320, height: 320, top: "10%", left: "-8%", background: "radial-gradient(circle, rgba(52,211,153,0.12) 0%, transparent 70%)", animationDelay: "0s" }} />
        <div className="orb" style={{ width: 240, height: 240, bottom: "15%", right: "-5%", background: "radial-gradient(circle, rgba(56,189,248,0.1) 0%, transparent 70%)", animationDelay: "2s" }} />

        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* ── Text column ── */}
            <div className={`about-text-col reveal order-2 lg:order-1 ${inView ? "visible" : ""}`}>
              <div className="kicker">About</div>
              <h2 className="display text-3xl md:text-5xl font-bold mt-4 leading-tight">
                A developer who ships,<br />
                not just codes.
              </h2>
              <p className="about-p mt-6 text-slate-400 leading-relaxed">{aboutText}</p>

              <ul className="mt-7 grid sm:grid-cols-2 gap-3">
                {highlights.map((h) => (
                  <li key={h} className="highlight-item flex items-start gap-2 text-slate-300 text-sm">
                    <span className="check-icon mt-1 w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 grid place-items-center text-emerald-400 flex-shrink-0">
                      <Check size={12} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
                {personal.stats.map((s, i) => (
                  <StatCard key={s.label} value={s.value} label={s.label} delay={900 + i * 100} inView={inView} />
                ))}
              </div>
            </div>

            {/* ── Image column ── */}
            <div className={`image-col reveal order-1 lg:order-2 ${inView ? "visible" : ""}`}>
              <div className="relative floating-card mx-auto w-full max-w-md lg:max-w-none">
                {/* Glow halo */}
                <div className="absolute -inset-2 sm:-inset-4 rounded-3xl bg-gradient-to-br from-emerald-500/20 via-transparent to-sky-500/10 blur-xl" />

                {/* Card */}
                <div className="workspace-card glass rounded-2xl overflow-hidden relative">
                  <div className="gradient-border" />

                  <img
                    ref={imageRef}
                    src={workspaceImage}
                    alt="Developer workspace"
                    className="w-full h-[320px] sm:h-[420px] object-cover"
                    loading="lazy"
                    onLoad={() => setImageLoaded(true)}
                    style={{
                      filter: imageLoaded ? "none" : "blur(8px)",
                      transition: "filter 0.6s ease",
                    }}
                  />

                  {/* Shimmer overlay */}
                  <div className="shimmer-bar" />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/20 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div>
                      <div className="mono text-[11px] text-emerald-300">{"<currently/>"}</div>
                      <div className="text-slate-100 font-medium text-sm sm:text-base">Building clean, scalable products</div>
                    </div>

                    {/* Pulsing availability chip */}
                    <span
                      className="chip flex items-center gap-1.5"
                      style={{ display: "flex", alignItems: "center", gap: "6px" }}
                    >
                      <span className="availability-dot" />
                      <span className="hidden sm:inline">available</span>
                    </span>
                  </div>
                </div>

                {/* Decorative corner accent */}
                <div
                  className="hidden sm:block"
                  style={{
                    position: "absolute", top: -12, right: -12,
                    width: 24, height: 24, borderTop: "2px solid rgba(52,211,153,0.5)",
                    borderRight: "2px solid rgba(52,211,153,0.5)", borderRadius: "0 4px 0 0",
                  }}
                />
                <div
                  className="hidden sm:block"
                  style={{
                    position: "absolute", bottom: -12, left: -12,
                    width: 24, height: 24, borderBottom: "2px solid rgba(56,189,248,0.4)",
                    borderLeft: "2px solid rgba(56,189,248,0.4)", borderRadius: "0 0 0 4px",
                  }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default About;