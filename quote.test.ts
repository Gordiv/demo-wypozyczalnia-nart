import { describe, expect, it } from "vitest";
import { allowed, initial, normalize, type Person } from "./catalog";
import { rates } from "./rates";
import { money, quote } from "./quote";

// Cennik przepisany ze strony https://sprzetnarciarskiradom.pl/oferta/ (sprawdzony 2026-12-18).
// Ceny za cały okres: 1, 2, 3, 4, 5, 6 dni.
const cennik: Record<keyof typeof rates, number[]> = {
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

const person = (p: Partial<Person>): Person => normalize({ ...initial, ...p });
const nbsp = (s: string) => s.replace(/ /g, " ");

describe("cennik", () => {
  it("zawiera dokładnie 16 pozycji × 6 okresów = 96 wartości zgodnych ze stroną", () => {
    expect(Object.keys(rates).sort()).toEqual(Object.keys(cennik).sort());
    let count = 0;
    for (const key of Object.keys(cennik) as (keyof typeof rates)[]) {
      expect(rates[key], key).toEqual(cennik[key]);
      count += rates[key].length;
    }
    expect(count).toBe(96);
  });

  it("dla każdej liczby dni zestaw główny bierze cenę z właściwej kolumny (bez mnożenia)", () => {
    for (let d = 1; d <= 6; d++) {
      for (const variant of ["standard", "child", "junior", "vip"] as const) {
        for (const shod of [false, true]) {
          const q = quote([person({ kind: "ski", variant, shod })], d);
          const key = shod ? (`${variant}Plus` as const) : variant;
          expect(q.total, `${key} ${d} dni`).toBe(cennik[key][d - 1]);
        }
      }
      expect(quote([person({ kind: "cross" })], d).total).toBe(cennik.cross[d - 1]);
    }
  });

  it("każdy dodatek kosztuje tyle co w cenniku za wybrany okres", () => {
    for (let d = 1; d <= 6; d++) {
      for (const e of ["helmet", "goggles", "poles", "cover", "bag", "boots", "small"] as const) {
        const q = quote([person({ kind: "only", items: [e] })], d);
        expect(q.total, `${e} ${d} dni`).toBe(cennik[e][d - 1]);
      }
    }
  });
});

describe("domyślny stan", () => {
  it("pierwsze otwarcie: 1 osoba, 3 dni, narty standard z butami = 120 zł", () => {
    const q = quote([initial], 3);
    expect(q.total).toBe(120);
    expect(q.period).toBe("3 dni");
    expect(q.count).toBe("1 osoba");
    expect(q.groups[0].lines).toEqual([{ label: "Narty Standard z butami", price: 120 }]);
  });
});

describe("konfiguracje rodzinne", () => {
  it("2 dorosłych + dziecko + junior, 3 dni, z kaskami", () => {
    const people = [
      person({ kind: "ski", variant: "standard", shod: true, items: ["helmet", "goggles"] }),
      person({ kind: "board", variant: "standard", shod: true, items: ["helmet"] }),
      person({ kind: "ski", variant: "child", shod: true, items: ["helmet"] }),
      person({ kind: "ski", variant: "junior", shod: false, items: ["boots", "helmet"] }),
    ];
    const q = quote(people, 3);
    // 120+30+30 | 120+30 | 85+30 | 85+60+30
    expect(q.groups.map((g) => g.lines.reduce((s, l) => s + l.price, 0))).toEqual([
      180, 150, 115, 175,
    ]);
    expect(q.total).toBe(620);
    expect(q.count).toBe("4 osoby");
  });

  it("VIP + biegówki + osoba z samymi akcesoriami, 6 dni", () => {
    const people = [
      person({ kind: "ski", variant: "vip", shod: true, items: ["cover"] }),
      person({ kind: "cross", items: ["helmet"] }),
      person({ kind: "only", items: ["helmet", "goggles"] }),
    ];
    const q = quote(people, 6);
    expect(q.total).toBe(400 + 30 + 180 + 60 + 60 + 60);
    expect(q.groups[1].lines[0]).toEqual({ label: "Biegówki, buty i kije", price: 180 });
    expect(q.groups[2].lines.map((l) => l.label)).toEqual(["Kask", "Gogle"]);
  });

  it("suma w nagłówku zgadza się z sumą wszystkich wierszy dla dużej grupy", () => {
    const people = Array.from({ length: 12 }, (_, i) =>
      person({
        kind: (["ski", "board", "cross", "only"] as const)[i % 4],
        variant: (["standard", "child", "junior", "vip"] as const)[i % 4],
        shod: i % 2 === 0,
        items: ["helmet", "goggles", "bag"],
      }),
    );
    const q = quote(people, 5);
    const sum = q.groups.flatMap((g) => g.lines).reduce((s, l) => s + l.price, 0);
    expect(q.total).toBe(sum);
    expect(q.count).toBe("12 osób");
  });
});

describe("reguły wykluczeń (normalize)", () => {
  it("snowboard nie ma wariantu VIP – przełącza na Standard", () => {
    expect(person({ kind: "board", variant: "vip" }).variant).toBe("standard");
  });
  it("biegówki zawsze z butami, bez kijów i osobnych butów", () => {
    const p = person({ kind: "cross", shod: false, items: ["poles", "boots", "small", "helmet"] });
    expect(p.shod).toBe(true);
    expect(p.items).toEqual(["helmet"]);
  });
  it("zestaw z butami nie pozwala dobrać osobnych butów (brak podwójnego naliczenia)", () => {
    const p = person({ kind: "ski", shod: true, items: ["boots", "small"] });
    expect(p.items).toEqual([]);
    expect(allowed(p, "boots")).toBe(false);
  });
  it("sam sprzęt pozwala dobrać buty", () => {
    const p = person({ kind: "ski", shod: false, items: ["boots"] });
    expect(p.items).toEqual(["boots"]);
  });
  it("snowboard nie dostaje pokrowca na narty ani kijów", () => {
    const p = person({ kind: "board", items: ["cover", "poles", "helmet"] });
    expect(p.items).toEqual(["helmet"]);
    expect(allowed(p, "poles")).toBe(false);
  });
  it("kije dostępne przy nartach i samych akcesoriach", () => {
    expect(person({ kind: "ski", items: ["poles"] }).items).toEqual(["poles"]);
    expect(person({ kind: "only", items: ["poles"] }).items).toEqual(["poles"]);
  });
  it("tylko akcesoria: brak zestawu głównego, buty dostępne", () => {
    const p = person({ kind: "only", shod: true, variant: "vip", items: ["boots"] });
    expect(p).toMatchObject({ shod: false, variant: "standard", items: ["boots"] });
    expect(quote([p], 2).groups[0].lines).toEqual([{ label: "Buty", price: 40 }]);
  });
  it("tylko akcesoria bez wyboru daje pustą grupę (przycisk zapytania blokowany)", () => {
    expect(quote([person({ kind: "only" })], 1).groups[0].lines).toEqual([]);
  });
});

describe("teksty i formatowanie", () => {
  it.each([
    [1, "1 osoba"], [2, "2 osoby"], [4, "4 osoby"], [5, "5 osób"],
    [11, "11 osób"], [12, "12 osób"], [14, "14 osób"], [21, "21 osób"], [22, "22 osoby"],
  ])("%i → %s", (n, text) => {
    expect(quote(Array(n).fill(initial), 1).count).toBe(text);
  });
  it("1 dzień / 2–6 dni", () => {
    expect(quote([initial], 1).period).toBe("1 dzień");
    for (let d = 2; d <= 6; d++) expect(quote([initial], d).period).toBe(`${d} dni`);
  });
  it("kwoty w złotych po polsku", () => {
    expect(nbsp(money(120))).toBe("120 zł");
    expect(nbsp(money(0))).toBe("0 zł");
  });
  it("treść zapytania zawiera wszystkie pozycje i sumę", () => {
    const q = quote([initial, person({ kind: "only", items: ["helmet"] })], 2);
    const msg = nbsp(q.message);
    expect(msg).toContain("(2 dni, 2 osoby)");
    expect(msg).toContain("Osoba 1\nNarty Standard z butami – 90 zł");
    expect(msg).toContain("Narty Standard z butami – 90 zł\n\nOsoba 2\nKask – 20 zł\n\nRazem");
    expect(msg).toContain("Razem za cały okres – 110 zł");
    expect(msg).toContain("[wpisz termin]");
  });
});
