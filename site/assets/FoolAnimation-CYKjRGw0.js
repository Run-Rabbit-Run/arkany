import{j as A}from"./index-CtZzlQkX.js";import{C}from"./CardMotion-CKu78ElU.js";const Q=[`M79 66 Q75 74 77 82 L72 88 L73 96 L68 100 L70 108 L67 116
   L73 119 L72 125 L67 127 L67 134 L62 135 L64 141 L61 146 L63 151
   L58 156 L60 160 L55 164 L56 170 L53 173 L50 168 L51 162 L47 160
   L50 154 L46 151 L49 145 L44 140 L47 135 L43 131 L46 126 L43 122
   L48 118 L45 113 L50 108 L49 103 L54 101 L58 94 L64 94 L63 89
   L67 89 L68 83 L73 80 L73 72 Z`,`M191 48 L220 47 L222 53 L218 57 L218 64 L214 67 L215 72 L210 76
   L211 82 L208 85 L205 82 L206 76 L202 72 L204 65 L201 63 L199 68
   L196 70 L195 76 L197 81 L193 87 L190 83 L191 77 L187 73 L188 66
   L185 62 L189 59 L186 55 Z`],z=`M394 503 L398 507 L402 505 L404 510 L408 512 L407 518
  L412 524 L410 536 L413 543 L409 553 L405 557 L403 571 L402 605 L399 604
  L399 575 L401 558 L393 552 L392 546 L386 550 L382 557 L371 559 L368 555
  L370 548 L366 544 L370 538 L376 532 L382 532 L382 527 L378 525 L379 518
  L383 515 L384 509 L389 510 Z`,D=`M341 539 L346 542 L348 548 L352 545 L356 551 L362 553
  L365 560 L374 560 L372 566 L378 571 L381 578 L377 585 L367 586 L361 581
  L357 573 L355 570 L357 587 L370 617 L368 622 L354 594 L351 575 L346 572
  L340 570 L339 577 L332 584 L326 584 L322 579 L321 573 L325 569 L331 561
  L336 560 L334 552 L336 546 Z`,S=`M388 615 L393 619 L400 620 L405 627 L409 630 L410 639
  L406 648 L412 652 L413 675 L407 680 L401 675 L398 667 L398 655 L396 655
  L395 693 L391 694 L392 668 L389 655 L383 651 L377 655 L371 669 L364 677
  L359 674 L355 676 L352 670 L352 661 L354 655 L360 648 L372 645 L378 640
  L377 635 L380 630 L380 624 L385 622 Z`,Z=`M8 319 Q27 307 44 292 C48 317 57 329 75 330
  C103 328 130 315 156 298 C151 321 148 343 142 359
  C133 365 124 371 114 375 C113 388 112 398 110 409
  C112 420 104 424 93 427 Q83 435 69 436 L61 434
  C59 442 59 451 57 458 Q51 453 42 451 C33 446 29 441 34 433
  C25 427 22 422 24 415 Q27 409 34 403 C36 399 32 395 28 392
  Q25 399 19 407 C15 401 11 398 7 397 Z`,W=`M114 136 Q115 126 124 120 Q132 112 143 114 Q147 106 155 111
  Q163 106 169 111 L167 116 Q159 118 155 127 L154 136 L146 139
  Q146 149 143 153 L146 158 Q143 164 141 167 Q131 172 123 169
  Q114 169 113 163 L108 161 L110 156 Q106 151 111 145 L107 143 Z`,E=`M214 94 Q222 97 227 103 L235 101 L241 105 L248 103
  Q257 105 258 110 L270 109 L266 114 Q277 115 282 121 L291 121 L296 124
  L277 124 L272 127 L262 126 Q255 131 246 128 L233 129 L225 125
  L231 121 L239 120 L236 116 L221 109 L217 105 L207 101 Z`,I=`M242 191 L251 188 L258 187 L262 182 L271 183 L276 179
  L282 181 L286 176 L291 172 L298 173 L302 169 L310 174 L315 170 L320 174
  L326 170 L330 172 L337 163 L346 166 L352 159 L364 158 L369 161 L366 167
  L356 169 L355 175 L347 176 L346 181 L339 181 L332 185 L320 183 L311 186
  L309 190 L294 190 L286 197 L275 194 L271 199 L261 198 L252 202 L244 198 Z`,P=[Q,[z],[D],[S]],R=[[Z],[W],[E],[I]];function y(a,e){let t;return s=>{if(t)return t;const r=735,c=Object.assign(document.createElement("canvas"),{width:s,height:r}).getContext("2d",{willReadFrequently:!0}),p=new Uint8Array(s*r*4);return a.forEach((L,o)=>{c.clearRect(0,0,s,r),c.filter=`blur(${e[o]}px)`,L.forEach(l=>c.fill(new Path2D(l)));const{data:i}=c.getImageData(0,0,s,r);for(let l=0;l<i.length;l+=4)p[l+o]=i[l+3]}),t=[s,r,p],t}}const j=y(P,[.42,.45,.45,.48]),B=y(R,[.55,.9,1.7,1.7]),F=[[54,153],[65,123],[115,64],[191,73],[208,74]],O=[[235,532],[254,554],[226,578],[288,585],[316,616],[240,629],[284,649],[184,677],[257,683]];function d(a){return a-Math.floor(a)}function f(a){const e=Math.max(0,Math.min(1,a));return e*e*(3-2*e)}function m(a,e,t){return Array.from({length:e},(s,r)=>{const n=d(Math.sin(r*127.1+(t?29:81))*43758.55),c=d(Math.sin(r*78.23+4)*29574.5),[p,L]=a[r%a.length];return{x:p+(c-.5)*(t?10:24),y:L+(n-.5)*10,vertical:(t?92:-54)+(t?72:-76)*n,drift:(c-.46)*(t?55:36),lifetime:(t?4.1:3)+2.2*n,delay:(r+c)/e,size:(t?5.5:6)+4*n,phase:2*Math.PI*c}})}function x(a){const e=Object.assign(document.createElement("canvas"),{width:20,height:20}),t=e.getContext("2d"),s=t.createRadialGradient(10,10,0,10,10,10);return a.forEach(([r,n])=>s.addColorStop(r,n)),t.fillStyle=s,t.fillRect(0,0,20,20),e}function T(a){const e=a.getContext("2d");if(!e)return null;const t=x([[0,"#fbdeff"],[.24,"#e29cff"],[.58,"#9b37e4df"],[1,"#9b37e400"]]),s=x([[0,"#ffffc8"],[.24,"#fff289"],[.51,"#ffce42b5"],[1,"#ffce4200"]]),r=[{particles:m(F,15,!0),image:t,falling:!0},{particles:m(O,21,!1),image:s,falling:!1}];return n=>{e.clearRect(0,0,a.width,a.height);for(const{particles:c,image:p,falling:L}of r)for(const o of c){const i=d(n/o.lifetime+o.delay),l=Math.sin(i*5.8+o.phase)-Math.sin(o.phase),k=o.x+i*o.drift+l*(L?10:7),h=o.y+o.vertical*i,M=f(i/.09)*f((1-i)/.32),w=.85+.15*Math.cos(n*3.3+o.phase),u=Math.sin(n*2.1+o.phase),v=o.size*(L?.53+.34*Math.abs(u):1),g=o.size*(L?1.35:1.13),b=L?1:f((h-491)/42);e.globalAlpha=M*w*b*.94,e.setTransform(1,0,0,1,k,h),e.rotate(u*(L?.9:.25)),e.drawImage(p,-v/2,-g/2,v,g)}e.resetTransform(),e.globalAlpha=1}}const $={plantMasks:j,sceneMasks:B,restored:"./assets/fool-background.webp"},q=`
uniform sampler2D plantMasks;
uniform sampler2D sceneMasks;
uniform sampler2D restored;

vec3 painting(vec2 p) { return texture2D(artwork, p / size).rgb; }
vec3 backgroundAt(vec2 p) { return texture2D(restored, p / size).rgb; }

float wind(float phase) {
  return 0.72 * sin(time * 1.68 + phase) + 0.28 * sin(time * 2.43 + phase * 0.72);
}

void hair(inout vec3 art, vec2 p) {
  float mask = texture2D(sceneMasks, p / size).g;
  if (mask > 0.005) {
    float ends = 1.0 - smoothstep(119.0, 141.0, p.x);
    float phase = 1.2 - p.y * 0.065 + p.x * 0.024;
    vec2 shift = vec2(3.0 * wind(phase), 2.6 * wind(phase + 0.7)) * ends * mask;
    vec2 source = p + shift;
    art = mix(art, painting(source), mask * texture2D(sceneMasks, source / size).g);
  }
}

vec2 rotateAround(vec2 p, vec2 root, float angle) {
  vec2 d = p - root;
  float c = cos(angle);
  float s = sin(angle);
  return root + vec2(c * d.x - s * d.y, s * d.x + c * d.y);
}

vec3 edgeColor(vec2 p, float alpha) {
  vec3 original = painting(p);
  if (alpha >= 0.99) return original;
  // У мягкого края отделяем цвет слоя от фона, на котором он был нарисован.
  vec3 isolated = clamp((original - (1.0 - alpha) * backgroundAt(p)) / max(alpha, 0.18), 0.0, 1.0);
  return mix(original, isolated, smoothstep(0.04, 0.46, alpha));
}

void cloak(inout vec3 art, vec2 p) {
  // Волна идёт от неподвижного крепления под сумкой к свободному подолу.
  float loose = smoothstep(328.0, 428.0, p.y) * smoothstep(8.0, 31.0, p.x);
  float phase = 1.4 - (p.y - 328.0) * 0.020 - p.x * 0.013;
  vec2 shift = vec2(14.5 * wind(phase), 11.0 * wind(phase + 0.92)) * loose;
  if (length(shift) < 0.07) return;

  vec2 source = p + shift;
  float original = texture2D(sceneMasks, p / size).r;
  float moved = texture2D(sceneMasks, source / size).r;
  // В просвете открывается стена или одежда под тканью, в зависимости от участка.
  art = mix(art, backgroundAt(p), original);
  if (moved > 0.003) art = mix(art, edgeColor(source, moved), moved);
}

void plantAt(inout vec3 art, vec2 source, vec4 channel) {
  float alpha = dot(texture2D(plantMasks, source / size), channel);
  if (alpha > 0.003) art = mix(art, edgeColor(source, alpha), alpha);
}

void swayPlants(inout vec3 art, vec2 p) {
  vec4 original = texture2D(plantMasks, p / size);
  if (p.y < 182.0) {
    art = mix(art, backgroundAt(p), original.r);
    vec2 root = p.x < 148.0 ? vec2(76.0, 69.0) : vec2(206.0, 47.0);
    float leftBranch = 0.047 * wind(0.8 - p.y * 0.013);
    float hangingBranch = 0.106 * wind(1.6 - p.y * 0.016);
    plantAt(art, rotateAround(p, root, p.x < 148.0 ? leftBranch : hangingBranch), vec4(1, 0, 0, 0));
  } else {
    art = mix(art, backgroundAt(p), max(original.g, max(original.b, original.a)));
    plantAt(art, rotateAround(p, vec2(400.0, 604.0), 0.042 * wind(1.8)), vec4(0, 1, 0, 0));
    plantAt(art, rotateAround(p, vec2(367.0, 620.0), 0.052 * wind(0.56)), vec4(0, 0, 1, 0));
    plantAt(art, rotateAround(p, vec2(393.0, 692.0), 0.068 * wind(0.09)), vec4(0, 0, 0, 1));
  }
}

void cloud(inout vec3 art, vec2 p, vec2 layer, float phase, float travel) {
  // Обе копии идут влево. Перед повтором дальняя копия растворяется в следующей.
  float next = fract(phase + 0.5);
  float blend = sin(phase * 3.141593);
  blend *= blend;
  vec2 firstSource = p + vec2((phase - 0.5) * travel, 0.0);
  vec2 secondSource = p + vec2((next - 0.5) * travel, 0.0);
  float firstAlpha = dot(texture2D(sceneMasks, firstSource / size).ba, layer);
  float secondAlpha = dot(texture2D(sceneMasks, secondSource / size).ba, layer);
  float firstWeight = blend * firstAlpha;
  float secondWeight = (1.0 - blend) * secondAlpha;
  if (firstWeight > 0.002 || secondWeight > 0.002) {
    vec3 first = edgeColor(firstSource, firstAlpha) * firstWeight;
    vec3 second = edgeColor(secondSource, secondAlpha) * secondWeight;
    art = art * (1.0 - firstWeight - secondWeight) + first + second;
  }
}

void clouds(inout vec3 art, vec2 p) {
  vec2 original = texture2D(sceneMasks, p / size).ba;
  art = mix(art, backgroundAt(p), max(original.x, original.y));
  if (p.y < 144.0) cloud(art, p, vec2(1, 0), fract(time / 15.0 + 0.13), 26.0);
  if (p.y > 145.0) cloud(art, p, vec2(0, 1), fract(time / 11.0 + 0.39), 22.0);
}

void dawn(inout vec3 art, vec2 p) {
  vec2 ray = p - vec2(315.0, 233.0);
  float distance = length(ray * vec2(0.83, 1.0));
  float phase = fract(time / 4.8 + 0.08);
  float crest = smoothstep(0.04, 0.28, phase) * (1.0 - smoothstep(0.34, 0.94, phase));
  float sky = (1.0 - smoothstep(-2.0, 8.0, ray.y + 0.07 * abs(ray.x)))
    * smoothstep(244.0, 265.0, p.x) * (1.0 - smoothstep(361.0, 378.0, p.x));
  vec2 glowSize = mix(vec2(19.0, 12.0), vec2(37.0, 28.0), crest);
  float halo = exp(-dot(ray / glowSize, ray / glowSize));
  float core = exp(-distance * distance / mix(32.0, 104.0, crest));
  float angle = atan(-ray.y, ray.x + 0.0001);
  float spokes = pow(0.5 + 0.5 * cos(angle * 13.0 + 0.35 * sin(angle * 3.0)), 4.8);
  float wave = (distance - mix(6.0, 65.0, phase)) / 13.0;
  float outward = exp(-wave * wave) * crest;
  float rays = spokes * smoothstep(3.0, 12.0, distance) * (1.0 - smoothstep(37.0, 66.0, distance));
  float glow = sky * (halo * (0.08 + 0.82 * crest) + core * (0.12 + 0.62 * crest)
    + rays * (0.07 + 0.36 * crest + 0.53 * outward));
  art += (1.0 - art) * vec3(0.97, 0.87, 0.62) * min(glow, 1.0);
}

vec4 paintScene(vec2 p) {
  vec3 original = texture2D(artwork, uv).rgb;
  vec3 art = original;
  if (p.x > 103.0 && p.x < 141.0 && p.y > 103.0 && p.y < 176.0) hair(art, p);
  if (p.x < 173.0 && p.y > 328.0 && p.y < 474.0) cloak(art, p);
  if (p.x > 187.0 && p.x < 383.0 && p.y > 87.0 && p.y < 209.0) clouds(art, p);
  if (p.x > 244.0 && p.x < 378.0 && p.y > 166.0 && p.y < 244.0) dawn(art, p);
  if ((p.x < 232.0 && p.y > 43.0 && p.y < 182.0) || (p.x > 306.0 && p.y > 490.0 && p.y < 697.0)) {
    swayPlants(art, p);
  }
  if (length(art - original) < 0.001) return vec4(0.0);
  float edge = smoothstep(7.0, 13.0, min(p.x, size.x - p.x));
  return vec4(art, edge);
}
`;function _({imageRef:a,thumbnail:e,enlarged:t}){return A.jsx(C,{imageRef:a,name:"fool",shader:q,textures:$,particles:T,shared:!0,thumbnail:e,enlarged:t})}export{_ as FoolAnimation};
