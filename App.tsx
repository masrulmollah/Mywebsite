
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Briefcase, 
  Award, 
  GraduationCap, 
  Mail, 
  Phone, 
  Linkedin, 
  Download, 
  Terminal, 
  BarChart3, 
  ShieldCheck, 
  ChevronRight,
  Menu,
  X,
  Cpu,
  TrendingUp,
  Globe,
  Copy,
  Check,
  FileText,
  Zap,
  Layers,
  Search,
  BookOpen,
  PieChart,
  Target,
  Rocket,
  Building2,
  School
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { PERSONAL_INFO, EXPERTISE, CERTIFICATIONS, EDUCATION, EXPERIENCE, SKILLS } from './constants';

const NavItem: React.FC<{ 
  label: string; 
  href: string; 
  active: boolean; 
  onClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void 
}> = ({ label, href, active, onClick }) => (
  <a 
    href={href} 
    onClick={(e) => onClick(e, href)}
    className={`relative py-2 text-sm font-semibold transition-all duration-300 ${
      active ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'
    }`}
  >
    {label}
    <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 transition-transform duration-300 transform origin-left ${active ? 'scale-x-100' : 'scale-x-0'}`}></span>
  </a>
);

const SectionTitle: React.FC<{ children: React.ReactNode; subtitle?: string; light?: boolean }> = ({ children, subtitle, light }) => (
  <div className="mb-12 reveal">
    <h2 className={`text-3xl md:text-5xl font-serif font-bold mb-4 ${light ? 'text-white' : 'text-slate-900'}`}>{children}</h2>
    {subtitle && (
      <div className="flex items-center gap-3">
        <span className="w-8 h-px bg-indigo-300"></span>
        <p className="text-indigo-600 font-extrabold tracking-widest uppercase text-xs">{subtitle}</p>
      </div>
    )}
    <div className="w-24 h-1.5 bg-indigo-600 mt-4 rounded-full"></div>
  </div>
);

const Counter: React.FC<{ end: number; label: string; suffix?: string; icon?: React.ReactNode }> = ({ end, label, suffix = "", icon }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = 0;
        const duration = 2000;
        const increment = end / (duration / 16);
        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(start);
          }
        }, 16);
      }
    }, { threshold: 0.1 });

    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={countRef} className="flex flex-col items-center md:items-start group cursor-default">
      <div className="flex items-center gap-2">
        {icon && <span className="text-indigo-500 group-hover:scale-110 transition-transform">{icon}</span>}
        <div className="text-4xl md:text-5xl font-bold text-slate-900 tabular-nums group-hover:text-indigo-600 transition-colors">
          {count % 1 === 0 ? count : count.toFixed(1)}{suffix}
        </div>
      </div>
      <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mt-1 group-hover:translate-x-1 transition-transform">{label}</div>
    </div>
  );
};

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(currentProgress);
      setScrolled(window.scrollY > 50);

      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        if (revealTop < windowHeight - 100) {
          reveal.classList.add('active');
        }
      });

      const sections = ['home', 'about', 'expertise', 'experience', 'education', 'contact'];
      const scrollPosition = window.scrollY + 120;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      setIsMenuOpen(false);
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  }, []);

  const generatePDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 20;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text(PERSONAL_INFO.name, 20, y);
    y += 10;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(PERSONAL_INFO.designations, 20, y);
    y += 7;
    doc.text(`${PERSONAL_INFO.email} | ${PERSONAL_INFO.phone}`, 20, y);
    y += 15;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('PROFESSIONAL SUMMARY', 20, y);
    y += 7;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const summaryLines = doc.splitTextToSize(PERSONAL_INFO.summary, pageWidth - 40);
    doc.text(summaryLines, 20, y);
    y += (summaryLines.length * 5) + 10;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('CORE EXPERTISE', 20, y);
    y += 7;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    EXPERTISE.forEach(item => {
      doc.text(`• ${item}`, 20, y);
      y += 6;
    });
    y += 10;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('PROFESSIONAL EXPERIENCE', 20, y);
    y += 10;

    EXPERIENCE.forEach((exp) => {
      if (y > 250) {
        doc.addPage();
        y = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.text(exp.title, 20, y);
      y += 6;
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(10);
      doc.text(`${exp.company} | ${exp.period}`, 20, y);
      y += 8;
      
      doc.setFont('helvetica', 'normal');
      const descLines = doc.splitTextToSize(exp.description, pageWidth - 40);
      doc.text(descLines, 20, y);
      y += (descLines.length * 5) + 5;

      exp.achievements.slice(0, 3).forEach(ach => {
        const achLines = doc.splitTextToSize(`- ${ach}`, pageWidth - 45);
        doc.text(achLines, 25, y);
        y += (achLines.length * 5);
      });
      y += 10;
    });

    if (y > 230) { doc.addPage(); y = 20; }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('EDUCATION', 20, y);
    y += 10;
    EDUCATION.forEach(edu => {
      doc.setFontSize(11);
      doc.text(edu.degree, 20, y);
      y += 5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.text(`${edu.institution} | ${edu.year}`, 20, y);
      y += 10;
    });

    doc.save(`${PERSONAL_INFO.name.replace(/\s+/g, '_')}_Executive_Profile.pdf`);
    setCopyStatus("Profile PDF Generated & Downloaded");
    setTimeout(() => setCopyStatus(null), 3000);
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    generatePDF();
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopyStatus(label);
    setTimeout(() => setCopyStatus(null), 2000);
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
  ];

  return (
    <div className="min-h-screen selection:bg-indigo-600 selection:text-white bg-slate-50">
      <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-slate-100">
        <div className="h-full bg-indigo-600 transition-all duration-150 shadow-[0_0_10px_rgba(79,70,229,0.5)]" style={{ width: `${scrollProgress}%` }}></div>
      </div>

      <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 transform ${copyStatus ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
        <div className="bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-3">
          <Check size={20} className="text-green-400" strokeWidth={3} />
          <span className="font-bold text-sm tracking-wide">{copyStatus}</span>
        </div>
      </div>

      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200 py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
          <div className="flex flex-col group cursor-pointer" onClick={(e) => scrollToSection(e as any, '#home')}>
            <span className="font-serif font-bold text-2xl leading-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
              Masrul Mollah
            </span>
            <span className="text-[9px] text-indigo-600 font-black uppercase tracking-[0.3em] mt-0.5">Strategic Finance Leader</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map(link => (
              <NavItem 
                key={link.href} 
                label={link.label} 
                href={link.href} 
                active={activeSection === link.href.slice(1)} 
                onClick={scrollToSection} 
              />
            ))}
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, '#contact')}
              className="bg-slate-900 text-white px-7 py-3 rounded-full font-bold hover:bg-indigo-600 transition-all shadow-xl hover:-translate-y-1 active:scale-95 text-sm"
            >
              Get in Touch
            </a>
          </div>

          <button className="md:hidden text-slate-900 p-2" onClick={() => setIsMenuOpen(true)}>
            <Menu size={30} strokeWidth={2.5} />
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[100] bg-slate-900 transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-20">
             <span className="font-serif font-bold text-2xl text-white">Masrul Mollah</span>
             <button onClick={() => setIsMenuOpen(false)} className="text-white p-2">
                <X size={32} strokeWidth={2.5} />
             </button>
          </div>
          <div className="flex flex-col gap-8">
            {navLinks.map(link => (
              <a 
                key={link.href} 
                href={link.href} 
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-4xl font-serif font-bold text-white hover:text-indigo-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-auto space-y-6">
             <button 
               onClick={handleDownload}
               className="w-full bg-indigo-600 text-white py-5 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg"
             >
                <Download size={24} strokeWidth={2.5} />
                Download Profile
             </button>
             <div className="flex gap-4">
               <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white"><Mail size={24} strokeWidth={2.5}/></div>
               <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white"><Phone size={24} strokeWidth={2.5}/></div>
               <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white"><Linkedin size={24} strokeWidth={2.5}/></div>
             </div>
          </div>
        </div>
      </div>

      <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate__animated animate__fadeInLeft">
              <div className="inline-flex items-center space-x-3 bg-white border border-slate-200 px-5 py-2.5 rounded-full shadow-sm mb-10">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                </span>
                <span className="text-sm font-bold text-slate-700 tracking-wide">Strategic Finance Leader @ Unilever</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-serif font-bold text-slate-900 leading-[1.1] mb-8">
                Mastering the <span className="text-indigo-600 italic">Financial</span> Strategy.
              </h1>
              
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl mb-12 font-medium">
                Bridging the gap between <span className="text-slate-900 font-bold underline decoration-indigo-300 underline-offset-4">Big-Four precision</span> and <span className="text-slate-900 font-bold underline decoration-indigo-300 underline-offset-4">FMCG agility</span>.
              </p>

              <div className="flex flex-wrap gap-5">
                <button 
                  onClick={handleDownload}
                  className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold flex items-center space-x-3 hover:bg-indigo-600 transition-all shadow-2xl hover:-translate-y-1 group"
                >
                  <Download size={22} strokeWidth={2.5} className="group-hover:animate-bounce" />
                  <span>Download Executive Profile</span>
                </button>
                <button 
                  onClick={() => copyToClipboard(PERSONAL_INFO.email, 'Email')}
                  className="bg-white text-slate-900 border-2 border-slate-200 px-10 py-5 rounded-2xl font-bold hover:border-indigo-600 transition-all flex items-center space-x-3 group"
                >
                  <Copy size={22} strokeWidth={2.5} className="text-indigo-600 group-hover:scale-110 transition-transform" />
                  <span>Copy Contact Details</span>
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-10 pt-16 border-t border-slate-200/60 mt-16">
                <Counter end={14.3} label="Years Experience" suffix="+" icon={<Zap size={20} fill="currentColor" strokeWidth={2.5}/>} />
                <Counter end={2} label="Industry Giants" suffix=" Global" icon={<Globe size={20} strokeWidth={2.5}/>} />
                <Counter end={100} label="Digital Strategy" suffix="%" icon={<Cpu size={20} strokeWidth={2.5}/>} />
              </div>
            </div>
            
            <div className="relative group animate__animated animate__fadeInRight">
              <div className="absolute -inset-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full opacity-10 group-hover:opacity-20 transition-all blur-3xl animate-pulse"></div>
              <div className="relative glass p-5 rounded-[3.5rem] shadow-2xl overflow-hidden border border-white">
                <div className="aspect-[1/1] rounded-[2.5rem] overflow-hidden relative">
                  <img 
                    src={PERSONAL_INFO.profileImage} 
                    alt="Strategic Vision" 
                    className="w-full h-full object-cover transition-all duration-1000 scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="glass p-6 rounded-3xl border border-white/20 text-shadow-sm">
                      <div className="flex items-center space-x-2 text-indigo-400 text-[10px] font-black tracking-widest uppercase mb-1">
                        <ShieldCheck size={12} fill="currentColor" strokeWidth={2.5} className="text-indigo-500" />
                        <span>FCA | ACA | ACMA | CGMA</span>
                      </div>
                      <h3 className="font-serif font-bold text-2xl text-white">Md. Masrul Mollah</h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stylized Careers Grid */}
      <div className="py-20 bg-white border-y border-slate-100 reveal">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 mb-12">Strategic Professional Associations</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { label: "Unilever", icon: <Building2 />, color: "indigo" },
              { label: "KPMG", icon: <ShieldCheck />, color: "blue" },
              { label: "Jahangirnagar", icon: <School />, color: "purple" },
              { label: "Khulna", icon: <School />, color: "slate" }
            ].map((partner, i) => (
              <div key={i} className="flex flex-col items-center gap-4 group cursor-default">
                <div className={`w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm border border-slate-100`}>
                  {React.cloneElement(partner.icon as React.ReactElement, { size: 32, strokeWidth: 2 })}
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-900 transition-colors">{partner.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section id="about" className="py-32 bg-white reveal scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-5">
              <div className="relative group">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-50 rounded-full -z-10 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                   <img 
                    src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=1200" 
                    alt="Professional Serenity" 
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 glass p-6 rounded-3xl border border-slate-100 shadow-xl max-w-[240px]">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="bg-indigo-600 p-2 rounded-lg text-white"><Terminal size={20} strokeWidth={2.5}/></div>
                    <span className="font-bold text-slate-800 text-sm">Digital Pioneer</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">Mastering Python & PowerBI for world-class finance automation.</p>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-7 space-y-10">
              <SectionTitle subtitle="Professional Summary">Vision & Strategy</SectionTitle>
              <p className="text-2xl text-slate-800 leading-[1.6] font-light">
                "{PERSONAL_INFO.summary}"
              </p>
              
              <div className="grid sm:grid-cols-3 gap-4">
                {SKILLS.map((skillGroup, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all group">
                    <div className="flex items-center gap-2 mb-4">
                        {idx === 0 ? <TrendingUp size={16} strokeWidth={2.5} className="text-indigo-600"/> : idx === 1 ? <Cpu size={16} strokeWidth={2.5} className="text-indigo-600"/> : <Briefcase size={16} strokeWidth={2.5} className="text-indigo-600"/>}
                        <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest">{skillGroup.category}</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, i) => (
                        <span key={i} className="text-[10px] font-bold bg-white text-slate-600 px-2 py-1 rounded border border-slate-200">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="py-32 bg-slate-50 scroll-mt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionTitle subtitle="Executive Career">Professional Experience</SectionTitle>
          
          <div className="relative space-y-12">
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="reveal">
                <div className="group relative glass p-1 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-200/60">
                  <div className="p-8 md:p-12">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                      <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-white rounded-3xl p-3 shadow-sm flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform">
                           <div className="text-indigo-600">
                              {exp.company.toLowerCase().includes("unilever") ? <Building2 size={40} strokeWidth={1.5} /> : <ShieldCheck size={40} strokeWidth={1.5} />}
                           </div>
                        </div>
                        <div className="space-y-2">
                          <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 font-black text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full">
                            <Zap size={12} fill="currentColor" strokeWidth={2.5}/>
                            <span>{exp.period}</span>
                          </div>
                          <h3 className="text-3xl font-serif font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{exp.title}</h3>
                          <p className="text-indigo-600 font-extrabold text-lg">
                            {exp.company}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid lg:grid-cols-12 gap-12">
                      <div className="lg:col-span-7">
                        <p className="text-slate-600 text-lg italic mb-8 border-l-4 border-indigo-200 pl-6">
                          {exp.description}
                        </p>
                        <div className="flex items-center gap-2 mb-6">
                            <Layers size={16} strokeWidth={2.5} className="text-indigo-600" />
                            <h4 className="font-black text-slate-900 text-xs uppercase tracking-widest">Core Responsibilities</h4>
                        </div>
                        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                          {exp.responsibilities.map((res, i) => (
                            <li key={i} className="text-slate-600 text-sm flex items-start gap-4">
                              <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0"></span>
                              <span>{res}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="lg:col-span-5">
                        <div className="bg-slate-900 rounded-[2rem] p-8 text-white h-full">
                          <div className="flex items-center gap-2 mb-8">
                             <Award size={20} strokeWidth={2.5} className="text-indigo-400" />
                             <h4 className="font-bold text-indigo-400 text-sm uppercase tracking-widest">Key Achievements</h4>
                          </div>
                          <ul className="space-y-5">
                            {exp.achievements.map((ach, i) => (
                              <li key={i} className="flex items-start gap-4">
                                <div className="mt-1.5 p-0.5 rounded-full border border-indigo-500/30 text-indigo-500"><Check size={14} strokeWidth={3} /></div>
                                <span className="text-slate-200 text-sm leading-relaxed">{ach}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className="py-32 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionTitle subtitle="Strategic Toolkit">Core Expertise</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {EXPERTISE.map((item, idx) => (
              <div key={idx} className="reveal group p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-slate-900 hover:-translate-y-2 transition-all duration-500">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-indigo-600 mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  {idx % 5 === 0 ? <Search size={28} strokeWidth={2.5}/> : idx % 5 === 1 ? <TrendingUp size={28} strokeWidth={2.5}/> : idx % 5 === 2 ? <PieChart size={28} strokeWidth={2.5}/> : idx % 5 === 3 ? <Target size={28} strokeWidth={2.5}/> : <ShieldCheck size={28} strokeWidth={2.5}/>}
                </div>
                <h4 className="text-xl font-bold text-slate-900 group-hover:text-white transition-colors">
                  {item}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <SectionTitle subtitle="Global Credentials" light>Certifications</SectionTitle>
              <div className="grid sm:grid-cols-2 gap-6">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div key={idx} className="reveal p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-500 transition-all">
                    <Award className="text-indigo-400 mb-4" size={32} strokeWidth={2.5}/>
                    <h5 className="font-bold text-lg mb-2">{cert.title}</h5>
                    <p className="text-indigo-400 text-xs font-black uppercase tracking-widest">{cert.body} • {cert.year}</p>
                  </div>
                ))}
              </div>
            </div>
            <div id="education">
              <SectionTitle subtitle="Academic Background" light>Education</SectionTitle>
              <div className="space-y-12">
                {EDUCATION.map((edu, idx) => (
                  <div key={idx} className="reveal group flex gap-8">
                    <div className="w-20 h-20 bg-white rounded-2xl p-2 shrink-0 border border-white/20 flex items-center justify-center">
                        <div className="text-indigo-600">
                          <School size={40} strokeWidth={1.5} />
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-2xl font-serif font-bold group-hover:text-indigo-400 transition-colors">{edu.degree}</h3>
                          <span className="text-indigo-400 font-black">{edu.year}</span>
                        </div>
                        <p className="text-slate-400 font-medium mb-4">{edu.institution}</p>
                        {edu.major && (
                          <div className="inline-flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                            <BookOpen size={14} strokeWidth={2.5} className="text-indigo-600" />
                            <span>{edu.major}</span>
                          </div>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-32 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[4rem] p-10 lg:p-24 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-indigo-500/10 to-transparent"></div>
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
              <div className="reveal">
                <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Secure Your <span className="text-indigo-500 italic">Financial</span> Vision.</h2>
                <div className="space-y-8 mb-12">
                  <button onClick={() => copyToClipboard(PERSONAL_INFO.email, 'Email')} className="flex items-center space-x-6 group w-full text-left">
                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white">
                      <Mail size={32} strokeWidth={2.5}/>
                    </div>
                    <div>
                      <p className="text-indigo-500 text-[10px] uppercase font-black tracking-widest mb-1">Email</p>
                      <p className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">{PERSONAL_INFO.email}</p>
                    </div>
                  </button>
                  
                  <button onClick={() => copyToClipboard(PERSONAL_INFO.phone, 'Phone')} className="flex items-center space-x-6 group w-full text-left">
                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white">
                      <Phone size={32} strokeWidth={2.5}/>
                    </div>
                    <div>
                      <p className="text-indigo-500 text-[10px] uppercase font-black tracking-widest mb-1">Phone</p>
                      <p className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">{PERSONAL_INFO.phone}</p>
                    </div>
                  </button>

                  <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-6 group">
                    <div className="w-16 h-16 bg-[#0077b5]/20 rounded-2xl flex items-center justify-center text-white">
                      <Linkedin size={32} strokeWidth={2.5}/>
                    </div>
                    <div>
                      <p className="text-[#0077b5] text-[10px] uppercase font-black tracking-widest mb-1">LinkedIn</p>
                      <p className="text-2xl font-bold text-white group-hover:text-[#0077b5] transition-colors">Professional Network</p>
                    </div>
                  </a>
                </div>

                <button onClick={handleDownload} className="inline-flex items-center gap-4 bg-white text-slate-900 px-8 py-5 rounded-3xl font-black hover:bg-indigo-600 hover:text-white transition-all">
                    <FileText size={24} strokeWidth={2.5} />
                    <span>Download Executive Profile</span>
                    <Rocket size={20} strokeWidth={2.5} />
                </button>
              </div>

              <div className="glass p-10 md:p-16 rounded-[3rem] border border-white/10 reveal">
                <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase font-black tracking-widest text-slate-400">Name</label>
                        <input type="text" className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:border-indigo-500 outline-none" placeholder="Your Name" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase font-black tracking-widest text-slate-400">Email</label>
                        <input type="email" className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:border-indigo-500 outline-none" placeholder="Email" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400">Message</label>
                    <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:border-indigo-500 outline-none resize-none" placeholder="Inquiry..."></textarea>
                  </div>
                  <button className="w-full bg-indigo-600 text-white font-black py-6 rounded-2xl hover:bg-white hover:text-slate-900 transition-all text-lg flex items-center justify-center gap-3">
                    <Check size={24} strokeWidth={3} />
                    <span>Send Message</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <span className="font-serif font-bold text-2xl text-slate-900">Md. Masrul Mollah</span>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">{PERSONAL_INFO.designations}</p>
          </div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">&copy; {new Date().getFullYear()} MM. Mollah</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
