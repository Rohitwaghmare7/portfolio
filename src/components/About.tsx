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

  const skills = [
    { icon: Globe, name: 'HTML5/CSS3', level: 95 },
    { icon: Code, name: 'JavaScript', level: 90 },
    { icon: Code, name: 'React/Redux', level: 95 },
    { icon: Lightning, name: 'Tailwind CSS', level: 91 },
    { icon: Cube, name: 'Bootstrap', level: 91 },
    { icon: Rocket, name: 'Next.js', level: 85 },
    { icon: Heart, name: 'UI/UX Design', level: 87 },
    { icon: Terminal, name: 'Node.js/Express.js', level: 87 },
    { icon: Database, name: 'MongoDB', level: 87 },
    { icon: Database, name: 'PostgreSQL', level: 87 },
    { icon: GitBranch, name: 'Git', level: 89 },
    { icon: Cube, name: 'GitHub', level: 83 },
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

          <div ref={contentRef} className="space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4">
                About <span className="text-primary-glow">Me</span>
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
              <div className="glass px-4 py-2 rounded-lg">
                <span className="text-primary-glow font-medium">1.5+</span>
                <span className="text-muted-foreground ml-1">Years Experience</span>
              </div>
              <div className="glass px-4 py-2 rounded-lg">
                <span className="text-secondary-glow font-medium">5+</span>
                <span className="text-muted-foreground ml-1">Projects Completed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-light text-foreground mb-6">
              My <span className="text-primary-glow">Journey</span>
            </h3>

            <div className="flex flex-wrap justify-center gap-4">
              {['Skills', 'Experience', 'Education', 'Achievements'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-full border transition-all duration-300 ${activeTab === tab
                    ? 'bg-primary text-primary-foreground border-primary shadow-glow-primary'
                    : 'bg-transparent text-muted-foreground border-muted hover:border-primary/50 hover:text-foreground'
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-[400px]">
            {activeTab === 'Skills' && (
              <div ref={skillsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {skills.map((skill) => (
                  <div key={skill.name} className="glass p-6 cursor-pointer rounded-xl hover:shadow-glow-primary transition-all duration-300 hover:scale-105 group">
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:animate-bounce">
                        <skill.icon size={24} className="text-primary-foreground" />
                      </div>
                      <h4 className="text-lg font-medium text-foreground">{skill.name}</h4>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-gradient-primary h-2 rounded-full transition-all duration-1000" style={{ width: `${skill.level}%` }} />
                      </div>
                      <span className="text-primary-glow font-medium">{skill.level}%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Experience' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
                <div className="glass p-8 rounded-2xl border-l-4 border-l-primary hover:shadow-glow-primary transition-all duration-300">
                  <h4 className="text-2xl font-semibold text-foreground mb-2">AI Video Generation Project</h4>
                  <p className="text-primary-glow mb-4">Frontend Developer | ElevenLabs & Custom APIs</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Focused on the frontend development of an AI-powered video generation application. Enabled users to generate videos by providing a script, selecting a voice, and customizing characters. Integrated ElevenLabs voice APIs for realistic speech and CustomBuild APIs for lip-sync animation, resulting in fully immersive AI-generated videos.
                  </p>
                </div>

                <div className="glass p-8 rounded-2xl border-l-4 border-l-secondary hover:shadow-glow-secondary transition-all duration-300">
                  <h4 className="text-2xl font-semibold text-foreground mb-2">Sensatecs - Healthcare Platform</h4>
                  <p className="text-secondary-glow mb-4">Full Stack Developer & Project Coordinator</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Built a data collection and annotation platform for processing patient health reports. The system allows admins to upload PDFs, assign tasks to experts, and generate OCR output. I contributed to both frontend and backend, handled API integrations, and coordinated tasks across the team.
                  </p>
                </div>

                <div className="glass p-8 rounded-2xl border-l-4 border-l-accent hover:shadow-glow-accent transition-all duration-300">
                  <h4 className="text-2xl font-semibold text-foreground mb-2">WeProject - Management Platform</h4>
                  <p className="text-accent-glow mb-4">Frontend & Backend Integration</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Developed an advanced project management platform featuring 90+ classes including objects, constraints, traceability, and relationships with advanced visualization. Managed frontend-backend integration and handled client communication.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'Education' && (
              <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="glass p-8 rounded-2xl text-center hover:shadow-glow-primary transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <Rocket size={32} className="text-primary-foreground" />
                  </div>
                  <h4 className="text-2xl font-semibold text-foreground mb-2">Bachelor of Technology (B.Tech)</h4>
                  <p className="text-xl text-foreground/80 mb-2">Computer Science and Engineering</p>
                  <p className="text-primary-glow mb-4">Marathwada Institute of Technology, Aurangabad</p>
                  <p className="text-muted-foreground mb-2">Jul 2020 - Jul 2024</p>
                  <div className="inline-block px-4 py-1 bg-primary/10 rounded-full border border-primary/20 text-primary-glow font-bold">
                    CGPA: 8.3
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Achievements' && (
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                <a href="https://github.com/Rohitwaghmare7/swastha" target="_blank" rel="noreferrer" className="glass p-8 rounded-2xl hover:bg-primary/5 transition-all duration-300 group cursor-pointer block">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-gradient-primary rounded-lg">
                      <Lightning size={24} className="text-primary-foreground" />
                    </div>
                    <ArrowUpRight size={24} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary-glow transition-colors">SIH 2022 Finalist</h4>
                  <p className="text-muted-foreground">Presented "Swastha" in Grand Finale at Presidency University, Bangalore.</p>
                </a>

                <a href="https://github.com/Rohitwaghmare7/swastha" target="_blank" rel="noreferrer" className="glass p-8 rounded-2xl hover:bg-secondary/5 transition-all duration-300 group cursor-pointer block">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-gradient-secondary rounded-lg">
                      <Code size={24} className="text-secondary-foreground" />
                    </div>
                    <ArrowUpRight size={24} className="text-muted-foreground group-hover:text-secondary transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-2 group-hover:text-secondary-glow transition-colors">GFG Hackathon 2023</h4>
                  <p className="text-muted-foreground">Presented project in regional round at PCCOE, Pune, Maharashtra.</p>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
    </section>
  );
};

export default About;