import { Share2 } from "lucide-react";

interface ConnectInLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

export function ConnectInLogo({ size = "md", showText = true, className = "" }: ConnectInLogoProps) {
  const sizeClasses = {
    sm: {
      container: "w-8 h-8",
      icon: 16,
      text: "text-lg",
    },
    md: {
      container: "w-10 h-10",
      icon: 20,
      text: "text-xl",
    },
    lg: {
      container: "w-14 h-14 md:w-16 md:h-16",
      icon: 28,
      text: "text-3xl md:text-4xl",
    },
  };

  const config = sizeClasses[size];

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Blue circle with white share icon */}
      <div className={`${config.container} rounded-full bg-primary flex items-center justify-center shadow-md`}>
        <Share2 size={config.icon} className="text-primary-foreground" strokeWidth={2.5} />
      </div>
      
      {/* ConnectIn text */}
      {showText && (
        <div className="flex items-baseline">
          <span className={`${config.text} font-medium text-primary tracking-tight`}>
            Connect
          </span>
          <span className={`${config.text} font-bold text-linkedin-hover tracking-tight`}>
            In
          </span>
        </div>
      )}
    </div>
  );
}
