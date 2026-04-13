"use client";
import { motion } from "framer-motion";
import { Code, Terminal, Database, Layout, Briefcase, ExternalLink, GraduationCap, Box, Layers } from "lucide-react";

const skills = [
  { name: "Java", icon: <Code />, level: "80%", status: "Academic Expert" },
  { name: "Python", icon: <Terminal />, level: "70%", status: "Learning AI/ML" },
  { name: "Frontend", icon: <Layout />, level: "60%", status: "Building Portfolio" },
  { name: "Databases", icon: <Database />, level: "75%", status: "SQL Knowledge" },
];

const projects = [
  {
    title: "Interactive Personal Portfolio",
    desc: "A high-performance portfolio built with Next.js, Tailwind CSS, and Framer Motion.",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    link: "#"
  },
  {
    title: "AI/ML Exploration Lab",
    desc: "Currently documenting my journey from theory to implementation in Predictive Modeling.",
    tech: ["Python", "Scikit-Learn"],
    link: "#",
    isLearning: true
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8 font-sans">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="px-3 py-1 text-sm font-medium border border-blue-500/30 bg-blue-500/10 text-blue-400 rounded-full">
            Available for Opportunities
          </span>
          <h1 className="text-6xl font-bold mt-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Prabin Sharma
          </h1>
          <p className="text-slate-400 mt-4 text-xl tracking-wide">
            CSE Graduate 2024 | 8.9 CGPA
          </p>
        </motion.div>
      </section>

      {/* Experience & Education Section */}
      <section className="max-w-4xl mx-auto py-12">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
          <Briefcase className="text-blue-500" /> Career Journey
        </h2>
        
        <div className="space-y-8 border-l-2 border-slate-800 ml-4 pl-8 relative">
          {/* IIT Kharagpur */}
          <motion.div 
            whileHover={{ x: 10 }}
            className="relative"
          >
            <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
            <h3 className="text-xl font-bold text-white">Research Intern</h3>
            <p className="text-blue-400 font-medium">IIT Kharagpur</p>
            <p className="text-slate-500 text-sm mt-1">2023 - 2024</p>
            <p className="text-slate-400 mt-3 leading-relaxed">
              Worked on Autonomous Iot Systems Using Generative AI/ Iot - AI/ML. Gained hands-on experience in research methodologies and technical problem-solving within a premier institute.
            </p>
          </motion.div>

          {/* Education */}
          <motion.div 
            whileHover={{ x: 10 }}
            className="relative"
          >
            <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
            <h3 className="text-xl font-bold text-white">B.Tech in Computer Science</h3>
            <p className="text-emerald-400 font-medium">Veltech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology</p>
            <p className="text-slate-500 text-sm mt-1">Class of 2024 | 8.9 CGPA</p>
          </motion.div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="max-w-5xl mx-auto py-20">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-3"><Box className="text-emerald-500" /> Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl hover:border-emerald-500/50 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400"><Layers /></div>
                {project.isLearning && <span className="text-[10px] uppercase tracking-widest bg-orange-500/20 text-orange-400 px-2 py-1 rounded">Learning Phase</span>}
              </div>
              <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
              <p className="text-slate-400 mb-6">{project.desc}</p>
              <div className="flex gap-2 flex-wrap">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs bg-slate-800 px-3 py-1 rounded-full text-slate-300">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Grid (Same as before) */}
      <section className="max-w-5xl mx-auto py-20">
         <h2 className="text-3xl font-bold mb-12 text-center">Technical Arsenal</h2>
         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
           {skills.map((skill, index) => (
             <div key={index} className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
               <div className="text-blue-400 mb-4">{skill.icon}</div>
               <h3 className="font-bold">{skill.name}</h3>
               <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4">
                 <div className="bg-blue-500 h-full rounded-full" style={{ width: skill.level }}></div>
               </div>
             </div>
           ))}
         </div>
      </section>
    </main>
  );
}