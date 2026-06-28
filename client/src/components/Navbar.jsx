import { useState, useEffect } from "react";
import Logo from "./Logo.jsx";

const links = [
  { href: "#about", label: "About" },
  { href: "#mission", label: "Mission" },
  { href: "#features", label: "What's included" },
  { href: "#how", label: "How it works" },
  { href: "#checklist", label: "Try it" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled ? "bg-cream/85 backdrop-blur border-b border-ink/5" : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-[72px]">
        <Logo />

        <nav
          className={`${
            open ? "flex" : "hidden"
          } lg:flex flex-col lg:flex-row absolute lg:static top-[72px] left-4 right-4 lg:left-auto lg:right-auto
          gap-1 lg:gap-7 items-stretch lg:items-center bg-white lg:bg-transparent rounded-2xl lg:rounded-none
          p-4 lg:p-0 shadow-soft lg:shadow-none border border-ink/5 lg:border-0`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-slate2 hover:text-ink font-medium text-[0.94rem] py-2 lg:py-0 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a href="#waitlist" onClick={() => setOpen(false)} className="btn btn-primary lg:ml-1 mt-1 lg:mt-0">
            Get early access
          </a>
        </nav>

        <button
          className="lg:hidden flex flex-col gap-1.5 p-1.5"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="w-6 h-0.5 bg-ink rounded" />
          <span className="w-6 h-0.5 bg-ink rounded" />
          <span className="w-6 h-0.5 bg-ink rounded" />
        </button>
      </div>
    </header>
  );
}
