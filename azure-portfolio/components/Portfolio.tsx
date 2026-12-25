"use client";

type CustomStyle = React.CSSProperties & {
  [key: `--${string}`]: string;
};

interface PortfolioItemProps {
  id: number;
  title: string;
  preview: string;
  mockupTitle: string;
  description: string;
  tags: string[];
  onClick: () => void;
  delay?: string;
}

const delayStyle = (delay: string): CustomStyle => ({ "--delay": delay });

const heightStyle = (height: string): CustomStyle => ({ "--height": height });

export default function PortfolioItem({
  title,
  preview,
  mockupTitle,
  description,
  tags,
  onClick,
  delay = "0s",
}: PortfolioItemProps) {
  return (
    <article
      className="glass-card project-card reveal"
      style={delayStyle(delay)}
    >
      <div className={`project-preview ${preview}`}>
        <div className="preview-mockup">
          <div className="mockup-title">{mockupTitle}</div>
          <div className="mockup-chart">
            {[35, 55, 42, 75, 60, 85, 100].map((value, i) => (
              <span key={i} style={heightStyle(`${value}%`)}></span>
            ))}
          </div>
        </div>
      </div>

      <div className="project-body">
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="tags">
          {tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        <button className="project-link" onClick={onClick}>
          View Project
          <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </button>
      </div>
    </article>
  );
}
