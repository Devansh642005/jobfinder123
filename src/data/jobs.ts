export interface Job {
  id: number;
  title: string;
  company: string;
  logo: string;
  location: string;
  type: string;
  experience: string;
  salary: string;
  posted: string;
  description: string;
  requirements: string;
  skills: string[];
  trending?: boolean;
}

export const JOBS: Job[] = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "Zoho Corporation",
    logo: "🟣",
    location: "Chennai, India",
    type: "Full-time",
    experience: "5+ years",
    salary: "₹18,00,000 - ₹28,00,000",
    posted: "2026-03-25",
    description: "Build and maintain cutting-edge web applications for Zoho's suite of products using modern JavaScript frameworks.",
    requirements: "5+ years frontend. React, TypeScript, modern CSS.",
    skills: ["React", "TypeScript", "JavaScript", "CSS", "HTML", "Redux", "Webpack", "Git", "REST API", "Agile"],
    trending: true,
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "Freshworks",
    logo: "🟢",
    location: "Chennai, India",
    type: "Full-time",
    experience: "4+ years",
    salary: "₹16,00,000 - ₹25,00,000",
    posted: "2026-03-24",
    description: "Design scalable microservices for Freshworks' CRM and customer engagement platforms.",
    requirements: "4+ years backend. Node.js or Python. Databases, containers.",
    skills: ["Node.js", "Python", "PostgreSQL", "Docker", "Kubernetes", "Redis", "AWS", "REST API", "Microservices", "Git"],
    trending: true,
  },
  {
    id: 3,
    title: "Full-Stack Developer",
    company: "TCS Digital",
    logo: "🔵",
    location: "Chennai, India",
    type: "Full-time",
    experience: "3+ years",
    salary: "₹12,00,000 - ₹20,00,000",
    posted: "2026-03-26",
    description: "Develop end-to-end solutions for enterprise clients across banking and healthcare verticals.",
    requirements: "3+ years full-stack. React and Node.js. SQL/NoSQL.",
    skills: ["React", "Node.js", "MongoDB", "Express", "JavaScript", "TypeScript", "HTML", "CSS", "Git", "REST API"],
  },
  {
    id: 4,
    title: "Data Scientist",
    company: "Infosys BPM",
    logo: "🟠",
    location: "Chennai, India",
    type: "Full-time",
    experience: "3+ years",
    salary: "₹14,00,000 - ₹24,00,000",
    posted: "2026-03-23",
    description: "Apply ML and statistical methods to build predictive models for supply chain optimization.",
    requirements: "MS in CS/Stats. 3+ years ML/AI. Python.",
    skills: ["Python", "Machine Learning", "TensorFlow", "Pandas", "NumPy", "SQL", "Statistics", "Deep Learning", "Scikit-learn", "Data Visualization"],
    trending: true,
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "HCLTech",
    logo: "🔴",
    location: "Chennai, India",
    type: "Full-time",
    experience: "4+ years",
    salary: "₹15,00,000 - ₹22,00,000",
    posted: "2026-03-22",
    description: "Automate infrastructure and CI/CD pipelines for cloud-native enterprise applications.",
    requirements: "4+ years DevOps. CI/CD, containers, cloud.",
    skills: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins", "Linux", "Bash", "Python", "CI/CD", "Monitoring"],
  },
  {
    id: 6,
    title: "UI/UX Designer",
    company: "Freshworks",
    logo: "🟢",
    location: "Chennai, India",
    type: "Full-time",
    experience: "3+ years",
    salary: "₹10,00,000 - ₹18,00,000",
    posted: "2026-03-27",
    description: "Create intuitive interfaces for Freshworks' SaaS products. Conduct user research and design systems.",
    requirements: "3+ years UI/UX. Figma, Adobe Suite.",
    skills: ["Figma", "Adobe XD", "Sketch", "Prototyping", "User Research", "Wireframing", "Design Systems", "HTML", "CSS", "Accessibility"],
  },
  {
    id: 7,
    title: "Machine Learning Engineer",
    company: "Zoho Corporation",
    logo: "🟣",
    location: "Chennai, India",
    type: "Full-time",
    experience: "3+ years",
    salary: "₹20,00,000 - ₹32,00,000",
    posted: "2026-03-21",
    description: "Develop and deploy production ML models for Zoho's AI-powered business tools.",
    requirements: "MS/PhD ML. Production ML systems. Deep learning.",
    skills: ["Python", "PyTorch", "TensorFlow", "Deep Learning", "NLP", "Computer Vision", "MLOps", "Docker", "AWS", "Mathematics"],
    trending: true,
  },
  {
    id: 8,
    title: "Cloud Architect",
    company: "Wipro",
    logo: "🟡",
    location: "Chennai, India",
    type: "Full-time",
    experience: "7+ years",
    salary: "₹25,00,000 - ₹40,00,000",
    posted: "2026-03-20",
    description: "Lead cloud migration strategies for enterprise clients. AWS/Azure/GCP multi-cloud expertise.",
    requirements: "7+ years IT, 4+ cloud. Certifications preferred.",
    skills: ["AWS", "Azure", "GCP", "Terraform", "Architecture", "Security", "Networking", "Docker", "Kubernetes", "Cost Optimization"],
  },
  {
    id: 9,
    title: "React Native Developer",
    company: "Freshworks",
    logo: "🟢",
    location: "Chennai, India",
    type: "Full-time",
    experience: "2+ years",
    salary: "₹10,00,000 - ₹16,00,000",
    posted: "2026-03-26",
    description: "Build cross-platform mobile apps for Freshworks customer engagement suite.",
    requirements: "2+ years React Native. Published apps. TypeScript.",
    skills: ["React Native", "TypeScript", "JavaScript", "Redux", "REST API", "Git", "iOS", "Android", "Firebase", "Jest"],
  },
  {
    id: 10,
    title: "Product Manager",
    company: "Zoho Corporation",
    logo: "🟣",
    location: "Chennai, India",
    type: "Full-time",
    experience: "5+ years",
    salary: "₹20,00,000 - ₹30,00,000",
    posted: "2026-03-25",
    description: "Drive product strategy for Zoho CRM. Cross-functional collaboration with engineering and design.",
    requirements: "5+ years PM. Analytical, agile, data-driven.",
    skills: ["Product Strategy", "Agile", "Scrum", "Jira", "Analytics", "A/B Testing", "User Research", "Roadmapping", "SQL", "Communication"],
  },
  {
    id: 11,
    title: "Cybersecurity Analyst",
    company: "TCS",
    logo: "🔵",
    location: "Chennai, India",
    type: "Full-time",
    experience: "3+ years",
    salary: "₹12,00,000 - ₹20,00,000",
    posted: "2026-03-24",
    description: "Monitor security threats and conduct vulnerability assessments for banking sector clients.",
    requirements: "3+ years cybersecurity. CISSP/CEH preferred.",
    skills: ["Cybersecurity", "SIEM", "Penetration Testing", "Network Security", "Incident Response", "Firewalls", "Linux", "Python", "Compliance", "Risk Assessment"],
  },
  {
    id: 12,
    title: "Data Engineer",
    company: "Infosys",
    logo: "🟠",
    location: "Chennai, India",
    type: "Full-time",
    experience: "4+ years",
    salary: "₹14,00,000 - ₹22,00,000",
    posted: "2026-03-23",
    description: "Build data pipelines processing terabytes of data for analytics platforms.",
    requirements: "4+ years data engineering. SQL, Python, big data.",
    skills: ["Python", "SQL", "Apache Spark", "Airflow", "Kafka", "Snowflake", "dbt", "AWS", "ETL", "Data Modeling"],
  },
  {
    id: 13,
    title: "Software Engineer Intern",
    company: "Zoho Corporation",
    logo: "🟣",
    location: "Chennai, India",
    type: "Internship",
    experience: "0-1 years",
    salary: "₹3,00,000 - ₹6,00,000",
    posted: "2026-03-27",
    description: "Work on real products at Zoho. Learn from senior engineers and contribute to live features.",
    requirements: "Final year CS student. DSA, any programming language.",
    skills: ["Java", "Python", "JavaScript", "DSA", "SQL", "Git", "Problem Solving", "Communication", "HTML", "CSS"],
  },
  {
    id: 14,
    title: "QA Automation Engineer",
    company: "HCLTech",
    logo: "🔴",
    location: "Chennai, India",
    type: "Full-time",
    experience: "3+ years",
    salary: "₹10,00,000 - ₹16,00,000",
    posted: "2026-03-22",
    description: "Design and implement test automation frameworks for enterprise applications.",
    requirements: "3+ years QA. Selenium, Cypress, CI/CD integration.",
    skills: ["Selenium", "Cypress", "JavaScript", "Python", "Jest", "CI/CD", "Git", "REST API", "Agile", "Jira"],
  },
  {
    id: 15,
    title: "AI/ML Researcher",
    company: "IIT Madras Research Park",
    logo: "🟤",
    location: "Chennai, India",
    type: "Full-time",
    experience: "2+ years",
    salary: "₹16,00,000 - ₹28,00,000",
    posted: "2026-03-26",
    description: "Conduct cutting-edge research in NLP and Computer Vision. Publish papers and build prototypes.",
    requirements: "PhD or MS in AI/ML. Published papers preferred.",
    skills: ["Python", "PyTorch", "NLP", "Computer Vision", "Deep Learning", "Transformers", "Research", "Mathematics", "Statistics", "Scientific Writing"],
    trending: true,
  },
  {
    id: 16,
    title: "Frontend Developer",
    company: "Wipro",
    logo: "🟡",
    location: "Bangalore, India",
    type: "Full-time",
    experience: "2+ years",
    salary: "₹8,00,000 - ₹14,00,000",
    posted: "2026-03-25",
    description: "Build responsive web apps for global enterprise clients using React ecosystem.",
    requirements: "2+ years React. TypeScript, responsive design.",
    skills: ["React", "TypeScript", "JavaScript", "CSS", "HTML", "Tailwind", "Git", "REST API", "Agile", "Jest"],
  },
  {
    id: 17,
    title: "Python Developer",
    company: "TCS",
    logo: "🔵",
    location: "Remote",
    type: "Full-time",
    experience: "3+ years",
    salary: "₹10,00,000 - ₹18,00,000",
    posted: "2026-03-24",
    description: "Develop backend services and automation tools using Python for telecom clients.",
    requirements: "3+ years Python. Django/Flask. REST APIs.",
    skills: ["Python", "Django", "Flask", "PostgreSQL", "REST API", "Docker", "Git", "Linux", "Redis", "Celery"],
  },
  {
    id: 18,
    title: "Business Analyst",
    company: "Infosys",
    logo: "🟠",
    location: "Chennai, India",
    type: "Full-time",
    experience: "2+ years",
    salary: "₹8,00,000 - ₹14,00,000",
    posted: "2026-03-23",
    description: "Gather requirements, create documentation, and bridge business and tech teams.",
    requirements: "2+ years BA. SQL, Jira, requirements gathering.",
    skills: ["SQL", "Jira", "Excel", "Communication", "Agile", "Scrum", "Analytics", "PowerPoint", "User Research", "Process Improvement"],
  },
];

export const SKILL_KEYWORDS = [
  'javascript', 'python', 'java', 'c++', 'c#', 'ruby', 'go', 'rust', 'swift', 'kotlin',
  'typescript', 'php', 'scala', 'r', 'sql', 'html', 'css', 'sass',
  'react', 'angular', 'vue', 'svelte', 'next.js', 'node.js', 'express', 'django', 'flask',
  'spring', 'rails', 'laravel', 'flutter', 'react native', 'jquery', 'bootstrap', 'tailwind',
  'redux', 'graphql', 'webpack', 'vite', 'jest', 'cypress', 'selenium', 'playwright',
  'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'jenkins', 'ci/cd',
  'github actions', 'linux', 'nginx',
  'postgresql', 'mysql', 'mongodb', 'redis', 'elasticsearch', 'firebase', 'snowflake',
  'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'scikit-learn', 'pandas',
  'numpy', 'nlp', 'computer vision', 'data visualization', 'tableau', 'power bi',
  'apache spark', 'hadoop', 'airflow', 'kafka', 'dbt', 'statistics', 'etl',
  'figma', 'sketch', 'adobe xd', 'photoshop', 'wireframing', 'prototyping',
  'user research', 'design systems', 'ui/ux', 'accessibility',
  'git', 'github', 'jira', 'confluence', 'postman', 'agile', 'scrum', 'kanban',
  'devops', 'microservices', 'rest api', 'api design', 'system design', 'architecture',
  'communication', 'leadership', 'project management', 'problem solving', 'teamwork',
  'analytics', 'a/b testing', 'seo', 'excel', 'powerpoint',
  'cybersecurity', 'penetration testing', 'network security', 'siem',
  'celery', 'dsa',
];

export function extractSkills(text: string): string[] {
  const lower = text.toLowerCase();
  const found = new Set<string>();

  for (const skill of SKILL_KEYWORDS) {
    if (skill.length <= 2) {
      const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(lower)) found.add(skill);
    } else {
      if (lower.includes(skill)) found.add(skill);
    }
  }

  const UPPER = ['aws', 'gcp', 'sql', 'html', 'css', 'api', 'ci/cd', 'seo', 'nlp', 'etl', 'dbt', 'dsa', 'siem'];
  return [...found].map(s => {
    if (UPPER.includes(s)) return s.toUpperCase();
    return s.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  });
}

export function matchJobs(skills: string[], jobs: Job[]) {
  return jobs.map(job => {
    const matched = job.skills.filter(js =>
      skills.some(rs => rs.toLowerCase() === js.toLowerCase())
    );
    const percentage = job.skills.length > 0 ? Math.round((matched.length / job.skills.length) * 100) : 0;
    const missing = job.skills.filter(js =>
      !skills.some(rs => rs.toLowerCase() === js.toLowerCase())
    );
    return { ...job, matchedSkills: matched, missingSkills: missing, matchPercentage: percentage };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);
}

export type MatchedJob = ReturnType<typeof matchJobs>[number];
