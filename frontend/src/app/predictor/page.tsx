"use client";

import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";
import { Activity, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useStudent, API_BASE } from "@/context/StudentContext";
import { PerformancePrediction } from "@/types/skillbridge";

const SLIDERS = [
  { key: "attendance_pct", label: "Lecture Attendance (%)", min: 45, max: 100, step: 1, unit: "%" },
  { key: "study_hours_weekly", label: "Weekly Self-Study Hours", min: 2, max: 40, step: 1, unit: " hrs" },
  { key: "previous_cgpa", label: "Previous Semester CGPA", min: 4.5, max: 10.0, step: 0.1, unit: "" },
  { key: "assignment_completion_pct", label: "Assignment Completion (%)", min: 30, max: 100, step: 1, unit: "%" },
  { key: "coding_practice_hours", label: "Weekly Coding Practice Hours", min: 0, max: 28, step: 1, unit: " hrs" },
  { key: "extracurricular_score", label: "Extracurricular & Hackathon Score", min: 1, max: 10, step: 0.5, unit: "/10" },
] as const;

export default function PredictorPage() {
  const { backendOnline } = useStudent();

  const [inputs, setInputs] = useState({
    attendance_pct: 84,
    study_hours_weekly: 16,
    previous_cgpa: 7.9,
    assignment_completion_pct: 88,
    coding_practice_hours: 9,
    extracurricular_score: 7.0,
  });

  const [prediction, setPrediction] = useState<PerformancePrediction | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch(`${API_BASE}/predict-performance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs),
      })
        .then((res) => res.json())
        .then(setPrediction)
        .catch(() => {});
    }, 120);
    return () => clearTimeout(timer);
  }, [inputs, backendOnline]);

  return (
    <AppShell
      title="Student Academic Performance Predictor"
      subtitle="Scikit-Learn Random Forest Regressor & Risk Classifier"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Controls Card */}
        <div className="liquid-glass rounded-3xl p-6 lg:col-span-5 space-y-4">
          <div>
            <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-600" />
              Academic Telemetry Controls
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Adjust student engagement indicators to trigger live ML inference.
            </p>
          </div>

          <div className="space-y-4 pt-1">
            {SLIDERS.map((s) => {
              const val = inputs[s.key];
              return (
                <div key={s.key} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700">{s.label}</span>
                    <span className="text-slate-900 font-bold">
                      {val}
                      {s.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={val}
                    onChange={(e) =>
                      setInputs((prev) => ({
                        ...prev,
                        [s.key]: parseFloat(e.target.value),
                      }))
                    }
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Live ML Inference Output */}
        <div className="liquid-glass rounded-3xl p-6 lg:col-span-7 flex flex-col justify-between gap-6">
          {prediction ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Predicted End-Semester CGPA
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-5xl font-extrabold text-slate-900">
                      {prediction.predicted_cgpa.toFixed(2)}
                    </span>
                    <span className="text-base font-semibold text-slate-500">/ 10.00</span>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <span className="block text-xs font-medium text-slate-500">
                    Academic Risk Classification
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold ${
                      prediction.risk_level === "Low"
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                        : prediction.risk_level === "Moderate"
                        ? "bg-amber-100 text-amber-800 border border-amber-300"
                        : "bg-rose-100 text-rose-800 border border-rose-300"
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {prediction.risk_level} Risk ({prediction.confidence_pct}% Conf.)
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Feature Impact Contribution (Delta vs. Cohort Baseline)
                </h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={prediction.feature_impacts}
                      layout="vertical"
                      margin={{ left: 25, right: 15 }}
                    >
                      <XAxis type="number" tick={{ fontSize: 11 }} />
                      <YAxis
                        type="category"
                        dataKey="feature"
                        tick={{ fontSize: 11, fill: "#334155" }}
                        width={115}
                      />
                      <Tooltip />
                      <ReferenceLine x={0} stroke="#94a3b8" />
                      <Bar dataKey="impact" radius={[4, 4, 4, 4]}>
                        {prediction.feature_impacts.map((entry, idx) => (
                          <Cell
                            key={idx}
                            fill={entry.impact >= 0 ? "#059669" : "#d97706"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="liquid-glass-card rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span>
                  Trained on <strong className="text-slate-900">{prediction.model_metrics.dataset_rows}</strong> student records
                </span>
                <span>
                  Regressor R²: <strong className="text-emerald-700">{prediction.model_metrics.r2_score}</strong> • MAE:{" "}
                  <strong className="text-slate-900">{prediction.model_metrics.mae}</strong> • Classifier Acc:{" "}
                  <strong className="text-emerald-700">{(prediction.model_metrics.accuracy * 100).toFixed(1)}%</strong>
                </span>
              </div>
            </>
          ) : (
            <div className="text-sm text-slate-500 py-12 text-center">
              Connecting to FastAPI Random Forest model on port 8000...
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
