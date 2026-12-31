"use client";
import { Jost } from "next/font/google";
import type { CSSProperties, MouseEvent } from "react";

const font = Jost({ subsets: ["latin"] });

const planets = [
  { name: "Community", size: 44, color: "#0077ff", depth: 14, place: "lg:right-[8%] lg:top-24", look: "" },
  { name: "Code Lab", size: 100, color: "#7b00ff", depth: 30, place: "lg:left-[11%] lg:top-44", look: "" },
  { name: "AI Mentor", size: 108, color: "#e6005c", depth: 36, place: "lg:right-[7%] lg:top-64", look: "striped" },
  { name: "Course", size: 76, color: "#ff3300", depth: 24, place: "lg:right-[20%] lg:top-[470px]", look: "ringed" },
  { name: "Challenges", size: 72, color: "#2b2bff", depth: 20, place: "lg:left-[5%] lg:top-[470px]", look: "" },
  { name: "Progress", size: 54, color: "#00bfa5", depth: 16, place: "lg:right-[4%] lg:top-[620px]", look: "" },
];

const clouds = [
  { color: "#d0002f", x: 920, y: 330, w: 420, h: 260, seed: 3 },
  { color: "#ff5a00", x: 120, y: 430, w: 430, h: 180, seed: 8 },
  { color: "#0057ff", x: 620, y: 120, w: 380, h: 220, seed: 14 },
  { color: "#8a00c2", x: 250, y: 780, w: 480, h: 240, seed: 21 },
  { color: "#c4006a", x: 840, y: 760, w: 360, h: 220, seed: 30 },
];

const stars = Array.from({ length: 110 }, (_, i) => ({
  left: (i * 61.8) % 100,
  top: (i * 38.7 + (i % 7) * 11) % 100,
  size: 5 + (i % 5) * 2,
  delay: (i % 9) * 0.4,
}));

function Sky() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <svg className="h-full w-full" viewBox="0 0 1000 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="fade">
            <stop offset="20%" stopColor="white" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          {clouds.map((c) => (
            <filter key={c.seed} id={`cloud${c.seed}`} colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves="5" seed={c.seed} />
              <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.5 0 0 0 -1.4" result="puffs" />
              <feFlood floodColor={c.color} />
              <feComposite in2="puffs" operator="in" />
              <feComposite in2="SourceAlpha" operator="in" />
            </filter>
          ))}
        </defs>
        {clouds.map((c) => (
          <ellipse key={c.seed} cx={c.x} cy={c.y} rx={c.w} ry={c.h} fill="url(#fade)" filter={`url(#cloud${c.seed})`} />
        ))}
      </svg>
      {stars.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: s.size, animationDelay: `${s.delay}s` }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

function move(e: MouseEvent<HTMLElement>) {
  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;
  e.currentTarget.style.setProperty("--x", String(x));
  e.currentTarget.style.setProperty("--y", String(y));
}

export default function Home() {
  return (
    <main onMouseMove={move} className={`${font.className} night relative isolate min-h-screen overflow-hidden text-center text-white`}>
      <Sky />
      <span aria-hidden="true" className="shooting-star" />

      <nav className="flex items-center justify-between border-b border-white/20 px-6 py-4">
        <span className="text-xl tracking-[0.2em]">CODEVERSE</span>
        <button className="rounded-full border border-white px-5 py-1 text-sm">SIGN IN</button>
      </nav>

      <section className="title px-6 pt-20">
        <h1 className="text-4xl font-medium tracking-wide sm:text-5xl">WELCOME TO CODEVERSE</h1>
        <p className="mt-4 text-sm tracking-[0.3em]">EXPLORE THE CODE WORLD, ONE AT A TIME</p>
        <button className="mt-8 rounded-full border-2 border-white bg-black/40 px-10 py-3 transition hover:bg-white hover:text-black">
          START LEARNING
        </button>
      </section>

      <div className="mt-10 flex flex-wrap justify-center gap-8 px-4 lg:contents">
        {planets.map((p) => (
          <div key={p.name} className={`depth lg:absolute ${p.place}`} style={{ "--d": `${p.depth}px` } as CSSProperties}>
            <div className="float flex flex-col items-center">
              <div className={`orb relative ${p.look}`} style={{ "--c": p.color, width: p.size, height: p.size } as CSSProperties} />
              <span className="title mt-3 text-sm uppercase tracking-widest">{p.name}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative mx-auto mt-24 h-64 max-w-xl lg:mt-40">
        <div aria-hidden="true" className="absolute -top-12 left-1/2 h-14 w-0.5 bg-white">
          <span className="absolute left-0.5 top-0 h-6 w-10 bg-cyan-400" />
        </div>
        <div className="h-full overflow-hidden">
          <div className="big-planet aspect-square w-full rounded-full" />
        </div>
        <p className="title absolute bottom-6 w-full tracking-[0.3em]">EXPLORE OUR UNIVERSE</p>
      </div>
    </main>
  );
}