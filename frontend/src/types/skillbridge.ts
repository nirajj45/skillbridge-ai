export interface MissingSkill {
  skill: string;
  priority: "High" | "Medium" | "Low" | string;
}

export interface RadarPoint {
  subject: string;
  userScore: number;
  benchmarkScore: number;
}

export interface CareerMatch {
  role: string;
  match_pct: number;
  reason: string;
}

export interface BulletImprovement {
  before: string;
  after: string;
}

export interface ResumeAnalysis {
  student_name: string;
  target_role: string;
  ats_score: number;
  resume_summary: string;
  matched_skills: string[];
  missing_skills: MissingSkill[];
  radar_data: RadarPoint[];
  top_3_career_matches: CareerMatch[];
  bullet_improvements: BulletImprovement[];
}

export interface RoadmapWeek {
  week_num: number;
  theme: string;
  tasks: string[];
  mini_project: string;
}

export interface LearningRoadmap {
  target_role: string;
  estimated_hours_per_week: number;
  weeks: RoadmapWeek[];
}

export interface FeatureImpact {
  feature: string;
  impact: number;
  importance_pct: number;
}

export interface PerformancePrediction {
  predicted_cgpa: number;
  risk_level: "Low" | "Moderate" | "High" | string;
  confidence_pct: number;
  class_probabilities: Record<string, number>;
  model_metrics: {
    r2_score: number;
    mae: number;
    accuracy: number;
    dataset_rows: number;
  };
  feature_impacts: FeatureImpact[];
}

export interface InterviewTurn {
  role: "assistant" | "user";
  content: string;
  score?: number | null;
  feedback?: string | null;
}
