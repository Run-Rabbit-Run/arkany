import{j as D}from"./index-C6aZJmDS.js";import{C as I}from"./CardMotion-9WaBZepw.js";const Z=[`M8 634 L14 634 C16 626 21 621 29 621 C34 621 35 623 40 623
   C49 623 54 627 55 632 C60 635 62 638 63 641 C70 643 74 650 72 655
   C71 662 64 665 57 665 C59 668 59 674 54 676 C49 680 44 677 42 679
   L42 695 L39 695 L39 679 C34 679 32 676 30 674 C25 672 24 667 20 667
   C17 666 11 665 8 661 Z`,`M50 622 C50 617 53 609 57 609 C60 609 61 611 62 608
   C66 603 70 603 75 605 C79 606 82 603 87 605 C91 607 96 607 100 611
   C103 613 102 615 104 616 C111 616 114 623 115 626 C119 626 119 629 116 632
   C120 632 122 636 120 640 C121 643 120 646 116 647 C112 651 110 653 106 653
   C102 653 101 651 97 651 C91 651 89 653 84 652 L81 654
   C73 660 72 669 68 676 L64 681 L66 671 Q70 659 75 651
   C71 650 67 646 64 645 L55 638 Z`],T=[`M14 156 C32 161 46 172 62 172 C77 168 85 161 105 156
   C103 170 102 184 95 196 C88 203 74 208 64 213
   C46 214 33 221 15 231 Z`,`M179 188 C192 192 206 200 202 212 C201 223 189 226 191 234
   C193 241 204 243 198 250 C194 246 183 244 181 236
   C176 228 190 217 185 210 C182 206 175 207 170 202 Z`,`M328 226 C340 218 359 214 376 218 C392 221 403 232 402 245
   C398 253 399 261 403 267 C386 259 380 252 368 249
   C354 246 345 237 328 234 Z`,`M345 320 C360 304 377 297 389 303 C398 313 399 328 397 345
   C390 367 402 389 396 416 C389 443 383 463 357 481
   C334 493 331 511 310 521 C284 531 258 517 238 524 L210 534
   C215 517 216 499 214 478 C218 448 228 429 242 412
   C260 399 272 395 285 383 C309 366 321 347 332 330 Z`,`M74 316 C76 335 71 357 63 379 C48 400 31 420 16 433
   L15 477 C38 460 62 431 75 405 C83 388 87 368 85 352 Z`,`M150 458 C163 466 172 483 176 503 C179 523 177 548 167 568
   C159 576 144 583 129 580 C111 581 100 572 82 573
   C96 559 110 544 120 523 C134 503 137 475 150 458 Z`],x=[`M410 116 L410 140 C401 141 396 145 390 149 C386 160 385 175 381 186
   C379 191 376 193 366 197 L357 197 C363 193 365 188 367 180
   C369 167 371 152 380 145 C387 140 388 131 396 126 Z`,`M371 145 C364 155 361 174 359 184 C358 192 355 197 351 199
   L338 204 L333 208 L326 206 C329 201 337 196 345 194
   C349 186 348 179 350 171 C352 160 358 150 363 146 Z`];let w;function F(t){if(w)return w;const e=735,o=Object.assign(document.createElement("canvas"),{width:t,height:e}).getContext("2d",{willReadFrequently:!0}),a=[[Z[0]],[Z[1]],T,x],r=new Uint8Array(t*e*4);return a.forEach((l,c)=>{o.clearRect(0,0,t,e),o.filter=["blur(0.55px)","blur(0.55px)","blur(2px)","blur(1.3px)"][c],l.forEach(s=>o.fill(new Path2D(s)));const{data:i}=o.getImageData(0,0,t,e);for(let s=0;s<i.length;s+=4)r[s+c]=i[s+3]}),w=[t,e,r],w}const R="M220 58 L278 45 L285 16 L369 17 Q389 24 398 57 L402 138 L274 162 L226 132 Z",q="M13 281 H405 V693 H13 Z",E=`M138 41 C126 35 122 30 113 30 C97 28 93 46 106 51
  C117 55 129 47 138 41 C151 33 162 26 170 33 C181 41 171 54 158 51
  C150 50 143 44 138 41 Z`,Q="M16 16 H145 V24 Q144 44 166 45 H232 L226 94 Q189 71 148 68 Q88 63 24 105 Z";function p(t,e){const n=Math.sin(t*127.1+e*311.7)*43758.5453;return n-Math.floor(n)}function d(t,e,n){const o=t/e+n;return o-Math.floor(o)}function y(t){return Math.min(1,t/.19,(1-t)/.24)}function L(t,e,n){const o=Math.max(0,Math.min(1,(n-t)/(e-t)));return o*o*(3-2*o)}function g(t,e,n,o,a,r){t.globalAlpha=a,t.fillStyle=r,t.beginPath(),t.ellipse(e,n,o,o*.76,-.3,0,Math.PI*2),t.fill()}function u(t,e,n,o,a,r){const l=t.createRadialGradient(e,n,0,e,n,o);l.addColorStop(0,r),l.addColorStop(1,`${r}00`),t.globalAlpha=a,t.fillStyle=l,t.fillRect(e-o,n-o,o*2,o*2)}function A(t,e,n,o,a,r,l,c){const i=t.createLinearGradient(e-o,n-a,e,n);i.addColorStop(0,`${c}00`),i.addColorStop(1,c),t.globalAlpha=l,t.strokeStyle=i,t.lineWidth=r,t.lineCap="round",t.beginPath(),t.moveTo(e-o,n-a),t.lineTo(e,n),t.stroke()}function k(t,e,n,o,a,r){t.globalAlpha=a,t.fillStyle=r,t.beginPath(),t.moveTo(e,n-o),t.quadraticCurveTo(e+o*.13,n-o*.13,e+o*.71,n),t.quadraticCurveTo(e+o*.13,n+o*.13,e,n+o),t.quadraticCurveTo(e-o*.13,n+o*.13,e-o*.71,n),t.quadraticCurveTo(e-o*.13,n-o*.13,e,n-o),t.fill()}function j(t,e,n){const o=d(e,2.6,0),a=d(e,5.2,0)*5.2,r=Math.exp(-Math.pow(Math.min(a,5.2-a)/.26,2));u(t,138,41,43,.13+r*.49,"#ffd475");for(let c=13;c>=0;c--){const i=(1+o-c*.013)%1,{x:s,y:h}=n[Math.floor(i*n.length)],f=1-c/14;u(t,s,h,7.5+f*10.5,.09+f*.32,"#ffda89"),g(t,s,h,.85+f*2,f,"#fff5b8")}const l=n[Math.floor(o*n.length)];k(t,l.x,l.y,6.5+r*6.5,.98,"#fffde3");for(let c=0;c<26;c++){const i=p(c,21),s=(a-p(c,22)*.29)/(.64+i*1.24);if(s<=0||s>=1)continue;const h=p(c,23)*Math.PI*2,f=Math.cos(h)*(27+i*78),C=Math.sin(h)*(16+i*31),P=1-Math.pow(1-s,2),m=138+f*P,v=41+C*P+15*s*s,b=y(s)*(1-s*.38),M=1.2+i*2.4,S=.17*(1-s);A(t,m,v,f*S,C*S,M*.8,b,"#ffcd61"),u(t,m,v,M*4.8,b*.66,"#ff9b31"),i>.72?k(t,m,v,M*2.8,b,"#fff5c6"):g(t,m,v,M,b,"#ffe5a0")}}function H(t,e){for(let n=0;n<34;n++){const o=p(n,1),a=d(e,3.5+4.3*o,p(n,2)),r=210+p(n,3)*174+a*37+Math.sin(a*7+n)*3,l=12+p(n,4)*71+a*(46+55*o),c=.9+o*1.65;g(t,r,l,c,y(a)*(.35+.59*o),"#effaff")}}function W(t,e){for(let o=0;o<10;o++){const a=d(e,.95+p(o,0)*.92,p(o,1)),r=344+p(o,2)*27-a*(8+p(o,3)*21),l=201-p(o,4)*9-Math.sin(a*Math.PI)*10+a*4,c=y(a)*(1-a);u(t,r,l,3+a*8,c*.34,"#c6eeff"),g(t,r,l,1.3-.6*a,c*.84,"#edfaff")}const n=d(e,3.4,.62)*3.4;for(let o=0;o<21;o++){const a=p(o,12),r=(n-p(o,13)*.53)/(.57+a*.9);if(r<=0||r>=1)continue;const l=-67+p(o,14)*104,c=10+a*23,i=359+l*r,s=196-Math.sin(Math.PI*r)*c+9*r,h=y(r)*(1-r*.56),f=1.1+a*2;A(t,i,s,l*.15,(9-Math.PI*c*Math.cos(Math.PI*r))*.15,f,h,"#bbecff"),u(t,i,s,f*4.5,h*.54,"#83ddff"),a>.68?k(t,i,s,f*2.2,h,"#ecfcff"):g(t,i,s,f,h,"#dcf6ff")}}function z(t,e){for(let n=0;n<24;n++){const o=p(n,5),a=d(e,5.2+3.4*o,p(n,6)),r=p(n,7),l=29+r*310+a*(22+32*o)+12*Math.sin(a*6+n),c=685-31*r-p(n,8)*15,i=296+(1-o)*26,s=c+(i-c)*a*(.79+.21*a),h=Math.pow(.5+.5*Math.cos(7*a+n*1.7),5),f=Math.min(1,a/.13)*L(i,367.5,s)*L(13,35,l)*L(405,382,l)*(.58+.42*h),C=1+2.3*o;u(t,l,s,C*4.9,f*.76,"#ffab40"),g(t,l,s,C,f,"#fff3bb"),o>.76&&h>.42&&(A(t,l,s,4*o,-20*o,1.5,f,"#ffda72"),k(t,l,s,C*(2.5+h),f,"#fff4cb"))}}function $(t){const e=t.getContext("2d");if(!e)return null;const n=new Path2D(R),o=new Path2D(q),a=new Path2D(Q),r=document.createElementNS("http://www.w3.org/2000/svg","path");r.setAttribute("d",E);const l=r.getTotalLength(),c=Array.from({length:240},(i,s)=>r.getPointAtLength(s*l/240));return i=>{e.clearRect(0,0,t.width,t.height),e.save(),e.clip(n),H(e,i),e.restore(),W(e,i),e.save(),e.clip(o),z(e,i),e.restore(),e.save(),e.clip(a),j(e,i,c),e.restore(),e.globalAlpha=1}}const G={layers:F,meadow:"./assets/strength-meadow.webp"},V=`
uniform sampler2D layers;
uniform sampler2D meadow;

vec4 masks(vec2 p) { return texture2D(layers, p / size); }
vec3 painting(vec2 p) { return texture2D(artwork, p / size).rgb; }

float wind(float phase) {
  return 0.72 * sin(time * 1.74 + phase) + 0.28 * sin(time * 2.71 + phase * 0.61);
}

void locksAndFabric(inout vec3 art, vec2 p, float contour) {
  if (contour < 0.002) return;
  float anchor;
  vec2 amplitude;
  float phase;
  if (p.y < 252.0 && p.x < 214.0) {
    // Корни у головы, ветер сильнее на концах прядей.
    anchor = p.x < 110.0 ? 1.0 - smoothstep(16.0, 105.0, p.x) : smoothstep(185.0, 248.0, p.y);
    amplitude = vec2(4.6, 3.4);
    phase = 1.1 - p.x * 0.027 - p.y * 0.018;
  } else if (p.x > 208.0) {
    anchor = p.y < 270.0 ? smoothstep(326.0, 401.0, p.x) : smoothstep(321.0, 486.0, p.y);
    amplitude = vec2(6.4, 3.2);
    phase = 0.65 - p.y * 0.023 - p.x * 0.011;
  } else {
    anchor = p.x < 91.0 && p.y < 490.0 ? smoothstep(324.0, 473.0, p.y) : smoothstep(463.0, 575.0, p.y);
    amplitude = vec2(3.5, 2.0);
    phase = 2.5 - p.y * 0.025;
  }
  vec2 source = p - amplitude * wind(phase) * anchor * contour;
  // Оба отсчёта остаются внутри контура. По границе смещение сходит на нет.
  art = mix(art, painting(source), contour * masks(source).b);
}

vec2 flowerSource(vec2 p, vec2 root, float angle) {
  vec2 delta = p - root;
  float c = cos(angle);
  float s = sin(angle);
  return root + vec2(c * delta.x - s * delta.y, s * delta.x + c * delta.y);
}

void flowers(inout vec3 art, vec2 p, vec2 plants) {
  float border = smoothstep(8.0, 27.0, p.x) * (1.0 - smoothstep(693.0, 699.0, p.y));
  vec2 front = flowerSource(p, vec2(39.0, 695.0), 0.100 * wind(0.2) * border);
  vec2 back = flowerSource(p, vec2(64.0, 694.0), 0.072 * wind(0.95) * border);
  vec2 farther = masks(back).rg;
  float frontAlpha = masks(front).r;
  float backAlpha = farther.g * (1.0 - farther.r);
  float opening = max(plants.r, plants.g) * border;
  vec3 ground = texture2D(meadow, (p - vec2(0.0, 590.0)) / vec2(137.0, 110.0)).rgb;
  art = mix(art, ground, opening);
  art = mix(art, painting(back), backAlpha * border);
  art = mix(art, painting(front), frontAlpha * border);
}

void waterfall(inout vec3 art, vec2 p, float contour) {
  if (contour < 0.002) return;
  float ribbon = 0.54 + 0.29 * sin(p.x * 0.87 + p.y * 0.16) + 0.17 * sin(p.x * 1.55);
  float wave = p.y * 0.26 - time * 14.0 + sin(p.x * 0.66) * 1.3;
  float brokenFlow = 0.54 + 0.46 * sin(p.y * 0.17 - time * 8.2 + p.x * 1.03);
  float rush = pow(0.5 + 0.5 * sin(wave), 4.0) * brokenFlow;
  vec2 source = p - vec2(-0.55, 3.6) * (0.5 + 0.5 * sin(wave)) * contour;
  art = mix(art, painting(source), 0.34 * contour * masks(source).a);
  art = mix(art, art * vec3(0.81, 0.89, 1.0), contour * ribbon * (1.0 - rush) * 0.25);
  art += (1.0 - art) * vec3(0.57, 0.82, 1.0) * contour * ribbon * (0.13 + rush * 0.87);
}

vec4 paintScene(vec2 p) {
  vec4 contour = masks(p);
  vec4 changed = vec4(0.0);
  if (max(max(contour.r, contour.g), max(contour.b, contour.a)) > 0.001
      || (p.x < 134.0 && p.y > 594.0 && p.y < 699.0)) {
    vec3 original = painting(p);
    vec3 art = original;
    locksAndFabric(art, p, contour.b);
    waterfall(art, p, contour.a);
    if (p.x < 134.0 && p.y > 594.0 && p.y < 699.0) flowers(art, p, contour.rg);
    float edge = smoothstep(7.0, 11.0, min(p.x, size.x - p.x));
    if (length(art - original) > 0.001) changed = vec4(art, edge);
  }
  return changed;
}
`;function O({imageRef:t,thumbnail:e,enlarged:n}){return D.jsx(I,{imageRef:t,name:"strength",shader:V,textures:G,particles:$,shared:!0,thumbnail:e,enlarged:n})}export{O as StrengthAnimation};
