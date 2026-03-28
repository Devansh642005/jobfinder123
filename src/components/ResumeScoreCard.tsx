import { motion } from "framer-motion";
import { TrendingUp, Lightbulb } from "lucide-react";

interface ScoreCategory {
  label: string;
  score: number;
  weight: string;
  color: string;
}

interface ResumeScoreCardProps {
  skills: string[];
  resumeText: string;
}

function computeScore(skills: string[], text: string) {
  const lower = text.toLowerCase();

  // Skills score (30%) — based on number of recognized skills
  const skillScore = Math.min(100, Math.round((skills.length / 12) * 100));

  // Experience score (30%) — look for experience keywords
  const expKeywords = ["years", "experience", "worked", "developed", "built", "managed", "led", "designed", "implemented", "created", "contributed", "intern", "project"];
  const expHits = expKeywords.filter(k => lower.includes(k)).length;
  const expScore = Math.min(100, Math.round((expHits / 6) * 100));

  // Keywords score (20%) — industry-relevant terms
  const buzzwords = ["agile", "scrum", "ci/cd", "microservices", "cloud", "scalable", "performance", "optimization", "testing", "deployment", "architecture", "api", "database", "security", "analytics"];
  const kwHits = buzzwords.filter(k => lower.includes(k)).length;
  const kwScore = Math.min(100, Math.round((kwHits / 5) * 100));

  // Formatting score (20%) — based on text length and structure
  const hasGoodLength = text.length > 300;
  const hasSections = ["education", "skill", "experience", "project"].filter(s => lower.includes(s)).length;
  const fmtScore = Math.min(100, (hasGoodLength ? 40 : 10) + hasSections * 15);

  const overall = Math.round(skillScore * 0.3 + expScore * 0.3 + kwScore * 0.2 + fmtScore * 0.2);

  return { overall, skillScore, expScore, kwScore, fmtScore };
}

function getSuggestions(scores: ReturnType<typeof computeScore>, skills: string[]): string[] {
  const s: string[] = [];
  if (scores.skillScore < 60) s.push("Add more technical skills like cloud platforms (AWS, Azure)");
  if (scores.expScore < 60) s.push("Add more quantified achievements (e.g., 'reduced load time by 40%')");
  if (scores.kwScore < 60) s.push("Include industry keywords like Agile, CI/CD, Microservices");
  if (scores.fmtScore < 60) s.push("Add clear sections: Education, Experience, Skills, Projects");
  if (!skills.some(s => ["AWS", "Azure", "GCP", "Docker"].includes(s))) s.push("Include cloud/DevOps skills — high demand in Chennai");
  if (scores.overall >= 80) s.push("Great resume! Consider adding links to GitHub or portfolio");
  return s.slice(0, 4);
}

export function ResumeScoreCard({ skills, resumeText }: ResumeScoreCardProps) {
  const scores = computeScore(skills, resumeText);
  const suggestions = getSuggestions(scores, skills);

  const categories: ScoreCategory[] = [
    { label: "Skills", score: scores.skillScore, weight: "30%", color: "from-primary to-accent" },
    { label: "Experience", score: scores.expScore, weight: "30%", color: "from-success to-info" },
    { label: "Keywords", score: scores.kwScore, weight: "20%", color: "from-warning to-destructive" },
    { label: "Formatting", score: scores.fmtScore, weight: "20%", color: "from-info to-primary" },
  ];

  const overallColor = scores.overall >= 70 ? "text-success" : scores.overall >= 40 ? "text-warning" : "text-destructive";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-6 mb-8"
    >
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="h-5 w-5 text-primary" />
        <h3 className="font-display text-lg font-semibold text-foreground">Resume Score</h3>
      </div>

      {/* Overall Score Circle */}
      <div className="flex items-center gap-8 mb-8">
        <div className="relative w-28 h-28 flex-shrink-0">
          <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(var(--muted))" strokeWidth="6" />
            <motion.circle
              cx="50" cy="50" r="42" fill="none"
              stroke="url(#scoreGrad)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${scores.overall * 2.64} 264`}
              initial={{ strokeDasharray: "0 264" }}
              animate={{ strokeDasharray: `${scores.overall * 2.64} 264` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(245, 82%, 67%)" />
                <stop offset="100%" stopColor="hsl(280, 65%, 60%)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              className={`text-3xl font-display font-bold ${overallColor}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {scores.overall}
            </motion.span>
            <span className="text-[10px] text-muted-foreground font-medium">/ 100</span>
          </div>
        </div>

        <div className="flex-1 space-y-3">
          {categories.map((cat, i) => (
            <div key={cat.label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">{cat.label} <span className="text-muted-foreground/60">({cat.weight})</span></span>
                <span className="text-foreground font-semibold">{cat.score}/100</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.score}%` }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="p-4 rounded-xl bg-muted/40 border border-border/50">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="h-4 w-4 text-warning" />
            <span className="text-sm font-semibold text-foreground">Suggestions to Improve</span>
          </div>
          <ul className="space-y-2">
            {suggestions.map((s, i) => (
              <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}
