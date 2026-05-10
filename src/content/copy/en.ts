export const metadata = {
  rootTitle: "AI Academy - Advanced Language Model Training",
  rootDescription: "Simulation and training platform for AI and Language Models",
  loginTitle: "Sign in - AI Academy",
  signupTitle: "Create account - AI Academy",
  forgotPasswordTitle: "Reset password - AI Academy",
  dashboardTitle: "Dashboard - AI Academy",
  coursesTitle: "Courses - AI Academy",
} as const;

export const common = {
  close: "Close",
  play: "Play",
  pause: "Pause",
  loading: "Loading...",
  backToDashboard: "Back to dashboard",
  noAnswerSelected: "No answer selected",
  fallbackUserName: "Developer",
} as const;

export const navigation = {
  home: "Home",
  dashboard: "Dashboard",
  courses: "Courses",
  assignments: "Assignments",
  profile: "Profile",
  learning: "Learning",
  schedule: "Schedule",
  settings: "Settings",
  expandSidebar: "Expand sidebar",
  collapseSidebar: "Collapse sidebar",
  toggleTheme: "Toggle theme",
  resources: "Resources",
  noResources: "No resources available",
  myProfile: "My profile",
  signOut: "Sign out",
} as const;

export const authCopy = {
  login: {
    title: "Sign in",
    subtitle: "Sign in to continue to your AI engineering portal.",
    emailLabel: "Email address",
    emailPlaceholder: "engineer@tech.com",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter your password",
    forgotPassword: "Forgot your password?",
    submit: "Sign in",
    noAccount: "Don't have an account?",
    signUp: "Create account",
  },
  signup: {
    title: "Create account",
    subtitle:
      "Register to access advanced AI model training programs.",
    fullNameLabel: "Full name",
    fullNamePlaceholder: "Ada Lovelace",
    emailLabel: "Email address",
    emailPlaceholder: "engineer@tech.com",
    passwordLabel: "Password",
    passwordPlaceholder: "Minimum 8 characters",
    confirmPasswordLabel: "Confirm password",
    confirmPasswordPlaceholder: "Confirm your password",
    termsPrefix: "I agree to the",
    termsOfService: "Terms of Service",
    termsConnector: "and the",
    privacyPolicy: "Privacy Policy",
    submit: "Create account",
    alreadyHaveAccount: "Already have an account?",
    signIn: "Sign in",
  },
  forgotPassword: {
    title: "Forgot your password?",
    subtitle:
      "No problem. Enter the email address tied to your account and we'll send you a reset link.",
    emailPlaceholder: "Email address",
    sendResetLink: "Send reset link",
    backToLogin: "Back to sign in",
    successIntro: "We sent a password reset link to",
    successOutro: "Use the link in your inbox to reset your password.",
    fallbackEmail: "your registered email address",
  },
  errors: {
    fixHighlightedFields: "Please fix the highlighted fields.",
    emailRequired: "Email is required.",
    invalidEmail: "Enter a valid email address.",
    passwordRequired: "Password is required.",
    fullNameRequired: "Full name is required.",
    nameMinLength: "Name must be at least 2 characters.",
    passwordMinLength: "Password must be at least 8 characters.",
    confirmPasswordRequired: "Please confirm your password.",
    passwordsDoNotMatch: "Passwords do not match.",
  },
} as const;

export const dashboardCopy = {
  title: "AI & LLM Training Programs",
  subtitle:
    "Explore our comprehensive machine learning and AI engineering programs.",
  overviewLabel: "Learning overview",
  homeTitle: "AI Engineering Dashboard",
  homeSubtitle:
    "Track progress across your active models and jump back into the next training step.",
  viewCourses: "View courses",
  openProfile: "Open profile",
  emptyStateTitle: "No programs available yet.",
  emptyStateSubtitle:
    "Once courses are available, your dashboard overview will appear here.",
  stats: {
    enrolledTitle: "Enrolled courses",
    enrolledNote: "Programs in your library",
    hoursTitle: "Learning hours",
    hoursNote: "Across active programs",
    advancedTitle: "Advanced tracks",
    advancedNote: "Architect-level programs",
    creditsTitle: "GPU Credits",
    creditsNote: "Available for training",
  },
  noTracksFound: "No programs found.",
  featuredCourseDefaults: {
    title: "Advanced RAG Pipelines",
    description:
      "Master retrieval-augmented generation architectures to improve LLM accuracy and reduce hallucinations in production.",
    level: "Advanced",
    duration: "08 HOURS",
  },
  continueLearning: {
    heading: "Continue learning",
    title: "Prompt Engineering Fundamentals",
    progress: "completed",
    resume: "Resume",
    viewAll: "View all",
    openCourse: "Open course",
    moduleCountSuffix: "modules",
    durationSuffix: "hours",
  },
  overallProgress: {
    heading: "Overall progress",
    subtitle: "Across your active programs",
    completeLabel: "complete",
  },
  recentActivity: {
    heading: "Recent activity",
    completed: "Completed",
    reviewed: "Reviewed",
    resumed: "Resumed",
    timeMoments: ["2 hours ago", "Yesterday", "3 days ago"],
  },
  assignments: {
    heading: "Upcoming evaluations",
    subtitle: "Keep pace with your next model deployments.",
    reviewButton: "Review courses",
    dueToday: "Due today",
    thisWeek: "This week",
    nextTenDays: "Next 10 days",
    checkpointSuffix: "review checkpoint",
    contentSuffix: "of content",
  },
  recommended: {
    heading: "Recommended for you",
    items: [
      "Fine-tuning Large Language Models",
      "Agentic Frameworks and LangChain",
      "Model Quantization and Optimization",
    ],
  },
  upcoming: {
    heading: "Upcoming courses",
    scheduledSuffix: "scheduled",
    comingSoon: "Coming soon",
    items: [
      {
        title: "Multi-Modal AI Architectures",
        category: "Machine Learning",
      },
      {
        title: "Reinforcement Learning from Human Feedback (RLHF)",
        category: "Alignment",
      },
      {
        title: "Deploying Open-Source LLMs",
        category: "MLOps",
      },
    ],
  },
} as const;

export const trackCasesCopy = {
  title: "AI Development Scenarios",
  subtitle:
    "Explore selected technical case studies designed to strengthen architectural decision-making.",
  noCasesFound: "No cases were found for this program.",
  startCase: "Start case",
  nextUpTitle: "Next recommended case",
} as const;

export const courseDetailCopy = {
  courseNotFound: "Course not found.",
  returnToDashboard: "Back to dashboard",
  backToDashboard: "Back to dashboard",
  patientOverviewTitle: "Model overview",
  facultyVideoTitle: "Instructor video",
  skipIntroduction: "Skip introduction",
  startAssessment: "Start assessment",
  patientOverviewButton: "Model overview",
  facultyOverviewButton: "Instructor video",
  overviewLabels: {
    name: "Model Name",
    ageGender: "Parameters / Arch",
    chiefConcern: "Primary Objective",
    duration: "Training Time",
    referredBy: "Framework",
    occupation: "Target Use Case",
  },
} as const;

export interface PatientOverview {
  name: string;
  age: number | string;
  gender: string;
  chiefConcern: string;
  duration: string;
  referredBy: string;
  occupation: string;
  journalReference: string;
  evidenceLevel: string;
}

export const defaultPatientOverview: PatientOverview = {
  name: "Llama-3-Instruct",
  age: 8,
  gender: "Billion Params",
  chiefConcern:
    "Optimize instruction following capabilities while maintaining safety guardrails.",
  duration: "400 GPU Hours",
  referredBy: "PyTorch",
  occupation: "Chat Assistant",
  journalReference: "arXiv:2310.06825",
  evidenceLevel: "State-of-the-Art",
};

export const assessmentResult = {
  performanceScore: 50,
  maxScore: 50,
  globalRank: "TOP 5% GLOBAL",
  passThreshold: 70,
  timeTaken: "24 min 12 sec",
  timeDelta: "8 minutes below average",
  correctResponses: "05/05",
  accuracyRate: "100% accuracy",
  criticalAccuracy: "100%",
  criticalNote: "All critical edge cases resolved",
  insights: [
    {
      icon: "🏆",
      title: "Exceptional architecture design",
      body:
        "Your pipeline optimization choices ranked among the top 1%. That suggests strong fluency with tensor operations.",
    },
    {
      icon: "🧠",
      title: "Strong retention of hyperparameter nuance",
      body:
        "You successfully resolved the gradient explosion paradox in case 4, showing a deep understanding of weight decay interactions.",
    },
    {
      icon: "🔍",
      title: "Focus area: quantization",
      body:
        "Although your overall performance is excellent, the questions with the most room for improvement were tied to INT4 quantization protocols. We recommend reviewing the model compression module.",
    },
  ],
} as const;

export const assessmentCopy = {
  defaultCourseTitle: "Advanced RAG Pipelines",
  keyNotesTitle: "Key concepts",
  defaultKeyNotes: [
    "Vector databases require optimal indexing strategies.",
    "Chunking size dramatically affects retrieval quality.",
    "Reranking models improve precision significantly.",
  ],
  backToCourse: "Back to course",
  phaseTitle: "Assessment phase",
  completeSuffix: "COMPLETED",
  questionLabel: "QUESTION",
  ofLabel: "OF",
  nextQuestion: "Next question",
  completeAssessment: "Complete assessment",
  resultTitle: "Module completed",
  resultSubtitle: "Excellent work. You completed this technical assessment successfully.",
  performanceScore: "PERFORMANCE SCORE",
  progressToMastery: "Progress toward mastery",
  passThreshold: "Passing threshold",
  timeTakenLabel: "TIME TAKEN",
  correctResponsesLabel: "CORRECT RESPONSES",
  returnToDashboard: "Back to dashboard",
  exploreAdvancedModules: "Technical review",
  timeUnit: "MIN",
} as const;

export const reviewCopy = {
  backToResults: "Back to results",
  title: "Technical review and explanations",
  subtitle:
    "Review the detailed explanations to reinforce the engineering reasoning behind each answer.",
  question: "Question",
  points: "POINTS",
  pharmacology: "ARCHITECTURE",
  correct: "CORRECT",
  incorrect: "INCORRECT",
  yourAnswer: "YOUR ANSWER",
  correctAnswer: "CORRECT ANSWER",
  clinicalExplanation: "TECHNICAL EXPLANATION",
  journalRef: "ARXIV REF.",
  evidenceLevel: "BENCHMARK",
  returnToDashboard: "Back to dashboard",
} as const;

export const profileCopy = {
  title: "My Profile",
  subtitle: "Manage your personal information and track your progress.",
  certificationsTitle: "Certifications",
  personalAccount: "Developer account",
  resetPassword: "Reset password",
  profileAlt: "Profile",
  fullName: "Full Name",
  email: "Email",
  role: "Role",
  specialty: "Focus Area",
  specialtyValue: "AI Engineer",
  edit: "Edit",
  personalInformation: "Personal Information",
  memberSince: "Member Since",
  enrolledCourses: "Enrolled Courses",
  learningStats: "Learning Stats",
  totalHours: "Total Hours",
  lessonsCompleted: "Modules Completed",
  averageScore: "Average Score",
  currentStreak: "Current Streak",
  days: "days",
  hrs: "hrs",
  downloadAll: "Download All",
  certificates: "Certificates",
  since: "Since",
} as const;

export const certificationCopy = {
  title: "LangChain & Agents Architect",
  download: "Download certificate",
} as const;

export function getRoleLabel(role?: string | null): string {
  const normalized = role?.trim().toLowerCase();

  if (!normalized) return "";
  if (normalized === "physician" || normalized === "engineer") return "AI Engineer";
  if (normalized === "user") return "user";

  return role ?? "";
}

export const mockCourses = [
  {
    id: "course-rag-systems",
    title: "Production RAG Systems",
    description:
      "Design and deploy robust Retrieval-Augmented Generation systems for enterprise applications using vector databases and reranking techniques.",
    thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    level: "Advanced",
    duration: 480,
    rating: 4.8,
    enrolledCount: 1852,
    cmeCredits: 15,
    createdAt: "2025-01-15T00:00:00.000Z",
    updatedAt: "2025-01-15T00:00:00.000Z",
  },
  {
    id: "course-llm-finetuning",
    title: "LLM Fine-Tuning Labs",
    description:
      "Master the techniques of LoRA and QLoRA to adapt open-source large language models to domain-specific tasks without catastrophic forgetting.",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
    level: "Advanced",
    duration: 480,
    rating: 4.9,
    enrolledCount: 3241,
    cmeCredits: 15,
    createdAt: "2025-01-15T00:00:00.000Z",
    updatedAt: "2025-01-15T00:00:00.000Z",
  },
  {
    id: "course-agentic-ai",
    title: "Agentic AI Workflows",
    description:
      "Build autonomous AI agents capable of tool use, planning, and multi-step reasoning using frameworks like LangGraph and AutoGen.",
    thumbnail: "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=800&auto=format&fit=crop",
    level: "Intermediate",
    duration: 360,
    rating: 4.7,
    enrolledCount: 4120,
    cmeCredits: 10,
    createdAt: "2025-01-15T00:00:00.000Z",
    updatedAt: "2025-01-15T00:00:00.000Z",
  },
  {
    id: "course-prompt-engineering",
    title: "Prompt Engineering",
    description:
      "Learn systematic approaches to prompt design including Chain-of-Thought, Tree-of-Thoughts, and Few-Shot prompting for consistent outputs.",
    thumbnail: "https://images.unsplash.com/photo-1664575602276-acd073f104c1?q=80&w=800&auto=format&fit=crop",
    level: "Beginner",
    duration: 180,
    rating: 4.8,
    enrolledCount: 8900,
    cmeCredits: 5,
    createdAt: "2025-01-15T00:00:00.000Z",
    updatedAt: "2025-01-15T00:00:00.000Z",
  },
  {
    id: "course-model-ops",
    title: "MLOps for Generative AI",
    description:
      "Operationalize generative AI models with focus on deployment architectures, streaming responses, load balancing, and observability.",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
    level: "Advanced",
    duration: 420,
    rating: 4.6,
    enrolledCount: 1250,
    cmeCredits: 12,
    createdAt: "2025-01-15T00:00:00.000Z",
    updatedAt: "2025-01-15T00:00:00.000Z",
  },
];

export const mockTrackCases: Record<
  string,
  Array<{
    id: string;
    title: string;
    level: string;
    thumbnail: string;
  }>
> = {
  "course-rag-systems": [
    {
      id: "rag-case1",
      title: "Semantic Search Optimization",
      level: "Retrieval",
      thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "rag-case2",
      title: "Context Window Management",
      level: "Generation",
      thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    },
  ],
  "course-llm-finetuning": [
    {
      id: "finetuning-case1",
      title: "Dataset Curation Pipeline",
      level: "Data Prep",
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "finetuning-case2",
      title: "LoRA Rank Selection",
      level: "Training",
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
    },
  ],
  default: [
    {
      id: "default-case1",
      title: "Architecture Design 1",
      level: "System",
      thumbnail:
        "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800",
    },
    {
      id: "default-case2",
      title: "Evaluation Pipeline 2",
      level: "Testing",
      thumbnail:
        "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800",
    },
  ],
};

export const mockCourseDetails: Record<
  string,
  {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    level: string;
    duration: number;
    rating: number;
    enrolledCount: number;
    cmeCredits: number;
    introVideoUrl: string;
    assessmentVideoUrl: string;
    facultyVideoUrl: string;
    keyNotes: string[];
    patientOverview: PatientOverview;
    totalScenarios: number;
    currentScenario: number;
  }
> = {
  "rag-case1": {
    id: "rag-case1",
    title: "Semantic Search Optimization",
    description:
      "Analyze a system architecture focused on optimizing vector embeddings for high-dimensional semantic search.",
    thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    level: "Retrieval",
    duration: 480,
    rating: 4.8,
    enrolledCount: 1852,
    cmeCredits: 15,
    introVideoUrl: "/intro.mp4",
    assessmentVideoUrl: "/assessment.mp4",
    facultyVideoUrl: "/intro.mp4",
    keyNotes: [
      "Dense embeddings capture semantics, but struggle with exact matches.",
      "Hybrid search (BM25 + Vector) often yields best results.",
      "Consider dimensionality reduction if latency is critical.",
    ],
    patientOverview: defaultPatientOverview,
    totalScenarios: 12,
    currentScenario: 1,
  },
  "rag-case2": {
    id: "rag-case2",
    title: "Context Window Management",
    description:
      "Review advanced techniques for dynamic context packing to avoid middle-of-context retrieval loss.",
    thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    level: "Generation",
    duration: 480,
    rating: 4.8,
    enrolledCount: 1852,
    cmeCredits: 15,
    introVideoUrl: "/intro.mp4",
    assessmentVideoUrl: "/assessment.mp4",
    facultyVideoUrl: "/intro.mp4",
    keyNotes: [
      "LLMs often ignore information in the middle of long contexts.",
      "Reranking helps bring the most critical docs to the start/end.",
      "Summarization chains can compress context effectively.",
    ],
    patientOverview: defaultPatientOverview,
    totalScenarios: 12,
    currentScenario: 1,
  },
  "finetuning-case1": {
    id: "finetuning-case1",
    title: "Dataset Curation Pipeline",
    description:
      "Work through the data engineering required to create high-quality instruction tuning pairs.",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
    level: "Data Prep",
    duration: 480,
    rating: 4.8,
    enrolledCount: 1852,
    cmeCredits: 15,
    introVideoUrl: "/intro.mp4",
    assessmentVideoUrl: "/assessment.mp4",
    facultyVideoUrl: "/intro.mp4",
    keyNotes: [
      "Data quality trumps data quantity in supervised fine-tuning.",
      "Format strictly according to the base model's prompt template.",
      "Filter out toxic or hallucinatory examples proactively.",
    ],
    patientOverview: defaultPatientOverview,
    totalScenarios: 12,
    currentScenario: 1,
  },
  "finetuning-case2": {
    id: "finetuning-case2",
    title: "LoRA Rank Selection",
    description:
      "Evaluate trade-offs between parameter efficiency and model plasticity when choosing adaptation ranks.",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
    level: "Training",
    duration: 480,
    rating: 4.8,
    enrolledCount: 1852,
    cmeCredits: 15,
    introVideoUrl: "/intro.mp4",
    assessmentVideoUrl: "/assessment.mp4",
    facultyVideoUrl: "/intro.mp4",
    keyNotes: [
      "Higher rank (r) increases capacity but uses more VRAM.",
      "Targeting attention modules vs MLP modules changes behavior.",
      "Alpha should typically be scaled relative to rank.",
    ],
    patientOverview: defaultPatientOverview,
    totalScenarios: 12,
    currentScenario: 1,
  },
};

export const mockAssessmentQuestions = [
  {
    id: "q1",
    question_text:
      "When building a Retrieval-Augmented Generation system, which strategy is most effective for addressing the 'Lost in the Middle' phenomenon?",
    options: [
      { id: "A", text: "Using a cross-encoder to re-rank chunks and place highest relevance at the edges" },
      { id: "B", text: "Increasing the model's context window to 128k tokens" },
      { id: "C", text: "Switching from cosine similarity to dot product in the vector database" },
      { id: "D", text: "Using purely BM25 keyword search instead of dense embeddings" },
    ],
    correct_answer: "A",
    explanation:
      "LLMs attend better to information at the beginning and end of their context window. Re-ranking ensures the most critical information is placed where the model is most likely to use it.",
    points: 10,
    order_index: 1,
  },
  {
    id: "q2",
    question_text:
      "In parameter-efficient fine-tuning (PEFT), what is the primary advantage of QLoRA over standard LoRA?",
    options: [
      { id: "A", text: "QLoRA trains faster on CPU instances" },
      { id: "B", text: "QLoRA allows backpropagation through quantized 4-bit base model weights, reducing VRAM usage" },
      { id: "C", text: "QLoRA eliminates the need for a validation dataset" },
      { id: "D", text: "QLoRA guarantees zero catastrophic forgetting" },
    ],
    correct_answer: "B",
    explanation:
      "QLoRA introduces 4-bit NormalFloat quantization for the base model while maintaining 16-bit LoRA adapters, drastically reducing the VRAM required to fine-tune large models.",
    points: 10,
    order_index: 2,
  },
  {
    id: "q3",
    question_text:
      "Which decoding strategy introduces randomness while preventing the generation of completely nonsensical tokens?",
    options: [
      { id: "A", text: "Greedy Search" },
      { id: "B", text: "Beam Search" },
      { id: "C", text: "Top-P (Nucleus) Sampling" },
      { id: "D", text: "Temperature = 0" },
    ],
    correct_answer: "C",
    explanation:
      "Top-P sampling restricts token selection to the smallest set of tokens whose cumulative probability exceeds the threshold P, allowing for creative but coherent outputs.",
    points: 10,
    order_index: 3,
  },
  {
    id: "q4",
    question_text:
      "What is the primary function of a 'ReAct' framework in LLM agents?",
    options: [
      { id: "A", text: "To compress large contexts into smaller summaries" },
      { id: "B", text: "To alternate between reasoning traces and actionable tool use" },
      { id: "C", text: "To fine-tune models using human feedback" },
      { id: "D", text: "To serve models efficiently using continuous batching" },
    ],
    correct_answer: "B",
    explanation:
      "ReAct (Reasoning and Acting) prompts the model to generate a thought about what to do next, take an action using an external tool, and observe the result, creating a robust agent loop.",
    points: 10,
    order_index: 4,
  },
  {
    id: "q5",
    question_text:
      "When evaluating an LLM on a specific domain, why might Perplexity be an insufficient metric?",
    options: [
      { id: "A", text: "Perplexity only measures how well the model predicts the next token, not factual accuracy or reasoning" },
      { id: "B", text: "Perplexity cannot be calculated for decoder-only architectures" },
      { id: "C", text: "Perplexity requires human graders" },
      { id: "D", text: "Perplexity is only applicable to image generation models" },
    ],
    correct_answer: "A",
    explanation:
      "Perplexity measures the model's confidence in its next-token predictions based on a dataset. A model can confidently predict highly fluent but completely hallucinated (factually incorrect) text.",
    points: 10,
    order_index: 5,
  },
];

export const mockResources = [
  {
    id: "1",
    title: "Attention Is All You Need",
    description:
      "The foundational paper introducing the Transformer architecture.",
    file_url: "https://arxiv.org/pdf/1706.03762.pdf",
    category: "Architecture",
    created_at: new Date("2024-01-05"),
  },
  {
    id: "2",
    title: "LoRA: Low-Rank Adaptation of LLMs",
    description:
      "Detailed methodology for parameter-efficient fine-tuning.",
    file_url: "https://arxiv.org/pdf/2106.09685.pdf",
    category: "Training",
    created_at: new Date("2024-01-12"),
  },
  {
    id: "3",
    title: "Retrieval-Augmented Generation",
    description:
      "Original paper on RAG for knowledge-intensive NLP tasks.",
    file_url: "https://arxiv.org/pdf/2005.11401.pdf",
    category: "Retrieval",
    created_at: new Date("2024-02-01"),
  },
];
