"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type MouseEvent } from "react";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  ExternalLink,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  Menu,
  X,
  CheckCircle2,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedinIn,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPhp,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiDjango,
  SiTypescript,
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
  SiPostman,
} from "react-icons/si";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const heroTech = ["React.js", "Next.js", "Django", "REST APIs"];

const skills = [
  {
    title: "Frontend",
    description: "Modern, responsive, and interactive interfaces.",
    icon: <FaReact />,
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Vue.js",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    title: "Backend & Database",
    description: "APIs, authentication, CRUD, and database-driven systems.",
    icon: <SiDjango />,
    items: [
      "Django",
      "PHP",
      "MySQL",
      "PostgreSQL",
      "REST APIs",
      "Authentication",
      "CRUD Operations",
    ],
  },
  {
    title: "Tools & Technologies",
    description: "Development tools for clean workflow and deployment.",
    icon: <Code2 />,
    items: ["Git", "GitHub", "Postman", "Streamlit", "Flutter", "Vercel"],
  },
  {
    title: "AI & Data",
    description: "Academic background in intelligent systems and data concepts.",
    icon: <CheckCircle2 />,
    items: [
      "AI Fundamentals",
      "Machine Learning",
      "Data Mining",
      "NLP",
      "Problem Solving",
      "Debugging",
    ],
  },
];

const techIcons = [
  { name: "HTML5", icon: <FaHtml5 /> },
  { name: "CSS3", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJs /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "React.js", icon: <FaReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "Tailwind", icon: <SiTailwindcss /> },
  { name: "Django", icon: <SiDjango /> },
  { name: "PHP", icon: <FaPhp /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "Postman", icon: <SiPostman /> },
];

const projects = [
  {
    title: "Fall Detection System",
    type: "Graduation Project",
    description:
      "A real-time fall detection system integrating AI models with a Django-based web platform for event processing and real-time alerts.",
    tech: ["Django", "AI", "Real-time Alerts", "Hardware Integration"],
    highlight: "AI-powered safety monitoring platform",
  },
  {
    title: "FreshCart",
    type: "E-Commerce Web App",
    description:
      "A modern e-commerce frontend application built with React and Next.js, integrated with REST APIs and deployed on Vercel.",
    tech: ["React.js", "Next.js", "REST APIs", "Vercel"],
    highlight: "Responsive e-commerce user experience",
  },
  {
    title: "Student Management System",
    type: "NTI Project",
    description:
      "A backend student management system using PHP and MySQL with authentication, CRUD operations, and database relationships.",
    tech: ["PHP", "MySQL", "Authentication", "CRUD"],
    highlight: "Database-driven backend system",
  },
  {
    title: "Max Gym Website",
    type: "Frontend Project",
    description:
      "A responsive gym website built with HTML, CSS, and JavaScript with a focus on UI/UX and interactive user experience.",
    tech: ["HTML", "CSS", "JavaScript", "UI/UX"],
    highlight: "Clean landing page and user interface",
  },
];

const experience = [
  {
    title: "Cloud Computing Intern",
    place: "Huawei — King Salman International University",
    date: "Jul 2024 – Aug 2024",
    points: [
      "Worked with IaaS, PaaS, and SaaS concepts in practical lab environments.",
      "Deployed and managed cloud-based services in simulated environments.",
      "Completed practical labs on cloud architecture and service models.",
    ],
  },
  {
    title: "Computer Networks Intern",
    place: "King Salman International University",
    date: "Jul 2023 – Aug 2023",
    points: [
      "Studied networking fundamentals including IP addressing, subnetting, and routing.",
      "Practiced network configuration and troubleshooting using simulation tools.",
      "Applied networking protocols through practical configuration tasks.",
    ],
  },
  {
    title: "Frontend Diploma",
    place: "Route Academy",
    date: "Jun 2025 – Jan 2026",
    points: [
      "Built real-world frontend projects using React.js and Next.js.",
      "Integrated REST APIs and applied responsive design principles.",
    ],
  },
];

export default function Home() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  const closeMobileMenu = () => {
    mobileMenuRef.current?.removeAttribute("open");
  };

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    closeMobileMenu();
    window.history.replaceState(null, "", window.location.pathname);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick =
    (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();

      const target = document.querySelector(href);

      closeMobileMenu();
      window.history.replaceState(null, "", window.location.pathname);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    };

  return (
    <main className="relative isolate min-h-screen overflow-x-hidden bg-[#030712] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-[-140px] h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-cyan-400/16 blur-[160px]" />
        <div className="absolute right-[-180px] top-[200px] h-[520px] w-[520px] rounded-full bg-blue-600/18 blur-[165px]" />
        <div className="absolute bottom-[-170px] left-[-160px] h-[480px] w-[480px] rounded-full bg-violet-600/14 blur-[150px]" />
        <div className="absolute left-[20%] top-[45%] h-[380px] w-[380px] rounded-full bg-sky-400/8 blur-[150px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff07_1px,transparent_1px),linear-gradient(to_bottom,#ffffff07_1px,transparent_1px)] bg-[size:82px_82px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0f172a55,transparent_45%),linear-gradient(to_bottom,#030712dd,#030712)]" />
        <div className="noise-layer" />
      </div>

      {/* Navbar */}
      <nav className="fixed left-0 right-0 top-0 z-[100] border-b border-white/10 bg-[#030712]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6">
          <a
            href="/"
            onClick={handleHomeClick}
            className="group text-lg font-bold tracking-tight sm:text-xl"
          >
            Abdulrahman
            <span className="text-cyan-300 transition group-hover:text-violet-300">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick(item.href)}
                className="nav-link"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="https://github.com/abdo-gamal-dev"
              target="_blank"
              className="icon-btn"
              aria-label="GitHub"
            >
              <FaGithub size={17} />
            </Link>

            <a
              href="#contact"
              onClick={handleNavClick("#contact")}
              className="rounded-full border border-white/15 px-5 py-2 text-sm text-slate-200 transition hover:border-cyan-300 hover:text-cyan-200"
            >
              Let&apos;s Talk
            </a>
          </div>

          {/* Native Mobile Menu */}
          <details ref={mobileMenuRef} className="group relative md:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-100 transition hover:border-cyan-300/60 hover:text-cyan-200 [&::-webkit-details-marker]:hidden">
              <Menu size={21} className="group-open:hidden" />
              <X size={21} className="hidden group-open:block" />
            </summary>

            <div className="fixed left-0 right-0 top-[73px] z-[110] border-b border-white/10 bg-[#030712]/98 px-5 py-5 shadow-2xl backdrop-blur-2xl">
              <div className="mx-auto flex max-w-6xl flex-col gap-3">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick(item.href)}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-300/50 hover:text-cyan-200"
                  >
                    {item.label}
                  </a>
                ))}

                <div className="mt-2 grid grid-cols-2 gap-3">
                  <Link
                    href="/CV.pdf"
                    target="_blank"
                    onClick={closeMobileMenu}
                    className="rounded-2xl border border-cyan-300/25 bg-cyan-300/10 px-4 py-3 text-center text-sm font-semibold text-cyan-100"
                  >
                    Download CV
                  </Link>

                  <Link
                    href="https://github.com/abdo-gamal-dev"
                    target="_blank"
                    onClick={closeMobileMenu}
                    className="rounded-2xl border border-violet-300/25 bg-violet-300/10 px-4 py-3 text-center text-sm font-semibold text-violet-100"
                  >
                    GitHub
                  </Link>
                </div>
              </div>
            </div>
          </details>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-20 pt-32 sm:px-6 lg:grid-cols-[1fr_420px] lg:gap-16 lg:pt-28">
        <div className="relative z-10">
          <h1 className="mb-5 text-[clamp(2.55rem,7vw,4.9rem)] font-black leading-[1.05] tracking-[-0.04em]">
            Hi, I&apos;m <br />
            <span className="typewriter-name gradient-text">Abdulrahman Gamal</span>
          </h1>

          <div className="mb-7 flex flex-wrap items-center gap-3">
            <span className="role-pill">
              <Code2 size={16} />
              Full Stack Software Engineer
            </span>

            <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 sm:inline-flex">
              React.js • Next.js • Django
            </span>
          </div>

          <p className="mb-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg md:text-xl">
            I build responsive, scalable, and user-focused web applications using React.js,
            Next.js, Django, REST APIs, and modern web technologies.
          </p>

          <div className="mb-8 flex flex-wrap gap-3">
            {heroTech.map((tech) => (
              <span key={tech} className="mini-badge">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="#projects" onClick={handleNavClick("#projects")} className="primary-btn">
              View Projects <ArrowRight size={18} />
            </a>

            <Link href="/CV.pdf" target="_blank" className="secondary-btn">
              Download CV <Download size={18} />
            </Link>
          </div>
        </div>

        {/* Profile Image */}
        <div className="relative mx-auto flex w-full max-w-[320px] justify-center sm:max-w-[360px] lg:max-w-[420px]">
          <div className="absolute -inset-8 rounded-full bg-cyan-400/18 blur-3xl" />
          <div className="absolute inset-0 rotate-6 rounded-[2.2rem] border border-violet-300/20" />

          <div className="profile-card relative w-full">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/10 via-transparent to-violet-500/10" />

            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-black/20">
              <div className="relative aspect-[1/1.06] w-full">
                <Image
                  src="/profile.jpg"
                  alt="Abdulrahman Gamal"
                  fill
                  priority
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="section-kicker">About Me</p>
            <h2 className="section-title">Building clean and scalable web experiences.</h2>
          </div>

          <div className="glass-card rounded-[2rem] p-6 leading-8 text-slate-300 sm:p-8">
            <p>
              I am a Full Stack Software Engineer experienced in building responsive web
              applications and integrating APIs using modern technologies such as React.js,
              Next.js, and Django.
            </p>

            <p className="mt-5">
              I have a strong background in both front-end and back-end development, with
              solid academic knowledge in Artificial Intelligence, Machine Learning, and Data
              Mining. I focus on building high-performance applications with clean code and a
              strong user experience.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="stat-box">
                <span>5+</span>
                <p>Projects</p>
              </div>
              <div className="stat-box">
                <span>2026</span>
                <p>Expected Graduation</p>
              </div>
              <div className="stat-box">
                <span>Full-Stack</span>
                <p>Web Development</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="mx-auto flex min-h-screen max-w-6xl items-center px-5 pb-16 pt-28 sm:px-6 lg:pt-32"
      >
        <div className="w-full">
          <div className="mb-12">
            <p className="section-kicker">Skills</p>
            <h2 className="section-title">Technical Stack</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.title} className="premium-card group rounded-[1.6rem] p-6">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{skill.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {skill.description}
                    </p>
                  </div>

                  <div className="skill-icon transition group-hover:scale-110">
                    {skill.icon}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span key={item} className="mini-badge">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Core Technologies */}
          <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.035] p-4 shadow-[0_22px_70px_rgba(15,23,42,0.45)] backdrop-blur-xl">
            <div className="mb-4 flex flex-col justify-between gap-2 px-1 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-200">
                  Core Technologies
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Tools and technologies I use to build modern web applications.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12">
              {techIcons.map((tech) => (
                <div key={tech.name} className="tech-tile">
                  <span className="text-2xl">{tech.icon}</span>
                  <span className="text-[11px]">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">Projects</p>
            <h2 className="section-title">Selected Work</h2>
          </div>

          <Link
            href="https://github.com/abdo-gamal-dev"
            target="_blank"
            className="inline-flex w-fit items-center gap-3 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-5 py-3 text-sm font-bold text-cyan-100 shadow-[0_0_35px_rgba(103,232,249,0.08)] transition hover:-translate-y-1 hover:border-violet-300/40 hover:bg-violet-300/10 hover:text-white"
          >
            <FaGithub size={18} />
            Explore GitHub
            <ExternalLink size={16} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.title} className="project-card group">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                  <Code2 size={24} />
                </div>

                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-400">
                  0{index + 1}
                </span>
              </div>

              <p className="mb-2 text-sm text-cyan-200">{project.type}</p>
              <h3 className="mb-3 text-2xl font-bold">{project.title}</h3>
              <p className="mb-4 text-sm font-medium text-slate-200">{project.highlight}</p>
              <p className="mb-6 leading-7 text-slate-300">{project.description}</p>

              <div className="mb-7 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="mini-badge">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://github.com/abdo-gamal-dev"
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200"
                >
                  GitHub <FaGithub size={15} />
                </Link>

                <span className="inline-flex cursor-default items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-500">
                  Case Study Soon
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="mb-12">
          <p className="section-kicker">Experience</p>
          <h2 className="section-title">Training & Education</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5">
            {experience.map((item) => (
              <div key={item.title} className="premium-card rounded-[1.8rem] p-6">
                <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-cyan-200">{item.place}</p>
                  </div>

                  <span className="w-fit rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-400">
                    {item.date}
                  </span>
                </div>

                <ul className="space-y-3 text-sm leading-6 text-slate-300">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-200" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="premium-card rounded-[1.8rem] p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
              <GraduationCap size={24} />
            </div>

            <h3 className="mb-3 text-2xl font-bold">Education</h3>
            <p className="text-lg text-white">Bachelor of Science in Computer Science</p>
            <p className="mt-3 leading-7 text-slate-300">
              King Salman International University — South Sinai, Egypt
            </p>
            <p className="mt-3 text-cyan-200">Expected Graduation: 2026</p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-200">
                <BriefcaseBusiness size={24} />
              </div>
              <h4 className="text-xl font-bold">Career Focus</h4>
              <p className="mt-3 leading-7 text-slate-300">
                Full-stack web development, responsive interfaces, API integration, backend
                systems, and clean user-focused products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/[0.04] p-7 text-center backdrop-blur-xl sm:p-10 md:p-14">
          <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative">
            <p className="section-kicker">Contact</p>

            <h2 className="mb-5 text-3xl font-black tracking-[-0.03em] sm:text-4xl md:text-5xl">
              Let&apos;s build something great.
            </h2>

            <p className="mx-auto mb-8 max-w-2xl leading-8 text-slate-300">
              Feel free to contact me for collaboration, opportunities, or full-stack web
              development projects.
            </p>

            <div className="mb-8 flex flex-wrap justify-center gap-4 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2">
                <Mail size={16} /> abdulrahman.tawfeek1@gmail.com
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2">
                <MapPin size={16} /> Asyut, Egypt
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Link href="mailto:abdulrahman.tawfeek1@gmail.com" className="primary-btn">
                Send Email <Mail size={18} />
              </Link>

              <Link
                href="https://linkedin.com/in/abdulrahman-gamal11"
                target="_blank"
                className="secondary-btn"
              >
                LinkedIn <FaLinkedinIn size={18} />
              </Link>

              <Link
                href="https://github.com/abdo-gamal-dev"
                target="_blank"
                className="secondary-btn"
              >
                GitHub <FaGithub size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500">
        © 2026 Abdulrahman Gamal. All rights reserved.
      </footer>
    </main>
  );
}