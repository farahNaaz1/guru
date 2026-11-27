import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import { KingPiece, QueenPiece, KnightPiece, PawnPiece, ChessboardPlane } from './ChessGeometries';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useIsMobile } from '../../hooks/useIsMobile';

interface SceneProps {
  animKey: number;
  onAnimationComplete?: () => void;
}

const HeroSceneContent: React.FC<SceneProps> = ({ animKey, onAnimationComplete }) => {
  const groupRef = useRef<THREE.Group>(null);
  const kingRef = useRef<THREE.Group>(null);
  const queenRef = useRef<THREE.Group>(null);
  const knightRef = useRef<THREE.Group>(null);
  const pawnRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);

  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  // Pointer parallax target
  const targetX = useRef(0);
  const targetY = useRef(0);

  // Opening animation progress (0 -> 1)
  const animTimeRef = useRef(0);
  const [isOpeningDone, setIsOpeningDone] = useState(false);

  // Reset animation when animKey changes
  useEffect(() => {
    animTimeRef.current = 0;
    setIsOpeningDone(false);
  }, [animKey]);

  // Track pointer for smooth parallax
  useEffect(() => {
    if (reducedMotion || isMobile) return;

    const handlePointerMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      targetX.current = x * 0.12;
      targetY.current = y * 0.09;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('mousemove', handlePointerMove);
  }, [reducedMotion, isMobile]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Opening Sequence (Duration: ~2.4 seconds)
    if (!reducedMotion && animTimeRef.current < 2.5) {
      animTimeRef.current += delta;
      const progress = Math.min(animTimeRef.current / 2.2, 1);
      
      // Easing functions
      const easeOutBack = (x: number): number => {
        const c1 = 1.70158;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
      };

      const easeOutCubic = (x: number): number => 1 - Math.pow(1 - x, 3);

      // Key light ramps up
      if (keyLightRef.current) {
        keyLightRef.current.intensity = THREE.MathUtils.lerp(0.2, 1.5, easeOutCubic(progress));
      }

      // Stage rotational sweep
      if (groupRef.current) {
        const sweepProgress = easeOutCubic(Math.min(progress * 1.2, 1));
        groupRef.current.rotation.y = THREE.MathUtils.lerp(-0.7, -0.2, sweepProgress);
        groupRef.current.position.y = THREE.MathUtils.lerp(-2.8, -1.8, sweepProgress);
      }

      // 1. Black King descends dramatically from heavens onto key square
      if (kingRef.current) {
        const kingProg = Math.min(progress / 0.85, 1);
        const yPos = THREE.MathUtils.lerp(6.0, 0.0, easeOutBack(kingProg));
        kingRef.current.position.y = Math.max(0, yPos);
        kingRef.current.rotation.y = THREE.MathUtils.lerp(1.2, 0.35, kingProg);
      }

      // 2. Ivory Queen glides into counter-position (starts at 0.3s)
      if (queenRef.current) {
        const queenProg = Math.min(Math.max((progress - 0.25) / 0.7, 0), 1);
        const yPos = THREE.MathUtils.lerp(4.5, 0.0, easeOutBack(queenProg));
        queenRef.current.position.y = Math.max(0, yPos);
        queenRef.current.position.x = THREE.MathUtils.lerp(3.2, 1.9, easeOutCubic(queenProg));
      }

      // 3. Knight leaps into diagonal flank (starts at 0.5s)
      if (knightRef.current) {
        const knightProg = Math.min(Math.max((progress - 0.45) / 0.55, 0), 1);
        const yPos = THREE.MathUtils.lerp(3.8, 0.0, easeOutBack(knightProg));
        knightRef.current.position.y = Math.max(0, yPos);
        knightRef.current.position.x = THREE.MathUtils.lerp(-3.4, -2.1, easeOutCubic(knightProg));
      }

      // 4. Pawn advances forward in opening gambit (starts at 0.7s)
      if (pawnRef.current) {
        const pawnProg = Math.min(Math.max((progress - 0.65) / 0.35, 0), 1);
        pawnRef.current.position.z = THREE.MathUtils.lerp(0.4, 1.8, easeOutCubic(pawnProg));
        pawnRef.current.position.y = 0;
      }

      if (progress >= 1 && !isOpeningDone) {
        setIsOpeningDone(true);
        if (onAnimationComplete) onAnimationComplete();
      }
    } else {
      // Post-opening: smooth mouse parallax with lerp
      if (groupRef.current && !reducedMotion && !isMobile) {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX.current - 0.2, 0.06);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY.current + 0.12, 0.06);
      }

      // Post-opening: gentle harmonic floating motion
      if (!reducedMotion) {
        if (kingRef.current) {
          kingRef.current.position.y = 0.0 + Math.sin((t * 2 * Math.PI) / 6) * 0.08;
          kingRef.current.rotation.y = 0.35 + Math.sin(t * 0.8) * 0.04;
        }
        if (queenRef.current) {
          queenRef.current.position.y = 0.0 + Math.cos((t * 2 * Math.PI) / 5) * 0.06;
        }
        if (knightRef.current) {
          knightRef.current.position.y = 0.0 + Math.sin(t * 1.2 + 1) * 0.05;
        }
        if (pawnRef.current) {
          pawnRef.current.position.y = 0.0 + Math.cos(t * 1.1) * 0.04;
        }
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.8, 0]} rotation={[0.12, -0.2, 0]}>
      {/* Studio Lighting */}
      <ambientLight color="#f5ede1" intensity={0.8} />
      <directionalLight
        ref={keyLightRef}
        position={[6, 9, 7]}
        intensity={1.5}
        color="#fff5e6"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
      />
      <spotLight position={[-4, 8, -6]} intensity={2.0} color="#d9b375" angle={Math.PI / 4} penumbra={0.6} />
      <directionalLight position={[-5, 3, 5]} intensity={0.5} color="#cfd5e0" />

      {/* Chessboard Base */}
      <ChessboardPlane size={7.2} y={-0.05} />

      {/* Hero: Large Sculptural Black King */}
      <group ref={kingRef} position={[-0.2, 0, 0.6]}>
        <KingPiece scale={0.85} color="black" rotation={[0, 0.35, 0]} />
      </group>

      {/* Contrasting Ivory Queen (Front-Right) */}
      <group ref={queenRef} position={[1.9, 0, -0.6]}>
        <QueenPiece scale={0.78} color="ivory" rotation={[0, -0.4, 0]} />
      </group>

      {/* Additional pieces (non-mobile) */}
      {!isMobile && (
        <>
          <group ref={knightRef} position={[-2.1, 0, -0.5]}>
            <KnightPiece scale={0.72} color="ivory" rotation={[0, 0.8, 0]} />
          </group>

          <group ref={pawnRef} position={[0.8, 0, 1.8]}>
            <PawnPiece scale={0.65} color="burgundy" rotation={[0, -0.2, 0]} />
          </group>

          {/* Floating distant pawn for depth */}
          <group position={[-2.8, 3.2, -3.2]} rotation={[0.3, 0.6, -0.2]}>
            <PawnPiece scale={0.38} color="black" />
          </group>
        </>
      )}

      {/* Soft Shadow Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <shadowMaterial opacity={0.3} />
      </mesh>
    </group>
  );
};

export const HeroChessCanvas: React.FC = () => {
  const [animKey, setAnimKey] = useState(0);
  const [isOpeningRunning, setIsOpeningRunning] = useState(true);

  const handleReplayOpening = () => {
    setIsOpeningRunning(true);
    setAnimKey((prev) => prev + 1);
  };

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing group">
      <Canvas
        camera={{ position: [0, 2.8, 9.8], fov: 38 }}
        dpr={[1, 1.5]}
        shadows
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
      >
        <HeroSceneContent
          animKey={animKey}
          onAnimationComplete={() => setIsOpeningRunning(false)}
        />
      </Canvas>

      {/* Interactive Replay Opening Move Control Overlay */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
        <button
          onClick={handleReplayOpening}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161514]/80 backdrop-blur-md text-[#FAF8F3] hover:text-[#B59A69] border border-[#B59A69]/30 hover:border-[#B59A69] text-[11px] font-mono tracking-wider transition-all shadow-md active:scale-95 cursor-pointer"
          title="Replay 3D Chess Opening Sequence"
          aria-label="Replay 3D Chess Opening Sequence"
        >
          {isOpeningRunning ? (
            <>
              <span className="w-2 h-2 rounded-full bg-[#B59A69] animate-ping" />
              <span>Opening Move...</span>
            </>
          ) : (
            <>
              <RotateCcw size={12} className="text-[#B59A69]" />
              <span>Replay Opening</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default HeroChessCanvas;
