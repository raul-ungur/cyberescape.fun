import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import { useRef } from "react";

export default function Ground({ airplaneRef }) {
  const texture = useLoader(TextureLoader, "/illusione.jpg");
  const refs = useRef([]);

  const SIZE = 100;

  useFrame(() => {
    if (!airplaneRef.current) return;

    const planeZ = airplaneRef.current.position.z;

    refs.current.forEach((g) => {
      if (!g) return;

      // quando il pezzo è dietro → rimettilo davanti
      if (g.position.z > planeZ + 50) {
        g.position.z -= SIZE * 3;
      }
    });
  });

  return (
    <>
      {[0, -100, -200].map((z, i) => (
        <mesh
          key={i}
          ref={(el) => (refs.current[i] = el)}
          position={[0, 0, z]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[40, SIZE]} />
          <meshStandardMaterial map={texture} />
        </mesh>
      ))}
    </>
  );
}
