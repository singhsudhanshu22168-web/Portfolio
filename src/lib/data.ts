export const profile = {
  name: "Sudhanshu Singh",
  title: "Frontend Developer",
  email: "singhsudhanshu22168@gmail.com",
  educationSummary: "B.Tech CSE · R.R. Institute of Modern Technology, AKTU",
  location: "Lucknow, India",
  linkedin: "https://www.linkedin.com/in/sudhanshu-singh-developer/",
  github: "https://github.com/sudhanshu-singh-developer",
  portrait: "/images/sudhanshu-singh-frontend-developer.jpg",
};

export const highlights = [
  { value: 3, decimals: 0, label: "Featured Projects", detail: "Landing Page, Code Analyzer & Voice Agent" },
  { value: 5, decimals: 0, label: "Certificates", detail: "EY & Microsoft, INDIAai & Meta, Murf AI, RRGI & MLH" },
  { value: 3, decimals: 0, label: "Hackathons & Tech Events", detail: "RRGI Innovathon 2026, Nerds Hack Days & Android Nova 2.0" },
  { value: 7.5, decimals: 1, label: "B.Tech CGPA", detail: "CSE · R.R. Institute of Modern Technology, AKTU" },
];

export type Project = {
  id: string;
  title: string;
  kind: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  cover: { bg: string; fg: string; accent: string };
};

export const projects: Project[] = [
  {
    id: "landing-page",
    title: "Landing Page",
    kind: "Interactive Web UI · React & Three.js",
    summary: "An editorial salon landing page with 3D WebGL visuals, scroll-driven sections and a multi-step booking flow.",
    problem: "Promotional service websites often rely on static layouts that fail to create a strong visual impression across screen sizes.",
    solution: "Built a responsive React and TypeScript interface using Three.js (React Three Fiber), Framer Motion, Tailwind CSS, a before/after slider and a booking modal.",
    result: "Delivers smooth interactive storytelling and responsive layouts tailored for desktop and mobile browsers.",
    stack: ["React", "TypeScript", "Three.js", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/singhsudhanshu22168-web/Landing-Page",
    cover: { bg: "#FF6B4A", fg: "#FFF8EC", accent: "#1B1A17" },
  },
  {
    id: "code-analyzer",
    title: "Code Analyzer",
    kind: "Learning Platform · CodeMentor",
    summary: "A hint-first code analyzer and learning platform that builds a persistent Debugging DNA profile from real test runs.",
    problem: "Beginners often copy-paste corrected code from AI tools without understanding why their original logic failed.",
    solution: "Created a web interface with an in-browser editor, an 8-stage hint progression in English and Hinglish, mistake classification and isolated C, Python and Java test execution.",
    result: "Tracks recorded error categories and solve progress in SQLite without fabricated metrics.",
    stack: ["HTML5", "CSS3", "JavaScript", "Python", "SQLite"],
    githubUrl: "https://github.com/singhsudhanshu22168-web/CodeAnalyzer-Project-",
    cover: { bg: "#9CC9E8", fg: "#1B1A17", accent: "#FF6B4A" },
  },
  {
    id: "voice-agent",
    title: "Voice Agent",
    kind: "Conversational Studio · Bharat Voice AI",
    summary: "A bilingual voice conversation studio with LiveKit WebRTC, Murf AI voices and specialist agent handoff.",
    problem: "General agricultural voice assistants need a structured way to escalate crop disease queries to a domain specialist.",
    solution: "Built an interactive frontend console with live audio wave states, Devanagari script validation and handoff from Krishi Mitra to the Fasal Doctor specialist.",
    result: "Supports Hindi (Devanagari) and English voice interactions with FastAPI, Node.js, LiveKit and Murf AI TTS.",
    stack: ["HTML5", "CSS3", "JavaScript", "Python", "FastAPI", "Murf AI"],
    githubUrl: "https://github.com/singhsudhanshu22168-web/Voice-Agent-Day9",
    cover: { bg: "#FFE3DA", fg: "#1B1A17", accent: "#FF6B4A" },
  },
];

export type EventItem = {
  category: "Hackathon" | "Tech Event" | "Community";
  title: string;
  org: string;
  when: string;
  points: string[];
  image: string;
  alt: string;
};

export const eventsList: EventItem[] = [
  {
    category: "Tech Event",
    title: "Android Nova 2.0",
    org: "Android Lucknow · In association with LPCPS & CIC",
    when: "July 17, 2026",
    image: "/images/event-android-nova-2-lucknow.jpg",
    alt: "Sudhanshu Singh standing beside the Android Nova 2.0 event banner on 17th July 2026 in Lucknow",
    points: [
      "Attended Android Nova 2.0 (Learn | Code | Build) organized by Android Lucknow in association with LPCPS and CIC.",
    ],
  },
  {
    category: "Hackathon",
    title: "RRGI Innovathon 2026",
    org: "R.R. Group of Institutions · Powered by Ola Krutrim & Trainx",
    when: "April 16–18, 2026",
    image: "/images/event-rrgi-innovathon-2026.jpg",
    alt: "Sudhanshu Singh and teammates at RRGI Innovathon 2026 hackathon banner powered by Ola Krutrim",
    points: [
      "Participated in the Pan Uttar Pradesh Hackathon at R.R. Institute of Modern Technology, Lucknow with Team Agrineers.",
    ],
  },
  {
    category: "Hackathon",
    title: "Nerds Hack Days Lucknow",
    org: "Nerds Room & Major League Hacking (MLH) · PW Institute of Innovation",
    when: "Hackathon",
    image: "/images/event-nerds-hack-days-lucknow-group.jpg",
    alt: "Participants holding certificates at Nerds Hack Days Lucknow supported by Major League Hacking",
    points: [
      "Participated in Nerds Hack Days (Lucknow), organized by Nerds Room and supported by Major League Hacking (MLH) at PW Institute of Innovation.",
    ],
  },
  {
    category: "Community",
    title: "Hacklance Core Team",
    org: "R.R. Institute of Modern Technology",
    when: "Community",
    image: "/images/community-hacklance-core-team-rrimt.jpg",
    alt: "Group photograph of the Hacklance core team at R.R. Institute of Modern Technology",
    points: [
      "A group photograph of the Hacklance core team at R.R. Institute of Modern Technology.",
    ],
  },
];

export type CertificationItem = {
  title: string;
  issuer: string;
  detail: string;
  when?: string;
  image: string;
  alt: string;
};

export const certifications: CertificationItem[] = [
  {
    title: "AI Skills Passport",
    issuer: "EY & Microsoft",
    detail: "Certificate of Completion for the AI Skills Passport course covering employability and technology modules.",
    image: "/images/cert-ey-microsoft-ai-skills-passport.jpg",
    alt: "EY and Microsoft AI Skills Passport Certificate of Completion awarded to Sudhanshu Singh",
  },
  {
    title: "LLM for Young Developers: Foundational Course",
    issuer: "INDIAai, Meta, AICTE & Nasscom",
    when: "22 Jun 2026",
    detail: "Certificate of Participation for completing the foundational LLM course under FutureSkills Prime.",
    image: "/images/cert-indiaai-meta-llm-young-developers.jpg",
    alt: "INDIAai, Meta, AICTE and Nasscom Certificate of Participation to Sudhanshu Singh for LLM For Young Developers",
  },
  {
    title: "10 Days of Voice Agents",
    issuer: "Murf AI",
    when: "August 2026",
    detail: "Certificate of Participation for completing the #VoiceForBharat Edition 10 Days of Voice Agents challenge.",
    image: "/images/cert-murf-ai-10-days-voice-agents.jpg",
    alt: "Murf AI Certificate of Participation presented to Sudhanshu Singh for 10 Days Of Voice Agents in August 2026",
  },
  {
    title: "RRGI Innovathon 2026 — Team Agrineers",
    issuer: "R.R. Group of Institutions & Ola Krutrim",
    when: "April 16–18, 2026",
    detail: "Certificate of Participation for Team Agrineers at R.R. Institute of Modern Technology, Lucknow.",
    image: "/images/cert-rrgi-innovathon-2026-agrineers.jpg",
    alt: "Certificate of Participation awarded to Sudhanshu Singh for Team Agrineers at RRGI Innovathon 2026",
  },
  {
    title: "Nerds Hack Days Lucknow",
    issuer: "Nerds Room & MLH",
    detail: "Certificate of Participation organized by Nerds Room and supported by Major League Hacking (MLH).",
    image: "/images/cert-nerds-hack-days-lucknow-mlh.jpg",
    alt: "Certificate of Participation presented to Sudhanshu Singh for Nerds Hack Days Lucknow by Nerds Room and MLH",
  },
];

export const skillGroups: { name: string; items: { n: string; logo?: string }[] }[] = [
  {
    name: "Frontend",
    items: [
      { n: "HTML5" },
      { n: "CSS3" },
      { n: "JavaScript", logo: "javascript" },
      { n: "React.js", logo: "react" },
      { n: "Tailwind CSS" },
    ],
  },
  {
    name: "UI & Integration",
    items: [
      { n: "Responsive Web Design" },
      { n: "UI/UX Implementation" },
      { n: "REST API Integration" },
    ],
  },
  {
    name: "Tools & Deployment",
    items: [
      { n: "Git", logo: "git" },
      { n: "GitHub", logo: "github" },
      { n: "Vercel Deployment", logo: "vercel" },
    ],
  },
];

export type GalleryItem = {
  title: string;
  category: "Hackathon" | "Tech Event" | "Community";
  detail: string;
  image: string;
  alt: string;
};

export const eventGallery: GalleryItem[] = [
  {
    title: "RRGI Innovathon 2026",
    category: "Hackathon",
    detail: "April 16–18, 2026 · Pan Uttar Pradesh Hackathon powered by Ola Krutrim at R.R. Group of Institutions.",
    image: "/images/event-rrgi-innovathon-2026.jpg",
    alt: "Sudhanshu Singh and teammates at RRGI Innovathon 2026 hackathon banner powered by Ola Krutrim",
  },
  {
    title: "Nerds Hack Days Lucknow",
    category: "Hackathon",
    detail: "Organized by Nerds Room and supported by MLH at PW Institute of Innovation, Lucknow.",
    image: "/images/event-nerds-hack-days-lucknow-group.jpg",
    alt: "Participants holding certificates at Nerds Hack Days Lucknow supported by Major League Hacking",
  },
  {
    title: "Nerds Hack Days — Recognition",
    category: "Hackathon",
    detail: "With a teammate after receiving the participation certificate at Nerds Hack Days Lucknow.",
    image: "/images/event-nerds-hack-days-certificate.jpg",
    alt: "Sudhanshu Singh holding the Nerds Hack Days Lucknow participation certificate with a teammate",
  },
  {
    title: "Android Nova 2.0",
    category: "Tech Event",
    detail: "July 17, 2026 · Developer event presented by Android Lucknow in association with LPCPS and CIC.",
    image: "/images/event-android-nova-2-lucknow.jpg",
    alt: "Sudhanshu Singh standing beside the Android Nova 2.0 event banner on 17th July 2026 in Lucknow",
  },
  {
    title: "Hacklance Core Team",
    category: "Community",
    detail: "A group photograph of the Hacklance core team at R.R. Institute of Modern Technology.",
    image: "/images/community-hacklance-core-team-rrimt.jpg",
    alt: "Group photograph of the Hacklance core team at R.R. Institute of Modern Technology",
  },
];

export const education = [
  {
    t: "B.Tech – Computer Science and Engineering",
    o: "R.R. Institute of Modern Technology · AKTU",
    d: "CGPA: 7.5",
  },
  {
    t: "Class 12 – CBSE",
    o: "S.S. International School",
    d: "Senior Secondary",
  },
  {
    t: "Class 10 – CBSE",
    o: "S.S. International School",
    d: "Secondary",
  },
];
