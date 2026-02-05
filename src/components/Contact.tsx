import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PaperPlaneTilt, GithubLogo, LinkedinLogo, Envelope, Phone, MapPin } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current?.children || [], {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%"
        }
      });

      gsap.from(formRef.current?.children || [], {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 80%"
        }
      });

      gsap.from(infoRef.current?.children || [], {
        x: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: infoRef.current,
          start: "top 80%"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const button = e.currentTarget.querySelector('button[type="submit"]');
    if (button) {
      gsap.to(button, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.out"
      });
    }

    try {
      const response = await fetch("https://formsubmit.co/ajax/rohit98waghmare@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Contact from ${formData.name}`,
        })
      });

      const result = await response.json();

      if (result.success === "true" || response.ok) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        console.log('Email sent successfully');

        // Reset success message after 5 seconds
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        console.error('Failed to send email');
        alert('Something went wrong. Please try again or email me directly.');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      alert('There was an error sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-6 relative overflow-hidden bg-black/40">
      <div className="container mx-auto max-w-6xl">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-light text-foreground mb-6 tracking-tight">
            Get In <span className="text-primary-glow font-semibold">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8" />
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or just want to explore possibilities? <br />Drop me a message and let's create something amazing.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div ref={formRef} className="glass p-8 rounded-3xl border border-white/10 shadow-2xl relative z-20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-foreground mb-2 font-medium ml-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-4 bg-zinc-900/50 border border-white/10 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 backdrop-blur-sm hover:bg-zinc-900/70"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-foreground mb-2 font-medium ml-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-4 bg-zinc-900/50 border border-white/10 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 backdrop-blur-sm hover:bg-zinc-900/70"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-foreground mb-2 font-medium ml-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-5 py-4 bg-zinc-900/50 border border-white/10 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 resize-none backdrop-blur-sm hover:bg-zinc-900/70"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`group w-full inline-flex items-center justify-center gap-3 px-8 py-5 bg-gradient-primary text-primary-foreground rounded-xl font-bold text-lg transition-all duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-glow-primary hover:scale-[1.02]'}`}
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : isSuccess ? (
                  <span className="flex items-center gap-2">Message Sent! <PaperPlaneTilt size={20} weight="fill" /></span>
                ) : (
                  <>
                    Send Message
                    <PaperPlaneTilt size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div ref={infoRef} className="space-y-10 lg:pl-12 pt-10">
            <div>
              <h3 className="text-3xl font-light text-foreground mb-6">
                Let's <span className="text-primary-glow font-semibold">Connect</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                I'm currently accessible for freelance work and open to full-time opportunities.
                Whether you have a startup idea, a complex problem to solve, or just want to discuss the latest in AI and Web Dev, I'm all ears.
              </p>
            </div>

            <div className="space-y-6">
              <a href="mailto:rohit98waghmare@gmail.com" className="flex items-center gap-6 p-6 glass rounded-2xl border border-white/5 hover:border-primary/30 hover:shadow-glow-primary transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Envelope size={28} className="text-primary-foreground" />
                </div>
                <div>
                  <p className="text-foreground font-semibold text-lg">Email</p>
                  <p className="text-muted-foreground group-hover:text-primary-glow transition-colors">rohit98waghmare@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-6 p-6 glass rounded-2xl border border-white/5 hover:border-secondary/30 hover:shadow-glow-secondary transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-secondary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Phone size={28} className="text-secondary-foreground" />
                </div>
                <div>
                  <p className="text-foreground font-semibold text-lg">Phone</p>
                  <p className="text-muted-foreground group-hover:text-secondary-glow transition-colors">+91 9146585763</p>
                </div>
              </div>

              <div className="flex items-center gap-6 p-6 glass rounded-2xl border border-white/5 hover:border-accent/30 hover:shadow-glow-accent transition-all duration-300 group">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <MapPin size={28} className="text-foreground" />
                </div>
                <div>
                  <p className="text-foreground font-semibold text-lg">Location</p>
                  <p className="text-muted-foreground group-hover:text-accent-glow transition-colors">Pune, Maharashtra</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-medium text-foreground mb-6">Follow Me</h4>
              <div className="flex gap-4">
                <a href="https://github.com/Rohitwaghmare7" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center hover:bg-black hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300 hover:scale-110 group">
                  <GithubLogo size={28} className="text-foreground group-hover:text-primary transition-colors" />
                </a>
                <a href="https://www.linkedin.com/in/rohitwaghmare7/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center hover:bg-[#0077b5] hover:border-[#0077b5] hover:shadow-[0_0_20px_rgba(0,119,181,0.5)] transition-all duration-300 hover:scale-110 group">
                  <LinkedinLogo size={28} className="text-foreground group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
    </section>
  );
};

export default Contact;