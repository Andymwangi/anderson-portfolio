/**
 * @schema 2.11
 * @input levels: string = "0"
 * @input offset: number = 0
 * @input gap: number = 2.5
 * @input l0: color = #E6EEF1
 * @input l1: color = #C6DAE2
 * @input l2: color = #9FC1D0
 * @input l3: color = #8D8580
 * @input l4: color = #7A3F1C
 */
const { levels, offset, gap } = pencil.input;
const weeks = Math.ceil((levels.length + offset) / 7);
const size = (pencil.width - gap * (weeks - 1)) / weeks;
return [...levels].map((level, i) => ({
  type: "rectangle",
  name: "Day " + (i + 1),
  x: Math.floor((i + offset) / 7) * (size + gap),
  y: ((i + offset) % 7) * (size + gap),
  width: size,
  height: size,
  cornerRadius: 2,
  fill: pencil.input["l" + level],
}));
