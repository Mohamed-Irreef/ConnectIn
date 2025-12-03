import { Linkedin, Github, Mail, MessageCircle, X, Twitter, Facebook, Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ConnectButtonsProps {
  links: {
    linkedin?: string;
    github?: string;
    whatsapp?: string;
    email?: string;
    twitter?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };
}

export function ConnectButtons({ links }: ConnectButtonsProps) {
  const [showMore, setShowMore] = useState(false);

  const socialLinks = [
    {
      name: "LinkedIn",
      url: links.linkedin || "#",
      icon: <Linkedin className="h-5 w-5" />,
    },
    {
      name: "GitHub",
      url: links.github || "#",
      icon: <Github className="h-5 w-5" />,
    },
    {
      name: "WhatsApp",
      url: links.whatsapp || "#",
      icon: <MessageCircle className="h-5 w-5" />,
    },
    {
      name: "Email",
      url: links.email ? `mailto:${links.email}` : "#",
      icon: <Mail className="h-5 w-5" />,
    },
    {
      name: "Twitter",
      url: links.twitter || "#",
      icon: <Twitter className="h-5 w-5" />,
    },
    {
      name: "Facebook",
      url: links.facebook || "#",
      icon: <Facebook className="h-5 w-5" />,
    },
    {
      name: "Instagram",
      url: links.instagram || "#",
      icon: <Instagram className="h-5 w-5" />,
    },
    {
      name: "YouTube",
      url: links.youtube || "#",
      icon: <Youtube className="h-5 w-5" />,
    },
  ];

  return (
    <section className="bg-card rounded-lg shadow-linkedin p-6 theme-transition animate-slide-up" style={{ animationDelay: "0.1s" }}>
      <h2 className="text-lg font-semibold text-foreground mb-4">Connect with me</h2>
      
      {!showMore ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {socialLinks.slice(0, 4).map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="linkedin"
                size="lg"
                className="w-full gap-2"
              >
                {link.icon}
                <span>{link.name}</span>
              </Button>
            </a>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {socialLinks.slice(4).map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="linkedin"
                size="lg"
                className="w-full gap-2"
              >
                {link.icon}
                <span>{link.name}</span>
              </Button>
            </a>
          ))}
        </div>
      )}
      
      {socialLinks.length > 4 && (
        <div className="mt-3 text-center">
          <button
            onClick={() => setShowMore(!showMore)}
            className="text-linkedin hover:text-linkedin-hover text-sm font-medium transition-colors"
          >
            {showMore ? "Show Less" : "More"}
          </button>
        </div>
      )}
    </section>
  );
}
