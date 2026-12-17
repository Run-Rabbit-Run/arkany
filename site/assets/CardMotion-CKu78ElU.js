import{r as F,j as C}from"./index-CtZzlQkX.js";const j=""+new URL("classic-D3I0CmVm.png",import.meta.url).href,Y=`
vec4 sampleFrame(vec2 p) {
  vec2 edge = min(p, size - p);
  if (min(edge.x, edge.y) > 12.0 && max(edge.x, edge.y) > 58.0) return vec4(0.0);
  return texture2D(framePattern, uv);
}

vec3 frameLight(vec3 color, float relief) {
  // Положение блика меняется вдоль периметра, а рисунок оправы берётся из шаблона.
  vec2 position = uv - 0.5;
  float angle = atan(position.y, position.x);
  float lead = max(0.0, cos(angle - 0.92 * time));
  float echo = max(0.0, cos(angle - 0.66 * time + 2.8));
  float reflection = max(0.56 * pow(lead, 92.0) + 0.43 * pow(lead, 21.0), 0.68 * pow(echo, 54.0));
  float shine = clamp(reflection + 0.08 * (0.5 + 0.5 * cos(angle * 2.0 - 0.85 * time)), 0.0, 1.0);
  return mix(color, vec3(1.0, 0.975, 0.79), shine * mix(0.46, 0.98, relief));
}

vec4 overFrame(vec4 scene, vec4 frame) {
  if (frame.a <= 0.0) return scene;
  float background = scene.a * (1.0 - frame.a);
  float alpha = frame.a + background;
  return vec4((frame.rgb * frame.a + scene.rgb * background) / alpha, alpha);
}
`,q=`
vec4 frameOverlay(vec2 p) {
  vec4 pattern = sampleFrame(p);
  float metal = pattern.a * smoothstep(0.28, 0.62, pattern.r);
  if (metal <= 0.0) return vec4(0.0);

  vec4 original = texture2D(artwork, uv);
  float value = dot(pattern.rgb, vec3(0.28, 0.61, 0.11));
  float relief = smoothstep(0.18, 0.81, value);
  vec3 gold = mix(vec3(0.46, 0.22, 0.061), vec3(1.0, 0.81, 0.42), relief);
  vec3 color = mix(original.rgb, gold, 0.74);

  return vec4(frameLight(color, relief), metal * original.a * 0.88);
}
`,W=`
float perimeterPosition() {
  vec2 ray = 2.0 * uv - 1.0;
  vec2 side = abs(ray);
  vec2 rim = (0.5 + 0.5 * ray / max(side.x, side.y)) * size;
  if (side.y >= side.x) return ray.y < 0.0 ? rim.x : 2.0 * size.x + size.y - rim.x;
  return ray.x > 0.0 ? size.x + rim.y : 2.0 * (size.x + size.y) - rim.y;
}

vec2 travelingReflection(float position, float speed, float phase) {
  float perimeter = 2.0 * (size.x + size.y);
  float distance = mod(position - phase - time * speed + perimeter * 0.5, perimeter) - perimeter * 0.5;
  float trailingWidth = distance * sign(speed) < 0.0 ? 145.0 : 48.0;
  float sweep = exp(-pow(abs(distance) / trailingWidth, 1.4));
  float glint = exp(-pow(abs(distance - sign(speed) * 16.0) / 19.0, 2.0));
  return vec2(sweep, glint);
}
`,H=`
${W}

vec4 frameOverlay(vec2 p) {
  vec4 pattern = sampleFrame(p);
  float metal = pattern.a * smoothstep(0.28, 0.62, pattern.r);
  if (metal <= 0.0) return vec4(0.0);

  float value = dot(pattern.rgb, vec3(0.28, 0.61, 0.11));
  float baseRelief = smoothstep(0.18, 0.81, value);
  vec3 baseGold = mix(vec3(0.46, 0.22, 0.061), vec3(1.0, 0.81, 0.42), baseRelief);
  vec3 color = frameLight(mix(pattern.rgb, baseGold, 0.74), baseRelief);

  vec2 edge = min(p, size - p);
  float corner = 1.0 - smoothstep(25.0, 57.0, max(edge.x, edge.y));
  float relief = smoothstep(0.29, 0.87, value);
  float position = perimeterPosition();
  vec2 lead = travelingReflection(position, 355.0, 1680.0);
  vec2 echo = travelingReflection(position, -288.0, 110.0);
  float polish = min(1.0, lead.x * 0.81 + echo.x * 0.63);
  float spark = max(lead.y, echo.y * 0.83);
  float leafLight = corner * relief * sqrt(polish);
  vec3 gilt = mix(vec3(0.57, 0.30, 0.08), vec3(1.0, 0.85, 0.48), relief);
  color = mix(color, gilt, 0.29 + corner * 0.10);
  color = mix(color, vec3(1.0, 0.88, 0.50), polish * (0.51 + relief * 0.40));
  color = mix(color, vec3(1.0, 0.98, 0.83), clamp(spark * 0.97 + leafLight * 0.68, 0.0, 1.0));
  // Берём исходный цвет из общей оправы, чтобы фон карты не окрашивал металл.
  return vec4(mix(pattern.rgb, color, 0.88), metal * texture2D(artwork, uv).a);
}
`,te=`
${W}

vec4 frameOverlay(vec2 p) {
  vec4 pattern = texture2D(framePattern, uv);
  if (pattern.a <= 0.0) return vec4(0.0);

  float position = perimeterPosition();
  vec2 lead = travelingReflection(position, 270.0, 170.0);
  vec2 echo = travelingReflection(position, -218.0, 1240.0);
  float relief = smoothstep(0.26, 0.85, dot(pattern.rgb, vec3(0.28, 0.61, 0.11)));
  vec3 gold = mix(vec3(0.77, 0.47, 0.16), vec3(1.0, 0.91, 0.60), relief);
  float shimmer = min(1.0, 0.79 * lead.x + 0.62 * echo.x + max(lead.y, 0.82 * echo.y));
  vec3 color = mix(gold, vec3(1.0, 0.995, 0.85), shimmer * (0.50 + 0.50 * relief));
  return vec4(color, min(1.0, 1.28 * pattern.a));
}
`,R=420,O=735,V=1e3/24,I=new Map,B=new Map,K={},J=`
attribute vec2 position;
varying vec2 uv;

void main() {
  uv = vec2(position.x + 1.0, 1.0 - position.y) * 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;function M(t,i,g){const n=t.createShader(i);return t.shaderSource(n,g),t.compileShader(n),n}function Q(t){if(!B.has(t.width)){const i=document.createElement("canvas");i.width=t.width,i.height=t.height,B.set(t.width,i)}return B.get(t.width)}function Z(t,i,g,n,v){const e=t.getContext("webgl",{antialias:!1,premultipliedAlpha:!1}),o=v==null?void 0:v.getContext("2d");if(!e||v&&!o)return null;o&&(o.globalCompositeOperation="copy");const d=M(e,e.VERTEX_SHADER,J),h=M(e,e.FRAGMENT_SHADER,`
    precision highp float;
    uniform sampler2D artwork;
    uniform sampler2D framePattern;
    uniform float time;
    varying vec2 uv;
    const vec2 size = vec2(${R}.0, ${O}.0);
    ${Y}
    ${g}
    ${i}

    void main() {
      vec2 point = uv * size;
      gl_FragColor = overFrame(paintScene(point), frameOverlay(point));
    }
  `),a=e.createProgram();if(e.attachShader(a,d),e.attachShader(a,h),e.linkProgram(a),e.deleteShader(d),e.deleteShader(h),!e.getProgramParameter(a,e.LINK_STATUS))return e.deleteProgram(a),null;e.useProgram(a);const x=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,x),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const T=e.getAttribLocation(a,"position"),b=Object.entries(n).map(([c,p],s)=>{const E=e.createTexture();if(e.activeTexture(e.TEXTURE0+s),e.bindTexture(e.TEXTURE_2D,E),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.uniform1i(e.getUniformLocation(a,c),s),typeof p=="function"){const[u,y,w]=p(R);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,u,y,0,e.RGBA,e.UNSIGNED_BYTE,w)}else e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,p);return E}),D=e.getUniformLocation(a,"time");return{draw(c){o&&(e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,x),b.forEach((p,s)=>{e.activeTexture(e.TEXTURE0+s),e.bindTexture(e.TEXTURE_2D,p)})),e.enableVertexAttribArray(T),e.vertexAttribPointer(T,2,e.FLOAT,!1,0,0),e.uniform1f(D,c),e.drawArrays(e.TRIANGLES,0,3),o==null||o.drawImage(t,0,0)},dispose(){b.forEach(c=>e.deleteTexture(c)),e.deleteBuffer(x),e.deleteProgram(a)}}}function $(t){return I.has(t)||I.set(t,Object.assign(new Image,{src:t})),I.get(t)}function re({imageRef:t,name:i,shader:g,frame:n=j,frameShader:v=n===j?H:q,textures:e=K,particles:o,shared:d=!1,thumbnail:h=!1,enlarged:a=!1}){const x=F.useRef(null),T=F.useRef(null),b=F.useRef(null),D=d&&!a&&(globalThis.devicePixelRatio??1)<=1,c=h?R/3:D?224:R,p=c*O/R;return F.useEffect(()=>{const s=x.current,E=T.current,u=d?Q(E):E,y={artwork:t.current,framePattern:$(n)};for(const[r,l]of Object.entries(e))y[r]=typeof l=="string"?$(l):l;const w=Object.values(y).filter(r=>typeof r!="function"),P=matchMedia("(prefers-reduced-motion: reduce)");let A,X=!1,S=!1,_=0,L=0,m;function U(){cancelAnimationFrame(_),_=0,L=0,delete s.dataset.rendering}function z(r){if(_=requestAnimationFrame(z),h&&r+.5<L)return;L=Math.max(r,L)+V;const l=r*.001;m.draw(l),A==null||A(l),s.dataset.rendering||(s.dataset.rendering="true")}function f(){const r=w.every(l=>l.complete&&l.naturalWidth>0);if(P.matches||document.hidden||!X||S||!r){U();return}_||(m===void 0&&(m=Z(u,g,v,y,d?E:void 0)),m&&(o&&A===void 0&&(A=o(b.current)),_=requestAnimationFrame(z)))}function G(r){r.preventDefault(),S=!0,U(),m=void 0}function N(){S=!1,f()}const k=new IntersectionObserver(([r])=>{X=r.isIntersecting,f()});return k.observe(s),w.forEach(r=>r.addEventListener("load",f)),P.addEventListener("change",f),document.addEventListener("visibilitychange",f),u.addEventListener("webglcontextlost",G),u.addEventListener("webglcontextrestored",N),()=>{U(),k.disconnect(),w.forEach(r=>r.removeEventListener("load",f)),P.removeEventListener("change",f),document.removeEventListener("visibilitychange",f),u.removeEventListener("webglcontextlost",G),u.removeEventListener("webglcontextrestored",N),m==null||m.dispose()}},[n,v,t,o,c,g,d,e,h]),C.jsxs("span",{className:`card-motion ${i}-motion`,ref:x,"aria-hidden":"true",children:[C.jsx("canvas",{ref:T,width:c,height:p}),o&&C.jsx("canvas",{className:`${i}-particles`,ref:b,width:R,height:O})]})}export{re as C,te as g};
