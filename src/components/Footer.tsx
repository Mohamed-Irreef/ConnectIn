import { Linkedin, Github, Mail } from "lucide-react";
import { ConnectInLogo } from "./ConnectInLogo";

interface FooterProps {
  links: {
    linkedin?: string;
    github?: string;
    email?: string;
  };
}

export function Footer({ links }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card rounded-lg shadow-linkedin p-6 mt-6 theme-transition animate-slide-up" style={{ animationDelay: "0.3s" }}>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <ConnectInLogo size="sm" />

        <div className="flex items-center gap-4">
          {links.linkedin && (
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground-muted hover:text-linkedin transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          )}
          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground-muted hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
          )}
          {links.email && (
            <a
              href={`mailto:${links.email}`}
              className="text-foreground-muted hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          )}
        </div>

        <p className="text-sm text-foreground-muted">
          Powered by ConnectIn © {currentYear}
        </p>
      </div>
    </footer>
  );
}
