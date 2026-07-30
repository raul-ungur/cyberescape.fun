import { useFrame, useLoader } from "@react-three/fiber";
import { useRef } from "react";
import { TextureLoader } from "three";

export default function Sky({ airplaneRef, setGameOver }) {
  const refs = useRef([]);
  const texture = useLoader(TextureLoader, "/illusione.jpg");

  const SIZE = 100;

  useFrame(() => {
    if (!airplaneRef.current) return;

    const plane = airplaneRef.current;
    const planeZ = plane.position.z;

    refs.current.forEach((sky) => {
      if (!sky) return;

      // loop come il pavimento
      if (sky.position.z > planeZ + 50) {
        sky.position.z -= SIZE * 3;
      }
    });

    // collisione col cielo
    if (plane.position.y > 21.5) {
      setGameOver(true);
    }
  });

  return (
    <>
      {[0, -100, -200].map((z, i) => (
        <mesh
          key={i}
          ref={(el) => (refs.current[i] = el)}
          position={[0, 21.5, z]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          {/* 👇 PIÙ LARGO */}
          <planeGeometry args={[60, SIZE]} />

          <meshStandardMaterial map={texture} />
        </mesh>
      ))}
    </>
  );
}
