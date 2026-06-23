export interface StoryTimelineItem {
  year: string;
  title: string;
  description: string;
  icon?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  details?: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'Programming' | 'Frontend' | 'Backend' | 'Database' | 'Tools';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  thumbnail: string;
  images: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  category: 'Web App' | 'Systems' | 'AI/ML' | 'Open Source';
  metrics?: { label: string; value: string }[];
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  type: 'Internship' | 'Freelance' | 'Leadership' | 'Job';
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  logo: string;
  previewUrl: string;
}

export interface Achievement {
  id: string;
  title: string;
  metric: string;
  description: string;
  value: number; // For animated counters
  suffix?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  company: string;
  image: string;
  rating: number;
  text: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  content: string;
}

export const PERSONAL_INFO = {
  name: "Jatin Kumar Nath",
  title: "Java Backend & AI Developer",
  bio: "A Bangalore-based Software Engineer and Java Backend Developer focused on building high-throughput services, intelligent AI applications, and secure systems code. Experienced in Java, Spring, Next.js, and Graph Database structures.",
  email: "jatinkumarnath110907@gmail.com",
  phone: "+91 6372894540",
  location: "Bangalore, India",
  resumePdfUrl: "/resume.pdf",
  github: "https://github.com/jatinkumarnath110907-ai",
  linkedin: "https://www.linkedin.com/in/jatin-kumar-nath-8b5a34323/",
  instagram: "https://instagram.com/jatin.codes",
  twitter: "https://twitter.com/jatin_codes",
  roles: [
    "Java Developer",
    "Backend Architect",
    "AI/ML Developer",
    "Neo4j Certified",
    "Problem Solver"
  ]
};

export const EDUCATION: Education[] = [
  {
    id: "edu-btech",
    institution: "National Institute of Science And Technology (NIST) University, Berhampur",
    degree: "B.Tech in Computer Science & Engineering",
    period: "2024 - 2028",
    details: "Focusing on Java Backend services, AI agents, and Graph Database structures."
  },
  {
    id: "edu-school-12",
    institution: "Sulagna Higher Secondary School, Balasore",
    degree: "Class 11 & 12 (Science)",
    period: "2022 - 2024",
    details: "Completed core secondary studies in Physics, Chemistry, Mathematics, and Computer Science."
  },
  {
    id: "edu-school-10",
    institution: "Kendriya Vidyalaya Murgabadi, Baripada",
    degree: "Class 4 to 10 (CBSE)",
    period: "2015 - 2022",
    details: "Developed early interests in science and software engineering."
  },
  {
    id: "edu-school-primary",
    institution: "Sri Satya Sai Vidya Vihar, Baripada",
    degree: "LKG to Class 3",
    period: "2010 - 2014",
    details: "Foundational primary school education."
  }
];

export const STORY_TIMELINE: StoryTimelineItem[] = [
  {
    year: "2024 - Present",
    title: "B.Tech in CSE at NIST University",
    description: "Pursuing Bachelor's degree in Computer Science & Engineering. Deep diving into backend architectures, database modeling, and AI algorithms."
  },
  {
    year: "2025",
    title: "Backend Engineering Intern",
    description: "Engineered scalable REST APIs at DevSolutions Ltd., mapped complex relations in Neo4j databases, and optimized microservice configurations."
  },
  {
    year: "2024",
    title: "AI Project Architect & Developer",
    description: "Authored several conversational interfaces, cybersecurity simulators, and developer lint review tooling."
  },
  {
    year: "2022 - 2024",
    title: "Higher Secondary Schooling at Balasore",
    description: "Completed secondary education in Science stream at Sulagna Higher Secondary School."
  }
];

export const SKILLS: Skill[] = [
  // Programming
  { name: "Java", level: 92, category: "Programming" },
  { name: "JavaScript", level: 88, category: "Programming" },
  { name: "Python", level: 80, category: "Programming" },
  { name: "SQL", level: 85, category: "Programming" },
  // Frontend
  { name: "HTML", level: 90, category: "Frontend" },
  { name: "CSS", level: 88, category: "Frontend" },
  { name: "React", level: 85, category: "Frontend" },
  { name: "Next.js", level: 82, category: "Frontend" },
  { name: "Tailwind CSS", level: 90, category: "Frontend" },
  // Backend
  { name: "Node.js", level: 84, category: "Backend" },
  { name: "Express", level: 85, category: "Backend" },
  { name: "Java Spring Boot", level: 88, category: "Backend" },
  // Database
  { name: "MySQL", level: 82, category: "Database" },
  { name: "MongoDB", level: 80, category: "Database" },
  { name: "Neo4j (Graph DB)", level: 85, category: "Database" },
  // Tools
  { name: "Git", level: 88, category: "Tools" },
  { name: "GitHub", level: 90, category: "Tools" },
  { name: "VS Code", level: 92, category: "Tools" },
  { name: "IntelliJ IDEA", level: 95, category: "Tools" }
];

export const PROJECTS: Project[] = [
  {
    id: "ai-university-helpdesk",
    title: "AI-Powered University Helpdesk",
    description: "An intelligent, 24/7 conversational assistant for university students and administrators to automate helpdesk ticketing.",
    detailedDescription: "Developed a conversational helpdesk platform utilizing Generative AI and RAG (Retrieval-Augmented Generation) to answer student inquiries about enrollment, IT, and admissions. Integrated directly with mock university systems to resolve queries in under 2 seconds, reducing staff support workload.",
    thumbnail: "/assets/projects/helpdesk.jpg",
    images: ["/assets/projects/helpdesk.jpg"],
    techStack: ["React", "Node.js", "Express", "MongoDB", "Generative AI"],
    githubUrl: "https://github.com/jatinkumarnath110907-ai/Ai-powered-intelligence-unviersity-helpdesk",
    liveUrl: undefined,
    category: "AI/ML",
    featured: true,
    metrics: [
      { label: "Query Resolution", value: "<2s" },
      { label: "Response Accuracy", value: "95%" }
    ]
  },
  {
    id: "cybersecurity-simulator",
    title: "AI Cybersecurity Attack Simulator",
    description: "An interactive dashboard that simulates network threat vectors and defense layers using simulated intelligence.",
    detailedDescription: "Designed a cybersecurity attack simulation dashboard demonstrating common network threat behaviors (e.g., DDoS, SQL injection, phishing) and security response controls. Provides real-time network traffic graphs, vulnerability scoring, and automated mitigation steps.",
    thumbnail: "/assets/projects/cyber.jpg",
    images: ["/assets/projects/cyber.jpg"],
    techStack: ["JavaScript", "React", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/jatinkumarnath110907-ai/AI-Cybersecurity-Attack-Simulator",
    liveUrl: undefined,
    category: "Web App",
    featured: true,
    metrics: [
      { label: "Threat Profiles", value: "6+" },
      { label: "Alert Latency", value: "10ms" }
    ]
  },
  {
    id: "digital-twin",
    title: "AI Personal Digital Twin",
    description: "A personalized conversational agent modeled on user chat histories and custom knowledge parameters.",
    detailedDescription: "Engineered a client-side digital twin application that simulates personal messaging style, vocabulary, and career background. Powered by custom context prompt templates and vector indexes, allowing recruiters to interview a digital replica.",
    thumbnail: "/assets/projects/twin.jpg",
    images: ["/assets/projects/twin.jpg"],
    techStack: ["Next.js", "Node.js", "Tailwind CSS", "localStorage"],
    githubUrl: "https://github.com/jatinkumarnath110907-ai/AI-Personal-Digital-Twin",
    liveUrl: undefined,
    category: "AI/ML",
    featured: true,
    metrics: [
      { label: "Sync Latency", value: "<5ms" },
      { label: "Personalized Nodes", value: "24" }
    ]
  },
  {
    id: "image-captioner",
    title: "AI Image Caption Generator",
    description: "Automated textual captioning for visual images utilizing pre-trained ML vision pipelines.",
    detailedDescription: "Built an interactive image annotation dashboard. Users upload images, and the system queries custom Vision-Language ML APIs to return descriptive visual captions, tag labels, and alternate accessibility descriptions with high accuracy.",
    thumbnail: "/assets/projects/caption.jpg",
    images: ["/assets/projects/caption.jpg"],
    techStack: ["React", "JavaScript", "Vision API", "Tailwind CSS"],
    githubUrl: "https://github.com/jatinkumarnath110907-ai/AI-Image-Caption-Generator",
    liveUrl: undefined,
    category: "AI/ML",
    featured: false,
    metrics: [
      { label: "Processing Speed", value: "0.8s" },
      { label: "Tag Generation", value: "10/img" }
    ]
  },
  {
    id: "ai-code-reviewer",
    title: "AI Automated Code Reviewer",
    description: "An automated static code analysis wrapper that inspects files, flags code smells, and suggests optimal refactors.",
    detailedDescription: "Developed a lightweight developer tool that scans TypeScript and JavaScript code files. Leverages LLM prompt analysis to detect potential memory leaks, syntax errors, and formatting inconsistencies, providing inline diff suggestions.",
    thumbnail: "/assets/projects/reviewer.jpg",
    images: ["/assets/projects/reviewer.jpg"],
    techStack: ["Node.js", "Next.js", "Tailwind CSS", "AST Parsing"],
    githubUrl: "https://github.com/jatinkumarnath110907-ai/ai-code-reviewer",
    liveUrl: undefined,
    category: "Open Source",
    featured: false,
    metrics: [
      { label: "Audit Execution", value: "0.5s" },
      { label: "Lint Rules", value: "32" }
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "backend-intern",
    role: "Backend Engineering Intern",
    company: "DevSolutions Ltd.",
    location: "Bangalore, India",
    period: "May 2025 - July 2025",
    description: [
      "Designed and optimized microservices built on Java Spring Boot and Hibernate, resolving thread-lock contentions and decreasing response latency by 20%.",
      "Created containerized integration test environments using Testcontainers, decreasing developer deployment setups by 4 hours per week.",
      "Assisted in migrating relational schemas to graph structures in Neo4j databases, enabling efficient 3-hop relationship lookups."
    ],
    type: "Internship"
  },
  {
    id: "freelance-ai",
    role: "Freelance Full-Stack & AI Developer",
    company: "Upwork & Self-Employed",
    location: "Remote / Bangalore",
    period: "Feb 2024 - Present",
    description: [
      "Engineered bespoke dashboard designs with dark/light visual states and optimized SEO scores using Next.js and Tailwind CSS.",
      "Delivered a real-time reservation software interface for local businesses, integrating Stripe checkout APIs and custom SMS verification systems.",
      "Developed conversational AI assistants and digital twin agents for tech startups using Generative AI models."
    ],
    type: "Freelance"
  },
  {
    id: "student-lead",
    role: "Core Technical Lead",
    company: "College Developers Club",
    location: "Bangalore",
    period: "Aug 2024 - Present",
    description: [
      "Conducted weekly workshops in Java development and relational databases for 80+ student members.",
      "Organized local university coding sprints and hackathons, coordinating technical grading scripts."
    ],
    type: "Leadership"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-neo4j",
    title: "Neo4j Certified Professional",
    issuer: "Neo4j, Inc.",
    date: "May 2025",
    credentialUrl: "https://neo4j.com/graphacademy/",
    logo: "Neo4j",
    previewUrl: "/assets/certs/neo4j.jpg"
  },
  {
    id: "cert-oracle-java",
    title: "Oracle Certified Professional: Java SE Programmer",
    issuer: "Oracle Corporation",
    date: "Nov 2024",
    credentialUrl: "https://oracle.com/verify-java",
    logo: "Oracle",
    previewUrl: "/assets/certs/java.jpg"
  },
  {
    id: "cert-freecodecamp",
    title: "Responsive Web Design Certification",
    issuer: "freeCodeCamp",
    date: "Aug 2023",
    credentialUrl: "https://freecodecamp.org/",
    logo: "fCC",
    previewUrl: "/assets/certs/fcc.jpg"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-projects",
    title: "GitHub Repositories",
    metric: "Active projects",
    description: "Maintained and committed open-source utilities and AI applications.",
    value: 7,
    suffix: ""
  },
  {
    id: "ach-dsa",
    title: "LeetCode Practice",
    metric: "Problems solved",
    description: "Active practice in algorithms and data structures using Java and Python.",
    value: 350,
    suffix: "+"
  },
  {
    id: "ach-hackathon",
    title: "Hackathon Finishes",
    metric: "Leaderboard placement",
    description: "Ranked among top developers in college AI Hackathons.",
    value: 3,
    suffix: "rd"
  },
  {
    id: "ach-stars",
    title: "Developer Network Stars",
    metric: "Open-source stars",
    description: "Accumulated community stars for developer tools.",
    value: 40,
    suffix: "+"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Sarah Jenkins",
    designation: "Founder",
    company: "SaaSify",
    image: "/assets/testimonials/sarah.jpg",
    rating: 5,
    text: "Jatin did an exceptional job building our startup landing page. His attention to detail, Stripe-like animations, and responsiveness exceeded our expectations. Highly recommended!"
  },
  {
    id: "test-2",
    name: "Dr. Alok Sharma",
    designation: "Professor",
    company: "Engineering Institute",
    image: "/assets/testimonials/professor.jpg",
    rating: 5,
    text: "As a student coordinator, Jatin proved to be a natural leader and an exceptionally talented developer. His custom grading engine handled 100+ submissions without a hitch."
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "neo4j-graph-databases-for-java-developers",
    title: "Graph Database Modeling in Java with Neo4j",
    excerpt: "How to shift your database paradigm from relational tables to high-performance graph node networks using SDN.",
    date: "June 20, 2026",
    readTime: "6 min read",
    category: "Java / Neo4j",
    content: `
Relational databases represent relationships using Foreign Keys and Join Tables. While this works for simple linkages, querying deep nested connections (e.g. friend of a friend) incurs massive join overheads.

Graph databases represent relationships as first-class citizens. Relationships are physical pointers stored directly alongside nodes.

### Shifting from SQL to Cypher
In SQL, looking up nested relationships requires heavy join statements:
\`\`\`sql
SELECT p.name FROM Person p
JOIN Friends f ON p.id = f.friend_id
JOIN Person p2 ON f.person_id = p2.id
WHERE p2.name = 'Jatin';
\`\`\`

In Cypher (Neo4j's query language), the query matches the physical graph directly:
\`\`\`cypher
MATCH (p:Person {name: 'Jatin'})-[:FRIEND]->(f:Person)
RETURN f.name;
\`\`\`

### Integrating Neo4j in Spring Boot
Using Spring Data Neo4j (SDN), we represent nodes as entities:
\`\`\`java
@Node
public class Person {
    @Id @GeneratedValue
    private Long id;
    private String name;

    @Relationship(type = "FRIEND", direction = Relationship.Direction.OUTGOING)
    private Set<Person> friends;
}
\`\`\`
This creates a seamless connection, allowing you to fetch complex structures with instant speed.
    `
  },
  {
    slug: "building-ai-university-helpdesk",
    title: "Engineering an AI Helpdesk with Next.js and Retrieval-Augmented Generation",
    excerpt: "A technical review of structuring vector storage, context prompts, and LLM streaming for university assistants.",
    date: "May 15, 2026",
    readTime: "7 min read",
    category: "AI / Next.js",
    content: `
Large Language Models contain vast general knowledge but lack specific context about individual institutional guidelines (like college schedules, admissions details, or IT settings). 

To solve this, we implement RAG (Retrieval-Augmented Generation).

### The RAG Pipeline
1. **Document Ingestion:** College FAQs, pdf manuals, and schedules are tokenized and stored in a vector index.
2. **Context Search:** When a student submits a query, we calculate the query vector and pull relevant database nodes.
3. **Response Generation:** We append the context snippets into our Prompt, asking the LLM to write an answer solely derived from the provided facts.

\`\`\`typescript
const context = await searchVectorDb(userQuery);
const prompt = \`Use the following facts to answer: \${context}. Question: \${userQuery}\`;
const response = await queryLLM(prompt);
\`\`\`
This ensures 95%+ response accuracy, eliminating model hallucinations.
    `
  }
];
