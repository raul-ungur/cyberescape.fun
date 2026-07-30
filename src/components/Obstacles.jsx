import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export default function Obstacles({ airplaneRef, setGameOver }) {
  const { scene } = useGLTF("/alien.glb");

  const obstaclesRef = useRef(
    Array.from({ length: 80 }, (_, i) => ({
      x: (Math.random() - 0.5) * 30,
      y: Math.random() * 30,
      z: -i * 15,
    })),
  );
  const SIZE = 40;

  useFrame(() => {
    if (!airplaneRef.current) return;

    const plane = airplaneRef.current;

    obstaclesRef.current.forEach((obs) => {
      // loop
      if (obs.z > plane.position.z + 10) {
        obs.z -= SIZE * 4;

        obs.x = (Math.random() - 0.5) * 30;
        obs.y = Math.random() * 30;
      }

      // collisioni
      const dx = plane.position.x - obs.x;
      const dy = plane.position.y - obs.y;
      const dz = plane.position.z - obs.z;

      if (Math.abs(dx) < 3 && Math.abs(dy) < 1 && Math.abs(dz) < 1) {
        setGameOver(true);
      }
    });

    // terreno
    if (plane.position.y < 0.1) {
      setGameOver(true);
    }
  });

  return (
    <>
      {obstaclesRef.current.map((obs, i) => (
        <primitive
          key={i}
          object={scene.clone()}
          position={[obs.x, obs.y, obs.z]}
          rotation={[0.4, Math.PI, 0]}
          scale={3}
        />
      ))}
    </>
  );
}
