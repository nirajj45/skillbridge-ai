"use client";

import React, { useState } from "react";
import { Send, RotateCcw, Award } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useStudent, API_BASE } from "@/context/StudentContext";

export default function InterviewPage() {
  const {
    targetRole,
    analysis,
    chatHistory,
    setChatHistory,
    questionNumber,
    setQuestionNumber,
    loading,
    setLoading,
  } = useStudent();

  const [answerInput, setAnswerInput] = useState("");

  const scoredTurns = chatHistory.filter((t) => typeof t.score === "number");
  const avgScore =
    scoredTurns.length > 0
      ? (scoredTurns.reduce((s, t) => s + (t.score || 0), 0) / scoredTurns.length).toFixed(1)
      : "—";

  const resetInterview = () => {
    setQuestionNumber(1);
    setChatHistory([
      {
        role: "assistant",
        content: `Session reset for ${targetRole}. Question 1 of 5: Walk me through a project from your resume where you had to optimize model accuracy or API latency under constraints.`,
      },
    ]);
  };

  const handleSendAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answerInput.trim() || loading) return;

    const userText = answerInput.trim();
    setAnswerInput("");
    const updated = [...chatHistory, { role: "user" as const, content: userText }];
    setChatHistory(updated);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/mock-interview`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target_role: targetRole,
          resume_summary: analysis?.resume_summary || "Engineering student candidate",
          history: updated.map(({ role, content }) => ({ role, content })),
          user_answer: userText,
        }),
      });
      const data = await res.json();
      setQuestionNumber(data.question_number || Math.min(questionNumber + 1, 5));
      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.next_question,
          score: data.score,
          feedback: data.feedback,
        },
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell
      title="AI Mock Interview & Career Coach"
      subtitle="Resume-Grounded 5-Question Technical & Behavioral Evaluation"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Scorecard & Rubric Panel */}
        <div className="liquid-glass rounded-3xl p-6 lg:col-span-4 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                Question {questionNumber} of 5
              </span>
              <button
                onClick={resetInterview}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <div>
              <h2 className="font-bold text-slate-900 text-base">Live Interview Scorecard</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Tailored to {analysis?.student_name || "Candidate"} • {targetRole}
              </p>
            </div>

            <div className="liquid-glass-card rounded-2xl p-4 flex items-center justify-between">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Running Average
                </span>
                <span className="text-3xl font-extrabold text-slate-900">{avgScore}</span>
                <span className="text-xs font-semibold text-slate-500"> / 10</span>
              </div>
              <Award className="w-8 h-8 text-emerald-600" />
            </div>

            <div className="liquid-glass-card rounded-2xl p-4 space-y-2 text-xs">
              <div className="font-bold text-slate-800">Scoring Criteria</div>
              <div className="flex justify-between text-slate-600">
                <span>• Technical Accuracy & Depth</span>
                <span className="font-semibold">40%</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>• Structured STAR Reasoning</span>
                <span className="font-semibold">35%</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>• Quantified Metrics & Trade-offs</span>
                <span className="font-semibold">25%</span>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 leading-relaxed">
            Tip: Mention specific tools, dataset sizes, latency numbers, or architectural trade-offs for a 9+ score.
          </div>
        </div>

        {/* Right Chat Interface */}
        <div className="liquid-glass rounded-3xl p-6 lg:col-span-8 flex flex-col justify-between min-h-[480px]">
          <div className="space-y-4 overflow-y-auto max-h-[380px] pr-1">
            {chatHistory.map((turn, idx) => (
              <div key={idx} className="space-y-2">
                {typeof turn.score === "number" && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs">
                    <span className="font-bold text-emerald-800">
                      Evaluation Score: {turn.score}/10 —{" "}
                    </span>
                    <span className="text-emerald-900">{turn.feedback}</span>
                  </div>
                )}
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    turn.role === "user"
                      ? "bg-slate-900 text-white ml-12"
                      : "bg-white/85 border border-slate-200 text-slate-800 mr-8"
                  }`}
                >
                  {turn.content}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSendAnswer}
            className="mt-4 pt-4 border-t border-slate-200/80 flex gap-2.5"
          >
            <input
              type="text"
              value={answerInput}
              onChange={(e) => setAnswerInput(e.target.value)}
              placeholder="Write your interview response..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center gap-1.5 transition shrink-0"
            >
              <Send className="w-4 h-4" />
              Submit
            </button>
          </form>
        </div>
      </div>
    </AppShell>
  );
}
