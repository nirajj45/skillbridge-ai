"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { ResumeAnalysis, LearningRoadmap, InterviewTurn } from "@/types/skillbridge";

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

interface StudentContextType {
  backendOnline: boolean | null;
  loading: boolean;
  setLoading: (val: boolean) => void;
  targetRole: string;
  setTargetRole: (role: string) => void;
  analysis: ResumeAnalysis | null;
  setAnalysis: (data: ResumeAnalysis | null) => void;
  roadmap: LearningRoadmap | null;
  setRoadmap: (data: LearningRoadmap | null) => void;
  completedTasks: Record<string, boolean>;
  toggleTask: (key: string) => void;
  setCompletedTasks: (tasks: Record<string, boolean>) => void;
  chatHistory: InterviewTurn[];
  setChatHistory: React.Dispatch<React.SetStateAction<InterviewTurn[]>>;
  questionNumber: number;
  setQuestionNumber: (num: number) => void;
  loadSampleStudent: () => Promise<void>;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export function StudentProvider({ children }: { children: React.ReactNode }) {
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [targetRole, setTargetRole] = useState("AI & Machine Learning Engineer");
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [roadmap, setRoadmap] = useState<LearningRoadmap | null>(null);
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [chatHistory, setChatHistory] = useState<InterviewTurn[]>([]);
  const [questionNumber, setQuestionNumber] = useState(1);

  const loadSampleStudent = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/sample-profile`);
      const data = await res.json();
      setAnalysis(data.analysis);
      setRoadmap(data.roadmap);
      setTargetRole(data.analysis.target_role);
      setCompletedTasks({ "1-0": true, "1-1": true });
      setChatHistory([
        {
          role: "assistant",
          content: `Hello ${data.analysis.student_name}! I've reviewed your resume for ${data.analysis.target_role}. Question 1 of 5: Walk me through how you engineered your ML inference pipeline and reduced response latency under load.`,
        },
      ]);
      setQuestionNumber(1);
    } catch (err) {
      console.error("Failed to fetch sample profile:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then((res) => res.json())
      .then(() => {
        setBackendOnline(true);
        loadSampleStudent();
      })
      .catch(() => setBackendOnline(false));
  }, []);

  const toggleTask = (key: string) => {
    setCompletedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <StudentContext.Provider
      value={{
        backendOnline,
        loading,
        setLoading,
        targetRole,
        setTargetRole,
        analysis,
        setAnalysis,
        roadmap,
        setRoadmap,
        completedTasks,
        toggleTask,
        setCompletedTasks,
        chatHistory,
        setChatHistory,
        questionNumber,
        setQuestionNumber,
        loadSampleStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudent must be used inside StudentProvider");
  return ctx;
}
