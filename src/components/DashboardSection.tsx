import { motion } from "framer-motion";
import { BarChart3, Target, Zap, TrendingUp, Briefcase, Award, Flame } from "lucide-react";
import { JOBS } from "@/data/jobs";
import { useAuth } from "@/contexts/AuthContext";

interface DashboardSectionProps {
  bookmarks: number[];
  appliedJobs: number[];
  resumeSkills: string[];
}

export function DashboardSection({ bookmarks, appliedJobs, resumeSkills }: DashboardSectionProps) {
  const { profile } = useAuth();

  // Compute stats
  const matchedJobs = JOBS.filter(job => {
    const matched = job.skills.filter(s => resumeSkills.some(rs => rs.toLowerCase() === s.toLowerCase()));
    return matched.length / job.skills.length >= 0.3;
  });

  const avgMatch = matchedJobs.length > 0
    ? Math.round(matchedJobs.reduce((sum, job) => {
        const matched = job.skills.filter(s => resumeSkills.some(rs => rs.toLowerCase() === s.toLowerCase()));
        return sum + (matched.length / job.skills.length) * 100;
      }, 0) / matchedJobs.length)
    : 0;

  // Skill frequency across all jobs
  const skillFreq: Record<string, number> = {};
  JOBS.forEach(job => job.skills.forEach(s => { skillFreq[s] = (skillFreq[s] || 0) + 1; }));
  const topSkills = Object.entries(skillFreq).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const maxFreq = topSkills[0]?.[1] || 1;

  const streakDays = appliedJobs.length >= 3 ? 3 : appliedJobs.length;

  const stats = [
    { icon: Briefcase, label: "Jobs Applied", value: appliedJobs.length, color: "text-primary" },
    { icon: Target, label: "Avg Match", value: `${avgMatch}%`, color: "text-success" },
    { icon: TrendingUp, label: "Jobs Matched", value: matchedJobs.length, color: "text-info" },
    { icon: Award, label: "Saved", value: bookmarks.length, color: "text-warning" },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="text-xs text-primary uppercase tracking-widest font-medium mb-3 block">Dashboard</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Your <span className="gradient-text">Analytics</span>
          </h2>
          <p className="text-muted-foreground text-lg">Track your job search progress and skill strength</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl p-6 text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mx-auto mb-3">
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <p className="font-display text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Skills Demand Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="h-5 w-5 text-primary" />
              <h3 className="font-display text-lg font-semibold text-foreground">Most In-Demand Skills</h3>
            </div>
            <div className="space-y-3">
              {topSkills.map(([skill, count], i) => {
                const hasSkill = resumeSkills.some(s => s.toLowerCase() === skill.toLowerCase());
                return (
                  <div key={skill}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className={`font-medium ${hasSkill ? "text-success" : "text-muted-foreground"}`}>
                        {hasSkill ? "✓ " : ""}{skill}
                      </span>
                      <span className="text-muted-foreground">{count} jobs</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${hasSkill ? "bg-gradient-to-r from-success to-info" : "bg-gradient-to-r from-muted-foreground/30 to-muted-foreground/20"}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(count / maxFreq) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.08 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Gamification & Streak */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <Flame className="h-5 w-5 text-warning" />
              <h3 className="font-display text-lg font-semibold text-foreground">Achievements</h3>
            </div>

            {/* Streak */}
            <div className="p-4 rounded-xl bg-muted/40 border border-border/50 mb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="text-2xl">🔥</div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{streakDays} Day Streak</p>
                  <p className="text-xs text-muted-foreground">Keep applying to maintain your streak!</p>
                </div>
              </div>
              <div className="flex gap-1.5 mt-2">
                {[1, 2, 3, 4, 5, 6, 7].map(d => (
                  <div
                    key={d}
                    className={`h-2 flex-1 rounded-full ${d <= streakDays ? "bg-gradient-to-r from-warning to-destructive" : "bg-muted"}`}
                  />
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="space-y-3">
              {[
                { emoji: "🎯", title: "Profile Complete", desc: "Resume uploaded & analyzed", unlocked: resumeSkills.length > 0 },
                { emoji: "⭐", title: "First Application", desc: "Applied to your first job", unlocked: appliedJobs.length > 0 },
                { emoji: "🏆", title: "Top Candidate", desc: "Match score above 80%", unlocked: avgMatch >= 80 },
                { emoji: "📚", title: "Skill Master", desc: "10+ skills detected", unlocked: resumeSkills.length >= 10 },
                { emoji: "🔖", title: "Bookworm", desc: "Saved 5+ jobs", unlocked: bookmarks.length >= 5 },
              ].map(badge => (
                <div
                  key={badge.title}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                    badge.unlocked ? "bg-primary/5 ring-1 ring-primary/20" : "opacity-40"
                  }`}
                >
                  <span className="text-xl">{badge.emoji}</span>
                  <div>
                    <p className={`text-sm font-semibold ${badge.unlocked ? "text-foreground" : "text-muted-foreground"}`}>
                      {badge.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{badge.desc}</p>
                  </div>
                  {badge.unlocked && <CheckBadge />}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CheckBadge() {
  return (
    <div className="ml-auto w-6 h-6 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
      <Zap className="h-3 w-3 text-success" />
    </div>
  );
}
