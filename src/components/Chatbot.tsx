import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ChatCircle, X, PaperPlaneTilt, Sparkle, Copy, Check } from 'phosphor-react';
import { ContentExtractor } from '@/lib/contentExtractor';
import { actions } from '@/lib/actions';
import { GoogleGenerativeAI } from '@google/generative-ai';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
  action?: boolean;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "👋 Hi! I'm your AI co-browsing assistant. I can show you around Rohit's portfolio, highlight projects, and even fill forms for you! Try asking me to 'show projects' or 'highlight the first project'.",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const chatboxRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Entrance animation
  useEffect(() => {
    gsap.fromTo(buttonRef.current,
      { scale: 0, rotation: -180 },
      { scale: 1, rotation: 0, duration: 1, delay: 2, ease: "back.out(1.7)" }
    );
  }, []);

  // Chat window animation
  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(chatboxRef.current,
        { opacity: 0, scale: 0.8, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(1.7)" }
      );
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const toggleChat = () => {
    if (isOpen) {
      gsap.to(chatboxRef.current, {
        opacity: 0,
        scale: 0.8,
        y: 20,
        duration: 0.2,
        onComplete: () => setIsOpen(false)
      });
    } else {
      setIsOpen(true);
    }
  };

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const callAI = async (userMessage: string): Promise<string> => {
    try {
      const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
      
      if (!API_KEY) {
        return "⚠️ AI service not configured. Please add VITE_GEMINI_API_KEY to your .env file. Get your free API key at https://makersuite.google.com/app/apikey";
      }

      // Extract current page content (optimized - only essentials)
      const extractor = new ContentExtractor();
      const pageContent = extractor.getAllSections();
      
      // Simplified context to reduce tokens
      const contextSummary = {
        currentSection: pageContent.viewport?.currentSection,
        projectCount: pageContent.projects?.length || 0,
        hasEducation: !!pageContent.about?.tabs?.education,
        hasAchievements: !!pageContent.about?.tabs?.achievements
      };

      // Create context-aware system prompt (optimized)
      const systemPrompt = `You are a co-browsing assistant for Rohit Waghmare's portfolio.

**Quick Facts:**
- Full Stack Developer, 1.5+ years experience
- 5 projects: AI Video Gen, Healthcare Platform, Project Management, 3D Portfolio, CRM
- Skills: React, Node.js, AI Integration, GSAP, MongoDB
- Education: B.Tech CS, MIT Aurangabad, CGPA 8.3
- Achievements: SIH 2022 Finalist, GFG Hackathon 2023
- Current: ${contextSummary.currentSection || 'hero'} section visible

**Available Actions (respond with these exact formats when needed):**
- To scroll to a section: [ACTION:SCROLL:section_name] (hero, about, projects, contact)
- To highlight a project: [ACTION:HIGHLIGHT:PROJECT:project_number] (1-5)
- To highlight a section: [ACTION:HIGHLIGHT:SECTION:section_name]
- To fill contact form: [ACTION:FILL_FORM:name|email|message]
- To show project details: [ACTION:SHOW_PROJECT:project_number]
- To switch About tab: [ACTION:SWITCH_TAB:tab_name] (Skills, Experience, Education, Achievements)

**Guidelines:**
- Be conversational and friendly
- When users ask to "see" or "show" something, use scroll or highlight actions
- Provide context about what you're doing
- Remember conversation context
- Be proactive in guiding users

**Example Responses:**
User: "Show me your projects"
You: "I'd love to show you Rohit's projects! He has 5 impressive projects including AI Video Generation, Healthcare Platform, and more. [ACTION:SCROLL:projects]"

User: "Tell me about the first project"
You: "The first project is an AI Video Generation platform where users can create AI-powered videos with custom voices and characters. Let me highlight it for you! [ACTION:HIGHLIGHT:PROJECT:1]"

User: "Fill the contact form with name John Doe, email john@test.com, message Hello"
You: "I'll fill the contact form with your information right away! [ACTION:FILL_FORM:John Doe|john@test.com|Hello]"

User: "Tell me about your education"
You: "Rohit has a B.Tech in Computer Science from Marathwada Institute of Technology with a CGPA of 8.3. Let me show you the Education tab! [ACTION:SWITCH_TAB:Education]"

User: "What are your achievements?"
You: "Rohit has impressive achievements including SIH 2022 Finalist and GFG Hackathon 2023. Let me show you! [ACTION:SWITCH_TAB:Achievements]"

Now respond to: ${userMessage}`;

      // Initialize Gemini AI with official SDK
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash-lite",  // Using Flash-Lite for better quota limits
        generationConfig: {
          temperature: 0.7,
          topP: 0.95,
          topK: 64,
          maxOutputTokens: 2048,  // Reduced to save quota
        }
      });

      // Generate content
      const result = await model.generateContent(systemPrompt);
      const response = await result.response;
      const aiResponse = response.text();
      
      // Process actions in the response
      processActions(aiResponse);
      
      // Return response without action tags
      return aiResponse.replace(/\[ACTION:[^\]]+\]/g, '').trim();
    } catch (error) {
      console.error('AI Error:', error);
      return "🤖 I'm having connection issues. Please try again or use the contact form below!";
    }
  };

  const processActions = (response: string) => {
    const actionRegex = /\[ACTION:([^\]]+)\]/g;
    const matches = response.matchAll(actionRegex);

    for (const match of matches) {
      const actionString = match[1];
      const parts = actionString.split(':');
      const actionType = parts[0];

      setTimeout(() => {
        try {
          switch (actionType) {
            case 'SCROLL':
              if (parts[1]) {
                actions.scroll_to_section({ section: parts[1] });
              }
              break;
            
            case 'HIGHLIGHT':
              if (parts[1] === 'PROJECT' && parts[2]) {
                actions.highlight_element({ 
                  elementType: 'project', 
                  elementId: parts[2],
                  duration: 4000
                });
              } else if (parts[1] === 'SECTION' && parts[2]) {
                actions.highlight_element({ 
                  elementType: 'section', 
                  elementId: parts[2],
                  duration: 4000
                });
              }
              break;
            
            case 'FILL_FORM':
              if (parts[1]) {
                const formData = parts[1].split('|');
                if (formData.length === 3) {
                  actions.fill_contact_form({
                    name: formData[0],
                    email: formData[1],
                    message: formData[2]
                  });
                }
              }
              break;
            
            case 'SHOW_PROJECT':
              if (parts[1]) {
                actions.show_project_details({ projectId: parts[1] });
                actions.highlight_element({ 
                  elementType: 'project', 
                  elementId: parts[1],
                  duration: 5000
                });
              }
              break;
            
            case 'SWITCH_TAB':
              if (parts[1]) {
                actions.switch_about_tab({ tab: parts[1] as any });
              }
              break;
          }
        } catch (error) {
          console.error('Action execution error:', error);
        }
      }, 500);
    }
  };

  const handleSendMessage = async () => {
    if (!message.trim() || isTyping) return;

    const userMessage = message.trim();
    const newUserMessage: Message = {
      id: Date.now(),
      text: userMessage,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMessage]);
    setMessage('');
    setIsTyping(true);

    // Get AI response
    const aiResponse = await callAI(userMessage);

    setIsTyping(false);
    const botResponse: Message = {
      id: Date.now() + 1,
      text: aiResponse,
      isBot: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botResponse]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "Show me your projects",
    "What are your skills?",
    "Highlight your best project",
    "Fill contact form demo"
  ];

  const handleQuickQuestion = (question: string) => {
    setMessage(question);
    setTimeout(() => handleSendMessage(), 100);
  };

  // Format AI response for better display
  const formatMessage = (text: string) => {
    // Split into lines
    const lines = text.split('\n');
    
    return lines.map((line, lineIndex) => {
      // Handle bullet points (*)
      if (line.trim().startsWith('*')) {
        const content = line.replace(/^\s*\*\s*/, '');
        const formatted = formatInlineText(content);
        return (
          <div key={lineIndex} className="flex gap-2 my-1.5">
            <span className="text-primary dark:text-primary mt-0.5">•</span>
            <span className="flex-1">{formatted}</span>
          </div>
        );
      }
      
      // Handle numbered lists (1., 2., etc.)
      const numberedMatch = line.match(/^(\d+)\.\s*\*\*([^*]+)\*\*:\s*(.+)/);
      if (numberedMatch) {
        return (
          <div key={lineIndex} className="my-2">
            <span className="font-semibold text-primary dark:text-primary">
              {numberedMatch[1]}. {numberedMatch[2]}:
            </span>
            <span className="ml-1">{formatInlineText(numberedMatch[3])}</span>
          </div>
        );
      }
      
      // Regular text with inline formatting
      if (line.trim()) {
        return (
          <div key={lineIndex} className="my-1">
            {formatInlineText(line)}
          </div>
        );
      }
      
      // Empty line
      return <div key={lineIndex} className="h-2" />;
    });
  };

  // Format inline text (bold, etc.)
  const formatInlineText = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={index} className="font-semibold text-gray-900 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="fixed bottom-5 right-4 z-50">
      {isOpen && (
        <div 
          ref={chatboxRef} 
          className="mb-4 w-[380px] h-[600px] backdrop-blur-xl bg-white/90 dark:bg-gray-900/90 border border-gray-200/50 dark:border-gray-700/50 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="p-5 border-b border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-primary/10 to-secondary/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
                    <Sparkle size={20} weight="fill" className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-base text-gray-900 dark:text-white">AI Assistant</h3>
                </div>
              </div>
              <button 
                onClick={toggleChat} 
                className="p-2 hover:bg-gray-200/50 dark:hover:bg-gray-700/50 rounded-full transition-colors"
              >
                <X size={20} className="text-gray-600 dark:text-gray-300" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
              >
                <div className={`group relative max-w-[85%] ${msg.isBot ? '' : 'flex flex-col items-end'}`}>
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.isBot
                        ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-tl-sm'
                        : 'bg-gradient-to-br from-primary to-secondary text-white rounded-tr-sm'
                    }`}
                  >
                    {msg.isBot ? (
                      <div className="space-y-1">
                        {formatMessage(msg.text)}
                      </div>
                    ) : (
                      msg.text
                    )}
                  </div>
                  {msg.isBot && (
                    <button
                      onClick={() => copyToClipboard(msg.text, msg.id)}
                      className="absolute -bottom-6 left-0 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 flex items-center gap-1"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check size={12} /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={12} /> Copy
                        </>
                      )}
                    </button>
                  )}
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-1 px-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2">
                <div className="bg-gray-100 dark:bg-gray-800 px-4 py-3 rounded-2xl rounded-tl-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickQuestion(q)}
                    className="text-xs px-3 py-1.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-800/50">
            <div className="flex items-center space-x-2">
              <input 
                ref={inputRef}
                type="text" 
                value={message} 
                onChange={(e) => setMessage(e.target.value)} 
                onKeyPress={handleKeyPress}
                disabled={isTyping}
                placeholder="Ask me anything..." 
                className="flex-1 px-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed text-gray-900 dark:text-white placeholder-gray-400"
              />
              <button 
                onClick={handleSendMessage}
                disabled={!message.trim() || isTyping}
                className="p-3 bg-gradient-to-br from-primary to-secondary rounded-2xl hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
              >
                <PaperPlaneTilt size={20} weight="fill" className="text-white" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button with Text */}
      <button 
        ref={buttonRef} 
        onClick={toggleChat} 
        className="group relative bg-gradient-to-br from-primary to-secondary rounded-md flex items-center justify-center gap-3 shadow-2xl hover:shadow-primary/50 transition-all duration-300 overflow-hidden"
        style={{
          height: '44px',
          width: isOpen ? '64px' : 'auto',
          minWidth: '64px',
          paddingLeft: isOpen ? '0' : '20px',
          paddingRight: isOpen ? '0' : '24px',
        }}
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
        
        {/* Content */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <Sparkle size={28} weight="fill" className="text-white" />
          </div>
          
          {/* Text - only show when closed */}
          {!isOpen && (
            <span className="text-white font-semibold text-base whitespace-nowrap pr-1">
              AI Assistant
            </span>
          )}
        </div>
      </button>
    </div>
  );
};

export default Chatbot;
