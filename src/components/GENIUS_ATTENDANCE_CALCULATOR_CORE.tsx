import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "motion/react";
import { Calculator, CheckCircle, AlertTriangle, RefreshCw, ArrowRightLeft, History, Save, Trash2, Clock, Download, Brain, Sparkles, TrendingUp, TrendingDown, ArrowUp, ArrowDown, Percent, X, Globe, Share2, Check, Info, ChevronRight, ChevronLeft, Lightbulb, ArrowLeft, Minus, Plus, UserMinus, UserPlus, Loader2 } from "lucide-react";
import React, { useState, useEffect, useRef, useMemo } from "react";
import confetti from "canvas-confetti";
import { GENIUS_ATTENDANCE_CALCULATOR_BUTTON as LiquidButton } from "./ui/GENIUS_ATTENDANCE_CALCULATOR_BUTTON";
import { GENIUS_ATTENDANCE_CALCULATOR_LOGO } from "./GENIUS_ATTENDANCE_CALCULATOR_LOGO";
import { GlitchText, HorrorSkeleton } from "./GENIUS_ATTENDANCE_CALCULATOR_HORROR_UX";

const HistorySkeleton = () => (
  <div className="space-y-3">
    {[1, 2, 3].map((i) => (
      <div key={i} className="bg-slate-100/80 dark:bg-slate-800/50 border border-slate-200 dark:border-red-900/20 rounded-xl p-4 h-24 relative overflow-hidden">
        <div className="flex justify-between mb-2">
          <HorrorSkeleton className="h-3 w-24 rounded" />
          <HorrorSkeleton className="h-4 w-4 rounded" />
        </div>
        <div className="space-y-2 mt-4">
          <HorrorSkeleton className="h-3 w-32 rounded" />
          <HorrorSkeleton className="h-6 w-16 rounded" />
        </div>
      </div>
    ))}
  </div>
);

const InputSkeleton = () => (
  <div className="space-y-6 px-2">
    <div className="space-y-2">
      <div className="flex justify-between">
        <HorrorSkeleton className="h-3 w-24 rounded" />
        <HorrorSkeleton className="h-4 w-4 rounded" />
      </div>
      <div className="flex gap-2">
        <HorrorSkeleton className="w-12 h-12 rounded-2xl" />
        <HorrorSkeleton className="flex-1 h-12 rounded-2xl" />
        <HorrorSkeleton className="w-12 h-12 rounded-2xl" />
      </div>
    </div>
    <div className="space-y-2">
      <HorrorSkeleton className="h-3 w-32 rounded" />
      <div className="flex gap-2">
        <HorrorSkeleton className="w-12 h-12 rounded-2xl" />
        <HorrorSkeleton className="flex-1 h-12 rounded-2xl" />
        <HorrorSkeleton className="w-12 h-12 rounded-2xl" />
      </div>
      <div className="grid grid-cols-2 gap-3 mt-2">
        <HorrorSkeleton className="h-14 rounded-2xl" />
        <HorrorSkeleton className="h-14 rounded-2xl" />
      </div>
    </div>
    <div className="space-y-2">
      <div className="flex justify-between">
        <HorrorSkeleton className="h-3 w-32 rounded" />
        <HorrorSkeleton className="h-3 w-8 rounded" />
      </div>
      <HorrorSkeleton className="h-2 rounded-lg" />
      <div className="flex gap-2 mt-2">
        {[1, 2, 3, 4, 5].map(i => (
          <HorrorSkeleton key={i} className="flex-1 h-8 rounded-xl" />
        ))}
      </div>
    </div>
  </div>
);

const ResultSkeleton = () => (
  <div className="mt-2 rounded-2xl p-6 border border-slate-200 dark:border-red-900/20 bg-white/50 dark:bg-slate-800/50">
    <div className="flex justify-between mb-4">
      <HorrorSkeleton className="h-8 w-24 rounded-full" />
      <HorrorSkeleton className="h-8 w-20 rounded-xl" />
    </div>
    <div className="flex flex-col items-center mb-6">
      <HorrorSkeleton className="h-16 w-32 rounded-lg mb-2" />
      <HorrorSkeleton className="h-3 w-24 rounded" />
    </div>
    <div className="flex justify-center py-6">
      <div className="w-48 h-48 rounded-full border-8 border-slate-200 dark:border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-900/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
      </div>
    </div>
    <div className="space-y-2 mb-6">
      <HorrorSkeleton className="h-1.5 rounded-full" />
      <div className="flex justify-between">
        <HorrorSkeleton className="h-3 w-8 rounded" />
        <HorrorSkeleton className="h-3 w-8 rounded" />
      </div>
    </div>
    <HorrorSkeleton className="h-4 w-3/4 mx-auto rounded mb-6" />
    <div className="flex justify-center gap-3">
      <HorrorSkeleton className="w-12 h-10 rounded-xl" />
      <HorrorSkeleton className="w-12 h-10 rounded-xl" />
      <HorrorSkeleton className="w-12 h-10 rounded-xl" />
      <HorrorSkeleton className="w-12 h-10 rounded-xl" />
    </div>
  </div>
);

interface HistoryItem {
  id: string;
  total: number;
  attended: number;
  percentage: number;
  target: number;
  timestamp: number;
}

type SortField = "date" | "percentage";
type SortDirection = "asc" | "desc";

interface AttendanceCalculatorProps {
  onStatusChange?: (status: "safe" | "danger" | "perfect" | null) => void;
}

export default function GENIUS_ATTENDANCE_CALCULATOR_CORE({ onStatusChange }: AttendanceCalculatorProps) {
  const [totalClasses, setTotalClasses] = useState<number | "">("");
  const [attendedClasses, setAttendedClasses] = useState<number | "">("");
  const [targetPercentage, setTargetPercentage] = useState<number | "">(() => {
    try {
      const saved = localStorage.getItem("attendanceTargetPercentage");
      return saved ? Number(saved) : 75;
    } catch (e) {
      return 75;
    }
  });
  const [displayMode, setDisplayMode] = useState<"percentage" | "count">(() => {
    try {
      const saved = localStorage.getItem("attendanceDisplayMode");
      return (saved === "percentage" || saved === "count") ? saved : "percentage";
    } catch (e) {
      return "percentage";
    }
  });
  const [showHistory, setShowHistory] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [showSimulation, setShowSimulation] = useState(false);
  const [simulationSteps, setSimulationSteps] = useState(0); // +ve for attend, -ve for miss
  const [isSaving, setIsSaving] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(() => {
    try {
      return localStorage.getItem("hasSeenOnboarding") !== "true";
    } catch (e) {
      return false;
    }
  });
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem("attendanceHistory");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [result, setResult] = useState<{
    percentage: number;
    status: "safe" | "danger" | "perfect";
    message: string;
    classesToAttend?: number;
    classesToMiss?: number;
  } | null>(null);

  const prevStatus = useRef<"safe" | "danger" | "perfect" | null>(null);

  const percentageMV = useMotionValue(0);
  const roundedPercentage = useTransform(percentageMV, (latest) => latest.toFixed(1));
  const progressPathLength = useTransform(percentageMV, (latest) => Math.min(latest, 100) / 100);
  const progressWidth = useTransform(percentageMV, (latest) => `${Math.min(latest, 100)}%`);

  const [showIOSAlert, setShowIOSAlert] = useState(false);

  useEffect(() => {
    if (result) {
      const controls = animate(percentageMV, result.percentage, { duration: 1, ease: "easeOut" });
      return controls.stop;
    } else {
      percentageMV.set(0);
    }
  }, [result?.percentage]);

  useEffect(() => {
    try {
      localStorage.setItem("attendanceHistory", JSON.stringify(history));
    } catch (e) {
      console.warn("localStorage is not available", e);
    }
  }, [history]);

  useEffect(() => {
    try {
      if (targetPercentage !== "") {
        localStorage.setItem("attendanceTargetPercentage", targetPercentage.toString());
      }
    } catch (e) {
      console.warn("localStorage is not available", e);
    }
  }, [targetPercentage]);

  useEffect(() => {
    try {
      localStorage.setItem("attendanceDisplayMode", displayMode);
    } catch (e) {
      console.warn("localStorage is not available", e);
    }
  }, [displayMode]);

  const handleShare = async () => {
    if (!result) return;
    
    const shareText = `📊 My Attendance: ${result.percentage.toFixed(1)}% (${result.status === 'safe' || result.status === 'perfect' ? '✅ On Track' : '⚠️ At Risk'})\n\n"${result.message}"\n\nCalculated with Genius Attendance Tracker 🧠`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Genius Attendance Tracker Result',
          text: shareText,
          url: window.location.origin
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.error('Error sharing:', err);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareText);
        setIsSharing(true);
        setTimeout(() => setIsSharing(false), 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    }
  };

  const handleExportCSV = () => {
    if (history.length === 0) {
      alert("No history to export! Save some results first.");
      return;
    }
    
    const headers = ["Date", "Total Classes", "Attended Classes", "Percentage", "Status"];
    const rows = history.map(item => [
      new Date(item.timestamp).toLocaleString().replace(/,/g, ""),
      item.totalClasses,
      item.attendedClasses,
      item.percentage.toFixed(2),
      item.status
    ]);
    
    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");
    
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `attendance_history_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const onboardingSteps = [
    {
      title: "Welcome to Genius Attendance Tracker",
      description: "Track your attendance smarter. We help you calculate exactly how many classes you can miss or need to attend to stay on track.",
      icon: <Brain className="w-12 h-12 text-indigo-500" />
    },
    {
      title: "Set Your Target",
      description: "Enter your total lectures and attended lectures. Adjust your target percentage (e.g., 75%) to see your status instantly.",
      icon: <Calculator className="w-12 h-12 text-purple-500" />
    },
    {
      title: "Smart Insights",
      description: "We'll tell you if you're 'Safe' or in 'Danger'. You'll get precise numbers for buffer classes or needed attendance.",
      icon: <Sparkles className="w-12 h-12 text-amber-500" />
    },
    {
      title: "History & Sharing",
      description: "Save your calculations to track progress over time and share your status with friends with a single click.",
      icon: <Share2 className="w-12 h-12 text-emerald-500" />
    }
  ];

  const completeOnboarding = () => {
    setShowOnboarding(false);
    try {
      localStorage.setItem("hasSeenOnboarding", "true");
    } catch (e) {}
  };

  const calculatePercentage = (attended: number, total: number): number => {
    if (total === 0) return 0;
    return (attended / total) * 100;
  };

  useEffect(() => {
    if (totalClasses === "" || attendedClasses === "" || targetPercentage === "") {
      setResult(null);
      onStatusChange?.(null);
      return;
    }

    let total = Number(totalClasses);
    let attended = Number(attendedClasses);
    const target = Number(targetPercentage);

    // Apply simulation
    if (showSimulation && simulationSteps !== 0) {
      total += Math.abs(simulationSteps);
      if (simulationSteps > 0) {
        attended += simulationSteps;
      }
    }

    if (total === 0) {
      setResult(null);
      onStatusChange?.(null);
      return;
    }

    if (attended > total) {
      setResult({
        percentage: 0,
        status: "danger",
        message: "Attended classes cannot be greater than total classes.",
      });
      onStatusChange?.("danger");
      return;
    }

    const percentage = calculatePercentage(attended, total);
    let status: "safe" | "danger" | "perfect" = "danger";
    let message = "";
    let classesToAttend = 0;
    let classesToMiss = 0;

    const targetDecimal = target / 100;

    if (percentage >= target) {
      status = "safe";
      // x <= (attended - target*total) / target
      classesToMiss = Math.floor((attended - targetDecimal * total) / targetDecimal);
      
      if (percentage === 100) status = "perfect";
      
      message = `You are safe! You can miss ${classesToMiss} more class${classesToMiss !== 1 ? "es" : ""} and still maintain ${target}%.`;
    } else {
      status = "danger";
      // x >= (target*total - attended) / (1 - target)
      classesToAttend = Math.ceil((targetDecimal * total - attended) / (1 - targetDecimal));
      message = `You need to attend ${classesToAttend} more class${classesToAttend !== 1 ? "es" : ""} consecutively to reach ${target}%.`;
    }

    setResult({
      percentage,
      status,
      message,
      classesToAttend,
      classesToMiss,
    });
    
    onStatusChange?.(status);

    // Trigger confetti on status upgrade
    if (prevStatus.current !== "safe" && prevStatus.current !== "perfect" && (status === "safe" || status === "perfect")) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#34d399', '#6ee7b7']
      });
    }
    prevStatus.current = status;

  }, [totalClasses, attendedClasses, targetPercentage, showSimulation, simulationSteps]);

  const handleReset = () => {
    setTotalClasses("");
    setAttendedClasses("");
    setTargetPercentage(75);
    setResult(null);
    setDisplayMode("percentage");
    setSimulationSteps(0);
    setShowSimulation(false);
  };

  const saveToHistory = async () => {
    if (!result || totalClasses === "" || attendedClasses === "" || targetPercentage === "") return;
    
    setIsSaving(true);
    // Simulate a short delay for the save operation
    await new Promise(resolve => setTimeout(resolve, 800));

    const newItem: HistoryItem = {
      id: Date.now().toString(),
      total: Number(totalClasses),
      attended: Number(attendedClasses),
      percentage: result.percentage,
      target: Number(targetPercentage),
      timestamp: Date.now(),
    };
    
    setHistory(prev => [newItem, ...prev]);
    setIsSaving(false);
  };

  const deleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const loadHistoryItem = (item: HistoryItem) => {
    setTotalClasses(item.total);
    setAttendedClasses(item.attended);
    setTargetPercentage(item.target || 75); // Fallback for old history items
    setShowHistory(false);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getHistoryItemStatus = (item: HistoryItem) => {
    const target = item.target || 75;
    const targetDecimal = target / 100;
    const percentage = (item.attended / item.total) * 100;
    
    if (percentage >= target) {
      const classesToMiss = Math.floor((item.attended - targetDecimal * item.total) / targetDecimal);
      return { status: "safe", value: classesToMiss, label: "Buffer" };
    } else {
      const classesToAttend = Math.ceil((targetDecimal * item.total - item.attended) / (1 - targetDecimal));
      return { status: "danger", value: classesToAttend, label: "Needed" };
    }
  };

  const exportHistory = () => {
    if (history.length === 0) return;

    const headers = ["Date", "Total Classes", "Attended Classes", "Percentage", "Target Percentage", "Status", "Count"];
    const rows = history.map(item => {
      const { status, value, label } = getHistoryItemStatus(item);
      return [
        new Date(item.timestamp).toLocaleString(),
        item.total,
        item.attended,
        item.percentage.toFixed(2),
        item.target || 75,
        status === "safe" ? "On Track" : "At Risk",
        `${value} (${label})`
      ];
    });

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `attendance_history_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const sortedHistory = useMemo(() => {
    return [...history].sort((a, b) => {
      if (sortField === "date") {
        return sortDirection === "desc" 
          ? b.timestamp - a.timestamp 
          : a.timestamp - b.timestamp;
      } else {
        return sortDirection === "desc" 
          ? b.percentage - a.percentage 
          : a.percentage - b.percentage;
      }
    });
  }, [history, sortField, sortDirection]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(prev => prev === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 sm:p-8 overflow-hidden relative"
    >
      <div className="w-full max-w-md relative z-10">
        <div 
          className={`bg-white/90 dark:bg-slate-900/80 backdrop-blur-2xl border rounded-[2.5rem] p-6 sm:p-8 shadow-2xl relative overflow-hidden group min-h-[600px] flex flex-col transition-all duration-500 ${
            result?.status === "safe" ? "border-emerald-500/30 shadow-emerald-500/10" :
            result?.status === "danger" ? "border-rose-500/30 shadow-rose-500/10" :
            result?.status === "perfect" ? "border-amber-500/30 shadow-amber-500/10" :
            "border-slate-200 dark:border-white/10"
          }`}
        >
          {/* Glass Reflection */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          {/* Glass Header Bar */}
          <div className="relative z-20 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-8 overflow-hidden rounded-t-[2.5rem]">
            <div className="absolute inset-0 bg-white/40 dark:bg-white/5 backdrop-blur-md border-b border-slate-200 dark:border-white/10" />
            
            {/* Actions Bar */}
            {!showOnboarding && (
              <>
                {/* Left: History */}
                <div className="absolute top-6 left-6 z-30">
                  <LiquidButton
                    onClick={() => {
                      if (!showHistory) {
                        setLoadingHistory(true);
                        setTimeout(() => setLoadingHistory(false), 800);
                      }
                      setShowHistory(!showHistory);
                    }}
                    className="flex items-center justify-center rounded-xl transition-all"
                    variant={showHistory ? "default" : "ghost"}
                    size="icon"
                    title={showHistory ? "Back" : "History"}
                  >
                    {showHistory ? <ArrowLeft className="w-5 h-5" /> : <History className="w-5 h-5" />}
                  </LiquidButton>
                </div>

                {/* Right: Help & Logout */}
                <div className="absolute top-6 right-6 z-30 flex items-center gap-2">
                  <button 
                    onClick={() => {
                      setShowOnboarding(true);
                      setOnboardingStep(0);
                    }}
                    className="p-2 text-slate-400 hover:text-indigo-500 transition-colors rounded-lg hover:bg-white/10 flex items-center justify-center w-9 h-9"
                    title="Show Tutorial"
                  >
                    <Info className="w-5 h-5" />
                  </button>
                </div>
              </>
            )}

            <div className="relative z-10 pt-20 pb-8 px-6 sm:px-8 text-center flex flex-col items-center">
              <GENIUS_ATTENDANCE_CALCULATOR_LOGO size="lg" />
            </div>
          </div>

          {/* Main Content Area */}
          <div className="relative flex-1">
            <AnimatePresence mode="wait">
              {showOnboarding ? (
                <motion.div
                  key="onboarding"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-8 py-10"
                >
                  <motion.div
                    key={onboardingStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center space-y-6"
                  >
                    <div className="p-6 bg-white dark:bg-white/5 rounded-[2rem] shadow-xl border border-slate-200 dark:border-white/10">
                      {onboardingSteps[onboardingStep].icon}
                    </div>
                    <div className="space-y-3 px-4">
                      <h2 className="text-2xl font-black text-black dark:text-white tracking-tight">
                        {onboardingSteps[onboardingStep].title}
                      </h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-[280px] mx-auto">
                        {onboardingSteps[onboardingStep].description}
                      </p>
                    </div>
                  </motion.div>

                  <div className="flex items-center gap-2">
                    {onboardingSteps.map((_, i) => (
                      <div 
                        key={i}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === onboardingStep ? "w-8 bg-indigo-500" : "w-1.5 bg-slate-300 dark:bg-slate-700"
                        }`}
                      />
                    ))}
                  </div>

                    <div className="flex items-center gap-4 w-full px-4">
                      {onboardingStep > 0 ? (
                        <LiquidButton
                          onClick={() => setOnboardingStep(prev => prev - 1)}
                          className="flex-1 font-bold flex items-center justify-center gap-2"
                          variant="secondary"
                          size="lg"
                          title="Back"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </LiquidButton>
                      ) : (
                        <div className="flex-1" />
                      )}
                      
                      <LiquidButton
                        onClick={() => {
                          if (onboardingStep < onboardingSteps.length - 1) {
                            setOnboardingStep(prev => prev + 1);
                          } else {
                            completeOnboarding();
                          }
                        }}
                        className="flex-[2] font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25"
                        variant="default"
                        size="lg"
                        title={onboardingStep < onboardingSteps.length - 1 ? "Next" : "Get Started"}
                      >
                        {onboardingStep < onboardingSteps.length - 1 ? (
                          <ChevronRight className="w-6 h-6" />
                        ) : (
                          <Check className="w-6 h-6" />
                        )}
                      </LiquidButton>
                    </div>
                </motion.div>
              ) : !showHistory ? (
                <motion.div
                  key="calculator"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  {isLoading ? (
                    <InputSkeleton />
                  ) : (
                    /* Inputs */
                    <div className="space-y-6 relative z-10">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-bold text-black dark:text-slate-400 uppercase tracking-widest ml-1">
                          <GlitchText text="Total Lectures" />
                        </label>
                        <LiquidButton
                          onClick={handleReset}
                          className="text-[10px] font-black text-rose-400 hover:text-rose-300 transition-colors uppercase tracking-widest flex items-center gap-1"
                          variant="ghost"
                          size="icon"
                          title="Reset All"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </LiquidButton>
                      </div>
                      <div className="relative group/input flex items-center gap-2">
                        <LiquidButton 
                          onClick={() => setTotalClasses(prev => Math.max(0, Number(prev) - 1))}
                          className="w-12 h-12 rounded-2xl"
                          variant="secondary"
                          size="icon"
                        >
                          <Minus className="w-5 h-5" />
                        </LiquidButton>
                        <div className="relative flex-1">
                          <input
                            type="number"
                            value={totalClasses}
                            onChange={(e) => setTotalClasses(e.target.value === "" ? "" : Number(e.target.value))}
                            className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-2xl px-4 py-3 text-black dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-300 text-center text-xl font-bold focus:scale-[1.02] focus:shadow-lg"
                            placeholder="0"
                          />
                        </div>
                        <LiquidButton 
                          onClick={() => setTotalClasses(prev => Number(prev) + 1)}
                          className="w-12 h-12 rounded-2xl"
                          variant="secondary"
                          size="icon"
                        >
                          <Plus className="w-5 h-5" />
                        </LiquidButton>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-black dark:text-slate-400 uppercase tracking-widest ml-1">
                        <GlitchText text="Attended Lectures" />
                      </label>
                      <div className="relative group/input flex items-center gap-2">
                         <LiquidButton 
                          onClick={() => setAttendedClasses(prev => Math.max(0, Number(prev) - 1))}
                          className="w-12 h-12 rounded-2xl"
                          variant="secondary"
                          size="icon"
                        >
                          <Minus className="w-5 h-5" />
                        </LiquidButton>
                        <div className="relative flex-1">
                          <input
                            type="number"
                            value={attendedClasses}
                            onChange={(e) => setAttendedClasses(e.target.value === "" ? "" : Number(e.target.value))}
                            className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-2xl px-4 py-3 text-black dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-300 text-center text-xl font-bold focus:scale-[1.02] focus:shadow-lg"
                            placeholder="0"
                          />
                        </div>
                        <LiquidButton 
                          onClick={() => setAttendedClasses(prev => Number(prev) + 1)}
                          className="w-12 h-12 rounded-2xl"
                          variant="secondary"
                          size="icon"
                        >
                          <Plus className="w-5 h-5" />
                        </LiquidButton>
                      </div>
                      
                      {/* Quick Actions for Attendance */}
                      <div className="grid grid-cols-2 gap-3 mt-2">
                        <LiquidButton
                          onClick={() => setAttendedClasses(prev => Math.max(0, Number(prev) - 1))}
                          className="font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-rose-500/20"
                          variant="destructive"
                          size="xl"
                          title="Skip Lecture"
                        >
                          <UserMinus className="w-5 h-5" />
                          <span>Skip</span>
                        </LiquidButton>
                        <LiquidButton
                          onClick={() => setAttendedClasses(prev => Number(prev) + 1)}
                          className="font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                          variant="success"
                          size="xl"
                          title="Attend Lecture"
                        >
                          <UserPlus className="w-5 h-5" />
                          <span>Attend</span>
                        </LiquidButton>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-black dark:text-slate-400 uppercase tracking-widest ml-1 flex justify-between">
                        <GlitchText text="Target Percentage" />
                        <span className="text-indigo-500 font-black">{targetPercentage}%</span>
                      </label>
                      <div className="relative group/input">
                         <input
                          type="range"
                          min="0"
                          max="100"
                          value={targetPercentage}
                          onChange={(e) => setTargetPercentage(Number(e.target.value))}
                          className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-400 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                        />
                      </div>
                      <div className="flex justify-between px-1 mt-2 gap-2">
                        {[60, 75, 80, 85, 90].map(pct => (
                          <LiquidButton
                            key={pct}
                            onClick={() => setTargetPercentage(pct)}
                            className={`flex-1 text-[10px] font-black py-1 rounded-xl border transition-all h-12 hover:shadow-[0_0_10px_rgba(99,102,241,0.2)] ${
                              Number(targetPercentage) === pct 
                                ? "bg-indigo-500 text-white border-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.1)]" 
                                : "bg-slate-100 dark:bg-slate-800/50 text-black dark:text-slate-400 border-slate-200 dark:border-white/5 hover:bg-slate-200 dark:hover:bg-slate-700"
                            }`}
                            variant="ghost"
                            size="sm"
                          >
                            {pct}%
                          </LiquidButton>
                        ))}
                      </div>
                    </div>
                  </div>
                  )}

                  {/* Simulation Toggle */}
                  {!isLoading && result && (
                    <div className="flex justify-center py-4">
                      <LiquidButton
                        onClick={() => {
                          setShowSimulation(!showSimulation);
                          setSimulationSteps(0);
                        }}
                        className="text-xs font-black uppercase tracking-[0.2em] flex items-center gap-3 shadow-xl"
                        variant={showSimulation ? "default" : "secondary"}
                        size="xl"
                        title={showSimulation ? "Close Status" : "Check Attendance Status"}
                      >
                        {showSimulation ? (
                          <>
                            <X className="w-5 h-5" />
                            <span>Close Status</span>
                          </>
                        ) : (
                          <>
                            <Brain className="w-5 h-5" />
                            <span>ATTENDANCE STATUS</span>
                          </>
                        )}
                      </LiquidButton>
                    </div>
                  )}

                  {/* Simulation Controls */}
                  <AnimatePresence>
                    {showSimulation && result && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, y: -10 }}
                        animate={{ height: "auto", opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -10 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-slate-100/50 dark:bg-slate-800/20 border border-slate-200 dark:border-white/5 rounded-3xl p-5 mb-6 shadow-inner">
                          <p className="text-[10px] text-black dark:text-slate-500 font-black uppercase tracking-widest mb-4 text-center opacity-60">
                            <GlitchText text="Predict your attendance status" />
                          </p>
                          <div className="flex items-center justify-center gap-4">
                            <LiquidButton
                              onClick={() => setSimulationSteps(prev => prev - 1)}
                              className="px-4 py-3 rounded-2xl bg-rose-500/10 text-rose-500 border border-rose-500/20 hover:bg-rose-500/20 transition-all flex items-center justify-center gap-2 shadow-sm active:scale-90 text-xs font-bold uppercase tracking-wider"
                              title="Miss Next Class"
                              variant="ghost"
                            >
                              <TrendingDown className="w-5 h-5" />
                              <span>Miss Next</span>
                            </LiquidButton>
                            
                            <div className="text-center min-w-[80px] relative">
                              <AnimatePresence mode="wait">
                                <motion.div 
                                  key={simulationSteps}
                                  initial={{ scale: 0.8, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  exit={{ scale: 1.2, opacity: 0 }}
                                  className={`text-3xl font-black tracking-tighter ${
                                    simulationSteps > 0 ? "text-emerald-500" : simulationSteps < 0 ? "text-rose-500" : "text-black dark:text-white"
                                  }`}
                                >
                                  {simulationSteps > 0 ? `+${simulationSteps}` : simulationSteps}
                                </motion.div>
                              </AnimatePresence>
                              <div className="text-[9px] text-black dark:text-slate-500 font-black uppercase tracking-widest mt-1">
                                {simulationSteps > 0 ? "Attend" : simulationSteps < 0 ? "Miss" : "Current"}
                              </div>
                            </div>

                            <LiquidButton
                              onClick={() => setSimulationSteps(prev => prev + 1)}
                              className="px-4 py-3 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all flex items-center justify-center gap-2 shadow-sm active:scale-90 text-xs font-bold uppercase tracking-wider"
                              title="Attend Next Class"
                              variant="ghost"
                            >
                              <TrendingUp className="w-5 h-5" />
                              <span>Attend Next</span>
                            </LiquidButton>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Result Card */}
                  <div>
                    <AnimatePresence mode="wait">
                      {isLoading ? (
                        <motion.div
                          key="skeleton"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <ResultSkeleton />
                        </motion.div>
                      ) : result && (
                        <motion.div
                          key="result"
                          className="mt-2 relative"
                          initial={{ opacity: 0, y: 20, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 20, scale: 0.95 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                          <div 
                            className={`rounded-2xl p-6 border backdrop-blur-md shadow-xl transition-colors duration-500 relative overflow-hidden ${
                              result.status === "safe" || result.status === "perfect"
                                ? "bg-emerald-500/10 border-emerald-500/20 shadow-emerald-500/10"
                                : "bg-rose-500/10 border-rose-500/20 shadow-rose-500/10"
                            }`}
                          >
                            {/* Toggle Button */}
                            <LiquidButton
                              onClick={() => setDisplayMode(prev => prev === "percentage" ? "count" : "percentage")}
                              className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 hover:text-black dark:text-white dark:text-white hover:shadow-[0_0_10px_rgba(255,255,255,0.1)] transition-colors z-20 w-8 h-8"
                              title="Toggle View"
                              variant="ghost"
                              size="icon"
                            >
                              <ArrowRightLeft className="w-4 h-4" />
                            </LiquidButton>



                            <div className="flex items-center justify-between mb-4">
                              <div className="h-9 flex items-center">
                                <AnimatePresence mode="wait">
                                  <motion.div
                                    key={result.status}
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${
                                      result.status === "safe" || result.status === "perfect"
                                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                                        : "bg-rose-500/10 border-rose-500/20 text-rose-400"
                                    }`}
                                  >
                                    {result.status === "safe" || result.status === "perfect" ? (
                                      <CheckCircle className="w-4 h-4" />
                                    ) : (
                                      <AlertTriangle className="w-4 h-4" />
                                    )}
                                    <span className="font-black text-[10px] uppercase tracking-widest">
                                      {result.status === "safe" ? "On Track" : result.status === "perfect" ? "Perfect" : "At Risk"}
                                    </span>
                                  </motion.div>
                                </AnimatePresence>
                              </div>
                              <div className="text-[10px] font-black text-black dark:text-slate-400 bg-slate-100/80 dark:bg-slate-800/50 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/5 uppercase tracking-widest">
                                Target: {targetPercentage}%
                              </div>
                            </div>

                            {/* Prominent Percentage Display */}
                            <div className="text-center mb-6">
                              <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="inline-block"
                              >
                                <div className={`text-6xl font-black tracking-tighter ${
                                  result.status === "safe" || result.status === "perfect" ? "text-emerald-500" : "text-rose-500"
                                }`}>
                                  <motion.span>{roundedPercentage}</motion.span><span className="text-2xl opacity-50">%</span>
                                </div>
                                <div className="text-[10px] font-black text-black dark:text-slate-500 uppercase tracking-[0.3em] mt-1">
                                  Current Attendance
                                </div>
                              </motion.div>
                            </div>
                            
                            <div className="flex justify-center py-6 relative">
                                {/* Circular Progress Chart */}
                                <div className="relative w-48 h-48">
                                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                                        {/* Background Track */}
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="45"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="8"
                                            className="text-slate-800"
                                        />
                                        {/* Target Marker (Background) */}
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="45"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="8"
                                            strokeDasharray={`1, 282`} 
                                            strokeDashoffset={-((Number(targetPercentage) / 100) * 282)}
                                            className="text-black dark:text-white dark:text-white/20"
                                            strokeLinecap="butt"
                                        />
                                        {/* Progress Circle */}
                                        <motion.circle
                                            cx="50"
                                            cy="50"
                                            r="45"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="8"
                                            strokeLinecap="round"
                                            className={result.status === "safe" || result.status === "perfect" ? "text-emerald-500" : "text-rose-500"}
                                            initial={{ pathLength: 0 }}
                                            style={{ pathLength: progressPathLength }}
                                        />
                                    </svg>
                                    
                                    {/* Center Content */}
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                        <AnimatePresence mode="wait">
                                            {displayMode === "percentage" ? (
                                                <motion.div
                                                    key="percentage"
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.8 }}
                                                    className="flex flex-col items-center"
                                                >
                                                    <div className={`text-4xl font-bold ${
                                                        result.status === "safe" || result.status === "perfect" ? "text-emerald-400" : "text-rose-400"
                                                    }`}>
                                                        {result.percentage.toFixed(1)}%
                                                    </div>
                                                    <div className="text-xs text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 mt-1 uppercase tracking-wide">Attendance</div>
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    key="count"
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.8 }}
                                                    className="flex flex-col items-center"
                                                >
                                                    <div className={`text-4xl font-bold ${
                                                        result.status === "safe" || result.status === "perfect" ? "text-emerald-400" : "text-rose-400"
                                                    }`}>
                                                        {result.status === "safe" ? result.classesToMiss : result.classesToAttend}
                                                    </div>
                                                    <div className="text-xs text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 mt-1 uppercase tracking-wide">
                                                        {result.status === "safe" ? "Buffer" : "Needed"}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>
                            </div>

                            {/* Linear Progress Bar */}
                            <div className="px-4 mb-6">
                              <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800/80 rounded-full relative overflow-visible">
                                {/* Target Marker Line */}
                                <div 
                                  className="absolute -top-2 -bottom-2 w-0.5 bg-white z-20 shadow-[0_0_8px_rgba(255,255,255,0.5)] group/marker cursor-help"
                                  style={{ left: `${Math.min(Number(targetPercentage), 100)}%` }}
                                >
                                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-black dark:text-white dark:text-white text-[10px] font-bold px-2 py-1 rounded border border-slate-200 dark:border-white/10 opacity-0 group-hover/marker:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
                                    Target: {targetPercentage}%
                                    <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 border-r border-b border-slate-200 dark:border-white/10 rotate-45"></div>
                                  </div>
                                </div>
                                
                                {/* Progress Fill */}
                                <motion.div
                                  className={`h-full rounded-full ${
                                    result.status === "safe" || result.status === "perfect" 
                                      ? "bg-gradient-to-r from-emerald-500/40 to-emerald-400" 
                                      : "bg-gradient-to-r from-rose-500/40 to-rose-400"
                                  }`}
                                  initial={{ width: 0 }}
                                  style={{ width: progressWidth }}
                                />
                              </div>
                              <div className="flex justify-between text-[10px] text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 mt-2 font-mono uppercase tracking-wider">
                                <span>0%</span>
                                <span className={result.percentage >= Number(targetPercentage) ? "text-emerald-400/70" : "text-rose-400/70"}>
                                  Current: {result.percentage.toFixed(1)}%
                                </span>
                                <span>100%</span>
                              </div>
                            </div>

                            <p className="text-slate-200 leading-relaxed font-medium mt-2 text-sm text-center">
                              {result.message}
                            </p>
                            
                            <div className="mt-6 flex flex-wrap justify-center gap-3">
                              <LiquidButton
                                onClick={saveToHistory}
                                disabled={isSaving}
                                className="px-6 py-2.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30 hover:text-black dark:text-white dark:text-white hover:shadow-[0_0_15px_rgba(99,102,241,0.2)] transition-all text-sm font-medium flex items-center gap-2 group/save disabled:opacity-50 disabled:cursor-not-allowed"
                                size="icon"
                                title="Save Result"
                              >
                                {isSaving ? (
                                  <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                  <Save className="w-5 h-5 group-hover/save:scale-110 transition-transform" />
                                )}
                              </LiquidButton>

                              <LiquidButton
                                onClick={handleShare}
                                className="px-6 py-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30 hover:text-black dark:text-white dark:text-white transition-all text-sm font-medium flex items-center gap-2 group/share"
                                size="icon"
                                title="Share Result"
                              >
                                {isSharing ? (
                                  <Check className="w-5 h-5 text-emerald-400" />
                                ) : (
                                  <Share2 className="w-5 h-5 group-hover/share:scale-110 transition-transform" />
                                )}
                              </LiquidButton>

                              <LiquidButton
                                onClick={handleExportCSV}
                                className="px-6 py-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 hover:text-black dark:text-white dark:text-white transition-all text-sm font-medium flex items-center gap-2 group/export"
                                size="icon"
                                title="Export CSV"
                              >
                                <Download className="w-5 h-5 group-hover/export:translate-y-0.5 transition-transform" />
                              </LiquidButton>
                              
                              <LiquidButton
                                onClick={handleReset}
                                className="px-6 py-2.5 rounded-xl bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 hover:text-black dark:text-white dark:text-white transition-all text-sm font-medium flex items-center gap-2 group/reset"
                                size="icon"
                                title="Reset"
                              >
                                <RefreshCw className="w-5 h-5 group-hover/reset:rotate-180 transition-transform duration-500" />
                              </LiquidButton>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="history"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="h-full overflow-y-auto pr-2 custom-scrollbar"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-black dark:text-white flex items-center gap-2">
                      <Clock className="w-5 h-5 text-indigo-400" />
                      <GlitchText text="History" />
                    </h3>
                    <div className="flex items-center gap-2">
                      {history.length > 0 && (
                        <LiquidButton
                          onClick={() => {
                            if (confirm("Clear all history?")) setHistory([]);
                          }}
                          className="p-1.5 rounded-md text-rose-400 hover:bg-rose-500/10 transition-all w-7 h-7"
                          title="Clear All History"
                          variant="ghost"
                          size="icon"
                        >
                          <Trash2 className="w-4 h-4" />
                        </LiquidButton>
                      )}
                      <span className="text-xs text-black dark:text-slate-400 mr-2">{history.length} saved</span>
                      
                      {/* Sort Controls */}
                      <div className="flex bg-slate-100/80 dark:bg-slate-200 dark:bg-slate-800/50 rounded-lg p-1 border border-slate-200 dark:border-white/5">
                        <LiquidButton
                          onClick={() => toggleSort("date")}
                          className={`p-1.5 rounded-md transition-all w-7 h-7 ${
                            sortField === "date" ? "bg-indigo-500/20 text-indigo-400" : "text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 hover:text-black dark:text-slate-300 dark:text-slate-300"
                          }`}
                          title={`Sort by Date ${sortField === "date" ? (sortDirection === "asc" ? "(Oldest)" : "(Newest)") : ""}`}
                          variant="ghost"
                          size="icon"
                        >
                          {sortField === "date" && sortDirection === "asc" ? (
                            <ArrowUp className="w-3.5 h-3.5" />
                          ) : (
                            <ArrowDown className="w-3.5 h-3.5" />
                          )}
                        </LiquidButton>
                        <LiquidButton
                          onClick={() => toggleSort("percentage")}
                          className={`p-1.5 rounded-md transition-all w-7 h-7 ${
                            sortField === "percentage" ? "bg-indigo-500/20 text-indigo-400" : "text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 hover:text-black dark:text-slate-300 dark:text-slate-300"
                          }`}
                          title={`Sort by Percentage ${sortField === "percentage" ? (sortDirection === "asc" ? "(Low to High)" : "(High to Low)") : ""}`}
                          variant="ghost"
                          size="icon"
                        >
                          <Percent className="w-3.5 h-3.5" />
                        </LiquidButton>
                      </div>

                      {history.length > 0 && (
                        <LiquidButton
                          onClick={exportHistory}
                          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 backdrop-blur-md text-indigo-300 hover:text-black dark:text-white dark:text-white border border-slate-200 dark:border-white/10 hover:border-indigo-500/30 hover:shadow-[0_0_15px_rgba(99,102,241,0.2)] transition-all text-xs font-medium flex items-center gap-2 ml-2 group/export"
                          title="Export History as CSV"
                          variant="ghost"
                          size="icon"
                        >
                          <Download className="w-4 h-4 group-hover/export:scale-110 transition-transform" />
                        </LiquidButton>
                      )}
                    </div>
                  </div>

                  {loadingHistory ? (
                    <HistorySkeleton />
                  ) : history.length === 0 ? (
                    <div className="text-center py-12 text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400">
                      <History className="w-12 h-12 mx-auto mb-3 opacity-20" />
                      <p>No history yet</p>
                      <p className="text-xs mt-1">Save calculations to see them here</p>
                    </div>
                  ) : (
                    <div className="space-y-3 pb-4">
                      <AnimatePresence mode="popLayout">
                        {sortedHistory.map((item) => {
                          const { status, value, label } = getHistoryItemStatus(item);
                          return (
                            <motion.div
                              key={item.id}
                              layout
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              transition={{ duration: 0.2 }}
                              className="bg-slate-100/80 dark:bg-slate-200 dark:bg-slate-800/50 border border-slate-200 dark:border-white/5 rounded-xl p-4 hover:bg-slate-200 dark:bg-slate-800 transition-colors cursor-pointer group/item relative"
                              onClick={() => loadHistoryItem(item)}
                            >
                              <div className="flex justify-between items-start mb-2">
                                <div className="text-xs text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 font-mono">
                                  {formatDate(item.timestamp)}
                                </div>
                                <LiquidButton
                                  onClick={(e) => deleteHistoryItem(item.id, e)}
                                  className="text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 hover:text-rose-400 hover:shadow-[0_0_10px_rgba(244,63,94,0.2)] transition-colors p-1 -mr-2 -mt-2 opacity-0 group-hover/item:opacity-100 w-6 h-6"
                                  variant="ghost"
                                  size="icon"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </LiquidButton>
                              </div>
                            
                            <div className="flex justify-between items-end">
                              <div>
                                <div className="text-xs text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 uppercase tracking-wider mb-0.5 flex gap-3">
                                  <span>{item.attended} / {item.total}</span>
                                  <span className="text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400">Target: {item.target || 75}%</span>
                                </div>
                                <div className={`text-xl font-bold ${
                                  item.percentage >= (item.target || 75) ? "text-emerald-400" : "text-rose-400"
                                }`}>
                                  {item.percentage.toFixed(1)}%
                                </div>
                                <div className={`text-xs mt-1 ${
                                  status === "safe" ? "text-emerald-400/70" : "text-rose-400/70"
                                }`}>
                                  {value} {label}
                                </div>
                              </div>
                              <div className="text-xs text-indigo-400 font-medium opacity-0 group-hover/item:opacity-100 transition-opacity">
                                Load
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Top Right Controls - Removed as they are now in the header navigation */}
          <div className="absolute top-8 right-8 flex gap-2 invisible">
             <LiquidButton
              onClick={() => setShowHistory(!showHistory)}
              className={`p-2 rounded-full transition-all w-9 h-9 ${
                showHistory 
                  ? "bg-indigo-500 text-black dark:text-white dark:text-white shadow-lg shadow-indigo-500/25" 
                  : "text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 hover:text-black dark:text-white dark:text-white hover:bg-white/5 hover:shadow-[0_0_10px_rgba(255,255,255,0.1)]"
              }`}
              title="History"
              variant={showHistory ? "default" : "ghost"}
              size="icon"
            >
              <History className="w-5 h-5" />
            </LiquidButton>
            
            {(totalClasses !== "" || attendedClasses !== "") && !showHistory && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <LiquidButton
                  onClick={handleReset}
                  className="p-2 rounded-full text-black dark:text-black dark:text-black dark:text-black dark:text-black dark:text-slate-400 hover:text-black dark:text-white dark:text-white hover:bg-white/5 hover:shadow-[0_0_10px_rgba(255,255,255,0.1)] transition-all w-9 h-9"
                  title="Reset"
                  variant="ghost"
                  size="icon"
                >
                  <RefreshCw className="w-5 h-5" />
                </LiquidButton>
              </motion.div>
            )}
          </div>
        </div>

        {/* Download Buttons */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <LiquidButton 
              variant="android"
              className="h-auto py-4 px-6 flex-row gap-4 w-full justify-start"
              onClick={() => window.open("https://drive.google.com/file/d/1Xkfx5Qv8yweyCx0e7dSHKilpdkmLSA9E/view?usp=drive_link", "_blank")}
            >
              <svg className="w-10 h-10 fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.0745 13.8533 7.5317 12 7.5317s-3.5902.5428-5.1362 1.418L4.8416 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396"/>
              </svg>
              <div className="flex flex-col items-start text-left">
                <span className="text-[10px] uppercase tracking-wide opacity-80 font-medium">Download for</span>
                <span className="text-lg font-bold leading-none">Android</span>
              </div>
            </LiquidButton>

            <LiquidButton 
              variant="ios"
              className="h-auto py-4 px-6 flex-row gap-4 w-full justify-start"
              onClick={() => setShowIOSAlert(true)}
            >
              <svg className="w-10 h-10 fill-current shrink-0" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z"/>
              </svg>
              <div className="flex flex-col items-start text-left">
                <span className="text-[10px] uppercase tracking-wide opacity-80 font-medium">Download for</span>
                <span className="text-lg font-bold leading-none">iOS</span>
              </div>
            </LiquidButton>
        </div>
      </div>

      {/* iOS Coming Soon Modal */}
      <AnimatePresence>
        {showIOSAlert && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowIOSAlert(false)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-[2rem] p-8 shadow-2xl max-w-sm w-full text-center relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
               <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 pointer-events-none" />
               <div className="relative z-10 flex flex-col items-center">
                 <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 shadow-inner">
                   <svg className="w-10 h-10 fill-current" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                     <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z"/>
                   </svg>
                 </div>
                 <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3">Coming Soon!</h3>
                 <p className="text-slate-600 dark:text-slate-300 mb-8 font-medium leading-relaxed">
                   FOR IOS GENIUS ATTENDANCE TRACKER COMING SOON
                 </p>
                 <LiquidButton onClick={() => setShowIOSAlert(false)} className="w-full font-bold" variant="ios" size="lg">
                   Got it
                 </LiquidButton>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
