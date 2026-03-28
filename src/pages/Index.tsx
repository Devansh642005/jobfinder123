import { useState, useCallback, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { JobSearchSection } from "@/components/JobSearchSection";
import { ResumeUploadSection } from "@/components/ResumeUploadSection";
import { DashboardSection } from "@/components/DashboardSection";
import { AuthPage } from "@/components/AuthPage";
import { ApplySimulation } from "@/components/ApplySimulation";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { JOBS } from "@/data/jobs";
import { toast } from "sonner";

type Section = "hero" | "jobs" | "upload" | "auth" | "dashboard";

const Index = () => {
  const { user, profile, loading, updateBookmarks, updateResumeSkills } = useAuth();
  const [section, setSection] = useState<Section>("hero");
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<number[]>([]);
  const [resumeSkills, setResumeSkills] = useState<string[]>([]);
  const [applyingJob, setApplyingJob] = useState<{ id: number; title: string; company: string } | null>(null);
  const [notified, setNotified] = useState(false);

  // Sync bookmarks from profile
  useEffect(() => {
    if (profile?.bookmarked_jobs) {
      setBookmarks(profile.bookmarked_jobs);
    }
    if (profile?.resume_skills) {
      setResumeSkills(profile.resume_skills);
    }
  }, [profile]);

  // Show notification after login
  useEffect(() => {
    if (user && !notified) {
      setNotified(true);
      setTimeout(() => {
        toast("🎯 3 new React jobs in Chennai match your profile!", {
          description: "Upload your resume to see personalized matches",
          duration: 5000,
        });
      }, 2000);
      setTimeout(() => {
        toast("🔥 Trending: ML Engineer at Zoho — ₹32 LPA", {
          description: "High demand role with 85% match potential",
          duration: 5000,
        });
      }, 5000);
    }
  }, [user, notified]);

  const toggleBookmark = useCallback(async (id: number) => {
    const next = bookmarks.includes(id) ? bookmarks.filter(b => b !== id) : [...bookmarks, id];
    setBookmarks(next);
    if (user) {
      await updateBookmarks(next);
    }
  }, [bookmarks, user, updateBookmarks]);

  const handleApply = useCallback((jobId: number) => {
    const job = JOBS.find(j => j.id === jobId);
    if (!job) return;
    if (!user) {
      setSection("auth");
      toast("Please log in to apply for jobs");
      return;
    }
    setApplyingJob({ id: job.id, title: job.title, company: job.company });
  }, [user]);

  const handleApplyClose = useCallback(() => {
    if (applyingJob && !appliedJobs.includes(applyingJob.id)) {
      setAppliedJobs(prev => [...prev, applyingJob.id]);
      toast.success(`Applied to ${applyingJob.company} successfully! 🎉`);
    }
    setApplyingJob(null);
  }, [applyingJob, appliedJobs]);

  const handleSkillsDetected = useCallback(async (skills: string[]) => {
    setResumeSkills(skills);
    if (user) {
      await updateResumeSkills(skills);
    }
    toast.success(`${skills.length} skills detected from your resume!`);
  }, [user, updateResumeSkills]);

  const navigate = useCallback((s: string) => {
    if (s === "upload" && !user) {
      setSection("auth");
    } else if (s === "dashboard" && !user) {
      setSection("auth");
    } else {
      setSection(s as Section);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar onNavigate={navigate} currentSection={section} />

      {section === "hero" && (
        <HeroSection
          onGetStarted={() => navigate("jobs")}
          onUpload={() => navigate("upload")}
        />
      )}

      {section === "jobs" && (
        <div className="pt-16">
          <JobSearchSection bookmarks={bookmarks} onBookmark={toggleBookmark} onApply={handleApply} />
        </div>
      )}

      {section === "upload" && (
        <div className="pt-16">
          <ResumeUploadSection bookmarks={bookmarks} onBookmark={toggleBookmark} onSkillsDetected={handleSkillsDetected} />
        </div>
      )}

      {section === "dashboard" && (
        <div className="pt-16">
          <DashboardSection bookmarks={bookmarks} appliedJobs={appliedJobs} resumeSkills={resumeSkills} />
        </div>
      )}

      {section === "auth" && (
        <AuthPage
          onBack={() => navigate("hero")}
          onSuccess={() => navigate("hero")}
        />
      )}

      {/* Apply Simulation Modal */}
      <AnimatePresence>
        {applyingJob && (
          <ApplySimulation
            jobTitle={applyingJob.title}
            company={applyingJob.company}
            onClose={handleApplyClose}
          />
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Index;
