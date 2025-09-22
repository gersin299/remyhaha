import { useEffect } from "react";

export default function RedirectPage() {
  const REDIRECT_URL = "https://guns.lol/remyistg";
  const REDIRECT_DELAY = 3000; // 3 seconds

  useEffect(() => {
    const redirectTimeout = setTimeout(() => {
      window.location.href = REDIRECT_URL;
    }, REDIRECT_DELAY);

    return () => {
      clearTimeout(redirectTimeout);
    };
  }, []);

  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 
          className="text-2xl" 
          data-testid="redirect-message"
        >
          Redirecting...
        </h1>
      </div>
    </div>
  );
}
