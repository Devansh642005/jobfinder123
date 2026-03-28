import { motion } from "framer-motion";
import { ArrowRight, Upload, Sparkles, TrendingUp, Users, Briefcase, FileText, Brain, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

interface HeroSectionProps {
  onGetStarted: () => void;
  onUpload: () => void;
}

const companies = ["Zoho", "Freshworks", "TCS", "Infosys", "HCLTech", "Wipro"];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export function HeroSection({ onGetStarted, onUpload }: HeroSectionProps) {
  const stats = [
    { icon: Briefcase, num: "50+", label: "Job Listings" },
    { icon: Users, num: "15+", label: "Top Companies" },
    { icon: TrendingUp, num: "98%", label: "Match Accuracy" },
  ];

  const steps = [
    { icon: FileText, title: "Upload Resume", desc: "Drop your PDF and our AI reads it instantly" },
    { icon: Brain, title: "AI Analyzes", desc: "Skills extracted, strengths identified automatically" },
    { icon: Target, title: "Get Matched", desc: "See ranked jobs with match scores & skill gaps" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image + overlays */}
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          <div className="absolute inset-0 grid-pattern opacity-30" />
        </div>

        {/* Orbs */}
        <div className="orb w-[600px] h-[600px] bg-primary/25 -top-60 -left-60 animate-pulse-glow absolute" />
        <div className="orb w-[500px] h-[500px] bg-accent/20 -bottom-40 -right-40 animate-pulse-glow absolute" style={{ animationDelay: "2s" }} />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24 pb-16"
        >
          <motion.div variants={fadeUp} className="mb-8">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium glass-card text-primary ring-1 ring-primary/20">
              <Sparkles className="h-4 w-4" />
              AI-Powered Job Matching Platform
            </span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="font-display text-5xl sm:text-6xl md:text-8xl font-bold leading-[1.05] mb-8">
            Find Your
            <br />
            <span className="gradient-text text-glow">Dream Job</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Upload your resume and our AI analyzes your skills to match you with the most relevant
            opportunities from Chennai's top companies.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button variant="hero" size="xl" onClick={onGetStarted} className="group">
              Get Started
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="glass" size="xl" onClick={onUpload} className="ring-1 ring-border hover:ring-primary/30">
              <Upload className="h-5 w-5" /> Upload Resume
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div variants={fadeUp} className="flex justify-center gap-6 md:gap-12 mb-16">
            {stats.map(({ icon: Icon, num, label }) => (
              <div key={label} className="text-center group">
                <div className="flex items-center justify-center gap-2 mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-display text-3xl md:text-4xl font-bold text-foreground">{num}</span>
                </div>
                <span className="text-xs md:text-sm text-muted-foreground">{label}</span>
              </div>
            ))}
          </motion.div>

          {/* Company marquee */}
          <motion.div variants={fadeUp} className="max-w-lg mx-auto">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Trusted by top companies</p>
            <div className="flex justify-center gap-6 flex-wrap">
              {companies.map(c => (
                <span key={c} className="text-sm font-medium text-muted-foreground/60 hover:text-muted-foreground transition-colors">{c}</span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-xs text-primary uppercase tracking-widest font-medium mb-3 block">How It Works</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Three Steps to Your <span className="gradient-text">Next Role</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="glass-card glass-card-hover gradient-border rounded-2xl p-8 text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="text-xs font-bold text-primary mb-2">STEP {i + 1}</div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
