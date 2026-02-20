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
    <section id="contact" ref={sectionRef} className="py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-light text-foreground mb-6 tracking-tight">
            Get In <span className="text-primary font-semibold">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 rounded-full" />
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or just want to explore possibilities? <br />Drop me a message and let's create something amazing.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start pb-24">
          <div ref={formRef} className="bg-white/[0.02] backdrop-blur-xl p-6 md:p-8 rounded-3xl border border-white/20 shadow-xl relative z-20">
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
                  className="w-full px-5 py-4 bg-white/50 border border-white/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 backdrop-blur-sm hover:bg-white/60 shadow-inner"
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
                  className="w-full px-5 py-4 bg-white/50 border border-white/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 backdrop-blur-sm hover:bg-white/60 shadow-inner"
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
                  className="w-full px-5 py-4 bg-white/50 border border-white/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 resize-none backdrop-blur-sm hover:bg-white/60 shadow-inner"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`group w-full inline-flex items-center justify-center gap-3 px-8 py-5 bg-primary text-primary-foreground rounded-xl font-bold text-lg transition-all duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02]'}`}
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
                Let's <span className="text-primary font-semibold">Connect</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                I'm currently accessible for freelance work and open to full-time opportunities.
                Whether you have a startup idea, a complex problem to solve, or just want to discuss the latest in AI and Web Dev, I'm all ears.
              </p>
            </div>

            <div className="space-y-6">
              <a href="mailto:rohit98waghmare@gmail.com" className="flex items-center gap-4 md:gap-6 p-5 md:p-6 bg-white/[0.02] backdrop-blur-md rounded-2xl border border-white/10 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-primary/20">
                  <Envelope size={28} className="text-primary" />
                </div>
                <div>
                  <p className="text-foreground font-semibold text-lg">Email</p>
                  <p className="text-muted-foreground group-hover:text-primary transition-colors">rohit98waghmare@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 md:gap-6 p-5 md:p-6 bg-white/[0.02] backdrop-blur-md rounded-2xl border border-white/10 hover:border-secondary/30 hover:shadow-lg hover:shadow-secondary/5 transition-all duration-300 group">
                <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-secondary/30">
                  <Phone size={28} className="text-secondary-foreground" />
                </div>
                <div>
                  <p className="text-foreground font-semibold text-lg">Phone</p>
                  <p className="text-muted-foreground group-hover:text-secondary-foreground transition-colors">+91 9146585763</p>
                </div>
              </div>

              <div className="flex items-center gap-4 md:gap-6 p-5 md:p-6 bg-white/[0.02] backdrop-blur-md rounded-2xl border border-white/10 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 group">
                <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-accent/30">
                  <MapPin size={28} className="text-foreground" />
                </div>
                <div>
                  <p className="text-foreground font-semibold text-lg">Location</p>
                  <p className="text-muted-foreground group-hover:text-accent-foreground transition-colors">Pune, Maharashtra</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-medium text-foreground mb-6">Follow Me</h4>
              <div className="flex gap-4">
                <a href="https://github.com/Rohitwaghmare7" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-white/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:scale-110 group">
                  <GithubLogo size={28} className="text-foreground group-hover:text-primary transition-colors" />
                </a>
                <a href="https://www.linkedin.com/in/rohitwaghmare7/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-[#0077b5]/10 hover:border-[#0077b5] hover:shadow-lg hover:shadow-[#0077b5]/10 transition-all duration-300 hover:scale-110 group">
                  <LinkedinLogo size={28} className="text-foreground group-hover:text-[#0077b5] transition-colors" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2 pointer-events-none" />
    </section>
  );
};

export default Contact;