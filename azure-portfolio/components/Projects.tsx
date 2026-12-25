"use client";

import { useState, useCallback } from "react";
import {
  ArrowUpRight,
  Cable,
  CheckCircle2,
  Circle,
  Container,
  Cpu,
  KeyRound,
  MessageSquare,
  Router,
  Server,
  Terminal,
  Wifi,
  Wrench,
} from "lucide-react";
import { projectsData, type ProjectItemData } from "@/lib/data";
import ProjectDetail from "./ProjectDetail";

function ProjectPreview({ project }: { project: ProjectItemData }) {
  switch (project.mockupType) {
    case "rfid-feed":
      return (
        <div className="project-visual" aria-hidden="true">
          <div className="visual-top">
            <span className="visual-label">
              <KeyRound size={13} strokeWidth={2} />
              {project.mockupLabel}
            </span>
            <span className="visual-badge is-live">RFID Ready</span>
          </div>
          <div className="visual-rows">
            <div className="visual-row">
              <span>Kamar A-04</span>
              <span className="visual-value is-ok">Terverifikasi</span>
            </div>
            <div className="visual-row">
              <span>Gerbang Utama</span>
              <span className="visual-value is-ok">Akses Masuk</span>
            </div>
            <div className="visual-row">
              <span>
                <MessageSquare size={11} strokeWidth={2} /> Laporan Bot
              </span>
              <span className="visual-value">2 Tiket Aktif</span>
            </div>
          </div>
        </div>
      );

    case "api-console":
      return (
        <div className="project-visual" aria-hidden="true">
          <div className="visual-top">
            <span className="visual-label">
              <Terminal size={13} strokeWidth={2} />
              {project.mockupLabel}
            </span>
            <span className="visual-badge">200 OK</span>
          </div>
          <div className="visual-code">
            <span className="code-method">POST</span>
            <span className="code-path">/api/v1/generate</span>
          </div>
          <div className="visual-rows">
            <div className="visual-row">
              <span>Engine</span>
              <span className="visual-value">Gemini REST</span>
            </div>
            <div className="visual-row">
              <span>Runtime</span>
              <span className="visual-value is-ok">Python Web</span>
            </div>
          </div>
        </div>
      );

    case "learning-path":
      return (
        <div className="project-visual" aria-hidden="true">
          <div className="visual-top">
            <span className="visual-label">
              <Cpu size={13} strokeWidth={2} />
              {project.mockupLabel}
            </span>
            <span className="visual-badge">2 / 3</span>
          </div>
          <div className="visual-checklist">
            <div className="check-item is-done">
              <CheckCircle2 size={13} strokeWidth={2} />
              <span>Asesmen dasar Kalkulus</span>
            </div>
            <div className="check-item is-done">
              <CheckCircle2 size={13} strokeWidth={2} />
              <span>Rekomendasi jalur belajar</span>
            </div>
            <div className="check-item">
              <Circle size={13} strokeWidth={2} />
              <span>Adaptasi mahasiswa baru</span>
            </div>
          </div>
        </div>
      );

    case "container-status":
      return (
        <div className="project-visual" aria-hidden="true">
          <div className="visual-top">
            <span className="visual-label">
              <Container size={13} strokeWidth={2} />
              {project.mockupLabel}
            </span>
            <span className="visual-badge is-live">Docker</span>
          </div>
          <div className="visual-rows">
            <div className="visual-row">
              <span>
                <Server size={11} strokeWidth={2} /> odoo-crm
              </span>
              <span className="visual-value is-ok">running</span>
            </div>
            <div className="visual-row">
              <span>postgres-db</span>
              <span className="visual-value is-ok">healthy</span>
            </div>
            <div className="visual-row">
              <span>debian-lab</span>
              <span className="visual-value">isolated</span>
            </div>
          </div>
        </div>
      );

    case "network-topology":
      return (
        <div className="project-visual" aria-hidden="true">
          <div className="visual-top">
            <span className="visual-label">
              <Cable size={13} strokeWidth={2} />
              T568B Pinout
            </span>
            <span className="visual-badge">1 Gbps</span>
          </div>
          <div className="wire-strip">
            <span className="wire-wo" />
            <span className="wire-o" />
            <span className="wire-wg" />
            <span className="wire-b" />
            <span className="wire-wb" />
            <span className="wire-g" />
            <span className="wire-wbr" />
            <span className="wire-br" />
          </div>
          <div className="topology-nodes">
            <span className="node-pill">
              <Cable size={12} strokeWidth={2} /> LAN
            </span>
            <span className="node-line" />
            <span className="node-pill">
              <Router size={12} strokeWidth={2} /> Switch
            </span>
            <span className="node-line" />
            <span className="node-pill">
              <Wifi size={12} strokeWidth={2} /> AP
            </span>
          </div>
        </div>
      );

    case "pcb-diagnostics":
      return (
        <div className="project-visual" aria-hidden="true">
          <div className="visual-top">
            <span className="visual-label">
              <Wrench size={13} strokeWidth={2} />
              {project.mockupLabel}
            </span>
            <span className="visual-badge">STI Lab</span>
          </div>
          <div className="visual-checklist">
            <div className="check-item is-done">
              <CheckCircle2 size={13} strokeWidth={2} />
              <span>Komponen PCB utama</span>
            </div>
            <div className="check-item is-done">
              <CheckCircle2 size={13} strokeWidth={2} />
              <span>Audio jack &amp; mikrofon</span>
            </div>
            <div className="check-item">
              <Circle size={13} strokeWidth={2} />
              <span>Pengujian port USB</span>
            </div>
          </div>
        </div>
      );
  }
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItemData | null>(
    null
  );

  const openProject = useCallback((project: ProjectItemData) => {
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section id="projects">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">
            Proyek Teknis &amp;{" "}
            <span className="accent-text">Eksplorasi.</span>
          </h2>

          <p className="section-description">
            Pilih proyek untuk membaca konteks, kontribusi, dan perangkat yang
            digunakan.
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <article
              key={project.id}
              className="surface-card project-card reveal"
              style={{ "--delay": `${(index % 3) * 0.06}s` }}
            >
              <ProjectPreview project={project} />

              <div className="project-body">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="project-link"
                  onClick={() => openProject(project)}
                >
                  <span>Buka Detail</span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetail project={selectedProject} onClose={closeProject} />
      )}
    </section>
  );
}
