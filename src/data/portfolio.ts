export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  impact: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  github?: string;
  demo?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
  techUsed: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
}

export const projects: Project[] = [
  {
    id: "nagrik-sewa",
    title: "Nagrik Sewa Portal",
    description: "Scalable citizen service platform enabling seamless access to government services",
    problem: "Citizens face challenges accessing fragmented government services with poor performance and limited transparency",
    solution:
      "Architected a unified platform with role-based authentication, optimized database queries, and MVC architecture handling 15+ REST APIs with <200ms response times",
    impact: [
      "35% improvement in query performance through strategic database indexing",
      "Supports 10,000+ concurrent users with scalable backend",
      "Patent-filed innovative service delivery model",
    ],
    techStack: ["Node.js", "Express.js", "React.js", "MySQL", "JWT", "REST APIs"],
    metrics: [
      { label: "APIs Built", value: "15+" },
      { label: "Response Time", value: "<200ms" },
      { label: "Query Performance", value: "+35%" },
      { label: "Patents", value: "1" },
    ],
    github: "https://github.com/Nagrik-Sewa/Nagrik-Sewa.git",
    demo: "https://nagrik-sewa-org.onrender.com/",
    featured: true,
  },
  {
    id: "leet-matrices",
    title: "LeetMatrices App",
    description: "Intelligent coding progress tracking system with ML-powered recommendations",
    problem: "Developers lack tools to track DSA progress effectively and identify knowledge gaps",
    solution:
      "Built a comprehensive tracking system with 10+ APIs, optimized data fetching, and analytics-driven recommendations",
    impact: [
      "30% reduction in redundant API calls through intelligent caching",
      "Real-time analytics dashboard for problem insights",
      "ML recommendation engine for personalized learning paths",
    ],
    techStack: ["Node.js", "Express.js", "React.js", "MongoDB", "REST APIs"],
    metrics: [
      { label: "APIs Developed", value: "10+" },
      { label: "API Optimization", value: "-30%" },
      { label: "Problem Tracking", value: "150+" },
      { label: "Users", value: "500+" },
    ],
    github: "https://github.com/HarshNexus/LeetMatricesWebApp.git",
    demo: "https://leetmatriceswebapp-001.onrender.com/",
    featured: true,
  },
];

export const experience: Experience[] = [
  {
    id: "axelon",
    role: "Website Development Intern",
    company: "Axelon Tech",
    period: "July 2025 – August 2025",
    description:
      "Engineered full-stack solutions focusing on backend architecture, database optimization, and scalable system design",
    achievements: [
      "Architected and deployed full-stack complaint management system with 10+ REST APIs serving enterprise clients",
      "Implemented JWT-based authentication with granular role-based access control (Admin, Staff, User levels)",
      "Optimized database queries through strategic indexing, achieving measurable performance improvements",
      "Designed scalable MVC backend architecture supporting concurrent user loads and future feature expansion",
      "Collaborated with team to deliver production-ready code following SOLID principles",
    ],
    techUsed: ["Node.js", "Express.js", "MySQL", "REST APIs", "JWT", "MVC Architecture"],
  },
];

export const achievements: Achievement[] = [
  {
    id: "patent",
    title: "Patent Filed: Nagrik Sewa Portal",
    description: "Innovative citizen service delivery platform recognized for technological advancement",
    icon: "Award",
    category: "Innovation",
  },
  {
    id: "research",
    title: "Published Research Paper",
    description:
      "Microservices & Containerization - Scopus Indexed Journal. Contributed technical insights on distributed systems design.",
    icon: "BookOpen",
    category: "Research",
  },
  {
    id: "dsa",
    title: "150+ DSA Problems Solved",
    description: "Consistent problem-solving across LeetCode and Codeforces demonstrating strong algorithmic foundation",
    icon: "Zap",
    category: "Competitive Programming",
  },
  {
    id: "liaison",
    title: "Liaison Officer - CAB 2025",
    description: "Selected leadership role coordinating events and initiatives showing community engagement",
    icon: "Users",
    category: "Leadership",
  },
];

export const skills = {
  languages: ["C++", "JavaScript", "Python", "SQL"],
  backend: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Microservices"],
  frontend: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design"],
  database: ["MySQL", "MongoDB", "Database Indexing", "Query Optimization", "Schema Design"],
  core: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "OOP", "System Design"],
};

export const education = {
  degree: "B.E. Computer Science & Engineering",
  institution: "Chandigarh University, Punjab, India",
  cgpa: "7.4",
  graduationYear: "2026",
};

export const personalInfo = {
  name: "Harsh Kumar",
  title: "Software Engineer | Full-Stack Developer | Backend Specialist",
  subtitle: "Scalable Systems | Data-Driven Application Development & Problem Solving",
  location: "Mohali, Punjab, India",
  email: "harshkumar0553@gmail.com",
  phone: "+91 XXXXXXXXXX",
  github: "https://github.com/HarshNexus/",
  linkedin: "https://www.linkedin.com/in/harshnexus/",
  codolio: "https://codolio.com/profile/Harsh_Nexus",
  resume: "https://drive.google.com/file/d/1-iFJE2TBQlPwO-PMdXHtdPUrvpl71XTY/view?usp=sharing",
  photo: "/images/harsh-kumar-profile.jpg",
};
