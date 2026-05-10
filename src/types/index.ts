// ─── Domain Types ──────────────────────────────────────────────────────────────

export interface Track {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  credits: number;
  image_url: string | null;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  enrolled_count: number;
  created_at: string;
  updated_at: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string | null;
  file_url: string;
  category: string;
  created_at: string;
}

export interface DialogueMessage {
  timestamp: string;
  speaker: string;
  text: string;
}

export interface Scenario {
  id: string;
  track_id: string;
  title: string;
  description: string;
  intro_video_url: string | null;
  scenario_video_url: string | null;
  dialogue: DialogueMessage[];
  case_study_url: string | null;
  order_index: number;
  created_at: string;
}

export interface AssessmentOption {
  id: string;
  text: string;
}

export interface AssessmentQuestion {
  id: string;
  scenario_id: string;
  question_text: string;
  question_type: string;
  options: AssessmentOption[];
  correct_answer: string;
  explanation: string | null;
  points: number;
  order_index: number;
  created_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  scenario_id: string;
  completed: boolean;
  score: number;
  responses: Record<string, string>;
  completed_at: string | null;
  created_at: string;
}

// ─── Auth Types ────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  created_at: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
  role?: string;
}

// ─── API Response Types ────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: unknown;
}

// ─── Form Types ────────────────────────────────────────────────────────────────

export interface FormError {
  field: string;
  message: string;
}

export interface FormState {
  errors: FormError[];
  isLoading: boolean;
  isSuccess: boolean;
  message: string;
}
