import{a as Fe}from"./part-H6BZ743R.js";import{a as ct}from"./part-VJ5UJVD5.js";import{e as st,h as it}from"./part-SHC7PUEW.js";import{h as nt}from"./part-3EIAL5G4.js";import{a as Oe,b as Ee,c as He,d as Ie,e as Ye,h as Ce,k as _e,m as lt}from"./part-VTITIPGD.js";import{$ as J,A as Ze,Ga as tt,Ka as ot,Q as ve,R as Le,S as Be,T as O,X as ke,Y as Je,Z as Qe,Za as X,_ as Xe,ca as fe,da as Ge,f as pe,fa as Ke,ga as se,h as ye,kb as at,l as be,la as Ue,ma as $e,na as ze,nb as rt,r as ae,sa as et,t as re,ta as Pe,wa as ie,z as we}from"./part-4QZ2GUMH.js";var Tt=[Float32Array,Uint8Array,Uint16Array,Uint32Array,Int16Array],I=()=>{throw Error("湖区地形页校验失败")};async function pt(e){e.byteLength<18&&I();let o=new DataView(e).getUint32(e.byteLength-4,!0);(!o||o>96*1024**2)&&I();let t=0,l=new ReadableStream({pull(f){if(t>=e.byteLength)return f.close();let i=Math.min(e.byteLength-t,16384);f.enqueue(new Uint8Array(e,t,i)),t+=i}}).pipeThrough(new DecompressionStream("gzip")).getReader(),a=0,c=0,v,x=new Uint8Array(0),h=0;async function P(f){let i=0;for(;i<f.length;){if(!v||c===v.length){let g=await l.read();g.done&&I(),v=g.value,c=0}let b=Math.min(f.length-i,v.length-c);f.set(v.subarray(c,c+b),i),c+=b,i+=b}return a+=i,a>o&&I(),f}let n=[];async function y([f,i,b,g,d]){let B=Tt[f];(!B||!Number.isSafeInteger(b)||b<1||!Number.isInteger(i)||i<1||i>4)&&I();let u=B.BYTES_PER_ELEMENT,M=u*b;(M*i>o-a||!Number.isSafeInteger(M)||!(d===0||d===1&&f===0||d===2&&f>=2))&&I();let L=new B(i*b);if(n.push(L.buffer),!d)await P(new Uint8Array(L.buffer));else{x.length<M&&(x=new Uint8Array(2**Math.ceil(Math.log2(M))),h=x.length);let D=x.subarray(0,M),U=f===0?new Uint32Array(L.buffer):L;for(let z=0;z<i;z++){await P(D);let r=0;if(u===4)for(let w=0,p=z;w<b;w++,p+=i){let G=D[w]|D[w+b]<<8|D[w+2*b]<<16|D[w+3*b]<<24;U[p]=r=d===1?r^G:r+G|0}else for(let w=0,p=z;w<b;w++,p+=i)U[p]=r=r+D[w]+(D[w+b]<<8)&65535}}return[L,i,g]}try{let f=new DataView((await P(new Uint8Array(8))).buffer),i=f.getUint32(4,!0);(f.getUint32(0,!0)!==1464808516||i>=1e6||i>o-8)&&I();let b=JSON.parse(new TextDecoder().decode(await P(new Uint8Array(i))));(!Array.isArray(b)||b.length>1e4)&&I();for(let g of b){for(let d of Object.keys(g.a))g.a[d]=await y(g.a[d]);g.i=await y(g.i)}for((a!==o||c!==v.length)&&I();;){let g=await l.read();if(g.done)break;g.value.byteLength&&I()}return{rows:b,buffers:n,high:h,bytes:a}}catch(f){throw await l.cancel().catch(()=>{}),f}finally{l.releaseLock()}}var Dt=_e(1),K={passes:0,worker:0,peakLane:0,totals:0,get live(){return Ee.live}},vt=He;function Mt(e){return Ie("district",e,0,()=>pt(e)).then(o=>(o.thread&&K.worker++,o))}async function ft(e){let o=e.startsWith("lake:")?"lake/"+e.slice(5)+".glb.gz":"map/"+e+".glb",t=Oe.lake[o]?.segments;if(!t||t.length!==1)throw Error("未登记的湖区地块");let s=await lt(t[0]);return Dt(async()=>{let{rows:l,bytes:a,high:c}=await Mt(s);K.passes++,K.peakLane=Math.max(K.peakLane,c),K.totals+=a;let v=new fe;for(let x of l){let h=new ze;for(let n of Object.keys(x.a))h.setAttribute(n,new se(...x.a[n]));h.setIndex(new se(...x.i)),h.boundingBox=new Ke(new O().fromArray(x.b),new O().fromArray(x.b,3)),h.boundingSphere=new $e(h.boundingBox.getCenter(new O),h.boundingBox.min.distanceTo(h.boundingBox.max)/2);let P=new Pe(h,new et);P.name=x.n,P.userData=x.d,P.position.fromArray(x.p),P.quaternion.fromArray(x.q),P.scale.fromArray(x.s),v.add(P)}return{scene:v}})}function St(e,o){let t=new ze;t.setAttribute("position",new Ue(e.flatMap(a=>a.slice(0,3)),3)),t.setAttribute("emission",new Ue(e.flatMap(a=>a.slice(3)),3));let s=new X({uniforms:o,transparent:!0,depthWrite:!1,blending:ye,vertexShader:`
    attribute vec3 emission;
    uniform float night,afternoon,mirrorPass;
    uniform vec2 viewport;
    varying vec3 energy;
    varying float spread;
    void main(){
     vec4 mv=modelViewMatrix*vec4(position,1.);
     float depth=max(.001,-mv.z);
     float aspect=max(.5,viewport.y/720.)*(1.-.414*mirrorPass);
     float nominal=emission.y*617./depth;
     float px=clamp(nominal+6.,5.5,96.);
     vec3 lamp=mix(vec3(1.,.561,.174),vec3(1.,.615,.269),emission.z);
     energy=lamp*emission.x*clamp((night+.849*afternoon)*1.037,0.,1.);
     energy*=smoothstep(1.74,6.17,depth)*(1.-smoothstep(536.,890.,depth));
     energy*=mix(1.,smoothstep(10.,45.,depth),emission.z);
     energy*=mix(1.,1.278,mirrorPass);
     energy*=1.+smoothstep(97.,435.,depth)*1.374;
     spread=clamp(.09+.178*nominal/px,.139,.214);
     mv.xyz*=max(.61,1.-(.30-.245*emission.z)/depth);
     gl_Position=projectionMatrix*mv;
     gl_PointSize=px*aspect;
    }`,fragmentShader:`
    varying vec3 energy;
    varying float spread;
    void main(){
     vec2 p=(gl_PointCoord-.5)*2.;
     float d=dot(p,p);
     if(d>1.)discard;
     float halo=.38*exp(-5.7*d)+.92*exp(-d/(spread*spread));
     gl_FragColor=vec4(energy*halo,1.);
    }`}),l=new tt(t,s);return l.name="D04 • lanterns and inhabited windows",l.renderOrder=6,l.visible=!1,l}async function xt(e){let o=globalThis.aonagiFile;if(o&&e.startsWith("./"))return o(e.slice(2));let t=await fetch(e);if(!t.ok)throw Error(t.status+" "+e);return t.arrayBuffer()}async function $(e,o="arrayBuffer"){let t=await xt(e);return o==="json"?JSON.parse(new TextDecoder().decode(t)):e.endsWith(".gz")?Ye(t):t}async function Vt(e,o){if(!globalThis.aonagiFile||!o.startsWith("./"))return e.loadAsync(o);let t=URL.createObjectURL(new Blob([await xt(o)],{type:"image/png"}));try{return await e.loadAsync(t)}finally{URL.revokeObjectURL(t)}}var{sin:Do,cos:Mo,hypot:yt,atan2:At,PI:So,min:Vo,max:Ao,floor:Lt}=Math,me=-12.1,Bt=(e,o,t)=>[e,o,-t],Gt=(e,o,t)=>e+(o-e)*t,bt=(e,o)=>(e%o+o)%o,qe=[[-97,270,-9.74],[-31,270,-9.74],[31,270,-9.74],[88,270,-9.74],[144,270,-9.55],[189,285,-8.93],[226,334,-8.24],[217,377,-8.66],[244,432,-9.66],[247,491,-9.98],[220,539,-10.16],[232,598,-9.19],[214,649,-7.98],[167,685,-8.21],[119,695,-8.99],[64,732,-9.76],[-3,743,-9.93],[-62,709,-9.41],[-111,720,-8.54],[-177,714,-7.34],[-229,671,-7.97],[-259,611,-9.49],[-244,542,-9.67],[-278,493,-8.51],[-312,447,-7.47],[-299,389,-6.74],[-259,358,-7.96],[-240,311,-9.39],[-196,273,-9.52],[-146,270,-9.74]];function De(e){let o=Lt(e),t=e-o,s=1-t,l=[s*s*s,4-6*t*t+3*t*t*t,4-6*s*s+3*s*s*s,t*t*t],a=[0,0,0];for(let c=0;c<4;c++){let v=qe[bt(o+c-1,qe.length)];for(let x=0;x<3;x++)a[x]+=l[c]*v[x]/6}return a}var Y=[],Me=0;for(let e=0;e<=qe.length*64;e++){let o=e/64,[t,s,l]=De(o),a=Y.at(-1);a&&(Me+=yt(t-a.x,s-a.n)),Y.push({x:t,n:s,h:l,s:Me,t:o})}var Ut=Me;function Ne(e){e=bt(e,Me);let o=0,t=Y.length-1;for(;t>o+1;){let L=o+t>>1;Y[L].s<=e?o=L:t=L}let s=Y[o],l=Y[t],a=(e-s.s)/(l.s-s.s),c=Gt(s.t,l.t,a),[v,x,h]=De(c),[P,n,y]=De(c+.001),[f,i,b]=De(c-.001),g=yt(P-f,n-i),d=(P-f)/g,B=(n-i)/g,u=(d*(n+i-2*x)-B*(P+f-2*v))*4/(g*g),M=(y-b)/g;return{x:v,n:x,h,s:e,tx:d,tn:B,nx:-B,nn:d,curvature:u,grade:M,yaw:At(-d,B)}}function wt(e,o){let t=1e9,s=0;for(let a=0;a<Y.length;a+=4){let c=Y[a],v=(c.x-e)**2+(c.n-o)**2;v<t&&(t=v,s=a)}let l=Ne(Y[s].s);for(let a=0;a<4;a++)l=Ne(l.s+(e-l.x)*l.tx+(o-l.n)*l.tn);return l.v=(e-l.x)*l.nx+(o-l.n)*l.nn,l}var kt=(e,o,t=0,s=0)=>Bt(e.x+e.nx*o+e.tx*s,e.h+t+e.grade*s,e.n+e.nn*o+e.tn*s),Ct=[[-55,270,"高校后门"],[-10.8,270,"旧堤"],[69,270,"东岸"],[-288,384,"山脚"],[221,364,"东麓"]],Ft=Ct.map(([e,o,t])=>{let s=wt(e,o);return{name:t,s:s.s,center:kt(s,0),towardLand:[-s.nx,0,s.nn]}}),Wt=`
varying vec3 wp,normalW,lpos,tint;
varying vec2 st;
varying float kind;
uniform mat4 localFrame;
uniform float uTime;
void main(){
  vec4 world=modelMatrix*vec4(position,1.);
  lpos=(localFrame*world).xyz;
  wp=world.xyz;
  st=uv;
  kind=floor(color.a*255.+.5);
  tint=color.rgb;
  normalW=normalize(mat3(modelMatrix)*normal);
  #ifdef SKIFF
    float heave=.023*sin(uTime*1.41+.047*lpos.x-.08*lpos.z)+.007*sin(uTime*2.13+.65*lpos.x+.529*lpos.z);
    world.y+=heave;lpos.y+=heave;wp.y+=heave;
  #endif
  #ifdef GARDEN
    float a=fract(uv.y*3.);
    float pace=sin(uTime*1.37+.56*lpos.x+.41*lpos.z)+.25*sin(uTime*2.16+lpos.x*1.5);
    world.xz+=vec2(.8,.41)*pace*(.017+.015*kind)*a*a;
  #endif
  gl_Position=projectionMatrix*viewMatrix*world;
}`,Se=`
varying vec3 wp,normalW,lpos,tint;
varying vec2 st;
varying float kind;
uniform float night,afternoon,uTime,mirrorY,mirrorPass,shadowSize;
uniform vec3 sunDir;
uniform mat4 lightPV,localFrame;
uniform sampler2D cityShadow,grain;
#define sat(x) clamp(x,0.,1.)
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec3 mist(){
 return mix(mix(vec3(.553,.747,.929),vec3(.367,.291,.48),afternoon),vec3(.072,.121,.227),night);
}
vec3 haze(vec3 rgb,float d,float density){
 return mix(rgb,mist(),1.-exp(-max(0.,d-13.)*density));
}
float lightAt(vec3 n){
 if(shadowSize<1.||mirrorPass>.5)return 1.;
 vec3 q=(lightPV*vec4(wp+.026*n,1.)).xyz*.5+.5;
 float border=max(abs(q.x-.5),abs(q.y-.5));
 if(border>=.5||q.z<=0.||q.z>1.)return 1.;
 float v=0.,bias=.000133+.00031*(1.-abs(dot(n,sunDir)));
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
   float z=texture(cityShadow,q.xy+vec2(float(i),float(j))*.771/shadowSize).r;
   v+=smoothstep(-.0001,.0001,z-q.z+bias);
 }
 return mix(v/9.,1.,smoothstep(.43,.498,border));
}
vec3 daylight(vec3 rgb){
 return mix(rgb*mix(vec3(1.),vec3(.764,.633,.697),afternoon),rgb*vec3(.26,.347,.554)+vec3(.024,.034,.071),night);
}
vec3 lighting(vec3 n,float sh){
 float a=max(0.,dot(n,sunDir));
 vec3 key=mix(vec3(1.,.846,.646),vec3(1.33,.812,.409),afternoon);
 vec3 ambient=vec3(.562,.662,.805)+.093*n.y;
 return mix(ambient,vec3(.28,.321,.389)+key*(.728+.174*a),sat(a*2.8+.075)*sh);
}
`,mt=Se+`
uniform sampler2D stone,board,tile,stucco,pebble,paving,ash;
vec3 matTex(sampler2D tex,vec2 uv){return texture(tex,.001+.998*(1.-abs(fract(uv*.5)*2.-1.))).rgb;}
void main(){
 if(mirrorPass>.5&&lpos.y<mirrorY+.008)discard;
 vec3 view=normalize(cameraPosition-wp),n=normalize(normalW);
 if(dot(view,n)<0.)n=-n;
 float d=distance(cameraPosition,wp),k=floor(kind+.5);
 vec2 plan=abs(n.y)>.72?lpos.xz:(abs(n.x)>abs(n.z)?lpos.zy:lpos.xy);
 vec2 uv=st;
 vec3 col=tint, shine=vec3(0.);
 float shade=lightAt(n),nv=sat(dot(n,view)),fres=pow(1.-nv,3.);
 vec4 a=texture(grain,plan*.192),b=texture(grain,plan*.042);
 float grit=dot(a-.5,vec4(.42,.28,.17,.23)),splotch=dot(b-.5,vec4(.61,.37,.21,.31));
 float warm=.73*afternoon+night;
 vec3 l=lighting(n,shade);
 float edgelight=pow(sat(dot(reflect(-view,n),sunDir)),27.)*shade;
 if(k==20.){
   vec3 base=matTex(stone,plan*vec2(.39,.56)+vec2(.067*sin(plan.y*1.7),.044*cos(plan.x*.61)));
   float moss=smoothstep(.56,.74,b.r*.48+a.b*.28+a.r*.16+.08*b.g);
   col=(.38+tint*.89)*mix(base,base*vec3(.48,1.04,.39),moss);
   float wet=1.-smoothstep(-12.17,-11.54,lpos.y+.092*(a.r-.5));
   col*=.98+.23*splotch+.15*grit-.34*wet;
   col+=vec3(.073,.171,.121)*wet;
 }else if(k==1.||k==12.||k==13.){
   col*=.89+grit*.37+splotch*.178;
   if(k==13.)col*=matTex(pebble,plan*.52)*1.51+.28;
   else col*=.66+matTex(stone,plan*.349)*.793;
   if(k==12.)col=mix(col,vec3(.334,.481,.107),.66*smoothstep(.45,.7,b.r*.56+a.g*.44));
   if(lpos.y< -11.81)col*=vec3(.67,.79,.87);
 }else if(k==2.)col*=matTex(stucco,uv*.325)*vec3(1.014,1.107,1.171)*(1.+grit*.23+.141*splotch);
 else if(k==3.||k==21.||k==23.){
   vec2 u=k==23.?uv.yx:uv;
   vec3 wood=matTex(board,u*vec2(.52,.237));
   col*=vec3(.47)+wood*vec3(1.24,1.59,1.947)+splotch*.11;
   if(k==21.){
    float seam=abs(fract(u.x*4.76)-.5);
    col*=.97-.34*smoothstep(.449,.489,seam);
   }
 }else if(k==24.){
   vec3 strand=matTex(board,vec2(uv.y*.94,uv.x*.39));
   float grainLines=sin(uv.y*84.+a.r*3.45+uv.x*.027);
   float wet=1.-smoothstep(.276,.554,b.b*.44+a.g*.31+b.g*.25);
   col*=vec3(.65)+strand*vec3(.769,1.24,1.73)+.168*splotch+.043*grainLines;
   col=mix(col,col*vec3(.581,.713,.864),wet);
   shine=vec3(.37,.503,.624)*(fres*.236+.284*wet+.389*edgelight)*(.72+.61*grit)*shade*(1.-.83*night);
 }else if(k==25.){
   float rust=texture(grain,vec2(uv.x*.582,uv.y*.063)).g*.39+.36*b.g+.25*a.b;
   float ridge=sin(uv.x*48.53);
   col=mix(tint*vec3(.78,.91,.92),vec3(.491,.478,.473),smoothstep(.492,.654,rust));
   col*=.916+.158*ridge+.273*grit+.107*splotch;
   shine=(vec3(.119,.138,.178)*fres+.086*edgelight)*(.3+shade*.7)*(1.-night);
 }else if(k==26.){
   col*=.872+.199*grit+.174*splotch;
   col*=mix(vec3(.437,.621,.699),vec3(1.),smoothstep(-12.101,-11.89,lpos.y+grit*.137));
   shine=(vec3(.107,.177,.26)*fres+.158*edgelight)*(1.-night);
 }else if(k==4.||k==10.||k==11.){
   float noise=a.b*.27+b.g*.49+texture(grain,plan*.013).a*.24;
   col*=.65+.59*noise+.2*grit;
   if(k==4.)l=mix(l,vec3(.89,.971,.867),.36);
 }else if(k==5.){
   vec3 clay=matTex(tile,uv*vec2(.38,.407));
   col*=.427+clay*vec3(1.63,1.54,1.23);
   col+=vec3(.243,.287,.39)*fres+.105*edgelight;
 }else if(k==6.||k==61.){
   col*=vec3(.34)+matTex(ash,plan*.311)*2.08+.206*splotch+.127*grit;
   float track=abs(abs(uv.y)-1.8);
   float wear=smoothstep(.24,.48,abs(track-.737));
   float damp=smoothstep(.51,.646,b.r*.44+a.b*.13+texture(grain,plan*.019).b*.43);
   col*=.983+.047*wear-.091*damp;
   col+=vec3(.123,.166,.208)*fres*(.58+.56*damp)*(.814+grit*.484);
   float seam=abs(fract((uv.x+.115*sin(uv.y*2.47)+.031*grit)/14.73)-.5);
   col*=1.-.129*smoothstep(.498,.4997,seam);
   if(k==61.)col*=.81;
 }else if(k==31.){
   float grill=step(.367,abs(fract(uv.x*12.)-.5))+.67*step(.067,abs(uv.y)-3.849);
   col*=.54+.76*grill;
   col+=.098*fres;
 }else if(k==7.){col+=vec3(.144,.203,.25)*fres+.31*edgelight;col*=.983+.058*grit;}
 else if(k==8.||k==38.||k==39.){
   float cell=hash(floor(lpos.xz*.17)+floor(lpos.y*.267)*7.);
   vec3 r=reflect(-view,n);
   float line=sin(23.*r.x+r.z*37.)*.043+sin(10.*r.z)*.047+.066;
   vec3 glass=mix(vec3(.122,.253,.231),vec3(.423,.687,.91),smoothstep(line-.025,line+.026,r.y));
   vec2 g=abs(fract(uv*vec2(1.669,1.591))-.5);
   float frame=smoothstep(.464,.49,max(g.x,g.y));
   float curtains=smoothstep(.51,.88,abs(sin(uv.x*4.5+.1*cell)));
   col=mix(col,glass,.407+.46*fres);
   col=mix(col,vec3(.838,.742,.574),curtains*.27);
   if(k==38.)col*=1.-frame*.591;
   if(k!=39.)shine=vec3(1.,.591,.274)*warm*(.895+.139*grit-.19*curtains)*(k==8.?1.:.47)*(.378+.8*step(.37,cell))*(1.-frame*.63);
 }else if(k==36.||k==34.){
   vec3 tone=matTex(paving,plan*.721);
   col*=vec3(.405)+tone*.925+.147*grit;
   if(k==36.){
     vec2 q=uv;
     q.x+=.45*mod(floor(q.y*2.),2.);
     vec2 grid=abs(fract(q*vec2(1.132,2.))-.5);
     float line=smoothstep(.474,.498,max(grid.x,grid.y));
     col*=1.-.275*line+.13*(hash(floor(q*vec2(1.132,2.)))-.5);
   }
 }else if(k==27.||k==19.){
   shine=vec3(1.,.62,.252)*(.31+1.2*warm);
 }else col*=.974+.091*grit;
 vec3 rgb=daylight(col*l)+shine;
 if(k==6.||k==36.||k==61.||k==34.){
   float along=st.x;
   float d=length(vec2(mod(along+9.697,35.2616)-17.6308,st.y-4.72));
   rgb+=vec3(.61,.34,.13)*warm*exp(-.105*d*d);
 }
 gl_FragColor=vec4(haze(rgb,d,k==11.?.00087:.00092),1.);
}`,jt=Se+`
uniform sampler2D _MainTex;
void main(){
 if(mirrorPass>.5&&lpos.y<mirrorY+.021)discard;
 vec4 leaf=texture(_MainTex,st);
 if(leaf.a<.423)discard;
 float dist=length(cameraPosition-wp);
 vec3 color=leaf.rgb*(tint/.776);
 float v=lightAt(vec3(0.,1.,0.));
 color*=mix(vec3(.507,.638,.774),vec3(1.,1.,1.),v);
 gl_FragColor=vec4(haze(daylight(color),dist,.000917),1.);
}`,qt=Se+`
void main(){
  float light=night+.83*afternoon;
  float d=distance(wp,cameraPosition);
  if(light<.007||d<36.||mirrorPass>.5&&lpos.y<mirrorY)discard;
  vec2 edge=abs(st-.5);
  float frame=smoothstep(.452,.493,max(edge.x,edge.y))+.43*smoothstep(.431,.492,abs(fract(st.x*4.)-.5));
  float curtain=.72+.28*smoothstep(.25,.68,texture(grain,lpos.xy*.123+lpos.zy*.173).b);
  float warm=.73+.54*st.y-.36*frame;
  gl_FragColor=vec4(tint*warm*curtain,light*smoothstep(36.,71.,d)*(1.-smoothstep(501.,750.,d)));
}
`,Nt=Se+`
uniform sampler2D reflection,bed,pebble;
uniform mat4 lakePV;
uniform float mirrorWeight;
uniform vec4 phase;
uniform vec2 drift;
float depthAt(vec2 p){
  if(kind>39.5){
    float bank=min(st.x,st.y);
    return clamp((bank-.46)*.83,0.,1.07);
  }
  // Continue the inlet slope through the grid boundary at N245.
  if(p.x>-1.259&&p.x<33.374&&p.y>-245.&&p.y< -244.)
    return clamp(min(p.x+1.259,33.374-p.x)*.83,0.,1.07);
  vec2 xz=(p-vec2(-352.,-120.))*vec2(2.,-2.);
  return dot(texture(bed,(xz+.5)/1281.).rg,vec2(.255,65.28));
}
float wave(vec2 p, vec2 dir, float waveN,float shift){
  float x=dot(p,dir)*waveN+shift;
  return cos(x)*(1.-smoothstep(.9,3.6,fwidth(x)));
}
void main(){
  vec3 V=normalize(cameraPosition-wp);
  vec2 p=lpos.xz;
  float deep=depthAt(p),dist=length(cameraPosition-wp),shallow=1.-smoothstep(.2,4.8,deep);
  float reach=step(39.5,kind);
  float flowing=reach*(1.-smoothstep(201.,245.,-p.y));

  vec2 wind=vec2(.881,.473);
  vec2 slope=wind*.019*wave(p,wind,1.44,phase.x);
  slope+=vec2(.458,-.889)*.011*wave(p,vec2(.458,-.889),3.02,phase.y);
  slope+=vec2(.944,.33)*.013*wave(p,vec2(.944,.33),6.26,phase.z);
  slope+=vec2(.719,-.695)*.012*wave(p,vec2(.719,-.695),12.68,phase.w);
  vec4 a=texture(grain,p*vec2(.016,.036)+drift.x*.016);
  vec4 b=texture(grain,p.yx*vec2(.038,.087)-drift.y*.016);
  vec4 c=texture(grain,p*vec2(.064,.205)+drift.x*.032);
  vec2 stir=(a.rb-.5)*.082+(b.ag-.5)*.071+(c.gr-.5)*.051;
  float small=1.-smoothstep(65.,445.,dist);
  vec2 grad=vec2(depthAt(p+vec2(.53,0.))-depthAt(p-vec2(.53,0.)),depthAt(p+vec2(0.,.53))-depthAt(p-vec2(0.,.53)));
  float lap=sin(deep*10.7+phase.y+b.g*.72);
  slope=(slope+stir*(.59+.62*small))*(.17+.83*smoothstep(.0,.67,deep))+.081*shallow*grad*lap;
  slope.y+=flowing*(.057+.023*wave(p,vec2(.073,1.),4.16,-phase.z));
  vec3 N=normalize(vec3(slope.x,1.,slope.y));
  float nv=clamp(dot(V,N),0.,1.);
  float f=.0204+.9796*pow(1.-nv,5.);
  vec4 p4=lakePV*vec4(wp,1.);
  vec2 flatUV=p4.xy/max(.0001,p4.w)*.5+.5;
  vec2 uv=flatUV+(mat3(viewMatrix)*vec3(slope.x,0.,slope.y)).xy*vec2(.084,.026);
  uv.y+=slope.y*.067+slope.x*.028+.013*(a.b-.5);
  vec2 border=min(uv,1.-uv);
  float ok=mirrorWeight*smoothstep(.002,.034,min(border.x,border.y))*step(.0,p4.w);
  vec3 r=reflect(-V,N);
  vec3 sky=mix(mist(),daylight(vec3(.23,.55,.861)),smoothstep(.0,.6,r.y));
  ok*=1.-reach*(1.-smoothstep(211.,241.,-lpos.z));
  vec3 image=textureLod(reflection,clamp(uv,.003,.997),.27+.6*(1.-small)+max(0.,.008-nv)).rgb;
  image=mix(sky,image,ok);
  float path=deep/max(.648,sqrt(.446+.554*nv*nv));
  vec3 tr=exp(-path*vec3(.581,.288,.198));
  vec2 offset=vec2(N.x,N.z)*min(1.81,deep)*.85;
  vec3 stones=texture(pebble,fract((p+offset)*.375)).rgb;
  float caustic=pow(sat(1.-abs(a.r+b.g+.23*c.r-1.101)*5.63),3.);
  float occlusion=lightAt(N);
  vec3 sand=(stones*vec3(.793,.866,.802)+vec3(.067,.14,.113))*(.96+.134*caustic)*(.6+.4*occlusion);
  vec3 tint=mix(vec3(.028,.255,.507),vec3(.103,.511,.53),shallow*.84);
  tint+=vec3(.031,.069,.113)*a.g;
  vec3 transmitted=daylight(sand*tr+tint*(1.-tr));
  float silver=pow(sat(dot(normalize(V+sunDir),N)),391.)*.583;
  float orange=afternoon*pow(sat(dot(r,sunDir)),63.);
  vec2 ripple=vec2(p.x+.56*p.y,p.y-.51*p.x);
  float fine=sin(dot(ripple,vec2(3.1,13.24))+a.g*4.7+phase.z);
  float streak=smoothstep(.632,.961,a.r*.47+b.g*.35+.23*c.r+fine*.063);
  float glimmer=streak*pow(sat(dot(r,sunDir)),6.)*(.58+.39*small);
  float reflected=clamp(.095+f*.858+small*.04,0.,.969);
  vec3 water=mix(transmitted,image,reflected);
  water+=glimmer*vec3(.53,.524,.483)*occlusion*(1.-night);
  water=mix(water,water*vec3(.779,.847,.915),.47*(1.-occlusion));
  water=mix(water,water*vec3(.537,.477,.634)+vec3(.079,.017,.065),afternoon*.688);
  float scintillation=.32+.71*abs(a.r*2.-1.)+.13*sin(ripple.x*.87+ripple.y*.411+phase.z)*small;
  float trail=pow(sat(dot(r,sunDir)),13.);
  water+=vec3(.595,.229,.053)*orange*scintillation+vec3(.107,.041,.036)*trail*afternoon*(.42+b.b);
  water+=vec3(.088,.033,.049)*afternoon*(streak+a.b*.26);
  water+=mix(vec3(1.,.893,.717),vec3(1.,.521,.132),afternoon)*silver*occlusion*(1.-night);
  float trace=shallow*pow(sat(lap*.5+.5),8.)*smoothstep(.36,.72,a.g+b.b*.32);
  water+=vec3(.085,.11,.10)*trace*(1.-.77*night);
  gl_FragColor=vec4(haze(water,dist,.00048),1.);
}`;async function ht(e,o,t,s){let[l,a]=await Promise.all([Promise.all(["Grain.asset","89.png","90.png","91.png","95.png","96.png","124.png","92.png"].map(o)),$(t+"lake/bed.bin.gz")]),[c,v,x,h,P,n,y,f]=l,i=new ie(new Uint8Array(a),1281,1281,Ze);i.minFilter=i.magFilter=ae,i.needsUpdate=!0,s(i);let b=Ce(await it());b.needsUpdate=!0,b.anisotropy=4,s(b);let g={...e};for(let[D,U]of Object.entries({grain:c,stone:v,board:x,tile:h,stucco:P,pebble:n,paving:y,ash:f,bed:i,_MainTex:b}))g[D]={value:U};let d=(D,U)=>new X({name:"D04 • "+D,defines:{[D.toUpperCase()]:1},uniforms:g,vertexColors:!0,side:pe,vertexShader:Wt,fragmentShader:U}),B=d("Shore",mt),u=d("Garden",jt),M=d("Water",Nt),L=d("Glazing",qt);return Object.assign(L,{transparent:!0,depthWrite:!1,blending:ye}),{Shore:B,Garden:u,Water:M,Glazing:L,Skiff:d("Skiff",mt),bed:i.image.data}}function zt(e){let o=e.uTime.value,t=s=>-Math.sqrt(9.81*s)*o%(Math.PI*2);e.phase.value.set(t(1.44),t(3.02),t(6.26),t(12.68)),e.drift.value.set(o*.348%62.5,o*.215%62.5)}function Rt(e=[]){let o=new Map,t=l=>Math.floor(l/3.5);function s(l,a,c,v,x,h,P,n,y){let f=v-l,i=h-c,b=P-l,g=y-c,d=f*g-i*b;if(Math.abs(d)<1e-10)return;let B={ax:l,ay:a,az:c,u:f/d,v:i/d,w:b/d,q:g/d,by:x-a,cy:n-a};for(let u=t(Math.min(l,v,P)-.003);u<=t(Math.max(l,v,P)+.003);u++)for(let M=t(Math.min(c,h,y)-.003);M<=t(Math.max(c,h,y)+.003);M++){let L=u*1e4+M;o.has(L)||o.set(L,[]),o.get(L).push(B)}}for(let[l,a,c,v,x,h,P,n,y,f,i,b]of e)s(l,a,c,v,x,h,P,n,y),s(l,a,c,P,n,y,f,i,b);return(l,a,c)=>{let v=o.get(t(l)*1e4+t(a));if(!v)return-1/0;let x=-1/0;for(let h of v){let P=l-h.ax,n=a-h.az,y=P*h.q-n*h.w,f=n*h.u-P*h.v;if(y<-43e-5||f<-43e-5||y+f>1.00043)continue;let i=h.ay+y*h.by+f*h.cy;i<=c+.3101&&i>x&&(x=i)}return x}}var We=1.72,he=.29,dt=.31,ce=e=>Math.floor(e/3);function ut(e,o,t,s){let l=o-e.x,a=t-e.z,c=Math.max(0,Math.abs(l*e.c-a*e.s)-e.w),v=Math.max(0,Math.abs(l*e.s+a*e.c)-e.d);return c*c+v*v<s*s}function Ot(e,o){let t=Rt(o?.faces);o&&(e=[...e.filter(n=>!o.remove?.includes(n[8])),...o.boxes]);let s=new Map,l=e.map(([n,y,f,i,b,g,d,B,u])=>{let M=Math.cos(d),L=-Math.sin(d),D={x:n,z:-f,w:i/2,d:g/2,bottom:y-b/2,top:y+b/2,c:M,s:L,name:B,id:u},U=(Math.abs(M*i)+Math.abs(L*g))/2+.61,z=(Math.abs(L*i)+Math.abs(M*g))/2+.61;for(let r=ce(n-U);r<=ce(n+U);r++)for(let w=ce(-f-z);w<=ce(-f+z);w++){let p=r*1e4+w;s.has(p)||s.set(p,[]),s.get(p).push(D)}return D}),a=(n,y)=>s.get(ce(n)*1e4+ce(y))||[];function c(n,y,f,i,b=he){return a(n,y).find(g=>g.top>f+1e-4&&g.bottom<i-1e-4&&ut(g,n,y,b))}function v(n,y,f,i=he){let b=t(n,y,f);for(let g of a(n,y))g.top<=f+dt+1e-4&&g.top>b&&ut(g,n,y,i)&&(b=g.top);return b}function x(n,y,f){let i=v(n,y,f);return i<f-.48||i<-1.54&&t(n,y,f)<-12.02||c(n,y,i,i+1.74)||v(n,y,f,.037)<f-.49?null:i}function h(n,y,f){let i=x(y,f,n.y-We);return i===null?!1:(n.x=y,n.z=f,n.y=i+We,!0)}function P(n,y,f){let i=Math.max(1,Math.ceil(Math.hypot(y,f)/.048));for(let b=0;b<i;b++)if(!h(n,n.x+y/i,n.z+f/i)){let g=n.x+y/i,d=n.z+f/i,B=n.y-We,u=c(g,d,B+dt,B+1.74);if(u){let M=(g-u.x)*u.c-(d-u.z)*u.s,L=(g-u.x)*u.s+(d-u.z)*u.c,D=M-Math.max(-u.w,Math.min(M,u.w)),U=L-Math.max(-u.d,Math.min(L,u.d)),z=Math.hypot(D,U),r=(he+1e-5-z)/z;if(z>0&&r>=0&&h(n,g+r*(D*u.c+U*u.s),d+r*(U*u.c-D*u.s)))continue}y&&h(n,n.x+y/i,n.z),f&&h(n,n.x,n.z+f/i)}}return{all:l,outdoor:t,overlaps:c,floorAt:v,support:x,move:P}}var Et=`
uniform sampler2D ridgeMap,cloudArt;
float ringDistance(vec2 o,vec2 d,float r){
 float b=dot(o,d);
 return -b+sqrt(max(0.,r*r-dot(o,o)+b*b));
}
vec4 cloudBank(float az,float lift,float clusters,float off,float height,float seed){
 float a=az*clusters+off;
 float r=h21(vec2(mod(floor(a),clusters),seed));
 float q=mix(.48,1.04,r);
 vec2 uv=vec2(.5+(fract(a)-.5)/(.64+.33*r),(lift-.021-r*.024)/(height*q));
 if(r<.46)uv.x=1.-uv.x;
 vec4 c=texture(cloudArt,clamp(uv,.002,.998));
 c.a*=smoothstep(.015,.078,min(uv.x,1.-uv.x))*smoothstep(.0,.132,uv.y)*(1.-smoothstep(.966,1.,uv.y));
 return c;
}
vec3 skyline(vec3 c,vec3 D){
 vec2 o=cameraPosition.xz-vec2(-25.,-451.);
 float e=max(.0001,length(D.xz));
 vec2 d=D.xz/e;
 float t=ringDistance(o,d,2042.);
 vec2 hit=(o+t*d)/2042.;
 float az=atan(hit.x,-hit.y)*.159154943+.5;
 float elev=(cameraPosition.y+12.10+t*D.y/e)/2042.;
 if(elev>.92)return c;
 float facing=max(0.,dot(D,sunDir));
 float amber=pow(facing,17.);
 float nearLake=smoothstep(69.,202.,-cameraPosition.z+max(0.,cameraPosition.y-27.)*1.4);
 nearLake=max(nearLake,smoothstep(21.,51.,abs(cameraPosition.y+12.10)-12.10)*smoothstep(.23,.77,-D.z));
 float dusk=afternoon*(.42+.58*nearLake);
 float high=smoothstep(.05,.72,elev);
 vec3 clearSky=mix(vec3(.533,.781,.98),vec3(.133,.455,.798),high);
 c=mix(c,clearSky,.177*(1.-night));
 vec3 rose=mix(vec3(.933,.423,.27),vec3(.155,.116,.335),smoothstep(.067,.315,elev));
 c=mix(c,rose+vec3(.267,.103,.055)*amber,.91*dusk*(1.-smoothstep(.46,.92,elev)));
 vec4 cumulus=cloudBank(az,elev,8.,.04,.407,221.);
 vec4 lowCloud=cloudBank(az,elev,14.,.67,.288,89.);
 vec3 art=mix(lowCloud.rgb,cumulus.rgb,cumulus.a);
 float a=max(cumulus.a,.77*lowCloud.a);
 float white=smoothstep(.28,.986,art.r);
 vec3 day=art*vec3(.97,.97,.98)+vec3(.032,.05,.055);
 vec3 twilight=mix(vec3(.201,.172,.358),vec3(1.,.546,.327),pow(white,2.86));
 twilight+=vec3(.37,.18,.079)*amber*white;
 vec3 cloud=mix(mix(day,twilight,dusk),art*vec3(.138,.187,.352),night);
 c=mix(c,cloud,a*.936);
 c+=vec3(1.,.523,.208)*dusk*(.263*pow(facing,128.)+.276*pow(facing,700.)+1.42*smoothstep(.99978,.999888,facing));
 float moon=dot(D,normalize(vec3(-.391,.314,-.866)));
 c+=vec3(.74,.849,1.)*night*(.32*pow(max(0.,moon),95.)+.98*smoothstep(.99974,.999835,moon));
 float h=az*4.+.516+.061*sin(az*25.1327+.397)+.049*sin(az*31.416);
 float bend=.021*cos(az*62.8319+.78)+.009*sin(az*113.097+.623);
 float u=.018+.964*(1.-abs(fract(h*.5)*2.-1.));
 // Aerial ridge sampling starts here. On the upper lookout the rays dip
 // below the original horizon card. Roll into the remaining forest texels
 // instead of stretching its last scanline. Keep low views exactly as authored.
 float altitude=smoothstep(83.,155.,cameraPosition.y);
 float row=.353+elev*1.461+bend;
 float k=row-.314;
 float forest=.314+.5*(k+sqrt(k*k+.00234));
 float mapY=mix(clamp(row,.367,.953),min(.953,forest),altitude);
 vec4 mountains=texture(ridgeMap,vec2(u,mapY));
 // End aerial ridge sampling.
 vec3 rock=mountains.rgb;
 float sunFog=amber*.23+smoothstep(.05,.217,elev)*.139;
 rock=mix(rock*vec3(.878,.899,.922),vec3(.642,.789,.92),sunFog+.152);
 vec3 duskRock=mountains.rgb*vec3(.451,.283,.39)+vec3(.059,.036,.141);
 duskRock+=vec3(.329,.143,.091)*amber*smoothstep(.092,.202,elev);
 rock=mix(mix(rock,duskRock,dusk),rock*vec3(.182,.245,.41)+vec3(.013,.016,.066),night);
 // Aerial mist starts here. Distant silhouettes are seen through more
 // air than the closer, fully modelled tree belt at this altitude.
 float atmosphere=altitude*(1.-smoothstep(-.046,.202,elev));
 vec3 distant=mix(mix(vec3(.491,.687,.842),vec3(.374,.293,.488),dusk),vec3(.071,.117,.218),night);
 rock=mix(rock,distant,.713*atmosphere);
 // End aerial mist.
 vec3 result=mix(c,rock,smoothstep(.33,.77,mountains.a));
 vec3 violet=result*vec3(.762,.458,.862)+vec3(.085,.018,.083);
 float halo=exp(-19.*abs(elev-.159))*amber;
 violet+=vec3(.37,.135,.017)*halo;
 return mix(result,violet,dusk*.964);
}
`;function Ht(e){return e.replace("varying vec3 ray;",Et+`
varying vec3 ray;`).replace(/float dusk=.*?;/,"float dusk=afternoon*.41;").replace("gl_FragColor=vec4(c,1.);","gl_FragColor=vec4(skyline(c,D),1.);")}var It=`
if(k==20.){
        vec2 uv=vec2(wall.x*.366,wall.y*.41)+vec2(.109*sin(p.y*1.91),.069*cos(wall.x*.744));
        vec3 tone=mural(_Fieldstone,uv);
        float moss=smoothstep(.54,.72,(.33*b.r+.24*a.r+.24*a.g+.19*a.b)+.065+.032*sin(p.z));
        tone=mix(tone,tone*vec3(.78,1.03,.28),moss);
        float wet=1.-smoothstep(-1.56,-1.21,p.y+.085*(a.r-.5));
        lit=tone*light*(1.+blot*.26+fleck*.16-wet*.327);
        lit+=vec3(.14,.18,.10)*wet;
        lit*=.75+.25*(1.-smoothstep(-.26,-.145,p.y));
    }
    if(k==21.||k==23.){
        vec2 uWood=k==23.?plane.yx:plane;
        vec3 wood=mural(_Boards,uWood*vec2(.565,.214));
        lit=wood*light*mix(vec3(.9,.94,1.02),col*1.69,.48)*(1.+blot*.15);
    }
    if(k==1.||k==12.){
        lit*=1.+fleck*.46+blot*.212;
        lit*=.59+mural(_Fieldstone,plane*.266)*.774;
        float moss=smoothstep(.59,.68,b.r*.6+a.g*.22+a.r*.18+(k==12.?.095:0.));
        lit=mix(lit,vec3(.48,.60,.18)*light,moss*.86);
    }
    if(k==2.)lit*=mural(_Stucco,plane*.359)*vec3(1.033,1.093,1.159)*(1.+fleck*.217+blot*.146);
    if(k==3.){
        vec2 grain=vec2((p.x+p.z)*1.7,p.y*.097);
        if(abs(n.y)>.8)grain=p.xz*vec2(1.7,.12);
        vec4 lines=texture(_Grain,grain);
        lit*=1.+dot(lines-.5,vec4(.28,.2,.11,.04))+blot*.18;
        lit*=.49+mural(_Boards,plane*vec2(.634,.239))*vec3(1.07,1.34,1.58);
    }
    if(k==4.||k==10.){
        vec4 twig=texture(_Grain,u*.41+vec2(p.y*.172,0.));
        float leaves=dot(twig.rgb-.5,vec3(.61,.54,.47));
        float value=saturate(.43+nl*.22+n.y*.19+fleck*1.26+blot*.39+leaves*.62);
        value=mix(value,floor(value*4.5)*.237,.34);
        if(k==4.)if((.295+leaves+.25*abs(dot(n,view)))<0.)discard;
        value*=mix(.38,1.,shade);
        lit=col*mix(vec3(.40,.62,.83),vec3(1.29,1.18,.86),value);
        lit+=vec3(.236,.174,.045)*smoothstep(.71,.84,value)*shade;
        lit*=1.+fleck*.37+leaves*.34;
    }
    if(k==5.){
        vec2 tileUV=vec2(wall.x/.222,p.y/.141);
        vec2 cells=fract(tileUV/vec2(6.,7.));
        vec2 sheet=vec2(.013,.127)+cells*vec2(.807,.754);
        vec3 slate=pow(textureGrad(_Ceramic,sheet,dFdx(tileUV)*.123,dFdy(tileUV)*.123).rgb,vec3(1.));
        lit=slate*light*col*vec3(3.16,2.84,2.27)*(1.+fleck*.16+blot*.097);
        lit+=pow(saturate(dot(reflect(-view,n),sun)),19.)*.27*shade;
    }
    if(k==6.){
        vec2 roadUV=p.xz*.286+vec2(.026,.015)*(b.rg-.5);
        vec3 asphalt=mural(_Asphalt,roadUV);
        vec3 road=mix(asphalt*vec3(1.27,1.142,1.057),col,.346);
        float bridge=(abs(p.z-p.x*.194)<1.35&&abs(p.x)<6.49)?1.:0.;
        float water=b.r*.41+b.g*.23+a.r*.22+a.g*.14+.034*bridge+.04*(asphalt.r-.34);
        float m=smoothstep(.494,.53,water);
        float fresnel=pow(1.-saturate(dot(n,view)),1.49);
        vec4 v_patch=texture(_Grain,p.xz*vec2(.56,.49)+b.rg*.033);
        float dapple=a.r*.36+a.g*.24+b.g*.27+v_patch.g*.13;
        float shadeleaf=smoothstep(.448,.559,dapple);
        float hot=smoothstep(.505,.592,dapple)*shade;
        lit=road*light*(1.07+fleck*.24+blot*.184)*mix(vec3(.717,.735,.812),vec3(1.11,1.013,.969),shadeleaf);
        vec3 pool=reflected*vec3(1.093,1.067,1.031)+vec3(.035,.042,.028);
        lit=mix(lit,pool,m*(.21+.616*fresnel)*(.48+.52*planar));
        lit+=vec3(.511,.461,.378)*hot+vec3(.072,.053,.027)*shade;
        float rim=1.-smoothstep(.002,.008,abs(water-.515));
        lit+=rim*vec3(.098,.076,.043)*shade;
        lit+=vec3(1.,.954,.823)*pow(saturate(dot(reflect(-view,n),sun)),29.)*m*shade*.84;
    }
    if(k==7.){
        float patina=smoothstep(.56,.645,a.g*.52+a.r*.24+a.b*.24);
        lit=mix(lit,vec3(.67,.375,.19)*light,patina*.86);
        lit+=pow(saturate(dot(reflect(-view,n),sun)),29.)*.6*shade;
    }
    if(k==8.){
        vec3 ray=reflect(-view,n);
        vec2 w=vec2(dot(ray,vec3(.74,0.,.81)),ray.y);
        vec4 lamp=texture(_Grain,w*.33+wall*.012);
        float sk=smoothstep(-.087,.187,ray.y+.26*(lamp.g-.5)+.36*(lamp.r-.5));
        vec3 reflectedSky=mix(vec3(.069,.106,.13),vec3(.52,.743,.94),sk);
        float sheen=pow(saturate(1.-dot(n,view)),2.);
        float blinds=.5+.5*sin(61.*wall.x+lamp.r*8.);
        vec3 curtains=vec3(.712,.598,.439)*blinds*smoothstep(.56,.63,b.r+.18*(a.r-.5));
        vec3 bush=mix(vec3(.122,.217,.175),vec3(.45,.502,.142),smoothstep(.39,.641,lamp.r*.5+lamp.g*.5));
        reflectedSky=mix(reflectedSky,bush,saturate(1.-abs(ray.y+.05)*4.)*smoothstep(.47,.7,lamp.g+.14*(lamp.b-.5)));
        lit=mix(col*light*.76+curtains*.46,reflectedSky,.334+.49*sheen)+.048*direct;
    }
    if(k==9.)lit=col;
    if(k==11.){
        vec4 woods=texture(_Grain,p.xz*.0065+p.y*.0032);
        float val=nl*.48+blot*.68+fleck*.52+dot(woods-.5,vec4(.56,.55,.31,.14));
        lit=col*mix(vec3(.46,.68,.89),vec3(1.44,1.28,1.16),smoothstep(-.04,.68,val));
        lit+=vec3(.21,.18,.05)*smoothstep(.55,.92,val);
        lit=mix(lit,vec3(.476,.752,.996),1.-exp(-dist*.00048));
    }
    if(k==13.){
        float ripple=abs(texture(_Grain,u*.32+vec2(.012,.02)*uTime).g-a.r);
        lit*=.93+blot*.32+fleck*.32;
        if(p.y< -1.988)lit=mural(_Pebbles,plane*.302+b.rg*.047)*light*vec3(.913,1.058,1.066);
        float waterShade=texture(_Grain,p.xz*vec2(.105,.207)+vec2(-.01,uTime*.022)).g;
        lit*=vec3(.71,.789,.761)*(.943+.37*(waterShade-.411));
        lit+=vec3(.196,.169,.081)*(1.-smoothstep(.008,.102,ripple))*shade;
    }

    if(k==15.||k==16.){
        vec4 ripple=texture(_Grain,p.xz*(k==15.?vec2(.0014,.006):vec2(.018,.15))+uTime*.008);
        float glint=smoothstep(.586,.786,ripple.g*.76+ripple.r*.24);
        lit=col*(.98+.12*blot+.34*(ripple.g-.5))+glint*.67;

    }
    if(k==17.)lit=col*(.84+fleck*.7+.18*sin(uTime*4.+p.z*12.));
    if(k==44.){
        vec3 raw=mural(_Cypress,plane*vec2(.376,1.126)+.017*b.rg);
        float gray=dot(raw,vec3(.211,.711,.078));
        vec3 desk=mix(raw,vec3(gray),.217)*vec3(1.331,1.138,1.006);
        lit=mix(desk,col,.392)*light*(1.+.093*blot+.103*fleck);
    }
    if(k==24.){
        vec3 oak=mural(_Cypress,plane*vec2(.415,.435));
        lit=oak*light*(.497+col*.696)*(1.+.18*blot+.08*fleck);
        vec3 halfway=normalize(view+sun);
        lit+=pow(saturate(dot(halfway,n)),32.)*shade*vec3(.448,.389,.24);
    }
    if(k==25.){
        vec3 rush=mural(_Rush,plane*.847);
        lit=light*mix(rush*vec3(1.15,1.05,1.13),col,.448)*(1.+.071*fleck);
    }
    if(k==26.)lit=col*light*(1.+fleck*.148+blot*.054);
    if(k==27.)lit=col*(1.074+.054*fleck);
    if(k==30.)lit=mix(col*light,col,.39);
    if(k==32.){
        vec2 motif=fract(plane*17.)-.5;
        float rho=length(motif),angle=atan(motif.y,motif.x);
        float d=abs(rho-.29+.062*cos(angle*5.));
        lit+=light*saturate((.054-d)*29.)*vec3(.186,.251,.289)*saturate(1.-fwidth(rho)*4.5);
        lit*=.942+.13*a.a;
    }
    if(k==33.)lit=col*light+pow(saturate(dot(view,n)),18.)*.24+pow(saturate(1.-dot(view,n)),3.)*.49;
    if(k==34.)lit*=.965+.246*fleck+.109*blot;
    if(k==35.)lit=light*art(_Asanoha,panelUV*.989+.006)*vec3(1.16,1.127,1.128)*(.57+col*1.324);
    if(k==36.)lit=light*(.413*col+.688*mural(_Terrazzo,plane*.745));
    if(k==37.){
        vec3 w=objectP;
        vec3 N=normalize(objectN);
        float nearest=abs(w.x-1.555*round(w.x/1.555));
        float seam=min(min(abs(w.y-.34),abs(w.y-.68)),abs(w.y-1.016));
        float joint=saturate((1.-smoothstep(.046,.157,nearest))*(1.-smoothstep(.024,.093,seam))+.72*(1.-smoothstep(.169,.36,w.y)));
        vec2 steelUV=vec2(w.x-.323*w.y+.516*w.z,w.y+.791*w.z);
        vec3 paint=mural(_BluePaint,steelUV*1.692);
        vec4 chips=texture(_Grain,steelUV*vec2(2.014,2.731));
        vec4 detail=texture(_Grain,steelUV*6.293);
        vec4 etched=texture(_Grain,steelUV*vec2(.906,13.17));
        float patina=dot(chips.rgb,vec3(.39,.298,.169))+.143*detail.r+.064*(detail.g-.51)+.041*joint;
        float worn=smoothstep(.555,.596,patina);
        float oxide=smoothstep(.589,.641,patina);
        float edge=(1.-smoothstep(.002,.019,abs(.573-patina)))*.63;
        vec3 enamel=paint*vec3(1.083,.975,1.041)+vec3(.052,.022,.019);
        vec3 brass=mix(vec3(.877,.557,.264),vec3(.439,.212,.128),oxide);
        vec3 base=mix(enamel,brass,worn);
        base+=vec3(.36,.302,.167)*edge;
        float sky=smoothstep(-.197,.727,N.y);
        float skyArc=smoothstep(.398,.921,reflect(-view,n).y);
        float rim=pow(1.-saturate(abs(dot(view,n))),3.);
        float aa=1.-smoothstep(.006,.038,fwidth(w.x)+fwidth(w.y)+fwidth(w.z));
        float cut=smoothstep(.682,.827,etched.r+.145*(chips.b-.457))*aa;
        float glint=pow(saturate(dot(reflect(-view,n),sun)),32.)*shade;
        float scratch=(.72*sky+.27)*cut;
        float ochre=1.-.389*joint;
        vec3 env=mix(vec3(.536,.674,.753),vec3(1.153,1.134,1.097),saturate(.568*direct+.673*sky));
        lit=base*env*ochre*(.989+.453*(detail.g-.5)+.174*(chips.r-.483));
        lit+=vec3(.171,.148,.131)*skyArc*(1.-.772*worn)+vec3(.86,.838,.644)*glint;
        lit+=vec3(.13,.18,.17)*rim+vec3(.343,.287,.217)*scratch;
        lit+=vec3(.172,.114,.081)*pow(saturate(N.y),13.)*(.421+.579*shade);
    }
    if(k==91.){
        vec3 w=objectP;
        vec4 aggregate=texture(_Grain,wall*.842);
        vec4 runs=texture(_Grain,vec2(w.x*1.971,w.y*.19));
        float wave=aggregate.r*.23+aggregate.g*.247+runs.r*.297+runs.g*.226;
        float dirt=smoothstep(.428,.563,wave+.111*(.28-w.y));
        float stain=.728*smoothstep(.52,.696,runs.r*.379+runs.g*.418+aggregate.g*.203);
        vec3 pigment=mix(vec3(.643,.659,.633),vec3(.468,.476,.41),dirt);
        pigment=mix(pigment,vec3(.29,.277,.212),stain);
        float form=abs(fract((w.x+.042)*.804)-.5);
        pigment*=.982+.41*(aggregate.b-.5)+.271*fleck;
        pigment*=.854+.146*smoothstep(.002,.018,.5-form);
        float mold=.47+.57*smoothstep(-.522,-.15,p.y);
        lit=pigment*mold*(.284+.92*light);
        lit+=vec3(.058,.064,.045)*smoothstep(.693,.74,runs.g);
        lit*=.812+.188*saturate(n.y+.746);
    }
    if(k==92.){
        vec4 rock=texture(_Grain,u*.873);
        vec4 speck=texture(_Grain,u*3.78);
        vec3 wetStone=mural(_Fieldstone,plane*.689+.049*rock.rg);
        float cover=.252*rock.r+.256*a.g+.211*rock.g+.114*speck.r+.167*speck.g;
        float above=smoothstep(-1.537,-1.389,p.y+.158*(cover-.473));
        float moss=smoothstep(.493,.569,cover+.065*max(n.y,0.))*above;
        float bright=smoothstep(.398,.621,rock.g*.511+speck.r*.231+speck.g*.258);
        vec3 lichen=mix(vec3(.231,.281,.105),vec3(.697,.746,.127),bright);
        vec3 base=mix(wetStone*.736,lichen,moss);
        lit=base*light*(.993+.628*(speck.b-.5)+.351*(rock.b-.5));
        lit+=vec3(.427,.395,.283)*pow(saturate(dot(reflect(-view,n),sun)),14.)*shade*(1.-.738*moss);
        lit+=vec3(.161,.202,.202)*pow(saturate(1.-abs(dot(view,n))),3.);
        lit+=vec3(.173,.169,.102)*smoothstep(.642,.737,speck.g)*above;
    }
    if(k==93.){
        vec4 grit=texture(_Grain,u*5.42);
        float gold=smoothstep(.473,.582,grit.g*.42+a.g*.26+grit.r*.32);
        lit=col*light*(.928+.364*gold+.268*(grit.b-.5));
        lit+=vec3(.759,.547,.319)*pow(saturate(dot(reflect(-view,n),sun)),25.)*shade;
        lit+=vec3(.324,.288,.224)*pow(saturate(1.-abs(dot(n,view))),3.3);
    }
    if(k==38.){
        vec2 grid=wall*vec2(2.61,3.26);
        vec2 bar=abs(fract(grid)-.5);
        float lattice=smoothstep(.438,.488,max(bar.x,bar.y));
        vec3 room=col+vec3(.06,.09,.12)*a.r;
        room+=vec3(.47,.217,.022)*smoothstep(.56,.715,b.g);
        lit=mix(room*.954,vec3(.26,.201,.184),lattice*.84);
        lit=mix(lit,vec3(.38,.62,.88),.07+.37*pow(1.-abs(dot(view,n)),2.));
    }
    if(k==40.){
        vec4 ripple=texture(_Grain,p.xz*vec2(.117,.513)-vec2(.003,.061)*uTime);
        lit=vec3(.279,.511,.562)+.146*(ripple.r-.486)+.29*smoothstep(.594,.711,ripple.g);
    }
    if(k==55.){
        vec4 warp=texture(_Grain,p.xz*2.21+p.y*.33);
        lit=col*light*(.973+.14*warp.g+.083*(warp.b-.5))+.012;
        lit+=.073*pow(1.-saturate(dot(n,view)),2.);
    }
    if(k==31.)lit=col*light+pow(saturate(dot(reflect(-view,n),sun)),33.)*shade*.53;
    if(k==19.){
        vec3 w=objectP;
        vec2 q=vec2(w.x-3.11*round(w.x/3.11),w.y-1.185)/.074;
        vec2 cells=q*vec2(9.06,10.457);
        cells.x+=floor(cells.y)*.5;
        vec2 h=abs(fract(cells)-.5);
        float facet=max(h.x,h.y*.866+h.x*.456);
        float face=fract(sin(dot(floor(cells),vec2(.872,3.128)))*187.19);
        float aa=1.-smoothstep(.127,1.42,max(fwidth(cells.x),fwidth(cells.y)));
        float shine=pow(saturate(1.-facet*1.49),3.);
        float lip=1.-smoothstep(.781,1.,length(q));
        float red=1.-smoothstep(.472,1.01,length(q+vec2(.137,-.321)));
        vec3 gold=mix(vec3(.621,.29,.07),vec3(.971,.648,.121),.31+.628*red);
        float faceLight=mix(.45,face,aa);
        lit=gold*(.618+.669*faceLight)*(.67+.334*lip);
        lit+=aa*(shine*vec3(.629,.54,.26)+vec3(.162,.11,.035)*(1.-smoothstep(.338,.498,facet)));
        vec2 offset=view.xy*.311;
        float d=length(q-vec2(-.315,.374)+offset);
        float flare=exp(-d*d*9.42);
        float fire=exp(-d*d*104.1)+.934*exp(-pow(length(q+offset+vec2(-.321,.394)),2.)*45.);
        lit+=vec3(.41,.29,.13)*flare+vec3(.988,.871,.715)*fire;
        lit+=vec3(.111,.061,.011)*saturate(dot(n,sun));
        lit*=.843+.162*lip;
    }
`,Yt=`
vec3 roomContact(vec3 p,vec3 n,vec3 col){
    if(n.y<.373)return col;
    vec4 tile=vec4(-36.,-28.,92.,0.);
    float h=0.;
    if(p.y>.08){
        if(p.z>90.&&p.x< -10.){
            if(p.y>14.68){tile=vec4(-63.,124.,45.,6.);h=14.75;}
            else if(p.y>11.){tile=vec4(-63.,126.,45.,5.);h=11.112;}
            else if(p.y>=7.4){tile=p.x< -62.?vec4(-89.,108.,41.,4.):vec4(-63.,121.,48.,14.);h=7.482;}
            else{tile=vec4(-95.,78.,84.,3.);h=7.14;}
        }else if(p.z>52.&&p.x>22.){
            if(p.y>12.69){tile=vec4(56.,93.,17.,13.);h=12.75;}
            else if(p.y>12.35){tile=vec4(48.,83.,14.,12.);h=12.413;}
            else if(p.y>11.49){tile=vec4(40.,76.,42.,2.);h=11.568;}
            else if(p.y>7.6){tile=vec4(30.,65.,18.,11.);h=7.662;}
            else if(p.y>4.43){tile=vec4(30.,65.,27.,10.);h=4.512;}
            else{tile=vec4(21.,53.,40.,1.);h=4.092;}
        }else if(p.x>18.&&p.z>10.){
            if(p.y>.3){tile=vec4(19.,14.,12.,15.);h=.349;}
            else{tile=vec4(18.,10.,14.,9.);h=.118;}
        }else if(p.y>3.23){tile=vec4(10.,-4.,11.,8.);h=3.303;}
        else{tile=vec4(10.,-4.,11.,7.);h=.329;}
    }
    vec2 uv=(p.xz-tile.xy)/tile.z;
    float amt=(1.-smoothstep(.016,.071,abs(p.y-h)))*saturate(n.y);
    if(amt>.001&&min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))>.001){
        float q=texture(_ContactDepth,vec3(uv,tile.w)).r;
        col*=1.-amt*q*vec3(.659,.616,.521);
    }
    return col;
}
`,Zt=`
vec4 c=texture(_MainTex,st);
    float alpha=saturate((c.a-.40)/max(.06,fwidth(c.a))+.58);
    if((alpha-.32)<0.)discard;
    float d=distance(wp,eyeP);
    vec3 ink=c.rgb;
    vec3 hue=vec3(.183,.023,-.19)*(tint.g-.5);
    if(_Art==82.)hue=vec3(.29,-.085,.054)*(tint.g-.5);
    float sh=vis;
    vec3 light=mix(vec3(.615,.724,.874),vec3(1.125,1.067,1.002),sh);
    if(_Art==85.){
        if((smoothstep(.012,.068,min(st.x,1.-st.x))+.46*tint.b-.497)<0.)discard;
    }
    if(_Art<=86.||_Art==106.||_Art==107.||_Art==119.||_Art==120.){
        float ao=mix(.765,1.045,smoothstep(0.,.84,tint.b));
        ink=ink*light*ao*(tint.r/.641)*(1.+hue);
        ink=mix(ink,vec3(.49,.745,.96),1.-exp(-max(0.,d-12.)*(_Art==85.?.00156:.00229)));
    }else if(_Art==117.||_Art==118.){
        float f=_Art==117.?.13:.09;ink=mix(ink*(tint.r/.641),vec3(.612,.794,.996),f);
        if(_Art==118.)ink=ink*vec3(.923,1.009,1.041);
        if((min(st.x,1.-st.x)-.008-(1.-st.y)*.009)<0.)discard;
    }else if(_Art==87.){
        ink=mix(ink*vec3(1.034,1.013,.981),vec3(.55,.739,.933),saturate(d*.00051));
    }else if(_Art==88.)ink=mix(ink*vec3(1.014,1.029,1.07),vec3(.706,.815,1.),.089);
    else{
        vec3 shade=mix(vec3(.877,.811,.778),vec3(1.071,1.03,.994),sh);
        ink*=shade*(tint.r/.641);
        if(_Art==105.||_Art==108.)ink*=.948+.056*cos(st.x*77.1);
        if(_Art==127.||_Art==126.){
            vec2 uv=wp.yz+wp.xx*vec2(.826,-.456);
            float dapples=sin(uv.x*19.154+1.366*sin(uv.y*11.894))+cos(uv.y*16.53+1.647*cos(uv.x*27.12));
            ink*=vec3(1.036,1.049,1.063)+vec3(.097,.086,.064)*smoothstep(.87,1.76,dapples);
            ink-=max(vec3(0.),ink-.96)*.713;
        }
        ink=mix(ink,vec3(.49,.745,.96),1.-exp(-max(0.,d-12.)*.00237));
    }
`,Jt=`
float bowWave(vec2 p,vec2 rock,float r,float motion,float rough){
    vec2 delta=(p-rock)/vec2(1.,.813);
    float rho=length(delta)/r;
    vec2 direction=delta/max(length(delta),.001);
    float curve=rho-.09*direction.y+.054*direction.x*direction.y+.087*rough;
    float aa=clamp(fwidth(curve),.008,.16);
    float crest=1.-smoothstep(.019,.064+aa,abs(curve-1.054));
    float outside=curve-1.218-.044*sin(motion+direction.x*4.73);
    crest+=.69*(1.-smoothstep(.009,.059+aa,abs(outside)));
    float flicker=smoothstep(.177,.815,.609+.362*sin(7.36*direction.x+4.19*direction.y+motion)+rough);
    return crest*flicker*(1.-smoothstep(.055,.159,aa));
  }
  vec4 river(){
    vec2 p=wp.xz;
    float t=uTime;
    float reach=(1.-smoothstep(51.,63.,p.y))*smoothstep(-32.,-21.,p.y);
    vec3 view=normalize(eyeP-wp);
    float depthAngle=saturate(abs(view.y));
    float f=pow(1.-depthAngle,2.32);
    vec2 flow=p;
    flow.x+=.067*sin(.591*p.y+.226*t)+.049*sin(1.637*p.y-.387*t);
    flow.y+=.611*sin(.074*p.y+.263*p.x);
    vec4 a=texture(_Grain,flow*vec2(.137,.311)+vec2(.002,-.099)*t);
    vec4 b=texture(_Grain,flow*vec2(.069,.088)+vec2(.009,-.031)*t+.024*a.rg);
    vec4 c=texture(_Grain,flow*vec2(.326,.629)+vec2(-.018,-.176)*t+.043*b.rg);
    vec4 d=texture(_Grain,flow*vec2(.607,1.34)+vec2(.041,-.356)*t+.065*a.gr);
    vec2 slope=(a.rg-.5)*.091+(b.rb-.5)*.046+(c.rg-.5)*.057+(d.gr-.5)*.031;
    vec2 uv=riverUV();
    
    

    vec2 distortion=slope*vec2(.56,1.61)*(.82+.37*f);
    distortion*=1.-reach*.334;
    vec3 refl=pow(lodSample(_AonagiV3Reflection,vec4(saturate(uv+distortion),0.,.437)).rgb,vec3(2.2));
    vec3 other=pow(lodSample(_AonagiV3Reflection,vec4(saturate(uv+distortion*.63+vec2(.004,-.003)),0.,1.18)).rgb,vec3(2.2));
    refl=mix(refl,other,.286);
    float sun=vis;
    vec2 drift=vec2(b.r+c.r-.904,a.g+b.g-.931);
    vec3 wave=normalize(vec3(slope.x*3.916,1.,slope.y*4.733));
    vec3 skyRay=reflect(-view,wave);
    vec3 sky=mix(vec3(.097,.247,.327),vec3(.171,.497,.769),saturate(.513+skyRay.y*.53));
    float horizon=smoothstep(.211,.467,depthAngle);
    vec3 fallback=mix(sky,vec3(.043,.149,.186),horizon);
    refl=mix(fallback,refl,_AonagiV3Mirror);
    vec3 pool=mix(vec3(.009,.041,.056),vec3(.007,.061,.089),sun);
    pool*=.83+.331*b.r;
    float flicker=smoothstep(.283,.719,a.g*.314+c.r*.293+b.g*.393);
    float gleam=dot(refl,vec3(.213,.677,.11));
    vec3 waterColor=refl*vec3(.675,.827,.865);
    vec3 col=mix(pool,waterColor,.068+.311*f+.27*smoothstep(.62,.84,f));
    col+=vec3(.043,.054,.056)*smoothstep(.63,.94,gleam)*f;
    col=mix(col,sky,.014+.041*f+.024*flicker);
    vec4 hair=biasSample(_Grain,vec4(flow*vec2(.416,1.247)+b.rg*.073-vec2(-.021,.29)*t,0.,-.49));
    vec4 fleck=biasSample(_Grain,vec4(flow.yx*vec2(.731,.554)+c.rg*.057+vec2(-.17*t,.016*t),0.,-.34));
    float crest=.318*a.r+.178*c.g+.368*c.r+.136*b.g;
    float micro=.203*d.g+.317*d.r+.201*hair.g+.279*fleck.r;
    float vein=dot(hair.rg-.5,vec2(.423,.256))+dot(fleck.gr-.5,vec2(.247,.274));
    float run=.291*a.g+.332*c.g+.244*d.r+.133*b.r;
    float shade=smoothstep(.427,.567,b.r*.417+.341*b.g+.242*a.r);
    float foam=smoothstep(.521,.597,crest)*(.319+.694*smoothstep(.427,.561,micro));
    float thin=(1.-smoothstep(.003,.023,abs(run-.536)))*smoothstep(.442,.591,micro);
    float shard=smoothstep(.04,.126,vein)*smoothstep(.474,.572,run);
    float sparkle=smoothstep(.511,.576,crest*.218+micro*.528+run*.254);
    vec2 lightSpace=flow*vec2(.48,2.86)+vec2(-.037,-.18)*t;
    vec4 sparks=biasSample(_Grain,vec4(lightSpace+.137*b.rg+.039*a.gb,0.,-.88));
    float distToEye=length(wp-eyeP);
    float star=smoothstep(.553,.696,sparks.r+.217*(sparks.g-.473)+.237*(b.r-.49));
    vec4 curl=biasSample(_Grain,vec4(flow*vec2(.167,.641)+b.gr*.05+vec2(-.015,-.07)*t,0.,-.49));
    float shaft=smoothstep(.509,.598,curl.g*.476+curl.r*.231+.112*fleck.r+.181*b.g);
    float sunStrip=smoothstep(2.98,10.48,distToEye)*(1.-smoothstep(22.74,45.,distToEye));
    star=star*(.533+.13*sunStrip)+.973*shaft*sunStrip;
    float glints=saturate(foam*.359+thin*.581+sparkle*.83+shard*1.152+1.94*star)*(.819+.267*sun);
    glints*=.739+.69*smoothstep(.416,.547,a.r*.251+b.g*.444+c.g*.305);
    glints*=1.-.594*horizon;
    float broken=smoothstep(.435,.576,b.g*.33+.26*b.r+.41*a.r);
    glints*=.113+.888*smoothstep(1.33,3.41,eyeP.y-wp.y);
    glints*=mix(.354,1.424,broken);
    glints*=.497+.506*smoothstep(4.11,10.3,distToEye);
    float bridgeShadow=1.-smoothstep(1.367,1.928,abs(p.y-p.x*.194+.871));
    glints*=1.-.82*bridgeShadow;
    col+=vec3(.029,.052,.068)*sunStrip*smoothstep(.497,.561,b.g*.573+curl.r*.427);
    col*=1.-.319*bridgeShadow;
    float across=smoothstep(.23,.539,skyRay.y)*smoothstep(.496,.731,hair.r);
    col+=vec3(.933,.992,1.0)*glints;
    col+=vec3(.037,.082,.125)*max(0.,drift.x)*shade;
    col+=vec3(.017,.039,.036)*across;
    float weight=saturate(.471+.396*f+glints*.887+.026*b.r-.055*horizon);
    float farFade=smoothstep(79.,117.,p.y);
    col=mix(col,vec3(.068,.233,.303)+.134*glints,farFade);
    weight=mix(weight,1.,farFade);
    if(reach>.001){
        float shadow=1.-smoothstep(1.49,2.14,abs(p.y-p.x*.194+.532));
        float channel=p.x+(p.y>10.?3.4*pow(abs(sin((p.y-10.)*.061)),2.):0.);
        float shallow=smoothstep(1.16,5.51,abs(channel));
        float farView=smoothstep(15.,48.,distToEye);
        float motion=t*2.837;
        float rough=a.g+c.r-1.;
        float band=0.;
        if(abs(p.y+5.19)<2.05){
            band=bowWave(p,vec2(-.53,-5.842),.535,motion,rough)
                +bowWave(p,vec2(-1.113,-5.249),.391,motion+.62,rough)
                +bowWave(p,vec2(.196,-6.209),.299,motion+1.42,rough)
                +bowWave(p,vec2(.15,-3.961),.396,motion+2.,rough)
                +bowWave(p,vec2(3.948,-3.989),.513,motion-.97,rough);
        }else if(p.y>8.&&p.y<28.){
            band=bowWave(p,vec2(2.453,9.427),.651,motion,rough)
                +bowWave(p,vec2(-3.983,11.998),.614,motion+.41,rough)
                +bowWave(p,vec2(-2.065,15.647),.327,motion+.89,rough)
                +bowWave(p,vec2(.337,20.714),.645,motion+1.163,rough)
                +bowWave(p,vec2(-3.642,26.95),.623,motion+2.813,rough);
        }
        float grazing=saturate(f*1.47+.207*farView);
        float clear=saturate(.97-.47*grazing+.31*shallow);
        float flash=saturate(glints*.431+.216*star*sun+.071*thin)*(1.-.78*shadow);
        vec3 deep=mix(vec3(.009,.074,.099),vec3(.041,.139,.147),shallow);
        vec3 blue=mix(deep,sky,.124+.099*farView)*(.71+.476*flicker);
        vec3 reflected=refl*vec3(.917,1.018,1.092);
        vec3 body=mix(blue,reflected,.134+.471*grazing);
        body*=1.-.494*shadow;
        body+=vec3(.778,.87,.993)*flash+vec3(.207,.323,.417)*band;
        body+=vec3(.015,.039,.064)*saturate(.5+rough*3.19);
        float alpha=saturate(.643-.297*clear+.25*grazing+.13*shadow+flash+.29*band);
        col=mix(col,body,reach);
        weight=mix(weight,alpha,reach);
    }
    return vec4(max(vec3(0.),col),weight);
  }
`,Qt=`
vec4 glass(){
    vec3 v=eyeP-wp;float dist=length(v);v/=dist;
    vec3 r=reflect(-v,wn);
    
    
     if(st.x>7.5){
        vec2 q=abs(wp.xz-vec2(-11.59,12.93));
        bool wheel=tint.r<.09;
        if(wheel)q=abs(q-vec2(.661,wp.z<12.93?1.088:1.102));
        q*=wheel?vec2(5.13,3.175):vec2(.913,.45);
        float fade=1.-smoothstep(.46,1.0,dot(q,q));
        float contact=1.-smoothstep(.56,1.,max(q.x,q.y));
        return vec4(.006,.011,.018,(wheel?.68:.51)*max(fade,contact));
    }
     if(abs(st.x-6.)<.4){
        vec3 q=wp-vec3(-14.59,0.,15.16);
        float upright=abs(wn.z);
        float arch=saturate(abs(wn.y));
        vec2 filmUV=upright>.84?q.xy:vec2(q.z,1.39*q.y-.47*abs(q.x));
        vec4 fiber=texture(_PaneNoise,filmUV*vec2(.259,.114)+vec2(.088,.524));
        float across=abs(fract((q.z-.028)*1.34589)-.5)*2.;
        float pull=mix(across,abs(q.x)*.493,upright);
        float stitch=saturate(across*11.-10.)*(1.-upright);
        float noise=dot(fiber.rgb-.5,vec3(.22,.14,.077));
        float wave=filmUV.x*1.871-filmUV.y*.753+noise*1.54+.28*pull;
        float crestGap=abs(fract(wave)-.5);
        float fold=(1.-smoothstep(.027,.138,crestGap))*saturate(.36+noise*4.+.3*pull);
        float d=1.-abs(dot(v,wn));d*=d;
        float sunPatch=saturate(noise*4.71+.48*arch+.176);
        vec3 milk=mix(vec3(.205,.343,.449),vec3(.766,.842,.964),saturate(sunPatch+.19*d+.12*arch));
        float reveal=.179+.204*d+.158*arch+.163*fold+.127*stitch+.139*sunPatch;
        return vec4(milk+fold*.224+stitch*.155,reveal);
    }

    vec2 uv=vec2(dot(r.xz,vec2(.91,.82)),r.y);
    vec4 noise=texture(_PaneNoise,uv*.292+wp.xy*.021);
    vec4 leaves=texture(_GlassTree,saturate(uv*.71+vec2(.451,.814)+noise.rg*.034));
    vec3 sky=mix(vec3(.02,.049,.084),vec3(.384,.692,.962),smoothstep(-.114,.324,r.y+noise.g*.171));
    sky=mix(sky,leaves.rgb,.65*leaves.a);
     if(abs(st.x-7.)<.4){
        vec2 q=wp.xy-vec2(-11.59,1.116);
        float front=saturate(wn.z*step(wp.z,12.));
        float crestGap=dot(vec2(wp.x+11.59+(wp.z-11.59)*.41,q.y),vec2(.92,-1.11))-.093*noise.g;
        float glint=(1.-smoothstep(.017,.115,abs(crestGap+.522)))+.76*(1.-smoothstep(.002,.022,abs(crestGap+.686)));
        float flareGain=glint*front*smoothstep(.04,.265,q.y);
        float edge=1.-abs(dot(v,wn));edge*=edge;
        float skyHeight=saturate(r.y*1.31+.328+.295*(noise.r-.5));
        vec3 tint=mix(vec3(.039,.082,.104),vec3(.336,.549,.728),skyHeight);
        tint=mix(tint,leaves.rgb,.46*leaves.a);
        tint+=vec3(.246,.254,.241)*flareGain;
        return vec4(tint,saturate(.257+.39*edge+.235*flareGain+.136*smoothstep(.32,.58,q.y)));
    }

    float fres=pow(1.-abs(dot(v,wn)),2.);
    float f=.111+.38*fres+.26*saturate((dist-2.)*.101);
    if(st.x>.5)f+=.08;
    if(st.x>1.5){sky=sky*.56+.32;f=.36+.19*fres;}
    if(st.x>2.5&&st.x<3.5){
        
        
        vec3 ray=normalize(r);
        float incidence=saturate(abs(dot(normalize(wn),v)));
        float fresnel=pow(1.0-incidence,4.);
        float span=abs(ray.x+.127*ray.y+.093+.053*(noise.g-.5));
        float glare=(1.-smoothstep(.024,.099,span))*(.29+.71*step(0.,-ray.z));
        glare*=smoothstep(-.31,.04,ray.y)*(1.-smoothstep(.59,.91,ray.y));
        float broad=(1.-smoothstep(.07,.23,abs(ray.x-.48)))*smoothstep(-.19,.46,ray.y);
        float lamp=pow(saturate(dot(ray,normalize(vec3(-.612,.753,.233)))),24.);
        float side=pow(saturate(dot(ray,normalize(vec3(.381,.22,-.941)))),43.);
        float flash=saturate(.83*glare+.27*broad+.72*lamp+.69*side);
        vec3 pane=mix(vec3(.137,.173,.187),vec3(.318,.54,.697),saturate(.34+ray.y*.917));
        sky=mix(pane,vec3(1.,.917,.727),saturate(.124+1.35*flash+.392*fresnel));
        f=saturate(.018+.51*fresnel+.72*flash);
        
        
        if(wp.x>24.79 && wp.x<25.68 && wp.z>13.08 && wp.z<15.21){
            float paneEdge=abs(abs(ray.x-.023*noise.r)-.63);
            float edge=(1.-smoothstep(.018,.098,paneEdge))*smoothstep(.57,.7,-ray.z);
            float neck=pow(1.-incidence,2.26);
            sky=mix(sky,vec3(.96,.947,.931),saturate(.72*neck+.825*edge));
            f=saturate(f+.294*neck+.478*edge);
        }
    }
    if(st.x>3.5&&st.x<4.5){
        
        vec2 rel=wp.xz-vec2(71.778,88.331);
        float radius=length(rel);
        float phase=(radius*7.716-uTime*1.724)*6.283185;
        vec2 dir=rel/max(.009,radius);
        float atten=exp(-radius*3.89)*saturate(1.0-6.08*fwidth(radius));
        float crestPhase=phase+.184*sin(2.63*phase+.893*dir.x)+.28*noise.r;
        float ridge=sin(crestPhase);
        vec2 pan=wp.xz*1.54+vec2(.027,-.012)*uTime;
        vec2 bump=texture(_PaneNoise,pan).rg-.5;
        vec2 mirrorUV=screenUV()+.0063*bump+.0236*dir*((ridge+.26*sin(2.424*crestPhase))*atten);
        vec3 mirrored=lodSample(_AonagiV3Basin,vec4(saturate(mirrorUV),0.,.465)).rgb;
        float weight=saturate(.759+fres*.188);
        vec3 shadeTree=mix(vec3(.092,.246,.279),leaves.rgb,.594*leaves.a);
        mirrored=mix(shadeTree,mirrored,_AonagiV3BasinWeight);
        vec3 deep=vec3(.028,.089,.093)+.039*bump.y;
        vec3 reflectedWater=mirrored*vec3(1.012,1.083,1.147);
        sky=mix(deep,reflectedWater,weight);
        sky+=vec3(.047,.039,.023)*radius*.084;
        float ray=smoothstep(.922,.999,ridge)*smoothstep(.312,.632,.484+.315*dir.x+.274*bump.g);
        float splash=exp(-radius*59.7);
        sky+=vec3(.661,.9,1.03)*atten*ray*(.204+.121*dir.x);
        sky+=splash*vec3(.753,.786,.812);
        float arc=smoothstep(.848,.992,ridge)*exp(-radius*2.25);
        sky+=vec3(.369,.535,.634)*arc*(.631+.535*dir.y);
        f=saturate(.861+.089*fres+.075*atten*ray);
    }
    if(st.x>4.5){
        vec2 dropUV=wp.xz*2.61+vec2(wp.y*4.1+uTime*3.08,.11);
        vec2 ripples=texture(_PaneNoise,dropUV).rg;
        float sparkle=smoothstep(.54,.642,ripples.r*.624+ripples.g*.376);
        float rim=pow(saturate(1.0-abs(dot(normalize(wn),v))),2.0);
        sky=mix(vec3(.087,.229,.24),vec3(1.06,1.13,1.19),saturate(.189+.54*rim+.646*sparkle));
        f=saturate(.214+.44*rim+.293*sparkle);
    }
    
    
    if(abs(wp.x-11.27)<.008 && v.x<-.015 && st.x<.5){
        float u=1.11-wp.z;
        bool study=abs(u)<3.88 && abs(wp.y-4.785)<.75;
        bool living=abs(u-1.407)<2.73 && abs(wp.y-1.662)<.85;
        if(study||living){
            vec2 bay=vec2((u+(study?3.876:1.3185))/(study?.43067:.3634),
                             (wp.y-(study?4.038:.81525))/(study?.3735:.42325));
            vec2 cell=fract(bay);
            float d=min(min(cell.x,1.-cell.x),min(cell.y,1.-cell.y));
            float edge=(1.-smoothstep(.024,.138,d))*(1.-smoothstep(.18,.62,fwidth(bay.x)));
            float band=fract(floor(bay.x)*.576+.114*floor(bay.y))-.5;
            float horizon=smoothstep(-.24,.378,r.y+band*.052);
            vec3 lightSky=mix(vec3(.051,.074,.061),vec3(.293,.492,.657),horizon);
            lightSky=mix(lightSky,leaves.rgb,.53*leaves.a);
            float overhang=smoothstep(.038,.483,(study?5.532:2.509)-wp.y);
            sky=mix(sky,lightSky,.613)*(.732+.226*overhang+.097*band)*(1.-.52*edge);
            f=clamp(f+.078+.137*edge+.047*band,.074,.633);
        }
    }

    return vec4(sky,f);
  }
`,Xt=`
vec4 veil(){
     vec3 n=normalize(wn),v=normalize((eyeP-wp));
     float view=abs(dot(n,v));
     float a=st.x,b=st.y;
     float dark=tint.a,fold=tint.r,band=tint.g;
     float occl=saturate(.95-.49*band-.13*(1.-smoothstep(.0,.17,b)));
     vec3 light=normalize(vec3(-.43,.41,.8));
     float glow=pow(abs(dot(n,light)),3.);
     vec3 world=wp;
     float open=saturate(.4*fold+.37*glow+.15*occl);
     vec3 col=mix(vec3(.215,.272,.355),vec3(1.005,.935,.791),saturate(.089+.762*fold+.124*glow+.083*occl));
     
     float rib=sin(a*78.54+.9*cos(6.21*b)+.42*sin(2.1*a+4.7*b))*.04;
     float cloud=.5+.228*sin(world.y*4.37-.714*world.x)+.193*sin(world.x*6.815+.63*world.z+2.4*world.y);
     col=col*(.917+.132*cloud+rib)+vec3(.058,.049,.026)*open;
     col*=.595+.295*occl+.09*glow;
     col*=.955+.072*smoothstep(.3,.9,view);
     col+=vec3(.145,.105,.058)*smoothstep(.58,.96,fold)*(.31+.79*glow);
     col=mix(col,vec3(.032,.117,.089)*(.55+1.15*fold+.37*glow)+vec3(.041,.073,.048)*occl,dark);
     float edge=min(a,1.-a),foot=1.-b;
     float seam=1.-smoothstep(.011,.018,edge);
     seam=max(seam,1.-smoothstep(.021,.028,foot));
     seam=max(seam,1.-smoothstep(.032,.037,b));
     float stitch=1.-smoothstep(.0005,.0018+fwidth(b),abs(foot-.022));
     stitch+=1.-smoothstep(.0004,.0017+fwidth(a),abs(edge-.013));
     float thread=.013*sin(a*901.)*(1.-smoothstep(.002,.006,fwidth(a)))+.009*sin(b*1533.)*(1.-smoothstep(.001,.003,fwidth(b)));
     vec2 cell=fract(vec2(a*17.0,foot*34.0+.71))-.5;
     float r=length(cell);
     float hemMask=smoothstep(.025,.032,foot)*(1.-smoothstep(.052,.059,foot));
     float warpHole=1.-smoothstep(.051,.118+.26*fwidth(r),r);
     float openwork=hemMask*warpHole*(1.-smoothstep(.012,.04,fwidth(a)));
     float doubleLine=1.-smoothstep(.0008,.0025+fwidth(foot),abs(foot-.053));
     stitch+=doubleLine*(1.-dark)*.84;
     float pelmet=1.-smoothstep(.016,.044,b);
     col*=1.-.097*seam-.126*stitch+thread;
     col=mix(col,col*vec3(.821,.771,.715),pelmet);
     col+=vec3(.09,.081,.062)*hemMask*(1.-dark);
     float alpha=mix(.545,.927,saturate(.46*(1.-view)+.644*(1.-fold)+.95*band));
     alpha=saturate(alpha+seam*.173+.045*stitch+(_Alpha-.8)+.033-.314*openwork+.067*hemMask);
     if(world.x> -35.8 && world.x< -27.43 && world.z>143.3 && world.z<144.45 && world.y>15.3 && world.y<18.16){
        
        float single=saturate(1.12*fold+.265*glow-.76*band-.41*seam);
        float laceLight=.85+.15*cos(b*12.57+a*5.64);
        col=mix(col*vec3(.827,.867,.957),vec3(1.096,1.058,.963)*laceLight,single*.484);
        alpha=clamp(alpha+.069*band-.094*single+.081*seam,.389,.969);
     }
     return vec4(max(vec3(.001),col),mix(alpha,.984,dark));
   }
`,Kt=`
vec3 n=normalize(wn),sun=normalize(sun);
    float sh=vis;
    vec3 view=normalize(eyeP-wp);
    float direct=saturate(dot(n,sun));
    vec3 rgb=tint;
    float alpha=1.;
    if(st.x< -1.5){
       vec4 mulch=texture(_Grain,(wp.xz+wp.y*.424)*2.31);
       rgb*=vec3(.683,.756,.848)+sh*(.13+.51*direct);
       vec4 dirt=texture(_Grain,wp.xz*5.39+wp.y*.843);
       rgb*=.716+mulch.r*.57+mulch.g*.302+.62*(dirt.g-.5)+.051*direct;
    }else if(st.x<-.5){
       vec2 plane=vec2(wp.x*.81+wp.z*.68,wp.y);
       vec4 patina=texture(_Grain,(wp.xz*1.83+vec2(.62,-.82)*wp.y)*.61);
       plane+=.18*(patina.rg-.5);
       vec4 knot=texture(_Grain,plane*vec2(.48,.26));
       vec4 b=texture(_Grain,plane*vec2(3.69,.721)+.149*knot.rg);
       vec4 fibre=texture(_Grain,vec2(wp.x-wp.z,.305*wp.y)*4.66+.19*b.gb);
       vec2 seamPlane=vec2(wp.z*.84-wp.x*.648+.018*b.r,wp.y*.131);
       vec4 seam=texture(_Grain,seamPlane*vec2(6.14,4.42)+.052*knot.bg);
       float relief=.79*(b.g-.5)+.69*(fibre.b-.5)+.57*(knot.g-.5);
       relief+=.684*(seam.r-.5)-.26*smoothstep(.508,.713,seam.b);
       rgb=mix(rgb,vec3(.29,.356,.149),saturate(1.-st.y*.942)*smoothstep(.34,.69,knot.r+.17*relief));
       
       float split=texture(_Grain,vec2(plane.x*5.77+patina.r*.34,plane.y*.478)+knot.rg*.179).b;
       rgb*=1.+.841*relief+.375*(patina.g-.5)+.44*(split-.5);
       rgb*=vec3(.565,.607,.695)+sh*(.104+.99*direct)*vec3(.761,.589,.42);
    }else{
       float rim=pow(saturate(dot(-sun,view)),3.);
       if(st.x<1.5){
          
          direct=.15+.72*saturate(.08+dot(n,sun))+.131*abs(dot(n,sun));
          rgb*=vec3(.951,1.008,1.049);
       }else direct=.34+.66*abs(dot(n,sun));
       rgb*=vec3(.557,.648,.836)+sh*(direct+.227*rim)*vec3(.91,.81,.51);
       rgb+=vec3(.15,.108,.029)*sh*rim*saturate(n.y+.17);
    }
    rgb=mix(rgb,vec3(.49,.711,.89),1.-exp(-max(0.,distance(wp,eyeP)-12.)*.0029));
`,Te=`
float paperGrid(vec2 hit,vec2 count,float width){
    vec2 jamb=min(hit,1.-hit)*count;
    vec2 edge=.5-abs(fract(hit*count)-.5);
    vec2 aa=clamp(.55*fwidth(hit*count),.009,.14);
    vec2 sash=smoothstep(width-aa,width+aa,edge);
    vec2 frame=smoothstep(.08,.17,jamb);
    return frame.x*frame.y*sash.x*sash.y;
}



vec3 oiledBoards(vec2 local, float pitch, vec3 view, vec2 screen, float planar,
                   float ao, float window, float lamp, float portal, float skyGain){
    float row=local.y/pitch;
    float seed=fract(sin(floor(row)*8.72)*453.17);
    vec2 uv=vec2(local.x*.338+.754, .999-(row+1.)*.07325);
    vec3 grain=mural(_Cypress,uv);
    vec3 detail=texture(_Grain,local*vec2(.112,3.47)).rgb;
    float fibre=dot(detail-.5,vec3(.52,.48,.29));
    float brightness=dot(grain,vec3(.27,.58,.15));
    vec3 dry=mix(vec3(brightness),grain,.77)*vec3(.757,.758,.795);
    float seam=abs(fract(row+.5)-.5)*pitch;
    
    
    float aa=clamp(fwidth(local.y),.001,pitch);
    float joint=saturate(.5+(.0025-seam)/aa)*min(1.0,.005/aa);
    float bevel=saturate(.5+(.0018-abs(seam-.005))/aa)*min(1.0,.0036/aa);
    dry*=(.896+.146*seed+.40*fibre)*(.915+.22*window)*ao;
    dry+=vec3(.113,.081,.039)*lamp;
    float grazing=pow(1.-saturate(view.y),3.);
    vec2 uvRefl=saturate(screen+vec2(.0023*(detail.z-.5),.027*fibre+.006*(seed-.5)));
    vec3 mirror=lodSample(streetMirror,vec4(uvRefl,0.,1.71+.85*seed)).rgb;
    float power=saturate(.52*mirror.b+.48*mirror.g);
    float rough=clamp(.70+fibre*2.86+seed*.46,.22,1.56);
    float base=planar*(.127+.414*grazing)*(.3+.7*power);
    float skylight=planar*portal*skyGain*(.25+.75*grazing)*saturate(ao+.09);
    vec3 c=dry*(1.-saturate((.42*base+.52*skylight)*rough));
    c+=(mirror*vec3(.735,.983,1.18)*base+skylight*vec3(.235,.57,.91))*rough;
    c*=1.-.52*joint;
    c+=vec3(.126,.097,.067)*bevel*(.49+power+skylight);
    return c;
}


float litWindow(vec2 hit,vec2 start,vec2 span,vec2 panes,float width){
    return paperGrid((hit-start)/span,panes,width);
}

float timberWindow(vec3 eye, vec2 pos, float depth, vec2 start, vec2 span, vec2 panes){
    vec2 hit=pos+vec2(-eye.x,eye.y)*(depth/max(.08,-eye.z));
    vec2 p=(hit-start)/span;
    vec2 pad=(vec2(.065,.325)+depth*vec2(.085,.161))/span;
    vec2 fade=smoothstep(-pad,pad,min(p,1.-p));
    vec2 gap=.5-abs(fract(p*panes)-.5);
    vec2 lattice=smoothstep(0.,.17,gap);
    return fade.x*fade.y*smoothstep(.078,.384,-eye.z)*(.47+.62*lattice.x*lattice.y);
}
float timberShade(vec2 at,vec2 radii,float penumbra){
    return 1.-smoothstep(-penumbra,penumbra,max(abs(at.x)-radii.x,abs(at.y)-radii.y));
}

const vec2 breakfastRay=vec2(-.318,.284);
float kitchenLight(vec2 uv){
    uv.x+=.153;
    float canopy=mapleOpacity(vec2((uv.y-.23)*1.31,(uv.x-.462)*2.77),2.31);
    float leaves=mapleOpacity(vec2(1.64-uv.x*1.9,uv.y*.89+.014),2.43);
    float gap=smoothstep(.367,.484,uv.x)*(1.-smoothstep(.655,.724,uv.x));
    float shaft=smoothstep(.29,.437,uv.y)*(1.-smoothstep(.781,.978,uv.y));
    return .044+.07*(1.-canopy)+1.39*gap*shaft*saturate(1.26-1.34*canopy-.55*leaves);
}
vec3 cupboardLight(vec3 h,vec3 c){
    vec2 hit=h.zy+(7.438-h.x)*breakfastRay;
    vec2 uv=(hit-vec2(5.604,1.039))/vec2(4.739,1.704);
    float sun=paperGrid(uv,vec2(12.,4.),.046)*kitchenLight(uv);
    return c+vec3(.79,.47,.219)*sun*saturate(.49+c.r);
}
vec3 manorBoards(vec3 h,vec3 eye,vec2 screen,float planar,float ao,float window,float lamp,
                    bool study,bool textile,vec3 baseColor){
    float north=10.343-h.z;
    float east=7.438-h.x;
    vec2 front=study?vec2(2.396,4.509):vec2(.012,1.346);
    vec2 width=study?vec2(5.034,1.557):vec2(7.431,1.443);
    vec2 side=study?vec2(0.,4.406):vec2(5.604,1.039);
    vec2 lengthY=study?vec2(10.364,1.585):vec2(4.739,1.704);
    vec2 frontBars=vec2(study?12.:18.,4.),sideBars=vec2(study?20.:12.,4.);
    float lake=timberWindow(eye,h.xy,north,front,width,frontBars);
    float garden=timberWindow(eye.zyx,h.zy,east,side,lengthY,sideBars);
    
    vec2 centre=study?vec2(4.863,9.715):vec2(4.056,7.747);
    vec2 radius=study?vec2(.86,.379):vec2(.965,.518);
    float under=timberShade(h.xz-centre,radius+.12,.36);
    float portal=max(lake*(study?.88:1.03),garden*(study?1.52:.92))*(1.-.78*under);
    vec2 uv=study?vec2(h.z,h.x-2.394):vec2(h.x,h.z-5.607);
    
    
    vec2 eastRay=study?vec2(.32,.526):breakfastRay;
    vec2 eastHit=h.zy+east*eastRay;
    vec2 deskRay=vec2(.189,.529);
    vec2 northHit=h.xy+north*(study?deskRay:vec2(.415,.616));
    float e=litWindow(eastHit,side,lengthY,sideBars,.047);
    float f=litWindow(northHit,front,width,frontBars,.055);
    vec2 leafUV=(eastHit-side)/lengthY;

    vec2 projected=h.xz+vec2(1.,eastRay.x)*((study?4.37:1.22)-h.y)/eastRay.y;
    float tableShade=timberShade(projected-centre,radius,.084);
    float curtain=smoothstep(3.19,3.94,northHit.x)*(1.-smoothstep(6.38,7.23,northHit.x));
    float topShade=mapleOpacity((northHit-front)/width*vec2(1.83,.97)-vec2(.12,0.),3.14);
    float swath;
    if(study){
        float maple=mapleOpacity(vec2(leafUV.x*2.18-.04,leafUV.y*.91+.035),3.21);
        
        float deskShade=timberShade(h.xz+vec2(deskRay.x,1.)*((4.37-h.y)/deskRay.y)-centre,radius,.116);
        float gap=1.-smoothstep(5.56,6.02,northHit.x);
        vec2 foliage=(northHit-front)/width;
        gap*=1.-.72*mapleOpacity(vec2(1.38-1.97*foliage.x,foliage.y*.84+.04),2.36);
        swath=f*curtain*gap*(1.18-.83*topShade)*(1.-.87*deskShade)+.135*e*(1.-.88*maple)*(1.-.8*tableShade);
    }else{
        float tableNorth=timberShade(h.xz+vec2(.415,1.)*(.788/.616)-centre,radius,.105);
        float fromSink=f*(1.-.91*topShade)*(1.-.89*tableNorth);
        swath=fromSink*.185+e*kitchenLight(leafUV)*(.91-.81*tableShade);
    }
    vec3 c;
    if(textile){
        vec2 p=h.xz-vec2(5.196,5.326);
        vec2 edge=vec2(1.0595,1.7245)-abs(p);
        float border=min(edge.x,edge.y);
        float trim=genkanBand(border-.046,.006,.004)+genkanBand(border-.144,.004,.004);
        vec2 stitch=fract(p/.092)-.5;
        float motif=genkanBand(abs(stitch.x)+abs(stitch.y)-.318,.065,.045);
        float band=smoothstep(.048,.063,border)*(1.-smoothstep(.125,.14,border));
        vec3 wool=baseColor*(.536+.278*ao)*vec3(1.064,.98,.967);
        c=mix(wool,vec3(.478,.243,.203),saturate(.73*trim+band*motif*.73));
        c*=.972+.086*texture(_Grain,p*vec2(1.2,3.1)).r;
    }else{
        vec3 oak=oiledBoards(uv,study?.182:.194,eye,screen,planar,ao,window,lamp,portal,study?1.37:1.27);
        c=oak*(1.-.31*under);
    }
    float reflectance=texture(_Grain,uv*vec2(.176,2.7)).g;
    float strength=study?(textile?.43:.55):.765;
    c+=vec3(1.,.676,.32)*swath*strength*(.71+.46*reflectance)*saturate(.35+.87*c.r);
    c+=vec3(.051,.036,.018)*saturate(1.-min(east,north)*.218);
    return c;
}


float streetLeaves(vec2 uv){
    float l=mapleOpacity(uv,2.48);
    float t=mapleOpacity(vec2(1.04-.83*uv.x,.89*uv.y+.115),3.08);
    return .068+.932*saturate(1.11-1.16*l-.65*t);
}
vec3 willowBoards(vec3 h,vec3 eye,vec2 screen,float plane,float ao,float window,float lamp){
    float back=8.04-h.z;
    bool hall=h.x< -1.375;
    float sky,v_cast,under=0.;
    if(hall){
        vec2 hit=h.xy+vec2(-eye.x,eye.y)*back/max(.09,-eye.z);
        float jamb=1.-smoothstep(.42,.788+back*.064,abs(hit.x+2.30));
        float top=1.-smoothstep(2.26,4.01+back*.46,hit.y);
        sky=.89*jamb*top*smoothstep(.11,.46,-eye.z);
        vec2 ray=h.xy+h.z*vec2(-.198,.412);
        float door=genkanBand(ray.x+2.681,.897,.041)*(1.-smoothstep(1.68,1.91,ray.y));
        v_cast=door*streetLeaves((ray-vec2(-3.68,.16))/vec2(2.1,1.76));
        
        vec2 garden=h.xy+back*vec2(-.19,.603);
        v_cast+=.79*genkanBand(garden.x+2.302,.588,.033)*(1.-smoothstep(2.54,2.69,garden.y))*
              streetLeaves((garden-vec2(-3.3,.37))/vec2(1.978,2.31));
    }else{
        float side=4.18-h.x;
        float east=timberWindow(eye.zyx,h.zy,side,vec2(4.313,1.031),vec2(3.11,1.41),vec2(8.,4.));
        float rear=timberWindow(eye,h.xy,back,vec2(-.267,1.511),vec2(3.122,1.102),vec2(8.,3.));
        vec2 centre=vec2(1.406,5.722);
        under=timberShade(h.xz-centre,vec2(1.04,.55),.391);
        sky=max(east,rear)*(1.-.79*under);
        vec2 uv=(h.zy+vec2(-.145,.492)*side-vec2(4.313,1.031))/vec2(3.11,1.41);
        float table=timberShade(h.xz+vec2(1.,-.145)*(.788/.492)-centre,vec2(.965,.518),.081);
        v_cast=paperGrid(uv,vec2(8.,4.),.055)*(.13+.87*streetLeaves(uv))*(1.-.92*table);
    }
    vec3 wood=oiledBoards(vec2(h.x,h.z-1.52),.197,eye,screen,plane,ao,window,lamp,sky,hall?.944:1.18);
    wood*=1.-.29*under;
    float grain=texture(_Grain,h.xz*vec2(.22,3.46)).g;
    return wood+vec3(.641,.409,.176)*v_cast*(.67+.71*grain)*(.37+wood.r);
}


vec3 willowTea(vec3 h,vec3 eye,vec3 col,float ao,float lamp,bool table,bool hem){
    vec2 centre=vec2(1.296,2.02);
    vec2 hit=h.xy+vec2(-.272,.537)*h.z;
    vec2 uv=(hit-vec2(-1.3185,.8155))/vec2(5.451,1.693);
    float leaf=streetLeaves(uv*vec2(1.14,.938)+vec2(-.1,.016));
    float sun=paperGrid(uv,vec2(15.,4.),.064)*(.24+.83*leaf)*
        (1.-.78*mapleOpacity(vec2(.86-uv.y*.83,.86*uv.x+.157),2.14));
    vec2 at=h.xz-centre;
    vec3 c;
    if(table){
        c=mural(_Cypress,h.xz*vec2(.48,.69))*vec3(.652,.561,.52)*ao;
        float gleam=pow(1.-saturate(eye.y),2.);
        c+=vec3(.129,.146,.162)*gleam;
        sun*=.43;
    }else{
        vec2 shade=at+vec2(-.272,-1.)*((.724-h.y)/.537);
        sun*=smoothstep(.609,.712,length(shade));
        vec3 rush=mural(_Rush,h.xz*.847);
        float fibre=texture(_Grain,h.xz*vec2(2.45,7.16)).g;
        float ridge=cos(h.z*682.)*(1.-smoothstep(.002,.009,fwidth(h.z)));
        c=hem?col*vec3(.65,.686,.773):mix(rush,col,.49)*vec3(.786,.735,.754);
        c*=ao*(.878+.223*fibre+.056*ridge)*(.61+.39*smoothstep(.38,.913,length(at)));
        c+=vec3(.057,.038,.014)*lamp;
    }
    return c+vec3(.568,.409,.218)*sun*(.28+.89*c.r);
}


vec3 shopLight(vec3 h,vec3 eye,vec3 old,vec3 refl,float plane,float ao,bool tile){
    vec2 hit=h.xy+vec2(.321,.407)*h.z;
    float gap=genkanBand(hit.x,2.266,.051)*(1.-smoothstep(2.241,2.484,hit.y));
    gap*=1.-.91*(1.-smoothstep(-.048,.058,hit.x))*smoothstep(1.918,2.077,hit.y);
    vec2 uv=(hit-vec2(-2.43,.078))/vec2(4.94,2.536);
    float beam=streetLeaves(uv*vec2(1.46,.92)-vec2(.341,.036));
    float small=mapleOpacity(vec2(.039+uv.y*.98,1.226-uv.x*.98),2.25);
    float along=genkanBand(hit.x-.831,.746,.229);
    float glints=1.-mapleOpacity(vec2(1.43-uv.x*1.14,uv.y*.97-.094),2.56);
    float sun=gap*(.045+beam*(1.-.79*small)+.549*along*glints);
    vec3 c;
    if(tile){
        vec2 projected=h.xz+vec2(.321,-1.)*(.938/.407);
        float shade=timberShade(projected-vec2(1.252,3.219),vec2(.404,.949),.068);
        shade=max(shade,timberShade(projected-vec2(1.824,1.978),vec2(.976,.345),.062));
        shade=max(shade,timberShade(projected-vec2(-1.552,.177),vec2(.768,.25),.086));
        sun*=1.-.93*shade;
        c=old*vec3(.762,.755,.756)+.061*plane*refl;
        sun*=.68+.22*smoothstep(.368,.657,uv.y);
    }else{
        vec2 q=h.zx*vec2(.48,.831);
        c=mural(_Cypress,q)*vec3(.766,.649,.603)*ao;
        vec2 jar=h.xz-vec2(1.216,2.581);
        jar.y-=clamp(round(jar.y/.317),0.,4.)*.317;
        float silhouette=1.-smoothstep(.073,.143,length(jar));
        c*=1.-.53*silhouette;
        
        float footGlow=genkanBand(length(jar+vec2(.061,-.047))-.097,.009,.008);
        c+=vec3(.249,.114,.039)*footGlow*(1.-silhouette);
        float sparkle=pow(saturate(dot(eye,normalize(vec3(-.321,.407,1.)))),17.);
        sun=(.158+1.125*sun)*(1.-.9*silhouette)*(.694+1.128*sparkle);
    }
    float grain=texture(_Grain,h.xz*vec2(2.77,.89)).r;
    return c+vec3(.698,.481,.259)*sun*(.76+.49*grain)*(.431+c.r*.79);
}

vec3 jarLid(vec3 n,vec3 eye,vec3 col,float ao){
    vec3 r=reflect(-eye,n);
    float rim=pow(1.-saturate(dot(eye,n)),3.1);
    vec3 c=col*ao*(.401+.375*saturate(n.y)) * vec3(.969,.901,.878);
    float sash=pow(saturate(dot(r,normalize(vec3(-.22,.18,-1.)))),19.);
    float lamp=pow(saturate(dot(r,normalize(vec3(.21,.784,-.564)))),12.);
    return c+vec3(.536,.673,.81)*sash+vec3(.597,.465,.263)*(lamp+.48*rim);
}


vec3 willowStep(vec3 h,vec3 n,vec3 old){
    float rise=(3.303-.329)/17.;
    float level=floor((h.z-2.21+.032)/.264)+1.;
    float edge=h.y-(.329+level*rise);
    float lip=genkanBand(edge+.021,.015,.005);
    float bounce=.46+.54*(1.-smoothstep(.406,3.22,h.y));
    float grain=texture(_Grain,h.xy*vec2(.472,5.67)).r;
    float soft=.058+.077*lip+.093*saturate(n.y);
    return old*.94+vec3(1.,.684,.378)*bounce*soft*(.685+.623*grain);
}


vec3 classroomLight(vec3 p,vec3 n,vec3 view,float k,vec3 colour,vec3 base,vec4 a,vec4 b,float direct,float shadow){
    float height=p.y-14.742;
    float dist=144.293-p.z;
    float front=p.x< -27.44?-35.768:-27.434;
    float beside=p.x-front;
    float top=saturate(n.y);
    vec3 w=colour;
    vec2 origin=vec2(front+2.466,139.8885);
    vec2 stride=vec2(1.238,1.346);
    vec2 ix=clamp(floor((p.xz-origin)/stride+vec2(.339,.5)),vec2(0.,-2.),vec2(3.,2.));
    vec2 r=p.xz-origin-ix*stride;
    vec4 flake=texture(_Grain,(p.zx+vec2(-.71,.5)*p.y)*vec2(.76,.361));
    float small=dot(flake-.5,vec4(.42,.22,.24,.08));
    vec3 tint=vec3(1.064,1.011,.934);
    if(k==24.&&height<.043){
        float basebar=length(vec2(max(0.,abs(r.x)-.213),abs(abs(r.y)-.304)));
        float cap=length(vec2(abs(abs(r.x)-.199),abs(abs(r.y)-.304)));
        float legs=length(vec2(min(abs(r.x-.299),abs(r.x-.685)),abs(abs(r.y)-.174)));
        float pad=min(legs,cap);
        float soft=length((r-vec2(.166,0.))*vec2(1.,1.158));
        float ao=.64*(1.-smoothstep(.007,.049,pad))+.37*(1.-smoothstep(.004,.088,basebar));
        ao+=.314*(1.-smoothstep(.027,.184,pad))+.249*(1.-smoothstep(.07,.684,soft));
        ao+=.28*(1.-smoothstep(.08,.29,min(beside,dist)));
        w*=mix(vec3(1.),vec3(.29,.254,.316),saturate(ao));
        w+=vec3(.032,.044,.062)*smoothstep(.31,.51,soft)*saturate(.87-.15*dist);
    }
    if(k==44.){
        vec4 amber=texture(_Grain,(r+ix*.527)*vec2(3.581,.31));
        float grain=dot(amber-.5,vec4(.25,.17,.11,.04));
        vec2 rect=abs(r)-vec2(.244,.359);
        float edge=abs(length(max(vec2(0.),rect))+min(max(rect.x,rect.y),0.)-.013);
        float rim=(1.-smoothstep(.002,.009+fwidth(edge),edge))*step(.741,height);
        w=w*vec3(1.075,1.041,.954)*(1.+grain+.29*small);
        w+=vec3(.279,.226,.14)*rim*(.611+amber.g*.548);
        w+=vec3(.107,.089,.082)*smoothstep(.597,.671,amber.g*.61+flake.g*.39)*top;
    }
    if(k==31.&&height<1.34){
        vec3 ray=reflect(-view,n);
        float sheen=pow(saturate(1.-abs(ray.y-.373)*2.3),5.);
        w*=.731+.16*abs(ray.y);
        w+=vec3(.38,.426,.472)*sheen*(.47+.74*saturate(ray.z));
    }
    if(k==45.){
        vec4 powder=texture(_Grain,p.zy*vec2(.67,1.24));
        float mark=dot(powder.rga-.5,vec3(.037,.024,.012));
        w=mix(vec3(.091,.197,.173),vec3(.169,.289,.274),dist*.15)+mark;
        w+=vec3(.026,.028,.027)*smoothstep(.46,.559,a.r*.33+powder.r*.53+b.g*.14);
        w+=.012*powder.r*powder.a;
    }
    if(k==47.){
        vec4 felt=texture(_Grain,p.xz*2.);
        float m=dot(felt-.5,vec4(.08,.113,.128,.155));
        w=base*(.633+.084*saturate(.9-dist*.19)+m)*vec3(.956,.936,.931);
        w*=1.-.071*smoothstep(.609,.714,flake.g);
    }
    if(k==2.||k==47.||k==45.||k==26.||k==48.){
        
        float d=max(0.,dist);
        vec2 ray=vec2(p.x+.67*d,height+.384*d);
        vec2 pane=vec2(fract((ray.x+61.9)/1.07),ray.y);
        float mullion=smoothstep(.027,.101,min(pane.x,1.-pane.x))*smoothstep(.033,.10,abs(pane.y-2.342));
        float lit=smoothstep(.821,.911,pane.y)*(1.-smoothstep(2.9,3.05,pane.y))*mullion;
        vec2 loc=vec2(p.z-p.x*.38,p.y-.464*p.z);
        vec4 noise=texture(_Grain,loc*vec2(.332,.841));
        vec4 twig=texture(_Grain,loc*vec2(.69,1.48)+noise.rg*.047);
        float leaves=smoothstep(.449,.597,noise.g*.245+noise.r*.386+twig.g*.17+twig.r*.199);
        float shaft=.68*lit*leaves*(1.-smoothstep(1.43,5.79,d));
        float fringe=smoothstep(.544,.668,noise.r*.24+twig.g*.201+noise.g*.315+twig.r*.244);
        shaft+=fringe*.33*(1.-smoothstep(.22,1.62,beside))*(1.-smoothstep(2.964,3.25,height));
        shaft*=.38+.62*saturate(n.x)+.27*abs(n.y);
        if(k==2.||k==26.)w*=vec3(1.043,1.004,.918);
        w+=vec3(1.22,.807,.412)*shaft*(k==45.?.403:.832);
    }
    if(k==50.)w=w*(1.+.394*small)+.042*top;
    if(k==49.||k==51.)w+=vec3(.22,.176,.137)*pow(1.-abs(dot(n,view)),2.41);
    if(k==53.)w=base*vec3(.967,.937,.926);
    return w;
}
`,$t=`
float laneCanopy(vec3 p){
    vec2 q=p.xz+p.y*vec2(.559,-.782);
    vec2 warp=texture(_Grain,q*.216).rg-.5;
    float twig=mapleOpacity(mirrorUV(q*vec2(.274,.438)+warp*.197),2.59);
    float bough=mapleOpacity(mirrorUV(q.yx*vec2(.479,.33)+warp*.16+.141),2.93);
    return saturate(1.02-1.14*twig-.921*bough);
}
vec3 brookFinish(vec3 p,vec3 n,vec3 eye,float k,vec3 c,vec3 paint,vec2 screen,float plane){
    bool lane=p.x>9.6&&p.x<41.1&&p.z>5.13&&p.z<11.93&&p.y<6.84;
    bool field=p.x< -7.41&&p.x> -21.18&&p.z>5.68&&p.z<48.11;
    bool bank=abs(p.x)<10.11 && p.z<53.12 && p.z> -18.36;
    bool tiles=k==5.&&n.y>.15&&p.y>2.69;
    if(!(bank||lane||field||tiles))return c;
    vec2 uv=n.y>.78?p.xz:vec2(p.x+p.z,p.y);
    vec4 grain=texture(_Grain,uv*vec2(1.073,1.262));
    float grit=dot(grain.rgb-.5,vec3(.469,.633,.289));
    float rim=pow(1.-saturate(dot(n,eye)),3.);
    if(k==0.&&lane&&abs(p.y-2.13)<.309&&abs(abs(p.z-8.43)-1.94)<.214){
        
        
        float id=round((p.x-21.14)/4.02);
        vec2 off=vec2(p.x-21.14-id*4.02,abs(p.z-8.43)-1.94);
        if(id>=0.&&id<=3.&&(id>=2.||p.z<8.43)&&length(off)<.217&&paint.r>.621){
            float red=step(.5,mod(id,2.));
            vec3 paper=mix(vec3(1.02,.789,.493),vec3(.989,.296,.112),red);
            float fill=1.-smoothstep(.05,.33,abs(p.y-2.13));
            c=mix(c,paper*(.614+.477*fill+.102*grit),.914);
            c+=vec3(.088,.044,.019)*fill;
        }
    }else if(k==6.&&(lane||field||bank)&&p.y>-.015&&p.y<.104){
        vec2 axis=lane?p.xz:p.zx;
        vec4 rain=texture(_Grain,axis*vec2(.119,.231));
        float wetness=rain.r*.676+rain.g*.211+grain.r*.113+grit*.022;
        if(lane)wetness+=.019*(1.-smoothstep(.39,1.44,abs(p.z-8.28)));
        float puddle=smoothstep(.469,.531,wetness);
        vec2 reflectedUV=screen+vec2(.0014,.0063)*(grain.rg-.5)+.0018*grit;
        vec3 env=lodSample(streetMirror,vec4(saturate(reflectedUV),0.,.82)).rgb;
        float sky=saturate((env.b-.246)*1.56);
        vec3 asphalt=mural(_Asphalt,p.xz*.283+grain.rg*.018);
        vec3 dry=mix(c,asphalt*vec3(.614,.609,.657),.51);
        float sun=laneCanopy(p);
        float sparkle=smoothstep(.363,.653,grain.g*.58+rain.g*.42);
        sun*=.578+.504*sparkle;
        vec3 lit=dry*(.953+.324*grit-.175*puddle);
        float reflected=plane*puddle*(.383+.506*rim);
        lit=mix(lit,env*vec3(.921,1.018,1.159),reflected);
        lit+=vec3(.053,.097,.153)*puddle*plane*sky;
        float edge=1.-smoothstep(.001,.009,abs(wetness-.509));
        float side=lane?smoothstep(.39,1.91,abs(p.z-8.28)):.47;
        lit+=vec3(.591,.461,.272)*sun*(.264+.601*side)*(.867+.357*grit);
        lit+=vec3(.079,.066,.053)*edge*(.471+sun);
        if(lane){
            vec2 sunUV=p.xz+vec2(3.34,-1.77);
            float shaft=mapleOpacity(mirrorUV(sunUV*vec2(.463,.872)),2.32);
            float edgeLight=smoothstep(.714,1.891,abs(p.z-8.211+.17*sin(p.x*2.91)));
            lit+=vec3(.356,.245,.136)*edgeLight*(1.-shaft)*sparkle;
        }
        float coverage=lane?smoothstep(9.6,12.19,p.x)*(1.-smoothstep(37.2,41.1,p.x))
            *(1.-smoothstep(2.12,3.06,abs(p.z-8.28))):.72*(1.-smoothstep(9.1,10.11,abs(p.x)));
        c=mix(c,lit,coverage);
    }else if(tiles){
        
        
        vec2 tile=vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y)/vec2(.244,.147);
        vec2 aa=clamp(fwidth(tile),.006,1.);
        vec2 gap=.5-abs(fract(tile)-.5);
        vec2 seam=saturate(.5+(.047-gap)/aa)*min(vec2(1.),.094/aa);
        float ridge=saturate(.5+(.033-abs(gap.x-.107))/aa.x)*min(1.,.066/aa.x);
        float morning=saturate(dot(n,normalize(vec3(-.612,.913,-.487))));
        float tree=laneCanopy(p);
        c*=.898+.184*morning-.214*max(seam.x,seam.y)+.119*grit;
        c+=vec3(.142,.174,.201)*(.272+.442*morning+.867*ridge);
        c+=vec3(.322,.263,.182)*tree*(.24+.61*morning);
    }else if(bank&&k==13.){
        
        vec2 q=p.xz*vec2(.373,.62);
        vec4 a=texture(_Grain,q+vec2(.01,-.042)*uTime);
        vec4 b=texture(_Grain,q.yx*.764+a.rg*.091+vec2(.056,.017)*uTime);
        float caustic=1.-smoothstep(.004,.037,abs(.614*a.r+.386*b.r-.511));
        float bridge=1.-smoothstep(1.28,2.23,abs(p.z-p.x*.194+.451));
        float shallow=smoothstep(1.36,5.5,abs(p.x));
        c*=vec3(1.10,1.164,1.154)*(.898+.268*shallow+.133*grit);
        c+=vec3(.256,.248,.157)*caustic*(.36+.611*b.g);
        c*=1.-.361*bridge;
    }else if(bank&&k==92.){
        float height=p.y+1.56;
        vec4 gritDetail=texture(_Grain,p.xz*vec2(3.12,3.581)+p.y*.37);
        float patchiness=.419*gritDetail.r+.322*grain.r+.259*grain.g;
        float moss=smoothstep(.044,.179,height+.116*grit)*smoothstep(.187,.693,n.y);
        moss*=.171+.774*smoothstep(.389,.619,patchiness+.322*grit);
        vec3 lichen=mix(vec3(.141,.192,.046),vec3(.537,.618,.125),saturate(.472+grit+.24*n.y));
        c=mix(c,lichen,.837*moss);
        float fringe=1.-smoothstep(.003,.038,abs(height-.016));
        c+=vec3(.189,.206,.219)*fringe*(.638+.49*grit);
        c+=vec3(.123,.103,.064)*saturate(n.y)*(.689+grit+.673*(gritDetail.g-.5));
    }else if(bank&&k==20.&&p.y<.013){
        float moss=smoothstep(.504,.687,.396*grain.r+.241*grain.g+.363*texture(_Grain,p.zy*.318).g+.094*grit);
        float foot=1.-smoothstep(-1.58,-1.143,p.y+.071*grit);
        c=mix(c,vec3(.216,.306,.114)*(.87+.489*grit),moss*.61);
        c*=1.-.251*foot;
        c+=vec3(.198,.178,.119)*laneCanopy(p)*(.656+.54*grit);
        c+=vec3(.086,.124,.188)*foot*rim;
    }else if(bank&&(k==37.||k==93.||k==91.)&&abs(p.z-p.x*.194)<1.74){
        float sky=pow(saturate(reflect(-eye,n).y),3.61);
        if(k==91.){
            c*=.923+.264*grit;
            c+=vec3(.148,.132,.091)*laneCanopy(p);
        }else{
            c+=vec3(.341,.393,.439)*(sky+.256*rim);
            c+=vec3(.174,.155,.096)*saturate(n.y)*(.679+.433*grit);
        }
    }else if(field&&k==16.){
        float sky=saturate(.533+.503*grit);
        c=c*vec3(.791,.854,.886)+vec3(.127,.162,.206)*sky*(.389+rim);
    }else if(lane&&(k==1.||k==2.||k==3.||k==21.||k==23.||k==31.||k==8.)){
        float shaft=laneCanopy(p);
        float shelter=1.-smoothstep(2.33,3.826,p.y);
        float angle=saturate(dot(n,normalize(vec3(.559,1.,-.782))));
        c*=.956+.106*grit;
        c+=vec3(.436,.299,.154)*shaft*(.417+.552*angle)*(.717+.28*shelter);
        if(k==8.)c+=vec3(.18,.088,.023)*shelter;
    }
    return c;
}
`,eo=`
vec3 cedarLight(vec3 p,vec3 n,vec3 v,float k,vec3 c,vec3 reflected,float planar,float sh){
    bool garden=p.x>46.194&&p.x<50.09&&p.z>73.06&&p.z<82.25&&p.y<6.58;
    bool stair=(p.x>45.15&&p.x<51.19&&p.z>82.01&&p.z<95.72)||
               (p.x>58.47&&p.x<67.5&&p.z>54.4&&p.z<80.81);
    bool court=p.z>80.45&&p.z<111.245&&p.x>50.643&&p.x<79.71&&p.y>11.238;
    if(!(court||garden||stair))return c;
    if(k==4.||k==10.||k==11.||k==14.||k==15.||k==71.||k==72.||k==73.||k==27.)return c;
    bool rack=p.x>73.786&&p.x<75.495&&p.z>92.656&&p.z<102.246&&p.y>11.739;
    float up=saturate(n.y*1.19-.19);
    float gaze=pow(1.-saturate(dot(v,n)),1.88);
    vec2 leafUv=p.xz+p.y*vec2(1.28,-1.498);
    vec4 a=texture(_Grain,leafUv*.161);
    vec4 b=texture(_Grain,leafUv*vec2(.577,.496)+.057*a.rg);
    vec4 speckle=texture(_Grain,leafUv*vec2(1.643,1.265)+.029*b.rg);
    float field=dot(a.rg,vec2(.239,.118))+dot(b.rg,vec2(.233,.179))+dot(speckle.rg,vec2(.157,.074));
    float opening=smoothstep(.491,.571,field);
    float glint=smoothstep(.581,.683,field);
    vec3 spot=vec3(1.083,.814,.461)*opening+vec3(.461,.407,.314)*glint;
    float hot=.571+.436*sh;
    if(k==76.){
        vec4 paper=texture(_Grain,p.zy*vec2(29.317,24.672));
        float veil=saturate(dot(n,normalize(vec3(-.632,.752,.341))));
        float crease=saturate(.191+.531*abs(n.z)+.251*n.y+.189*veil);
        vec3 white=mix(vec3(.566,.529,.571),vec3(1.046,.96,.84),crease);
        c=mix(c*vec3(1.089,1.048,1.046),white,.61);
        c+=vec3(.151,.104,.064)*veil;
        c+=.102*(paper.g-.5)+spot*.092;
    }
    if(k==1.||k==12.||k==20.||k==54.||k==63.){
        vec4 grit=texture(_Grain,p.xz*vec2(4.385,5.213)+p.y*.671+a.gr*.023);
        float fine=dot(grit.rgb-.5,vec3(.487,.272,.247));
        vec4 swell=texture(_Grain,p.xz*vec2(.168,.21)+b.rg*.034);
        float wet=dot(swell.rg,vec2(.38,.263))+.23*a.r+.13*b.g+.17*fine;
        float pearl=smoothstep(.553,.726,grit.g*.659+grit.r*.341);
        float gravel=k==54.?1.:0.;
        float rockScale=gravel*.216+.169;
        float darken=(.925-.102*gravel)+fine*rockScale;
        float seam=1.-smoothstep(.023,.117,abs(p.x-62.95)-1.336);
        float walkway=(court?1.0:0.0)*seam*step(p.z,96.97);
        c*=vec3(.991,.974,.939)*darken;
        c+=spot*(.094+.231*up+.192*walkway)*hot;
        c+=vec3(.04,.047,.065)*pearl*hot;
        float rim=1.-smoothstep(.001,.023,abs(wet-.511));
        float rain=smoothstep(.471+.017*gravel,.526+.021*gravel,wet);
        float water=up*rain*(.479+.421*gaze)*(.37+.63*planar);
        float sky=dot(reflected,vec3(.314,.517,.169));
        vec3 pool=reflected*vec3(1.065,1.078,1.105)*(.521+.787*sky)+vec3(.043,.069,.106);
        if(stair&&k==12.&&p.x>49.192&&p.x<52.139){
            vec2 st=p.zy*vec2(.522,.739);
            vec4 v_patch=texture(_Grain,st*.754+.04*speckle.br);
            vec3 crag=mural(_Fieldstone,st+v_patch.rg*.016);
            float mossy=smoothstep(.438,.614,v_patch.r*.394+grit.r*.351+v_patch.g*.255+.138*up);
            vec3 fern=mix(vec3(.114,.203,.071),vec3(.534,.603,.181),saturate(.272+fine+1.21*opening));
            c=mix(c,crag*vec3(.629,.69,.587)*(.691+.637*opening)+spot*.19,.734);
            c=mix(c,fern,mossy*.648);
        }
        if(!stair){
            if(garden&&k==12.&&p.y<4.15){
                vec3 rough=mural(_Fieldstone,p.xz*vec2(.767,.538)+.011*b.rg);
                float darkRim=1.-smoothstep(.008,.032,abs(p.y-4.115));
                c=mix(c,rough*vec3(.523,.517,.477)+spot*.152,.608*darkRim);
                c+=reflected*planar*(.296+.498*rain)*up*darkRim;
            }
            float floorY=garden?4.092:11.568;
            float ground=1.-smoothstep(.049,.139,abs(p.y-floorY));
            float soil=ground*up;
            c=mix(c,pool,saturate(water*soil*.731));
            c+=soil*(spot*(.071+pearl*.329)+vec3(.127,.161,.188)*rim*sky);
            c+=soil*(.116+.134*glint)*gaze*pearl*rain;
            if(walkway>.02){
                vec2 joint=abs(fract((p.xz-vec2(61.574,80.531))/vec2(1.377,.86))-.5);
                float stoneLine=smoothstep(.48,.498,max(joint.x,joint.y));
                float border=smoothstep(.449,.475,max(joint.x,joint.y));
                c*=1.-walkway*soil*(.284*stoneLine-.073*border);
            }
        }else{
            float side=p.x<55.?abs(p.x-48.18):abs(p.x-62.951);
            float mossLine=p.x<55.?smoothstep(.583,1.166,side):smoothstep(2.023,2.807,side);
            float edge=smoothstep(.493,.619,wet+.204*fine)*mossLine;
            vec3 moss=mix(vec3(.171,.234,.111),vec3(.493,.618,.138),saturate(opening+.267+fine));
            c=mix(c,moss,.65*edge);
            c+=vec3(.089,.087,.079)*up+.137*rain*pearl*up+spot*(.276+.173*opening);
            c*=1.-.16*smoothstep(.12,.88,-n.z)*(.41+.59*mossLine);
        }
    }
    if(k==3.||k==21.||k==22.||k==23.||k==31.||k==33.||k==55.||k==57.||k==0.||k==37.){
        vec2 woodUV=vec2(p.x+p.z,p.y);
        vec4 fiber=texture(_Grain,(k==3.?woodUV:woodUV.yx)*vec2(5.184,.289)+.063*a.gr);
        float grain=.274*(fiber.r-.5)+.146*(fiber.g-.5);
        float scattered=.087+.149*opening+.072*up;
        float wood=k==3.||k==21.||k==23.||k==22.?1.:0.;
        vec3 fleck=vec3(.165,.103,.05)*smoothstep(.712,.851,fiber.r)*(.36+.94*opening);
        c*=vec3(1.066,1.058,1.018)+grain*wood;
        c+=vec3(.068,.041,.016)*wood+fleck*wood+spot*(.064+.178*hot);
        if(rack){
            c+=vec3(.083,.057,.024)*(.727+wood*.345);
            c+=vec3(.041,.025,.017)*gaze;
            c+=vec3(.138,.103,.076)*opening*(.79+.51*sh);
        }
        if(k==55.||k==57.||k==31.)c+=gaze*vec3(.163,.109,.051);
        if(stair&&k==3.)c+=scattered*vec3(.779,.554,.304);
        if(stair&&k==31.)c+=vec3(.066,.047,.028)*hot;
    }
    if(k==24.&&court){
        c*=vec3(.918,.942,.991)+.069*(b.r-.5);
        c+=spot*up*(.343+.279*glint);
        c+=up*planar*reflected*vec3(.066,.084,.127)*gaze;
    }
    return c-.703*max(c-.957,0.);
}


float canopyAt(vec3 p){
    vec2 q=p.xz+p.y*vec2(.687,-.723);
    vec2 uv=vec2(q.x*.877+q.y*.481,q.y*.877-q.x*.481);
    vec2 drift=texture(_Grain,uv*.191).rg-.5;
    float l=mapleOpacity(mirrorUV(uv*vec2(.352,.561)+drift*.227),2.59);
    float r=mapleOpacity(mirrorUV(q*vec2(.517,.638)+drift*.151),3.02);
    vec4 twigs=texture(_Grain,q*vec2(.237,.319)+drift*.184);
    float breakUp=smoothstep(.369,.596,dot(twigs.rgb,vec3(.372,.421,.207)));
    return saturate(.955-1.021*l-.846*r)*(.191+.823*breakUp);
}
vec3 shrineFinish(vec3 p,vec3 n,vec3 eye,float k,vec3 c,float sh){
    float x=p.x-62.951;
    float h=p.y-11.56;
    bool avenue=abs(x)<6.33 && p.z<80.62;
    bool sanctuary=abs(x)<6.26 && p.z>96.17 && p.z<106.7 && h>-.02;
    bool basin=p.x>68.88 && p.x<75.47 && p.z>84.56 && p.z<91.067 && h>.024 && h<3.422;
    bool wishes=p.x>73.81 && p.x<75.36 && p.z>93.12 && p.z<101.32 && h>.14 && h<2.78;
    bool stair=k==1. && ( (avenue&&abs(x)<2.745) ||
        (abs(p.x-48.18)<1.041 && p.z>82.01 && p.z<95.53) ||
        (sanctuary&&abs(x)<2.438&&p.z<99.02&&h<1.213) );
    bool lion=sanctuary && (k==1.||k==12.) && abs(abs(x)-3.997)<.774 && abs(p.z-97.578)<.771;
    bool bracket=(sanctuary||basin||wishes) && (k==3.||k==23.||k==21.||k==22.);
    if(!(stair||lion||bracket||(k==60.&&avenue)||k==61.||k==71.||k==72.||k==73.||
       (wishes&&k==76.)||(sanctuary&&k==27.)))return c;
    float branch=canopyAt(p);
    float sky=saturate(.32+.677*sh);
    float front=saturate(dot(n,normalize(vec3(.687,1.,-.723))));
    vec3 sun=vec3(1.,.821,.531)*branch*(.512+.488*sky);
    vec2 uv=abs(n.y)>.69?p.xz:vec2(p.x+p.z,p.y);
    vec4 chips=texture(_Grain,uv*vec2(1.923,1.552));
    float grit=dot(chips.rgb-.5,vec3(.636,.792,.312))+.156*(chips.a-.5);
    if(stair||lion){
        
        
        float age=texture(_Grain,uv*.874).r+.261*grit;
        float rise=fract((p.y-(sanctuary?11.56:0.))/.17+.0001);
        float lip=genkanBand(rise-.865,.071,.059);
        float contact=1.-smoothstep(.06,.27,rise);
        float damp=smoothstep(.478,.652,age);
        vec3 mineral=vec3(.336,.354,.383)*(.897+.567*grit+.29*age);
        if(stair){
            float up=saturate(n.y);
            float side=abs(p.x-(p.x<55.?48.18:62.951));
            float moss=smoothstep(.543,.732,age+.061*side)*smoothstep(.61,1.08,side*(p.x<55.?1.16:.481));
            c=mix(c,mineral,.406)*(.911+.276*grit);
            c*=1.-.309*contact*(1.-up)-.173*damp;
            c=mix(c,vec3(.163,.216,.072)*(.828+grit),moss*.662);
            float pools=smoothstep(.535,.633,texture(_Grain,p.xz*vec2(.49,.296)).r+.208*grit);
            float glisten=smoothstep(.516,.689,chips.g+.341*grit)*pools;
            c+=vec3(.102,.153,.204)*(lip*(1.-up)+up*(.197+1.45*damp)+(.25+.75*up)*glisten);
            c+=vec3(.144,.201,.297)*glisten*smoothstep(.21,1.78,x);
            c+=sun*(.579+.521*up+.196*lip)*(.733+.51*grit);
        }else{
            float statue=smoothstep(1.57,1.71,h);
            float moss=smoothstep(.494,.697,age+.097*(1.-saturate(h))+.071*saturate(n.y)
                +.063*genkanBand(h-1.358,.104,.049));
            c=mix(c,mineral,.568)*(.844+.446*grit+.186*front);
            c=mix(c,vec3(.164,.231,.088)*(.85+.816*grit),moss*(.856-.613*statue));
            c*=1.-.267*genkanBand(h-1.391,.066,.051);
            c+=vec3(.276,.234,.175)*statue*front+sun*(.243+.419*front);
            c+=vec3(.108,.135,.168)*statue*pow(1.-saturate(dot(n,eye)),3.);
        }
    }else if(k==61.||k==60.){
        float pillar=k==61.?step(abs(abs(x)-2.229),.339):1.;
        vec2 grainUV=mix(uv.yx,uv,pillar);
        float fibre=texture(_Grain,grainUV*vec2(6.513,.305)).g-.5;
        float edge=pow(1.-saturate(dot(n,eye)),3.);
        if(k==61.){
            float wear=smoothstep(.613,.721,.419+grit*.39+fibre*.537);
            c*=vec3(.991,.872,.829)*(.672+.471*front+.423*fibre);
            c=mix(c,vec3(.372,.168,.072),.69*wear);
            c+=sun*vec3(.638,.434,.225)*(.543+.847*front);
            c+=vec3(.174,.146,.107)*edge;
        }else{
            c=c*(.893+.279*fibre)+sun*(.123+.49*front);
            c+=vec3(.132,.158,.074)*edge*sky;
        }
    }else if(k==27.){
        
        vec3 d=vec3(abs(x)-3.176,h-4.024,p.z-100.191);
        if(max(max(abs(d.x),abs(d.y)),abs(d.z))<.265){
            vec2 side=vec2(abs(n.z)>.63?d.x:d.z,d.y);
            float frame=paperGrid(side/.502+.5,vec2(3.,4.),.066);
            float glow=saturate(1.10-4.02*dot(side,side));
            c=mix(vec3(.216,.103,.052),vec3(1.24,.937,.512)*(.636+.446*glow+.091*grit),.143+.857*frame);
        }
    }else if(bracket){
        float upright=(k==3.||k==21.)?1.:0.;
        vec2 fibres=mix(uv.yx,uv,upright);
        vec3 wood=mural(_Cypress,fibres*vec2(.692,.186));
        float grain=texture(_Grain,fibres*vec2(8.93,.245)).g-.5;
        float depth=1.-smoothstep(1.2,4.387,p.z-99.254);
        float roof=saturate(-n.y);
        float exposure=basin?.419:wishes?.505:.412*depth;
        float closePost=basin?1.-smoothstep(.31,1.682,length(eyeP.xz-p.xz)):0.;
        float fibre=texture(_Grain,fibres*vec2(3.819,.086)).r-.5;
        c=mix(c,wood*vec3(.746,.702,.676),.168)*(.892+.448*grain+.123*front+fibre*(.327+.57*closePost));
        if(basin){
            vec2 st=vec2(p.x+p.z,p.y);
            float grainClose=texture(_Grain,st*vec2(18.44,.754)).g-.5;
            float streak=texture(_Grain,st*vec2(6.17,.218)).r-.5;
            float fine=mapleOpacity(mirrorUV((p.xz+vec2(.687,-.723)*p.y)*vec2(1.742,2.98)),1.74);
            c*=1.+closePost*(.538*grainClose+.377*streak);
            c+=vec3(.347,.242,.109)*closePost*branch*(1.-fine);
        }
        c*=1.-.184*roof;
        c+=sun*exposure*(.365+.887*front)*(1.-.923*roof);
        if(wishes)c+=vec3(.105,.066,.026)*saturate(-n.x);
    }else if(k==71.){
        
        
        vec4 cloud=texture(_Grain,uv*.568+chips.rg*.067);
        float wet=smoothstep(.47,.641,cloud.r*.52+cloud.b*.346+chips.g*.134+grit*.172);
        float fringe=1.-smoothstep(.22,.91,h);
        float moss=smoothstep(.441,.618,.315*grit+.372*cloud.g+.176*chips.r+.327*cloud.r+.15*fringe
            +.036*(1.-saturate(n.y)));
        vec3 stone=vec3(.278,.286,.279)*(.821+1.111*grit+.347*cloud.g);
        stone*=.943-.223*wet+.266*front;
        vec3 plant=mix(vec3(.086,.137,.057),vec3(.327,.394,.091),saturate(.28+grit+.41*branch));
        c=mix(mix(c,stone,.867),plant,moss*(.939-.067*saturate(n.y)));
        c+=sun*(.147+.229*front)*(.853+.468*grit);
        float litRim=smoothstep(.842,.882,h);
        float fleck=smoothstep(.457,.713,chips.b+.29*chips.r-.109);
        c+=vec3(.143,.198,.239)*wet*(.081+.573*saturate(n.y));
        c+=vec3(.316,.283,.213)*litRim*(.136+fleck*.543+branch*.432);
        c+=vec3(.368,.334,.252)*fleck*branch*.643;
    }else if(k==72.||k==73.){
        float rings=texture(_Grain,vec2(uv.x*.506,uv.y*17.59)).r-.5;
        c=c*vec3(.778,.749,.689)*(.887+.184*front+.422*rings)+sun*(.368+.191*front);
    }else if(k==76.){
        c+=sun*.169;
    }
    return c-.713*max(c-.988,0.);
}
`,to=`
uniform sampler2D worn_diff,worn_nor_gl,worn_arm;
vec3 mineral(vec3 rgb,vec2 uv,vec3 N,vec3 L,vec3 V,float spec){
  vec3 color=texture2D(worn_diff,uv).rgb;
  vec2 arm=texture2D(worn_arm,uv).rg;
  vec2 xy=texture2D(worn_nor_gl,uv).xy*2.-1.;
  vec3 t=abs(N.y)>.7?vec3(1.,0.,0.):normalize(cross(N,vec3(0.,1.,0.)));
  vec3 B=normalize(N+.67*(xy.x*t+xy.y*cross(t,N)));
  float m=dot(B,L)-dot(N,L);
  float g=pow(max(0.,dot(B,normalize(V+L))),mix(88.,14.,arm.y));
  return rgb*clamp(.45+1.1*color,.55,1.43)*(.32+.68*arm.x)*clamp(1.+m*.52,.7,1.35)+vec3(.34,.32,.27)*g*spec*(1.-.8*arm.y);
}
`,oo=`
float bell(vec2 p){return 1./(1.+dot(p,p));}
float confection(vec3 p){
  float z=p.x<172.?461.92:463.69;
  vec2 d=vec2(mod(p.x-173.75,3.24)-1.62,p.z-z);
  float strip=bell(d*vec2(.62,.55));
  float mask=smoothstep(151.,155.,p.x)*(1.-smoothstep(191.,195.,p.x));
  float shop=strip*(.77+.23*cos(3.*p.x))+.57*bell(vec2(d.x*.16,(p.z-z-1.)*.77));
  float festoon=bell(vec2(mod(p.x-154.,4.)-2.,p.z-457.4)*.53);
  return mask*(shop+.29*festoon)*(1.-smoothstep(5.8,8.1,p.y));
}
float quay(vec3 p){
  vec2 d=vec2(p.x-225.99,mod(p.z-557.,5.)-2.5);
  vec2 a=vec2(p.x-232.96,mod(p.z-548.,18.)-9.);
  return (bell(d*vec2(.87,.71))+.65*bell(a*.5))*(1.-smoothstep(4.9,7.,p.y));
}
`,ao=`
uniform float laneView,shower,saturationWet;
float yoko(vec3 p){
 return smoothstep(297.,304.,p.x)*(1.-smoothstep(347.6,352.2,p.x))*
 (1.-smoothstep(7.45,10.8,abs(p.z-487.)))*(1.-smoothstep(11.,21.,p.y));
}
vec3 mistY(vec3 c,float d,vec3 r,float y){
 float wet=shower;
 float low=1.-smoothstep(5.,18.,y);
 float amount=laneView*(1.-exp(-max(0.,d-3.7)*(.0034+wet*(.023+.012*low))));
 vec3 nightFog=mix(vec3(.078,.139,.19),vec3(.149,.244,.278),low);
 vec3 skyFog=mix(vec3(.623,.731,.808),vec3(.548,.635,.708),wet);
 skyFog=mix(skyFog,vec3(.88,.645,.465),afternoon*(1.-wet*.62));
 vec3 air=mix(skyFog,nightFog,night);
 float cone=exp(-abs(r.y+.024)*5.);
 air+=vec3(.012,.034,.051)*cone*(.36+.78*wet);
 // Pinprick light still reaches the camera through the mist.
 return mix(c,air,amount*.963)+max(vec3(0.),c-.488)*amount*.215;
}
`,ro=`
uniform sampler2D poolMap;
vec4 poolAt(vec3 p){
 vec2 q=vec2(p.x-296.,p.z-479.)/vec2(56.,16.);
 return texture2D(poolMap,clamp(q,0.,1.));
}
vec3 streetLight(vec3 p,vec3 n,vec3 rgb,float sunVisibility){
 float h=p.y-3.;
 float shift=1.-smoothstep(1.4,6.7,abs(h-1.97));
 float sky=1.-smoothstep(2.95,4.45,abs(p.z-487.));
 float lightSide=.73+.21*n.y+.37*max(0.,n.z*sign(487.-p.z));
 vec3 fill=mix(vec3(.267,.328,.407),vec3(.084,.133,.176),night);
 fill*=vec3(.91,.99,1.)*(.77+.41*n.y+.33*sky+.14*max(.0,n.x));
 vec3 sun=mix(vec3(1.06,.955,.786),vec3(1.17,.708,.372),afternoon);
 float key=sunVisibility*(1.-shower*.91)*(1.-night*.959);
 vec3 glow=rgb*shift*lightSide*(.43+.678*night);
 vec3 trim=vec3(.075,.16,.21)*(1.-abs(n.y))*(.29+.54*night);
 float recess=smoothstep(3.76,5.41,abs(p.z-487.));
 vec3 bounce=mix(vec3(.063,.093,.11),vec3(.079,.067,.059),clamp((rgb.r-rgb.b)*2.42,0.,1.));
 return fill+key*sun+glow+recess*bounce+trim*sky+afternoon*vec3(.109,.049,.018);
}
`,so=`
float wavelet(vec2 u,float clock){
 vec2 g=floor(u);
 vec2 v=fract(u)-.19-.61*vec2(h21(g+1.),h21(g+11.7));
 float d=length(v);
 float phase=fract(clock+h21(g+.84)*11.2);
 float ring=d-.254*phase;
 float intensity=1.-smoothstep(.022,.049,abs(ring));
 return (1.-phase)*intensity*sin(ring*132.);
}
vec3 stoneStreet(vec3 P,vec3 D,vec3 R,float distanceToEye,vec4 field,float direct,vec3 illumination){
 vec2 p=P.xz-vec2(300.,487.);
 float exposure=1.-smoothstep(2.65,3.7,abs(p.y));
 float estate=yoko(P);
 float rain=mix(.096+.195*night,saturationWet*(.46+.54*exposure),estate);

 vec2 slab=p*vec2(1.345,2.29);
 slab.x+=h21(vec2(5.4,floor(slab.y)))*3.;
 vec2 raw=fract(slab);
 vec2 id=floor(slab);
 // Hand-laid lengths share endpoints even where the neighbouring stone is shorter.
 float a=.5+.43*(h21(id+.69)-.5);
 float side=raw.x-a;
 vec2 tile=floor(slab+vec2(step(.0,side),.0));
 float block=h21(tile+.618);
 float micro=noise(p*83.14);
 float grain=noise(p*27.43)*.39+noise(p*61.7)*.34+micro*.27;
 float large=fb(p*.614+22.74),dirt=fb(p*4.51+21.96);
 float cut=min(abs(side)*.735,min(raw.y,1.-raw.y)*.422);
 float aa=clamp(fwidth(P.x)+fwidth(P.z),.002,.11);
 float seamLine=(1.-smoothstep(.001,.0068+.28*aa,cut+(.5-grain)*.004))*(1.-smoothstep(.022,.11,aa));
 float lip=(1.-smoothstep(.004,.018+aa*.28,cut))*(1.-smoothstep(.016,.095,aa));
 float depression=large*.604+dirt*.207+grain*.083+block*.086+.059*noise(p*vec2(.603,1.524));
 float water=smoothstep(.475,.58,depression+.213*(rain-1.))*rain;
 float tide=(1.-smoothstep(.002,.016,abs(depression-.518-.213*(1.-rain))))*rain;
 float rough=clamp(.91-.416*rain-.315*water+.085*(block-.55)+.2*lip,.075,1.);
 vec3 dry=mix(vec3(.347,.352,.359),vec3(.455,.46,.464),block);
 dry=mix(dry,vec3(.414,.355,.322),.23*smoothstep(.81,.94,block));
 vec3 rocks=dry*(.755+.154*large+.198*dirt+.29*(grain-.44));
 vec3 c=rocks*illumination*(1.-rain*.34-water*.19)*(1.-.54*seamLine);
 c+=vec3(.069,.073,.078)*(lip-seamLine)*(.22+rain*.45)*(.46+grain);
 c+=field.rgb*(.048+.142*rain)*(.52+grain);
 c*=1.-.86*field.a;
 if(streetWet>.001&&distanceToEye<91.){
   vec4 pr=puddlePV*vec4(P,1.);
   vec2 uv=pr.xy/pr.w*.5+.5;
   float inBounds=smoothstep(.0,.026,min(min(uv.x,uv.y),1.-max(uv.x,uv.y)));
   vec2 perturb=vec2(noise(p*vec2(52.,79.)),noise(p*vec2(28.,108.)))-.5;
   perturb+=vec2(grain,dirt)-.52;
   perturb+=.63*vec2(noise(p*.85),noise(p*2.1))-.31;
   float ripple=0.;
   if(shower>.01&&distanceToEye<17.){
     float waves=wavelet(p*1.56,uTime*.987)+wavelet(p*2.04+74.,uTime*1.32);
     ripple=waves*shower*(.36+.72*water)*exposure*(1.-smoothstep(8.,17.,distanceToEye));
     perturb+=vec2(-.67,1.65)*ripple;
   }
   vec2 wobble=vec2(.009,.064)*(.032+rough*rough*1.82)*perturb;
   uv+=wobble+vec2(.00051,.0039)*(block-.5)*(1.-.9*water);
   vec2 lobes=vec2(.0024,.025)*rough*rough;
   vec3 reflected=texture2D(streetMirror,uv).rgb*.46;
   reflected+=(texture2D(streetMirror,uv-lobes).rgb+texture2D(streetMirror,uv+lobes).rgb)*.19;
   reflected+=(texture2D(streetMirror,uv-2.84*lobes).rgb+texture2D(streetMirror,uv+2.84*lobes).rgb)*.08;
   float grazing=pow(clamp(1.-abs(D.y),.0,1.),3.);
   float spec=(.034+rain*(.281+.407*water+.184*grazing))*(1.-.79*seamLine);
   spec*=streetWet*inBounds*(1.-smoothstep(62.,91.,distanceToEye))*(1.-.74*field.a);
   c=mix(c,reflected*vec3(.881,.949,1.),spec);
   c+=reflected*reflected*spec*(.082+.352*night);
   c+=max(.0,ripple)*vec3(.122,.17,.189)*(.33+field.r);
   c+=vec3(.054,.067,.079)*tide*(.24+rain*.475);
 }
 c+=vec3(.71,.743,.745)*(.031+.046*rain)*smoothstep(.61,.87,grain)*direct;
 return max(c,vec3(.009,.012,.016));
}
`,io=`
uniform sampler2D lampSeal;
vec3 finishProp(vec3 P,vec3 v,vec3 n,float style,float seed,float edge,float top,vec3 light,vec3 base,vec4 field){
 float depth=P.y-3.;
 float occ=smoothstep(.0,.193,depth);
 float rx=abs(dot(v,n));
 float rough=.56,metal=.04;
 vec3 rgb=base;
 bool horizontal=top>.52;
 float lengthwise=span.y>max(span.x,span.z)?P.y:(span.x>span.z?local.x:local.z);
 float across=span.y>max(span.x,span.z)?(abs(n.z)>.52?local.x:local.z):(horizontal?(span.x>span.z?local.z:local.x):local.y);
 vec2 st=vec2(lengthwise,across)+seed*43.;
 float gran=noise(st*47.);
 float wear=noise(st*2.);
 if(style==65.){
   // Luminescent, ribbed mulberry paper with raised vertical ribs and lampblack ink.
   float y=clamp(local.y/span.y+.5,0.,1.);
   float f=y*16.;
   float land=abs(fract(f+.5)-.5);
   float band=(1.-smoothstep(.038,.141+fwidth(f)*.18,land))*(1.-smoothstep(.4,.93,fwidth(f)));
   float edgeRim=smoothstep(.23,.477,abs(y-.5));
   float bamboo=1.-smoothstep(.005,.039,abs(fract(clothUV.x*12.)-.5));
   float paperNoise=noise(clothUV*vec2(184.,145.));
   float ink=0.;
   float cap=clamp(section.w,.0,5.);
   vec2 art=vec2((fract(clothUV.x*2.)-.5)*2.32+.5,(y-.5)*1.89+.5);
   if(min(art.x,art.y)>.001&&max(art.x,art.y)<.999)
     ink=texture2D(lampSeal,(vec2(mod(cap,3.),1.-floor(cap/3.))+art)/vec2(3.,2.)).r;
   vec3 heat=rgb*vec3(1.22,1.10,.955)+vec3(.21,.118,.044)*pow(rx,1.45);
   heat.g+=.043*(seed-.38);
   heat*=1.-.282*edgeRim-.228*band-.106*bamboo+.107*(paperNoise-.5);
   heat*=.718+.177*night+.114*seed+.019*shower;
   heat*=1.-.092*step(.58,heat.g);
   heat+=vec3(.02,.032,.038)*paperNoise;
   heat=mix(heat,vec3(.095,.034,.024)+heat*.117,.979*ink);
   return heat;
 }
 if(style==66.)return base*(.88+.36*night);
 if(style==60.){
   vec2 q=st*vec2(.747,15.93);
   q.y+=1.33*noise(q*vec2(.43,.08))+.15*sin(st.x*5.);
   float ring=noise(q*vec2(2.3,6.72));
   float oak=.27*noise(q*.774)+.389*ring+.35*noise(q*vec2(1.,2.24));
   rgb*=vec3(1.03,.957,.921)*(.613+.682*oak+.182*gran);
   rgb+=vec3(.084,.052,.028)*smoothstep(.62,.71,ring);
   rough=.46+.31*oak;
 }else if(style==61.||style==62.){
   metal=style==62.?.86:.76;
   rgb*=.71+.24*gran+.23*wear;
   float scratches=smoothstep(.64,.78,noise(st*vec2(3.2,239.)));
   rgb+=vec3(.085,.067,.042)*scratches;
   rough=.237+.274*gran+.18*wear;
 }else if(style==63.||style==67.){
   rough=style==67.?.17:.32;
   rgb*=.941+.107*gran;
   metal=style==67.?.32:.08;
 }else if(style==64.){
   rough=.95;rgb*=.89+.12*gran+.06*cos(st.x*324.);
 }else if(style==68.){
   rgb*=.65+.448*gran;rough=.752-.49*saturationWet;
 }else if(style==69.){
   rough=.58;rgb*=.771+.233*gran;
 }
 float damp=saturationWet*smoothstep(2.49,4.42,4.58-abs(P.z-487.));
 rough=max(.116,rough-.18*damp);
 vec3 l=normalize(vec3(.33,.733,clamp(487.-P.z,-.93,.93)));
 vec3 h=normalize(l-v);
 float shine=pow(max(.001,dot(n,h)),clamp(2./(rough*rough)-2.,1.61,170.));
 vec3 fresnel=mix(vec3(.041),rgb,metal);
 fresnel+=(1.-fresnel)*pow(1.-min(rx,1.),4.);
 float rolled=0.;
 if(section.z==0.){
   vec3 edgeGap=span*.5-abs(local);
   vec3 edgeTest=mix(edgeGap,vec3(3.),step(vec3(.71),abs(baseNormal)));
   float d=min(edgeTest.x,min(edgeTest.y,edgeTest.z));
   rolled=(1.-smoothstep(.0,.0065,d))*(1.-smoothstep(.006,.045,fwidth(d)));
 }
 vec3 c=rgb*light*(1.-.38*metal);
 c+=vec3(.437,.568,.687)*fresnel*(.103+.35*metal)*(.31+.73*top+.66*wear);
 c+=fresnel*(field.rgb+.168)*shine*(.628+1.27*(1.-rough));
 if(section.z==14.){
   c*=.79+gran*.25;
   float tuck=smoothstep(.345,.438,length(local.xz)/span.x);
   float rimline=1.-smoothstep(.002,.007,abs(local.y+.009));
   c*=1.-.31*tuck*rimline;
   c+=vec3(.077,.038,.024)*tuck*max(0.,n.y);
 }
 c+=rolled*(.124+.332*metal)*mix(vec3(.51,.61,.68),field.rgb,.46);
 return c*(.54+.46*occ);
}
`,Ve=`
uniform vec3 sunDir;
uniform sampler2D noiseMap,heights;
uniform float uTime,night,afternoon,stationView;
`+ao+`
float sat(float v){return clamp(v,0.,1.);}
float h21(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){return texture2D(noiseMap,p*(1./256.)).r;}
float fb(vec2 p){
  return noise(p)*.545+noise(p*2.11)*.26+noise(p*4.53)*.133+noise(p*10.81)*.062;
}
vec3 airLight(vec3 ray){
  float s=max(0.,dot(sunDir,ray));
  vec3 day=mix(vec3(.623,.765,.872),vec3(.98,.814,.663),pow(s,4.6));
  vec3 sodium=mix(vec3(.082,.156,.277),vec3(.391,.204,.245),pow(s,3.));
  day=mix(day,day*vec3(1.09,.985,.869)+vec3(.056,.018,.023),afternoon);
  return mix(day,sodium,night);
}
vec3 atmosphere(vec3 c,vec3 ray,float d,float y){
  float den=mix(.00036,.000208,smoothstep(0.,340.,y));
  float trans=exp(-d*(den+.00016*smoothstep(1150.,3800.,d)));
  vec3 atm=mix(airLight(ray),vec3(.4,.67,.864),.36*smoothstep(.1,.63,ray.y));
  atm=mix(atm,airLight(ray)*mix(1.,.36,smoothstep(.06,.55,ray.y)),night);
  if(stationView>.001){
    float f=(1.-exp(-.013*max(0.,d-5.)))*stationView;
    vec3 haze=mix(vec3(.713,.785,.84),vec3(.901,.768,.616),afternoon);
    c=mix(c,mix(haze,vec3(.114,.164,.235),night),f*.90);
  }
  vec3 clearColor=mix(atm,c,trans);
  return laneView>.001?mistY(clearColor,d,ray,y):clearColor;
}
vec3 horizon(vec3 D){
  float y=max(.0,D.y);
  float sun=max(0.,dot(sunDir,D));
  vec3 c=mix(airLight(D),vec3(.155,.507,.81),smoothstep(-.052,.485,y));
  c=mix(c,vec3(.053,.251,.534),smoothstep(.16,.99,y));
  c+=vec3(.52,.405,.247)*pow(sun,18.)+vec3(.95,.71,.34)*pow(sun,370.)+vec3(1.,.86,.64)*pow(sun,5200.);
  vec3 blue=mix(airLight(D),vec3(.031,.072,.194),smoothstep(-.06,.32,y));
  blue=mix(blue,vec3(.012,.019,.063),smoothstep(.18,.83,y));
  float moon=max(0.,dot(normalize(vec3(-.495,.347,.869)),D));
  blue+=vec3(.41,.61,.88)*(.16*pow(moon,22.)+.31*pow(moon,326.)+smoothstep(.99971,.99978,moon));
  return mix(c,blue,night);
}
`,lo=Ve+`
varying vec3 ray;
void main(){
  vec3 D=normalize(ray);
  vec3 c=horizon(D);
  vec2 p=(D.xz/(max(.01,D.y)+.105))*2.12+vec2(37.,8.+uTime*.018)+cameraPosition.xz*.00076;
  float density=fb(p+vec2(.6,1.));
  float low=smoothstep(.456,.69,density+.062*(fb(p*8.7)-.5))*smoothstep(.025,.136,D.y);
  float edge=fb(p+vec2(.48,.89));
  float shade=sat(1.03+3.83*(edge-density)-density*.31);
  vec3 cloud=mix(vec3(.581,.695,.805),vec3(1.,.981,.933),shade);
  cloud+=.21*pow(max(0.,dot(sunDir,D)),6.)*vec3(1.,.77,.5);
  if(night>.001){
    vec2 stars=D.xz*198./(max(.0,D.y)+.82);
    float star=h21(floor(stars));
    float shine=(1.-smoothstep(.0,.29,length(fract(stars)-.5)))*smoothstep(.985,1.,star);
    c+=vec3(.60,.78,1.)*night*shine*smoothstep(.095,.48,D.y)*(.56+.25*sin(star*2957.+uTime*.76));
    cloud=mix(cloud,mix(vec3(.046,.066,.15),vec3(.17,.246,.398),shade),night);
  }
  float pier=1.-smoothstep(36.,58.,distance(cameraPosition.xz,vec2(230.,575.)));
  float moon=dot(D,normalize(vec3(-.495,.347,.869)));
  low*=1.-pier*night*.87*smoothstep(.958,.999,moon);
  c=mix(c,cloud,low*.93);
  c+=pier*night*vec3(.59,.754,1.)*(.17*pow(max(moon,0.),48.)+.33*pow(max(moon,0.),219.)+1.01*smoothstep(.99937,.9995,moon));
  float dusk=(1.-smoothstep(18.,52.,distance(cameraPosition.xz,vec2(174.,460.))))*afternoon;
  c=mix(c,mix(vec3(.99,.568,.299),vec3(.331,.337,.538),smoothstep(.12,.88,D.y))+.18*cloud*low,.78*dusk);
  float high=smoothstep(.47,.72,fb(p*vec2(.73,2.96)+31.));
  c+=vec3(.13,.15,.154)*(1.-.81*night)*high*smoothstep(.16,.41,D.y);
  if(laneView>.0){
    vec3 overcast=mix(vec3(.41,.523,.653),vec3(.07,.116,.169),night);
    c=mix(c,overcast*(.831+.18*density+.086*shade),laneView*shower*.894);
  }
  gl_FragColor=vec4(c,1.);
}`,Go=to+oo+Ve+`
uniform mat4 lightPV;
uniform sampler2D cityShadow;
uniform sampler2D rigShadow;
uniform mat4 rigPV;
uniform float rigLight;
uniform vec3 rigFoot;
uniform float shadowSize,localShadows,streetWet;
uniform sampler2D wardrobe;
uniform sampler2D localShadow,illumination,streetMirror;
uniform mat4 localPV,puddlePV;
vec4 practical(vec3 p){return texture2D(illumination,(p.xz-vec2(-112.,340.))/624.);}
float contactShade(vec3 p,vec3 n){
  vec3 s=(localPV*vec4(p+n*.086,1.)).xyz*.5+.5;
  vec2 t=vec2(.58/2048.,.58/2048.);
  if(min(s.x,s.y)<.001||max(s.x,s.y)>.999)return 1.;
  float ref=s.z-.000101;
  float k=step(ref,texture2D(localShadow,s.xy+t).x);
  k+=step(ref,texture2D(localShadow,s.xy-t).x);
  k+=step(ref,texture2D(localShadow,s.xy+vec2(t.x,-t.y)).x);
  k+=step(ref,texture2D(localShadow,s.xy+vec2(-t.x,t.y)).x);
  return k*.25;
}
varying vec3 point,nrm,albedo,baseNormal;
varying vec2 clothUV;
varying vec4 section;
varying vec3 local,span;
float shadowing(vec3 p,vec3 n){
  if(localShadows>.5&&abs(p.x-195.)<307.&&abs(p.z-519.)<177.&&p.y<109.)return contactShade(p,n);
  vec3 s=(lightPV*vec4(p+n*.73,1.)).xyz*.5+.5;
  if(min(s.x,s.y)<.001||max(s.x,s.y)>.999)return 1.;
  vec2 t=vec2(.44,.44)/shadowSize;
  float ref=s.z-.00023;
  float k=step(ref,texture2D(cityShadow,s.xy+t).x);
  k+=step(ref,texture2D(cityShadow,s.xy-t).x);
  k+=step(ref,texture2D(cityShadow,s.xy+vec2(t.x,-t.y)).x);
  k+=step(ref,texture2D(cityShadow,s.xy+vec2(-t.x,t.y)).x);
  return k*.25;
}
float smoothBar(float coord,float period,float width){
  float d=abs(fract(coord/period+.5)-.5)*period;
  float aa=clamp(fwidth(coord),.01,period*.55);
  return (1.-smoothstep(width*.5-aa*.5,width*.5+aa*.5,d))*(1.-smoothstep(period*.31,period,aa));
}
`+ro+so+io+`
void main(){
  vec3 P=point,N=normalize(nrm);
  if(P.y<3.035&&P.x>327.93&&P.x<337.04&&abs(P.z-517.)<15.025)discard;
  vec3 D=P-cameraPosition;
  float dist=length(D);D/=max(.1,dist);
  vec3 R=reflect(D,N);
  float type=floor(section.x+.5);float seed=section.y;
  float shadow=shadowing(P,N);
  float under=0.;
  if(P.y>61.&&P.y<=rigFoot.y+.6&&P.y>rigFoot.y-30.&&length(P.xz-rigFoot.xz)<44.){
    vec3 at=P-rigFoot;
    if(rigLight>.5){
      vec3 uvz=(rigPV*vec4(P+N*.042,1.)).xyz*.5+.5;
      if(min(uvz.x,uvz.y)>.002&&max(uvz.x,uvz.y)<.998){
        float loss=0.;
        for(int j=0;j<6;j++){
          float a=2.4*float(j);
          loss+=step(texture2D(rigShadow,uvz.xy+vec2(cos(a),sin(a))*(.001+.00037*float(j))).r,uvz.z-.00043);
        }
        shadow*=1.-loss/6.;
      }
    }
    vec2 sole=vec2(at.x,abs(at.z)-4.);
    under=(.77*exp(-.46*dot(sole,sole))+.18*exp(-.02*dot(at.xz,at.xz)))*(1.-smoothstep(.11,5.,abs(at.y)));
  }
  float nv=clamp(abs(dot(N,D)),0.,1.);
  float facing=sat(dot(N,sunDir)),key=facing*shadow;
  float top=smoothstep(.72,.97,N.y);
  float height=local.y+span.y*.5;
  float side=abs(baseNormal.x)>abs(baseNormal.z)?local.z:local.x;
  vec3 sun=mix(mix(vec3(1.,.846,.646),vec3(1.33,.812,.409),afternoon),vec3(.071,.108,.203),night);
  float inTown=step(abs(P.x-195.),304.)*step(abs(P.z-519.),166.)*step(P.y,106.);
  vec4 spill=vec4(0.);
  if(inTown>.5&&P.y<22.)spill=practical(P+N*.61);
  // Sunward warm metal, cooler shaded sides and local sky occlusion.
  float nearby=0.;
  if(dist<2040.){
    vec2 offset=vec2(14.,0.);
    for(int i=0;i<4;i++){
      vec2 location=(P.xz+N.xz*22.+offset)/7680.+.5;
      float relative=texture2D(heights,location).r*561.-P.y;
      nearby+=smoothstep(3.,105.,relative);
      offset=mat2(0.,1.,-1.,0.)*offset;
    }
  }
  float ao=1.-.094*nearby*(1.-smoothstep(1190.,2040.,dist));
  float bounce=sat(dot(N,vec3(.061,.391,-.914)));
  vec3 fill=vec3(.399,.50,.676)*(.862+.18*N.y);
  fill+=vec3(.274,.234,.184)*(.15+.85*bounce);
  spill.rgb/=vec3(1.)+.67*spill.rgb;
  vec3 light=mix(fill,vec3(.153,.217,.337)*(.98+.26*N.y)+vec3(.13,.079,.072)*bounce,night)*ao+sun*key*1.03;
  light+=afternoon*vec3(.131,.047,.021)*(.63+.46*N.y);
  light+=spill.rgb*(1.-smoothstep(3.7,17.,P.y))*(.16+.93*night);
  float isLane=laneView*yoko(P);
  vec4 pool=vec4(0.);
  vec3 lanternLight=light;
  if(isLane>.001||type>=60.){
    pool=mix(spill,poolAt(P+.096*N),yoko(P));
    lanternLight=streetLight(P,N,pool.rgb,key);
    light=mix(light,lanternLight,isLane);
    spill.rgb=mix(spill.rgb,pool.rgb*.7,isLane);
    if(type>=60.){
      vec3 result=finishProp(P,D,N,type,seed,1.-nv,top,light,albedo,pool);
      gl_FragColor=vec4(atmosphere(result,D,dist,P.y),1.);
      return;
    }
  }
  if(type==49.||type==50.||type==51.){
    float slope=.59+.13*bounce+.22*N.y+.115*dot(N,vec3(.53,.43,.43));
    float edgeAO=smoothstep(.0,.191,min(height,span.y-height));
    vec3 base=albedo*(slope+.053*edgeAO+.055*spill.rgb);
    base+=.023*pow(1.-nv,3.);
    if(type==49.){
      float gloss=pow(sat(dot(N,normalize(vec3(.13,.85,-.5)-D))),25.);
      base+=vec3(.124,.119,.098)*gloss;
      base*=.78+.22*smoothstep(3.,3.51,P.y);
    }
    if(type==51.){
      vec2 uv=top>.5?P.xz:vec2(P.x+P.z,P.y);
      float grain=noise(uv*vec2(28.,1.5));
      base*=vec3(1.,.947,.87)*(.959+grain*.145-.17*smoothBar(uv.x,.354,.009));
      base*=.83+.17*smoothstep(.0,.43,min(height,span.y-height))+.16*top;
      if(span.x>3.&&top>.5){
        vec2 edge=span.xz*.5-abs(local.xz);
        base*=.64+.36*smoothstep(.0,.86,min(edge.x,edge.y));
        base+=vec3(.126,.073,.044)*pow(1.-nv,2.);
      }
    }
    if(type==50.){
      float grout=max(smoothBar(P.x,.61,.012),smoothBar(P.z,.61,.012));
      base*=1.-.169*grout-.41*spill.a;
      base+=.026*noise(P.xz*6.);
    }
    if(isLane>.001){
      float tableGlow=.19+.325*max(.0,N.y)+.26*max(.0,N.z*sign(487.-P.z));
      vec3 local=lanternLight*.576+vec3(.119,.101,.087)+pool.rgb*(.12+.21*tableGlow);
      base*=mix(vec3(1.),min(vec3(1.24),local+vec3(.118,.137,.157)*(1.-night)),isLane);
    }
    gl_FragColor=vec4(atmosphere(base,D,dist,P.y),1.);return;
  }
  if(type==11.||type==12.||type==13.||type==14.){
    
    // Aggregated practical light, concrete joints, tactile paving, road grit
    // and a projection of the real shops in the mirror below the pavement.
    vec2 st=P.xz;
    float det=noise(st*17.)*.48+noise(st*2.74)*.52;
    float cracks=0.;
    if(type==12.){
      vec2 slab=vec2(st.x*1.42,st.y*1.98);
      slab.x+=.5*mod(floor(slab.y),2.);
      cracks=max(smoothBar(slab.x,1.,.023),smoothBar(slab.y,1.,.036));
      det+=.13*h21(floor(slab));
    }
    float bumps=0.;
    if(type==14.){
      vec2 tile=fract(st/.062)-.5;
      float r=length(tile);
      float cover=1.-smoothstep(.039,.096,fwidth(st.x)+fwidth(st.y));
      bumps=cover*((1.-smoothstep(.162,.278,r))*dot(tile,vec2(3.2,3.8))+.93*smoothBar(st.x,.3,.006)+.91*smoothBar(st.y,.3,.006));
    }
    float dirt=fb(st*.66);
    vec3 c=albedo*(.72+.38*det+.21*dirt-.28*cracks-.19*bumps)*light;
    c*=1.-.62*spill.a;
    if(type==13.)c+=vec3(.106,.11,.149)*night;
    float wet=smoothstep(.28,.76,dirt+det*.113);
    float shine=(.18+.57*wet+.27*night)*(1.-.67*abs(D.y));
    if(type==11.&&dist<91.){
      float grit=noise(st*89.)*.55+noise(st*38.)*.45;
      float track=min(abs(abs(P.z-445.)-3.01),abs(abs(P.z-445.)-6.44));
      float rubber=1.-smoothstep(.1,.49,track+.11*noise(st*4.1));
      float pits=smoothstep(.615,.858,grit);
      c*=.86+.262*grit-.094*rubber;
      c+=vec3(.037,.041,.046)*pits*(.59+.41*key);
      shine*=.72+.24*wet+.18*rubber;
    }
    if(type==13.||type==14.)shine*=.24;
    c+=spill.rgb*(.037+.15*night)*(.38+.53*wet);
    if(streetWet>.001&&N.y>.9&&dist<137.&&type!=12.){
      vec4 sp=puddlePV*vec4(P,1.);
      vec2 uv=sp.xy/sp.w*.5+.5;
      vec2 baseUV=uv;
      uv+=vec2(noise(st*vec2(22.,49.))-.5,det-.5)*vec2(.011,.068)*(.43+.9*(1.-wet));
      vec2 delta=vec2(.0021,.013)*(1.25-.67*wet);
      vec3 glow=texture2D(streetMirror,uv).rgb*.37;
      glow+=(texture2D(streetMirror,uv+delta).rgb+texture2D(streetMirror,uv-delta).rgb)*.22;
      glow+=(texture2D(streetMirror,uv+2.6*delta).rgb+texture2D(streetMirror,uv-2.6*delta).rgb)*.095;
      shine*=smoothstep(.0,.016,min(min(baseUV.x,baseUV.y),1.-max(baseUV.x,baseUV.y)));
      shine*=streetWet*(1.-smoothstep(78.,137.,dist))*(.42+.25*wet);
      c=mix(c,glow,shine*(.155+.24*night));
      c+=glow*glow*shine*(.085+.376*night);
    }
    // Shared hand-laid Yokocho stone across the walking network. Its
    // local flood map gives way to real street lights outside the alley.
    if(type==12.&&N.y>.95&&P.y<3.35&&dist<104.){
      vec4 field=mix(spill*vec4(1.,1.,1.,.69),pool,isLane);
      vec3 paving=stoneStreet(P,D,R,dist,field,key,light);
      c=mix(paving,c,smoothstep(62.,104.,dist));
    }
    if(type==12.&&top>.5&&P.y<3.35&&dist<72.){
      bool west=P.x>149.&&P.x<195.&&P.z>454.&&P.z<468.;
      bool quaySide=P.x<238.&&P.x>225.&&abs(P.z-574.)<27.;
      if(west||quaySide){
        c=mineral(c,st*.389,N,sunDir,-D,.11);
        if(west){
          float x=confection(P);
          float shopZ=P.x<172.?462.52:464.48;
          float awning=smoothstep(shopZ-2.55,shopZ-.5,P.z+.25*noise(st*3.1));
          float sky=(.65+.35*shadow)*(1.-.23*awning);
          c*=vec3(.74,.74,.87)*sky;
          float edge=1.-smoothstep(.23,1.64,abs(P.x-174.27));
          float under=bell((P.xz-vec2(174.29,464.175))*vec2(1.28,4.3))*edge;
          c+=vec3(.392,.196,.076)*(.174+.637*afternoon+.95*night)*x*(.71+.43*det);
          c*=1.-.79*under;
          c+=vec3(.167,.069,.023)*afternoon*(1.-awning)*smoothstep(.036,.47,cos(st.x*.941+st.y*.762))*(.46+.54*shadow);
        }else{
          float line=quay(P);
          float e=bell((P.xz-vec2(232.76,568.2))*vec2(4.67,.64))+bell((P.xz-vec2(232.76,586.2))*vec2(4.67,.64));
          c+=night*(line*vec3(.51,.254,.074)+vec3(.017,.03,.054))*(.69+.61*det);
          c*=1.-.69*e;
        }
      }
    }
    c+=sun*shadow*pow(sat(dot(R,sunDir)),84.)*(.22+.51*wet);
    if(type==12.&&isLane>.001&&N.y>.95){
      c=mix(c,stoneStreet(P,D,R,dist,pool,key,lanternLight),isLane);
    }
    gl_FragColor=vec4(atmosphere(c,D,dist,P.y),1.);return;
  }
  float reflection=sat(dot(R,sunDir));

  vec3 c=albedo*light;
  if(type==8.){
    float v=fb(P.xz*.0056);
    vec3 stone=mix(vec3(.17,.325,.385),vec3(.36,.474,.5),v);
    stone=mix(stone,vec3(.91,.937,.982),smoothstep(740.,1020.,P.y+v*211.+N.y*81.));
    c=stone*light;
    c=mix(c,airLight(D),.39+.49*smoothstep(1180.,6700.,dist));
    c=mix(c,airLight(D),.64*(1.-smoothstep(.0,478.,P.y)));
    gl_FragColor=vec4(c,1.);return;
  }
  if((type==1.||type==5.)&&top<.55){
    float pane=type==1.?1.:0.;
    float w=mix(2.7,4.71,seed),floorH=mix(3.65,5.15,seed);
    float h=height+.13,x=side+seed*24.;
    if(section.z>0.5&&section.z<3.5)x=atan(local.x,local.z)*.252*(span.x+span.z);
    vec2 st=vec2(x/w,h/floorH),id=floor(st),uv=fract(st);
    float far=smoothstep(670.,1930.,dist);
    float row=smoothBar(h,floorH,mix(1.2,.39,pane));
    float mull=smoothBar(x,w,.19);
    float big=smoothBar(x,4.*w,.49);
    float belt=smoothBar(h,floorH*6.,1.02);
    float lightOn=h21(id+seed*981.);
    float block=h21(floor(st/vec2(4.,2.))+seed*91.);
    float horizontal=h21(vec2(id.y,seed));
    float vertical=h21(vec2(id.x,seed));
    // Recessed office interiors slide behind the outer mullions on fly-by.
    vec2 parallax=(uv-.5)+.27*vec2(dot(vec3(-N.z,0.,N.x),D),D.y)/max(.27,nv);
    float room=1.-smoothstep(.4,.56,max(abs(parallax.x),abs(parallax.y)));
    float shades=step(.63,lightOn)*smoothstep(.27,.41,parallax.y+.48*vertical);
    vec3 skyline=horizon(R);
    float reflectedTower=h21(floor(vec2(R.x*33.+R.z*24.,R.x*12.)));
    float urban=smoothstep(-.033,.07,R.y-.23*reflectedTower+.038*block);
    vec3 glass=mix(vec3(.048,.131,.189)+.18*key,skyline*vec3(.67,.78,.91),urban);
    glass+=sun*pow(reflection,103.)*1.14*shadow;
    glass=mix(glass,albedo*(.6+.32*key),.34);
    glass*=.75+.18*block+.055*lightOn+.135*horizontal+.113*vertical;
    vec3 cladding=light*mix(vec3(.625,.683,.77),albedo,.48);
    // Approximate reflections of the surrounding physical buildings by
    // marching the reflected ray through the static district height field.
    if(dist<1170.&&R.y<.74){
      float seen=0.;
      float visibility=1.-smoothstep(810.,1170.,dist);
      for(int k=0;k<5;k++){
        float r=17.+float(k*k)*13.;
        vec3 location=P+R*r+N*9.;
        float level=texture2D(heights,location.xz/7680.+.5).r*561.;
        float reflectionHit=smoothstep(2.,13.,level-location.y)*step(8.,level);
        seen=max(seen,reflectionHit*(1.-.113*float(k)));
      }
      vec3 cityImage=mix(vec3(.041,.098,.15),vec3(.16,.296,.365),sat(R.y+.52));
      glass=mix(glass,cityImage+.065*block,seen*visibility*.61);
    }
    vec3 window=mix(albedo*light*.56,glass,.64+.31*pane);
    window*=ao*(.73+.27*room+.08*shades+.085*key);
    float house=(1.-pane)*smoothBar(h,floorH*5.,7.);
    float lit=smoothstep(.786,.94,lightOn)*(.33+.67*block)*(.95-.77*key)*(1.-far);
    vec3 lamp=mix(vec3(.31,.766,.97),vec3(1.,.66,.277),step(.34,block));
    window+=lamp*lit*(.04+.61*room)*(1.-.48*shades);
    window+=lamp*lit*smoothBar(h-.8*floorH,floorH,.19)*.7;
    if(night>.001){
      float occupancy=.79*lightOn+.16*horizontal+.18*block;
      float floorOpen=smoothstep(.36,.79,occupancy);
      float roomLight=mix(.19,.84,room)*(.51+.61*block)*floorOpen*(1.-.56*shades);
      float ceiling=smoothBar(h-.77*floorH,floorH,.18)*.64;
      float fixture=smoothBar(x,w*.26,.14)*.15;
      vec3 cold=mix(vec3(.142,.546,.79),vec3(.575,.78,.98),horizontal);
      vec3 warm=mix(vec3(.964,.399,.127),vec3(1.,.85,.57),block);
      vec3 litColor=mix(cold,warm,step(.37+pane*.21,block))*(.77+.28*lightOn);
      float lights=(.076+roomLight+ceiling*floorOpen+fixture*roomLight)*(.88+.16*horizontal);
      vec3 dark=mix(vec3(.035,.077,.153),skyline,.39*urban)+vec3(.01,.04,.09)*block;
      vec3 luminous=dark+litColor*lights*(.93-.27*far);
      luminous+=spill.rgb*.37*(1.-smoothstep(4.,12.,P.y));
      window=mix(window,luminous,night);
    }
    vec3 frame=cladding*(.7+.19*horizontal)+.06*sun*key;
    float frameMask=clamp(.85*row+.53*mull+.5*big+.62*belt+.48*house,0.,1.);
    c=mix(window,frame,frameMask);
    c*=1.-.28*smoothBar(h-.42,floorH,.17);
    c+=.125*skyline*pow(1.-nv,3.);
    c=mix(c,(albedo*.38+glass*.49)*ao,far*.65*(1.-night));
    c*=.5+.5*smoothstep(0.,3.6,min(height,span.y-height));
  }else if(type==41.||type==42.){
    bool along=span.x<span.z;
    float u=along?local.z:local.x;
    float v=along?local.x:local.z;
    float width=along?span.x:span.z;
    float edge=smoothBar(abs(v)-width*.424,60.,.2);
    float dash=smoothBar(v,width*.223,.17)*(1.-smoothBar(u,7.,3.21));
    float junction=1.-smoothstep(7.2,9.,abs(mod(u+55.,110.)-55.));
    c=albedo*light*(.81+.24*noise(P.xz*.317));
    c+=vec3(.62,.58,.46)*(.82*edge+.73*dash)*(1.-junction)*(1.-night*.62);
    c+=vec3(.76,.412,.09)*smoothBar(v,70.,.24)*(1.-junction);
    float sodium=exp(-.027*pow(abs(abs(v)-width*.41),2.));
    float pools=.44+.43*cos(.22848*u);
    c+=night*vec3(.28,.14,.048)*sodium*(.29+pools);
    if(type==42.)c+=vec3(.52,.52,.51)*smoothBar(abs(u)-7.71,32.,3.7)*smoothBar(v,1.06,.51);
  }else if(type==20.||type==40.){
    vec3 env=horizon(R);
    float trim=smoothstep(.35,.78,noise(vec2(R.x+R.z,R.y)*vec2(24.,3.)+P.xz*.097));
    env+=vec3(.42,.58,.75)*trim*(.33+.42*night);
    env+=spill.rgb*(.41+.26*night);
    if(type==40.)c=vec3(.019,.029,.047)+.36*env+vec3(.022,.051,.08)*(1.-nv);
    else c=albedo*(light+.11)+env*(.11+.21*pow(1.-nv,3.));
    c+=vec3(.97,.84,.62)*pow(reflection,124.)*(1.2-.98*night);
    c+=trim*.097*vec3(.61,.79,.98);
  }else if(type==19.||type>=24.){
    float edge=pow(1.-nv,2.2);
    vec3 fill=mix(vec3(.18,.157,.124),vec3(.18,.23,.34),night);
    vec3 texColor=albedo;
    if(type>=45.){
      float x=abs(clothUV.x-.5);
      float y=clothUV.y;
      if(type==45.||type==46.){
        float opening=.039+.026*smoothstep(.28,1.,y);
        float zip=1.-smoothstep(.001,.003,abs(x-opening));
        float lining=1.-smoothstep(.003,.012,abs(x-opening));
        texColor=mix(texColor,albedo*.37,lining);
        texColor=mix(texColor,vec3(.77,.82,.85),zip);
        vec3 cotton=vec3(.88,.86,.81);
        float line=1.-smoothstep(.008,.015,abs(.55-y));
        if(type==46.){texColor=mix(vec3(.12,.49,.89),vec3(.94,.95,.96),smoothstep(.73,.74,y));opening=.018;}
        else cotton=mix(cotton,vec3(.52,.66,.74),line*.69);
        texColor=mix(texColor,cotton,1.-smoothstep(-.002,.002,x-opening+.004));
        float trim=(1.-smoothstep(.005,.008,abs(y-.161)))*smoothstep(.1,.26,x);
        texColor+=trim*vec3(.38,.41,.46);
        if(x>.36){
          float band=1.-smoothstep(.048,.058,abs(.64-y));
          texColor+=vec3(.047,.054,.064)*band;
        }
      }else if(type==56.){
        float piping=(1.-smoothstep(.004,.031,x-.462))*smoothstep(.462,.482,x);
        float border=smoothstep(.944,.958,y);
        texColor*=.91+.082*cos(6.283*x)+.043*noise(clothUV*66.)-.29*piping;
        texColor=mix(texColor,vec3(.827,.755,.635),.72*border);
        texColor+=smoothstep(.97,.995,y)*step(.468,x)*vec3(.314,.331,.38);
        texColor+=pow(1.-nv,3.)*vec3(.057,.136,.177);
      }else if(type==55.){
        float edging=1.-smoothstep(.012,.025,abs(x-.392));
        texColor+=.106*edging*step(.43,fract(y*232.));
        texColor*=.94+.056*sin(clothUV.x*111.);
      }else if(type==53.||type==54.){
        float hem=1.-smoothstep(.025,.034,y);
        float seam=smoothstep(.493,.496,x)+1.-smoothstep(.001,.003,x);
        float crease=smoothstep(.01,.085,abs(.5-y));
        float twill=.988+.012*cos(clothUV.x*119.+y*20.);
        texColor*=twill*(.94+.06*crease-.19*hem-.125*seam);
        texColor+=vec3(.035,.039,.043)*(1.-smoothstep(.0009,.003,abs(.033-y)));
        if(type==54.)texColor*=.74+.26*smoothstep(.0,.16,abs(.988-y));
      }else if(type==52.){
        texColor*=mix(vec3(1.03,.941,.924)*clothUV.x,vec3(1.06,.982,1.045),clothUV.y);
      }else if(type==47.)texColor*=mix(vec3(.86,.64,.59),vec3(.97,.85,.79),1.-smoothstep(.26,.67,y));
      else texColor*=.9+.21*step(.08,fract(y*5.3));
    }else if(type>=24.){
      float tile=type-24.;
      vec2 loc=vec2(mod(tile,4.),3.-floor(tile/4.));
      texColor*=texture2D(wardrobe,(loc+.008+.984*clothUV)*.25).rgb;
    }
    if(type==32.){
      float x=abs(clothUV.x-.5),y=clothUV.y;
      float shirt=1.-smoothstep(.0,.004,x-.20*(y-.595));
      float tie=(1.-smoothstep(.009,.014,x))*smoothstep(.6,.62,y);
      texColor=mix(texColor,mix(vec3(.934,.931,.93),vec3(.60,.17,.18),tie),shirt);
    }
    float lampSide=.55+.45*dot(N,normalize(vec3(.68,.65,.41)));
    vec3 cityBounce=vec3(.24,.227,.176)*sat(dot(N,vec3(.55,.74,.41)));
    c=texColor*(light*.85+fill*.67+cityBounce+(.06+.08*night)*N.y);
    c+=edge*(.044+.125*night)*vec3(.57,.81,1.)+.11*spill.rgb*lampSide;
    if(type>=45.&&type<=52.)c=mix(c,texColor*(.785+.135*step(.15,N.y)+.041*bounce),.61);
    if(type==53.||type==54.)c=mix(c,texColor*(.622+.223*smoothstep(-.31,.07,dot(N,vec3(.56,.55,.5)))+.041*bounce),.29);
    c+=sun*shadow*pow(reflection,32.)*.14;
    c*=.64+.36*smoothstep(3.01,3.63,P.y);
    if(isLane>.001){
      vec3 tint=vec3(.486,.586,.69)+pool.rgb*.35+.2*max(0.,N.y);
      c*=mix(vec3(1.),tint,isLane*(.53+.385*night));
      c+=isLane*edge*(vec3(.046,.085,.105)+pool.rgb*.052);
    }
  }else if(type==15.){
    c=albedo*(.87+.31*night+.14*top-.21*smoothBar(local.y,.057,.014));
    c+=vec3(.44,.26,.09)*pow(max(.0,1.-abs(N.y)),2.);
  }else if((type>=16.&&type<=18.)||(type>=21.&&type<=23.)){
    float cycle=P.x<225.?mod(uTime+9.,56.)-8.:mod(uTime,48.);
    float green=step(25.6,cycle)*(1.-step(33.9,cycle));
    float amber=step(33.9,cycle)*(1.-step(35.3,cycle));
    if(type>=21.){green=step(36.6,cycle)*(1.-step(44.9,cycle));amber=step(44.9,cycle)*(1.-step(46.3,cycle));type-=5.;}
    if(P.y<7.){green=step(P.x<225.?-7.9:.1,cycle)*(1.-step(23.6,cycle));amber=0.;}
    float on=type==16.?green:type==17.?amber:1.-green-amber;
    c=albedo*(.13+on*1.36);
  }else if(type==9.){
    vec2 pp=top>.5?local.xz:vec2(side,local.y);
    float frame=max(smoothBar(pp.x,5.77,.117),smoothBar(pp.y,4.4,.151));
    float vents=smoothBar(pp.x,15.6,5.9)*smoothBar(pp.y,6.6,3.6);
    float grille=smoothBar(pp.y,.49,.27);
    float me=h21(floor(pp/vec2(5.77,4.4)));
    c*=.85+me*.21;
    c=mix(c,c*.15,frame*.93);
    c=mix(c,mix(vec3(.06,.107,.154),vec3(.304,.352,.376),grille)*(1.-.54*night),vents*.89);
    c+=vec3(.59,.344,.071)*smoothBar(pp.y+1.12,6.6,.29)*smoothBar(pp.x,15.6,4.22);
  }else if(type==2.){
    c=albedo*(1.11+.11*key+.11*night);
  }else if(type==3.||type==7.||top>.94){
    vec2 pp=local.xz;
    vec2 pix=clamp(fwidth(pp),vec2(.02),vec2(8.));
    float grid=max(smoothBar(pp.x,8.5,.108),smoothBar(pp.y,8.5,.108));
    c*=1.-grid*.21;
    c*=.93+.11*noise(P.xz*.27);
    if(type==3.&&top>.9){
      float lineA=smoothBar(pp.x,5.75,.29)*(1.-smoothBar(pp.y,11.,4.));
      float lineB=smoothBar(pp.y,5.75,.29)*(1.-smoothBar(pp.x,11.,4.));
      float road=(span.x<42.||span.z<42.)?(span.x<span.z?lineA:lineB):max(lineA,lineB)*.47;
      c+=vec3(.53,.48,.37)*road;
    }
    if(type==7.)c+=vec3(.13,.16,.18)*smoothBar(min(abs(abs(pp.x)-span.x*.39),abs(abs(pp.y)-span.z*.39)),300.,.72);
  }else if(type==4.){
    c=albedo*(.53+.72*key)*(.68+.71*noise(P.xz*2.1+P.y*1.84))*(.77+.34*noise(P.xz*.46));
  }else{
    c+=sun*(.155*pow(reflection,22.)+.52*pow(reflection,136.))*shadow;
  }
  if(P.x>151.&&P.x<194.&&P.z>454.&&P.z<471.&&P.y<12.){
   float lamps=confection(P)*(.065+.239*afternoon+.434*night);
   float inner=smoothstep(P.x<172.?462.1:464.,P.x<172.?463.34:465.25,P.z);
   c*=mix(vec3(1.),vec3(.962,.824,.749),afternoon);
   c+=vec3(.84,.389,.126)*(lamps*(.14+.76*albedo)+(.09+.084*afternoon)*inner);
   c+=vec3(.17,.075,.018)*afternoon*pow(1.-nv,2.)*step(3.,P.y);
  }
  if(abs(P.z-575.)<28.&&P.x>225.&&P.x<239.&&P.y<9.){
    c+=vec3(.91,.45,.19)*quay(P)*night*(.14+.6*albedo);
  }
  if(isLane>.001){
    if(type==0.){
      vec2 grainAxis=span.y>span.x?vec2(P.y,side):vec2(side,P.y);
      float woodiness=smoothstep(.043,.174,albedo.r-albedo.b);
      float cedar=noise(grainAxis*vec2(3.59,92.)+vec2(seed,4.)+.88*noise(grainAxis*.67));
      c*=1.+isLane*woodiness*((cedar-.48)*.374-.107);
      if(P.y<4.015&&abs(P.z-487.)>2.29)c*=1.-.195*isLane*pool.a;
      c+=isLane*pow(1.-nv,3.)*vec3(.017,.057,.072)*saturationWet;
    }else if(type==2.||type==15.)c*=1.-isLane*(.232+shower*.127);
    else if(type==5.||type==1.)c*=1.-isLane*.33;
  }
  c+=sun*pow(reflection,162.)*.27*shadow*(1.-isLane*shower*.84);
  c*=1.-under;
  if(type!=2.){
    c*=mix(.59+.41*smoothstep(1.,26.,P.y),.97,inTown);
    if(type==4.)c*=mix(vec3(1.),light*1.18,night);
    if(type==0.||type==7.||type==9.){
      vec2 pp=top>.6?local.xz:vec2(side,P.y);
      float panels=max(smoothBar(pp.y,3.83,.083),smoothBar(pp.x,7.44,.071));
      float wear=(noise(pp*.14)-.5)*.16+(noise(pp*2.17)-.5)*.073;
      c*=1.-panels*.4+wear;
      c+=.083*pow(1.-nv,2.5)*vec3(.73,.91,1.);
    }
  }
  gl_FragColor=vec4(atmosphere(c,D,dist,P.y),1.);
}`,Uo=Ve+`
varying vec3 P;
uniform sampler2D reflectionTex;
uniform vec4 ships[6];
uniform mat4 reflectedPV;
uniform float reflections;
uniform sampler2D cityShadow;
uniform mat4 lightPV;
void main(){
  vec3 D=P-cameraPosition;
  float d=length(D);D/=max(.01,d);
  vec2 uv=P.xz;
  float t=uTime*.44;
  vec2 big=uv*vec2(.031,.049)+vec2(t,-.5*t);
  vec2 small=uv*vec2(.26,.6)+vec2(.97*t,1.4*t);
  vec2 rip=(vec2(fb(big),fb(big+44.))-.5)*.26;
  rip+=(vec2(noise(small),noise(small+33.))-.5)*.086;
  float pier=1.-smoothstep(34.,45.,distance(cameraPosition.xz,vec2(229.,575.)));
  rip+=pier*(vec2(noise(uv*vec2(1.7,5.56)+vec2(-t,t)),noise(uv*vec2(2.86,.42)-t))-.5)*.089;
  float farMix=smoothstep(240.,3650.,d);
  rip*=1.-farMix*.7;
  vec3 N=normalize(vec3(rip.x,1.,rip.y));
  vec3 R=reflect(D,N);
  float glint=sat(dot(R,sunDir));
  vec3 world=horizon(R);
  if(reflections>.5){
    vec4 v=reflectedPV*vec4(P,1.);
    vec2 uv2=.5+.5*v.xy/v.w+vec2(rip.x*.14,rip.y*.37);
    world=mix(world,texture2D(reflectionTex,clamp(uv2,.001,.999)).rgb,.86);
  }
  vec3 sv=(lightPV*vec4(P,1.)).xyz*.5+.5;
  float shade=1.;
  if(min(sv.x,sv.y)>0.&&max(sv.x,sv.y)<1.)shade=step(sv.z-.00051,texture2D(cityShadow,sv.xy).r);
  float coast=fb(uv*.006);
  vec3 deep=mix(vec3(.017,.127,.203),vec3(.046,.373,.425),coast);
  deep=mix(deep,vec3(.009,.024,.058)+vec3(.016,.026,.069)*coast,night);
  float fres=.26+.17*night+.703*pow(1.-sat(dot(-D,N)),2.93);
  vec3 c=mix(deep*(.69+.31*shade),world,fres*(1.-farMix*.34));
  c+=(1.-night)*vec3(1.,.776,.53)*(pow(glint,62.)*.29+pow(glint,430.)*1.19+pow(glint,1600.))*shade;
  c+=(1.-night*.88)*.037*smoothstep(.62,.85,noise(small));
  c+=(1.-night*.85)*vec3(.16,.24,.25)*smoothstep(.74,.96,noise(small*.44+rip));
  if(pier>.01){
    vec3 M=normalize(vec3(-.495,.347,.869));
    float s=max(.0,dot(M,R));
    float streak=pow(s,131.)*.33+pow(s,1178.)*.938;
    float lamps=exp(-.0021*pow(abs(P.x-208.),2.))*pow(noise(uv*vec2(1.7,8.51)-t),5.);
    c+=pier*night*(vec3(.571,.73,1.)*streak+vec3(.428,.214,.066)*lamps);
    c+=pier*night*world*world*.49;
  }
  if(abs(P.x)<93.&&P.z>120.&&P.z<2620.){
    float spray=0.;
    for(int i=0;i<6;i++){
      vec2 q=uv-ships[i].xy;
      float back=21.-q.y*ships[i].z;
      float shape=abs(abs(q.x)-.208*back+.54*noise(uv*.3));
      float wake=(1.-smoothstep(.66,2.34+.025*back,shape))*smoothstep(0.,8.,back);
      spray+=wake*(1.-smoothstep(21.,139.,back));
      spray+=.41*(1.-smoothstep(.85,7.6,abs(q.x)))*smoothstep(31.,46.,back)*(1.-smoothstep(50.,135.,back));
    }
    c=mix(c,vec3(.91,.985,1.),sat(spray*(.27+.61*noise(small+uTime))));
  }
  gl_FragColor=vec4(atmosphere(c,D,d,0.),1.);
}`,Co=Ve+`
uniform sampler2D atlas;
varying vec3 loc;
varying vec2 st;
varying float intensity;
void main(){
  vec3 ray=loc-cameraPosition;
  float dist=length(ray);
  vec3 c=texture2D(atlas,st).rgb;
  float v=dot(c,vec3(.25,.61,.14));
  c*=mix(.92,1.09,night)*(.41+.65*intensity);
  c+=vec3(.012,.024,.04)*(.83+.47*v);
  c+=c*c*night*.21;
  if(laneView>.001){
    float a=laneView*yoko(loc);
    float door=smoothstep(5.41,6.61,loc.y);
    float visibility=(.81+.177*night+.029*door)*(1.-.183*shower*(1.-door));
    visibility+=.216*night*smoothstep(7.91,8.11,loc.y)*yoko(loc)*step(abs(loc.x-318.6),.146);
    float fade=1.-.251*smoothstep(2.,24.,dist);
    c*=mix(1.,visibility*fade,a);
    c*=mix(1.,1.-smoothstep(1.,42.,dist)*.15,laneView);
  }
  gl_FragColor=vec4(atmosphere(c,ray/max(.01,dist),dist,loc.y),1.);
}`;function co(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var V=e=>({value:e});function no(e){let o=new Uint8Array(65536),t=co(128);for(let a=0;a<o.length;a++)o[a]=t()*256;let s=new ie(o,256,256,we);s.wrapS=s.wrapT=be,s.minFilter=re,s.generateMipmaps=!0,s.magFilter=ae,s.needsUpdate=!0,Object.assign(e,{noiseMap:V(s),stationView:V(0),laneView:V(0),shower:V(0),saturationWet:V(0)});let l=new Pe(new ot(1,1,1),new X({uniforms:e,side:pe,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*ray,1.)).xyww;}",fragmentShader:Ht(lo)}));return l.renderOrder=-1e3,l.frustumCulled=!1,l.name="D12 • Horizon",l}var Pt=`
varying vec3 wp,wn,objectP,objectN,realP;
varying vec2 st,panelUV;
varying vec4 tint;
uniform float uTime,night,afternoon,_Art;
uniform mat4 localFrame;
const vec3 axes3=vec3(1.,1.,-1.);
`,po=Pt+`
void main(){
 st=uv;tint=color;
 panelUV=vec2(mod(st.y,16.),floor(st.y/16.))*.125;
 objectP=position*axes3;objectN=normal*axes3;
 vec3 p=position;
 #ifdef VOILE
 float flutter=smoothstep(.65,1.,st.y)*(.44+.56*st.x)*(1.-tint.a*.9);
 p.z-=flutter*(.022*sin(uTime*1.12+4.17*st.x+p.y)+.009*sin(uTime*.68+6.3*st.x));
 p.x+=flutter*.008*cos(uTime*.61+2.13*st.x+p.z);
 p.y+=flutter*.015*cos(uTime*.92+3.8*st.x);
 #endif
 vec4 W=modelMatrix*vec4(p,1.);
 wp=(localFrame*W).xyz*axes3;
 wn=normalize(mat3(localFrame)*mat3(modelMatrix)*normal)*axes3;
 #ifdef SUMMER
 float y=color.b,t=uTime*1.57;
 float flex=(_Art==108.?(1.-y)*.049:_Art==105.?(1.-y)*.013:_Art==81.?(1.-y)*.073:(_Art==83.||_Art==84.?y*.031:0.));
 W.xyz+=vec3(.9,.11,-.53)*flex*(sin(t+wp.z*.81)+.43*sin(1.97*t+wp.x*.75));
 #endif
 #ifdef CEDAR
 float motion=st.x>1.5?.017*st.y*st.y:st.x<0.?0.:.026*st.x;
 W.xz+=vec2(1.,-.42)*motion*(sin(wp.z*1.3+uTime*1.31)+.3*sin(wp.x*3.+uTime*2.3));
 #endif
 realP=W.xyz;
 gl_Position=projectionMatrix*viewMatrix*W;
}`,ne=Pt+`
uniform mat4 lightPV,waterPV,puddlePV;
uniform sampler2D cityShadow,_Grain,_AonagiV3Reflection,streetMirror;
uniform float shadowSize,_AonagiV3Mirror,streetWet,floorY,mirrorY,mirrorPass;
uniform vec3 sunDir;
uniform vec2 viewport;
vec3 eyeP,sun;
float vis;
#define saturate(a) clamp(a,0.,1.)
vec4 lodSample(sampler2D t,vec4 uv){return textureLod(t,uv.xy,uv.w);}
vec4 biasSample(sampler2D t,vec4 uv){return texture(t,uv.xy,uv.w);}
vec2 screenUV(){return gl_FragCoord.xy/viewport;}
vec2 riverUV(){vec4 p=waterPV*vec4(realP,1.);return .5+.5*p.xy/max(.001,p.w);}
float sunlight(vec3 n){
 if(shadowSize<=0.)return 1.;
 vec3 q=(lightPV*vec4(realP+n*.021,1.)).xyz*.5+.5;
 float border=max(abs(q.x-.5),abs(q.y-.5));
 if(border>.5||q.z<=0.||q.z>=1.)return 1.;
 float o=0.;
 float bias=.00011+.00027*(1.-abs(dot(n,sunDir)));
 for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){
  float d=texture(cityShadow,q.xy+vec2(float(a),float(b))*.81/shadowSize).r;
  o+=smoothstep(-.00009,.00009,d-q.z+bias);
 }
 return mix(o/9.,1.,smoothstep(.42,.498,border));
}
void setup(){
 if(mirrorPass>.5&&wp.y<mirrorY+.022)discard;
 eyeP=(localFrame*vec4(cameraPosition,1.)).xyz*axes3;
 sun=mat3(localFrame)*sunDir*axes3;
 vec3 n=normalize(wn)*axes3;
 vis=sunlight(transpose(mat3(localFrame))*(dot(eyeP-wp,wn)<0.?-n:n));
}
vec3 lightTime(vec3 rgb,float warmth){
 float dusk=afternoon*smoothstep(78.,186.,wp.z+max(0.,eyeP.y-19.)*3.17);
 vec3 day=rgb*mix(vec3(1.),vec3(1.13,.944,.811),afternoon);
 day=mix(day,rgb*vec3(.398,.356,.53)+vec3(.041,.039,.109),dusk*(1.-warmth));
 vec3 dark=rgb*vec3(.262,.344,.547)+vec3(.027,.043,.088);
 return mix(day,mix(dark,rgb*vec3(1.18,.871,.56),warmth),night);
}
vec3 haze(vec3 c,float density){
 float f=1.-exp(-max(0.,distance(eyeP,wp)-11.)*density);
 vec3 mist=mix(mix(vec3(.553,.747,.929),mix(vec3(.88,.711,.579),vec3(.353,.309,.447),smoothstep(96.,233.,wp.z)),afternoon),vec3(.072,.121,.227),night);
 return mix(c,mist,f);
}
`,vo=ne+`
uniform sampler2D _Fieldstone,_Boards,_Ceramic,_Asphalt,_Cypress,_Rush,_Stucco,_Pebbles,_BluePaint,_Asanoha,_Terrazzo;
uniform highp sampler2DArray _ContactDepth;
#ifdef ROOM
uniform highp sampler3D _Volume;
uniform vec4 origin,factor;
#endif
vec3 art(sampler2D t,vec2 v){return texture(t,v).rgb;}
vec3 mural(sampler2D t,vec2 v){return art(t,.002+.996*(1.-abs(fract(v*.5)*2.-1.)));}
uniform sampler2D _GenkanBough;
vec2 mirrorUV(vec2 v){return 1.-abs(fract(v*.5)*2.-1.);}
float mapleOpacity(vec2 uv,float level){return textureLod(_GenkanBough,saturate(uv),level).a;}
float genkanBand(float x,float w,float f){return 1.-smoothstep(w-f,w+f,abs(x));}
`+Yt+Te.slice(0,Te.indexOf("vec3 oiledBoards"))+eo+`
#ifdef ROOM
`+Te.slice(Te.indexOf("vec3 oiledBoards"))+`
#else
`+$t+`
#endif
void main(){
 setup();
 vec3 p=wp,view=normalize(eyeP-p),n=normalize(wn);
 if(dot(n,view)<0.)n=-n;
 float k=floor(st.x+.5),dist=distance(eyeP,p);
 vec2 u=p.xz+vec2(.31,.85)*p.y;
 vec4 a=texture(_Grain,u*.24),b=texture(_Grain,u*.055);
 float fleck=dot(a-.5,vec4(.34,.34,.22,.23)),blot=dot(b-.5,vec4(.64,.45,.28,.08));
 float nl=dot(n,sun),shade=vis,direct=saturate(nl*2.8+.075)*shade;
 vec3 col=tint.rgb;
 vec3 key=mix(vec3(1.,.846,.646),vec3(1.33,.812,.409),afternoon);
 vec3 fill=vec3(.562,.662,.805)+.091*n.y;
 vec3 light=mix(fill,vec3(.28,.321,.389)+key*(.728+.174*saturate(nl)),direct);
 vec3 lit=col*light;
 vec2 wall=abs(n.z)>abs(n.x)?p.xy:p.zy;
 vec2 plane=abs(n.y)>.77?p.xz:wall;
 float planar=streetWet*(1.-smoothstep(.022,.287,abs(p.y-floorY)));
 vec3 reflected=vec3(.33,.58,.83);
 if(planar>.01&&(k==6.||k==24.||k==36.||k==16.)){
  vec4 h=puddlePV*vec4(realP,1.);
  vec2 uv=.5+.5*h.xy/max(h.w,.001)+.0059*a.rg+.0027*b.gb-.0043;
  reflected=textureLod(streetMirror,saturate(uv),k==6.?.28:1.29).rgb;
 }
`+It.replace("if(k==37.)",`
#ifndef ROOM
if(k==37.)`).replace("if(k==91.)",`
#endif
if(k==91.)`)+`
 if(k==96.||k==98.){
   vec2 uv=vec2((st.x-k)*128.,st.y);
   float ridge=smoothstep(.29,.48,abs(fract(uv.x)-.5));
   float join=abs(fract(uv.y+.104*ridge)-.5);
   lit*=1.+.167*ridge-.44*smoothstep(.39,.498,join)+.13*fleck;
   lit+=vec3(.062,.097,.153)*ridge;
 }
 if(k==100.)lit*=mural(_Stucco,plane*.359)*1.14;
 if(k==101.||k==115.)lit*=.61+.88*mural(_Boards,wall*vec2(.52,.22));
 if(k==110.||k==111.||k==112.)lit+=vec3(.071,.103,.126)*pow(1.-saturate(dot(n,view)),2.)+.12*shade;
 if(k==113.)lit*=.83+.31*abs(fract(p.x*53.)-.5);
 if(k==60.||k==71.||k==72.||k==73.)lit*=.79+.475*mural(_Boards,wall*vec2(1.2,.13));
 if(k==16.)lit=mix(lit,reflected,planar*.31);
 if(k==15.)lit=mix(lit,vec3(.387,.683,.93),.21)+.096*smoothstep(.53,.65,a.r);
 if(k==19.)lit+=vec3(.218,.138,.052);
 float warmth=0.;
 #ifdef ROOM
 vec3 q=(objectP-origin.xyz)*factor.xyz;
 vec3 delta=normalize(objectN)*origin.w*factor.xyz;
 if(dot(wn,view)<0.)delta=-delta;
 vec4 inner=textureLod(_Volume,q+delta*1.72,0.);
 vec4 mid=textureLod(_Volume,q+delta*3.15,1.45);
 vec4 deep=textureLod(_Volume,q+delta*4.8,2.6);
 float fit=saturate(min(min(min(q.x,q.y),q.z),min(min(1.-q.x,1.-q.y),1.-q.z))*26.);
 float windowLight=saturate(mid.b*1.7+deep.b*1.33);
 float inside=fit*(1.-windowLight);
 float lamp=mid.g*.87+deep.g*.13;
 float occ=.57+.51*smoothstep(.21,.76,mix(inner.r,mid.r,.29));
 vec3 soft=mix(vec3(.93,.735,.617),vec3(1.191,1.072,.97),windowLight);
 soft=mix(soft,vec3(1.09,1.034,.986),direct);
 vec3 bounce=lit*soft*occ*(1.-.37*inner.a)+vec3(1.,.59,.26)*lamp*(.282+lit*.56)*occ;
 if(k==24.||k==25.)bounce+=vec3(.243,.173,.09)*lamp*occ;
 if(p.x< -17.&&p.z>108.)bounce=mix(bounce,lit*vec3(1.13,1.086,1.02)+vec3(.08,.07,.064),.61);
 lit=mix(lit,bounce,inside);
 warmth=inside*(.43+.51*lamp);
 if(k==24.||k==36.||k==25.){
  float angular=pow(1.-abs(dot(n,view)),1.46);
  lit=mix(lit,reflected,planar*(.12+.29*angular));
  lit+=vec3(.25,.169,.064)*direct*max(n.y,0.);
 }
 vec3 h=vec3(1.11-p.z,p.y,p.x-11.27),shop=p-vec3(23.95,0.,11.19),entry=p-vec3(39.,4.08,68.28);
 bool willow=n.y>.97&&abs(h.x)<4.20&&h.z>0.&&h.z<8.06;
 bool tea=willow&&k==24.&&abs(p.y-.724)<.003&&length(h.xz-vec2(1.296,2.02))<.68;
 bool rush=willow&&(k==25.||k==0.)&&p.y>.357&&p.y<.369&&h.x> -1.224&&h.x<4.034&&h.z>.237&&h.z<3.774;
 bool shopTile=n.y>.97&&k==26.&&abs(shop.y-.118)<.004&&abs(shop.x)<3.885&&shop.z>-.413&&shop.z<5.851;
 bool candyTop=n.y>.97&&k==24.&&abs(shop.x-1.252)<.431&&abs(shop.z-3.219)<.982&&abs(shop.y-1.0585)<.004;
 if(tea||rush)lit=willowTea(h,view,col,occ,lamp,tea,k==0.);
 if(willow&&k==24.&&(abs(p.y-.329)<.003||abs(p.y-.213)<.003))lit=willowBoards(h,vec3(-view.z,view.y,view.x),screenUV(),planar,occ,windowLight,lamp);
 if(shopTile||candyTop)lit=shopLight(shop,view,lit,reflected,planar,occ,shopTile);
 bool dining=k==24.&&n.y>.97&&abs(entry.y-.432)<.005&&entry.x>0.&&entry.x<7.44&&entry.z>5.607&&entry.z<10.343;
 bool study=k==24.&&n.y>.97&&abs(entry.y-3.582)<.005&&entry.x>2.394&&entry.x<7.438&&entry.z>.024&&entry.z<10.345;
 if(dining||study)lit=manorBoards(entry,view,screenUV(),planar,occ,windowLight,lamp,study,false,col);
 if(p.x> -35.768&&p.x< -19.12&&p.z>135.513&&p.z<144.279&&p.y>14.736&&p.y<18.337){
  lit=classroomLight(p,n,view,k,lit,col,a,b,direct,shade);
  if(n.y>.9&&(k==24.||k==44.)){
   float gap=144.293-p.z;
   float panes=paperGrid(vec2(fract((p.x+.64*gap)/1.067),.24+gap*.103),vec2(1.,3.),.037);
   lit+=vec3(.39,.259,.121)*panes*(1.-smoothstep(1.1,5.6,gap))*(.32+.87*b.r);
  }
 }
 #else
 if(p.z> -20.13&&p.z<55.18&&p.x> -31.12&&p.x<42.25&&p.y<11.8){
  float f=smoothstep(-20.13,-15.9,p.z)*(1.-smoothstep(49.89,55.18,p.z));
  lit=mix(lit,brookFinish(p,n,view,k,lit,col,screenUV(),planar),f);
 }
 #endif
 if(p.x>45.02&&p.x<80.1&&p.z>54.3&&p.z<111.4&&p.y<23.&&dist<67.){
  lit=cedarLight(p,n,view,k,lit,reflected,planar,shade);
  lit=shrineFinish(p,n,view,k,lit,shade);
 }
 if(k==27.||k==9.||k==19.)warmth=1.;
 lit=roomContact(p,n,lit);
 lit=lightTime(lit,warmth);
 float evening=night+(.38+.315*smoothstep(89.,153.,p.z))*afternoon;
 if(evening>.002){
  vec2 front=vec2(p.x-11.27,p.z-3.84);
  vec2 store=vec2(p.x-23.95,p.z-11.19);
  float opening=exp(-.13*dot(front,front))+exp(-.093*dot(store,store));
  float beam=0.;
  if(abs(p.x)<7.1&&abs(p.z)<3.2){
   vec2 v=vec2(abs(p.x)-6.212,abs(p.z-.194*p.x)-1.34);
   beam=exp(-1.34*dot(v,v))*.57;
  }
  float lanterns=exp(-.985*pow(abs(abs(p.x-62.95)-2.15),2.))*exp(-.94*pow(abs(mod(p.z+1.52,4.92)-2.46),2.));
  float falloff=1.-smoothstep(1.84,4.82,p.y);
  float pools=(opening+beam)*falloff+(p.z>60.&&p.z<98.?lanterns*.39:0.);
  lit+=vec3(.68,.351,.124)*evening*pools*(.28+.72*max(n.y,0.)+.41*col.g);
  if(k==6.)lit+=reflected*planar*evening*(.09+.41*smoothstep(.36,.58,b.r))*.79;
 }
 if(k==8.||k==38.||k==30.){
   float lane=floor(wall.x*.63)+7.*floor(wall.y*.417);
   float occupied=smoothstep(.263,.594,fract(sin(lane*12.86)*1423.2));
   lit+=vec3(.847,.484,.215)*occupied*evening*(.46+.49*a.g);
 }
 if(k==27.||k==9.)lit+=vec3(.296,.198,.116)*night;
 gl_FragColor=vec4(haze(lit,k==11.?.00028:k==14.||k==15.?.0005:.00214),1.);
}`,fo={Summer:ne+"uniform sampler2D _MainTex;void main(){setup();"+Zt+`
  if(_Art==87.||_Art==88.){
   float fade=smoothstep(.0,.041,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
   if(fade<.32)discard;
   ink=mix(ink,vec3(.681,.592,.526),afternoon*.447);
  }
  float litArt=(_Art>99.&&_Art<106.)?.54:0.;
  gl_FragColor=vec4(lightTime(ink,litArt),1.);}`,Stream:ne+Jt+"void main(){setup();vec4 c=river();gl_FragColor=vec4(lightTime(pow(c.rgb,vec3(.4545)),.08),c.a);}",Sash:ne+"uniform sampler2D _GlassTree,_PaneNoise,_AonagiV3Basin;uniform float _AonagiV3BasinWeight;"+Qt+`
 void main(){setup();vec4 c=glass();gl_FragColor=vec4(lightTime(c.rgb,.11),c.a);}`,Voile:ne+"const float _Alpha=.8;"+Xt+`
 void main(){setup();vec4 c=veil();gl_FragColor=vec4(lightTime(c.rgb,.48),c.a);}`,Cedar:ne+"void main(){setup();"+Kt.replace(",sun=normalize(sun)","").replace("rgb=tint;","rgb=tint.rgb;")+`
 gl_FragColor=vec4(lightTime(rgb,0.),1.);}`,Sunlight:vo};function mo(e,o,t=!1){let s=["Stream","Sash","Voile"].includes(e),l=new X({name:"D12 • "+e,defines:{[e.toUpperCase()]:1,...t?{ROOM:1}:{}},uniforms:o,vertexShader:po,fragmentShader:fo[e],vertexColors:!0,side:pe,transparent:s,depthWrite:!s||e==="Voile"});return l.forceSinglePass=!0,l}var je=e=>(e.minFilter=re,e.magFilter=ae,e.generateMipmaps=!0,e.needsUpdate=!0,e),ho={banks:[-35,52,-66,32,60],fields:[-35,-7,-79,32,43],willow:[8,23,-8,6,44],shop:[17,32,-25,-7,41],manor:[28,58,-82,-60,42],shrine:[26,81,-111,-51,53],school:[-93,-13,-151,-79,58],gym:[-91,-61,-147,-106,41]};function uo(e){let o=new Map;e.updateMatrixWorld(),e.traverse(t=>{if(!t.isMesh||!t.visible||t.material.transparent)return;let s=[t.material.uuid,t.userData.cast,...t.matrix.elements].join("|");o.has(s)||o.set(s,[]),o.get(s).push(t)});for(let t of o.values())if(t.length>1){let s=Fe(t.map(a=>a.geometry),ct);if(!s)continue;let l=t[0];l.userData.members=t.map(a=>a.userData.source);for(let a of t)a.geometry.dispose(),a!==l&&a.removeFromParent();l.geometry=s}}async function go({base:e="./",shared:o={},onLoad:t=()=>{},standalone:s=!1,backdrop:l=s,lake:a=!0,horizon:c=!0}={}){let[v,x,h]=await Promise.all(["world","materials","routes"].map(m=>$(e+"map/"+m+".json","json"))),P=a?JSON.parse(new TextDecoder().decode(await $(e+"lake/manifest.json.gz"))):null;a||(h.views.length=42,h.routes.length=7,h.names.length=6,h.areas.length=6,delete h.atlas,delete h.lakeStart,h.links={town:1});let n=Ot([...v.boxes,...nt(_t.translation)],P?.nav),y=new fe,f=new fe;y.name="D04 • Aonagi",y.add(f);let i={reflection:V(null),lakePV:V(new J),phase:V(new ke),drift:V(new Le),mirrorWeight:V(0),localFrame:V(new J),night:V(0),afternoon:V(0),uTime:V(0),sunDir:V(new O(.827,.512,.38).normalize()),lightPV:V(new J),cityShadow:V(null),shadowSize:V(3072),viewport:V(new Le(1,1)),waterPV:V(new J),puddlePV:V(new J),streetMirror:V(null),floorY:V(0),streetWet:V(0),mirrorPass:V(0),mirrorY:V(0),_AonagiV3Mirror:V(0),_AonagiV3Reflection:V(null),_AonagiV3Basin:V(null),_AonagiV3BasinWeight:V(0),...Object.fromEntries(Object.entries(o).filter(([m])=>["night","afternoon","uTime","sunDir","lightPV","cityShadow","shadowSize","viewport","noiseMap"].includes(m)))},b=s?no(i):null;b&&y.add(b);let g=P?.lamps&&St(P.lamps,i);g&&f.add(g);let d=new Map,B=new Map,u=new Map,M=new Map,L=new at,D=new Set;function U(m){return d.has(m)||d.set(m,(async()=>{let T;if(m==="Grain.asset")T=je(new ie(new Uint8Array(await $(e+"art/grain.bin")),512,512)),T.wrapS=T.wrapT=be;else if(m.startsWith("Contact"))T=new Qe(new Uint8Array(await $(e+"art/contact.bin.gz")),1024,1024,16),T.format=we,je(T);else if(m.startsWith("Light ")){let F=m.slice(0,-6);T=je(new Xe(new Uint8Array(await $(e+"art/"+F.slice(6)+".bin.gz")),...x[F].size))}else T=await st("lake-"+m)||await Vt(L,e+"art/"+m),T.anisotropy=4;return T.name=m,Ce(T),D.add(T),T})()),d.get(m)}if(b){let[m,T]=await Promise.all([U("117.png"),U("88.png")]);i.ridgeMap=V(m),i.cloudArt=V(T)}let z;async function r(){return a?(z??=ht(i,U,e,m=>D.add(m)),(await z).bed):null}async function w(m){return["Shore","Garden","Water","Skiff","Glazing"].includes(m)?(z??=ht(i,U,e,T=>D.add(T)),(await z)[m]):(B.has(m)||B.set(m,(async()=>{let T=x[m]||{shader:"Cedar",bindings:{_Grain:"Grain.asset"}},F={...i,_Art:V(+m||0)};return await Promise.all(Object.entries(T.bindings).map(async([S,q])=>{F[S]=V(await U(q))})),T.shader==="Sunlight"&&!F._GenkanBough&&(F._GenkanBough=V(await U("83.png"))),T.origin&&(F.origin=V(new ke(...T.origin)),F.factor=V(new ke(...T.factor))),mo(T.shader,F,!!T.size)})()),B.get(m))}let p=0,G=!1;y.userData.decode=K;let R=_e(2);function W(m){m.removeFromParent(),m.traverse(T=>T.geometry?.dispose())}function Q(m){return u.has(m)?Promise.resolve(u.get(m)):(M.has(m)||M.set(m,R(async()=>{if(G)return null;let{scene:T}=await ft(m),F=[];return T.traverse(S=>{S.isMesh&&F.push(S)}),await Promise.all(F.map(async S=>{let q=S.userData.surface;if(!P&&S.userData.unityId===134601764&&(m==="school"||m==="school-far")){let j=S.geometry,N=m==="school"?13740:9382,k=j.index.array,A=new k.constructor(k.length+36);A.set(k);for(let C=0;C<6;C++){let _=N+C*4;A.set([_,_+1,_+2,_,_+2,_+3],k.length+6*C)}j.setIndex(new se(A,1))}if(P&&m==="horizon"&&S.userData.unityId===1861407079){let j=S.geometry,N=j.index.array,k=[];for(let A=0;A<N.length;A+=3)Math.round(j.attributes.uv.getX(N[A]))!==40&&k.push(N[A],N[A+1],N[A+2]);if(N.length-k.length!==762)throw Error("Unexpected riverside topology");j.setIndex(new se(new N.constructor(k),1))}m==="horizon"&&!l&&S.userData.source==="Far • Valley_0"&&(S.visible=!1),m==="backdrop"&&["87","118"].includes(q)&&(S.visible=!1),m==="backdrop"&&q==="117"&&(S.scale.x=S.scale.z=1.61,S.scale.y=1.23);let E=m.endsWith("-far")&&q.startsWith("Light ")?"Sunlight":q;S.material.dispose(),S.material=await w(E),S.material.transparent&&(S.renderOrder=E==="Voile"?1:E==="Sash"?2:3)})),m!=="canopy"&&m!=="backdrop"&&!m.startsWith("lake:")&&uo(T),m==="canopy"&&T.traverse(S=>{S.isMesh&&S.userData.surface!=="Sash"&&(S.geometry.computeBoundingBox(),S.userData.bounds=S.geometry.boundingBox.clone().applyMatrix4(S.matrix))}),T.name=m,T.visible=!1,u.set(m,T),G?(W(T),T):(m.startsWith("cedar-")||f.add(T),p++,t(m),T)}).finally(()=>M.delete(m))),M.get(m))}let de=v.trees.map(([m,T,F,S,q,E,j,N])=>({x:m,y:T,z:-F,h:S,w:q,d:E,yaw:j,size:N,level:"",mesh:null})),ee=0,te=new Map;async function Z(m,T=62){if(G)return;y.updateWorldMatrix(!0,!1),i.localFrame.value.copy(y.matrixWorld).invert();let F=m.clone().applyMatrix4(i.localFrame.value),{x:S,z:q}=F,E=[];function j(k){return te.set(k,ee),u.has(k)||E.push(Q(k)),u.get(k)}if(ee++,zt(i),g&&(g.visible=i.night.value+i.afternoon.value>.01),P){let k=(A,C=!0)=>{A="lake:"+A;let _=C?j(A):u.get(A);_&&_.visible!==C&&(_.visible=C,p++),!C&&_&&ee-te.get(A)>76&&(W(_),u.delete(A),p++)};for(let A of P.models)(A.name!=="flow"||c)&&!A.name.startsWith("block")&&(!["trees","foothills"].includes(A.name)||l)&&k(A.name);for(let[A,C,_]of P.detail)k(A,Math.hypot(S-C,q-_)<(u.get("lake:"+A)?.visible?159:143))}for(let k of[...c?["horizon"]:[],"canopy",...l&&!b?["backdrop"]:[],...a?["lake"]:[]]){let A=j(k);A&&(A.visible=!0),A&&k==="canopy"&&A.traverse(C=>{C.userData.bounds&&(C.visible=C.userData.source==="Foliage 85 • 5_0"?a:C.userData.bounds.distanceToPoint(F)<(C.userData.surface==="84"?78:215))})}for(let[k,[A,C,_,H,oe]]of Object.entries(ho)){let Re=Math.hypot(Math.max(A-S,0,S-C),Math.max(_-q,0,q-H)),xe=u.has(k)&&Re<oe?u.get(k+"-far"):j(k+"-far"),Ae=Re<oe+(u.get(k)?.visible?8:0)?j(k):null;u.has(k)&&(u.get(k).visible=!!Ae||!xe),xe&&(xe.visible=!Ae),!Ae&&xe&&u.has(k)&&ee-te.get(k)>120&&(W(u.get(k)),u.delete(k),p++)}let N=j(Math.hypot(S+9.32,q+6.36)<17?"turf1":"turf0");if(N)for(let k of["turf0","turf1"])u.has(k)&&(u.get(k).visible=u.get(k)===N);for(let k of de){let A=Math.hypot(S-k.x,q-k.z,F.y-k.y-k.h*.45),C=k.h*k.size/(2*A*Math.tan(T*Math.PI/360)),_=C>.935?"Near":C>.314?"Mid":"Far",H=j("cedar-"+_);_!==k.level&&H&&(k.mesh?.removeFromParent(),k.level=_,k.mesh=H.clone(),p++,k.mesh.position.set(k.x,k.y,k.z),k.mesh.scale.set(k.w,k.h/14,k.d),k.mesh.rotation.y=-k.yaw*Math.PI/180,k.mesh.visible=!0,f.add(k.mesh))}E.length&&await Promise.all(E)}async function ue(m,T){await Z(m,T),await Z(m,T)}async function ge(){G=!0,y.removeFromParent(),await Promise.allSettled([...M.values()]),vt();for(let m of u.values())W(m);for(let m of D)m.dispose();for(let m of B.values())(await m).dispose();if(z)for(let m of Object.values(await z))m.dispose?.();g&&(g.removeFromParent(),g.geometry.dispose(),g.material.dispose()),b&&(i.noiseMap.value.dispose(),b.material.dispose(),b.geometry.dispose()),u.clear(),B.clear(),d.clear()}return{root:y,environment:f,U:i,sky:b,book:h,ground:n,models:u,trees:de,update:Z,settle:ue,dispose:ge,manifest:P,readBed:r,get revision(){return p}}}function xo(e,o){let{U:t,root:s,environment:l}=o,a=new rt,c=new J;a.matrixAutoUpdate=!1,a.matrixWorldAutoUpdate=!1;let v=new Je(1,1,{generateMipmaps:!0,minFilter:re}),x=new O,h=new O,P=new O,n=new Be,y=-1,f=-1,i=-1,b=-1,g=-1,d={active:!1,calls:0,triangles:0},B=new O,u=new Be,M=new Ge;function L(D,U=1,z=null){zt(t);let r=o.models.get("lake:pool"),w=D.getWorldPosition(B);D.getWorldQuaternion(u),x.copy(w).applyMatrix4(t.localFrame.value),D.getWorldDirection(h);let p=x.y-me,G=-x.z,R=h.z<.28||G>246||G>180&&x.x>-12,W=ve.smoothstep(p,36,55)*ve.smoothstep(G,-68,-15)*ve.smoothstep(-h.z,.35,.72),Q=Math.max(ve.smoothstep(G,103,129),W),de=!!r&&p>.03&&Q>.001&&R&&h.y<.77;if(t.mirrorWeight.value=0,!de)return d={active:!1,calls:0,triangles:0};let ee=G<218,te=(W>.7&&G<125?[272,512,704]:ee?[224,360,564]:[352,640,896])[U],Z=Math.max(144,Math.round(Math.min(te,te*D.aspect/1.49,e.domElement.width*.6))),ue=Math.max(96,Math.round(Z/D.aspect)),ge=t.afternoon.value+t.night.value*3;if(y!==o.revision||g!==D.aspect||f!==D.fov||Math.abs(ge-i)>.007||w.distanceToSquared(P)>12e-6||u.angleTo(n)>15e-5||t.uTime.value-b>.22||v.width!==Z){v.setSize(Z,ue);let T=s.matrixWorld.elements[13]+me;c.makeScale(1,-1,1),c.elements[13]=2*T,a.matrixWorld.multiplyMatrices(c,D.matrixWorld),a.matrixWorldInverse.copy(a.matrixWorld).invert(),a.projectionMatrix.copy(D.projectionMatrix),a.projectionMatrix.elements[0]/=1.097,a.projectionMatrix.elements[5]/=1.111,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.near=D.near,a.far=D.far,a.layers.mask=D.layers.mask,t.lakePV.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let F=[],S=_=>{_&&_.visible&&(F.push(_),_.visible=!1)};for(let[_,H]of o.models)_==="lake"||_==="backdrop"||_==="lake:terraces"||_==="lake:avenue"||_==="lake:lane"||_==="lake:land"||_==="lake:boats"||_==="lake:trees"||_==="lake:coast"||_==="lake:foothills"||_==="horizon"&&G<350||_==="school-far"||_==="shrine-far"||_==="school"&&G<291||(_==="canopy"?H.traverseVisible(oe=>{oe.isMesh&&oe.userData.source!=="Foliage 85 • 5_0"&&S(oe)}):S(H));for(let _ of o.trees)S(_.mesh);let q=e.getRenderTarget(),E=e.getActiveCubeFace(),j=e.getActiveMipmapLevel(),N=e.autoClear,k=e.getClearAlpha(),A=e.xr.enabled;e.getClearColor(M),e.xr.enabled=!1;let C=[t.mirrorPass.value,t.mirrorY.value];t.reflection.value=null,t.mirrorPass.value=1,t.mirrorY.value=me;try{if(e.setRenderTarget(v),e.autoClear=!1,!o.sky&&!z){let _=t.afternoon.value,H=t.night.value;e.setClearColor(new Ge((.46+.316*_)*(1-.813*H),(.711-.142*_)*(1-.796*H),(.934-.354*_)*(1-.696*H)),1)}e.clear(!0,!0,!0),z&&e.render(z,a),e.render(s,a),d={active:!0,width:Z,height:ue,calls:e.info.render.calls,triangles:e.info.render.triangles}}finally{e.setRenderTarget(q,E,j),e.setClearColor(M,k),e.autoClear=N,e.xr.enabled=A;for(let _ of F)_.visible=!0;[t.mirrorPass.value,t.mirrorY.value]=C}P.copy(w),n.copy(u),y=o.revision,i=ge,f=D.fov,g=D.aspect,b=t.uTime.value}return t.reflection.value=v.texture,t.mirrorWeight.value=Q,d}return{render:L,dispose(){v.dispose(),t.reflection.value=null,t.mirrorWeight.value=0}}}function gt(e){let o=new Map,t=s=>Math.floor(s/4);for(let s=1;s<e.length;s++){let[l,,a]=e[s-1],[c,,v]=e[s];if(a===v)continue;let x=[l,a,c,v];for(let h=t(Math.min(a,v));h<=t(Math.max(a,v));h++)o.has(h)||o.set(h,[]),o.get(h).push(x)}return(s,l)=>{let a=!1;for(let[c,v,x,h]of o.get(t(l))||[])v>l!=h>l&&s<c+(x-c)*(l-v)/(h-v)&&(a=!a);return a}}async function yo(e,o,t){let[s,l,a]=o,[c,v]=await Promise.all([$(e+"map/lake-v2.json","json"),t()]),{originXZ:[x,h],size:[P,n],step:y,rowZ:f}=c.depthGrid,i=gt(c.outer),b=gt(c.island),g=r=>[r[0]+s-c.translation[0],r[1]+l-c.translation[1],r[2]+a-c.translation[2]],d=([r,w,p])=>[r+s,w+l,p+a],B=(r,w)=>i(r-s,w-a)&&!b(r-s,w-a),u=(r,w)=>{let p=2*(Math.min(P-1,Math.max(0,r))+Math.min(n-1,Math.max(0,w))*P);return(v[p]+(v[p+1]<<8))*.001},M=(r,w,p)=>r+(w-r)*p;function L(r,w){if(!B(r,w))return null;let p=(r-s-x)/y,G=(w-a-h)/f,R=Math.floor(p),W=Math.floor(G),Q=p-R;return M(M(u(R,W),u(R+1,W),Q),M(u(R,W+1),u(R+1,W+1),Q),G-W)}let D=(r,w)=>{let p=L(r,w);return p==null?null:me+l-p};function U(r,w=0){let p=Ne(r),G=Math.abs(w)<4.051?0:.123;return{s:p.s,v:w,xyz:d(kt(p,w,G)),yaw:p.yaw,grade:p.grade/(1-p.curvature*w),tangent:[p.tx,p.grade,-p.tn],lakeSide:[p.nx,0,-p.nn],curvature:p.curvature/(1-p.curvature*w)}}function z(r,w){let p=wt(r-s,a-w);return{...U(p.s),offset:p.v}}return{id:"D04/Aonagi",level:me+l,depth:L,wet:B,bedHeight:D,contour:c.outer.map(d),island:c.island.map(d),inflow:c.inflow.map(r=>({left:d(r.left),right:d(r.right)})),road:{length:Ut,width:c.ring.road,laneWidth:c.ring.lane,laneCentres:c.ring.centres,promenadeOffset:c.ring.walkCentre,homeWalkOffset:c.ring.homeWalkCentre,sample:U,nearest:z,portals:Ft.map((r,w)=>{let p=c.ring.portals[w];return{name:r.name,s:r.s,xyz:d(r.center),center:d(r.center),local:r.center,towardLand:r.towardLand,role:p.role,cityLinked:p.cityLinked,outer:g(p.outer),crossingWidth:p.crossingWidth,walkSection:p.walkSection?.map(G=>({offset:G.offset,xyz:d(G.local)}))??null,section:p.section.map(G=>({offset:G.offset,xyz:d(G.local)}))}})},promenade:c.ring.loop.map(r=>d(r.promenade)),homeWalk:c.ring.loop.map(r=>d(r.land)),school:{...Object.fromEntries(["roof","corridor","gate","promenade","deckEnd"].map(r=>[r,g(c.school[r])])),steps:c.school.steps,deckAccess:c.school.deckAccess},schoolWalk:c.school.walk.local.map(d),pierAxes:c.piers.map(r=>r.local.map(d)),piers:c.piers.map(r=>r.walk.local.map(d)),benches:c.benches.map(r=>({id:r.id,region:r.region,xyz:d(r.base),facing:r.front})),homes:c.houses.map(r=>({id:r.id,style:r.style,s:r.s,xyz:d(r.center),gate:d(r.gate),door:d(r.door),balcony:d(r.balcony),footprint:r.footprint.map(d),facing:r.facing}))}}var _t={id:"D04",version:2,provisional:!0,units:"metre",axes:"XYZ / east-up-south",local:[-9.2,0,31.45],world:[-918,10,352],translation:[-908.8,10,320.55],tangent:[0,0,-1],pedestrian:!0,drive:!1,gateBox:1839965634,reserved:{x:[-1100,-630],z:[154,352]},riverY:-1.56,lakeY:-12.1,lakeLoop:{drive:!0,merged:!1,water:"D04/Aonagi",file:"map/lake-v2.json"}};async function Ro({base:e=new URL("./",import.meta.url).href,shared:o={},translation:t=_t.translation,lake:s=!0,backdrop:l=!1,horizon:a=s,onLoad:c}={}){e=String(e),e.endsWith("/")||(e+="/");let v=await go({base:e,shared:o,lake:s,backdrop:l,horizon:a,onLoad:c});!o.cityShadow&&!o.shadowSize&&(v.U.shadowSize.value=0);let[x,h,P]=t;v.root.position.set(x,h,P),v.root.updateMatrixWorld(!0);let{ground:n}=v,y=z=>[z[0]+x,z[1]+h,z[2]+P],f=z=>[z[0]-x,z[1]-h,z[2]-P],i=s?await yo(e,t,v.readBed):null;function b(z,r,w){if(Number.isFinite(w))return w-h;let p=n.outdoor(z-x,r-P,1/0);return Number.isFinite(p)?p:0}function g(z,r,w){let p=n.support(z-x,r-P,b(z,r,w));return p==null?null:p+h}function d(z,r,w,p=he,G=!1){let R=b(z,r,w);if(G)return!!n.overlaps(z-x,r-P,R+.87,R+2.08,p);if(p===he)return g(z,r,w)==null;let W=n.floorAt(z-x,r-P,R,p);return W<R-.48||W<-1.54&&n.outdoor(z-x,r-P,R)<-12.02||!!n.overlaps(z-x,r-P,W,W+1.74,p)}let B=new O;function u(z,r,w){return B.copy(z).sub(v.root.position),n.move(B,r,w),z.copy(B).add(v.root.position)}let M=null,L;function D(z,r,w=1,p=null){return i?(L!==z&&(M?.dispose(),M=xo(z,v),L=z),r.updateWorldMatrix(!0,!1),M.render(r,w,p)):null}async function U(){M?.dispose(),M=null,L=null,await v.dispose()}return{...v,world:y,local:f,height:g,blocked:d,move:u,water:i,reflect:D,dispose:U,anchors:v.book.views.map(z=>{let[r,w,p]=z.p,G=z.still?null:n.support(r,p,w);return{...z,p:y([r,G??w,p]),heightReference:z.still?"camera":"feet"}}),get revision(){return v.revision}}}export{Ut as circuitLength,Ro as createD04,Ot as createGround,_t as d04,We as eyeHeight,xo as lakePass,go as loadAonagi,wt as nearestLocal,kt as offsetLocal,he as radius,Ne as roadLocal,dt as stepHeight};
