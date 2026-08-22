import {
  featuredProjects,
  profileData,
  qolUtilities,
  hardwareInterests,
} from "@/data/portfolio";
import { getRepoStars } from "@/utils/github";
import { ProjectCard } from "@/components/ProjectCard";
import { UtilityCard } from "@/components/UtilityCard";
import {
  MapPin,
  Briefcase,
  Layers,
  Sparkles,
  Cpu,
  Keyboard,
  ArrowUpRight,
} from "lucide-react";
import Image from "next/image";

export const revalidate = 3600; // Revalidate live stars every hour

export default async function HomePage() {
  // Fetch live star counts for all projects in parallel
  const starsResults = await Promise.all(
    featuredProjects.map(async (project) => {
      const stars = await getRepoStars(project.owner, project.repo);
      return { id: project.id, stars };
    })
  );

  const starsMap = new Map(
    starsResults.map((item) => [item.id, item.stars])
  );

  return (
    <div className="space-y-16">
      {/* Hero / About Section */}
      <section className="space-y-8">
        <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Building distributed software & hardware
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
              Akarsh Jain
            </h1>
            <p className="text-lg text-slate-400 font-medium">
              Software Engineer & Maker
            </p>
          </div>

          <div className="relative group">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden ring-2 ring-sky-500/30 group-hover:ring-sky-400 transition-all duration-300 shadow-xl shadow-sky-950/40 relative">
              <img
                src={profileData.avatarUrl}
                alt="Akarsh Jain"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>

        {/* Quick Meta Badges */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800">
            <MapPin className="w-3.5 h-3.5 text-sky-400" />
            <span>{profileData.location}</span>
          </div>
          <a
            href={profileData.experience[0].companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-sky-500/40 hover:text-slate-200 transition-colors"
          >
            <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
            <span>DEFX, Singapore (Remote)</span>
            <ArrowUpRight className="w-3 h-3 text-slate-500" />
          </a>
          <a
            href={profileData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-sky-500/40 hover:text-slate-200 transition-colors"
          >
            <svg
              className="w-3.5 h-3.5 fill-current text-slate-200"
              viewBox="0 0 24 24"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span>@akarsh1995</span>
          </a>
        </div>

        {/* Bio paragraphs */}
        <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed text-base space-y-4">
          {profileData.bio.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
              <Layers className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-semibold text-white tracking-tight">
              Featured Projects
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">Live GitHub Stars</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              stars={starsMap.get(project.id) ?? null}
            />
          ))}
        </div>
      </section>

      {/* Quality of Life Utilities */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white tracking-tight">
              Quality of Life Utilities
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Encrypted secret & password stores created for fast, zero-footprint terminal workflows.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {qolUtilities.map((utility) => (
            <UtilityCard key={utility.id} utility={utility} />
          ))}
        </div>
      </section>

      {/* Hardware & Keyboards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Keyboard className="w-4 h-4" />
          </div>
          <h2 className="text-xl font-semibold text-white tracking-tight">
            Custom Hardware & Keyboards
          </h2>
        </div>

        {hardwareInterests.map((item, idx) => (
          <div
            key={idx}
            className="glass-card rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <h3 className="font-semibold text-slate-200">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
                {item.description}
              </p>
            </div>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-mono border border-slate-700 transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>{item.linkText}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="pt-12 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
        <p>© {new Date().getFullYear()} Akarsh Jain. Built with Next.js & SST v3.</p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/akarsh1995"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-300 transition-colors"
          >
            GitHub
          </a>
          <span>•</span>
          <a
            href="https://app.defx.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-300 transition-colors"
          >
            DEFX
          </a>
        </div>
      </footer>
    </div>
  );
}
