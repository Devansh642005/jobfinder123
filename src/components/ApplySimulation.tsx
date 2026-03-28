import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Clock, FileText, Users, Calendar, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ApplySimulationProps {
  jobTitle: string;
  company: string;
  onClose: () => void;
}

const STAGES = [
  { icon: FileText, label: "Resume Submitted", desc: "Your application has been received", duration: 1500 },
  { icon: Clock, label: "Under Review", desc: "HR team is reviewing your profile", duration: 2500 },
  { icon: Users, label: "Shortlisted", desc: "You've been shortlisted for next round", duration: 2000 },
  { icon: Calendar, label: "Interview Scheduled", desc: "Technical interview scheduled", duration: 1500 },
];

export function ApplySimulation({ jobTitle, company, onClose }: ApplySimulationProps) {
  const [currentStage, setCurrentStage] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (currentStage < STAGES.length) {
      const timer = setTimeout(() => {
        if (currentStage === STAGES.length - 1) {
          setComplete(true);
        } else {
          setCurrentStage(prev => prev + 1);
        }
      }, STAGES[currentStage].duration);
      return () => clearTimeout(timer);
    }
  }, [currentStage]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="glass-card rounded-2xl p-8 max-w-md w-full relative"
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-muted text-muted-foreground">
          <X className="h-4 w-4" />
        </button>

        <div className="text-center mb-8">
          <h3 className="font-display text-xl font-bold text-foreground mb-1">Applying to {company}</h3>
          <p className="text-sm text-muted-foreground">{jobTitle}</p>
        </div>

        <div className="space-y-1 mb-8">
          {STAGES.map((stage, i) => {
            const isActive = i === currentStage && !complete;
            const isDone = i < currentStage || complete;
            const isPending = i > currentStage && !complete;

            return (
              <motion.div
                key={stage.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                className={`flex items-center gap-4 p-3 rounded-xl transition-all ${
                  isActive ? "bg-primary/10 ring-1 ring-primary/20" : isDone ? "bg-success/5" : "opacity-40"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  isDone ? "bg-success/20" : isActive ? "bg-primary/20" : "bg-muted"
                }`}>
                  {isDone ? (
                    <CheckCircle className="h-5 w-5 text-success" />
                  ) : isActive ? (
                    <Loader2 className="h-5 w-5 text-primary animate-spin" />
                  ) : (
                    <stage.icon className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <div>
                  <p className={`text-sm font-semibold ${isDone ? "text-success" : isActive ? "text-primary" : "text-muted-foreground"}`}>
                    {stage.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{stage.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {complete && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <p className="font-display text-lg font-bold text-foreground mb-1">Application Successful! 🎉</p>
            <p className="text-sm text-muted-foreground mb-4">You'll receive an email with interview details</p>
            <Button variant="hero" size="sm" onClick={onClose}>Done</Button>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
