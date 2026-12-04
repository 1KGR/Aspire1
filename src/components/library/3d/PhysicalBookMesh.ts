/**
 * ASPIRE1 SMART LIBRARY 2.0 — REAL 3D PHYSICAL BOOK OBJECT
 * Constructs a multi-part 3D book mesh with realistic thickness,
 * front cover, beveled spine, recessed page block, and gold foil materials.
 * Enhanced with localized illumination, warm exposure, commanding focus state,
 * and cinematic book-opening cover swing mechanism.
 */

import * as THREE from 'three';
import { BookDefinition, BookVisualState } from './library3dTypes';
import { BookTextureGenerator } from './BookTextureGenerator';
import { UnitLearningStatus } from '../../../services/journeyService';
import { BookmarkContext } from '../../../services/bookmarkService';

export class PhysicalBookMesh extends THREE.Group {
  public readonly book: BookDefinition;
  public readonly visualState: BookVisualState;
  private readonly baseZ: number;

  private coverMesh: THREE.Mesh;
  private pagesMesh: THREE.Mesh;
  private spineMesh: THREE.Mesh;
  private rimMesh: THREE.LineSegments;
  private frontCoverPivot: THREE.Group;
  private frontCoverMesh: THREE.Mesh;
  private flyleafMesh: THREE.Mesh;
  private ribbonMesh: THREE.Mesh;
  private headbandMesh: THREE.Mesh;
  private tailbandMesh: THREE.Mesh;
  private fanningPagesGroup: THREE.Group;
  private fanningPagePivot1: THREE.Group;
  private fanningPagePivot2: THREE.Group;
  private fanningPageMesh1: THREE.Mesh;
  private fanningPageMesh2: THREE.Mesh;

  private frontMaterial: THREE.MeshStandardMaterial;
  private insideCoverMaterial: THREE.MeshStandardMaterial;
  private insidePageMaterial: THREE.MeshStandardMaterial;
  private spineMaterial: THREE.MeshStandardMaterial;
  private backMaterial: THREE.MeshStandardMaterial;
  private pagesMaterial: THREE.MeshStandardMaterial;
  private rimMaterial: THREE.LineBasicMaterial;
  private ribbonMaterial: THREE.MeshStandardMaterial;
  private bandMaterial: THREE.MeshStandardMaterial;
  private fanningPageMaterial: THREE.MeshStandardMaterial;

  // Book physical dimensions default baseline
  public static readonly BOOK_WIDTH = 1.55;
  public static readonly BOOK_HEIGHT = 2.30;
  public static readonly BOOK_DEPTH = 0.38;

  public readonly bookWidth: number;
  public readonly bookHeight: number;
  public readonly bookDepth: number;
  private isHeroBook: boolean = false;
  private heroPulseTime: number = 0;

  /**
   * Deterministically calculates realistic physical book dimensions based on content volume,
   * total chapters, and subtle natural variance across shelves.
   */
  public static calculateBookDimensions(book: BookDefinition): { width: number; height: number; depth: number } {
    if (book.dimensions) {
      return book.dimensions;
    }
    // Deterministic physical depth based on syllabus weight and chapters
    let depth = PhysicalBookMesh.BOOK_DEPTH;
    if (book.totalChapters >= 10) {
      depth = 0.44; // Comprehensive tome
    } else if (book.totalChapters >= 6) {
      depth = 0.39; // Standard course textbook
    } else if (book.totalChapters > 0) {
      depth = 0.34; // Specialized module monograph
    }

    // Deterministic subtle height & width variation for natural shelf aesthetics
    let hash = 0;
    for (let i = 0; i < book.id.length; i++) {
      hash = (hash << 5) - hash + book.id.charCodeAt(i);
      hash |= 0;
    }
    const heightVariance = (Math.abs(hash) % 5) * 0.02 - 0.04; // -0.04 to +0.04
    const widthVariance = (Math.abs(hash >> 3) % 4) * 0.015 - 0.02; // -0.02 to +0.025

    return {
      width: Math.round((PhysicalBookMesh.BOOK_WIDTH + widthVariance) * 100) / 100,
      height: Math.round((PhysicalBookMesh.BOOK_HEIGHT + heightVariance) * 100) / 100,
      depth: Math.round(depth * 100) / 100,
    };
  }

  constructor(
    book: BookDefinition,
    shelfIndex: number,
    slotIndex: number,
    basePosition: [number, number, number],
    baseRotation: [number, number, number],
    isTamil: boolean = false
  ) {
    super();

    this.book = book;
    this.name = `book_${book.id}`;
    this.baseZ = basePosition[2];

    this.visualState = {
      bookId: book.id,
      shelfIndex,
      slotIndex,
      basePosition: [...basePosition],
      baseRotation: [...baseRotation],
      currentPosition: [...basePosition],
      currentRotation: [...baseRotation],
      isHovered: false,
      isFocused: false,
      isDimmed: false,
      opacity: 1.0,
      focusProgress: 0.0,
      openingProgress: 0.0,
      physicalState: book.physicalState,
      bookmark: book.bookmark,
    };

    const dims = PhysicalBookMesh.calculateBookDimensions(book);
    const W = dims.width;
    const H = dims.height;
    const D = dims.depth;
    this.bookWidth = W;
    this.bookHeight = H;
    this.bookDepth = D;
    const coverOverhang = 0.035;

    // 1. High-Resolution Textures & Physical Materials
    const frontTex = BookTextureGenerator.createFrontCoverTexture(book, isTamil);
    const insideCoverTex = BookTextureGenerator.createInsideCoverTexture(book);
    const insidePageTex = BookTextureGenerator.createInsidePageTexture(book, isTamil);
    const spineTex = BookTextureGenerator.createSpineTexture(book, isTamil);
    const backTex = BookTextureGenerator.createBackCoverTexture(book);
    const pageTex = BookTextureGenerator.createPageBlockTexture();

    // Front Cover with warm emissive tone for high legibility
    this.frontMaterial = new THREE.MeshStandardMaterial({
      map: frontTex,
      roughness: 0.44,
      metalness: 0.14,
      emissive: new THREE.Color(0x24201c),
      emissiveIntensity: 0.95,
    });

    this.insideCoverMaterial = new THREE.MeshStandardMaterial({
      map: insideCoverTex,
      roughness: 0.48,
      metalness: 0.10,
    });

    this.insidePageMaterial = new THREE.MeshStandardMaterial({
      map: insidePageTex,
      roughness: 0.60,
      metalness: 0.04,
      emissive: new THREE.Color(0x201c18),
      emissiveIntensity: 0.75,
    });

    this.spineMaterial = new THREE.MeshStandardMaterial({
      map: spineTex,
      roughness: 0.42,
      metalness: 0.18,
      emissive: new THREE.Color(0x121018),
      emissiveIntensity: 0.6,
    });

    this.backMaterial = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.50,
      metalness: 0.12,
    });

    // High quality ivory paper block with visible strata
    this.pagesMaterial = new THREE.MeshStandardMaterial({
      map: pageTex,
      roughness: 0.75,
      metalness: 0.03,
      color: 0xfbf8ee,
      emissive: new THREE.Color(0x1a1814),
      emissiveIntensity: 0.4,
    });

    // Outer edge cover material (dark rich buckram edge)
    const edgeMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(book.spineColor || '#181620'),
      roughness: 0.48,
      metalness: 0.12,
    });

    // Silk bookmark ribbon material
    this.ribbonMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(book.coverAccent || '#D6A84F'),
      roughness: 0.35,
      metalness: 0.22,
      emissive: new THREE.Color(0x18140a),
      emissiveIntensity: 0.5,
    });

    // Headband / tailband cloth trim material
    this.bandMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(book.coverAccent ? book.coverAccent : '#9A7836'),
      roughness: 0.55,
      metalness: 0.15,
    });

    // Fanning page material
    this.fanningPageMaterial = new THREE.MeshStandardMaterial({
      color: 0xfaf6ec,
      roughness: 0.65,
      metalness: 0.02,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0,
      emissive: new THREE.Color(0x1a1814),
      emissiveIntensity: 0.35,
    });

    // 2. Main Book Chassis (Back Cover, Spines, and Edges)
    const emptyFrontMaterial = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    const coverMaterials = [
      edgeMaterial,        // +X (right edge)
      this.spineMaterial,  // -X (spine)
      edgeMaterial,        // +Y (top edge)
      edgeMaterial,        // -Y (bottom edge)
      emptyFrontMaterial,  // +Z (open front face accommodated by hinged cover)
      this.backMaterial,   // -Z (back cover)
    ];

    const coverGeo = new THREE.BoxGeometry(W, H, D);
    this.coverMesh = new THREE.Mesh(coverGeo, coverMaterials);
    this.coverMesh.castShadow = true;
    this.coverMesh.receiveShadow = true;
    this.add(this.coverMesh);

    // 3. Recessed Interior Page Block
    const pageGeo = new THREE.BoxGeometry(
      W - coverOverhang * 2,
      H - coverOverhang * 2,
      D - 0.045
    );
    this.pagesMesh = new THREE.Mesh(pageGeo, this.pagesMaterial);
    this.pagesMesh.position.set(coverOverhang * 0.7, 0, 0);
    this.pagesMesh.receiveShadow = true;
    this.add(this.pagesMesh);

    // 4. Interior Title Page (Flyleaf revealed upon cover opening)
    const flyleafGeo = new THREE.PlaneGeometry(
      W - coverOverhang * 2 - 0.02,
      H - coverOverhang * 2 - 0.02
    );
    this.flyleafMesh = new THREE.Mesh(flyleafGeo, this.insidePageMaterial);
    this.flyleafMesh.position.set(coverOverhang * 0.7, 0, (D - 0.045) / 2 + 0.002);
    this.add(this.flyleafMesh);

    // 5. Fanning Paper Leaves (Subtle page separation when opening)
    this.fanningPagesGroup = new THREE.Group();
    this.fanningPagesGroup.position.set(-W / 2 + 0.02, 0, (D - 0.045) / 2 + 0.004);

    const fanningLeafGeo = new THREE.PlaneGeometry(
      W - coverOverhang * 2 - 0.03,
      H - coverOverhang * 2 - 0.03
    );

    this.fanningPagePivot1 = new THREE.Group();
    this.fanningPageMesh1 = new THREE.Mesh(fanningLeafGeo, this.fanningPageMaterial);
    this.fanningPageMesh1.position.set((W - coverOverhang * 2 - 0.03) / 2, 0, 0);
    this.fanningPagePivot1.add(this.fanningPageMesh1);

    this.fanningPagePivot2 = new THREE.Group();
    this.fanningPageMesh2 = new THREE.Mesh(fanningLeafGeo, this.fanningPageMaterial);
    this.fanningPageMesh2.position.set((W - coverOverhang * 2 - 0.03) / 2, 0, 0.003);
    this.fanningPagePivot2.add(this.fanningPageMesh2);

    this.fanningPagesGroup.add(this.fanningPagePivot1);
    this.fanningPagesGroup.add(this.fanningPagePivot2);
    this.add(this.fanningPagesGroup);

    // 6. Hinged Front Cover Board (Hinged at left spine edge)
    this.frontCoverPivot = new THREE.Group();
    this.frontCoverPivot.position.set(-W / 2, 0, D / 2);

    const frontBoardThickness = 0.032;
    const frontBoardGeo = new THREE.BoxGeometry(W, H, frontBoardThickness);
    const frontBoardMaterials = [
      edgeMaterial,             // +X
      edgeMaterial,             // -X (hinge edge)
      edgeMaterial,             // +Y
      edgeMaterial,             // -Y
      this.frontMaterial,       // +Z (front cover face)
      this.insideCoverMaterial, // -Z (inside cover paste-down)
    ];

    this.frontCoverMesh = new THREE.Mesh(frontBoardGeo, frontBoardMaterials);
    this.frontCoverMesh.position.set(W / 2, 0, -frontBoardThickness / 2);
    this.frontCoverMesh.castShadow = true;
    this.frontCoverPivot.add(this.frontCoverMesh);
    this.add(this.frontCoverPivot);

    // 7. Gold Bevel / Spine Highlight Wireframe
    const rimGeo = new THREE.EdgesGeometry(coverGeo, 30);
    this.rimMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color(book.coverAccent || '#E5B869'),
      transparent: true,
      opacity: 0.28,
    });
    this.rimMesh = new THREE.LineSegments(rimGeo, this.rimMaterial);
    this.add(this.rimMesh);

    // 8. Curved Spine Cap (Cylindrical Left Edge)
    const spineRadius = D / 2;
    const spineCapGeo = new THREE.CylinderGeometry(
      spineRadius,
      spineRadius,
      H,
      16,
      1,
      false,
      Math.PI / 2,
      Math.PI
    );
    const spineCapMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(book.spineColor || '#181620'),
      roughness: 0.42,
      metalness: 0.18,
    });
    this.spineMesh = new THREE.Mesh(spineCapGeo, spineCapMat);
    this.spineMesh.position.set(-W / 2, 0, 0);
    this.add(this.spineMesh);

    // 9. Authentic Silk Bookmark Ribbon (Draped over top head & cascades down outer page block)
    const ribbonPoints = [
      new THREE.Vector3(0.06, H / 2 - 0.02, 0.04),
      new THREE.Vector3(0.10, H / 2 + 0.04, 0.08),
      new THREE.Vector3(0.18, H / 2 + 0.02, D / 2 + 0.015),
      new THREE.Vector3(0.24, H * 0.15, D / 2 + 0.012),
      new THREE.Vector3(0.28, -H * 0.30, D / 2 + 0.010),
      new THREE.Vector3(0.32, -H / 2 - 0.12, D / 2 + 0.025),
    ];
    const ribbonCurve = new THREE.CatmullRomCurve3(ribbonPoints);
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 24, 0.014, 6, false);
    this.ribbonMesh = new THREE.Mesh(ribbonGeo, this.ribbonMaterial);
    this.ribbonMesh.scale.set(1.8, 1.0, 0.4);
    this.ribbonMesh.castShadow = true;
    this.add(this.ribbonMesh);

    // 10. Headband & Tailband (Bookbinder woven fabric trim at spine notches)
    const bandGeo = new THREE.CylinderGeometry(0.022, 0.022, D - 0.05, 10);
    bandGeo.rotateX(Math.PI / 2);

    this.headbandMesh = new THREE.Mesh(bandGeo, this.bandMaterial);
    this.headbandMesh.position.set(-W / 2 + 0.055, H / 2 - coverOverhang, 0);
    this.add(this.headbandMesh);

    this.tailbandMesh = new THREE.Mesh(bandGeo, this.bandMaterial);
    this.tailbandMesh.position.set(-W / 2 + 0.055, -H / 2 + coverOverhang, 0);
    this.add(this.tailbandMesh);

    // Apply Authentic Physical State from Journey Engine (Section 3)
    this.applyPhysicalState(book.physicalState, book.bookmark);

    // Set initial transform
    this.position.set(...basePosition);
    this.rotation.set(...baseRotation);

    // Attach reference for raycasting
    this.userData = {
      bookId: book.id,
      bookMesh: this,
      isBook: true,
    };
    this.coverMesh.userData = this.userData;
    this.pagesMesh.userData = this.userData;
    this.frontCoverMesh.userData = this.userData;
  }

  /**
   * Apply one of the six authentic physical learning states derived from journeyService (Section 3):
   * UNTOUCHED | LEARNING | PAUSED | WEAK | REVIEW_DUE | MASTERED
   */
  public applyPhysicalState(state?: UnitLearningStatus, bookmark?: BookmarkContext | null): void {
    const physicalState: UnitLearningStatus = state || this.book.physicalState || (
      this.book.masteryStatus === 'MASTERED' ? 'MASTERED' :
      this.book.masteryStatus === 'NEEDS_REVISION' ? 'WEAK' :
      this.book.masteryStatus === 'IN_PROGRESS' ? 'LEARNING' : 'UNTOUCHED'
    );
    this.visualState.physicalState = physicalState;
    this.visualState.bookmark = bookmark || this.book.bookmark;

    let targetZOffset = 0;
    this.ribbonMesh.visible = true;

    switch (physicalState) {
      case 'UNTOUCHED':
        // Recessed in shelf, matte buckram, neutral embossing, no glow, no marker
        targetZOffset = -0.08;
        this.ribbonMesh.visible = false;
        this.frontMaterial.roughness = 0.82;
        this.frontMaterial.metalness = 0.05;
        this.frontMaterial.emissiveIntensity = 0.25;
        this.rimMaterial.opacity = 0.12;
        this.pagesMaterial.color = new THREE.Color(0xF0EAD6);
        this.pagesMaterial.metalness = 0.0;
        this.pagesMaterial.roughness = 0.9;
        this.pagesMaterial.emissiveIntensity = 0.0;
        break;

      case 'LEARNING':
        // Physically pulled approximately 15px (0.15) forward, subtle shelf illumination, no neon
        targetZOffset = 0.15;
        this.ribbonMesh.visible = true;
        this.ribbonMaterial.color = new THREE.Color(0xD6A84F);
        this.ribbonMaterial.emissive = new THREE.Color(0x281F0E);
        this.ribbonMaterial.emissiveIntensity = 0.65;
        this.frontMaterial.roughness = 0.44;
        this.frontMaterial.metalness = 0.14;
        this.frontMaterial.emissiveIntensity = 0.88;
        this.rimMaterial.color = new THREE.Color(this.book.coverAccent || '#E5B869');
        this.rimMaterial.opacity = 0.38;
        break;

      case 'PAUSED':
        // Real-looking silk bookmark emerges naturally from page block, position represents stored learning position
        targetZOffset = 0.06;
        this.ribbonMesh.visible = true;
        this.ribbonMaterial.color = new THREE.Color(0xE8D5B5); // Warm silk ivory
        this.ribbonMaterial.emissive = new THREE.Color(0x30281A);
        this.ribbonMaterial.emissiveIntensity = 0.70;
        this.frontMaterial.emissiveIntensity = 0.75;
        this.rimMaterial.opacity = 0.30;
        // Position bookmark ribbon proportional to stored reading progress
        const scrollPct = bookmark?.scrollPercentage ?? 0.5;
        this.ribbonMesh.position.x = THREE.MathUtils.lerp(-0.05, 0.25, scrollPct);
        break;

      case 'WEAK':
        // Restrained crimson silk marker, very subtle crimson spine accent, no flashing warning
        targetZOffset = 0.10;
        this.ribbonMesh.visible = true;
        this.ribbonMaterial.color = new THREE.Color(0xB52B32); // Restrained crimson
        this.ribbonMaterial.emissive = new THREE.Color(0x2E0B0E);
        this.ribbonMaterial.emissiveIntensity = 0.72;
        this.rimMaterial.color = new THREE.Color(0xB52B32);
        this.rimMaterial.opacity = 0.45;
        this.frontMaterial.emissiveIntensity = 0.82;
        break;

      case 'REVIEW_DUE':
        // Subtle warm illumination, warm amber ribbon, no pulsing arcade effect, no fake urgency
        targetZOffset = 0.12;
        this.ribbonMesh.visible = true;
        this.ribbonMaterial.color = new THREE.Color(0xD6A84F);
        this.ribbonMaterial.emissive = new THREE.Color(0x4A3B22);
        this.ribbonMaterial.emissiveIntensity = 0.85;
        this.rimMaterial.color = new THREE.Color(0xF0C05A);
        this.rimMaterial.opacity = 0.48;
        this.frontMaterial.emissive = new THREE.Color(0x32281E);
        this.frontMaterial.emissiveIntensity = 1.05;
        break;

      case 'MASTERED':
        // Restrained gold seal, subtle gilt page edge, premium physical material treatment
        targetZOffset = 0.08;
        this.ribbonMesh.visible = true;
        this.ribbonMaterial.color = new THREE.Color(0xF0C05A);
        this.ribbonMaterial.emissive = new THREE.Color(0x352810);
        this.ribbonMaterial.emissiveIntensity = 0.95;
        this.rimMaterial.color = new THREE.Color(0xFFDF7A);
        this.rimMaterial.opacity = 0.65;
        this.frontMaterial.emissiveIntensity = 1.15;
        // Gilded Gold Page Edges
        this.pagesMaterial.color = new THREE.Color(0xE5C158);
        this.pagesMaterial.metalness = 0.88;
        this.pagesMaterial.roughness = 0.25;
        this.pagesMaterial.emissive = new THREE.Color(0x302508);
        this.pagesMaterial.emissiveIntensity = 0.55;
        break;
    }

    this.visualState.basePosition[2] = this.baseZ + targetZOffset;
    if (!this.visualState.isFocused) {
      this.position.z = this.visualState.basePosition[2];
    }
  }

  public setHovered(isHovered: boolean): void {
    if (this.visualState.isFocused) return;
    this.visualState.isHovered = isHovered;

    if (isHovered) {
      this.rimMaterial.opacity = 0.75;
      this.frontMaterial.emissiveIntensity = 1.05;
      this.ribbonMaterial.emissiveIntensity = 0.85;
    } else if (this.isHeroBook && !this.visualState.isDimmed) {
      this.rimMaterial.opacity = 0.52;
      this.frontMaterial.emissiveIntensity = 1.0;
      this.ribbonMaterial.emissiveIntensity = 0.75;
    } else {
      this.rimMaterial.opacity = 0.28;
      this.frontMaterial.emissiveIntensity = 0.85;
      this.ribbonMaterial.emissiveIntensity = 0.5;
    }
  }

  public setHero(isHero: boolean): void {
    this.isHeroBook = isHero;
    if (this.visualState.isFocused) return;
    if (isHero) {
      this.rimMaterial.opacity = 0.52;
      this.ribbonMaterial.emissiveIntensity = 0.78;
      this.frontMaterial.emissiveIntensity = 1.02;
    } else if (!this.visualState.isHovered && !this.visualState.isDimmed) {
      this.rimMaterial.opacity = 0.28;
      this.ribbonMaterial.emissiveIntensity = 0.5;
      this.frontMaterial.emissiveIntensity = 0.85;
    }
  }

  public setDimmed(isDimmed: boolean): void {
    this.visualState.isDimmed = isDimmed;
    const targetOpacity = isDimmed ? 0.22 : 1.0;

    // Subtly quiet down non-selected books while retaining shelf recognition
    this.frontMaterial.opacity = targetOpacity;
    this.frontMaterial.transparent = isDimmed;
    this.frontMaterial.emissiveIntensity = isDimmed ? 0.12 : 0.85;

    this.insideCoverMaterial.opacity = targetOpacity;
    this.insideCoverMaterial.transparent = isDimmed;

    this.insidePageMaterial.opacity = targetOpacity;
    this.insidePageMaterial.transparent = isDimmed;

    this.spineMaterial.opacity = targetOpacity;
    this.spineMaterial.transparent = isDimmed;

    this.backMaterial.opacity = targetOpacity;
    this.backMaterial.transparent = isDimmed;

    this.pagesMaterial.opacity = targetOpacity;
    this.pagesMaterial.transparent = isDimmed;

    this.ribbonMaterial.opacity = targetOpacity;
    this.ribbonMaterial.transparent = isDimmed;

    this.bandMaterial.opacity = targetOpacity;
    this.bandMaterial.transparent = isDimmed;

    this.rimMaterial.opacity = isDimmed ? 0.08 : 0.28;
  }

  public setFocused(isFocused: boolean): void {
    this.visualState.isFocused = isFocused;
    if (isFocused) {
      this.rimMaterial.opacity = 0.95;
      this.frontMaterial.emissive = new THREE.Color(0x2e2822);
      this.frontMaterial.emissiveIntensity = 1.35;
      this.frontMaterial.opacity = 1.0;
      this.frontMaterial.transparent = false;
      this.ribbonMaterial.emissiveIntensity = 0.9;
    } else {
      this.rimMaterial.opacity = 0.28;
      this.frontMaterial.emissive = new THREE.Color(0x24201c);
      this.frontMaterial.emissiveIntensity = 0.95;
      this.ribbonMaterial.emissiveIntensity = 0.5;
      this.setOpening(0.0);
    }
  }

  public setOpening(progress: number): void {
    this.visualState.openingProgress = Math.max(0, Math.min(1, progress));
    const p = this.visualState.openingProgress;

    // Swings front cover open on left spine hinge (~125 degrees)
    const maxOpenAngle = Math.PI * 0.70;
    this.frontCoverPivot.rotation.y = -p * maxOpenAngle;

    // Realistic page fanning separation
    this.fanningPagePivot1.rotation.y = -Math.pow(p, 1.25) * (maxOpenAngle * 0.36);
    this.fanningPagePivot2.rotation.y = -Math.pow(p, 1.6) * (maxOpenAngle * 0.16);

    // Softly illuminate flyleaf and fanning page layers during opening
    this.insidePageMaterial.emissiveIntensity = 0.75 + p * 0.75;
    this.fanningPageMaterial.opacity = p > 0.02 ? Math.min(0.92, p * 1.2) : 0.0;
  }

  public updateAnimation(delta: number): void {
    // Smooth interpolation for hover offset & micro-parallax
    const isHovered = this.visualState.isHovered && !this.visualState.isFocused;
    const isFocused = this.visualState.isFocused;
    const openingProgress = this.visualState.openingProgress || 0.0;

    const targetZ = this.visualState.basePosition[2] + (isHovered ? 0.24 : 0);
    const targetY = this.visualState.basePosition[1] + (isHovered ? 0.09 : 0);
    const targetScale = isFocused ? 1.16 + openingProgress * 0.08 : (isHovered ? 1.025 : 1.0);

    // Subtle rotational parallax on hover (tilts slightly toward learner pointer)
    const targetRotX = this.visualState.baseRotation[0] + (isHovered ? 0.032 : 0);
    const targetRotZ = this.visualState.baseRotation[2] + (isHovered ? 0.026 : 0);
    const targetRotY = this.visualState.baseRotation[1] + (isHovered ? -0.045 : 0);

    if (!isFocused) {
      this.position.z = THREE.MathUtils.lerp(this.position.z, targetZ, delta * 12);
      this.position.y = THREE.MathUtils.lerp(this.position.y, targetY, delta * 12);
      this.rotation.x = THREE.MathUtils.lerp(this.rotation.x, targetRotX, delta * 10);
      this.rotation.z = THREE.MathUtils.lerp(this.rotation.z, targetRotZ, delta * 10);
      this.rotation.y = THREE.MathUtils.lerp(this.rotation.y, targetRotY, delta * 10);

      // Subtle ambient respiration micro-curiosity on the hero book
      if (this.isHeroBook && !isHovered && !this.visualState.isDimmed) {
        this.heroPulseTime += delta * 2.2;
        const pulse = (Math.sin(this.heroPulseTime) + 1) * 0.5;
        this.rimMaterial.opacity = THREE.MathUtils.lerp(this.rimMaterial.opacity, 0.40 + pulse * 0.22, delta * 6);
        this.ribbonMaterial.emissiveIntensity = THREE.MathUtils.lerp(this.ribbonMaterial.emissiveIntensity, 0.62 + pulse * 0.22, delta * 6);
      }
    }

    const currentScale = this.scale.x;
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale, delta * 10);
    this.scale.set(newScale, newScale, newScale);
  }

  public dispose(): void {
    this.coverMesh.geometry.dispose();
    this.pagesMesh.geometry.dispose();
    this.spineMesh.geometry.dispose();
    this.rimMesh.geometry.dispose();
    this.frontCoverMesh.geometry.dispose();
    this.flyleafMesh.geometry.dispose();
    this.ribbonMesh.geometry.dispose();
    this.headbandMesh.geometry.dispose();
    this.tailbandMesh.geometry.dispose();
    this.fanningPageMesh1.geometry.dispose();
    this.fanningPageMesh2.geometry.dispose();

    this.frontMaterial.dispose();
    this.insideCoverMaterial.dispose();
    this.insidePageMaterial.dispose();
    this.spineMaterial.dispose();
    this.backMaterial.dispose();
    this.pagesMaterial.dispose();
    this.rimMaterial.dispose();
    this.ribbonMaterial.dispose();
    this.bandMaterial.dispose();
    this.fanningPageMaterial.dispose();
  }
}
