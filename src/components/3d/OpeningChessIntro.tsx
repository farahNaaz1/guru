import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { KingPiece, KnightPiece, PawnPiece, ChessboardPlane } from './ChessGeometries';
import { ArrowRight, Play, RotateCcw, Sparkles } from 'lucide-react';

interface OpeningSceneProps {
  replayKey: number;
}

const OpeningCinematicScene: React.FC<OpeningSceneProps> = ({ replayKey }) => {
  const groupRef = useRef<THREE.Group>(null);
  const knightRef = useRef<THREE.Group>(null);
  const pawnRef = useRef<THREE.Group>(null);
  const kingRef = useRef<THREE.Group>(null);
  const spotlightRef = useRef<THREE.SpotLight>(null);
  const shockwaveRef = useRef<THREE.Mesh>(null);

  const [hasImpacted, setHasImpacted] = useState(false);
  const timeRef = useRef(0);

  // Reset animation when replayKey changes
  useEffect(() => {
    timeRef.current = 0;
    setHasImpacted(false);
  }, [replayKey]);

  useFrame((state, delta) => {
    timeRef.current += delta;
    const t = timeRef.current;
    const camera = state.camera;

    // Camera movement: starts low and wide, dollies smoothly toward center
    if (t < 1.3) {
      // Approach phase
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.06);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 3.2, 0.05);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7.8, 0.05);
      camera.lookAt(0, 0.8, 0);
    } else if (t < 2.8) {
      // Impact phase: low dramatic cinematic angle
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, Math.sin(t * 0.8) * 0.5, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 2.5, 0.05);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6.2, 0.05);
      camera.lookAt(0, 1.2, 0);
    } else {
      // King reveal & lingering presentation: steady studio view with gentle float
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, Math.sin(t * 0.4) * 0.3, 0.03);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 2.8, 0.04);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6.8, 0.04);
      camera.lookAt(0, 1.3, 0);
    }

    // 1. Knight Leap & Strike (0.3s to 1.3s)
    if (knightRef.current) {
      if (t < 0.3) {
        knightRef.current.position.set(1.8, 0, 2.2);
        knightRef.current.rotation.y = -0.6;
        knightRef.current.rotation.x = 0;
      } else if (t >= 0.3 && t < 1.3) {
        const leapT = (t - 0.3) / 1.0;
        const arcY = Math.sin(leapT * Math.PI) * 2.2;
        knightRef.current.position.x = THREE.MathUtils.lerp(1.8, 0.2, leapT);
        knightRef.current.position.y = arcY;
        knightRef.current.position.z = THREE.MathUtils.lerp(2.2, 0.3, leapT);
        knightRef.current.rotation.x = Math.sin(leapT * Math.PI) * 0.35;
        knightRef.current.rotation.y = THREE.MathUtils.lerp(-0.6, -0.2, leapT);
      } else {
        knightRef.current.position.set(0.2, 0 + Math.sin(t * 1.5) * 0.03, 0.3);
        knightRef.current.rotation.x = 0;
        knightRef.current.rotation.y = -0.2 + Math.cos(t * 0.8) * 0.03;
      }
    }

    // Impact trigger at t = 1.3s
    if (t >= 1.25 && !hasImpacted) {
      setHasImpacted(true);
    }

    // Shockwave expansion on strike
    if (shockwaveRef.current) {
      if (t >= 1.25 && t < 2.4) {
        const shockT = (t - 1.25) / 1.15;
        const scale = THREE.MathUtils.lerp(0.2, 3.8, shockT);
        shockwaveRef.current.scale.set(scale, scale, scale);
        const mat = shockwaveRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = (1 - shockT) * 0.8;
      } else {
        const mat = shockwaveRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = 0;
      }
    }

    // 2. Black Pawn toppled on strike (t = 1.3s onwards)
    if (pawnRef.current) {
      if (t < 1.25) {
        pawnRef.current.position.set(0, 0, 0.2);
        pawnRef.current.rotation.set(0, 0, 0);
      } else if (t >= 1.25 && t < 2.5) {
        const fallT = Math.min((t - 1.25) / 0.8, 1);
        pawnRef.current.position.x = THREE.MathUtils.lerp(0, -1.8, fallT);
        pawnRef.current.position.z = THREE.MathUtils.lerp(0.2, -0.8, fallT);
        pawnRef.current.position.y = Math.sin(fallT * Math.PI) * 0.8;
        pawnRef.current.rotation.z = THREE.MathUtils.lerp(0, Math.PI / 2.2, fallT);
        pawnRef.current.rotation.y = fallT * 3;
      } else {
        // Laying fallen on the side
        pawnRef.current.position.set(-1.8, 0, -0.8);
        pawnRef.current.rotation.z = Math.PI / 2.2;
      }
    }

    // 3. Black King advances majestically (t = 1.6s to 3.2s)
    if (kingRef.current) {
      if (t < 1.6) {
        kingRef.current.position.set(-0.2, -4, -1.8);
      } else if (t >= 1.6 && t < 3.2) {
        const kingT = (t - 1.6) / 1.6;
        const ease = 1 - Math.pow(1 - kingT, 3);
        kingRef.current.position.y = THREE.MathUtils.lerp(-3.0, 0, ease);
        kingRef.current.position.z = THREE.MathUtils.lerp(-2.2, -0.6, ease);
        kingRef.current.rotation.y = THREE.MathUtils.lerp(1.2, 0.25, ease);
      } else {
        // Lingering breathing motion
        kingRef.current.position.set(-0.2, Math.sin((t * 2 * Math.PI) / 6) * 0.05, -0.6);
        kingRef.current.rotation.y = 0.25 + Math.sin(t * 0.8) * 0.04;
      }
    }

    // Spotlight focus
    if (spotlightRef.current) {
      if (t < 1.25) {
        spotlightRef.current.intensity = 2.5;
        spotlightRef.current.position.x = 2;
      } else {
        spotlightRef.current.intensity = THREE.MathUtils.lerp(spotlightRef.current.intensity, 4.0, 0.05);
        spotlightRef.current.position.x = THREE.MathUtils.lerp(spotlightRef.current.position.x, 0, 0.05);
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Enhanced Multi-Point Studio & Specular Rim Lighting Setup for Distinct Contrast */}
      <ambientLight color="#fff8ee" intensity={1.1} />

      {/* Main Overhead Spotlight on Center Stage */}
      <spotLight
        ref={spotlightRef}
        position={[0, 9.5, 4.5]}
        target-position={[0, 0, 0]}
        intensity={4.2}
        color="#fff6e5"
        angle={Math.PI / 4.0}
        penumbra={0.7}
        castShadow
      />

      {/* Golden Back Rim-Light - Crisp specular silhouette defining black piece contours */}
      <spotLight
        position={[0, 8.5, -6.5]}
        target-position={[0, 0.8, 0]}
        intensity={6.8}
        color="#fed7aa"
        angle={Math.PI / 3.5}
        penumbra={0.6}
      />

      {/* Front-Facing Specular Fill to illuminate black piece faces */}
      <directionalLight position={[0, 4.0, 7.0]} intensity={1.6} color="#ffffff" />

      {/* Cool Specular Key Light from Top-Right */}
      <directionalLight position={[6, 8, 6]} intensity={2.2} color="#ffffff" castShadow />

      {/* Warm Fill Light from Left to reveal black piece facets */}
      <directionalLight position={[-6, 4, 3]} intensity={1.8} color="#e2e8f0" />

      {/* Warm Ambient Under-glow from board base */}
      <pointLight position={[0, 0.2, 0]} intensity={1.8} color="#d4b278" />
      <pointLight position={[-4, 2, -2]} intensity={1.8} color="#702d36" />
      <pointLight position={[4, 2, -1]} intensity={1.6} color="#b59a69" />

      {/* Chessboard */}
      <ChessboardPlane size={8} y={-0.02} />

      {/* Shockwave Ring */}
      <mesh ref={shockwaveRef} position={[0, 0.05, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.5, 32]} />
        <meshBasicMaterial color="#b59a69" transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>

      {/* Striking Ivory Knight */}
      <group ref={knightRef} position={[1.8, 0, 2.2]}>
        <KnightPiece scale={0.8} color="ivory" />
      </group>

      {/* Defending Black Pawn */}
      <group ref={pawnRef} position={[0, 0, 0.2]}>
        <PawnPiece scale={0.75} color="black" />
      </group>

      {/* Emergent Black King */}
      <group ref={kingRef} position={[-0.2, -4, -1.8]}>
        <KingPiece scale={0.9} color="black" />
      </group>
    </group>
  );
};

interface OpeningChessIntroProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OpeningChessIntro: React.FC<OpeningChessIntroProps> = ({ isOpen, onClose }) => {
  const [phase, setPhase] = useState<'intro' | 'strike' | 'reveal'>('intro');
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    setPhase('intro');
    const timer1 = setTimeout(() => setPhase('strike'), 1200);
    const timer2 = setTimeout(() => setPhase('reveal'), 2400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [isOpen, replayKey]);

  const handleReplay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setReplayKey((prev) => prev + 1);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.8 } }}
        className="fixed inset-0 z-50 flex flex-col justify-between bg-gradient-to-b from-[#1e1c19] via-[#141312] to-[#0a0a09] text-[#FAF8F3] overflow-hidden select-none"
      >
        {/* Soft Radial Studio Backlight Glow behind chessboard to dramatically elevate black piece contrast */}
        <div className="absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] max-w-full h-[520px] bg-gradient-radial from-[#B59A69]/22 via-[#702D36]/12 to-transparent blur-3xl pointer-events-none rounded-full" />
        <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] max-w-full h-[320px] bg-[#FAF8F3]/8 blur-2xl pointer-events-none rounded-full" />

        {/* Subtle Background Chessboard Vignette Grid */}
        <div className="absolute inset-0 bg-chess-pattern opacity-15 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a09] via-transparent to-[#1e1c19]/80 pointer-events-none" />

        {/* Top Header Bar */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-6 md:px-10 pt-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B59A69] animate-pulse" />
            <span className="font-mono text-xs tracking-widest uppercase text-[#B59A69] font-medium">
              3D Chess Match · Madurai
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleReplay}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#FAF8F3]/20 bg-[#FAF8F3]/5 hover:bg-[#FAF8F3]/15 text-[11px] font-mono uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3] transition-all cursor-pointer"
              title="Replay 3D Move"
            >
              <RotateCcw size={12} className="text-[#B59A69]" />
              <span>Replay</span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#B59A69]/40 bg-[#FAF8F3]/5 hover:bg-[#B59A69] hover:text-[#121110] text-xs font-mono uppercase tracking-widest transition-all duration-300 shadow-lg cursor-pointer"
            >
              <span>Skip Intro</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* 3D WebGL Chess Canvas Arena */}
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 4.0, 9.5], fov: 42 }}
            dpr={[1, 1.5]}
            shadows
            gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
          >
            <OpeningCinematicScene replayKey={replayKey} />
          </Canvas>
        </div>

        {/* Lower Cinematic Overlay & Typography with High-Contrast Scrim Backdrop */}
        <div className="relative z-20 max-w-4xl w-full mx-auto px-6 pb-8 md:pb-12 flex flex-col items-center text-center">
          <motion.div
            key={`${phase}-${replayKey}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center bg-[#121110]/85 backdrop-blur-md px-8 py-6 rounded-3xl border border-[#B59A69]/30 shadow-2xl max-w-2xl w-full"
          >
            {phase === 'intro' && (
              <div className="flex flex-col items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#B59A69]">
                  White to Move · Move 1. Nc3
                </span>
                <p className="font-serif italic text-lg text-[#FAF8F3]">
                  Calculated aggression across the diagonal...
                </p>
              </div>
            )}

            {phase === 'strike' && (
              <div className="flex flex-col items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#FAF8F3] bg-[#702D36] px-3.5 py-1 rounded-full border border-[#B59A69]/50">
                  1... Nxd5 · Capture &amp; Inversion
                </span>
                <p className="font-serif italic text-xl md:text-2xl text-[#FAF8F3]">
                  &ldquo;Every move has a story. Every story has a strategy.&rdquo;
                </p>
              </div>
            )}

            {phase === 'reveal' && (
              <div className="flex flex-col items-center gap-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#B59A69] font-medium">
                  Author · Copywriter · Chess Coach
                </span>
                <h1 className="font-serif text-3xl md:text-5xl font-bold uppercase tracking-tight text-[#FAF8F3] drop-shadow-lg">
                  Guru Bakyesvara Pandiyan
                </h1>
                <p className="font-serif italic text-sm md:text-base text-[#FAF8F3]/90 max-w-md">
                  600 Seconds of Zugzwang &mdash; Ambition, resilience, and decisive choices.
                </p>

                {/* Primary Enter Action Button */}
                <button
                  onClick={onClose}
                  className="mt-3 px-8 py-3 rounded-full bg-gradient-to-r from-[#B59A69] via-[#CDB78C] to-[#B59A69] hover:from-[#CDB78C] hover:to-[#B59A69] text-[#121110] font-bold text-xs uppercase tracking-widest shadow-2xl flex items-center gap-2.5 transition-all hover:scale-105 active:scale-95 cursor-pointer ring-4 ring-[#B59A69]/30"
                >
                  <Play size={14} className="fill-current" />
                  <span>Enter Portfolio</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </motion.div>

          {/* Subtext Prompt */}
          <div className="mt-4 flex items-center gap-2 text-[11px] font-mono text-[#FAF8F3]/70 uppercase tracking-wider bg-[#121110]/70 px-4 py-1.5 rounded-full border border-[#FAF8F3]/10">
            <Sparkles size={12} className="text-[#B59A69]" />
            <span>Click &ldquo;Enter Portfolio&rdquo; or explore above</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default OpeningChessIntro;
