import habit from '../assets/Habit.png'
import simmer from '../assets/simmer.jpg'
import nazamhaErp from '../assets/nazamha-erp.jpg'
import apartmentsHub from '../assets/apartmentsHub.png'
import portfolio from '../assets/myPortfolio.png'
import eventSystem from '../assets/event-attendance-system.png'
import ntiCertificate from '../assets/NTI.jpeg'
import nasaCertificate from '../assets/NASA.jpeg'
import innovaCertificate from '../assets/innovaEgypt.jpeg'
import sprintsCertificate from '../assets/sprints.jpeg'
import aiCertificate from '../assets/GenerativeAI.jpeg'
import cv from '../assets/Youssef_Ragheb_FullStack_CV.pdf'
import portrait from '../assets/master-photo3.jpeg'

export const DEFAULT_PORTFOLIO = {
  hero: {
    welcome: 'Welcome to my portfolio',
    name: 'Youssef Ragheb',
    role: 'FULL STACK DEVELOPER',
    headline: 'Build your personal website from Scratch, Scaling with Purpose.',
    description: 'Specializing in React, Angular, TypeScript & Node.js — turning complex ideas into scalable, high-performance web applications.',
    image: portrait,
    cvUrl: cv,
  },
  about: [
    { title: 'The Spark', icon: '💡', description: "Fascinated by how computers work behind the scenes since childhood — always asking 'how?' and 'why?'" },
    { title: 'The Growth', icon: '📈', description: 'Leveled up through DEPI (React.js Front-End Track), NTI Cybersecurity Academy, and leadership roles at MSP Tech Club ASU & Innovation Club ASU.' },
    { title: 'Industry & Teaching', icon: '💼', description: 'Gained enterprise experience as a Software Engineering Intern at VOIS (Spring Boot & Agile) and mentored students as a Coding Instructor at iSchool and Backend Instructor & Vice Head at ConnectX.' },
    { title: 'The Present', icon: '🚀', description: 'Now crafting full-stack solutions with React, Angular, TypeScript, Node.js, FastAPI, and PostgreSQL — combining clean UI with robust backend architecture.' },
  ],
  education: [
    { degree: 'Bachelor of Computer Science', school: 'Ain Shams University — Cairo, Egypt', date: 'Expected Jun 2027', icon: '🎓' },
    { degree: 'React.js Front-End Developer Track', school: 'DEPI (Next Academy)', date: 'Nov 2025 – Jul 2026', icon: '⚛️' },
  ],
  skills: [
    {
      title: 'Frontend Development',
      icon: '💻',
      skills: [
        { name: 'React & Next.js', percentage: 92 },
        { name: 'Angular & RxJS', percentage: 80 },
        { name: 'JavaScript (ES6+), TypeScript', percentage: 92 },
        { name: 'Tailwind CSS & SASS', percentage: 92 },
        { name: 'HTML5 & CSS3', percentage: 95 },
      ],
    },
    {
      title: 'Backend & Databases',
      icon: '🖥️',
      skills: [
        { name: 'Node.js & Express.js', percentage: 88 },
        { name: 'Laravel (PHP)', percentage: 85 },
        { name: 'Firebase & Cloud Functions', percentage: 80 },
        { name: 'PostgreSQL & SQLite', percentage: 85 },
        { name: 'MongoDB & Cloud Firestore', percentage: 85 },

      ],
    },
    {
      title: 'CS Fundamentals & Tools',
      icon: '⚙️',
      skills: [
        { name: 'OOP & Data Structures', percentage: 88 },
        { name: 'DBMS & Computer Networks', percentage: 82 },
        { name: 'Git, GitHub & Vercel', percentage: 90 },
        { name: 'Cloudinary & Linux', percentage: 82 },
        { name: 'AI/ML & Prompt Engineering', percentage: 80 },
      ],
    },
  ],
  serviceGuarantee: {
    title: 'The Ragheb Guarantee: Created by Hand, Maintained for Success.',
    description: 'Every line of code is written by me from scratch — no bloated templates, no shortcuts. To ensure your peace of mind, I offer 3 free maintenance sessions for every initial project to ensure everything runs perfectly as you grow.',
  },
  services: [
    { title: 'Front-End Development', description: 'Pixel-perfect, responsive interfaces built with React, Angular, TypeScript, and Tailwind CSS.', icon: '🖥️' },
    { title: 'Back-End Development', description: 'Robust RESTful APIs, RBAC authentication, and database architecture powered by Node.js, FastAPI, and Spring Boot.', icon: '⚙️' },
    { title: 'Full-Stack Applications', description: 'End-to-end scalable solutions from database schema design to cloud deployment.', icon: '🏗️' },
  ],
  projects: [
    {
      title: 'Simmer – Recipe-Sharing Web App',
      description: 'Engineered a zoneless Angular 22 app with Signals, lazy-loaded modules, and strict TypeScript across RxJS pipelines. Prevented concurrent write race conditions via 3 Cloud Firestore atomic transactions for likes, 1-per-user ratings, and comments, and offloaded media uploads with Cloudinary direct browser uploads and Material 3.',
      tags: ['Angular 22', 'Signals', 'TypeScript', 'RxJS', 'Material 3', 'Tailwind CSS', 'Firebase', 'Cloudinary'],
      image: simmer,
      href: 'https://simmer-fb83e.web.app/recipes',
    },
    {
      title: 'NAZAMHA ERP System (DEPI Graduation Project)',
      description: 'Architected a 21-table PostgreSQL (Neon) ERP schema across 4 departments (HR, Inventory, Sales, Organization) maintaining sub-100ms multi-table joins. Secured 50+ FastAPI REST endpoints via a centralized RBAC & Authentication framework and built 35+ reusable React & Tailwind CSS components cutting UI render times by ~35%.',
      tags: ['React', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'RBAC'],
      image: nazamhaErp,
      href: 'https://github.com/JoeRagheb29/ERP_System_Frontend/',
    },
    {
      title: 'Apartments Hub – Apartments Rental Platform',
      description: 'Designed JWT owner/tenant role-based auth and 3 validated MongoDB collections, securing 100% of listing and rental API endpoints. Deployed a responsive React UI with property filtering, gallery, notifications, and Cloudinary optimization offloading 100% of media storage.',
      tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary', 'Vercel'],
      image: apartmentsHub,
      href: 'https://apartmentsHub.vercel.app',
    },
    {
      title: 'Events Attendance Management System',
      description: 'Automated 100% of manual event check-ins with 4 CRUD workflows, analytics dashboards, JWT auth, and Dark/Light UI. Migrated storage from SQLite to PostgreSQL, eliminating SQLite write-lock bottlenecks under high-concurrency cloud workloads.',
      tags: ['React', 'TypeScript', 'PostgreSQL', 'SQLite', 'JWT', 'Vercel'],
      image: eventSystem,
      href: 'https://event-attendance-system-three.vercel.app/',
    },
    {
      title: 'Daily Habit Tracker',
      description: 'A dynamic habit-tracking platform designed to help users build and maintain daily routines through an intuitive interface. Features contract-first API design with OpenAPI, secure JWT authentication, JPA Specification dynamic queries, and interactive progress analytics with streak tracking.',
      tags: ['React', 'Java', 'Spring Boot', 'H2', 'JWT', 'Vercel'],
      image: habit,
      href: 'https://github.com/JoeRagheb29/habit-tracker-front-app',
    },
    {
      title: 'Youssef Ragheb Portfolio',
      description: 'A personal portfolio website with a private Supabase-powered owner dashboard, live content management, device image uploads, and Dark/Light theme support. Built with React, Vite, and Tailwind CSS.',
      tags: ['React', 'Tailwind CSS', 'Supabase', 'Vercel'],
      image: portfolio,
      href: 'https://youssef-ragheb-protofolio.vercel.app/',
    },
  ],
  certificates: [
    {
      title: 'NASA Space Apps Cairo Hackathon 2024',
      organization: 'NASA, IEEE Egypt Section',
      description: 'Certificate of Appreciation for participation in the 10th Edition of NASA Space Apps Cairo Hackathon 2024, tackling real-world challenges through innovation and teamwork.',
      tags: ['Hackathon', 'Innovation', 'Teamwork'],
      image: nasaCertificate,
    },
    {
      title: 'NTI Cybersecurity Academy',
      organization: 'NTI, INTRA, EG-CERT',
      description: 'Successfully completed the Cybersecurity Academy (Undergraduate Level) – 2025. 60 technical hours covering network security, threat analysis, and incident response.',
      tags: ['Cybersecurity', '60 hrs', 'Undergraduate'],
      image: ntiCertificate,
    },
    {
      title: 'InnovEgypt Program',
      organization: 'ITIDA, TIEC',
      description: 'Completed a 45-hour training course on innovation and entrepreneurship, culminating in a final project for a potential startup.',
      tags: ['Innovation', 'Entrepreneurship', '45 hrs'],
      image: innovaCertificate,
    },
    {
      title: 'Sprints × Microsoft Summer Camp',
      organization: 'Sprints, Microsoft',
      description: 'Certificate for the successful completion of the Sprints × Microsoft Summer Camp – Web Development track with a 40-hour learning workload.',
      tags: ['Web Development', 'Microsoft', '40 hrs'],
      image: sprintsCertificate,
    },
    {
      title: 'Career Essentials in Generative AI',
      organization: 'LinkedIn Learning, Microsoft',
      description: 'Completed the Career Essentials in Generative AI learning path covering Microsoft Copilot, Generative AI, and Responsible AI principles.',
      tags: ['Generative AI', 'Microsoft Copilot', 'Responsible AI'],
      image: aiCertificate,
    },
  ],
  contact: {
    title: 'Get in Touch',
    subtitle: "Have a project in mind? Let's talk.",
    links: [
      { label: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/JoeRagheb29' },
      { label: 'LinkedIn', icon: 'fab fa-linkedin', url: 'https://www.linkedin.com/in/youssef-ragheb/' },
      { label: 'Email', icon: 'fas fa-envelope', url: 'mailto:youssifragheb838@gmail.com' },
    ],
  },
}
