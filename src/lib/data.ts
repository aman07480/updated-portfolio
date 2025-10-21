import { Github, Linkedin, Mail, MapPin, Briefcase } from "lucide-react";

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const projects = [
  {
    title: "Student Management System",
    description: "A web app for managing student records with create, read, update, delete, search, and reporting features.",
  },
  {
    title: "Employee Management System",
    description: "A Django/Flask app to handle employee profiles, attendance, and admin panel.",
  },
  {
    title: "To-Do List App",
    description: "Clean, interactive task manager with add, delete, and edit tasks.",
  },
  {
    title: "Image Gallery",
    description: "A gallery web app to upload, display, and browse images with a grid layout.",
  },
];

export const skills = [
  { name: "Python", level: 90 },
  { name: "Django", level: 85 },
  { name: "REST API", level: 80 },
  { name: "SQL", level: 75 },
  { name: "MySQL", level: 75 },
  { name: "PostgreSQL", level: 70 },
  { name: "Postman", level: 85 },
  { name: "Swagger", level: 70 },
  { name: "HTML", level: 80 },
  { name: "CSS", level: 70 },
  { name: "JavaScript", level: 60 },
];

export const about = {
  paragraph: "I am Aman Tamboli from Ugaon. I work as a Software Developer specializing in backend development using Python and Django. I also work with REST API, SQL, MySQL, PostgreSQL, Postman, Swagger, HTML, CSS, and basic JavaScript."
};

export const contactInfo = [
    { icon: Mail, text: "aman.tamboli@example.com", href: "mailto:aman.tamboli@example.com" },
    { icon: MapPin, text: "Ugaon, Nashik", href: "#" },
    { icon: Github, text: "github.com/aman07480", href: "https://github.com/aman07480" },
    { icon: Linkedin, text: "Aman Tamboli", href: "https://www.linkedin.com/in/aman-tamboli-45a249242/" },
    { icon: Briefcase, text: "Naukri Profile", href: "#" },
];
