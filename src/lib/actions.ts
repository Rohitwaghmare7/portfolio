/**
 * Action implementations for co-browsing
 * These functions execute DOM manipulations based on AI decisions
 */

export const actions = {
  /**
   * Scroll to a specific section
   */
  scroll_to_section: ({ section, behavior = 'smooth' }: { section: string; behavior?: ScrollBehavior }) => {
    const element = document.getElementById(section);
    if (!element) {
      console.error(`Section ${section} not found`);
      return { success: false, error: 'Section not found' };
    }

    element.scrollIntoView({ behavior, block: 'start' });
    return { success: true, section };
  },

  /**
   * Highlight an element with visual feedback
   */
  highlight_element: ({ elementType, elementId, duration = 3000 }: { 
    elementType: string; 
    elementId: string; 
    duration?: number 
  }) => {
    let element: HTMLElement | null = null;
    
    if (elementType === 'section') {
      element = document.getElementById(elementId);
    } else if (elementType === 'project') {
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        const projectCards = projectsSection.querySelectorAll('.group.relative.rounded-2xl');
        const projectIndex = parseInt(elementId) - 1;
        element = projectCards[projectIndex] as HTMLElement;
      }
    }

    if (!element) {
      return { success: false, error: 'Element not found' };
    }

    // Scroll to element first
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Create highlight overlay after scroll
    setTimeout(() => {
      if (!element) return;
      
      const rect = element.getBoundingClientRect();
      const highlight = document.createElement('div');
      
      highlight.className = 'cobrowse-highlight';
      highlight.style.cssText = `
        position: fixed;
        top: ${rect.top - 8}px;
        left: ${rect.left - 8}px;
        width: ${rect.width + 16}px;
        height: ${rect.height + 16}px;
        border: 3px solid #3b82f6;
        border-radius: 16px;
        pointer-events: none;
        z-index: 10000;
        animation: pulse-border 1.5s ease-in-out infinite;
        box-shadow: 0 0 30px rgba(59, 130, 246, 0.6), inset 0 0 30px rgba(59, 130, 246, 0.2);
        background: rgba(59, 130, 246, 0.05);
      `;

      document.body.appendChild(highlight);

      // Remove after duration
      setTimeout(() => {
        highlight.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(() => highlight.remove(), 500);
      }, duration);
    }, 800);

    return { success: true, elementType, elementId };
  },

  /**
   * Fill contact form
   */
  fill_contact_form: ({ name, email, message }: { 
    name: string; 
    email: string; 
    message: string 
  }) => {
    const contactSection = document.getElementById('contact');
    if (!contactSection) {
      return { success: false, error: 'Contact section not found' };
    }

    const form = contactSection.querySelector('form');
    if (!form) {
      return { success: false, error: 'Contact form not found' };
    }

    const nameInput = form.querySelector('input[name="name"]') as HTMLInputElement;
    const emailInput = form.querySelector('input[name="email"]') as HTMLInputElement;
    const messageInput = form.querySelector('textarea[name="message"]') as HTMLTextAreaElement;

    if (nameInput) nameInput.value = name;
    if (emailInput) emailInput.value = email;
    if (messageInput) messageInput.value = message;

    // Scroll to form
    contactSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Add visual feedback
    setTimeout(() => {
      [nameInput, emailInput, messageInput].forEach(input => {
        if (input) {
          input.style.transition = 'all 0.3s ease';
          input.style.borderColor = '#3b82f6';
          input.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
          
          setTimeout(() => {
            input.style.borderColor = '';
            input.style.boxShadow = '';
          }, 2000);
        }
      });
    }, 1000);

    return { success: true, filled: { name, email, message } };
  },

  /**
   * Scroll by amount
   */
  scroll_amount: ({ direction, amount }: { 
    direction: 'up' | 'down'; 
    amount: 'small' | 'medium' | 'large' | 'page' 
  }) => {
    const amounts = {
      small: 200,
      medium: 400,
      large: 600,
      page: window.innerHeight
    };

    const pixels = amounts[amount] || amounts.medium;
    const scrollAmount = direction === 'up' ? -pixels : pixels;

    window.scrollBy({ top: scrollAmount, behavior: 'smooth' });
    
    return { success: true, direction, amount };
  },

  /**
   * Show project details
   */
  show_project_details: ({ projectId }: { projectId: string }) => {
    const projectsSection = document.getElementById('projects');
    if (!projectsSection) {
      return { success: false, error: 'Projects section not found' };
    }

    const projectCards = projectsSection.querySelectorAll('.group.relative.rounded-2xl');
    const projectIndex = parseInt(projectId) - 1;
    const projectCard = projectCards[projectIndex] as HTMLElement;

    if (!projectCard) {
      return { success: false, error: 'Project not found' };
    }

    // Scroll to project and highlight
    projectCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Extract project details
    const title = projectCard.querySelector('h3')?.textContent?.trim();
    const description = projectCard.querySelector('p.text-muted-foreground')?.textContent?.trim();
    const techElements = projectCard.querySelectorAll('.px-3.py-1.text-xs');
    const technologies = Array.from(techElements).map(el => el.textContent?.trim() || '');

    return {
      success: true,
      project: {
        id: projectId,
        title,
        description,
        technologies
      }
    };
  },

  /**
   * Switch to a specific tab in About section
   */
  switch_about_tab: ({ tab }: { tab: 'Skills' | 'Experience' | 'Education' | 'Achievements' }) => {
    const aboutSection = document.getElementById('about');
    if (!aboutSection) {
      return { success: false, error: 'About section not found' };
    }

    // Find all tab buttons
    const tabButtons = aboutSection.querySelectorAll('button');
    let targetButton: HTMLButtonElement | null = null;

    // Find the button with matching text
    tabButtons.forEach((button) => {
      if (button.textContent?.trim() === tab) {
        targetButton = button as HTMLButtonElement;
      }
    });

    if (!targetButton) {
      return { success: false, error: `Tab "${tab}" not found` };
    }

    // Scroll to about section first
    aboutSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Click the tab after scrolling
    setTimeout(() => {
      targetButton?.click();
      
      // Highlight the tab content
      setTimeout(() => {
        const tabContent = aboutSection.querySelector('[class*="space-y"]');
        if (tabContent) {
          const rect = tabContent.getBoundingClientRect();
          const highlight = document.createElement('div');
          
          highlight.className = 'cobrowse-highlight';
          highlight.style.cssText = `
            position: fixed;
            top: ${rect.top - 8}px;
            left: ${rect.left - 8}px;
            width: ${rect.width + 16}px;
            height: ${rect.height + 16}px;
            border: 3px solid #3b82f6;
            border-radius: 16px;
            pointer-events: none;
            z-index: 10000;
            animation: pulse-border 1.5s ease-in-out infinite;
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.6);
            background: rgba(59, 130, 246, 0.05);
          `;

          document.body.appendChild(highlight);

          setTimeout(() => {
            highlight.style.animation = 'fadeOut 0.5s ease-out';
            setTimeout(() => highlight.remove(), 500);
          }, 3000);
        }
      }, 500);
    }, 800);

    return { success: true, tab };
  }
};

// Add CSS for animations
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulse-border {
      0%, 100% {
        opacity: 1;
        transform: scale(1);
      }
      50% {
        opacity: 0.8;
        transform: scale(1.01);
      }
    }

    @keyframes fadeOut {
      from {
        opacity: 1;
      }
      to {
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}
