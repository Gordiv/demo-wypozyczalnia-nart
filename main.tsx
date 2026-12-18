import React, { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  MapPin,
  RotateCcw,
  CalendarDays,
  Users,
  UserRound,
  Plus,
  Copy,
  Trash2,
  Check,
  Info,
  ArrowRight,
  Pencil,
  X,
  Backpack,
  Glasses,
  Footprints,
  HardHat,
  ShoppingBag,
  Slash,
  MountainSnow,
  ChevronUp,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource/barlow-condensed/700.css";
import { Alps, Logo, Equipment } from "./art";
import {
  company,
  gear,
  extras,
  variants,
  keys,
  initial,
  allowed,
  normalize,
  type Person,
  type Extra,
} from "./catalog";
import { rates } from "./rates";
import { money, quote } from "./quote";
import "./style.css";

const icons = {
  helmet: HardHat,
  goggles: Glasses,
  boots: Footprints,
  small: Footprints,
  poles: Slash,
  cover: Backpack,
  bag: ShoppingBag,
};
function Mark({ on }: { on: boolean }) {
  return (
    <span className="mark">{on && <Check size={14} strokeWidth={3} />}</span>
  );
}
function App() {
  const [days, setDays] = useState(3),
    [people, setPeople] = useState([initial]),
    [index, select] = useState(0);
  const [notice, say] = useState(""),
    [long, toggle] = useState(false);
  const [mode, setMode] = useState(""),
    [draft, write] = useState(""),
    [result, report] = useState("");
  const modal = useRef<HTMLDialogElement>(null),
    area = useRef<HTMLTextAreaElement>(null),
    editor = useRef<HTMLElement>(null);
  const p = people[index],
    q = quote(people, days),
    empty = q.groups.some((g) => !g.lines.length);
  function open(m: string) {
    setMode(m);
    if (m === "message") {
      write(q.message);
      report("");
    }
    if (!modal.current?.open) modal.current?.showModal();
    requestAnimationFrame(() => {
      modal.current?.scrollTo(0, 0);
      modal.current?.querySelector("button")?.focus();
    });
  }
  function close() {
    modal.current?.close();
  }
  function change(patch: Partial<Person>) {
    const raw = { ...p, ...patch },
      next = normalize(raw);
    const notes = [];
    if (next.variant !== raw.variant && (next.kind === "ski" || next.kind === "board"))
      notes.push("Zmieniono wariant na Standard.");
    const removed = raw.items.filter((e) => !next.items.includes(e));
    if (removed.length)
      notes.push(
        "Usunięto z dodatków – " +
          removed.map((e) => extras[e]).join(", ") +
          ".",
      );
    say(notes.join(" "));
    setPeople(people.map((v, i) => (i === index ? next : v)));
  }
  function toggleExtra(e: Extra) {
    const items = p.items.filter(
      (x) =>
        x !== e &&
        !((e === "boots" && x === "small") || (e === "small" && x === "boots")),
    );
    if (!p.items.includes(e)) items.push(e);
    change({ items });
  }
  function edit(i: number, scroll = false) {
    close();
    select(i);
    say("");
    requestAnimationFrame(() => {
      const active = editor.current?.querySelector<HTMLButtonElement>(
        ".tabs [aria-pressed=true]",
      );
      active?.focus({ preventScroll: true });
      active?.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (scroll) editor.current?.scrollIntoView({ block: "start" });
    });
  }
  function add(v: Person) {
    setPeople([...people, v]);
    edit(people.length);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      report("Skopiowano treść.");
    } catch {
      area.current?.focus();
      area.current?.select();
      report("Zaznaczono tekst. Użyj opcji Kopiuj na urządzeniu.");
    }
  }
  const summary = (
    <section className="ticket">
      <div className="ticketTop">
        <div className="row">
          <h2>Twoja wycena</h2>
          <MountainSnow size={34} />
        </div>
        <div className="inline">
          <CalendarDays />
          {q.period}
          <span className="line" />
          <Users />
          {q.count}
        </div>
      </div>
      <div className="ticketBody">
        {q.groups.map((g, i) => (
          <div className="group" key={i}>
            <div className="row">
              <strong className="inline">
                <UserRound />
                {g.name}
              </strong>
              <button
                className="link"
                aria-label={"Edytuj zestaw – " + g.name}
                onClick={() => edit(i, true)}
              >
                <Pencil size={15} /> Edytuj
              </button>
            </div>
            {g.lines.length ? (
              g.lines.map((l) => (
                <div key={l.label} className="row item">
                  <span>{l.label}</span>
                  <b>{money(l.price)}</b>
                </div>
              ))
            ) : (
              <p>Wybierz przynajmniej jedno akcesorium.</p>
            )}
          </div>
        ))}
      </div>
      <div className="tear" />
      <div className="bottom">
        <div className="row total">
          Razem za cały okres <strong>{money(q.total)}</strong>
        </div>
        <button
          className="primary"
          disabled={empty}
          onClick={() => open("message")}
        >
          Przygotuj zapytanie <ArrowRight />
        </button>
        <div className="note">
          <Info size={17} />
          Wycena orientacyjna. Dostępność sprzętu potwierdza wypożyczalnia.
        </div>
      </div>
    </section>
  );
  return (
    <>
      <header>
        <div className="wrap row">
          <div className="inline">
            <Logo />
            <span className="brand">{company.name}</span>
            <span className="address inline">
              <MapPin />
              {company.address}
            </span>
          </div>
          <span className="demo">Wersja demonstracyjna</span>
        </div>
      </header>
      <main className="wrap">
        <div className="hero">
          <Alps />
          <div>
            <h1>Ile kosztuje wypożyczenie sprzętu?</h1>
            <p>Dobierz sprzęt dla siebie lub całej rodziny</p>
          </div>
        </div>
        <div className="grid">
          <div>
            <section className="card">
              <div className="row">
                <h2>
                  <i>1</i>Na ile dni?
                </h2>
                <button className="link reset" onClick={() => open("reset")}>
                  <RotateCcw size={16} />
                  Zacznij od nowa
                </button>
              </div>
              <div className="days">
                {[1, 2, 3, 4, 5, 6].map((d) => (
                  <button
                    key={d}
                    aria-label={d + (d === 1 ? " dzień" : " dni")}
                    aria-pressed={days === d}
                    onClick={() => setDays(d)}
                  >
                    {d}
                  </button>
                ))}
                <button
                  className="link"
                  aria-expanded={long}
                  onClick={() => toggle(!long)}
                >
                  <Info size={16} />
                  Dłuższy wyjazd?
                </button>
              </div>
              {long && (
                <p>
                  Od 7 dni wypożyczalnia ustala cenę indywidualnie. Telefon{" "}
                  {company.phone}.
                </p>
              )}
            </section>
            <section className="card" ref={editor}>
              <div className="row">
                <h2>
                  <i>2</i>Dobierz sprzęt
                </h2>
                <div className="inline tools">
                  <button
                    className="link"
                    onClick={() => add(p)}
                    aria-label="Duplikuj zestaw"
                  >
                    <Copy />
                    <span>Duplikuj zestaw</span>
                  </button>
                  <button
                    className="link"
                    aria-label="Usuń osobę"
                    disabled={people.length === 1}
                    onClick={() => open("remove")}
                  >
                    <Trash2 />
                  </button>
                </div>
              </div>
              <div className="tabs">
                {people.map((_, i) => (
                  <button
                    key={i}
                    aria-pressed={i === index}
                    onClick={() => edit(i)}
                  >
                    <UserRound />
                    Osoba {i + 1}
                  </button>
                ))}
                <button className="link" onClick={() => add(initial)}>
                  <Plus />
                  Dodaj osobę
                </button>
              </div>
              <div className="row sub">
                <h3>Rodzaj sprzętu</h3>
                <button
                  className="link accessory"
                  aria-pressed={p.kind === "only"}
                  onClick={() => change({ kind: "only" })}
                >
                  {p.kind === "only" ? <Check /> : <Backpack />}Tylko akcesoria
                </button>
              </div>
              <div className="choices">
                {keys(gear)
                  .filter((k) => k !== "only")
                  .map((k) => (
                    <button
                      key={k}
                      aria-label={gear[k]}
                      aria-pressed={k === p.kind}
                      onClick={() => change({ kind: k })}
                    >
                      <Mark on={k === p.kind} />
                      <Equipment kind={k} />
                      {gear[k]}
                    </button>
                  ))}
              </div>
              <div role="status">{notice && <p>{notice}</p>}</div>
              {p.kind === "cross" ? (
                <p className="inline">
                  <Check />
                  Zestaw zawiera buty i kije.
                </p>
              ) : p.kind === "only" ? null : (
                <>
                  <h3>Wariant sprzętu</h3>
                  <div className="variants">
                    {keys(variants)
                      .filter((v) => v !== "vip" || p.kind === "ski")
                      .map((v) => (
                        <button
                          key={v}
                          aria-pressed={v === p.variant}
                          onClick={() => change({ variant: v })}
                        >
                          {variants[v]}
                        </button>
                      ))}
                  </div>
                  <h3>Wybierz zestaw</h3>
                  <div className="sets">
                    {[false, true].map((shod) => (
                      <button
                        key={String(shod)}
                        aria-pressed={shod === p.shod}
                        onClick={() => change({ shod })}
                      >
                        <Mark on={shod === p.shod} />
                        {shod ? "Z butami" : "Sam sprzęt"}
                        <b>
                          {money(
                            rates[shod ? (`${p.variant}Plus` as const) : p.variant][
                              days - 1
                            ],
                          )}
                        </b>
                      </button>
                    ))}
                  </div>
                </>
              )}
              <h3>
                {p.kind === "only" ? "Akcesoria" : "Dodatki"} · {q.period}
              </h3>
              {p.kind === "only" && !p.items.length && (
                <p>Wybierz przynajmniej jedno akcesorium.</p>
              )}
              {keys(extras)
                .filter((e) => allowed(p, e))
                .map((e) => {
                  const Icon = icons[e];
                  return (
                    <button
                      key={e}
                      className="extra"
                      role="switch"
                      aria-checked={p.items.includes(e)}
                      onClick={() => toggleExtra(e)}
                    >
                      <Icon />
                      {e === "boots" ? "Buty standardowe" : extras[e]}
                      <b>{money(rates[e][days - 1])}</b>
                      <span />
                    </button>
                  );
                })}
            </section>
          </div>
          <aside>{summary}</aside>
        </div>
        <footer>
          Niezależna propozycja dla wypożyczalni U Górala w Radomiu
        </footer>
      </main>
      <div className="mobile">
        <div>
          Razem za cały okres<strong>{money(q.total)}</strong>
        </div>
        <button className="primary" onClick={() => open("quote")}>
          Zobacz wycenę <ChevronUp />
        </button>
      </div>
      <span className="sr" role="status">
        Razem za cały okres {money(q.total)}
      </span>
      <dialog
        ref={modal}
        className={mode === "quote" ? "sheet" : ""}
        aria-label={
          mode === "quote"
            ? "Twoja wycena"
            : mode === "message"
              ? "Przygotuj zapytanie"
              : "Potwierdzenie"
        }
      >
        <button className="close" aria-label="Zamknij" onClick={close}>
          <X />
        </button>
        {mode === "quote" ? (
          summary
        ) : mode === "message" ? (
          <>
            <h2>Przygotuj zapytanie</h2>
            <p>Demo nie wysyła wiadomości. Uzupełnij termin i skopiuj treść.</p>
            <textarea
              ref={area}
              aria-label="Treść zapytania"
              value={draft}
              onChange={(e) => {
                write(e.target.value);
                report("");
              }}
            />
            <p role="status">{result}</p>
            <button className="primary" disabled={!draft.trim()} onClick={copy}>
              <Copy />
              Kopiuj treść
            </button>
          </>
        ) : (
          <>
            <h2>{mode === "reset" ? "Zacząć od nowa?" : "Usunąć zestaw?"}</h2>
            <p>
              {mode === "reset"
                ? "Przywrócisz przykład dla jednej osoby na 3 dni."
                : "Z wyceny zniknie Osoba " + (index + 1) + " i jej sprzęt."}
            </p>
            <button
              className="primary"
              onClick={() => {
                if (mode === "reset") {
                  setPeople([initial]);
                  setDays(3);
                  toggle(false);
                  edit(0);
                } else {
                  setPeople(people.filter((_, i) => i !== index));
                  edit(Math.max(0, index - 1));
                }
              }}
            >
              {mode === "reset" ? "Zacznij od nowa" : "Usuń osobę"}
            </button>
            <button className="link" onClick={close}>
              Anuluj
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
