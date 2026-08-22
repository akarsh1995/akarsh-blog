import { Project } from "@/data/portfolio";
import { Star, ExternalLink, GitFork } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  stars: number | null;
}

export function ProjectCard({ project, stars }: ProjectCardProps) {
  const displayStars = stars !== null ? stars : project.defaultStars;

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group glass-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden"
    >
      {/* Top row */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-lg text-slate-100 group-hover:text-sky-300 transition-colors">
              {project.title}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-amber-300">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{displayStars}</span>
            </span>
            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-sky-400 transition-colors" />
          </div>
        </div>

        <p className="text-sm font-medium text-sky-400/90 mb-2">
          {project.tagline}
        </p>

        <p className="text-sm text-slate-400 leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Bottom Tags */}
      <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-slate-800/60">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-0.5 rounded-md bg-slate-900/60 text-slate-300 border border-slate-800"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
}
