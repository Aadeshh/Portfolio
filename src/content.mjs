export const links = {
  email: 'mailto:athoppae@gmail.com',
  github: 'https://github.com/Aadeshh',
  linkedin: 'https://linkedin.com/in/aadesh-thoppae-5b10311b4/',
};

export const projects = [
  {
    id: 'geothread',
    name: 'GeoThread',
    area: 'Property inspection',
    role: 'Founding AI Engineer',
    title: 'What would it cost to review every inspection report with AI?',
    summary: 'I compared three document-processing approaches to scope AI-assisted review for an early-stage inspection platform.',
    evidence: '~30×',
    evidenceLabel: 'difference in modeled processing cost across options',
    diagram: {
      caption: 'Three approaches compared in the cost model',
      source: 'Inspection report',
      options: ['AWS Textract', 'Google Document AI', 'Claude Vision'],
    },
    sections: [
      ['The workflow', 'Inspection reports bring together text, photos, and sensor readings. I worked on parsing PDFs and flagging possible discrepancies before a reviewer reads the report. The reviewer would decide which flags warranted a closer look.'],
      ['The decision', 'I built a cost model across Textract, Document AI, and Claude Vision. The estimates revealed a roughly 30× cost lever across the options, giving the team a way to scope the MVP and weigh where vision was worth paying for.'],
      ['What I explored next', 'I prototyped checks that cross-reference photos, readings, and report text. I also explored a Postgres migration with Drizzle. The deeper AI work was deferred while the team focused on the customer MVP.'],
    ],
    stack: ['Document AI', 'Multimodal evaluation', 'Cost modeling', 'Postgres', 'Drizzle'],
  },
  {
    id: 'sentinels',
    name: 'Sentinels',
    area: 'Agents and cloud infrastructure',
    role: 'Independent project',
    title: 'Can a second agent catch what the first one gets wrong?',
    summary: 'I built a scheduled financial analysis system with an analyst–critic loop and measured what the extra review bought me.',
    evidence: '~15%',
    evidenceLabel: 'fewer hallucinations in project evaluation',
    diagram: {
      caption: 'The scheduled analysis flow',
      source: 'EventBridge',
      options: ['Analyst drafts', 'Critic reviews', 'Analyst revises'],
      sequence: true,
    },
    sections: [
      ['The problem', 'A daily market brief is only useful if readers can trust the claims in it. I wanted to see whether giving a second agent a specific review job would cut unsupported claims.'],
      ['The design', 'I built a cyclic LangGraph workflow where the analyst drafts the brief and the critic checks it before the analyst revises. I ran the system on AWS Lambda and used EventBridge to trigger the workflow on a schedule.'],
      ['What I measured', 'The analyst–critic loop produced about 15% fewer hallucinations in my evaluation. Moving to an EventBridge push schedule cut costs by about 40% in the project.'],
    ],
    stack: ['Python', 'LangGraph', 'AWS Lambda', 'EventBridge', 'LLM evaluation'],
    code: 'https://github.com/Aadeshh/FinancialAgent',
  },
  {
    id: 'desi',
    name: 'DESI Spectra',
    area: 'Machine learning research',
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
  },
  {
    id: 'eduforge',
    name: 'EduForge',
    area: 'AI and full-stack engineering',
    role: 'USF team project',
    title: 'How do you make an AI study tool feel quick enough to practice with?',
    summary: 'I worked on model routing, reusable PDF context, and code execution for an AI-powered learning companion.',
    diagram: {
      caption: 'Two model routes in the learning companion',
      source: 'Study task',
      options: ['Gemini Flash for fast tasks', 'Gemini Pro for complex tasks'],
    },
    sections: [
      ['The workflow', 'Students could bring lecture notes, generate study material, and practice coding questions. Those interactions placed different demands on response time, reasoning, and feedback.'],
      ['The design', 'I routed latency-sensitive requests to Gemini Flash and more complex requests to Gemini Pro. A session-scoped retrieval cache reused processed PDF context when students returned to the same material.'],
      ['Running student code', 'I worked on a Java code execution engine so the app could run submissions and return feedback as part of a practice session.'],
    ],
    stack: ['Java', 'Spring Boot', 'Next.js', 'LangChain4j', 'Gemini', 'RAG'],
    code: 'https://github.com/AadeshThoppae/AI-Learning-Companion',
  },
];

export const experience = [
  ['GeoThread', 'Founding AI Engineer', 'Designed document parsing and pre-review issue flagging for property inspections.'],
  ['University of San Francisco', 'Student Research Assistant', 'Maintained an XRPL validator and helped organize a Blockchain for Social Good hackathon.'],
  ['Soundromeda', 'Lead Software Developer', 'Led development of Odyssey, a music discovery and gaming platform. Built authentication, wallet integration, and checkout.'],
  ['UC Davis', 'Cybersecurity Lab Assistant', 'Worked on the GEMSOS security kernel and helped lay the groundwork for a secure voting project.'],
  ['IOURING', 'Software Engineering Intern', 'Built a Go client–server application and a MySQL-backed REST API.'],
  ['UC Davis EcoCAR', 'Connected and Autonomous Vehicles Team', 'Worked on camera and radar sensor fusion for an electric vehicle competition.'],
];
