import { ArrowUpRight, Download } from "lucide-react";

interface Props {
  href: string;
  downloadName: string;
}

/** Real links to the real PDF: no fake interactions. */
export default function ResumeDownload({ href, downloadName }: Props) {
  return (
    <div className="skills-resume bg-neutral-100">
      <div className="skills-resume__text">
        <h3 className="skills-resume__title">Want the complete picture?</h3>
        <p className="skills-resume__copy">
          Explore my experience, projects, education, and technical background in
          my resume.
        </p>
      </div>

      <div className="skills-resume__actions">
        <a
          className="skills-btn skills-btn--solid"
          href={href}
          download={downloadName}
        >
          Download resume <Download size={18} aria-hidden="true" />
        </a>
        <a
          className="skills-btn skills-btn--line"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          View resume <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}