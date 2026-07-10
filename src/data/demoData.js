/**
 * Demo Data Generator
 * Creates synthetic sample images and pre-loaded results for demo mode.
 */

/**
 * Generate a synthetic cotton plant image as a data URL.
 */
export function generatePlantImage() {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 480;
  const ctx = canvas.getContext("2d");

  // Sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 200);
  skyGrad.addColorStop(0, "#87CEEB");
  skyGrad.addColorStop(1, "#B0E0E6");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 640, 200);

  // Ground
  const groundGrad = ctx.createLinearGradient(0, 200, 0, 480);
  groundGrad.addColorStop(0, "#3d7a2a");
  groundGrad.addColorStop(1, "#2d5a1e");
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, 200, 640, 280);

  // Draw stems
  ctx.strokeStyle = "#5a3e1b";
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const x = 40 + i * 80;
    ctx.beginPath();
    ctx.moveTo(x, 480);
    ctx.lineTo(x + (Math.random() - 0.5) * 20, 120 + Math.random() * 60);
    ctx.stroke();
  }

  // Draw leaves
  for (let i = 0; i < 45; i++) {
    const x = Math.random() * 620 + 10;
    const y = 130 + Math.random() * 250;
    ctx.fillStyle = `hsl(${110 + Math.random() * 30}, ${55 + Math.random() * 25}%, ${30 + Math.random() * 20}%)`;
    ctx.beginPath();
    ctx.ellipse(x, y, 15 + Math.random() * 20, 8 + Math.random() * 12, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Draw cotton bolls (white fluffy circles)
  for (let i = 0; i < 37; i++) {
    const x = 20 + Math.random() * 600;
    const y = 100 + Math.random() * 280;
    const r = 6 + Math.random() * 10;

    // Glow
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.beginPath();
    ctx.arc(x, y, r + 4, 0, Math.PI * 2);
    ctx.fill();

    // Boll
    ctx.fillStyle = "#f5f5f0";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Highlight
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.beginPath();
    ctx.arc(x - r * 0.25, y - r * 0.25, r * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvas.toDataURL("image/png");
}

/**
 * Generate a synthetic branch close-up image as a data URL.
 */
export function generateBranchImage() {
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = 480;
  const ctx = canvas.getContext("2d");

  // Dark green background
  const bg = ctx.createRadialGradient(240, 240, 50, 240, 240, 340);
  bg.addColorStop(0, "#2a5e1f");
  bg.addColorStop(1, "#1a3f14");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 480, 480);

  // Branch
  ctx.strokeStyle = "#5a3e1b";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 240);
  ctx.bezierCurveTo(120, 230, 360, 250, 480, 240);
  ctx.stroke();

  // Sub-branches
  ctx.lineWidth = 3;
  const branchPoints = [80, 160, 240, 320, 400];
  branchPoints.forEach((bx) => {
    const dir = Math.random() > 0.5 ? -1 : 1;
    ctx.beginPath();
    ctx.moveTo(bx, 240);
    ctx.lineTo(bx + 20, 240 + dir * (50 + Math.random() * 60));
    ctx.stroke();
  });

  // Large detailed leaves
  const leafPositions = [
    { x: 60, y: 170 }, { x: 150, y: 300 }, { x: 230, y: 160 },
    { x: 280, y: 310 }, { x: 350, y: 180 }, { x: 180, y: 200 },
    { x: 400, y: 280 }, { x: 110, y: 260 }, { x: 320, y: 340 },
    { x: 430, y: 190 },
  ];
  leafPositions.forEach((pos, i) => {
    const hue = 100 + Math.random() * 40;
    const sat = 50 + Math.random() * 30;
    const light = 28 + Math.random() * 18;
    ctx.fillStyle = `hsl(${hue}, ${sat}%, ${light}%)`;
    ctx.beginPath();
    ctx.ellipse(pos.x, pos.y, 35 + Math.random() * 15, 22 + Math.random() * 10, Math.random() * Math.PI * 0.5 - 0.25, 0, Math.PI * 2);
    ctx.fill();
    // Leaf vein
    ctx.strokeStyle = `hsl(${hue}, ${sat - 10}%, ${light + 10}%)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pos.x - 25, pos.y);
    ctx.lineTo(pos.x + 25, pos.y);
    ctx.stroke();
  });

  // Bolls
  const bollPositions = [
    { x: 200, y: 230 }, { x: 340, y: 245 }, { x: 130, y: 240 },
  ];
  bollPositions.forEach((pos) => {
    ctx.fillStyle = "#f0ece0";
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.beginPath();
    ctx.arc(pos.x - 4, pos.y - 4, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Pests (small red/brown dots)
  const pestPositions = [
    { x: 380, y: 310 }, { x: 260, y: 370 },
  ];
  pestPositions.forEach((pos) => {
    ctx.fillStyle = "#aa2222";
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#cc4444";
    ctx.beginPath();
    ctx.arc(pos.x - 1, pos.y - 1, 2, 0, Math.PI * 2);
    ctx.fill();
  });

  return canvas.toDataURL("image/png");
}

/**
 * Convert a data URL to a File + preview object.
 */
export function dataUrlToImageData(dataUrl, filename) {
  return {
    file: dataUrlToFile(dataUrl, filename),
    preview: dataUrl,
  };
}

function dataUrlToFile(dataUrl, filename) {
  const arr = dataUrl.split(",");
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
}
