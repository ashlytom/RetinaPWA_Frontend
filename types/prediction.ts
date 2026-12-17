export interface Assessment {
  grade: number;
  label: string;
  referable: boolean;
  score: number;
  model_agreement: "high" | "typical" | "low" | null;
  uncertainty: number | null;
  details: { fold_scores?: number[]; thresholds?: number[] };
}

export interface ConditionResult {
  key: string;
  label: string;
  flagged: boolean;
  test_cases: number;
  test_detected: number;
  test_sensitivity: number;
  test_specificity: number;
}

export interface PredictionResponse {
  prediction_id: string;
  status: "graded" | "ungradable";
  model: { name: string; version: string };
  assessment: Assessment | null;
  message: string | null;
  preprocessed_preview: string | null;
  conditions?: { version: string; results: ConditionResult[] } | null; // experimental; absent on older servers
  limitations: string[];
  disclaimer: string;
  processing_time_ms: number;
  created_at: string;
}
