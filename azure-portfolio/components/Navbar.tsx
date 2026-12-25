"use client";

import { useEffect, useState, useCallback } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const sections = [
  { id: "home", label: "Beranda" },
  { id: "about", label: "Profil" },
  { id: "experience", label: "Pengalaman" },
  { id: "projects", label: "Proyek" },
  { id: "skills", label: "Keahlian" },
  { id: "contact", label: "Kontak" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 24);

    let current = "home";
    document.querySelectorAll("main section[id]").forEach((section) => {
      const el = section as HTMLElement;
      if (window.scrollY >= el.offsetTop - 160) {
        current = el.getAttribute("id") || "home";
      }
    });

    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 8
    ) {
      current = "contact";
    }

    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    const frameId = window.requestAnimationFrame(handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frameId);
    };
  }, [handleScroll]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`} id="navbar">
      <div className="container nav-inner">
        <a
          href="#home"
          className="logo"
          onClick={(e) => handleNavClick(e, "home")}
        >
          GMS<span>.</span>
        </a>

        <nav aria-label="Navigasi utama">
          <ul
            className={`nav-links ${open ? "open" : ""}`}
            id="navLinks"
          >
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={activeSection === section.id ? "active" : ""}
                  aria-current={
                    activeSection === section.id ? "page" : undefined
                  }
                  onClick={(e) => handleNavClick(e, section.id)}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className="nav-contact"
          onClick={(e) => handleNavClick(e, "contact")}
        >
          <span>Hubungi saya</span>
          <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="menu-toggle"
          id="menuToggle"
          aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? (
            <X size={22} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Menu size={22} strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
