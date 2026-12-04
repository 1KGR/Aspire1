/**
 * ASPIRE1 SMART LIBRARY 2.0 — HIGH-DPI PROCEDURAL BOOK TEXTURE GENERATOR
 * Generates crisp, realistic canvas textures for book front covers, spines,
 * back covers, and paper page blocks with academic clarity and high contrast.
 */

import * as THREE from 'three';
import { BookDefinition } from './library3dTypes';

const textureCache = new Map<string, THREE.CanvasTexture>();

export class BookTextureGenerator {
  /**
   * Generates a high-DPI (768x1152) front cover texture with gold foil framing,
   * high-contrast bold typography, subject marker, and learning state badge.
   */
  public static createFrontCoverTexture(
    book: BookDefinition,
    isTamil: boolean = false
  ): THREE.CanvasTexture {
    const cacheKey = `cover_${book.id}_${isTamil ? 'ta' : 'en'}_${book.masteryStatus}_${book.masteryScore || 0}_v3`;
    if (textureCache.has(cacheKey)) {
      return textureCache.get(cacheKey)!;
    }

    // High-DPI Canvas Resolution (1.5x sharper for crystal-clear readability)
    const width = 768;
    const height = 1152;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      const fallback = new THREE.CanvasTexture(canvas);
      return fallback;
    }

    // 1. Warm Academic Buckram / Leather Base Gradient
    const baseGradient = ctx.createLinearGradient(0, 0, width, height);
    const spineColor = book.spineColor || '#1c1a24';
    baseGradient.addColorStop(0, spineColor);
    baseGradient.addColorStop(0.35, '#262230');
    baseGradient.addColorStop(0.7, '#1b1923');
    baseGradient.addColorStop(1, '#131118');
    ctx.fillStyle = baseGradient;
    ctx.fillRect(0, 0, width, height);

    // Subtle radial light pool in upper-center (soft study lamp illumination)
    const radialLight = ctx.createRadialGradient(
      width / 2,
      height * 0.38,
      40,
      width / 2,
      height * 0.38,
      width * 0.65
    );
    radialLight.addColorStop(0, 'rgba(255, 245, 225, 0.08)');
    radialLight.addColorStop(0.6, 'rgba(255, 240, 210, 0.03)');
    radialLight.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = radialLight;
    ctx.fillRect(0, 0, width, height);

    // 2. Fine Woven Cloth Micro-Texture
    ctx.fillStyle = 'rgba(255, 255, 255, 0.018)';
    for (let x = 0; x < width; x += 6) {
      for (let y = 0; y < height; y += 6) {
        if ((x + y) % 12 === 0) {
          ctx.fillRect(x, y, 3, 3);
        }
      }
    }

    // 3. Left Spine Hinge / Deep Book Crease Shadow
    const hingeGrad = ctx.createLinearGradient(0, 0, 48, 0);
    hingeGrad.addColorStop(0, 'rgba(0, 0, 0, 0.7)');
    hingeGrad.addColorStop(0.35, 'rgba(0, 0, 0, 0.35)');
    hingeGrad.addColorStop(0.65, 'rgba(255, 255, 255, 0.09)');
    hingeGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = hingeGrad;
    ctx.fillRect(0, 0, 48, height);

    // 4. Gold Foil Double Ornamental Border
    const goldAccent = book.coverAccent || '#E5B869';
    ctx.save();
    ctx.strokeStyle = goldAccent;
    ctx.lineWidth = 3.5;
    ctx.strokeRect(52, 52, width - 104, height - 104);

    ctx.strokeStyle = 'rgba(229, 184, 105, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(64, 64, width - 128, height - 128);

    // Corner decorative rosettes & flourishes
    const drawCornerOrnament = (cx: number, cy: number) => {
      ctx.fillStyle = goldAccent;
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = goldAccent;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.stroke();
    };
    drawCornerOrnament(64, 64);
    drawCornerOrnament(width - 64, 64);
    drawCornerOrnament(64, height - 64);
    drawCornerOrnament(width - 64, height - 64);
    ctx.restore();

    // 5. Header: Aspire1 Hallmark & Syllabus Marker
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 2;

    ctx.fillStyle = goldAccent;
    ctx.font = 'bold 21px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '3px';
    ctx.fillText('✦ ASPIRE1 ACADEMIC ✦', width / 2 + 12, 126);

    ctx.fillStyle = '#F5EEDB';
    ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '2px';
    ctx.fillText(book.syllabusTag.toUpperCase(), width / 2 + 12, 168);
    ctx.restore();

    // Thin separator line
    ctx.strokeStyle = 'rgba(229, 184, 105, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(150, 196);
    ctx.lineTo(width - 126, 196);
    ctx.stroke();

    // 6. Center: Main Book Title (BOLD, HIGH-CONTRAST, MAXIMUM READABILITY)
    const rawTitle = isTamil && book.titleTa ? book.titleTa : book.titleEn;
    const title = rawTitle.toUpperCase();
    
    // Choose font size based on title length (commanding presence at desktop distance)
    let titleFontSize = 62;
    if (title.length > 34) titleFontSize = 48;
    else if (title.length > 20) titleFontSize = 54;

    ctx.save();
    // High legibility drop shadow for deep contrast against book cover
    ctx.shadowColor = 'rgba(0, 0, 0, 0.98)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${titleFontSize}px "Plus Jakarta Sans", "Noto Sans Tamil", sans-serif`;
    ctx.letterSpacing = '1.2px';
    ctx.textAlign = 'center';

    // Multi-line word wrap
    const words = title.split(' ');
    let line = '';
    const lines: string[] = [];
    const maxWidth = width - 150;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        lines.push(line.trim());
        line = words[n] + ' ';
      } else {
        line = testLine;
      }
    }
    lines.push(line.trim());

    const lineHeight = titleFontSize + 16;
    const startY = 460 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((l, i) => {
      ctx.fillText(l, width / 2 + 12, startY + i * lineHeight);
    });
    ctx.restore();

    // Subtitle / Tamil Transliteration if in English mode (bright gold for high contrast)
    if (!isTamil && book.titleTa) {
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 2;
      ctx.fillStyle = '#F5C869';
      ctx.font = 'bold 28px "Noto Sans Tamil", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        book.titleTa,
        width / 2 + 12,
        startY + lines.length * lineHeight + 18
      );
      ctx.restore();
    }

    // 7. Middle Badge: Chapters & PYQs
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 6;
    ctx.fillStyle = '#E8E3F0';
    ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '1.8px';
    ctx.textAlign = 'center';
    ctx.fillText(
      `${book.totalChapters} CHAPTERS  •  ${book.pyqCount} AUTHENTIC PYQS`,
      width / 2 + 12,
      720
    );
    ctx.restore();

    // 8. Learning State Badge (Bottom Ledge)
    const badgeY = height - 220;
    let badgeText = 'BEGIN STUDY';
    let badgeColor = '#E0E0E0';
    let badgeBg = 'rgba(255, 255, 255, 0.10)';
    let badgeBorder = 'rgba(255, 255, 255, 0.28)';

    if (book.masteryStatus === 'MASTERED') {
      badgeText = 'MASTERED  100%';
      badgeColor = '#34D399';
      badgeBg = 'rgba(16, 185, 129, 0.25)';
      badgeBorder = 'rgba(52, 211, 153, 0.65)';
    } else if (book.masteryStatus === 'STRONG') {
      badgeText = `STRONG  ${book.masteryScore || 80}%`;
      badgeColor = '#FBBF24';
      badgeBg = 'rgba(245, 158, 11, 0.25)';
      badgeBorder = 'rgba(251, 191, 36, 0.65)';
    } else if (book.masteryStatus === 'IN_PROGRESS') {
      badgeText = `IN PROGRESS  ${book.masteryScore || 45}%`;
      badgeColor = '#FBBF24';
      badgeBg = 'rgba(245, 158, 11, 0.22)';
      badgeBorder = 'rgba(245, 158, 11, 0.60)';
    } else if (book.masteryStatus === 'NEEDS_REVISION') {
      badgeText = 'REVISION DUE';
      badgeColor = '#F87171';
      badgeBg = 'rgba(239, 68, 68, 0.26)';
      badgeBorder = 'rgba(248, 113, 113, 0.65)';
    }

    const badgeWidth = 340;
    const badgeHeight = 52;
    const badgeX = (width - badgeWidth) / 2 + 12;

    ctx.fillStyle = badgeBg;
    ctx.strokeStyle = badgeBorder;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.roundRect(badgeX, badgeY, badgeWidth, badgeHeight, 26);
    ctx.fill();
    ctx.stroke();

    // Status indicator dot with glow
    ctx.save();
    ctx.shadowColor = badgeColor;
    ctx.shadowBlur = 8;
    ctx.fillStyle = badgeColor;
    ctx.beginPath();
    ctx.arc(badgeX + 32, badgeY + badgeHeight / 2, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '1.5px';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(badgeText, width / 2 + 24, badgeY + 33);

    // 9. Standard Source Attribution (Footer)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.font = 'bold 15px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      book.standardSource.length > 46
        ? book.standardSource.substring(0, 44) + '...'
        : book.standardSource,
      width / 2 + 12,
      height - 100
    );

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    textureCache.set(cacheKey, texture);
    return texture;
  }

  /**
   * Generates a realistic spine texture for the book with embossed
   * gold foil accents, vertical title, and publisher stamp.
   */
  public static createSpineTexture(
    book: BookDefinition,
    isTamil: boolean = false
  ): THREE.CanvasTexture {
    const cacheKey = `spine_${book.id}_${isTamil ? 'ta' : 'en'}`;
    if (textureCache.has(cacheKey)) {
      return textureCache.get(cacheKey)!;
    }

    const width = 192;
    const height = 1152;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return new THREE.CanvasTexture(canvas);
    }

    // Cylindrical spine gradient (lighting highlight in center)
    const spineGrad = ctx.createLinearGradient(0, 0, width, 0);
    const baseColor = book.spineColor || '#1c1a24';
    spineGrad.addColorStop(0, '#0c0b10');
    spineGrad.addColorStop(0.3, baseColor);
    spineGrad.addColorStop(0.5, '#353040');
    spineGrad.addColorStop(0.7, baseColor);
    spineGrad.addColorStop(1, '#0c0b10');
    ctx.fillStyle = spineGrad;
    ctx.fillRect(0, 0, width, height);

    // Gold Ribs (Horizontal embossed bars)
    const goldAccent = book.coverAccent || '#E5B869';
    const drawRib = (y: number) => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(16, y - 3, width - 32, 2);
      ctx.fillStyle = goldAccent;
      ctx.fillRect(16, y, width - 32, 5);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.fillRect(16, y + 5, width - 32, 2);
    };

    drawRib(45);
    drawRib(57);
    drawRib(height - 72);
    drawRib(height - 60);

    // Aspire1 Top Star
    ctx.fillStyle = goldAccent;
    ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦', width / 2, 110);

    // Unit Tag
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 15px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '1.5px';
    const unitMatch = book.syllabusTag.match(/UNIT\s*\d+|Part\s*[IVXLCDM]+/i);
    const unitText = unitMatch ? unitMatch[0].toUpperCase() : 'ACADEMIC';
    ctx.fillText(unitText, width / 2, 148);

    // Vertical Book Title
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px "Plus Jakarta Sans", "Noto Sans Tamil", sans-serif';
    ctx.letterSpacing = '2px';
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 2;

    const fullTitle = isTamil && book.titleTa ? book.titleTa : book.titleEn;
    const displayTitle =
      fullTitle.length > 32 ? fullTitle.substring(0, 30) + '...' : fullTitle;
    ctx.fillText(displayTitle.toUpperCase(), 0, 8);
    ctx.restore();

    // Mastery status indicator dot at spine bottom
    let statusColor = '#9CA3AF';
    if (book.masteryStatus === 'MASTERED') statusColor = '#34D399';
    else if (book.masteryStatus === 'STRONG') statusColor = '#FBBF24';
    else if (book.masteryStatus === 'IN_PROGRESS') statusColor = '#F59E0B';
    else if (book.masteryStatus === 'NEEDS_REVISION') statusColor = '#F87171';

    ctx.save();
    ctx.shadowColor = statusColor;
    ctx.shadowBlur = 8;
    ctx.fillStyle = statusColor;
    ctx.beginPath();
    ctx.arc(width / 2, height - 110, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    textureCache.set(cacheKey, texture);
    return texture;
  }

  /**
   * Generates realistic ivory paper block edges texture with fine
   * stratified page strata and gold gilded top edge.
   */
  public static createPageBlockTexture(): THREE.CanvasTexture {
    const cacheKey = 'book_page_block_strata_v2';
    if (textureCache.has(cacheKey)) {
      return textureCache.get(cacheKey)!;
    }

    const width = 512;
    const height = 512;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return new THREE.CanvasTexture(canvas);
    }

    // High quality warm cream/ivory academic paper base
    ctx.fillStyle = '#F6F2E8';
    ctx.fillRect(0, 0, width, height);

    // Fine paper sheet strata (deckle-edge horizontal lines)
    for (let y = 0; y < height; y += 3) {
      const alpha = 0.08 + Math.random() * 0.16;
      ctx.fillStyle = `rgba(130, 115, 95, ${alpha})`;
      ctx.fillRect(0, y, width, 1.5);
    }

    // Gold gilded edge highlight along top
    const gildGrad = ctx.createLinearGradient(0, 0, 0, 48);
    gildGrad.addColorStop(0, 'rgba(229, 184, 105, 0.35)');
    gildGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gildGrad;
    ctx.fillRect(0, 0, width, 48);

    // Lateral edge ambient occlusion
    const edgeShadow = ctx.createLinearGradient(0, 0, width, 0);
    edgeShadow.addColorStop(0, 'rgba(0, 0, 0, 0.30)');
    edgeShadow.addColorStop(0.12, 'rgba(0, 0, 0, 0)');
    edgeShadow.addColorStop(0.88, 'rgba(0, 0, 0, 0)');
    edgeShadow.addColorStop(1, 'rgba(0, 0, 0, 0.30)');
    ctx.fillStyle = edgeShadow;
    ctx.fillRect(0, 0, width, height);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    textureCache.set(cacheKey, texture);
    return texture;
  }

  /**
   * Generates a clean dark back cover texture with embossed seal.
   */
  public static createBackCoverTexture(book: BookDefinition): THREE.CanvasTexture {
    const cacheKey = `back_${book.id}`;
    if (textureCache.has(cacheKey)) {
      return textureCache.get(cacheKey)!;
    }

    const width = 768;
    const height = 1152;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return new THREE.CanvasTexture(canvas);
    }

    const spineColor = book.spineColor || '#1c1a24';
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, '#121118');
    bg.addColorStop(1, spineColor);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle gold framing
    const goldAccent = book.coverAccent || '#E5B869';
    ctx.strokeStyle = 'rgba(229, 184, 105, 0.3)';
    ctx.lineWidth = 2.0;
    ctx.strokeRect(52, 52, width - 104, height - 104);

    // Center hallmark stamp
    ctx.strokeStyle = goldAccent;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 56, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = goldAccent;
    ctx.font = 'bold 32px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦', width / 2, height / 2 + 10);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '2.5px';
    ctx.fillText('ASPIRE1 VERIFIED CURRICULUM', width / 2, height / 2 + 105);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    textureCache.set(cacheKey, texture);
    return texture;
  }

  /**
   * Generates a realistic high-DPI ivory title page texture (flyleaf) revealed when book opens.
   */
  public static createInsidePageTexture(
    book: BookDefinition,
    isTamil: boolean = false
  ): THREE.CanvasTexture {
    const cacheKey = `inside_page_${book.id}_${isTamil ? 'ta' : 'en'}`;
    if (textureCache.has(cacheKey)) {
      return textureCache.get(cacheKey)!;
    }

    const width = 768;
    const height = 1152;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return new THREE.CanvasTexture(canvas);
    }

    // 1. Warm Ivory Parchment
    ctx.fillStyle = '#FAF7EE';
    ctx.fillRect(0, 0, width, height);

    // Left gutter shadow (crease of spine)
    const gutterGrad = ctx.createLinearGradient(0, 0, 70, 0);
    gutterGrad.addColorStop(0, 'rgba(40, 30, 20, 0.28)');
    gutterGrad.addColorStop(0.3, 'rgba(40, 30, 20, 0.12)');
    gutterGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gutterGrad;
    ctx.fillRect(0, 0, 70, height);

    // 2. Elegant Academic Double Border
    const goldAccent = book.coverAccent || '#D6A84F';
    ctx.strokeStyle = 'rgba(180, 140, 60, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(60, 60, width - 120, height - 120);
    ctx.strokeStyle = 'rgba(180, 140, 60, 0.18)';
    ctx.lineWidth = 1.0;
    ctx.strokeRect(70, 70, width - 140, height - 140);

    // 3. Header Hallmark
    ctx.fillStyle = '#8C733E';
    ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '3px';
    ctx.fillText('✦ ASPIRE1 ACADEMIC ✦', width / 2, 130);

    ctx.fillStyle = 'rgba(100, 80, 50, 0.6)';
    ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '2px';
    ctx.fillText(book.syllabusTag.toUpperCase(), width / 2, 160);

    // Divider line
    ctx.strokeStyle = 'rgba(180, 140, 60, 0.3)';
    ctx.beginPath();
    ctx.moveTo(width / 2 - 80, 185);
    ctx.lineTo(width / 2 + 80, 185);
    ctx.stroke();

    // 4. Primary Book Title
    ctx.fillStyle = '#1A1714';
    ctx.font = 'bold 36px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    const mainTitle = isTamil && book.titleTa ? book.titleTa : book.titleEn;
    
    // Multi-line wrap for title
    const words = mainTitle.split(' ');
    let line = '';
    let y = 260;
    for (const w of words) {
      const test = line + w + ' ';
      if (ctx.measureText(test).width > width - 180) {
        ctx.fillText(line.trim(), width / 2, y);
        line = w + ' ';
        y += 46;
      } else {
        line = test;
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), width / 2, y);
      y += 46;
    }

    // Subtitle
    if (isTamil && book.titleTa && book.titleEn !== book.titleTa) {
      ctx.fillStyle = '#8C733E';
      ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(book.titleEn, width / 2, y);
      y += 36;
    }

    // 5. Chapter 1 Heading
    y = Math.max(y + 30, 480);
    ctx.fillStyle = '#B48C3C';
    ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '1.5px';
    ctx.fillText('CHAPTER I • FOUNDATIONAL CONCEPTS', width / 2, y);

    // 6. Key Concepts Overview
    y += 40;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#2D2820';
    ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
    if (book.keyConcepts && book.keyConcepts.length > 0) {
      book.keyConcepts.slice(0, 4).forEach((kc, i) => {
        ctx.fillText(`§ ${i + 1}.  ${kc}`, 110, y);
        y += 34;
      });
    }

    // 7. Standard Source & Footer Seal
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(80, 70, 60, 0.7)';
    ctx.font = 'italic 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(book.standardSource || 'Official Standard Examination Source', width / 2, height - 120);

    ctx.fillStyle = '#B48C3C';
    ctx.font = 'bold 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('CLICK TO ENTER LEARNING SESSION', width / 2, height - 90);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    textureCache.set(cacheKey, texture);
    return texture;
  }

  /**
   * Generates a rich dark endpaper paste-down for the inside front cover.
   */
  public static createInsideCoverTexture(book: BookDefinition): THREE.CanvasTexture {
    const cacheKey = `inside_cover_${book.id}`;
    if (textureCache.has(cacheKey)) {
      return textureCache.get(cacheKey)!;
    }

    const width = 512;
    const height = 768;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return new THREE.CanvasTexture(canvas);
    }

    // Dark marbled buckram
    ctx.fillStyle = '#14121A';
    ctx.fillRect(0, 0, width, height);

    // Subtle diamond / chevron endpaper pattern
    ctx.strokeStyle = 'rgba(214, 168, 79, 0.08)';
    ctx.lineWidth = 1;
    const step = 32;
    for (let x = -height; x < width + height; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x, height);
      ctx.lineTo(x + height, 0);
      ctx.stroke();
    }

    // Spine hinge edge shadow
    const hingeShadow = ctx.createLinearGradient(width, 0, width - 40, 0);
    hingeShadow.addColorStop(0, 'rgba(0, 0, 0, 0.6)');
    hingeShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = hingeShadow;
    ctx.fillRect(width - 40, 0, 40, height);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    textureCache.set(cacheKey, texture);
    return texture;
  }
}
