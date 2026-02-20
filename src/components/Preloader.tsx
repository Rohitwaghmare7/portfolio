import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Initial state
    gsap.set(textRef.current, { opacity: 0, y: 20 });
    gsap.set(overlayRef.current, { opacity: 1 });

    tl.to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out"
    })
      .to({ value: 0 }, {
        value: 100,
        duration: 2.5,
        ease: "power2.inOut",
        onUpdate: function () {
          if (percentRef.current) {
            percentRef.current.textContent = Math.round(this.targets()[0].value) + '%';
          }
        }
      })
      // Animate overlay opacity concurrently with the counter/progress
      .to(overlayRef.current, {
        opacity: 0,
        duration: 2.5,
        ease: "power2.inOut"
      }, "<") // Start at the same time as the counter animation
      .to(preloaderRef.current, {
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
        onComplete: onComplete
      }, "+=0.5");

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Dynamic Overlay that fades out as loading progresses */}
      <div ref={overlayRef} className="absolute inset-0 bg-white/80 backdrop-blur-sm" />

      <div className="relative flex flex-col items-center z-10">
        {/* Center Counter */}
        <div className="mb-8">
          <span ref={percentRef} className="text-6xl md:text-8xl font-light text-black font-coftein tracking-tighter">
            0%
          </span>
        </div>

        {/* Text Reveal */}
        <div ref={textRef} className="text-center">
          <h1 className="text-2xl md:text-3xl font-light text-black mb-2 tracking-wider">
            ROHIT WAGHMARE
          </h1>
          <div className="h-0.5 w-16 mx-auto bg-black/50 rounded-full" />
          <p className="mt-4 text-black/70 uppercase tracking-[0.3em] text-xs">
            Portfolio 2026
          </p>
        </div>
      </div>
    </div>
  );
};

export default Preloader;