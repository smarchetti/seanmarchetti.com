const head = `
precision highp float;
uniform float uTime;
uniform vec2 uCenter;
uniform float uRadius;
uniform float uAlpha;
uniform vec3 uInk;
uniform float uDpr;

const float TAU = 6.28318530718;

float hash(float n) {
  return fract(sin(n * 127.1 + 11.3) * 43758.5453);
}

float thin(float distance, float width) {
  return 1.0 - smoothstep(0.35 * uDpr, width * uDpr, distance);
}

float core(float r, float R) {
  return 0.3 * exp(-r / (R * 0.07)) + 1.0 - smoothstep(1.6 * uDpr, 2.6 * uDpr, r);
}

void emit(float a) {
  a = clamp(a, 0.0, 1.0) * uAlpha;
  gl_FragColor = vec4(uInk * a, a);
}
`;

export const fanFragment = `${head}
void main() {
  vec2 d = gl_FragCoord.xy - uCenter;
  float r = length(d);
  float R = uRadius;
  float rn = clamp(r / R, 0.0, 1.0);
  float spacing = TAU / 64.0;
  float theta = atan(d.y, d.x) - uTime * 0.035;
  float index = floor(theta / spacing + 0.5);
  float seed = hash(mod(index, 64.0));
  float len = R * (0.74 + 0.26 * seed);
  float across = abs(theta - index * spacing) * r;

  float density = r * spacing;
  float average = clamp(1.1 * uDpr / max(density, 0.001), 0.0, 1.0);
  float line = mix(average, thin(across, 1.1), smoothstep(1.5 * uDpr, 4.0 * uDpr, density));
  line *= step(r, len) * 0.3 * (0.45 + 0.55 * (1.0 - rn));

  float pulse = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.6 + seed * TAU));
  float tip = (1.0 - smoothstep(1.0 * uDpr, 2.0 * uDpr, length(vec2(r - len, across)))) * pulse;

  emit(line + tip + core(r, R));
}
`;
