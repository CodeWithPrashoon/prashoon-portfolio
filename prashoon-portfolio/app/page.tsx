"use client";

import { motion, Variants, LazyMotion, domAnimation, m } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";

/* ── PARTICLES CANVAS ── */
function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: { x: number; y: number; r: number; vx: number; vy: number; o: number; pulse: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create particles
    for (let i = 0; i < 90; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        o: Math.random() * 0.5 + 0.1,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.pulse += 0.012;
        const opacity = p.o * (0.7 + 0.3 * Math.sin(p.pulse));
        // Warm star colors: white, pale orange, pale pink
        const colors = ["255,255,255", "255,200,150", "255,160,180", "200,180,255"];
        const c = colors[Math.floor(p.r * 2) % colors.length];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c},${opacity})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ opacity: 0.55 }}
    />
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
  "Java",
  "Python",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "REST APIs",
  "SQL",
  "DBMS",
  "Firebase",
  "Git",
  "GitHub",
  "AI/ML",
  "Android",
];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  };

  const projects = [
    {
      title: "PlayShoon",
      desc: "Modern gaming & entertainment platform with futuristic UI and interactive experiences.",
      image: "/projects/playshoon.jpeg",
      gradient: "from-orange-500/30 to-pink-600/30",
    },
    {
      title: "Quantum Neural Network Research",
      desc: "Accepted research paper on solving coupled differential equations using quantum neural networks.",
      image: "/projects/quantum.jpeg",
      gradient: "from-pink-500/30 to-purple-600/30",
    },
    {
      title: "Price Comparison Website",
      desc: "Built a web platform that compares product prices across multiple sources with search, filtering, and responsive user experience.",
      image: "/projects/p4price-dekho.jpeg",
      gradient: "from-amber-500/30 to-orange-600/30",
    },
    {
      title: "Video Game Analytics Platform",
      desc: "Advanced DBMS project for achievements, leaderboards, sessions, and analytics.",
      image: "/projects/analytics.jpeg",
      gradient: "from-rose-400/30 to-pink-500/30",
    },
  ];

  const navLinks = ["About", "Skills", "Research", "Experience", "Projects", "Contact"];

  return (
    <LazyMotion features={domAnimation}>
      <main className="min-h-screen text-slate-200 overflow-x-hidden relative selection:bg-orange-500/30 selection:text-orange-100"
        style={{ background: "#070b18" }}>

        {/* ── SUNSET AURORA BACKGROUND ── */}
        <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none" style={{ background: "#070b18" }}>
          {/* Deep navy base */}
          {/* Aurora orbs — warm sunset palette */}
          <div className="absolute top-[-15%] left-[-5%] w-[55vw] h-[55vw] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(251,113,50,0.18) 0%, transparent 70%)", filter: "blur(80px)" }} />
          <div className="absolute top-[-5%] right-[-10%] w-[50vw] h-[50vw] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(236,72,153,0.16) 0%, transparent 70%)", filter: "blur(90px)" }} />
          <div className="absolute bottom-[-10%] left-[20%] w-[45vw] h-[45vw] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(168,85,247,0.14) 0%, transparent 70%)", filter: "blur(100px)" }} />
          <div className="absolute top-[40%] left-[40%] w-[30vw] h-[30vw] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(251,191,36,0.08) 0%, transparent 70%)", filter: "blur(70px)" }} />
        </div>

        {/* ── PARTICLES ── */}
        <ParticlesBackground />

        {/* ── GLASS NAVBAR ── */}
        <nav className="fixed top-0 left-0 w-full z-50 border-b backdrop-blur-2xl"
          style={{ borderColor: "rgba(251,113,50,0.08)", background: "rgba(7,11,24,0.65)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl sm:text-2xl font-black tracking-widest text-white">
              PRASHOON<span style={{ color: "#fb7132" }}>.</span>
            </h1>

            {/* Desktop nav */}
            <div className="hidden md:flex gap-6 lg:gap-8 text-sm font-medium text-slate-400">
              {navLinks.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`}
                  className="transition-colors duration-300 hover:text-orange-300">
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-xl"
              style={{ background: "rgba(251,113,50,0.06)", border: "1px solid rgba(251,113,50,0.15)" }}
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-0.5 bg-slate-300 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-0.5 bg-slate-300 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-slate-300 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>

          {/* Mobile dropdown */}
          {menuOpen && (
            <div className="md:hidden border-t px-4 py-4 flex flex-col gap-1 backdrop-blur-2xl"
              style={{ borderColor: "rgba(251,113,50,0.08)", background: "rgba(7,11,24,0.96)" }}>
              {navLinks.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-slate-300 hover:text-orange-300 transition-colors text-sm font-medium"
                  style={{ }} >
                  {item}
                </a>
              ))}
            </div>
          )}
        </nav>

        {/* ── HERO SECTION ── */}
        <section className="relative min-h-screen flex items-center z-20 pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 xl:gap-20 items-center">

              {/* LEFT */}
              <m.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 sm:mb-8"
                  style={{ border: "1px solid rgba(251,113,50,0.25)", background: "rgba(251,113,50,0.1)" }}>
                  <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                      style={{ background: "#fb7132" }} />
                    <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5"
                      style={{ background: "#fb7132" }} />
                  </span>
                  <span className="text-xs sm:text-sm font-medium tracking-wide" style={{ color: "#fcd0b0" }}>
                    Software Developer • AI Enthusiast
                  </span>
                </div>

                <div className="flex flex-col items-start">
                  <div className="relative mb-6 sm:mb-8 group">
                    <div className="absolute inset-[-4px] rounded-full opacity-50 group-hover:opacity-80 transition-opacity duration-700"
                      style={{
                        background: "conic-gradient(from 0deg, #fb7132, #ec4899, #a855f7, #fb7132)",
                        filter: "blur(8px)",
                      }} />
                    <img src="/profile.jpg" alt="Prashoon Mishra"
                      className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full object-cover border-4 z-10"
                      style={{ borderColor: "#070b18" }}
                      loading="eager" />
                  </div>

                  <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight text-white tracking-tight">
                    Prashoon
                    <span className="block pb-2"
                      style={{
                        backgroundImage: "linear-gradient(to right, #fb7132, #ec4899, #a855f7)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}>
                      Mishra
                    </span>
                  </h1>
                  <p className="mt-3 text-orange-300 font-medium">
                     prashoonmi2003@gmail.com
                     </p>
                     <div className="mt-4 inline-flex px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-300 text-sm">
                     Open for Internships & Opportunities
                      </div>
                </div>

                <p className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl font-light">
                  Passionate about building futuristic digital experiences, AI systems,
                  gaming platforms, and scalable full-stack applications.
                </p>

                {/* BUTTONS */}
                <div className="flex flex-wrap gap-3 sm:gap-5 mt-8 sm:mt-10">
                  <m.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                    href="#projects"
                    className="px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-white font-bold tracking-wide text-sm sm:text-base transition-shadow"
                    style={{
                      background: "linear-gradient(to right, #fb7132, #ec4899)",
                      boxShadow: "0 0 24px rgba(251,113,50,0.35)",
                    }}>
                    View Projects
                  </m.a>
                  <m.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                    href="/resume.pdf" download
                    className="px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-medium text-sm sm:text-base transition-all duration-300"
                    style={{ border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)" }}>
                    Download Resume
                  </m.a>
                </div>

                {/* SOCIALS */}
                <div className="flex gap-3 sm:gap-5 mt-8 sm:mt-12">
                  {[
                    { icon: FaGithub, link: "https://github.com/CodeWithPrashoon", hoverColor: "#ffffff" },
                    { icon: FaLinkedin, link: "https://www.linkedin.com/in/prashoon-mishra-2a2469338", hoverColor: "#60a5fa" },
                    { icon: FaInstagram, link: "https://www.instagram.com/prashoon_mishraa._", hoverColor: "#ec4899" },
                  ].map((social, idx) => (
                    <a key={idx} href={social.link} target="_blank" rel="noreferrer"
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-slate-400 transition-all duration-300 hover:-translate-y-1"
                      style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" }}
                      onMouseEnter={e => (e.currentTarget.style.color = social.hoverColor)}
                      onMouseLeave={e => (e.currentTarget.style.color = "")}>
                      <social.icon size={20} />
                    </a>
                  ))}
                </div>
              </m.div>

              {/* RIGHT — Glass Skill Card (desktop) */}
              <m.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative hidden lg:block">
                <div className="absolute inset-0 rounded-[40px]"
                  style={{ background: "linear-gradient(135deg, rgba(251,113,50,0.12), rgba(168,85,247,0.12))", filter: "blur(60px)" }} />
                <div className="relative p-8 xl:p-10 rounded-[40px] backdrop-blur-3xl"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(251,113,50,0.1)", boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}>
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#fb7132" }}>Current Focus</p>
                      <h2 className="text-2xl font-bold text-white">AI + Full Stack</h2>
                    </div>
                    <div className="w-12 h-12 rounded-xl animate-pulse"
                      style={{ background: "linear-gradient(135deg, #fb7132, #ec4899)", boxShadow: "0 0 20px rgba(251,113,50,0.4)" }} />
                  </div>
                  <div className="space-y-8">
                    {[
                      { label: "Frontend Engineering", pct: "90%", grad: "linear-gradient(to right, #fb7132, #ec4899)" },
                      { label: "Backend & Databases", pct: "85%", grad: "linear-gradient(to right, #ec4899, #a855f7)" },
                      { label: "AI & Research", pct: "80%", grad: "linear-gradient(to right, #a855f7, #7c3aed)" },
                    ].map(({ label, pct, grad }, i) => (
                      <div key={label}>
                        <div className="flex justify-between mb-3 text-sm font-medium">
                          <span className="text-slate-300">{label}</span>
                          <span style={{ color: "#fb7132" }}>{pct}</span>
                        </div>
                        <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                          <m.div initial={{ width: 0 }} animate={{ width: pct }}
                            transition={{ duration: 1.2, delay: i * 0.15 + 0.5, ease: "easeOut" }}
                            className="h-full rounded-full" style={{ background: grad }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </m.div>

            </div>

            {/* Mobile skill bars */}
            <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:hidden mt-10 p-6 sm:p-8 rounded-[32px] backdrop-blur-2xl"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(251,113,50,0.1)" }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#fb7132" }}>Current Focus</p>
                  <h2 className="text-xl font-bold text-white">AI + Full Stack</h2>
                </div>
                <div className="w-10 h-10 rounded-xl"
                  style={{ background: "linear-gradient(135deg, #fb7132, #ec4899)", boxShadow: "0 0 16px rgba(251,113,50,0.4)" }} />
              </div>
              <div className="space-y-5">
                {[
                  { label: "Frontend Engineering", pct: "90%", grad: "linear-gradient(to right, #fb7132, #ec4899)" },
                  { label: "Backend & Databases", pct: "85%", grad: "linear-gradient(to right, #ec4899, #a855f7)" },
                  { label: "AI & Research", pct: "80%", grad: "linear-gradient(to right, #a855f7, #7c3aed)" },
                ].map(({ label, pct, grad }, i) => (
                  <div key={label}>
                    <div className="flex justify-between mb-2 text-xs sm:text-sm font-medium">
                      <span className="text-slate-300">{label}</span>
                      <span style={{ color: "#fb7132" }}>{pct}</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                      <m.div initial={{ width: 0 }} animate={{ width: pct }}
                        transition={{ duration: 1, delay: i * 0.12 + 0.6, ease: "easeOut" }}
                        className="h-full rounded-full" style={{ background: grad }} />
                    </div>
                  </div>
                ))}
              </div>
            </m.div>
          </div>
        </section>

        {/* ── STATS CARDS ── */}
        <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <m.div variants={containerVariants} initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { num: "4+", label: "Projects Built" },
              { num: "1", label: "Research Paper" },
              { num: "1", label: "Internship" },
              { num: "12+", label: "Technologies" },
            ].map((stat, idx) => (
              <m.div variants={itemVariants} key={idx}
                className="p-6 sm:p-8 rounded-[24px] sm:rounded-[32px] backdrop-blur-xl text-center group transition-colors"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-black transition-all duration-500"
                  style={{
                    backgroundImage: "linear-gradient(to bottom, #ffffff, #94a3b8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>
                  {stat.num}
                </h3>
                <p className="text-slate-400 mt-2 sm:mt-3 font-medium text-xs sm:text-sm">{stat.label}</p>
              </m.div>
            ))}
          </m.div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-28">
          <m.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }} viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-10 sm:mb-14 text-white">About Me</h2>
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-10">
              <div className="p-7 sm:p-10 rounded-[32px] sm:rounded-[40px] backdrop-blur-2xl shadow-xl"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                  I am Prashoon Mishra, a B.Tech Computer Science student at SRM Institute of Science
                  and Technology. I am passionate about software development, artificial intelligence,
                  full-stack engineering, gaming platforms, and innovative startup ideas. I enjoy
                  building real-world applications that combine technology, creativity, and user experience.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {[
                  { label: "Full Stack", icon: "⚛️", borderHover: "rgba(251,113,50,0.4)" },
                  { label: "AI Systems", icon: "🧠", borderHover: "rgba(168,85,247,0.4)" },
                  { label: "Research", icon: "🔬", borderHover: "rgba(236,72,153,0.4)" },
                  { label: "Innovation", icon: "💡", borderHover: "rgba(251,191,36,0.4)" },
                ].map(({ label, icon }) => (
                  <div key={label}
                    className="p-6 sm:p-8 rounded-[24px] sm:rounded-[32px] transition-all duration-500 hover:-translate-y-1 flex flex-col items-center justify-center gap-3 group cursor-default shadow-lg"
                    style={{ background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <span className="text-3xl sm:text-4xl filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500">{icon}</span>
                    <h3 className="text-sm sm:text-base lg:text-lg font-bold text-slate-400 group-hover:text-white transition-colors text-center">{label}</h3>
                  </div>
                ))}
              </div>
            </div>
          </m.div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-28">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-10 sm:mb-14 text-white">Technical Skills</h2>
          <m.div variants={containerVariants} initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-wrap gap-2 sm:gap-4 mb-10 sm:mb-16">
            {skills.map((skill, index) => (
              <m.div variants={itemVariants} key={index}
                className="px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl font-medium transition-all duration-300 cursor-default backdrop-blur-md text-sm sm:text-base text-slate-200"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.border = "1px solid rgba(251,113,50,0.5)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(251,113,50,0.08)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.border = "1px solid rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                }}>
                {skill}
              </m.div>
            ))}
          </m.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS"], color: "#fb7132" },
              { title: "Backend", items: ["Node.js", "Firebase","Express.js","REST APIs"], color: "#ec4899" },
              { title: "Database", items: ["MySQL", "SQL","MongoDB"], color: "#a855f7" },
              { title: "Tools", items: ["Git", "GitHub", "VS Code","Postman"], color: "#f59e0b" },
            ].map((box, idx) => (
              <m.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }} viewport={{ once: true }}
                key={idx}
                className="p-6 sm:p-8 rounded-[24px] sm:rounded-[32px] backdrop-blur-md transition-colors"
                style={{ background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.05)" }}>
                <h3 className="text-base sm:text-xl font-bold mb-4 sm:mb-6" style={{ color: box.color }}>{box.title}</h3>
                <div className="space-y-2 sm:space-y-4">
                  {box.items.map(item => (
                    <p key={item} className="text-slate-300 font-light text-sm sm:text-base">{item}</p>
                  ))}
                </div>
              </m.div>
            ))}
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-28">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-10 sm:mb-14 text-white">Featured Projects</h2>
          <m.div variants={containerVariants} initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid sm:grid-cols-2 gap-6 sm:gap-10">
            {projects.map((project, index) => (
              <m.div variants={itemVariants} key={index}
                className="group p-4 sm:p-6 rounded-[32px] sm:rounded-[40px] backdrop-blur-xl shadow-lg transition-all duration-500"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.border = "1px solid rgba(251,113,50,0.25)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.border = "1px solid rgba(255,255,255,0.05)"}>
                <div className="relative h-48 sm:h-64 md:h-72 rounded-[20px] sm:rounded-[28px] mb-5 sm:mb-8 overflow-hidden"
                  style={{ background: "#070b18" }}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} mix-blend-overlay z-10 opacity-70 group-hover:opacity-20 transition-opacity duration-500`} />
                  <img src={project.image} alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out opacity-80 group-hover:opacity-100"
                    loading="lazy" />
                </div>
                <div className="px-1 sm:px-4">
                  <h3 className="text-lg sm:text-2xl font-bold mb-2 sm:mb-3 text-white transition-colors group-hover:text-orange-300">{project.title}</h3>
                  <p className="text-slate-400 font-light leading-relaxed text-sm sm:text-base">{project.desc}</p>
                </div>
              </m.div>
            ))}
          </m.div>
        </section>

        {/* ── RESEARCH, EDUCATION, EXPERIENCE ── */}
        <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12 sm:space-y-20">

          {/* Research */}
          <m.div id="research" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true, amount: 0.2 }}>
            <div className="p-7 sm:p-10 md:p-14 rounded-[32px] sm:rounded-[40px] relative overflow-hidden backdrop-blur-2xl"
              style={{ background: "linear-gradient(135deg, rgba(251,113,50,0.1), rgba(236,72,153,0.06))", border: "1px solid rgba(251,113,50,0.2)" }}>
              <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(251,113,50,0.08) 0%, transparent 70%)", filter: "blur(40px)" }} />
              <h3 className="text-xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-white max-w-3xl">
                Quantum Neural Network for Solving Coupled Differential Equations
              </h3>
              <p className="text-slate-300 text-sm sm:text-lg max-w-3xl leading-relaxed font-light mb-6 sm:mb-8">
                Accepted research paper focused on applying Quantum Neural Networks (QNNs) for solving
                coupled differential equations and integrating Artificial Intelligence with Quantum
                Computing techniques.
              </p>
              <div className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium text-xs sm:text-sm"
                style={{ background: "rgba(251,113,50,0.15)", color: "#fbb080", border: "1px solid rgba(251,113,50,0.3)" }}>
                Accepted Research Publication
              </div>
            </div>
          </m.div>

          <div className="grid lg:grid-cols-2 gap-6 sm:gap-10">
            {/* Education */}
            <m.div id="education" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true, amount: 0.2 }}>
              <h2 className="text-3xl sm:text-4xl font-black mb-6 sm:mb-10 text-white">Education</h2>
              <div className="p-7 sm:p-10 rounded-[32px] sm:rounded-[40px] h-full backdrop-blur-xl"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                <div className="flex items-center gap-4 sm:gap-6 mb-5 sm:mb-6">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl sm:rounded-3xl flex items-center justify-center text-2xl sm:text-3xl font-black text-white shadow-lg flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #fb7132, #ec4899)" }}>
                    S
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-2xl font-bold text-white">SRM Institute of Technology</h3>
                    <p className="font-medium mt-1 text-sm sm:text-base" style={{ color: "#fb7132" }}>2023 – 2027</p>
                  </div>
                </div>
                <p className="text-slate-400 text-base sm:text-lg font-light">B.Tech Computer Science Engineering</p>
              </div>
            </m.div>

            {/* Experience */}
            <m.div id="experience" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true, amount: 0.2 }}>
              <h2 className="text-3xl sm:text-4xl font-black mb-6 sm:mb-10 text-white">Experience</h2>
              <div className="p-7 sm:p-10 rounded-[32px] sm:rounded-[40px] h-full backdrop-blur-xl"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                <h3 className="text-lg sm:text-2xl font-bold text-white mb-2">Web Development Intern</h3>
                <p className="font-medium mb-4 sm:mb-6 text-sm sm:text-base" style={{ color: "#ec4899" }}>
                  Sparks To Ideas • July 2025 – August 2025
                </p>
                <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-light">
                  Developing responsive web applications, improving UI/UX,
                  and working with modern frontend technologies.
                </p>
              </div>
            </m.div>
          </div>

          {/* Currently Building */}
          <m.div id="building" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true, amount: 0.2 }}>
            <div className="p-8 sm:p-12 rounded-[32px] sm:rounded-[40px] text-center max-w-3xl mx-auto backdrop-blur-xl transition-all"
              style={{ background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <p className="font-semibold tracking-widest uppercase text-xs mb-3 sm:mb-4" style={{ color: "#fb7132" }}>Currently Building</p>
              <h3 className="text-3xl sm:text-4xl font-black text-white mb-3 sm:mb-4">PlayShoon</h3>
              <p className="font-medium mb-4 sm:mb-6 text-sm sm:text-base" style={{ color: "#93c5fd" }}>Gaming & Entertainment Platform</p>
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-light">
                Building a modern gaming platform with interactive games,
                responsive UI, and scalable architecture.
              </p>
            </div>
          </m.div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-28 mb-6 sm:mb-10">
          <m.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }} viewport={{ once: true, amount: 0.2 }}>
            <div className="p-8 sm:p-16 md:p-24 rounded-[36px] sm:rounded-[48px] text-center relative overflow-hidden backdrop-blur-3xl shadow-2xl"
              style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.03), transparent)", border: "1px solid rgba(255,255,255,0.05)" }}>
              {/* Top glow line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px"
                style={{ background: "linear-gradient(to right, transparent, #fb7132, #ec4899, transparent)", opacity: 0.4 }} />

              <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-white mb-6 sm:mb-8 tracking-tight">
                Let&apos;s Build Something{" "}
                <span className="block"
                  style={{
                    backgroundImage: "linear-gradient(to right, #fb7132, #ec4899, #a855f7)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>
                  Extraordinary.
                </span>
              </h2>
              <p className="text-slate-400 text-base sm:text-xl max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed font-light">
                Open to internships, collaborations, research opportunities,
                and innovative software development projects.
              </p>
              <div className="flex justify-center gap-3 sm:gap-6 flex-wrap">
                <m.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  href="mailto:prashoonmi2003@gmail.com"
                  className="px-7 sm:px-10 py-4 sm:py-5 rounded-2xl text-white font-bold text-base sm:text-lg transition-shadow"
                  style={{ background: "linear-gradient(to right, #fb7132, #ec4899)", boxShadow: "0 0 28px rgba(251,113,50,0.3)" }}>
                  Get in Touch
                </m.a>
                <m.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  href="https://github.com/CodeWithPrashoon" target="_blank" rel="noreferrer"
                  className="px-7 sm:px-10 py-4 sm:py-5 rounded-2xl text-white font-medium text-base sm:text-lg transition-colors"
                  style={{ border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.02)" }}>
                  View GitHub
                </m.a>
                <m.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="https://www.linkedin.com/in/prashoon-mishra-2a2469338"
                target="_blank"
                rel="noreferrer"
                className="px-7 sm:px-10 py-4 sm:py-5 rounded-2xl text-white font-medium text-base sm:text-lg"
                style={{
                border: "1px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.02)"
               }}
            >
                View LinkedIn
              </m.a>
              </div>
            </div>
          </m.div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="relative z-20 border-t py-8 sm:py-10 text-center backdrop-blur-md"
          style={{ borderColor: "rgba(255,255,255,0.05)", background: "rgba(7,11,24,0.8)" }}>
          <p className="text-slate-500 font-medium text-xs sm:text-sm">
           © Built by Prashoon Mishra • Full Stack Developer • AI Research Enthusiast
          </p>
        </footer>

      </main>
    </LazyMotion>
  );
}