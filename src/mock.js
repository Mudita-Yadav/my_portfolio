// Mock data for Mudita's portfolio. Swap with real backend calls later.

import aboutImage from "./assets/about.png";
import tripsdocImage from "./assets/tripsdoc-image.png";
import mszilaImage from "./assets/mszila.png";
import younghatsImage from "./assets/younghats-image.png";
import thelearnskillsImage from "./assets/thelearnskills.png";

export const personal = {
  name: "Mudita",
  role: "Full Stack Developer",
  subtitles: [
    "MERN Stack Developer",
    "Laravel Developer",
    "Backend Specialist",
    "API & CI/CD Engineer",
  ],
  tagline: "I build scalable web products end-to-end — from crisp UIs to reliable backends.",
  email: "mudita07074@gmail.com",
  location: "India",
  socials: {
    github: "https://github.com/Mudita-Yadav",
    linkedin: "https://linkedin.com/in/",
    email: "mailto:mudita07074@gmail.com",
  },
  stats: [
    { label: "Years Building", value: "2+" },
    { label: "Projects Shipped", value: "20+" },
    { label: "Happy Clients", value: "15+" },
    { label: "Stacks", value: "MERN" },
  ],
};

export const aboutText = `I am a Full Stack Developer with strong backend and frontend development experience. I have worked on MERN stack and Laravel technologies. I also have knowledge of Angular, MySQL, REST APIs, and CI/CD deployment. I am experienced in VPS hosting and deployments using Hostinger, Vercel, and Netlify. I also have basic knowledge of GoDaddy domain management and payment gateway integration. I have 2 years of experience in building scalable applications and responsive UI. I also have basic graphic design knowledge using Canva.`;

export const skills = {
  Frontend: [
    { name: "React JS", level: 92 },
    { name: "Angular", level: 75 },
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "Bootstrap", level: 88 },
    { name: "Tailwind CSS", level: 90 },
  ],
  Backend: [
    { name: "Node JS", level: 90 },
    { name: "Express JS", level: 88 },
    { name: "Laravel", level: 85 },
    { name: "REST API", level: 92 },
  ],
  Database: [
    { name: "MongoDB", level: 88 },
    { name: "MySQL", level: 86 },
  ],
  Tools: [
    { name: "Git", level: 90 },
    { name: "GitHub", level: 92 },
    { name: "CI/CD", level: 80 },
    { name: "VPS Hosting", level: 78 },
    { name: "Hostinger", level: 82 },
    { name: "Vercel", level: 88 },
    { name: "Netlify", level: 86 },
    { name: "GoDaddy", level: 70 },
    { name: "Payment Gateway", level: 78 },
    { name: "Canva", level: 75 },
  ],
};

export const projects = [
  {
    id: 1,
    title: "TripsDoc",
    description: "TripsDoc is a complete travel booking website that allows users to explore tour packages, view detailed itineraries, and send enquiries directly through the platform. The system includes a fully functional admin dashboard where travel packages, pricing, images, and itinerary details can be dynamically managed without code changes.",
    tags: ["React", "Node.js", "MongoDB", "REST API", "Express", "Tailwind"],
    url: "https://tripsdoc.com/",
    image: tripsdocImage,
  },
  {
    id: 2,
    title: "MSZila",
    description: "Mszila is a local business discovery platform that enables users to find nearby merchants and connect with them through digital visiting cards. The system allows businesses to create profiles, showcase services, and improve visibility, while users can explore category-based listings and connect easily through a digital-first interface.",
    tags: ["React", "Node.js", "MongoDB", "REST API", "Payment Gateway", "Express"],
    url: "https://mszila.in/",
    image: mszilaImage,
  },
  {
    id: 3,
    title: "YoungHats",
    description: "YoungHats is a media and advertising platform that enables brands to discover and book advertising campaigns across multiple channels such as outdoor, radio, TV, print, and digital. The website provides structured media listings, campaign details, and a scalable interface for managing advertising opportunities through admin dashboard in India.",
    tags: ["Laravel", "MySQL", "Bootstrap, html , css"],
    url: "https://younghats.in/",
    image: younghatsImage,
  },
  // {
  //   id: 4,
  //   title: "Farmacy Kart",
  //   description: "Online pharmacy platform with prescription uploads, product management, order tracking and VPS-hosted deployment pipeline.",
  //   tags: ["Laravel", "MySQL", "VPS"],
  //   url: "https://farmacykart.vastoratech.com/",
  //   image: "https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwyfHx3ZWIlMjBhcHBsaWNhdGlvbiUyMGRhc2hib2FyZHxlbnwwfHx8fDE3NzY5NTQ3MzB8MA&ixlib=rb-4.1.0&q=85",
  // },
  {
    id: 5,
    title: "The Learn Skills",
    description: "The Learn Skills is an EdTech training platform that provides career-focused certification courses across multiple domains like digital marketing, programming, logistics, and finance. The website enables users to browse courses, enroll online, and access industry-oriented training designed to make learners job-ready.",
    tags: ["MERN", "REST API", "Tailwind"],
    url: "https://thelearnskills.com/",
    image: thelearnskillsImage,
  },
];

export const experience = [
  {
    role: "Full Stack Developer",
    company: "GoTechDigi Pvt. Ltd.",
    period: "September 2024 – February 2026",
    bullets: [
      "Worked as a Full Stack Developer handling end-to-end website development, client communication, and independent project delivery across multiple technologies including MERN, WordPress, Laravel, and Angular.",
      "Designed and consumed REST APIs with auth, validation and rate-limits.",
      "Modeled relational (MySQL) and document (MongoDB) databases.",
      "Deployed on VPS (Hostinger), Vercel and Netlify with CI/CD pipelines.",
      "Integrated payment gateways and managed domain/DNS on GoDaddy.",
    ],
  },
  {
    role: "Node.js Developer",
    company: "Manthan IT Solution Pvt. Ltd.",
    period: "Apr 2024 – Sep 2024",
    bullets: [
      "Developed backend modules using Node.js and Express for CMS-based applications",
      "Built and enhanced e-commerce features including product management and APIs",
      "Implemented module-wise architecture for scalable and maintainable codebase",
      "Integrated REST APIs for frontend consumption",
    ],
  },
];

export const workspaceImage = aboutImage;