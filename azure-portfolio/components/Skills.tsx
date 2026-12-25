"use client";

import { Network, Code2, Cpu, Users } from "lucide-react";
import { skillGroupsData, type SkillGroup } from "@/lib/data";

const skillIcons: Record<SkillGroup["id"], typeof Network> = {
  network: Network,
  software: Code2,
  hardware: Cpu,
  collaboration: Users,
};

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">
            Perangkat Kerja &amp;{" "}
            <span className="accent-text">Kompetensi.</span>
          </h2>

          <p className="section-description">
            Keterampilan dan alat kerja yang saya kuasai berdasarkan pendidikan
            dan pengalaman praktik.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroupsData.map((skill, index) => {
            const Icon = skillIcons[skill.id];
            return (
              <article
                key={skill.id}
                className="surface-card skill-card reveal"
                style={{ "--delay": `${(index % 2) * 0.08}s` }}
              >
                <div className="skill-head">
                  <Icon
                    size={20}
                    strokeWidth={1.9}
                    className="skill-head-icon"
                    aria-hidden="true"
                  />
                  <h3>{skill.title}</h3>
                </div>

                <p>{skill.description}</p>

                <div className="tags">
                  {skill.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
