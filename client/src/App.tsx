
import { useEffect } from "react";
import "./index.css";

function App() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = "https://guns.lol/remyistg";
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{
      margin: 0,
      padding: 0,
      backgroundColor: 'black',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>
          Redirecting...
        </h1>
      </div>
    </div>
  );
}

export default App;
