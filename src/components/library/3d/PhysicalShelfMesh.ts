/**
 * ASPIRE1 SMART LIBRARY 2.0 — PHYSICAL 3D ACADEMIC BOOKCASE ARCHITECTURE
 * Renders complete architectural bookcase bays:
 * - Solid dark walnut shelf plank with beveled brass front trim
 * - Acoustic fluted walnut backboard (eliminating black void)
 * - Vertical bookcase stiles (left & right upright pillars with brass inlay)
 * - Overhead shelf cove overhang
 * - Grounding contact shadow planes beneath each book position
 * - Engraved brass category plaque
 * - Decorative bronze bookends for compact shelves
 */

import * as THREE from 'three';
import { ShelfDefinition } from './library3dTypes';

let sharedBackboardTexture: THREE.CanvasTexture | null = null;
let sharedContactShadowTexture: THREE.CanvasTexture | null = null;

export class PhysicalShelfMesh extends THREE.Group {
  public readonly shelfDef: ShelfDefinition;
  private plankMesh: THREE.Mesh;
  private brassTrimMesh: THREE.Mesh;
  private labelPlateMesh: THREE.Mesh;
  private labelTexture: THREE.CanvasTexture;

  // Bookcase Enclosure Elements
  private backWallMesh: THREE.Mesh;
  private leftStileMesh: THREE.Mesh;
  private rightStileMesh: THREE.Mesh;
  private leftBrassInlay: THREE.Mesh;
  private rightBrassInlay: THREE.Mesh;
  private topCoveMesh: THREE.Mesh;
  private shadowPlanes: THREE.Mesh[] = [];
  private bookends: THREE.Mesh[] = [];

  constructor(
    shelfDef: ShelfDefinition,
    shelfWidth: number = 12.0,
    bookSpacingX: number = 1.82
  ) {
    super();
    this.shelfDef = shelfDef;
    this.name = `shelf_${shelfDef.id}`;

    const depth = 2.2;
    const thickness = 0.32;
    const bayHeight = 3.6;

    // Shared Materials
    const walnutMaterial = new THREE.MeshStandardMaterial({
      color: 0x16151c,
      roughness: 0.52,
      metalness: 0.16,
    });

    const brassMaterial = new THREE.MeshStandardMaterial({
      color: 0xe5b869,
      roughness: 0.32,
      metalness: 0.88,
    });

    // 1. Solid Dark Walnut Shelf Plank
    const plankGeo = new THREE.BoxGeometry(shelfWidth, thickness, depth);
    this.plankMesh = new THREE.Mesh(plankGeo, walnutMaterial);
    this.plankMesh.position.set(0, -thickness / 2, 0);
    this.plankMesh.receiveShadow = true;
    this.add(this.plankMesh);

    // 2. Front Brass Bullnose Trim
    const trimGeo = new THREE.BoxGeometry(shelfWidth, 0.05, 0.05);
    this.brassTrimMesh = new THREE.Mesh(trimGeo, brassMaterial);
    this.brassTrimMesh.position.set(0, 0, depth / 2);
    this.add(this.brassTrimMesh);

    // 3. Category Label Plaque (Heavy Engraved Brass Plate)
    this.labelTexture = this.createLabelPlateTexture(shelfDef);
    const plateWidth = Math.min(shelfWidth * 0.50, 3.8);
    const plateHeight = 0.32;
    const plateGeo = new THREE.PlaneGeometry(plateWidth, plateHeight);
    const plateMat = new THREE.MeshStandardMaterial({
      map: this.labelTexture,
      roughness: 0.30,
      metalness: 0.65,
    });
    this.labelPlateMesh = new THREE.Mesh(plateGeo, plateMat);
    this.labelPlateMesh.position.set(0, -thickness / 2, depth / 2 + 0.015);
    this.add(this.labelPlateMesh);

    // 4. Acoustic Fluted Walnut Backboard (Eliminates Empty Black Void)
    if (!sharedBackboardTexture) {
      sharedBackboardTexture = this.createBackboardTexture();
    }
    const backGeo = new THREE.PlaneGeometry(shelfWidth, bayHeight);
    const backMat = new THREE.MeshStandardMaterial({
      map: sharedBackboardTexture,
      roughness: 0.68,
      metalness: 0.12,
    });
    this.backWallMesh = new THREE.Mesh(backGeo, backMat);
    this.backWallMesh.position.set(0, bayHeight / 2 - thickness / 2, -depth / 2 + 0.05);
    this.backWallMesh.receiveShadow = true;
    this.add(this.backWallMesh);

    // 5. Left & Right Vertical Bookcase Stiles (Pillars framing the bay)
    const stileThickness = 0.28;
    const stileGeo = new THREE.BoxGeometry(stileThickness, bayHeight, depth + 0.08);

    this.leftStileMesh = new THREE.Mesh(stileGeo, walnutMaterial);
    this.leftStileMesh.position.set(-shelfWidth / 2 + stileThickness / 2, bayHeight / 2 - thickness / 2, 0.04);
    this.leftStileMesh.castShadow = true;
    this.leftStileMesh.receiveShadow = true;
    this.add(this.leftStileMesh);

    this.rightStileMesh = new THREE.Mesh(stileGeo, walnutMaterial);
    this.rightStileMesh.position.set(shelfWidth / 2 - stileThickness / 2, bayHeight / 2 - thickness / 2, 0.04);
    this.rightStileMesh.castShadow = true;
    this.rightStileMesh.receiveShadow = true;
    this.add(this.rightStileMesh);

    // Thin vertical brass inlays on uprights
    const inlayGeo = new THREE.BoxGeometry(0.02, bayHeight, 0.02);
    this.leftBrassInlay = new THREE.Mesh(inlayGeo, brassMaterial);
    this.leftBrassInlay.position.set(
      -shelfWidth / 2 + stileThickness / 2,
      bayHeight / 2 - thickness / 2,
      depth / 2 + 0.05
    );
    this.add(this.leftBrassInlay);

    this.rightBrassInlay = new THREE.Mesh(inlayGeo, brassMaterial);
    this.rightBrassInlay.position.set(
      shelfWidth / 2 - stileThickness / 2,
      bayHeight / 2 - thickness / 2,
      depth / 2 + 0.05
    );
    this.add(this.rightBrassInlay);

    // 6. Overhead Shelf Cove (Upper tier soffit plank)
    const coveThickness = 0.22;
    const coveGeo = new THREE.BoxGeometry(shelfWidth, coveThickness, depth);
    this.topCoveMesh = new THREE.Mesh(coveGeo, walnutMaterial);
    this.topCoveMesh.position.set(0, bayHeight - thickness / 2, 0);
    this.topCoveMesh.castShadow = true;
    this.add(this.topCoveMesh);

    // 7. Grounding Contact Shadow Planes Beneath Books
    if (!sharedContactShadowTexture) {
      sharedContactShadowTexture = this.createContactShadowTexture();
    }
    const shadowGeo = new THREE.PlaneGeometry(1.68, 0.72);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: sharedContactShadowTexture,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    });

    const bookCount = shelfDef.books.length;
    shelfDef.books.forEach((_, slotIndex) => {
      const posX = (slotIndex - (bookCount - 1) / 2) * bookSpacingX;
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.set(posX, 0.005, 0.12);
      this.add(shadowMesh);
      this.shadowPlanes.push(shadowMesh);
    });

    // 8. Decorative Bronze Bookends for compact shelves (1 or 2 books)
    if (bookCount > 0 && bookCount <= 2) {
      const bookendSpan = (bookCount * bookSpacingX) / 2 + 0.28;
      const bookendGeo = new THREE.BoxGeometry(0.18, 1.4, 0.7);
      const bookendMat = new THREE.MeshStandardMaterial({
        color: 0x3d2b1f,
        roughness: 0.35,
        metalness: 0.75,
      });

      // Left Bookend
      const leftEnd = new THREE.Mesh(bookendGeo, bookendMat);
      leftEnd.position.set(-bookendSpan, 0.7, 0.12);
      this.add(leftEnd);
      this.bookends.push(leftEnd);

      // Right Bookend
      const rightEnd = new THREE.Mesh(bookendGeo, bookendMat);
      rightEnd.position.set(bookendSpan, 0.7, 0.12);
      this.add(rightEnd);
      this.bookends.push(rightEnd);
    }

    // Set initial position
    this.position.set(0, shelfDef.shelfY, 0);
  }

  /**
   * Generates a rich, warm engraved brass category plaque texture.
   * Dynamically measures and auto-scales text so Tamil and English titles never clip.
   */
  private createLabelPlateTexture(shelfDef: ShelfDefinition): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 104;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      // Dark polished brass base gradient
      const grad = ctx.createLinearGradient(0, 0, 1024, 0);
      grad.addColorStop(0, '#16130d');
      grad.addColorStop(0.15, '#2e2617');
      grad.addColorStop(0.5, '#453922');
      grad.addColorStop(0.85, '#2e2617');
      grad.addColorStop(1, '#16130d');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 104);

      // Gold engraved borders
      ctx.strokeStyle = '#E5B869';
      ctx.lineWidth = 3;
      ctx.strokeRect(6, 6, 1012, 92);

      ctx.strokeStyle = 'rgba(229, 184, 105, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(12, 12, 1000, 80);

      // Category Name & Syllabus Code
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;

      const rawLabel = `${shelfDef.nameEn.toUpperCase()}  •  ${shelfDef.syllabusCode}`;
      
      // Responsive dynamic font sizing: measure text and scale down so it never overflows or clips
      let fontSize = 26;
      ctx.font = `bold ${fontSize}px "Plus Jakarta Sans", "Noto Sans Tamil", sans-serif`;
      
      const maxTextWidth = 940; // 1024 - 84 margin
      while (ctx.measureText(rawLabel).width > maxTextWidth && fontSize > 15) {
        fontSize -= 1;
        ctx.font = `bold ${fontSize}px "Plus Jakarta Sans", "Noto Sans Tamil", sans-serif`;
      }

      ctx.fillStyle = '#FFF8E7';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(rawLabel, 512, 52);
      ctx.restore();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  /**
   * Generates fluted dark walnut panel texture for the bookcase rear wall.
   */
  private createBackboardTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      // Deep acoustic walnut tone
      ctx.fillStyle = '#111015';
      ctx.fillRect(0, 0, 512, 512);

      // Vertical fluted wood slats
      const slatWidth = 16;
      for (let x = 0; x < 512; x += slatWidth) {
        const slatGrad = ctx.createLinearGradient(x, 0, x + slatWidth, 0);
        slatGrad.addColorStop(0, 'rgba(30, 27, 36, 0.9)');
        slatGrad.addColorStop(0.5, 'rgba(42, 38, 50, 0.95)');
        slatGrad.addColorStop(0.95, 'rgba(22, 20, 28, 0.9)');
        slatGrad.addColorStop(1, 'rgba(5, 5, 8, 0.95)');
        ctx.fillStyle = slatGrad;
        ctx.fillRect(x, 0, slatWidth, 512);
      }

      // Vertical ambient shadow gradient (darker at bottom and top)
      const vertShadow = ctx.createLinearGradient(0, 0, 0, 512);
      vertShadow.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
      vertShadow.addColorStop(0.2, 'rgba(0, 0, 0, 0)');
      vertShadow.addColorStop(0.8, 'rgba(0, 0, 0, 0)');
      vertShadow.addColorStop(1, 'rgba(0, 0, 0, 0.75)');
      ctx.fillStyle = vertShadow;
      ctx.fillRect(0, 0, 512, 512);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(4, 2);
    return texture;
  }

  /**
   * Generates a soft radial gradient contact shadow texture for books.
   */
  private createContactShadowTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      ctx.clearRect(0, 0, 256, 128);
      const rad = ctx.createRadialGradient(128, 64, 10, 128, 64, 110);
      rad.addColorStop(0, 'rgba(0, 0, 0, 0.92)');
      rad.addColorStop(0.35, 'rgba(0, 0, 0, 0.65)');
      rad.addColorStop(0.7, 'rgba(0, 0, 0, 0.25)');
      rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, 256, 128);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  public dispose(): void {
    this.plankMesh.geometry.dispose();
    (this.plankMesh.material as THREE.Material).dispose();

    this.brassTrimMesh.geometry.dispose();
    (this.brassTrimMesh.material as THREE.Material).dispose();

    this.labelPlateMesh.geometry.dispose();
    (this.labelPlateMesh.material as THREE.Material).dispose();
    this.labelTexture.dispose();

    this.backWallMesh.geometry.dispose();
    (this.backWallMesh.material as THREE.Material).dispose();

    this.leftStileMesh.geometry.dispose();
    (this.leftStileMesh.material as THREE.Material).dispose();
    this.rightStileMesh.geometry.dispose();
    (this.rightStileMesh.material as THREE.Material).dispose();

    this.leftBrassInlay.geometry.dispose();
    (this.leftBrassInlay.material as THREE.Material).dispose();
    this.rightBrassInlay.geometry.dispose();
    (this.rightBrassInlay.material as THREE.Material).dispose();

    this.topCoveMesh.geometry.dispose();
    (this.topCoveMesh.material as THREE.Material).dispose();

    this.shadowPlanes.forEach((mesh) => {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    });
    this.shadowPlanes = [];

    this.bookends.forEach((mesh) => {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    });
    this.bookends = [];
  }
}
