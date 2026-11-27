/**
 * Interactive 3D Chessboard Component for Bento Card 4 (Chess & Strategy)
 * Illustrating Zugzwang, strategic psychology, and interactive piece moves.
 */

(function () {
  'use strict';

  function initInteractiveChessboard() {
    const container = document.getElementById('bento-chess-canvas-container');
    if (!container || typeof THREE === 'undefined') return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 7.8, 8.8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xf7f3ea, 0.9);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfffaed, 1.3);
    dirLight.position.set(4, 9, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0xb59a69, 0.5);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    // Board Group
    const boardGroup = new THREE.Group();
    scene.add(boardGroup);

    // Materials
    const darkWoodMat = new THREE.MeshPhysicalMaterial({
      color: 0x242220,
      roughness: 0.25,
      metalness: 0.1,
      clearcoat: 0.4
    });
    const ivoryMat = new THREE.MeshPhysicalMaterial({
      color: 0xf3efe6,
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 0.5
    });
    const goldAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0xbfa36f,
      roughness: 0.3,
      metalness: 0.8
    });

    const blackPieceMat = new THREE.MeshPhysicalMaterial({
      color: 0x1f1d1b,
      roughness: 0.25,
      metalness: 0.15,
      clearcoat: 0.6
    });
    const whitePieceMat = new THREE.MeshPhysicalMaterial({
      color: 0xfcf9f2,
      roughness: 0.25,
      metalness: 0.08,
      clearcoat: 0.5
    });
    const highlightMat = new THREE.MeshBasicMaterial({
      color: 0x702d36,
      transparent: true,
      opacity: 0.6
    });

    // Board Base Frame
    const boardSize = 5.6;
    const tileSize = boardSize / 8;
    const frameGeo = new THREE.BoxGeometry(boardSize + 0.4, 0.25, boardSize + 0.4);
    const frameMesh = new THREE.Mesh(frameGeo, darkWoodMat);
    frameMesh.position.y = -0.125;
    frameMesh.receiveShadow = true;
    boardGroup.add(frameMesh);

    // Gold Inlay trim
    const trimGeo = new THREE.BoxGeometry(boardSize + 0.06, 0.02, boardSize + 0.06);
    const trimMesh = new THREE.Mesh(trimGeo, goldAccentMat);
    trimMesh.position.y = 0.01;
    boardGroup.add(trimMesh);

    // Tiles
    const tileMeshes = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const isDark = (r + c) % 2 === 1;
        const tileGeo = new THREE.BoxGeometry(tileSize * 0.98, 0.03, tileSize * 0.98);
        const tile = new THREE.Mesh(tileGeo, isDark ? darkWoodMat : ivoryMat);
        tile.position.set((c - 3.5) * tileSize, 0.02, (r - 3.5) * tileSize);
        tile.receiveShadow = true;
        boardGroup.add(tile);
        tileMeshes.push({ r, c, mesh: tile, origMat: tile.material });
      }
    }

    // Mini Piece Models for Board
    function makeSimpleKing(mat) {
      const g = new THREE.Group();
      const baseGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.15, 24);
      const waistGeo = new THREE.CylinderGeometry(0.12, 0.2, 0.7, 24);
      const crownGeo = new THREE.CylinderGeometry(0.2, 0.14, 0.35, 24);
      const cross1 = new THREE.BoxGeometry(0.06, 0.22, 0.06);
      const cross2 = new THREE.BoxGeometry(0.16, 0.06, 0.06);

      const m1 = new THREE.Mesh(baseGeo, mat);
      const m2 = new THREE.Mesh(waistGeo, mat);
      const m3 = new THREE.Mesh(crownGeo, mat);
      const m4 = new THREE.Mesh(cross1, goldAccentMat);
      const m5 = new THREE.Mesh(cross2, goldAccentMat);

      m1.position.y = 0.075;
      m2.position.y = 0.45;
      m3.position.y = 0.9;
      m4.position.y = 1.15;
      m5.position.y = 1.18;

      g.add(m1, m2, m3, m4, m5);
      g.children.forEach(c => { c.castShadow = true; c.receiveShadow = true; });
      return g;
    }

    function makeSimplePawn(mat) {
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.1, 20), mat);
      const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.15, 0.45, 20), mat);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), mat);

      base.position.y = 0.05;
      waist.position.y = 0.3;
      head.position.y = 0.6;

      g.add(base, waist, head);
      g.children.forEach(c => { c.castShadow = true; c.receiveShadow = true; });
      return g;
    }

    function makeSimpleRook(mat) {
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.12, 20), mat);
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.65, 20), mat);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.2, 20), mat);

      base.position.y = 0.06;
      tower.position.y = 0.42;
      top.position.y = 0.8;

      g.add(base, tower, top);
      g.children.forEach(c => { c.castShadow = true; c.receiveShadow = true; });
      return g;
    }

    // Classic Endgame Zugzwang Setup:
    // White: King at f6 (col 5, row 2), Pawn at e6 (col 4, row 2)
    // Black: King at f8 (col 5, row 0) or e8
    // In this position, if Black is to move, any king move loses the game!
    const piecesInPosition = [];

    function addPieceToBoard(type, isWhite, col, row) {
      const mat = isWhite ? whitePieceMat : blackPieceMat;
      let mesh;
      if (type === 'king') mesh = makeSimpleKing(mat);
      else if (type === 'rook') mesh = makeSimpleRook(mat);
      else mesh = makeSimplePawn(mat);

      mesh.position.set((col - 3.5) * tileSize, 0.04, (row - 3.5) * tileSize);
      boardGroup.add(mesh);
      piecesInPosition.push({ type, isWhite, col, row, mesh });
      return mesh;
    }

    // White King on f6 (col 5, row 2)
    const whiteKing = addPieceToBoard('king', true, 5, 2);
    // White Pawn on e6 (col 4, row 2)
    const whitePawn = addPieceToBoard('pawn', true, 4, 2);
    // Black King on e8 (col 4, row 0)
    const blackKing = addPieceToBoard('king', false, 4, 0);
    // White Rook on d1 (col 3, row 7)
    const whiteRook = addPieceToBoard('rook', true, 3, 7);
    // Black Pawn on h7 (col 7, row 1)
    const blackPawn = addPieceToBoard('pawn', false, 7, 1);

    // Initial rotation of board
    boardGroup.rotation.x = 0.35;
    boardGroup.rotation.y = -0.4;

    // Interactive Hover & Rotate
    let isInteracting = false;
    let targetRotY = -0.4;
    let currentRotY = -0.4;
    let isToggledPosition = false;

    // Action button to simulate Zugzwang move
    const demoBtn = document.getElementById('bento-chess-move-btn');
    const statusNote = document.getElementById('bento-chess-status');

    if (demoBtn) {
      demoBtn.addEventListener('click', function (e) {
        e.preventDefault();
        isToggledPosition = !isToggledPosition;
        if (isToggledPosition) {
          // Black King forced to move to d8 or f8, stepping aside and resigning control
          blackKing.position.x = (5 - 3.5) * tileSize; // f8
          demoBtn.innerHTML = '<span>Reset Position</span>';
          if (statusNote) {
            statusNote.textContent = 'Black to move: Any move concedes key squares. Classic Zugzwang.';
            statusNote.classList.add('text-gold-bright');
          }
        } else {
          blackKing.position.x = (4 - 3.5) * tileSize; // e8
          demoBtn.innerHTML = '<span>Demonstrate Zugzwang Move</span>';
          if (statusNote) {
            statusNote.textContent = 'Position balanced until obligation to move forces surrender.';
            statusNote.classList.remove('text-gold-bright');
          }
        }
      });
    }

    const rotateBtn = document.getElementById('bento-chess-rotate-btn');
    if (rotateBtn) {
      rotateBtn.addEventListener('click', function (e) {
        e.preventDefault();
        targetRotY += Math.PI / 2;
      });
    }

    // Animation Loop
    let animId;
    function animate() {
      animId = requestAnimationFrame(animate);

      currentRotY += (targetRotY - currentRotY) * 0.08;
      boardGroup.rotation.y = currentRotY;

      renderer.render(scene, camera);
    }
    animate();

    function handleResize() {
      if (!container) return;
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      if (nw === 0 || nh === 0) return;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    }

    window.addEventListener('resize', handleResize);
    handleResize();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInteractiveChessboard);
  } else {
    initInteractiveChessboard();
  }
})();
