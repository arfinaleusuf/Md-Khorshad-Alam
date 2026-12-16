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

    // Subtle avatar icon
    ctx.fillStyle = '#9bb0a7';
    ctx.beginPath();
    ctx.arc(cx, cy - radius * 0.22, radius * 0.26, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy + radius * 0.56, radius * 0.52, Math.PI, 0);
    ctx.fill();

    if (placeholderText) {
      ctx.fillStyle = '#044e3b';
      ctx.font = '700 22px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(placeholderText, cx, cy + radius * 0.48);
    }
  }
  ctx.restore();
}

function drawCandidateEmblem(ctx, candidateImg, centerX, centerY, radius) {
  ctx.save();
  // Outer red ring
  ctx.strokeStyle = 'rgba(218, 41, 56, 0.85)';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 12, 0, Math.PI * 2);
  ctx.stroke();

  // Inner white ring
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 3, 0, Math.PI * 2);
  ctx.stroke();

  if (candidateImg) {
    drawCircularPhoto(ctx, candidateImg, centerX, centerY, radius, 1.35);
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
    // Profile Frame Template (1080x1080)
    const bgGrad = ctx.createLinearGradient(0, 0, SIZE, SIZE);
    bgGrad.addColorStop(0, '#022c22');
    bgGrad.addColorStop(0.5, '#006a4e');
    bgGrad.addColorStop(1, '#b21725');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, SIZE, SIZE);

    // Subtle radial highlight
    const glow = ctx.createRadialGradient(SIZE / 2, SIZE / 2 - 20, 80, SIZE / 2, SIZE / 2 - 20, 480);
    glow.addColorStop(0, 'rgba(255,255,255,0.16)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, SIZE, SIZE);

    // Outer decorative rings
    const cx = SIZE / 2;
    const cy = 475;
    const photoRadius = 265;

    ctx.strokeStyle = '#f42a41';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(cx, cy, photoRadius + 24, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, photoRadius + 8, 0, Math.PI * 2);
    ctx.stroke();

    drawCircularPhoto(ctx, userImage, cx, cy, photoRadius, photoZoom, cardData.defaultPhotoText);

    // Top Ribbon
    drawRoundedRect(ctx, 180, 56, 720, 74, 37);
    ctx.fillStyle = '#da2938';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 32px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cardData.frameRibbon, SIZE / 2, 95);

    // Bottom White Badge Card
    drawRoundedRect(ctx, 100, 785, 880, 235, 36);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.fillStyle = '#da2938';
    ctx.font = '700 26px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cardData.supporterTag, SIZE / 2, 835);

    ctx.fillStyle = '#044e3b';
    ctx.font = '700 50px "Noto Serif Bengali", "Hind Siliguri", sans-serif';
    ctx.fillText(cleanName, SIZE / 2, 898);

    const wardAndRole = cleanRole ? `${cleanRole} • ${supporterWard}` : supporterWard;
    drawRoundedRect(ctx, 240, 940, 600, 52, 26);
    ctx.fillStyle = '#006a4e';
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '600 24px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(wardAndRole, SIZE / 2, 967);
  } else {
    // Support Poster Template (1080x1080)
    const bgGrad = ctx.createLinearGradient(0, 0, SIZE, SIZE);
    bgGrad.addColorStop(0, '#022c22');
    bgGrad.addColorStop(0.55, '#044e3b');
    bgGrad.addColorStop(1, '#006a4e');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, SIZE, SIZE);

    // Subtle grid dots
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let gx = 40; gx < SIZE; gx += 44) {
      for (let gy = 40; gy < SIZE; gy += 44) {
        ctx.beginPath();
        ctx.arc(gx, gy, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Candidate portrait emblem on right
    drawCandidateEmblem(ctx, candidateImage, 790, 405, 225);

    // Top left red pill badge
    drawRoundedRect(ctx, 56, 52, 330, 58, 29);
    ctx.fillStyle = '#da2938';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 25px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cardData.topLeftBadge, 221, 82);

    // Top right constituency label
    ctx.fillStyle = '#b7ebd6';
    ctx.font = '600 25px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(cardData.topRightArea, SIZE - 56, 82);

    // Candidate role + name on left
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#fde047';
    ctx.font = '600 30px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cardData.candidateRoleTag, 58, 215);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 76px "Noto Serif Bengali", "Hind Siliguri", sans-serif';
    ctx.fillText(cardData.candidateFirstName, 58, 305);

    ctx.fillStyle = '#a9e3cb';
    ctx.font = '700 76px "Noto Serif Bengali", "Hind Siliguri", sans-serif';
    ctx.fillText(cardData.candidateLastName, 58, 392);

    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = '600 26px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cardData.candidateAreaLine, 58, 448);

    // Quote callout box
    drawRoundedRect(ctx, 58, 495, 500, 152, 22);
    ctx.fillStyle = 'rgba(2, 44, 34, 0.72)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#f8faf8';
    ctx.font = '500 25px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    wrapText(ctx, cardData.posterQuote, 84, 548, 448, 38, 3);

    // Bottom White Supporter Card
    drawRoundedRect(ctx, 52, 685, 976, 338, 38);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    // Circular supporter photo with red & green rings
    const avatarCx = 232;
    const avatarCy = 854;
    const avatarRadius = 132;

    ctx.strokeStyle = '#006a4e';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(avatarCx, avatarCy, avatarRadius + 14, 0, Math.PI * 2);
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
    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = '#da2938';
    ctx.font = '700 26px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cardData.supporterTag, textX, 765);

    ctx.fillStyle = '#044e3b';
    ctx.font = '700 54px "Noto Serif Bengali", "Hind Siliguri", sans-serif';
    ctx.fillText(cleanName, textX, 835, 570);

    if (cleanRole) {
      ctx.fillStyle = '#5a7067';
      ctx.font = '600 26px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
      ctx.fillText(cleanRole, textX, 882, 570);
    }

    // Ward green badge
    const wardBadgeY = cleanRole ? 912 : 885;
    const wardText = `${supporterWard} • ${cardData.candidateFirstName} ${cardData.candidateLastName}`;
    ctx.font = '700 24px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    const badgeWidth = Math.min(Math.max(ctx.measureText(wardText).width + 54, 240), 570);

    drawRoundedRect(ctx, textX, wardBadgeY, badgeWidth, 54, 27);
    ctx.fillStyle = '#006a4e';
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'middle';
    ctx.fillText(wardText, textX + 27, wardBadgeY + 28, badgeWidth - 40);
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1);
  });
}
