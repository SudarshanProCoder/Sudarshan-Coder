import { useState } from 'react';
import { ExternalLink, ArrowLeft, Layers, ShieldCheck, Zap, Globe, Bot } from 'lucide-react';

const GithubIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface Project {
  id: string; title: string; description: string; longDescription: string;
  tech: string[]; github: string; demo: string; gradient: string; icon: React.ReactNode; year: string;
}

const projects: Project[] = [
  {
    id: 'resume-builder', title: 'Resume Builder Platform', year: '2025',
    description: 'Full-stack resume builder with multiple professional templates and secure user authentication.',
    longDescription: 'Developed a full-stack resume builder with multiple professional templates and secure user authentication. Built RESTful APIs using Spring Boot and MongoDB Atlas for resume management and data persistence. Implemented responsive UI using React (TypeScript) and deployed the application using Docker, Render, and Vercel.',
    tech: ['React', 'TypeScript', 'Spring Boot', 'MongoDB', 'Docker', 'Render', 'Vercel'],
    github: 'https://github.com', demo: '#', gradient: 'from-[#007AFF] to-[#5856D6]', icon: <Layers className="w-7 h-7 text-white" />,
  },
  {
    id: 'appointment-booking', title: 'Appointment Booking System', year: '2026',
    description: 'Scalable microservice-based appointment booking platform with real-time messaging.',
    longDescription: 'Designed and developed a scalable microservices-based appointment booking platform. Implemented service-to-service authentication and orchestration using Keycloak. Integrated asynchronous communication between services using RabbitMQ to improve scalability and reliability.',
    tech: ['Java', 'Spring Boot', 'Microservices', 'React', 'Keycloak', 'RabbitMQ'],
    github: 'https://github.com', demo: '#', gradient: 'from-[#34C759] to-[#30D158]', icon: <Zap className="w-7 h-7 text-white" />,
  },
  {
    id: 'face-recognition', title: 'Face Recognition Attendance', year: '2023',
    description: 'Automated attendance system using CNN-based face recognition with real-time detection.',
    longDescription: 'Built an automated attendance system using CNNs-based face recognition for accurate identity verification. Implemented real-time face detection and recognition using OpenCV. Generated automated attendance reports and defaulter lists, reducing manual record management.',
    tech: ['Python', 'OpenCV', 'CNN', 'HTML', 'CSS'],
    github: 'https://github.com', demo: '#', gradient: 'from-[#FF2D55] to-[#FF6B81]', icon: <Bot className="w-7 h-7 text-white" />,
  },
  {
    id: 'vectorflow', title: 'VectorFlow Supply Chain Hub', year: '2024',
    description: 'Enterprise supply chain intelligence hub supporting chain planning and reporting.',
    longDescription: 'Developed enterprise-grade modules for the VectorFlow Supply Chain Intelligence Hub, supporting supply chain planning and reporting. Built scalable full-stack features using React (TypeScript), C#/.NET, and Django. Optimized complex T-SQL queries, stored procedures, and reporting logic in MS SQL Server.',
    tech: ['React', 'TypeScript', 'C#', '.NET', 'Django', 'MS SQL Server', 'Azure'],
    github: 'https://github.com', demo: '#', gradient: 'from-[#AF52DE] to-[#BF5AF2]', icon: <Globe className="w-7 h-7 text-white" />,
  },
];

export const ProjectsApp = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const proj = projects.find(p => p.id === selected);

  if (proj) {
    return (
      <div className="h-full flex flex-col text-white bg-[#1c1c1e]">
        <div className="flex items-center gap-3 px-5 py-3 border-b border-white/5">
          <button onClick={() => setSelected(null)} className="p-1.5 rounded-lg hover:bg-white/8 cursor-pointer transition-colors"><ArrowLeft size={15} className="text-white/70" /></button>
          <span className="text-[11px] font-semibold text-white/40 uppercase tracking-wider">Back to Projects</span>
        </div>
        <div className="flex-1 overflow-auto p-5 flex flex-col gap-4">
          <div className={`h-32 rounded-xl bg-gradient-to-r ${proj.gradient} flex items-center justify-center relative overflow-hidden`}>
            <div className="absolute inset-0 bg-black/10" />
            {proj.icon}
            <span className="absolute top-3 right-3 text-[10px] font-bold bg-black/30 text-white/80 px-2 py-0.5 rounded-full">{proj.year}</span>
          </div>
          <h2 className="text-xl font-bold">{proj.title}</h2>
          <p className="text-[13px] text-white/75 leading-relaxed">{proj.longDescription}</p>
          <div className="flex flex-wrap gap-1.5">
            {proj.tech.map(t => <span key={t} className="px-2 py-0.5 text-[10px] rounded-md bg-white/5 border border-white/8 text-white/65 font-mono">{t}</span>)}
          </div>
          <div className="flex gap-2.5 mt-2">
            <a href={proj.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-semibold rounded-lg bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white cursor-pointer hover:brightness-110 transition-all">
              <GithubIcon size={13} /><span>Source</span>
            </a>
            <a href={proj.demo} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-semibold rounded-lg liquid-glass-subtle text-white/80 cursor-pointer hover:bg-white/10 transition-all">
              <ExternalLink size={13} /><span>Demo</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-auto p-5 bg-[#1c1c1e]">
      <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.15em] mb-1">Portfolio</h3>
      <p className="text-[11px] text-white/50 mb-4">Click any project to see the full breakdown.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {projects.map(p => (
          <div key={p.id} onClick={() => setSelected(p.id)}
            className="group liquid-glass-subtle rounded-xl overflow-hidden cursor-pointer hover:border-white/15 transition-all">
            <div className={`h-20 bg-gradient-to-r ${p.gradient} flex items-center justify-center relative`}>
              <div className="transform group-hover:scale-110 transition-transform duration-300">{p.icon}</div>
              <span className="absolute top-2 right-2 text-[9px] font-bold bg-black/30 text-white/70 px-1.5 py-0.5 rounded-full">{p.year}</span>
            </div>
            <div className="p-3.5">
              <h4 className="text-[13px] font-bold text-white group-hover:text-[#007AFF] transition-colors mb-1">{p.title}</h4>
              <p className="text-[11px] text-white/55 leading-normal line-clamp-2 mb-2.5">{p.description}</p>
              <div className="flex flex-wrap gap-1">
                {p.tech.slice(0, 3).map(t => <span key={t} className="px-1.5 py-0.5 text-[9px] rounded bg-white/5 text-white/50 font-mono">{t}</span>)}
                {p.tech.length > 3 && <span className="px-1.5 py-0.5 text-[9px] rounded bg-white/5 text-white/35">+{p.tech.length - 3}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
