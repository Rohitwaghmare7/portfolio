import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Code, Lightning, Rocket, Heart, Database, GitBranch, Cube, Terminal, Cloud, ArrowUpRight } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('Experience');

  /* Defined skill rows for marquee effect */
  const skillRows = [
    [
      'JavaScript (ES6+)', 'HTML5', 'CSS3', 'React.js', 'Node.js', 'Express.js', 'MERN Stack', 'REST APIs',
      'Frontend–Backend Integration', 'Component-Based Architecture', 'State Management', 'Responsive Web Design',
      'Dynamic UI Development', 'Dashboard Development', 'Workflow Builder Development'
    ],
    [
      'Flutter', 'Dart', 'Cross-Platform App Development', 'MongoDB', 'SQL', 'Supabase', 'Database Design',
      'Schema Design', 'Database Management', 'Data Modeling', 'Structured Data Generation', 'OCR Integration',
      'PDF Data Extraction', 'Data Annotation Systems'
    ],
    [
      'AI API Integration', 'Machine Learning API Integration', 'Prompt Engineering', 'Conversational AI',
      'Multi-Agent AI Systems', 'AI Workflow Design', 'AI Voice Agent Development', 'Speech Synthesis (Text-to-Speech)',
      'ElevenLabs API Integration', 'AI Video Generation', 'Lip-Sync & Animation API Integration', 'Automation Systems Development'
    ],
    [
      'RPA', 'Workflow Automation', 'Business Process Automation', 'Authentication & Authorization',
      'Scheduling Systems', 'Task Assignment Systems', 'Object Relationship Modeling', 'Constraint-Based System Design',
      'Traceability Systems', 'SaaS Platform Development', 'System Architecture Design', 'AWS', 'Vercel',
      'Git', 'GitHub', 'CI/CD Basics', 'Figma', 'UI/UX Design', 'Project Management'
    ]
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        x: -100,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%"
        }
      });

      gsap.from(contentRef.current?.children || [], {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%"
        }
      });

      gsap.from(skillsRef.current?.children || [], {
        y: 30,
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 85%"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-6 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div ref={imageRef} className="relative">
            <div className="relative w-80 h-80 mx-auto lg:mx-0">
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-xl opacity-30 animate-pulse" />

              <div className="relative w-full h-full glass rounded-full p-2 hover:shadow-glow-primary transition-all duration-500 group">
                <div className="w-full h-full cursor-pointer rounded-full overflow-hidden bg-gradient-secondary">
                  <img src="/Images/profileLogo.jpg" alt="Rohit Waghmare - Full Stack Developer" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/30 rounded-full animate-float" />
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-accent/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
            </div>
          </div>

          <div ref={contentRef} className="space-y-6 bg-white/[0.02] backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10 shadow-sm shadow-black/5">
            <div>
              <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4">
                About <span className="text-primary font-semibold">Me</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-primary rounded-full mb-6" />
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              I’m an AI-driven software developer with over one year of hands-on experience building intelligent web applications. My work focuses on integrating ML/AI APIs, developing scalable frontend and backend features, and turning complex ideas into clean, functional, and user-friendly digital solutions. I enjoy working across the full stack and paying close attention to performance, usability, and code quality.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              I’m passionate about creating innovative, AI-powered products that solve real-world problems. I’m always eager to learn new technologies, experiment with emerging tools, and collaborate with teams that value creativity and impact. This portfolio showcases my projects, skills, and the journey I’m taking as I continue to grow as a software developer.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="bg-white/50 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20 shadow-sm">
                <span className="text-primary font-bold">1.5+</span>
                <span className="text-foreground/80 font-medium ml-1">Years Experience</span>
              </div>
              <div className="bg-white/50 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20 shadow-sm">
                <span className="text-primary font-bold">5+</span>
                <span className="text-foreground/80 font-medium ml-1">Projects Completed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-light text-foreground mb-6">
              My <span className="text-primary font-semibold">Journey</span>
            </h3>

            <div className="flex flex-wrap justify-center gap-4">
              {['Skills', 'Experience', 'Education', 'Achievements'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-full border transition-all duration-300 ${activeTab === tab
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25'
                    : 'bg-white/[0.02] backdrop-blur-md text-foreground/70 border-white/10 hover:bg-white/10 hover:text-foreground hover:border-white/20'
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-[400px]">
            <div ref={skillsRef} className={`space-y-8 py-8 ${activeTab === 'Skills' ? '' : 'hidden'}`}>
              {skillRows.map((row, index) => (
                <div key={index} className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_100px,_black_calc(100%-100px),transparent_100%)]">
                  <ul className={`flex items-center justify-center md:justify-start [&_li]:mx-2 [&_img]:max-w-none ${index === 0 ? 'animate-marquee' : index === 1 ? 'animate-marquee-reverse' : index === 2 ? 'animate-marquee-slow' : 'animate-marquee-reverse-slow'}`}>
                    {row.map((skill, i) => (
                      <li key={i} className="bg-white/[0.02] backdrop-blur-md border border-white/10 px-6 py-2 rounded-full text-foreground/70 whitespace-nowrap">
                        {skill}
                      </li>
                    ))}
                  </ul>
                  <ul className={`flex items-center justify-center md:justify-start [&_li]:mx-2 [&_img]:max-w-none ${index === 0 ? 'animate-marquee' : index === 1 ? 'animate-marquee-reverse' : index === 2 ? 'animate-marquee-slow' : 'animate-marquee-reverse-slow'}`} aria-hidden="true">
                    {row.map((skill, i) => (
                      <li key={i} className="bg-white/[0.02] backdrop-blur-md border border-white/10 px-6 py-2 rounded-full text-foreground/70 whitespace-nowrap">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className={`space-y-8 max-w-4xl mx-auto ${activeTab === 'Experience' ? '' : 'hidden'}`}>
              <div className="bg-white/[0.02] backdrop-blur-sm p-8 rounded-2xl border-l-4 border-l-primary border-y border-r border-white/10 shadow-sm shadow-black/5 hover:shadow-md transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                  <div>
                    <h4 className="text-2xl font-semibold text-foreground">Software Developer</h4>
                    <p className="text-primary font-medium text-lg">Blackcoffer</p>
                  </div>
                  <div className="text-left md:text-right">
                    <span className="block text-foreground/80 font-medium">Jul 2024 – Present</span>
                    <span className="block text-sm text-foreground/60">Pune, India</span>
                  </div>
                </div>

                <ul className="space-y-2 mt-4">
                  {[
                    "Developed AI-powered web applications",
                    "Built frontend features for AI video generation platform",
                    "Integrated ElevenLabs Voice APIs for speech synthesis",
                    "Worked with custom animation / lip-sync APIs",
                    "Built AI voice agent generation platform (Retail AI)",
                    "Designed multi-agent workflow systems",
                    "Implemented scheduling and phone number management systems",
                    "Contributed to frontend, backend, and API integrations",
                    "Collaborated with backend and AI teams",
                    "Managed client communication (WeProject platform)"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start text-foreground/80 leading-relaxed">
                      <span className="mr-3 mt-1.5 w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={`max-w-3xl mx-auto ${activeTab === 'Education' ? '' : 'hidden'}`}>
              <div className="bg-white/[0.02] backdrop-blur-sm p-8 rounded-2xl text-center border border-white/10 shadow-sm shadow-black/5 hover:shadow-md transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <Rocket size={32} className="text-white" />
                </div>
                <h4 className="text-2xl font-semibold text-foreground mb-2">Bachelor of Technology (B.Tech)</h4>
                <p className="text-xl text-foreground/80 mb-2">Computer Science and Engineering</p>
                <p className="text-primary font-medium mb-4">Marathwada Institute of Technology, Aurangabad</p>
                <p className="text-foreground/60 mb-2">Jul 2020 - Jul 2024</p>
                <div className="inline-block px-4 py-1 bg-primary/10 rounded-full border border-primary/20 text-primary font-bold">
                  CGPA: 8.3
                </div>
              </div>
            </div>

            <div className={`grid md:grid-cols-2 gap-6 max-w-4xl mx-auto ${activeTab === 'Achievements' ? '' : 'hidden'}`}>
              <a href="https://github.com/Rohitwaghmare7/swastha" target="_blank" rel="noreferrer" className="bg-white/[0.02] backdrop-blur-sm p-8 rounded-2xl border border-white/10 shadow-sm shadow-black/5 hover:bg-primary/5 transition-all duration-300 group cursor-pointer block">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-gradient-primary rounded-lg shadow-sm">
                    <Lightning size={24} className="text-white" />
                  </div>
                  <ArrowUpRight size={24} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">SIH 2022 Finalist</h4>
                <p className="text-foreground/70">Presented "Swastha" in Grand Finale at Presidency University, Bangalore.</p>
              </a>

              <a href="https://github.com/Rohitwaghmare7/swastha" target="_blank" rel="noreferrer" className="bg-white/[0.02] backdrop-blur-sm p-8 rounded-2xl border border-white/10 shadow-sm shadow-black/5 hover:bg-white/10 transition-all duration-300 group cursor-pointer block">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-gradient-secondary rounded-lg shadow-sm">
                    <Code size={24} className="text-secondary-foreground" />
                  </div>
                  <ArrowUpRight size={24} className="text-foreground/40 group-hover:text-secondary-foreground transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2 group-hover:text-secondary-foreground transition-colors">GFG Hackathon 2023</h4>
                <p className="text-foreground/70">Presented project in regional round at PCCOE, Pune, Maharashtra.</p>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
    </section>
  );
};

export default About;