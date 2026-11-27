import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { KingPiece, KnightPiece, PawnPiece, ChessboardPlane } from './ChessGeometries';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const BentoSceneContent: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();
  const targetY = useRef(-0.35);

  React.useEffect(() => {
    if (reducedMotion) return;
    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      targetY.current = -0.35 + x * 0.15;
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [reducedMotion]);

  useFrame(() => {
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY.current, 0.05);
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.2, 0]} rotation={[0.42, -0.35, 0]}>
      <ambientLight color="#fdfbf7" intensity={0.9} />
      <directionalLight position={[4, 8, 5]} intensity={1.4} color="#fffcf2" castShadow />
      <directionalLight position={[-4, 4, -4]} intensity={0.4} color="#b59a69" />

      {/* Board */}
      <ChessboardPlane size={5.4} y={-0.05} />

      {/* Mid-game Zugzwang Tactical Arrangement: 4-5 pieces */}
      {/* Black King */}
      <KingPiece position={[0.2, 0, -1.1]} scale={0.62} color="black" rotation={[0, 0.4, 0]} />
      {/* White King */}
      <KingPiece position={[1.2, 0, 0.8]} scale={0.62} color="ivory" rotation={[0, -0.3, 0]} />
      {/* White Knight */}
      <KnightPiece position={[-1.2, 0, 0.4]} scale={0.56} color="ivory" rotation={[0, 0.9, 0]} />
      {/* Black Pawn */}
      <PawnPiece position={[0.2, 0, 0.2]} scale={0.52} color="black" />
      {/* White Pawn */}
      <PawnPiece position={[0.8, 0, 1.4]} scale={0.52} color="burgundy" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <shadowMaterial opacity={0.25} />
      </mesh>
    </group>
  );
};

export const BentoChessCanvas: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[220px] relative">
      <Canvas
        camera={{ position: [0, 5.2, 6.8], fov: 36 }}
        dpr={[1, 1.5]}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        <BentoSceneContent />
      </Canvas>
    </div>
  );
};

export default BentoChessCanvas;
