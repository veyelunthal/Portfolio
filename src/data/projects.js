export const PROJECTS = [
  {
    id: 'pulsework-ai',
    title: 'PulseWork AI',
    category: 'Full-Stack',
    description:
      'Full-stack task management and productivity application built to streamline daily workflows, task prioritization, and team execution.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    previewGradient: 'linear-gradient(135deg, rgba(139,92,246,0.42), rgba(59,130,246,0.34))',
    previewSnippet: 'tasks.sync({ priority: "high", mode: "focus" })',
    githubUrl: '', // Replace with actual GitHub repository URL
    liveUrl: '', // Replace with actual live demo URL
  },
  {
    id: 'namma-biz',
    title: 'Namma Biz',
    category: 'AI & ML',
    description:
      'Offline-first multilingual AI-powered MSME business advisor helping small businesses manage sales, inventory, finances, reminders, and actionable business insights.',
    techStack: ['React', 'Python', 'Flask', 'AI/ML'],
    previewGradient: 'linear-gradient(135deg, rgba(6,182,212,0.42), rgba(139,92,246,0.34))',
    previewSnippet: 'advisor.insights({ offline: true, lang: "multi" })',
    githubUrl: '', // Replace with actual GitHub repository URL
    liveUrl: '', // Replace with actual live demo URL
  },
  {
    id: 'smart-parking-system',
    title: 'Smart Parking System',
    category: 'Systems & Vision',
    description:
      'Intelligent parking solution combining YOLO object detection, Arduino ultrasonic sensors, and a Flask backend for real-time parking slot monitoring and availability detection.',
    techStack: ['YOLO', 'Arduino', 'Ultrasonic Sensors', 'Flask', 'Python'],
    previewGradient: 'linear-gradient(135deg, rgba(59,130,246,0.44), rgba(6,182,212,0.34))',
    previewSnippet: 'yolo.detectSlots() + arduino.ultrasonicRead()',
    githubUrl: '', // Replace with actual GitHub repository URL
    liveUrl: '', // Replace with actual live demo URL
  },
  {
    id: 'ai-finance-controller',
    title: 'AI Finance Controller',
    category: 'AI & ML',
    description:
      'AI-powered financial insights and settlement analysis platform delivering fast automated expense summaries and actionable financial breakdowns.',
    techStack: ['FastAPI', 'React', 'Groq API'],
    previewGradient: 'linear-gradient(135deg, rgba(139,92,246,0.42), rgba(6,182,212,0.34))',
    previewSnippet: 'POST /api/settlements -> groq.analyze()',
    githubUrl: '', // Replace with actual GitHub repository URL
    liveUrl: '', // Replace with actual live demo URL
  },
  {
    id: 'sentiment-analysis-dashboard',
    title: 'Sentiment Analysis Dashboard',
    category: 'AI & ML',
    description:
      'Machine learning-based sentiment classification dashboard powered by TF-IDF vectorization and Logistic Regression, complete with interactive Chart.js analytics.',
    techStack: ['Flask', 'Python', 'TF-IDF', 'Logistic Regression', 'SQLite', 'Chart.js'],
    previewGradient: 'linear-gradient(135deg, rgba(59,130,246,0.4), rgba(139,92,246,0.38))',
    previewSnippet: 'pipeline(TfidfVectorizer(), LogisticRegression())',
    githubUrl: '', // Replace with actual GitHub repository URL
    liveUrl: '', // Replace with actual live demo URL
  },
];
