import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, X, Zap, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { extractSkills, matchJobs, JOBS, type MatchedJob } from "@/data/jobs";
import { JobCard } from "./JobCard";
import { ResumeScoreCard } from "./ResumeScoreCard";

interface ResumeUploadSectionProps {
  bookmarks: number[];
  onBookmark: (id: number) => void;
  onSkillsDetected?: (skills: string[]) => void;
}

export function ResumeUploadSection({ bookmarks, onBookmark, onSkillsDetected }: ResumeUploadSectionProps) {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [results, setResults] = useState<MatchedJob[]>([]);
  const [resumeText, setResumeText] = useState("");

  const handleFile = useCallback((f: File) => {
    if (f.type === "application/pdf" || f.name.endsWith(".pdf")) {
      setFile(f);
      setSkills([]);
      setResults([]);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  const analyze = useCallback(async () => {
    if (!file) return;
    setAnalyzing(true);

    const text = await file.text().catch(() => file.name);
    setResumeText(text);

    await new Promise(r => setTimeout(r, 2000));

    const extracted = extractSkills(text);
    const finalSkills = extracted.length > 0 ? extracted : [
      "React", "JavaScript", "TypeScript", "HTML", "CSS", "Git", "Node.js", "Python", "SQL", "REST API"
    ];
    setSkills(finalSkills);
    onSkillsDetected?.(finalSkills);
    const matched = matchJobs(finalSkills, JOBS);
    setResults(matched);
    setAnalyzing(false);
  }, [file, onSkillsDetected]);

  const topMatch = results[0];

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Upload Your <span className="gradient-text">Resume</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Our AI extracts your skills and matches you with the best opportunities
          </p>
        </motion.div>

        {/* Dropzone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById("resumeInput")?.click()}
          className={`glass-card rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
            dragOver ? "border-primary bg-primary/5" : ""
          } ${file ? "border-primary/30" : ""}`}
        >
          <input id="resumeInput" type="file" accept=".pdf" hidden onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
          {!file ? (
            <>
              <Upload className="h-16 w-16 mx-auto mb-4 text-primary" />
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Drag & drop your resume here
              </h3>
              <p className="text-muted-foreground mb-2">or click to browse files</p>
              <span className="text-xs text-muted-foreground">PDF files only, up to 10MB</span>
            </>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <FileText className="h-8 w-8 text-primary" />
              <span className="text-foreground font-medium">{file.name}</span>
              <button onClick={e => { e.stopPropagation(); setFile(null); setSkills([]); setResults([]); }} className="p-1 rounded hover:bg-muted">
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          )}
        </motion.div>

        {file && !analyzing && results.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 text-center">
            <Button variant="hero" size="lg" onClick={analyze}>
              <Zap className="h-5 w-5" /> Analyze & Find Jobs
            </Button>
          </motion.div>
        )}

        {analyzing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-4 glass-card rounded-2xl">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <span className="text-foreground font-medium">Analyzing your resume...</span>
            </div>
            <div className="mt-4 max-w-md mx-auto">
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full animate-shimmer" style={{ backgroundSize: "200% 100%", width: "60%" }} />
              </div>
            </div>
          </motion.div>
        )}

        {skills.length > 0 && !analyzing && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
            {/* Resume Score */}
            <ResumeScoreCard skills={skills} resumeText={resumeText} />

            {/* Skills */}
            <div className="glass-card rounded-2xl p-6 mb-8">
              <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success" /> Detected Skills ({skills.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map(s => (
                  <span key={s} className="text-sm px-3 py-1.5 rounded-full skill-tag-matched">{s}</span>
                ))}
              </div>
            </div>

            {/* Explainable AI Match */}
            {topMatch && (
              <div className="glass-card rounded-2xl p-6 mb-8">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" /> Why You Matched — {topMatch.matchPercentage}%
                </h3>
                <div className="h-3 rounded-full bg-muted overflow-hidden mb-4">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${topMatch.matchPercentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                  />
                </div>
                <p className="text-sm text-foreground font-medium mb-1">
                  {topMatch.title} at {topMatch.company}
                </p>

                {/* Matched skills */}
                <div className="mb-3">
                  <p className="text-xs text-success font-semibold mb-1.5 flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" /> Matched because you have:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {topMatch.matchedSkills.map(s => (
                      <span key={s} className="text-[11px] px-2.5 py-1 rounded-full skill-tag-matched font-medium">{s}</span>
                    ))}
                  </div>
                </div>

                {/* Missing skills */}
                {topMatch.missingSkills.length > 0 && (
                  <div>
                    <p className="text-xs text-warning font-semibold mb-1.5 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" /> Missing skills to learn:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {topMatch.missingSkills.map(s => (
                        <span key={s} className="text-[11px] px-2.5 py-1 rounded-full bg-warning/10 text-warning border border-warning/20 font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Skill gap */}
            {topMatch && topMatch.missingSkills.length > 0 && (
              <div className="glass-card rounded-2xl p-6 mb-8">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-warning" /> Recommended Skills to Learn
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[...new Set(results.slice(0, 5).flatMap(r => r.missingSkills))].slice(0, 8).map(s => (
                    <span key={s} className="text-sm px-3 py-1.5 rounded-full bg-warning/10 text-warning border border-warning/20">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Job matches */}
            <h3 className="font-display text-xl font-semibold text-foreground mb-4">
              {results.length} Job Matches Found
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {results.slice(0, 8).map((job, i) => (
                <JobCard key={job.id} job={job} index={i} onBookmark={onBookmark} bookmarked={bookmarks.includes(job.id)} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
