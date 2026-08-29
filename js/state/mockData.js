export const MOCK_SKILLS = [
  { id: 'sk-java', name: 'Java', category: 'Backend Development', parent: 'sk-prog-fund', popularity: 92, industryDemand: 88, difficulty: 'Intermediate', tags: ['Backend', 'Enterprise', 'OOP'] },
  { id: 'sk-python', name: 'Python', category: 'Programming & AI', parent: 'sk-prog-fund', popularity: 98, industryDemand: 94, difficulty: 'Beginner', tags: ['AI/ML', 'Data', 'Backend', 'Scripting'] },
  { id: 'sk-javascript', name: 'JavaScript', category: 'Web Development', parent: 'sk-prog-fund', popularity: 96, industryDemand: 92, difficulty: 'Beginner', tags: ['Frontend', 'Backend', 'Fullstack'] },
  { id: 'sk-react', name: 'React', category: 'Frontend Development', parent: 'sk-javascript', popularity: 94, industryDemand: 90, difficulty: 'Intermediate', tags: ['Frontend', 'UI/UX', 'SPA'] },
  { id: 'sk-nodejs', name: 'Node.js', category: 'Backend Development', parent: 'sk-javascript', popularity: 89, industryDemand: 86, difficulty: 'Intermediate', tags: ['Backend', 'API', 'Runtime'] },
  { id: 'sk-sql', name: 'SQL', category: 'Database Systems', parent: 'sk-databases', popularity: 91, industryDemand: 89, difficulty: 'Beginner', tags: ['Database', 'RDBMS', 'Querying'] },
  { id: 'sk-mysql', name: 'MySQL', category: 'Database Systems', parent: 'sk-sql', popularity: 87, industryDemand: 82, difficulty: 'Intermediate', tags: ['Database', 'RDBMS'] },
  { id: 'sk-mongodb', name: 'MongoDB', category: 'Database Systems', parent: 'sk-databases', popularity: 84, industryDemand: 80, difficulty: 'Intermediate', tags: ['NoSQL', 'Document Store'] },
  { id: 'sk-springboot', name: 'Spring Boot', category: 'Backend Frameworks', parent: 'sk-java', popularity: 86, industryDemand: 89, difficulty: 'Advanced', tags: ['Backend', 'Microservices', 'Enterprise'] },
  { id: 'sk-docker', name: 'Docker', category: 'DevOps & Cloud', parent: 'sk-cloud', popularity: 93, industryDemand: 91, difficulty: 'Intermediate', tags: ['DevOps', 'Containers', 'Deployment'] },
  { id: 'sk-aws', name: 'AWS Cloud', category: 'DevOps & Cloud', parent: 'sk-cloud', popularity: 95, industryDemand: 96, difficulty: 'Advanced', tags: ['Cloud', 'Infrastructure', 'Serverless'] },
  { id: 'sk-cloud', name: 'Cloud Computing', category: 'DevOps & Cloud', parent: null, popularity: 94, industryDemand: 95, difficulty: 'Intermediate', tags: ['Architecture', 'Scale', 'SaaS'] },
  { id: 'sk-data-analytics', name: 'Data Analytics', category: 'Data Science', parent: 'sk-python', popularity: 90, industryDemand: 87, difficulty: 'Intermediate', tags: ['Analytics', 'BI', 'Visualization'] },
  { id: 'sk-ml', name: 'Machine Learning', category: 'AI & Data Science', parent: 'sk-python', popularity: 92, industryDemand: 93, difficulty: 'Advanced', tags: ['AI', 'Models', 'Scikit-Learn', 'Deep Learning'] },
  { id: 'sk-cybersecurity', name: 'Cybersecurity', category: 'Security & Networks', parent: null, popularity: 85, industryDemand: 91, difficulty: 'Advanced', tags: ['Security', 'PenTesting', 'Cryptography', 'Auditing'] },
  { id: 'sk-rest-api', name: 'REST APIs', category: 'Backend Development', parent: 'sk-backend', popularity: 92, industryDemand: 90, difficulty: 'Intermediate', tags: ['APIs', 'HTTP', 'Integration'] },
  { id: 'sk-devops', name: 'DevOps & CI/CD', category: 'DevOps & Cloud', parent: 'sk-cloud', popularity: 88, industryDemand: 89, difficulty: 'Advanced', tags: ['CI/CD', 'GitOps', 'Automation'] },
  { id: 'sk-comm', name: 'Communication', category: 'Soft Skills', parent: null, popularity: 95, industryDemand: 95, difficulty: 'Foundational', tags: ['Soft Skills', 'Presentation', 'Clarity'] },
  { id: 'sk-problem-solving', name: 'Problem Solving & DSA', category: 'Computer Science Core', parent: null, popularity: 97, industryDemand: 98, difficulty: 'Advanced', tags: ['Algorithms', 'Data Structures', 'Logic'] },
  { id: 'sk-teamwork', name: 'Agile & Teamwork', category: 'Soft Skills', parent: null, popularity: 90, industryDemand: 88, difficulty: 'Foundational', tags: ['Agile', 'Scrum', 'Collaboration'] }
];

export const MOCK_INSTITUTIONS = [
  {
    id: 'inst-1',
    name: 'National Institute of Technology Apex',
    code: 'NITA',
    location: 'Bangalore, Karnataka',
    tier: 'Tier 1',
    departments: ['Computer Science & Engineering', 'Information Technology', 'Electronics & Communication', 'Data Science'],
    totalStudents: 1450,
    averageReadiness: 74,
    placementReadiness: 81,
    internshipParticipation: 68,
    topStrengths: ['Java', 'Problem Solving & DSA', 'Python', 'Web Development'],
    weakAreas: ['Cloud Computing', 'Docker', 'Cybersecurity', 'DevOps & CI/CD'],
    deanName: 'Dr. Sunita Verma',
    deanEmail: 'dean.verma@nitapex.edu.in',
    avatar: '🏛️'
  },
  {
    id: 'inst-2',
    name: 'Metro Institute of Engineering & Technology',
    code: 'MIET',
    location: 'Hyderabad, Telangana',
    tier: 'Tier 2',
    departments: ['Computer Science', 'AI & Machine Learning', 'Electrical Engineering'],
    totalStudents: 980,
    averageReadiness: 66,
    placementReadiness: 72,
    internshipParticipation: 54,
    topStrengths: ['Python', 'Data Analytics', 'JavaScript', 'MySQL'],
    weakAreas: ['Spring Boot', 'DevOps & CI/CD', 'AWS Cloud', 'Docker'],
    deanName: 'Prof. K. R. Nambiar',
    deanEmail: 'k.nambiar@metroeng.edu.in',
    avatar: '🏫'
  },
  {
    id: 'inst-3',
    name: 'Global Academy of Technology & Research',
    code: 'GATR',
    location: 'Pune, Maharashtra',
    tier: 'Tier 1',
    departments: ['Computer Engineering', 'Cybersecurity', 'Software Systems'],
    totalStudents: 1120,
    averageReadiness: 76,
    placementReadiness: 84,
    internshipParticipation: 73,
    topStrengths: ['Cybersecurity', 'Python', 'Machine Learning', 'REST APIs'],
    weakAreas: ['Spring Boot', 'Microservices', 'Enterprise Java'],
    deanName: 'Dr. Meenakshi Joshi',
    deanEmail: 'm.joshi@gatr.ac.in',
    avatar: '🎓'
  },
  {
    id: 'inst-4',
    name: 'St. Jude Institute of Technology',
    code: 'SJIT',
    location: 'Chennai, Tamil Nadu',
    tier: 'Tier 2',
    departments: ['Information Science', 'Computer Applications', 'ECE'],
    totalStudents: 820,
    averageReadiness: 61,
    placementReadiness: 67,
    internshipParticipation: 46,
    topStrengths: ['JavaScript', 'React', 'Communication', 'MySQL'],
    weakAreas: ['Cloud Computing', 'Machine Learning', 'Docker', 'AWS Cloud'],
    deanName: 'Dr. Anthony Das',
    deanEmail: 'a.das@sjit.edu.in',
    avatar: '🏛️'
  },
  {
    id: 'inst-5',
    name: 'Premier Science & Engineering University',
    code: 'PSEU',
    location: 'Delhi NCR',
    tier: 'Tier 1',
    departments: ['Computer Science', 'Data Analytics', 'Robotics & Automation'],
    totalStudents: 1600,
    averageReadiness: 79,
    placementReadiness: 86,
    internshipParticipation: 78,
    topStrengths: ['Machine Learning', 'Data Analytics', 'Python', 'Problem Solving & DSA'],
    weakAreas: ['DevOps & CI/CD', 'Enterprise Architecture', 'Cybersecurity'],
    deanName: 'Prof. Harish Chandra',
    deanEmail: 'h.chandra@pseu.edu.in',
    avatar: '🏢'
  }
];

export const MOCK_INDUSTRIES = [
  {
    id: 'ind-1',
    name: 'TechCorp Cloud & AI Systems',
    domain: 'Enterprise Cloud & AI Solutions',
    location: 'Bangalore / Remote',
    recruiterName: 'Priya Nair',
    recruiterRole: 'Head of University Relations & Talent',
    recruiterEmail: 'priya.nair@techcorp.io',
    verifiedPartner: true,
    activePostings: 5,
    logo: '⚡',
    hiresThisYear: 42,
    collaborationsCount: 8,
    description: 'Leading provider of hyperscale cloud orchestration and intelligent enterprise software solutions across APAC and North America.'
  },
  {
    id: 'ind-2',
    name: 'CloudScale Networks Inc.',
    domain: 'Cloud Infrastructure & SRE',
    location: 'Hyderabad, India',
    recruiterName: 'Vikramaditya Rao',
    recruiterRole: 'Director of Engineering Talent',
    recruiterEmail: 'v.rao@cloudscale.net',
    verifiedPartner: true,
    activePostings: 4,
    logo: '☁️',
    hiresThisYear: 31,
    collaborationsCount: 6,
    description: 'Specialists in multi-cloud mesh architectures, microservices automation, and modern infrastructure platforms.'
  },
  {
    id: 'ind-3',
    name: 'CyberShield Global Defense',
    domain: 'Cybersecurity & Threat Intelligence',
    location: 'Pune / Mumbai',
    recruiterName: 'Ananya Deshmukh',
    recruiterRole: 'Security Talent Lead',
    recruiterEmail: 'ananya.d@cybershield.org',
    verifiedPartner: true,
    activePostings: 3,
    logo: '🛡️',
    hiresThisYear: 19,
    collaborationsCount: 4,
    description: 'Defending financial infrastructure and critical government systems using proactive AI threat detection.'
  },
  {
    id: 'ind-4',
    name: 'FinTech Pulse Matrix',
    domain: 'Algorithmic Trading & FinTech',
    location: 'Mumbai / Bangalore',
    recruiterName: 'Kunal Singhania',
    recruiterRole: 'VP Human Capital',
    recruiterEmail: 'kunal.s@fintechpulse.com',
    verifiedPartner: true,
    activePostings: 4,
    logo: '📈',
    hiresThisYear: 27,
    collaborationsCount: 5,
    description: 'High-frequency transaction infrastructure, payment gateways, and fraud prevention engines.'
  },
  {
    id: 'ind-5',
    name: 'BioHealth Intelligence Labs',
    domain: 'Healthcare AI & Bioinformatics',
    location: 'Chennai, India',
    recruiterName: 'Dr. Shalini Raman',
    recruiterRole: 'Chief Innovation Officer',
    recruiterEmail: 'shalini@biohealthai.org',
    verifiedPartner: true,
    activePostings: 2,
    logo: '🧬',
    hiresThisYear: 14,
    collaborationsCount: 7,
    description: 'Pioneering diagnostic AI models and predictive clinical analytics in partnership with medical research centers.'
  },
  {
    id: 'ind-6',
    name: 'NextGen Robotics & IoT Labs',
    domain: 'Industrial Automation & IoT',
    location: 'Bangalore, India',
    recruiterName: 'Rohan Banerjee',
    recruiterRole: 'Talent Acquisition Manager',
    recruiterEmail: 'rohan.b@nextgenrobotics.in',
    verifiedPartner: true,
    activePostings: 3,
    logo: '🤖',
    hiresThisYear: 16,
    collaborationsCount: 6,
    description: 'Building autonomous warehouse robotics and IoT edge monitoring sensors for heavy industries.'
  },
  {
    id: 'ind-7',
    name: 'Cognitive Data Analytics Group',
    domain: 'Big Data & Business Intelligence',
    location: 'Gurugram, Delhi NCR',
    recruiterName: 'Neha Kapoor',
    recruiterRole: 'Campus Lead',
    recruiterEmail: 'neha.k@cognitivedata.com',
    verifiedPartner: true,
    activePostings: 3,
    logo: '📊',
    hiresThisYear: 35,
    collaborationsCount: 9,
    description: 'Transforming consumer data pipelines for Fortune 500 retail and telecom giants.'
  },
  {
    id: 'ind-8',
    name: 'Apex Web & Mobile Studio',
    domain: 'Fullstack & SaaS Product Engineering',
    location: 'Bangalore / Kochi',
    recruiterName: 'Arjun Menon',
    recruiterRole: 'Technical Recruiter',
    recruiterEmail: 'arjun@apexstudio.dev',
    verifiedPartner: true,
    activePostings: 5,
    logo: '💻',
    hiresThisYear: 40,
    collaborationsCount: 11,
    description: 'High-growth SaaS applications built on modern React, Node.js, and cloud serverless ecosystems.'
  },
  {
    id: 'ind-9',
    name: 'OmniSecure Networks',
    domain: 'Network Systems & Cloud DevOps',
    location: 'Hyderabad, India',
    recruiterName: 'Farhan Siddiqui',
    recruiterRole: 'Engineering Manager - University Pipeline',
    recruiterEmail: 'farhan@omnisecure.io',
    verifiedPartner: true,
    activePostings: 3,
    logo: '🌐',
    hiresThisYear: 22,
    collaborationsCount: 5,
    description: 'Zero-trust enterprise networking, VPN edge nodes, and cloud container orchestration.'
  },
  {
    id: 'ind-10',
    name: 'Solaris Smart Grid Solutions',
    domain: 'Renewable Energy & CleanTech AI',
    location: 'Pune / Ahmedabad',
    recruiterName: 'Deepak Patel',
    recruiterRole: 'HR Director',
    recruiterEmail: 'deepak.p@solarisgrid.com',
    verifiedPartner: true,
    activePostings: 2,
    logo: '☀️',
    hiresThisYear: 12,
    collaborationsCount: 4,
    description: 'AI-driven load forecasting and anomaly detection for decentralized renewable micro-grids.'
  }
];

export const MOCK_FACULTY = [
  {
    id: 'fac-1',
    name: 'Dr. Rajesh Kumar',
    institutionId: 'inst-1',
    institutionName: 'National Institute of Technology Apex',
    department: 'Computer Science & Engineering',
    designation: 'Professor & Dean of Research',
    email: 'rajesh.kumar@nitapex.edu.in',
    avatar: '👨‍🏫',
    expertise: ['Machine Learning', 'Python', 'Data Mining', 'Deep Learning'],
    researchAreas: ['Predictive Healthcare Diagnostics', 'Anomaly Detection in Sensor Streams'],
    industryExperienceYears: 6,
    academicExperienceYears: 16,
    publicationsCount: 38,
    patentsCount: 4,
    consultancyCount: 9,
    fdpCompleted: 14,
    availableFor: ['Industry Consultancy', 'Research Collaboration', 'FDP Trainer', 'Guest Lecture', 'Live Project Mentorship'],
    currentConsultancies: ['TechCorp AI - Clinical Time-series Anomaly Engine'],
    matchBio: 'Specializes in high-accuracy predictive ML models and streaming time-series anomaly detection for mission-critical industrial setups.'
  },
  {
    id: 'fac-2',
    name: 'Dr. Anita Subramanian',
    institutionId: 'inst-1',
    institutionName: 'National Institute of Technology Apex',
    department: 'Computer Science & Engineering',
    designation: 'Associate Professor',
    email: 'anita.s@nitapex.edu.in',
    avatar: '👩‍🏫',
    expertise: ['Cloud Computing', 'AWS Cloud', 'Docker', 'Microservices Architecture'],
    researchAreas: ['Serverless Edge Computing', 'Distributed Consensus in Cloud Meshes'],
    industryExperienceYears: 8,
    academicExperienceYears: 11,
    publicationsCount: 22,
    patentsCount: 2,
    consultancyCount: 6,
    fdpCompleted: 11,
    availableFor: ['Industry Consultancy', 'FDP Trainer', 'Live Project Mentorship', 'Industrial Training'],
    currentConsultancies: ['CloudScale Networks - Serverless Cold-Start Optimization'],
    matchBio: 'Former Principal Cloud Architect turned researcher with deep practical expertise in Kubernetes, Docker container security, and AWS scaling.'
  },
  {
    id: 'fac-3',
    name: 'Dr. Sanjay Bhattacharya',
    institutionId: 'inst-3',
    institutionName: 'Global Academy of Technology & Research',
    department: 'Cybersecurity',
    designation: 'Head of Cybersecurity Lab',
    email: 's.bhattacharya@gatr.ac.in',
    avatar: '👨‍💼',
    expertise: ['Cybersecurity', 'Cryptography', 'Network Penetration Testing', 'Cloud Security'],
    researchAreas: ['Post-Quantum Cryptographic Protocols', 'Zero-Trust SCADA Infrastructure Defense'],
    industryExperienceYears: 7,
    academicExperienceYears: 14,
    publicationsCount: 29,
    patentsCount: 3,
    consultancyCount: 12,
    fdpCompleted: 15,
    availableFor: ['Industry Consultancy', 'Research Collaboration', 'Security Audits', 'Guest Lecture'],
    currentConsultancies: ['CyberShield Global - Zero-Trust Protocol Verification'],
    matchBio: 'Certified Ethical Hacker and Cryptography researcher consulted by banking and defense consortiums for vulnerability assessments.'
  },
  {
    id: 'fac-4',
    name: 'Prof. Ramesh Balakrishnan',
    institutionId: 'inst-2',
    institutionName: 'Metro Institute of Engineering & Technology',
    department: 'AI & Machine Learning',
    designation: 'Professor',
    email: 'ramesh.b@metroeng.edu.in',
    avatar: '👨‍🔬',
    expertise: ['Python', 'Data Analytics', 'Computer Vision', 'IoT Systems'],
    researchAreas: ['Smart Grid Anomaly Detection', 'Edge AI for Agricultural Automation'],
    industryExperienceYears: 4,
    academicExperienceYears: 13,
    publicationsCount: 19,
    patentsCount: 2,
    consultancyCount: 5,
    fdpCompleted: 9,
    availableFor: ['Research Collaboration', 'Live Project Mentorship', 'FDP Trainer'],
    currentConsultancies: ['Solaris Smart Grid - Solar Inverter Degradation Prediction'],
    matchBio: 'Focuses on lightweight edge neural networks deployed on microcontrollers and IoT energy telemetry devices.'
  },
  {
    id: 'fac-5',
    name: 'Dr. Kavita Namboodiri',
    institutionId: 'inst-4',
    institutionName: 'St. Jude Institute of Technology',
    department: 'Information Science',
    designation: 'Associate Professor',
    email: 'kavita.n@sjit.edu.in',
    avatar: '👩‍🏫',
    expertise: ['Java', 'Spring Boot', 'Database Systems', 'Software Engineering'],
    researchAreas: ['High-Throughput Relational Storage', 'Automated Code Verification'],
    industryExperienceYears: 5,
    academicExperienceYears: 10,
    publicationsCount: 15,
    patentsCount: 1,
    consultancyCount: 4,
    fdpCompleted: 8,
    availableFor: ['FDP Trainer', 'Faculty Internship', 'Student Mentorship'],
    currentConsultancies: ['Apex Web Studio - Microservices Refactoring'],
    matchBio: 'Expert in enterprise Java systems, Spring Boot microservice architectures, and database query optimization.'
  },
  {
    id: 'fac-6',
    name: 'Dr. Pradeep Sen',
    institutionId: 'inst-5',
    institutionName: 'Premier Science & Engineering University',
    department: 'Robotics & Automation',
    designation: 'Professor',
    email: 'pradeep.sen@pseu.edu.in',
    avatar: '👨‍🏫',
    expertise: ['Robotics', 'IoT', 'Python', 'Embedded Systems'],
    researchAreas: ['Autonomous Drone Swarms', 'Industrial Robotic Arm Path Planning'],
    industryExperienceYears: 9,
    academicExperienceYears: 15,
    publicationsCount: 34,
    patentsCount: 5,
    consultancyCount: 8,
    fdpCompleted: 12,
    availableFor: ['Industry Consultancy', 'Research Collaboration', 'Live Projects'],
    currentConsultancies: ['NextGen Robotics - Multi-Agent Collision Avoidance'],
    matchBio: 'Experienced robotics researcher with multiple patents in automated AGVs and sensor fusion algorithms.'
  },
  {
    id: 'fac-7',
    name: 'Prof. Vandana Kulkarni',
    institutionId: 'inst-3',
    institutionName: 'Global Academy of Technology & Research',
    department: 'Software Systems',
    designation: 'Assistant Professor (Senior Scale)',
    email: 'vandana.k@gatr.ac.in',
    avatar: '👩‍💻',
    expertise: ['React', 'JavaScript', 'Node.js', 'UI/UX Architecture'],
    researchAreas: ['Accessible Web Design', 'High-Performance Progressive Web Apps'],
    industryExperienceYears: 6,
    academicExperienceYears: 7,
    publicationsCount: 11,
    patentsCount: 1,
    consultancyCount: 5,
    fdpCompleted: 7,
    availableFor: ['FDP Trainer', 'Live Project Mentorship', 'Consultancy'],
    currentConsultancies: ['FinTech Pulse - Accessible Web Trading Dashboard'],
    matchBio: 'Passionate full-stack educator bridging front-end performance benchmarks with modern reactive UI paradigms.'
  },
  {
    id: 'fac-8',
    name: 'Dr. Manjunath Hegde',
    institutionId: 'inst-1',
    institutionName: 'National Institute of Technology Apex',
    department: 'Information Technology',
    designation: 'Professor',
    email: 'm.hegde@nitapex.edu.in',
    avatar: '👨‍🏫',
    expertise: ['DevOps & CI/CD', 'Cloud Computing', 'Docker', 'Linux Systems'],
    researchAreas: ['Autonomous Cloud Healing', 'Chaos Engineering in Distributed Systems'],
    industryExperienceYears: 10,
    academicExperienceYears: 12,
    publicationsCount: 26,
    patentsCount: 3,
    consultancyCount: 11,
    fdpCompleted: 16,
    availableFor: ['Industrial Training', 'Industry Consultancy', 'Research Collaboration'],
    currentConsultancies: ['OmniSecure Networks - Continuous Resilience Framework'],
    matchBio: 'Leader in chaos engineering and site reliability architectures with extensive industry consulting credentials.'
  },
  {
    id: 'fac-9',
    name: 'Dr. Pooja Mathur',
    institutionId: 'inst-5',
    institutionName: 'Premier Science & Engineering University',
    department: 'Data Analytics',
    designation: 'Associate Professor',
    email: 'pooja.mathur@pseu.edu.in',
    avatar: '👩‍🔬',
    expertise: ['Data Analytics', 'SQL', 'Python', 'Business Intelligence'],
    researchAreas: ['Natural Language Processing for Financial Disclosures', 'Supply Chain Analytics'],
    industryExperienceYears: 4,
    academicExperienceYears: 9,
    publicationsCount: 18,
    patentsCount: 1,
    consultancyCount: 6,
    fdpCompleted: 10,
    availableFor: ['Research Collaboration', 'Guest Lecture', 'Live Project Mentorship'],
    currentConsultancies: ['Cognitive Data Group - NLP Sentiment Scanner'],
    matchBio: 'Researcher in predictive consumer analytics, big data warehouse modeling, and automated business KPI generation.'
  },
  {
    id: 'fac-10',
    name: 'Prof. Tapan Ganguly',
    institutionId: 'inst-2',
    institutionName: 'Metro Institute of Engineering & Technology',
    department: 'Computer Science',
    designation: 'Professor',
    email: 'tapan.g@metroeng.edu.in',
    avatar: '👨‍💼',
    expertise: ['Problem Solving & DSA', 'Java', 'Algorithm Optimization', 'System Design'],
    researchAreas: ['Graph Neural Networks', 'Parallel Processing Architectures'],
    industryExperienceYears: 6,
    academicExperienceYears: 18,
    publicationsCount: 31,
    patentsCount: 2,
    consultancyCount: 7,
    fdpCompleted: 13,
    availableFor: ['Guest Lecture', 'FDP Trainer', 'Expertise Matching'],
    currentConsultancies: ['FinTech Pulse - Ultra-low Latency Matching Engine'],
    matchBio: 'Pioneered collegiate competitive programming and high-performance graph processing libraries.'
  }
];

export const MOCK_OPPORTUNITIES = [
  {
    id: 'opp-1',
    type: 'Internship',
    title: 'Cloud Backend & Microservices Intern',
    companyId: 'ind-1',
    companyName: 'TechCorp Cloud & AI Systems',
    companyLogo: '⚡',
    location: 'Bangalore / Hybrid',
    stipend: '₹45,000 / month',
    duration: '6 Months',
    careerTrack: 'Backend Software Engineer',
    requiredSkills: [
      { id: 'sk-java', name: 'Java', weight: 25, minScore: 75 },
      { id: 'sk-springboot', name: 'Spring Boot', weight: 25, minScore: 70 },
      { id: 'sk-rest-api', name: 'REST APIs', weight: 20, minScore: 70 },
      { id: 'sk-docker', name: 'Docker', weight: 15, minScore: 60 },
      { id: 'sk-sql', name: 'SQL', weight: 15, minScore: 65 }
    ],
    eligibility: { minCGPA: 7.5, graduationYear: [2026, 2027], departments: ['CSE', 'IT', 'ECE'] },
    openings: 8,
    applicantsCount: 64,
    description: 'Work alongside senior cloud engineers to design, build, and deploy production microservices serving over 10M API requests daily.'
  },
  {
    id: 'opp-2',
    type: 'Internship',
    title: 'Fullstack React & Node.js Developer Intern',
    companyId: 'ind-8',
    companyName: 'Apex Web & Mobile Studio',
    companyLogo: '💻',
    location: 'Bangalore / Remote',
    stipend: '₹35,000 / month',
    duration: '4 Months',
    careerTrack: 'Fullstack Developer',
    requiredSkills: [
      { id: 'sk-react', name: 'React', weight: 30, minScore: 75 },
      { id: 'sk-javascript', name: 'JavaScript', weight: 25, minScore: 80 },
      { id: 'sk-nodejs', name: 'Node.js', weight: 25, minScore: 70 },
      { id: 'sk-mongodb', name: 'MongoDB', weight: 20, minScore: 65 }
    ],
    eligibility: { minCGPA: 7.0, graduationYear: [2026, 2027], departments: ['Any'] },
    openings: 12,
    applicantsCount: 92,
    description: 'Build fast, responsive user interfaces and scalable Node.js API endpoints for next-generation B2B SaaS web applications.'
  },
  {
    id: 'opp-3',
    type: 'Internship',
    title: 'AI / Machine Learning Engineering Intern',
    companyId: 'ind-5',
    companyName: 'BioHealth Intelligence Labs',
    companyLogo: '🧬',
    location: 'Chennai / Hybrid',
    stipend: '₹50,000 / month',
    duration: '6 Months',
    careerTrack: 'AI / ML Engineer',
    requiredSkills: [
      { id: 'sk-python', name: 'Python', weight: 30, minScore: 80 },
      { id: 'sk-ml', name: 'Machine Learning', weight: 30, minScore: 75 },
      { id: 'sk-data-analytics', name: 'Data Analytics', weight: 25, minScore: 70 },
      { id: 'sk-problem-solving', name: 'Problem Solving & DSA', weight: 15, minScore: 70 }
    ],
    eligibility: { minCGPA: 8.0, graduationYear: [2026, 2027], departments: ['CSE', 'Data Science', 'AI'] },
    openings: 5,
    applicantsCount: 78,
    description: 'Train, evaluate, and benchmark convolutional neural networks and transformer models on biomedical image and telemetry datasets.'
  },
  {
    id: 'opp-4',
    type: 'Job',
    title: 'Associate Cloud DevOps Engineer',
    companyId: 'ind-2',
    companyName: 'CloudScale Networks Inc.',
    companyLogo: '☁️',
    location: 'Hyderabad, India',
    stipend: '₹14 - 18 LPA',
    duration: 'Full-time',
    careerTrack: 'DevOps & Cloud Engineer',
    requiredSkills: [
      { id: 'sk-aws', name: 'AWS Cloud', weight: 30, minScore: 75 },
      { id: 'sk-docker', name: 'Docker', weight: 25, minScore: 75 },
      { id: 'sk-devops', name: 'DevOps & CI/CD', weight: 25, minScore: 70 },
      { id: 'sk-python', name: 'Python', weight: 20, minScore: 65 }
    ],
    eligibility: { minCGPA: 7.5, graduationYear: [2025, 2026], departments: ['CSE', 'IT', 'ECE'] },
    openings: 6,
    applicantsCount: 45,
    description: 'Manage automated deployment pipelines, infrastructure as code, and site reliability telemetry across AWS and hybrid clusters.'
  },
  {
    id: 'opp-5',
    type: 'Internship',
    title: 'Junior Cybersecurity Analyst Intern',
    companyId: 'ind-3',
    companyName: 'CyberShield Global Defense',
    companyLogo: '🛡️',
    location: 'Pune / Remote',
    stipend: '₹40,000 / month',
    duration: '6 Months',
    careerTrack: 'Cybersecurity Specialist',
    requiredSkills: [
      { id: 'sk-cybersecurity', name: 'Cybersecurity', weight: 40, minScore: 75 },
      { id: 'sk-python', name: 'Python', weight: 25, minScore: 70 },
      { id: 'sk-docker', name: 'Docker', weight: 20, minScore: 60 },
      { id: 'sk-comm', name: 'Communication', weight: 15, minScore: 70 }
    ],
    eligibility: { minCGPA: 7.5, graduationYear: [2026, 2027], departments: ['CSE', 'Cybersecurity', 'IT'] },
    openings: 4,
    applicantsCount: 38,
    description: 'Perform penetration testing, audit containerized configurations, analyze network intrusion logs, and write defense incident reports.'
  },
  {
    id: 'opp-6',
    type: 'Job',
    title: 'Data Analyst & BI Specialist',
    companyId: 'ind-7',
    companyName: 'Cognitive Data Analytics Group',
    companyLogo: '📊',
    location: 'Gurugram / Hybrid',
    stipend: '₹10 - 13 LPA',
    duration: 'Full-time',
    careerTrack: 'Data Analyst',
    requiredSkills: [
      { id: 'sk-sql', name: 'SQL', weight: 30, minScore: 80 },
      { id: 'sk-python', name: 'Python', weight: 30, minScore: 75 },
      { id: 'sk-data-analytics', name: 'Data Analytics', weight: 25, minScore: 75 },
      { id: 'sk-comm', name: 'Communication', weight: 15, minScore: 75 }
    ],
    eligibility: { minCGPA: 7.0, graduationYear: [2025, 2026], departments: ['Any'] },
    openings: 10,
    applicantsCount: 110,
    description: 'Extract actionable intelligence from petabyte-scale data lakes, author executive dashboards, and automate ETL data workflows.'
  },
  {
    id: 'opp-7',
    type: 'Internship',
    title: 'FinTech Backend Systems Intern',
    companyId: 'ind-4',
    companyName: 'FinTech Pulse Matrix',
    companyLogo: '📈',
    location: 'Mumbai / Bangalore',
    stipend: '₹55,000 / month',
    duration: '6 Months',
    careerTrack: 'Backend Software Engineer',
    requiredSkills: [
      { id: 'sk-java', name: 'Java', weight: 30, minScore: 80 },
      { id: 'sk-springboot', name: 'Spring Boot', weight: 25, minScore: 75 },
      { id: 'sk-mysql', name: 'MySQL', weight: 25, minScore: 75 },
      { id: 'sk-problem-solving', name: 'Problem Solving & DSA', weight: 20, minScore: 80 }
    ],
    eligibility: { minCGPA: 8.0, graduationYear: [2026, 2027], departments: ['CSE', 'IT'] },
    openings: 5,
    applicantsCount: 88,
    description: 'Architect ultra-reliable, transaction-safe backend payment microservices with sub-50ms latency SLAs.'
  },
  {
    id: 'opp-8',
    type: 'Job',
    title: 'Fullstack Software Engineer',
    companyId: 'ind-1',
    companyName: 'TechCorp Cloud & AI Systems',
    companyLogo: '⚡',
    location: 'Bangalore, India',
    stipend: '₹16 - 22 LPA',
    duration: 'Full-time',
    careerTrack: 'Fullstack Developer',
    requiredSkills: [
      { id: 'sk-react', name: 'React', weight: 25, minScore: 80 },
      { id: 'sk-java', name: 'Java', weight: 25, minScore: 75 },
      { id: 'sk-springboot', name: 'Spring Boot', weight: 20, minScore: 70 },
      { id: 'sk-sql', name: 'SQL', weight: 15, minScore: 70 },
      { id: 'sk-docker', name: 'Docker', weight: 15, minScore: 65 }
    ],
    eligibility: { minCGPA: 7.8, graduationYear: [2025, 2026], departments: ['CSE', 'IT', 'ECE'] },
    openings: 14,
    applicantsCount: 142,
    description: 'Deliver end-to-end features spanning enterprise React SPAs down to resilient Java Spring microservices in Kubernetes.'
  },
  {
    id: 'opp-9',
    type: 'Internship',
    title: 'IoT & Robotics Firmware Intern',
    companyId: 'ind-6',
    companyName: 'NextGen Robotics & IoT Labs',
    companyLogo: '🤖',
    location: 'Bangalore, India',
    stipend: '₹38,000 / month',
    duration: '5 Months',
    careerTrack: 'IoT & Embedded Engineer',
    requiredSkills: [
      { id: 'sk-python', name: 'Python', weight: 35, minScore: 75 },
      { id: 'sk-problem-solving', name: 'Problem Solving & DSA', weight: 30, minScore: 70 },
      { id: 'sk-docker', name: 'Docker', weight: 20, minScore: 60 },
      { id: 'sk-teamwork', name: 'Agile & Teamwork', weight: 15, minScore: 70 }
    ],
    eligibility: { minCGPA: 7.2, graduationYear: [2026, 2027], departments: ['ECE', 'Robotics', 'CSE'] },
    openings: 4,
    applicantsCount: 32,
    description: 'Interface sensors, write real-time telemetry routines, and deploy Dockerized robotic controller modules.'
  },
  {
    id: 'opp-10',
    type: 'Job',
    title: 'CleanTech Energy Analytics Specialist',
    companyId: 'ind-10',
    companyName: 'Solaris Smart Grid Solutions',
    companyLogo: '☀️',
    location: 'Pune / Remote',
    stipend: '₹12 - 15 LPA',
    duration: 'Full-time',
    careerTrack: 'Data Analyst',
    requiredSkills: [
      { id: 'sk-python', name: 'Python', weight: 30, minScore: 75 },
      { id: 'sk-data-analytics', name: 'Data Analytics', weight: 30, minScore: 75 },
      { id: 'sk-ml', name: 'Machine Learning', weight: 25, minScore: 70 },
      { id: 'sk-sql', name: 'SQL', weight: 15, minScore: 70 }
    ],
    eligibility: { minCGPA: 7.0, graduationYear: [2025, 2026], departments: ['Any'] },
    openings: 3,
    applicantsCount: 29,
    description: 'Build predictive solar generation and grid demand forecasting engines using historical and meteorological time-series.'
  }
];

export const MOCK_CHALLENGES = [
  {
    id: 'chal-1',
    title: 'Predictive Maintenance Anomaly Engine for Solar Micro-Grids',
    industryId: 'ind-10',
    industryName: 'Solaris Smart Grid Solutions',
    industryLogo: '☀️',
    domain: 'CleanTech & IoT AI',
    difficulty: 'Hard',
    duration: '4 Weeks',
    reward: '₹1,00,000 Cash Grant + Direct Fast-Track Internship Interviews',
    deliverables: ['Time-series anomaly detector model (F1 > 0.88)', 'Interactive telemetry dashboard', 'Verified Python Docker container'],
    requiredSkills: ['Python', 'Machine Learning', 'Data Analytics', 'Docker'],
    matchedFaculty: ['Dr. Rajesh Kumar (92%)', 'Prof. Ramesh Balakrishnan (89%)'],
    submissionsCount: 16,
    status: 'Active',
    description: 'Solar inverters in decentralized solar grids suffer unexpected failure due to thermal stress and harmonic distortion. Design an edge-compatible anomaly detection engine capable of signaling faults 48 hours in advance.'
  },
  {
    id: 'chal-2',
    title: 'Zero-Trust Cloud Microservices Security Audit Framework',
    industryId: 'ind-3',
    industryName: 'CyberShield Global Defense',
    industryLogo: '🛡️',
    domain: 'Cybersecurity & Cloud',
    difficulty: 'Advanced',
    duration: '6 Weeks',
    reward: '₹1,50,000 Research Grant + National Defense Innovation Badge',
    deliverables: ['Automated RBAC configuration scanner', 'Open-source compliance verification report', 'Dockerized test harness'],
    requiredSkills: ['Cybersecurity', 'Docker', 'AWS Cloud', 'Python'],
    matchedFaculty: ['Dr. Sanjay Bhattacharya (94%)', 'Dr. Anita Subramanian (86%)'],
    submissionsCount: 11,
    status: 'Active',
    description: 'Build an automated vulnerability and policy scanner that analyzes Kubernetes manifests and AWS IAM policies to detect privilege escalations and unauthenticated sidecar proxies.'
  },
  {
    id: 'chal-3',
    title: 'High-Throughput Real-Time Algorithmic Fraud Detection Gateway',
    industryId: 'ind-4',
    industryName: 'FinTech Pulse Matrix',
    industryLogo: '📈',
    domain: 'FinTech & Distributed Systems',
    difficulty: 'Hard',
    duration: '5 Weeks',
    reward: '₹1,25,000 Grant + PPI for Fullstack Engineering Roles',
    deliverables: ['Spring Boot / Java transaction pipeline with Redis cache', 'Rule engine simulation test suite', 'Latency benchmark report (<30ms at 10k TPS)'],
    requiredSkills: ['Java', 'Spring Boot', 'SQL', 'Problem Solving & DSA'],
    matchedFaculty: ['Prof. Tapan Ganguly (91%)', 'Dr. Kavita Namboodiri (88%)'],
    submissionsCount: 22,
    status: 'Active',
    description: 'Architect a fraud evaluation microservice capable of evaluating incoming payment payloads against multi-condition fraud vectors with deterministic latency under heavy concurrent loads.'
  },
  {
    id: 'chal-4',
    title: 'Autonomous Mobile Robot Fleet Obstacle Avoidance Simulation',
    industryId: 'ind-6',
    industryName: 'NextGen Robotics & IoT Labs',
    industryLogo: '🤖',
    domain: 'Robotics & Industrial Automation',
    difficulty: 'Medium',
    duration: '3 Weeks',
    reward: '₹75,000 Hardware Voucher + Robotics Lab Sponsorship',
    deliverables: ['Python 3D simulation script', 'A* / DWA pathfinder algorithm implementation', 'Video demonstration of 5-robot multi-agent coordination'],
    requiredSkills: ['Python', 'Problem Solving & DSA', 'Agile & Teamwork'],
    matchedFaculty: ['Dr. Pradeep Sen (95%)', 'Prof. Ramesh Balakrishnan (82%)'],
    submissionsCount: 19,
    status: 'Active',
    description: 'Design a decentralized path planning algorithm for a fleet of automated guided vehicles navigating dynamic obstacles in an automated fulfillment warehouse.'
  },
  {
    id: 'chal-5',
    title: 'Healthcare Clinical Note NLP Entity & Sentiment Extractor',
    industryId: 'ind-5',
    industryName: 'BioHealth Intelligence Labs',
    industryLogo: '🧬',
    domain: 'Healthcare AI & NLP',
    difficulty: 'Medium',
    duration: '4 Weeks',
    reward: '₹90,000 Fellowship + Co-authorship in Research Paper',
    deliverables: ['Pre-trained Bio-NLP pipeline', 'Streamlit / React web demonstration UI', 'Accuracy validation on synthetic clinical notes'],
    requiredSkills: ['Python', 'Data Analytics', 'Machine Learning', 'React'],
    matchedFaculty: ['Dr. Rajesh Kumar (90%)', 'Dr. Pooja Mathur (87%)'],
    submissionsCount: 14,
    status: 'Active',
    description: 'Extract clinical entities (symptoms, medication, dosage, urgency) from unstructured doctor notes while preserving strict patient data de-identification standards.'
  }
];

function generateMockStudents() {
  const firstNames = ['Aarav', 'Diya', 'Rohan', 'Ananya', 'Vikram', 'Isha', 'Aditya', 'Meera', 'Kabir', 'Sneha',
    'Rahul', 'Tanvi', 'Siddharth', 'Pooja', 'Harsh', 'Riya', 'Karthik', 'Nisha', 'Arnav', 'Simran',
    'Dev', 'Avani', 'Nikhil', 'Shreya', 'Gaurav', 'Anika', 'Varun', 'Kavya', 'Yash', 'Priyanka',
    'Akash', 'Shruti', 'Manish', 'Neha', 'Pranav', 'Payal', 'Tushar', 'Swati', 'Suraj', 'Alisha',
    'Deepak', 'Bhavna', 'Rajat', 'Divya', 'Sameer', 'Monika', 'Abhishek', 'Ritika', 'Sachin', 'Sonali'];

  const lastNames = ['Sharma', 'Verma', 'Patel', 'Reddy', 'Iyer', 'Gupta', 'Singh', 'Nair', 'Deshmukh', 'Joshi',
    'Kulkarni', 'Bhatt', 'Rao', 'Choudhury', 'Sen', 'Banerjee', 'Das', 'Mishra', 'Pandey', 'Saxena'];

  const careers = [
    'Backend Software Engineer',
    'Fullstack Developer',
    'AI / ML Engineer',
    'DevOps & Cloud Engineer',
    'Data Analyst',
    'Cybersecurity Specialist'
  ];

  const students = [];

  students.push({
    id: 'stu-1',
    name: 'Aarav Sharma',
    avatar: '👨‍💻',
    email: 'aarav.sharma@nitapex.edu.in',
    phone: '+91 98765 43210',
    institutionId: 'inst-1',
    institutionName: 'National Institute of Technology Apex',
    department: 'Computer Science & Engineering',
    year: '3rd Year (Class of 2026)',
    cgpa: 8.7,
    careerGoal: 'Backend Software Engineer',
    overallReadiness: 68,
    skillScores: {
      'Java': { theory: 90, practical: 85, project: 80, mentor: 80, internship: 70, industry: 75, total: 82, confidence: 'HIGH' },
      'SQL': { theory: 85, practical: 80, project: 75, mentor: 70, internship: 65, industry: 70, total: 78, confidence: 'HIGH' },
      'REST APIs': { theory: 80, practical: 75, project: 70, mentor: 65, internship: 60, industry: 65, total: 72, confidence: 'HIGH' },
      'Spring Boot': { theory: 60, practical: 35, project: 25, mentor: 20, internship: 15, industry: 10, total: 35, confidence: 'MEDIUM' },
      'Docker': { theory: 50, practical: 20, project: 15, mentor: 10, internship: 0, industry: 0, total: 20, confidence: 'LOW' },
      'Communication': { theory: 85, practical: 80, project: 80, mentor: 85, internship: 80, industry: 80, total: 82, confidence: 'HIGH' },
      'Problem Solving & DSA': { theory: 88, practical: 82, project: 75, mentor: 80, internship: 70, industry: 75, total: 80, confidence: 'HIGH' }
    },
    skillGrowthHistory: [
      { month: 'Oct 2025', skill: 'Java', score: 45, event: 'Started OOP Coursework' },
      { month: 'Dec 2025', skill: 'Java', score: 62, event: 'Cleared Theory Exam' },
      { month: 'Feb 2026', skill: 'Java', score: 74, event: 'Completed E-Commerce Mini Project' },
      { month: 'Apr 2026', skill: 'Java', score: 82, event: 'Mentor Code Review Verified' },
      { month: 'May 2026', skill: 'Spring Boot', score: 35, event: 'Started Microservices Path' }
    ],
    verifiedProjects: [
      { id: 'proj-1', title: 'High-Concurrency E-Commerce API', tech: ['Java', 'SQL', 'REST APIs'], verifiedBy: 'Prof. Tapan Ganguly', score: 85, status: 'Verified' },
      { id: 'proj-2', title: 'Campus Room Reservation Portal', tech: ['JavaScript', 'MySQL'], verifiedBy: 'Dr. Anita Subramanian', score: 80, status: 'Verified' }
    ],
    certifications: [
      { id: 'cert-1', name: 'Oracle Certified Associate: Java SE 11', issuer: 'Oracle', date: 'Jan 2026', verified: true },
      { id: 'cert-2', name: 'SQL for Data Science Bootcamp', issuer: 'Coursera / UC Davis', date: 'Mar 2026', verified: true }
    ],
    internshipOutcome: {
      company: 'Metro Global Softworks',
      role: 'Junior Backend Trainee (Summer)',
      duration: '8 Weeks (May-Jul 2025)',
      before: { 'Java': 60, 'Communication': 55, 'Problem Solving & DSA': 50 },
      after: { 'Java': 78, 'Communication': 72, 'Problem Solving & DSA': 80 },
      growthDelta: { 'Java': '+18%', 'Communication': '+17%', 'Problem Solving & DSA': '+30%' },
      mentorFeedback: 'Aarav demonstrated immense learning capacity, mastering multi-threaded transaction safety in production under mentorship.'
    },
    privacySettings: {
      profileVisibility: 'Industry Only',
      showAcademicMarks: true,
      showPhoneNumber: false,
      showPersonalDetails: false,
      showVerifiedProjects: true,
      showCertificates: true,
      showGrowthTimeline: true
    },
    activeGapClosurePlan: {
      targetCareer: 'Backend Software Engineer',
      targetOpportunity: 'Cloud Backend & Microservices Intern (TechCorp)',
      currentReadiness: 68,
      targetReadiness: 85,
      daysTotal: 30,
      currentDay: 12,
      weeks: [
        {
          week: 1,
          title: 'Spring Boot Core Fundamentals & IoC Container',
          status: 'Completed',
          action: 'Build Dependency Injection & REST Controller Demo',
          verifiedScore: 65,
          completedDate: 'Day 7'
        },
        {
          week: 2,
          title: 'Data Persistence with Spring Data JPA & MySQL',
          status: 'In Progress',
          action: 'Practical Challenge: High-Throughput User Service CRUD',
          verifiedScore: null,
          dueDate: 'Day 14'
        },
        {
          week: 3,
          title: 'Docker Containerization & Multi-Stage Builds',
          status: 'Upcoming',
          action: 'Containerize Spring Boot App & Compose with MySQL',
          verifiedScore: null,
          dueDate: 'Day 21'
        },
        {
          week: 4,
          title: 'Live Industry Capstone & Reassessment',
          status: 'Upcoming',
          action: 'Deploy Microservice onto AWS ECS / Local Kubernetes',
          verifiedScore: null,
          dueDate: 'Day 30'
        }
      ]
    }
  });

  students.push({
    id: 'stu-2',
    name: 'Priya Nair',
    avatar: '👩‍💻',
    email: 'priya.nair@gatr.ac.in',
    phone: '+91 97654 32109',
    institutionId: 'inst-3',
    institutionName: 'Global Academy of Technology & Research',
    department: 'Data Science & AI',
    year: '4th Year (Class of 2025)',
    cgpa: 9.1,
    careerGoal: 'AI / ML Engineer',
    overallReadiness: 86,
    skillScores: {
      'Python': { theory: 95, practical: 92, project: 90, mentor: 90, internship: 85, industry: 90, total: 91, confidence: 'HIGH' },
      'Machine Learning': { theory: 90, practical: 88, project: 85, mentor: 85, internship: 80, industry: 85, total: 86, confidence: 'HIGH' },
      'Data Analytics': { theory: 92, practical: 90, project: 88, mentor: 85, internship: 80, industry: 85, total: 87, confidence: 'HIGH' },
      'SQL': { theory: 85, practical: 80, project: 80, mentor: 75, internship: 70, industry: 75, total: 78, confidence: 'HIGH' },
      'Docker': { theory: 70, practical: 60, project: 55, mentor: 50, internship: 40, industry: 45, total: 56, confidence: 'MEDIUM' },
      'Cloud Computing': { theory: 72, practical: 65, project: 60, mentor: 55, internship: 50, industry: 55, total: 62, confidence: 'MEDIUM' },
      'Communication': { theory: 90, practical: 85, project: 85, mentor: 90, internship: 85, industry: 85, total: 87, confidence: 'HIGH' },
      'Problem Solving & DSA': { theory: 85, practical: 80, project: 80, mentor: 80, internship: 75, industry: 80, total: 80, confidence: 'HIGH' }
    },
    skillGrowthHistory: [
      { month: 'Jul 2025', skill: 'Python', score: 65, event: 'Basic Python & NumPy Specialization' },
      { month: 'Nov 2025', skill: 'Machine Learning', score: 75, event: 'Scikit-Learn Regression & Classification Models' },
      { month: 'Feb 2026', skill: 'Machine Learning', score: 86, event: 'Published Biomedical AI Paper with Dr. Rajesh' },
      { month: 'Apr 2026', skill: 'Docker', score: 56, event: 'Initiated MLOps Containerization Track' }
    ],
    verifiedProjects: [
      { id: 'proj-3', title: 'Chest X-Ray Pneumonia Classifier', tech: ['Python', 'Machine Learning', 'PyTorch'], verifiedBy: 'Dr. Rajesh Kumar', score: 92, status: 'Verified' },
      { id: 'proj-4', title: 'Clinical NLP Entity Extraction Engine', tech: ['Python', 'Data Analytics', 'Transformers'], verifiedBy: 'Dr. Pooja Mathur', score: 89, status: 'Verified' }
    ],
    certifications: [
      { id: 'cert-3', name: 'TensorFlow Developer Certificate', issuer: 'Google', date: 'Feb 2026', verified: true },
      { id: 'cert-4', name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', date: 'Apr 2026', verified: true }
    ],
    internshipOutcome: {
      company: 'BioHealth Intelligence Labs',
      role: 'Machine Learning Intern',
      duration: '12 Weeks (Dec 2025 - Feb 2026)',
      before: { 'Machine Learning': 70, 'Data Analytics': 65, 'Communication': 70 },
      after: { 'Machine Learning': 86, 'Data Analytics': 87, 'Communication': 87 },
      growthDelta: { 'Machine Learning': '+16%', 'Data Analytics': '+22%', 'Communication': '+17%' },
      mentorFeedback: 'Outstanding analytical mind; fine-tuned Vision Transformers achieving 96% accuracy on clinical image sets.'
    },
    privacySettings: {
      profileVisibility: 'Public',
      showAcademicMarks: true,
      showPhoneNumber: true,
      showPersonalDetails: true,
      showVerifiedProjects: true,
      showCertificates: true,
      showGrowthTimeline: true
    },
    activeGapClosurePlan: {
      targetCareer: 'AI / ML Engineer',
      targetOpportunity: 'Applied AI & NLP Research Intern (TechCorp)',
      currentReadiness: 86,
      targetReadiness: 95,
      daysTotal: 30,
      currentDay: 18,
      weeks: [
        {
          week: 1,
          title: 'Dockerizing Machine Learning Inference Endpoints',
          status: 'Completed',
          action: 'Containerize FastAPI + ONNX Runtime image under 400MB',
          verifiedScore: 88,
          completedDate: 'Day 7'
        },
        {
          week: 2,
          title: 'MLflow Experiment Tracking & Model Registry',
          status: 'Completed',
          action: 'Setup automatic metric logging & artifact versioning',
          verifiedScore: 84,
          completedDate: 'Day 14'
        },
        {
          week: 3,
          title: 'Kubernetes Model Serving & Autoscaling',
          status: 'In Progress',
          action: 'Deploy Triton Inference Server on K8s cluster',
          verifiedScore: null,
          dueDate: 'Day 21'
        },
        {
          week: 4,
          title: 'Production Capstone & Latency Benchmark',
          status: 'Upcoming',
          action: 'Sub-20ms P99 latency validation on synthetic clinical notes',
          verifiedScore: null,
          dueDate: 'Day 30'
        }
      ]
    }
  });

  for (let i = 3; i <= 50; i++) {
    const fn = firstNames[(i - 1) % firstNames.length];
    const ln = lastNames[(i - 1) % lastNames.length];
    const inst = MOCK_INSTITUTIONS[(i - 1) % MOCK_INSTITUTIONS.length];
    const goal = careers[(i - 1) % careers.length];
    const cgpa = (7.0 + ((i * 7) % 28) / 10).toFixed(1);
    const baseScore = 55 + (i * 3) % 40;

    const skillScores = {};
    const sampleSkills = ['Java', 'Python', 'JavaScript', 'React', 'SQL', 'Cloud Computing', 'Docker', 'Machine Learning', 'Cybersecurity', 'Communication', 'Problem Solving & DSA'];
    sampleSkills.forEach((skName, idx) => {
      const offset = ((i * 5 + idx * 7) % 35) - 15;
      const score = Math.min(95, Math.max(30, baseScore + offset));
      const isHigh = score >= 75;
      const isMed = score >= 55;
      skillScores[skName] = {
        theory: Math.min(98, score + 6),
        practical: Math.max(25, score - 5),
        project: Math.max(20, score - 8),
        mentor: Math.max(20, score - 6),
        internship: Math.max(0, score - 15),
        industry: Math.max(0, score - 12),
        total: score,
        confidence: isHigh ? 'HIGH' : isMed ? 'MEDIUM' : 'LOW'
      };
    });

    students.push({
      id: `stu-${i}`,
      name: `${fn} ${ln}`,
      avatar: (i % 2 === 0) ? '👩‍💻' : '👨‍💻',
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@${inst.code.toLowerCase()}.edu.in`,
      phone: `+91 9${(100000000 + i * 98765) % 900000000}`,
      institutionId: inst.id,
      institutionName: inst.name,
      department: inst.departments[i % inst.departments.length],
      year: (i % 3 === 0) ? '4th Year (Class of 2025)' : '3rd Year (Class of 2026)',
      cgpa: parseFloat(cgpa),
      careerGoal: goal,
      overallReadiness: baseScore,
      skillScores,
      skillGrowthHistory: [
        { month: 'Aug 2025', skill: sampleSkills[0], score: Math.max(35, baseScore - 20), event: 'Enrolled in Specialization' },
        { month: 'Jan 2026', skill: sampleSkills[0], score: Math.max(45, baseScore - 10), event: 'Mid-term Lab Evaluation' },
        { month: 'Apr 2026', skill: sampleSkills[0], score: baseScore, event: 'Verified Project Defense' }
      ],
      verifiedProjects: [
        { id: `proj-${i}-1`, title: `${goal.split(' ')[0]} Capstone System`, tech: [sampleSkills[0], sampleSkills[1]], verifiedBy: 'Faculty Committee', score: baseScore + 2, status: 'Verified' }
      ],
      certifications: [
        { id: `cert-${i}`, name: `${sampleSkills[0]} Professional Certificate`, issuer: 'National Skill Registry', date: 'Jan 2026', verified: true }
      ],
      privacySettings: {
        profileVisibility: 'Industry Only',
        showAcademicMarks: true,
        showPhoneNumber: false,
        showPersonalDetails: false,
        showVerifiedProjects: true,
        showCertificates: true,
        showGrowthTimeline: true
      }
    });
  }

  return students;
}

export const MOCK_STUDENTS = generateMockStudents();

export const DEMO_PERSONAS = [
  {
    id: 'persona-student-aarav',
    role: 'student',
    name: 'Aarav Sharma',
    subtext: 'B.Tech 3rd Year CSE @ NIT Apex | Target: Backend Engineer (Java / Spring Boot Gap)',
    studentId: 'stu-1',
    avatar: '👨‍💻',
    category: 'Student'
  },
  {
    id: 'persona-student-priya',
    role: 'student',
    name: 'Priya Nair',
    subtext: 'B.Tech 4th Year AI & DS @ GATR | Target: AI/ML Engineer (Docker/MLOps Gap)',
    studentId: 'stu-2',
    avatar: '👩‍💻',
    category: 'Student'
  },
  {
    id: 'persona-industry',
    role: 'industry',
    name: 'Priya Nair (Recruiter)',
    subtext: 'Head of University Relations, TechCorp Cloud & AI',
    industryId: 'ind-1',
    avatar: '⚡',
    category: 'Industry'
  },
  {
    id: 'persona-faculty',
    role: 'faculty',
    name: 'Dr. Rajesh Kumar',
    subtext: 'Professor & Dean of Research, NIT Apex | ML Specialist',
    facultyId: 'fac-1',
    avatar: '👨‍🏫',
    category: 'Faculty'
  },
  {
    id: 'persona-admin',
    role: 'institution',
    name: 'Dr. Sunita Verma',
    subtext: 'Dean of Academics & Placement, NIT Apex',
    institutionId: 'inst-1',
    avatar: '🏛️',
    category: 'Institution'
  }
];