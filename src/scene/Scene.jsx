import { useRef, useState, useEffect } from "react";
import { Text } from "@react-three/drei";
import Lights from "./Lights";
import Airplane from "../components/Airplane";
import Ground from "../components/Ground";
import CameraFollow from "./CameraFollow.jsx";
import Obstacles from "../components/Obstacles";
import Walls from "../components/Walls";
import Sky from "../components/Sky";
import Music from "../components/Music";

export default function Scene({ mobileControls, setMobileControls }) {
  const airplaneRef = useRef();

  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // SCORE
  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setScore((s) => s + 2);
    }, 1000);

    return () => clearInterval(interval);
  }, [gameOver]);

  // GAME OVER SOUND
  useEffect(() => {
    if (gameOver) {
      const crash = new Audio("/game_over.wav");
      crash.volume = 1;
      crash.play();
    }
  }, [gameOver]);

  return (
    <>
      <Lights />
      <Airplane
        ref={airplaneRef}
        gameOver={gameOver}
        mobileControls={mobileControls}
      />
      <CameraFollow
        target={airplaneRef}
        score={score}
        gameOver={gameOver}
        setMobileControls={setMobileControls}
      />
      <Ground airplaneRef={airplaneRef} />
      <Obstacles airplaneRef={airplaneRef} setGameOver={setGameOver} />
      <Walls airplaneRef={airplaneRef} setGameOver={setGameOver} />
      <Sky airplaneRef={airplaneRef} setGameOver={setGameOver} />
      <Music gameOver={gameOver} />
    </>
  );
}
