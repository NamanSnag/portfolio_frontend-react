export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  year: string;
  context: string;
}

export const PROFILE = {
  name: 'Naman Suresh Nag',
  shortName: 'Naman Nag',
  role: 'Full Stack & Backend AI Engineer',
  tagline:
    'Building resilient event-driven backends, LLM-powered pipelines, and cross-platform mobile apps.',
  summary:
    'Software Engineer with 3+ years of experience across HealthTech and SaaS platforms—architecting Python/FastAPI microservices, Kafka producer-consumer pipelines, cost-optimized OpenAI extraction workflows, and React Native applications.',
  phone: '+91 7083215690',
  email: 'nnag44141@gmail.com',
  location: 'Mumbai, India',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com',
  // Drop your generated AI talking-head video into public/ (e.g. "naman-avatar.mp4") and set its filename here
  avatarVideoFile: '',
};

export const METRICS = [
  { value: '3+', label: 'Years Experience' },
  { value: '50–60%', label: 'LLM API Cost Saved' },
  { value: '8.87', label: 'B.Tech CGPA / 10' },
  { value: '3×', label: 'Engineering Awards' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'onehealthassist',
    company: 'OneHealthAssist',
    role: 'Senior Python / React Native Developer',
    period: 'Jun 2024 – Present',
    location: 'Mumbai, India',
    summary:
      'Leading end-to-end backend AI pipelines, distributed Kafka microservices, and cross-platform iOS/Android mobile features.',
    highlights: [
      'Built a Python medical-report OCR & extraction pipeline using OpenAI LLMs, PostgreSQL, Redis queues, and Celery with page-level progress tracking and resumable processing.',
      'Integrated OpenAI-powered calorie tracking and optimized prompts & structured outputs, cutting API costs by 50–60%.',
      'Designed Kafka producer-consumer services with offset-based batch/retry recovery for bulk employee onboarding, step tracking, and daily challenge scoring.',
      'Developed cross-platform React Native apps (iOS & Android) with push notifications, deep linking, Jitsi video sessions, and S3 chunk uploads.',
      'Unified third-party lab-test vendor APIs and built role/module-based RBAC with super-admin controls across internal teams.',
      'Owned Docker/Docker Compose local microservice environments, production deployments, and service observability.',
    ],
    tags: ['Python', 'FastAPI', 'OpenAI LLMs', 'Kafka', 'Celery', 'React Native', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    id: 'sangh',
    company: 'Sangh',
    role: 'Software Developer',
    period: 'Feb 2024 – Jun 2024',
    location: 'Remote',
    summary:
      'Engineered real-time communication infrastructure, caching layers, and geolocation discovery.',
    highlights: [
      'Developed real-time messaging and communication features using Node.js, Express.js, and Socket.IO.',
      'Improved API response latency through Redis caching and implemented geolocation-based user discovery.',
      'Supported containerized Docker-based application deployments.',
    ],
    tags: ['Node.js', 'Express.js', 'Socket.IO', 'Redis', 'Geolocation', 'Docker'],
  },
  {
    id: 'codemonk',
    company: 'Codemonk',
    role: 'Software Developer Intern',
    period: 'Aug 2023 – Feb 2024',
    location: 'Bangalore, India',
    summary:
      'Built serverless cloud APIs, automated data pipelines, and optimized Django backends.',
    highlights: [
      'Developed serverless REST APIs using Azure Functions and Cosmos DB alongside Python/Pandas automated data-processing pipelines.',
      'Optimized Django applications via query tuning, database indexing, ETL workflows, and RabbitMQ background processing.',
    ],
    tags: ['Azure Functions', 'Cosmos DB', 'Django', 'Python', 'Pandas', 'RabbitMQ'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend-ai',
    title: 'Backend & AI Engineering',
    subtitle: 'APIs, LLMs, and async orchestration',
    items: [
      'Python',
      'FastAPI',
      'Django & DRF',
      'Node.js',
      'Express.js',
      'OpenAI API & LLMs',
      'Prompt Optimization',
      'OCR & Data Extraction',
      'RAG & Agentic AI',
      'WebSockets / Socket.IO',
      'JWT & OAuth',
    ],
  },
  {
    id: 'frontend-mobile',
    title: 'Mobile & Frontend',
    subtitle: 'Cross-platform & reactive interfaces',
    items: [
      'React Native',
      'Expo',
      'React.js',
      'TypeScript',
      'JavaScript',
      'Redux Toolkit',
      'Zustand',
      'HTML5 & CSS3',
    ],
  },
  {
    id: 'data-messaging',
    title: 'Databases & Event Systems',
    subtitle: 'Distributed queues & hybrid storage',
    items: [
      'Apache Kafka',
      'RabbitMQ',
      'Celery',
      'Redis',
      'PostgreSQL',
      'MongoDB',
      'Cosmos DB',
      'Microservices',
      'Event-Driven Architecture',
      'SQL',
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & Delivery',
    subtitle: 'Containers, observability, and CI/CD',
    items: [
      'Docker',
      'Docker Compose',
      'AWS',
      'Azure',
      'CI/CD Pipelines',
      'Observability',
      'Automated Testing',
      'Git',
      'Java',
    ],
  },
];

export const EDUCATION = {
  degree: 'B.Tech in Computer Science',
  institution: 'JD College of Engineering and Management',
  location: 'Nagpur, India',
  period: '2018 – 2022',
  cgpa: '8.87 / 10',
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Coding Champion Award',
    year: '2025',
    context: 'Recognized for engineering excellence and problem-solving impact.',
  },
  {
    title: 'Above and Beyond Employee Award',
    year: '2024',
    context: 'OneHealthAssist — awarded for ownership and high-impact delivery.',
  },
  {
    title: 'Tech Unify Winner',
    year: '2020',
    context: '1st place among 50+ competing engineering teams.',
  },
];
