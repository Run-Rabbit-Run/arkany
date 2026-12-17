import{j as L}from"./index-C6aZJmDS.js";import{C as b}from"./CardMotion-9WaBZepw.js";const h=`M264 225 C277 236 289 233 304 220
  C327 218 347 220 362 211 C380 203 397 186 412 180 L412 434
  C398 439 387 438 373 449 L354 451 L337 449 L325 452 L309 451
  L294 449 L284 454 L271 457 L253 456 L238 453 L224 451
  L211 447 L198 448 L182 453 L165 451 L143 445 L130 454 L108 455
  L86 460 L66 459 L57 460 C69 446 74 433 89 428
  C110 424 117 415 127 415 C134 412 139 409 144 404
  C154 402 166 390 175 381 C183 373 199 371 207 359
  C215 348 218 337 225 333 C238 335 246 326 258 324
  C274 316 283 306 284 288 C283 269 273 250 264 225 Z`,w=`M217 204 C235 205 248 221 243 244 C242 268 232 288 219 314
  C207 335 189 349 172 356 C157 371 142 367 127 378 C108 403 86 412 63 435
  C53 447 47 455 42 456 C46 438 44 426 34 426 C23 426 13 436 9 443
  L9 318 C25 302 36 301 53 297 C76 294 96 277 119 268
  C131 256 147 243 163 237 C187 225 205 214 217 204 Z`,y=[`M122 187 C110 209 92 223 72 226 C50 226 31 209 9 212
    L9 285 C31 279 44 262 67 261 C84 258 103 270 121 263
    C145 253 154 224 177 211 C158 222 145 235 126 238
    C103 241 94 229 74 234 C95 225 117 209 122 187 Z`,`M239 203 C244 222 253 246 266 264 C276 284 281 298 268 310
    C259 321 247 322 239 329 L231 327 C240 307 236 291 246 267
    C251 252 243 229 239 203 Z`],M=`M258 490 Q273 488 302 495 Q284 504 297 515 Q324 530 359 530
  L365 545 Q347 553 333 563 Q310 565 300 579 L280 600 L272 612
  L233 631 L212 628 L209 611 L231 592 L205 577 Q181 570 159 563
  L173 556 Q197 556 229 562 Q243 565 247 557 Q258 543 233 535
  L200 527 L204 520 L225 518 Q241 512 243 502 L230 499 Z`;let c;function S(e){if(c)return c;const t=735,a=Object.assign(document.createElement("canvas"),{width:e,height:t}).getContext("2d",{willReadFrequently:!0}),l=new Uint8Array(e*t*4);return[[w],y,[h],[M]].forEach((s,r)=>{a.clearRect(0,0,e,t),a.filter=["blur(2px)","blur(2px)","blur(1.8px)","blur(3px)"][r];for(const n of s)a.fill(new Path2D(n));const{data:i}=a.getImageData(0,0,e,t);for(let n=0;n<i.length;n+=4)l[n+r]=i[n+3]}),c=[e,t,l],c}const d=5.4,v=.09;function x(e){let t=e;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function m(e,t,o){const a=x(t);return Array.from({length:e},()=>({birth:a(),angle:(a()-.5)*2.36,arc:26+a()*22,distance:59+a()*144,life:o[0]+a()*(o[1]-o[0]),radius:.78+a()**1.7*2.15,drift:(a()-.5)*26,shimmer:a()*Math.PI*2}))}const P=m(52,288,[2.5,5.6]),D=m(31,191,[1.25,2.48]),Q=m(13,86,[1.7,3.4]);function k(e,t,o,a,l,s=0,r=0){if(l<.015)return;const i=a*3.9,n=e.createRadialGradient(t,o,0,t,o,i);if(n.addColorStop(0,"#fff2bdcc"),n.addColorStop(.25,"#ffd08495"),n.addColorStop(1,"#ffd08400"),e.globalAlpha=l,e.fillStyle=n,e.fillRect(t-i,o-i,i*2,i*2),s||r){const f=e.createLinearGradient(t+s,o+r,t,o);f.addColorStop(0,"#ffba5e00"),f.addColorStop(1,"#ffba5ebd"),e.strokeStyle=f,e.lineWidth=a*.88,e.beginPath(),e.moveTo(t+s,o+r),e.lineTo(t,o),e.stroke()}e.fillStyle="#fff7d4",e.beginPath(),e.arc(t,o,a,0,2*Math.PI),e.fill()}function g(e){return Math.min(1,e*8)*Math.min(1,(1-e)*2.6)**2}function p(e,t,o,a,l){const s=l?1-(1-o)**1.75:o,r=t.arc+t.distance*s,i=Math.sin(o*3.6+t.shimmer)*t.drift*o,n=267+Math.sin(t.angle)*r+i,f=452-Math.cos(t.angle)*r*(l?.68:.88),C=.8+.2*Math.sin(a*7+t.shimmer),u=l?14*(1-o)+t.radius:2.6+t.radius;k(e,n,f,t.radius*(l?1.07:.85),g(o)*C*(l?.99:.88),-Math.sin(t.angle)*u,Math.cos(t.angle)*u)}function j(e){const t=e.getContext("2d"),o=new Path2D(h);return a=>{t.clearRect(0,0,e.width,e.height),t.save(),t.clip(o);for(const s of P){const r=(a/s.life+s.birth)%1;p(t,s,r,a,!1)}const l=(a/d+v)%1;for(const s of D){const r=(l-.11-.21*s.birth)*d/s.life;r>0&&r<1&&p(t,s,r,a,!0)}t.restore();for(const s of Q){const r=(a/s.life+s.birth)%1,i=248+86*(s.birth-.5)+r*s.drift,n=594-84*r-21*s.birth;k(t,i,n,s.radius*.6,g(r)*.62)}t.globalAlpha=1}}const z={contours:S},A=`
uniform sampler2D contours;
const vec2 horizonSun = vec2(267.0, 453.0);
const vec3 amberLight = vec3(1.0, 0.66, 0.28);
const vec3 pearlLight = vec3(1.0, 0.94, 0.75);

float softPulse(float distance) {
  return exp(-distance * distance);
}

void illuminate(inout vec3 art, vec3 color, float amount) {
  art += (1.0 - art) * color * clamp(amount, 0.0, 1.0);
}

void folds(inout vec3 art, vec2 p, float contour, bool silk) {
  if (contour < 0.01) return;

  vec2 attachment = silk ? vec2(215.0, 206.0) : vec2(231.0, 195.0);
  vec2 drape = p - attachment;
  float distance = length(drape);
  float free = smoothstep(18.0, 235.0, distance);
  float inside = smoothstep(0.56, 0.98, contour);
  float phase = (silk ? 2.5 : 1.8) * time - distance * (silk ? 0.041 : 0.027);
  float wave = sin(phase) + 0.30 * sin(phase * 1.8 + p.x * 0.072);
  vec2 displacement = silk ? vec2(3.8, 6.1) : vec2(6.9, 4.7);
  vec2 source = p + displacement * wave * free * inside;
  vec4 mask = texture2D(contours, source / size);
  float sourceInside = silk ? mask.g : mask.r;
  art = mix(art, texture2D(artwork, source / size).rgb, inside * smoothstep(0.67, 0.95, sourceInside));
  // Свет идёт вдоль рёбер складок по мере того, как ветер перебирает ткань.
  float fold = cos(phase + 0.85) * free * inside * 0.11;
  art *= 1.0 + fold * vec3(1.0, 0.82, 0.73);
}

void dawn(inout vec3 art, vec2 p, float sky, float swell, float beat) {
  if (sky < 0.01) return;

  vec2 delta = p - horizonSun;
  float radius = length(delta);
  float angle = atan(delta.x, -delta.y + 0.001);
  float above = 1.0 - smoothstep(-5.0, 2.0, delta.y);
  float fan = 1.0 - smoothstep(0.98, 1.60, abs(angle));
  float fromDisk = smoothstep(27.0, 45.0, radius);
  float toSky = 1.0 - smoothstep(110.0, 239.0, radius);

  // Три полосы разной ширины поднимаются веером от солнечного диска.
  float front = 32.0 + beat * (206.0 + 30.0 * cos(angle * 6.0));
  float crest = softPulse((radius - front) / 26.0) * smoothstep(0.0, 0.10, beat)
    * (1.0 - smoothstep(0.53, 0.89, beat));
  float ray = pow(0.5 + 0.5 * cos(33.0 * angle + 1.15 * sin(angle * 12.0)), 5.0);
  float spokes = pow(0.5 + 0.5 * cos(15.0 * angle - sin(angle * 6.0) + 0.37 * sin(time * 1.5)), 3.0);
  float veil = pow(0.5 + 0.5 * cos(7.0 * angle + 0.9 * sin(time * 1.4)), 2.5);
  float beam = (0.27 * veil + 0.52 * spokes + 0.48 * ray) * (0.12 + 0.44 * swell + 0.86 * crest);
  float corona = softPulse((radius - 34.0 - 9.0 * swell) / (15.0 + 10.0 * swell));
  float haze = softPulse(radius / 116.0);
  float glow = (0.25 + 0.55 * swell) * (0.77 * corona + 0.31 * haze) + beam * fromDisk * toSky * fan;
  float mask = sky * above;
  art *= 1.0 - mask * (1.0 - swell) * fan * fromDisk * toSky * 0.10;
  illuminate(art, amberLight, mask * glow);
  illuminate(art, pearlLight, mask * (0.56 * crest * fromDisk * ray * toSky * fan + 0.35 * swell * corona));
}

void river(inout vec3 art, vec2 p, float mask, float swell) {
  if (mask < 0.01) return;

  float downstream = clamp((p.y - 492.0) / 139.0, 0.0, 1.0);
  float riverCenter = 265.0 + 19.0 * sin(downstream * 3.8);
  float reflection = softPulse((p.x - riverCenter) / mix(13.0, 55.0, downstream));
  float phase = 28.0 * log(1.0 + 3.7 * downstream) - time * 10.5;
  float ripples = pow(0.5 + 0.5 * sin(phase + 0.80 * sin(p.x * 0.086)), 6.0);
  float broken = 0.36 + 0.64 * pow(0.5 + 0.5 * sin(p.x * 0.23 + cos(phase * 0.62)), 2.0);
  float paintedLight = smoothstep(0.02, 0.26, art.r - art.b);
  float gleam = reflection * mask * (0.10 + ripples * broken * (0.48 + 0.41 * swell));
  illuminate(art, pearlLight, gleam * (0.22 + 0.78 * paintedLight));
}


vec4 paintScene(vec2 p) {
  vec4 mask = texture2D(contours, uv);
  vec4 layer = vec4(0.0);
  if (max(max(mask.r, mask.g), max(mask.b, mask.a)) > 0.005) {
    vec3 original = texture2D(artwork, uv).rgb;
    vec3 art = original;
    float beat = fract(time / ${d} + ${v});
    float swell = smoothstep(0.01, 0.27, beat) * (1.0 - smoothstep(0.32, 0.79, beat));
    dawn(art, p, mask.b, swell, beat);
    river(art, p, mask.a, swell);
    folds(art, p, mask.g, true);
    folds(art, p, mask.r, false);
    float edge = smoothstep(8.0, 13.0, min(p.x, size.x - p.x));
    if (length(art - original) > 0.0008) layer = vec4(art, edge);
  }
  return layer;
}
`;function Z({imageRef:e,thumbnail:t,enlarged:o}){return L.jsx(b,{imageRef:e,name:"judgement",shader:A,textures:z,particles:j,shared:!0,thumbnail:t,enlarged:o})}export{Z as JudgementAnimation};
