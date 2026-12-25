const INK = "#1a1433";

export function DogArt() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <path
        d="M52 78 24 40c-7-9 2-19 13-14l43 20ZM148 78l28-38c7-9-2-19-13-14l-43 20Z"
        fill={INK}
      />
      <path d="m47 62-13-22 26 12ZM153 62l13-22-26 12Z" fill="#ff8f7d" />
      <path
        d="M100 38c-40 0-60 28-60 62 0 22 8 34 17 48 9 15 24 32 43 32s34-17 43-32c9-14 17-26 17-48 0-34-20-62-60-62Z"
        fill={INK}
      />
      <path
        d="M100 40c-10 0-13 12-12 30 1 20-2 30-14 42-12 11-17 22-13 38 7 18 22 30 39 30s32-12 39-30c4-16-1-27-13-38-12-12-15-22-14-42 1-18-2-30-12-30Z"
        fill="#fff"
      />
      <path
        d="M62 88c4-7 16-7 20 0-3 8-17 8-20 0ZM118 88c4-7 16-7 20 0-3 8-17 8-20 0Z"
        fill="#ffb870"
      />
      <circle cx="73" cy="89" r="5" fill={INK} />
      <circle cx="127" cy="89" r="5" fill={INK} />
      <path d="M85 120c0-9 30-9 30 0 0 8-8 15-15 15s-15-7-15-15Z" fill={INK} />
      <path d="M90 152h20v14c0 14-20 14-20 0Z" fill="#ff5a47" />
      <path
        d="M100 134v12m0 0c-6 9-18 9-22 1m22-1c6 9 18 9 22 1"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CoffeeArt() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <path
        d="M76 22c-12 14 12 20 0 36M106 16c-12 16 12 24 0 42"
        fill="none"
        stroke={INK}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M144 94h10c34 0 34 52 0 52h-14"
        fill="none"
        stroke="#ff5a47"
        strokeWidth="15"
      />
      <path
        d="M38 76h110v66c0 22-14 36-34 36H72c-20 0-34-14-34-36Z"
        fill="#ff5a47"
      />
      <path
        d="M124 76h24v66c0 22-14 36-34 36h-10c14-8 20-20 20-36Z"
        fill="#d63a34"
      />
      <ellipse cx="93" cy="76" rx="55" ry="14" fill="#fff" />
      <ellipse cx="93" cy="77" rx="44" ry="9" fill="#5b2a1a" />
    </svg>
  );
}

export function WrenchArt() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <g transform="rotate(45 100 100)">
        <path d="M82 74h36v62H82Z" fill="#5d8bff" />
        <path d="M104 74h14v62h-14Z" fill="#2b3bff" />
        <path
          d="M84 12v30l16 10 16-10V12c18 6 28 20 28 36 0 20-18 36-44 36S56 68 56 48c0-16 10-30 28-36Z"
          fill="#5d8bff"
        />
        <path
          d="M116 12c18 6 28 20 28 36 0 20-18 36-44 36 20-6 28-18 28-34 0-12-4-20-12-26Z"
          fill="#2b3bff"
        />
        <circle cx="100" cy="156" r="33" fill="#5d8bff" />
        <path
          d="M112 125a33 33 0 0 1-12 64c24-12 28-44 12-64Z"
          fill="#2b3bff"
        />
        <path d="m100 139 15 8v18l-15 8-15-8v-18Z" fill="#fff" />
      </g>
    </svg>
  );
}

export function PinArt() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <path
        d="M8 172c20-6 30-52 48-52 14 0 18 22 30 22 14 0 20-48 40-48 24 0 36 70 66 78Z"
        fill="#12a86b"
      />
      <path d="M126 94c24 0 36 70 66 78h-60c10-26 6-60-6-78Z" fill="#0b7d50" />
      <path
        d="M92 20c-24 0-40 18-40 40 0 30 40 66 40 66s40-36 40-66c0-22-16-40-40-40Z"
        fill="#ffc629"
      />
      <path
        d="M92 20c24 0 40 18 40 40 0 30-40 66-40 66 14-24 24-46 22-68-1-18-10-32-22-38Z"
        fill="#f29d12"
      />
      <circle cx="91" cy="60" r="15" fill={INK} />
    </svg>
  );
}
