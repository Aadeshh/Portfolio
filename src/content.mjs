export const links = {
  email: 'athoppae@gmail.com',
  github: 'https://github.com/Aadeshh',
  linkedin: 'https://linkedin.com/in/aadesh-thoppae-5b10311b4/',
};

export const projects = [
  {
    id: 'geothread',
    name: 'GeoThread',
    role: 'Founding AI Engineer',
    title: 'How do you make inspection reports easier to write without changing the facts?',
    summary: 'I shipped two tools for property inspectors: voice-to-form entry and AI-assisted text revision that flags changes to measurements or units.',
    diagram: {
      caption: 'Two shipped features in the inspection report workflow',
      source: 'Inspection report form',
      options: ['Dictate notes to fill fields', 'Revise text and check measurements'],
    },
    sections: [
      ['Voice-to-form entry', 'I shipped voice-to-text in the React Native app. On-device speech recognition transcribes notes, then an LLM routes the transcript to report fields. High-confidence suggestions auto-fill the form. The rest go into a one-tap review flow.'],
      ['Text revision with a factual check', 'I shipped report-field revision using Gemini structured output and the Vercel AI SDK. The feature compares measurements and units in the revised text with the original and flags any drift.'],
      ['Design work for report review', 'I designed a PDF parsing and pre-review flagging pipeline, including checks across photos, sensor readings, and text. I modeled processing costs across AWS Textract, Google Document AI, and Claude Vision and found a roughly 30× difference across options.'],
    ],
    stack: ['React Native', 'On-device speech recognition', 'Gemini structured output', 'Vercel AI SDK', 'Document AI'],
  },
  {
    id: 'sentinels',
    name: 'Sentinels',
    role: 'Independent project',
    title: 'Can a second agent catch what the first one gets wrong?',
    summary: 'I built a scheduled financial analysis system with an analyst–critic loop and measured what the extra review bought me.',
    evidence: '~15%',
    evidenceLabel: 'fewer hallucinated sentiment signals vs. a single agent on a 200-query evaluation',
    diagram: {
      caption: 'The scheduled analysis flow',
      source: 'EventBridge',
      options: ['Analyst drafts', 'Critic reviews', 'Analyst revises'],
      sequence: true,
    },
    sections: [
      ['The problem', 'A daily market brief is only useful if readers can trust the claims in it. I wanted to see whether giving a second agent a specific review job would cut unsupported claims.'],
      ['The design', 'I built a cyclic LangGraph workflow where the analyst drafts the brief and the critic checks it before the analyst revises. I ran the system on AWS Lambda and used EventBridge to trigger the workflow on a schedule.'],
      ['What I measured', 'The analyst–critic loop produced about 15% fewer hallucinated sentiment signals than the single-agent baseline on a 200-query evaluation set. Replacing polling with scheduled EventBridge triggers and sending simpler tasks to a smaller model tier cut steady-state inference cost by about 40%, to under $0.04 per query.'],
    ],
    stack: ['Python', 'LangGraph', 'AWS Lambda', 'EventBridge', 'LLM evaluation'],
    code: 'https://github.com/Aadeshh/FinancialAgent',
  },
  {
    id: 'desi',
    name: 'DESI Spectra',
    role: 'Research project',
    title: 'What did the model actually learn about galaxy spectra?',
    summary: 'I pretrained a transformer on astronomical spectra, then tested whether what it learned transferred to redshift prediction.',
    evidence: '~100×',
    evidenceLabel: 'better masked-spectrum reconstruction than a random baseline',
    diagram: {
      caption: 'Pretraining and the downstream test',
      source: 'DESI spectra',
      options: ['Mask parts of the spectrum', 'Reconstruct the missing signal', 'Test redshift prediction'],
      sequence: true,
    },
    sections: [
      ['The experiment', 'I built a 21-million-parameter transformer from scratch in PyTorch. I pretrained it with a two-phase masked-modeling curriculum that asked it to reconstruct parts of galaxy spectra.'],
      ['What worked', 'On masked-spectrum reconstruction, the model performed roughly 100× better than a random baseline. I then adapted the representation for redshift estimation to see whether the pretraining transferred.'],
      ['What I learned', 'Redshift prediction was weak despite the reconstruction gains. The gap is the result I’d build on. For a follow-up, I’d compare against a stronger baseline and test objectives that put more weight on spectral features relevant to redshift.'],
    ],
    stack: ['Python', 'PyTorch', 'Transformers', 'Self-supervised learning'],
    code: 'https://github.com/aadeshh/desi-spectra-foundation-model',
  },
  {
    id: 'eduforge',
    name: 'EduForge',
    role: 'USF team project',
    title: 'How do you make an AI study tool feel quick enough to practice with?',
    summary: 'I worked on model routing, reusable PDF context, and code execution for an AI-powered learning companion.',
    evidence: '~60%',
    evidenceLabel: 'lower p95 latency with answer quality preserved on a domain-specific evaluation set',
    diagram: {
      caption: 'Two model routes in the learning companion',
      source: 'Study task',
      options: ['Gemini Flash for fast tasks', 'Gemini Pro for complex tasks'],
    },
    sections: [
      ['The workflow', 'Students could bring lecture notes, generate study material, and practice coding questions. Those interactions placed different demands on response time, reasoning, and feedback.'],
      ['The design', 'I routed latency-sensitive requests to Gemini Flash and more complex requests to Gemini Pro. That reduced p95 latency by about 60% while preserving answer quality on a domain-specific evaluation set. A session-scoped retrieval cache reused processed PDF context on repeated queries.'],
      ['Running student code', 'I worked on a Java code execution engine so the app could run submissions and return feedback as part of a practice session.'],
    ],
    stack: ['Java', 'Spring Boot', 'Next.js', 'LangChain4j', 'Gemini', 'RAG'],
    code: 'https://github.com/AadeshThoppae/AI-Learning-Companion',
  },
];

export const experience = [
  {
    company: 'GeoThread',
    role: 'Founding AI Engineer',
    dates: 'May 2026 – Present',
    highlights: [
      'Shipped voice-to-form entry in the React Native app. On-device speech recognition transcribes dictated inspection notes, then an LLM routes the text to report fields. High-confidence suggestions auto-fill the form, with a one-tap review flow for the rest.',
      'Shipped AI-assisted revision for inspection report fields using Gemini structured output and the Vercel AI SDK. The feature checks the revision against the original and flags changes to measurements or units.',
      'Designed a PDF parsing and pre-review flagging pipeline with consistency checks across photos, sensor readings, and report text. Modeled processing costs across AWS Textract, Google Document AI, and Claude Vision and found a roughly 30× difference across options.',
    ],
    stack: ['React Native', 'Gemini', 'Vercel AI SDK', 'Document AI'],
  },
  {
    company: 'University of San Francisco',
    role: 'Student Research Assistant, Center for Law, Tech, and Social Good',
    dates: 'Jan 2026 – Present',
    highlights: [
      'Deployed and maintained an XRP Ledger validator as part of a grant-funded initiative exploring how decentralized infrastructure can serve public interests.',
      'Organized a campus-wide Blockchain for Social Good hackathon. Led technical programming, speaker outreach, and promotion.',
      'Created hands-on challenges and workshops that gave students experience working with live XRP Ledger infrastructure.',
    ],
    stack: ['XRP Ledger', 'Node.js', 'TypeScript'],
  },
  {
    company: 'Soundromeda',
    role: 'Lead Software Developer',
    dates: 'Aug 2024 – Aug 2025',
    highlights: [
      'Architected the REST APIs and backend services for Odyssey, a music discovery and gaming platform. The backend supported concurrent music streaming with sub-second response times and 99.9% uptime.',
      'Built authentication and checkout flows. Integrated Coinbase wallet support and Stripe checkout to connect Web3 wallets with traditional payments.',
      'Worked with leadership to define product requirements and turn roadmap priorities into engineering plans across the team.',
    ],
    stack: ['TypeScript', 'Next.js', 'REST APIs', 'Stripe', 'Coinbase OnchainKit'],
  },
  {
    company: 'UC Davis',
    role: 'Cybersecurity Lab Assistant',
    dates: 'Aug 2023 – Jun 2024',
    highlights: [
      'Initiated and led a multiyear research project to design a secure electronic voting system.',
      'Worked with professors and researchers on the GEMSOS security kernel and translated security protocol research into a working voting prototype.',
    ],
    stack: ['GEMSOS', 'C++', 'Security protocols'],
  },
  {
    company: 'IOURING',
    role: 'Software Engineering Intern',
    dates: 'Aug 2023 – Oct 2023',
    highlights: [
      'Built a Go client–server application with client pooling to reuse connections and MySQL for persistent storage.',
      'Designed a REST API for creating, organizing, and managing tasks.',
    ],
    stack: ['Go', 'MySQL', 'REST APIs', 'Client pooling'],
  },
  {
    company: 'UC Davis EcoCAR',
    role: 'Developer, Connected and Autonomous Vehicles Team',
    dates: 'Jun 2023 – Jun 2024',
    highlights: [
      'Benchmarked the electric vehicle’s camera and radar sensor fusion, then optimized the system to improve reliability by 20% on competition test routes.',
      'Coordinated with hardware, software, and safety teams to align autonomous vehicle features with competition requirements and safety rules.',
    ],
    stack: ['Python', 'C++', 'MATLAB', 'RTMaps', 'Sensor fusion'],
  },
];
