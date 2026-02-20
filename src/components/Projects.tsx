import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, GithubLogo, Globe } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      id: 1,
      title: "AI Video Generation",
      description: "A frontend-focused application enabling users to generate AI-powered videos. Users provide scripts, select voices, and customize characters. Integrated ElevenLabs for realistic voice generation and CustomBuild APIs for character animation and lip-sync synchronization.",
      image: "/Images/project-1.jpg",
      tech: ["React.js", "ElevenLabs API", "Framer Motion", "Tailwind CSS"],
      liveUrl: "https://buildnow.ai/",
      githubUrl: "#"
    },
    {
      id: 2,
      title: "Sensatecs - Healthcare Platform",
      description: "A comprehensive data collection and annotation platform for processing patient health reports. Allows admins to assign PDFs to experts for OCR generation and annotation. I handled full-stack development, API integration, and team coordination.",
      image: "/Images/project-2.jpg",
      tech: ["React.js", "Node.js", "OCR Integration", "MongoDB", "Express"],
      liveUrl: "https://www.sensatecs.com/",
      githubUrl: "#"
    },
    {
      id: 3,
      title: "WeProject Management",
      description: "Advanced project management platform featuring 90+ classes for objects, constraints, traceability, and relationships. Includes complex visualization tools for project tracking. I managed frontend-backend integration and client communication.",
      image: "/Images/project-3.jpg",
      tech: ["MERN Stack", "Advanced Visualization", "Project Management", "Rest APIs"],
      liveUrl: "https://app.weproject.ai/",
      githubUrl: "#"
    },
    {
      id: 4,
      title: "3D Portfolio Website",
      description: "My personal portfolio showcasing creative development skills. Features a custom 3D Spline scene, advanced GSAP animations for text/scroll effects, and a responsive glass-morphism design system. Built with performance and aesthetics in mind.",
      image: "/Images/project-4.jpg",
      tech: ["React.js", "Spline 3D", "GSAP", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 5,
      title: "Viltro Business CRM",
      description: "An all-in-one CRM platform for service-based businesses featuring lead management, Kanban boards, automated bookings, and AI email automation. Streamlines operations from lead-to-booking to reduce manual work.",
      image: "/Images/project-5.png",
      tech: ["Next.js", "AI Automation", "Kanban", "Gmail API"],
      liveUrl: "https://veltro-frontend.vercel.app/",
      githubUrl: "#"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ... existing GSAP code ...
      // (Omitting unrelated code for brevity if possible, but replace_file_content needs context. 
      //  Since I'm replacing the array which is at the top, I'll stick to the array replacement mostly. 
      //  Actually, I need to replace the MAP rendering too for the conditional logic. 
      //  I'll do the array replace first, then a separate replace for the map logic to keep it clean, OR one big replace if contiguous. 
      //  The map logic is far down. I will do TWO replaces.)

      // ...
      // Wait, I cannot use comments inside valid JSON arguments like that. I will do two operations.
      // OPERATION 1: Add the project to the array.

      // Animations removed to fix opacity visibility issues

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <div ref={titleRef} className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-light text-foreground mb-6 tracking-tight">
            Featured <span className="text-primary font-semibold">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 rounded-full" />
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Exploring the intersection of AI, robust backend systems, and immersive frontend experiences.
          </p>
        </div>

        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div key={project.id} className="group relative rounded-2xl overflow-hidden bg-white/[0.02] backdrop-blur-md border border-white/10 hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-2">

              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Overlay Links */}
                <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-[2px] bg-black/10">
                  <a
                    href={project.liveUrl}
                    target={project.liveUrl === '#' ? '_self' : '_blank'}
                    rel={project.liveUrl === '#' ? '' : 'noopener noreferrer'}
                    className="p-3 bg-white/80 hover:bg-primary text-foreground hover:text-white rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110 shadow-sm"
                  >
                    <Globe size={24} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target={project.githubUrl === '#' ? '_self' : '_blank'}
                    rel={project.githubUrl === '#' ? '' : 'noopener noreferrer'}
                    className="p-3 bg-white/80 hover:bg-secondary text-foreground hover:text-secondary-foreground rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110 shadow-sm"
                  >
                    <GithubLogo size={24} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 relative z-20">
                <h3 className="text-2xl font-bold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs font-medium text-primary bg-primary/5 border border-primary/10 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.liveUrl}
                  target={project.liveUrl === '#' ? '_self' : '_blank'}
                  rel={project.liveUrl === '#' ? '' : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors group/link"
                >
                  View Case Study
                  <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none translate-y-1/2 -translate-x-1/3" />
    </section>
  );
};

export default Projects;