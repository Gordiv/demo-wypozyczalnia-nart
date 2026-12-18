export const company = {
  name: "U Górala",
  address: "ul. Sarnia 11, Radom",
  phone: "48 331 29 42",
  email: "goral1@vp.pl",
  source: "https://sprzetnarciarskiradom.pl/oferta/",
};
export const gear = {
  ski: "Narty",
  board: "Snowboard",
  cross: "Biegówki",
  only: "Tylko akcesoria",
};
export const variants = {
  standard: "Standard",
  child: "Dzieci 70–110",
  junior: "Junior 120–150",
  vip: "VIP",
};
export const extras = {
  helmet: "Kask",
  goggles: "Gogle",
  poles: "Kije",
  boots: "Buty",
  small: "Buty dziecięce",
  cover: "Pokrowiec na narty",
  bag: "Pokrowiec na buty",
};
export type Gear = keyof typeof gear;
export type Extra = keyof typeof extras;
export type Variant = keyof typeof variants;
export type Person = {
  kind: Gear;
  variant: Variant;
  shod: boolean;
  items: Extra[];
};
export const initial: Person = {
  kind: "ski",
  variant: "standard",
  shod: true,
  items: [],
};
export const keys = <T extends object>(o: T) => Object.keys(o) as (keyof T)[];
export function allowed(p: Person, e: Extra) {
  if (e === "cover") return p.kind !== "board";
  if (e === "poles") return p.kind === "ski" || p.kind === "only";
  if (e === "boots" || e === "small")
    return p.kind === "only" || (!p.shod && p.kind !== "cross");
  return true;
}
export function normalize(p: Person): Person {
  const fixed = { ...p };
  if (
    (p.kind !== "ski" && p.variant === "vip") ||
    ["only", "cross"].includes(p.kind)
  )
    fixed.variant = "standard";
  if (p.kind === "only") fixed.shod = false;
  if (p.kind === "cross") fixed.shod = true;
  fixed.items = p.items.filter((e) => allowed(fixed, e));
  return fixed;
}
