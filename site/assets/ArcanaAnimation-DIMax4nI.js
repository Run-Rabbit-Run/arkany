import{j as g}from"./index-CtZzlQkX.js";import{C as f}from"./CardMotion-CKu78ElU.js";const d={"high-priestess":["M91 59 Q80 63 77 103 Q72 155 39 205 L21 231 L13 256 Q35 244 51 228 Q76 196 88 166 L83 160 Q93 127 92 105 L88 96 Z","M118 59 Q130 63 131 103 Q137 157 170 206 Q184 224 200 245 L199 265 Q165 240 147 211 Q133 192 123 161 L128 155 Q116 126 116 102 L120 91 Z"],empress:["M19 266 Q24 248 38 257 L50 273 L50 252 L59 244 L72 266 L84 253 L92 262 L85 282 L102 298 L116 322 L139 342 L124 349 L102 345 Q86 326 73 322 L57 337 L32 341 L24 323 L31 300 Z","M132 108 Q156 100 169 111 L181 107 L198 118 L200 134 Q183 135 170 127 L155 127 L140 120 Z"],emperor:["M73 174 Q107 174 132 190 L158 213 Q168 241 178 264 L199 290 L200 344 Q169 332 152 307 Q134 311 124 301 L116 276 Q89 269 70 284 L53 275 Q60 249 61 227 Z"],hierophant:["M80 326 Q70 314 91 302 Q109 285 94 271 L112 269 Q130 286 111 306 Q103 318 117 325 L110 332 L92 333 Z"],chariot:["M96 65 Q80 78 61 83 Q39 84 19 96 L10 114 L10 124 Q19 117 28 116 L38 120 Q50 108 69 104 L83 101 Q99 91 108 77 Z","M53 21 L62 20 Q55 30 55 42 Q46 52 25 57 L17 51 Q27 46 32 41 L40 38 Q45 28 53 21 Z"],hermit:["M53 81 Q41 91 27 97 Q15 110 9 122 L10 268 L25 262 Q31 279 17 294 L34 298 Q55 285 66 260 L75 230 Q69 204 82 166 L88 152 Q78 132 74 104 L64 83 Z"],"hanged-man":["M13 44 L32 31 L48 31 L71 36 L70 48 L56 57 L58 74 L40 84 L22 72 L14 78 Z M150 29 Q166 22 174 23 L191 29 L198 47 L193 53 L184 48 L181 66 L164 69 L160 56 L150 47 Z","M132 291 Q156 288 168 276 L181 266 L192 241 L200 239 L199 263 L190 269 L188 281 L159 293 L147 314 Q172 311 195 300 L199 320 L199 343 L139 345 L95 343 L100 324 L120 312 Z"],death:["M145 21 Q122 36 105 32 Q81 29 62 44 L29 80 Q55 71 64 77 Q74 78 86 69 Q100 67 114 75 Q122 72 135 57 L142 40 Z","M172 193 Q195 191 199 199 L200 334 L161 323 L155 311 Q171 281 172 258 L162 249 L171 223 Z"],temperance:["M51 313 Q68 315 86 310 Q95 303 112 308 L110 322 Q97 333 72 330 L63 345 L30 345 L18 333 Z"],devil:["M91 303 L110 302 L134 313 L117 328 L113 344 L64 344 L60 321 L76 317 Z"],world:["M61 113 Q76 116 83 119 L90 127 Q87 143 68 152 Q43 165 37 180 Q37 188 52 193 Q65 200 58 211 Q53 219 41 221 Q46 229 58 236 Q69 247 58 263 L49 264 Q54 249 44 246 Q24 240 27 218 Q32 207 43 204 Q34 203 27 195 Q16 182 26 168 Q36 156 53 151 Q76 138 73 130 Q70 124 61 124 Z","M133 75 Q149 71 164 83 Q183 97 187 115 Q190 130 171 141 Q155 148 147 151 L143 144 Q160 135 169 125 Q179 116 164 106 L147 96 L134 88 Z"]},h=Object.fromEntries(Object.entries(d).map(([e,a])=>[e,{contours:t=>{const r=t*735/420,l=Object.assign(document.createElement("canvas"),{width:t,height:r}).getContext("2d",{willReadFrequently:!0}),i=new Uint8Array(t*r*4);return l.scale(t/210,t/210),l.filter="blur(2px)",a.forEach((v,m)=>{l.clearRect(0,0,210,367.5),l.fill(new Path2D(v));const{data:s}=l.getImageData(0,0,t,r);for(let o=0;o<s.length;o+=4)i[o+m]=s[o+3]}),[t,r,i]}}])),b=`
uniform sampler2D contours;

float cycle(float period, float phase) {
  return fract(time / period + phase);
}

float envelope(float age, float rise, float fall) {
  return smoothstep(0.0, rise, age) * (1.0 - smoothstep(fall, 1.0, age));
}

float bell(float x) {
  return exp(-x * x);
}

float contour(vec2 p, vec2 channel) {
  return dot(texture2D(contours, p * 2.0 / size).rg, channel);
}

void fold(inout vec3 art, vec2 p, vec2 root, vec2 tip, float strength, float rate, vec2 channel) {
  float inside = smoothstep(0.52, 0.96, contour(p, channel));
  if (inside <= 0.0) return;
  vec2 axis = tip - root;
  float along = dot(p - root, axis) / dot(axis, axis);
  float free = smoothstep(0.06, 0.83, along);
  float wave = time * rate - along * 4.9;
  float gust = sin(wave) + 0.34 * sin(wave * 1.7 + p.x * 0.06);
  vec2 shift = normalize(vec2(axis.y, -axis.x)) * strength * gust * free * inside;
  vec2 source = p + shift;
  float allowed = inside * smoothstep(0.49, 0.95, contour(source, channel));
  art = mix(art, texture2D(artwork, source * 2.0 / size).rgb, allowed);
  art *= 1.0 + allowed * free * 0.075 * cos(wave + 0.75) * vec3(1.0, 0.90, 0.83);
}

float pathLight(vec2 p, vec2 start, vec2 end, float cursor, float width, float trail) {
  vec2 axis = end - start;
  float position = dot(p - start, axis) / dot(axis, axis);
  if (position < -0.08 || position > 1.08) return 0.0;
  float distance = length(p - mix(start, end, clamp(position, 0.0, 1.0)));
  if (distance > width * 2.3) return 0.0;
  float delta = (position - cursor) * length(axis);
  float halo = bell(distance / width) * bell(delta / (delta < 0.0 ? trail : width * 2.3));
  float core = bell(distance / (width * 0.39)) * bell(delta / (width * 1.35));
  float ends = smoothstep(-0.08, 0.045, position) * (1.0 - smoothstep(0.955, 1.08, position));
  return (halo * 0.53 + core * 0.60) * ends;
}

void lantern(inout vec3 art, vec2 p, vec2 center, vec2 extent, vec3 color, float flicker) {
  vec2 delta = (p - center) / extent;
  if (dot(delta, delta) > 2.25) return;
  float halo = exp(-2.7 * dot(delta, delta));
  float edge = 1.0 - smoothstep(1.0, 1.5, length(delta));
  light(art, color, halo * edge * (0.25 + 0.62 * flicker));
  light(art, cream, bell(length(delta) * 3.7) * (0.30 + 0.67 * flicker));
}

void ripples(inout vec3 art, vec2 p, float mask, vec3 tint, float origin, float distance, float rate) {
  if (mask <= 0.001) return;
  float depth = clamp((p.y - origin) / distance, 0.0, 1.0);
  float warp = sin(p.x * 0.12 + depth * 4.0);
  float phase = 29.0 * log(1.0 + depth * 2.8) - time * rate + warp;
  float crest = pow(0.5 + 0.5 * cos(phase), 5.0);
  float broken = 0.27 + 0.73 * pulse(0.8, p.x * 0.45 + cos(phase));
  float reflection = 0.27 + 0.65 * warm(art);
  art *= 1.0 - mask * reflection * (1.0 - crest) * 0.11;
  light(art, tint, mask * reflection * crest * broken);
}

// Локальные частицы движутся между источником и зоной затухания.
// У передних частиц ярче ядро и длиннее след.
void drift(inout vec3 art, vec2 p, vec2 origin, vec2 path, vec2 spread, vec3 tint,
           float rate, float scale, float burstAge) {
  vec2 destination = origin + path;
  vec2 margin = spread * 0.58 + vec2(15.0);
  if (any(lessThan(p, min(origin, destination) - margin))
    || any(greaterThan(p, max(origin, destination) + margin))) return;
  float halo = 0.0;
  float cores = 0.0;
  for (int i = 0; i < 12; i++) {
    float index = float(i);
    float depth = fract(index * 0.618 + 0.37);
    vec2 jitter = vec2(depth, fract(index * 0.414 + 0.22)) - 0.5;
    float age = burstAge < 0.0
      ? fract(time * rate * (0.76 + 0.51 * depth) + index * 0.3819)
      : (burstAge - depth * 0.21) * (1.05 + depth * 0.38);
    if (age <= 0.0 || age >= 1.0) continue;
    vec2 travel = path + jitter * spread * 0.65;
    vec2 center = origin + jitter * spread * (burstAge < 0.0 ? 0.50 : 0.06);
    center += travel * age + vec2(sin(age * 5.0 + index), cos(age * 7.0 + index)) * vec2(6.0, 3.0) * age;
    float radius = scale * mix(0.53, 1.13, depth);
    vec2 delta = p - center;
    if (max(abs(delta.x), abs(delta.y)) > radius * 4.2 + 5.0) continue;
    float life = envelope(age, 0.10, 0.62) * mix(0.44, 1.0, depth);
    vec2 tail = normalize(travel) * min(1.2 + depth * 5.0, length(travel) * age);
    float back = clamp(-dot(delta, tail) / max(dot(tail, tail), 0.001), 0.0, 1.0);
    float trail = length(delta + tail * back);
    halo += life * bell(length(delta) / (radius * 1.9)) * 0.48;
    cores += life * (bell(length(delta) / (radius * 0.61)) + 0.51 * bell(trail / (radius * 0.49)) * (1.0 - back));
  }
  light(art, tint, halo);
  light(art, mix(tint, cream, 0.58), cores);
}

void leaves(inout vec3 art, vec2 p, vec2 origin, vec2 path, vec2 spread, vec3 tint, float lifeRate) {
  vec2 farEnd = origin + path;
  vec2 padding = 0.6 * spread + vec2(20.0);
  if (any(lessThan(p, min(origin, farEnd) - padding))
    || any(greaterThan(p, max(origin, farEnd) + padding))) return;

  for (int i = 0; i < 8; i++) {
    float index = float(i);
    float seed = fract(index * 0.618 + 0.41);
    float age = fract(time * lifeRate * (0.78 + 0.49 * seed) + index * 0.3819);
    vec2 side = vec2(seed, fract(index * 0.719 + 0.12)) - 0.5;
    float flutter = 13.0 * age + index * 1.9;
    vec2 center = origin + side * spread + path * age;
    center.x += sin(flutter) * (2.0 + 8.0 * age);
    vec2 delta = p - center;
    if (max(abs(delta.x), abs(delta.y)) > 6.0) continue;

    float angle = flutter * 0.66;
    float c = cos(angle);
    float s = sin(angle);
    vec2 local = mat2(c, -s, s, c) * delta;
    float width = mix(0.52, 1.8, abs(sin(flutter)));
    vec2 blade = vec2(width, mix(1.7, 3.8, seed));
    float face = 1.0 - smoothstep(0.56, 1.14, length(local / blade));
    float alpha = face * envelope(age, 0.12, 0.69) * mix(0.42, 0.86, seed);
    vec3 surface = mix(tint * 0.61, tint, smoothstep(-1.0, 0.8, local.x));
    art = mix(art, surface, alpha);
  }
}
`,u={magician:`
    vec2 wand = vec2(38, 15);
    vec2 signCenter = vec2(105, 34);
    float age = cycle(3.9, 0.20);
    float beat = envelope(age, 0.13, 0.26);
    lantern(art, p, wand, vec2(26, 42), gold, beat);
    light(art, cream, pathLight(p, wand, signCenter, age * 3.6 - 0.18, 3.7, 11.0) * beat);
    drift(art, p, vec2(40, 24), vec2(64, 13), vec2(19, 40), gold, 0.0, 2.2, age * 2.0);
    float run = clamp((age - 0.21) * 2.8, 0.0, 1.0);
    float angle = run * 6.28318;
    vec2 tip = signCenter + vec2(16.0 * sin(angle), 5.0 * sin(2.0 * angle));
    light(art, gold, spot(p, tip, vec2(13, 11)) * envelope(run, 0.13, 0.69));
    light(art, cream, spot(p, tip, vec2(4, 3)) * envelope(run, 0.08, 0.82));
    light(art, gold, sweep(p, vec2(52, 226), vec2(15, 20), 0.0, 0.7) * envelope(age, 0.48, 0.65));
    light(art, cream, sweep(p, vec2(90, 261), vec2(26, 15), 0.0, 2.1) * envelope(age, 0.60, 0.77));
  `,"high-priestess":`
    fold(art, p, vec2(91, 62), vec2(16, 239), 3.0, 1.62, vec2(1, 0));
    fold(art, p, vec2(119, 62), vec2(192, 254), 3.1, 1.84, vec2(0, 1));
    float moon = cycle(4.7, 0.26);
    light(art, ice, pathLight(p, vec2(74, 52), vec2(133, 50), moon * 1.30 - 0.15, 7.0, 13.0));
    lantern(art, p, vec2(105, 44), vec2(29, 21), lilac, envelope(moon, 0.36, 0.55));
    vec2 q = (p - vec2(102, 277)) / vec2(40, 43);
    float rim = bell((length(q) - 0.94) / 0.18) * smoothstep(0.06, 0.58, q.y);
    light(art, cream, rim * warm(art) * (0.18 + 0.80 * pow(pulse(1.71, q.x * 2.7 + 1.6), 4.0)));
  `,empress:`
    fold(art, p, vec2(81, 343), vec2(38, 247), 3.9, 2.01, vec2(1, 0));
    float beat = cycle(6.6, 0.14);
    lantern(art, p, vec2(155, 55), vec2(29, 15), gold, envelope(beat, 0.28, 0.45));
    ripples(art, p, contour(p, vec2(0, 1)), gold, 102.0, 34.0, 5.1);
    drift(art, p, vec2(60, 296), vec2(54, -96), vec2(89, 39), gold, 0.29, 2.2, -1.0);
    drift(art, p, vec2(145, 147), vec2(50, -42), vec2(39, 23), cream, 0.37, 1.4, -1.0);
  `,emperor:`
    fold(art, p, vec2(87, 181), vec2(195, 335), 3.4, 1.59, vec2(1, 0));
    float age = cycle(4.7, 0.15);
    lantern(art, p, vec2(31, 47), vec2(18, 20), gold, envelope(age, 0.12, 0.25));
    float rod = pathLight(p, vec2(33, 54), vec2(48, 325), age * 1.9 - 0.08, 3.5, 33.0);
    light(art, cream, rod * (0.22 + 0.78 * warm(art)));
    float orb = envelope(age, 0.57, 0.73);
    lantern(art, p, vec2(151, 145), vec2(24, 21), gold, orb);
    light(art, cream, orbit(p, vec2(151, 146), vec2(15, 14), 0.21, 2.0) * warm(art) * orb);
    drift(art, p, vec2(151, 139), vec2(28, -63), vec2(17, 26), gold, 0.0, 2.3, (age - 0.49) * 2.2);
  `,hierophant:`
    float shaft = sweep(p, vec2(105, 57), vec2(62, 33), 1.58, 0.8);
    light(art, gold, shaft * (0.20 + 0.68 * warm(art)));
    light(art, ice, pathLight(p, vec2(46, 28), vec2(45, 105), cycle(4.9, 0.25), 10.0, 26.0) * 0.61);
    vec2 plume = p + vec2(4.0 * sin(p.y * 0.18 + time * 1.4), 0.0);
    float shape = contour(p, vec2(1, 0));
    float vapour = pathLight(plume, vec2(102, 326), vec2(100, 274), cycle(2.8, 0.2), 8.0, 22.0);
    float wisps = flow(plume, vec2(106, 325), vec2(101, 273), 13.0, 0.38, 0.61);
    light(art, lilac, shape * (0.17 + 0.76 * vapour + 0.30 * wisps));
    lantern(art, p, vec2(105, 332), vec2(15, 9), ember, pulse(3.9, 0.5));
  `,lovers:`
    vec2 star = vec2(105, 26);
    float beat = cycle(5.6, 0.14);
    lantern(art, p, star, vec2(25, 34), gold, envelope(beat, 0.20, 0.30));
    float veil = pathLight(p, vec2(105, 53), vec2(102, 145), beat * 1.75 - 0.20, 17.0, 35.0);
    light(art, rose, veil * (0.27 + 0.55 * warm(art)));
    light(art, cream, spot(p, vec2(103, 148), vec2(19, 17)) * envelope(beat, 0.62, 0.70));
    leaves(art, p, vec2(109, 318), vec2(25, -127), vec2(103, 35), rose, 0.25);
  `,chariot:`
    fold(art, p, vec2(103, 70), vec2(13, 112), 4.0, 2.65, vec2(1, 0));
    fold(art, p, vec2(58, 25), vec2(19, 51), 2.8, 2.24, vec2(0, 1));
    float beat = cycle(3.4, 0.26);
    float glint = pathLight(p, vec2(29, 205), vec2(148, 212), beat * 1.48 - 0.15, 6.0, 18.0);
    light(art, gold, glint * (0.17 + warm(art) * 0.82));
    lantern(art, p, vec2(84, 216), vec2(13, 11), gold, envelope(beat, 0.43, 0.57));
    drift(art, p, vec2(111, 323), vec2(67, -32), vec2(68, 23), cream, 0.59, 2.6, -1.0);
  `,hermit:`
    fold(art, p, vec2(72, 81), vec2(22, 287), 3.2, 1.83, vec2(1, 0));
    float beat = cycle(4.5, 0.31);
    float flame = 0.16 + 0.77 * envelope(beat, 0.34, 0.49) + 0.12 * pulse(7.7, 1.1);
    lantern(art, p, vec2(152, 78), vec2(39, 40), gold, flame);
    light(art, cream, pathLight(p, vec2(146, 97), vec2(169, 183), beat, 23.0, 28.0) * flame * 0.60);
    drift(art, p, vec2(107, 26), vec2(56, 263), vec2(116, 48), ice, 0.28, 2.5, -1.0);
    drift(art, p, vec2(120, 81), vec2(52, 135), vec2(59, 24), cream, 0.45, 1.7, -1.0);
  `,"wheel-of-fortune":`
    vec2 center = vec2(106, 155);
    vec2 q = (p - center) / vec2(85, 90);
    float radius = length(q);
    float angle = atan(q.y, q.x + 0.0001);
    float metal = warm(art) * smoothstep(0.03, 0.24, art.g - art.b);
    float turn = time * 1.85;
    float head = pow(max(0.0, cos(angle - turn)), 33.0);
    float tail = pow(max(0.0, cos(angle - turn + 0.31)), 9.0);
    float rim = bell((radius - 0.98) / 0.10);
    float spoke = bell(sin(angle * 4.0) * radius * 9.0) * smoothstep(0.21, 0.43, radius);
    light(art, gold, metal * (0.28 * tail + 0.85 * head) * max(rim, spoke * (1.0 - smoothstep(0.89, 1.0, radius))));
    float age = cycle(3.4, 0.18);
    lantern(art, p, center, vec2(23, 24), gold, envelope(age, 0.24, 0.36));
    light(art, ice, water(p, vec2(65, 195), vec2(43, 32), 2.8) * envelope(age, 0.25, 0.43) * 0.70);
    light(art, rose, sweep(p, vec2(145, 197), vec2(41, 34), 2.55, 1.2) * envelope(age, 0.57, 0.70));
  `,justice:`
    float age = cycle(4.8, 0.18);
    float blade = pathLight(p, vec2(37, 345), vec2(36, 150), age * 2.1 - 0.10, 4.4, 34.0);
    light(art, ice, blade);
    lantern(art, p, vec2(36, 150), vec2(19, 14), gold, envelope(age, 0.47, 0.56));
    float left = pathLight(p, vec2(163, 119), vec2(148, 165), (age - 0.40) * 4.0, 5.5, 10.0);
    float right = pathLight(p, vec2(176, 120), vec2(193, 167), (age - 0.61) * 4.0, 5.5, 10.0);
    light(art, gold, (left + right) * (0.31 + 0.71 * warm(art)));
    light(art, cream, sweep(p, vec2(104, 49), vec2(25, 15), 2.15, 0.4) * warm(art) * 0.71);
  `,"hanged-man":`
    fold(art, p, vec2(87, 23), vec2(22, 74), 3.4, 2.15, vec2(1, 0));
    fold(art, p, vec2(140, 25), vec2(183, 62), 3.2, 2.49, vec2(1, 0));
    float halo = orbit(p, vec2(104, 257), vec2(33, 33), 0.18, 1.8) * smoothstep(259.0, 273.0, p.y);
    light(art, cream, halo * (0.35 + 0.63 * warm(art)));
    ripples(art, p, contour(p, vec2(0, 1)), gold, 237.0, 110.0, 6.3);
    leaves(art, p, vec2(38, 55), vec2(39, 200), vec2(40, 26), gold, 0.22);
    leaves(art, p, vec2(171, 51), vec2(17, 205), vec2(24, 27), ember, 0.18);
  `,death:`
    fold(art, p, vec2(144, 22), vec2(32, 77), 4.4, 2.32, vec2(1, 0));
    float age = cycle(5.2, 0.16);
    float flower = pathLight(p, vec2(90, 63), vec2(109, 48), age * 2.7 - 0.25, 7.0, 9.0);
    light(art, cream, flower * (0.27 + 0.73 * warm(art)));
    lantern(art, p, vec2(175, 107), vec2(32, 17), ember, envelope(age, 0.51, 0.68));
    ripples(art, p, contour(p, vec2(0, 1)), gold, 195.0, 133.0, 6.9);
    leaves(art, p, vec2(24, 48), vec2(116, 154), vec2(23, 51), ember, 0.30);
  `,temperance:`
    vec2 lip = vec2(98, 95);
    vec2 cup = vec2(115, 129);
    float waterMask = line(p, lip, cup, 3.4);
    float stream = pathLight(p, lip, cup, cycle(0.88, 0.42), 2.4, 12.0)
      + 0.74 * pathLight(p, lip, cup, cycle(0.88, 0.92), 2.0, 9.0);
    light(art, ice, 0.21 * waterMask + stream * 0.58);
    lantern(art, p, cup, vec2(14, 11), cream, pulse(4.4, 0.2));
    ripples(art, p, contour(p, vec2(1, 0)), ice, 304.0, 44.0, 6.6);
    drift(art, p, vec2(114, 132), vec2(15, 24), vec2(18, 13), ice, 0.69, 1.8, -1.0);
    float wing = sweep(p, vec2(149, 49), vec2(49, 37), 1.54, 2.9);
    light(art, gold, wing * warm(art) * 0.72);
  `,devil:`
    float age = cycle(4.4, 0.20);
    float a = pathLight(p, vec2(27, 70), vec2(47, 142), age * 3.5, 4.8, 16.0);
    float b = pathLight(p, vec2(47, 142), vec2(74, 185), age * 3.5 - 1.0, 4.8, 16.0);
    float c = pathLight(p, vec2(177, 108), vec2(155, 168), age * 3.5 - 0.26, 4.8, 16.0);
    float d = pathLight(p, vec2(155, 168), vec2(129, 185), age * 3.5 - 1.26, 4.8, 16.0);
    light(art, gold, (a + b + c + d) * (0.28 + 0.72 * warm(art)));
    float mask = contour(p, vec2(1, 0));
    vec2 wobble = vec2(sin(time * 4.7 - p.y * 0.27) * 2.8 * mask, 0.0);
    art = mix(art, texture2D(artwork, (p + wobble) * 2.0 / size).rgb, mask);
    float flame = envelope(age, 0.47, 0.67);
    lantern(art, p, vec2(101, 325), vec2(38, 29), ember, flame * 0.84);
    drift(art, p, vec2(98, 329), vec2(8, -118), vec2(71, 41), ember, 0.48, 2.8, -1.0);
    drift(art, p, vec2(98, 325), vec2(-16, -100), vec2(79, 45), gold, 0.0, 3.2, (age - 0.43) * 1.6);
  `,tower:`
    vec2 a = vec2(150, 21);
    vec2 b = vec2(140, 40);
    vec2 c = vec2(126, 48);
    vec2 d = vec2(114, 73);
    vec2 e = vec2(103, 86);
    float beat = cycle(4.2, 0.08);
    float cursor = beat * 30.0;
    float strike = envelope(beat, 0.105, 0.136) * (1.0 - smoothstep(0.14, 0.24, beat));
    float shock = max(max(pathLight(p, a, b, cursor, 5.0, 13.0), pathLight(p, b, c, cursor - 1.0, 5.8, 13.0)),
      max(pathLight(p, c, d, cursor - 2.0, 6.4, 16.0), pathLight(p, d, e, cursor - 3.0, 7.0, 17.0)));
    float afterglow = max(max(line(p, a, b, 5.5), line(p, b, c, 6.0)),
      max(line(p, c, d, 7.0), line(p, d, e, 8.0)));
    light(art, lilac, spot(p, vec2(113, 69), vec2(82, 62)) * strike * 0.54);
    light(art, cream, shock + afterglow * (0.15 + 0.59 * strike));
    lantern(art, p, vec2(99, 86), vec2(36, 24), ember, strike);
    light(art, gold, sweep(p, vec2(84, 229), vec2(15, 26), 4.0, 0.7) * warm(art) * 0.80);
    drift(art, p, e, vec2(-54, 131), vec2(67, 45), ember, 0.0, 3.2, (beat - 0.13) * 1.61);
    drift(art, p, e, vec2(62, 102), vec2(56, 35), gold, 0.0, 2.45, (beat - 0.14) * 1.8);
  `,world:`
    fold(art, p, vec2(71, 122), vec2(51, 257), 3.9, 2.05, vec2(1, 0));
    fold(art, p, vec2(134, 86), vec2(160, 143), 3.0, 1.79, vec2(0, 1));
    vec2 center = vec2(105, 148);
    vec2 q = (p - center) / vec2(90, 124);
    float angle = atan(q.y, q.x + 0.0001);
    float halo = bell((length(q) - 0.99) / 0.095);
    float turn = time * 1.73;
    float wake = pow(max(0.0, cos(angle - turn + 0.37)), 10.0);
    float core = pow(max(0.0, cos(angle - turn)), 36.0);
    light(art, cream, halo * warm(art) * (0.22 * wake + 0.89 * core));
    lantern(art, p, vec2(103, 312), vec2(31, 15), gold, envelope(cycle(5.9, 0.13), 0.25, 0.53));
    drift(art, p, vec2(49, 246), vec2(-26, -128), vec2(27, 24), cream, 0.34, 1.9, -1.0);
    drift(art, p, vec2(154, 246), vec2(24, -120), vec2(32, 27), gold, 0.29, 1.65, -1.0);
  `},x=`
const vec3 teal = vec3(0.42, 0.92, 0.84);
const vec3 leaf = vec3(0.82, 0.88, 0.37);

float leafColor(vec3 art) {
  return smoothstep(0.03, 0.23, art.g - art.b) * smoothstep(-0.24, 0.08, art.g - art.r);
}

float clothColor(vec3 art) {
  return max(fabric(art), smoothstep(-0.03, 0.17, art.b - art.r));
}

void breeze(inout vec3 art, vec2 p, vec2 root, vec2 tip, float width, float strength, float rate, float colorMask) {
  vec2 axis = tip - root;
  float along = dot(p - root, axis) / dot(axis, axis);
  float influence = line(p, root, tip, width) * smoothstep(0.0, 0.85, along) * colorMask;
  if (influence <= 0.002) return;
  vec2 across = normalize(vec2(axis.y, -axis.x));
  vec2 shift = across * strength * influence * sin(time * rate - along * 3.6);
  vec3 displaced = texture2D(artwork, (p + shift) * 2.8 / size).rgb;
  art = mix(art, displaced, influence);
}

void gleam(inout vec3 art, vec2 p, vec2 from, vec2 to, float width, vec3 color, float rate, float phase) {
  float gloss = smoothstep(0.16, 0.66, max(art.r, max(art.g, art.b)));
  float streak = flow(p, from, to, width, rate, phase);
  light(art, color, streak * (0.32 + 0.60 * gloss));
}

void metal(inout vec3 art, vec2 p, vec2 center, vec2 radius, float rate, float phase) {
  float gilt = smoothstep(0.03, 0.30, art.g - art.b) * smoothstep(0.31, 0.73, art.r);
  float reflection = 0.75 * sweep(p, center, radius * 1.3, rate, phase)
    + 0.44 * orbit(p, center, radius, 0.29, rate);
  light(art, cream, reflection * (0.22 + 0.78 * gilt));
}

void blaze(inout vec3 art, vec2 p, vec2 origin, vec2 extent, float rate, float phase) {
  vec2 q = (p - origin) / extent;
  float halo = spot(p, origin, extent);
  if (halo <= 0.0) return;
  float breath = 0.48 + 0.31 * pulse(rate, phase) + 0.21 * pulse(rate * 1.57, phase + 0.5);
  float tongues = pow(pulse(rate * 1.24, q.y * 9.0 + sin(q.x * 11.0 - time * 1.7) + phase), 4.0);
  light(art, ember, halo * (0.42 + 0.55 * breath));
  light(art, cream, halo * tongues * breath);
}

void reflection(inout vec3 art, vec2 p, vec2 center, vec2 radius, vec3 color, float rate) {
  float ripple = water(p, center, radius, rate);
  float crest = water(p + vec2(6.0, 4.0), center, radius, rate);
  light(art, color, ripple * 0.77 + crest * 0.26);
}

void fallingWater(inout vec3 art, vec2 p, vec2 lip, vec2 pool, float width, float phase) {
  float stream = line(p, lip, pool, width) * 0.16;
  stream += flow(p, lip, pool, width * 1.22, 1.48, phase) * 0.82;
  stream += flow(p, lip, pool, width, 1.48, phase + 0.48) * 0.52;
  light(art, ice, stream);
}

void shower(inout vec3 art, vec2 p, vec2 center, vec2 radius, float slant, float pace) {
  float mask = spot(p, center, radius);
  if (mask <= 0.0) return;
  vec2 grid = vec2(p.x - p.y * slant, p.y - time * pace) / vec2(12.0, 45.0);
  float seed = fract(sin(floor(grid.x) * 65.3) * 153.7);
  vec2 cell = fract(grid + vec2(0.0, seed));
  float drop = (1.0 - smoothstep(0.02, 0.13, abs(cell.x - 0.50)))
    * smoothstep(0.0, 0.14, cell.y) * (1.0 - smoothstep(0.18, 0.49, cell.y));
  light(art, ice, mask * drop * (0.34 + 0.59 * seed));
}
`,L={ace:[["breeze",[72,56],[110,13],27,8,2.5,"leafColor(art)"],["gleam",[69,224],[75,32],8,"gold",.4,0],["blaze",[73,229],[65,38],3.4,.5],["motes",[69,227],[34,-116],[51,20],"ember",.52,2.4]],two:[["metal",[87,88],[12,12],2.5,.8],["reflection",[111,111],[27,40],"gold",3.9],["breeze",[63,85],[20,192],26,10,2,"clothColor(art)"]],three:[["reflection",[119,63],[41,46],"cream",4.6],["breeze",[69,68],[20,174],43,11,2.25,"fabric(art)"],["gleam",[121,226],[121,104],7,"gold",.51,.2]],four:[["blaze",[55,77],[29,34],4.2,.4],["blaze",[79,79],[27,40],3.1,1.6],["blaze",[100,72],[28,33],3.7,2.2],["breeze",[52,37],[86,57],27,6,1.8,"leafColor(art)"],["reflection",[79,203],[61,39],"gold",2.7],["motes",[74,119],[44,-58],[89,26],"cream",.3,2]],five:[["gleam",[12,98],[115,161],8,"gold",.65,.06],["gleam",[40,166],[110,126],8,"cream",.65,.54],["blaze",[76,133],[56,44],4.9,1],["motes",[75,135],[-50,51],[42,36],"ember",.56,2.4]],six:[["breeze",[29,24],[47,45],25,9,2.4,"leafColor(art)"],["metal",[65,91],[13,11],3,.5],["breeze",[76,88],[35,126],24,9,2.4,"fabric(art)"],["motes",[30,49],[98,51],[47,80],"gold",.4,2.7]],seven:[["gleam",[53,98],[144,34],10,"cream",.51,.37],["breeze",[47,35],[12,97],27,11,2.8,"fabric(art)"],["blaze",[132,60],[53,28],2.3,1.9],["motes",[39,195],[99,-39],[55,46],"ember",.42,2.5]],eight:[["gleam",[10,11],[125,60],4,"cream",.78,.08],["gleam",[10,29],[136,84],4,"gold",.78,.2],["gleam",[10,48],[137,102],4,"cream",.78,.34],["gleam",[10,66],[136,121],4,"gold",.78,.48],["gleam",[10,85],[138,140],4,"cream",.78,.62],["gleam",[10,103],[137,158],4,"gold",.78,.76],["gleam",[10,121],[138,176],4,"cream",.78,.9],["motes",[18,94],[122,55],[27,103],"gold",.67,2.45]],nine:[["gleam",[22,206],[26,31],6,"gold",.45,.36],["blaze",[135,104],[37,27],4.1,2.2],["breeze",[70,111],[115,124],23,8,2,"fabric(art)"],["motes",[131,110],[-57,-34],[39,26],"ember",.4,2]],ten:[["gleam",[27,76],[142,26],15,"gold",.62,.2],["breeze",[94,84],[40,140],34,7,2.2,"fabric(art)"],["blaze",[134,92],[49,42],2.1,1.6],["motes",[34,231],[78,-35],[55,23],"gold",.44,2.65]],page:[["breeze",[100,49],[118,18],23,9,2.65,"leafColor(art)"],["breeze",[71,89],[12,73],31,10,2,"warm(art)"],["gleam",[90,118],[109,29],8,"cream",.49,.54],["motes",[96,47],[38,58],[32,38],"gold",.36,2.65]],knight:[["breeze",[65,61],[11,47],28,12,3.2,"fabric(art)"],["gleam",[26,74],[31,19],7,"gold",.82,.2],["blaze",[125,51],[57,42],2.7,.34],["motes",[95,222],[-86,20],[48,30],"ember",.71,2.7]],queen:[["gleam",[30,142],[34,25],8,"cream",.45,.7],["blaze",[132,204],[27,26],1.95,.8],["breeze",[69,119],[121,159],38,7,1.65,"fabric(art)"],["motes",[126,211],[-37,-118],[76,30],"gold",.34,2.35]],king:[["blaze",[9,220],[38,39],4.8,.7],["gleam",[30,129],[31,18],8,"cream",.49,.1],["metal",[90,93],[10,11],2.6,.4],["motes",[15,224],[42,-72],[28,27],"ember",.56,2.7]]},w={ace:[["fallingWater",[23,79],[19,197],5,.13],["fallingWater",[32,80],[33,199],4,.61],["fallingWater",[117,78],[124,193],5,.28],["fallingWater",[104,85],[101,177],4,.81],["reflection",[78,205],[67,45],"teal",6.2],["metal",[75,78],[44,11],2.3,.2],["motes",[77,208],[24,-37],[91,17],"ice",.68,2.75]],two:[["metal",[63,87],[12,15],2.6,0],["metal",[89,87],[13,15],2.6,2.2],["gleam",[61,79],[90,78],10,"cream",.71,.1],["reflection",[75,149],[35,21],"gold",4.2],["motes",[74,85],[8,-54],[27,12],"rose",.39,1.95]],three:[["metal",[73,41],[12,13],2.9,0],["metal",[97,57],[12,14],2.9,1.7],["metal",[77,73],[11,16],2.9,3.3],["blaze",[12,38],[36,34],3.8,1.6],["motes",[80,84],[26,-60],[66,35],"rose",.45,2.55]],four:[["breeze",[103,18],[117,74],37,10,1.8,"leafColor(art)"],["reflection",[128,129],[34,50],"ice",3.4],["metal",[84,208],[37,15],2.2,.1],["motes",[110,73],[-27,63],[38,24],"leaf",.26,2.05]],five:[["reflection",[118,101],[27,45],"gold",4.6],["shower",[96,97],[61,71],.14,47],["metal",[135,148],[12,16],2.55,.4],["breeze",[48,101],[34,190],28,8,1.75,"clothColor(art)"]],six:[["metal",[74,121],[13,15],2.34,.4],["breeze",[76,124],[71,98],22,8,2,"leafColor(art)"],["blaze",[112,74],[44,43],2,1.7],["motes",[76,101],[46,-48],[39,36],"cream",.34,2.45]],seven:[["gleam",[17,124],[138,57],29,"lilac",.46,.33],["metal",[76,34],[15,12],2.6,.1],["metal",[48,76],[16,13],2.6,1.8],["metal",[104,77],[14,14],2.6,3.5],["motes",[39,119],[84,-92],[40,61],"lilac",.39,2.55]],eight:[["breeze",[107,56],[43,119],37,10,2.6,"clothColor(art)"],["reflection",[21,131],[27,41],"ice",4.4],["metal",[47,181],[33,19],1.85,.4],["motes",[86,201],[53,-85],[42,32],"gold",.38,2.2]],nine:[["metal",[18,106],[13,22],3,.4],["gleam",[79,73],[141,62],17,"gold",.52,.1],["gleam",[146,25],[64,23],17,"cream",.44,.53],["metal",[123,189],[13,18],2.15,1]],ten:[["reflection",[60,107],[47,39],"rose",4],["blaze",[56,66],[57,40],2,1.1],["breeze",[34,160],[20,212],30,8,2.13,"clothColor(art)"],["motes",[84,204],[53,-84],[82,30],"gold",.37,2.6]],page:[["metal",[116,80],[15,14],2.7,.4],["blaze",[116,64],[24,25],3,1.5],["reflection",[125,177],[34,73],"ice",4.9],["motes",[116,74],[4,-48],[25,19],"teal",.55,2.05]],knight:[["metal",[114,21],[12,20],2.8,2.4],["breeze",[63,62],[13,113],31,9,1.9,"clothColor(art)"],["reflection",[123,203],[36,45],"rose",5.2],["motes",[101,230],[44,-27],[54,22],"ice",.58,2.6]],queen:[["metal",[90,132],[16,19],2.25,.8],["reflection",[129,87],[24,39],"ice",4],["gleam",[124,142],[41,217],37,"lilac",.42,.3],["motes",[129,117],[-28,-67],[43,35],"ice",.26,2.2]],king:[["metal",[42,50],[11,15],3,.9],["reflection",[69,228],[72,25],"teal",5.4],["gleam",[132,83],[119,193],28,"teal",.43,.1],["motes",[18,214],[110,-25],[43,24],"ice",.52,2.55]]},Q={ace:[["gleam",[75,140],[75,28],7,"ice",.65,.3],["gleam",[24,72],[127,39],38,"cream",.36,.62],["metal",[75,28],[29,13],2.5,.1],["motes",[74,35],[36,83],[63,28],"ice",.49,2.5]],two:[["gleam",[54,107],[10,27],6,"ice",.54,.04],["gleam",[100,104],[147,20],6,"cream",.54,.54],["reflection",[128,96],[26,33],"ice",3.5],["breeze",[100,130],[131,208],20,8,2.21,"clothColor(art)"]],three:[["gleam",[49,93],[22,53],6,"ice",.57,.14],["gleam",[76,171],[75,23],7,"ice",.57,.43],["gleam",[103,98],[126,63],6,"cream",.57,.75],["shower",[79,166],[83,90],.26,85],["gleam",[33,198],[113,204],31,"rose",.43,.08]],four:[["gleam",[80,29],[80,111],5,"ice",.38,.1],["gleam",[107,31],[107,113],5,"cream",.38,.43],["gleam",[132,36],[132,112],5,"ice",.38,.77],["gleam",[15,26],[72,142],34,"lilac",.32,.58],["motes",[32,59],[58,112],[39,26],"ice",.27,2.05]],five:[["gleam",[78,224],[70,133],7,"ice",.59,.42],["reflection",[109,111],[47,44],"rose",4.8],["breeze",[31,46],[17,170],27,9,2.7,"fabric(art)"],["motes",[120,138],[-81,29],[37,26],"ice",.44,2.15]],six:[["reflection",[104,211],[56,42],"ice",5.2],["gleam",[104,132],[122,91],13,"ice",.49,.25],["gleam",[121,67],[32,59],29,"lilac",.24,.56],["motes",[85,196],[29,49],[32,18],"ice",.44,2.25]],seven:[["gleam",[92,134],[102,73],12,"ice",.66,.24],["gleam",[126,56],[142,40],25,"cream",.47,.5],["breeze",[45,65],[11,132],38,12,3.06,"clothColor(art)"],["motes",[36,165],[96,-62],[46,73],"lilac",.5,2.05]],eight:[["gleam",[15,172],[15,102],6,"ice",.5,.04],["gleam",[95,153],[95,81],6,"ice",.5,.32],["gleam",[115,146],[115,91],6,"cream",.5,.62],["breeze",[53,68],[38,148],24,10,2.25,"fabric(art)"],["motes",[48,218],[95,-67],[48,35],"cream",.38,2.1]],nine:[["blaze",[16,187],[43,47],4.6,.6],["gleam",[85,83],[129,89],22,"lilac",.34,.31],["gleam",[15,45],[46,144],30,"ice",.28,.63],["motes",[17,184],[24,-61],[22,17],"gold",.48,2.05]],ten:[["reflection",[121,116],[32,34],"gold",4.5],["gleam",[115,98],[70,37],40,"cream",.39,.42],["gleam",[20,153],[96,105],25,"cream",.52,.24],["breeze",[57,169],[132,206],28,10,2.3,"fabric(art)"]],page:[["gleam",[104,113],[107,20],7,"ice",.67,.14],["breeze",[67,91],[10,123],37,12,2.7,"clothColor(art)"],["breeze",[131,235],[135,174],22,8,2.8,"leafColor(art)"],["motes",[26,187],[115,-57],[51,45],"cream",.47,2.5]],knight:[["gleam",[41,77],[44,22],7,"ice",.79,.3],["breeze",[55,68],[10,119],33,12,3.25,"clothColor(art)"],["shower",[108,153],[61,84],-.55,101],["motes",[117,190],[-110,28],[46,64],"ice",.71,2.75]],queen:[["gleam",[68,175],[68,37],7,"ice",.54,.27],["breeze",[40,29],[12,100],31,9,2.55,"fabric(art)"],["gleam",[129,100],[105,177],34,"lilac",.4,.26],["motes",[128,112],[-45,-61],[40,26],"ice",.41,2]],king:[["gleam",[70,217],[70,122],8,"ice",.57,.33],["metal",[68,115],[17,7],2.92,.27],["gleam",[134,53],[20,51],22,"ice",.34,.08],["breeze",[123,199],[137,239],20,8,1.9,"clothColor(art)"]]},z={ace:[["metal",[74,52],[29,29],2.5,.2],["gleam",[49,73],[98,28],13,"cream",.54,.35],["breeze",[37,108],[19,175],27,9,2,"leafColor(art)"],["motes",[75,124],[-45,100],[75,27],"gold",.38,2.45]],two:[["metal",[15,60],[18,17],3,.2],["metal",[133,35],[17,17],3,3.1],["gleam",[24,63],[129,35],13,"teal",.6,.31],["breeze",[78,135],[23,172],42,11,2.9,"leafColor(art)"],["reflection",[124,105],[30,25],"teal",3.8]],three:[["metal",[29,27],[13,13],2.3,.2],["metal",[76,23],[12,10],2.3,1.4],["metal",[124,25],[12,12],2.3,2.8],["gleam",[42,202],[125,171],25,"cream",.37,.18],["motes",[81,72],[46,86],[55,20],"gold",.34,2.4]],four:[["metal",[74,82],[14,14],2.28,.1],["metal",[56,225],[18,8],2.28,1.8],["metal",[120,223],[19,8],2.28,3.6],["gleam",[139,38],[101,69],26,"gold",.37,.3],["motes",[122,130],[-84,92],[56,59],"gold",.33,2.15]],five:[["blaze",[119,56],[43,59],2.9,.3],["gleam",[119,15],[109,102],24,"gold",.54,.35],["motes",[87,52],[38,158],[113,74],"ice",.49,2.7],["motes",[39,94],[-18,124],[75,89],"ice",.46,2.2]],six:[["metal",[67,111],[10,6],3.15,.5],["gleam",[21,115],[22,147],13,"gold",.52,.42],["breeze",[103,34],[139,17],31,8,2.24,"leafColor(art)"],["motes",[31,210],[70,-66],[67,44],"gold",.36,2.35]],seven:[["metal",[121,58],[14,11],2.6,.2],["metal",[100,84],[12,11],2.6,1.2],["metal",[135,136],[14,14],2.6,2.5],["breeze",[132,81],[119,146],28,9,2.34,"leafColor(art)"],["motes",[118,94],[-44,100],[57,57],"leaf",.38,2.4]],eight:[["blaze",[72,175],[38,29],5.1,.3],["metal",[128,219],[20,12],2.92,1.2],["gleam",[137,39],[82,155],31,"cream",.42,.19],["motes",[77,175],[28,-49],[21,15],"ember",.8,2.8]],nine:[["breeze",[132,103],[115,190],39,11,2.5,"leafColor(art)"],["metal",[125,135],[13,13],2.5,.27],["metal",[117,212],[13,13],2.5,2.8],["gleam",[117,21],[108,44],11,"gold",.46,.3],["motes",[118,169],[-35,-66],[84,39],"leaf",.37,2.55]],ten:[["gleam",[18,69],[131,37],35,"gold",.42,.25],["metal",[42,29],[12,12],2.3,.4],["metal",[127,30],[12,12],2.3,2.6],["blaze",[91,143],[51,35],2.6,1.9],["motes",[70,53],[45,75],[50,33],"gold",.33,2.45]],page:[["metal",[102,79],[14,15],3.1,.4],["gleam",[89,88],[110,69],9,"cream",.58,.18],["breeze",[109,226],[138,175],30,10,2.65,"leafColor(art)"],["motes",[108,92],[-30,-47],[35,13],"gold",.4,2.35]],knight:[["metal",[81,29],[12,12],3.01,.35],["breeze",[104,64],[86,103],21,9,2.4,"clothColor(art)"],["gleam",[90,217],[145,179],27,"gold",.35,.62],["motes",[81,230],[58,-59],[73,31],"gold",.38,2.55]],queen:[["metal",[79,117],[29,25],2.7,.41],["gleam",[59,126],[96,102],12,"gold",.44,.1],["blaze",[135,27],[30,29],3.55,.85],["breeze",[38,210],[13,173],23,7,2.18,"leafColor(art)"],["motes",[27,199],[85,-54],[57,47],"rose",.34,2.65]],king:[["metal",[134,152],[16,10],2.72,.1],["metal",[40,111],[9,12],2.45,.81],["gleam",[84,87],[118,102],19,"gold",.4,.52],["breeze",[18,233],[43,213],26,8,2.17,"leafColor(art)"],["motes",[126,88],[-74,56],[43,39],"gold",.34,2.3]]};function p(e){return Array.isArray(e)?`vec2(${e.map(p).join(", ")})`:Number.isInteger(e)?e.toFixed(1):String(e)}const y=Object.fromEntries(Object.entries({wands:L,cups:w,swords:Q,pentacles:z}).flatMap(([e,a])=>Object.entries(a).map(([t,r])=>[`${e}-${t}`,["vec2 q = p / 1.4;",...r.map(([c,...l])=>`${c}(art, q, ${l.map(p).join(", ")});`)].join(`
`)]))),k=`
const vec3 gold = vec3(1.0, 0.74, 0.32);
const vec3 cream = vec3(1.0, 0.91, 0.63);
const vec3 ice = vec3(0.64, 0.84, 1.0);
const vec3 lilac = vec3(0.77, 0.64, 1.0);
const vec3 rose = vec3(1.0, 0.60, 0.61);
const vec3 ember = vec3(1.0, 0.39, 0.12);

float pulse(float speed, float phase) {
  return 0.5 + 0.5 * sin(time * speed + phase);
}

float spot(vec2 p, vec2 center, vec2 radius) {
  float edge = max(0.0, 1.0 - length((p - center) / radius));
  return edge * edge;
}

void light(inout vec3 art, vec3 color, float amount) {
  art += color * (1.0 - art) * clamp(amount, 0.0, 1.0);
}

float warm(vec3 art) {
  return smoothstep(0.03, 0.28, art.r - art.b) * smoothstep(0.18, 0.70, art.r);
}

float fabric(vec3 art) {
  return smoothstep(0.03, 0.24, art.r - art.g) * smoothstep(-0.20, -0.01, art.g - art.b);
}

float flow(vec2 p, vec2 start, vec2 end, float width, float repeatRate, float phase) {
  vec2 axis = end - start;
  float along = dot(p - start, axis) / dot(axis, axis);
  float distance = length(p - start - axis * along);
  float banks = 1.0 - smoothstep(width * 0.12, width, distance);
  float ends = smoothstep(-0.06, 0.14, along) * (1.0 - smoothstep(0.78, 1.04, along));
  float crest = pow(0.5 + 0.5 * cos(6.28318 * (along - time * repeatRate + phase)), 10.0);
  return banks * ends * crest;
}

float orbit(vec2 p, vec2 center, vec2 radius, float width, float speed) {
  vec2 q = (p - center) / radius;
  float rim = 1.0 - smoothstep(0.0, width, abs(length(q) - 1.0));
  if (rim <= 0.0) return 0.0;
  float angle = atan(q.y, q.x + 0.0001);
  return rim * (0.15 + 0.56 * pow(pulse(speed, -angle), 10.0)
    + 0.29 * pow(pulse(-speed * 0.7, angle + 2.8), 18.0));
}

float sweep(vec2 p, vec2 center, vec2 radius, float speed, float phase) {
  vec2 q = (p - center) / radius;
  float mask = spot(p, center, radius);
  float streak = pow(pulse(speed, -2.9 * q.x - 2.2 * q.y + phase), 7.0);
  return mask * (0.15 + streak);
}

float water(vec2 p, vec2 center, vec2 radius, float speed) {
  float envelope = spot(p, center, radius);
  float ripples = pow(pulse(speed, -p.y * 0.25 + 0.5 * sin(p.x * 0.29)), 7.0);
  return envelope * (0.10 + ripples);
}

void motes(inout vec3 art, vec2 p, vec2 start, vec2 travel, vec2 spread, vec3 color, float pace, float scale) {
  vec2 end = start + travel;
  vec2 padding = abs(spread) * 0.75 + vec2(13.0);
  if (any(lessThan(p, min(start, end) - padding)) || any(greaterThan(p, max(start, end) + padding))) return;
  float glow = 0.0;
  for (int i = 0; i < 7; i++) {
    float seed = float(i);
    float age = fract(time * pace * (0.81 + 0.38 * fract(seed * 0.61)) + seed * 0.3819);
    vec2 offset = vec2(fract(seed * 0.618 + 0.31), fract(seed * 0.414 + 0.22)) - 0.5;
    vec2 center = start + offset * spread + travel * age;
    center += vec2(sin(age * 6.0 + seed), cos(age * 7.0 + seed)) * vec2(5.0, 3.0);
    float life = smoothstep(0.0, 0.16, age) * (1.0 - smoothstep(0.62, 1.0, age));
    float radius = scale * (0.7 + 0.4 * fract(seed * 0.53));
    glow += life * (0.73 * spot(p, center, vec2(radius)) + 0.31 * spot(p, center, vec2(radius * 2.35)));
  }
  light(art, color, glow);
}

float line(vec2 p, vec2 start, vec2 end, float width) {
  vec2 axis = end - start;
  float along = clamp(dot(p - start, axis) / dot(axis, axis), 0.0, 1.0);
  return 1.0 - smoothstep(width * 0.12, width, length(p - start - axis * along));
}
`,C="mix(8.0, 22.0, 1.0 - smoothstep(32.0, 40.0, abs(p.x - 105.0)))",q=e=>`
vec4 paintScene(vec2 point) {
  vec2 p = point * 0.5;
  vec4 layer = vec4(0.0);
  float top = ${e};
  if (p.x > 9.0 && p.x < 201.0 && p.y > top && p.y < 346.0) {
    vec3 original = texture2D(artwork, uv).rgb;
    vec3 art = original;
    animate(p, art);
    float edges = smoothstep(9.0, 18.0, p.x) * (1.0 - smoothstep(192.0, 201.0, p.x))
      * smoothstep(top, top + 8.0, p.y) * (1.0 - smoothstep(338.0, 346.0, p.y));
    if (length(art - original) > 0.001) layer = vec4(art, edges);
  }
  return layer;
}
`,M=Object.fromEntries([...Object.entries(u).map(([e,a])=>[e,n(a,b,C)]),...Object.entries(y).map(([e,a])=>[e,n(a,x)])]);function n(e,a,t="22.0"){return`${k}
${a}
void animate(vec2 p, inout vec3 art) {
${e}
}
${q(t)}`}function A({id:e,imageRef:a,thumbnail:t,enlarged:r}){return g.jsx(f,{imageRef:a,name:e,shader:M[e],textures:h[e],shared:!0,thumbnail:t,enlarged:r})}export{A as ArcanaAnimation};
