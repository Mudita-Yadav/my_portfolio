import React from "react";
import { skills } from "../mock";
import {
  Code2, Server, Database, Wrench,
} from "lucide-react";

const categoryMeta = {
  Frontend: { icon: Code2, accent: "from-emerald-400/30 to-emerald-600/5" },
  Backend: { icon: Server, accent: "from-sky-400/30 to-sky-600/5" },
  Database: { icon: Database, accent: "from-amber-400/30 to-amber-600/5" },
  Tools: { icon: Wrench, accent: "from-rose-400/30 to-rose-600/5" },
};

const SkillCard = ({ name, level }) => (
  <div className="group">
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-200">{name}</span>
      <span className="mono text-[11px] text-slate-500">{level}%</span>
    </div>
    <div className="mt-2 h-1.5 rounded-full bg-slate-800 overflow-hidden">
      <div
        className="skill-bar-inner h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600"
        style={{ width: `${level}%` }}
      />
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="section-pad relative">
      <div className="container-custom">
        <div className="reveal max-w-2xl">
          <div className="kicker">Skills</div>
          <h2 className="display text-3xl md:text-5xl font-bold mt-4">
            Tools of the trade.
          </h2>
          <p className="mt-4 text-slate-400">
            A practical stack sharpened on real projects — from responsive UIs to
            production-grade APIs, databases and deployment pipelines.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {Object.entries(skills).map(([category, items]) => {
            const meta = categoryMeta[category] || { icon: Code2, accent: "" };
            const Icon = meta.icon;
            return (
              <div key={category} className="reveal glass glass-hover rounded-2xl p-6 relative overflow-hidden">
                <div className={`absolute -top-20 -right-20 w-56 h-56 rounded-full bg-gradient-to-br ${meta.accent} blur-2xl`} />
                <div className="relative flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 grid place-items-center text-emerald-400">
                    <Icon size={18} />
                  </span>
                  <h3 className="display text-lg font-semibold">{category}</h3>
                </div>
                <div className="relative mt-5 space-y-4">
                  {items.map((s) => (
                    <SkillCard key={s.name} {...s} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;