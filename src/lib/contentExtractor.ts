/**
 * Content Extractor - Dynamically extracts portfolio content
 * This allows the AI to "see" and understand the webpage
 */

export class ContentExtractor {
  /**
   * Get all sections with their content
   */
  getAllSections() {
    return {
      hero: this.extractHero(),
      about: this.extractAbout(),
      projects: this.extractProjects(),
      contact: this.extractContact(),
      viewport: this.getCurrentViewport()
    };
  }

  /**
   * Extract Hero section content
   */
  extractHero() {
    const hero = document.getElementById('hero');
    if (!hero) return null;

    return {
      id: 'hero',
      visible: this.isElementVisible(hero),
      name: 'Rohit Waghmare',
      role: 'Full Stack Developer',
      tagline: 'Crafting modern, responsive web apps with clean UI and robust backend architecture.',
      position: hero.getBoundingClientRect()
    };
  }

  /**
   * Extract About section content including all tabs
   */
  extractAbout() {
    const about = document.getElementById('about');
    if (!about) return null;

    return {
      id: 'about',
      visible: this.isElementVisible(about),
      experience: '1.5+ Years',
      projectsCompleted: '5+',
      bio: "AI-driven software developer with over one year of hands-on experience building intelligent web applications.",
      tabs: {
        skills: this.extractSkills(),
        experience: this.extractExperience(),
        education: this.extractEducation(),
        achievements: this.extractAchievements()
      },
      position: about.getBoundingClientRect()
    };
  }

  /**
   * Extract skills from About section
   */
  extractSkills() {
    // Skills are in marquee rows
    return {
      frontend: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'React.js', 'Node.js', 'Express.js', 'MERN Stack', 'REST APIs'],
      mobile: ['Flutter', 'Dart', 'Cross-Platform App Development'],
      database: ['MongoDB', 'SQL', 'Supabase', 'Database Design'],
      ai: ['AI API Integration', 'Machine Learning API Integration', 'Prompt Engineering', 'Conversational AI'],
      automation: ['RPA', 'Workflow Automation', 'Business Process Automation'],
      tools: ['AWS', 'Vercel', 'Git', 'GitHub', 'CI/CD Basics', 'Figma', 'UI/UX Design']
    };
  }

  /**
   * Extract experience from About section
   */
  extractExperience() {
    return {
      current: {
        title: 'Software Developer',
        company: 'Blackcoffer',
        period: 'Jul 2024 – Present',
        location: 'Pune, India',
        responsibilities: [
          'Developed AI-powered web applications',
          'Built frontend features for AI video generation platform',
          'Integrated ElevenLabs Voice APIs for speech synthesis',
          'Worked with custom animation / lip-sync APIs',
          'Built AI voice agent generation platform (Retail AI)',
          'Designed multi-agent workflow systems',
          'Implemented scheduling and phone number management systems',
          'Contributed to frontend, backend, and API integrations',
          'Collaborated with backend and AI teams',
          'Managed client communication (WeProject platform)'
        ]
      }
    };
  }

  /**
   * Extract education from About section
   */
  extractEducation() {
    return {
      degree: 'Bachelor of Technology (B.Tech)',
      field: 'Computer Science and Engineering',
      institution: 'Marathwada Institute of Technology, Aurangabad',
      period: 'Jul 2020 - Jul 2024',
      cgpa: '8.3'
    };
  }

  /**
   * Extract achievements from About section
   */
  extractAchievements() {
    return [
      {
        title: 'SIH 2022 Finalist',
        description: 'Presented "Swastha" in Grand Finale at Presidency University, Bangalore.',
        link: 'https://github.com/Rohitwaghmare7/swastha'
      },
      {
        title: 'GFG Hackathon 2023',
        description: 'Presented project in regional round at PCCOE, Pune, Maharashtra.',
        link: 'https://github.com/Rohitwaghmare7/swastha'
      }
    ];
  }

  /**
   * Extract all projects with details
   */
  extractProjects() {
    const projectsSection = document.getElementById('projects');
    if (!projectsSection) return [];

    // Projects are hardcoded in your component, so we'll extract from the rendered DOM
    const projectCards = projectsSection.querySelectorAll('.group.relative.rounded-2xl');
    
    return Array.from(projectCards).map((card, index) => {
      const title = card.querySelector('h3')?.textContent?.trim();
      const description = card.querySelector('p.text-muted-foreground')?.textContent?.trim();
      const techElements = card.querySelectorAll('.px-3.py-1.text-xs');
      const technologies = Array.from(techElements).map(el => el.textContent?.trim() || '');
      const link = card.querySelector('a[href]')?.getAttribute('href');

      return {
        id: (index + 1).toString(),
        title: title || '',
        description: description || '',
        technologies,
        link: link || '#',
        visible: this.isElementVisible(card as HTMLElement),
        position: card.getBoundingClientRect()
      };
    });
  }

  /**
   * Extract contact form information
   */
  extractContact() {
    const contact = document.getElementById('contact');
    if (!contact) return null;

    const form = contact.querySelector('form');
    const nameInput = form?.querySelector('input[name="name"]') as HTMLInputElement;
    const emailInput = form?.querySelector('input[name="email"]') as HTMLInputElement;
    const messageInput = form?.querySelector('textarea[name="message"]') as HTMLTextAreaElement;

    return {
      id: 'contact',
      visible: this.isElementVisible(contact),
      hasForm: !!form,
      fields: {
        name: nameInput?.value || '',
        email: emailInput?.value || '',
        message: messageInput?.value || ''
      },
      email: 'rohit98waghmare@gmail.com',
      phone: '+91 9146585763',
      location: 'Pune, Maharashtra',
      position: contact.getBoundingClientRect()
    };
  }

  /**
   * Check if element is currently visible in viewport
   */
  isElementVisible(element: HTMLElement): boolean {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;

    const vertInView = (rect.top <= windowHeight) && ((rect.top + rect.height) >= 0);
    const horInView = (rect.left <= windowWidth) && ((rect.left + rect.width) >= 0);

    return (vertInView && horInView);
  }

  /**
   * Get current viewport information
   */
  getCurrentViewport() {
    return {
      scrollY: window.scrollY,
      windowHeight: window.innerHeight,
      documentHeight: document.documentElement.scrollHeight,
      currentSection: this.getCurrentSection()
    };
  }

  /**
   * Determine which section user is currently viewing
   */
  getCurrentSection(): string | null {
    const sections = ['hero', 'about', 'projects', 'contact'];
    
    for (const sectionId of sections) {
      const section = document.getElementById(sectionId);
      if (section && this.isElementVisible(section)) {
        return sectionId;
      }
    }
    
    return null;
  }
}
