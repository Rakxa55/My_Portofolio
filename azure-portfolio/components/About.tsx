"use client";

import { ArrowRight, Network, Code2, Cpu, Server, MapPin, GraduationCap } from "lucide-react";
import { focusAreas, profileData, type FocusArea } from "@/lib/data";

const focusIcons: Record<FocusArea["id"], typeof Network> = {
  tkj: Network,
  si: Code2,
  iot: Cpu,
  linux: Server,
};

export default function About() {
  return (
    <section id="about">
      <div className="container about-grid">
        <div className="about-content reveal">
          <h2 className="section-title">
            Fondasi teknis, dilanjutkan dengan{" "}
            <span className="accent-text">sistem informasi.</span>
          </h2>

          <p className="about-lead">
            Pendidikan Teknik Komputer dan Jaringan memberi saya pengalaman
            langsung dalam instalasi LAN dan fiber optik, troubleshooting,
            sistem operasi, serta perangkat keras. Kini saya memperluas fondasi
            itu melalui studi Sistem Informasi dan proyek aplikasi.
          </p>

          <dl className="profile-meta">
            <div className="profile-meta-row">
              <dt>
                <GraduationCap size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>Pendidikan</span>
              </dt>
              <dd>
                {profileData.role} · {profileData.institution}
              </dd>
            </div>
            <div className="profile-meta-row">
              <dt>
                <MapPin size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>Domisili</span>
              </dt>
              <dd>{profileData.city}</dd>
            </div>
          </dl>

          <a href="#contact" className="btn btn-outline about-cta">
            <span>Mari Berkolaborasi</span>
            <ArrowRight
              size={16}
              strokeWidth={2}
              className="icon-shift"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="focus-list reveal" style={{ "--delay": "0.1s" }}>
          {focusAreas.map((area) => {
            const Icon = focusIcons[area.id];
            return (
              <div key={area.id} className="focus-item">
                <div className="focus-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.9} />
                </div>
                <div className="focus-copy">
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
