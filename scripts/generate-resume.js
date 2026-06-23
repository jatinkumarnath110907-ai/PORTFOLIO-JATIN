const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Ensure public directory exists
const publicDir = path.join(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const outputPath = path.join(publicDir, 'resume.pdf');
const doc = new PDFDocument({
  size: 'A4',
  margins: {
    top: 40,
    bottom: 40,
    left: 45,
    right: 45
  }
});

doc.pipe(fs.createWriteStream(outputPath));

// Define professional color palette
const PRIMARY_COLOR = '#059669';    // Sleek Emerald Green
const TEXT_DARK = '#1a1a1a';        // Off-black for body text
const TEXT_MUTED = '#555555';       // Dark grey for subtext
const BORDER_COLOR = '#dddddd';     // Light grey for lines
const ACCENT_COLOR = '#0f172a';     // Slate for section titles

// Draw a thin accent line at the top page boundary
doc.rect(0, 0, 595.28, 6).fill(PRIMARY_COLOR);

// Move down
doc.y = 25;

// Header section
doc.fillColor(ACCENT_COLOR)
   .font('Helvetica-Bold')
   .fontSize(22)
   .text('JATIN KUMAR NATH', { align: 'center' });

doc.moveDown(0.2);

doc.fillColor(PRIMARY_COLOR)
   .font('Helvetica-Bold')
   .fontSize(11)
   .text('JAVA BACKEND & AI DEVELOPER', { align: 'center', characterSpacing: 1.5 });

doc.moveDown(0.4);

// Contact Information
const contacts = [
  'jatinkumarnath110907@gmail.com',
  '+91 6372894540',
  'Bangalore, India',
  'github.com/jatinkumarnath110907-ai',
  'linkedin.com/in/jatin-kumar-nath-8b5a34323'
];

doc.fillColor(TEXT_MUTED)
   .font('Helvetica')
   .fontSize(8.5)
   .text(contacts.join('   |   '), { align: 'center' });

doc.moveDown(1.2);

// Section drawer helper
function drawSectionHeader(title) {
  doc.y += 5;
  const currentY = doc.y;
  
  doc.fillColor(ACCENT_COLOR)
     .font('Helvetica-Bold')
     .fontSize(11)
     .text(title.toUpperCase(), 45, currentY);
     
  doc.moveTo(45, currentY + 14)
     .lineTo(550, currentY + 14)
     .lineWidth(0.8)
     .strokeColor(PRIMARY_COLOR)
     .stroke();
     
  doc.y = currentY + 22;
}

// 1. PROFESSIONAL SUMMARY
drawSectionHeader('Professional Summary');
doc.fillColor(TEXT_DARK)
   .font('Helvetica')
   .fontSize(9.5)
   .text(
     'Result-oriented Software Engineer and Java Backend Developer based in Bangalore, India. Specialize in ' +
     'designing high-throughput microservices, scalable REST APIs, and containerized testing suites. Experienced ' +
     'in Neo4j Graph databases, Spring Boot frameworks, and integrating Generative AI / RAG workflows to build ' +
     'secure, smart applications.',
     { align: 'justify', lineGap: 2.5 }
   );
doc.moveDown(0.8);

// 2. TECHNICAL SKILLS
drawSectionHeader('Technical Skills');

const skillsGroup = [
  { label: 'Languages', value: 'Java, SQL, JavaScript, Python, C++, HTML/CSS' },
  { label: 'Frameworks & Libs', value: 'Java Spring Boot, Hibernate, React, Next.js, Node.js, Express, Tailwind CSS' },
  { label: 'Databases', value: 'MySQL, MongoDB, Neo4j Graph DB' },
  { label: 'Developer Tools', value: 'Git, GitHub, IntelliJ IDEA, VS Code, Testcontainers' }
];

skillsGroup.forEach(group => {
  doc.fillColor(TEXT_DARK)
     .font('Helvetica-Bold')
     .fontSize(9)
     .text(`${group.label}: `, { continued: true })
     .font('Helvetica')
     .text(group.value, { lineGap: 2 });
});
doc.moveDown(0.8);

// 3. WORK EXPERIENCE
drawSectionHeader('Professional Experience');

const experiences = [
  {
    role: 'Backend Engineering Intern',
    company: 'DevSolutions Ltd.',
    location: 'Bangalore, India',
    period: 'May 2025 - July 2025',
    bullets: [
      'Engineered and optimized backend microservices with Java Spring Boot & Hibernate, identifying and resolving thread-lock contentions to reduce response latency by 20%.',
      'Configured containerized testing pipelines utilizing Testcontainers, streamlining localized verification environments and saving 4+ developer hours weekly.',
      'Aided transition of hierarchical data models from SQL structures into Neo4j graph nodes, enabling sub-second multi-hop query execution.'
    ]
  },
  {
    role: 'Freelance Full-Stack & AI Developer',
    company: 'Upwork & Independent Client Contracts',
    location: 'Remote / Bangalore',
    period: 'Feb 2024 - Present',
    bullets: [
      'Designed responsive dashboard web applications optimized for SEO rankings using Next.js, React, and Tailwind CSS.',
      'Developed real-time seat reservation features integrated with Stripe checkout and automated SMS notifications.',
      'Programmed conversational search and indexing systems (RAG) using OpenAI and Anthropic API orchestrations.'
    ]
  },
  {
    role: 'Core Technical Lead',
    company: 'College Developers Club',
    location: 'Bangalore, India',
    period: 'Aug 2024 - Present',
    bullets: [
      'Instructed weekly workshops on Java software patterns and database indexing for a cohort of 80+ student members.',
      'Organized collegiate coding sprints and coordinate-graded sandbox tests for participant submissions.'
    ]
  }
];

experiences.forEach((exp) => {
  // Title / Role / Period
  const startY = doc.y;
  doc.fillColor(TEXT_DARK)
     .font('Helvetica-Bold')
     .fontSize(10)
     .text(exp.role, 45, startY);
     
  doc.fillColor(TEXT_MUTED)
     .font('Helvetica-Bold')
     .fontSize(9)
     .text(exp.company, 45, startY + 12);
     
  doc.fillColor(TEXT_MUTED)
     .font('Helvetica')
     .fontSize(8.5)
     .text(`${exp.period}   |   ${exp.location}`, 45, startY + 23, { align: 'right' });

  doc.y = startY + 36;
  
  // Bullets
  exp.bullets.forEach(bullet => {
    doc.fillColor(TEXT_DARK)
       .font('Helvetica')
       .fontSize(9)
       .text('•', 55, doc.y, { continued: true })
       .text(`  ${bullet}`, 65, doc.y, { width: 485, align: 'left', lineGap: 2 });
    doc.y += 3;
  });
  
  doc.moveDown(0.6);
});

// 4. FEATURED PROJECTS
drawSectionHeader('Featured Projects');

const projects = [
  {
    title: 'AI-Powered University Helpdesk',
    tech: 'React, Node.js, Express, MongoDB, Generative AI',
    desc: 'Developed a 24/7 conversational support portal that answers admissions and enrollment FAQs. Incorporates RAG queries to resolve customer tickets in under 2 seconds.'
  },
  {
    title: 'AI Cybersecurity Attack Simulator',
    tech: 'React, Tailwind CSS, Framer Motion',
    desc: 'Created an interactive visual simulation demonstrating various cyber threat vectors (DDoS, SQL injections) and active firewall rule remediations in real-time.'
  },
  {
    title: 'AI Personal Digital Twin',
    tech: 'Next.js, Node.js, Tailwind CSS, localStorage',
    desc: 'Constructed an indexing agent trained on personal chat logs, portfolio entries, and project context allowing viewers to interview a digital replica.'
  }
];

projects.forEach(proj => {
  const currentY = doc.y;
  doc.fillColor(TEXT_DARK)
     .font('Helvetica-Bold')
     .fontSize(9.5)
     .text(proj.title, 45, currentY);
     
  doc.fillColor(PRIMARY_COLOR)
     .font('Helvetica-Bold')
     .fontSize(8)
     .text(`[ ${proj.tech} ]`, 45, currentY, { align: 'right' });
     
  doc.fillColor(TEXT_DARK)
     .font('Helvetica')
     .fontSize(8.5)
     .text(proj.desc, 45, currentY + 12, { width: 505, lineGap: 1.5 });
     
  doc.moveDown(0.8);
});

// 5. EDUCATION & CERTIFICATIONS
drawSectionHeader('Education & Certifications');

const eduAndCerts = [
  {
    title: 'B.Tech in Computer Science & Engineering',
    source: 'National Institute of Science And Technology (NIST) University, Berhampur',
    date: '2024 - 2028'
  },
  {
    title: 'Class 11 & 12 (Science Stream)',
    source: 'Sulagna Higher Secondary School, Balasore',
    date: '2022 - 2024'
  },
  {
    title: 'Class 4 to 10 (CBSE Board)',
    source: 'Kendriya Vidyalaya Murgabadi, Baripada',
    date: '2015 - 2022'
  },
  {
    title: 'Primary Schooling (LKG to Class 3)',
    source: 'Sri Satya Sai Vidya Vihar, Baripada',
    date: '2010 - 2014'
  },
  {
    title: 'Neo4j Certified Professional',
    source: 'Neo4j, Inc.',
    date: 'May 2025'
  },
  {
    title: 'Oracle Certified Professional: Java SE Programmer',
    source: 'Oracle Corporation',
    date: 'Nov 2024'
  }
];

eduAndCerts.forEach(item => {
  const currentY = doc.y;
  doc.fillColor(TEXT_DARK)
     .font('Helvetica-Bold')
     .fontSize(9)
     .text(item.title, 45, currentY, { width: 380 });
     
  doc.fillColor(TEXT_MUTED)
     .font('Helvetica')
     .fontSize(8.5)
     .text(item.date, 45, currentY, { align: 'right' });
     
  doc.fillColor(TEXT_MUTED)
     .font('Helvetica')
     .fontSize(8.5)
     .text(item.source, 45, doc.y + 1);
     
  doc.moveDown(0.4);
});

// End PDF rendering
doc.end();
console.log('PDF Resume generated successfully at public/resume.pdf');
