import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
  html?: boolean;
  actions?: Array<{ label: string; url: string }>;
}

interface QuickReply {
  label: string;
  query: string;
}

const quickReplies: QuickReply[] = [
  { label: "About Me", query: "Tell me about yourself" },
  { label: "Skills", query: "What are your skills?" },
  { label: "Education", query: "Tell me about your education" },
  { label: "Projects", query: "What projects have you worked on?" },
  { label: "Contact", query: "How can I contact you?" },
  { label: "Resume", query: "Show me your resume" },
];

const botResponses: Record<string, string> = {
  about: `About Me

I am a passionate MERN Stack Developer skilled in creating scalable, efficient, and user-friendly web applications. I focus on clean UI design, database optimization, and real-time functionalities. With achievements in multiple hackathons and hands-on project experience, I enjoy solving practical problems through technology and continuous learning.`,
  skills: `Technical Skills

Programming: Java, JavaScript (ES6+), TypeScript

Frontend: HTML5, CSS3, Tailwind CSS, Material UI, React.js

Backend: Node.js, Express.js, REST APIs

Databases: SQL, MongoDB

Tools: Git, GitHub`,
  education: `Education

B.E. Electronics and Communication Engineering
Sri Sairam Engineering College, Chennai
CGPA: 8.11 (till 6th semester)
2022 – Present

HSC – Zigma Matriculation Higher Secondary School, Chennai
2022 — 90.5%

SSLC – Zigma Matriculation Higher Secondary School, Chennai
2020 — 85%`,
  internships: `Internships

1️⃣ Full Stack Development Intern — BigBucks Innovation (06/2024 – 07/2024, Chennai)
Worked on an E-Learning platform featuring 144 courses, live sessions, quizzes, and student-faculty interaction, using HTML, CSS, and JavaScript.

2️⃣ Full Stack Development Intern — Vulture Lines Tech Management (06/2025 – 07/2025, Chennai)
Designed and implemented a MERN-based Inventory Management Portal with order processing, stock tracking, expiry alerts, and a warehouse mapping system.`,
  projects: `Projects

Inventory Management System (MERN Stack)
Real-time stock tracking, product location mapping, expiry alerts, and warehouse visualization to improve operational efficiency.

Event Management Portal (MERN Stack)
Role-specific access for faculty and students, event registrations, and real-time analytics using Chart.js.`,
  achievements: `Achievements

Winner — Sustainability Hackathon (2024)

Winner — Ideathon (2023) & Solveathon (2024)
Awarded for innovative solution: Upcycling plastic waste into high-quality graphene.`,
  contact: "You can reach me via LinkedIn, GitHub, WhatsApp, or email (mdirreef@gmail.com). Links are available on my ConnectIn profile.",
  resume: `About Me\n\nI am a passionate MERN Stack Developer skilled in creating scalable, efficient, and user-friendly web applications. I focus on clean UI design, database optimization, and real-time functionalities. With achievements in multiple hackathons and hands-on project experience, I enjoy solving practical problems through technology and continuous learning.\n\nEducation and Highlights:\n- B.E. Electronics and Communication Engineering, Sri Sairam Engineering College, Chennai (CGPA: 8.11 till 6th sem)\n- HSC: 90.5% | SSLC: 85%\n\nTechnical Skills: Java, JavaScript (ES6+), TypeScript, React, Node.js, Express, MongoDB, SQL, Tailwind CSS\n\nInternships and Projects: BigBucks Innovation (E-Learning), Vulture Lines Tech Management (Inventory Management Portal).\n\nAchievements: Winner — Sustainability Hackathon (2024); Winner — Ideathon (2023) & Solveathon (2024).`,
  default: "I'm happy to assist you with details about my skills, experience, education, internships, projects, and achievements. What would you like to know more about?",
};

function getBotResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes("skill") || lowerMessage.includes("technology") || lowerMessage.includes("tech stack")) {
    return botResponses.skills;
  }
  if (lowerMessage.includes("about") || lowerMessage.includes("who are you") || lowerMessage.includes("tell me about yourself")) {
    return botResponses.about;
  }
  if (lowerMessage.includes("education") || lowerMessage.includes("study") || lowerMessage.includes("degree") || lowerMessage.includes("university")) {
    return botResponses.education;
  }
  if (lowerMessage.includes("intern") || lowerMessage.includes("internship") || lowerMessage.includes("work experience")) {
    return botResponses.internships;
  }
  if (lowerMessage.includes("resume") || lowerMessage.includes("cv") || lowerMessage.includes("my resume")) {
    return botResponses.resume;
  }
  if (lowerMessage.includes("project") || lowerMessage.includes("work") || lowerMessage.includes("portfolio")) {
    return botResponses.projects;
  }
  if (lowerMessage.includes("achiev") || lowerMessage.includes("award") || lowerMessage.includes("winner")) {
    return botResponses.achievements;
  }
  if (lowerMessage.includes("contact") || lowerMessage.includes("reach") || lowerMessage.includes("email") || lowerMessage.includes("connect")) {
    return botResponses.contact;
  }
  if (lowerMessage.includes("available") || lowerMessage.includes("hire") || lowerMessage.includes("opportunity") || lowerMessage.includes("job")) {
    return botResponses.availability;
  }
  if (lowerMessage.includes("certif") || lowerMessage.includes("credential")) {
    return botResponses.certifications;
  }
  if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
    return "Hello! Welcome to my ConnectIn profile. I'm here to help you learn more about my professional background. Feel free to ask about my skills, education, projects, or how to connect with me.";
  }
  
  return botResponses.default;
}

// Very small markdown-like renderer: escapes HTML then formats headings and lists.
function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderMarkdownToHtml(input: string) {
  if (!input) return "";
  const escaped = escapeHtml(input);
  const lines = escaped.split(/\r?\n/);
  let html = "";
  let inList = false;

  const headingKeywords = [
    "about me",
    "education",
    "technical skills",
    "technical skills:",
    "internships",
    "projects",
    "achievements",
    "contact",
  ];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      html += "<br/>";
      continue;
    }

    // list item
    if (line.startsWith("- ") || line.startsWith("• ")) {
      if (!inList) {
        inList = true;
        html += "<ul class=\"ml-4 list-disc\">";
      }
      html += `<li>${line.replace(/^-\s+|^•\s+/, "")}</li>`;
      continue;
    }

    // heading
    const lower = line.toLowerCase();
    if (headingKeywords.includes(lower) || /^[A-Z][A-Za-z ]{1,40}$/.test(line) && line === line.toUpperCase() === false && line.length < 30 && /\b(Education|Projects|Achievements|Internships|Technical Skills|About Me)\b/i.test(line)) {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      html += `<h4 class=\"font-semibold mb-1\">${line}</h4>`;
      continue;
    }

    // normal paragraph line
    html += `<p class=\"mb-1 text-sm leading-relaxed\">${line}</p>`;
  }

  if (inList) html += "</ul>";
  return html;
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm here to help you learn more about my professional profile. What would you like to know?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: text.trim(),
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botText = getBotResponse(text);

      // determine if this was a resume request so we can attach a download action
      const lower = text.toLowerCase();
      const actions: Array<{ label: string; url: string }> = [];
      if (lower.includes("resume") || lower.includes("cv")) {
        // Use the normalized resume path in public; update if you rename the file
        actions.push({ label: "Download Resume", url: "/resume.pdf" });
      }

      const botResponse: Message = {
        id: Date.now() + 1,
        text: renderMarkdownToHtml(botText),
        isBot: true,
        timestamp: new Date(),
        html: true,
        actions: actions.length ? actions : undefined,
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickReply = (reply: QuickReply) => {
    // Show the bot's response directly when a quick-reply is clicked
    // Use an explicit mapping from quick-reply label -> botResponses to avoid
    // accidental mismatches from free-text parsing.
    setIsTyping(true);

    setTimeout(() => {
      const map: Record<string, string | undefined> = {
        "About Me": botResponses.about,
        Skills: botResponses.skills,
        Education: botResponses.education,
        Projects: botResponses.projects,
        Contact: botResponses.contact,
        Resume: botResponses.resume,
      };

      const botText = map[reply.label] ?? getBotResponse(reply.query);

      // determine if this was a resume request so we can attach a download action
      const lower = reply.query.toLowerCase();
      const actions: Array<{ label: string; url: string }> = [];
      if (lower.includes("resume") || lower.includes("cv") || reply.label === "Resume") {
        // Use the normalized resume path in public; update if you rename the file
        actions.push({ label: "Download Resume", url: "/resume.pdf" });
      }

      const botResponse: Message = {
        id: Date.now(),
        text: renderMarkdownToHtml(botText),
        isBot: true,
        timestamp: new Date(),
        html: true,
        actions: actions.length ? actions : undefined,
      };

      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 300);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-linkedin text-primary-foreground rounded-full shadow-lg hover:bg-linkedin-hover transition-all duration-200 flex items-center justify-center animate-bounce-in hover:scale-105"
        aria-label="Open chat"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-50 w-[320px] sm:w-[350px] max-w-[calc(100vw-2rem)] h-[450px] sm:h-[500px] max-h-[calc(100vh-6rem)] bg-card rounded-lg shadow-2xl flex flex-col border border-border animate-scale-in">
          {/* Header */}
          <div className="bg-linkedin text-primary-foreground p-4 rounded-t-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">ConnectIn Assistant</h3>
                <p className="text-sm text-primary-foreground/80">Always here to help</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.isBot
                      ? "bg-chat-bot text-foreground rounded-tl-none"
                      : "bg-chat-user text-primary-foreground rounded-tr-none"
                  }`}
                >
                  {message.html ? (
                    <div
                      className="text-sm leading-relaxed markdown-message"
                      // safe-ish: our renderMarkdownToHtml escapes HTML before formatting
                      dangerouslySetInnerHTML={{ __html: message.text }}
                    />
                  ) : (
                    <p className="text-sm leading-relaxed">{message.text}</p>
                  )}

                  {/* actions (e.g., download) */}
                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message.actions.map((a) => (
                        <a
                          key={a.label}
                          href={a.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block px-3 py-1.5 text-xs font-medium bg-linkedin text-primary-foreground rounded-md hover:opacity-95"
                        >
                          {a.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-chat-bot text-foreground-muted p-3 rounded-lg rounded-tl-none">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-foreground-muted rounded-full animate-pulse-subtle" />
                    <span className="w-2 h-2 bg-foreground-muted rounded-full animate-pulse-subtle" style={{ animationDelay: "0.2s" }} />
                    <span className="w-2 h-2 bg-foreground-muted rounded-full animate-pulse-subtle" style={{ animationDelay: "0.4s" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply.label}
                  onClick={() => handleQuickReply(reply)}
                  className="px-3 py-1.5 text-xs font-medium bg-linkedin-light dark:bg-linkedin/20 text-linkedin rounded-full hover:bg-linkedin hover:text-primary-foreground transition-colors"
                >
                  {reply.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 bg-muted text-foreground rounded-full border border-border focus:outline-none focus:ring-2 focus:ring-linkedin text-sm"
              />
              <Button
                variant="linkedin"
                size="icon"
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
