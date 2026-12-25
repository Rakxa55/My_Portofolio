"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import type { ComponentType } from "react";
import { ArrowRight, Mail, MapPin, Cpu, Network } from "lucide-react";
import { profileData } from "@/lib/data";

interface HeroProps {
  Scene: ComponentType;
}

function subscribe(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Hero({ Scene }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(subscribe, getSnapshot, () => false);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.roles.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="availability hero-entry" style={{ "--delay": "0s" }}>
            <span className="status-dot" aria-hidden="true" />
            <span>{profileData.availability}</span>
          </div>

          <p className="hero-intro hero-entry" style={{ "--delay": "0.06s" }}>
            Halo, saya
          </p>

          <h1 className="hero-entry" style={{ "--delay": "0.12s" }}>
            Galih <span className="accent-text">Madu Seno.</span>
          </h1>

          <p
            key={roleIndex}
            className="hero-role hero-entry"
            style={{ "--delay": "0.18s" }}
            aria-live="polite"
          >
            {profileData.roles[roleIndex]}
          </p>

          <p className="hero-description hero-entry" style={{ "--delay": "0.24s" }}>
            {profileData.heroDescription}
          </p>

          <div className="hero-buttons hero-entry" style={{ "--delay": "0.3s" }}>
            <a href="#projects" className="btn btn-primary">
              <span>Lihat Proyek</span>
              <ArrowRight
                size={16}
                strokeWidth={2}
                className="icon-shift"
                aria-hidden="true"
              />
            </a>

            <a href="#contact" className="btn btn-outline">
              <Mail size={16} strokeWidth={1.85} aria-hidden="true" />
              <span>Hubungi Saya</span>
            </a>
          </div>
        </div>

        <aside
          className="hero-stage hero-entry"
          style={{ "--delay": "0.22s" }}
          aria-label="Profil ringkas Galih Madu Seno"
        >
          <div className="hero-canvas-area" aria-hidden="true">
            <div className="hero-stage-tags">
              <span className="stage-chip">
                <Network size={13} strokeWidth={2} aria-hidden="true" />
                Jaringan &amp; Sistem
              </span>
              <span className="stage-chip">
                <Cpu size={13} strokeWidth={2} aria-hidden="true" />
                IoT &amp; Web
              </span>
            </div>
            <Scene />
          </div>

          <figure className="hero-identity">
            <div className="hero-portrait-frame">
              <Image
                src="/assets/galih-portrait.jpg"
                alt="Potret Galih Madu Seno mengenakan almamater Telkom University"
                width={192}
                height={240}
                className="hero-portrait"
                priority
              />
            </div>
            <figcaption className="hero-identity-meta">
              <span className="hero-identity-name">{profileData.name}</span>
              <span className="hero-identity-sub">{profileData.role}</span>
              <span className="hero-identity-sub">{profileData.institution}</span>
              <span className="hero-identity-loc">
                <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                {profileData.city}
              </span>
            </figcaption>
          </figure>
        </aside>
      </div>
    </section>
  );
}
