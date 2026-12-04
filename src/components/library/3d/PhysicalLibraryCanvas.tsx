/**
 * ASPIRE1 SMART LIBRARY 2.0 — PHYSICAL 3D CANVAS & INTERACTION ENGINE
 * Three.js scene hosting physical academic bookcase bays, real 3D books,
 * localized shelf downlights, smooth camera framing, sidebar-aware focus,
 * and cinematic book opening gateway transitions.
 */

import React, { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import {
  BookDefinition,
  ShelfDefinition,
  LibraryInteractionState,
} from './library3dTypes';
import { PhysicalBookMesh } from './PhysicalBookMesh';
import { PhysicalShelfMesh } from './PhysicalShelfMesh';

interface PhysicalLibraryCanvasProps {
  shelves: ShelfDefinition[];
  selectedBook: BookDefinition | null;
  onSelectBook: (book: BookDefinition | null) => void;
  isTamil?: boolean;
  prefersReducedMotion?: boolean;
  onWebGLUnavailable?: () => void;
  isOpening?: boolean;
  openingProgress?: number;
  heroBookId?: string | null;
}

export const PhysicalLibraryCanvas: React.FC<PhysicalLibraryCanvasProps> = ({
  shelves,
  selectedBook,
  onSelectBook,
  isTamil = false,
  prefersReducedMotion = false,
  onWebGLUnavailable,
  isOpening = false,
  openingProgress = 0,
  heroBookId = null,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const onWebGLUnavailableRef = useRef(onWebGLUnavailable);
  onWebGLUnavailableRef.current = onWebGLUnavailable;

  // Three.js Core Refs
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Mesh Registries
  const bookMeshesRef = useRef<Map<string, PhysicalBookMesh>>(new Map());
  const shelfMeshesRef = useRef<PhysicalShelfMesh[]>([]);
  const shelfLightsRef = useRef<THREE.PointLight[]>([]);

  // Lighting Refs
  const spotLightRef = useRef<THREE.SpotLight | null>(null);
  const spotLightTargetRef = useRef<THREE.Object3D | null>(null);
  const heroLightRef = useRef<THREE.PointLight | null>(null);

  // Interaction & Camera Control State
  const interactionRef = useRef<LibraryInteractionState>({
    phase: 'IDLE',
    hoveredBookId: null,
    selectedBook: null,
    previousBookId: null,
    transitionStart: 0,
    transitionDuration: prefersReducedMotion ? 1 : 650,
  });

  const isInitialFocusRef = useRef<boolean>(true);
  const isOpeningRef = useRef<boolean>(isOpening);
  isOpeningRef.current = isOpening;
  const openingProgressRef = useRef<number>(openingProgress);
  openingProgressRef.current = openingProgress;

  // Camera Targets (Closer distance for commanding academic book presence)
  const cameraBasePosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.2, 7.4));
  const cameraBaseTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const currentCameraTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const scrollYRef = useRef<number>(0);
  const targetScrollYRef = useRef<number>(0);

  // Mouse / Raycast
  const mouseRef = useRef<THREE.Vector2>(new THREE.Vector2(-999, -999));
  const raycasterRef = useRef<THREE.Raycaster>(new THREE.Raycaster());

  /**
   * 1. Initialize Three.js Scene, Camera, Renderer & Global Lights (Runs ONCE on Mount)
   */
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // WebGL Context Detection
    const canvasTest = document.createElement('canvas');
    const gl =
      canvasTest.getContext('webgl') || canvasTest.getContext('experimental-webgl');
    if (!gl) {
      onWebGLUnavailableRef.current?.();
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Scene & Warm Academic Atmospheric Fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0f);
    scene.fog = new THREE.Fog(0x0a0a0f, 9.0, 24.0);
    sceneRef.current = scene;

    // Camera (Default closer framing: FOV 38deg, Z=7.4)
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.copy(cameraBasePosRef.current);
    camera.lookAt(cameraBaseTargetRef.current);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.0));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.className = 'shelf-3d-canvas';

    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting Architecture
    // A. Warm Library Ambient Fill
    const ambientLight = new THREE.AmbientLight(0x2d2822, 1.3);
    scene.add(ambientLight);

    // B. Warm Gold Key Directional Light (illuminates front covers & top trim)
    const keyLight = new THREE.DirectionalLight(0xfff2da, 1.8);
    keyLight.position.set(-5, 10, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0008;
    scene.add(keyLight);

    // C. Soft Cool Fill Light for shadow contrast
    const fillLight = new THREE.DirectionalLight(0x404862, 0.75);
    fillLight.position.set(7, -1, 6);
    scene.add(fillLight);

    // D. Focused Hero Spotlight (High-intensity warm spotlight tracking the chosen book)
    const spotLight = new THREE.SpotLight(0xfff4de, 0.0);
    spotLight.angle = Math.PI / 4.8;
    spotLight.penumbra = 0.65;
    spotLight.decay = 1.4;
    spotLight.distance = 16;
    spotLight.position.set(0, 4, 7);

    const spotTarget = new THREE.Object3D();
    scene.add(spotTarget);
    spotLight.target = spotTarget;
    scene.add(spotLight);

    spotLightRef.current = spotLight;
    spotLightTargetRef.current = spotTarget;

    // E. Focused Hero Point Light (Guarantees radiant warm study light directly on the hero book)
    const heroLight = new THREE.PointLight(0xfff6e8, 0.0, 10, 1.1);
    scene.add(heroLight);
    heroLightRef.current = heroLight;

    // Animation & Render Loop
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      // Battery & GPU Optimization: Throttle rendering when tab is hidden
      if (typeof document !== 'undefined' && document.hidden) {
        lastTime = currentTime;
        return;
      }

      const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      // Smooth scroll interpolation
      scrollYRef.current = THREE.MathUtils.lerp(
        scrollYRef.current,
        targetScrollYRef.current,
        delta * 8
      );

      // Update book hover / micro-animations
      bookMeshesRef.current.forEach((mesh) => {
        mesh.updateAnimation(delta);
      });

      // Update Focus, Opening & Camera Interpolation
      updateFocusAndCamera(delta);

      renderer.render(scene, camera);
    };

    animFrameIdRef.current = requestAnimationFrame(animate);

    // Responsive Resize Observer
    const handleResize = () => {
      if (!container || !camera || !renderer) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;

      // Responsive camera framing: Keep books commanding across all screens
      if (newHeight < 460 && newWidth > newHeight) {
        // Mobile landscape calibration (e.g. 844x390, 812x375)
        cameraBasePosRef.current.set(0, 0.05, 8.2);
        camera.fov = 44;
      } else if (newWidth < 520) {
        cameraBasePosRef.current.set(0, 0.0, 9.4);
        camera.fov = 45;
      } else if (newWidth < 768) {
        cameraBasePosRef.current.set(0, 0.1, 8.4);
        camera.fov = 42;
      } else if (newWidth < 1024) {
        cameraBasePosRef.current.set(0, 0.15, 8.0);
        camera.fov = 40;
      } else {
        cameraBasePosRef.current.set(0, 0.2, 7.4);
        camera.fov = 38;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Cleanup on unmount
    return () => {
      window.removeEventListener('resize', handleResize);

      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }

      // Dispose books
      bookMeshesRef.current.forEach((mesh) => {
        mesh.dispose();
        scene.remove(mesh);
      });
      bookMeshesRef.current.clear();

      // Dispose shelves & lights
      shelfMeshesRef.current.forEach((shelf) => {
        shelf.dispose();
        scene.remove(shelf);
      });
      shelfMeshesRef.current = [];

      shelfLightsRef.current.forEach((light) => {
        scene.remove(light);
        light.dispose();
      });
      shelfLightsRef.current = [];

      if (heroLightRef.current) {
        scene.remove(heroLightRef.current);
        heroLightRef.current.dispose();
        heroLightRef.current = null;
      }

      renderer.dispose();
      if (renderer.domElement.parentElement) {
        renderer.domElement.parentElement.removeChild(renderer.domElement);
      }
    };
  }, []);

  /**
   * 2. Reactively Populate Shelves & Books When Shelves or Language Changes
   */
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    // Reset scroll offsets unconditionally to top shelf (Y=0)
    targetScrollYRef.current = 0;
    scrollYRef.current = 0;
    currentCameraTargetRef.current.set(0, 0, 0);

    // Clear previous shelf downlights
    shelfLightsRef.current.forEach((light) => {
      scene.remove(light);
      light.dispose();
    });
    shelfLightsRef.current = [];

    // Clear previous book meshes
    bookMeshesRef.current.forEach((mesh) => {
      mesh.dispose();
      scene.remove(mesh);
    });
    bookMeshesRef.current.clear();

    // Clear previous shelf structures
    shelfMeshesRef.current.forEach((shelf) => {
      shelf.dispose();
      scene.remove(shelf);
    });
    shelfMeshesRef.current = [];

    const shelfSpacingY = 3.6;
    const bookSpacingX = 1.82;

    shelves.forEach((shelfDef, shelfIndex) => {
      const shelfY = -shelfIndex * shelfSpacingY;
      const bookCount = shelfDef.books.length;

      const shelfWidth = Math.max(bookCount * bookSpacingX + 2.2, 10.5);

      const shelfMesh = new PhysicalShelfMesh(
        { ...shelfDef, shelfY },
        shelfWidth,
        bookSpacingX
      );
      scene.add(shelfMesh);
      shelfMeshesRef.current.push(shelfMesh);

      // Localized Overhead Shelf Downlight
      const shelfDownlight = new THREE.PointLight(0xffedd4, 1.45, 6.5, 1.2);
      shelfDownlight.position.set(0, shelfY + 3.3, 0.45);
      scene.add(shelfDownlight);
      shelfLightsRef.current.push(shelfDownlight);

      // Place Books onto Shelf
      shelfDef.books.forEach((book, slotIndex) => {
        const dims = PhysicalBookMesh.calculateBookDimensions(book);
        const posX = (slotIndex - (bookCount - 1) / 2) * bookSpacingX;
        const posY = shelfY + dims.height / 2 + 0.02;
        const posZ = 0.12;

        const rotX = 0.0;
        const rotY = -0.16 + (slotIndex % 3 === 0 ? 0.02 : -0.02);
        const rotZ = slotIndex % 2 === 0 ? 0.005 : -0.005;

        const bookMesh = new PhysicalBookMesh(
          book,
          shelfIndex,
          slotIndex,
          [posX, posY, posZ],
          [rotX, rotY, rotZ],
          isTamil
        );

        if (heroBookId && book.id === heroBookId) {
          bookMesh.setHero(true);
        }

        if (book.physicalState) {
          bookMesh.applyPhysicalState(book.physicalState, book.bookmark);
        }

        scene.add(bookMesh);
        bookMeshesRef.current.set(book.id, bookMesh);
      });
    });

    // Re-apply focus state if a selected book exists in the new shelves
    if (selectedBook && bookMeshesRef.current.has(selectedBook.id)) {
      bookMeshesRef.current.forEach((mesh) => {
        const isTarget = mesh.book.id === selectedBook.id;
        mesh.setFocused(isTarget);
        mesh.setDimmed(!isTarget);
      });
      interactionRef.current.selectedBook = selectedBook;
      interactionRef.current.phase = isOpening ? 'OPENING' : 'FOCUSED';
      updateFocusAndCamera(1.0);
    }

    if (rendererRef.current && sceneRef.current && cameraRef.current) {
      rendererRef.current.render(sceneRef.current, cameraRef.current);
    }
  }, [shelves, isTamil, selectedBook, heroBookId]);

  /**
   * 2b. Sync Hero Book Micro-Curiosity Aura on heroBookId changes
   */
  useEffect(() => {
    bookMeshesRef.current.forEach((mesh) => {
      mesh.setHero(Boolean(heroBookId && mesh.book.id === heroBookId));
    });
  }, [heroBookId]);

  /**
   * 3. Core Focus & Camera State Interpolation
   * Handles sidebar-aware framing, mobile height accommodation, and book opening.
   */
  const updateFocusAndCamera = (delta: number) => {
    const camera = cameraRef.current;
    const spotLight = spotLightRef.current;
    const spotTarget = spotLightTargetRef.current;
    const heroLight = heroLightRef.current;
    const container = mountRef.current;
    if (!camera) return;

    const interaction = interactionRef.current;
    const selected = interaction.selectedBook;
    const isDesktop = container ? container.clientWidth >= 1024 : true;
    const openProg = openingProgressRef.current || 0.0;

    if (selected && bookMeshesRef.current.has(selected.id)) {
      const heroMesh = bookMeshesRef.current.get(selected.id)!;
      const basePos = heroMesh.visualState.basePosition;

      // Update book opening progress
      heroMesh.setOpening(openProg);

      const isLandscapeMobile = container
        ? container.clientHeight < 480 && container.clientWidth > container.clientHeight
        : false;

      // Hero book target: comes forward toward learner
      const heroTargetX = basePos[0];
      // On mobile, lift hero book in Y so it's fully framed in the upper 48% above bottom sheet
      let heroTargetY = basePos[1] + (isDesktop ? 0.08 : 0.62);
      if (isLandscapeMobile) {
        heroTargetY = basePos[1] + 0.06;
      }
      const heroTargetZ = basePos[2] + 1.45 + openProg * 0.35;
      const heroTargetRotY = isDesktop
        ? THREE.MathUtils.lerp(-0.14, 0.02, openProg)
        : THREE.MathUtils.lerp(0.0, 0.04, openProg);

      // Camera position: offset to the right on desktop so hero book is centered in the open area
      const camOffsetX = isDesktop ? 0.62 : isLandscapeMobile ? 0.42 : 0.0;
      const targetCamX = heroTargetX + camOffsetX;
      const targetCamY = heroTargetY + (isDesktop ? 0.02 : 0.06);
      const targetCamZ = heroTargetZ + (isDesktop ? 4.05 : isLandscapeMobile ? 3.95 : 4.25) - openProg * 0.65;

      const speed = isInitialFocusRef.current
        ? 1.0
        : prefersReducedMotion
        ? 1.0
        : Math.min(delta * 7.5, 1.0);
      if (isInitialFocusRef.current) {
        isInitialFocusRef.current = false;
      }

      // Lerp hero book
      heroMesh.position.x = THREE.MathUtils.lerp(heroMesh.position.x, heroTargetX, speed);
      heroMesh.position.y = THREE.MathUtils.lerp(heroMesh.position.y, heroTargetY, speed);
      heroMesh.position.z = THREE.MathUtils.lerp(heroMesh.position.z, heroTargetZ, speed);
      heroMesh.rotation.y = THREE.MathUtils.lerp(heroMesh.rotation.y, heroTargetRotY, speed);

      // Lerp camera
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, speed);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, speed);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, speed);

      // Camera lookAt
      currentCameraTargetRef.current.x = THREE.MathUtils.lerp(
        currentCameraTargetRef.current.x,
        targetCamX,
        speed
      );
      currentCameraTargetRef.current.y = THREE.MathUtils.lerp(
        currentCameraTargetRef.current.y,
        heroTargetY,
        speed
      );
      currentCameraTargetRef.current.z = THREE.MathUtils.lerp(
        currentCameraTargetRef.current.z,
        heroTargetZ - 0.2,
        speed
      );
      camera.lookAt(currentCameraTargetRef.current);

      // Dedicated Hero Point Light & Spotlight (Inner knowledge radiance)
      if (heroLight) {
        heroLight.position.set(heroTargetX, heroTargetY + 0.6, heroTargetZ + 2.2);
        heroLight.intensity = THREE.MathUtils.lerp(
          heroLight.intensity,
          3.8 + openProg * 2.8,
          speed
        );
      }
      if (spotLight && spotTarget) {
        spotTarget.position.set(heroTargetX, heroTargetY, heroTargetZ);
        spotTarget.updateMatrixWorld();
        spotLight.position.set(heroTargetX - 0.3, heroTargetY + 3.0, heroTargetZ + 3.2);
        spotLight.intensity = THREE.MathUtils.lerp(
          spotLight.intensity,
          3.5 + openProg * 1.8,
          speed
        );
      }
    } else {
      // Normal Shelf Browsing View
      const targetY = cameraBasePosRef.current.y + scrollYRef.current;
      const speed = delta * 6.0;

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, cameraBasePosRef.current.x, speed);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, speed);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, cameraBasePosRef.current.z, speed);

      currentCameraTargetRef.current.x = THREE.MathUtils.lerp(
        currentCameraTargetRef.current.x,
        cameraBaseTargetRef.current.x,
        speed
      );
      currentCameraTargetRef.current.y = THREE.MathUtils.lerp(
        currentCameraTargetRef.current.y,
        scrollYRef.current,
        speed
      );
      currentCameraTargetRef.current.z = THREE.MathUtils.lerp(
        currentCameraTargetRef.current.z,
        cameraBaseTargetRef.current.z,
        speed
      );
      camera.lookAt(currentCameraTargetRef.current);

      // Dim Lights
      if (heroLight) {
        heroLight.intensity = THREE.MathUtils.lerp(heroLight.intensity, 0.0, speed);
      }
      if (spotLight) {
        spotLight.intensity = THREE.MathUtils.lerp(spotLight.intensity, 0.0, speed);
      }

      // Return all books to shelf coordinates
      bookMeshesRef.current.forEach((mesh) => {
        if (mesh.visualState.isFocused) {
          mesh.setFocused(false);
        }
        mesh.setOpening(0.0);
        mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, mesh.visualState.basePosition[0], speed);
        mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, mesh.visualState.basePosition[1], speed);
        mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, mesh.visualState.basePosition[2], speed);
        mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, mesh.visualState.baseRotation[1], speed);
      });
    }
  };

  /**
   * 4. Sync External Selected Book Prop & Opening State
   */
  useEffect(() => {
    interactionRef.current.selectedBook = selectedBook;
    interactionRef.current.phase = selectedBook
      ? isOpening
        ? 'OPENING'
        : 'FOCUSED'
      : 'IDLE';

    // Apply Deep Dimming to Non-Selected Books
    bookMeshesRef.current.forEach((mesh) => {
      const isSelected = selectedBook && mesh.book.id === selectedBook.id;
      mesh.setFocused(Boolean(isSelected));
      mesh.setDimmed(Boolean(selectedBook && !isSelected));
      if (!isSelected) {
        mesh.setOpening(0.0);
      }
    });

    if (selectedBook && isInitialFocusRef.current) {
      updateFocusAndCamera(1.0);
      isInitialFocusRef.current = false;
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    }
  }, [selectedBook, isOpening]);

  /**
   * 5. Pointer Move Raycaster (Hover detection)
   */
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const container = mountRef.current;
    if (!container || !cameraRef.current || isOpeningRef.current) return;

    const rect = container.getBoundingClientRect();
    mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
    const intersects = raycasterRef.current.intersectObjects(
      Array.from(bookMeshesRef.current.values()),
      true
    );

    let foundBookId: string | null = null;
    for (const hit of intersects) {
      let obj: THREE.Object3D | null = hit.object;
      while (obj) {
        if (obj.userData && obj.userData.isBook) {
          foundBookId = obj.userData.bookId;
          break;
        }
        obj = obj.parent;
      }
      if (foundBookId) break;
    }

    if (foundBookId !== interactionRef.current.hoveredBookId) {
      if (interactionRef.current.hoveredBookId) {
        const prev = bookMeshesRef.current.get(interactionRef.current.hoveredBookId);
        prev?.setHovered(false);
      }
      if (foundBookId) {
        const next = bookMeshesRef.current.get(foundBookId);
        next?.setHovered(true);
        container.style.cursor = 'pointer';
      } else {
        container.style.cursor = 'default';
      }
      interactionRef.current.hoveredBookId = foundBookId;
    }
  }, []);

  /**
   * 6. Click / Tap Selection
   */
  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || isOpeningRef.current) return;

    const hoveredId = interactionRef.current.hoveredBookId;
    if (hoveredId && bookMeshesRef.current.has(hoveredId)) {
      const hitBook = bookMeshesRef.current.get(hoveredId)!.book;
      onSelectBook(hitBook);
    } else if (interactionRef.current.selectedBook) {
      // Clicking empty background while focused unfocuses
      onSelectBook(null);
    }
  }, [onSelectBook]);

  /**
   * 7. Mouse Wheel Vertical Navigation with Clamped Shelf Bounds
   */
  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    if (shelves.length <= 1 || isOpeningRef.current) {
      targetScrollYRef.current = 0;
      return;
    }

    const maxScroll = 0;
    const minScroll = -(shelves.length - 1) * 3.6;

    targetScrollYRef.current = Math.max(
      minScroll,
      Math.min(maxScroll, targetScrollYRef.current - e.deltaY * 0.004)
    );
  }, [shelves.length]);

  return (
    <div
      ref={mountRef}
      className="physical-library-canvas-container relative w-full h-full min-h-[540px] select-none overflow-hidden touch-none"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onWheel={handleWheel}
      role="region"
      aria-label="3D Academic Book Shelves"
    >
      {/* Accessible Keyboard Navigation Overlay */}
      <div
        className="accessible-books-overlay"
        role="region"
        aria-label="Academic Books Keyboard Navigation"
      >
        {shelves.map((shelf) => (
          <div key={shelf.id} className="accessible-shelf-group" role="group" aria-label={shelf.nameEn}>
            {shelf.books.map((b) => (
              <button
                key={b.id}
                type="button"
                id={`kbd-book-${b.id}`}
                className={`accessible-book-item-btn ${selectedBook?.id === b.id ? 'is-focused' : ''}`}
                onClick={() => onSelectBook(b)}
                onFocus={() => {
                  if (interactionRef.current.hoveredBookId !== b.id) {
                    if (interactionRef.current.hoveredBookId) {
                      bookMeshesRef.current.get(interactionRef.current.hoveredBookId)?.setHovered(false);
                    }
                    interactionRef.current.hoveredBookId = b.id;
                    bookMeshesRef.current.get(b.id)?.setHovered(true);
                  }
                }}
                onBlur={() => {
                  if (interactionRef.current.hoveredBookId === b.id) {
                    bookMeshesRef.current.get(b.id)?.setHovered(false);
                    interactionRef.current.hoveredBookId = null;
                  }
                }}
                aria-label={`Select Book: ${isTamil && b.titleTa ? b.titleTa : b.titleEn} - ${b.syllabusTag}`}
                tabIndex={0}
              >
                <span>{b.titleEn}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
