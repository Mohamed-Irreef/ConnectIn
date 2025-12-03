import { FileText, Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { createPortal } from "react-dom";

interface ResumeSectionProps {
  resumeUrl?: string;
  downloadUrl?: string;
}

export function ResumeSection({ resumeUrl, downloadUrl }: ResumeSectionProps) {
  const [showViewer, setShowViewer] = useState(false);

  // Default demo resume URL (Google Docs viewer compatible)
  const defaultResumeUrl = "https://www.africau.edu/images/default/sample.pdf";
  const actualResumeUrl = resumeUrl || defaultResumeUrl;
  const actualDownloadUrl = downloadUrl || actualResumeUrl;

  return (
    <section className="bg-card rounded-lg shadow-linkedin p-6 theme-transition animate-slide-up" style={{ animationDelay: "0.2s" }}>
      <h2 className="text-lg font-semibold text-foreground mb-4">Resume</h2>
      
      <div className="flex gap-3 justify-center">
        <Button
          variant="linkedin"
          size="lg"
          onClick={() => setShowViewer(true)}
          className="flex-1 gap-2"
        >
          <FileText className="h-5 w-5" />
          <span>View Resume</span>
        </Button>

        <a href={actualDownloadUrl} download target="_blank" rel="noopener noreferrer" className="flex-1">
          <Button variant="linkedin-outline" size="lg" className="w-full gap-2">
            <Download className="h-5 w-5" />
            <span>Download</span>
          </Button>
        </a>
      </div>

      {/* PDF Viewer Modal */}
      {showViewer && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-foreground/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-card rounded-lg shadow-2xl w-full max-w-4xl h-[80vh] m-4 flex flex-col animate-scale-in overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Resume</h3>
              <div className="flex items-center gap-2">
                <a
                  href={actualResumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-linkedin hover:underline"
                >
                  Open in new tab
                </a>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowViewer(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Viewer area: iframe constrained to available space, with overflow handled by iframe */}
            <div className="flex-1 p-0 flex items-center justify-center bg-background-card">
              <div className="w-full h-full">
                <iframe
                  src={actualResumeUrl}
                  className="w-full h-full border-0"
                  style={{ display: "block" }}
                  title="Resume Viewer"
                />
              </div>
            </div>
          </div>
        </div>,
        // render modal at document.body so it's not constrained by parent transforms/stacking contexts
        typeof document !== "undefined" ? document.body : document.createElement('div')
      )}
    </section>
  );
}
