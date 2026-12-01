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
    description: "Full-stack citizen services marketplace with AI-powered multilingual assistance",
    problem: "Citizens face challenges accessing fragmented government services with poor performance and limited transparency",
    solution:
      "Engineered a full-stack citizen services marketplace using React.js, Node.js, Express.js and MongoDB, with a Google Gemini-powered assistant for multilingual help and emergency query detection",
    impact: [
      "Connects users across 640+ districts and 50+ service categories",
      "AI assistant supports 13+ Indian languages with emergency query detection",
      "Page load time reduced by 40% and API response latency by 30%",
      "Lighthouse scores of 98/100 on mobile and 99/100 on desktop",
      "Patent published for the citizen service delivery model",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Google Gemini API", "JWT", "REST APIs"],
    metrics: [
      { label: "Districts", value: "640+" },
      { label: "Service Categories", value: "50+" },
      { label: "Languages", value: "13+" },
      { label: "Page Load", value: "-40%" },
      { label: "API Latency", value: "-30%" },
      { label: "Lighthouse (Mobile/Desktop)", value: "98 / 99" },
    ],
    github: "https://github.com/Nagrik-Sewa/Nagrik-Sewa.git",
    demo: "https://nagrik-sewa.onrender.com/",
    featured: true,
  },
  {
    id: "Problem-solving-tracker",
    title: "Problem Solving Tracker",
    description: "DSA tracker with a spaced-repetition revision system and a fast analytics dashboard",
    problem: "Developers lack tools to track DSA progress effectively and revise problems at the right time",
    solution:
      "Built a DSA tracker with an optimized dashboard, a spaced-repetition revision system with 1-, 7-, 21- and 30-day review intervals, and faster authentication",
    impact: [
      "Dashboard section load time cut from 10–15 seconds to 2 seconds (80–87% improvement)",
      "Spaced-repetition reviews at 1, 7, 21 and 30 days to organize practice and track revision progress",
      "Login made 4× faster by reducing bcrypt cost from 12 to 10 (430ms → 108ms)",
    ],
    techStack: ["Node.js", "Express.js", "React.js", "MongoDB", "REST APIs"],
    metrics: [
      { label: "Section Load", value: "10–15s → 2s" },
      { label: "Login Speed", value: "4×" },
      { label: "Revision Intervals", value: "1/7/21/30d" },
    ],
    github: "https://github.com/HarshNexus/Problem-solving-tracker",
    demo: "https://leetmvp-1.onrender.com/dashboard",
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
      "Delivered 5 RESTful APIs using Node.js and Express.js, enabling seamless frontend-backend integration",
      "Improved database performance by optimizing multiple SQL queries and database operations, achieving a 5–7% reduction in query execution time (measured with before-and-after benchmarks)",
      "Strengthened reliability and maintainability through root-cause analysis, systematic debugging, technical documentation and code reviews",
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
    description: "Consistent problem-solving across LeetCode, GeeksforGeeks and Coding Ninjas demonstrating strong algorithmic foundation",
    icon: "Zap",
    category: "Competitive Programming",
  },
  {
    id: "cu-expo",
    title: "Top 10 - CU Expo 2025",
    description: "Nagrik Sewa Portal selected among the top 10 projects at Chandigarh University Expo 2025",
    icon: "Trophy",
    category: "Recognition",
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  url?: string;
}

export const certifications: Certification[] = [
  { id: "wipro", title: "Database Solutions Expert", issuer: "Wipro TalentNext | Digital Skills Readiness Program", date: "Jul–Oct 2026", url: "https://drive.google.com/file/d/1isps2TfUAqLM-gknprEl5XQm9Z3w3kHP/view?usp=sharing" },
  { id: "aicerts", title: "AI Powered UI/UX Design", issuer: "AI CERTs | Coursera Specialization", date: "Oct 2026", url: "https://drive.google.com/file/d/1JRdZb2EZMF40LEajYmLsN9CxJ_OiIKKW/view?usp=sharing" },
];

export const skills = {
  languages: ["C++", "Python", "JavaScript", "TypeScript", "SQL"],
  backend: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Role-Based Access Control (RBAC)", "MVC Architecture", "Microservices"],
  frontend: ["React.js", "HTML5", "CSS3", "TypeScript", "Tailwind CSS", "Responsive Design", "State Management"],
  database: ["MySQL", "MongoDB", "Database Indexing", "Query Optimization", "Schema Design"],
  tools: ["Git", "GitHub", "Postman", "API Testing", "Debugging", "VS Code"],
  core: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "OOP", "System Design"],
};

export const education = {
  degree: "B.E. Computer Science & Engineering",
  institution: "Chandigarh University, Punjab, India",
  cgpa: "7.4",
  graduationYear: "2027",
};

export const personalInfo = {
  name: "Harsh Kumar",
  title: "Software Developer | Full-Stack Backend Engineering | Data Structures & Algorithms",
  subtitle: "Scalable Systems | Data-Driven Application Development & Problem Solving",
  location: "Mohali, Punjab, India",
  email: "harshkumar0553@gmail.com",
  phone: "+91 6283660553",
  github: "https://github.com/HarshNexus/",
  linkedin: "https://www.linkedin.com/in/harshnexus/",
  codolio: "https://codolio.com/profile/Harsh_Nexus",
  resume: "/Harsh-Kumar-Resume.pdf",
  photo: "/images/harsh-kumar-profile.jpg",
};
