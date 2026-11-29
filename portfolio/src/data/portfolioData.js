export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://pravinportfoliosites.netlify.app';

export const profile = {
  name: 'Pravin Sarule',
  role: 'AI Engineer | Generative AI | LLM Applications',
  tagline: 'AI Engineer building production RAG, Agentic & LLM systems.',
  summary:
    'AI Engineer with over one year of professional experience developing AI-powered web applications, retrieval-augmented generation (RAG) workflows and agent-based solutions. Experienced in legal document processing, full-stack development, API integration and Google Cloud deployment. Combines Python-based AI services with modern web technologies to build practical applications for domain-specific workflows.',
  location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
  email: 'pravinsarule617@gmail.com',
  phone: '+91 7499303475',
  portfolioUrl: siteUrl,
  avatar: '/images/pravin.jpg',
  resume: '/Pravin_Sarule_Resume_ATS.pdf',
  resumeFilename: 'Pravin_Sarule_Resume_ATS.pdf',
  availability: 'Open to Full-Time AI Engineer & Generative AI Roles',
  socials: {
    github: 'https://github.com/pravinsarule',
    linkedin: 'https://www.linkedin.com/in/pravin-sarule-749138213',
  },
  contactEndpoint:
    process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL ||
    'https://script.google.com/macros/s/AKfycbxi2Dl-fFeGUOMUSmcUv9kfsV2Klr5B8jDRh9TXda3nG3FZIbQf_cddLq_FVfqq-eZiSg/exec',
};

export const heroHighlights = [
  { label: 'Current Role', value: 'AI Engineer @ Nexintel AI' },
  { label: 'Live Production', value: 'Jurinex.ai & Classmate.ai' },
  { label: 'Core Stack', value: 'Python · FastAPI · Next.js' },
  { label: 'Education', value: 'B.Tech AI & ML (7.89 CGPA)' },
];

export const coreCompetencies = [
  {
    id: 'rag-agents',
    number: '01',
    title: 'RAG & Agentic AI Systems',
    description:
      'Architecting retrieval-augmented generation workflows, semantic search with vector databases (Qdrant, Pinecone), embeddings, and multi-step AI agents using LangChain, LangGraph, and LlamaIndex.',
    highlights: ['RAG & Hybrid Retrieval', 'Prompt Engineering & LLM Eval', 'MCP & Tool-Calling Agents'],
  },
  {
    id: 'doc-ai',
    number: '02',
    title: 'Document AI & Applied ML',
    description:
      'Building end-to-end document ingestion, OCR, summarization, and classification pipelines using Google Document AI, PyTorch, TensorFlow, OpenCV, and NLP.',
    highlights: ['Google Document AI & OCR', 'Legal & EdTech Summarization', 'Computer Vision Pipelines'],
  },
  {
    id: 'ai-webapps',
    number: '03',
    title: 'Microservices & Cloud Deployment',
    description:
      'Integrating Python/FastAPI and Django REST AI services with Node.js, React.js, and Next.js interfaces—containerized with Docker and deployed on GCP Cloud Run and AWS.',
    highlights: ['FastAPI + Node.js + Next.js', 'PostgreSQL, MongoDB & Redis', 'GCP, Cloud Run, Docker & CI/CD'],
  },
];

export const engineeringPillars = [
  {
    title: 'Production RAG & Accuracy',
    description:
      'Experience designing document chunking, embedding pipelines, and retrieval workflows that keep legal and educational LLM outputs grounded and reliable.',
  },
  {
    title: 'End-to-End Stack Ownership',
    description:
      'Able to contribute across Python AI backends (FastAPI/Django), Node.js APIs, PostgreSQL/MongoDB databases, and modern React/Next.js frontends.',
  },
  {
    title: 'Cloud & DevOps Readiness',
    description:
      'Hands-on experience deploying production services on Google Cloud (GCP, Cloud Run) using Docker, Kubernetes, and GitHub CI/CD workflows.',
  },
  {
    title: 'Strong Engineering Collaboration',
    description:
      'Works closely with senior developers and cross-functional engineers across AI, backend, and frontend components to ship maintainable code.',
  },
];

export const skillGroups = [
  {
    category: 'Languages',
    items: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'Java'],
  },
  {
    category: 'Generative AI',
    items: [
      'LLMs',
      'RAG',
      'AI Agents',
      'Embeddings',
      'Transformers',
      'Prompt Engineering',
      'Fine-Tuning',
      'LLM Evaluation',
      'MCP',
    ],
  },
  {
    category: 'AI Frameworks & Models',
    items: [
      'LangChain',
      'LangGraph',
      'LlamaIndex',
      'Hugging Face',
      'Ollama',
      'OpenAI',
      'Claude',
      'Gemini',
      'Llama',
      'DeepSeek',
    ],
  },
  {
    category: 'ML & Document AI',
    items: [
      'Scikit-learn',
      'PyTorch',
      'TensorFlow',
      'Keras',
      'OpenCV',
      'NumPy',
      'Pandas',
      'NLP',
      'Google Document AI',
    ],
  },
  {
    category: 'Application Development',
    items: [
      'FastAPI',
      'Django',
      'Django REST Framework',
      'Node.js',
      'React.js',
      'Next.js',
      'REST APIs',
      'Microservices',
    ],
  },
  {
    category: 'Data & Infrastructure',
    items: [
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Qdrant',
      'Pinecone',
      'GCP',
      'AWS',
      'Cloud Run',
      'Docker',
      'Kubernetes',
      'Git',
      'GitHub',
      'CI/CD',
    ],
  },
];

export const experiences = [
  {
    id: 'nexintel',
    role: 'AI Engineer',
    company: 'Nexintel AI Pvt. Ltd.',
    period: 'July 2025 – Present',
    type: 'Full-Time',
    highlights: [
      'Develop AI-powered legal applications for advocates, including document summarization, legal research assistance and agent-based workflows.',
      'Build and integrate Python/FastAPI and Node.js services with React and Next.js interfaces in a microservices architecture.',
      'Work on RAG, embeddings and document processing to support retrieval of relevant legal information and AI-assisted drafting.',
      'Handle Google Cloud deployment, cloud service integration and GitHub-based development workflows.',
      'Collaborate with senior developers and other engineers across frontend, backend and AI components.',
    ],
    stack: ['Python', 'FastAPI', 'Node.js', 'React.js', 'Next.js', 'RAG', 'GCP'],
  },
  {
    id: 'multifly',
    role: 'Software Engineer Intern',
    company: 'Multifly Travels',
    period: 'February 2025 – June 2025',
    type: 'Internship',
    highlights: [
      'Worked on a flight ticket booking engine integrating Amadeus GDS APIs for flight search and booking workflows.',
      'Developed backend services and frontend interfaces for an online travel booking experience.',
    ],
    stack: ['Node.js', 'JavaScript', 'React.js', 'PostgreSQL', 'MongoDB', 'Amadeus GDS'],
  },
];

export const projects = [
  {
    id: 'jurinex',
    title: 'Jurinex.ai',
    subtitle: 'Legal AI Platform',
    status: 'Ongoing – Live',
    category: 'ai',
    description:
      'Developed AI-assisted workflows for advocates, including document summarization, legal drafting support and retrieval of relevant legal information. Integrated document processing and RAG components with web application services.',
    impact: 'Production legal AI system serving advocates with RAG-backed research and drafting.',
    tech: ['Python', 'FastAPI', 'Node.js', 'React.js', 'Next.js', 'Google Document AI', 'GCP'],
    link: 'https://jurinex.ai',
    linkLabel: 'jurinex.ai',
  },
  {
    id: 'classmate',
    title: 'Classmate.ai',
    subtitle: 'AI-Powered Education Platform',
    status: 'Ongoing – Live',
    category: 'ai',
    description:
      'Worked on an education platform combining learning management, AI assistance, notes, collaboration and document OCR. Contributed to full-stack application development using a microservices approach.',
    impact: 'Microservices-based education platform integrating document OCR and AI study assistance.',
    tech: ['Python', 'FastAPI', 'Node.js', 'React.js', 'Next.js'],
    link: 'https://classmateai.co.in',
    linkLabel: 'classmateai.co.in',
  },
  {
    id: 'plant-disease',
    title: 'Plant Disease Detection',
    subtitle: 'Deep Learning Web Application',
    status: 'Live',
    category: 'ml',
    description:
      'Machine learning web application that classifies plant leaf diseases from uploaded images and recommends treatment steps.',
    impact: 'End-to-end TensorFlow CNN inference pipeline deployed as an interactive web app.',
    tech: ['Python', 'TensorFlow', 'Flask', 'HTML/CSS'],
    link: 'https://plantdeseasedetection-m3xsbnkorsm9urv4wcfm5f.streamlit.app/',
    linkLabel: 'Live Demo',
  },
  {
    id: 'eye-blink',
    title: 'Eye Blink Detection System',
    subtitle: 'Real-Time Computer Vision',
    status: 'Live',
    category: 'ml',
    description:
      'Real-time computer vision pipeline to detect eye blinks from webcam feeds for drowsiness monitoring and accessibility use cases.',
    impact: 'Low-latency facial landmark tracking built with OpenCV, Dlib, and Mediapipe.',
    tech: ['Python', 'OpenCV', 'Dlib', 'Mediapipe'],
    link: 'https://eyeblibkusingopencv-i5iqiuqctfj6xbsr6yejzp.streamlit.app/',
    linkLabel: 'Live Demo',
  },
];

export const education = {
  degree: 'Bachelor of Technology (B.Tech) – Artificial Intelligence & Machine Learning',
  institution: 'Deogiri Institute of Engineering and Management Studies, Chhatrapati Sambhajinagar',
  period: '2021 – 2025',
  cgpa: '7.89 / 10',
};

export const certifications = [
  {
    id: 'software-engineer-intern',
    title: 'Software Engineer Intern',
    issuer: 'HackerRank',
    img: '/images/sw.png',
    link: 'https://www.hackerrank.com/certificates/iframe/060a1c0b3de3',
  },
  {
    id: 'python-ai',
    title: 'Python for AI',
    issuer: 'Coursera',
    img: '/images/python.png',
    link: 'https://coursera.org/share/53b8649b267f50252359e38ddc088192',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    issuer: 'HackerRank',
    img: '/images/problem-solving.png',
    link: 'https://www.hackerrank.com/certificates/iframe/d94ba88f9e85',
  },
  {
    id: 'web-design',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    img: '/images/web-design.png',
    link: 'https://www.freecodecamp.org/certification/fcc6e331e1e-df19-4519-a7dd-6a3c31265c5a/responsive-web-design',
  },
  {
    id: 'web-internship',
    title: 'Web Development Internship',
    issuer: 'Industry Training',
    img: '/images/internship.jpg',
    link: 'https://drive.google.com/file/d/1krQCwuCqeR1j2XL6_5iXtNewNsbsqokI/view?usp=sharing',
  },
  {
    id: 'python-workshop',
    title: 'Python Workshop',
    issuer: 'Technical Workshop',
    img: '/images/python-workshop.jpg',
    link: 'https://drive.google.com/file/d/17TaitFCACKroWmIOM0oAcFcWyNLnXVxb/view?usp=drive_link',
  },
];

export const faqs = [
  {
    question: 'What engineering roles is Pravin Sarule targeting?',
    answer:
      'Pravin is open to full-time AI Engineer, Generative AI Engineer, LLM Application Developer, and Full-Stack AI Engineer roles where he can build RAG systems, AI agents, and scalable web products.',
  },
  {
    question: 'What production AI systems has Pravin worked on?',
    answer:
      'At Nexintel AI Pvt. Ltd., Pravin develops AI-powered legal workflows for Jurinex.ai (document summarization, legal research, RAG, and AI-assisted drafting) and contributed to Classmate.ai, an AI-powered education and document OCR platform.',
  },
  {
    question: 'Which LLM frameworks, models, and vector databases does Pravin use?',
    answer:
      'Pravin works with LangChain, LangGraph, LlamaIndex, Hugging Face, and Ollama across OpenAI, Claude, Gemini, Llama, and DeepSeek models, paired with Qdrant and Pinecone vector stores.',
  },
  {
    question: 'Does Pravin have experience with backend, frontend, and cloud deployment?',
    answer:
      'Yes. He builds microservices with Python (FastAPI, Django REST Framework) and Node.js, frontends with React.js and Next.js, databases with PostgreSQL, MongoDB, and Redis, and deploys on GCP (Cloud Run) and AWS using Docker and Kubernetes.',
  },
  {
    question: 'How can recruiters or hiring managers schedule an interview?',
    answer:
      'Recruiters can download his resume directly from the portfolio, reach out via the Contact page, email pravinsarule617@gmail.com, or call +91 7499303475.',
  },
];
