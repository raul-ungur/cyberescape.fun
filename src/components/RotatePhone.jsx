import { useEffect, useState } from "react";

export default function RotatePhone() {
  const [isPortrait, setIsPortrait] = useState(
    window.innerHeight > window.innerWidth,
  );

  useEffect(() => {
    const checkOrientation = () => {
      setIsPortrait(window.innerHeight > window.innerWidth);
    };

    window.addEventListener("resize", checkOrientation);

    return () => {
      window.removeEventListener("resize", checkOrientation);
    };
  }, []);

  if (!isPortrait || window.innerWidth > 900) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.96)",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontSize: "28px",
        zIndex: 999999,
        textAlign: "center",
        padding: "20px",
      }}
    >
      <div style={{ fontSize: "80px", marginBottom: "20px" }}>
        <img src="/rotatephone.webp" alt="Phone Icon" />
      </div>
      Rotate your phone to landscape mode to play the game
    </div>
  );
}
