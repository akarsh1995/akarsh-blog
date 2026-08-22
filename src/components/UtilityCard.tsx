import { Utility } from "@/data/portfolio";
import { Key, Shield, Lock, ExternalLink, Terminal } from "lucide-react";

interface UtilityCardProps {
  utility: Utility;
}

export function UtilityCard({ utility }: UtilityCardProps) {
  const renderIcon = () => {
    switch (utility.iconType) {
      case "key":
        return <Key className="w-5 h-5 text-amber-400" />;
      case "shield":
        return <Shield className="w-5 h-5 text-emerald-400" />;
      case "lock":
        return <Lock className="w-5 h-5 text-sky-400" />;
      default:
        return <Terminal className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <a
      href={utility.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group glass-card rounded-xl p-5 flex flex-col justify-between transition-all duration-300"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-slate-800/80 border border-slate-700/60">
              {renderIcon()}
            </div>
            <h4 className="font-mono font-medium text-slate-100 group-hover:text-sky-300 transition-colors">
              {utility.name}
            </h4>
          </div>
          <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-sky-400 transition-colors" />
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          {utility.description}
        </p>
      </div>

      <div className="mt-4 pt-3 flex items-center justify-between border-t border-slate-800/50 text-[11px] font-mono text-slate-500">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500/80 inline-block" />
          {utility.language}
        </span>
        <span className="text-slate-400 group-hover:text-slate-200 transition-colors">
          View on GitHub →
        </span>
      </div>
    </a>
  );
}
