import { extras, gear, variants, type Person } from "./catalog";
import { rates } from "./rates";
const currency = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});
export const money = (n: number) => currency.format(n);
export function quote(people: Person[], days: number) {
  const period = days + (days === 1 ? " dzień" : " dni");
  const n = people.length;
  const count =
    n +
    " " +
    (n === 1
      ? "osoba"
      : n % 10 >= 2 && n % 10 <= 4 && Math.floor(n / 10) % 10 !== 1
        ? "osoby"
        : "osób");
  const groups = people.map(({ kind, variant, shod, items }, i) => {
    const lines = items.map((e) => ({
      label: extras[e],
      price: rates[e][days - 1],
    }));
    if (kind === "cross")
      lines.unshift({
        label: "Biegówki, buty i kije",
        price: rates.cross[days - 1],
      });
    else if (kind !== "only")
      lines.unshift({
        label: gear[kind] + " " + variants[variant] + (shod ? " z butami" : ""),
        price: rates[shod ? (`${variant}Plus` as const) : variant][days - 1],
      });
    return { name: "Osoba " + (i + 1), lines };
  });
  const total = groups.flatMap((g) => g.lines).reduce((s, l) => s + l.price, 0);
  const message = [
    "Dzień dobry,",
    "czy poniższy sprzęt jest dostępny w terminie [wpisz termin] (" +
      period +
      ", " +
      count +
      ")?",
    "",
    ...groups.map(
      (g) =>
        g.name +
        "\n" +
        g.lines.map((l) => l.label + " – " + money(l.price)).join("\n") +
        "\n",
    ),
    "Razem za cały okres – " + money(total),
    "Proszę o potwierdzenie ceny i dostępności. Dziękuję!",
  ].join("\n");
  return { period, count, groups, total, message };
}
