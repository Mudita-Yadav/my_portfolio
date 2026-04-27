import React, { useState } from "react";
import { Mail, GitCommit, MapPin, Send, Briefcase, Globe } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { useToast } from "../hooks/use-toast";
import { personal } from "../mock";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({ title: "Missing fields", description: "Please fill all fields to continue." });
      return;
    }
    setLoading(true);
    // Save locally for now (mock). Backend integration replaces this.
    const prev = JSON.parse(localStorage.getItem("mudita_messages") || "[]");
    prev.unshift({ ...form, at: new Date().toISOString() });
    localStorage.setItem("mudita_messages", JSON.stringify(prev));
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Message sent",
        description: "Thanks! I’ll get back to you within 24 hours.",
      });
      setForm({ name: "", email: "", message: "" });
    }, 650);
  };

  const onHireMe = () => {
    toast({
      title: "Let’s build something great",
      description: "Share a few details below and I’ll reply shortly.",
    });
    document.getElementById("contact-name")?.focus();
  };

  const infos = [
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: Globe, label: "LinkedIn", value: "linkedin.com/in/mudita", href: personal.socials.linkedin },
    { icon: GitCommit, label: "GitHub", value: "https://github.com/Mudita-Yadav", href: personal.socials.github },
    { icon: MapPin, label: "Location", value: personal.location, href: "#" },
  ];

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="reveal">
            <div className="kicker">Contact</div>
            <h2 className="display text-3xl md:text-5xl font-bold mt-4 leading-tight">
              Let’s build something <span className="text-emerald-400">people love</span>.
            </h2>
            <p className="mt-4 text-slate-400 max-w-md">
              Open to full-time roles, freelance work and long-term collaborations.
              Drop a message and I’ll respond within a day.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {infos.map((it) => {
                const Icon = it.icon;
                return (
                  <a
                    key={it.label}
                    href={it.href}
                    target={it.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="glass glass-hover rounded-xl p-4 flex items-center gap-3"
                  >
                    <span className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 grid place-items-center text-emerald-400">
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0">
                      <div className="mono text-[11px] text-slate-500 uppercase">{it.label}</div>
                      <div className="text-slate-200 text-sm truncate">{it.value}</div>
                    </div>
                  </a>
                );
              })}
            </div>

            <Button
              asChild
              className="mt-4 relative overflow-hidden bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:text-white px-3 group transition-all duration-300 w-full sm:w-auto"
              style={{
                boxShadow: "0 0 20px -5px rgba(16,185,129,0.2), inset 0 0 10px -5px rgba(16,185,129,0.1)"
              }}
            >
              <a href="tel:8882358903" className="flex items-center justify-center gap-2 relative z-10">
                <Briefcase size={18} className="group-hover:-rotate-12 transition-transform duration-300" />
                <span className="font-semibold tracking-wide">Call Me 📞</span>

              </a>
            </Button>
          </div>

          <form onSubmit={onSubmit} className="reveal glass rounded-2xl p-6 md:p-8 space-y-5">
            <div>
              <Label htmlFor="contact-name" className="text-slate-300">Name</Label>
              <Input
                id="contact-name"
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Your full name"
                className="mt-2 bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-slate-500 focus-visible:ring-emerald-500/50 focus-visible:border-emerald-500/60"
              />
            </div>
            <div>
              <Label htmlFor="contact-email" className="text-slate-300">Email</Label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="you@example.com"
                className="mt-2 bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-slate-500 focus-visible:ring-emerald-500/50 focus-visible:border-emerald-500/60"
              />
            </div>
            <div>
              <Label htmlFor="contact-message" className="text-slate-300">Message</Label>
              <Textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={onChange}
                rows={5}
                placeholder="Tell me a bit about your project, timeline and goals…"
                className="mt-2 bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-slate-500 focus-visible:ring-emerald-500/50 focus-visible:border-emerald-500/60 resize-none"
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="mono text-[11px] text-slate-500">I usually reply within 24h.</span>
              <Button
                type="submit"
                disabled={loading}
                className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-semibold btn-glow"
              >
                <Send size={16} className="mr-2" />
                {loading ? "Sending…" : "Send Message"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;