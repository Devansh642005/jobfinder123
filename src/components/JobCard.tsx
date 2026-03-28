import { motion } from "framer-motion";
import { MapPin, IndianRupee, Briefcase, Clock, Bookmark, ExternalLink, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MatchedJob, Job } from "@/data/jobs";

interface JobCardProps {
  job: MatchedJob | Job;
  index: number;
  onBookmark?: (id: number) => void;
  bookmarked?: boolean;
  onApply?: (id: number) => void;
}

function isMatched(job: MatchedJob | Job): job is MatchedJob {
  return "matchPercentage" in job;
}

export function JobCard({ job, index, onBookmark, bookmarked, onApply }: JobCardProps) {
  const matched = isMatched(job);
  const pct = matched ? job.matchPercentage : 0;
  const matchColor = pct >= 70 ? "hsl(160, 84%, 39%)" : pct >= 40 ? "hsl(38, 92%, 50%)" : "hsl(0, 72%, 51%)";
  const matchClass = matched
    ? pct >= 70 ? "match-high" : pct >= 40 ? "match-medium" : "match-low"
    : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card glass-card-hover gradient-border rounded-2xl p-6 group relative overflow-hidden"
    >
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-muted/80 flex items-center justify-center text-2xl ring-1 ring-border group-hover:ring-primary/20 transition-all">
              {job.logo}
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors text-[15px] leading-snug">
                {job.title}
              </h3>
              <p className="text-sm text-muted-foreground">{job.company}</p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5">
            {matched && (
              <div className="relative w-11 h-11">
                <svg className="w-11 h-11 -rotate-90" viewBox="0 0 44 44">
                  <circle cx="22" cy="22" r="18" fill="none" stroke="hsl(var(--muted))" strokeWidth="3" />
                  <circle
                    cx="22" cy="22" r="18" fill="none"
                    stroke={matchColor}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={`${pct * 1.13} 113`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <span className={`absolute inset-0 flex items-center justify-center text-[10px] font-bold ${matchClass}`}>
                  {pct}%
                </span>
              </div>
            )}
            {job.trending && (
              <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary ring-1 ring-primary/20">
                <TrendingUp className="h-2.5 w-2.5" /> HOT
              </span>
            )}
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-3.5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>
          <span className="flex items-center gap-1"><IndianRupee className="h-3 w-3" />{job.salary}</span>
          <span className="flex items-center gap-1"><Briefcase className="h-3 w-3" />{job.type}</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{job.experience}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">{job.description}</p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {job.skills.slice(0, 6).map(s => {
            const isSkillMatched = matched && job.matchedSkills.includes(s);
            return (
              <span key={s} className={`text-[11px] px-2.5 py-1 rounded-full font-medium ${isSkillMatched ? "skill-tag-matched" : "skill-tag-missing"}`}>
                {s}
              </span>
            );
          })}
          {job.skills.length > 6 && (
            <span className="text-[11px] px-2.5 py-1 rounded-full font-medium text-muted-foreground bg-muted">
              +{job.skills.length - 6}
            </span>
          )}
        </div>

        {/* Skill gap suggestion */}
        {matched && job.missingSkills.length > 0 && (
          <div className="mb-4 p-3 rounded-xl bg-muted/40 border border-border/50">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-primary mb-2">
              <Sparkles className="h-3 w-3" /> Learn to boost your match
            </div>
            <div className="flex flex-wrap gap-1">
              {job.missingSkills.slice(0, 3).map(s => (
                <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-warning/10 text-warning border border-warning/15 font-medium">{s}</span>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-1">
          <Button
            variant="hero"
            size="sm"
            className="rounded-xl text-xs h-9"
            onClick={() => onApply?.(job.id)}
          >
            Apply Now <ExternalLink className="h-3 w-3" />
          </Button>
          <button
            onClick={() => onBookmark?.(job.id)}
            className="p-2.5 rounded-xl hover:bg-muted transition-all duration-300 group/bk"
          >
            <Bookmark className={`h-4 w-4 transition-all ${bookmarked ? "fill-primary text-primary scale-110" : "text-muted-foreground group-hover/bk:text-primary"}`} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
