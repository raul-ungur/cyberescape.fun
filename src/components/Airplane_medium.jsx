import { forwardRef, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import useControls from "../hooks/useControls";

const Airplane = forwardRef(({ gameOver, mobileControls }, ref) => {
  const localRef = useRef();
  const { scene } = useGLTF("/racing_spacecraft.glb");
  const keys = useControls();

  useFrame(() => {
    const obj = ref?.current || localRef.current;
    if (!obj) return;
    if (gameOver) return;

    let targetZ = 0; // roll
    let targetX = 0; // pitch

    if (keys["ArrowRight"] || mobileControls.right) {
      obj.position.x += 0.5;
      targetZ = -1;
    } else if (keys["ArrowLeft"] || mobileControls.left) {
      obj.position.x -= 0.5;
      targetZ = 1;
    }

    if (keys["ArrowDown"] || mobileControls.down) {
      obj.position.y += 0.5;
      targetX = -0.3;
    } else if (keys["ArrowUp"] || mobileControls.up) {
      obj.position.y -= 0.5;
      targetX = 0.3;
    }

    // 👇 QUI metti le tue righe (sostituiscono i set diretti)
    obj.rotation.x += (-targetX - obj.rotation.x) * 0.1;
    obj.rotation.z += (targetZ - obj.rotation.z) * 0.1;
    // avanti automatico
    ref.current.position.z -= 1.8;
  });

  return (
    <primitive
      ref={ref || localRef}
      object={scene}
      scale={0.17}
      position={[0, 6, 3]}
    />
  );
});

export default Airplane;
