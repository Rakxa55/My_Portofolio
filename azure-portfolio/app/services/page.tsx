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
  Sparkles,
  Brain,
  BarChart3,
  Layers,
  Target,
  Shield,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { servicesData, type ServiceItem } from "@/lib/data";
import { useState, useEffect, useRef } from "react";

const serviceIcons: Record<ServiceItem["icon"], typeof MessageSquare> = {
  MessageSquare,
  Zap,
  Search,
  PenTool,
  Cpu,
  Rocket,
};

const featureIcons: Record<string, typeof Brain> = {
  Brain,
  BarChart3,
  Layers,
  Target,
  Shield,
  Sparkles,
};

export default function ServicesPage() {
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedService((prev) => (prev === id ? null : id));
  };

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero" aria-labelledby="services-hero-title">
        <div className="container">
          <div
            className="hero-content reveal"
            style={{ "--delay": "0s" }}
            data-reveal={isVisible ? "visible" : undefined}
          >
            <div className="hero-badge">
              <Sparkles size={16} aria-hidden="true" />
              <span>Layanan AI Web Integration</span>
            </div>
            <h1 id="services-hero-title" className="hero-title">
              Layanan <span className="accent-text">AI</span> yang Saya Tawarkan
            </h1>
            <p className="hero-description">
              Dari chatbot cerdas hingga otomatisasi workflow AI end-to-end —
              saya membantu bisnis mengintegrasikan kecerdasan buatan ke dalam
              website dan sistem digital dengan pendekatan yang praktis,
              scalable, dan production-ready.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-value">6+</span>
                <span className="stat-label">Layanan AI</span>
              </div>
              <div className="stat-divider" aria-hidden="true" />
              <div className="stat-item">
                <span className="stat-value">1-2</span>
                <span className="stat-label">Minggu MVP</span>
              </div>
              <div className="stat-divider" aria-hidden="true" />
              <div className="stat-item">
                <span className="stat-value">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating animated shapes */}
        <div className="hero-shapes" aria-hidden="true">
          <div className="shape shape-1" style={{ transform: `translateY(${scrollY * 0.1}px)` }} />
          <div className="shape shape-2" style={{ transform: `translateY(${scrollY * -0.08}px)` }} />
          <div className="shape shape-3" style={{ transform: `translateY(${scrollY * 0.12}px)` }} />
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section" aria-labelledby="services-grid-title">
        <div className="container">
          <div
            className="section-header reveal"
            style={{ "--delay": "0.1s" }}
            data-reveal={isVisible ? "visible" : undefined}
          >
            <h2 id="services-grid-title" className="section-title">
              Pilih Layanan yang <span className="accent-text">Cocok</span> untuk Bisnis Anda
            </h2>
            <p className="section-description">
              Setiap layanan dirancang modular — bisa dikombinasikan atau di-custom
              sesuai kebutuhan spesifik tim dan produk Anda.
            </p>
          </div>

          <div className="services-grid" role="list">
            {servicesData.map((service, index) => {
              const Icon = serviceIcons[service.icon];
              const isExpanded = expandedService === service.id;
              return (
                <article
                  key={service.id}
                  className={`surface-card service-card-detailed reveal ${
                    service.popular ? "popular" : ""
                  } ${isExpanded ? "expanded" : ""}`}
                  style={{ "--delay": `${(index % 6) * 0.08}s` }}
                  data-reveal={isVisible ? "visible" : undefined}
                  role="listitem"
                >
                  {service.popular && (
                    <div className="popular-badge">
                      <Star size={12} strokeWidth={2} aria-hidden="true" />
                      <span>Populer</span>
                    </div>
                  )}

                  <div className="service-header">
                    <div className="service-icon" aria-hidden="true">
                      <Icon size={28} strokeWidth={1.8} />
                    </div>
                    <div className="service-meta">
                      <h3 className="service-title">{service.title}</h3>
                      <span className="service-price">{service.priceNote}</span>
                    </div>
                  </div>

                  <p className="service-description">{service.description}</p>

                  <ul className="service-features">
                    {service.features.map((feature, fIndex) => (
                      <li
                        key={`${service.id}-${fIndex}`}
                        className="service-feature"
                        style={{
                          transitionDelay: `${fIndex * 0.04}s`,
                          opacity: isExpanded ? 1 : fIndex < 3 ? 1 : 0,
                          maxHeight: isExpanded ? "none" : fIndex < 3 ? "none" : 0,
                          overflow: "hidden",
                        }}
                      >
                        <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {!isExpanded && service.features.length > 3 && (
                    <button
                      className="expand-trigger"
                      onClick={() => toggleExpand(service.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`${service.id}-features`}
                    >
                      <span>Lihat semua fitur ({service.features.length})</span>
                      <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
                    </button>
                  )}

                  {isExpanded && (
                    <button
                      className="expand-trigger collapse"
                      onClick={() => toggleExpand(service.id)}
                      aria-expanded={isExpanded}
                    >
                      <span>Tutup</span>
                      <ChevronUp size={16} strokeWidth={2} aria-hidden="true" />
                    </button>
                  )}

                  <div className="service-footer">
                    <a
                      href="#contact"
                      className={`btn ${
                        service.popular ? "btn-primary" : "btn-outline"
                      } service-cta`}
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById("contact");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      <span>
                        {service.popular ? "Mulai Sekarang" : "Diskusikan Proyek"}
                      </span>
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
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section" aria-labelledby="process-title">
        <div className="container">
          <div
            className="section-header reveal"
            style={{ "--delay": "0.1s" }}
            data-reveal={isVisible ? "visible" : undefined}
          >
            <h2 id="process-title" className="section-title">
              Proses Kerja <span className="accent-text">Transparan</span> & Terstruktur
            </h2>
            <p className="section-description">
              Dari discovery hingga handoff — setiap tahap didokumentasikan,
              dikoordinasikan, dan divalidasi bersama tim Anda.
            </p>
          </div>

          <div className="process-timeline">
            {[
              {
                number: "01",
                icon: Target,
                title: "Discovery & Konsultasi",
                description:
                  "Sesi mendalam 60-90 menit untuk memahami pain points, goal bisnis, constraint teknis, dan expected outcome. Output: Brief teknis & feasibility initial.",
                deliverables: [
                  "Business requirement document",
                  "Technical feasibility assessment",
                  "Rough effort & cost estimation",
                ],
              },
              {
                number: "02",
                icon: Layers,
                title: "Arsitektur & Proposal",
                description:
                  "Mendesain solusi end-to-end: arsitektur data flow, pemilihan model/LLM, vector DB, orchestration layer, dan integration points. Output: Technical proposal & roadmap.",
                deliverables: [
                  "System architecture diagram",
                  "Tech stack recommendation",
                  "Detailed timeline & milestone",
                  "Cost breakdown per phase",
                ],
              },
              {
                number: "03",
                icon: Sparkles,
                title: "Prototyping Cepat (MVP)",
                description:
                  "Build interactive demo dalam 1-2 minggu: core flow, prompt engineering, RAG pipeline, atau agent loop. Deploy ke preview environment untuk stakeholder testing.",
                deliverables: [
                  "Working prototype (Vercel/Railway)",
                  "Interactive demo link",
                  "Prompt & config documentation",
                  "Stakeholder feedback form",
                ],
              },
              {
                number: "04",
                icon: Shield,
                title: "Development & Deploy",
                description:
                  "Production-grade development: testing (unit, integration, evals), observability (logging, tracing, cost tracking), security hardening, CI/CD pipeline.",
                deliverables: [
                  "Production codebase (GitHub/GitLab)",
                  "CI/CD pipeline config",
                  "Monitoring & alerting setup",
                  "API documentation (OpenAPI)",
                  "Runbook & incident response",
                ],
              },
              {
                number: "05",
                icon: Brain,
                title: "Handoff & Support",
                description:
                  "Knowledge transfer session, training tim internal, dokumentasi lengkap, dan support pasca-launch 30 hari. Optional: retainer untuk improvement berkelanjutan.",
                deliverables: [
                  "Technical handoff session (recorded)",
                  "Complete documentation wiki",
                  "Team training materials",
                  "30-day post-launch support",
                  "Optional: Monthly retainer",
                ],
              },
            ].map((step, index) => (
              <div
                key={step.number}
                className="process-step-detailed reveal"
                style={{ "--delay": `${index * 0.08 + 0.1}s` }}
                data-reveal={isVisible ? "visible" : undefined}
              >
                <div className="step-connector" aria-hidden="true">
                  <div className="step-dot" />
                  {index < 4 && <div className="step-line" />}
                </div>
                <div className="step-content">
                  <div className="step-header">
                    <div className="step-number-badge">
                      <span>{step.number}</span>
                    </div>
                    <div className="step-icon" aria-hidden="true">
                      <step.icon size={20} strokeWidth={2} />
                    </div>
                    <h3 className="step-title">{step.title}</h3>
                  </div>
                  <p className="step-description">{step.description}</p>
                  <ul className="step-deliverables">
                    {step.deliverables.map((deliverable, dIndex) => (
                      <li key={dIndex} className="deliverable-item">
                        <Check size={12} strokeWidth={2.2} aria-hidden="true" />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack / Approach Section */}
      <section className="approach-section" aria-labelledby="approach-title">
        <div className="container">
          <div
            className="section-header reveal"
            style={{ "--delay": "0.1s" }}
            data-reveal={isVisible ? "visible" : undefined}
          >
            <h2 id="approach-title" className="section-title">
              Pendekatan & <span className="accent-text">Teknologi</span> yang Digunakan
            </h2>
            <p className="section-description">
              Saya tidak mengunci Anda ke satu vendor. Semua solusi dibangun
              dengan arsitektur vendor-agnostic yang memudahkan migrasi
              dan optimasi biaya di masa depan.
            </p>
          </div>

          <div className="approach-grid">
            {[
              {
                icon: Brain,
                title: "Multi-LLM Strategy",
                description:
                  "OpenAI, Anthropic, Gemini, dan open-source (Llama, Mistral) — pilih model terbaik per use-case, bukan vendor lock-in.",
                highlights: ["Model routing otomatis", "Cost optimization per task", "Fallback chain built-in"],
              },
              {
                icon: Layers,
                title: "RAG-First Architecture",
                description:
                  "Retrieval-Augmented Generation sebagai fondasi — grounding jawaban pada data Anda, bukan hallucination.",
                highlights: ["Hybrid search (keyword + vector)", "Re-ranking untuk presisi", "Citation & source tracking"],
              },
              {
                icon: BarChart3,
                title: "Observability & Evals",
                description:
                  "Production-ready dari hari pertama: logging, tracing, cost tracking, dan automated evaluation pipeline.",
                highlights: ["Langfuse / LangSmith integration", "Custom eval metrics", "Cost & latency dashboards"],
              },
              {
                icon: Target,
                title: "Structured Output & Function Calling",
                description:
                  "JSON Schema, Zod validation, dan tool use patterns — AI yang output-nya bisa dipakai langsung sistem Anda.",
                highlights: ["Type-safe AI responses", "Function calling patterns", "Streaming structured output"],
              },
              {
                icon: Shield,
                title: "Security & Privacy by Design",
                description:
                  "Data isolation, PII redaction, prompt injection guard, dan compliance-ready (GDPR, data residency).",
                highlights: ["PII detection & redaction", "Prompt injection mitigation", "Audit logging"],
              },
              {
                icon: Sparkles,
                title: "Rapid Iteration Cycle",
                description:
                  "Feedback loop cepat: prototype → eval → deploy → monitor → improve. Siklus 1-2 minggu per iterasi.",
                highlights: ["A/B prompt testing", "Automated regression evals", "Feature flags untuk AI"],
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="approach-card surface-card reveal"
                style={{ "--delay": `${index * 0.06}s` }}
                data-reveal={isVisible ? "visible" : undefined}
              >
                <div className="approach-icon" aria-hidden="true">
                  <item.icon size={24} strokeWidth={1.8} />
                </div>
                <h3 className="approach-title">{item.title}</h3>
                <p className="approach-description">{item.description}</p>
                <ul className="approach-highlights">
                  {item.highlights.map((h, hIndex) => (
                    <li key={hIndex}>
                      <Check size={12} strokeWidth={2.2} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" aria-labelledby="faq-title">
        <div className="container">
          <div
            className="section-header reveal"
            style={{ "--delay": "0.1s" }}
            data-reveal={isVisible ? "visible" : undefined}
          >
            <h2 id="faq-title" className="section-title">
              Pertanyaan <span className="accent-text">Yang Sering Diajukan</span>
            </h2>
          </div>

          <div className="faq-grid">
            {[
              {
                q: "Berapa lama waktu development typical?",
                a: "MVP/prototype: 1-2 minggu. Production-ready: 4-8 minggu tergantung kompleksitas. Saya selalu deliver incremental value — jadi Anda bisa test & feedback sejak minggu ke-1.",
              },
              {
                q: "Apakah data saya aman & private?",
                a: "Ya. Saya implement PII redaction, data isolation per client, dan tidak menggunakan data Anda untuk training. Bisa deploy di VPC/on-prem Anda jika perlu compliance ketat.",
              },
              {
                q: "Bagaimana estimasi biaya AI (token/API cost)?",
                a: "Saya provide cost estimation upfront berdasarkan expected volume, model choice, dan optimization (caching, routing, smaller models untuk task sederhana). Transparan, no surprise bill.",
              },
              {
                q: "Bisa integrate dengan stack existing (Next.js, Python, dll)?",
                a: "Bisa. Saya build REST/GraphQL API wrapper, SDK, atau embed langsung ke codebase Anda. Stack: Next.js, Python/FastAPI, Node.js, Go — whatever tim Anda pakai.",
              },
              {
                q: "Apa bedanya pakai jasa Anda vs bangun in-house?",
                a: "Time-to-value: minggu bukan bulan. Expertise: sudah hit edge cases (hallucination, cost spike, prompt injection, eval). Fokus Anda: bisnis. Fokus saya: AI engineering.",
              },
              {
                q: "Apakah ada support pasca-launch?",
                a: "Ya, 30 hari support inklusi: bug fix, prompt tuning, cost optimization, dan knowledge transfer. Optional: monthly retainer untuk continuous improvement & model upgrade.",
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="faq-item surface-card reveal"
                style={{ "--delay": `${index * 0.05}s` }}
                data-reveal={isVisible ? "visible" : undefined}
              >
                <summary className="faq-question">
                  <span>{faq.q}</span>
                  <ChevronDown size={18} strokeWidth={2} aria-hidden="true" />
                </summary>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" aria-labelledby="cta-title">
        <div className="container">
          <div
            className="cta-card reveal"
            style={{ "--delay": "0.1s" }}
            data-reveal={isVisible ? "visible" : undefined}
          >
            <div className="cta-glow" aria-hidden="true" />
            <h2 id="cta-title" className="cta-title">
              Siap Memulai <span className="accent-text">Integrasi AI</span>?
            </h2>
            <p className="cta-description">
              Diskusikan ide Anda tanpa komitmen. Saya bantu validasi feasibility,
              estimasi biaya realistis, dan roadmap teknis — gratis konsultasi 30 menit.
            </p>
            <div className="cta-actions">
              <a
                href="#contact"
                className="btn btn-primary btn-lg cta-button"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>Jadwalkan Konsultasi Gratis</span>
                <ArrowRight
                  size={18}
                  strokeWidth={2}
                  className="icon-shift"
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://wa.me/6285882915269?text=Halo%20Galih%2C%20saya%20tertarik%20dengan%20layanan%20AI%20Web%20Integration%20Anda."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-lg"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>Chat via WhatsApp</span>
              </a>
            </div>
            <p className="cta-note">
              Atau email ke <a href="mailto:madusenogalih@gmail.com" className="cta-email">madusenogalih@gmail.com</a> —
              biasanya balas dalam 2-4 jam jam kerja.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}