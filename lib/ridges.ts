export const WIDTH = 1920;
export const HEIGHT = 640;

export type Ridge = { base: number; waves: [size: number, length: number, shift: number][] };

/** The hills behind the page, from the furthest ridge to the nearest field. */
export const FAR: Ridge = { base: 150, waves: [[16, 620, 0.4], [7, 240, 2]] };
export const BLUE: Ridge = { base: 215, waves: [[26, 760, 2.2], [9, 290, 0.6]] };
export const MIDDLE: Ridge = { base: 300, waves: [[34, 900, 4.1], [11, 330, 1.4]] };
export const FIELDS: Ridge = { base: 395, waves: [[38, 1050, 0.9], [12, 380, 3.2]] };
export const NEAR: Ridge = { base: 490, waves: [[36, 1300, 3.4], [10, 420, 0.5]] };

export const heightAt = ({ base, waves }: Ridge, x: number) =>
  waves.reduce((y, [size, length, shift]) => y + size * Math.sin((x / length) * Math.PI * 2 + shift), base);
