import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Initial state
    gsap.set(textRef.current, { opacity: 0, y: 20 });

    tl.to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out"
    })
      .to(circleRef.current, {
        strokeDashoffset: 0,
        duration: 2.5,
        ease: "power2.inOut"
      }, "-=0.5")
      .to({ value: 0 }, {
        value: 100,
        duration: 2.5,
        ease: "power2.inOut",
        onUpdate: function () {
          if (percentRef.current) {
            percentRef.current.textContent = Math.round(this.targets()[0].value) + '%';
          }
        }
      }, "-=2.5")
      .to(preloaderRef.current, {
        y: '-100%',
        duration: 1,
        ease: "power3.inOut",
        onComplete: onComplete
      }, "+=0.3");

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="relative flex flex-col items-center">
        {/* Animated Circle */}
        <div className="relative w-64 h-64 mb-8">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="120"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              className="text-muted/20"
            />
            <circle
              ref={circleRef}
              cx="128"
              cy="128"
              r="120"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              className="text-primary drop-shadow-[0_0_10px_rgba(var(--primary),0.5)]"
              strokeDasharray="754"
              strokeDashoffset="754"
            />
          </svg>

          {/* Center Counter */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span ref={percentRef} className="text-4xl font-bold text-foreground">
              0%
            </span>
          </div>
        </div>

        {/* Text Reveal */}
        <div ref={textRef} className="text-center">
          <h1 className="text-3xl md:text-4xl font-light text-foreground mb-2 tracking-wider">
            ROHIT WAGHMARE
          </h1>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-primary to-accent rounded-full" />
          <p className="mt-4 text-muted-foreground uppercase tracking-[0.2em] text-sm">
            Portfolio 2026
          </p>
        </div>
      </div>

      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-accent opacity-50" />
        <div className="absolute bottom-0 right-0 w-full h-2 bg-gradient-to-r from-accent via-secondary to-primary opacity-50" />
      </div>
    </div>
  );
};

export default Preloader;