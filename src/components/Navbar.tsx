import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Upload, Zap, Menu, X, LogOut, User, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

interface NavbarProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

export function Navbar({ onNavigate, currentSection }: NavbarProps) {
  const { user, profile, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Home", section: "hero" },
    { label: "Find Jobs", section: "jobs" },
    { label: "Upload Resume", section: "upload" },
    ...(user ? [{ label: "Dashboard", section: "dashboard" }] : []),
  ];

  const displayName = profile?.full_name?.split(" ")[0] || user?.email?.split("@")[0] || "";

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-card border-t-0 border-x-0 rounded-none shadow-lg shadow-background/50" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">
        <button onClick={() => onNavigate("hero")} className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-shadow">
            <Zap className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-foreground tracking-tight">
            Job<span className="gradient-text">Finder</span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <button
              key={l.section}
              onClick={() => onNavigate(l.section)}
              className={`relative text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300 ${
                currentSection === l.section
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {l.label}
              {currentSection === l.section && (
                <motion.div layoutId="activeNav" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground">
                Hey, <span className="text-foreground font-medium">{displayName}</span>
              </span>
              <Button variant="ghost" size="sm" onClick={signOut} className="text-muted-foreground">
                <LogOut className="h-4 w-4" />
                Log Out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("auth")} className="text-muted-foreground">
                <User className="h-4 w-4" />
                Log In
              </Button>
              <Button variant="hero" size="sm" onClick={() => onNavigate("auth")}>
                Sign Up
              </Button>
            </>
          )}
        </div>

        <button className="md:hidden text-foreground p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden glass-card border-t border-border"
          >
            <div className="p-4 flex flex-col gap-1">
              {links.map(l => (
                <button
                  key={l.section}
                  onClick={() => { onNavigate(l.section); setMobileOpen(false); }}
                  className={`text-sm px-4 py-3 rounded-lg text-left transition-colors ${
                    currentSection === l.section ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  {l.label}
                </button>
              ))}
              <div className="border-t border-border mt-2 pt-2">
                {user ? (
                  <button onClick={() => { signOut(); setMobileOpen(false); }} className="text-sm px-4 py-3 rounded-lg text-left text-muted-foreground hover:text-foreground w-full">
                    Log Out
                  </button>
                ) : (
                  <button onClick={() => { onNavigate("auth"); setMobileOpen(false); }} className="text-sm px-4 py-3 rounded-lg text-left text-primary w-full">
                    Log In / Sign Up
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
