export const metadataEs = {
  rootTitle: 'Lilly 360 — Plataforma de educación médica continua',
  rootDescription:
    'Plataforma de simulación para educación médica continua de Lilly',
  loginTitle: 'Iniciar sesión — Lilly 360',
  signupTitle: 'Crear cuenta — Lilly 360',
  forgotPasswordTitle: 'Restablecer contraseña — Lilly 360',
  dashboardTitle: 'Panel — Lilly 360',
  coursesTitle: 'Cursos — Lilly 360',
} as const;

export const commonEs = {
  close: 'Cerrar',
  play: 'Reproducir',
  pause: 'Pausar',
  loading: 'Cargando...',
  backToDashboard: 'Volver al panel',
  noAnswerSelected: 'No se seleccionó ninguna respuesta',
  fallbackUserName: 'Usuario',
} as const;

export const navigationEs = {
  home: 'Inicio',
  dashboard: 'Panel',
  courses: 'Cursos',
  assignments: 'Actividades',
  profile: 'Perfil',
  learning: 'Aprendizaje',
  schedule: 'Agenda',
  settings: 'Configuración',
  expandSidebar: 'Expandir barra lateral',
  collapseSidebar: 'Contraer barra lateral',
  toggleTheme: 'Cambiar tema',
  resources: 'Recursos',
  noResources: 'No hay recursos disponibles',
  myProfile: 'Mi perfil',
  signOut: 'Cerrar sesión',
} as const;

export const authCopyEs = {
  login: {
    title: 'Iniciar sesión',
    subtitle: 'Inicia sesión para continuar en tu portal de aprendizaje clínico.',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'doctor@hospital.com',
    passwordLabel: 'Contraseña',
    passwordPlaceholder: 'Introduce tu contraseña',
    forgotPassword: '¿Olvidaste tu contraseña?',
    submit: 'Iniciar sesión',
    noAccount: '¿No tienes una cuenta?',
    signUp: 'Crear cuenta',
  },
  signup: {
    title: 'Crear cuenta',
    subtitle:
      'Regístrate para acceder a programas avanzados de aprendizaje clínico.',
    fullNameLabel: 'Nombre completo',
    fullNamePlaceholder: 'Dra. Juana Pérez',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'doctor@hospital.com',
    passwordLabel: 'Contraseña',
    passwordPlaceholder: 'Mínimo 8 caracteres',
    confirmPasswordLabel: 'Confirmar contraseña',
    confirmPasswordPlaceholder: 'Confirma tu contraseña',
    termsPrefix: 'Acepto los',
    termsOfService: 'Términos del servicio',
    termsConnector: 'y la',
    privacyPolicy: 'Política de privacidad',
    submit: 'Crear cuenta',
    alreadyHaveAccount: '¿Ya tienes una cuenta?',
    signIn: 'Iniciar sesión',
  },
  forgotPassword: {
    title: '¿Olvidaste tu contraseña?',
    subtitle:
      'No te preocupes. Introduce el correo electrónico de tu cuenta y te enviaremos un enlace para restablecer la contraseña.',
    emailPlaceholder: 'Correo electrónico',
    sendResetLink: 'Enviar enlace de restablecimiento',
    backToLogin: 'Volver al inicio de sesión',
    successIntro:
      'Enviamos un enlace para restablecer la contraseña a tu correo registrado',
    successOutro:
      'Usa el enlace de tu bandeja de entrada para restablecer la contraseña.',
    fallbackEmail: 'tu correo electrónico registrado',
  },
  errors: {
    fixHighlightedFields: 'Corrige los campos marcados.',
    emailRequired: 'El correo electrónico es obligatorio.',
    invalidEmail: 'Introduce una dirección de correo electrónico válida.',
    passwordRequired: 'La contraseña es obligatoria.',
    fullNameRequired: 'El nombre completo es obligatorio.',
    nameMinLength: 'El nombre debe tener al menos 2 caracteres.',
    passwordMinLength: 'La contraseña debe tener al menos 8 caracteres.',
    confirmPasswordRequired: 'Confirma tu contraseña.',
    passwordsDoNotMatch: 'Las contraseñas no coinciden.',
  },
} as const;

export const dashboardCopyEs = {
  title: 'Programas de simulación médica',
  subtitle:
    'Explora nuestros programas integrales de educación médica continua.',
  overviewLabel: 'Resumen de aprendizaje',
  homeTitle: 'Panel de aprendizaje clínico',
  homeSubtitle:
    'Sigue el progreso de tus programas activos y retoma el siguiente paso recomendado.',
  viewCourses: 'Ver cursos',
  openProfile: 'Abrir perfil',
  emptyStateTitle: 'Aún no hay programas disponibles.',
  emptyStateSubtitle:
    'En cuanto haya cursos disponibles, tu resumen del panel aparecerá aquí.',
  stats: {
    enrolledTitle: 'Cursos inscritos',
    enrolledNote: 'Programas en tu biblioteca',
    hoursTitle: 'Horas de aprendizaje',
    hoursNote: 'En los programas activos',
    advancedTitle: 'Rutas avanzadas',
    advancedNote: 'Programas de nivel especialista',
    creditsTitle: 'Créditos CME',
    creditsNote: 'Disponibles en el catálogo actual',
  },
  noTracksFound: 'No se encontraron programas.',
  featuredCourseDefaults: {
    title: 'Soporte vital cardíaco avanzado',
    description:
      'Domina protocolos críticos de emergencia cardíaca y técnicas avanzadas de reanimación para optimizar los resultados clínicos en situaciones de alta presión.',
    level: 'Avanzado',
    duration: '08 HORAS',
  },
  continueLearning: {
    heading: 'Continuar aprendizaje',
    title: 'Fundamentos del manejo del trauma',
    progress: 'completado',
    resume: 'Retomar',
    viewAll: 'Ver todo',
    openCourse: 'Abrir curso',
    moduleCountSuffix: 'módulos',
    durationSuffix: 'horas',
  },
  overallProgress: {
    heading: 'Progreso general',
    subtitle: 'En tus programas activos',
    completeLabel: 'completado',
  },
  recentActivity: {
    heading: 'Actividad reciente',
    completed: 'Completado',
    reviewed: 'Revisado',
    resumed: 'Retomado',
    timeMoments: ['Hace 2 horas', 'Ayer', 'Hace 3 días'],
  },
  assignments: {
    heading: 'Próximas fechas',
    subtitle: 'Mantén el ritmo con tus siguientes pasos de aprendizaje.',
    reviewButton: 'Revisar cursos',
    dueToday: 'Vence hoy',
    thisWeek: 'Esta semana',
    nextTenDays: 'Próximos 10 días',
    checkpointSuffix: 'punto de revisión',
    contentSuffix: 'de contenido',
  },
  recommended: {
    heading: 'Recomendado para ti',
    items: [
      'Ventilación en cuidados intensivos',
      'Simulación de emergencia obstétrica',
      'Reconocimiento y respuesta ante ictus',
    ],
  },
  upcoming: {
    heading: 'Próximos cursos',
    scheduledSuffix: 'programados',
    comingSoon: 'Próximamente',
    items: [
      {
        title: 'Fundamentos del manejo del trauma',
        category: 'Medicina de urgencias',
      },
      {
        title: 'Soporte vital avanzado pediátrico',
        category: 'Pediatría',
      },
      {
        title: 'Programa de reanimación neonatal',
        category: 'Neonatología',
      },
    ],
  },
} as const;

export const trackCasesCopyEs = {
  title: 'Casos de simulación médica',
  subtitle:
    'Explora casos prácticos seleccionados para reforzar la toma de decisiones clínicas.',
  noCasesFound: 'No se encontraron casos para este programa.',
  startCase: 'Iniciar caso',
  nextUpTitle: 'Próximo caso recomendado',
} as const;

export const courseDetailCopyEs = {
  courseNotFound: 'No se encontró el curso.',
  returnToDashboard: 'Volver al panel',
  backToDashboard: 'Volver al panel',
  patientOverviewTitle: 'Resumen del paciente',
  facultyVideoTitle: 'Video del profesorado',
  skipIntroduction: 'Omitir introducción',
  startAssessment: 'Iniciar evaluación',
  patientOverviewButton: 'Resumen del paciente',
  facultyOverviewButton: 'Video del profesorado',
  overviewLabels: {
    name: 'Nombre',
    ageGender: 'Edad / Género',
    chiefConcern: 'Motivo principal',
    duration: 'Duración',
    referredBy: 'Referido por',
    occupation: 'Ocupación',
  },
} as const;

export interface PatientOverviewEs {
  name: string;
  age: number;
  gender: string;
  chiefConcern: string;
  duration: string;
  referredBy: string;
  occupation: string;
  journalReference: string;
  evidenceLevel: string;
}

export const defaultPatientOverviewEs: PatientOverviewEs = {
  name: 'Paciente A',
  age: 38,
  gender: 'Femenino',
  chiefConcern:
    'Aumento gradual de peso, niveles bajos de energía y desequilibrio hormonal.',
  duration: 'Aproximadamente 6 meses',
  referredBy: 'Autorreferido',
  occupation: 'Gerente de marketing',
  journalReference: 'NEJM-2023-44',
  evidenceLevel: '1A',
};

export const assessmentResultEs = {
  performanceScore: 50,
  maxScore: 50,
  globalRank: 'TOP 5 % GLOBAL',
  passThreshold: 70,
  timeTaken: '24 min 12 s',
  timeDelta: '8 min por debajo del promedio',
  correctResponses: '05/05',
  accuracyRate: '100 % de precisión',
  criticalAccuracy: '100 %',
  criticalNote: 'Todos los casos críticos resueltos',
  insights: [
    {
      icon: '🏆',
      title: 'Velocidad diagnóstica excepcional',
      body:
        'Tu tiempo de respuesta en cálculos críticos de dosificación estuvo entre los mejores del 1 %. Esto sugiere una gran competencia automática en aritmética clínica.',
    },
    {
      icon: '🧠',
      title: 'Retención del matiz clínico',
      body:
        'Resolviste con éxito la “paradoja de las contraindicaciones” en el caso 4, lo que demuestra una comprensión profunda de interacciones entre múltiples morbilidades que suele pasar desapercibida.',
    },
    {
      icon: '🔍',
      title: 'Área de enfoque: patologías poco frecuentes',
      body:
        'Aunque tu rendimiento global es excelente, las preguntas con más margen de mejora se relacionan con protocolos de enfermedades huérfanas. Te recomendamos revisar el módulo “Interacciones de clase Z”.',
    },
  ],
} as const;

export const assessmentCopyEs = {
  defaultCourseTitle: 'Soporte vital cardíaco avanzado',
  keyNotesTitle: 'Puntos clave',
  defaultKeyNotes: [
    'La relación de RCP en adultos está estandarizada.',
    'Se aplica independientemente del número de reanimadores.',
    'Prioriza la calidad de las compresiones.',
  ],
  backToCourse: 'Volver al curso',
  phaseTitle: 'Fase de evaluación',
  completeSuffix: 'COMPLETADO',
  questionLabel: 'PREGUNTA',
  ofLabel: 'DE',
  nextQuestion: 'Siguiente pregunta',
  completeAssessment: 'Completar evaluación',
  resultTitle: 'Módulo completado',
  resultSubtitle:
    'Excelente trabajo. Has completado esta evaluación con éxito.',
  performanceScore: 'PUNTUACIÓN DE RENDIMIENTO',
  progressToMastery: 'Progreso hacia el dominio',
  passThreshold: 'Umbral de aprobación',
  timeTakenLabel: 'TIEMPO EMPLEADO',
  correctResponsesLabel: 'RESPUESTAS CORRECTAS',
  returnToDashboard: 'Volver al panel',
  exploreAdvancedModules: 'Revisión clínica',
  timeUnit: 'MIN',
} as const;

export const reviewCopyEs = {
  backToResults: 'Volver a resultados',
  title: 'Revisión clínica y explicaciones',
  subtitle:
    'Consulta las explicaciones detalladas para reforzar el razonamiento clínico detrás de cada respuesta.',
  question: 'Pregunta',
  points: 'PUNTOS',
  pharmacology: 'FARMACOLOGÍA',
  correct: 'CORRECTA',
  incorrect: 'INCORRECTA',
  yourAnswer: 'TU RESPUESTA',
  correctAnswer: 'RESPUESTA CORRECTA',
  clinicalExplanation: 'EXPLICACIÓN CLÍNICA',
  journalRef: 'REF. REVISTA',
  evidenceLevel: 'NIVEL DE EVIDENCIA',
  returnToDashboard: 'Volver al panel',
} as const;

export const profileCopyEs = {
  title: 'Mi perfil',
  subtitle: 'Gestiona tu información personal y sigue tu progreso.',
  certificationsTitle: 'Certificaciones',
  personalAccount: 'Cuenta personal',
  resetPassword: 'Restablecer contraseña',
  profileAlt: 'Perfil',
  fullName: 'Nombre completo',
  email: 'Correo electrónico',
  role: 'Rol',
  specialty: 'Especialidad',
  specialtyValue: 'Médico',
  edit: 'Editar',
  personalInformation: 'Información personal',
  memberSince: 'Miembro desde',
  enrolledCourses: 'Cursos inscritos',
  learningStats: 'Estadísticas de aprendizaje',
  totalHours: 'Horas totales',
  lessonsCompleted: 'Lecciones completadas',
  averageScore: 'Puntuación media',
  currentStreak: 'Racha actual',
  days: 'días',
  hrs: 'hrs',
  downloadAll: 'Descargar todo',
  certificates: 'Certificados',
  since: 'Desde',
} as const;

export const certificationCopyEs = {
  title: 'Fundamentos del manejo del trauma',
  download: 'Descargar certificado',
} as const;

export function getRoleLabelEs(role?: string | null): string {
  const normalized = role?.trim().toLowerCase();

  if (!normalized) return '';
  if (normalized === 'physician') return 'médico';
  if (normalized === 'user') return 'usuario';

  return role ?? '';
}

export const mockCoursesEs = [
  {
    id: 'course-rheumatology',
    title: 'Reumatología',
    description:
      'Refuerza el razonamiento clínico para el manejo de patologías reumatológicas complejas con escenarios guiados y toma de decisiones basada en evidencia.',
    thumbnail: '/dummyimages/Rheumatology.jpeg',
    level: 'Avanzado',
    duration: 480,
    rating: 4.8,
    enrolledCount: 1852,
    cmeCredits: 15,
    createdAt: '2025-01-15T00:00:00.000Z',
    updatedAt: '2025-01-15T00:00:00.000Z',
  },
  {
    id: 'course-obesity',
    title: 'Obesidad',
    description:
      'Profundiza en la evaluación y el tratamiento integral de la obesidad mediante casos realistas orientados a resultados clínicos sostenibles.',
    thumbnail: '/dummyimages/Obesity.jpeg',
    level: 'Avanzado',
    duration: 480,
    rating: 4.8,
    enrolledCount: 1852,
    cmeCredits: 15,
    createdAt: '2025-01-15T00:00:00.000Z',
    updatedAt: '2025-01-15T00:00:00.000Z',
  },
];

export const mockTrackCasesEs: Record<
  string,
  Array<{
    id: string;
    title: string;
    level: string;
    thumbnail: string;
  }>
> = {
  'course-obesity': [
    {
      id: 'obesity-case1',
      title: 'Caso de obesidad 1',
      level: 'Obesidad',
      thumbnail: '/dummyimages/Obesity.jpeg',
    },
    {
      id: 'obesity-case2',
      title: 'Caso de obesidad 2',
      level: 'Obesidad',
      thumbnail: '/dummyimages/Obesity.jpeg',
    },
  ],
  'course-rheumatology': [
    {
      id: 'rheumatology-case1',
      title: 'Caso de reumatología 1',
      level: 'Reumatología',
      thumbnail: '/dummyimages/Rheumatology.jpeg',
    },
    {
      id: 'rheumatology-case2',
      title: 'Caso de reumatología 2',
      level: 'Reumatología',
      thumbnail: '/dummyimages/Rheumatology.jpeg',
    },
  ],
  default: [
    {
      id: 'default-case1',
      title: 'Caso del programa 1',
      level: 'Programa',
      thumbnail:
        'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800',
    },
    {
      id: 'default-case2',
      title: 'Caso del programa 2',
      level: 'Programa',
      thumbnail:
        'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800',
    },
  ],
};

export const mockCourseDetailsEs: Record<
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
    patientOverview: PatientOverviewEs;
    totalScenarios: number;
    currentScenario: number;
  }
> = {
  'obesity-case1': {
    id: 'obesity-case1',
    title: 'Caso de obesidad 1',
    description:
      'Analiza un caso clínico centrado en obesidad, riesgo metabólico y decisiones terapéuticas escalonadas.',
    thumbnail: '/dummyimages/Obesity.jpeg',
    level: 'Obesidad',
    duration: 480,
    rating: 4.8,
    enrolledCount: 1852,
    cmeCredits: 15,
    introVideoUrl: '/intro.mp4',
    assessmentVideoUrl: '/assessment.mp4',
    facultyVideoUrl: '/intro.mp4',
    keyNotes: [
      'El IMC es una medida útil, pero imperfecta.',
      'Habla primero sobre cambios de estilo de vida.',
      'Considera la farmacoterapia de forma temprana cuando esté indicada.',
    ],
    patientOverview: defaultPatientOverviewEs,
    totalScenarios: 12,
    currentScenario: 1,
  },
  'obesity-case2': {
    id: 'obesity-case2',
    title: 'Caso de obesidad 2',
    description:
      'Revisa opciones terapéuticas avanzadas para pacientes con obesidad y comorbilidades asociadas.',
    thumbnail: '/dummyimages/Obesity.jpeg',
    level: 'Obesidad',
    duration: 480,
    rating: 4.8,
    enrolledCount: 1852,
    cmeCredits: 15,
    introVideoUrl: '/intro.mp4',
    assessmentVideoUrl: '/assessment.mp4',
    facultyVideoUrl: '/intro.mp4',
    keyNotes: [
      'Se evalúan opciones quirúrgicas.',
      'La atención posoperatoria es fundamental.',
      'El seguimiento a largo plazo es imprescindible.',
    ],
    patientOverview: defaultPatientOverviewEs,
    totalScenarios: 12,
    currentScenario: 1,
  },
  'rheumatology-case1': {
    id: 'rheumatology-case1',
    title: 'Caso de reumatología 1',
    description:
      'Trabaja el diagnóstico precoz y el tratamiento escalonado de enfermedades reumatológicas inflamatorias.',
    thumbnail: '/dummyimages/Rheumatology.jpeg',
    level: 'Reumatología',
    duration: 480,
    rating: 4.8,
    enrolledCount: 1852,
    cmeCredits: 15,
    introVideoUrl: '/intro.mp4',
    assessmentVideoUrl: '/assessment.mp4',
    facultyVideoUrl: '/intro.mp4',
    keyNotes: [
      'El diagnóstico temprano previene daño estructural.',
      'Los FAME siguen siendo el estándar terapéutico.',
      'Vigila toxicidades y respuesta clínica.',
    ],
    patientOverview: defaultPatientOverviewEs,
    totalScenarios: 12,
    currentScenario: 1,
  },
  'rheumatology-case2': {
    id: 'rheumatology-case2',
    title: 'Caso de reumatología 2',
    description:
      'Evalúa decisiones clínicas complejas en pacientes con terapias biológicas y múltiples factores de riesgo.',
    thumbnail: '/dummyimages/Rheumatology.jpeg',
    level: 'Reumatología',
    duration: 480,
    rating: 4.8,
    enrolledCount: 1852,
    cmeCredits: 15,
    introVideoUrl: '/intro.mp4',
    assessmentVideoUrl: '/assessment.mp4',
    facultyVideoUrl: '/intro.mp4',
    keyNotes: [
      'Los biológicos ofrecen terapia dirigida.',
      'Haz cribado de tuberculosis latente.',
      'Evalúa el riesgo cardiovascular de forma periódica.',
    ],
    patientOverview: defaultPatientOverviewEs,
    totalScenarios: 12,
    currentScenario: 1,
  },
};

export const mockAssessmentQuestionsEs = [
  {
    id: 'q1',
    question_text:
      '¿Cuál es el nivel inicial de energía recomendado para desfibrilar a un paciente adulto con fibrilación ventricular usando un desfibrilador bifásico?',
    options: [
      { id: 'A', text: '120-200 julios' },
      { id: 'B', text: '300-360 julios' },
      { id: 'C', text: '50-100 julios' },
      { id: 'D', text: '400 julios' },
    ],
    correct_answer: 'A',
    explanation:
      'Los desfibriladores bifásicos son eficaces con 120–200 J. Esto reduce el daño miocárdico en comparación con dispositivos monofásicos.',
    points: 10,
    order_index: 1,
  },
  {
    id: 'q2',
    question_text:
      'Durante la RCP, ¿cuál es la relación compresión-ventilación recomendada para un único reanimador en un adulto?',
    options: [
      { id: 'A', text: '15:2' },
      { id: 'B', text: '30:2' },
      { id: 'C', text: '5:1' },
      { id: 'D', text: '10:1' },
    ],
    correct_answer: 'B',
    explanation:
      'Las guías de la AHA recomiendan una relación 30:2 para RCP en adultos con un solo reanimador, priorizando la perfusión coronaria.',
    points: 10,
    order_index: 2,
  },
  {
    id: 'q3',
    question_text:
      '¿Qué fármaco se considera de primera línea para fibrilación ventricular refractaria a la desfibrilación?',
    options: [
      { id: 'A', text: 'Lidocaína' },
      { id: 'B', text: 'Atropina' },
      { id: 'C', text: 'Amiodarona' },
      { id: 'D', text: 'Adenosina' },
    ],
    correct_answer: 'C',
    explanation:
      'La amiodarona es el antiarrítmico preferido para fibrilación ventricular o taquicardia ventricular sin pulso refractarias al choque.',
    points: 10,
    order_index: 3,
  },
  {
    id: 'q4',
    question_text:
      'Un paciente en actividad eléctrica sin pulso (AESP) probablemente presenta cuál de las causas reversibles (H) que debe abordarse primero?',
    options: [
      { id: 'A', text: 'Hipovolemia' },
      { id: 'B', text: 'Hiperpotasemia' },
      { id: 'C', text: 'Hipotermia' },
      { id: 'D', text: 'Hipertensión' },
    ],
    correct_answer: 'A',
    explanation:
      'La hipovolemia es una de las causas reversibles más frecuentes de AESP. Debe tratarse con reposición rápida de volumen mientras se investigan otras causas.',
    points: 10,
    order_index: 4,
  },
  {
    id: 'q5',
    question_text:
      'Tras el retorno de la circulación espontánea (RCE), ¿cuál es la PAM objetivo recomendada para optimizar la perfusión cerebral?',
    options: [
      { id: 'A', text: '≥ 65 mmHg' },
      { id: 'B', text: '≥ 90 mmHg' },
      { id: 'C', text: '≥ 50 mmHg' },
      { id: 'D', text: '≥ 110 mmHg' },
    ],
    correct_answer: 'A',
    explanation:
      'Los cuidados posteriores al RCE suelen orientarse a mantener una PAM ≥ 65 mmHg para asegurar la perfusión de órganos diana y evitar hipotensión.',
    points: 10,
    order_index: 5,
  },
];

export const mockResourcesEs = [
  {
    id: '1',
    title: 'Soporte vital cardíaco avanzado (ACLS)',
    description:
      'Guía para el manejo del paro cardíaco y la atención cardiovascular de emergencia',
    file_url: 'https://example.com/files/acls-guidelines.pdf',
    category: 'Medicina de urgencias',
    created_at: new Date('2024-01-05'),
  },
  {
    id: '2',
    title: 'Soporte vital básico (BLS)',
    description:
      'Técnicas fundamentales de salvamento, incluida la RCP y el uso del DEA',
    file_url: 'https://example.com/files/bls-manual.pdf',
    category: 'Medicina de urgencias',
    created_at: new Date('2024-01-12'),
  },
  {
    id: '3',
    title: 'Soporte vital avanzado pediátrico (PALS)',
    description:
      'Protocolos de emergencia para lactantes y niños críticamente enfermos',
    file_url: 'https://example.com/files/pals-guide.pdf',
    category: 'Pediatría',
    created_at: new Date('2024-02-01'),
  },
  {
    id: '4',
    title: 'Soporte vital en trauma (ATLS)',
    description:
      'Abordaje sistemático para el manejo del paciente traumatizado',
    file_url: 'https://example.com/files/atls-handbook.pdf',
    category: 'Atención del trauma',
    created_at: new Date('2024-02-18'),
  },
  {
    id: '5',
    title: 'Interpretación del electrocardiograma (ECG)',
    description:
      'Guía para leer e interpretar patrones electrocardiográficos',
    file_url: 'https://example.com/files/ecg-interpretation.pdf',
    category: 'Cardiología',
    created_at: new Date('2024-03-10'),
  },
  {
    id: '6',
    title: 'Protocolo de manejo de sepsis',
    description:
      'Reconocimiento precoz y tratamiento de la sepsis y el shock séptico',
    file_url: 'https://example.com/files/sepsis-protocol.pdf',
    category: 'Cuidados críticos',
    created_at: new Date('2024-03-25'),
  },
  {
    id: '7',
    title: 'Técnicas de manejo de la vía aérea',
    description:
      'Procedimientos básicos y avanzados para el control de la vía aérea',
    file_url: 'https://example.com/files/airway-management.pdf',
    category: 'Anestesiología',
    created_at: new Date('2024-04-08'),
  },
  {
    id: '8',
    title: 'Farmacología en medicina de urgencias',
    description:
      'Fármacos de urgencias de uso frecuente, dosis y pautas de administración',
    file_url: 'https://example.com/files/emergency-drugs.pdf',
    category: 'Farmacología',
    created_at: new Date('2024-04-22'),
  },
  {
    id: '9',
    title: 'Guías para el manejo del ictus',
    description:
      'Diagnóstico y manejo agudo del ictus isquémico y hemorrágico',
    file_url: 'https://example.com/files/stroke-guidelines.pdf',
    category: 'Neurología',
    created_at: new Date('2024-05-14'),
  },
  {
    id: '10',
    title: 'Fundamentos de ventilación mecánica',
    description:
      'Principios y ajustes esenciales del soporte ventilatorio',
    file_url: 'https://example.com/files/ventilation-basics.pdf',
    category: 'Cuidados críticos',
    created_at: new Date('2024-06-02'),
  },
];
