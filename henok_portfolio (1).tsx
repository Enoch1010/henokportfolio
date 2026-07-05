import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { 
  Github, ExternalLink, Mail, MapPin, Phone, Menu, X, 
  Download, Terminal, Code, Database, Cloud, Cpu, 
  Smartphone, Layout, Server, CheckCircle, Star, 
  Send, ChevronUp, Layers, Code2
} from 'lucide-react';

const NAV_LINKS = ['Home', 'About', 'Skills', 'Services', 'Projects', 'Experience', 'Contact'];

const SKILLS = [
  { category: 'Frontend', icon: <Layout className="w-6 h-6" />, items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'] },
  { category: 'Backend', icon: <Server className="w-6 h-6" />, items: ['Node.js', 'Express', 'Python', 'Django', 'GraphQL', 'REST APIs'] },
  { category: 'Database', icon: <Database className="w-6 h-6" />, items: ['MongoDB', 'PostgreSQL', 'Redis', 'Prisma', 'Supabase'] },
  { category: 'DevOps & Cloud', icon: <Cloud className="w-6 h-6" />, items: ['AWS', 'Docker', 'CI/CD', 'Vercel', 'Linux'] },
];

const SERVICES = [
  { title: 'Full Stack Development', description: 'End-to-end web application development using modern technologies and best practices.', icon: <Layers className="w-8 h-8" /> },
  { title: 'Frontend Engineering', description: 'Crafting pixel-perfect, highly responsive, and accessible user interfaces with smooth animations.', icon: <Layout className="w-8 h-8" /> },
  { title: 'Backend Systems', description: 'Designing scalable architectures, robust REST/GraphQL APIs, and secure database structures.', icon: <Server className="w-8 h-8" /> },
  { title: 'UI/UX Implementation', description: 'Translating complex design systems into functional, interactive, and beautiful web components.', icon: <Code2 className="w-8 h-8" /> },
];

const PROJECTS = [
  {
    id: 1,
    title: 'Aura E-Commerce',
    description: 'A premium headless e-commerce platform with 3D product previews, real-time inventory, and Stripe integration.',
    image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800&h=600',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Stripe', 'Sanity'],
    category: 'Full Stack',
  },
  {
    id: 2,
    title: 'Nexus Analytics',
    description: 'Real-time dashboard for web traffic analytics. Features complex data visualization and websockets.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=600',
    tech: ['React', 'Node.js', 'Socket.io', 'D3.js', 'PostgreSQL'],
    category: 'Backend',
  },
  {
    id: 3,
    title: 'Synthetix AI',
    description: 'An AI-powered writing assistant that generates high-quality content using custom-trained language models.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800&h=600',
    tech: ['Vue.js', 'Python', 'FastAPI', 'OpenAI', 'Redis'],
    category: 'AI Integration',
  },
  {
    id: 4,
    title: 'Oasis Mobile',
    description: 'Cross-platform mobile application for mental wellness, featuring daily meditation tracking and ambient sounds.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800&h=600',
    tech: ['React Native', 'Expo', 'Firebase', 'Redux'],
    category: 'Mobile',
  }
];

const EXPERIENCE = [
  {
    year: 'August 2023 - Present',
    role: 'Senior Software Engineer',
    company: 'TechNova Solutions',
    description: 'Stepped into a full-time Senior Software Engineer role immediately following graduation. Currently leading a development team of 6 engineers to migrate legacy monolith systems to a microservices architecture. Designed reliable high-throughput backend APIs and improved web performance metrics by 40%.'
  },
  {
    year: 'Graduated: July 30, 2023',
    role: 'B.Sc. in Computer Science',
    company: 'Unity University',
    description: 'Earned a Bachelor of Science in Computer Science. Specialized in software engineering principles, complex database architectures, algorithms, and distributed network systems. Graduated with a robust portfolio of real-world academic projects.'
  },
  {
    year: '2021 - July 2023',
    role: 'Full Stack Developer (Part-Time & Contract)',
    company: 'Creative Web Agency',
    description: 'Engineered responsive web applications for 15+ external clients. Balanced academic workload at Unity University with production-level development. Spearheaded the agency-wide transition to Next.js, React, and Tailwind CSS, speeding up initial page speeds by 25%.'
  },
  {
    year: '2020 - 2021',
    role: 'Junior Frontend Developer',
    company: 'StartUp Inc.',
    description: 'Began professional software engineering journey during the early years of university studies. Built responsive user interfaces and interactive dashboards using React and Redux, collaborating directly with UI/UX design teams to implement pixel-perfect layouts.'
  }
];

const STATS = [
  { label: 'Years Experience', value: 3 },
  { label: 'Projects Completed', value: 15, suffix: '+' },
  { label: 'Happy Clients', value: 10, suffix: '+' },
  { label: 'Github Commits', value: 1200, suffix: '+' },
];

const TiltCard = ({ children, className = '' }) => {
  const x = useSpring(0, { stiffness: 400, damping: 30 });
  const y = useSpring(0, { stiffness: 400, damping: 30 });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    x.set((mouseX - centerX) / 15);
    y.set(-(mouseY - centerY) / 15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className={`perspective-1000 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateY: x, rotateX: y, transformStyle: "preserve-3d" }}
    >
      {children}
    </motion.div>
  );
};

const SectionHeading = ({ title, subtitle }) => (
  <div className="mb-16 text-center md:text-left">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] to-[#06B6D4] inline-block mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-gray-400 text-lg max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('Home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [photoSrc, setPhotoSrc] = useState('hen coder.jpg');
  const [hoveredLink, setHoveredLink] = useState(null); 
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map(link => document.getElementById(link.toLowerCase()));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(NAV_LINKS[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 140, // Height buffer matching stacked header
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  const handleImageError = () => {
    if (photoSrc === 'hen coder.jpg') {
      setPhotoSrc('hen%20coder.jpg');
    } 
    else if (photoSrc === 'hen%20coder.jpg') {
      setPhotoSrc('./hen%20coder.jpg');
    } 
    else if (photoSrc === './hen%20coder.jpg') {
      setPhotoSrc('https://images.unsplash.com/photo-1580894732444-8fecef2271ff?auto=format&fit=crop&q=80&w=800&h=1000');
    }
  };

  return (
    <div className="bg-[#09090B] min-h-screen text-white font-sans selection:bg-[#6366F1]/30 selection:text-white overflow-x-hidden">
      
      {/* Custom Global CSS Stylesheet for interactive gradients */}
      <style>{`
        @keyframes gradient-flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .navbar-interactive {
          background: linear-gradient(-45deg, rgba(99, 102, 241, 0.12), rgba(139, 92, 246, 0.12), rgba(6, 182, 212, 0.12));
          background-size: 300% 300%;
          animation: gradient-flow 15s ease infinite;
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .navbar-interactive:hover {
          background: linear-gradient(-45deg, rgba(99, 102, 241, 0.3), rgba(236, 72, 153, 0.3), rgba(6, 182, 212, 0.3));
          background-size: 300% 300%;
          border-bottom-color: rgba(99, 102, 241, 0.35);
          box-shadow: 0 10px 45px -15px rgba(99, 102, 241, 0.4);
          animation: gradient-flow 6s ease infinite;
        }
        .menubar-capsule {
          background: linear-gradient(90deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.15), rgba(6, 182, 212, 0.15));
          background-size: 300% 300%;
          animation: gradient-flow 12s ease infinite;
        }
      `}</style>

      {/* Custom Cursor */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-[#6366F1] pointer-events-none z-[100] hidden md:block mix-blend-difference"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? 'rgba(99, 102, 241, 0.2)' : 'transparent'
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      />

      {/* Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#6366F1] to-[#06B6D4] origin-left z-50" style={{ scaleX }} />

      {/* Background Animated Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#6366F1]/10 blur-[120px] mix-blend-screen" />
        <div className="absolute top-[40%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#06B6D4]/10 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-[#8B5CF6]/10 blur-[150px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      {/* Stacked Premium Header Navigation */}
      <nav className="fixed top-0 w-full z-40 navbar-interactive backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.2)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col items-center justify-center relative">
          
          {/* Row 1: Fully Centered Identity */}
          <div className="flex items-center justify-between w-full md:justify-center relative">
            <div className="w-10 h-10 md:hidden" /> 
            <div className="text-2xl font-bold tracking-tighter cursor-pointer text-center mx-auto" onClick={() => scrollTo('home')}>
              <span className="text-white">Henok</span>
              <span className="text-[#6366F1]">.dev</span>
            </div>
            
            <button className="md:hidden text-gray-300 hover:text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Row 2: Flowing Multicolor Menubar Capsule (Desktop Only) */}
          <div className="hidden md:flex mt-4 p-1.5 rounded-full menubar-capsule border border-white/15 shadow-[0_8px_32px_rgba(99,102,241,0.25)] justify-center items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                onMouseEnter={() => {
                  setIsHovering(true);
                  setHoveredLink(link);
                }}
                onMouseLeave={() => {
                  setIsHovering(false);
                  setHoveredLink(null);
                }}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeSection === link ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className="relative z-10">{link}</span>

                {/* Sliding Glass Capsule Highlight */}
                <AnimatePresence>
                  {hoveredLink === link && (
                    <motion.div
                      layoutId="hoverMenuBg"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-gradient-to-r from-[#6366F1]/20 via-[#8B5CF6]/20 to-[#06B6D4]/20 rounded-xl -z-10 border border-white/10 shadow-[0_0_15px_rgba(99,102,241,0.2)] overflow-hidden"
                    >
                      <div className="absolute inset-0 navbar-interactive opacity-60" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Active Underline */}
                {activeSection === link && (
                  <motion.div 
                    layoutId="activeNav" 
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-[#6366F1] to-[#06B6D4]" 
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#09090B]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col space-y-4">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollTo(link)}
                    className={`text-left text-lg font-medium ${activeSection === link ? 'text-[#6366F1]' : 'text-gray-400'}`}
                  >
                    {link}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Page Layout Wrapper */}
      <main className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* --- HERO SECTION --- */}
        <section id="home" className="min-h-screen flex items-center pt-32">
          <div className="grid md:grid-cols-2 gap-12 items-center w-full">
            <div className="order-2 md:order-1">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <span className="inline-block py-1 px-3 rounded-full bg-[#6366F1]/10 text-[#6366F1] border border-[#6366F1]/20 text-sm font-semibold mb-6">
                  Available for new opportunities
                </span>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
                  Crafting Digital <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#06B6D4]">Experiences</span>
                </h1>
                <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
                  I'm a Full Stack Engineer specializing in building exceptional digital experiences. Currently focused on building accessible, human-centered products.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => scrollTo('projects')}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                    className="px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-100 transition-colors flex items-center gap-2"
                  >
                    View Projects <ChevronUp className="rotate-90 w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => scrollTo('contact')}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                    className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2"
                  >
                    Contact Me <Mail className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </div>
            
            {/* 3D Orb Graphic Representation */}
            <div className="order-1 md:order-2 flex justify-center items-center h-[400px] md:h-[600px] relative">
               <TiltCard className="w-full h-full relative flex items-center justify-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full border border-[#6366F1]/30 border-dashed"
                  />
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute w-48 h-48 md:w-72 md:h-72 rounded-full border border-[#06B6D4]/30"
                  />
                  <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] blur-sm relative z-10 opacity-80 mix-blend-screen" />
                  <div className="absolute w-32 h-32 md:w-48 md:h-48 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 z-20 flex items-center justify-center shadow-2xl overflow-hidden text-center p-4">
                     <span className="font-bold text-lg md:text-2xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 block w-full text-center">Henok.dev</span>
                  </div>
               </TiltCard>
            </div>
          </div>
        </section>

        {/* --- ABOUT SECTION --- */}
        <section id="about" className="py-24">
          <SectionHeading title="About Me" subtitle="Get to know me, my background, and what drives my passion for technology." />
          <div className="grid md:grid-cols-12 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-5 relative"
            >
              {/* macOS IDE Window Wrapper around profile picture */}
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#12121a] shadow-2xl relative">
                <div className="bg-[#1a1a24] px-4 py-3 border-b border-white/5 flex items-center justify-between">
                  <div className="flex space-x-2">
                    <span className="w-3.5 h-3.5 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3.5 h-3.5 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-gray-500">henok_workspace.jpg</span>
                  <div className="w-12 h-1" />
                </div>
                
                <div className="aspect-[3/4] md:aspect-[4/5] overflow-hidden relative group">
                  <img 
                    src={photoSrc} 
                    onError={handleImageError}
                    alt="Henok Workspace Coding" 
                    className="w-full h-full object-cover object-top filter transition-all duration-500 scale-105 group-hover:scale-100"
                  />
                  
                  {/* Floating live active banner */}
                  <div className="absolute bottom-3 left-3 bg-black/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 font-mono text-[10px] tracking-wider text-[#06B6D4] flex items-center gap-2 z-20">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
                    <span>⚡ SYS_ACTIVE: DEVELOPER_ENVIRONMENT</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-[#8B5CF6] rounded-2xl -z-10 blur-xl opacity-50" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-7 space-y-6 text-gray-300 text-lg leading-relaxed"
            >
              <p>
                Hello! I'm Henok, a software engineer deeply committed to engineering robust backend backbones and interactive frontend experiences. My work is shaped by a high attention to detail, maintaining the fine balance between user-friendly design systems and high-throughput background logic.
              </p>
              <p>
                Since graduating with a B.Sc. in Computer Science from Unity University on July 30, 2023, I have been focused on structuring advanced software architectures. Whether managing real-time data systems or configuring responsive web frontends, I design modern application stacks optimized for accessibility, responsiveness, and top-tier execution speeds.
              </p>
              <p>
                Here are a few technologies I've been working with recently:
              </p>
              <ul className="grid grid-cols-2 gap-2 text-sm font-mono text-[#06B6D4] mt-4">
                {['JavaScript (ES6+)', 'TypeScript', 'React & Next.js', 'Node.js', 'Three.js', 'Tailwind CSS'].map(tech => (
                  <li key={tech} className="flex items-center gap-2">
                    <span className="text-[#6366F1]">▹</span> {tech}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* --- STATS SECTION --- */}
        <section className="py-12 border-y border-white/5 bg-white/[0.02]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, idx) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-mono flex items-center justify-center">
                   {stat.value}
                   <span className="text-[#6366F1]">{stat.suffix}</span>
                </div>
                <div className="text-gray-400 text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- SKILLS SECTION --- */}
        <section id="skills" className="py-24">
          <SectionHeading title="Technical Arsenal" subtitle="A comprehensive overview of the tools, languages, and frameworks I use to build scalable solutions." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS.map((skill, idx) => (
              <TiltCard key={skill.category}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 h-full hover:bg-white/10 transition-colors"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-xl flex items-center justify-center mb-6 shadow-lg">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-white">{skill.category}</h3>
                  <div className="space-y-3">
                    {skill.items.map(item => (
                      <div key={item} className="flex items-center gap-3 text-gray-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* --- SERVICES SECTION --- */}
        <section id="services" className="py-24">
           <SectionHeading title="What I Do" subtitle="Specialized services tailored to bring your digital vision to life." />
           <div className="grid md:grid-cols-2 gap-6">
              {SERVICES.map((service, idx) => (
                 <motion.div
                    key={service.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-8 rounded-3xl bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 hover:border-[#6366F1]/50 transition-colors group relative overflow-hidden"
                 >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#6366F1]/10 rounded-bl-full blur-2xl group-hover:bg-[#6366F1]/20 transition-colors" />
                    <div className="text-[#06B6D4] mb-6">{service.icon}</div>
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{service.description}</p>
                 </motion.div>
              ))}
           </div>
        </section>

        {/* --- PROJECTS SECTION --- */}
        <section id="projects" className="py-24 relative">
          <SectionHeading title="Featured Work" subtitle="A selection of recent projects I've built, showcasing my expertise in modern web technologies." />
          
          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative rounded-2xl overflow-hidden bg-[#12121a] border border-white/10"
              >
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-[#09090B]/40 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-2">
                     {project.tech.slice(0, 3).map(tech => (
                        <span key={tech} className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-xs font-medium text-white">
                           {tech}
                        </span>
                     ))}
                  </div>
                </div>

                <div className="p-6 md:p-8 relative z-20 bg-gradient-to-t from-[#12121a] via-[#12121a] to-transparent">
                  <div className="text-[#6366F1] text-sm font-mono mb-2">{project.category}</div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#06B6D4] transition-colors">{project.title}</h3>
                  <p className="text-gray-400 mb-6 line-clamp-2">{project.description}</p>
                  
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-sm font-medium text-white hover:text-[#6366F1] transition-colors">
                      <Github className="w-5 h-5" /> Code
                    </button>
                    <button className="flex items-center gap-2 text-sm font-medium text-white hover:text-[#06B6D4] transition-colors">
                      <ExternalLink className="w-5 h-5" /> Live Demo
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
             <button className="px-6 py-3 border border-white/20 rounded-xl hover:bg-white/5 transition-colors text-sm font-medium inline-flex items-center gap-2">
                View Archive <ChevronUp className="rotate-90 w-4 h-4" />
             </button>
          </div>
        </section>

        {/* --- EXPERIENCE SECTION --- */}
        <section id="experience" className="py-24 max-w-4xl mx-auto">
          <SectionHeading title="Experience" subtitle="My professional journey and the value I've delivered across different roles." />
          
          <div className="relative border-l border-white/10 ml-4 md:ml-0 md:space-y-12 space-y-8">
            {EXPERIENCE.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                <div className="absolute w-4 h-4 bg-[#09090B] border-2 border-[#6366F1] rounded-full -left-[9px] top-1.5 ring-4 ring-[#09090B]" />
                
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                   <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                   <span className="text-[#06B6D4] font-mono text-sm md:text-base mt-1 md:mt-0">{exp.year}</span>
                </div>
                <div className="text-lg text-gray-300 font-medium mb-4">{exp.company}</div>
                <p className="text-gray-400 leading-relaxed">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- CONTACT SECTION --- */}
        <section id="contact" className="py-24">
          <div className="bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 rounded-3xl p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#6366F1]/20 rounded-full blur-[80px] -z-10" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#06B6D4]/20 rounded-full blur-[80px] -z-10" />
            
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#06B6D4]">together</span>.</h2>
                <p className="text-gray-400 text-lg mb-12">
                  I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>
                
                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-center gap-4 text-gray-300 group">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:border-[#6366F1]/50 group-hover:bg-[#6366F1]/10 transition-all duration-300">
                      <Mail className="w-5 h-5 text-[#6366F1]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Email</div>
                      <a 
                        href="mailto:henokmersha1010@gmail.com" 
                        className="font-medium text-white hover:text-[#6366F1] transition-colors break-all"
                      >
                        henokmersha1010@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  {/* Primary Phone */}
                  <div className="flex items-center gap-4 text-gray-300 group">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:border-[#06B6D4]/50 group-hover:bg-[#06B6D4]/10 transition-all duration-300">
                      <Phone className="w-5 h-5 text-[#06B6D4]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Primary Phone</div>
                      <a 
                        href="tel:+251995169158" 
                        className="font-medium text-white hover:text-[#06B6D4] transition-colors"
                      >
                        +251 995 169 158
                      </a>
                    </div>
                  </div>

                  {/* Secondary Phone */}
                  <div className="flex items-center gap-4 text-gray-300 group">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:border-[#8B5CF6]/50 group-hover:bg-[#8B5CF6]/10 transition-all duration-300">
                      <Smartphone className="w-5 h-5 text-[#8B5CF6]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Secondary Phone</div>
                      <a 
                        href="tel:+251968594888" 
                        className="font-medium text-white hover:text-[#8B5CF6] transition-colors"
                      >
                        +251 968 594 888
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* simulated front-end client submission form */}
              <ContactForm />
            </div>
          </div>
        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/10 bg-[#050505] py-12 text-center mt-20 relative z-10">
        <div className="flex items-center justify-center gap-6 mb-6">
          {[Github, Terminal, Code].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>
        <p className="text-gray-500 text-sm">
          Designed & Built by Henok. <br className="md:hidden" />
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </footer>
    </div>
  );
}

const ContactForm = () => {
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-white/5 rounded-2xl border border-white/10 p-8 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10" />
        </motion.div>
        <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
        <p className="text-gray-400">Thank you for reaching out. I'll get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Name</label>
          <input 
            required 
            type="text" 
            className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#6366F1] transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Email</label>
          <input 
            required 
            type="email" 
            className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#6366F1] transition-colors"
            placeholder="john@example.com"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">Subject</label>
        <input 
          required 
          type="text" 
          className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#6366F1] transition-colors"
          placeholder="Project Inquiry"
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">Message</label>
        <textarea 
          required 
          rows="4" 
          className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#6366F1] transition-colors resize-none"
          placeholder="Hello, I'd like to talk about..."
        ></textarea>
      </div>
      <button 
        type="submit" 
        disabled={status === 'submitting'}
        className="w-full py-4 bg-gradient-to-r from-[#6366F1] to-[#06B6D4] text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {status === 'submitting' ? 'Sending...' : 'Send Message'} <Send className="w-4 h-4" />
      </button>
    </form>
  );
};