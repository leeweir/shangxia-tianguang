import{E as D,ac as m0,ad as T,ae as p0,af as V,ag as O,h as B,w as P,ah as H,W as Y,f as U,g as k,U as d0,ai as u0,aj as f0,R as J,l as x0,o as h0,z as y0,ak as w0,x as g0,al as b0,am as M0,an as z0,S as C0,ao as D0,ap as T0,Y as W0,aq as S0,a3 as A0,V as N0}from"./three-BG9HZaMT.js";import{G as k0,M as P0}from"./gltf-DrrPm1Bx.js";const M=`// The three textures are authored with row 0 at the top.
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
`,R0=`uniform sampler2D uReflection,uWaves;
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
`,_0=[{name:"羽 · 初级飞羽",p:[.32169,.13693,0,.32105,.12905,.01642,.31962,.11134,.02047,.31848,.09714,.00911,.31848,.09714,-.00911,.31962,.11134,-.02047,.32105,.12905,-.01642,.53116,.10099,0,.5311,.10024,.00156,.53096,.09856,.00195,.53086,.0972,87e-5,.53086,.0972,-87e-5,.53096,.09856,-.00195,.5311,.10024,-.00156,-.12451,-.03299,-.016,-.12524,-.02601,-.00389,-.12573,-.01202,-.00389,-.12549,-.00501,-.016,-.12476,-.01199,-.02811,-.12427,-.02598,-.02811,-.3249,-.03795,-.02398,-.32574,-.03198,-.0136,-.32684,-.02004,-.01362,-.3271,-.01405,-.02402,-.32626,-.02002,-.0344,-.32516,-.03196,-.03438,-.58946,-.06596,-.02899,-.5898,-.06398,-.02553,-.59034,-.06002,-.02554,-.59054,-.05804,-.02901,-.5902,-.06002,-.03247,-.58966,-.06398,-.03246,-.12451,-.03299,.016,-.12427,-.02598,.02811,-.12476,-.01199,.02811,-.12549,-.00501,.016,-.12573,-.01202,.00389,-.12524,-.02601,.00389,-.3249,-.03795,.02398,-.32516,-.03196,.03438,-.32626,-.02002,.0344,-.3271,-.01405,.02402,-.32684,-.02004,.01362,-.32574,-.03198,.0136,-.58946,-.06596,.02899,-.58966,-.06398,.03246,-.5902,-.06002,.03247,-.59054,-.05804,.02901,-.59034,-.06002,.02554,-.5898,-.06398,.02553],idx:[0,1,8,0,8,7,1,2,9,1,9,8,2,3,10,2,10,9,3,4,11,3,11,10,4,5,12,4,12,11,5,6,13,5,13,12,6,0,7,6,7,13,0,6,5,5,4,3,3,2,1,1,0,5,5,3,1,13,7,8,8,9,10,10,11,12,12,13,8,8,10,12,14,15,21,14,21,20,15,16,22,15,22,21,16,17,23,16,23,22,17,18,24,17,24,23,18,19,25,18,25,24,19,14,20,19,20,25,20,21,27,20,27,26,21,22,28,21,28,27,22,23,29,22,29,28,23,24,30,23,30,29,24,25,31,24,31,30,25,20,26,25,26,31,14,19,18,18,17,16,16,15,14,18,16,14,31,26,27,27,28,29,29,30,31,27,29,31,32,33,39,32,39,38,33,34,40,33,40,39,34,35,41,34,41,40,35,36,42,35,42,41,36,37,43,36,43,42,37,32,38,37,38,43,38,39,45,38,45,44,39,40,46,39,46,45,40,41,47,40,47,46,41,42,48,41,48,47,42,43,49,42,49,48,43,38,44,43,44,49,32,37,36,36,35,34,34,33,32,36,34,32,49,44,45,45,46,47,47,48,49,45,47,49],origin:[0,0,0],children:[]},{name:"羽 · 逆光",p:[-.28214,.06567,0,-.28288,.06134,.01352,-.28481,.05001,.02187,-.28719,.03599,.02187,-.28912,.02466,.01352,-.28986,.02033,0,-.28912,.02466,-.01352,-.28719,.03599,-.02187,-.28481,.05001,-.02187,-.28288,.06134,-.01352,-.13022,.07128,0,-.1319,.06111,.03174,-.13629,.03446,.05136,-.14171,.00154,.05136,-.1461,-.02511,.03174,-.14778,-.03528,0,-.1461,-.02511,-.03174,-.14171,.00154,-.05136,-.13629,.03446,-.05136,-.1319,.06111,-.03174,-.01867,.08577,0,-.01988,.06939,.05055,-.02304,.0265,.08179,-.02696,-.0265,.08179,-.03012,-.06939,.05055,-.03133,-.08577,0,-.03012,-.06939,-.05055,-.02696,-.0265,-.08179,-.02304,.0265,-.08179,-.01988,.06939,-.05055,.08964,.08157,0,.09258,.06599,.04879,.10025,.02521,.07894,.10975,-.02521,.07894,.11742,-.06599,.04879,.12036,-.08157,0,.11742,-.06599,-.04879,.10975,-.02521,-.07894,.10025,.02521,-.07894,.09258,.06599,-.04879,.1773,.07594,0,.18431,.07003,.02821,.20266,.05456,.04565,.22534,.03544,.04565,.24369,.01997,.02821,.2507,.01406,0,.24369,.01997,-.02821,.22534,.03544,-.04565,.20266,.05456,-.04565,.18431,.07003,-.02821,.16631,.12075,0,.17103,.11717,.01822,.18337,.10779,.02948,.19863,.09621,.02948,.21097,.08683,.01822,.21569,.08325,0,.21097,.08683,-.01822,.19863,.09621,-.02948,.18337,.10779,-.02948,.17103,.11717,-.01822,.26827,.17266,0,.26937,.16337,.0288,.27223,.13904,.0466,.27577,.10896,.0466,.27863,.08463,.0288,.27973,.07534,0,.27863,.08463,-.0288,.27577,.10896,-.0466,.27223,.13904,-.0466,.26937,.16337,-.0288,.34565,.14895,0,.34534,.14342,.01705,.34451,.12895,.02758,.34349,.11105,.02758,.34266,.09658,.01705,.34235,.09105,0,.34266,.09658,-.01705,.34349,.11105,-.02758,.34451,.12895,-.02758,.34534,.14342,-.01705],idx:[0,1,11,0,11,10,1,2,12,1,12,11,2,3,13,2,13,12,3,4,14,3,14,13,4,5,15,4,15,14,5,6,16,5,16,15,6,7,17,6,17,16,7,8,18,7,18,17,8,9,19,8,19,18,9,0,10,9,10,19,10,11,21,10,21,20,11,12,22,11,22,21,12,13,23,12,23,22,13,14,24,13,24,23,14,15,25,14,25,24,15,16,26,15,26,25,16,17,27,16,27,26,17,18,28,17,28,27,18,19,29,18,29,28,19,10,20,19,20,29,20,21,31,20,31,30,21,22,32,21,32,31,22,23,33,22,33,32,23,24,34,23,34,33,24,25,35,24,35,34,25,26,36,25,36,35,26,27,37,26,37,36,27,28,38,27,38,37,28,29,39,28,39,38,29,20,30,29,30,39,30,31,41,30,41,40,31,32,42,31,42,41,32,33,43,32,43,42,33,34,44,33,44,43,34,35,45,34,45,44,35,36,46,35,46,45,36,37,47,36,47,46,37,38,48,37,48,47,38,39,49,38,49,48,39,30,40,39,40,49,40,41,51,40,51,50,41,42,52,41,52,51,42,43,53,42,53,52,43,44,54,43,54,53,44,45,55,44,55,54,45,46,56,45,56,55,46,47,57,46,57,56,47,48,58,47,58,57,48,49,59,48,59,58,49,40,50,49,50,59,50,51,61,50,61,60,51,52,62,51,62,61,52,53,63,52,63,62,53,54,64,53,64,63,54,55,65,54,65,64,55,56,66,55,66,65,56,57,67,56,67,66,57,58,68,57,68,67,58,59,69,58,69,68,59,50,60,59,60,69,60,61,71,60,71,70,61,62,72,61,72,71,62,63,73,62,73,72,63,64,74,63,74,73,64,65,75,64,75,74,65,66,76,65,76,75,66,67,77,66,77,76,67,68,78,67,78,77,68,69,79,68,79,78,69,60,70,69,70,79,0,9,8,8,7,6,6,5,4,4,3,2,2,1,0,0,8,6,6,4,2,6,2,0,79,70,71,71,72,73,73,74,75,75,76,77,77,78,79,79,71,73,73,75,77,73,77,79],origin:[0,0,0],children:[]},{name:"翼 · 肩",p:[-.123,.019,0,.072,.006,0,.127,.024,-.326,-.082,.022,-.349,-.189,.02,-.188],idx:[4,0,1,1,2,3,1,3,4],origin:[0,0,0],children:[{name:"翼 · 腕",p:[-.083,0,0,.127,0,0,.078,0,-.168,-.052,0,-.316,-.151,0,-.358,-.174,0,-.27,-.2,0,-.314,-.184,0,-.211,-.237,0,-.264,-.189,0,-.126,-.209,0,-.167],idx:[10,0,1,1,2,3,3,4,5,5,6,7,7,8,9,10,1,3,5,7,9,10,3,5,5,9,10],origin:[0,.02,-.333],children:[]}]},{name:"翼 · 肩.001",p:[-.123,.019,0,.072,.006,0,.127,.024,.326,-.082,.022,.349,-.189,.02,.188],idx:[4,0,1,1,2,3,1,3,4],origin:[0,0,0],children:[{name:"翼 · 腕.001",p:[-.083,0,0,.127,0,0,.078,0,.168,-.052,0,.316,-.151,0,.358,-.174,0,.27,-.2,0,.314,-.184,0,.211,-.237,0,.264,-.189,0,.126,-.209,0,.167],idx:[10,0,1,1,2,3,3,4,5,5,6,7,7,8,9,10,1,3,5,7,9,10,3,5,5,9,10],origin:[0,.02,.333],children:[]}]}],F=s=>({value:s}),Q=P;function F0(s,l,a){const e=new D(new m0(387,48,26),new T({uniforms:l,side:p0,depthWrite:!1,vertexShader:`varying vec3 dir;
       void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,fragmentShader:M+`varying vec3 dir;
       void main(){gl_FragColor=vec4(dome(normalize(dir)),1.);}`}));e.frustumCulled=!1,e.renderOrder=3,s.add(e);const t=new V().copy(new O),n=[],o=[];for(const[u,v,i,p,h,w,W]of a)n.push(u,v,i),o.push((p*.62+h*.38)*5.7,w*5.7,Math.floor(W*2.899)%3,W);t.setAttribute("root",new B(new Float32Array(n),3)),t.setAttribute("tree",new B(new Float32Array(o),4)),t.instanceCount=a.length;const r=new D(t,new T({side:Q,uniforms:l,vertexShader:M+`attribute vec3 root;
     attribute vec4 tree;
     varying vec3 world;
     varying vec2 vUv;
     varying float seed;
     void main(){
      vec3 toEye=normalize(cameraPosition-root);
      vec3 right=normalize(vec3(toEye.z,0.,-toEye.x));
      seed=tree.w;
      float sway=.05*sin(uTime*.72+tree.w*3.+position.y*2.);
      world=root+vec3(0.,(position.y+.4193)*tree.y,0.)+
         right*((position.x*tree.x)+sway*(position.y+.5));
      vUv=vec2((tree.z+(tree.w<3.14?uv.x:1.-uv.x))/3.,1.-uv.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
     }`,fragmentShader:M+`uniform sampler2D uCrown;
     varying vec3 world;varying vec2 vUv;varying float seed;
     void main(){
       vec4 tex=texture2D(uCrown,vUv);
       if(tex.a<.34)discard;
       vec3 ray=world-cameraPosition;
       vec3 c=tex.rgb*vec3(.68+.15*sin(seed),.84,.79+.25*cos(seed));
       c*=.38+.78*smoothstep(.0,15.,world.y);
       gl_FragColor=vec4(fogColor(c,normalize(ray),length(ray),.00415),1.);
     }`}));return r.frustumCulled=!1,r.renderOrder=2,s.add(r),{sky:e,trees:r}}function B0(){const l=new Uint8Array(262144);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=t*2*Math.PI/256,o=e*2*Math.PI/256,r=0,u=0;for(let i=1;i<=26;i++){const p=Math.round(Math.cos(i*7.11)*i),h=Math.round(Math.sin(i*4.21)*i),w=Math.cos(p*n+h*o+i*3.2)/i;r+=p*w,u+=h*w}const v=(e*256+t)*4;l[v]=Math.max(0,Math.min(255,128+r*18)),l[v+1]=Math.max(0,Math.min(255,128+u*18)),l[v+3]=255}const a=new f0(l,256,256);return a.wrapS=a.wrapT=J,a.generateMipmaps=!0,a.minFilter=x0,a.magFilter=h0,a.needsUpdate=!0,a}function U0(s,l){const a=new H(2,2),e=new Y,t=new U,n=new k,o=new T({uniforms:{...l,uReflection:F(a.texture),uReflect:F(t),uWaves:F(B0())},vertexShader:`varying vec3 vWorld;void main(){
      vWorld=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:M+R0}),r=new D(new O(600,600),o);r.rotation.x=-Math.PI/2,r.renderOrder=1,s.add(r);function u(v,i){i.updateMatrixWorld(),i.getWorldDirection(n),e.position.copy(i.position),e.position.y*=-1,n.y*=-1,n.add(e.position),e.up.set(0,1,0).applyQuaternion(i.quaternion),e.up.y*=-1,e.lookAt(n),e.projectionMatrix.copy(i.projectionMatrix),e.updateMatrixWorld(),t.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.visible=!1,l.uMirror.value=!0,v.setRenderTarget(a),v.render(s,e),v.setRenderTarget(null),l.uMirror.value=!1,r.visible=!0}return{reflect:u,resize:(v,i)=>a.setSize(v,i),plane:r}}function O0(s){const l=[];function a(e){const t=new y0;t.setAttribute("position",new w0(e.p,3)),t.setIndex(e.idx);const n=new D(t,new g0({color:e.name.includes("羽 · 逆光")?9602161:4933955,side:Q}));n.position.fromArray(e.origin);for(const o of e.children)n.add(a(o));return n}for(let e=0;e<4;e++){const t=new d0;for(const n of _0)t.add(a(n));s.add(t),l.push(t)}return e=>{l.forEach((t,n)=>{let o=e*.157-.81-n*.086;t.position.set(39*Math.sin(o),11.7+n%2*1.04+Math.sin(o*3+n)*.91,32*Math.cos(o)+8+n*1.1),t.rotation.y=Math.atan2(32*Math.sin(o),39*Math.cos(o)),t.rotation.x=.24,t.rotation.z=.05*Math.cos(o*3+n);const r=e*(12.4+n*.68)+n*1.36,u=1-.9*(.5+.5*Math.sin(1.825*e+n))**2;for(const v of t.children){if(!v.children.length)continue;const i=v.children[0],p=Math.sign(i.position.z);v.rotation.x=-p*(.218+.73*Math.sin(r)*u),i.rotation.x=-p*(-.37+.511*Math.sin(r-1.51)*u)}})}}function q0(s,l){const a=[];for(const o of[-1,1]){a.push([o*4.89,4.67,6.24,1.08],[o*3.12,8.91,4.197,.88]);for(const r of[-1,1])a.push([o*2.03,4.378,3.661*r,1.17],[o*4.57,4.382,1.33*r,.95],[o*22.5,3.93,12.7+2.01*r,.77])}function e(o,r,u,v=u0){const i=new V().copy(new O);i.setAttribute("source",new B(new Float32Array(o.flat()),4)),i.instanceCount=o.length;const p=new D(i,new T({uniforms:l,vertexShader:r,fragmentShader:u,depthWrite:!1,transparent:!0,blending:v,side:P}));return p.material.forceSinglePass=!0,p.frustumCulled=!1,p.renderOrder=6,s.add(p),p}e(a,`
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
    }`);const t=e([[1.055,2.53,.797,1],[-.581,2.38,.417,.77]],`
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
   }`,b0),n=e(Array.from({length:165},(o,r)=>[Math.sin(r*78.34)*4,1.64+1.41*(1+Math.sin(r*23.83)),Math.sin(r*1.79)*4.1,r]),`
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
   `);return o=>{t.visible=n.visible=o.y<5.8&&Math.hypot(o.x,o.z)<9}}const L0=`attribute vec4 _surface;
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
`,j0=`uniform sampler2D uAtlas,uDepth,uContact;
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
  if(max(abs(q.x-.5),abs(q.y-.5))>.499)return 1.;
  float depth=q.z-.000064;
  vec2 o=uTexel*.65;
  vec2 a=vec2(.83,.56)*o;
  vec2 b=vec2(-.56,.83)*o;
  float s=step(depth,texture2D(uDepth,q.xy+a).x);
  s+=step(depth,texture2D(uDepth,q.xy-a).x);
  s+=step(depth,texture2D(uDepth,q.xy+b).x);
  s+=step(depth,texture2D(uDepth,q.xy-b).x);
  return s*.25;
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
   base=mix(mix(base,vec3(1.,.88,.72),.56),mix(base,vec3(.85,.06,.195),.64),pow(clamp(1.-vUv.y,0.,1.),2.15));
 }else if(leaf){
   base*=vec3(.95,1.19,.98);
   polish=.075;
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
 if(leaf)radiance*=.64;
 vec3 rgb=fogColor(grade(radiance*.90),ray,dist,density);
 gl_FragColor=vec4(rgb,1.);
}
`,x=s=>({value:s}),N=matchMedia("(pointer:coarse)").matches||innerWidth<780;async function G0(s,l){const a=await fetch("./world/"+s);if(!a.ok)throw Error(s+" "+a.status);const e=await a.arrayBuffer();return l(e.byteLength),e}async function V0(s,l){const a=new M0({canvas:s,antialias:!0,alpha:!1,powerPreference:"high-performance"}),e=a.getContext(),t=new z0,n=new Y(36,1,.041,490);a.setClearColor(12505808);const o=new k0().setMeshoptDecoder(P0);let r=0;const u=c=>{r+=c,l(Math.min(.91,r/137e5))},v=c=>G0(c,u);async function i(c){const d=await v(c+".webp"),C=await createImageBitmap(new Blob([d],{type:"image/webp"})),f=new A0(C);return f.flipY=!1,f.needsUpdate=!0,f}const[p,h,w,W,$,...K]=await Promise.all([i("surfaces"),i("dawn"),i("crowns"),i("contact"),v("forest.json").then(c=>JSON.parse(new TextDecoder().decode(c))),...["palace","banks","lotus","study"].map(async c=>(await o.parseAsync(await v(c+".glb"),"")).scene)]);p.colorSpace=C0,p.anisotropy=Math.min(4,a.capabilities.getMaxAnisotropy()),h.wrapS=J;const g=Math.min(a.capabilities.maxTextureSize,N?2048:4096),q=new D0(g,g/2,T0),X=new H(g,g/2,{depthTexture:q}),b=new W0(-34,34,17,-17,.5,126),L=new k(0,5,5);b.position.copy(L).addScaledVector(new k(.814,.232,.532),62),b.lookAt(L),b.updateMatrixWorld();const Z=new U().multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),z={uTime:x(0),uMirror:x(!1),uSky:x(h),uAtlas:x(p),uCrown:x(w),uContact:x(W),uDepth:x(q),uSunMatrix:x(Z),uTexel:x(new N0(1/g,2/g))},e0=new T({uniforms:z,vertexShader:M+L0,fragmentShader:M+j0,side:P,vertexColors:!0}),m={};for(const c of K)c.traverse(d=>{if(d.isMesh){if(!d.geometry.getAttribute("_surface"))throw Error("Missing material data");d.material.dispose(),d.material=e0,m[d.name.replace(/_\d+$/,"")]=d}}),t.add(c);const t0=new S0({side:P});function n0(){t.overrideMaterial=t0,a.setRenderTarget(X),a.render(t,b),a.setRenderTarget(null),t.overrideMaterial=null}n0(),F0(t,z,$);const j=U0(t,z),a0=O0(t),o0=q0(t,z),r0=matchMedia("(prefers-reduced-motion: reduce)");let S=1,R=!0;function _(){let c=s.clientWidth||innerWidth,d=s.clientHeight||innerHeight;const f=Math.min(devicePixelRatio,Math.sqrt((N?112e4:285e4)/(c*d)),N?2:1.65)*S;let y=Math.max(2,Math.round(c*f)),A=Math.max(2,Math.round(d*f));a.setSize(y,A,!1),n.aspect=c/d,n.updateProjectionMatrix(),j.resize(Math.ceil(y*.57),Math.ceil(A*.57)),R=!0}_();const G=new U,i0=new k(-2.4,1,26.6);let E=-100,I=0;function s0(c,d=!1){const C=r0.matches?0:c;z.uTime.value=C,a0(C+4.8);const f=n.position,y=Math.hypot(f.x,f.z),A=y<5.6&&f.y<5.2;m.study.visible=y<38,m.furniture.visible=y<43,m.upper.visible=y<55,m.roof.visible=!A,o0(f),m.lotus.visible=f.distanceToSquared(i0)<2304,m.bloom&&(m.bloom.visible=m.lotus.visible),n.updateMatrixWorld();const l0=!n.matrixWorld.equals(G)||I!==n.fov;if(d||R||l0||c-E>(N?.42:.18)){const v0=[m.furniture.visible,m.study.visible,m.upper.visible,m.roof.visible];m.furniture.visible=m.study.visible=m.upper.visible=!1,m.roof.visible=!0,j.reflect(a,n),[m.furniture.visible,m.study.visible,m.upper.visible,m.roof.visible]=v0,E=c,R=!1}a.render(t,n),G.copy(n.matrixWorld),I=n.fov}if(l(.955),await a.compileAsync(t,n),e.isContextLost())throw Error("WebGL context lost");function c0(c){c!==S&&(S=c,_())}return{draw:s0,camera:n,resize:_,setScale:c0,stats:()=>({...a.info.render,width:s.width,height:s.height,scale:S})}}export{V0 as createView};
