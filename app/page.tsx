/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Send,
  Terminal,
  Code,
  Cpu,
  Globe,
  Database,
  ExternalLink,
  MapPin,
  Music,
  Twitter,
  Star,
  GitFork,
  ArrowUpRight,
  Rocket,
  ShieldCheck,
  Zap,
  Lock,
  Search,
  Layers,
  Server,
  Activity,
  Loader2,
  Filter,
  Phone,
  Instagram,
  Disc,
  Play,
  Headphones,
  Waves,
  Volume2,
  Mic2,
  MessageSquare,
  CheckCircle2,
  Youtube,
  Pause,
  SkipForward,
  SkipBack,
  Repeat,
  Bot,
  Sliders,
  Activity as Pulse,
  ZapOff,
  Camera,
  Maximize2,
} from "lucide-react";
import { Chart, registerables } from 'chart.js';
import * as THREE from 'three';

// Register Chart.js components
Chart.register(...registerables);

// --- TELEGRAM BOT CONFIGURATION ---
const TELEGRAM_BOT_TOKEN = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN || ""; 
const TELEGRAM_CHAT_ID = process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID || "";

// --- CONFIGURATION & DATA ---
const PERSONAL_INFO = {
  name: "Hossein Niknejad",
  handle: "TheBigNik",
  title: "Full-Stack Developer | Aspiring DevSecOps Engineer | Composer",
  status: "Open to Work",
  location: "Tehran, Iran",
  email: "hosseinniknejad81@gmail.com",
  phone: "+98 930 915 9242",
  telegram: "https://t.me/innumb",
  linkedin: "linkedin.com/in/hossein-niknejad",
  github: "github.com/TheBigNik",
  twitter: "https://twitter.com/inthenameofnumb/status/1488925720353116162?s=21", 
  instagram: "https://instagram.com/innumb?utm_medium=copy_link", 
  spotify: "https://open.spotify.com/artist/YOUR_ARTIST_ID",
  bio: "Engineering high-performance, secure digital ecosystems. With 6 years of experience in educational leadership and a background in Computer Engineering, I bridge the gap between complex backend logic and immersive frontend experiences. I advocate for the 'Security-by-Design' philosophy, leveraging Full-Stack mastery as a company's primary defense line. Currently specializing in DevSecOps automation and Dynamic Gamification systems."
};

const MUSIC_DATA = {
  artist_profile: {
    name: "NIK NUMB",
    est: "2020",
    role: "Live / Producer / Sonic Architect",
    bio: "High-fidelity sonic architecture. Transitioning from FL Studio intuition to Logic Pro precision. My sound is a recursive loop of industrial textures and melodic vulnerability.",
    links: {
      spotify: "https://open.spotify.com/artist/YOUR_ARTIST_ID",
      soundcloud: "https://on.soundcloud.com/fLC2kP8XDHnL04PGpA",
      apple: "https://music.apple.com/tr/artist/nik/1572644745",
      youtube: "https://youtube.com/channel/UCci5FKWTSWWc1zHvf1qSHdg",
      instagram: "https://instagram.com/innumb?utm_medium=copy_link",
      twitter: "https://twitter.com/inthenameofnumb/status/1488925720353116162?s=21"
    }
  },
  latest_release: {
    title: "Sorry Not Sorry",
    type: "Single",
    genre: "Electronic / Industrial",
    year: "2025",
    description: "Real-time exploration of industrial textures and raw energy. Crafted in Logic Pro.",
    link: "https://on.soundcloud.com/fLC2kP8XDHnL04PGpA",
    specs: { bpm: "128", scale: "F Minor", genre: "Industrial" },
    image_url: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop"
  },
  spotifyTracks: [
    { id: "4q4Vkx96bM7Xb91srzMk7M", bpm: "124", key: "Am" },
    { id: "77Z3069GGhIUQ2pMTdAqJx", bpm: "128", key: "F#m" },
    { id: "5aL91lVcVKLM1PEdx1Ov7R", bpm: "130", key: "Cm" },
    { id: "1JAgPWDynATyPF4nryrqDc", bpm: "122", key: "Em" },
    { id: "7vd77GBPzftMa5GU17PeYZ", bpm: "126", key: "Dm" }
  ],
  appleTracks: [
    { id: "1698888562", title: "Screenshot", key: "Gm", bpm: "128" },
    { id: "1621294595", title: "Nimbo", key: "Am", bpm: "124" }
  ],
  livePhotos: [
    { src: "/IMG_0241.JPG", caption: "Live Audio Manipulation // Tehran Session" },
    { src: "/IMG_0746.jpg", caption: "Industrial Textures Live // StudioBox" }
  ],
  soundcloudPlaylist: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/2097680755&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true",
  signal_chain: [
    { name: "Oscillator", value: "Serum / Vital", type: "Source" },
    { name: "Dynamic", value: "OTT / Ozone", type: "Process" },
    { name: "Spatial", value: "Valhalla / UAD", type: "Environment" },
    { name: "Saturation", value: "Decapitator", type: "Texture" }
  ]
};

const DETAILED_SKILLS = [
  {
    category: "Frontend Engineering",
    icon: <Layers className="text-cyan-400" />,
    skills: ["React 18 / Next.js 14", "TypeScript & Redux Toolkit", "Tailwind CSS / Shadcn UI", "High-Performance State"]
  },
  {
    category: "Backend & Security",
    icon: <Server className="text-purple-400" />,
    skills: ["Python / Django / DRF", "PostgreSQL & Redis Architecture", "JWT / OAuth2 / RBAC", "Secure API Rate Limiting"]
  },
  {
    category: "DevSecOps & Ops",
    icon: <ShieldCheck className="text-green-400" />,
    skills: ["Docker & K8s Orchestration", "GitHub Actions (CI/CD)", "OWASP Compliance", "Infrastructure as Code"]
  },
  {
    category: "Composition & Logic",
    icon: <Music className="text-yellow-400" />,
    skills: ["Gamification", "Music Theory & Composition", "NLP Sentiment Analysis", "Technical Leadership"]
  }
];

const SKILLS_DATA = {
  labels: ['Architecture', 'Security', 'Frontend', 'Backend', 'DevOps', 'Composition'],
  datasets: [{
    label: 'Professional Index',
    data: [92, 85, 94, 88, 78, 90],
    backgroundColor: 'rgba(168, 85, 247, 0.2)', 
    borderColor: '#a855f7',
    pointBackgroundColor: '#fff',
    pointBorderColor: '#a855f7',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: '#a855f7'
  }]
};

const PROJECTS_DATA = [
  { id: 1, title: "Dashboard", category: "gamification", description: "The core engine for dynamic gamification. Built to handle massive user progression data with high-fidelity visualization and secure backend rewards.", tags: ["React", "Scalability"], color: "border-purple-600", link: "https://github.com/TheBigNik/Ravex" },
  { id: 2, title: "Ravex", category: "gamification", description: "An interactive platform utilizing gamification to drive user engagement. Integrated with real-time feedback loops and secure reward distributions.", tags: ["Python", "Django", "Real-time"], color: "border-cyan-400", link: "https://github.com/TheBigNik/Ravex" },
  { id: 3, title: "leetcode-150", category: "algorithms", description: "Mastery of 150+ complex algorithms and data structures, documented for high-performance interview preparation.", tags: ["Python", "Algorithms"], color: "border-yellow-500", link: "https://github.com/TheBigNik/leetcode-150-interview" },
  { id: 4, title: "drivingtest", category: "react", description: "Dynamic learning platform with integrated gamification for driving license candidates. Focuses on UX and state persistence.", tags: ["Next.js", "UX", "State"], color: "border-green-500", link: "https://github.com/TheBigNik/drivingtest" }
];

// --- COMPONENTS ---

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

const RevealOnScroll = ({ children, delay = 0, className = "" }: RevealProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null); 

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

interface ParallaxProps {
  src: string;
  caption: string;
}

const ParallaxImage = ({ src, caption }: ParallaxProps) => {
  const [offset, setOffset] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const scrolled = window.scrollY;
      const elementTop = rect.top + scrolled;
      const viewHeight = window.innerHeight;
      
      const scrollProgress = (scrolled + viewHeight - elementTop) / (viewHeight + rect.height);
      setOffset((scrollProgress - 0.5) * 150);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={ref} className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden rounded-[3rem] group bg-gray-900/50">
      <img 
        src={src} 
        alt={caption}
        onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1514525253361-bee8a18744ad?q=80&w=2070"; }}
        className="absolute inset-0 w-full h-[120%] object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 ease-in-out"
        style={{ transform: `translateY(${offset}px)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
      <div className="absolute bottom-12 left-12 z-10">
        <div className="flex items-center gap-4 text-white">
          <Camera size={24} className="text-purple-400" />
          <p className="text-2xl font-black italic tracking-tighter uppercase">{caption}</p>
        </div>
      </div>
    </div>
  );
};

const Visualizer = ({ intensity = 1 }: { intensity?: number }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        let animationId: number;
        let offset = 0;

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.beginPath();
            ctx.strokeStyle = intensity > 1.5 ? '#bc13fe' : '#22d3ee';
            ctx.lineWidth = 2;
            ctx.moveTo(0, canvas.height / 2);

            for (let i = 0; i < canvas.width; i++) {
                const noise = intensity > 1.5 ? (Math.random() - 0.5) * 10 : 0;
                const y = Math.sin(i * 0.02 + offset) * (20 * intensity) * Math.sin(i * 0.005 + offset * 0.5) + noise + (canvas.height / 2);
                ctx.lineTo(i, y);
            }
            ctx.stroke();
            offset += 0.05 * intensity;
            animationId = requestAnimationFrame(render);
        };
        render();
        return () => cancelAnimationFrame(animationId);
    }, [intensity]);

    return <canvas ref={canvasRef} width="400" height="100" className="w-full opacity-50" />;
};

const ThreeSpaceBackground = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let renderer: THREE.WebGLRenderer;
    let starGeo: THREE.BufferGeometry;
    let stars: THREE.Points;
    let animationFrameId: number;

    const init = () => {
      if (!mountRef.current) return;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
      camera.position.z = 1; 
      camera.rotation.x = Math.PI / 2;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(window.devicePixelRatio);
      
      if(mountRef.current.children.length === 0) {
          mountRef.current.appendChild(renderer.domElement);
      }

      starGeo = new THREE.BufferGeometry();
      const positions = []; 
      const colors = []; 
      const color = new THREE.Color();
      
      for (let i = 0; i < 6000; i++) {
        positions.push(Math.random() * 600 - 300, Math.random() * 600 - 300, Math.random() * 600 - 300);
        const brightness = 0.2 + Math.random() * 0.2; 
        color.setHSL(0.6, 0.2, brightness); 
        colors.push(color.r, color.g, color.b);
      }
      
      starGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      starGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      
      stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 0.6, vertexColors: true, transparent: true, opacity: 0.35 }));
      scene.add(stars); 
      animate();
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (starGeo && starGeo.attributes.position) {
        const pos = starGeo.attributes.position.array as Float32Array;
        for (let i = 0; i < pos.length; i += 3) {
          pos[i + 1] -= 0.0008; 
          if (pos[i + 1] < -300) pos[i + 1] = 300;
        }
        starGeo.attributes.position.needsUpdate = true;
      }
      if (stars) stars.rotation.y += 0.000005; 
      if (renderer && scene && camera) renderer.render(scene, camera);
    };

    init();

    const resize = () => {
      if (!camera || !renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight; 
      camera.updateProjectionMatrix(); 
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize); 
      cancelAnimationFrame(animationFrameId);
      if (renderer) {
          renderer.dispose();
          if (mountRef.current && renderer.domElement.parentNode) {
              mountRef.current.removeChild(renderer.domElement);
          }
      }
    };
  }, []);
  
  return <div ref={mountRef} className="fixed top-0 left-0 w-full h-full -z-10 bg-[#050505]" />;
};

interface NavBarProps {
  setView: (view: string) => void;
  currentView: string;
}

const NavBar = ({ setView, currentView }: NavBarProps) => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (currentView !== 'dev') {
        setView('dev');
        setTimeout(() => {
            const el = document.getElementById(id);
            if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
        }, 100);
    } else {
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/5 bg-black/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-white">
        <button onClick={() => setView('dev')} className="font-sans font-bold text-2xl tracking-tighter hover:text-cyan-400 transition-colors flex items-center gap-2 neon-pulse">
          <Zap size={24} className={currentView === 'dev' ? 'text-cyan-400' : 'text-purple-500'} /> 
          NIKNUMB
        </button>
        
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400 uppercase tracking-widest items-center">
          <a href="#about" onClick={(e) => handleScroll(e, 'about')} className="hover:text-white transition-colors">About</a>
          <a href="#skills" onClick={(e) => handleScroll(e, 'skills')} className="hover:text-white transition-colors">Skills</a>
          <a href="#projects" onClick={(e) => handleScroll(e, 'projects')} className="hover:text-white transition-colors">Repos</a>
          <a href="#contact" onClick={(e) => handleScroll(e, 'contact')} className="hover:text-white transition-colors">Connect</a>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setView(currentView === 'music' ? 'dev' : 'music')} 
            className={`
                transition-all duration-500 px-4 py-1.5 rounded-full
                ${currentView === 'music' 
                    ? 'text-purple-400 font-serif italic normal-case text-lg shadow-[0_0_15px_rgba(188,19,254,0.4)] border border-purple-500/30 bg-purple-500/5' 
                    : 'text-pink-500/70 hover:text-pink-400 font-serif italic normal-case text-lg tracking-normal hover:shadow-[0_0_10px_rgba(236,72,153,0.3)]'}
            `}
          >
            Music
          </button>
          <a href="#contact-section" onClick={(e) => handleScroll(e, 'contact-section')} className="px-5 py-2 bg-white text-black font-black rounded-full text-xs hover:bg-cyan-400 transition-all shadow-xl uppercase tracking-tighter">
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section id="hero" className="max-w-7xl mx-auto px-6 mb-32 flex flex-col justify-center min-h-[85vh] pt-20 relative">
    <RevealOnScroll>
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 w-fit mb-8 backdrop-blur-md">
        <Lock size={14} className="text-purple-400" />
        <span className="text-xs text-purple-400 font-bold tracking-widest uppercase">System Operational: {PERSONAL_INFO.status}</span>
      </div>
    </RevealOnScroll>
    <RevealOnScroll delay={100}>
      <h1 className="text-5xl md:text-8xl lg:text-9xl font-black leading-[0.95] tracking-tighter mb-8 font-sans neon-cyan-glow">
        <span className="text-white uppercase">SECURE.</span><br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-500 font-black italic uppercase">NIKNUMB.</span>
      </h1>
    </RevealOnScroll>
    <RevealOnScroll delay={200}>
      <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mb-12 leading-relaxed font-light">
        I am <strong className="text-white">{PERSONAL_INFO.name}</strong>. Full-Stack Developer & Aspiring DevSecOps Engineer. 6 years of English teaching legacy fused with complex systems architecture.
      </p>
    </RevealOnScroll>
    <RevealOnScroll delay={300}>
      <div className="flex flex-wrap gap-4">
        <button onClick={() => document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-cyan-400 transition-all shadow-xl flex items-center gap-2">
          Start Project <Send size={18} />
        </button>
        <button onClick={() => document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-all flex items-center gap-2 backdrop-blur-sm group">
          <Terminal size={18} className="group-hover:text-cyan-400" /> AI Terminal
        </button>
      </div>
    </RevealOnScroll>
  </section>
);

const SkillsDetails = () => (
  <section id="skills" className="max-w-7xl mx-auto px-6 mb-32 pt-20">
    <RevealOnScroll>
      <div className="mb-16">
        <h2 className="text-4xl font-bold mb-4 text-white uppercase tracking-tighter">Core Competencies</h2>
        <p className="text-gray-400 max-w-xl">Deep-seated technical knowledge synthesized with 6 years of educational leadership.</p>
      </div>
    </RevealOnScroll>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {DETAILED_SKILLS.map((item, idx) => (
        <RevealOnScroll key={idx} delay={idx * 100}>
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all group h-full backdrop-blur-sm">
            <div className="mb-6 p-3 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">{item.icon}</div>
            <h3 className="text-xl font-bold mb-4 text-white uppercase tracking-tight">{item.category}</h3>
            <ul className="space-y-3">
              {item.skills.map((skill, sIdx) => (
                <li key={sIdx} className="text-sm text-gray-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500/50"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </RevealOnScroll>
      ))}
    </div>
  </section>
);

const BentoGrid = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current?.getContext('2d');
    if (ctx) {
      chartInstance.current = new Chart(ctx, {
        type: 'radar',
        data: SKILLS_DATA,
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: {
            r: {
              angleLines: { color: 'rgba(255, 255, 255, 0.05)' }, grid: { color: 'rgba(255, 255, 255, 0.05)' },
              pointLabels: { 
                color: '#e5e7eb', 
                // FIXED: Font weight must be 'bold' (string) or number, not "600" (string)
                font: { family: 'Inter', size: 10, weight: 'bold' } 
              },
              ticks: { display: false }
            }
          },
          plugins: { legend: { display: false } }
        }
      });
    }
    return () => { 
        if (chartInstance.current) chartInstance.current.destroy(); 
    };
  }, []);

  return (
    <section id="about" className="max-w-7xl mx-auto px-6 mb-32 pt-20">
      <RevealOnScroll>
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4 tracking-tight text-white neon-purple-glow uppercase">Professional Ecosystem</h2>
          <p className="text-gray-400 max-w-xl">Every data point of my professional and artistic identity.</p>
        </div>
      </RevealOnScroll>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-auto">
        <RevealOnScroll delay={100} className="md:col-span-8 md:row-span-2">
          <div className="bg-gradient-to-br from-white/10 to-transparent border border-white/10 rounded-[2.5rem] p-8 md:p-10 h-full flex flex-col justify-between group relative overflow-hidden backdrop-blur-md shadow-2xl hover:border-white/20 transition-all duration-500">
            <div className="absolute -top-10 -right-10 p-8 opacity-5 group-hover:opacity-10 transition-opacity rotate-12 pointer-events-none"><ShieldCheck size={280} /></div>
            <div>
              <div className="w-16 h-16 rounded-2xl bg-gray-900 mb-8 flex items-center justify-center text-white border border-white/10 shadow-xl group-hover:rotate-6 transition-transform"><Code size={32} className="text-purple-400" /></div>
              <h3 className="text-3xl md:text-4xl font-black mb-2 text-white tracking-tight">{PERSONAL_INFO.name}</h3>
              <p className="text-cyan-400 text-sm font-bold mb-8 uppercase tracking-widest">@{PERSONAL_INFO.handle}</p>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light mb-8 max-w-2xl">{PERSONAL_INFO.bio}</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" className="flex items-center gap-2 text-xs font-bold bg-white/5 hover:bg-cyan-500 hover:text-black border border-white/10 px-6 py-4 rounded-2xl transition-all uppercase tracking-widest text-white">LinkedIn</a>
              <a href={`https://${PERSONAL_INFO.github}`} target="_blank" className="flex items-center gap-2 text-xs font-bold bg-white/5 hover:bg-purple-500 hover:text-white border border-white/10 px-6 py-4 rounded-2xl transition-all uppercase tracking-widest text-white">GitHub</a>
              <a href={PERSONAL_INFO.instagram} target="_blank" className="flex items-center gap-2 text-xs font-bold bg-white/5 hover:bg-pink-600 hover:text-white border border-white/10 px-6 py-4 rounded-2xl transition-all uppercase tracking-widest text-white">Instagram</a>
            </div>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={200} className="md:col-span-4 md:row-span-2 min-h-[400px]">
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 h-full flex flex-col relative hover:border-purple-500/30 transition-colors backdrop-blur-sm shadow-xl">
            <h3 className="text-lg font-bold text-gray-200 flex items-center gap-3 mb-6 uppercase tracking-tight"><Cpu size={22} className="text-purple-500"/> Tech Proficiency</h3>
            <div className="flex-1 w-full h-full relative"><canvas ref={chartRef} /></div>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={300} className="md:col-span-5">
          <div className="bg-gradient-to-br from-purple-900/10 to-transparent border border-white/10 rounded-[2.5rem] p-8 h-full flex items-center gap-6 group hover:bg-purple-900/20 transition-all backdrop-blur-md">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:scale-110 group-hover:rotate-[360deg] duration-1000"><Disc className="text-purple-400" size={32} /></div>
            <div className="flex-1">
              <p className="text-[10px] font-black text-purple-400 mb-1 uppercase tracking-[0.2em]">NikNumb Composer</p>
              <h4 className="font-bold text-white text-xl leading-tight uppercase tracking-tight">Digital Orchestration</h4>
              <a href={PERSONAL_INFO.spotify} target="_blank" className="text-xs text-cyan-400 font-bold hover:underline mt-2 inline-block">Spotify Artist Profile →</a>
            </div>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={400} className="md:col-span-7">
          <div className="bg-black/40 border border-white/10 rounded-[2.5rem] p-8 flex items-center gap-8 overflow-hidden h-full group hover:bg-white/5 transition-all backdrop-blur-md">
            <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center shrink-0 border border-green-500/20 group-hover:scale-110 transition-transform"><Zap className="text-green-400" size={28} /></div>
            <div className="flex-1">
              <p className="text-[10px] font-black text-green-400 mb-2 uppercase tracking-[0.2em]">6+ Years Leadership</p>
              <p className="font-bold text-white text-lg leading-tight uppercase tracking-tight">Educational Communication Specialist</p>
              <div className="w-full bg-white/5 h-2 rounded-full mt-4 overflow-hidden"><div className="bg-green-500/40 w-[95%] h-full animate-pulse"></div></div>
            </div>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={500} className="md:col-span-4">
          <a href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`} className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 h-full flex flex-col justify-center items-center text-center group hover:bg-cyan-500/10 transition-all backdrop-blur-md block border-b-cyan-500/50 border-b-2">
            <Phone size={24} className="text-cyan-400 mb-2 group-hover:-translate-y-1 transition-transform" />
            <h4 className="font-bold text-base text-white tracking-tight">{PERSONAL_INFO.phone}</h4>
            <p className="text-[8px] text-gray-500 font-black mt-1 uppercase tracking-widest">Tap to Call</p>
          </a>
        </RevealOnScroll>
        <RevealOnScroll delay={600} className="md:col-span-3">
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 h-full flex flex-col justify-center group hover:bg-purple-500/10 transition-all backdrop-blur-md border-b-purple-500/50 border-b-2">
            <span className="text-[10px] font-black text-purple-400 mb-2 uppercase tracking-widest">Academia</span>
            <h4 className="font-bold text-base text-white leading-tight uppercase tracking-tight">BSc Computer Engineering</h4>
            <p className="text-[10px] text-gray-400 mt-1 font-medium italic">2025 Graduate</p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={700} className="md:col-span-5">
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 h-full flex items-center gap-6 group hover:bg-white/10 transition-all backdrop-blur-md border-b-cyan-500/50 border-b-2">
            <MapPin size={24} className="text-cyan-400 group-hover:scale-110 transition-transform" />
            <div>
              <h4 className="font-bold text-base text-white tracking-tight uppercase tracking-tight">{PERSONAL_INFO.location}</h4>
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Global Remote Operations</p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

const Marquee = () => {
  const techStack = [
    { name: "PYTHON", color: "neon-cyan" }, { name: "DJANGO", color: "neon-purple" },
    { name: "DOCKER", color: "neon-cyan" }, { name: "KUBERNETES", color: "neon-purple" },
    { name: "NEXT.JS", color: "neon-cyan" }, { name: "SECURITY", color: "neon-purple" },
    { name: "AWS", color: "neon-cyan" }, { name: "CI/CD", color: "neon-purple" }, { name: "TYPESCRIPT", color: "neon-purple" }
  ];
  return (
    <section className="w-full border-y border-white/5 bg-black/40 mb-32 py-12 relative overflow-visible">
      <div className="mask-fade w-full relative">
        <div className="animate-marquee flex gap-20">
          {techStack.map((item, i) => (<span key={i} className={`text-5xl md:text-6xl font-black tracking-tighter transition-all duration-500 cursor-default inline-block italic lowercase ${item.color}`}>{item.name}</span>))}
          {techStack.map((item, i) => (<span key={`dup-${i}`} className={`text-5xl md:text-6xl font-black tracking-tighter transition-all duration-500 cursor-default inline-block italic lowercase ${item.color}`}>{item.name}</span>))}
        </div>
      </div>
    </section>
  );
};

const AIPlayground = () => {
  const [messages, setMessages] = useState([{ text: "Security Console initialized. Hossein is ready. Ask about DevSecOps, or his Music.", isUser: false }]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = () => { 
    if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: scrollContainerRef.current.scrollHeight, behavior: "smooth" }); 
    }
  };
  
  useEffect(() => { scrollToBottom(); }, [messages, isTyping]);
  
  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userText = input; 
    setMessages(prev => [...prev, { text: userText, isUser: true }]); 
    setInput(""); 
    setIsTyping(true);
    setTimeout(() => { 
        setMessages(prev => [...prev, { text: `Request acknowledged. Analyzing "${userText}" within the framework...`, isUser: false }]); 
        setIsTyping(false); 
    }, 1500);
  };

  return (
    <section id="playground" className="max-w-4xl mx-auto px-6 mb-32 pt-20">
      <RevealOnScroll><div className="text-center mb-10"><h2 className="text-4xl font-bold mb-4 text-white neon-cyan-glow uppercase tracking-widest italic">Command Center</h2></div></RevealOnScroll>
      <RevealOnScroll delay={200}>
        <div className="bg-black/80 border border-white/10 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl">
          <div ref={scrollContainerRef} className="h-96 overflow-y-auto p-8 space-y-4 font-mono text-sm">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-4 ${msg.isUser ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center border ${msg.isUser ? 'bg-white/10 border-white/20' : 'bg-purple-900/30 text-purple-400 border-purple-500/30'}`}>{msg.isUser ? '>' : '#'}</div>
                <div className={`p-4 rounded-2xl max-w-[80%] ${msg.isUser ? 'bg-white/10 text-white' : 'bg-white/5 text-purple-300'}`}>{msg.text}</div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-4 animate-pulse text-white">
                <div className="w-8 h-8 rounded bg-purple-900/30 border border-purple-500/30 flex items-center justify-center text-purple-400">#</div>
                <div className="p-4 rounded-2xl bg-gray-900/50 text-purple-500 flex items-center gap-3"><Loader2 size={16} className="animate-spin" /> Handshake in progress...</div>
              </div>
            )}
          </div>
          <div className="p-6 bg-gray-900/50 border-t border-white/10 flex gap-4">
            <input 
                type="text" 
                value={input} 
                onChange={(e) => setInput(e.target.value)} 
                onKeyPress={(e) => e.key === 'Enter' && handleSend()} 
                placeholder="Query terminal..." 
                disabled={isTyping} 
                className="flex-1 bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-sm font-mono text-white focus:outline-none focus:border-purple-500/50 disabled:opacity-50 transition-all" 
            />
            <button 
                onClick={handleSend} 
                disabled={isTyping} 
                className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 rounded-xl text-xs font-black font-mono transition-all disabled:bg-gray-700 tracking-widest uppercase"
            >
                SEND
            </button>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

const MusicContent = () => {
    const [mood, setMood] = useState('industrial'); 

    const moodStyles = {
        industrial: 'neon-purple-glow text-purple-400 border-purple-500/30 glitch-active',
        ethereal: 'neon-cyan-glow text-cyan-400 border-cyan-500/30',
        deep: 'shadow-[0_0_20px_rgba(236,72,153,0.3)] text-pink-500 border-pink-500/30'
    };

    return (
        <div className={`pt-20 pb-20 transition-all duration-700 ${mood === 'industrial' ? 'bg-black/95' : 'bg-transparent'}`}>
            <RevealOnScroll>
                <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
                    <div className="inline-block px-4 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6">Oscillating Identity</div>
                    <h1 className={`text-7xl md:text-9xl font-black italic tracking-tighter uppercase leading-none transition-all duration-700 ${mood === 'industrial' ? 'text-white' : mood === 'ethereal' ? 'text-cyan-400' : 'text-pink-500'}`}>
                        {mood === 'industrial' ? 'NIK NUMB' : 'SONIC ARCHITECT'}
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 mt-8 font-light italic tracking-widest">Logic Pro // Industrial Textures // Melodic Loops</p>
                    
                    <div className="flex justify-center gap-4 mt-10">
                        {['industrial', 'ethereal', 'deep'].map(m => (
                            <button 
                                key={m}
                                onClick={() => setMood(m)}
                                className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${mood === m ? (moodStyles as any)[m] + ' bg-white/5' : 'text-gray-500 border-white/5 hover:border-white/20'}`}
                            >
                                {m}
                            </button>
                        ))}
                    </div>
                </div>
            </RevealOnScroll>

            {/* Live Parallax Gallery */}
            <section className="max-w-7xl mx-auto px-6 mb-32 space-y-12">
                <RevealOnScroll>
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-4xl font-black text-white uppercase tracking-tighter italic italic">Live Experience</h3>
                            <p className="text-gray-500 text-sm uppercase tracking-widest mt-2">Captured moments of sonic transmission</p>
                        </div>
                        <div className="flex gap-2">
                             {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-purple-500/30"></div>)}
                        </div>
                    </div>
                </RevealOnScroll>
                
                {MUSIC_DATA.livePhotos.map((photo, idx) => (
                  <RevealOnScroll key={idx} delay={idx * 100}>
                    <ParallaxImage src={photo.src} caption={photo.caption} />
                  </RevealOnScroll>
                ))}
            </section>

            {/* Signal Chain Visualization */}
            <section className="max-w-7xl mx-auto px-6 mb-32">
                <RevealOnScroll>
                    <div className="p-12 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-xl">
                        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
                            <div>
                                <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic mb-2">Processing Rack</h3>
                                <p className="text-gray-500 text-xs font-mono uppercase tracking-widest">The Signal Chain of a Sonic Architect</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Pulse size={20} className="text-cyan-400 animate-pulse" />
                                <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">Active Processing</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            {MUSIC_DATA.signal_chain.map((link, idx) => (
                                <div key={idx} className="relative group">
                                    <div className="p-6 bg-black/40 border border-white/5 rounded-2xl group-hover:border-cyan-500/30 transition-all">
                                        <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-2 block">{link.type}</span>
                                        <h4 className="text-white font-bold text-sm uppercase mb-1">{link.name}</h4>
                                        <p className="text-cyan-400 text-[10px] font-mono">{link.value}</p>
                                    </div>
                                    {idx < 3 && <div className="hidden md:block absolute top-1/2 -right-4 translate-y-[-50%] text-white/10">→</div>}
                                </div>
                            ))}
                        </div>
                    </div>
                </RevealOnScroll>
            </section>

            {/* Live Session (SoundCloud) */}
            <section className="max-w-7xl mx-auto px-6 mb-32">
                <RevealOnScroll>
                    <div className="mb-12 flex items-center justify-between">
                        <div>
                            <h3 className="text-3xl font-black text-white uppercase tracking-tighter italic mb-4">Live at StudioBox</h3>
                            <p className="text-gray-400 max-w-xl">Raw signals from the "Kojaye Ghesei?" live session.</p>
                        </div>
                        <div className="w-12 h-12 rounded-full border border-orange-500/30 flex items-center justify-center text-orange-500 hover:bg-orange-500/10 transition-colors">
                            <Waves size={24} />
                        </div>
                    </div>
                    <div className="rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl bg-black/40">
                        <iframe width="100%" height="450" scrolling="no" frameBorder="no" allow="autoplay" src={MUSIC_DATA.soundcloudPlaylist} />
                    </div>
                </RevealOnScroll>
            </section>

            {/* Spotify Stream Library with Metadata */}
            <section className="max-w-7xl mx-auto px-6 mb-32">
                <RevealOnScroll>
                    <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <h3 className="text-3xl font-black text-white uppercase tracking-tighter italic mb-4">The Oscillating Archives</h3>
                            <p className="text-gray-400">Deep catalog stream with technical architecture specs.</p>
                        </div>
                        <Visualizer intensity={mood === 'industrial' ? 2 : 1} />
                    </div>
                </RevealOnScroll>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {MUSIC_DATA.spotifyTracks.map((track, idx) => (
                        <RevealOnScroll key={track.id} delay={idx * 50}>
                            <div className="relative group rounded-3xl overflow-hidden bg-black/40 border border-white/10 hover:border-purple-500/30 transition-all">
                                {/* FIXED: Correct Spotify Embed URL */}
                                <iframe 
                                    style={{ borderRadius: '12px' }} 
                                    src={`https://open.spotify.com/embed/track/${track.id}?utm_source=generator&theme=0`} 
                                    width="100%" 
                                    height="352" 
                                    frameBorder="0" 
                                    allowFullScreen={false} 
                                    allow="autoplay; encrypted-media; fullscreen; picture-in-picture" 
                                    loading="lazy" 
                                />
                                <div className="absolute top-4 right-4 flex gap-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="px-2 py-1 bg-black/60 backdrop-blur-md rounded text-[8px] font-black text-white uppercase tracking-widest">{track.bpm} BPM</span>
                                    <span className="px-2 py-1 bg-purple-500/60 backdrop-blur-md rounded text-[8px] font-black text-white uppercase tracking-widest">KEY: {track.key}</span>
                                </div>
                            </div>
                        </RevealOnScroll>
                    ))}
                </div>
            </section>

            {/* Apple Music Transmissions */}
            <section className="max-w-7xl mx-auto px-6 mb-32">
                <RevealOnScroll>
                    <h3 className="text-3xl font-black text-white uppercase tracking-tighter italic mb-12">Apple Transmissions</h3>
                </RevealOnScroll>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {MUSIC_DATA.appleTracks.map((track, idx) => (
                        <RevealOnScroll key={track.id} delay={idx * 100}>
                            <div className="relative group rounded-xl overflow-hidden shadow-2xl bg-black/20 border border-white/5">
                                <iframe allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" frameBorder="0" height="175" style={{ width: '100%', maxWidth: '100%', overflow: 'hidden', borderRadius: '10px' }} src={`https://embed.music.apple.com/us/song/${track.id}`} />
                                <div className="p-4 border-t border-white/5 flex items-center justify-between">
                                    <span className="text-[10px] font-black text-pink-500 uppercase tracking-[0.2em]">{track.title}</span>
                                    <span className="text-[8px] font-mono text-gray-500">{track.bpm} BPM // {track.key}</span>
                                </div>
                            </div>
                        </RevealOnScroll>
                    ))}
                </div>
            </section>
        </div>
    );
};

const TelegramContact = () => {
  const [status, setStatus] = useState('idle'); 
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
        setStatus('error');
        return;
    }

    setStatus('loading');
    const text = `🚀 *New Project Inquiry*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n\n*Message:*\n${formData.message}`;
    
    try {
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: text,
          parse_mode: 'Markdown'
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact-section" className="max-w-7xl mx-auto px-6 mb-32 pt-20">
        <RevealOnScroll>
            <div className="contact-container rounded-[3rem] p-8 md:p-16 lg:p-20 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] -mr-48 -mt-48"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] -ml-48 -mb-48"></div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                    <div>
                        <h2 className="text-6xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase italic neon-cyan-glow leading-[0.9]">SECURE<br/>TRANSMISSION</h2>
                        <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-md">
                            Direct handshake via Telegram. Send an encrypted message for project inquiries, collaborations, or technical consultation.
                        </p>
                        <div className="space-y-6">
                            <div className="flex items-center gap-6 group">
                                <div className="contact-icon-box text-cyan-400 group-hover:scale-110 transition-transform"><Mail size={22}/></div>
                                <span className="text-gray-300 font-medium group-hover:text-white transition-colors">{PERSONAL_INFO.email}</span>
                            </div>
                            <div className="flex items-center gap-6 group">
                                <div className="contact-icon-box text-purple-400 group-hover:scale-110 transition-transform"><Phone size={22}/></div>
                                <span className="text-gray-300 font-medium group-hover:text-white transition-colors">{PERSONAL_INFO.phone}</span>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-box backdrop-blur-3xl shadow-3xl">
                        {status === 'success' ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-10">
                                <CheckCircle2 size={64} className="text-green-400 mb-6 animate-bounce" />
                                <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-tighter">SIGNAL RECEIVED</h3>
                                <p className="text-gray-400">Handshake complete. Expect a response via Telegram shortly.</p>
                                <button 
                                    onClick={() => setStatus('idle')}
                                    className="mt-8 text-cyan-400 font-bold hover:underline uppercase text-xs tracking-widest"
                                >
                                    Transmit Again
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-2">
                                    <label className="contact-label">Entity Name</label>
                                    <input 
                                        type="text" 
                                        required
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        className="contact-input"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="contact-label">Digital Link (Email)</label>
                                    <input 
                                        type="email" 
                                        required
                                        placeholder="email@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        className="contact-input"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="contact-label">Transmission Content</label>
                                    <textarea 
                                        required
                                        rows={4}
                                        placeholder="What are we building?"
                                        value={formData.message}
                                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                                        className="contact-input resize-none"
                                    ></textarea>
                                </div>
                                
                                <div className="space-y-4">
                                    <button 
                                        type="submit" 
                                        disabled={status === 'loading'}
                                        className="contact-submit-btn"
                                    >
                                        {status === 'loading' ? (
                                            <><Loader2 className="animate-spin" size={20} /> Encrypting...</>
                                        ) : (
                                            <><Send size={20} /> TRANSMIT DATA</>
                                        )}
                                    </button>

                                    <a 
                                        href={PERSONAL_INFO.telegram}
                                        target="_blank"
                                        className="contact-ghost-btn"
                                    >
                                        <Bot size={16} className="text-purple-400" /> MESSAGE VIA BOT INSTEAD
                                    </a>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </RevealOnScroll>
    </section>
  );
};

const Footer = () => (
  <footer id="contact" className="bg-black border-t border-white/10 pt-20 pb-10 relative overflow-visible">
    <div className="max-w-4xl mx-auto px-6">
      <RevealOnScroll>
        <div className="mb-20">
          <h2 className="text-5xl font-black mb-8 text-center text-white italic tracking-tighter uppercase neon-pulse-glow italic">LET'S CONNECT.</h2>
          <div className="bg-gray-900/50 border border-gray-800 rounded-[2.5rem] font-mono text-sm p-8 backdrop-blur-md shadow-2xl">
            <div className="flex gap-3 mb-6"><div className="w-3 h-3 rounded-full bg-red-500/50"></div><div className="w-3 h-3 rounded-full bg-yellow-500/50"></div><div className="w-3 h-3 rounded-full bg-green-500/50"></div></div>
            <div className="text-gray-300 space-y-4">
              <p className="flex items-center gap-3"><span className="text-green-400 font-bold">$</span> <span>./initiate_handshake.sh</span></p>
              <div className="mt-6 p-6 border border-white/10 bg-black/40 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex items-center gap-4 group">
                  <Mail className="text-cyan-400 group-hover:scale-110 transition-transform" size={20} />
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-gray-100 hover:text-cyan-400 transition-colors font-medium text-xs break-all">{PERSONAL_INFO.email}</a>
                </div>
                <div className="flex items-center gap-4 group">
                  <Phone className="text-purple-400 group-hover:scale-110 transition-transform" size={20} />
                  <a href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`} className="text-gray-100 hover:text-purple-400 transition-colors font-medium">{PERSONAL_INFO.phone}</a>
                </div>
                <div className="flex items-center gap-4 group">
                  <Linkedin className="text-cyan-400 group-hover:scale-110 transition-transform" size={20} />
                  <a href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" className="text-gray-100 hover:text-cyan-400 transition-colors font-medium">LinkedIn</a>
                </div>
                <div className="flex items-center gap-4 group">
                  <Twitter className="text-purple-400 group-hover:scale-110 transition-transform" size={20} />
                  <a href={PERSONAL_INFO.twitter} target="_blank" className="text-gray-100 hover:text-purple-400 transition-colors font-medium">Twitter</a>
                </div>
                <div className="flex items-center gap-4 group">
                  <Instagram className="text-pink-500 group-hover:scale-110 transition-transform" size={20} />
                  <a href={PERSONAL_INFO.instagram} target="_blank" className="text-gray-100 hover:text-pink-500 transition-colors font-medium">Instagram</a>
                </div>
                <div className="flex items-center gap-4 group">
                  <Github className="text-cyan-400 group-hover:scale-110 transition-transform" size={20} />
                  <a href={`https://${PERSONAL_INFO.github}`} target="_blank" className="text-gray-100 hover:text-cyan-400 transition-colors font-medium">GitHub</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
      <div className="text-center border-t border-white/5 pt-12 text-gray-500 text-[10px] font-black tracking-[0.3em] uppercase">© 2026 {PERSONAL_INFO.name}. FULL-STACK DEVSECOPS PROFESSIONAL.</div>
    </div>
  </footer>
);

export default function App() {
  const [view, setView] = useState('dev');
  return (
    <div className="min-h-screen text-gray-100 font-sans selection:bg-purple-500 selection:text-white overflow-x-hidden relative bg-[#050505]">
      {/* ThreeSpaceBackground handles its own cleanup now */}
      <ThreeSpaceBackground />
      <div className="relative z-10">
        <NavBar setView={setView} currentView={view} />
        <main>
          {view === 'dev' ? (
            <>
              <Hero />
              <Marquee />
              <BentoGrid />
              <SkillsDetails />
              <AIPlayground />
              <section id="projects" className="max-w-7xl mx-auto px-6 mb-32 pt-20">
                <RevealOnScroll>
                  <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
                    <div>
                      <h2 className="text-4xl font-bold mb-4 text-white uppercase tracking-tighter italic neon-cyan-glow">Live Repositories</h2>
                      <p className="text-gray-400 max-w-md">The codebase powering my DevSecOps mission.</p>
                    </div>
                  </div>
                </RevealOnScroll>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {PROJECTS_DATA.map((p, index) => (
                    <RevealOnScroll key={p.id} delay={index * 50}>
                      <a href={p.link} target="_blank" className={`bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-all cursor-pointer h-full flex flex-col border-t-4 ${p.color} block group relative overflow-hidden shadow-xl backdrop-blur-sm`}>
                        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none"><Rocket size={100} className="text-white"/></div>
                        <div className="flex justify-between items-start mb-6 relative z-10">
                          <h3 className="text-xl font-black text-white group-hover:text-cyan-400 transition-colors uppercase tracking-tight">{p.title}</h3>
                          <ExternalLink size={18} className="text-gray-500 group-hover:text-white" />
                        </div>
                        <p className="text-gray-400 text-sm mb-8 flex-grow leading-relaxed font-light relative z-10">{p.description}</p>
                        <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                          {p.tags.map(tag => (<span key={tag} className="text-[10px] font-bold text-gray-300 bg-white/5 border border-white/10 px-4 py-1.5 rounded-lg uppercase tracking-wider">{tag}</span>))}
                        </div>
                      </a>
                    </RevealOnScroll>
                  ))}
                </div>
              </section>
              <TelegramContact />
            </>
          ) : (
            <MusicContent />
          )}
        </main>
        <Footer />
      </div>
    </div>
  );
}