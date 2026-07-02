import { Project, Experience, Education, Training, Skill } from './types';

export const personalInfo = {
  name: 'Viraj Turakane',
  title: 'Full Stack Developer',
  email: 'turakaneviraj@gmail.com',
  phone: '+91 8605322162',
  location: 'Pune, Maharashtra, India',
  githubUrl: 'https://github.com', // Base GitHub link requested
  linkedinUrl: 'https://linkedin.com', // Standard LinkedIn link
  avatarUrl: '/src/assets/images/developer_avatar_1782972837335.jpg',
  bio: 'Aspiring Full Stack Developer with a strong foundation in front-end and back-end technologies. Passionate about building scalable, user-centric web applications and contributing to impactful projects in a dynamic tech environment.',
};

export const projects: Project[] = [
  {
    id: 'farmtech',
    title: 'FarmTech',
    period: 'Sep 2025 - Nov 2025',
    description: 'FarmTech is a comprehensive agricultural technology solution that combines Artificial Intelligence and the Internet of Things to revolutionize modern farming practices. The system empowers farmers with real-time insights, intelligent crop planning, disease detection, and sustainable farming guidance through an intuitive, multilingual interface.',
    tags: ['React', 'Node.js', 'Express.js', 'IoT Integration', 'Artificial Intelligence', 'Tailwind CSS'],
    features: [
      'Intelligent crop planning and sustainable guidance based on environmental parameters.',
      'AI-powered crop disease detection engine with instant troubleshooting advice.',
      'Real-time IoT insights visualizing moisture, temperature, and soil health dashboards.',
      'Multilingual, translation-ready localization interface for local farmers.',
    ],
    githubUrl: 'https://github.com',
  },
  {
    id: 'virtual-classroom',
    title: 'Virtual Classroom',
    period: 'Nov 2023 - Mar 2024',
    description: 'Created a secure, highly collaborative distance learning platform that enables instructors to host live lectures, share study materials, archive recorded sessions, and manage attendance seamlessly.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    features: [
      'Instructor-led permission gates to securely authorize student admittance into live sessions.',
      'Real-time group chat channel with responsive messaging and user presence states.',
      'Material Hub allowing teachers to distribute course notes and lecture recordings.',
      'Automated session duration monitoring and live digital attendance roster.',
    ],
    githubUrl: 'https://github.com',
  },
];

export const experiences: Experience[] = [
  {
    id: 'zupratech',
    role: 'Full Stack Developer',
    company: 'ZupraTech',
    location: 'Pune, India',
    period: 'May 04, 2026 - Present',
    description: 'Engineering scalable, highly interactive full-stack systems and progressive web products within a dynamic startup environment.',
    bulletPoints: [
      'Architecting pixel-perfect frontend layouts, user dashboards, and custom routing configurations.',
      'Developing production-ready RESTful interfaces and robust API controllers for secure data transactions.',
      'Optimizing query latencies and application bundles to yield high performance scores and stellar user experience.',
    ],
  },
  {
    id: 'first-connect',
    role: 'Web Development Intern',
    company: 'First Connect Digital',
    location: 'Pune, India',
    period: 'Jan 21, 2026 - Feb 28, 2026',
    description: 'Developed and maintained core frontend and backend subsystems while applying SEO-focused development practices.',
    bulletPoints: [
      'Designed and coded responsive, mobile-first pages with tailored user interfaces using modern front-end frameworks.',
      'Maintained stable, high-throughput Express.js backend services and connected them securely with database adapters.',
      'Implemented site-wide SEO strategies and structured metadata to boost performance, core web vitals, and index visibility.',
      'Collaborated in an agile scrum setup to deliver feature additions and system bug fixes on scheduled intervals.',
    ],
  },
];

export const educations: Education[] = [
  {
    id: 'be-it',
    degree: 'BE, Information Technology',
    institution: 'NBN Sinhgad School Of Engineering, Pune',
    period: '2024 - 2027',
    score: 'CGPA: 7.18/10',
  },
  {
    id: 'diploma-cse',
    degree: 'Diploma, Computer Science & Engineering',
    institution: "JSPM's Jayawantrao Sawant College Of Engineering, Pune",
    period: '2021 - 2024',
    score: 'Percentage: 89.09%',
  },
];

export const trainings: Training[] = [
  {
    id: 'industrial-training',
    title: 'Industrial Training',
    company: 'Rajavi Technologies Pvt. Ltd.',
    location: 'Pune, India',
    period: 'Jun 2023 - Jul 2023',
    description: 'Completed an intensive 6-week technical certification program focusing on native and cross-platform app development.',
    // REMOVED "Flutter" and kept Java, Kotlin, and React Native
    bulletPoints: [
      'Gained deep technical knowledge in native Android application engineering using Java and Kotlin.',
      'Received specialized hands-on insights into modern cross-platform development frameworks like React Native.',
      'Coded, tested, and optimized local database storage and REST API integrations on sandbox mobile devices.',
    ],
  },
];

export const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 90, category: 'frontend' },
  { name: 'TypeScript', level: 85, category: 'frontend' },
  { name: 'JavaScript', level: 92, category: 'frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'frontend' },
  { name: 'Redux', level: 80, category: 'frontend' },
  { name: 'HTML5 / CSS3', level: 95, category: 'frontend' },

  // Backend
  { name: 'Node.js', level: 88, category: 'backend' },
  { name: 'Express.js', level: 87, category: 'backend' },
  { name: 'C++ Programming', level: 75, category: 'backend' },

  // Databases
  { name: 'MongoDB', level: 85, category: 'database' },
  { name: 'PostgreSQL', level: 80, category: 'database' },
  { name: 'Prisma ORM', level: 82, category: 'database' },

  // Tools
  { name: 'Git & GitHub', level: 90, category: 'tools' },
  { name: 'Docker', level: 75, category: 'tools' },
  { name: 'AWS S3 & CloudFront', level: 80, category: 'tools' },
  { name: 'AWS Lambda', level: 78, category: 'backend' },
  { name: 'Vercel / Render / Railway', level: 88, category: 'tools' },
];
