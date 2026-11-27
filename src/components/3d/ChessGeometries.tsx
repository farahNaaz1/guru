import React, { useMemo } from 'react';
import * as THREE from 'three';

interface PieceProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  color?: 'black' | 'ivory' | 'burgundy';
}

export const usePieceMaterials = () => {
  return useMemo(() => {
    // Polished Obsidian / Ebony with warm metallic specular response and distinct contours
    const blackMat = new THREE.MeshPhysicalMaterial({
      color: 0x48423d,
      roughness: 0.15,
      metalness: 0.42,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 1.0,
      sheen: 1.0,
      sheenColor: new THREE.Color(0xf5dfb5),
      sheenRoughness: 0.22,
    });

    // Sculptural Ivory with warm translucency
    const ivoryMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4eee2,
      roughness: 0.18,
      metalness: 0.05,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
      reflectivity: 0.85,
    });

    const burgundyMat = new THREE.MeshPhysicalMaterial({
      color: 0x702d36,
      roughness: 0.22,
      metalness: 0.2,
      clearcoat: 0.8,
    });

    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xc8aa72,
      roughness: 0.2,
      metalness: 0.92,
      clearcoat: 0.6,
      reflectivity: 1.0,
    });

    return { blackMat, ivoryMat, burgundyMat, goldMat };
  }, []);
};

// 1. Sculptural King Piece
export const KingPiece: React.FC<PieceProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  color = 'black',
}) => {
  const { blackMat, ivoryMat, burgundyMat, goldMat } = usePieceMaterials();
  const material = color === 'ivory' ? ivoryMat : color === 'burgundy' ? burgundyMat : blackMat;

  const { latheGeo, crossGeoV, crossGeoH, ringGeo } = useMemo(() => {
    const points: THREE.Vector2[] = [];
    points.push(new THREE.Vector2(0, 0));
    points.push(new THREE.Vector2(1.4, 0));
    points.push(new THREE.Vector2(1.4, 0.2));
    points.push(new THREE.Vector2(1.25, 0.45));
    points.push(new THREE.Vector2(1.2, 0.7));
    points.push(new THREE.Vector2(1.0, 0.95));
    points.push(new THREE.Vector2(0.85, 1.8));
    points.push(new THREE.Vector2(0.75, 2.7));
    points.push(new THREE.Vector2(0.7, 3.4));
    points.push(new THREE.Vector2(0.9, 3.6));
    points.push(new THREE.Vector2(0.95, 3.8));
    points.push(new THREE.Vector2(0.8, 3.95));
    points.push(new THREE.Vector2(0.75, 4.25));
    points.push(new THREE.Vector2(1.1, 4.65));
    points.push(new THREE.Vector2(1.05, 4.9));
    points.push(new THREE.Vector2(0.85, 5.1));
    points.push(new THREE.Vector2(0.4, 5.3));
    points.push(new THREE.Vector2(0, 5.38));

    const lathe = new THREE.LatheGeometry(points, 40);
    lathe.computeVertexNormals();

    const crossV = new THREE.BoxGeometry(0.18, 0.72, 0.18);
    const crossH = new THREE.BoxGeometry(0.52, 0.18, 0.18);

    const ring = new THREE.TorusGeometry(0.88, 0.055, 16, 36);
    ring.rotateX(Math.PI / 2);

    return { latheGeo: lathe, crossGeoV: crossV, crossGeoH: crossH, ringGeo: ring };
  }, []);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={latheGeo} material={material} castShadow receiveShadow />
      <mesh geometry={ringGeo} material={goldMat} position={[0, 3.75, 0]} />
      {/* Finial Cross */}
      <mesh geometry={crossGeoV} material={goldMat} position={[0, 5.75, 0]} castShadow />
      <mesh geometry={crossGeoH} material={goldMat} position={[0, 5.85, 0]} castShadow />
    </group>
  );
};

// 2. Sculptural Queen Piece
export const QueenPiece: React.FC<PieceProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  color = 'ivory',
}) => {
  const { blackMat, ivoryMat, burgundyMat, goldMat } = usePieceMaterials();
  const material = color === 'black' ? blackMat : color === 'burgundy' ? burgundyMat : ivoryMat;

  const { latheGeo, ballGeo, ringGeo } = useMemo(() => {
    const points: THREE.Vector2[] = [];
    points.push(new THREE.Vector2(0, 0));
    points.push(new THREE.Vector2(1.35, 0));
    points.push(new THREE.Vector2(1.35, 0.2));
    points.push(new THREE.Vector2(1.2, 0.4));
    points.push(new THREE.Vector2(1.15, 0.65));
    points.push(new THREE.Vector2(0.95, 0.9));
    points.push(new THREE.Vector2(0.8, 1.8));
    points.push(new THREE.Vector2(0.7, 2.7));
    points.push(new THREE.Vector2(0.65, 3.3));
    points.push(new THREE.Vector2(0.8, 3.5));
    points.push(new THREE.Vector2(0.85, 3.7));
    points.push(new THREE.Vector2(0.7, 3.85));
    points.push(new THREE.Vector2(0.75, 4.15));
    points.push(new THREE.Vector2(1.05, 4.55));
    points.push(new THREE.Vector2(0.9, 4.75));
    points.push(new THREE.Vector2(0.3, 4.88));
    points.push(new THREE.Vector2(0, 4.92));

    const lathe = new THREE.LatheGeometry(points, 40);
    lathe.computeVertexNormals();

    const ball = new THREE.SphereGeometry(0.24, 24, 24);
    const ring = new THREE.TorusGeometry(0.78, 0.05, 16, 36);
    ring.rotateX(Math.PI / 2);

    return { latheGeo: lathe, ballGeo: ball, ringGeo: ring };
  }, []);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={latheGeo} material={material} castShadow receiveShadow />
      <mesh geometry={ringGeo} material={goldMat} position={[0, 3.65, 0]} />
      <mesh geometry={ballGeo} material={goldMat} position={[0, 5.12, 0]} castShadow />
    </group>
  );
};

// 3. Sculptural Knight Piece
export const KnightPiece: React.FC<PieceProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  color = 'ivory',
}) => {
  const { blackMat, ivoryMat, burgundyMat } = usePieceMaterials();
  const material = color === 'black' ? blackMat : color === 'burgundy' ? burgundyMat : ivoryMat;

  const { baseGeo, headGeo } = useMemo(() => {
    const basePts: THREE.Vector2[] = [];
    basePts.push(new THREE.Vector2(0, 0));
    basePts.push(new THREE.Vector2(1.2, 0));
    basePts.push(new THREE.Vector2(1.2, 0.25));
    basePts.push(new THREE.Vector2(1.05, 0.5));
    basePts.push(new THREE.Vector2(0.95, 0.75));
    basePts.push(new THREE.Vector2(0.75, 1.0));
    basePts.push(new THREE.Vector2(0, 1.0));

    const base = new THREE.LatheGeometry(basePts, 32);
    base.computeVertexNormals();

    const shape = new THREE.Shape();
    shape.moveTo(0, 1.0);
    shape.lineTo(0.45, 1.0);
    shape.bezierCurveTo(0.85, 1.6, 0.9, 2.4, 0.7, 3.0);
    shape.lineTo(0.5, 3.4);
    shape.lineTo(0.25, 3.2);
    shape.lineTo(0.05, 3.35);
    shape.bezierCurveTo(-0.3, 3.15, -0.65, 2.75, -0.85, 2.35);
    shape.lineTo(-0.9, 2.05);
    shape.lineTo(-0.55, 1.85);
    shape.bezierCurveTo(-0.35, 1.65, -0.25, 1.3, -0.15, 1.0);
    shape.closePath();

    const extrudeSettings = {
      steps: 1,
      depth: 0.55,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.08,
      bevelSegments: 3,
    };

    const head = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    head.computeVertexNormals();
    head.center();

    return { baseGeo: base, headGeo: head };
  }, []);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={baseGeo} material={material} castShadow receiveShadow />
      <mesh geometry={headGeo} material={material} position={[0, 2.1, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow />
    </group>
  );
};

// 4. Supporting Pawn Piece
export const PawnPiece: React.FC<PieceProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  color = 'black',
}) => {
  const { blackMat, ivoryMat, burgundyMat, goldMat } = usePieceMaterials();
  const material = color === 'ivory' ? ivoryMat : color === 'burgundy' ? burgundyMat : blackMat;

  const { bodyGeo, headGeo, collarRingGeo } = useMemo(() => {
    const points: THREE.Vector2[] = [];
    points.push(new THREE.Vector2(0, 0));
    points.push(new THREE.Vector2(0.95, 0));
    points.push(new THREE.Vector2(0.95, 0.2));
    points.push(new THREE.Vector2(0.8, 0.4));
    points.push(new THREE.Vector2(0.65, 0.7));
    points.push(new THREE.Vector2(0.48, 1.2));
    points.push(new THREE.Vector2(0.4, 1.65));
    points.push(new THREE.Vector2(0.5, 1.8));
    points.push(new THREE.Vector2(0.46, 1.95));
    points.push(new THREE.Vector2(0.18, 2.05));
    points.push(new THREE.Vector2(0, 2.1));

    const body = new THREE.LatheGeometry(points, 28);
    body.computeVertexNormals();

    const head = new THREE.SphereGeometry(0.46, 20, 20);

    const collar = new THREE.TorusGeometry(0.48, 0.035, 12, 28);
    collar.rotateX(Math.PI / 2);

    return { bodyGeo: body, headGeo: head, collarRingGeo: collar };
  }, []);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={bodyGeo} material={material} castShadow receiveShadow />
      <mesh geometry={collarRingGeo} material={goldMat} position={[0, 1.95, 0]} />
      <mesh geometry={headGeo} material={material} position={[0, 2.4, 0]} castShadow />
    </group>
  );
};

// Subtle Inlaid Chessboard Plane
export const ChessboardPlane: React.FC<{ size?: number; y?: number }> = ({
  size = 8.0,
  y = -0.05,
}) => {
  const tileSize = size / 8;

  const { frameGeo, darkTileMat, lightTileMat, frameMat, goldTrimMat } = useMemo(() => {
    const frame = new THREE.BoxGeometry(size + 0.5, 0.2, size + 0.5);
    const darkTile = new THREE.MeshPhysicalMaterial({
      color: 0x3d3532,
      roughness: 0.22,
      clearcoat: 0.6,
      reflectivity: 0.8,
    });
    const lightTile = new THREE.MeshPhysicalMaterial({
      color: 0xf6f0e4,
      roughness: 0.18,
      clearcoat: 0.7,
      reflectivity: 0.85,
    });
    const frameM = new THREE.MeshPhysicalMaterial({ color: 0x24201e, roughness: 0.3 });
    const goldTrim = new THREE.MeshPhysicalMaterial({ color: 0xc8aa72, roughness: 0.25, metalness: 0.9 });

    return { frameGeo: frame, darkTileMat: darkTile, lightTileMat: lightTile, frameMat: frameM, goldTrimMat: goldTrim };
  }, [size]);

  return (
    <group position={[0, y, 0]} receiveShadow>
      {/* Frame */}
      <mesh geometry={frameGeo} material={frameMat} position={[0, -0.1, 0]} receiveShadow />
      {/* Thin Gold Border */}
      <mesh position={[0, 0.005, 0]}>
        <boxGeometry args={[size + 0.08, 0.015, size + 0.08]} />
        <primitive object={goldTrimMat} />
      </mesh>
      {/* Tiles */}
      {Array.from({ length: 8 }).map((_, r) =>
        Array.from({ length: 8 }).map((__, c) => {
          const isDark = (r + c) % 2 === 1;
          return (
            <mesh
              key={`${r}-${c}`}
              position={[(c - 3.5) * tileSize, 0.01, (r - 3.5) * tileSize]}
              receiveShadow
            >
              <boxGeometry args={[tileSize * 0.98, 0.03, tileSize * 0.98]} />
              <primitive object={isDark ? darkTileMat : lightTileMat} />
            </mesh>
          );
        })
      )}
    </group>
  );
};
