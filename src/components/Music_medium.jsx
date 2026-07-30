import { useEffect } from "react";

export default function Music({ gameOver }) {
  useEffect(() => {
    const music = new Audio("/game_music.mp3");

    music.loop = true;
    music.volume = 1;

    if (!gameOver) {
      music.play();
    }

    return () => {
      music.pause();
    };
  }, [gameOver]);

  return null;
}
