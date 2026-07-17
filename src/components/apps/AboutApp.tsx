import { MapPin, Briefcase, Code2, ExternalLink } from 'lucide-react';

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
  </svg>
);

const skills: Record<string, string[]> = {
  'Languages': ['Java', 'C#', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'C++'],
  'Frontend': ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
  'Backend': ['Spring Boot', 'ASP.NET Core', 'Node.js', 'Express', 'Django', 'REST APIs'],
  'Databases': ['MS SQL Server', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],
  'Cloud & DevOps': ['Microsoft Azure', 'Docker', 'Git', 'GitHub Actions', 'CI/CD'],
  'ML & Security': ['TensorFlow', 'NumPy', 'Scikit-learn', 'OpenCV', 'JWT', 'Keycloak', 'RabbitMQ'],
};

const socials = [
  { icon: GithubIcon, label: 'GitHub', url: 'https://github.com/SudarshanProCoder', color: 'hover:text-white' },
  { icon: LinkedinIcon, label: 'LinkedIn', url: 'https://linkedin.com/in/sudarshan-date', color: 'hover:text-[#0A66C2]' },
  { icon: Code2, label: 'LeetCode', url: 'https://leetcode.com/sudarshandate', color: 'hover:text-[#FFA116]' },
];

export const AboutApp = () => {
  return (
    <div className="h-full overflow-auto p-5 flex flex-col md:flex-row gap-5 text-white/90">
      {/* Left */}
      <div className="flex flex-col items-center text-center md:w-[220px] shrink-0 gap-3.5">
        {/* Avatar */}
        <div className="relative">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#007AFF] via-[#5856D6] to-[#AF52DE] p-[2px]">
            <div className="w-full h-full rounded-full bg-[#1c1c1e] flex items-center justify-center overflow-hidden">
              <img
                src="/profile.jpeg"
                alt="Sudarshan Date"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-[#34C759] rounded-full border-2 border-[#1c1c1e]" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">Sudarshan Date</h2>
          <p className="text-[11px] text-white/50 font-medium">Software Engineer · Full Stack Developer · ML Enthusiast</p>
        </div>

        <div className="w-full liquid-glass-subtle rounded-xl p-3 flex flex-col gap-2 text-[11px] text-white/70">
          <div className="flex items-center gap-2"><MapPin size={12} className="text-[#FF2D55]" /><span>Mumbai, India</span></div>
          <div className="flex items-center gap-2"><Briefcase size={12} className="text-[#007AFF]" /><span>Vector Consulting Group</span></div>
          <div className="flex items-center gap-2"><Code2 size={12} className="text-[#34C759]" /><span>500+ DSA on LeetCode</span></div>
        </div>

        {/* Socials */}
        <div className="flex gap-2">
          {socials.map(s => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
              className={`w-8 h-8 rounded-lg liquid-glass-subtle flex items-center justify-center transition-all cursor-pointer text-white/60 ${s.color}`}
              title={s.label}>
              <s.icon size={15} />
            </a>
          ))}
        </div>
      </div>

      {/* Right */}
      <div className="flex-1 flex flex-col gap-4">
        <div>
          <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.15em] mb-1.5">About</h3>
          <p className="text-[13px] leading-relaxed text-white/75">
            Software Development Engineer with 1+ years of experience developing enterprise-grade applications across the full
            software development lifecycle using <span className="text-[#007AFF] font-medium">React (TypeScript)</span>, <span className="text-[#5856D6] font-medium">C#/.NET</span>,
            {' '}<span className="text-[#34C759] font-medium">Django</span>, and <span className="text-[#FF9500] font-medium">MS SQL Server</span>.
            Skilled in designing scalable REST APIs, optimizing SQL queries, deploying applications on Microsoft Azure with CI/CD pipelines,
            and collaborating in Agile environments. Strong problem-solving abilities with 500+ Data Structures & Algorithms problems solved.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.15em] mb-2">Technical Skills</h3>
          <div className="flex flex-col gap-2.5">
            {Object.entries(skills).map(([cat, list]) => (
              <div key={cat}>
                <span className="text-[10px] font-semibold text-white/45 uppercase tracking-wider">{cat}</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {list.map(s => (
                    <span key={s} className="px-2 py-0.5 text-[10px] rounded-md bg-white/5 border border-white/8 text-white/70 font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.15em] mb-2">Achievements</h3>
          <ul className="text-[12px] text-white/70 space-y-1.5">
            <li className="flex items-start gap-2"><span className="text-[#007AFF] mt-0.5">●</span>Solved 500+ DSA problems on LeetCode</li>
            <li className="flex items-start gap-2"><span className="text-[#34C759] mt-0.5">●</span>Achieved x3 CodeChef rating</li>
            <li className="flex items-start gap-2"><span className="text-[#FF9500] mt-0.5">●</span>Serving as Technical Head of Computer Society of India (CSI)</li>
            <li className="flex items-start gap-2"><span className="text-[#AF52DE] mt-0.5">●</span>Published 50+ repos on GitHub covering Full-Stack, ML, React, Spring Boot</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
