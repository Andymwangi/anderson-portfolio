/**
 * @schema 2.11
 * @input count: number = 48
 * @input from: number = 0
 * @input to: number = 47
 * @input gap: number = 3
 * @input on: color = #9B1230
 * @input off: color = #EBE2E5
 */
const n = Math.floor(pencil.input.count);
const w = (pencil.width - pencil.input.gap * (n - 1)) / n;
const nodes = [];
for (let i = 0; i < n; i++) {
  const lit = i >= pencil.input.from && i <= pencil.input.to;
  nodes.push({ type: "rectangle", name: "Month " + (i + 1), x: i * (w + pencil.input.gap), y: 0, width: w, height: pencil.height, cornerRadius: w * 0.38, fill: lit ? pencil.input.on : pencil.input.off });
}
return nodes;
