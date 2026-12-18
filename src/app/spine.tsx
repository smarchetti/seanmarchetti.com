"use client";

import { useEffect, useRef } from "react";
import { createQuad, readInk } from "./gl";
import styles from "./page.module.css";
import { months } from "./work";

const fragment = `
precision highp float;
uniform vec2 uRes;
uniform float uTop;
uniform float uHead;
uniform float uOn;
uniform float uTime;
uniform float uScroll;
uniform vec3 uInk;
uniform float uDpr;

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float dx = abs(p.x - (uRes.x * 0.5 + 0.5 * uDpr));
  float y = p.y;

  float behind = max(uHead - y, 0.0);
  float inTrail = step(uTop, y) * step(y, uHead);
  float fade = 0.2 + 0.8 * exp(-behind / (280.0 * uDpr));
  float spark = 0.7 + 0.3 * sin((y + uScroll * 1.5 * uDpr) / (14.0 * uDpr));
  float core = 1.0 - smoothstep(0.45 * uDpr, 1.3 * uDpr, dx);
  float halo = exp(-dx / (5.0 * uDpr)) * 0.2 * exp(-behind / (150.0 * uDpr));
  float trail = inTrail * (core * 0.9 * fade * spark + halo);

  float d = length(vec2(dx, y - uHead));
  float pulse = 0.9 + 0.1 * cos(uTime * 2.6);
  float head = (exp(-d / (10.0 * uDpr)) * 0.5 + 1.0 - smoothstep(2.0 * uDpr, 3.2 * uDpr, d)) * pulse;

  float a = clamp(trail + head, 0.0, 1.0) * uOn;
  gl_FragColor = vec4(uInk * a, a);
}
`;

export function SpineLight() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    if (!canvas || !section) return;
    const entries = [...section.querySelectorAll<HTMLElement>("li[data-from]")];
    const closing = section.querySelector<HTMLElement>("[data-closing]");
    const spans = entries.map((entry) =>
      months(entry.dataset.from ?? "", entry.dataset.to ?? null),
    );
    const longest = Math.max(...spans);
    entries.forEach((entry, i) => entry.style.setProperty("--t", (spans[i] / longest).toFixed(4)));

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const quad = createQuad(canvas, fragment);
    if (!quad) return;
    const { gl, uniform, draw } = quad;
    const uRes = uniform("uRes");
    const uTop = uniform("uTop");
    const uHead = uniform("uHead");
    const uOn = uniform("uOn");
    const uTime = uniform("uTime");
    const uScroll = uniform("uScroll");
    const uInk = uniform("uInk");
    const uDpr = uniform("uDpr");
    const scheme = window.matchMedia("(prefers-color-scheme: light)");
    const setInk = () => gl.uniform3fv(uInk, readInk());
    setInk();

    let dpr = 1;
    let head = Number.NaN;
    let frame = 0;
    let visible = false;
    let moving = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uDpr, dpr);
    };

    const tick = () => {
      const box = canvas.getBoundingClientRect();
      const nodes = entries.map((entry) => entry.getBoundingClientRect().top - box.top);
      const top = nodes[0];
      const end = entries.at(-1)!.getBoundingClientRect().bottom - box.top;
      const room = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      const finish = 1 - Math.min(Math.max(room / (window.innerHeight * 0.5), 0), 1);
      const reading = window.innerHeight * (0.62 + 0.38 * finish) - box.top;
      const target = Math.min(Math.max(reading, top), end);
      const gap = Number.isNaN(head) ? 0 : target - head;
      head = Number.isNaN(head) ? target : head + gap * 0.14;
      const settled = Math.abs(gap) < 0.5;
      if (!settled) moving += 1 / 60;

      entries.forEach((entry, i) => {
        entry.toggleAttribute("data-lit", head >= nodes[i] - 1);
      });
      closing?.toggleAttribute("data-lit", head >= end - 1);

      gl.uniform1f(uTop, top * dpr);
      gl.uniform1f(uHead, head * dpr);
      gl.uniform1f(uOn, Math.min(Math.max((reading - top) / 80, 0), 1));
      gl.uniform1f(uTime, moving);
      gl.uniform1f(uScroll, window.scrollY);
      draw();
      frame = visible && !document.hidden && !settled ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    observer.observe(section);

    const onResize = () => {
      resize();
      wake();
    };
    const onScheme = () => {
      setInk();
      wake();
    };

    resize();
    section.dataset.armed = "";
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", wake);
    scheme.addEventListener("change", onScheme);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      delete section.dataset.armed;
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", wake);
      scheme.removeEventListener("change", onScheme);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.spineLight} aria-hidden="true" />;
}
