// draw-helpers.js — small canvas primitives and a seeded random generator.
// Every scene is drawn procedurally from these; there are no image assets,
// and a fixed seed keeps both panels (and screenshots) byte-stable.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ring(ctx, x, y, r, stroke, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function strokeRoundRect(ctx, x, y, w, h, r, stroke, width) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function polyline(ctx, points, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

export function star(ctx, x, y, r, fill, points = 5, innerRatio = 0.48) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * innerRatio;
    const ang = -Math.PI / 2 + (i * Math.PI) / points;
    const px = x + Math.cos(ang) * rad;
    const py = y + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function sparkle(ctx, x, y, r, fill) {
  star(ctx, x, y, r, fill, 4, 0.22);
}

export function text(ctx, str, x, y, font, fill, align = 'center') {
  ctx.font = font;
  ctx.fillStyle = fill;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

export function verticalGradient(ctx, x, y, w, h, stops) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  for (const [offset, color] of stops) grad.addColorStop(offset, color);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  return grad;
}

export function glowDot(ctx, x, y, r, core, halo) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
  grad.addColorStop(0, halo);
  grad.addColorStop(1, 'rgba(255, 220, 150, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
  ctx.fill();
  circle(ctx, x, y, r, core);
}

// A hanging paper lantern: ribbed oval body, caps, tassel, warm halo.
export function lantern(ctx, x, y, r, body, rib) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r * 2.6);
  grad.addColorStop(0, 'rgba(255, 214, 140, 0.5)');
  grad.addColorStop(1, 'rgba(255, 214, 140, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
  ctx.fill();
  ellipse(ctx, x, y, r, r * 0.82, body);
  ctx.strokeStyle = rib;
  ctx.lineWidth = 1.6;
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * Math.sqrt(1 - f * f) * 0.98), r * 0.82, 0, 0, Math.PI * 2);
    ctx.globalAlpha = 0.35;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  rect(ctx, x - r * 0.34, y - r * 0.95, r * 0.68, r * 0.22, '#7a4a21');
  rect(ctx, x - r * 0.34, y + r * 0.74, r * 0.68, r * 0.2, '#7a4a21');
  line(ctx, x, y + r * 0.94, x, y + r * 1.35, '#e8b34b', 2.4);
  circle(ctx, x, y + r * 1.42, r * 0.13, '#e8b34b');
}

// Striped awning with a scalloped hem, drawn over a stall front.
export function awning(ctx, x, y, w, h, colorA, colorB, stripes = 8, flipStripe = -1) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    let fill = i % 2 === 0 ? colorA : colorB;
    if (i === flipStripe) fill = i % 2 === 0 ? colorB : colorA;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y);
    ctx.lineTo(x + (i + 1) * sw, y);
    ctx.lineTo(x + (i + 1) * sw + 6, y + h);
    ctx.lineTo(x + i * sw - 6, y + h);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + i * sw + sw / 2, y + h, sw / 2, 0, Math.PI);
    ctx.fillStyle = fill;
    ctx.fill();
  }
}

// A sitting cat silhouette with ears, tail curl, eyes and an optional bell.
export function sittingCat(ctx, x, y, s, fur, belly, withBell) {
  ctx.strokeStyle = fur;
  ctx.lineWidth = 7 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x + 26 * s, y - 6 * s, 20 * s, Math.PI * 0.15, Math.PI * 1.25);
  ctx.stroke();
  ellipse(ctx, x, y - 18 * s, 21 * s, 26 * s, fur);
  ellipse(ctx, x, y - 12 * s, 12 * s, 18 * s, belly);
  circle(ctx, x, y - 52 * s, 17 * s, fur);
  triangle(ctx, x - 15 * s, y - 62 * s, x - 12 * s, y - 80 * s, x - 3 * s, y - 66 * s, fur);
  triangle(ctx, x + 15 * s, y - 62 * s, x + 12 * s, y - 80 * s, x + 3 * s, y - 66 * s, fur);
  triangle(ctx, x - 12 * s, y - 64 * s, x - 11 * s, y - 74 * s, x - 6 * s, y - 66 * s, '#f2a7b8');
  triangle(ctx, x + 12 * s, y - 64 * s, x + 11 * s, y - 74 * s, x + 6 * s, y - 66 * s, '#f2a7b8');
  circle(ctx, x - 6 * s, y - 54 * s, 2.4 * s, '#2b2135');
  circle(ctx, x + 6 * s, y - 54 * s, 2.4 * s, '#2b2135');
  triangle(ctx, x - 2.4 * s, y - 48 * s, x + 2.4 * s, y - 48 * s, x, y - 45 * s, '#e56b8c');
  ctx.strokeStyle = 'rgba(43, 33, 53, 0.55)';
  ctx.lineWidth = 1.3 * s;
  for (const side of [-1, 1]) {
    line(ctx, x + side * 8 * s, y - 47 * s, x + side * 20 * s, y - 49 * s, 'rgba(43,33,53,0.55)', 1.3 * s);
    line(ctx, x + side * 8 * s, y - 44 * s, x + side * 19 * s, y - 41 * s, 'rgba(43,33,53,0.55)', 1.3 * s);
  }
  ellipse(ctx, x - 13 * s, y + 6 * s, 9 * s, 5 * s, fur);
  ellipse(ctx, x + 13 * s, y + 6 * s, 9 * s, 5 * s, fur);
  if (withBell) {
    ctx.beginPath();
    ctx.arc(x, y - 38 * s, 13 * s, Math.PI * 0.15, Math.PI * 0.85);
    ctx.strokeStyle = '#c73e5a';
    ctx.lineWidth = 4.5 * s;
    ctx.stroke();
    circle(ctx, x, y - 26 * s, 5 * s, '#f4c542');
    circle(ctx, x - 1.6 * s, y - 28 * s, 1.6 * s, '#fff3c4');
  }
}
