"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { profileData } from "@/lib/data";

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer>
      <div className="container footer-inner">
        <a href="#home" className="logo">
          {profileData.shortLogo}
          <span>.</span>
        </a>

        <p className="footer-copy">
          © {year} {profileData.name}. Built with Passion.
        </p>

        <a href="#home" className="back-top">
          <span>Kembali ke Atas</span>
          <ArrowUp size={15} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
