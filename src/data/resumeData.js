// Single source of truth for all portfolio content, extracted from resume.
// Edit this file to update the site — no content lives elsewhere.

import vexaroImg from "../assets/vexaro.jpg";
import roomsDekhoImg from "../assets/roomsDekho.png";
import sareeLoomImg from "../assets/sareesloom.jpg";

export const projectImages = {
  Vexaro: vexaroImg,
  RoomsDekho: roomsDekhoImg,
  SareeLoom: sareeLoomImg,
};

export const profile = {
  name: "Vishwas Gour",
  title: "Full Stack Java Developer",
  location: "Bhopal, M.P.",
  phone: "+91-7440943813",
  email: "vishwasgour2002@gmail.com",
  degree: "MCA (Pursuing), BCA",
  currentPosition: "Java Developer Intern @ Codentrixx Innovation Solutions",
  experienceYears: "1+ Internship / 2 Freelance Builds",
  availability: "Open to full-time SDE roles",
  tagline:
    "Building secure, responsive full-stack applications with React.js and Spring Boot — from wallet systems to e-commerce platforms.",
  summary:
    "Full Stack Java Developer skilled in building web applications using React.js and Spring Boot. Experienced in secure RESTful backend systems, responsive UIs, and performance optimization. Strong foundation in Data Structures and Algorithms with 300+ coding problems solved across LeetCode and GFG.",
  interests: [
    "Data Structures & Algorithms",
    "Backend Architecture",
    "Payment Systems",
    "Developer Tooling",
  ],
  socials: {
    github: "https://github.com/Vishwas-gour",
    linkedin: "https://www.linkedin.com/in/vishwasgour/",
    portfolio: "https://vishwasgour.dev/",
    leetcode: "https://leetcode.com/u/Vishwas_Gour/",
    gfg: "https://www.geeksforgeeks.org/profile/vishwasgct1j",
  },
};

export const skills = [
  {
    category: "Languages",
    items: [
      { name: "Java", level: 85 },
      { name: "TypeScript", level: 75 },
      { name: "JavaScript (ES6+)", level: 85 },
      { name: "SQL", level: 80 },
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 85 },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", level: 88 },
      { name: "Angular 21", level: 75 },
      { name: "Redux Toolkit", level: 78 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Spring Boot", level: 85 },
      { name: "Node.js", level: 72 },
      { name: "Express.js", level: 72 },
      { name: "Spring Security (JWT)", level: 80 },
      { name: "Spring Data JPA", level: 80 },
      { name: "REST APIs", level: 88 },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MySQL", level: 82 },
      { name: "MongoDB", level: 74 },
      { name: "Redis", level: 65 },
    ],
  },
  {
    category: "Testing",
    items: [
      { name: "Selenium", level: 65 },
      { name: "Cucumber", level: 60 },
      { name: "JUnit", level: 70 },
      { name: "Mockito", level: 65 },
    ],
  },
  {
    category: "Cloud",
    items: [
      { name: "Docker", level: 65 },
      { name: "Vercel", level: 78 },
      { name: "Cloudinary", level: 75 },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", level: 85 },
      { name: "Postman", level: 85 },
      { name: "IntelliJ", level: 80 },
      { name: "VS Code", level: 90 },
    ],
  },
];

export const experience = [
  {
    company: "Codentrixx Innovation Solutions Pvt. Ltd.",
    role: "Java Developer Intern",
    duration: "Jun 2026 – Present",
    location: "Bhopal, M.P.",
    responsibilities: [
      "Developing and maintaining full-stack web applications using React, Java, Spring Boot, and MySQL, building responsive UIs and secure REST APIs.",
      "Collaborating with the engineering team on feature development, API integration, code reviews, debugging, and following industry-standard software development practices.",
    ],
  },
];

export const projects = [
  {
    name: "Vexaro",
    subtitle: "B2B Digital Payments & Logistics Platform",
    type: "Team Project · Internship",
    year: "2026",
    link: "https://courier.vexarocouriersolutions.com/",
    stack: ["Angular", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay", "Velocity API"],
    description:
      "A multi-role platform supporting Super Admin, Distributor, Merchant, and Delivery Partner workflows for digital payments and logistics.",
    features: [
      "Wallet management, merchant onboarding, and fund request/approval workflows",
      "Secure JWT-based role authentication across REST APIs",
      "Razorpay integration for wallet top-ups",
      "Velocity API integration for shipment creation, courier partner integration, order tracking, and webhooks",
      "Responsive Angular dashboards for payments, shipment tracking, and real-time transaction monitoring",
    ],
    responsibilities:
      "Collaborated with a development team to design and build role-based workflows, wallet operations, and third-party payment/logistics integrations.",
  },
  {
    name: "RoomsDekho",
    subtitle: "Room Rental Discovery Platform",
    type: "Freelance",
    year: "2026",
    link: "https://roomsdekho.in",
    stack: ["React", "Spring Boot", "MySQL", "JWT", "Cloudinary", "Razorpay"],
    description:
      "A broker-free room discovery platform with location, map-pin, and radius filters that enables direct owner contact.",
    features: [
      "Role-based JWT authentication across Admin / Owner / Finder roles",
      "110+ secured REST APIs",
      "Razorpay subscriptions integration",
      "Cloudinary CDN for media delivery",
      "Responsive React UI for mobile and desktop",
    ],
    responsibilities:
      "Designed and built the platform end-to-end as a freelance engagement, from data modeling to deployment.",
  },
  {
    name: "SareeLoom",
    subtitle: "Full Stack E-commerce Platform",
    type: "Freelance",
    year: "2025",
    link: "https://sareesloom.in",
    stack: ["React", "Spring Boot", "MySQL", "Redux Toolkit", "JWT", "Razorpay"],
    description:
      "A production SPA e-commerce platform with transactional integrity and secure role-based access.",
    features: [
      "Redux Toolkit state management across the SPA",
      "100+ secured REST APIs with transactional integrity",
      "Razorpay webhook integration achieving 0 payment mismatches",
      "JWT role-based security",
    ],
    responsibilities:
      "Built the full stack independently as a freelance project, including payment reconciliation logic.",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Sagar Institute of Research & Technology (SIRT), Bhopal, M.P.",
    duration: "2025 – 2027",
    cgpa: null,
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "SAM College of Engineering and Technology, Bhopal",
    duration: "2022 – 2025",
    cgpa: "7.6 / 10.0",
  },
  {
    degree: "Higher Secondary (12th)",
    school: "Sri Aurobindo School, Bhopal",
    duration: "2021",
    cgpa: "75%",
  },
];

export const certifications = [
  {
    name: "Java Full Stack Web Development",
    organization: "Cybrom Technology Pvt. Ltd., Bhopal",
    year: "2025",
  },
];

export const codingProfiles = [
  {
    platform: "LeetCode",
    stat: "200+ Problems Solved",
    url: profile.socials.leetcode,
  },
  {
    platform: "GeeksforGeeks",
    stat: "90+ Problems Solved",
    url: profile.socials.gfg,
  },
  {
    platform: "GitHub",
    stat: "Project Repositories",
    url: profile.socials.github,
  },
  {
    platform: "LinkedIn",
    stat: "Professional Network",
    url: profile.socials.linkedin,
  },
  {
    platform: "Portfolio",
    stat: "This Website",
    url: profile.socials.portfolio,
  },
];

export const achievements = [
  { label: "Coding Problems Solved", value: 300, suffix: "+" },
  { label: "Projects Shipped", value: 3, suffix: "" },
  { label: "Secured REST APIs Built", value: 210, suffix: "+" },
  { label: "Technologies Used", value: 20, suffix: "+" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
