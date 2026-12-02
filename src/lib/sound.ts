"use client";

import { useStore } from "./store";

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined" || useStore.getState().muted) return null;
  try {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx ??= new Ctor();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, dur: number, type: OscillatorType = "sine", peak = 0.06, delay = 0) {
  const a = audio();
  if (!a) return;
  const t0 = a.currentTime + delay;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

/** Short filtered noise burst: the rubber stamp landing on paper. */
function thud(delay = 0) {
  const a = audio();
  if (!a) return;
  const t0 = a.currentTime + delay;
  const len = Math.floor(a.sampleRate * 0.12);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = a.createBufferSource();
  src.buffer = buf;
  const lp = a.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 900;
  const g = a.createGain();
  g.gain.value = 0.5;
  src.connect(lp).connect(g).connect(a.destination);
  src.start(t0);
  tone(110, 0.14, "sine", 0.12, delay);
}

export const sfx = {
  tap: () => tone(720, 0.05, "triangle", 0.035),
  toggle: (on: boolean) => tone(on ? 880 : 560, 0.05, "triangle", 0.035),
  deny: () => tone(240, 0.12, "triangle", 0.05),
  analyzerStart: () => {
    tone(523, 0.08, "square", 0.025);
    tone(784, 0.08, "square", 0.025, 0.1);
  },
  analyzerRow: () => tone(1320, 0.03, "square", 0.015),
  alarm: () => {
    tone(880, 0.14, "sawtooth", 0.035);
    tone(660, 0.14, "sawtooth", 0.035, 0.17);
  },
  correct: () => {
    tone(587.33, 0.1, "sine", 0.07);
    tone(880, 0.22, "sine", 0.08, 0.11);
  },
  wrong: () => {
    tone(311.13, 0.16, "triangle", 0.07);
    tone(233.08, 0.26, "triangle", 0.07, 0.17);
  },
  stamp: (delay = 0) => thud(delay),
  tickUrgent: () => tone(1000, 0.03, "sine", 0.02),
};
