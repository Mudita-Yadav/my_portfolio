import React from "react";
import { Download, Eye, FileText } from "lucide-react";
import { Button } from "./ui/button";
import { useToast } from "../hooks/use-toast";
import resumePdf from "../assets/mudita_yadav.pdf";

const CV = () => {
  const { toast } = useToast();

  const onDownload = () => {
    const link = document.createElement("a");
    link.href = resumePdf;
    link.download = "mudita_yadav.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({
      title: "Resume download started",
      description: "A fresh PDF copy of Mudita's CV will be delivered shortly.",
    });
  };

  const onPreview = () => {
    window.open(resumePdf, "_blank");
    toast({
      title: "Opening preview",
      description: "A styled preview of the resume will open in a new tab.",
    });
  };

  return (
    <section id="cv" className="section-pad relative">
      <div className="container-custom">
        <div className="reveal glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="kicker">Resume</div>
              <h2 className="display text-3xl md:text-5xl font-bold mt-4 leading-tight">
                Grab my CV.
              </h2>
              <p className="mt-4 text-slate-400 max-w-md">
                A concise 1-page summary of my experience, stack, projects and
                the things I like to build.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  onClick={onDownload}
                  size="lg"
                  className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-semibold btn-glow"
                >
                  <Download size={18} className="mr-2" /> Download Resume
                </Button>
                <Button
                  onClick={onPreview}
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-slate-700 text-slate-100 hover:bg-white/5 hover:text-white"
                >
                  <Eye size={18} className="mr-2" /> Preview Resume
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="glass rounded-2xl p-6 border-dashed border border-slate-700">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/30 grid place-items-center text-emerald-400">
                    <FileText size={18} />
                  </span>
                  <div>
                    <div className="display text-lg font-semibold">Mudita_Yadav_Resume.pdf</div>
                    <div className="mono text-[11px] text-slate-500">Updated recently</div>
                  </div>
                </div>
                <div className="mt-5 space-y-2">
                  {["Summary", "Skills", "Experience", "Projects", "Education"].map((s, i) => (
                    <div key={s} className="flex items-center justify-between text-sm text-slate-300">
                      <span>
                        <span className="mono text-emerald-400 mr-2">0{i + 1}</span>{s}
                      </span>
                      <span className="mono text-[11px] text-slate-500">—</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CV;