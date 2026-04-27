import React, { useEffect, useState } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { Button } from "./ui/button";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#cv", label: "CV" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = links.map((l) => document.querySelector(l.href));
      const y = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const s = sections[i];
        if (s && s.offsetTop <= y) {
          setActive(links[i].href);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${scrolled
          ? "bg-[#0a0e17]/80 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
        }`}
    >
      <div className="container-custom flex items-center justify-between h-16 md:h-20">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 grid place-items-center text-emerald-400 group-hover:bg-emerald-500/25 transition-colors">
            <Code2 size={18} />
          </span>
          <span className="display text-lg font-semibold tracking-tight">
            Mudita<span className="text-emerald-400">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`px-3 py-2 text-sm rounded-md transition-colors ${active === l.href
                  ? "text-emerald-400"
                  : "text-slate-300 hover:text-white"
                }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            asChild
            className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-semibold btn-glow"
          >
            <a href="#contact">Hire Me</a>
          </Button>
        </div>

        <button
          className="md:hidden text-slate-200"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/5 bg-[#0a0e17]/95 backdrop-blur-md">
          <div className="container-custom py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`px-3 py-3 rounded-md text-sm ${active === l.href
                    ? "text-emerald-400 bg-emerald-500/10"
                    : "text-slate-300 hover:bg-white/5"
                  }`}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 text-center bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-semibold rounded-md px-4 py-2.5"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;