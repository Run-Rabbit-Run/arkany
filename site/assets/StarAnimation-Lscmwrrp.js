import{j as w}from"./index-C6aZJmDS.js";import{C as k}from"./CardMotion-9WaBZepw.js";const c=28,h=49,g=692;function m(o){return o-Math.floor(o)}function M(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function b(o){const e=o.getContext("2d");if(!e)return null;const{width:s,height:v}=o,u=Array.from({length:c},(l,t)=>{const a=m(Math.sin(t*67.13+12.4)*43758.55),i=m(Math.sin(t*127.1+29)*43758.55);return{xOffset:(t*11%c+i)/c,y:h+(g-h)*(t+i)/c,speed:11+12*a,size:4.5+5.6*a**1.3,opacity:.25+.36*a,phase:i*2*Math.PI}}),n=document.createElement("canvas");n.width=16,n.height=16;const p=n.getContext("2d"),r=p.createRadialGradient(8,8,0,8,8,8);return r.addColorStop(0,"#fff4dc"),r.addColorStop(.3,"#ffeecdc7"),r.addColorStop(.6,"#dbe8ff2e"),r.addColorStop(1,"#dbe8ff00"),p.fillStyle=r,p.fillRect(0,0,16,16),l=>{e.clearRect(0,0,s,v);for(const t of u){const a=m(t.xOffset+l*t.speed/s)*s,i=9*Math.sin(l*.54+t.phase)+4*Math.sin(l*1.06+a*.026),f=t.y+i,x=Math.min(a-12,s-12-a,f-h,g-f),y=.71+.29*Math.sin(l*.87+t.phase),d=t.size*1.42;e.globalAlpha=t.opacity*y*M(x/28),e.drawImage(n,a-d/2,f-t.size/2,d,t.size)}e.globalAlpha=1}}const S=`
const vec2 star = vec2(209.0, 161.0);

float goldMask(vec3 color) {
  return smoothstep(0.09, 0.31, color.r - color.b) * smoothstep(0.25, 0.57, color.r);
}

float twinkle(vec2 p, vec2 center, float phase, float scale) {
  vec2 delta = abs(p - center) / scale;
  if (max(delta.x, delta.y) > 27.0) return 0.0;
  float radius = length(delta);
  float pulse = pow(0.5 + 0.5 * sin(time * 1.45 + phase), 2.0);
  float crossLight = exp(-delta.x * 1.7 - delta.y * 0.33) + exp(-delta.x * 0.36 - delta.y * 1.9);
  float halo = exp(-radius * radius / mix(115.0, 220.0, pulse));
  float light = 0.22 * crossLight * pulse + halo * mix(0.29, 0.54, pulse);
  return min(light, 0.92) * (1.0 - smoothstep(16.0, 27.0, radius));
}

vec4 starlight(vec2 p, vec3 original) {
  vec2 delta = p - star;
  float distance = length(delta);
  float boundary = smoothstep(44.0, 59.0, p.y) * (1.0 - smoothstep(325.0, 348.0, p.y));
  float halo = exp(-distance / 28.0) * (1.0 - smoothstep(74.0, 118.0, distance));
  float phase = distance * 0.057 - time * 3.0;
  float pulse = 0.5 + 0.5 * sin(phase);
  float sweep = pulse * pulse * smoothstep(7.0, 28.0, distance) * (1.0 - smoothstep(111.0, 173.0, distance));
  // Световая волна расходится по лучам, поверх непрерывного мерцания.
  float age = fract(time / 4.8 + 0.21);
  float front = mix(5.0, 177.0, age);
  float offset = (distance - front) / 17.0;
  float crest = exp(-offset * offset) * smoothstep(0.0, 0.13, age)
    * (1.0 - smoothstep(0.55, 0.94, age));
  float rays = goldMask(original) * (1.0 - smoothstep(152.0, 190.0, distance));
  vec3 color = original * (1.0 - 0.19 * rays * (1.0 - pulse));
  color = mix(color, vec3(1.0, 0.97, 0.78), rays * (0.58 * sweep + 0.33 * crest) + halo * (0.18 + 0.11 * sin(time * 1.55 + 1.0)));

  float smallStars = twinkle(p, vec2(56.0, 35.0), 1.4, 0.72)
    + twinkle(p, vec2(355.0, 74.0), 0.4, 1.25)
    + twinkle(p, vec2(50.0, 246.0), 3.6, 1.15)
    + twinkle(p, vec2(121.0, 301.0), 5.0, 1.1)
    + twinkle(p, vec2(269.0, 279.0), 2.6, 0.82);
  color = mix(original, color, boundary);
  float coverage = boundary * max(rays, smoothstep(0.002, 0.043, halo));
  return overFrame(vec4(color, coverage), vec4(1.0, 0.94, 0.73, smallStars));
}

float riverMask(vec2 p) {
  float left = 157.0 + 89.0 * smoothstep(474.0, 508.0, p.y) - 229.0 * smoothstep(508.0, 567.0, p.y);
  float right = 302.0 + 68.0 * smoothstep(485.0, 515.0, p.y) - 119.0 * smoothstep(521.0, 593.0, p.y)
    + 147.0 * smoothstep(603.0, 651.0, p.y);
  float banks = smoothstep(left, left + 20.0, p.x) * (1.0 - smoothstep(right - 20.0, right, p.x));
  return banks * smoothstep(472.0, 496.0, p.y) * (1.0 - smoothstep(676.0, 697.0, p.y));
}

vec4 riverLight(vec2 p, vec3 original) {
  float flow = smoothstep(474.0, 697.0, p.y);
  float mask = riverMask(p);
  if (mask <= 0.0) return vec4(0.0);

  float wave = p.y * 0.19 - time * 3.1 + sin(p.x * 0.035 + p.y * 0.046);
  vec2 refraction = vec2(4.1 * sin(wave) + 1.5 * sin(wave * 1.7), 1.5 * cos(wave + p.x * 0.035));
  vec3 water = texture2D(artwork, (p + refraction * mix(0.20, 1.0, flow) * mask) / size).rgb;
  float glint = pow(0.5 + 0.5 * sin(wave + 0.74 * sin(p.x * 0.15 - time * 1.3)), 3.0);
  float reflection = goldMask(water);
  water *= 1.0 - 0.22 * reflection * (1.0 - glint);
  water = mix(water, vec3(1.0, 0.95, 0.69), glint * (0.10 + 0.68 * reflection));
  float blue = smoothstep(0.015, 0.12, original.b - original.r);
  return vec4(water, mask * max(0.48 * blue, max(reflection, goldMask(original))));
}

vec4 paintScene(vec2 p) {
  vec3 original = texture2D(artwork, uv).rgb;
  vec4 scene = vec4(0.0);
  if (p.y < 348.0) scene = starlight(p, original);
  if (p.y > 472.0 && p.y < 697.0) scene = riverLight(p, original);
  return scene;
}
`;function A({imageRef:o,thumbnail:e,enlarged:s}){return w.jsx(k,{imageRef:o,name:"star",shader:S,particles:b,shared:!0,thumbnail:e,enlarged:s})}export{A as StarAnimation};
