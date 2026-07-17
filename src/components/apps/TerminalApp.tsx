import { useState, useEffect, useRef } from 'react';
import { useDesktopStore } from '../../store/useDesktopStore';

interface Line { text: string; type: 'input' | 'output' | 'error' | 'success' | 'header'; }

const HEADER = `
  ███████╗██╗   ██╗██████╗  █████╗ ██████╗ ███████╗██╗  ██╗ █████╗ ███╗   ██╗
  ██╔════╝██║   ██║██╔══██╗██╔══██╗██╔══██╗██╔════╝██║  ██║██╔══██╗████╗  ██║
  ███████╗██║   ██║██║  ██║███████║██████╔╝███████╗███████║███████║██╔██╗ ██║
  ╚════██║██║   ██║██║  ██║██╔══██║██╔══██╗╚════██║██╔══██║██╔══██║██║╚██╗██║
  ███████║╚██████╔╝██████╔╝██║  ██║██║  ██║███████║██║  ██║██║  ██║██║ ╚████║
  ╚══════╝ ╚═════╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝

  ┌─────────────────────────────────────────────┐
  │  visitor@sudarshan-os                       │
  │  ─────────────────────────                  │
  │  OS: SudarshanOS Portfolio x86_64           │                                         
  │  Shell: fish 3.6.1                          │
  │  DE: Liquid Glass (custom web)              │
  │  Resolution: ${window.innerWidth}x${window.innerHeight}                       │
  │  CPU: Full-Stack Engine v2.0                │
  │  Memory: Unlimited Passion                  │
  │                                             │
  │  Type 'help' for available commands.        │
  └─────────────────────────────────────────────┘
`;

export const TerminalApp = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Line[]>([]);
  const [isMatrix, setIsMatrix] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setHistory([{ text: HEADER, type: 'header' }]); }, []);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [history]);

  const run = (cmd: string) => {
    const trimmed = cmd.trim();
    const newLines: Line[] = [{ text: `visitor@sudarshan-os ~ % ${trimmed}`, type: 'input' }];
    const c = trimmed.split(' ')[0].toLowerCase();

    switch (c) {
      case '': break;
      case 'help':
        newLines.push({ text: `
  Available Commands:
  ───────────────────
  neofetch   Show system info header
  about      Quick bio
  projects   Portfolio project list
  resume     Career summary
  skills     Technical skills
  contact    Contact information
  download   Download resume (PDF)
  matrix     Matrix rain (Esc to exit)
  clear      Clear terminal
  exit       Close terminal window`, type: 'output' }); break;
      case 'neofetch':
        newLines.push({ text: HEADER, type: 'header' }); break;
      case 'about':
        newLines.push({ text: `
  SUDARSHAN DATE
  ──────────────
  Software Engineer · Full Stack Developer · ML Enthusiast
  Based in Mumbai, India
  Currently at Vector Consulting Group
  Building enterprise-grade applications with React, .NET, Django
  500+ DSA problems solved on LeetCode`, type: 'success' }); break;
      case 'projects':
        newLines.push({ text: `
  Projects:
  ─────────
  ▸ Resume Builder Platform — React, Spring Boot, MongoDB, Docker
  ▸ Appointment Booking System — Java, Microservices, RabbitMQ
  ▸ Face Recognition Attendance — Python, OpenCV, CNN
  ▸ VectorFlow Supply Chain Hub — React, C#/.NET, Django, Azure`, type: 'success' }); break;
      case 'resume':
        newLines.push({ text: `
  Experience:
  ▸ SDE I @ Vector Consulting Group (Jun 2024 – Present)
  ▸ SDE Intern @ Vector Consulting Group (Jun 2023 – Jun 2024)
  ▸ Web Dev Intern @ Lotus Educare Academy (Jun – Aug 2022)

  Education:
  ▸ B.Tech CS @ Shah & Anchor Kutchhi Eng. College (CGPA: 8.50)
  ▸ Diploma IT @ Bharati Vidyapeeth (88.19%)`, type: 'output' }); break;
      case 'skills':
        newLines.push({ text: `
  Languages: Java, C#, Python, JavaScript, TypeScript, SQL, C++
  Frontend:  React, Next.js, Tailwind CSS, Bootstrap
  Backend:   Spring Boot, ASP.NET Core, Node.js, Django
  Databases: MS SQL Server, PostgreSQL, MongoDB, MySQL, Redis
  Cloud:     Microsoft Azure, Docker, Git, CI/CD, Nginx
  ML:        TensorFlow, NumPy, Scikit-learn, OpenCV`, type: 'output' }); break;
      case 'contact':
        newLines.push({ text: `
  Email:    sudarshandate21@gmail.com
  Phone:    +91-8329375636
  LinkedIn: linkedin.com/in/sudarshan-date
  GitHub:   github.com/SudarshanProCoder
  LeetCode: leetcode.com/sudarshandate`, type: 'output' }); break;
      case 'download': {
        const a = document.createElement('a');
        a.href = '/Sudarshan_Resume.pdf';
        a.download = 'Sudarshan_Resume.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        newLines.push({ text: `
  ✓ Downloading Sudarshan_Resume.pdf ...
  Resume download initiated successfully.`, type: 'success' }); break;
      }
      case 'exit':
        useDesktopStore.getState().closeWindow('terminal');
        setInput('');
        return;
      case 'clear':
        setHistory([]); setInput(''); return;
      case 'matrix':
        setIsMatrix(true); return;
      default:
        newLines.push({ text: `  zsh: command not found: ${c}\n  Type 'help' for available commands.`, type: 'error' });
    }
    setHistory(p => [...p, ...newLines]);
    setInput('');
  };

  if (isMatrix) return <MatrixRain onExit={() => setIsMatrix(false)} />;

  return (
    <div className="h-full flex flex-col bg-[#0c0c0f] p-3.5 font-mono select-text">
      <div className="flex-1 overflow-auto text-[12px] leading-relaxed pr-1">
        {history.map((l, i) => (
          <div key={i} className={`whitespace-pre-wrap ${
            l.type === 'input' ? 'text-white font-bold' :
            l.type === 'error' ? 'text-[#FF453A]' :
            l.type === 'success' ? 'text-[#30D158]' :
            l.type === 'header' ? 'text-[#5AC8FA]' :
            'text-[#98989D]'
          }`}>{l.text}</div>
        ))}
        <div ref={endRef} />
      </div>
      <div className="flex items-center gap-2 border-t border-white/5 pt-2 select-none">
        <span className="shrink-0 font-bold text-[#5AC8FA] text-[12px]">visitor@sudarshan-os ~ %</span>
        <input type="text" value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') run(input); }}
          className="flex-1 bg-transparent border-none outline-none text-[12px] text-white caret-[#5AC8FA] font-mono"
          autoFocus />
      </div>
    </div>
  );
};

const MatrixRain = ({ onExit }: { onExit: () => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 800;
      canvas.height = canvas.parentElement?.clientHeight || 600;
    };
    resize();
    window.addEventListener('resize', resize);
    const chars = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽ0123456789ABCDEF'.split('');
    const fontSize = 14;
    const cols = canvas.width / fontSize;
    const drops: number[] = Array.from({ length: Math.ceil(cols) }, () => 1);
    const draw = () => {
      ctx.fillStyle = 'rgba(12, 12, 15, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#30D158';
      ctx.font = `${fontSize}px monospace`;
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, y * fontSize);
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    };
    const timer = setInterval(draw, 33);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' || (e.ctrlKey && e.key === 'c')) onExit(); };
    window.addEventListener('keydown', onKey);
    return () => { clearInterval(timer); window.removeEventListener('resize', resize); window.removeEventListener('keydown', onKey); };
  }, [onExit]);

  return (
    <div className="w-full h-full relative bg-[#0c0c0f] overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute top-3 right-3 bg-black/60 border border-[#30D158]/20 px-2.5 py-1 rounded-lg text-[#30D158] text-[10px] font-mono">
        Press <span className="bg-[#30D158]/10 px-1 rounded font-bold">Esc</span> to exit
      </div>
    </div>
  );
};
