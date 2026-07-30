import { useThree, useFrame } from "@react-three/fiber";
import { Text, Html } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";

export default function CameraFollow({
  target,
  score,
  gameOver,
  setMobileControls,
}) {
  const { camera } = useThree();
  const textRef = useRef();
  const gameOverRef = useRef();
  const buttonRef = useRef();
  const popupRef = useRef();
  const controlRightRef = useRef();
  const controlLeftRef = useRef();
  const [isPortrait, setIsPortrait] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      setIsPortrait(window.innerHeight > window.innerWidth);

      setIsMobile(window.innerWidth <= 950);
    };

    checkDevice();

    window.addEventListener("resize", checkDevice);

    return () => {
      window.removeEventListener("resize", checkDevice);
    };
  }, []);

  useFrame(() => {
    if (!target.current) return;

    const pos = target.current.position;

    // camera segue aereo
    camera.position.x = pos.x;
    camera.position.y = pos.y + 0.7;
    camera.position.z = pos.z + 1.6;
    camera.lookAt(pos);

    // 👉 TESTO SEGUE LA CAMERA
    if (textRef.current) {
      textRef.current.position.copy(camera.position);
      textRef.current.position.z -= 3.5; // davanti alla camera
      textRef.current.position.y += 0.7; // un po' sopra
      textRef.current.position.x -= 3.5; // un po' a sinistra

      textRef.current.lookAt(camera.position); // sempre visibile
    }
    // ADS position
    if (popupRef.current) {
      popupRef.current.position.copy(camera.position);

      popupRef.current.position.z -= 3;
      popupRef.current.position.y -= 4;
      popupRef.current.position.x += 0;
    }
    // controls
    if (controlRightRef.current) {
      controlRightRef.current.position.copy(camera.position);

      controlRightRef.current.position.z -= 3;
      controlRightRef.current.position.y -= 2;
      controlRightRef.current.position.x += 4;
    }
    if (controlLeftRef.current) {
      controlLeftRef.current.position.copy(camera.position);

      controlLeftRef.current.position.z -= 3;
      controlLeftRef.current.position.y -= 2;
      controlLeftRef.current.position.x -= 4;
    }
  });

  return (
    <>
      {gameOver && (
        <Html
          position={[
            camera.position.x,
            camera.position.y - 0.7,
            camera.position.z - 3,
          ]}
          center
        >
          <div
            id="game_over"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(0, 0, 0, 0.89)",
              padding: isMobile ? "30px" : "60px",
              borderRadius: "20px",
              width: isMobile ? "250px" : "300px",
              marginTop: isMobile ? "-30px" : "0px",
            }}
          >
            <h1
              style={{
                color: "red",
                marginBottom: "20px",
                fontSize: isMobile ? "36px" : "48px",
                marginTop: isMobile ? "-20px" : "0px",
              }}
            >
              GAME OVER
            </h1>
            <p
              style={{
                color: "white",
                fontSize: isMobile ? "18px" : "24px",
                margin: "-5px",
              }}
            >
              Make a screenshot and share it with your friends!
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: isMobile ? "" : "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <p style={{ color: "white", fontSize: "24px" }}>Score: {score}</p>
              <p
                style={{
                  color: "white",
                  fontSize: "24px",
                  marginBottom: "15px",
                  marginTop: isMobile ? "15px" : "-15px",
                  marginLeft: isMobile ? "20px" : "0px",
                }}
              >
                Mode: Medium
              </p>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: isMobile ? "" : "column",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: isMobile ? "-17px" : "0px",
              }}
            >
              <button
                onClick={() => (window.location.href = "/game_medium")}
                style={{
                  padding: "12px 20px",
                  fontSize: isMobile ? "18px" : "20px",
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Try Again
              </button>
              <button
                onClick={() => (window.location.href = "/")}
                style={{
                  padding: "12px 20px",
                  fontSize: isMobile ? "15px" : "20px",
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                  marginTop: isMobile ? "-10px" : "20px",
                  marginBottom: "-15px",
                  marginLeft: isMobile ? "20px" : "0px",
                }}
              >
                HOME
              </button>
            </div>
          </div>
        </Html>
      )}

      <group ref={textRef}>
        <Html center>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(0, 0, 0, 0)",
              padding: "0px",
              borderRadius: "20px",
              width: "300px",
            }}
          >
            <h1
              style={{
                color: "white",
                marginBottom: "0px",
                fontSize: "60px",
              }}
            >
              Score: {score}
            </h1>
          </div>
        </Html>
      </group>
      <group ref={popupRef}>
        <Html center>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(0, 0, 0, 0.64)",
              padding: isMobile ? "40px" : "50px",
              borderRadius: "20px",
              width: isMobile ? "250px" : "300px",
              marginTop: isMobile ? "-20px" : "0px",
            }}
          >
            <h1
              style={{
                color: "white",
                marginBottom: "0px",
                fontSize: "24px",
              }}
            >
              ADS - Buy our game!
            </h1>
          </div>
        </Html>
      </group>
      {isMobile && !isPortrait && (
        <group ref={controlRightRef}>
          <Html center>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(255, 255, 255, 0)",
                padding: "50px",
                borderRadius: "20px",
                width: "50px",
              }}
            >
              <div
                onTouchStart={() =>
                  setMobileControls((prev) => ({ ...prev, up: true }))
                }
                onTouchEnd={() =>
                  setMobileControls((prev) => ({ ...prev, up: false }))
                }
                style={{
                  width: "100px",
                  height: "90px",
                  background: "rgba(78, 78, 78, 0.66)",
                  clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                }}
              />
              <div
                onTouchStart={() =>
                  setMobileControls((prev) => ({ ...prev, down: true }))
                }
                onTouchEnd={() =>
                  setMobileControls((prev) => ({ ...prev, down: false }))
                }
                style={{
                  width: "100px",
                  height: "90px",
                  background: "rgba(78, 78, 78, 0.66)",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  marginTop: "20px",
                }}
              />
            </div>
          </Html>
        </group>
      )}
      {isMobile && !isPortrait && (
        <group ref={controlLeftRef}>
          <Html center>
            <div
              style={{
                display: "flex",

                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(255, 255, 255, 0)",
                padding: "50px",
                borderRadius: "20px",
                width: "250px",
                height: "200px",
              }}
            >
              <div
                onTouchStart={() =>
                  setMobileControls((prev) => ({ ...prev, left: true }))
                }
                onTouchEnd={() =>
                  setMobileControls((prev) => ({ ...prev, left: false }))
                }
                style={{
                  width: "100px",
                  height: "100px",
                  background: "rgba(78, 78, 78, 0.66)",
                  clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
                  marginTop: "10px",
                  marginRight: "20px",
                }}
              />
              <div
                onTouchStart={() =>
                  setMobileControls((prev) => ({ ...prev, right: true }))
                }
                onTouchEnd={() =>
                  setMobileControls((prev) => ({ ...prev, right: false }))
                }
                style={{
                  width: "100px",
                  height: "100px",
                  background: "rgba(78, 78, 78, 0.66)",
                  clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                  marginTop: "10px",
                }}
              />
            </div>
          </Html>
        </group>
      )}
    </>
  );
}
