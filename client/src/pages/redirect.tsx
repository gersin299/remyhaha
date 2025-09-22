import { useEffect, useState } from "react";

export default function RedirectPage() {
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState("Preparing redirect...");
  const [showFallback, setShowFallback] = useState(false);

  const REDIRECT_URL = "https://guns.lol/remyistg";
  const REDIRECT_DELAY = 4000; // 4 seconds
  const FALLBACK_DELAY = 8000; // 8 seconds

  const statusMessages = [
    "Preparing redirect...",
    "Establishing connection...",
    "Verifying destination...",
    "Redirecting now..."
  ];

  useEffect(() => {
    // Update progress bar
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 2;
        
        // Update status message based on progress
        if (newProgress >= 25 && newProgress < 50) {
          setStatusMessage(statusMessages[1]);
        } else if (newProgress >= 50 && newProgress < 75) {
          setStatusMessage(statusMessages[2]);
        } else if (newProgress >= 75) {
          setStatusMessage(statusMessages[3]);
        }
        
        if (newProgress >= 100) {
          clearInterval(progressInterval);
        }
        
        return Math.min(newProgress, 100);
      });
    }, 80);

    // Perform redirect
    const redirectTimeout = setTimeout(() => {
      try {
        window.location.href = REDIRECT_URL;
      } catch (error) {
        console.error("Redirect failed:", error);
        setShowFallback(true);
        setStatusMessage("Please click the link below to continue");
      }
    }, REDIRECT_DELAY);

    // Show fallback link
    const fallbackTimeout = setTimeout(() => {
      setShowFallback(true);
    }, FALLBACK_DELAY);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(redirectTimeout);
      clearTimeout(fallbackTimeout);
    };
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto animate-fade-in">
        <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
          {/* Loading Icon Container */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              {/* Outer Ring */}
              <div className="w-16 h-16 border-4 border-muted rounded-full animate-spin-slow">
                <div className="w-4 h-4 bg-primary rounded-full absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
              </div>
              {/* Inner Pulse */}
              <div className="absolute inset-2 bg-primary/20 rounded-full animate-pulse-slow"></div>
            </div>
          </div>

          {/* Main Message */}
          <div className="text-center mb-6">
            <h1 
              className="text-xl font-semibold text-foreground mb-2" 
              data-testid="redirect-message"
            >
              Redirecting to preferred website...
            </h1>
            <p className="text-sm text-muted-foreground">
              Please wait while we redirect you
            </p>
          </div>

          {/* Loading Progress Indicator */}
          <div className="mb-6">
            <div className="bg-muted rounded-full h-2 overflow-hidden">
              <div 
                className="bg-primary h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
                data-testid="progress-bar"
              ></div>
            </div>
          </div>

          {/* Animated Loading Dots */}
          <div className="flex justify-center space-x-1 loading-dots">
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce-dots"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce-dots"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce-dots"></div>
          </div>

          {/* Status Text */}
          <div className="text-center mt-6">
            <p 
              className="text-xs text-muted-foreground" 
              data-testid="status-text"
            >
              {statusMessage}
            </p>
          </div>

          {/* Fallback Link */}
          <div 
            className={`text-center mt-4 transition-opacity duration-500 ${
              showFallback ? "opacity-100" : "opacity-0"
            }`}
          >
            <p className="text-xs text-muted-foreground mb-2">Taking too long?</p>
            <a 
              href={REDIRECT_URL}
              className="text-primary hover:text-primary/80 text-sm font-medium underline underline-offset-4 transition-colors"
              data-testid="fallback-link"
            >
              Click here to continue
            </a>
          </div>
        </div>

        {/* Footer Information */}
        <div className="text-center mt-6">
          <p className="text-xs text-muted-foreground">
            Secure redirect in progress
          </p>
        </div>
      </div>
    </div>
  );
}
