import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, DownloadSimple, Handshake } from 'phosphor-react';
import { Button } from './ui/button';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const orbRef1 = useRef<HTMLDivElement>(null);
  const orbRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // Skip animations for users who prefer reduced motion
      gsap.set([titleRef.current, subtitleRef.current, ctaRef.current], { opacity: 1 });
      return;
    }

    const tl = gsap.timeline({ delay: 4 });

    tl.from(titleRef.current, {
      y: 50,
      opacity: 0,
      filter: "blur(10px)",
      duration: 1,
      ease: "power3.out"
    })
      .from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.5")
      .from(ctaRef.current, {
        y: 30,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        ease: "back.out(1.7)"
      }, "-=0.3")

    gsap.to(orbRef1.current, {
      y: -20,
      x: 10,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });

    gsap.to(orbRef2.current, {
      y: -30,
      x: -15,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      delay: 1
    });

    return () => {
      tl.kill();
    };
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Resume-Rohit.pdf';
    link.download = 'Resume-Rohit.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };




  return (
    <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pointer-events-none bg-white/[0.02] backdrop-blur-sm">



      {/* Content Container */}
      <div className="container relative z-10 px-6 flex flex-col items-center text-center pointer-events-auto">
        <div className="space-y-8 max-w-4xl w-full">
          <h1 ref={titleRef} className="text-5xl md:text-7xl font-coftein font-light text-[#242f2d] leading-tight tracking-tight">
            Hi, I'm{' '}
            <span className="font-bold block mt-4 text-[#242f2d]">
              Rohit Waghmare
            </span>
            <span className="text-2xl md:text-4xl text-[#9aa29a] block mt-6 font-normal font-sans">
              Full Stack Developer
            </span>
          </h1>

          <p ref={subtitleRef} className="text-lg md:text-2xl text-[#9aa29a] leading-relaxed max-w-2xl mx-auto">
            Crafting modern, responsive web apps with clean UI and robust backend architecture.
          </p>

          <div ref={ctaRef} className="flex flex-wrap items-center justify-center gap-6 pt-8">
            <Button onClick={scrollToContact} className="group w-48 inline-flex items-center justify-center gap-3 px-8 py-6 bg-primary text-primary-foreground text-lg rounded-[1rem] font-medium hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-105">
              <Handshake size={24} />
              Hire Me
            </Button>

            <Button onClick={downloadCV} variant="outline" className="group w-48 inline-flex items-center justify-center gap-3 px-8 py-6 border-primary text-primary hover:bg-primary/5 text-lg rounded-[1rem] font-medium transition-all duration-300 hover:scale-105 bg-transparent">
              <DownloadSimple size={24} />
              Download CV
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Orbs - Adjusted for background usage */}
      <div ref={orbRef1} className="absolute top-1/4 left-10 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse pointer-events-none z-0" />
      <div ref={orbRef2} className="absolute bottom-1/4 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse pointer-events-none z-0" style={{ animationDelay: '1s' }} />

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer z-10 pointer-events-auto" onClick={scrollToProjects}>
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;