import React from "react";
import { experience } from "../mock";
import { Briefcase } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="section-pad relative">
      <div className="container-custom">
        <div className="reveal max-w-2xl">
          <div className="kicker">Experience</div>
          <h2 className="display text-3xl md:text-5xl font-bold mt-4">
            Where I’ve been building.
          </h2>
          <p className="mt-4 text-slate-400">
            Hands-on across the stack — from modeling databases to shipping pixel-perfect UIs
            and wiring up CI/CD.
          </p>
        </div>

        <div className="mt-12 relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-px timeline-line" />
          <div className="space-y-10">
            {experience.map((exp, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row ${i % 2 === 0 ? "md:justify-start" : "md:justify-end"}`}>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 -translate-y-0 top-6 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_0_6px_rgba(16,185,129,0.15)]" />
                <div className={`reveal glass glass-hover rounded-2xl p-6 w-full md:w-[46%] ml-10 md:ml-0 ${i % 2 === 0 ? "md:mr-auto md:pr-6" : "md:ml-auto md:pl-6"}`}>
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 grid place-items-center text-emerald-400">
                      <Briefcase size={16} />
                    </span>
                    <div>
                      <div className="display text-lg font-semibold">{exp.role}</div>
                      <div className="text-slate-400 text-sm">{exp.company}</div>
                    </div>
                  </div>
                  <span className="mono text-[11px] text-emerald-300 mt-3 inline-block">{exp.period}</span>
                  <ul className="mt-4 space-y-2">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="text-slate-300 text-sm flex gap-2">
                        <span className="text-emerald-400 mt-1">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
