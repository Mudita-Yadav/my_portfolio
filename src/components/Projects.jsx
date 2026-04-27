import React, { useRef, useState } from "react";
import { projects } from "../mock";
import { ExternalLink, ArrowUpRight } from "lucide-react";

const TILT_MAX = 14;
const SHINE_OPACITY = 0.13;

function useTilt() {
  const ref = useRef(null);
  const rafRef = useRef(null);
  const [style, setStyle] = useState({});
  const [shine, setShine] = useState({ x: 50, y: 50, opacity: 0 });
  const isDown = useRef(false);
  const startPos = useRef({ x: 0, y: 0 });
  const currentTilt = useRef({ rx: 0, ry: 0 });

  const applyTilt = (rx, ry, px, py, active) => {
    currentTilt.current = { rx, ry };
    setStyle({
      transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${active ? 1.045 : 1.03})`,
      transition: active ? "none" : "transform 0.18s ease",
      boxShadow: active
        ? `0 20px 60px -10px rgba(0,0,0,0.55), 0 0 0 1px rgba(52,211,153,0.18)`
        : `0 16px 48px -8px rgba(0,0,0,0.45), 0 0 0 1px rgba(52,211,153,0.12)`,
      zIndex: 10,
    });
    setShine({ x: px, y: py, opacity: active ? SHINE_OPACITY + 0.06 : SHINE_OPACITY });
  };

  const reset = () => {
    isDown.current = false;
    setStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)",
      transition: "transform 0.55s cubic-bezier(.23,1,.32,1), box-shadow 0.55s ease",
      boxShadow: "none",
      zIndex: 1,
    });
    setShine((s) => ({ ...s, opacity: 0 }));
  };

  const onMouseMove = (e) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      let rx = ((e.clientY - rect.top) / rect.height - 0.5) * -TILT_MAX * 2;
      let ry = ((e.clientX - rect.left) / rect.width - 0.5) * TILT_MAX * 2;
      if (isDown.current) {
        const dx = e.clientX - startPos.current.x;
        const dy = e.clientY - startPos.current.y;
        ry += dx * 0.12;
        rx -= dy * 0.12;
        rx = Math.max(-TILT_MAX * 2.2, Math.min(TILT_MAX * 2.2, rx));
        ry = Math.max(-TILT_MAX * 2.2, Math.min(TILT_MAX * 2.2, ry));
      }
      applyTilt(rx, ry, px, py, isDown.current);
    });
  };

  const onMouseEnter = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    applyTilt(0, 0, px, py, false);
  };

  const onMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    isDown.current = false;
    reset();
  };

  const onMouseDown = (e) => {
    isDown.current = true;
    startPos.current = { x: e.clientX, y: e.clientY };
  };

  const onMouseUp = () => {
    isDown.current = false;
    const el = ref.current;
    if (!el) return;
    setStyle((s) => ({
      ...s,
      transition: "transform 0.35s cubic-bezier(.23,1,.32,1)",
      transform: `perspective(900px) rotateX(${currentTilt.current.rx * 0.4}deg) rotateY(${currentTilt.current.ry * 0.4}deg) scale(1.03)`,
      boxShadow: `0 16px 48px -8px rgba(0,0,0,0.45), 0 0 0 1px rgba(52,211,153,0.12)`,
    }));
    setShine((s) => ({ ...s, opacity: SHINE_OPACITY }));
  };

  return {
    ref,
    style,
    shine,
    handlers: { onMouseMove, onMouseEnter, onMouseLeave, onMouseDown, onMouseUp },
  };
}

const ProjectCard = ({ p }) => {
  const { ref, style, shine, handlers } = useTilt();

  return (
    <div
      ref={ref}
      style={{
        ...style,
        willChange: "transform",
        position: "relative",
        borderRadius: "1rem",
        cursor: "grab",
      }}
      {...handlers}
    >
      {/* Moving shine/glare layer */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          pointerEvents: "none",
          zIndex: 2,
          background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, rgba(255,255,255,${shine.opacity}) 0%, transparent 65%)`,
          transition: "opacity 0.3s ease",
        }}
      />

      <a
        href={p.url}
        target="_blank"
        rel="noreferrer"
        className="group glass glass-hover rounded-2xl overflow-hidden flex flex-col reveal"
        style={{ display: "flex", flexDirection: "column", textDecoration: "none", userSelect: "none" }}
        onDragStart={(e) => e.preventDefault()}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={p.image}
            alt={p.title}
            className="w-full h-full transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/30 to-transparent" />
          <span className="absolute top-3 left-3 chip">live</span>
          <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-emerald-500 text-emerald-950 grid place-items-center opacity-0 group-hover:opacity-100 translate-y-[-4px] group-hover:translate-y-0 transition-all">
            <ArrowUpRight size={16} />
          </span>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center justify-between">
            <h3 className="display text-lg font-semibold group-hover:text-emerald-400 transition-colors">
              {p.title}
            </h3>
            <ExternalLink size={16} className="text-slate-500 group-hover:text-emerald-400 transition-colors" />
          </div>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-1">{p.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between">
            <span className="mono text-[11px] text-slate-500 truncate">
              {p.url.replace("https://", "").replace(/\/$/, "")}
            </span>
            <span className="text-emerald-400 text-sm font-medium flex items-center gap-1">
              Visit <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
      </a>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section-pad relative">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 reveal">
          <div className="max-w-2xl">
            <div className="kicker">Selected Work</div>
            <h2 className="display text-3xl md:text-5xl font-bold mt-4">
              Projects that went live.
            </h2>
            <p className="mt-4 text-slate-400">
              A few production applications I've built and shipped — across e-commerce,
              healthcare, civic services and learning.
            </p>
          </div>
          <span className="mono text-xs text-slate-500">
            {projects.length.toString().padStart(2, "0")} — live
          </span>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;