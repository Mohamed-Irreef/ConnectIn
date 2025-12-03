import { ThemeToggle } from "./ThemeToggle";
import { ConnectInLogo } from "./ConnectInLogo";
import profilePhoto from "@/assets/profile.png";
import profileBanner from "@/assets/banner.png";

interface ProfileHeaderProps {
  name: string;
  title: string;
  summary: string;
  location?: string;
}

export function ProfileHeader({ name, title, summary, location }: ProfileHeaderProps) {
  return (
    <header className="bg-card rounded-lg shadow-linkedin overflow-hidden theme-transition animate-fade-in">
      {/* Top bar with logo and theme toggle - above banner */}
      <div className="flex items-center justify-between px-6 py-3 bg-card border-b border-border">
        <ConnectInLogo size="sm" />
        <ThemeToggle />
      </div>

      {/* Banner Image */}
      <div className="relative">
        <div className="h-40 sm:h-32 md:h-48 w-full overflow-hidden">
          <img
            src={profileBanner}
            alt="Profile banner"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Profile Photo - half in banner, half below */}
        <div className="absolute -bottom-14 sm:-bottom-16 md:-bottom-20 left-6 sm:left-4 md:left-6">
          <div className="relative">
            <img
              src={profilePhoto}
              alt="Profile photo"
              className="w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-card shadow-lg"
            />
            {/* Online indicator: position along the circular border (~45°) so it appears on the rounded edge */}
            <div className="absolute left-[85%] top-[85%] sm:left-[86%] sm:top-[86%] md:left-[87%] md:top-[82%] -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-4 md:h-4 bg-green-500 rounded-full border-2 border-card z-10" />
          </div>
        </div>
      </div>

      {/* Profile Info - with padding for overlapping photo */}
      <div className="pt-16 sm:pt-18 md:pt-22 pb-6 px-6 sm:px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-semibold text-foreground md:mt-6 mb-1">
              {name}
            </h1>
            <p className="text-base md:text-lg text-foreground-muted font-normal mb-2">
              {title}
            </p>
            {location && (
              <p className="text-sm text-foreground-muted mb-1">{location}</p>
            )}
          </div>
        </div>

        {/* About section */}
        <div className="mt-4 pt-4 border-t border-border">
          <h2 className="text-lg font-semibold text-foreground mb-2">About</h2>
          <p className="text-foreground-muted leading-relaxed">
            {summary}
          </p>
        </div>
      </div>
    </header>
  );
}
