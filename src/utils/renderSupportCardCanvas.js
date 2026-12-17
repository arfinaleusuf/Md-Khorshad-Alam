import candidatePortrait from '../assets/candidate-portrait.jpg';

const SIZE = 1080;

function drawRoundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (const word of words) {
    const testLine = current ? `${current} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && current) {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    } else {
      current = testLine;
    }
  }
  if (current) lines.push(current);

  lines.forEach((line, index) => {
    ctx.fillText(line, x, y + index * lineHeight);
  });

  return lines.length;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawCircularPhoto(ctx, image, cx, cy, radius, zoom = 1, placeholderText = '') {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  if (image) {
    const baseScale = Math.max((radius * 2) / image.width, (radius * 2) / image.height);
    const scale = baseScale * zoom;
    const drawW = image.width * scale;
    const drawH = image.height * scale;
    ctx.drawImage(image, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
  } else {
    ctx.fillStyle = '#e6f4ef';
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    ctx.fillStyle = '#8db3a3';
    ctx.beginPath();
    ctx.arc(cx, cy - radius * 0.22, radius * 0.24, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy + radius * 0.56, radius * 0.5, Math.PI, 0);
    ctx.fill();

    if (placeholderText) {
      ctx.fillStyle = '#044e3b';
      ctx.font = '700 22px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(placeholderText, cx, cy + radius * 0.48);
    }
  }
  ctx.restore();
}

function drawCandidateEmblem(ctx, candidateImg, centerX, centerY, radius) {
  ctx.save();

  // Soft crimson + emerald halo glow behind medallion
  const halo = ctx.createRadialGradient(centerX, centerY, radius * 0.6, centerX, centerY, radius + 55);
  halo.addColorStop(0, 'rgba(244, 42, 65, 0.35)');
  halo.addColorStop(0.65, 'rgba(16, 185, 129, 0.2)');
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 55, 0, Math.PI * 2);
  ctx.fill();

  // Outer dashed civic accent ring
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Outer red border
  ctx.strokeStyle = '#da2938';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 10, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp inner white border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 3, 0, Math.PI * 2);
  ctx.stroke();

  if (candidateImg) {
    // Keep zoom near 1.04 so embedded emblem edges are never clipped
    drawCircularPhoto(ctx, candidateImg, centerX, centerY, radius, 1.04);
  }
  ctx.restore();
}

export async function renderSupportCardToBlob({
  template,
  cardData,
  supporterName,
  supporterRole,
  supporterWard,
  photoSrc,
  photoZoom,
}) {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');

  const [userImage, candidateImage] = await Promise.all([
    photoSrc ? loadImage(photoSrc).catch(() => null) : Promise.resolve(null),
    loadImage(candidatePortrait).catch(() => null),
  ]);
  const cleanName = supporterName.trim() || cardData.defaultSupporterName;
  const cleanRole = supporterRole.trim();

  if (template === 'frame') {
    // Studio Profile Frame Template (1080x1080)
    const bgGrad = ctx.createLinearGradient(0, 0, SIZE, SIZE);
    bgGrad.addColorStop(0, '#02241b');
    bgGrad.addColorStop(0.55, '#044e3b');
    bgGrad.addColorStop(1, '#7f1120');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, SIZE, SIZE);

    // Subtle concentric rings in background
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 2;
    [340, 415, 490].forEach((r) => {
      ctx.beginPath();
      ctx.arc(SIZE / 2, 470, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Radiant spotlight behind user portrait
    const glow = ctx.createRadialGradient(SIZE / 2, 470, 80, SIZE / 2, 470, 430);
    glow.addColorStop(0, 'rgba(255,255,255,0.2)');
    glow.addColorStop(0.6, 'rgba(244,42,65,0.16)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, SIZE, SIZE);

    const cx = SIZE / 2;
    const cy = 470;
    const photoRadius = 250;

    // Dual-tone red + green outer frame
    ctx.strokeStyle = '#006a4e';
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.arc(cx, cy, photoRadius + 30, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#f42a41';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx, cy, photoRadius + 16, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx, cy, photoRadius + 5, 0, Math.PI * 2);
    ctx.stroke();

    drawCircularPhoto(ctx, userImage, cx, cy, photoRadius, photoZoom, cardData.defaultPhotoText);

    // Docked candidate badge on top-right of photo ring
    if (candidateImage) {
      drawCircularPhoto(ctx, candidateImage, cx + 225, cy - 175, 92, 1.04);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx + 225, cy - 175, 94, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Top Floating Ribbon
    drawRoundedRect(ctx, 175, 52, 730, 72, 36);
    const ribbonGrad = ctx.createLinearGradient(175, 52, 905, 124);
    ribbonGrad.addColorStop(0, '#c81e2b');
    ribbonGrad.addColorStop(1, '#f42a41');
    ctx.fillStyle = ribbonGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 30px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cardData.frameRibbon, SIZE / 2, 89);

    // Bottom Modern White Card
    drawRoundedRect(ctx, 88, 770, 904, 250, 34);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    // Top red-green gradient bar on bottom card
    drawRoundedRect(ctx, 88, 770, 904, 12, 6);
    const barGrad = ctx.createLinearGradient(88, 770, 992, 770);
    barGrad.addColorStop(0, '#006a4e');
    barGrad.addColorStop(0.5, '#da2938');
    barGrad.addColorStop(1, '#006a4e');
    ctx.fillStyle = barGrad;
    ctx.fill();

    // Supporter pill
    drawRoundedRect(ctx, SIZE / 2 - 140, 800, 280, 42, 21);
    ctx.fillStyle = '#fff1f2';
    ctx.fill();
    ctx.fillStyle = '#da2938';
    ctx.font = '700 22px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cardData.supporterTag, SIZE / 2, 822);

    ctx.fillStyle = '#044e3b';
    ctx.font = '700 50px "Noto Sans Bengali", "Noto Serif Bengali", "Hind Siliguri", sans-serif';
    ctx.fillText(cleanName, SIZE / 2, 892, 820);

    const wardAndRole = cleanRole ? `${cleanRole} • ${supporterWard}` : supporterWard;
    drawRoundedRect(ctx, 210, 938, 660, 54, 27);
    ctx.fillStyle = '#006a4e';
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 24px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(wardAndRole, SIZE / 2, 966, 610);
  } else {
    // Studio Support Poster Template (1080x1080)
    const bgGrad = ctx.createLinearGradient(0, 0, SIZE, SIZE);
    bgGrad.addColorStop(0, '#02241b');
    bgGrad.addColorStop(0.55, '#044e3b');
    bgGrad.addColorStop(1, '#580d17');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, SIZE, SIZE);

    // Subtle architectural grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1.5;
    for (let pos = 54; pos < SIZE; pos += 54) {
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, SIZE);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(SIZE, pos);
      ctx.stroke();
    }

    // Soft top-left emerald glow
    const leftGlow = ctx.createRadialGradient(180, 220, 20, 180, 220, 420);
    leftGlow.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
    leftGlow.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = leftGlow;
    ctx.fillRect(0, 0, SIZE, SIZE);

    // Top-left red badge (auto-sized to fit longer slogans cleanly)
    ctx.font = '700 21px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    const leftPillW = Math.min(Math.max(ctx.measureText(cardData.topLeftBadge).width + 44, 240), 560);
    drawRoundedRect(ctx, 54, 48, leftPillW, 54, 27);
    const pillGrad = ctx.createLinearGradient(54, 48, 54 + leftPillW, 102);
    pillGrad.addColorStop(0, '#c81e2b');
    pillGrad.addColorStop(1, '#f42a41');
    ctx.fillStyle = pillGrad;
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cardData.topLeftBadge, 54 + leftPillW / 2, 76, leftPillW - 30);

    // Top-right glass constituency pill (auto-sized & right-aligned)
    ctx.font = '700 21px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    const rightPillW = Math.min(Math.max(ctx.measureText(cardData.topRightArea).width + 44, 240), 380);
    const rightPillX = SIZE - 54 - rightPillW;
    drawRoundedRect(ctx, rightPillX, 48, rightPillW, 54, 27);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#b7ebd6';
    ctx.textAlign = 'center';
    ctx.fillText(cardData.topRightArea, rightPillX + rightPillW / 2, 76, rightPillW - 30);

    // Larger candidate portrait medallion cleanly positioned below top pill
    drawCandidateEmblem(ctx, candidateImage, 782, 390, 245);

    // Candidate role + name on left
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#fde047';
    ctx.font = '700 29px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cardData.candidateRoleTag, 56, 200);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 66px "Noto Sans Bengali", "Noto Serif Bengali", "Hind Siliguri", sans-serif';
    ctx.fillText(cardData.candidateFirstName, 56, 282, 460);

    ctx.fillStyle = '#9ee8c8';
    ctx.font = '700 62px "Noto Sans Bengali", "Noto Serif Bengali", "Hind Siliguri", sans-serif';
    ctx.fillText(cardData.candidateLastName, 56, 362, 460);

    // Red-green accent bar under candidate name
    drawRoundedRect(ctx, 56, 392, 160, 7, 3.5);
    const lineGrad = ctx.createLinearGradient(56, 392, 216, 392);
    lineGrad.addColorStop(0, '#f42a41');
    lineGrad.addColorStop(1, '#34d399');
    ctx.fillStyle = lineGrad;
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = '600 25px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cardData.candidateAreaLine, 56, 442);

    // Modern Glass Quote Card with Crimson Left Stripe
    drawRoundedRect(ctx, 54, 480, 466, 152, 24);
    ctx.fillStyle = 'rgba(2, 36, 27, 0.72)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.stroke();

    drawRoundedRect(ctx, 54, 500, 8, 112, 4);
    ctx.fillStyle = '#f42a41';
    ctx.fill();

    ctx.fillStyle = '#f8faf8';
    ctx.font = '500 24px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    wrapText(ctx, cardData.posterQuote, 82, 534, 418, 37, 3);

    // Bottom White Supporter Card
    drawRoundedRect(ctx, 50, 678, 980, 350, 38);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    // Subtle top gradient accent on supporter card
    drawRoundedRect(ctx, 50, 678, 980, 12, 6);
    const cardTopGrad = ctx.createLinearGradient(50, 678, 1030, 678);
    cardTopGrad.addColorStop(0, '#006a4e');
    cardTopGrad.addColorStop(0.5, '#da2938');
    cardTopGrad.addColorStop(1, '#006a4e');
    ctx.fillStyle = cardTopGrad;
    ctx.fill();

    // Circular supporter photo with dual emerald + crimson rings
    const avatarCx = 232;
    const avatarCy = 856;
    const avatarRadius = 132;

    ctx.strokeStyle = '#006a4e';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(avatarCx, avatarCy, avatarRadius + 15, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#da2938';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(avatarCx, avatarCy, avatarRadius + 5, 0, Math.PI * 2);
    ctx.stroke();

    drawCircularPhoto(
      ctx,
      userImage,
      avatarCx,
      avatarCy,
      avatarRadius,
      photoZoom,
      cardData.defaultPhotoText
    );

    // Supporter info on right
    const textX = 415;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    // Red pill tag for "গর্বিত সমর্থক"
    drawRoundedRect(ctx, textX, 732, 210, 40, 20);
    ctx.fillStyle = '#fff1f2';
    ctx.fill();
    ctx.fillStyle = '#da2938';
    ctx.font = '700 22px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cardData.supporterTag, textX + 20, 753);

    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#044e3b';
    ctx.font = '700 54px "Noto Sans Bengali", "Noto Serif Bengali", "Hind Siliguri", sans-serif';
    ctx.fillText(cleanName, textX, 838, 570);

    if (cleanRole) {
      ctx.fillStyle = '#5a7067';
      ctx.font = '600 26px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
      ctx.fillText(cleanRole, textX, 886, 570);
    }

    // Ward green gradient badge
    const wardBadgeY = cleanRole ? 916 : 890;
    const wardText = `${supporterWard} • ${cardData.candidateFirstName} ${cardData.candidateLastName}`;
    ctx.font = '700 24px "Noto Sans Bengali", "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    const badgeWidth = Math.min(Math.max(ctx.measureText(wardText).width + 58, 250), 575);

    drawRoundedRect(ctx, textX, wardBadgeY, badgeWidth, 54, 27);
    const wardGrad = ctx.createLinearGradient(textX, wardBadgeY, textX + badgeWidth, wardBadgeY);
    wardGrad.addColorStop(0, '#044e3b');
    wardGrad.addColorStop(1, '#006a4e');
    ctx.fillStyle = wardGrad;
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'middle';
    ctx.fillText(wardText, textX + 28, wardBadgeY + 28, badgeWidth - 44);
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1);
  });
}
