import type { ReactNode } from "react";

/** Crteži frizura, kao poster sa oblicima šišanja na zidu berbernice. */
type Look = { title: string; back: string; skin: string; shade: string; hair: string; cape: string; stripe: string; draw: (l: Look) => ReactNode; behind?: (l: Look) => ReactNode };

const FACE = "M104 150c0-46 24-74 56-74s56 28 56 74v38c0 44-26 82-56 82s-56-38-56-82z";

function Bust({ look, id }: { look: Look; id: string }) {
  const { back, skin, shade, hair, cape, stripe } = look;
  return (
    <svg viewBox="0 0 320 400" aria-hidden="true">
      <rect width="320" height="400" fill={back} />
      {look.behind?.(look)}
      <defs>
        <clipPath id={`${id}-face`}><path d={FACE} /></clipPath>
        <clipPath id={`${id}-cape`}><path d="M-10 410c0-62 52-92 116-102 16 24 92 24 108 0 64 10 116 40 116 102z" /></clipPath>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={hair} /><stop offset=".45" stopColor={hair} stopOpacity=".72" /><stop offset="1" stopColor={hair} stopOpacity="0" /></linearGradient>
      </defs>
      <path d="M128 240h64v76c-10 22-54 22-64 0z" fill={shade} />
      <g clipPath={`url(#${id}-cape)`}>
        <rect x="-10" y="300" width="340" height="110" fill={cape} />
        {[18, 62, 106, 150, 194, 238, 282].map((x) => <rect key={x} x={x} y="290" width="12" height="120" fill={stripe} />)}
      </g>
      <path d="M103 306c18 28 96 28 114 0l5 12c-20 32-104 32-124 0z" fill="#ECEADF" />
      <path d="M106 166c-17-9-25 5-21 23 3 17 13 28 25 24zM214 166c17-9 25 5 21 23-3 17-13 28-25 24z" fill={skin} />
      <path d={FACE} fill={skin} />
      <path d="M160 160v40c0 5-3 8-10 9 4 5 16 6 21 0" fill="none" stroke={shade} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M121 158q14-9 28-1M171 157q14-8 28 1" fill="none" stroke={hair} strokeWidth="8" strokeLinecap="round" />
      <path d="M126 178q10 7 19 0M175 178q10 7 19 0" fill="none" stroke="#1C1C19" strokeWidth="5" strokeLinecap="round" />
      {look.draw(look)}
    </svg>
  );
}

const mouth = <path d="M143 234q17 9 34 0" fill="none" stroke="#1C1C19" strokeWidth="5" strokeLinecap="round" />;

const LOOKS: Look[] = [
  {
    title: "Fade", back: "#B8352D", skin: "#E2AE86", shade: "#C98F66", hair: "#231812", cape: "#1C1C19", stripe: "#282723",
    draw: () => (
      <>
        {mouth}
        <path d="M99 104h22v92l-15 6c-7-32-9-66-7-98zM221 104h-22v92l15 6c7-32 9-66 7-98z" fill="url(#fade-fade)" />
        <path d="M99 128c-8-46 14-84 62-84 50 0 70 34 60 84-4-14-9-22-16-28-30 8-62 8-90 0-7 6-12 14-16 28z" fill="#231812" />
        <path d="M120 74c20-14 56-16 80-2M116 88c24-12 64-12 88-2" fill="none" stroke="#5A4032" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Klasično šišanje", back: "#2B4A8B", skin: "#F0C7A4", shade: "#D9A67F", hair: "#8A4B22", cape: "#ECEADF", stripe: "#DAD7C8",
    draw: (l) => (
      <>
        {mouth}
        <path d="M100 176c-12-40-10-74 8-96 20-26 74-38 104-10 18 17 22 58 8 106l-9-4c2-24-1-44-9-58-34 2-62-6-80-22-6 18-12 26-14 80z" fill={l.hair} />
        <path d="M122 92C118 58 154 34 196 48c22 8 34 30 32 54-36 12-78 10-106-10z" fill="#A4602F" />
        <path d="M136 84c22 12 52 14 82 8M144 66c22 8 46 10 70 8" fill="none" stroke="#7A401B" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Na jednu dužinu", back: "#DDAA4A", skin: "#8D5A3B", shade: "#74462C", hair: "#17100C", cape: "#B8352D", stripe: "#A32B24",
    draw: (l) => (
      <>
        {mouth}
        <path d="M103 164c-6-54 16-92 57-92s63 38 57 92l-9 2c1-24-4-42-14-54-22-9-46-9-68 0-10 12-15 30-14 54z" fill={l.hair} opacity=".86" />
        <path d="M120 206c4 40 22 62 40 62s36-22 40-62" fill="none" stroke={l.hair} strokeWidth="9" strokeLinecap="round" opacity=".32" />
      </>
    ),
  },
  {
    title: "Brada", back: "#ECEADF", skin: "#EDBE9B", shade: "#D29D77", hair: "#3A2A21", cape: "#2B4A8B", stripe: "#253F78",
    draw: (l) => (
      <>
        <path d="M101 168c-2 14-1 26 1 40 6 50 30 92 58 92s52-42 58-92c2-14 3-26 1-40l-9 6c0 20-6 34-18 36-20-14-44-14-64 0-12-2-18-16-18-36z" fill={l.hair} />
        <path d="M160 214c-14-10-34-4-38 12 14 8 30 8 38 0 8 8 24 8 38 0-4-16-24-22-38-12z" fill="#523C30" />
        <path d="M148 238q12 7 24 0" fill="none" stroke="#EDBE9B" strokeWidth="6" strokeLinecap="round" />
        <path d="M101 132c-6-44 20-76 60-76s64 30 58 76c-6-16-14-24-24-28-24 6-48 6-70 0-10 4-18 12-24 28z" fill={l.hair} />
        <path d="M124 84c22-14 54-14 74 0" fill="none" stroke="#6A4F40" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
  },
];

export function Haircuts() {
  return (
    <ul>
      {LOOKS.map((look, i) => (
        <li key={look.title}>
          <Bust look={look} id={i ? `cut-${i}` : "fade"} />
          <h3>{look.title}</h3>
        </li>
      ))}
    </ul>
  );
}
