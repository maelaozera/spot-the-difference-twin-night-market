// scene-bakery.js — Level 2: Dapur Kue Pagi (the morning cake kitchen).
// drawBakery(ctx, altered) paints one 600x560 panel; the altered right
// panel carries the seven differences from levels.js: clock hands, jam
// colour, curtain heart patch, oven-mitt colour, plant flower colour,
// missing cupcake cherry, and heart-shaped teapot steam.

import {
  circle, ellipse, line, mulberry32, rect, ring, roundRect, sparkle,
  star, text, triangle, verticalGradient,
} from './draw-helpers.js';

function wallAndFloor(ctx) {
  verticalGradient(ctx, 0, 0, 600, 470, [[0, '#fff3df'], [0.7, '#ffe3c2'], [1, '#ffd9ae']]);
  // Subtle wallpaper dots.
  const rand = mulberry32(1357);
  for (let i = 0; i < 130; i++) {
    circle(ctx, rand() * 600, rand() * 440, 2.2, 'rgba(232,170,110,0.28)');
  }
  rect(ctx, 0, 438, 600, 10, '#d99a63');
  // Chequered floor.
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 12; col++) {
      const x = col * 50 + (row % 2) * 25 - 25;
      const y = 448 + row * 38;
      rect(ctx, x, y, 50, 38, (col + row) % 2 ? '#e8b48a' : '#f7d9b8');
    }
  }
  // Woven rug in the foreground.
  ellipse(ctx, 330, 528, 190, 30, '#c96a7a');
  ellipse(ctx, 330, 528, 160, 23, '#e08a96');
  ellipse(ctx, 330, 528, 124, 16, '#f2b8c1');
}

function bunting(ctx) {
  const colors = ['#ff8fab', '#ffd166', '#6be3c3', '#8ecbff', '#ff9e6b'];
  ctx.beginPath();
  ctx.moveTo(-4, 18);
  ctx.quadraticCurveTo(300, 66, 604, 14);
  ctx.strokeStyle = '#b57a3e';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13;
    const x = (1 - t) * (1 - t) * -4 + 2 * (1 - t) * t * 300 + t * t * 604;
    const y = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 66 + t * t * 14;
    triangle(ctx, x - 15, y, x + 15, y, x, y + 30, colors[i % colors.length]);
  }
}

function windowWithCurtains(ctx, altered) {
  // Arched window, morning sun over green hills.
  roundRect(ctx, 30, 44, 182, 218, 26, '#a06a38');
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(40, 54, 162, 198, 20);
  ctx.clip();
  verticalGradient(ctx, 40, 54, 162, 198, [[0, '#aee3ff'], [0.65, '#dff6ff'], [1, '#fff3c4']]);
  circle(ctx, 158, 102, 24, '#ffd94d');
  circle(ctx, 158, 102, 32, 'rgba(255,217,77,0.3)');
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    line(ctx, 158 + Math.cos(ang) * 30, 102 + Math.sin(ang) * 30,
      158 + Math.cos(ang) * 40, 102 + Math.sin(ang) * 40, '#f5b93f', 3.4);
  }
  ellipse(ctx, 84, 96, 30, 13, 'rgba(255,255,255,0.92)');
  ellipse(ctx, 106, 88, 22, 11, 'rgba(255,255,255,0.92)');
  ellipse(ctx, 40, 252, 110, 52, '#7ed957');
  ellipse(ctx, 196, 258, 104, 58, '#57b84a');
  for (const [x, y] of [[70, 222], [118, 236], [166, 224]]) {
    circle(ctx, x, y, 4, '#ff8fab');
    circle(ctx, x + 14, y + 8, 3.4, '#ffd166');
  }
  ctx.restore();
  line(ctx, 121, 54, 121, 252, '#a06a38', 6);
  line(ctx, 40, 152, 202, 152, '#a06a38', 6);
  // Curtains with scalloped inner edges and tie-backs.
  for (const side of [0, 1]) {
    const x = side === 0 ? 30 : 168;
    ctx.beginPath();
    ctx.moveTo(x, 44);
    ctx.lineTo(x + 44, 44);
    ctx.quadraticCurveTo(x + (side === 0 ? 26 : 18), 150, x + 40, 262);
    ctx.lineTo(x, 262);
    ctx.closePath();
    ctx.fillStyle = '#ff8fab';
    ctx.fill();
    ctx.strokeStyle = 'rgba(176,74,110,0.55)';
    ctx.lineWidth = 2.4;
    for (let i = 1; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 11, 50);
      ctx.quadraticCurveTo(x + i * 9, 150, x + i * 10, 256);
      ctx.stroke();
    }
    circle(ctx, x + (side === 0 ? 36 : 8), 206, 6, '#ffd166');
  }
  if (!altered) {
    // Heart patch sewn on the left curtain.
    ctx.save();
    ctx.translate(64, 186);
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.bezierCurveTo(-20, -4, -12, -20, 0, -9);
    ctx.bezierCurveTo(12, -20, 20, -4, 0, 12);
    ctx.fillStyle = '#e84a5f';
    ctx.fill();
    ctx.strokeStyle = '#fff6e0';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.restore();
  }
  rect(ctx, 22, 260, 198, 12, '#b57a3e');
}

function wallClock(ctx, altered) {
  circle(ctx, 300, 92, 46, '#a06a38');
  circle(ctx, 300, 92, 40, '#fffaf0');
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    line(ctx, 300 + Math.cos(ang) * 33, 92 + Math.sin(ang) * 33,
      300 + Math.cos(ang) * (big ? 26 : 29), 92 + Math.sin(ang) * (big ? 26 : 29),
      '#8a5a33', big ? 3.6 : 2);
  }
  // Hour hand near nine in both; minute hand moves from :05 to :35.
  const hourAng = -Math.PI / 2 + (9.1 / 12) * Math.PI * 2;
  line(ctx, 300, 92, 300 + Math.cos(hourAng) * 20, 92 + Math.sin(hourAng) * 20, '#4a2c1a', 5);
  const minAng = -Math.PI / 2 + ((altered ? 35 : 5) / 60) * Math.PI * 2;
  line(ctx, 300, 92, 300 + Math.cos(minAng) * 30, 92 + Math.sin(minAng) * 30, '#e84a5f', 4);
  circle(ctx, 300, 92, 4.6, '#4a2c1a');
  text(ctx, 'DAPUR KUE', 300, 152, 'bold 13px "Trebuchet MS", sans-serif', '#b57a3e');
}

function shelves(ctx, altered) {
  for (const y of [142, 222]) {
    rect(ctx, 390, y, 178, 9, '#a06a38');
    triangle(ctx, 402, y + 9, 402, y + 26, 420, y + 9, '#8a5a33');
    triangle(ctx, 556, y + 9, 556, y + 26, 538, y + 9, '#8a5a33');
  }
  // Top shelf: jam jars — the middle one changes flavour on the right.
  const jars = [
    { x: 424, c: '#ffb84d' },
    { x: 478, c: altered ? '#57b84a' : '#e84a5f' },
    { x: 532, c: '#8e6bc8' },
  ];
  for (const jar of jars) {
    roundRect(ctx, jar.x - 19, 96, 38, 46, 9, jar.c);
    rect(ctx, jar.x - 15, 86, 30, 11, '#c94f6d');
    ellipse(ctx, jar.x - 8, 114, 5, 13, 'rgba(255,255,255,0.45)');
    circle(ctx, jar.x, 122, 9, '#fff6e0');
    star(ctx, jar.x, 122, 5.4, '#e8a13c');
  }
  // Bottom shelf: bowls, a cake dome, cookbooks.
  ellipse(ctx, 424, 216, 26, 7, '#8ecbff');
  ctx.beginPath();
  ctx.arc(424, 214, 24, 0, Math.PI);
  ctx.fillStyle = '#5aa7e8';
  ctx.fill();
  ellipse(ctx, 424, 202, 20, 6, '#fff1f6');
  circle(ctx, 424, 196, 5, '#e84a5f');
  ellipse(ctx, 482, 222, 27, 6, '#d9d9e6');
  roundRect(ctx, 462, 196, 40, 24, 6, '#ff8fab');
  ellipse(ctx, 482, 196, 20, 7, '#fff1f6');
  circle(ctx, 482, 188, 5.4, '#e84a5f');
  ctx.beginPath();
  ctx.arc(482, 222, 29, Math.PI, 0);
  ctx.strokeStyle = 'rgba(150,200,230,0.9)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  const bookColors = ['#e84a5f', '#1fa8a0', '#f5a623'];
  bookColors.forEach((c, i) => {
    roundRect(ctx, 524 + i * 15, 182 + (i % 2) * 5, 13, 40 - (i % 2) * 5, 2, c);
    rect(ctx, 527 + i * 15, 190 + (i % 2) * 5, 7, 3, 'rgba(255,255,255,0.8)');
  });
}

function hangingPans(ctx) {
  line(ctx, 238, 176, 366, 176, '#8a5a33', 5);
  const pans = [
    { x: 262, r: 21, c: '#5a6b7d' },
    { x: 306, r: 25, c: '#c96a4a' },
    { x: 350, r: 19, c: '#5a6b7d' },
  ];
  for (const pan of pans) {
    line(ctx, pan.x, 176, pan.x, 196, '#4a2c1a', 4);
    circle(ctx, pan.x, 196 + pan.r, pan.r, pan.c);
    circle(ctx, pan.x, 196 + pan.r, pan.r * 0.72, 'rgba(255,255,255,0.22)');
    circle(ctx, pan.x - pan.r * 0.3, 196 + pan.r * 0.62, pan.r * 0.2, 'rgba(255,255,255,0.5)');
  }
  // Wooden spoon and whisk between the pans.
  line(ctx, 284, 176, 284, 224, '#c98a4b', 5);
  ellipse(ctx, 284, 234, 8, 12, '#d9a05f');
  line(ctx, 330, 176, 330, 206, '#8a5a33', 4);
  ctx.strokeStyle = '#9db4c6';
  ctx.lineWidth = 2.2;
  for (const dx of [-8, 0, 8]) {
    ctx.beginPath();
    ctx.moveTo(330, 206);
    ctx.quadraticCurveTo(330 + dx * 1.7, 226, 330, 242);
    ctx.stroke();
  }
}

function chalkMenu(ctx) {
  roundRect(ctx, 438, 252, 130, 102, 8, '#6e4525');
  roundRect(ctx, 446, 260, 114, 86, 5, '#33524a');
  text(ctx, 'MENU PAGI', 503, 278, 'bold 14px "Trebuchet MS", sans-serif', '#ffe9a8');
  const rows = ['bolu pandan', 'roti susu', 'teh melati'];
  rows.forEach((row, i) => {
    text(ctx, row, 458, 302 + i * 17, '12px "Trebuchet MS", sans-serif', '#eafff4', 'left');
    text(ctx, `${8 + i * 2}k`, 548, 302 + i * 17, 'bold 12px "Trebuchet MS", sans-serif', '#ffd166', 'right');
  });
}

function ovenAndPlant(ctx, altered) {
  // Plant on a stool: the big flower changes colour on the right.
  rect(ctx, 52, 428, 64, 10, '#a06a38');
  rect(ctx, 60, 438, 8, 44, '#8a5a33');
  rect(ctx, 100, 438, 8, 44, '#8a5a33');
  triangle(ctx, 58, 428, 110, 428, 102, 388, '#c96a4a');
  triangle(ctx, 58, 428, 66, 388, 102, 388, '#d97e57');
  rect(ctx, 56, 380, 56, 12, '#b5563c');
  for (const [dx, dy, r] of [[-24, 366, 15], [0, 352, 18], [24, 366, 15], [-12, 378, 13], [14, 378, 13]]) {
    circle(ctx, 84 + dx, dy, r, '#3d9950');
  }
  const flower = (x, y, petal) => {
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 - Math.PI / 2;
      circle(ctx, x + Math.cos(ang) * 7, y + Math.sin(ang) * 7, 6, petal);
    }
    circle(ctx, x, y, 4.6, '#ffd94d');
  };
  flower(84, 354, altered ? '#ffd166' : '#ff8fab');
  flower(60, 374, '#c39bff');
  flower(108, 374, '#8ecbff');
  // Oven with a glowing window of bread.
  roundRect(ctx, 128, 306, 142, 176, 14, '#7d8ea3');
  roundRect(ctx, 128, 306, 142, 34, 14, '#5a6b7d');
  for (let i = 0; i < 4; i++) {
    circle(ctx, 152 + i * 32, 323, 9, '#33414f');
    line(ctx, 152 + i * 32, 323, 152 + i * 32 + 5, 317, '#ffd166', 2.6);
  }
  roundRect(ctx, 146, 356, 106, 88, 10, '#33414f');
  roundRect(ctx, 154, 364, 90, 72, 8, '#f59a3c');
  ellipse(ctx, 199, 414, 34, 18, '#c96a2e');
  ellipse(ctx, 199, 404, 30, 15, '#e8a34d');
  for (const dx of [-16, 0, 16]) line(ctx, 199 + dx, 396, 199 + dx + 6, 404, '#b5561f', 3);
  line(ctx, 146, 350, 252, 350, '#33414f', 6);
  rect(ctx, 128, 458, 142, 24, '#5a6b7d');
  // Kettle on top.
  ellipse(ctx, 226, 292, 24, 17, '#c94f6d');
  triangle(ctx, 206, 290, 190, 276, 208, 278, '#a83a54');
  ctx.beginPath();
  ctx.arc(226, 284, 17, Math.PI, 0);
  ctx.strokeStyle = '#33414f';
  ctx.lineWidth = 4;
  ctx.stroke();
  circle(ctx, 226, 274, 4.6, '#33414f');
  sparkle(ctx, 188, 264, 6, 'rgba(180,220,255,0.9)');
  // Oven mitt hanging on a hook — red on the left, blue on the right.
  circle(ctx, 150, 306, 4.6, '#8a5a33');
  const mitt = altered ? '#3f7fbf' : '#e84a5f';
  roundRect(ctx, 134, 312, 32, 44, 13, mitt);
  ellipse(ctx, 168, 336, 9, 14, mitt, 0.5);
  rect(ctx, 134, 348, 32, 9, '#fff6e0');
  star(ctx, 150, 332, 8, 'rgba(255,246,224,0.9)');
}

function counter(ctx, altered) {
  rect(ctx, 288, 404, 284, 16, '#b57a3e');
  rect(ctx, 296, 420, 268, 66, '#e8c39a');
  for (let i = 0; i < 4; i++) {
    roundRect(ctx, 310 + i * 66, 432, 54, 42, 6, '#f2d3ac');
    circle(ctx, 337 + i * 66, 453, 4, '#a06a38');
  }
  // Cookie jar.
  roundRect(ctx, 298, 356, 40, 48, 10, 'rgba(190,225,245,0.85)');
  for (const [dx, dy] of [[-9, 384], [8, 390], [0, 372]]) {
    circle(ctx, 318 + dx, dy, 9, '#c98a4b');
    circle(ctx, 318 + dx - 3, dy - 2, 1.8, '#5d3a1e');
    circle(ctx, 318 + dx + 3, dy + 3, 1.8, '#5d3a1e');
  }
  ellipse(ctx, 318, 354, 22, 7, '#c94f6d');
  circle(ctx, 318, 346, 5, '#a83a54');
  // Cupcake plate; the first cupcake loses its cherry on the right.
  ellipse(ctx, 372, 404, 44, 8, '#d9d9e6');
  const cupcakes = [
    { x: 356, frost: '#ff8fab', cherry: !altered },
    { x: 392, frost: '#fff1f6', cherry: true },
  ];
  for (const cup of cupcakes) {
    triangle(ctx, cup.x - 14, 404, cup.x + 14, 404, cup.x + 8, 382, '#c98a4b');
    triangle(ctx, cup.x - 14, 404, cup.x - 8, 382, cup.x + 8, 382, '#b57a3e');
    circle(ctx, cup.x - 8, 380, 9, cup.frost);
    circle(ctx, cup.x + 8, 380, 9, cup.frost);
    circle(ctx, cup.x, 372, 10, cup.frost);
    if (cup.cherry) {
      circle(ctx, cup.x, 360, 6, '#d92638');
      circle(ctx, cup.x - 2, 358, 2, 'rgba(255,255,255,0.7)');
      ctx.beginPath();
      ctx.moveTo(cup.x, 355);
      ctx.quadraticCurveTo(cup.x + 5, 348, cup.x + 9, 347);
      ctx.strokeStyle = '#3d7a35';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  // Teapot; its steam curls into a heart on the right.
  ellipse(ctx, 462, 380, 34, 25, '#1fa8a0');
  ellipse(ctx, 462, 362, 20, 9, '#17857e');
  circle(ctx, 462, 354, 5.4, '#ffd166');
  triangle(ctx, 432, 374, 412, 352, 436, 356, '#17857e');
  ctx.beginPath();
  ctx.arc(498, 378, 15, -1.15, 1.15);
  ctx.strokeStyle = '#17857e';
  ctx.lineWidth = 6;
  ctx.stroke();
  circle(ctx, 450, 376, 4, 'rgba(255,255,255,0.55)');
  circle(ctx, 470, 388, 3.2, 'rgba(255,255,255,0.55)');
  if (altered) {
    ctx.save();
    ctx.translate(442, 314);
    ctx.beginPath();
    ctx.moveTo(0, 15);
    ctx.bezierCurveTo(-24, -3, -14, -24, 0, -11);
    ctx.bezierCurveTo(14, -24, 24, -3, 0, 15);
    ctx.fillStyle = 'rgba(255,143,171,0.9)';
    ctx.fill();
    ctx.restore();
    sparkle(ctx, 418, 296, 6, '#ff8fab');
    sparkle(ctx, 468, 300, 5, '#ff8fab');
  } else {
    ctx.strokeStyle = 'rgba(140,170,200,0.85)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (const dx of [-8, 8]) {
      ctx.beginPath();
      ctx.moveTo(442 + dx, 340);
      ctx.bezierCurveTo(442 + dx - 9, 326, 442 + dx + 9, 316, 442 + dx, 300);
      ctx.stroke();
    }
  }
  // Two mugs and a plate of toast.
  for (const [x, c] of [[528, '#ff8fab'], [556, '#8ecbff']]) {
    roundRect(ctx, x - 12, 380, 24, 24, 5, c);
    ctx.beginPath();
    ctx.arc(x + 14, 392, 7, -1.2, 1.2);
    ctx.strokeStyle = c;
    ctx.lineWidth = 4;
    ctx.stroke();
    ellipse(ctx, x, 380, 12, 3.6, '#7a4a21');
  }
  ellipse(ctx, 318, 420, 30, 6, 'rgba(0,0,0,0.08)');
  // Sleeping cat on the rug, foreground right.
  ellipse(ctx, 512, 522, 44, 19, '#f2c49b');
  circle(ctx, 476, 514, 17, '#f2c49b');
  triangle(ctx, 464, 504, 466, 490, 474, 500, '#f2c49b');
  triangle(ctx, 482, 500, 490, 490, 492, 504, '#f2c49b');
  ctx.strokeStyle = '#b57a3e';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(470, 514, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(486, 514, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  for (const dx of [-6, 8, 22]) {
    ctx.beginPath();
    ctx.arc(512 + dx, 518, 12, Math.PI * 1.05, Math.PI * 1.55);
    ctx.strokeStyle = 'rgba(181,122,62,0.8)';
    ctx.stroke();
  }
  text(ctx, 'z', 458, 492, 'bold 16px "Trebuchet MS", sans-serif', '#b57a3e');
  text(ctx, 'z', 446, 476, 'bold 12px "Trebuchet MS", sans-serif', '#c98a4b');
}

export function drawBakery(ctx, altered) {
  wallAndFloor(ctx);
  windowWithCurtains(ctx, altered);
  wallClock(ctx, altered);
  shelves(ctx, altered);
  hangingPans(ctx);
  chalkMenu(ctx);
  bunting(ctx);
  ovenAndPlant(ctx, altered);
  counter(ctx, altered);
}
