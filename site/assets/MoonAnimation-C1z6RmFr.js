import{j as m}from"./index-C6aZJmDS.js";import{C as v}from"./CardMotion-9WaBZepw.js";const s=118,o=229,f=[`M5 217 C12 217 19 222 20 227 C28 229 28 240 36 242
    L35 252 C47 250 53 258 57 261 C64 257 74 264 77 271
    C87 269 88 259 102 261 C116 259 117 266 125 271 C133 272 135 280 137 286
    C148 287 156 293 164 299 C174 300 186 306 192 311
    C176 312 169 308 162 311 C148 307 144 312 133 308 L121 311 L106 307
    C99 308 92 304 84 305 C67 300 60 304 47 302 C28 302 18 293 5 298 Z`,`M267 197 C279 193 291 192 300 186 C306 182 313 184 321 183
    C327 179 326 173 334 171 C341 169 341 172 346 171 C353 169 354 156 362 153
    C370 147 377 151 380 145 C386 144 391 137 397 135 L412 132
    L414 195 C405 198 401 193 396 191 C386 199 379 199 373 199
    C367 204 361 206 352 205 C340 211 330 209 320 205
    C313 207 305 201 300 200 C289 201 278 197 267 197 Z`];let r;function d(e){if(r)return r;const a=document.createElement("canvas");a.width=e,a.height=o;const t=a.getContext("2d",{willReadFrequently:!0});return t.translate(0,-s),t.filter="blur(2px)",t.lineWidth=5,r=new Uint8Array(e*o*4),f.forEach((l,p)=>{const n=new Path2D(l);t.clearRect(0,s,e,o),t.fill(n),t.stroke(n);const{data:i}=t.getImageData(0,0,e,o);for(let c=0;c<i.length;c+=4)r[c+p]=i[c+3]}),r}const u={cloudMasks:e=>[e,o,d(e)]},h=`
uniform sampler2D cloudMasks;

const vec2 moonCenter = vec2(208.0, 190.0);
const vec2 moonRadius = vec2(149.0, 147.0);

float diskMask(vec2 p) {
  float distance = length((p - moonCenter) / moonRadius);
  return 1.0 - smoothstep(0.992, 1.008, distance);
}

vec4 lunarHalo(vec2 p, vec3 original) {
  vec2 disk = (p - moonCenter) / moonRadius;
  float edge = length(disk) - 1.0;
  if (edge < -0.02 || edge > 0.28) return vec4(0.0);

  float pulse = 0.5 + 0.5 * sin(time * 1.18);
  float glow = exp(-max(edge, 0.0) / mix(0.065, 0.12, pulse));
  float rim = smoothstep(-0.02, 0.02, edge) * (1.0 - smoothstep(0.20, 0.28, edge));
  float sky = smoothstep(47.0, 66.0, p.y) * (1.0 - smoothstep(0.015, 0.16, original.r - original.b));
  return vec4(0.78, 0.70, 0.97, rim * glow * sky * mix(0.07, 0.34, pulse));
}

vec4 lunarLight(vec2 p, vec3 surface) {
  vec2 disk = (p - moonCenter) / moonRadius;
  float travel = mix(-1.65, 1.65, fract(time / 6.4));
  float distance = (dot(disk, vec2(0.84, 0.54)) - travel) / 0.38;
  float wake = min(0.0, distance + 0.43);
  float beam = 0.79 * exp(-distance * distance)
    + 0.21 * exp(-wake * wake) * (1.0 - smoothstep(-0.43, 0.75, distance));
  vec3 color = mix(surface * 0.86, surface * 1.08, beam);
  color = mix(color, vec3(1.0, 0.96, 0.85), 0.23 * beam);
  return vec4(color, diskMask(p) * smoothstep(45.0, 52.0, p.y));
}

vec2 cloudMaskAt(vec2 p) {
  return texture2D(cloudMasks, vec2(p.x / size.x, (p.y - ${s}.0) / ${o}.0)).rg;
}

vec3 restoredSky(vec2 p, vec2 mask) {
  // Отражённая выборка сохраняет кривизну диска на месте исходного облака.
  vec2 moonSample = vec2(2.0 * moonCenter.x - p.x, p.y);
  vec3 surface = texture2D(artwork, moonSample / size).rgb;
  vec2 skySample = vec2(clamp(p.x * 0.38, 14.0, 51.0), p.y - 62.0);
  if (mask.g > mask.r) skySample = vec2(clamp(p.x, 368.0, 400.0), p.y - 63.0);
  vec3 sky = texture2D(artwork, skySample / size).rgb;
  return mix(sky, surface, diskMask(p));
}

float cloudDensity(vec2 p, vec2 layer) {
  float shape = dot(cloudMaskAt(p), layer);
  if (shape <= 0.0) return 0.0;

  vec3 painted = texture2D(artwork, p / size).rgb;
  float moonlight = smoothstep(0.12, 0.29, painted.r - painted.b);
  float boundary = smoothstep(8.0, 34.0, p.x) * (1.0 - smoothstep(386.0, 412.0, p.x));
  return shape * boundary * (1.0 - moonlight * diskMask(p));
}

vec4 cloudAt(vec2 p, vec2 samplePoint, vec2 layer) {
  float density = cloudDensity(samplePoint, layer);
  if (density <= 0.0) return vec4(0.0);

  vec3 painted = texture2D(artwork, samplePoint / size).rgb;
  float outer = cloudDensity(samplePoint - vec2(0.0, 3.0), layer);
  float disk = diskMask(p);
  float silver = smoothstep(0.0, 0.42, density - outer) * disk;
  vec3 color = mix(painted, vec3(0.89, 0.86, 0.99), silver * 0.68);
  return vec4(color, density * mix(0.92, 0.84, disk));
}

vec4 driftingCloud(vec2 p, vec2 layer, float phase, float travel) {
  // Две копии смещены на полцикла и растворяются перед повтором.
  float nextPhase = fract(phase + 0.5);
  float weight = sin(phase * 3.141593);
  weight *= weight;
  vec4 first = cloudAt(p, p + vec2((phase - 0.5) * travel, 0.0), layer);
  vec4 next = cloudAt(p, p + vec2((nextPhase - 0.5) * travel, 0.0), layer);
  float firstAlpha = first.a * weight;
  float nextAlpha = next.a * (1.0 - weight);
  float alpha = firstAlpha + nextAlpha;
  return vec4((first.rgb * firstAlpha + next.rgb * nextAlpha) / max(alpha, 0.001), alpha);
}

vec4 moonSky(vec2 p) {
  vec3 original = texture2D(artwork, uv).rgb;
  vec4 scene = vec4(0.0);
  vec3 background = original;
  if (p.y > ${s}.0 && p.y < ${s+o}.0 && p.x > 8.0 && p.x < 412.0) {
    vec2 mask = cloudMaskAt(p);
    float repair = max(mask.r, mask.g);
    if (repair > 0.0) {
      vec3 restored = restoredSky(p, mask);
      background = mix(original, restored, repair);
      scene = vec4(restored, repair);
    }
  }
  scene = overFrame(scene, lunarHalo(p, background));
  scene = overFrame(scene, lunarLight(p, background));
  if (p.y > 122.0 && p.y < 320.0) {
    float fade = smoothstep(9.0, 18.0, p.x) * (1.0 - smoothstep(402.0, 411.0, p.x));
    vec4 distant = driftingCloud(p, vec2(0.0, 1.0), fract(time / 23.0 + 0.19), 150.0);
    vec4 near = driftingCloud(p, vec2(1.0, 0.0), fract(time / 16.0 + 0.42), 144.0);
    distant.a *= fade;
    near.a *= fade;
    scene = overFrame(overFrame(scene, distant), near);
  }
  return scene;
}

vec4 lakeReflection(vec2 p, vec3 original) {
  float depth = clamp((p.y - 462.0) / 235.0, 0.0, 1.0);
  float distance = abs(p.x - mix(207.0, 213.0, depth));
  float banks = 1.0 - smoothstep(mix(58.0, 90.0, depth), mix(103.0, 132.0, depth), distance);
  float water = smoothstep(462.0, 480.0, p.y) * (1.0 - smoothstep(672.0, 692.0, p.y));
  float coverage = banks * water;
  if (coverage <= 0.0) return vec4(0.0);

  // Расстояние между гребнями растёт к переднему плану.
  float wave = 43.0 * log(1.0 + 3.0 * depth) - time * 3.2 + 0.7 * sin(p.x * 0.028);
  float crossWave = p.x * 0.086 + p.y * 0.042 + time * 0.68;
  vec2 offset = vec2(7.8 * sin(wave) + 3.2 * sin(wave * 0.64 + crossWave), 1.8 * cos(wave + crossWave));
  offset *= coverage * mix(0.26, 1.0, depth);
  vec3 reflection = texture2D(artwork, (p + offset) / size).rgb;

  float warm = smoothstep(0.02, 0.29, reflection.r - reflection.b);
  float crest = pow(0.5 + 0.5 * cos(wave + 0.65 * sin(crossWave)), 3.0);
  float lit = warm * smoothstep(0.24, 0.67, reflection.r);
  float wake = fract(time / 6.4 + 0.39);
  float front = (depth - mix(-0.10, 1.15, wake)) / mix(0.075, 0.18, depth);
  float swell = exp(-front * front) * smoothstep(0.0, 0.09, wake) * (1.0 - smoothstep(0.76, 1.0, wake));
  vec3 color = reflection * (1.0 - lit * (1.0 - crest) * 0.28);
  color = mix(color, vec3(1.0, 0.95, 0.80), lit * (crest * 0.52 + swell * (0.10 + 0.26 * crest)));
  return vec4(color, coverage * max(0.68, smoothstep(0.03, 0.27, original.r - original.b)));
}

vec4 paintScene(vec2 p) {
  vec4 scene = vec4(0.0);
  if (p.y > 46.0 && p.y < 380.0) {
    scene = moonSky(p);
  }
  if (p.y > 462.0 && p.y < 692.0) {
    scene = lakeReflection(p, texture2D(artwork, uv).rgb);
  }
  return scene;
}
`;function g({imageRef:e,thumbnail:a,enlarged:t}){return m.jsx(v,{imageRef:e,name:"moon",shader:h,textures:u,shared:!0,thumbnail:a,enlarged:t})}export{g as MoonAnimation};
