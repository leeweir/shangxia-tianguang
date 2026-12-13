import{E as O,ac as fe,ad as A,ae as he,af as H,W as K,f as P,g as N,ag as Z,U as xe,ah as ye,ai as ge,R as ee,l as we,o as ne,z as be,aj as Me,x as ze,w as U,ak as Te,h as Ce,al as We,am as te,I as De,C as Se,an as ae,ao as oe,ap as Ne,Y as re,aq as ke,S as Ae,ar as Re,a3 as qe,V as Fe}from"./three-B_4pY1Ih.js";import{G as Pe,M as Ue}from"./gltf-_ov_HvRZ.js";const R=`// The three textures are authored with row 0 at the top.
uniform sampler2D uSky;
uniform float uTime;
const vec3 sun = vec3(.814,.232,.532);
const vec3 disk = vec3(.9197,.115,.3755);
vec3 air(vec3 ray) {
  float warm=pow(max(0.,dot(ray,disk)),4.);
  return mix(vec3(.704,.769,.776),vec3(1.06,.787,.51),warm);
}
vec3 fogColor(vec3 rgb, vec3 ray, float distanceToEye, float density) {
  return mix(rgb,air(ray),1.-exp(-max(0.,distanceToEye-4.)*density));
}
vec3 dome(vec3 d) {
  float u=fract(.6+(atan(d.z,d.x)-.495)/6.2831853);
  float v=.5-asin(clamp(d.y,-1.,1.))/3.14159265;
  vec3 c=texture2D(uSky,vec2(u,v)).rgb;
  vec3 base=mix(vec3(1.03,.952,.816),vec3(.307,.598,.87),smoothstep(.0,.395,d.y));
  c=mix(c,base,.49);
  float dotD=max(dot(d,disk),0.);
  c+=vec3(.43,.22,.096)*pow(dotD,112.)+vec3(.58,.45,.3)*pow(dotD,2650.);
  return mix(c,air(d),.22*(1.-smoothstep(.0,.15,d.y)));
}
vec3 grade(vec3 x) {
  x=max(x,vec3(0.));
  vec3 a=(x*(1.72*x+.13))/(x*(1.66*x+.72)+.21);
  return pow(clamp(a,0.,1.),vec3(.464));
}
`,_e=`uniform sampler2D uReflection,uWaves;
uniform mat4 uReflect;
varying vec3 vWorld;
void main(){
 vec3 v=vWorld-cameraPosition;
 float meters=length(v);
 vec3 D=v/meters;
 vec2 p=vWorld.xz;
 vec2 s=vec2(.017,.063)*uTime;
 vec2 broad=texture2D(uWaves,p*vec2(.021,.043)+s*.18).xy-.5;
 vec2 fine=texture2D(uWaves,p*vec2(.055,.103)-s*.32+broad*.033).xy-.5;
 vec2 crossrip=texture2D(uWaves,p.yx*vec2(.115,.192)+s*.43).yx-.5;
 vec2 rip=(broad*.77+fine*.52+crossrip*.32)*(.84+.28*sin(.267*p.y+.36*uTime+sin(p.x*.45)));
 vec4 clip=uReflect*vec4(vWorld,1.);
 vec2 coord=clip.xy/clip.w*.5+.5;
 vec2 shift=(rip*vec2(.011,.031)+vec2(.003,.006)*sin(p.y*.91+s.y*6.))*min(1.3,2./sqrt(max(.3,-D.y*meters*.15)));
 shift*=clamp(min(min(coord.x,1.-coord.x),min(coord.y,1.-coord.y))*13.,0.,1.);
 vec2 st=clamp(coord+shift,.002,.998);
 vec3 reflection=texture2D(uReflection,st).rgb;
 vec3 N=normalize(vec3(rip.x*.14,1.,rip.y*.21));
 float fres=pow(1.-clamp(dot(-D,N),0.,1.),3.4);
 vec3 depth=mix(vec3(.042,.163,.163),vec3(.16,.29,.299),smoothstep(0.,.42,N.z+.23));
 vec3 color=mix(depth,reflection,.21+.61*fres);
 float spec=max(dot(reflect(D,N),disk),.0);
 color+=vec3(1.,.723,.342)*(1.1*pow(spec,2700.)+.135*pow(spec,126.));
 color*=vec3(.86,.92,.96);
 color+=vec3(.013,.024,.018)*rip.y;
 gl_FragColor=vec4(fogColor(color,D,meters,.00087),1.);
}
`,Be=[{name:"羽 · 初级飞羽",p:[.32169,.13693,0,.32105,.12905,.01642,.31962,.11134,.02047,.31848,.09714,.00911,.31848,.09714,-.00911,.31962,.11134,-.02047,.32105,.12905,-.01642,.53116,.10099,0,.5311,.10024,.00156,.53096,.09856,.00195,.53086,.0972,87e-5,.53086,.0972,-87e-5,.53096,.09856,-.00195,.5311,.10024,-.00156,-.12451,-.03299,-.016,-.12524,-.02601,-.00389,-.12573,-.01202,-.00389,-.12549,-.00501,-.016,-.12476,-.01199,-.02811,-.12427,-.02598,-.02811,-.3249,-.03795,-.02398,-.32574,-.03198,-.0136,-.32684,-.02004,-.01362,-.3271,-.01405,-.02402,-.32626,-.02002,-.0344,-.32516,-.03196,-.03438,-.58946,-.06596,-.02899,-.5898,-.06398,-.02553,-.59034,-.06002,-.02554,-.59054,-.05804,-.02901,-.5902,-.06002,-.03247,-.58966,-.06398,-.03246,-.12451,-.03299,.016,-.12427,-.02598,.02811,-.12476,-.01199,.02811,-.12549,-.00501,.016,-.12573,-.01202,.00389,-.12524,-.02601,.00389,-.3249,-.03795,.02398,-.32516,-.03196,.03438,-.32626,-.02002,.0344,-.3271,-.01405,.02402,-.32684,-.02004,.01362,-.32574,-.03198,.0136,-.58946,-.06596,.02899,-.58966,-.06398,.03246,-.5902,-.06002,.03247,-.59054,-.05804,.02901,-.59034,-.06002,.02554,-.5898,-.06398,.02553],idx:[0,1,8,0,8,7,1,2,9,1,9,8,2,3,10,2,10,9,3,4,11,3,11,10,4,5,12,4,12,11,5,6,13,5,13,12,6,0,7,6,7,13,0,6,5,5,4,3,3,2,1,1,0,5,5,3,1,13,7,8,8,9,10,10,11,12,12,13,8,8,10,12,14,15,21,14,21,20,15,16,22,15,22,21,16,17,23,16,23,22,17,18,24,17,24,23,18,19,25,18,25,24,19,14,20,19,20,25,20,21,27,20,27,26,21,22,28,21,28,27,22,23,29,22,29,28,23,24,30,23,30,29,24,25,31,24,31,30,25,20,26,25,26,31,14,19,18,18,17,16,16,15,14,18,16,14,31,26,27,27,28,29,29,30,31,27,29,31,32,33,39,32,39,38,33,34,40,33,40,39,34,35,41,34,41,40,35,36,42,35,42,41,36,37,43,36,43,42,37,32,38,37,38,43,38,39,45,38,45,44,39,40,46,39,46,45,40,41,47,40,47,46,41,42,48,41,48,47,42,43,49,42,49,48,43,38,44,43,44,49,32,37,36,36,35,34,34,33,32,36,34,32,49,44,45,45,46,47,47,48,49,45,47,49],origin:[0,0,0],children:[]},{name:"羽 · 逆光",p:[-.28214,.06567,0,-.28288,.06134,.01352,-.28481,.05001,.02187,-.28719,.03599,.02187,-.28912,.02466,.01352,-.28986,.02033,0,-.28912,.02466,-.01352,-.28719,.03599,-.02187,-.28481,.05001,-.02187,-.28288,.06134,-.01352,-.13022,.07128,0,-.1319,.06111,.03174,-.13629,.03446,.05136,-.14171,.00154,.05136,-.1461,-.02511,.03174,-.14778,-.03528,0,-.1461,-.02511,-.03174,-.14171,.00154,-.05136,-.13629,.03446,-.05136,-.1319,.06111,-.03174,-.01867,.08577,0,-.01988,.06939,.05055,-.02304,.0265,.08179,-.02696,-.0265,.08179,-.03012,-.06939,.05055,-.03133,-.08577,0,-.03012,-.06939,-.05055,-.02696,-.0265,-.08179,-.02304,.0265,-.08179,-.01988,.06939,-.05055,.08964,.08157,0,.09258,.06599,.04879,.10025,.02521,.07894,.10975,-.02521,.07894,.11742,-.06599,.04879,.12036,-.08157,0,.11742,-.06599,-.04879,.10975,-.02521,-.07894,.10025,.02521,-.07894,.09258,.06599,-.04879,.1773,.07594,0,.18431,.07003,.02821,.20266,.05456,.04565,.22534,.03544,.04565,.24369,.01997,.02821,.2507,.01406,0,.24369,.01997,-.02821,.22534,.03544,-.04565,.20266,.05456,-.04565,.18431,.07003,-.02821,.16631,.12075,0,.17103,.11717,.01822,.18337,.10779,.02948,.19863,.09621,.02948,.21097,.08683,.01822,.21569,.08325,0,.21097,.08683,-.01822,.19863,.09621,-.02948,.18337,.10779,-.02948,.17103,.11717,-.01822,.26827,.17266,0,.26937,.16337,.0288,.27223,.13904,.0466,.27577,.10896,.0466,.27863,.08463,.0288,.27973,.07534,0,.27863,.08463,-.0288,.27577,.10896,-.0466,.27223,.13904,-.0466,.26937,.16337,-.0288,.34565,.14895,0,.34534,.14342,.01705,.34451,.12895,.02758,.34349,.11105,.02758,.34266,.09658,.01705,.34235,.09105,0,.34266,.09658,-.01705,.34349,.11105,-.02758,.34451,.12895,-.02758,.34534,.14342,-.01705],idx:[0,1,11,0,11,10,1,2,12,1,12,11,2,3,13,2,13,12,3,4,14,3,14,13,4,5,15,4,15,14,5,6,16,5,16,15,6,7,17,6,17,16,7,8,18,7,18,17,8,9,19,8,19,18,9,0,10,9,10,19,10,11,21,10,21,20,11,12,22,11,22,21,12,13,23,12,23,22,13,14,24,13,24,23,14,15,25,14,25,24,15,16,26,15,26,25,16,17,27,16,27,26,17,18,28,17,28,27,18,19,29,18,29,28,19,10,20,19,20,29,20,21,31,20,31,30,21,22,32,21,32,31,22,23,33,22,33,32,23,24,34,23,34,33,24,25,35,24,35,34,25,26,36,25,36,35,26,27,37,26,37,36,27,28,38,27,38,37,28,29,39,28,39,38,29,20,30,29,30,39,30,31,41,30,41,40,31,32,42,31,42,41,32,33,43,32,43,42,33,34,44,33,44,43,34,35,45,34,45,44,35,36,46,35,46,45,36,37,47,36,47,46,37,38,48,37,48,47,38,39,49,38,49,48,39,30,40,39,40,49,40,41,51,40,51,50,41,42,52,41,52,51,42,43,53,42,53,52,43,44,54,43,54,53,44,45,55,44,55,54,45,46,56,45,56,55,46,47,57,46,57,56,47,48,58,47,58,57,48,49,59,48,59,58,49,40,50,49,50,59,50,51,61,50,61,60,51,52,62,51,62,61,52,53,63,52,63,62,53,54,64,53,64,63,54,55,65,54,65,64,55,56,66,55,66,65,56,57,67,56,67,66,57,58,68,57,68,67,58,59,69,58,69,68,59,50,60,59,60,69,60,61,71,60,71,70,61,62,72,61,72,71,62,63,73,62,73,72,63,64,74,63,74,73,64,65,75,64,75,74,65,66,76,65,76,75,66,67,77,66,77,76,67,68,78,67,78,77,68,69,79,68,79,78,69,60,70,69,70,79,0,9,8,8,7,6,6,5,4,4,3,2,2,1,0,0,8,6,6,4,2,6,2,0,79,70,71,71,72,73,73,74,75,75,76,77,77,78,79,79,71,73,73,75,77,73,77,79],origin:[0,0,0],children:[]},{name:"翼 · 肩",p:[-.123,.019,0,.072,.006,0,.127,.024,-.326,-.082,.022,-.349,-.189,.02,-.188],idx:[4,0,1,1,2,3,1,3,4],origin:[0,0,0],children:[{name:"翼 · 腕",p:[-.083,0,0,.127,0,0,.078,0,-.168,-.052,0,-.316,-.151,0,-.358,-.174,0,-.27,-.2,0,-.314,-.184,0,-.211,-.237,0,-.264,-.189,0,-.126,-.209,0,-.167],idx:[10,0,1,1,2,3,3,4,5,5,6,7,7,8,9,10,1,3,5,7,9,10,3,5,5,9,10],origin:[0,.02,-.333],children:[]}]},{name:"翼 · 肩.001",p:[-.123,.019,0,.072,.006,0,.127,.024,.326,-.082,.022,.349,-.189,.02,.188],idx:[4,0,1,1,2,3,1,3,4],origin:[0,0,0],children:[{name:"翼 · 腕.001",p:[-.083,0,0,.127,0,0,.078,0,.168,-.052,0,.316,-.151,0,.358,-.174,0,.27,-.2,0,.314,-.184,0,.211,-.237,0,.264,-.189,0,.126,-.209,0,.167],idx:[10,0,1,1,2,3,3,4,5,5,6,7,7,8,9,10,1,3,5,7,9,10,3,5,5,9,10],origin:[0,.02,.333],children:[]}]}],Y=c=>({value:c}),Le=U;function je(c,r){const e=new O(new fe(387,48,26),new A({uniforms:r,side:he,depthWrite:!1,vertexShader:`varying vec3 dir;
       void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,fragmentShader:R+`varying vec3 dir;
       void main(){gl_FragColor=vec4(dome(normalize(dir)),1.);}`}));return e.frustumCulled=!1,e.renderOrder=3,c.add(e),e}function Oe(){const r=new Uint8Array(262144);for(let n=0;n<256;n++)for(let t=0;t<256;t++){let a=t*2*Math.PI/256,o=n*2*Math.PI/256,i=0,h=0;for(let s=1;s<=26;s++){const d=Math.round(Math.cos(s*7.11)*s),b=Math.round(Math.sin(s*4.21)*s),M=Math.cos(d*a+b*o+s*3.2)/s;i+=d*M,h+=b*M}const m=(n*256+t)*4;r[m]=Math.max(0,Math.min(255,128+i*18)),r[m+1]=Math.max(0,Math.min(255,128+h*18)),r[m+3]=255}const e=new ge(r,256,256);return e.wrapS=e.wrapT=ee,e.generateMipmaps=!0,e.minFilter=we,e.magFilter=ne,e.needsUpdate=!0,e}function Ge(c,r){const e=new H(2,2),n=new K,t=new P,a=new N,o=new A({uniforms:{...r,uReflection:Y(e.texture),uReflect:Y(t),uWaves:Y(Oe())},vertexShader:`varying vec3 vWorld;void main(){
      vWorld=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:R+_e}),i=new O(new Z(600,600),o);i.rotation.x=-Math.PI/2,i.renderOrder=1,c.add(i);function h(m,s){s.updateMatrixWorld(),s.getWorldDirection(a),n.position.copy(s.position),n.position.y*=-1,a.y*=-1,a.add(n.position),n.up.set(0,1,0).applyQuaternion(s.quaternion),n.up.y*=-1,n.lookAt(a),n.projectionMatrix.copy(s.projectionMatrix),n.updateMatrixWorld(),t.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i.visible=!1,r.uMirror.value=!0,m.setRenderTarget(e),m.render(c,n),m.setRenderTarget(null),r.uMirror.value=!1,i.visible=!0}return{reflect:h,resize:(m,s)=>e.setSize(m,s),plane:i}}function Ie(c){const r=[];function e(n){const t=new be;t.setAttribute("position",new Me(n.p,3)),t.setIndex(n.idx);const a=new O(t,new ze({color:n.name.includes("羽 · 逆光")?9602161:4933955,side:Le}));a.position.fromArray(n.origin);for(const o of n.children)a.add(e(o));return a}for(let n=0;n<4;n++){const t=new xe;for(const a of Be)t.add(e(a));c.add(t),r.push(t)}return n=>{r.forEach((t,a)=>{let o=n*.157-.81-a*.086;t.position.set(39*Math.sin(o),11.7+a%2*1.04+Math.sin(o*3+a)*.91,32*Math.cos(o)+8+a*1.1),t.rotation.y=Math.atan2(32*Math.sin(o),39*Math.cos(o)),t.rotation.x=.24,t.rotation.z=.05*Math.cos(o*3+a);const i=n*(12.4+a*.68)+a*1.36,h=1-.9*(.5+.5*Math.sin(1.825*n+a))**2;for(const m of t.children){if(!m.children.length)continue;const s=m.children[0],d=Math.sign(s.position.z);m.rotation.x=-d*(.218+.73*Math.sin(i)*h),s.rotation.x=-d*(-.37+.511*Math.sin(i-1.51)*h)}})}}function Ee(c,r){const e=[];for(const o of[-1,1]){e.push([o*4.89,4.67,6.24,1.08],[o*3.12,8.91,4.197,.88]);for(const i of[-1,1])e.push([o*2.03,4.378,3.661*i,1.17],[o*4.57,4.382,1.33*i,.95],[o*22.5,3.93,12.7+2.01*i,.77])}function n(o,i,h,m=ye){const s=new Te().copy(new Z);s.setAttribute("source",new Ce(new Float32Array(o.flat()),4)),s.instanceCount=o.length;const d=new O(s,new A({uniforms:r,vertexShader:i,fragmentShader:h,depthWrite:!1,transparent:!0,blending:m,side:U}));return d.material.forceSinglePass=!0,d.frustumCulled=!1,d.renderOrder=6,c.add(d),d}n(e,`
    attribute vec4 source;
    varying vec2 v;
    void main(){
      vec4 p=viewMatrix*vec4(source.xyz,1.);
      p.z+=source.w*.275;
      p.xy+=position.xy*source.w*(1.75+clamp(-p.z/45.,0.,1.2));
      v=2.*position.xy;gl_Position=projectionMatrix*p;
    }`,`
    varying vec2 v;
    void main(){
      float r=length(v);
      float a=.27*exp(-r*r*5.5)+.11*exp(-r*r*27.);
      gl_FragColor=vec4(1.,.478,.173,a);
    }`);const t=n([[1.055,2.53,.797,1],[-.581,2.38,.417,.77]],`
   attribute vec4 source;
   varying vec2 v;
   void main(){
     vec4 p=viewMatrix*vec4(source.xyz,1.);
     p.xy+=vec2(position.x*.253,uv.y*.369)*source.w;
     v=uv;gl_Position=projectionMatrix*p;
   }`,`
   uniform float uTime;
   varying vec2 v;
   void main(){
     float y=v.y,k=y*7.2-uTime*1.84;
     float x=(v.x-.5)+(.014+.077*y)*sin(1.21*k+sin(k*2.3)*.32)+.071*y*cos(2.6*k);
     float u=x/(.018+y*.19);
     float w=(x+.09*y*sin(1.4*k))/(.014+.08*y);
     float a=(exp(-u*u*1.5)+exp(-w*w))*(1.-smoothstep(.12,.94,y))*.107;
     gl_FragColor=vec4(.988,.926,.79,a*(.62+.28*sin(2.8*k+x*12.))*smoothstep(.0,.04,y));
   }`,We),a=n(Array.from({length:165},(o,i)=>[Math.sin(i*78.34)*4,1.64+1.41*(1+Math.sin(i*23.83)),Math.sin(i*1.79)*4.1,i]),`
   uniform float uTime;
   attribute vec4 source;
   varying vec2 v;
   varying float a;
   void main(){
    float phase=source.w+uTime*.39;
    vec4 p=viewMatrix*vec4(source.xyz+vec3(.28*sin(phase),.17*sin(phase*.77),.18*cos(phase)),1.);
    p.xy+=position.xy*.008;
    v=position.xy;a=(.18+.13*sin(phase*3.))*smoothstep(.0,.46,-p.z);
    gl_Position=projectionMatrix*p;
   }`,`
    varying vec2 v; varying float a;
    void main(){gl_FragColor=vec4(1.,.855,.55,a*max(0.,1.-4.*dot(v,v)));}
   `);return o=>{t.visible=a.visible=o.y<5.8&&Math.hypot(o.x,o.z)<9}}const ie=`uniform highp sampler2DShadow uCanopy;
uniform mat4 uCanopyMatrix;
float canopyLight(vec3 p) {
  vec3 q=(uCanopyMatrix*vec4(p,1.)).xyz*.5+.5;
  float edge=max(abs(q.x-.5),abs(q.y-.5));
  if(edge>.497) return 1.;
  q.z-=.00046;
  vec2 o=vec2(.00043,.00129);
  float t=texture(uCanopy,q+vec3(o*vec2(-.83,.22),0.));
  t+=texture(uCanopy,q+vec3(o*vec2(.63,.67),0.));
  t+=texture(uCanopy,q+vec3(o*vec2(.13,-.79),0.));
  return mix(t/3.,1.,smoothstep(.425,.497,edge));
}
`,Ve=`varying vec3 vWorld, vNorm, vData;
varying vec2 vUv, vTone;
void main() {
  vec3 w=(instanceMatrix*vec4(position,1.)).xyz;
  mat3 m=mat3(instanceMatrix);
  // Correct the normal for the nonuniform spread and height of each tree.
  vNorm=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
  vData=color;
  vTone=instanceColor.rg;
  vUv=uv;
  float breeze=sin(uTime*.81+dot(w.xz,vec2(.36,.26))+w.y*.41);
  float amp=color.r*min(.055,.022*instanceColor.b);
  w.xz+=amp*(breeze+.32*sin(1.8*uTime+dot(w.xz,vec2(1.2,.83))))*vec2(1.,.56);
  vWorld=w;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}
`,Ye=`uniform sampler2D uSprays,uAtlas;
uniform bool uMirror;
varying vec3 vWorld, vNorm, vData;
varying vec2 vUv, vTone;
void main(){
  vec3 ray=vWorld-cameraPosition;
  float dist=length(ray);
  ray/=dist;
  vec3 n=normalize(vNorm);
  float a=1.;
  vec3 rgb;
  if(vData.r>.5) {
    vec4 sprig=texture2D(uSprays,vUv);
    if(sprig.a<.195 || (uMirror && sprig.a<.38)) discard;
    a=smoothstep(.195,.53,sprig.a);
    float light=canopyLight(vWorld);
    float facing=dot(n,sun);
    float outer=clamp(vData.b*.74+n.y*.23+.17,0.,1.);
    float rim=pow(max(dot(ray,sun),0.),5.);
    float through=light*(.21+.73*max(facing,0.)+.21*abs(facing)+.32*rim);
    vec3 cool=mix(vec3(.20,.25,.32),vec3(.56,.69,.75),outer);
    vec3 bright=vec3(.875,.675,.34)*through;
    vec3 tone=mix(vec3(.71,.90,1.23),vec3(1.16,1.04,.76),vTone.x);
    rgb=sprig.rgb*(cool+bright)*tone*(.66+.42*vData.g)*(.83+.275*vTone.y);
    rgb=mix(rgb,vec3(dot(rgb,vec3(.24,.58,.18))),.105);
  } else {
    vec2 st=vec2((abs(n.z)>abs(n.x)?vWorld.x:vWorld.z)*.86,vWorld.y*.46);
    vec3 bark=textureGrad(uAtlas,(vec2(1.,1.)+.004+.992*fract(st))*.25,dFdx(st)*.248,dFdy(st)*.248).rgb;
    float nl=max(dot(n,sun),0.)*canopyLight(vWorld);
    rgb=grade(bark*(vec3(.16,.18,.21)+vec3(1.16,.70,.34)*nl));
  }
  rgb*=.62+.38*smoothstep(.0,3.,vWorld.y);
  gl_FragColor=vec4(fogColor(rgb,ray,dist,.00347+.00085*smoothstep(90.,154.,dist)),a);
}
`;function He(c,r,e){const n=Math.abs(c),t=Math.hypot(Math.max(n-32,0),Math.max(-r-6,0),Math.max(r-15,0));return t<6&&e>1.48||n<13&&r>-12.5&&r<5&&e>.65||n>27&&n<34&&r>-4&&r<15&&e>.51?0:t<15&&e>.51||t<32&&e>2?1:t<47||e>2.4?2:3}function Je(c,r,e,n,t,a){const o=new te,i=new Map;function h(z,p){const[T,,x]=z,u=[16,29,48,62][p],f=[p,Math.floor(T/u),Math.floor((x+6)/u)].join("/");i.has(f)||i.set(f,{tier:p,items:[]}),i.get(f).items.push(z)}for(const z of n){const[p,T,x,,,u,f]=z;h(z,He(p,x,u));const D=Math.hypot(p,x-6);if(D>80&&D<91&&T<0&&u>.46){const g=(79.9+1.05*Math.sin(f*5))/D,k=.48+.21*Math.cos(2*f);h([p*g,-.22,6+(x-6)*g,k,k*.86,.28+.101*Math.sin(f),f+2],3)}}const m={uniforms:e,vertexShader:R+Ve,vertexColors:!0,side:U},s=new A({...m,alphaToCoverage:!0,fragmentShader:R+ie+Ye}),d=new P;t.updateMatrixWorld();for(const{tier:z,items:p}of i.values()){const T=t.getObjectByName("tree"+z),x=new De(T.geometry,s,p.length);for(const[u,[f,D,g,k,l,B,I]]of p.entries())d.makeRotationY(I).scale(new N(k,B,l)).setPosition(f,D,g),x.setMatrixAt(u,d.multiply(T.matrixWorld)),x.setColorAt(u,new Se(.5+.5*Math.sin(1.27*f+g),.5+.5*Math.sin(.64*g-2.18*f),B));x.computeBoundingSphere(),x.boundingSphere.radius+=.4,x.renderOrder=2,o.add(x)}const b=3*Math.min(Math.floor(r.capabilities.maxTextureSize/3),a?512:1024),M=new ae(b,b/3,oe);M.compareFunction=Ne,M.minFilter=M.magFilter=ne;const G=new H(b,b/3,{depthTexture:M}),W=new re(-72,72,24,-24,.1,280),_=new N(0,8,-14);W.position.copy(_).addScaledVector(new N(.814,.232,.532),140),W.lookAt(_),W.updateMatrixWorld(),o.overrideMaterial=new A({...m,fragmentShader:`
      uniform sampler2D uSprays;
      varying vec2 vUv;
      varying vec3 vData;
      void main() {
        if(vData.r>.5 && texture2D(uSprays,vUv).a<.41) discard;
        gl_FragColor=vec4(1.);
      }`}),r.setRenderTarget(G),r.render(o,W),r.setRenderTarget(null),o.overrideMaterial.dispose(),o.overrideMaterial=null,e.uCanopy={value:M},e.uCanopyMatrix={value:new P().multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse)},c.add(...o.children.slice())}const Qe=`attribute vec4 _surface;
varying vec3 vWorld,vNormal,vBase;
varying vec2 vUv;
varying float vMat,vAO;
void main(){
 vec3 w=(modelMatrix*vec4(position,1.)).xyz;
 float type=_surface.z;
 if(type>.5){
    float p=dot(w.xz,vec2(.41,.26));
    if(type<1.5){
      float a=.011*clamp(w.y,0.,8.);
      w.x+=a*(sin(uTime*1.32+p+w.y*.72)+.41*sin(uTime*2.4+p));
      w.z+=a*.62*cos(p+uTime*1.21+w.y*.52);
    }else{
      w.y+=.013*sin(uTime*1.3+p*2.);
      w.x+=.019*w.y*sin(uTime*1.43+p);
    }
 }
 vAO=_surface.y/255.;
 vMat=_surface.x;
 vBase=color;
 vNormal=normalize(mat3(modelMatrix)*normal);
 vUv=uv;
 vWorld=w;
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}
`,Xe=`uniform sampler2D uAtlas,uDepth,uContact;
uniform mat4 uSunMatrix;
uniform vec2 uTexel;
uniform bool uMirror;
varying vec3 vWorld,vNormal,vBase;
varying vec2 vUv;
varying float vMat,vAO;
vec3 tile(float n,vec2 pos){
  vec2 cell=vec2(mod(n,4.),floor(n*.25));
  return textureGrad(uAtlas,(cell+.004+.992*fract(pos))*.25,dFdx(pos)*.248,dFdy(pos)*.248).rgb;
}
vec2 planar(vec3 n, vec3 p){
  vec3 a=abs(n);
  if(a.y>=a.x && a.y>=a.z)return p.xz;
  return vec2(a.x>=a.z?p.z:p.x,p.y);
}
float shadow(vec3 pos,vec3 N,float lambert){
  vec4 clip=uSunMatrix*vec4(pos+N*(.005+.013*(1.-lambert)),1.);
  vec3 q=clip.xyz*.5+.5;
  // The far shore extends behind the depth camera. Avoid a hard black
  // wedge where a projected depth past the far plane meets the map edge.
  vec3 bounds=abs(q-.5);
  float edge=max(max(bounds.x,bounds.y),bounds.z);
  if(edge>.499)return 1.;
  float depth=q.z-.000064;
  vec2 o=uTexel*.65;
  vec2 a=vec2(.83,.56)*o;
  vec2 b=vec2(-.56,.83)*o;
  float s=step(depth,texture2D(uDepth,q.xy+a).x);
  s+=step(depth,texture2D(uDepth,q.xy-a).x);
  s+=step(depth,texture2D(uDepth,q.xy+b).x);
  s+=step(depth,texture2D(uDepth,q.xy-b).x);
  return mix(s*.25,1.,smoothstep(.47,.499,edge));
}
void main(){
 vec3 w=vWorld;
 if(uMirror && w.y<0.)discard;
 vec3 P=w-cameraPosition;
 float dist=length(P);
 vec3 ray=P/dist;
 vec3 N=normalize(vNormal);
 if(dot(ray,N)>0.)N=-N;
 vec3 base=vBase;
 int m=int(vMat+.5);
 if(m>=59&&m<=62){
   gl_FragColor=vec4(fogColor(pow(base,.48*vec3(1.))*.92,ray,dist,.0055),1.);
   return;
 }
 float ao=.31+.69*vAO;
 vec2 sp=planar(N,w);
 float polish=.11, rough=.55, metal=0.;
 bool petals=m==65||(m>=38&&m<=41)||m==53;
 bool leaf=(m>=33&&m<=37)||m==43||(m>=49&&m<=57&&!petals);
 float map=-1.;
 if(m==13)map=8.;
 if(m==16)map=9.;
 if(m==26)map=10.;
 if(m==27)map=11.;
 if(m==31)map=12.;
 if(m==29)map=13.;
 if(m==48)map=14.;
 if(m==45)map=15.;
 if(map>=0.){
   base=tile(map,vUv);
   if(m==13||m==16||m==26||m==27)base*=1.32;
 }else if(m==0||m==1||m==5){
   vec3 stone=tile(0.,sp*.433);
   base=m==0?stone*.79:base*(.78+.48*stone.r);
   rough=.71;
 }else if(m==2){
   base*=.53+1.64*tile(1.,sp*.73).r;
   polish=.25;rough=.31;
 }else if(m==3){
   vec3 timber=tile(2.,sp*.61);
   base=base*(.47+1.76*timber.r);
   rough=.67;
 }else if(m==58||m==63){
   base=tile(m==58?6.:5.,sp*(m==58?.114:.64))*(m==58?.46:.62);
   rough=.9;polish=.0;
 }else if(m==7||m==14){
   metal=.82;polish=.79;rough=.28;
 }else if(m==25||m==4||m==6||m==8||m==9||m==44||m==10){
   vec3 timber=tile(m==25?4.:m==9?7.:3.,sp*vec2(1.5,.71));
   base*=m==25?.68+1.38*timber.r:.83+.58*timber.r;
   polish=m==25?.36:.18;
   rough=m==25?.24:.39;
 }else if(m==65){
   float t=1.-vUv.y;
   float u=vUv.x+.006*sin(t*16.+vUv.x*12.);
   float veins=.08*sin(u*190.+sin(84.*u)+t*5.)+.074*sin(453.*u+.7*sin(t*23.));
   base=mix(vec3(1.,.851,.636),vec3(1.,.87,.83),t);
   base=mix(base,vec3(.84,.017,.126),pow(t,1.42)*(.74+veins+.14*cos(38.*u)));
   base=mix(base,vec3(.621,.026,.08),.55*pow(t,8.));
 }else if(petals){
   float t=clamp(1.-vUv.y,0.,1.);
   base=mix(mix(base,vec3(1.,.88,.72),.56),mix(base,vec3(.85,.06,.195),.72),pow(t,1.85));
   // The bases overlap inside the corolla. The thin tips catch transmitted light.
   base*=mix(vec3(.64,.42,.34),vec3(1.06,1.,1.),smoothstep(.04,.79,t));
   base*=1.+.041*sin(vUv.x*89.+t*2.)*(1.-smoothstep(.013,.055,fwidth(vUv.x)));
   polish=.052;
 }else if(leaf){
   base*=vec3(.95,1.19,.98);
   polish=.075;
   if(m>=49&&m<=57){
     // The close-up pad already has raised, modelled veins and no UVs.
     vec2 q=vUv*2.-1.;
     float r=length(q);
     if(r<1.02){
       float px=max(length(dFdx(q)),length(dFdy(q)));
       float phase=atan(q.y,q.x+.00001)*3.81972;
       float d=abs(fract(phase+.5)-.5)*.2618*r;
       float vein=1.-smoothstep(.002,.007+.43*px,d);
       vein*=1.-smoothstep(.013,.085,px);
       vein*=1.-smoothstep(.75,.97,r);
       base*=mix(vec3(.61,.76,.83),vec3(1.24,1.14,.9),smoothstep(.0,1.,r));
       base+=vec3(.073,.085,.025)*vein;
     }
     base*=N.y<.0?vec3(1.41,1.29,1.06):vec3(.94,1.02,1.19);
     polish=.124;
     rough=.41;
   }
 }
 if(m==31||m==32||m==46||m==47){rough=.18;polish=.67;}
 float floorAO=1.;
 if(N.y>.73&&m!=45&&m!=12){
   vec2 st=vec2(-1.);vec2 layer=vec2(0.);
   if(abs(w.y-2.28)<.015 && abs(w.x)<1.38 && abs(w.z-.426)<.65){
     st=(w.xz-vec2(0.,.426))/vec2(2.72,1.24);layer.x=1.;
   }else if(abs(w.y-1.42)<.04)st=w.xz/vec2(21.,14.6);
   else if(abs(w.y-1.28)<.035){st=(w.xz-vec2(0.,8.1))/vec2(64.,20.);layer=vec2(1.);}
   else if(abs(w.y-6.015)<.03||abs(w.y-6.285)<.04){st=w.xz/vec2(20.6,14.6);layer.y=1.;}
   if(max(abs(st.x),abs(st.y))<.5){
     floorAO=texture2D(uContact,(st+.5+layer)*.5).r;
     floorAO=.19+.81*pow(floorAO,1.55);
     ao=mix(ao,1.,.8);
   }
 }
 float nl=max(0.,dot(N,sun));
 float shade=nl>.0?shadow(w,N,nl):0.;
 if((leaf||petals)&&nl==0.) shade=shadow(w,-N,max(0.,-dot(N,sun)))*.58;
 if(m==58||m==63||m==0||m==43||(m>=33&&m<=37)) shade*=.35+.65*canopyLight(w);
 float spec=pow(max(0.,dot(N,normalize(sun-ray))),mix(185.,8.,rough));
 float facing=clamp(dot(-ray,N),0.,1.);
 vec3 R=reflect(ray,N);
 float ed=pow(1.-facing,4.);
 float under=(1.-smoothstep(9.8,10.5,abs(w.x)))*(1.-smoothstep(6.9,7.45,abs(w.z)))*(1.-smoothstep(5.42,5.55,w.y));
 float room=under*(1.-smoothstep(4.9,5.95,abs(w.x)))*(1.-smoothstep(2.72,3.7,abs(w.z)));
 float upper=(1.-smoothstep(5.,7.,abs(w.x)))*(1.-smoothstep(3.9,5.9,abs(w.z)))*smoothstep(6.3,7.,w.y)*(1.-smoothstep(9.6,9.9,w.y));
 vec3 light=mix(vec3(.31,.226,.155),vec3(.42,.57,.71),N.y*.5+.5);
 light*=1.-under*.53-upper*.32;
 light+=vec3(.109,.048,.011)*room;
 float lumin=nl*shade;
 if(leaf||petals) lumin=.16+.67*abs(dot(N,sun))*shade;
 vec3 sunColor=vec3(2.35,1.44,.777);
 vec3 radiance=base*(light*ao+sunColor*lumin*(.66+.34*ao));
 vec3 aw=abs(w);
 vec3 lamp=vec3(4.89,4.67,6.24);
 if(abs(w.x)>15.)lamp=vec3(22.5,3.93,abs(w.z-12.7)<2.?10.69:14.71);
 else if(w.y>6.)lamp=vec3(3.12,8.91,4.197);
 else if(room>.05)lamp=abs(w.x)>3.54?vec3(4.57,4.382,1.33):vec3(2.03,4.377,3.661);
 vec3 L=lamp-aw;
 float glow=1.26/(.53+dot(L,L));
 radiance+=base*vec3(1.,.43,.131)*glow;
 vec3 sheen=mix(vec3(1.),base,metal);
 radiance+=sunColor*sheen*spec*shade*polish*.85;
 float window=(.029+.086*max(R.y,0.)+.38*ed)*polish;
 if(room>.04 && polish>.1){
   float edge=smoothstep(.48,.88,abs(R.z));
   float slit=pow(max(0.,cos(atan(R.z,R.x)*14.)),8.);
   float sheenBand=exp(-6.*pow(abs(R.y-.17),2.));
   radiance+=room*polish*vec3(1.,.843,.57)*(.04+.45*edge)*(.24+.93*slit)*sheenBand;
 }
 window*=mix(1.,.48+.33*abs(R.z),under);
 radiance+=sheen*window*ao;
 if(room>.05){
   vec3 source=normalize(vec3(2.3,4.5,3.7)-w);
   float shine=pow(max(0.,dot(N,normalize(source-ray))),mix(123.,11.,rough));
   radiance+=room*vec3(1.,.64,.34)*(.64*polish*shine+.18*base*max(0.,dot(N,source)));
 }
 radiance*=floorAO;
 if(m==15)radiance=vec3(3.2,.548,.126)*(.7+.49*facing);
 if(m==28)radiance+=vec3(.36,.218,.085);
 if(petals)radiance+=base*.19;
 if(m==66)radiance=vec3(.69,.21,.253)*(.39+1.6*ed)+2.8*pow(max(dot(R,sun),0.),9.);
 if(m==7||m==14)radiance+=base*.28;
 if(m==58)radiance*=.45;
 if(w.y<.5)radiance*=.57+.43*smoothstep(-.03,.52,w.y);
 float density=m==58||m==63||m==0||leaf?.0031:.00109;
 if(leaf)radiance*=m<=43?vec3(.78,.79,.67):vec3(.64);
 vec3 rgb=fogColor(grade(radiance*.90),ray,dist,density);
 gl_FragColor=vec4(rgb,1.);
}
`,C=c=>({value:c}),F=matchMedia("(pointer:coarse)").matches||innerWidth<780;async function $e(c,r){const e=await fetch("./world/"+c);if(!e.ok)throw Error(c+" "+e.status);const n=await e.arrayBuffer();return r(n.byteLength),n}async function e0(c,r){const e=new ke({canvas:c,antialias:!0,alpha:!1,powerPreference:"high-performance"}),n=e.getContext(),t=new te,a=new K(36,1,.041,490);e.setClearColor(12505808);const o=new Pe().setMeshoptDecoder(Ue);let i=0;const h=v=>{i+=v,r(Math.min(.91,i/142e5))},m=v=>$e(v,h);async function s(v){const y=await m(v+".webp"),q=await createImageBitmap(new Blob([y],{type:"image/webp"})),w=new qe(q);return w.flipY=!1,w.needsUpdate=!0,w}const[d,b,M,G,W,_,...z]=await Promise.all([s("surfaces"),s("dawn"),s("sprays"),s("contact"),m("forest.json").then(v=>JSON.parse(new TextDecoder().decode(v))),...["grove.glb","palace.glb","banks.glb?v=willow2","lotus.glb?v=veins1","study.glb"].map(async v=>(await o.parseAsync(await m(v),"")).scene)]);d.colorSpace=Ae,d.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy()),b.wrapS=ee;const p=Math.min(e.capabilities.maxTextureSize,F?2048:4096),T=new ae(p,p/2,oe),x=new H(p,p/2,{depthTexture:T}),u=new re(-34,34,17,-17,.5,126),f=new N(0,5,5);u.position.copy(f).addScaledVector(new N(.814,.232,.532),62),u.lookAt(f),u.updateMatrixWorld();const D=new P().multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),g={uTime:C(0),uMirror:C(!1),uSky:C(b),uAtlas:C(d),uSprays:C(M),uContact:C(G),uDepth:C(T),uSunMatrix:C(D),uTexel:C(new Fe(1/p,2/p))},k=new A({uniforms:g,vertexShader:R+Qe,fragmentShader:R+ie+Xe,side:U,vertexColors:!0}),l={};for(const v of z)v.traverse(y=>{if(y.isMesh){if(!y.geometry.getAttribute("_surface"))throw Error("Missing material data");y.material.dispose(),y.material=k,l[y.name.replace(/_\d+$/,"")]=y}}),t.add(v);const B=new Re({side:U});function I(){t.overrideMaterial=B,e.setRenderTarget(x),e.render(t,u),e.setRenderTarget(null),t.overrideMaterial=null}I(),Je(t,e,g,W,_,F),je(t,g);const J=Ge(t,g),se=Ie(t),ce=Ee(t,g),le=matchMedia("(prefers-reduced-motion: reduce)");let L=1,E=!0;function V(){let v=c.clientWidth||innerWidth,y=c.clientHeight||innerHeight;const w=Math.min(devicePixelRatio,Math.sqrt((F?112e4:285e4)/(v*y)),F?2:1.65)*L;let S=Math.max(2,Math.round(v*w)),j=Math.max(2,Math.round(y*w));e.setSize(S,j,!1),a.aspect=v/y,a.updateProjectionMatrix(),J.resize(Math.ceil(S*.57),Math.ceil(j*.57)),E=!0}V();const Q=new P,ve=new N(-2.4,1,26.6);let X=-100,$=0;function me(v,y=!1){const q=le.matches?0:v;g.uTime.value=q,se(q+4.8);const w=a.position,S=Math.hypot(w.x,w.z),j=S<5.6&&w.y<5.2;l.study.visible=S<38,l.furniture.visible=S<43,l.upper.visible=S<55,l.roof.visible=!j,ce(w),l.lotus.visible=w.distanceToSquared(ve)<2304,l.bloom&&(l.bloom.visible=l.lotus.visible),a.updateMatrixWorld();const pe=!a.matrixWorld.equals(Q)||$!==a.fov;if(y||E||pe||v-X>(F?.42:.18)){const ue=[l.furniture.visible,l.study.visible,l.upper.visible,l.roof.visible];l.furniture.visible=l.study.visible=l.upper.visible=!1,l.roof.visible=!0,J.reflect(e,a),[l.furniture.visible,l.study.visible,l.upper.visible,l.roof.visible]=ue,X=v,E=!1}e.render(t,a),Q.copy(a.matrixWorld),$=a.fov}if(r(.955),await e.compileAsync(t,a),n.isContextLost())throw Error("WebGL context lost");function de(v){v!==L&&(L=v,V())}return{draw:me,camera:a,resize:V,setScale:de,stats:()=>({...e.info.render,width:c.width,height:c.height,scale:L})}}export{e0 as createView};
