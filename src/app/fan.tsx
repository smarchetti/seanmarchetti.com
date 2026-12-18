"use client";

import { useEffect, useRef } from "react";
import { createQuad, readInk } from "./gl";
import styles from "./page.module.css";

const fragment = `
precision highp float;
uniform float uTime;
uniform vec2 uCenter;
uniform float uRadius;
uniform float uAlpha;
uniform vec3 uInk;
uniform float uDpr;

const float N = 96.0;
const float TAU = 6.28318530718;

float hash(float n) {
  return fract(sin(n * 127.1 + 11.3) * 43758.5453);
}

void main() {
  vec2 d = gl_FragCoord.xy - uCenter;
  float r = length(d);
  float R = uRadius;
  float rn = clamp(r / R, 0.0, 1.0);

  float twist = 0.55 * (1.0 - rn) * (1.0 - rn);
  float spacing = TAU / N;
  float theta = atan(d.y, d.x) - uTime * 0.035 - twist;
  float index = floor(theta / spacing + 0.5);
  float seed = hash(mod(index, N));
  float len = R * (0.78 + 0.22 * seed);
  float across = abs(theta - index * spacing) * r;

  float line = 1.0 - smoothstep(0.35 * uDpr, 1.1 * uDpr, across);
  line *= step(r, len) * smoothstep(R * 0.03, R * 0.35, r) * 0.2;

  float pulse = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.6 + seed * TAU));
  float dot = 1.0 - smoothstep(1.0 * uDpr, 2.0 * uDpr, length(vec2(r - len, across)));
  dot *= pulse;

  float glow = 0.16 * exp(-r / (R * 0.12));
  float core = 1.0 - smoothstep(1.6 * uDpr, 2.6 * uDpr, r);

  float a = clamp(line + dot + glow + core, 0.0, 1.0) * uAlpha;
  gl_FragColor = vec4(uInk * a, a);
}
`;

function scrollProgress(track: HTMLElement, reduced: boolean) {
  const room = track.offsetHeight - window.innerHeight;
  return reduced || room <= 0 ? 1 : Math.min(Math.max(window.scrollY / room, 0), 1);
}

const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function Fan({ trackId }: { trackId: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const track = document.getElementById(trackId);
    if (!track) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () =>
      track.style.setProperty("--p", scrollProgress(track, motion.matches).toFixed(4));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
    };
  }, [trackId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const track = document.getElementById(trackId);
    if (!canvas || !track) return;
    const quad = createQuad(canvas, fragment);
    if (!quad) return;
    const { gl, uniform: u, draw: paint } = quad;

    const uTime = u("uTime");
    const uCenter = u("uCenter");
    const uRadius = u("uRadius");
    const uAlpha = u("uAlpha");
    const uInk = u("uInk");
    const uDpr = u("uDpr");

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scheme = window.matchMedia("(prefers-color-scheme: light)");
    const setInk = () => gl.uniform3fv(uInk, readInk());
    setInk();

    let dpr = 1;
    let width = 0;
    let height = 0;
    let progress = 0;
    let frame = 0;
    const start = performance.now();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uDpr, dpr);
    };

    const readProgress = () => {
      progress = scrollProgress(track, motion.matches);
    };

    const target = () => {
      const box = canvas.getBoundingClientRect();
      const cell = track.querySelector<HTMLElement>("[data-fan-cell]");
      const visible = cell && cell.offsetParent !== null;
      const rect = (
        visible ? cell : track.querySelector<HTMLElement>("h1")
      )?.getBoundingClientRect();
      if (!rect) return { x: width / 2, y: height / 2, r: Math.min(width, height) * 0.2 };
      if (visible) {
        return {
          x: rect.left - box.left + rect.width / 2,
          y: rect.top - box.top + rect.height / 2,
          r: Math.min(rect.width, rect.height) * 0.4,
        };
      }
      const r = Math.min(rect.width, rect.height) * 0.28;
      return { x: rect.right - box.left - r * 1.3, y: rect.top - box.top + r * 1.4, r };
    };

    const draw = (now: number) => {
      const t = ease(progress);
      const end = target();
      const x = lerp(width / 2, end.x, t);
      const y = lerp(height * 0.46, end.y, t);
      const r = lerp(Math.min(width, height) * 0.38, end.r, t);
      gl.uniform1f(uTime, motion.matches ? 0 : (now - start) / 1000);
      gl.uniform2f(uCenter, x * dpr, (height - y) * dpr);
      gl.uniform1f(uRadius, r * dpr);
      gl.uniform1f(uAlpha, lerp(1, 0.9, t) - 0.45 * Math.sin(Math.PI * t));
      paint();
    };

    const loop = (now: number) => {
      draw(now);
      frame = motion.matches || document.hidden ? 0 : requestAnimationFrame(loop);
    };

    const restart = () => {
      cancelAnimationFrame(frame);
      readProgress();
      frame = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      readProgress();
      if (motion.matches) draw(performance.now());
    };

    const onResize = () => {
      resize();
      restart();
    };

    const onScheme = () => {
      setInk();
      restart();
    };

    resize();
    restart();
    canvas.dataset.ready = "";
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", restart);
    motion.addEventListener("change", restart);
    scheme.addEventListener("change", onScheme);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", restart);
      motion.removeEventListener("change", restart);
      scheme.removeEventListener("change", onScheme);
    };
  }, [trackId]);

  return <canvas ref={canvasRef} className={styles.fan} aria-hidden="true" />;
}
