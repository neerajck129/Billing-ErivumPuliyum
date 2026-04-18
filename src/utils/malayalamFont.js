// Malayalam font loader for jsPDF
// Uses html2canvas approach — renders text via browser canvas
// which natively supports Malayalam, then embeds as image in PDF.
// This is the most reliable approach for Indic scripts in jsPDF.

/**
 * Renders a Malayalam/Unicode string to a canvas image
 * and returns base64 PNG data. Used to embed text as images in PDF.
 */
export function renderTextToBase64(text, options = {}) {
  const {
    fontSize = 11,
    color = "#1a0a05",
    fontFamily = "'Noto Sans Malayalam', 'Manjari', sans-serif",
    maxWidth = 300,
  } = options;

  const canvas = document.createElement("canvas");
  const scale = 2; // retina
  const ctx = canvas.getContext("2d");
  const font = `${fontSize * scale}px ${fontFamily}`;
  ctx.font = font;

  // measure
  const metrics = ctx.measureText(text);
  const w = Math.min(metrics.width + 8, maxWidth * scale);
  const h = (fontSize + 6) * scale;

  canvas.width = w;
  canvas.height = h;

  // redraw after resize (canvas resets on resize)
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textBaseline = "middle";
  ctx.fillText(text, 2, h / 2);

  return { base64: canvas.toDataURL("image/png"), w, h, scale };
}

/**
 * Draws Malayalam/Unicode text in a jsPDF document using canvas rendering.
 * @param {object} doc - jsPDF instance
 * @param {string} text - text to render (Malayalam or any Unicode)
 * @param {number} x - x position in mm
 * @param {number} y - y position in mm (baseline)
 * @param {object} options - fontSize, color, maxWidthMm, align
 */
export function drawUnicodeText(doc, text, x, y, options = {}) {
  if (!text) return;
  const { fontSize = 11, color = "#1a0a05", maxWidthMm = 90, align = "left" } = options;

  const { base64, w, h, scale } = renderTextToBase64(text, {
    fontSize,
    color,
    maxWidth: maxWidthMm * 3.78,
  });

  // Convert canvas px to mm (96dpi: 1px = 0.2646mm, but we scaled x2)
  const wMm = (w / scale) * 0.2646;
  const hMm = (h / scale) * 0.2646;

  let xPos = x;
  if (align === "right") xPos = x - wMm;
  else if (align === "center") xPos = x - wMm / 2;

  // y in jsPDF is baseline, adjust to top
  const yTop = y - hMm * 0.75;

  doc.addImage(base64, "PNG", xPos, yTop, wMm, hMm);
}
