import { Canvas } from "@react-three/fiber";
import Scene from "./scene/Scene_medium";
import { useState, useEffect } from "react";
import RotatePhone from "./components/RotatePhone";

export default function Game() {
  const [mobileControls, setMobileControls] = useState({
    left: false,
    right: false,
    up: false,
    down: false,
  });
  return (
    <div
      style={{ position: "relative", width: "100vw", height: "100vh" }}
      className="container"
    >
      <RotatePhone />
      <Canvas
        style={{ position: "absolute", inset: 0 }}
        camera={{ position: [0, 3, 8], fov: 75 }}
      >
        <Scene
          mobileControls={mobileControls}
          setMobileControls={setMobileControls}
        />
      </Canvas>
    </div>
  );
}
