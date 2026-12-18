import type { Achievement, EducationItem, ExperienceItem, Project } from "./portfolio";

// English content layer. Titles / names that are proper nouns are kept as-is.

export const profileEn = {
  tagline:
    "Creating responsive application solutions with clean design and reliable functionality.",
  about:
    "I am a Full Stack and Desktop Developer focused on building clean, responsive, and easy-to-use applications. I have experience building web applications ranging from company profile websites and a school website revamp to internal company systems for project tracking, procurement, and order management. In my work, I mainly use React, Next.js, Laravel, TypeScript, Tailwind CSS, and Bootstrap, alongside VB.NET, C#, MySQL, and Microsoft SQL Server for desktop apps and databases. During my internship at PT TEKNOPRO SUKSES PERSADA and my time at SM Dev Creative, I worked closely with teams using Git to build new features and maintain existing applications.",
} as const;

export const projectsEn: Project[] = [
  {
    id: "project-2",
    title: "Integration Tracker App",
    description:
      "An Integration Tracker App website built to simplify recording the project development process for the place where I did my internship.",
    tools: ["Laravel", "MySQL", "Tailwind CSS"],
    screenshots: [],
  },
  {
    id: "project-3",
    title: "Company Profile PT TEKNOPRO SUKSES PERSADA",
    description:
      "A company profile website for PT TEKNOPRO SUKSES PERSADA meant to provide information about the company, including its profile, offered services, project portfolio, contacts, and address.",
    tools: ["React", "Tailwind CSS"],
    screenshots: [],
  },
  {
    id: "project-4",
    title: "Perombakan Website Resmi SMK Telekomunikasi Telesandi Bekasi",
    description:
      "A revamp of the official SMK Telekomunikasi Telesandi Bekasi website, done by me and my team, aimed at refreshing the look and improving the school website's functionality.",
    tools: ["Laravel", "Tailwind CSS"],
    screenshots: [],
  },
  {
    id: "project-5",
    title: "Sistem Pengadaan",
    description:
      "A web application for managing item master data, suppliers, Purchase Orders (PO), incoming goods receiving, outgoing item requests, stock movement history, and reports.",
    tools: ["Laravel", "Tailwind CSS", "MySQL"],
    screenshots: [],
  },
  {
    id: "project-6",
    title: "Sistem Pemesanan",
    description:
      "Order and project management for PT. TEKNOPRO SUKSES PERSADA. The application handles project and PO data, tracks production stages through delivery, supports staged payments (90% down payment and 10% final payment), verifies transfer receipts, generates PDF Quotations and Invoices, and exports data to CSV.",
    tools: [],
    screenshots: [],
  },
];

export const educationsEn: EducationItem[] = [
  {
    id: "edu-1",
    institution: "Cakrawala University",
    degree: "Computer Science",
    location: "Jakarta Selatan, Indonesia",
    period: "Sep 2026",
    bullets: [
      "Studying Computer Science at Cakrawala University, South Jakarta.",
    ],
  },
  {
    id: "edu-2",
    institution: "SMK Telekomunikasi Telesandi Bekasi",
    degree: "Vocational School Graduate, Software Engineering (Rekayasa Perangkat Lunak)",
    location: "Tambun Selatan, Kab. Bekasi, Indonesia",
    period: "Jul 2023 - Jul 2026",
    bullets: [
      "Studied and built web and desktop applications in the Software Engineering program.",
      "Worked as a Front End Developer at SM Dev Creative and contributed to revamping the official website of SMK Telekomunikasi Telesandi Bekasi.",
      "Served as Deputy and Lecturer at the English Club and Logistic Staff at Syntax Community.",
      "Won 2nd Place in the High School/Vocational Front End Dev Competition at ITecno Cup 2025.",
    ],
  },
];

export const experiencesEn: ExperienceItem[] = [
  {
    id: "exp-1",
    title: "Software Developer Intern",
    org: "PT TEKNOPRO SUKSES PERSADA",
    period: "Jul — Oct 2025",
    bullets: [
      "Developed web applications for the company's internal needs.",
      "Collaborated with the team on new feature development and application maintenance.",
      "Used technologies such as React and Tailwind CSS in the projects I worked on.",
    ],
  },
  {
    id: "exp-2",
    title: "Front End Developer (Produk Kreatif dan Kewirausahaan)",
    org: "SM Dev Creative",
    period: "2024 — 2025",
    bullets: [
      "Built responsive and user-friendly website interfaces.",
      "Implemented new features based on user requirements.",
      "Used technologies such as Laravel, Bootstrap, and Tailwind CSS in the projects I worked on.",
    ],
  },
  {
    id: "exp-3",
    title: "Lecturer & Deputy",
    org: "English Club SMK Telekomunikasi Telesandi",
    period: "2024 — 2025",
    bullets: [
      "Helped ensure activities were carried out properly.",
      "Served as the documentation section for every activity.",
      "Served as a speaker and deputy in the English Club extracurricular activities.",
    ],
  },
];

export const achievementsEn: Achievement[] = [
  {
    id: "ach-1",
    title: "ITecno Cup 2025 - Front End Dev Competition",
    year: "2025",
    description: "2nd Place in Front End Dev Competition, High School/Vocational Category",
    image: "/I-Tecno-Ataya.webp",
  },
  {
    id: "ach-2",
    title: "Kartika Cyber Hackathon 2026",
    year: "2026",
    description: "Participant in Kartika Cyber Hackathon 2026 (PUSSIBERAD TNI AD & CODEPOLITAN)",
    image: "/Sertifikat-Kartika Cyber Hackathon 26.webp",
  },
];
