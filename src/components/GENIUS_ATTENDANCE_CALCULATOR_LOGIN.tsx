import { motion, AnimatePresence } from "motion/react";
import { Github, Apple, AlertCircle, Brain, Sparkles, User, Mail, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import React, { useState, useEffect } from "react";
import { GENIUS_ATTENDANCE_CALCULATOR_BUTTON as LiquidButton } from "./ui/GENIUS_ATTENDANCE_CALCULATOR_BUTTON";

import { GENIUS_ATTENDANCE_CALCULATOR_LOGO } from "./GENIUS_ATTENDANCE_CALCULATOR_LOGO";

interface LoginPageProps {
  onLoginSuccess: (provider: string) => void;
}

import { GENIUS_ATTENDANCE_CALCULATOR_BACKGROUND } from "./GENIUS_ATTENDANCE_CALCULATOR_BACKGROUND";

// ... existing imports ...

export default function GENIUS_ATTENDANCE_CALCULATOR_LOGIN({ onLoginSuccess }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSendLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);
    setError(null);

    // Simulate sending magic link
    // In a real app, this would call an API route that sends a real email
    setTimeout(() => {
      setLoading(false);
      setEmailSent(true);
      
      // For the sake of the demo/preview, we'll allow "logging in" after a delay
      // or by clicking a "Simulated Link" that appears
    }, 1500);
  };

  const handleSimulatedClick = () => {
    setLoading(true);
    setTimeout(() => {
      onLoginSuccess("email");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 overflow-hidden relative">
      <GENIUS_ATTENDANCE_CALCULATOR_BACKGROUND />
      
      <div className="w-full max-w-md relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-3xl border border-white/20 dark:border-white/10 rounded-[2.5rem] p-6 sm:p-8 shadow-[0_0_50px_-12px_rgba(99,102,241,0.25)] relative overflow-hidden transition-all duration-500"
        >
          {/* Glass Header Bar */}
          <div className="relative z-20 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-8 overflow-hidden rounded-t-[2.5rem]">
            <div className="absolute inset-0 bg-white/40 dark:bg-white/5 backdrop-blur-md border-b border-slate-200 dark:border-white/10" />
            <div className="relative z-10 py-10 px-6 sm:px-8 text-center flex flex-col items-center">
              <GENIUS_ATTENDANCE_CALCULATOR_LOGO size="md" />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!emailSent ? (
              <motion.div
                key="login-form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <h2 className="text-xl font-display font-bold text-black dark:text-white">Welcome Back</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Enter your email to receive a verification link</p>
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-start gap-3 text-rose-600 dark:text-rose-400 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p>{error}</p>
                  </motion.div>
                )}

                <form onSubmit={handleSendLink} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      Email Address
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                      </div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="block w-full pl-11 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/5 rounded-2xl text-black dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <LiquidButton
                    type="submit"
                    disabled={loading}
                    className="w-full font-black flex items-center justify-center gap-3 shadow-lg shadow-indigo-500/25 active:scale-[0.98] disabled:opacity-50"
                    size="xl"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span>Send Verification Link</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </LiquidButton>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-4"
              >
                <div className="flex justify-center">
                  <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-display font-bold text-black dark:text-white">Check your email</h2>
                  <p className="text-slate-500 dark:text-slate-400">
                    We've sent a verification link to <span className="font-bold text-indigo-500">{email}</span>. 
                    Click the link in your inbox to sign in.
                  </p>
                </div>
                
                <div className="pt-4 space-y-4">
                  <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl text-xs text-slate-500 dark:text-slate-400 italic">
                    "In a production environment, you would now open your real mailbox. For this preview, click below to simulate the verification link."
                  </div>
                  <LiquidButton
                    onClick={handleSimulatedClick}
                    disabled={loading}
                    className="w-full font-black flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25"
                    variant="success"
                    size="xl"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Simulate Verification Link Click"}
                  </LiquidButton>
                  
                  <button 
                    onClick={() => setEmailSent(false)}
                    className="text-xs font-bold text-slate-400 hover:text-indigo-500 transition-colors uppercase tracking-widest"
                  >
                    Back to Login
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-10 text-center text-[10px] text-slate-400 transition-colors uppercase tracking-widest font-bold opacity-50">
            Secure Passwordless Authentication
          </div>
        </motion.div>
      </div>
    </div>
  );
}
