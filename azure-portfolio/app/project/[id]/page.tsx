import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projectsData } from "@/lib/data";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    id: String(project.id),
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projectsData.find((p) => String(p.id) === id);

  if (!project) {
    notFound();
  }

  return (
    <main className="container" style={{ paddingBlock: "96px" }}>
      <Link
        href="/#projects"
        className="btn btn-outline"
        style={{ marginBottom: "32px" }}
      >
        <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
        <span>Kembali ke Proyek</span>
      </Link>

      <article
        className="surface-card"
        style={{ maxWidth: "720px", padding: "36px" }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "var(--color-secondary)",
            marginBottom: "12px",
          }}
        >
          {project.category}
        </p>
        <h1
          style={{
            fontSize: "var(--text-3xl)",
            marginBottom: "16px",
          }}
        >
          {project.title}
        </h1>
        <p
          style={{
            color: "var(--color-text-muted)",
            lineHeight: "var(--leading-relaxed)",
            marginBottom: "24px",
          }}
        >
          {project.detailDescription}
        </p>
        <div className="tags">
          {project.detailTech.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>
      </article>
    </main>
  );
}
