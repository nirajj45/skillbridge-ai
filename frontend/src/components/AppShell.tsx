"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  Map,
  TrendingUp,
  MessageSquare,
  UserCheck,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { useStudent } from "@/context/StudentContext";

const NAV_ITEMS = [
  { href: "/analyzer", label: "Resume Analyzer", icon: FileText },
  { href: "/roadmap", label: "Learning Roadmap", icon: Map },
  { href: "/predictor", label: "Performance Predictor", icon: TrendingUp },
  { href: "/interview", label: "Mock Interview", icon: MessageSquare },
];

export function AppShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { analysis, targetRole, backendOnline, loadSampleStudent, loading } = useStudent();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row p-4 lg:p-6 gap-6 max-w-[1440px] mx-auto">
      {/* Liquid Glass Left Sidebar */}
      <aside className="liquid-glass rounded-3xl p-5 lg:w-64 flex flex-col justify-between shrink-0">
        <div>
          <Link href="/analyzer" className="flex items-center gap-3 px-2 py-2 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-bold text-slate-900 tracking-tight leading-none text-base">
                SkillBridge AI
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                Career Intelligence
              </span>
            </div>
          </Link>

          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (pathname === "/" && item.href === "/analyzer");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:bg-white/80 hover:text-slate-900"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 pt-4 border-t border-slate-200/80 space-y-3">
          <div className="liquid-glass-card rounded-2xl p-3">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Active Student
            </div>
            <div className="text-sm font-bold text-slate-900 mt-0.5 truncate">
              {analysis?.student_name || "Aarav Deshmukh"}
            </div>
            <div className="text-xs text-emerald-700 font-medium mt-0.5 truncate">
              ATS Readiness: {analysis?.ats_score ?? 82}/100
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs px-2">
            <span
              className={`w-2 h-2 rounded-full ${
                backendOnline
                  ? "bg-emerald-500"
                  : backendOnline === false
                  ? "bg-amber-500"
                  : "bg-slate-300"
              }`}
            />
            <span className="text-slate-600 font-medium">
              {backendOnline ? "FastAPI + ML Connected" : "Backend Offline (:8000)"}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col gap-6 min-w-0">
        <header className="liquid-glass rounded-3xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
              <span>Student Workspace</span>
              <span>•</span>
              <span>{subtitle}</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900 mt-0.5">{title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/85 border border-slate-200 text-slate-700">
              <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
              {targetRole}
            </span>
            <button
              onClick={loadSampleStudent}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition shadow-sm"
            >
              <UserCheck className="w-3.5 h-3.5" />
              Load Sample Student Profile
            </button>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
