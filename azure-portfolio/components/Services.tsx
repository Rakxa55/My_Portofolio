"use client";

import {
  MessageSquare,
  Zap,
  Search,
  PenTool,
  Cpu,
  Rocket,
  Check,
  Star,
  ArrowRight,
} from "lucide-react";
import { servicesData, type ServiceItem } from "@/lib/data";

const serviceIcons: Record<ServiceItem["icon"], typeof MessageSquare> = {
  MessageSquare,
  Zap,
  Search,
  PenTool,
  Cpu,
  Rocket,
};

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">
            Layanan <span className="accent-text">AI Web Integration.</span>
          </h2>

          <p className="section-description">
            Saya membantu bisnis mengintegrasikan kecerdasan buatan ke dalam
            website dan sistem digital — dari chatbot cerdas hingga otomatisasi
            workflow AI end-to-end.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article
                key={service.id}
                className={`surface-card service-card reveal ${
                  service.popular ? "popular" : ""
                }`}
                style={{ "--delay": `${(index % 3) * 0.08}s` }}
              >
                {service.popular && (
                  <div className="popular-badge">
                    <Star size={12} strokeWidth={2} aria-hidden="true" />
                    <span>Populer</span>
                  </div>
                )}

                <div className="service-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.8} />
                </div>

                <h3 className="service-title">{service.title}</h3>

                <p className="service-description">{service.description}</p>

                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature} className="service-feature">
                      <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-footer">
                  <span className="service-price">{service.priceNote}</span>
                  <a
                    href="#contact"
                    className="btn btn-outline service-cta"
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById("contact");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <span>Mulai Proyek</span>
                    <ArrowRight
                      size={14}
                      strokeWidth={2}
                      className="icon-shift"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="services-process reveal" style={{ "--delay": "0.2s" }}>
          <h3 className="process-title">Proses Kerja Saya</h3>
          <div className="process-steps">
            {[
              {
                number: "01",
                title: "Discovery & Konsultasi",
                description:
                  "Memahami kebutuhan bisnis, pain points, dan goal AI Anda melalui sesi discovery mendalam.",
              },
              {
                number: "02",
                title: "Arsitektur & Proposal",
                description:
                  "Mendesain solusi teknis, estimasi biaya, timeline, dan roadmap ke production.",
              },
              {
                number: "03",
                title: "Prototyping Cepat",
                description:
                  "Membangun MVP/interactive demo dalam 1-2 minggu untuk validasi stakeholder.",
              },
              {
                number: "04",
                title: "Development & Deploy",
                description:
                  "Pengembangan production-ready dengan testing, observability, dan dokumentasi.",
              },
              {
                number: "05",
                title: "Handoff & Support",
                description:
                  "Knowledge transfer, training tim Anda, dan support pasca-launch.",
              },
            ].map((step, index) => (
              <div
                key={step.number}
                className="process-step"
                style={{ "--delay": `${index * 0.06}s` }}
              >
                <div className="process-number">{step.number}</div>
                <div className="process-content">
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="services-cta reveal" style={{ "--delay": "0.3s" }}>
          <div className="cta-card">
            <h3>Siap Memulai Integrasi AI?</h3>
            <p>
              Diskusikan ide Anda tanpa komitmen. Saya bantu validasi feasibility,
              estimasi biaya, dan roadmap teknis — gratis konsultasi 30 menit.
            </p>
            <a
              href="#contact"
              className="btn btn-primary cta-button"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowRight
                size={16}
                strokeWidth={2}
                className="icon-shift"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}