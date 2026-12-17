import{j as I}from"./index-C6aZJmDS.js";import{C as O}from"./CardMotion-9WaBZepw.js";const L=36,a=8,H=58;function q(e,t,o){return e<t?[a+e,a]:(e-=t,e<o?[a+t,a+e]:(e-=o,e<t?[a+t-e,a+o]:[a,a+o-(e-t)]))}function B(e,t,o){const s=e.getContext("2d");if(!s)return null;const{width:f,height:i}=e,r=f-2*a,z=i-2*a,$=2*(r+z),E=Array.from({length:L},(D,u)=>{const m=Math.sin(u*127.1+29)*43758.5453,l=m-Math.floor(m),[k,b]=q($*(u+.2+.6*l)/L,r,z),v=k-t,g=b-o,n=Math.hypot(v,g),c=96/Math.hypot(v,g*1.035),C=n*(1-c)/(62+46*l),h=C+.3+.7*l;return{dx:v,dy:g,distance:n,rim:c,travel:C,period:h,offset:h*l,seed:l}}),y=document.createElement("canvas");y.width=16,y.height=16;const w=y.getContext("2d"),d=w.createRadialGradient(8,8,0,8,8,8);return d.addColorStop(0,"#fffbe2"),d.addColorStop(.25,"#ffe4a7"),d.addColorStop(.55,"#ffb95655"),d.addColorStop(1,"#ff931900"),w.fillStyle=d,w.fillRect(0,0,16,16),D=>{s.clearRect(0,0,f,i);for(const{dx:u,dy:m,distance:l,rim:k,travel:b,period:v,offset:g,seed:n}of E){const c=(D+g)%v;if(c>=b)continue;const C=c/b,h=k+(1-k)*C,T=Math.sin(Math.PI*C)*(6+8*n)*Math.sin(c*1.8+n*9),P=t+u*h-m/l*T,A=o+m*h+u/l*T,Z=Math.min(P,f-P,A,i-A)-a,S=Math.max(0,Math.min(1,Z/H)),j=S*S*(3-2*S),M=5+6*n;s.globalAlpha=(.7+.3*n)*Math.min(1,c*5)*j,s.drawImage(y,P-M/2,A-M/2,M,M)}s.globalAlpha=1}}const R=527,p=173,F=[`M259 553 C258 548 266 546 270 545 C271 538 280 533 290 532
    C296 532 301 533 306 537 C313 539 315 543 313 546
    C320 547 320 553 315 557 C317 561 310 566 305 568
    C300 572 296 573 289 573 C286 584 291 600 289 618
    L287 627 L285 627 C287 609 284 596 283 582
    C281 578 278 576 277 572 C272 571 267 568 263 564
    C256 562 253 557 259 553 Z`,`M36 575 C35 568 40 564 43 560 C40 555 45 551 53 549
    C58 544 65 543 73 544 C81 539 93 538 102 543
    C110 543 116 547 123 550 C130 550 140 550 142 557
    C145 563 153 568 154 574 C158 578 160 584 156 589
    C157 596 153 603 146 606 C140 609 130 608 121 610
    C112 615 105 612 99 617 C96 636 97 647 93 662
    C91 675 90 687 88 695 L85 695 C88 678 87 664 90 651
    C91 637 90 627 90 618 C87 616 83 614 83 611
    C73 612 64 609 55 610 C46 609 42 605 43 599
    C38 597 37 591 41 588 C36 584 34 580 36 575 Z`,`M327 583 C332 579 337 577 343 576 C346 570 353 564 361 564
    C370 560 381 562 389 564 C397 563 407 566 411 571
    L413 614 C407 616 400 614 392 615 C387 620 379 623 372 622
    C371 635 375 647 377 660 C380 670 382 685 381 695
    L378 695 C378 682 376 671 373 661 C370 647 369 634 367 624
    C359 623 354 618 353 615 C343 616 335 613 333 609
    C325 607 322 603 324 598 C321 593 323 587 327 583 Z`,`M179 646 C178 638 186 632 195 629 C202 623 210 625 217 626
    C225 619 234 616 245 617 C252 617 261 621 269 624
    C275 626 279 633 278 639 C286 641 291 647 295 652
    C301 657 301 665 297 670 C294 680 286 681 279 679
    C270 678 264 682 259 684 C250 692 241 693 225 691
    C225 695 224 697 223 700 L219 700 L220 691
    C211 690 204 692 200 696 C194 700 183 699 180 693
    C172 690 171 683 173 678 C169 672 172 667 176 664
    C170 657 173 651 179 646 Z`];let x;function G(e){if(x)return x;const t=document.createElement("canvas");t.width=e,t.height=p;const o=t.getContext("2d",{willReadFrequently:!0});return o.translate(0,-R),x=new Uint8Array(e*p*4),F.forEach((s,f)=>{o.clearRect(0,R,e,p),o.fill(new Path2D(s));const{data:i}=o.getImageData(0,0,e,p);for(let r=0;r<i.length;r+=4)x[r+f]=i[r+3]}),x}const N=207,U=192,W="./assets/sun-field.webp",X=`
uniform sampler2D fieldPlate;
uniform sampler2D plantMasks;
const float fieldTop = ${R}.0;
const vec2 fieldSize = vec2(420.0, ${p}.0);
const vec2 sun = vec2(${N}.0, ${U}.0);

vec2 fieldUv(vec2 p) {
  return (p - vec2(0.0, fieldTop)) / fieldSize;
}

vec4 masksAt(vec2 p) {
  vec2 local = fieldUv(p);
  if (local.y < 0.0 || local.y >= 1.0 || local.x < 0.0 || local.x >= 1.0) return vec4(0.0);
  return texture2D(plantMasks, local);
}

float hole(vec2 p) {
  vec4 mask = masksAt(p);
  return max(max(mask.r, mask.g), max(mask.b, mask.a));
}

void paintPoppy(inout vec3 color, inout float coverage, vec2 p, vec4 bounds, vec2 anchor,
                vec4 channel, float phase, vec2 bend, float margin) {
  if (p.x < bounds.x || p.y < bounds.y || p.x > bounds.z || p.y > bounds.w) return;

  float gust = 0.76 * sin(time * 1.85 + phase) + 0.24 * sin(time * 3.2 + phase);
  float angle = mix(bend.x, bend.y, 0.5 + 0.5 * gust);
  float c = cos(angle);
  float s = sin(angle);
  vec2 source = anchor + mat2(c, -s, s, c) * (p - anchor);
  float alpha = dot(masksAt(source), channel) * margin;
  if (alpha > 0.0) {
    color = mix(color, texture2D(artwork, source / size).rgb, alpha);
    coverage = max(coverage, alpha);
  }
}

float hashCell(vec2 point) {
  vec3 cell = fract(vec3(point.xyx) * 0.1031);
  cell += dot(cell, cell.yzx + 33.33);
  return fract((cell.x + cell.y) * cell.z);
}

float valueNoise(vec2 point) {
  vec2 cell = floor(point);
  vec2 blend = fract(point);
  blend = blend * blend * (3.0 - 2.0 * blend);
  float top = mix(hashCell(cell), hashCell(cell + vec2(1.0, 0.0)), blend.x);
  float bottom = mix(hashCell(cell + vec2(0.0, 1.0)), hashCell(cell + vec2(1.0, 1.0)), blend.x);
  return mix(top, bottom, blend.y);
}

vec4 coronaOverlay(vec2 p, float artworkMask) {
  vec2 delta = (p - sun) * vec2(1.0, 1.035);
  float radius = length(delta);
  float cloudTop = min(375.0, min(255.0 + 0.65 * p.x, 507.0 - 0.49 * p.x));
  float sky = 1.0 - smoothstep(cloudTop - 18.0, cloudTop, p.y);
  if (radius <= 94.0 || radius >= 209.0 || artworkMask <= 0.0 || sky <= 0.0) return vec4(0.0);

  float angle = atan(delta.y, delta.x);
  float outward = max(0.0, radius - 97.0);
  float turn = angle - 0.23 * time;
  vec2 arc = vec2(cos(turn), sin(turn));
  float surge = valueNoise(3.6 * arc + time * vec2(0.21, -0.17));
  float agitation = valueNoise(7.2 * arc + time * vec2(-0.29, 0.18));
  float waves = 0.5 + 0.5 * sin(4.0 * turn + 2.5 * surge + 0.48 * time);
  float activity = smoothstep(0.24, 0.81, 0.46 * surge + 0.20 * agitation + 0.34 * waves);

  // От обода расходятся неровные волны. Внешние гребни загибаются по ходу движения.
  float curled = turn + outward * (0.004 + 0.002 * sin(4.0 * angle - 0.68 * time));
  vec2 trail = vec2(cos(curled), sin(curled));
  float eddies = valueNoise(8.8 * trail + vec2(0.063 * outward - 0.92 * time, -0.035 * outward));
  float filaments = valueNoise(16.0 * trail + vec2(0.12 * outward - 1.43 * time, 0.067 * outward));
  float crest = mix(21.0, 104.0, activity) + 14.0 * (eddies - 0.5);
  float body = 1.0 - smoothstep(crest * 0.32, crest, outward);
  float folds = smoothstep(0.15, 0.76, 0.68 * eddies + 0.32 * filaments);
  float plasma = body * folds * mix(0.19, 1.0, activity) * exp(-0.0075 * outward);
  float rim = exp(-abs(radius - (97.7 + 3.5 * activity)) / (3.6 + 3.0 * activity));
  rim *= mix(0.28, 1.0, activity);
  // Гребень каждого всполоха проходит от диска к внешней части короны.
  float age = fract(0.50 * time + 0.25 * sin(3.0 * turn) + 0.12 * sin(7.0 * turn + 1.7 * surge));
  float head = mix(7.0, 110.0, age) + 14.0 * (eddies - 0.5);
  float distance = outward - head;
  float ridge = exp(-abs(distance) / (5.2 + 5.8 * age));
  float wake = exp(min(0.0, distance) / (11.0 + 20.0 * age)) * (1.0 - smoothstep(-4.0, 11.0, distance));
  float life = smoothstep(0.02, 0.20, age) * (1.0 - smoothstep(0.78, 1.0, age));
  float flare = (0.69 * ridge + 0.31 * wake) * life * smoothstep(0.33, 0.79, activity)
                * mix(0.27, 1.0, smoothstep(0.18, 0.70, folds));
  // Длинный выброс расходится по нескольким гребням после спокойной части цикла.
  float surgeAge = fract(time / 5.3 + 0.17);
  float surgeRadius = mix(8.0, 110.0, surgeAge);
  float wakeRidge = exp(-abs(outward - surgeRadius) / 10.0);
  float spurs = pow(0.5 + 0.5 * cos(5.0 * curled + 2.8 * surge), 6.0);
  float eruption = wakeRidge * spurs * folds * smoothstep(0.0, 0.20, surgeAge)
    * (1.0 - smoothstep(0.62, 1.0, surgeAge));
  float halo = 0.11 * exp(-0.038 * outward) * (0.33 + activity);

  vec3 light = mix(vec3(1.0, 0.47, 0.10), vec3(1.0, 0.99, 0.73),
                   clamp(0.81 * rim + 0.73 * plasma + 0.92 * flare + eruption, 0.0, 1.0));
  float opacity = min(0.89, halo + rim * 0.58 + plasma * 0.65 + flare * 0.68 + eruption * 0.62);
  float mask = smoothstep(94.0, 99.0, radius) * (1.0 - smoothstep(194.0, 209.0, radius));
  return vec4(light, opacity * mask * artworkMask * sky);
}

vec4 paintScene(vec2 p) {
  float edge = min(p.x, size.x - p.x);
  float inner = smoothstep(9.0, 29.0, edge);
  float top = smoothstep(47.0, 69.0, p.y);
  if (p.y < 375.0) {
    return coronaOverlay(p, inner * top);
  }

  float bottom = 1.0 - smoothstep(681.0, 697.0, p.y);
  float artworkMask = inner * bottom;
  float field = smoothstep(496.0, 562.0, p.y);
  float plantMargin = smoothstep(6.5, 8.0, edge) * (1.0 - smoothstep(697.15, 698.65, p.y));
  bool plants = p.y >= fieldTop && plantMargin > 0.0;

  if (!plants && (artworkMask <= 0.0 || field <= 0.0)) {
    return vec4(0.0);
  }

  float foreground = smoothstep(508.0, 689.0, p.y);
  float gust = sin(p.x * 0.019 + p.y * 0.046 - time * 2.9);
  float stalks = sin(p.x * 0.093 - p.y * 0.037 + time * 3.6);
  float drift = field * (1.8 + 3.7 * foreground) * (0.75 * gust + 0.25 * stalks);
  vec2 scenePoint = p + vec2(drift * artworkMask, 0.0);
  vec3 color = texture2D(artwork, scenePoint / size).rgb;
  float coverage = artworkMask * field;

  if (plants) {
    // Небольшой запас по краю маски убирает лепестки из-под подвижного слоя.
    float clear = max(hole(scenePoint), max(hole(scenePoint + vec2(2.1, 0.0)), hole(scenePoint - vec2(2.1, 0.0))));
    clear = max(clear, max(hole(scenePoint + vec2(0.0, 1.8)), hole(scenePoint - vec2(0.0, 1.8))));
    float repair = smoothstep(0.08, 0.94, clear) * plantMargin;
    color = mix(color, texture2D(fieldPlate, fieldUv(scenePoint)).rgb, repair);
    coverage = max(coverage, repair);

    paintPoppy(color, coverage, p, vec4(241.0, 527.0, 334.0, 635.0), vec2(286.0, 627.0),
               vec4(1.0, 0.0, 0.0, 0.0), 0.95, vec2(-0.095, 0.095), plantMargin);
    paintPoppy(color, coverage, p, vec4(20.0, 530.0, 176.0, 699.0), vec2(87.0, 695.0),
               vec4(0.0, 1.0, 0.0, 0.0), 0.15, vec2(-0.075, 0.075), plantMargin);
    // Крайний цветок наклоняется к рамке, чтобы обрезанный лепесток не выходил из-за неё.
    paintPoppy(color, coverage, p, vec4(305.0, 552.0, 425.0, 699.0), vec2(380.0, 695.0),
               vec4(0.0, 0.0, 1.0, 0.0), 0.75, vec2(0.0, 0.089), plantMargin);
    paintPoppy(color, coverage, p, vec4(155.0, 606.0, 317.0, 699.0), vec2(223.0, 720.0),
               vec4(0.0, 0.0, 0.0, 1.0), 0.43, vec2(-0.082, 0.082), plantMargin);
  }

  return vec4(color, coverage);
}
`;function Q({imageRef:e,thumbnail:t,enlarged:o}){return I.jsx(O,{imageRef:e,name:"sun",shader:X,textures:Y,particles:_,shared:!0,thumbnail:t,enlarged:o})}const Y={fieldPlate:W,plantMasks:e=>[e,p,G(e)]};function _(e){return B(e,N,U)}export{Q as SunAnimation};
