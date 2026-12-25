"use client";

import { Calendar, MapPin, Briefcase } from "lucide-react";
import { experiencesData } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">
            Pengalaman operasional di{" "}
            <span className="accent-text">lingkungan produksi.</span>
          </h2>

          <p className="section-description">
            Pengalaman praktis di lingkungan industri manufaktur dengan fokus
            pada kualitas dan koordinasi tim.
          </p>
        </div>

        <div className="experience-list">
          {experiencesData.map((exp, index) => (
            <article
              key={exp.company}
              className="surface-card experience-card reveal"
              style={{ "--delay": `${index * 0.08}s` }}
            >
              <div className="experience-meta">
                <p className="experience-period">
                  <Calendar size={14} strokeWidth={2} aria-hidden="true" />
                  <span>{exp.period}</span>
                </p>
                <p className="experience-location">
                  <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                  <span>{exp.location}</span>
                </p>
              </div>

              <div className="experience-body">
                <div className="experience-title-row">
                  <div className="experience-company-icon" aria-hidden="true">
                    <Briefcase size={18} strokeWidth={1.9} />
                  </div>
                  <div>
                    <h3>{exp.company}</h3>
                    <p className="experience-role">{exp.role}</p>
                  </div>
                </div>

                <ul className="detail-list">
                  {exp.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
