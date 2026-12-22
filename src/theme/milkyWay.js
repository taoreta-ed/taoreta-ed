/**
 * Fondo "Milky Way" del laboratorio de Misty (taoreta-ed/misty: apps/lab/src/painted-sky.js),
 * en versión de noche y de amanecer con la misma composición. La semilla fija hace que cada
 * render sea idéntico.
 *
 * Es estático a propósito: animar algo detrás del cristal obligaría al navegador a recalcular
 * el desenfoque de cada panel en cada cuadro.
 *
 * El texto debe leerse encima: las zonas grandes no pasan de los colores que Misty verifica en
 * packages/tokens/scripts/check-contrast.mjs. Si cambias los de aquí, revisa el contraste.
 */

/** Generador con semilla (mulberry32) → función que devuelve 0..1 */
function createRandom(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rgb = (c, alpha = 1) => `rgba(${c.map(Math.round).join(', ')}, ${alpha})`;

/** Ruido suave sumado en varias octavas → función (x, y) que devuelve ~0..1 */
function createNoise(random) {
  const SIZE = 64;
  const grid = Float32Array.from({ length: SIZE * SIZE }, random);
  const at = (x, y) => grid[(y & (SIZE - 1)) * SIZE + (x & (SIZE - 1))];
  const smooth = (t) => t * t * (3 - 2 * t);
  const value = (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const u = smooth(x - xi);
    const v = smooth(y - yi);
    const top = at(xi, yi) * (1 - u) + at(xi + 1, yi) * u;
    const bottom = at(xi, yi + 1) * (1 - u) + at(xi + 1, yi + 1) * u;
    return top * (1 - v) + bottom * v;
  };
  return (x, y) => {
    let sum = 0;
    let amplitude = 0.5;
    for (let octave = 0; octave < 5; octave++) {
      sum += value(x, y) * amplitude;
      x = x * 2 + 17.3;
      y = y * 2 + 9.1;
      amplitude /= 2;
    }
    return sum / 0.97;
  };
}

const MILKY_WAY = {
  // Noche con bruma: sin negros puros y con estrellas suaves, para no estorbar al texto.
  dark: {
    sky: { top: [24, 29, 58], bottom: [36, 40, 76] },
    haze: [64, 63, 108],
    core: [82, 72, 98],
    stars: [
      [118, 126, 162],
      [106, 120, 168],
      [130, 120, 142],
    ],
    halo: [110, 124, 172, 0.3],
  },
  // Amanecer: la galaxia sigue visible, en perla y rosa, sobre un cielo azul pálido.
  light: {
    sky: { top: [166, 190, 238], bottom: [204, 210, 246] },
    haze: [226, 212, 248],
    core: [255, 226, 222],
    stars: [
      [255, 255, 255],
      [255, 255, 255],
      [255, 248, 232],
    ],
    halo: [255, 255, 255, 0.7],
  },
};
const HAZE_SCALE = 3; // la bruma es suave: basta calcularla a un tercio de la resolución

export function paintMilkyWay(canvas, width, height, theme) {
  const { sky, haze: hazeColor, core: coreColor, stars, halo: haloColor } = MILKY_WAY[theme];
  const random = createRandom(7);
  const noise = createNoise(random);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // La galaxia cruza la pantalla de abajo a la izquierda a arriba a la derecha.
  const unit = Math.hypot(width, height);
  const normal = [height / unit, width / unit];
  const bandAt = (x, y) => {
    const u = x / unit;
    const v = y / unit;
    const bend = (noise(u * 3 + 5, v * 3) - 0.5) * 0.16;
    const distance = ((x - width / 2) * normal[0] + (y - height / 2) * normal[1]) / unit + bend;
    const clouds = noise(u * 9, v * 9 + 20);
    const glow = Math.exp(-((distance / 0.15) ** 2)) * (0.35 + 0.95 * clouds);
    // Franjas de polvo oscuro parten el núcleo brillante, como la Gran Grieta.
    const dust = clamp01((noise(u * 13 + 40, v * 13) - 0.47) * 5) * Math.exp(-((distance / 0.07) ** 2));
    return { glow: clamp01(glow * (1 - 0.72 * dust)), core: Math.exp(-((distance / 0.065) ** 2)) * (1 - dust) * clouds };
  };

  const haze = document.createElement('canvas');
  haze.width = Math.ceil(width / HAZE_SCALE);
  haze.height = Math.ceil(height / HAZE_SCALE);
  const hazeCtx = haze.getContext('2d');
  const image = hazeCtx.createImageData(haze.width, haze.height);
  for (let y = 0, i = 0; y < haze.height; y++) {
    for (let x = 0; x < haze.width; x++, i += 4) {
      const { glow, core } = bandAt(x * HAZE_SCALE, y * HAZE_SCALE);
      const color = mix(mix(mix(sky.top, sky.bottom, y / haze.height), hazeColor, glow * 0.85), coreColor, clamp01(core * 1.25));
      const grain = random() - 0.5; // disimula las bandas de color de 8 bits
      for (let c = 0; c < 3; c++) image.data[i + c] = color[c] + grain;
      image.data[i + 3] = 255;
    }
  }
  hazeCtx.putImageData(image, 0, 0);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(haze, 0, 0, haze.width * HAZE_SCALE, haze.height * HAZE_SCALE);

  const star = (x, y, radius, alpha) => {
    ctx.fillStyle = rgb(stars[Math.floor(random() * stars.length)], alpha);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  };

  // Polvo de estrellas: puntos tenues que se juntan a lo largo de la galaxia.
  const area = width * height;
  for (let n = 0; n < area / 90; n++) {
    const x = random() * width;
    const y = random() * height;
    if (random() < 0.07 + bandAt(x, y).glow * 0.75) star(x, y, 0.3 + random() * 0.35, 0.2 + random() * 0.4);
  }
  // Estrellas de campo, casi todas pequeñas.
  for (let n = 0; n < area / 4200; n++) {
    const size = random() ** 4;
    star(random() * width, random() * height, 0.5 + size * 0.9, 0.5 + random() * 0.5);
  }
  // Unas pocas brillantes con halo.
  for (let n = 0; n < area / 75000; n++) {
    const x = random() * width;
    const y = random() * height;
    const halo = ctx.createRadialGradient(x, y, 0, x, y, 7);
    halo.addColorStop(0, rgb(haloColor.slice(0, 3), haloColor[3]));
    halo.addColorStop(1, rgb(haloColor.slice(0, 3), 0));
    ctx.fillStyle = halo;
    ctx.fillRect(x - 7, y - 7, 14, 14);
    star(x, y, 1.3, 1);
  }
}
