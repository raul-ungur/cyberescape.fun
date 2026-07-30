import { useFrame, useLoader } from "@react-three/fiber";
import { useRef } from "react";
import { TextureLoader } from "three";

export default function Walls({ airplaneRef, setGameOver }) {
  const leftRefs = useRef([]);
  const rightRefs = useRef([]);
  const wall = useLoader(TextureLoader, "/illusione.jpg");
  const wall2 = useLoader(TextureLoader, "/illusione.jpg");

  const SIZE = 100;

  useFrame(() => {
    if (!airplaneRef.current) return;

    const plane = airplaneRef.current;
    const planeZ = plane.position.z;

    // LOOP PARETI
    [...leftRefs.current, ...rightRefs.current].forEach((wall) => {
      if (!wall) return;

      // rigenera davanti
      if (wall.position.z > planeZ + 50) {
        wall.position.z -= SIZE * 3;
      }
    });

    // COLLISIONI
    if (plane.position.x < -15.5) {
      setGameOver(true);
    }

    if (plane.position.x > 15.5) {
      setGameOver(true);
    }
  });

  return (
    <>
      {/* SINISTRA */}
      {[0, -100, -200].map((z, i) => (
        <mesh
          key={"left" + i}
          ref={(el) => (leftRefs.current[i] = el)}
          position={[-18, 10, z]}
        >
          <boxGeometry args={[1, 30, SIZE]} />
          <meshStandardMaterial map={wall} />
        </mesh>
      ))}

      {/* DESTRA */}
      {[0, -100, -200].map((z, i) => (
        <mesh
          key={"right" + i}
          ref={(el) => (rightRefs.current[i] = el)}
          position={[18, 10, z]}
        >
          <boxGeometry args={[1, 30, SIZE]} />
          <meshStandardMaterial map={wall2} />
        </mesh>
      ))}
    </>
  );
}
