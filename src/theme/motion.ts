// Tempos (ms) e curvas [x1, y1, x2, y2] de todas as animações. Os valores são os da spec, seção 8.1.
export const motion = {
  tabEnter: { duration: 320, curve: [0.2, 0.7, 0.2, 1], rise: 10 },
  page: { duration: 320, curve: [0.2, 0.8, 0.2, 1] },
  sheetRise: { duration: 320, curve: [0.2, 0.8, 0.2, 1] },
  sheetBackdrop: { duration: 280, curve: [0, 0, 0.58, 1] },
  sheetClose: { duration: 230, curve: [0.4, 0, 0.6, 1] },
  tabHighlight: { duration: 300, curve: [0.3, 1.2, 0.4, 1] },
  // a curva é a "ease" do CSS
  micro: { duration: 150, curve: [0.25, 0.1, 0.25, 1] },
} as const;
