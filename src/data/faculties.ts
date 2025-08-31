export interface Faculty {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  duration: string;
  admissionRequirements: string[];
  careerOpportunities: string[];
  skillsNeeded: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  cost: 'Low' | 'Medium' | 'High';
  image: string;
  interests: string[];
}

export const faculties: Faculty[] = [
  // Medicine & Health Sciences
  {
    id: 'medicine-surgery',
    name: 'Medicine & Surgery',
    nameEn: 'Medicine & Surgery',
    description: 'Comprehensive medical education combining theoretical knowledge with practical surgical training to produce skilled doctors capable of diagnosis, treatment, and surgical procedures.',
    duration: '6-7 years',
    admissionRequirements: [
      'High GPA in high school (90% or higher)',
      'Pass medical entrance exam',
      'Proficiency in English',
      'Strong foundation in Biology, Chemistry, and Physics',
      'Medical fitness certificate'
    ],
    careerOpportunities: [
      'General Practitioner',
      'Surgeon (Various Specializations)',
      'Emergency Medicine Doctor',
      'Medical Specialist',
      'Hospital Consultant',
      'Medical Researcher'
    ],
    skillsNeeded: [
      'Precision and Attention to Detail',
      'Strong Communication Skills',
      'Physical and Mental Endurance',
      'Quick Decision Making',
      'Continuous Learning'
    ],
    difficulty: 'Hard',
    cost: 'High',
    image: '/api/placeholder/300/200',
    interests: ['Biology', 'Chemistry', 'Helping People', 'Science']
  },
  {
    id: 'nursing',
    name: 'Nursing',
    nameEn: 'Nursing',
    description: 'Professional healthcare education focusing on patient care, health promotion, and disease prevention with emphasis on compassionate care delivery.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (75% or higher)',
      'Basic sciences knowledge',
      'Physical and mental fitness',
      'Communication skills'
    ],
    careerOpportunities: [
      'Registered Nurse',
      'Nurse Practitioner',
      'Critical Care Nurse',
      'Community Health Nurse',
      'Nursing Supervisor',
      'Health Educator'
    ],
    skillsNeeded: [
      'Compassion and Empathy',
      'Physical Stamina',
      'Communication Skills',
      'Attention to Detail',
      'Teamwork'
    ],
    difficulty: 'Medium',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Healthcare', 'Helping People', 'Biology']
  },
  {
    id: 'public-health',
    name: 'Public Health',
    nameEn: 'Public Health',
    description: 'Focus on improving and protecting community health through disease prevention, health promotion, and health policy development.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (70% or higher)',
      'Interest in community health',
      'Basic understanding of statistics',
      'Communication skills'
    ],
    careerOpportunities: [
      'Public Health Officer',
      'Epidemiologist',
      'Health Policy Analyst',
      'Community Health Coordinator',
      'Health Promotion Specialist',
      'Environmental Health Specialist'
    ],
    skillsNeeded: [
      'Analytical Thinking',
      'Research Skills',
      'Communication',
      'Problem Solving',
      'Project Management'
    ],
    difficulty: 'Medium',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Healthcare', 'Community Service', 'Research']
  },
  {
    id: 'medical-laboratory',
    name: 'Medical Laboratory',
    nameEn: 'Medical Laboratory Technology',
    description: 'Training in laboratory procedures, diagnostic testing, and medical analysis to support healthcare delivery through accurate laboratory results.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (75% or higher)',
      'Strong foundation in Chemistry and Biology',
      'Attention to detail',
      'Basic computer skills'
    ],
    careerOpportunities: [
      'Medical Laboratory Technologist',
      'Clinical Laboratory Scientist',
      'Quality Control Analyst',
      'Research Laboratory Technician',
      'Laboratory Supervisor',
      'Diagnostic Equipment Specialist'
    ],
    skillsNeeded: [
      'Precision and Accuracy',
      'Technical Skills',
      'Analytical Thinking',
      'Computer Proficiency',
      'Quality Control'
    ],
    difficulty: 'Medium',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Science', 'Laboratory Work', 'Healthcare']
  },
  {
    id: 'dentistry',
    name: 'Dentistry',
    nameEn: 'Dentistry',
    description: 'Specialized medical field focusing on oral health, dental diseases, and dental surgery with emphasis on preventive and therapeutic care.',
    duration: '5-6 years',
    admissionRequirements: [
      'High GPA in high school (85% or higher)',
      'Pass dental entrance exam',
      'Manual dexterity',
      'Strong foundation in sciences',
      'Good eyesight and hand coordination'
    ],
    careerOpportunities: [
      'General Dentist',
      'Dental Specialist (Orthodontics, Oral Surgery)',
      'Dental Public Health Officer',
      'Dental Researcher',
      'Private Practice Owner',
      'Hospital Dentist'
    ],
    skillsNeeded: [
      'Manual Dexterity',
      'Precision',
      'Patient Communication',
      'Visual Acuity',
      'Problem Solving'
    ],
    difficulty: 'Hard',
    cost: 'High',
    image: '/api/placeholder/300/200',
    interests: ['Healthcare', 'Manual Skills', 'Science']
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    nameEn: 'Pharmacy',
    description: 'Study of drug preparation, dispensing, and pharmaceutical care with focus on medication therapy and patient counseling.',
    duration: '5 years',
    admissionRequirements: [
      'Good GPA in high school (80% or higher)',
      'Strong foundation in Chemistry and Biology',
      'Mathematical skills',
      'Communication skills'
    ],
    careerOpportunities: [
      'Community Pharmacist',
      'Hospital Pharmacist',
      'Clinical Pharmacist',
      'Pharmaceutical Researcher',
      'Drug Regulatory Affairs Officer',
      'Pharmaceutical Industry Professional'
    ],
    skillsNeeded: [
      'Attention to Detail',
      'Communication Skills',
      'Scientific Knowledge',
      'Patient Care',
      'Continuous Learning'
    ],
    difficulty: 'Hard',
    cost: 'High',
    image: '/api/placeholder/300/200',
    interests: ['Chemistry', 'Healthcare', 'Science']
  },

  // Engineering & Technology
  {
    id: 'civil-engineering',
    name: 'Civil Engineering',
    nameEn: 'Civil Engineering',
    description: 'Design and construction of infrastructure including buildings, roads, bridges, and water systems that form the backbone of modern society.',
    duration: '4-5 years',
    admissionRequirements: [
      'Good GPA in high school (80% or higher)',
      'Strong foundation in Mathematics and Physics',
      'Spatial reasoning skills',
      'Technical drawing ability'
    ],
    careerOpportunities: [
      'Structural Engineer',
      'Construction Manager',
      'Transportation Engineer',
      'Water Resources Engineer',
      'Urban Planner',
      'Project Engineer'
    ],
    skillsNeeded: [
      'Mathematical Skills',
      'Problem Solving',
      'Project Management',
      'Technical Drawing',
      'Leadership'
    ],
    difficulty: 'Hard',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Math', 'Physics', 'Building', 'Infrastructure']
  },
  {
    id: 'electrical-engineering',
    name: 'Electrical & Electronic Engineering',
    nameEn: 'Electrical & Electronic Engineering',
    description: 'Study of electrical systems, electronics, and power generation with applications in technology, telecommunications, and automation.',
    duration: '4-5 years',
    admissionRequirements: [
      'Good GPA in high school (80% or higher)',
      'Strong foundation in Mathematics and Physics',
      'Understanding of electrical concepts',
      'Problem-solving skills'
    ],
    careerOpportunities: [
      'Electrical Engineer',
      'Electronics Engineer',
      'Power Systems Engineer',
      'Control Systems Engineer',
      'Telecommunications Engineer',
      'Automation Engineer'
    ],
    skillsNeeded: [
      'Mathematical Skills',
      'Technical Problem Solving',
      'Circuit Analysis',
      'Computer Programming',
      'Innovation'
    ],
    difficulty: 'Hard',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Math', 'Physics', 'Technology', 'Electronics']
  },
  {
    id: 'computer-engineering',
    name: 'Computer Engineering',
    nameEn: 'Computer Engineering',
    description: 'Integration of computer science and electrical engineering to develop computer hardware and software systems.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (78% or higher)',
      'Strong foundation in Mathematics',
      'Basic programming knowledge',
      'Logical thinking skills'
    ],
    careerOpportunities: [
      'Computer Hardware Engineer',
      'Embedded Systems Engineer',
      'Software Engineer',
      'Systems Architect',
      'Network Engineer',
      'Computer Systems Analyst'
    ],
    skillsNeeded: [
      'Programming Skills',
      'Hardware Knowledge',
      'Problem Solving',
      'Mathematical Skills',
      'System Design'
    ],
    difficulty: 'Hard',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Programming', 'Technology', 'Math', 'Hardware']
  },
  {
    id: 'telecommunication-engineering',
    name: 'Telecommunication Engineering',
    nameEn: 'Telecommunication Engineering',
    description: 'Specialized field focusing on communication systems, networks, and wireless technologies for modern connectivity solutions.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (75% or higher)',
      'Strong foundation in Mathematics and Physics',
      'Interest in communication technologies',
      'Analytical thinking'
    ],
    careerOpportunities: [
      'Telecommunications Engineer',
      'Network Administrator',
      'Wireless Systems Engineer',
      'Communication Systems Designer',
      'Telecom Project Manager',
      'RF Engineer'
    ],
    skillsNeeded: [
      'Technical Problem Solving',
      'Network Knowledge',
      'Mathematical Skills',
      'Communication',
      'Innovation'
    ],
    difficulty: 'Medium',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Technology', 'Communication', 'Math', 'Networks']
  },
  {
    id: 'mechanical-engineering',
    name: 'Mechanical Engineering',
    nameEn: 'Mechanical Engineering',
    description: 'Design and manufacturing of machines, engines, and mechanical systems with applications across industries from automotive to aerospace.',
    duration: '4-5 years',
    admissionRequirements: [
      'Good GPA in high school (80% or higher)',
      'Strong foundation in Mathematics and Physics',
      'Spatial visualization skills',
      'Technical aptitude'
    ],
    careerOpportunities: [
      'Mechanical Engineer',
      'Design Engineer',
      'Manufacturing Engineer',
      'Automotive Engineer',
      'HVAC Engineer',
      'Quality Control Engineer'
    ],
    skillsNeeded: [
      'Mathematical Skills',
      'Design Thinking',
      'Problem Solving',
      'Technical Drawing',
      'Project Management'
    ],
    difficulty: 'Hard',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Math', 'Physics', 'Design', 'Manufacturing']
  },

  // Computer Science & Information Technology
  {
    id: 'information-technology',
    name: 'Information Technology',
    nameEn: 'Information Technology',
    description: 'Study of computers, programming, and application development with focus on practical technology solutions for business and society.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (75% or higher)',
      'Strong foundation in Mathematics',
      'Basic computer knowledge',
      'Logical thinking skills'
    ],
    careerOpportunities: [
      'Web Developer',
      'Mobile App Developer',
      'Systems Administrator',
      'IT Support Specialist',
      'Database Administrator',
      'Network Technician'
    ],
    skillsNeeded: [
      'Programming Skills',
      'Problem Solving',
      'Technical Communication',
      'Self-Learning',
      'Teamwork'
    ],
    difficulty: 'Medium',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Programming', 'Technology', 'Problem Solving']
  },
  {
    id: 'software-engineering',
    name: 'Software Engineering',
    nameEn: 'Software Engineering',
    description: 'Systematic approach to designing, developing, and maintaining large-scale software systems with emphasis on engineering principles.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (78% or higher)',
      'Strong foundation in Mathematics',
      'Programming aptitude',
      'Analytical thinking'
    ],
    careerOpportunities: [
      'Software Engineer',
      'Full-Stack Developer',
      'Software Architect',
      'DevOps Engineer',
      'Technical Lead',
      'Software Product Manager'
    ],
    skillsNeeded: [
      'Advanced Programming',
      'System Design',
      'Problem Solving',
      'Project Management',
      'Team Leadership'
    ],
    difficulty: 'Hard',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Programming', 'Technology', 'System Design']
  },
  {
    id: 'data-science',
    name: 'Data Science',
    nameEn: 'Data Science',
    description: 'Emerging field combining statistics, programming, and domain expertise to extract insights from data. Recently launched program with high demand.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (75% or higher)',
      'Strong foundation in Mathematics and Statistics',
      'Basic programming knowledge',
      'Analytical mindset'
    ],
    careerOpportunities: [
      'Data Scientist',
      'Data Analyst',
      'Machine Learning Engineer',
      'Business Intelligence Analyst',
      'Data Engineer',
      'Research Scientist'
    ],
    skillsNeeded: [
      'Statistical Analysis',
      'Programming (Python/R)',
      'Data Visualization',
      'Critical Thinking',
      'Communication'
    ],
    difficulty: 'Hard',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Math', 'Statistics', 'Programming', 'Research']
  },

  // Business & Economics
  {
    id: 'business-administration',
    name: 'Business Administration',
    nameEn: 'Business Administration',
    description: 'Comprehensive business education covering management, marketing, finance, and operations to develop effective business leaders.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (70% or higher)',
      'Communication skills',
      'Interest in business',
      'Basic computer knowledge'
    ],
    careerOpportunities: [
      'Business Manager',
      'Marketing Manager',
      'Operations Manager',
      'Human Resources Manager',
      'Business Consultant',
      'Entrepreneur'
    ],
    skillsNeeded: [
      'Leadership',
      'Communication',
      'Strategic Thinking',
      'Decision Making',
      'Team Management'
    ],
    difficulty: 'Medium',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Business', 'Leadership', 'Communication']
  },
  {
    id: 'economics',
    name: 'Economics',
    nameEn: 'Economics',
    description: 'Study of economic systems, market behavior, and financial policies with focus on understanding and improving economic conditions.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (72% or higher)',
      'Strong foundation in Mathematics',
      'Analytical thinking',
      'Interest in economic affairs'
    ],
    careerOpportunities: [
      'Economist',
      'Financial Analyst',
      'Policy Analyst',
      'Market Research Analyst',
      'Investment Advisor',
      'Economic Consultant'
    ],
    skillsNeeded: [
      'Mathematical Analysis',
      'Research Skills',
      'Critical Thinking',
      'Data Analysis',
      'Communication'
    ],
    difficulty: 'Medium',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Math', 'Economics', 'Analysis', 'Policy']
  },
  {
    id: 'banking-finance',
    name: 'Banking & Finance',
    nameEn: 'Banking & Finance',
    description: 'Specialized education in financial institutions, investment management, and banking operations with focus on financial markets.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (70% or higher)',
      'Strong foundation in Mathematics',
      'Interest in financial markets',
      'Analytical skills'
    ],
    careerOpportunities: [
      'Bank Manager',
      'Financial Advisor',
      'Investment Analyst',
      'Credit Analyst',
      'Insurance Specialist',
      'Financial Planner'
    ],
    skillsNeeded: [
      'Financial Analysis',
      'Risk Assessment',
      'Customer Service',
      'Mathematical Skills',
      'Ethics and Integrity'
    ],
    difficulty: 'Medium',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Finance', 'Math', 'Business', 'Economics']
  },

  // Law & Sharia
  {
    id: 'law-civil-sharia',
    name: 'Law (Civil Law, Sharia & Law)',
    nameEn: 'Law (Civil Law, Sharia & Law)',
    description: 'Comprehensive legal education combining civil law principles with Islamic jurisprudence to serve in diverse legal systems.',
    duration: '4-5 years',
    admissionRequirements: [
      'Good GPA in high school (75% or higher)',
      'Strong language skills',
      'Memorization ability',
      'Understanding of Islamic principles'
    ],
    careerOpportunities: [
      'Lawyer',
      'Judge',
      'Legal Advisor',
      'Sharia Court Officer',
      'Legal Consultant',
      'Government Legal Officer'
    ],
    skillsNeeded: [
      'Legal Research',
      'Memorization',
      'Analytical Thinking',
      'Advocacy Skills',
      'Islamic Knowledge'
    ],
    difficulty: 'Hard',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Law', 'Justice', 'Islamic Studies', 'Reading']
  },
  {
    id: 'sharia-islamic-studies',
    name: 'Sharia & Islamic Studies',
    nameEn: 'Sharia & Islamic Studies',
    description: 'Deep study of Islamic jurisprudence, theology, and Islamic principles with emphasis on religious scholarship and guidance.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (70% or higher)',
      'Strong Arabic language skills',
      'Islamic knowledge foundation',
      'Memorization ability'
    ],
    careerOpportunities: [
      'Islamic Scholar',
      'Imam',
      'Islamic Legal Advisor',
      'Religious Teacher',
      'Islamic Court Officer',
      'Islamic Research Specialist'
    ],
    skillsNeeded: [
      'Arabic Proficiency',
      'Islamic Knowledge',
      'Teaching Ability',
      'Research Skills',
      'Communication'
    ],
    difficulty: 'Medium',
    cost: 'Low',
    image: '/api/placeholder/300/200',
    interests: ['Islamic Studies', 'Teaching', 'Arabic', 'Religion']
  },

  // Education
  {
    id: 'education-general',
    name: 'Education (General, Curriculum & Instruction)',
    nameEn: 'Education',
    description: 'Comprehensive teacher preparation program covering general education, curriculum development, and instructional methods for effective teaching.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (65% or higher)',
      'Communication skills',
      'Patience and dedication',
      'Interest in teaching'
    ],
    careerOpportunities: [
      'School Teacher',
      'Curriculum Developer',
      'Educational Supervisor',
      'School Administrator',
      'Educational Consultant',
      'Training Specialist'
    ],
    skillsNeeded: [
      'Teaching Skills',
      'Patience',
      'Communication',
      'Classroom Management',
      'Curriculum Planning'
    ],
    difficulty: 'Easy',
    cost: 'Low',
    image: '/api/placeholder/300/200',
    interests: ['Teaching', 'Education', 'Communication', 'Helping Others']
  },

  // Agriculture & Veterinary
  {
    id: 'agriculture',
    name: 'Agriculture',
    nameEn: 'Agriculture',
    description: 'Study of crop production, livestock management, and sustainable farming practices to ensure food security and rural development.',
    duration: '4 years',
    admissionRequirements: [
      'Good GPA in high school (65% or higher)',
      'Interest in farming and nature',
      'Physical fitness',
      'Basic sciences knowledge'
    ],
    careerOpportunities: [
      'Agricultural Engineer',
      'Farm Manager',
      'Agricultural Consultant',
      'Crop Specialist',
      'Agricultural Extension Officer',
      'Rural Development Officer'
    ],
    skillsNeeded: [
      'Practical Skills',
      'Problem Solving',
      'Physical Endurance',
      'Scientific Knowledge',
      'Innovation'
    ],
    difficulty: 'Medium',
    cost: 'Medium',
    image: '/api/placeholder/300/200',
    interests: ['Nature', 'Farming', 'Environment', 'Science']
  }
];