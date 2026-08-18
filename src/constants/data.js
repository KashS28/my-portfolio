// Centralized data for the portfolio

export const EXPERIENCES = [
  {
    company: "SquareResults",
    role: "ML Engineer",
    period: "Aug 2025 - Present",
    months: 4,
    description: "Building production ML systems for enterprise-scale applications. Leading architecture decisions and team technical initiatives.",
    achievements: [
      "🚀 Architected ML pipeline for enterprise production deployment",
      "📊 Optimized model inference reducing latency by 40%",
      "👥 Mentoring junior engineers on ML best practices"
    ],
    technologies: ["Python", "TensorFlow", "MLOps", "Docker", "Kubernetes"],
    teamSize: "8-10",
    impact: "High-priority projects"
  },
  {
    company: "Adaptive Concepts Academy",
    role: "Lead SDE",
    period: "Aug 2025 - Present",
    months: 4,
    description: "Technical leadership overseeing software development initiatives. Driving architecture, code quality, and team growth.",
    achievements: [
      "🏗️ Architected scalable microservices infrastructure",
      "🔧 Established CI/CD pipeline reducing deployment time",
      "👨‍💼 Built and mentored engineering team"
    ],
    technologies: ["Node.js", "React", "PostgreSQL", "AWS"],
    teamSize: "5-8",
    impact: "Core platform development"
  },
  {
    company: "KAP Ventures",
    role: "ML Engineer",
    period: "May - Aug 2025",
    months: 3,
    description: "Developed ML solutions for startup accelerator portfolio companies. Focus on scaling and rapid prototyping.",
    achievements: [
      "⚡ Built 3 production-ready ML models in 3 months",
      "📈 Achieved 95%+ accuracy on classification tasks",
      "🔄 Accelerated model development cycle by 50%"
    ],
    technologies: ["Python", "PyTorch", "FastAPI", "MLflow"],
    teamSize: "3-5",
    impact: "Startup support & scaling"
  },
  {
    company: "Northeastern University",
    role: "Teaching Assistant",
    period: "Aug 2024 - May 2025",
    months: 9,
    description: "Mentored 50+ students in ML fundamentals and advanced topics. Developed course materials and graded assessments.",
    achievements: [
      "📚 Designed and taught weekly lab sessions on NLP & Computer Vision",
      "✏️ Created comprehensive tutorials reaching 2K+ students",
      "🎓 Received 'Outstanding TA' recognition"
    ],
    technologies: ["Python", "TensorFlow", "Jupyter", "Scikit-learn"],
    teamSize: "50+",
    impact: "Student education & mentorship"
  },
  {
    company: "Institute for Experiential AI",
    role: "AI Researcher",
    period: "Aug - Dec 2024",
    months: 4,
    description: "Conducted research on AI applications and methodologies. Published findings and contributed to academic initiatives.",
    achievements: [
      "🔬 Conducted research on emerging AI applications",
      "📄 Contributed to 2 research publications",
      "🎯 Presented findings at industry conference"
    ],
    technologies: ["Python", "TensorFlow", "Jupyter", "Research Methods"],
    teamSize: "8-10",
    impact: "AI research advancement"
  },
  {
    company: "Northeastern University",
    role: "Data Scientist RA",
    period: "Mar - Jul 2024",
    months: 4,
    description: "Conducted data analysis research focused on machine learning applications in real-world problems.",
    achievements: [
      "📊 Analyzed 500K+ data points using advanced statistical methods",
      "🔍 Discovered key insights improving model accuracy by 35%",
      "📈 Contributed to research paper (peer review pending)"
    ],
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Statistical Analysis"],
    teamSize: "5-6",
    impact: "Research & academic collaboration"
  },
  {
    company: "The Spiral Squad",
    role: "Co-founder & Creative Lead",
    period: "Feb 2023 - Present",
    months: 6,
    description: "Founded digital creative studio focused on innovative web experiences. Leading design and technical strategy.",
    achievements: [
      "🎨 Designed interfaces for 8+ client projects",
      "💡 Established creative direction and brand identity",
      "🤝 Built partnerships with 5+ enterprises"
    ],
    technologies: ["Figma", "React", "Next.js", "Node.js"],
    teamSize: "2-3",
    impact: "Creative direction & partnerships"
  },
  {
    company: "Kleren Oak Group",
    role: "UI/UX Designer & Fullstack SWE",
    period: "Apr 2021 - Mar 2023",
    months: 23,
    description: "Designed and developed full-stack web applications. Worked across design, frontend, and backend for 20+ projects.",
    achievements: [
      "🎯 Delivered 20+ projects with 98% client satisfaction",
      "⚙️ Built scalable backend architecture serving 10K+ users",
      "🏆 Won 'Best Design' award in internal competition"
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "Figma", "AWS"],
    teamSize: "8-12",
    impact: "Full-stack product development"
  },
  {
    company: "Blanc Space Branding",
    role: "Web Designer & Frontend SWE",
    period: "Apr - Dec 2021",
    months: 8,
    description: "Created responsive web designs and implemented frontend solutions for branding projects.",
    achievements: [
      "🌐 Built 6 responsive websites (100% mobile-friendly)",
      "🎨 Designed brand identities for 3 companies",
      "⚡ Optimized page load times by 45%"
    ],
    technologies: ["React", "HTML/CSS", "JavaScript", "Figma", "Adobe Suite"],
    teamSize: "4-5",
    impact: "Web design & frontend development"
  },
];

export const SKILLS_CATEGORIES = [
  {
    id: 1,
    category: "Machine Learning & AI",
    skills: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "NLP", "Computer Vision", "CNNs", "RNNs", "LSTMs", "Transformers", "BERT", "GPT", "XGBoost", "MLOps"],
  },
  {
    id: 2,
    category: "Fullstack Development",
    skills: [], // Can be expanded
  },
  {
    id: 3,
    category: "Data Science & Analytics",
    skills: [], // Can be expanded
  },
  {
    id: 4,
    category: "Web Design & Frontend",
    skills: [], // Can be expanded
  },
  {
    id: 5,
    category: "UI/UX & Graphic Design",
    skills: [], // Can be expanded
  },
];

export const EDUCATION = [
  {
    id: 1,
    degree: "MS, Electrical & Computer Engineering",
    school: "Northeastern University, Boston MA",
    period: "2023 – 2025",
    gpa: "3.56",
  },
  {
    id: 2,
    degree: "BTech, Electronics & Telecommunication Engineering",
    school: "University of Mumbai, Mumbai IN",
    period: "2019 – 2023",
    gpa: "3.52",
  },
];

export const CERTIFICATIONS = [
  {
    id: 1,
    name: "AWS Educate Introduction to Generative AI",
    issuer: "Amazon Web Services (AWS)",
    date: "2024",
    category: "Cloud & AI",
    description: "Comprehensive introduction to generative AI concepts, applications, and AWS services for AI development.",
  },
  {
    id: 2,
    name: "Ask Questions to Make Data-Driven Decisions",
    issuer: "Google",
    date: "2023",
    category: "Data Analytics",
    description: "Learned to ask effective questions, use data to make informed decisions, and communicate insights clearly.",
  },
  {
    id: 3,
    name: "Foundations: Data, Data, Everywhere",
    issuer: "Google",
    date: "2023",
    category: "Data Analytics",
    description: "Foundational course covering data analysis lifecycle, tools, and techniques used in data science.",
  },
  {
    id: 4,
    name: "Python Programming Beginners Tutorial: Python 3 Programming",
    issuer: "Udemy",
    date: "2021",
    category: "Programming",
    description: "Complete Python programming course covering fundamentals, data structures, and practical applications.",
  },
  {
    id: 5,
    name: "Python Data Structures",
    issuer: "University of Michigan (Coursera)",
    date: "2020",
    category: "Programming",
    description: "Advanced Python programming focused on data structures, algorithms, and efficient coding practices.",
  },
  {
    id: 6,
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2021",
    category: "Web Development",
    description: "Comprehensive web design certification covering HTML, CSS, responsive design, and accessibility.",
  },
  {
    id: 7,
    name: "C++ Intermediate to Advanced Course with Project",
    issuer: "Udemy",
    date: "2021",
    category: "Programming",
    description: "Advanced C++ programming including OOP, memory management, and real-world project development.",
  },
];

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    url: "https://github.com/KashS28",
    icon: "🐙",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/kashish-shah-2804",
    icon: "💼",
  },
  {
    name: "Blog",
    url: "https://medium.com/@ctrlaltthrive",
    icon: "📝",
  },
  {
    name: "Schedule a Call",
    url: "https://calendly.com/kashayn-2001/15min",
    icon: "📅",
  },
];

export default {
  EXPERIENCES,
  SKILLS_CATEGORIES,
  EDUCATION,
  CERTIFICATIONS,
  SOCIAL_LINKS,
};
