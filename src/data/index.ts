import { Hero, About, Skill, Project, Experience, Education, Qualification } from '../types';

export const hero: Hero = {
  id: 1,
  name: 'Gokul Kannan',
  title: 'Software Developer',
  tagline: 'Architecting secure multi-tenant software and high-performance cloud infrastructure for mission-critical systems.',
  social_links: [
    { id: 1, platform: 'LinkedIn', url: 'https://www.linkedin.com/in/gokul-kannan-471361271', icon: 'FaLinkedinIn', display_order: 1 },
    { id: 2, platform: 'GitHub', url: 'https://github.com/GOKULKANNAN1604', icon: 'FaGithub', display_order: 2 },
    { id: 3, platform: 'Email', url: 'mailto:gokulgokulkannan770@gmail.com', icon: 'FaEnvelope', display_order: 3 },
    { id: 4, platform: 'Phone', url: 'tel:+916374181363', icon: 'FaPhone', display_order: 4 },
  ],
};

export const about: About = {
  id: 1,
  bio: 'I am a detail-oriented Software Engineer at Suntrion Technosol Private Limited. My expertise lies in building complex, scalable systems that require strict security and performance optimization. From engineering custom report editors for medical facilities to architecting global CDN delivery pipelines, I thrive on solving high-complexity engineering challenges. With an MCA and a strong foundation in both frontend (React) and backend (Django) development, I focus on creating seamless, secure, and performant digital experiences.',
  profile_image_url: '/photo.png',
};

export const skills: Skill[] = [
  { id: 1, name: 'React Js', category: 'Frontend', proficiency: 92, display_order: 1 },
  { id: 2, name: 'JavaScript', category: 'Frontend', proficiency: 90, display_order: 2 },
  { id: 3, name: 'TypeScript', category: 'Frontend', proficiency: 85, display_order: 3 },
  { id: 4, name: 'Tailwind CSS', category: 'Frontend', proficiency: 88, display_order: 4 },
  { id: 5, name: 'Django / DRF', category: 'Backend', proficiency: 94, display_order: 1 },
  { id: 6, name: 'Python', category: 'Backend', proficiency: 92, display_order: 2 },
  { id: 7, name: 'Celery / Redis', category: 'Backend', proficiency: 85, display_order: 3 },
  { id: 8, name: 'WebSockets', category: 'Backend', proficiency: 82, display_order: 4 },
  { id: 9, name: 'PostgreSQL', category: 'Database', proficiency: 88, display_order: 1 },
  { id: 10, name: 'AWS (OAC/CloudFront)', category: 'Cloud', proficiency: 90, display_order: 1 },
  { id: 11, name: 'S3 / Boto3', category: 'Cloud', proficiency: 85, display_order: 2 },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'SunVista Teleradiology Platform',
    description: 'A massive diagnostic ecosystem for medical imaging, architected for high-concurrency and strict data isolation. SunVista handles thousands of daily studies across multiple medical facilities.',
    tech_stack: ['React', 'Django', 'PostgreSQL', 'AWS'],
    image_url: null,
    live_url: null,
    github_url: null,
    sub_modules: [
      {
        id: 1,
        title: 'Global CDN & OAC Infrastructure',
        description: 'Secure global asset delivery pipeline using AWS CloudFront and Origin Access Control (OAC).',
        tech_stack: ['AWS CloudFront', 'S3', 'OAC'],
        detailed_model: 'Engineered a mission-critical delivery pipeline for DICOM medical images. Migrated from public-facing S3 buckets to CloudFront OAC with RSA-Signed URLs, ensuring patient data is never exposed. Optimized edge caching to reduce global study loading times by 40%.'
      },
      {
        id: 2,
        title: 'Advanced Report Editor',
        description: 'A custom web-based diagnostic editor with structural DOM protection and medical-grade stability.',
        tech_stack: ['React', 'Sanitizer API', 'DOM-Matrix'],
        detailed_model: 'Built a proprietary rich-text editor tailored for radiology. Implemented hard-coded structural boundaries to protect headers, footers, and signature blocks from accidental deletion during backspace or mass-selection operations.'
      },
      {
        id: 3,
        title: 'Real-Time Pagination Engine',
        description: 'Dynamic content-flow calculator for A4-standard medical documentation.',
        tech_stack: ['React', 'IntersectionObserver', 'Layout Engine'],
        detailed_model: 'Developed an algorithmic layout engine that calculates text overflow in real-time. It automatically creates and merges pages to maintain a strict A4 PDF-ready format, ensuring that medical reports look consistent across all devices.'
      },
      {
        id: 4,
        title: 'Word-to-HTML Sanitizer',
        description: 'High-fidelity Microsoft Office content processing pipeline.',
        tech_stack: ['Regex', 'DOMParser', 'XSS-Filter'],
        detailed_model: 'Engineered a complex sanitization pipeline to handle pastes from MS Word. It surgically removes MSO-specific XML (like <o:p>) while preserving structural formatting, ensuring that doctors can transfer their findings without layout breakage.'
      },
      {
        id: 5,
        title: 'Multi-Tenant Subscription Core',
        description: 'Hierarchical SaaS billing and usage tracking system (Customer -> Location -> Modality).',
        tech_stack: ['Django', 'PostgreSQL', 'DRF'],
        detailed_model: 'Architected a multi-level data hierarchy for healthcare organizations. Each diagnostic study is tracked per modality (CT, MRI, X-Ray) and billed against organization-specific subscription plans with real-time usage quotas.'
      },
      {
        id: 6,
        title: 'Atomic Balance Management',
        description: 'Financial-grade race condition protection for billing balances.',
        tech_stack: ['Django F-Expressions', 'PostgreSQL Locking'],
        detailed_model: 'Implemented atomic usage updates using Django F-expressions to prevent balance drift. This ensures that even during high-concurrency (thousands of simultaneous uploads), the subscription balance remains mathematically perfect.'
      },
      {
        id: 7,
        title: 'Diagnostic Audit Engine',
        description: 'Comprehensive HIPAA-compliant activity tracking for diagnostic data.',
        tech_stack: ['Middleware', 'JSONB Storage', 'PostgreSQL'],
        detailed_model: 'Engineered a system-wide audit engine that captures every mutation to medical records. It stores delta-based change logs in JSONB format, allowing administrators to reconstruct the history of any diagnostic report for legal compliance.'
      },
      {
        id: 8,
        title: 'Real-Time Celery & WebSockets',
        description: 'Asynchronous study processing and instant notification pipelines.',
        tech_stack: ['Celery', 'Redis', 'Django Channels'],
        detailed_model: 'Developed an event-driven architecture to handle heavy diagnostic tasks. Used WebSockets to push instant "Study Ready" or "Report Signed" notifications to clinicians, eliminating the need for manual page refreshes.'
      },
      {
        id: 9,
        title: 'RSA Asset Security Core',
        description: 'Time-limited signed access for high-sensitivity medical assets.',
        tech_stack: ['Cryptography', 'Python-Jose', 'AWS SDK'],
        detailed_model: 'Implemented a security-first access layer that generates unique, time-bound RSA-Signed URLs for every asset request. This ensures that even if a link is leaked, it expires automatically within minutes, protecting patient privacy.'
      },
      {
        id: 10,
        title: 'JSON Template Management',
        description: 'Modular diagnostic template system for specialized radiology branches.',
        tech_stack: ['JSON Schema', 'React Loader'],
        detailed_model: 'Built a modular template loader that supports hundreds of specialized radiology formats (Neuro, Cardiac, etc.). These templates are stored as structured JSON and dynamically injected into the editor with pre-defined patient data mappings.'
      }
    ]
  }
];

export const experience: Experience[] = [
  {
    id: 1,
    company: 'Suntrion Technosol Private Limited',
    role: 'Software Developer',
    start_date: '2024-12-01',
    end_date: null,
    description:
      'Leading the full-stack architecture of the SunVista Teleradiology Platform.\nDeveloping secure multi-tenant backend systems and high-performance cloud infrastructure.\nOptimizing medical imaging delivery pipelines and engineering custom diagnostic tools.',
  },
];

export const education: Education[] = [
  {
    id: 1,
    institution: 'RVS College of Arts and Science',
    degree: 'MCA (Master of Computer Application)',
    field: 'Computer Science',
    start_year: 2022,
    end_year: 2024,
    description: 'CGPA: 8.4/10',
  },
  {
    id: 2,
    institution: 'Chikkanna Government Arts College',
    degree: 'BCA (Bachelor of Computer Application)',
    field: 'Computer Science',
    start_year: 2019,
    end_year: 2022,
    description: 'CGPA: 7.5/10',
  },
];

export const qualifications: Qualification[] = [
  {
    id: 1,
    title: 'MCA (Master of Computer Application)',
    organization: 'RVS College of Arts and Science',
    start_year: 2022,
    end_year: 2024,
    description: 'Specialized in Software Engineering and Cloud Computing. Achieved 8.4 CGPA.',
  },
  {
    id: 2,
    title: 'BCA (Bachelor of Computer Application)',
    organization: 'Chikkanna Government Arts College',
    start_year: 2019,
    end_year: 2022,
    description: 'Foundation in Computer Science and Application Development. Achieved 7.5 CGPA.',
  },
];
