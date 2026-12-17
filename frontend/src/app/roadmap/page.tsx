"use client";

import React from "react";
import { Award, CheckSquare, Clock } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useStudent } from "@/context/StudentContext";

export default function RoadmapPage() {
  const { roadmap, completedTasks, toggleTask } = useStudent();

  const totalTasks =
    roadmap?.weeks?.reduce((sum, week) => sum + week.tasks.length, 0) || 12;
  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const progressPct = Math.round((completedCount / totalTasks) * 100);

  return (
    <AppShell
      title="Personalized 4-Week Learning Roadmap"
      subtitle="Skill-Gap Closure & Milestone Execution"
    >
      {/* Top Progress Summary Card */}
      <div className="liquid-glass rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-slate-900 text-lg">
              {roadmap?.target_role || "AI & Machine Learning Engineer"} Roadmap
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
              <Clock className="w-3 h-3" />
              ~{roadmap?.estimated_hours_per_week || 12} hrs/week
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Automatically generated from your Resume Analyzer skill gaps. Check off completed tasks to update your readiness score.
          </p>
        </div>

        <div className="w-full sm:w-72 shrink-0">
          <div className="flex justify-between text-xs font-bold mb-1.5">
            <span className="text-slate-700 flex items-center gap-1.5">
              <CheckSquare className="w-3.5 h-3.5 text-emerald-600" />
              Overall Completion ({completedCount}/{totalTasks})
            </span>
            <span className="text-emerald-700">{progressPct}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all duration-300 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 4-Week Milestone Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roadmap?.weeks?.map((week) => (
          <div
            key={week.week_num}
            className="liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900 text-white">
                  Week {week.week_num}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {week.tasks.filter((_, i) => completedTasks[`${week.week_num}-${i}`]).length} of{" "}
                  {week.tasks.length} done
                </span>
              </div>

              <h3 className="font-bold text-slate-900 text-base mb-3.5">{week.theme}</h3>

              <div className="space-y-2.5">
                {week.tasks.map((task, idx) => {
                  const key = `${week.week_num}-${idx}`;
                  const isDone = !!completedTasks[key];
                  return (
                    <label
                      key={key}
                      onClick={() => toggleTask(key)}
                      className="flex items-start gap-3 p-3 rounded-2xl bg-white/70 hover:bg-white border border-slate-200/80 cursor-pointer transition"
                    >
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => {}}
                        className="mt-0.5 accent-emerald-600 rounded cursor-pointer"
                      />
                      <span
                        className={`text-xs leading-relaxed ${
                          isDone ? "line-through text-slate-400" : "text-slate-800 font-medium"
                        }`}
                      >
                        {task}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200 flex items-start gap-3">
              <Award className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-800">
                  Hands-On Mini-Project Deliverable
                </span>
                <span className="text-xs font-bold text-slate-900">{week.mini_project}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
