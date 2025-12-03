import { useEffect, useState } from 'react';
import { Share2 } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [showIcon, setShowIcon] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showPulse, setShowPulse] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Animation sequence
    const iconTimer = setTimeout(() => setShowIcon(true), 100);
    const pulseTimer = setTimeout(() => setShowPulse(true), 500);
    const textTimer = setTimeout(() => setShowText(true), 600);
    const fadeTimer = setTimeout(() => setFadeOut(true), 2500);
    const completeTimer = setTimeout(() => onComplete(), 3000);

    return () => {
      clearTimeout(iconTimer);
      clearTimeout(pulseTimer);
      clearTimeout(textTimer);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-white via-white to-accent/30 dark:from-background dark:via-background dark:to-accent/10 transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/20 animate-float"
            style={{
              left: `${10 + (i * 8)}%`,
              top: `${20 + (i % 4) * 20}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${3 + (i % 3)}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="flex items-center gap-4">
        {/* Blue circle with white share icon */}
        <div
          className={`w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary flex items-center justify-center shadow-lg transition-all duration-500 ${
            showIcon ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          } ${showPulse && !fadeOut ? 'animate-pulse-glow' : ''}`}
        >
          <Share2 
            size={36} 
            className={`text-primary-foreground transition-all duration-300 ${
              showIcon ? 'scale-100' : 'scale-0'
            }`} 
            strokeWidth={2.5} 
          />
        </div>

        {/* ConnectIn Text */}
        <div
          className={`flex items-baseline transition-all duration-700 ease-out ${
            showText
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-8'
          }`}
        >
          <span className="text-3xl md:text-4xl lg:text-5xl font-medium text-primary tracking-tight">
            Connect
          </span>
          <span className="text-3xl md:text-4xl lg:text-5xl font-bold text-linkedin-hover tracking-tight">
            In
          </span>
        </div>
      </div>

      {/* Bottom tagline */}
      <div
        className={`absolute bottom-12 text-sm text-foreground-muted transition-all duration-500 delay-500 ${
          showText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        Your Professional Connection Hub
      </div>
    </div>
  );
};

export default SplashScreen;
