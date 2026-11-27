/**
 * 3D Chess Visualization for Guru Bakyesvara Pandiyan Portfolio
 * Concept: CHESS × LITERATURE × PSYCHOLOGY
 * Sculptural Black King with Ivory Queen & Knight counter-composition
 * Uses Three.js with MeshPhysicalMaterial, studio lighting, and smooth parallax.
 */

(function () {
  'use strict';

  // Check if reduced motion is preferred
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Initialize Hero 3D Chess Scene
  function initHeroChess() {
    const container = document.getElementById('hero-chess-canvas-container');
    if (!container || typeof THREE === 'undefined') return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 550;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 2.8, 9.8);
    camera.lookAt(0, 0.6, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Materials
    // Sculptural Obsidian / Ebony Black King Material
    const blackKingMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1e1c1a,
      roughness: 0.22,
      metalness: 0.18,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
      reflectivity: 0.7
    });

    // Antique Gold Accent Material
    const goldMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xbfa36f,
      roughness: 0.28,
      metalness: 0.85,
      clearcoat: 0.4
    });

    // Contrasting Ivory Queen Material
    const ivoryMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf5f2ea,
      roughness: 0.24,
      metalness: 0.08,
      clearcoat: 0.5,
      clearcoatRoughness: 0.2
    });

    // Subtle Pawn / Secondary Piece Material (Warm Bronze/Burnt Umber)
    const deepBurgundyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x5a232b,
      roughness: 0.35,
      metalness: 0.2,
      clearcoat: 0.4
    });

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xf5ede1, 0.75);
    scene.add(ambientLight);

    // Key Light (Warm Editorial Studio Light)
    const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.4);
    keyLight.position.set(6, 9, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Fill Light (Cool Muted Charcoal / Slate)
    const fillLight = new THREE.DirectionalLight(0xcfd5e0, 0.6);
    fillLight.position.set(-6, 3, 5);
    scene.add(fillLight);

    // Rim / Backlight (Dramatic Accent for sculptural contours)
    const rimLight = new THREE.SpotLight(0xd9b375, 2.2, 20, Math.PI / 4, 0.5);
    rimLight.position.set(-3, 8, -6);
    scene.add(rimLight);

    // Subtle Bottom Uplight (soft reflection)
    const groundGlow = new THREE.PointLight(0xb59a69, 0.4, 8);
    groundGlow.position.set(0, -2, 2);
    scene.add(groundGlow);

    // Master Group for Parallax
    const chessStageGroup = new THREE.Group();
    scene.add(chessStageGroup);

    // --- PROCEDURAL CHESS GEOMETRY BUILDERS ---

    // 1. King Geometry
    function createKing(material, accentMaterial) {
      const kingGroup = new THREE.Group();

      // King Lathe Profile Points
      const points = [];
      points.push(new THREE.Vector2(0, 0));
      points.push(new THREE.Vector2(1.5, 0));
      points.push(new THREE.Vector2(1.5, 0.2));
      points.push(new THREE.Vector2(1.35, 0.45));
      points.push(new THREE.Vector2(1.35, 0.65));
      points.push(new THREE.Vector2(1.15, 0.85));
      // Lower waist curve
      points.push(new THREE.Vector2(1.0, 1.3));
      points.push(new THREE.Vector2(0.85, 2.0));
      points.push(new THREE.Vector2(0.75, 2.7));
      points.push(new THREE.Vector2(0.7, 3.4));
      // Ring collar
      points.push(new THREE.Vector2(0.9, 3.6));
      points.push(new THREE.Vector2(0.95, 3.8));
      points.push(new THREE.Vector2(0.8, 3.9));
      // Crown head
      points.push(new THREE.Vector2(0.75, 4.2));
      points.push(new THREE.Vector2(1.1, 4.6));
      points.push(new THREE.Vector2(1.05, 4.85));
      points.push(new THREE.Vector2(0.85, 5.05));
      points.push(new THREE.Vector2(0.5, 5.25));
      points.push(new THREE.Vector2(0.2, 5.35));
      points.push(new THREE.Vector2(0, 5.4));

      const latheGeo = new THREE.LatheGeometry(points, 48);
      latheGeo.computeVertexNormals();
      const bodyMesh = new THREE.Mesh(latheGeo, material);
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      kingGroup.add(bodyMesh);

      // Gold Fillet Ring at Collar
      const ringGeo = new THREE.TorusGeometry(0.88, 0.06, 16, 40);
      ringGeo.rotateX(Math.PI / 2);
      const ringMesh = new THREE.Mesh(ringGeo, accentMaterial || goldMaterial);
      ringMesh.position.y = 3.75;
      kingGroup.add(ringMesh);

      // Gold Base Ring
      const baseRingGeo = new THREE.TorusGeometry(1.35, 0.05, 16, 48);
      baseRingGeo.rotateX(Math.PI / 2);
      const baseRingMesh = new THREE.Mesh(baseRingGeo, accentMaterial || goldMaterial);
      baseRingMesh.position.y = 0.55;
      kingGroup.add(baseRingMesh);

      // Finial Cross
      const crossVerticalGeo = new THREE.BoxGeometry(0.18, 0.75, 0.18);
      const crossHorizontalGeo = new THREE.BoxGeometry(0.55, 0.18, 0.18);
      const crossMesh1 = new THREE.Mesh(crossVerticalGeo, accentMaterial || goldMaterial);
      const crossMesh2 = new THREE.Mesh(crossHorizontalGeo, accentMaterial || goldMaterial);
      crossMesh1.position.y = 5.75;
      crossMesh2.position.y = 5.85;
      crossMesh1.castShadow = true;
      crossMesh2.castShadow = true;
      kingGroup.add(crossMesh1);
      kingGroup.add(crossMesh2);

      // Small crown finial sphere
      const sphereGeo = new THREE.SphereGeometry(0.14, 16, 16);
      const sphereMesh = new THREE.Mesh(sphereGeo, accentMaterial || goldMaterial);
      sphereMesh.position.y = 5.45;
      kingGroup.add(sphereMesh);

      return kingGroup;
    }

    // 2. Queen Geometry
    function createQueen(material, accentMaterial) {
      const queenGroup = new THREE.Group();

      const points = [];
      points.push(new THREE.Vector2(0, 0));
      points.push(new THREE.Vector2(1.4, 0));
      points.push(new THREE.Vector2(1.4, 0.2));
      points.push(new THREE.Vector2(1.25, 0.4));
      points.push(new THREE.Vector2(1.2, 0.6));
      points.push(new THREE.Vector2(1.05, 0.8));
      // Taper
      points.push(new THREE.Vector2(0.9, 1.3));
      points.push(new THREE.Vector2(0.75, 2.0));
      points.push(new THREE.Vector2(0.65, 2.7));
      points.push(new THREE.Vector2(0.6, 3.3));
      // Neck & Crown
      points.push(new THREE.Vector2(0.8, 3.5));
      points.push(new THREE.Vector2(0.85, 3.7));
      points.push(new THREE.Vector2(0.7, 3.8));
      points.push(new THREE.Vector2(0.75, 4.1));
      points.push(new THREE.Vector2(1.05, 4.5));
      points.push(new THREE.Vector2(0.9, 4.7));
      points.push(new THREE.Vector2(0.3, 4.8));
      points.push(new THREE.Vector2(0, 4.85));

      const latheGeo = new THREE.LatheGeometry(points, 48);
      latheGeo.computeVertexNormals();
      const bodyMesh = new THREE.Mesh(latheGeo, material);
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      queenGroup.add(bodyMesh);

      // Queen Coronet Ball
      const ballGeo = new THREE.SphereGeometry(0.24, 24, 24);
      const ballMesh = new THREE.Mesh(ballGeo, accentMaterial || goldMaterial);
      ballMesh.position.y = 5.05;
      ballMesh.castShadow = true;
      queenGroup.add(ballMesh);

      // Gold Accent Rings
      const ringGeo = new THREE.TorusGeometry(0.78, 0.05, 16, 40);
      ringGeo.rotateX(Math.PI / 2);
      const ringMesh = new THREE.Mesh(ringGeo, accentMaterial || goldMaterial);
      ringMesh.position.y = 3.65;
      queenGroup.add(ringMesh);

      return queenGroup;
    }

    // 3. Knight Geometry (Stylized Sleek Sculpture)
    function createKnight(material, accentMaterial) {
      const knightGroup = new THREE.Group();

      // Pedestal Base
      const basePoints = [];
      basePoints.push(new THREE.Vector2(0, 0));
      basePoints.push(new THREE.Vector2(1.25, 0));
      basePoints.push(new THREE.Vector2(1.25, 0.25));
      basePoints.push(new THREE.Vector2(1.1, 0.45));
      basePoints.push(new THREE.Vector2(1.0, 0.7));
      basePoints.push(new THREE.Vector2(0.8, 0.95));
      basePoints.push(new THREE.Vector2(0.7, 1.15));
      basePoints.push(new THREE.Vector2(0, 1.15));

      const baseGeo = new THREE.LatheGeometry(basePoints, 36);
      baseGeo.computeVertexNormals();
      const baseMesh = new THREE.Mesh(baseGeo, material);
      baseMesh.castShadow = true;
      baseMesh.receiveShadow = true;
      knightGroup.add(baseMesh);

      // Sculpted Head & Neck Profile
      const shape = new THREE.Shape();
      shape.moveTo(0, 1.15);
      shape.lineTo(0.5, 1.15);
      shape.bezierCurveTo(0.9, 1.8, 0.95, 2.6, 0.75, 3.2); // arch of back/mane
      shape.lineTo(0.55, 3.6); // ear tip
      shape.lineTo(0.3, 3.4); // between ears
      shape.lineTo(0.1, 3.5); // forelock
      shape.bezierCurveTo(-0.3, 3.3, -0.7, 2.9, -0.9, 2.5); // forehead & muzzle
      shape.lineTo(-0.95, 2.2); // chin
      shape.lineTo(-0.6, 2.0); // jaw
      shape.bezierCurveTo(-0.4, 1.8, -0.3, 1.4, -0.2, 1.15); // neck throat
      shape.closePath();

      const extrudeSettings = {
        steps: 1,
        depth: 0.6,
        bevelEnabled: true,
        bevelThickness: 0.12,
        bevelSize: 0.1,
        bevelOffset: 0,
        bevelSegments: 4
      };

      const knightHeadGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      knightHeadGeo.computeVertexNormals();
      knightHeadGeo.center();
      const knightHeadMesh = new THREE.Mesh(knightHeadGeo, material);
      knightHeadMesh.position.set(0, 2.3, 0);
      knightHeadMesh.rotation.y = Math.PI / 2;
      knightHeadMesh.castShadow = true;
      knightHeadMesh.receiveShadow = true;
      knightGroup.add(knightHeadMesh);

      // Gold mane accent line
      const goldAccentGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.6, 8);
      const goldAccentMesh = new THREE.Mesh(goldAccentGeo, accentMaterial || goldMaterial);
      goldAccentMesh.position.set(0, 2.4, 0.35);
      goldAccentMesh.rotation.x = 0.35;
      knightGroup.add(goldAccentMesh);

      return knightGroup;
    }

    // 4. Pawn Geometry (Supporting piece)
    function createPawn(material) {
      const pawnGroup = new THREE.Group();
      const points = [];
      points.push(new THREE.Vector2(0, 0));
      points.push(new THREE.Vector2(1.0, 0));
      points.push(new THREE.Vector2(1.0, 0.2));
      points.push(new THREE.Vector2(0.85, 0.4));
      points.push(new THREE.Vector2(0.7, 0.7));
      points.push(new THREE.Vector2(0.5, 1.2));
      points.push(new THREE.Vector2(0.42, 1.7));
      points.push(new THREE.Vector2(0.55, 1.85));
      points.push(new THREE.Vector2(0.5, 2.0));
      points.push(new THREE.Vector2(0.2, 2.1));
      points.push(new THREE.Vector2(0, 2.15));

      const bodyGeo = new THREE.LatheGeometry(points, 32);
      bodyGeo.computeVertexNormals();
      const bodyMesh = new THREE.Mesh(bodyGeo, material);
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      pawnGroup.add(bodyMesh);

      // Sphere Head
      const headGeo = new THREE.SphereGeometry(0.48, 24, 24);
      const headMesh = new THREE.Mesh(headGeo, material);
      headMesh.position.y = 2.45;
      headMesh.castShadow = true;
      pawnGroup.add(headMesh);

      return pawnGroup;
    }

    // --- SUBTLE CHESSBOARD PEDESTAL / BASE ---
    const boardGroup = new THREE.Group();
    const boardSize = 8.5;
    const boardThickness = 0.3;
    const tileSize = boardSize / 8;

    // Board Frame (Warm Dark Charcoal with antique brass beveled edge)
    const frameGeo = new THREE.BoxGeometry(boardSize + 0.6, boardThickness, boardSize + 0.6);
    const frameMat = new THREE.MeshPhysicalMaterial({
      color: 0x1f1d1b,
      roughness: 0.3,
      metalness: 0.25
    });
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.position.y = -boardThickness / 2;
    frameMesh.receiveShadow = true;
    boardGroup.add(frameMesh);

    // Border Brass Inlay
    const inlayGeo = new THREE.BoxGeometry(boardSize + 0.08, 0.02, boardSize + 0.08);
    const inlayMesh = new THREE.Mesh(inlayGeo, goldMaterial);
    inlayMesh.position.y = 0.01;
    boardGroup.add(inlayMesh);

    // Alternating Tiles
    const lightTileMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6e1d6,
      roughness: 0.22,
      clearcoat: 0.4
    });
    const darkTileMat = new THREE.MeshPhysicalMaterial({
      color: 0x36332f,
      roughness: 0.28,
      clearcoat: 0.35
    });

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const isDark = (r + c) % 2 === 1;
        const tileGeo = new THREE.BoxGeometry(tileSize * 0.98, 0.04, tileSize * 0.98);
        const tileMesh = new THREE.Mesh(tileGeo, isDark ? darkTileMat : lightTileMat);
        tileMesh.position.set(
          (c - 3.5) * tileSize,
          0.02,
          (r - 3.5) * tileSize
        );
        tileMesh.receiveShadow = true;
        boardGroup.add(tileMesh);
      }
    }

    boardGroup.position.set(0.2, -1.1, 0);
    boardGroup.rotation.x = 0.22;
    boardGroup.rotation.y = -0.32;
    chessStageGroup.add(boardGroup);

    // --- ASSEMBLE HERO CHESS PIECES ---

    // Hero: Large Sculptural Black King (Prominent, dignified)
    const heroKing = createKing(blackKingMaterial, goldMaterial);
    heroKing.scale.set(0.85, 0.85, 0.85);
    heroKing.position.set(-0.2, -1.0, 0.6);
    heroKing.rotation.y = 0.45;
    heroKing.rotation.x = 0.05;
    chessStageGroup.add(heroKing);

    // Contrasting Ivory Queen
    const ivoryQueen = createQueen(ivoryMaterial, goldMaterial);
    ivoryQueen.scale.set(0.78, 0.78, 0.78);
    ivoryQueen.position.set(2.2, -1.0, -0.8);
    ivoryQueen.rotation.y = -0.55;
    chessStageGroup.add(ivoryQueen);

    // Contrasting Ivory Knight
    const ivoryKnight = createKnight(ivoryMaterial, goldMaterial);
    ivoryKnight.scale.set(0.72, 0.72, 0.72);
    ivoryKnight.position.set(-2.4, -1.0, -0.6);
    ivoryKnight.rotation.y = 0.85;
    chessStageGroup.add(ivoryKnight);

    // Deep Burgundy Accent Pawn (Poised forward in Zugzwang tension)
    const burgundyPawn = createPawn(deepBurgundyMaterial);
    burgundyPawn.scale.set(0.68, 0.68, 0.68);
    burgundyPawn.position.set(0.9, -1.0, 2.0);
    burgundyPawn.rotation.y = -0.2;
    chessStageGroup.add(burgundyPawn);

    // Floating Ambient Chess Pieces in background (Cinematic depth)
    const floatingPawn1 = createPawn(blackKingMaterial);
    floatingPawn1.scale.set(0.42, 0.42, 0.42);
    floatingPawn1.position.set(-3.2, 2.2, -3.5);
    floatingPawn1.rotation.set(0.3, 0.6, -0.2);
    chessStageGroup.add(floatingPawn1);

    const floatingPawn2 = createPawn(ivoryMaterial);
    floatingPawn2.scale.set(0.38, 0.38, 0.38);
    floatingPawn2.position.set(3.4, 2.8, -4.0);
    floatingPawn2.rotation.set(-0.4, -0.5, 0.3);
    chessStageGroup.add(floatingPawn2);

    // Floating subtle gold cross motif in deep distance
    const ambientCrossGeo = new THREE.TorusGeometry(0.35, 0.03, 16, 32);
    const ambientRing = new THREE.Mesh(ambientCrossGeo, goldMaterial);
    ambientRing.position.set(2.8, 1.2, -2.8);
    ambientRing.rotation.set(0.8, 0.4, 0);
    chessStageGroup.add(ambientRing);

    // Soft Shadow Plane underneath
    const shadowGeo = new THREE.PlaneGeometry(14, 14);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.28 });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.12;
    shadowMesh.receiveShadow = true;
    chessStageGroup.add(shadowMesh);

    // Position composition nicely inside frame
    chessStageGroup.position.set(0.2, 0.2, 0);

    // --- INTERACTION & ANIMATION ---
    let targetRotationX = 0;
    let targetRotationY = 0;
    let currentRotationX = 0;
    let currentRotationY = 0;
    let isDragging = false;
    let previousPointerX = 0;
    let previousPointerY = 0;
    let manualRotationOffset = 0;

    // Mouse movement listener (gentle parallax)
    function onPointerMove(e) {
      if (prefersReducedMotion) return;

      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const deltaX = e.clientX - previousPointerX;
        manualRotationOffset += deltaX * 0.005;
        previousPointerX = e.clientX;
        previousPointerY = e.clientY;
      } else {
        targetRotationY = x * 0.25;
        targetRotationX = -y * 0.15;
      }
    }

    container.addEventListener('pointerdown', function (e) {
      isDragging = true;
      previousPointerX = e.clientX;
      previousPointerY = e.clientY;
      container.style.cursor = 'grabbing';
    });

    window.addEventListener('pointerup', function () {
      isDragging = false;
      if (container) container.style.cursor = 'grab';
    });

    window.addEventListener('pointermove', onPointerMove);

    // Touch support
    container.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) {
        isDragging = true;
        previousPointerX = e.touches[0].clientX;
        previousPointerY = e.touches[0].clientY;
      }
    }, { passive: true });

    container.addEventListener('touchmove', function (e) {
      if (isDragging && e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - previousPointerX;
        manualRotationOffset += deltaX * 0.006;
        previousPointerX = e.touches[0].clientX;
      }
    }, { passive: true });

    window.addEventListener('touchend', function () {
      isDragging = false;
    });

    // Reset button / interactive toggle
    const resetBtn = document.getElementById('hero-3d-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function (e) {
        e.preventDefault();
        manualRotationOffset = 0;
        targetRotationX = 0;
        targetRotationY = 0;
      });
    }

    // Animation Loop
    let clock = new THREE.Clock();
    let animId;

    function animate() {
      animId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth damping interpolation
      currentRotationX += (targetRotationX - currentRotationX) * 0.05;
      currentRotationY += (targetRotationY + manualRotationOffset - currentRotationY) * 0.05;

      chessStageGroup.rotation.y = currentRotationY;
      chessStageGroup.rotation.x = currentRotationX;

      // Gentle sculptural breathing / floating motion (disabled if reduced motion)
      if (!prefersReducedMotion) {
        heroKing.position.y = -1.0 + Math.sin(elapsedTime * 0.9) * 0.04;
        heroKing.rotation.y = 0.45 + Math.sin(elapsedTime * 0.6) * 0.03;

        ivoryQueen.position.y = -1.0 + Math.cos(elapsedTime * 0.8) * 0.04;
        ivoryKnight.position.y = -1.0 + Math.sin(elapsedTime * 0.75 + 1) * 0.03;
        burgundyPawn.position.y = -1.0 + Math.cos(elapsedTime * 1.1) * 0.02;

        // Background floating pieces
        floatingPawn1.position.y = 2.2 + Math.sin(elapsedTime * 0.5) * 0.12;
        floatingPawn1.rotation.y += 0.003;
        floatingPawn2.position.y = 2.8 + Math.cos(elapsedTime * 0.6) * 0.14;
        floatingPawn2.rotation.y -= 0.0025;
        ambientRing.rotation.z += 0.004;
      }

      renderer.render(scene, camera);
    }

    animate();

    // Resize Handler
    function handleResize() {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      if (newWidth === 0 || newHeight === 0) return;

      camera.aspect = newWidth / newHeight;
      // Adjust camera distance for mobile vs desktop
      if (newWidth < 500) {
        camera.position.z = 12.0;
        camera.position.y = 3.2;
      } else if (newWidth < 768) {
        camera.position.z = 10.8;
        camera.position.y = 3.0;
      } else {
        camera.position.z = 9.8;
        camera.position.y = 2.8;
      }
      camera.lookAt(0, 0.6, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    }

    window.addEventListener('resize', handleResize);
    handleResize();

    // Clean up if needed
    window.heroChessDestroy = function () {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }

  // Auto-init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroChess);
  } else {
    initHeroChess();
  }
})();
