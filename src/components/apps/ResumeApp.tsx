import { useState, useEffect, useRef } from 'react';
import { Download, Terminal as TermIcon, Square } from 'lucide-react';

const RESUME = `══════════════════════════════════════════════════════════════
 SUDARSHAN DATE
 Software Engineer — Full Stack Developer — ML Enthusiast
 📞 +91-8329375636 | ✉ sudarshandate21@gmail.com
 🔗 LinkedIn | GitHub | LeetCode
══════════════════════════════════════════════════════════════

 PROFESSIONAL SUMMARY
──────────────────────────────────────────────────────────────
 Software Development Engineer with 1+ years of experience
 developing enterprise-grade applications across the full
 software development lifecycle using React (TypeScript),
 C#/.NET, Django, and MS SQL Server.

 Skilled in designing scalable REST APIs, optimizing SQL
 queries, deploying on Microsoft Azure with CI/CD pipelines,
 and collaborating in Agile environments. Strong problem-
 solving abilities with 500+ DSA problems solved.

 EXPERIENCE
──────────────────────────────────────────────────────────────
 ▸ Vector Consulting Group          Jun 2024 – Present
   Software Development Engineer I        Thane, India
   • Developed enterprise-grade modules for VectorFlow
     Supply Chain Intelligence Hub
   • Built scalable full-stack features using React (TS),
     C#/.NET, and Django
   • Optimized complex T-SQL queries and stored procedures
   • Deployed and maintained applications on Microsoft Azure
     using Git, GitHub Actions, and CI/CD pipelines

 ▸ Vector Consulting Group          Jun 2023 – Jun 2024
   Software Development Engineer Intern   Thane, India
   • Developed full-stack features for VectorFlow Hub using
     React (TypeScript), C#/.NET, and Django
   • Designed and optimized T-SQL queries, stored procedures
     and reports in MS SQL Server
   • Participated in Agile sprint planning, code reviews,
     testing, and feature deployment through CI/CD

 ▸ Lotus Educare Academy            Jun 2022 – Aug 2022
   Web Development Intern           Navi Mumbai, India
   • Developed responsive web interfaces using HTML, CSS, JS
   • Built backend APIs using Node.js with MySQL database
   • Tested REST APIs using Postman and participated in the
     complete web development lifecycle

 EDUCATION
──────────────────────────────────────────────────────────────
 ▸ Shah and Anchor Kutchhi Engineering College  2023 – 2026
   B.Tech in Computer Engineering — CGPA: 8.50/10

 ▸ Bharati Vidyapeeth Institute of Technology   2020 – 2023
   Diploma in IT — Percentage: 88.19%

 PROJECTS
──────────────────────────────────────────────────────────────
 ▸ Resume Builder Platform (2025)
   React, TypeScript, Spring Boot, MongoDB, Docker

 ▸ Appointment Booking System (2026)
   Java, Spring Boot, Microservices, React, RabbitMQ

 ▸ Face Recognition Attendance (2023)
   Python, OpenCV, CNN, HTML, CSS

 TECHNICAL SKILLS
──────────────────────────────────────────────────────────────
 Languages: Java, C#, Python, JS, TypeScript, SQL, C++
 Frontend: React, Next.js, HTML, CSS, Tailwind, Bootstrap
 Backend: Spring Boot, ASP.NET Core, Node.js, Django
 Databases: MS SQL, PostgreSQL, MongoDB, MySQL, Redis
 Cloud: Microsoft Azure, Docker, Git, CI/CD, Nginx
 ML: TensorFlow, NumPy, Scikit-learn, OpenCV

 ACHIEVEMENTS
──────────────────────────────────────────────────────────────
 • Solved 500+ DSA problems on LeetCode
 • Achieved x3 CodeChef rating
 • Technical Head of Computer Society of India (CSI)
 • Published 50+ repos on GitHub
 • Built and deployed 5+ Full-Stack applications

══════════════════════════════════════════════════════════════
 [EOF] Press "Download" for standard print copy.
══════════════════════════════════════════════════════════════`;

export const ResumeApp = () => {
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);
  const lines = RESUME.split('\n');

  useEffect(() => {
    let li = 0, ci = 0;
    let timer: any;
    setText('visitor@sudarshan-os:~$ cat resume.txt\n\n');
    setTyping(true);

    const tick = () => {
      if (li >= lines.length) { setTyping(false); return; }
      if (ci < lines[li].length) {
        setText(p => p + lines[li][ci]);
        ci++;
        timer = setTimeout(tick, 2);
      } else {
        setText(p => p + '\n');
        li++; ci = 0;
        timer = setTimeout(tick, 25);
      }
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [text]);

  const skip = () => { setTyping(false); setText(`visitor@sudarshan-os:~$ cat resume.txt\n\n${RESUME}\n`); };

  const download = () => {
    const a = document.createElement('a');
    a.href = '/Sudarshan_Resume.pdf';
    a.download = 'Sudarshan_Resume.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="h-full flex flex-col bg-[#0d1117] text-[#58a6ff] font-mono p-4 select-text">
      <div className="flex items-center justify-between pb-2.5 border-b border-[#58a6ff]/15 mb-2.5 select-none">
        <div className="flex items-center gap-2">
          <TermIcon size={13} className="text-[#58a6ff]" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#58a6ff]/70">Resume Viewer</span>
        </div>
        <div className="flex gap-2">
          {typing && (
            <button onClick={skip} className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold border border-[#58a6ff]/25 hover:bg-[#58a6ff]/10 rounded-md cursor-pointer text-[#58a6ff]">
              <Square size={8} className="fill-[#58a6ff]" />Skip
            </button>
          )}
          <button onClick={download} className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold bg-[#58a6ff] text-[#0d1117] rounded-md cursor-pointer hover:brightness-110">
            <Download size={11} />Download
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto text-[12px] leading-relaxed whitespace-pre-wrap pr-1">
        {text}
        {typing && <span className="animate-pulse font-bold">▋</span>}
        <div ref={endRef} />
      </div>
    </div>
  );
};
