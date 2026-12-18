import React from "react";
export function Logo() {
  return (
    <svg width="54" height="42" viewBox="0 0 54 42" aria-hidden>
      <circle cx="40" cy="10" r="6" fill="#ff793f" />
      <path d="M1 36 21 3l8 13 3-5 21 25H39L27 23l-8 13H1Z" fill="#075b55" />
      <path
        fill="white"
        d="m11 27 10-17 5 9-5-3-1 6-3-2zm17-7 5-4 10 14-9-8-1 3z"
      />
    </svg>
  );
}
export function Alps() {
  return (
    <svg className="alps" viewBox="0 0 680 166" aria-hidden>
      <circle fill="#ff8853" cx="452" cy="65" r="38" />
      <path
        fill="#dbe7eb"
        d="M0 166 122 104 154 112 248 52 340 115 452 97 545 46 572 63 595 53 680 108V166Z"
      />
      <path
        fill="#bfd3da"
        d="M50 166 169 123 217 93 251 102 304 57 321 60 372 12 390 35 405 39 440 83 453 78 513 124 575 92 680 154V166Z"
      />
      <path
        fill="white"
        d="m122 148 95-55 34 9-31-3-16 17 20-7zm128-45 54-46 17 3 51-48-32 64 6-27-48 54 14-35-27 21 13-21zm122-91 18 23 15 4 35 44-39-29 5 16-26-30 2 21zm81 66 44 34-34-16 4 12-29-16z"
      />
      <path
        fill="#90afb9"
        d="m372 20-8 47-34 46 39-35 15 11-11-31zm24 42 21 38 41 22zm-85 25-2 23-45 30zm-85 79 116-42 30-24 47 20 53-10 73 34 84-26 51 24v24z"
      />
      <path fill="#719799" d="M148 166Q270 124 339 146T563 124L680 97V166Z" />
      <g stroke="#365d68" fill="none" strokeWidth="1.6">
        <path d="M470 0Q570 66 680 84M540 41l-7 99h14zM527 40l28 6" />
        {[501, 588, 646].map((x, i) => (
          <g key={x} transform={"translate(" + x + " " + [19, 58, 77][i] + ")"}>
            <path d="M0 0v9" />
            <rect x="-9" y="8" width="18" height="16" rx="5" fill="#ff793f" />
            <path d="M-7 12H7v5H-7z" fill="#284c59" />
          </g>
        ))}
      </g>
      {Array.from({ length: 44 }, (_, i) => (
        <path
          key={i}
          fill={i % 3 ? "#325f64" : "#527d7e"}
          transform={
            "translate(" +
            (268 + i * 10) +
            " " +
            (165 - Math.max(0, i - 18) * 1.6) +
            ") scale(" +
            (0.25 + ((i * 17) % 11) * 0.065) +
            ")"
          }
          d="M0-54-9-29-5-31-13-15-8-17-17 0H17L8-17 13-15 5-31 9-29Z"
        />
      ))}
      <path fill="#28535b" d="M280 166Q468 163 680 117V166Z" />
    </svg>
  );
}
export function Equipment({ kind }: { kind: string }) {
  const board = kind === "board",
    thin = kind === "cross";
  return (
    <svg className="equipment" viewBox="0 0 210 116" aria-hidden>
      <g transform="translate(105 58) rotate(-26)">
        {thin &&
          [-1, 1].map((s) => (
            <g
              key={s}
              transform={"translate(0 " + s * 20 + ") rotate(" + s * 2 + ")"}
            >
              <path d="M-79 0H83" stroke="#1b3646" strokeWidth="2" />
              <rect
                x="61"
                y="-2.5"
                width="23"
                height="5"
                rx="2"
                fill="#ff793f"
              />
              <path stroke="#173540" strokeWidth="3" d="M-68-5v10" />
            </g>
          ))}
        {(board ? [0] : [-1, 1]).map((s) => (
          <g
            key={s}
            transform={
              "translate(0 " + s * (thin ? 8 : 11) + ") rotate(" + s * 1.6 + ")"
            }
          >
            <g transform={"scale(1 " + (board ? 2.45 : thin ? 0.6 : 1) + ")"}>
              <path
                d="M-89-7Q-86-10-66-9Q0-5 68-9Q94-11 94 0T68 9Q0 5-66 9Q-100 11-89-7Z"
                fill={
                  board
                    ? "#183547"
                    : thin
                      ? "#dae7ea"
                      : s === 1
                        ? "#116961"
                        : "#073e42"
                }
                stroke="#122d3b"
                strokeWidth="1.4"
              />
              <path
                d="M-83 7Q0 1 77 7"
                stroke="#fff"
                opacity=".66"
                fill="none"
              />
              <path
                fill="#ff793f"
                d="M67-8Q93-11 93 0T78 8ZM-87-7l10-1 12 16-10 .2Z"
              />
              <path
                fill={thin ? "#075b55" : "#a3d4c8"}
                d="M31 6 54-8 47 1 64-7 51 7 55-1 42 6 46 0ZM-61-8l21 14h-9z"
              />
              <path
                d="M-12 0H13"
                stroke={thin ? "#ff793f" : "white"}
                strokeWidth="1.5"
                strokeDasharray="9 2 2 2"
              />
            </g>
            {[-1, 1].map((t) => (
              <g
                key={t}
                transform={
                  "translate(" +
                  t * (board ? 30 : thin ? 11 : 16) +
                  " 0) rotate(" +
                  (board ? 75 * t : 0) +
                  ")"
                }
              >
                <rect
                  x="-10"
                  y={board ? -8 : -5}
                  width="20"
                  height={board ? 16 : 10}
                  rx="4"
                  fill="#0b2332"
                  stroke="#99abb2"
                />
                <rect
                  x="-7"
                  y={board ? -7 : -4}
                  width="13"
                  height={board ? 14 : 8}
                  rx="2"
                  fill="#ecf1ef"
                />
                <path d="M-5-4H3V4H-5Z" fill="#415763" />
                <path d="M-2-4V4" stroke="#102333" strokeWidth="3" />
                <path d="M6-3V3" stroke="#ff793f" strokeWidth="2" />
              </g>
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
