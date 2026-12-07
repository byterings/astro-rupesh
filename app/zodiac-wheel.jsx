import { HeroMotion } from './site-controls';

const signs = [
  ['Aries', 'M12 21V10C12 1 3 1 3 8c0 3 2 4 4 3M12 10c0-9 9-9 9-2 0 3-2 4-4 3'],
  ['Taurus', 'M4 3c1 5 4 6 8 6s7-1 8-6M12 9a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z'],
  ['Gemini', 'M4 3q8 4 16 0M4 21q8-4 16 0M8 5v14m8-14v14'],
  ['Cancer', 'M4 9a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0Zm0 0C6 2 15 2 21 5M20 15a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0Zm0 0c-2 7-11 7-17 4'],
  ['Leo', 'M9 15a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Zm0 0C9 11 6 4 12 3c6-1 7 4 5 8l-2 5c-2 5 5 7 7 1'],
  ['Virgo', 'M2 5q4 0 4 4v9m0-8c0-6 5-6 5 0v8m0-8c0-6 5-6 5 0v6c0 4 2 6 6 6m-9-2q9-3 8-8c-1-3-5-1-5 3'],
  ['Libra', 'M3 19h18M3 14h6a5 5 0 1 1 6 0h6'],
  ['Scorpio', 'M2 5q4 0 4 4v9m0-8c0-6 5-6 5 0v8m0-8c0-6 5-6 5 0v7q0 4 6 3m-3-3 3 3-3 2'],
  ['Sagittarius', 'm4 20 16-16m-8 0h8v8M6 10l8 8'],
  ['Capricorn', 'm2 6 4 13L10 6l4 12c1 4 7 4 7-1 0-4-5-4-7 1l-2 4'],
  ['Aquarius', 'm2 10 4-4 4 4 4-4 4 4 4-4M2 17l4-4 4 4 4-4 4 4 4-4'],
  ['Pisces', 'M5 3q10 9 0 18M19 3Q9 12 19 21M3 12h18'],
];

export function Constellations() {
  return (
    <svg className="hero-constellations" viewBox="0 0 1200 680" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor">
        <path d="M22 343 84 267 160 305 188 224 264 256 299 192M84 267l32-81 72 38M160 305l104-49M787 41l42 78 74-36 38 58 92-16M829 119l112 22M1008 512l68-67 54 55 61-23M1076 445l11 113 43-58M120 577l81-42 86 37 55-35M201 535l-6 77 92-40M367 122l46 22 51-47M451 516l83-36 58 32 50-51" />
      </g>
      <g fill="currentColor">
        {[[22, 343], [84, 267], [160, 305], [188, 224], [264, 256], [299, 192], [116, 186], [787, 41], [829, 119], [903, 83], [941, 141], [1033, 125], [1008, 512], [1076, 445], [1130, 500], [1191, 477], [1087, 558], [120, 577], [201, 535], [287, 572], [342, 537], [195, 612], [367, 122], [413, 144], [464, 97], [451, 516], [534, 480], [592, 512], [642, 461]].map(([x, y]) => (
          <circle key={x + ',' + y} cx={x} cy={y} r="2.2" />
        ))}
      </g>
    </svg>
  );
}

export function ZodiacWheel() {
  return (
    <div className="celestial">
      <svg className="zodiac-wheel" viewBox="0 0 480 480" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="zodiac-brass" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop stopColor="#9b7445" />
            <stop offset=".55" stopColor="#eed6a3" />
            <stop offset="1" stopColor="#b4915c" />
          </linearGradient>
          <radialGradient id="zodiac-glow">
            <stop stopColor="#b6a66f" stopOpacity=".13" />
            <stop offset="1" stopColor="#b6a66f" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="240" cy="240" r="230" fill="url(#zodiac-glow)" />
        <g fill="none" stroke="#dcc59a">
          <circle cx="240" cy="240" r="232" strokeDasharray="1 6" opacity=".48" />
          <circle cx="240" cy="240" r="106" opacity=".45" />
          <circle cx="240" cy="240" r="79" opacity=".26" />
          <circle cx="240" cy="240" r="54" opacity=".42" />
          <path d="M240 134v212M134 240h212M165 165l150 150m0-150L165 315" opacity=".22" />
          <path d="M240 161l68 118H172Zm0 158-68-118h136Z" opacity=".58" />
        </g>
        <path className="zodiac-star" d="M240 199l8 33 33 8-33 8-8 33-8-33-33-8 33-8Z" fill="url(#zodiac-brass)" />
        <g className="zodiac-rotation" stroke="url(#zodiac-brass)" fill="none">
          <circle cx="240" cy="240" r="218" />
          <circle cx="240" cy="240" r="187" strokeOpacity=".68" />
          <circle cx="240" cy="240" r="136" strokeOpacity=".78" />
          <circle cx="240" cy="240" r="119" strokeOpacity=".36" strokeDasharray="2 5" />
          {signs.map(([name, glyph], index) => (
            <g key={name} transform={`rotate(${index * 30} 240 240)`}>
              <path d="M240 22v82" transform="rotate(-15 240 240)" strokeOpacity=".62" />
              <circle cx="240" cy="104" r="2.2" fill="#ecdbad" stroke="none" transform="rotate(-15 240 240)" />
              <text className="zodiac-label" x="240" y="42" textAnchor="middle" fill="#f0deb7" stroke="none">{name}</text>
              <path d={glyph} transform="translate(225 63) scale(1.25)" stroke="#eed6a3" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M240 114l3 4-3 4-3-4Z" fill="#dfc58f" stroke="none" />
            </g>
          ))}
        </g>
      </svg>
      <HeroMotion />
    </div>
  );
}
