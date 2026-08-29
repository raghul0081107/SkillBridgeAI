export const SKILL_GRAPH_TAXONOMY = {
  'Backend Development': {
    id: 'sg-backend',
    name: 'Backend Development',
    description: 'Server-side architecture, business logic, microservices, and databases',
    clusters: {
      'Programming Fundamentals': ['Java', 'Python', 'JavaScript'],
      'Frameworks': ['Spring Boot', 'Node.js'],
      'APIs & Integration': ['REST APIs'],
      'Database Systems': ['SQL', 'MySQL', 'MongoDB'],
      'DevOps & Infrastructure': ['Docker', 'AWS Cloud']
    },
    relatedSkills: {
      'Spring Boot': ['Java', 'REST APIs', 'SQL', 'MySQL'],
      'Node.js': ['JavaScript', 'REST APIs', 'MongoDB'],
      'REST APIs': ['Java', 'Python', 'JavaScript', 'Node.js', 'Spring Boot'],
      'Docker': ['AWS Cloud', 'DevOps & CI/CD', 'Cloud Computing'],
      'AWS Cloud': ['Docker', 'Cloud Computing', 'DevOps & CI/CD']
    }
  },
  'Frontend Development': {
    id: 'sg-frontend',
    name: 'Frontend Development',
    description: 'Client-side user interfaces, state management, and modern reactive frameworks',
    clusters: {
      'Core Web': ['JavaScript'],
      'Frameworks': ['React'],
      'API Consumption': ['REST APIs'],
      'Collaboration': ['Agile & Teamwork', 'Communication']
    },
    relatedSkills: {
      'React': ['JavaScript', 'REST APIs'],
      'JavaScript': ['React', 'Node.js']
    }
  },
  'AI & Data Science': {
    id: 'sg-ai-ds',
    name: 'AI & Data Science',
    description: 'Machine learning, statistical modeling, big data pipelines, and analytics',
    clusters: {
      'Core Language': ['Python'],
      'Data Analysis & BI': ['Data Analytics', 'SQL'],
      'Machine Learning': ['Machine Learning'],
      'Algorithms': ['Problem Solving & DSA']
    },
    relatedSkills: {
      'Machine Learning': ['Python', 'Data Analytics', 'Problem Solving & DSA'],
      'Data Analytics': ['Python', 'SQL']
    }
  },
  'DevOps & Cloud': {
    id: 'sg-devops',
    name: 'DevOps & Cloud Systems',
    description: 'Continuous integration, containerization, cloud infrastructure, and site reliability',
    clusters: {
      'Containers & Orchestration': ['Docker'],
      'Cloud Providers': ['AWS Cloud', 'Cloud Computing'],
      'CI/CD & Automation': ['DevOps & CI/CD', 'Python']
    },
    relatedSkills: {
      'DevOps & CI/CD': ['Docker', 'AWS Cloud', 'Cloud Computing'],
      'Cloud Computing': ['AWS Cloud', 'Docker', 'DevOps & CI/CD']
    }
  },
  'Cybersecurity': {
    id: 'sg-cyber',
    name: 'Cybersecurity & Defense',
    description: 'Threat detection, network penetration testing, cryptography, and secure architectures',
    clusters: {
      'Core Security': ['Cybersecurity'],
      'Cloud Security': ['AWS Cloud', 'Docker'],
      'Scripting & Analysis': ['Python'],
      'Soft Skills': ['Communication']
    },
    relatedSkills: {
      'Cybersecurity': ['Python', 'Docker', 'AWS Cloud']
    }
  }
};

export const CAREER_PROFILES = {
  'Backend Software Engineer': {
    title: 'Backend Software Engineer',
    description: 'Builds robust, scalable APIs and data processing backends.',
    requiredSkills: [
      { name: 'Java', weight: 25, minScore: 75, critical: true },
      { name: 'Spring Boot', weight: 25, minScore: 70, critical: true },
      { name: 'REST APIs', weight: 20, minScore: 70, critical: false },
      { name: 'SQL', weight: 15, minScore: 65, critical: false },
      { name: 'Docker', weight: 15, minScore: 60, critical: false }
    ],
    recommendedInterventions: [
      'Spring Boot Microservices Practical Bootcamp',
      'Docker Containerization Masterclass',
      'High-Throughput Relational SQL Indexing Workshop'
    ]
  },
  'Fullstack Developer': {
    title: 'Fullstack Developer',
    description: 'Develops end-to-end web applications with modern frontend & API backends.',
    requiredSkills: [
      { name: 'React', weight: 25, minScore: 75, critical: true },
      { name: 'JavaScript', weight: 25, minScore: 80, critical: true },
      { name: 'Node.js', weight: 20, minScore: 70, critical: true },
      { name: 'MongoDB', weight: 15, minScore: 65, critical: false },
      { name: 'REST APIs', weight: 15, minScore: 70, critical: false }
    ],
    recommendedInterventions: [
      'React SPA Performance & State Architecture',
      'Fullstack MERN Live Capstone Project',
      'API Security & JWT Authentication Challenge'
    ]
  },
  'AI / ML Engineer': {
    title: 'AI / ML Engineer',
    description: 'Trains, evaluates, and deploys predictive and generative machine learning models.',
    requiredSkills: [
      { name: 'Python', weight: 30, minScore: 80, critical: true },
      { name: 'Machine Learning', weight: 30, minScore: 75, critical: true },
      { name: 'Data Analytics', weight: 20, minScore: 70, critical: false },
      { name: 'Problem Solving & DSA', weight: 20, minScore: 70, critical: false }
    ],
    recommendedInterventions: [
      'Deep Learning & PyTorch Hands-On Lab',
      'Kaggle Time-Series Anomaly Challenge',
      'Industry Research Paper Mentorship Program'
    ]
  },
  'DevOps & Cloud Engineer': {
    title: 'DevOps & Cloud Engineer',
    description: 'Automates deployments, cloud infrastructure, and monitoring pipelines.',
    requiredSkills: [
      { name: 'AWS Cloud', weight: 30, minScore: 75, critical: true },
      { name: 'Docker', weight: 25, minScore: 75, critical: true },
      { name: 'DevOps & CI/CD', weight: 25, minScore: 70, critical: true },
      { name: 'Python', weight: 20, minScore: 65, critical: false }
    ],
    recommendedInterventions: [
      'AWS Solutions Architect Associate Sandbox Lab',
      'GitHub Actions & Kubernetes CI/CD Pipeline Workshop',
      'Linux Shell & Infrastructure as Code Challenge'
    ]
  },
  'Data Analyst': {
    title: 'Data Analyst',
    description: 'Extracts strategic insights from complex datasets and designs executive dashboards.',
    requiredSkills: [
      { name: 'SQL', weight: 30, minScore: 80, critical: true },
      { name: 'Python', weight: 30, minScore: 75, critical: true },
      { name: 'Data Analytics', weight: 25, minScore: 75, critical: true },
      { name: 'Communication', weight: 15, minScore: 75, critical: false }
    ],
    recommendedInterventions: [
      'Advanced SQL Window Functions & BigQuery Lab',
      'PowerBI / Tableau Executive Storytelling Workshop',
      'Live Industry Customer Churn Analytics Project'
    ]
  },
  'Cybersecurity Specialist': {
    title: 'Cybersecurity Specialist',
    description: 'Secures networks, cloud environments, and audits codebases for zero-day vulnerabilities.',
    requiredSkills: [
      { name: 'Cybersecurity', weight: 40, minScore: 75, critical: true },
      { name: 'Python', weight: 25, minScore: 70, critical: true },
      { name: 'Docker', weight: 20, minScore: 65, critical: false },
      { name: 'Communication', weight: 15, minScore: 70, critical: false }
    ],
    recommendedInterventions: [
      'OWASP Top 10 Live Penetration Testing Lab',
      'Cloud Container Security & IAM Hardening Bootcamp',
      'Incident Response & Defense Forensics Workshop'
    ]
  }
};