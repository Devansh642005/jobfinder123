import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, MapPin, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JOBS } from "@/data/jobs";
import { JobCard } from "./JobCard";

interface JobSearchSectionProps {
  bookmarks: number[];
  onBookmark: (id: number) => void;
  onApply?: (jobId: number) => void;
}

const LOCATIONS = ["All Locations", "Chennai, India", "Bangalore, India", "Remote"];
const TYPES = ["All Types", "Full-time", "Internship"];
const EXP_LEVELS = ["All Experience", "0-1 years", "2+ years", "3+ years", "4+ years", "5+ years", "7+ years"];

// Build suggestion pool
const SUGGESTIONS = [
  ...new Set([
    ...JOBS.map(j => j.title),
    ...JOBS.flatMap(j => j.skills),
    ...JOBS.map(j => j.company),
  ])
];

export function JobSearchSection({ bookmarks, onBookmark, onApply }: JobSearchSectionProps) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [type, setType] = useState("All Types");
  const [experience, setExperience] = useState("All Experience");
  const [showFilters, setShowFilters] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    if (query.length < 2) return [];
    const q = query.toLowerCase();
    return SUGGESTIONS.filter(s => s.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  useEffect(() => {
    setSelectedSuggestion(-1);
  }, [query]);

  // Close suggestions on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (suggestRef.current && !suggestRef.current.contains(e.target as Node) && !inputRef.current?.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedSuggestion(prev => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedSuggestion(prev => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter" && selectedSuggestion >= 0) {
      e.preventDefault();
      setQuery(suggestions[selectedSuggestion]);
      setShowSuggestions(false);
    }
  };

  const filtered = useMemo(() => {
    return JOBS.filter(job => {
      const q = query.toLowerCase();
      const matchQuery = !q || job.title.toLowerCase().includes(q) || job.company.toLowerCase().includes(q) || job.skills.some(s => s.toLowerCase().includes(q));
      const matchLoc = location === "All Locations" || job.location === location;
      const matchType = type === "All Types" || job.type === type;
      const matchExp = experience === "All Experience" || job.experience === experience;
      return matchQuery && matchLoc && matchType && matchExp;
    });
  }, [query, location, type, experience]);

  const trending = JOBS.filter(j => j.trending);
  const activeFilters = [location !== "All Locations" ? location : null, type !== "All Types" ? type : null, experience !== "All Experience" ? experience : null].filter(Boolean);

  return (
    <section className="py-20 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="text-xs text-primary uppercase tracking-widest font-medium mb-3 block">Job Board</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Explore <span className="gradient-text">Opportunities</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            {JOBS.length} curated positions from Chennai's leading tech companies
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card rounded-2xl p-5 mb-8 ring-1 ring-border/50">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors z-10" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => { setQuery(e.target.value); setShowSuggestions(true); }}
                onFocus={() => setShowSuggestions(true)}
                onKeyDown={handleKeyDown}
                placeholder="Search by role, company, or skill..."
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-muted/60 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-muted transition-all text-sm"
              />

              {/* Autocomplete dropdown */}
              <AnimatePresence>
                {showSuggestions && suggestions.length > 0 && (
                  <motion.div
                    ref={suggestRef}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="absolute top-full left-0 right-0 mt-1 glass-card rounded-xl overflow-hidden z-50 ring-1 ring-border/50"
                  >
                    {suggestions.map((s, i) => (
                      <button
                        key={s}
                        onClick={() => { setQuery(s); setShowSuggestions(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center gap-2 ${
                          i === selectedSuggestion ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted/60"
                        }`}
                      >
                        <Search className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                        <span dangerouslySetInnerHTML={{
                          __html: s.replace(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'), '<span class="text-primary font-semibold">$1</span>')
                        }} />
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <select
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="pl-10 pr-10 py-3.5 rounded-xl bg-muted/60 border border-border text-foreground text-sm appearance-none cursor-pointer focus:outline-none focus:border-primary/50 transition-all"
              >
                {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <Button variant="glass" onClick={() => setShowFilters(!showFilters)} className="ring-1 ring-border hover:ring-primary/30 rounded-xl">
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </Button>
          </div>

          {showFilters && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="mt-4 pt-4 border-t border-border flex flex-wrap gap-3">
              <select value={type} onChange={e => setType(e.target.value)} className="px-4 py-2.5 rounded-xl bg-muted/60 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50">
                {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <select value={experience} onChange={e => setExperience(e.target.value)} className="px-4 py-2.5 rounded-xl bg-muted/60 border border-border text-sm text-foreground focus:outline-none focus:border-primary/50">
                {EXP_LEVELS.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </motion.div>
          )}

          {activeFilters.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {activeFilters.map(f => (
                <span key={f} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary ring-1 ring-primary/20 font-medium">
                  {f}
                  <button onClick={() => {
                    if (f === location) setLocation("All Locations");
                    if (f === type) setType("All Types");
                    if (f === experience) setExperience("All Experience");
                  }} className="hover:text-primary-foreground transition-colors">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </motion.div>

        {/* Trending */}
        {!query && activeFilters.length === 0 && (
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="h-5 w-5 text-primary" />
              <h3 className="font-display text-xl font-semibold text-foreground">Trending Now</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {trending.slice(0, 3).map((job, i) => (
                <JobCard key={job.id} job={job} index={i} onBookmark={onBookmark} bookmarked={bookmarks.includes(job.id)} onApply={onApply} />
              ))}
            </div>
          </motion.div>
        )}

        {/* All jobs */}
        <div className="flex items-center justify-between mb-5">
          <span className="text-sm text-muted-foreground font-medium">
            {filtered.length} {filtered.length === 1 ? "position" : "positions"} found
          </span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((job, i) => (
            <JobCard key={job.id} job={job} index={i} onBookmark={onBookmark} bookmarked={bookmarks.includes(job.id)} onApply={onApply} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="h-7 w-7 text-muted-foreground" />
            </div>
            <p className="text-lg font-display font-medium text-foreground mb-2">No matches found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </section>
  );
}
