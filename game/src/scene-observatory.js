// scene-observatory.js — Level 3: Taman Observatorium (observatory garden).
// drawObservatory(ctx, altered) paints one 600x560 panel; the altered
// right panel carries the seven differences from levels.js: Saturn's
// ring, a constellation star, the comet, the sleeping owl, telescope
// stripe colour, the dark dome window, and the unlit garden lamp.

import {
  circle, ellipse, glowDot, line, mulberry32, polyline, rect, ring,
  roundRect, sparkle, star, text, triangle, verticalGradient,
} from './draw-helpers.js';

function nightSky(ctx, altered) {
  verticalGradient(ctx, 0, 0, 600, 560, [
    [0, '#0b1e3a'], [0.5, '#14335c'], [0.78, '#1d4a63'], [1, '#256b5e'],
  ]);
  // Milky Way band.
  ctx.save();
  ctx.translate(300, 120);
  ctx.rotate(-0.42);
  const band = ctx.createLinearGradient(0, -46, 0, 46);
  band.addColorStop(0, 'rgba(190,220,255,0)');
  band.addColorStop(0.5, 'rgba(190,220,255,0.20)');
  band.addColorStop(1, 'rgba(190,220,255,0)');
  ctx.fillStyle = band;
  ctx.fillRect(-380, -46, 760, 92);
  ctx.restore();
  const rand = mulberry32(987654);
  for (let i = 0; i < 150; i++) {
    const x = rand() * 600;
    const y = rand() * 360;
    circle(ctx, x, y, 0.7 + rand() * 1.6,
      rand() > 0.25 ? 'rgba(255,250,230,0.9)' : 'rgba(150,225,255,0.85)');
  }
  sparkle(ctx, 330, 52, 7, '#eaffff');
  sparkle(ctx, 566, 150, 6, '#eaffff');
  // Saturn, top left — its ring vanishes on the right.
  if (!altered) {
    ctx.save();
    ctx.translate(104, 96);
    ctx.rotate(-0.32);
    ctx.beginPath();
    ctx.ellipse(0, 0, 58, 15, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#e8c98a';
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, 70, 19, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(232,201,138,0.45)';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
  }
  const planet = ctx.createRadialGradient(92, 82, 6, 104, 96, 38);
  planet.addColorStop(0, '#ffe3ae');
  planet.addColorStop(0.6, '#f2b877');
  planet.addColorStop(1, '#d98a4e');
  ctx.fillStyle = planet;
  ctx.beginPath();
  ctx.arc(104, 96, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(104, 96, 34, 0, Math.PI * 2);
  ctx.clip();
  for (const [y, h, c] of [[78, 7, 'rgba(255,240,210,0.75)'], [94, 8, 'rgba(201,122,62,0.55)'], [110, 6, 'rgba(255,240,210,0.6)']]) {
    rect(ctx, 66, y, 76, h, c);
  }
  ctx.restore();
  if (!altered) {
    // Front half of the ring passes over the planet.
    ctx.save();
    ctx.translate(104, 96);
    ctx.rotate(-0.32);
    ctx.beginPath();
    ctx.ellipse(0, 0, 58, 15, 0, 0.12 * Math.PI, 0.88 * Math.PI);
    ctx.strokeStyle = '#f2d69b';
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.restore();
  }
  // Small teal planet and its moon.
  circle(ctx, 196, 168, 15, '#3fbfae');
  ellipse(ctx, 190, 162, 6, 4, 'rgba(255,255,255,0.5)', -0.5);
  circle(ctx, 224, 150, 5, '#d9e6f2');
  // Comet, top right — only in the left picture.
  if (!altered) {
    const tail = ctx.createLinearGradient(486, 72, 566, 24);
    tail.addColorStop(0, 'rgba(190,240,255,0.95)');
    tail.addColorStop(1, 'rgba(190,240,255,0)');
    ctx.fillStyle = tail;
    ctx.beginPath();
    ctx.moveTo(486, 60);
    ctx.lineTo(572, 18);
    ctx.lineTo(560, 44);
    ctx.lineTo(492, 84);
    ctx.closePath();
    ctx.fill();
    glowDot(ctx, 486, 72, 9, '#ffffff', 'rgba(170,230,255,0.8)');
    sparkle(ctx, 462, 96, 6, '#c8f2ff');
  }
}

function constellation(ctx, altered) {
  const points = [
    [222, 118], [246, 96], [268, 84], [292, 98], [314, 80], [338, 104],
  ];
  const visible = altered ? points.filter((_, i) => i !== 2) : points;
  polyline(ctx, visible, 'rgba(190,230,255,0.55)', 2);
  for (const [x, y] of visible) {
    glowDot(ctx, x, y, 4.6, '#ffffff', 'rgba(170,230,255,0.65)');
    sparkle(ctx, x, y, 9, 'rgba(220,245,255,0.9)');
  }
  // A second, smaller dipper near the horizon.
  const dipper = [[150, 238], [176, 228], [200, 236], [218, 220]];
  polyline(ctx, dipper, 'rgba(190,230,255,0.4)', 1.8);
  for (const [x, y] of dipper) glowDot(ctx, x, y, 3.4, '#eaffff', 'rgba(170,230,255,0.5)');
}

function hillsAndGround(ctx) {
  ellipse(ctx, 60, 452, 260, 96, '#173d33');
  ellipse(ctx, 560, 462, 280, 104, '#14362e');
  verticalGradient(ctx, 0, 430, 600, 130, [[0, '#1d5c46'], [1, '#123c2e']]);
  // Winding stone path from the observatory door.
  const stones = [
    [428, 492, 34], [404, 514, 40], [372, 536, 46], [330, 552, 52],
  ];
  for (const [x, y, w] of stones) ellipse(ctx, x, y, w, 11, 'rgba(220,230,210,0.35)');
  const rand = mulberry32(2468);
  for (let i = 0; i < 46; i++) {
    const x = rand() * 600;
    const y = 452 + rand() * 100;
    line(ctx, x, y, x - 3, y - 9, '#2e8b62', 2.2);
    line(ctx, x, y, x + 3, y - 11, '#35a06e', 2.2);
  }
  for (let i = 0; i < 22; i++) {
    const x = 16 + rand() * 568;
    const y = 468 + rand() * 82;
    circle(ctx, x, y, 3, ['#ff8fab', '#ffd166', '#c39bff', '#ffffff'][i % 4]);
  }
  // Fireflies.
  for (let i = 0; i < 16; i++) {
    glowDot(ctx, 30 + rand() * 540, 360 + rand() * 150, 2.2, '#eaff9e', 'rgba(220,255,140,0.5)');
  }
}

function owlTree(ctx, altered) {
  // Gnarled tree, left.
  ctx.strokeStyle = '#3a2a3f';
  ctx.lineCap = 'round';
  ctx.lineWidth = 26;
  ctx.beginPath();
  ctx.moveTo(74, 486);
  ctx.quadraticCurveTo(84, 396, 76, 322);
  ctx.stroke();
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(78, 356);
  ctx.quadraticCurveTo(130, 330, 188, 326);
  ctx.stroke();
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(76, 330);
  ctx.quadraticCurveTo(44, 292, 30, 252);
  ctx.stroke();
  const canopy = [
    [52, 238, 46], [108, 214, 54], [164, 242, 44], [84, 272, 42], [142, 278, 38],
  ];
  for (const [x, y, r] of canopy) circle(ctx, x, y, r, '#1d5c46');
  for (const [x, y, r] of canopy) circle(ctx, x - 8, y - 10, r * 0.62, '#26735a');
  const rand = mulberry32(1123);
  for (let i = 0; i < 26; i++) {
    circle(ctx, 24 + rand() * 180, 196 + rand() * 110, 3, rand() > 0.5 ? '#35a06e' : '#ffd166');
  }
  // The owl on its branch — awake on the left, asleep on the right.
  const ox = 118;
  const oy = 286;
  ellipse(ctx, ox, oy + 14, 23, 29, '#8a6a4a');
  ellipse(ctx, ox, oy + 22, 14, 19, '#e8d3ae');
  for (const dy of [12, 22, 32]) {
    ctx.beginPath();
    ctx.arc(ox, oy + dy, 9, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = 'rgba(138,106,74,0.8)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
  circle(ctx, ox, oy - 16, 20, '#9a7a54');
  triangle(ctx, ox - 18, oy - 28, ox - 14, oy - 44, ox - 4, oy - 32, '#8a6a4a');
  triangle(ctx, ox + 18, oy - 28, ox + 14, oy - 44, ox + 4, oy - 32, '#8a6a4a');
  circle(ctx, ox - 8, oy - 18, 8.6, '#f7ecd4');
  circle(ctx, ox + 8, oy - 18, 8.6, '#f7ecd4');
  if (altered) {
    ctx.strokeStyle = '#4a3520';
    ctx.lineWidth = 2.8;
    for (const dx of [-8, 8]) {
      ctx.beginPath();
      ctx.arc(ox + dx, oy - 20, 5.4, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }
    text(ctx, 'z', ox + 30, oy - 44, 'bold 17px "Trebuchet MS", sans-serif', '#aee3ff');
    text(ctx, 'z', ox + 44, oy - 60, 'bold 12px "Trebuchet MS", sans-serif', '#aee3ff');
  } else {
    circle(ctx, ox - 8, oy - 18, 4.4, '#2b2135');
    circle(ctx, ox + 8, oy - 18, 4.4, '#2b2135');
    circle(ctx, ox - 9.6, oy - 19.6, 1.5, '#ffffff');
    circle(ctx, ox + 6.4, oy - 19.6, 1.5, '#ffffff');
  }
  triangle(ctx, ox - 4, oy - 10, ox + 4, oy - 10, ox, oy - 4, '#f5a623');
  ellipse(ctx, ox - 22, oy + 16, 8, 20, '#7a5c3e', 0.35);
  ellipse(ctx, ox + 22, oy + 16, 8, 20, '#7a5c3e', -0.35);
  line(ctx, ox - 8, oy + 42, ox - 8, oy + 48, '#f5a623', 3.4);
  line(ctx, ox + 8, oy + 42, ox + 8, oy + 48, '#f5a623', 3.4);
  // Hanging star lantern from the branch tip.
  line(ctx, 186, 326, 186, 350, 'rgba(255,255,255,0.7)', 1.8);
  star(ctx, 186, 362, 13, '#ffd166');
  glowDot(ctx, 186, 362, 4, '#fff6d8', 'rgba(255,220,140,0.7)');
}

function observatory(ctx, altered) {
  // Walls and dome.
  rect(ctx, 380, 330, 180, 150, '#e8e0d0');
  rect(ctx, 380, 330, 180, 16, '#cbbfa5');
  for (let i = 0; i < 5; i++) line(ctx, 380, 372 + i * 26, 560, 372 + i * 26, 'rgba(160,140,110,0.4)', 2);
  ctx.beginPath();
  ctx.arc(470, 332, 94, Math.PI, 0);
  ctx.fillStyle = '#3f6d8e';
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(470, 332, 94, Math.PI, 0);
  ctx.clip();
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.ellipse(470, 332, Math.abs(i) * 26 + 8, 94, 0, Math.PI, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20,50,74,0.55)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  ellipse(ctx, 428, 268, 42, 20, 'rgba(255,255,255,0.18)', -0.5);
  ctx.restore();
  // Dome slit, open toward the telescope.
  ctx.save();
  ctx.translate(470, 332);
  ctx.rotate(-0.72);
  roundRect(ctx, -17, -96, 34, 96, 12, '#10263c');
  ctx.restore();
  circle(ctx, 470, 234, 7, '#ffd166');
  line(ctx, 470, 234, 470, 216, '#ffd166', 3);
  star(ctx, 470, 208, 8, '#ffd166');
  // Telescope tube pointing up-left; its stripe changes colour.
  ctx.save();
  ctx.translate(458, 292);
  ctx.rotate(Math.atan2(158 - 292, 338 - 458));
  const tubeLength = Math.hypot(338 - 458, 158 - 292);
  roundRect(ctx, 0, -17, tubeLength, 34, 10, '#e8e0d0');
  rect(ctx, tubeLength * 0.52, -17, 17, 34, altered ? '#e84a5f' : '#1fa8a0');
  rect(ctx, tubeLength * 0.2, -17, 10, 34, '#3f6d8e');
  roundRect(ctx, tubeLength - 12, -20, 16, 40, 6, '#2b4a63');
  ellipse(ctx, tubeLength + 3, 0, 5, 15, '#aee3ff');
  roundRect(ctx, -16, -8, 18, 16, 5, '#2b4a63');
  ctx.restore();
  circle(ctx, 458, 292, 15, '#2b4a63');
  circle(ctx, 458, 292, 7, '#ffd166');
  // Round dome window — lit on the left, dark on the right.
  circle(ctx, 470, 302, 17, '#2b4a63');
  circle(ctx, 470, 302, 13, altered ? '#16324a' : '#ffd94d');
  if (!altered) glowDot(ctx, 470, 302, 6, '#fff3b0', 'rgba(255,217,77,0.65)');
  line(ctx, 457, 302, 483, 302, '#2b4a63', 3);
  line(ctx, 470, 289, 470, 315, '#2b4a63', 3);
  // Door, steps, wall lantern, ivy.
  roundRect(ctx, 404, 398, 46, 82, 18, '#6e4525');
  roundRect(ctx, 411, 406, 32, 74, 13, '#8a5a33');
  circle(ctx, 436, 444, 4, '#ffd166');
  rect(ctx, 396, 480, 62, 9, '#cbbfa5');
  glowDot(ctx, 470, 392, 5, '#fff6d8', 'rgba(255,220,140,0.75)');
  roundRect(ctx, 461, 380, 18, 24, 4, '#2b4a63');
  rect(ctx, 464, 384, 12, 16, '#ffd94d');
  const rand = mulberry32(555);
  for (let i = 0; i < 30; i++) {
    const x = 516 + rand() * 42;
    const y = 356 + rand() * 118;
    circle(ctx, x, y, 6 + rand() * 6, rand() > 0.4 ? '#2e8b62' : '#35a06e');
  }
  for (let i = 0; i < 7; i++) circle(ctx, 520 + rand() * 36, 366 + rand() * 100, 3.2, '#ff8fab');
  // Small square window, always lit.
  roundRect(ctx, 520, 386, 30, 36, 5, '#2b4a63');
  rect(ctx, 524, 390, 22, 28, '#ffd94d');
  line(ctx, 535, 390, 535, 418, '#2b4a63', 3);
}

function gardenFurniture(ctx, altered) {
  // Bench facing the sky.
  for (const dy of [0, 13]) roundRect(ctx, 206, 438 + dy, 104, 9, 4, '#8a5a33');
  roundRect(ctx, 200, 464, 116, 10, 4, '#a06a38');
  rect(ctx, 212, 474, 9, 26, '#4a3520');
  rect(ctx, 296, 474, 9, 26, '#4a3520');
  // A forgotten scarf and a mug on the bench.
  polyline(ctx, [[232, 464], [252, 458], [270, 464]], '#e84a5f', 7);
  roundRect(ctx, 282, 448, 15, 16, 3, '#ffd166');
  // Signpost.
  rect(ctx, 262, 384, 9, 66, '#5d3a1e');
  roundRect(ctx, 196, 358, 142, 30, 7, '#3d2b1f');
  roundRect(ctx, 200, 362, 134, 22, 5, '#fff6e0');
  text(ctx, 'OBSERVATORIUM', 267, 374, 'bold 13px "Trebuchet MS", sans-serif', '#4a2c1a');
  // Picket fence along the back.
  ctx.fillStyle = 'rgba(232,224,208,0.85)';
  for (let x = 8; x < 372; x += 26) {
    if (x > 180 && x < 330) continue;
    rect(ctx, x, 428, 9, 42, 'rgba(232,224,208,0.8)');
    triangle(ctx, x, 428, x + 9, 428, x + 4.5, 418, 'rgba(232,224,208,0.8)');
  }
  rect(ctx, 0, 442, 186, 6, 'rgba(232,224,208,0.7)');
  // Bushes with flowers.
  for (const [x, y, r] of [[150, 500, 34], [196, 512, 28], [352, 506, 30], [566, 508, 36]]) {
    circle(ctx, x, y, r, '#1d5c46');
    circle(ctx, x - r * 0.4, y - r * 0.4, r * 0.62, '#26735a');
    for (let i = 0; i < 6; i++) {
      const ang = i * 1.13 + x;
      circle(ctx, x + Math.cos(ang) * r * 0.62, y + Math.sin(ang) * r * 0.45, 3.6,
        ['#ff8fab', '#ffd166', '#c39bff'][i % 3]);
    }
  }
  // Two garden lamps; the right-hand one is out on the altered panel.
  const lamp = (x, y, lit) => {
    rect(ctx, x - 3, y + 16, 6, 84, '#22364a');
    ellipse(ctx, x, y + 102, 14, 5, '#22364a');
    roundRect(ctx, x - 13, y - 16, 26, 34, 7, '#22364a');
    roundRect(ctx, x - 9, y - 12, 18, 26, 5, lit ? '#ffd94d' : '#39506a');
    triangle(ctx, x - 16, y - 16, x + 16, y - 16, x, y - 30, '#22364a');
    if (lit) glowDot(ctx, x, y + 1, 7, '#fff6d8', 'rgba(255,220,140,0.8)');
  };
  lamp(196, 414, true);
  lamp(486, 398, !altered);
}

export function drawObservatory(ctx, altered) {
  nightSky(ctx, altered);
  constellation(ctx, altered);
  hillsAndGround(ctx);
  owlTree(ctx, altered);
  observatory(ctx, altered);
  gardenFurniture(ctx, altered);
}
