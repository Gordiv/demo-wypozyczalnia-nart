import type { Extra, Variant } from "./catalog";
type Prices = [number, number, number, number, number, number];
export const rates: Record<
  Variant | `${Variant}Plus` | "cross" | Extra,
  Prices
> = {
  standard: [35, 70, 90, 120, 150, 180],
  standardPlus: [45, 90, 120, 160, 200, 240],
  child: [25, 50, 70, 90, 110, 130],
  childPlus: [30, 60, 85, 110, 130, 150],
  vip: [50, 100, 150, 200, 250, 300],
  vipPlus: [70, 140, 210, 280, 350, 400],
  cross: [30, 60, 90, 120, 150, 180],
  junior: [30, 60, 85, 110, 130, 150],
  juniorPlus: [40, 80, 115, 150, 185, 210],
  boots: [20, 40, 60, 80, 100, 120],
  small: [10, 20, 30, 40, 50, 60],
  poles: [10, 20, 30, 40, 50, 60],
  helmet: [10, 20, 30, 40, 50, 60],
  goggles: [10, 20, 30, 40, 50, 60],
  cover: [5, 10, 15, 20, 25, 30],
  bag: [5, 10, 15, 20, 25, 30],
};
