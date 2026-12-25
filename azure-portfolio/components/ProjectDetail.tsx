"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface ProjectDetailProps {
  project: {
    id: number;
    title: string;
    category: string;
    detailDescription: string;
    detailTech: string[];
  };
  onClose: () => void;
}

export default function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    const handleClose = () => onClose();
    dialog?.addEventListener("close", handleClose);
    return () => {
      dialog?.removeEventListener("close", handleClose);
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, [onClose]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="projectModal"
      aria-labelledby="modalTitle"
      onClick={handleBackdropClick}
    >
      <button
        type="button"
        className="modal-close"
        id="closeModal"
        aria-label="Tutup detail proyek"
        onClick={onClose}
      >
        <X size={20} strokeWidth={2} aria-hidden="true" />
      </button>

      <span className="modal-category">{project.category}</span>

      <h3 id="modalTitle">{project.title}</h3>

      <p>{project.detailDescription}</p>

      <div className="tags" id="modalTags">
        {project.detailTech.map((tech) => (
          <span key={tech} className="tag">
            {tech}
          </span>
        ))}
      </div>
    </dialog>
  );
}
