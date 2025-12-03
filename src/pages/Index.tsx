import { useState } from "react";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ConnectButtons } from "@/components/ConnectButtons";
import { ResumeSection } from "@/components/ResumeSection";
import { ChatBot } from "@/components/ChatBot";
import { Footer } from "@/components/Footer";
import SplashScreen from "@/components/SplashScreen";

// Profile Configuration - Edit these values to customize your profile
const profileData = {
  name: "Mohamed Irreef S",
  title: "Student | Full-Stack Developer",
  location: "Chennai, India.",
  summary:
    "MERN Stack Developer passionate about building scalable, user-friendly web apps. Hackathon winner with experience in inventory and event management systems. Always learning and creating impactful solutions.",
  links: {
    linkedin: "https://linkedin.com/in/",
    github: "https://github.com/",
    whatsapp: "https://wa.me/919361757753",
    email: "mdirreef@gmail.com",
    twitter: "https://twitter.com/",
    facebook: "https://www.facebook.com/profile.php?id=61577158546081",
    instagram: "https://www.instagram.com/scratch_2_deploy?igsh=c2J2N3JybjFpdmFz",
    youtube: "https://www.youtube.com/",
  },
};

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      
      <main className={`min-h-screen bg-background py-8 px-4 sm:px-6 md:px-8 theme-transition transition-opacity duration-500 ${showSplash ? 'opacity-0' : 'opacity-100'}`}>
        <div className="max-w-4xl mx-auto space-y-6">
          <ProfileHeader
            name={profileData.name}
            title={profileData.title}
            location={profileData.location}
            summary={profileData.summary}
          />

          <ConnectButtons links={profileData.links} />

          {/* normalized resume filename: please ensure `public/resume.pdf` exists */}
          <ResumeSection resumeUrl="/resume.pdf" downloadUrl="/resume.pdf" />

          <Footer links={profileData.links} />
        </div>

        <ChatBot />
      </main>
    </>
  );
};

export default Index;
