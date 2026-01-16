import React, { useEffect, useRef, useState } from "react";
import { 
  Database, Code, FileSpreadsheet, BarChart3, 
  Server, Cloud, HardDrive, Globe, 
  BookOpen, Users, ClipboardList, Brain 
} from "lucide-react";
import { useTheme } from "./ThemeContext.tsx";
import { Theme } from "../types.ts";

export default function TechEvolution() {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  const labelClass = `text-xl md:text-2xl font-semibold ${theme === Theme.DarkGradient ? 'text-blue-300/80' : 'text-[#003C5A]'}`;

  const rowCardClass = `
    flex items-center justify-center gap-2 border rounded-xl px-5 py-3 w-full sm:w-64 transition-all duration-300
    shadow-[0_0_10px_rgba(0,0,0,0.1)]
    hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59,130,246,0.35)]
  `;

  const rows = [
    { early: "FoxPro", earlyIcon: Database, modern: "Python", modernIcon: Code },
    { early: "Lotus 1-2-3", earlyIcon: FileSpreadsheet, modern: "Power BI", modernIcon: BarChart3 },
    { early: "dBase", earlyIcon: Database, modern: "Cloud Data Platforms", modernIcon: Cloud },
    { early: "On-Prem Servers", earlyIcon: Server, modern: "SaaS & Micro-SaaS", modernIcon: Globe },
    { early: "Local Storage", earlyIcon: HardDrive, modern: "Cloud Storage", modernIcon: Cloud },
    { early: "Classroom Teaching", earlyIcon: BookOpen, modern: "Global Team Leadership", modernIcon: Users },
    { early: "Manual Processes", earlyIcon: ClipboardList, modern: "ML / AI", modernIcon: Brain },
  ];

  return (
    <div ref={containerRef} className="w-full mx-auto relative px-0">
        <div className="flex justify-center items-center mb-6 px-2 gap-8 md:gap-12">
        <h3 className={labelClass}>Early Era</h3>
        <div className={`font-bold text-lg tracking-widest drop-shadow-glow ${theme === Theme.DarkGradient ? 'text-cyan-300' : 'text-[#F79256]'}`}>VS</div>
        <h3 className={labelClass}>Modern Era</h3>
        </div>

        <div className="space-y-3">
        {rows.map((row, index) => (
            <div
            key={index}
            className={`flex items-center justify-center gap-4 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
            style={{ transitionDelay: `${index * 150}ms` }}
            >
            <div className={`${rowCardClass} ${theme === Theme.DarkGradient ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10' : 'bg-white border-[#7DCFB6]/30 text-[#003C5A] hover:bg-[#7DCFB6]/10'}`}>
                <row.earlyIcon size={16} className="flex-shrink-0 opacity-70" />
                <span className="text-sm md:text-base font-medium truncate">{row.early}</span>
            </div>
            <div className={`flex-shrink-0 animate-arrowPulse text-sm ${theme === Theme.DarkGradient ? 'text-cyan-300' : 'text-[#7DCFB6]'}`}>→</div>
            <div className={`${rowCardClass} ${theme === Theme.DarkGradient ? 'bg-cyan-400/5 border-cyan-400/20 text-cyan-200 hover:bg-cyan-400/10' : 'bg-[#7DCFB6]/10 border-[#7DCFB6]/30 text-[#003C5A] hover:bg-[#7DCFB6]/20'}`}>
                <row.modernIcon size={16} className={`flex-shrink-0 ${theme === Theme.DarkGradient ? 'text-cyan-300' : 'text-[#003C5A]'}`} />
                <span className="text-sm md:text-base font-semibold truncate">{row.modern}</span>
            </div>
            </div>
        ))}
        </div>
      <style>{`
        @keyframes arrowPulse {
          0%, 100% { opacity: 0.4; transform: translateX(0); }
          50% { opacity: 1; transform: translateX(6px); }
        }
        .animate-arrowPulse { animation: arrowPulse 1.8s infinite; }
      `}</style>
    </div>
  );
}