import{j as m}from"./index-CtZzlQkX.js";import{C as f}from"./CardMotion-CKu78ElU.js";const h=""+new URL("romantic-DTm4iNdY.png",import.meta.url).href,d={fool:["flame",.9,.44,.14,.15],magician:["glint",.47,.41,.24,.15],"high-priestess":["haze",.88,.51,.23,.26],empress:["daylight",.14,.22,.3,.28],emperor:["flame",.11,.22,.15,.12],hierophant:["flame",.66,.81,.28,.15],lovers:["flame",.16,.12,.2,.14],chariot:["flame",.88,.76,.18,.13],strength:["flame",.09,.42,.19,.15],hermit:["flame",.84,.71,.17,.14],"wheel-of-fortune":["glint",.53,.24,.51,.16],justice:["glint",.52,.66,.35,.15],"hanged-man":["water",.61,.82,.42,.19],death:["daylight",.25,.28,.3,.24],temperance:["glint",.46,.49,.23,.19],devil:["flame",.87,.79,.15,.16],tower:["lightning",.81,.15,.28,.19],star:["water",.66,.83,.35,.17],moon:["haze",.59,.45,.54,.24],sun:["daylight",.45,.34,.44,.29],judgement:["daylight",.85,.19,.28,.22],world:["daylight",.53,.29,.35,.25],"wands-ace":["flame",.41,.39,.24,.19],"wands-two":["water",.83,.36,.3,.15],"wands-three":["water",.76,.68,.32,.24],"wands-four":["glint",.54,.19,.48,.22],"wands-five":["flame",.17,.13,.22,.1],"wands-six":["flame",.8,.14,.26,.13],"wands-seven":["rain",.75,.37,.35,.29],"wands-eight":["rain",.78,.7,.33,.26],"wands-nine":["flame",.84,.78,.18,.12],"wands-ten":["flame",.13,.14,.17,.15],"wands-page":["daylight",.65,.29,.32,.24],"wands-knight":["daylight",.85,.22,.29,.19],"wands-queen":["glint",.91,.43,.16,.27],"wands-king":["flame",.54,.85,.48,.14],"cups-ace":["water",.56,.8,.43,.21],"cups-two":["flame",.51,.6,.2,.15],"cups-three":["daylight",.14,.2,.31,.23],"cups-four":["water",.68,.87,.43,.13],"cups-five":["rain",.36,.81,.36,.18],"cups-six":["water",.58,.84,.43,.16],"cups-seven":["glint",.67,.36,.34,.31],"cups-eight":["haze",.79,.5,.22,.28],"cups-nine":["flame",.3,.57,.23,.2],"cups-ten":["water",.88,.33,.12,.19],"cups-page":["water",.65,.87,.4,.12],"cups-knight":["flame",.9,.19,.17,.14],"cups-queen":["water",.54,.87,.47,.12],"cups-king":["flame",.84,.73,.29,.15],"swords-ace":["glint",.64,.29,.28,.26],"swords-two":["haze",.87,.24,.16,.26],"swords-three":["rain",.18,.24,.23,.21],"swords-four":["flame",.9,.31,.16,.14],"swords-five":["rain",.84,.24,.22,.24],"swords-six":["water",.56,.83,.49,.15],"swords-seven":["flame",.1,.24,.2,.19],"swords-eight":["haze",.5,.72,.5,.24],"swords-nine":["flame",.14,.3,.19,.14],"swords-ten":["daylight",.84,.77,.2,.19],"swords-page":["glint",.64,.33,.28,.18],"swords-knight":["rain",.75,.73,.31,.26],"swords-queen":["glint",.72,.68,.26,.16],"swords-king":["daylight",.3,.19,.3,.22],"pentacles-ace":["glint",.55,.56,.26,.16],"pentacles-two":["glint",.53,.59,.36,.14],"pentacles-three":["glint",.55,.59,.33,.21],"pentacles-four":["flame",.13,.13,.22,.15],"pentacles-five":["rain",.71,.66,.34,.23],"pentacles-six":["daylight",.84,.2,.25,.2],"pentacles-seven":["daylight",.64,.31,.29,.28],"pentacles-eight":["glint",.8,.64,.24,.19],"pentacles-nine":["daylight",.24,.18,.33,.21],"pentacles-ten":["flame",.54,.4,.34,.3],"pentacles-page":["glint",.53,.48,.26,.18],"pentacles-knight":["flame",.81,.32,.29,.2],"pentacles-queen":["flame",.19,.54,.22,.19],"pentacles-king":["daylight",.81,.26,.32,.24]},p={flame:`
    float flicker = 0.55 + 0.23 * sin(t * 4.1 + q.y * 3.0) + 0.18 * sin(t * 7.3 + q.x * 2.2);
    float halo = mask * (0.08 + flicker * 0.52);
    color = illuminate(color, vec3(1.0, 0.73, 0.37), halo * (0.52 + 0.48 * warm));
  `,glint:`
    float head = mix(-1.6, 1.6, fract(t * 0.31));
    float travel = q.x + 0.2 * q.y - head;
    float reflection = exp(-15.0 * travel * travel);
    color = illuminate(color, vec3(1.0, 0.91, 0.72), mask * reflection * (0.15 + 0.68 * lightness));
  `,daylight:`
    float ray = 0.5 + 0.5 * sin(q.x * 3.7 + q.y * 2.1 - t * 1.31);
    float breath = 0.5 + 0.5 * sin(t * 0.83);
    color = illuminate(color, vec3(1.0, 0.90, 0.68), mask * (ray * 0.22 + breath * 0.12));
  `,haze:`
    float thread = sin(q.y * 8.0 + sin(q.x * 3.8 - t * 0.94) * 1.35);
    float flow = 0.5 + 0.5 * sin(q.x * 4.5 - t * 1.21 + q.y * 2.7);
    float mist = smoothstep(-0.37, 0.97, thread) * (0.28 + 0.72 * flow);
    color = illuminate(color, vec3(0.58, 0.76, 0.89), mask * mist * 0.39);
  `,water:`
    float phase = q.y * 26.0 + sin(q.x * 7.4 + t * 1.7) * 0.51 - t * 4.4;
    vec2 bend = vec2(sin(phase), cos(phase * 0.5)) * mask * vec2(0.006, 0.002);
    color = mix(color, texture2D(artwork, uv + bend).rgb, mask * 0.76);
    float ripple = pow(0.5 + 0.5 * cos(phase), 7.0);
    color = illuminate(color, vec3(0.82, 0.89, 0.99), mask * ripple * (0.11 + 0.35 * lightness));
  `,rain:`
    vec2 stream = vec2(uv.x + uv.y * 0.25, uv.y - t * 0.31) * vec2(69.0, 14.0);
    vec2 cell = floor(stream);
    vec2 drop = fract(stream);
    float seed = fract(sin(dot(cell, vec2(13.17, 73.31))) * 18723.73);
    float streak = (1.0 - smoothstep(0.01, 0.12, abs(drop.x - seed))) *
      smoothstep(0.02, 0.12, drop.y) * (1.0 - smoothstep(0.34, 0.66, drop.y));
    float reflection = 0.5 + 0.5 * sin(q.y * 16.0 - t * 4.8);
    color = illuminate(color, vec3(0.66, 0.79, 0.94), mask * (0.53 * streak + 0.09 * reflection));
  `,lightning:`
    float cycle = fract(t * 0.104);
    float flash = smoothstep(0.16, 0.21, cycle) * (1.0 - smoothstep(0.23, 0.41, cycle));
    float branch = 0.5 + 0.5 * sin(q.y * 8.0 + q.x * 2.0 - t * 3.2);
    color = illuminate(color, vec3(0.66, 0.78, 1.0), mask * (0.08 + 0.64 * flash) * (0.4 + 0.6 * branch));
  `};function g([e,t,a,s,o],n){const r=[t,a].map(l=>l.toFixed(2)).join(", "),i=[s,o].map(l=>l.toFixed(2)).join(", "),c=(n*.59%6).toFixed(2);return`
    vec3 illuminate(vec3 color, vec3 tint, float strength) {
      return color + (1.0 - color) * tint * strength;
    }

    vec4 paintScene(vec2 p) {
      vec4 base = texture2D(artwork, uv);
      vec3 color = base.rgb;
      vec2 q = (uv - vec2(${r})) / vec2(${i});
      float mask = 1.0 - smoothstep(0.12, 1.0, length(q));
      if (mask > 0.0) {
        float t = time + ${c};
        float warm = smoothstep(0.03, 0.37, color.r - color.b);
        float lightness = dot(color, vec3(0.2126, 0.7152, 0.0722));
        ${p[e]}
      }
      return vec4(color, base.a);
    }
  `}const w=Object.fromEntries(Object.entries(d).map(([e,t],a)=>[`romantic-${e}`,g(t,a)]));function y({id:e,imageRef:t,thumbnail:a,enlarged:s}){return m.jsx(f,{imageRef:t,name:e,shader:w[e],frame:h,shared:!0,thumbnail:a,enlarged:s})}export{y as RomanticAnimation};
