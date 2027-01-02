"use client";

"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const sections = [
  { id: "home", label: "Beranda", href: "#home" },
  { id: "about", label: "Profil", href: "#about" },
  { id: "experience", label: "Pengalaman", href: "#experience" },
  { id: "projects", label: "Proyek", href: "#projects" },
  { id: "skills", label: "Keahlian", href: "#skills" },
  { id: "services", label: "Layanan", href: "/services" },
  { id: "contact", label: "Kontak", href: "#contact" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();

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
    href: string
  ) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      setOpen(false);
      const el = document.getElementById(href.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setOpen(false);
    }
  };

  const isActive = (sectionId: string) => {
    if (pathname === "/services" && sectionId === "services") return true;
    if (pathname === "/" || pathname === "") return activeSection === sectionId;
    return false;
  };

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`} id="navbar">
      <div className="container nav-inner">
        <Link
          href="#home"
          className="logo"
          onClick={(e) => handleNavClick(e, "#home")}
        >
          GMS<span>.</span>
        </Link>

        <nav aria-label="Navigasi utama">
          <ul
            className={`nav-links ${open ? "open" : ""}`}
            id="navLinks"
          >
            {sections.map((section) => {
              const isAnchor = section.href.startsWith("#");
              const active = isActive(section.id);
              if (isAnchor) {
                return (
                  <li key={section.id}>
                    <a
                      href={section.href}
                      className={active ? "active" : ""}
                      aria-current={active ? "page" : undefined}
                      onClick={(e) => handleNavClick(e, section.href)}
                    >
                      {section.label}
                    </a>
                  </li>
                );
              }
              return (
                <li key={section.id}>
                  <Link
                    href={section.href}
                    className={active ? "active" : ""}
                    aria-current={active ? "page" : undefined}
                    onClick={(e) => handleNavClick(e, section.href)}
                  >
                    {section.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href="#contact"
          className="nav-contact"
          onClick={(e) => handleNavClick(e, "#contact")}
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
