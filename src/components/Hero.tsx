import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, DownloadSimple, Handshake } from 'phosphor-react';
import { Button } from './ui/button';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const splineRef = useRef<HTMLDivElement>(null);
  const orbRef1 = useRef<HTMLDivElement>(null);
  const orbRef2 = useRef<HTMLDivElement>(null);
  const orbRef3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
      .from(splineRef.current, {
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      }, "-=1");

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

    gsap.to(orbRef3.current, {
      y: -25,
      x: 20,
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      delay: 2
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

  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setReloadKey(prev => prev + 1);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const handleSplineClick = () => {
    setReloadKey(prev => prev + 1);
  };

  return (
    <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden pt-20 lg:pt-0">

      {/* Container for Split Layout */}
      <div className="container mx-auto px-6 grid lg:grid-cols-[30%_70%] gap-8 lg:gap-12 items-center min-h-screen relative z-20 pb-10 lg:pb-0">

        {/* Left Column: Text Content */}
        <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left pt-6 lg:pt-0">
          <div className="space-y-6 max-w-2xl">
            <h1 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-tight">
              Hi, I'm{' '}
              <span className="font-semibold text-primary glow-primary-text block mt-2">
                Rohit Waghmare
              </span>
              <span className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground block mt-4 font-normal">
                Full Stack Developer
              </span>
            </h1>

            <p ref={subtitleRef} className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
              Crafting modern, responsive web apps with clean UI and robust backend architecture.
            </p>

            <div ref={ctaRef} className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <Button onClick={scrollToContact} className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:shadow-glow-primary transition-all duration-300 hover:scale-105">
                <Handshake size={20} />
                Hire Me
              </Button>

              <Button onClick={downloadCV} variant="outline" className="group inline-flex items-center gap-2 px-6 py-3 border-primary/30 text-primary hover:bg-primary/10 rounded-full font-medium transition-all duration-300 hover:scale-105">
                <DownloadSimple size={20} />
                Download CV
              </Button>
            </div>
          </div>
        </div>

        {/* Right Column: Spline 3D (Desktop) / Top (Mobile) */}
        <div ref={splineRef} className="order-1 lg:order-2 w-full h-[50vh] lg:h-screen relative flex items-center justify-center opacity-100 lg:opacity-100 pointer-events-auto overflow-visible">
          {/* Click Overlay */}
          <div
            className="absolute inset-0 z-10 cursor-pointer"
            onClick={handleSplineClick}
            title="Click to restart animation"
          />
          <iframe
            key={reloadKey}
            src="https://my.spline.design/gamecubelogointroanimationremake-pS9daVgW31BpOy6fv5K0qlKu/"
            frameBorder="0"
            width="100%"
            height="100%"
            className="w-[160%] -ml-[30%] h-full lg:w-full lg:ml-0 lg:scale-110 relative z-0"
          />
        </div>
      </div>

      {/* Decorative Orbs */}
      <div ref={orbRef1} className="absolute top-1/4 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div ref={orbRef2} className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce lg:hidden">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;