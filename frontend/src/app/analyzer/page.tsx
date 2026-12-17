"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Upload,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
  FileCheck2,
  Compass,
} from "lucide-react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { AppShell } from "@/components/AppShell";
import { useStudent, API_BASE } from "@/context/StudentContext";

export default function AnalyzerPage() {
  const {
    targetRole,
    setTargetRole,
    analysis,
    setAnalysis,
    setRoadmap,
    setCompletedTasks,
    loading,
    setLoading,
  } = useStudent();

  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const handleAnalyzeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("target_role", targetRole);
      if (resumeFile) {
        formData.append("file", resumeFile);
      }
      const res = await fetch(`${API_BASE}/analyze-resume`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setAnalysis(data);

      // Automatically sync missing skills into the Learning Roadmap
      const missingList = (data.missing_skills || []).map((m: { skill: string }) => m.skill);
      const rmRes = await fetch(`${API_BASE}/generate-roadmap`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target_role: targetRole, missing_skills: missingList }),
      });
      const rmData = await rmRes.json();
      setRoadmap(rmData);
      setCompletedTasks({});
    } catch (err) {
      alert("Please ensure the FastAPI backend is running on http://localhost:8000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell
      title="Resume Analyzer & Career Match Engine"
      subtitle="ATS Diagnostics & Competency Benchmarking"
    >
      {/* Top Bento Row: PDF Upload + ATS Score & Top 3 Career Matches */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleAnalyzeSubmit}
          className="liquid-glass rounded-3xl p-6 lg:col-span-5 flex flex-col justify-between gap-5"
        >
          <div>
            <h2 className="font-bold text-slate-900 text-base">Resume & Role Input</h2>
            <p className="text-xs text-slate-500 mt-0.5 mb-4">
              Upload a PDF resume to extract technical skills, compute ATS readiness, and map career fits.
            </p>

            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Target Job Role
            </label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 mb-4"
              placeholder="e.g. AI & Machine Learning Engineer"
              required
            />

            <label className="border-2 border-dashed border-slate-300 hover:border-emerald-600 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer bg-white/45 transition">
              <Upload className="w-6 h-6 text-emerald-600 mb-2" />
              <span className="text-xs font-semibold text-slate-800">
                {resumeFile ? resumeFile.name : "Drop PDF Resume here or click to browse"}
              </span>
              <span className="text-[11px] text-slate-500 mt-1">
                Supports standard multi-page PDF resumes up to 5MB
              </span>
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <FileCheck2 className="w-4 h-4 text-emerald-400" />
            )}
            {loading ? "Extracting & Evaluating..." : "Analyze Resume & Update Roadmap"}
          </button>
        </form>

        {analysis && (
          <div className="liquid-glass rounded-3xl p-6 lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  ATS Readiness Score
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-extrabold text-slate-900">
                    {analysis.ats_score}
                  </span>
                  <span className="text-sm font-semibold text-slate-500">/ 100</span>
                </div>
                <p className="text-xs text-slate-600 mt-2 max-w-lg leading-relaxed">
                  {analysis.resume_summary}
                </p>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold shrink-0">
                {analysis.ats_score >= 80 ? "Strong Role Alignment" : "Optimization Recommended"}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-emerald-600" />
                  Top 3 Career Path Matches
                </h3>
                <Link
                  href="/roadmap"
                  className="text-xs font-semibold text-emerald-700 hover:underline flex items-center gap-1"
                >
                  Open 4-Week Roadmap <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="space-y-2.5">
                {analysis.top_3_career_matches?.map((match, idx) => (
                  <div key={idx} className="liquid-glass-card rounded-2xl p-3.5">
                    <div className="flex justify-between items-center text-sm font-bold text-slate-900 mb-1">
                      <span>{match.role}</span>
                      <span className="text-emerald-700">{match.match_pct}% Match</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mb-1.5">
                      <div
                        className="h-full bg-emerald-600 rounded-full"
                        style={{ width: `${match.match_pct}%` }}
                      />
                    </div>
                    <p className="text-xs text-slate-600">{match.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Bento Row: Radar Chart + Matched/Missing Skills & Bullet Improvements */}
      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="liquid-glass rounded-3xl p-6 lg:col-span-5">
            <h2 className="font-bold text-slate-900 text-base">Competency Radar</h2>
            <p className="text-xs text-slate-500 mb-3">
              Candidate profile (Emerald) vs. Industry benchmark (Amber)
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={analysis.radar_data}>
                  <PolarGrid stroke="#cbd5e1" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "#334155", fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar
                    name="Candidate"
                    dataKey="userScore"
                    stroke="#059669"
                    fill="#059669"
                    fillOpacity={0.35}
                  />
                  <Radar
                    name="Benchmark"
                    dataKey="benchmarkScore"
                    stroke="#d97706"
                    fill="#d97706"
                    fillOpacity={0.14}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="liquid-glass rounded-3xl p-6 lg:col-span-7 space-y-5">
            <div>
              <h2 className="font-bold text-slate-900 text-base mb-2.5">
                Verified Skills & Priority Skill Gaps
              </h2>
              <div className="flex flex-wrap gap-2 mb-3">
                {analysis.matched_skills?.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {skill}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {analysis.missing_skills?.map((gap, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {gap.skill} • {gap.priority} Priority
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/80">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Resume Bullet Improvements (Before vs. After)
              </h3>
              <div className="space-y-3">
                {analysis.bullet_improvements?.map((item, idx) => (
                  <div key={idx} className="liquid-glass-card rounded-2xl p-3.5 text-xs space-y-1.5">
                    <p className="text-slate-500 line-through">{item.before}</p>
                    <p className="text-slate-900 font-medium flex items-start gap-2">
                      <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item.after}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
