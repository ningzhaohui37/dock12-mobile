import{a as J,b as Q,c as ne,f as L}from"./part-3EIAL5G4.js";import{Ia as se,Za as le,f as oe,la as Y,na as ie,ta as ae}from"./part-4QZ2GUMH.js";var pe=Math.PI;function ce(){let f=document.createElement("canvas");f.width=f.height=1024;let e=f.getContext("2d"),j={};e.textAlign="center",e.textBaseline="middle";let P="#153740",R="#ffe1a0",z="#fffae9",p="#24444d",N="#569a95",d='"Hiragino Mincho ProN","Yu Mincho","Songti SC","Noto Serif CJK JP",serif',q='"Hiragino Sans","Yu Gothic","PingFang SC",sans-serif';function B(r,o,t,a,l,i,n){e.save(),e.translate(o,t),e.fillStyle=i,e.fillRect(0,0,a,l),e.beginPath(),e.rect(0,0,a,l),e.clip(),n(a,l),e.restore(),j[r]=[(o+2)/1024,1-(t+l-2)/1024,(o+a-2)/1024,1-(t+2)/1024]}function s(r,o,t,a,l,i=q,n=600,c=1024){e.font=n+" "+a+"px "+i,e.fillStyle=l,e.fillText(r,o,t,c)}function y(r,o,t,a,l){e.strokeStyle=a,e.lineWidth=l,e.strokeRect(t,t,r-2*t,o-2*t)}function D(r,o,t,a,l=0){e.beginPath(),e.arc(r,o,t,0,pe*2),l?(e.strokeStyle=a,e.lineWidth=l,e.stroke()):(e.fillStyle=a,e.fill())}function E(r,o,t,a=P,l=R){e.save(),e.translate(r,o),e.scale(t/100,t/100),D(0,0,100,a),D(0,0,94,l,4),D(0,0,85,l,1.4),D(0,-28,22,l),e.strokeStyle=l,e.lineCap="round",e.lineWidth=3.2;for(let i=-2;i<=2;i++)e.beginPath(),e.moveTo(32*Math.sin(i*.542),-28-32*Math.cos(i*.542)),e.lineTo((i?39:46)*Math.sin(i*.542),-28-(i?39:46)*Math.cos(i*.542)),e.stroke();for(let i of[-1,1])e.save(),e.scale(i,1),e.fillStyle=l,e.beginPath(),e.moveTo(3,12),e.quadraticCurveTo(31,-16,59,-20),e.lineTo(56,9),e.quadraticCurveTo(36,10,3,27),e.fill(),e.lineWidth=4,e.beginPath(),e.moveTo(1,36),e.quadraticCurveTo(24,26,65,16),e.lineTo(69,-11),e.stroke(),e.restore();for(let i=0;i<2;i++){let n=47+12*i,c=38-i*12;e.beginPath(),e.moveTo(-c,n),e.bezierCurveTo(-8,n-7,12,n+7,c,n),e.lineWidth=4-i,e.stroke()}e.restore()}function F(r,o,t=.05){let a=e.createLinearGradient(0,0,r,o*.72);a.addColorStop(0,"rgba(157,210,242,"+t+")"),a.addColorStop(.54,"rgba(250,250,243,0)"),a.addColorStop(.78,"rgba(255,249,227,"+t+")"),a.addColorStop(1,"rgba(0,19,22,.17)"),e.fillStyle=a,e.fillRect(0,0,r,o)}B("name",0,0,210,1024,P,(r,o)=>{y(r,o,9,"#8b7044",5),y(r,o,18,"#e7c184",1.5);for(let t=0;t<L.length;t++){let a=123+t*130;s(L[t],107,a+4,113,"#0b1e24",d,900),s(L[t],105,a,113,"#fff1bc",d,800)}e.fillStyle=R,e.fillRect(67,958,76,2),F(r,o,.13)}),B("seal",210,0,344,344,P,(r,o)=>{y(r,o,10,"#ab9058",2),E(172,172,147),F(r,o,.12)}),B("entry",554,0,470,344,"#e8e3cb",(r,o)=>{y(r,o,11,"#88785a",3),s("正　門",235,98,91,p,d,800),s("A O N A G I",235,190,45,p,d,700),e.fillStyle=p,e.fillRect(63,230,344,2),s("HIGH SCHOOL",235,277,29,p,q,600),F(r,o)}),B("board",210,344,814,492,"#355a56",(r,o)=>{e.fillStyle="#20403f",e.fillRect(0,0,r,81),s("青凪湖だより",208,46,42,z,d),s("掲 示 板",658,45,29,"#f1d29a");for(let t=0;t<3;t++){let a=32+263*t,l=103;if(e.save(),e.translate(a,l),e.rotate([.013,-.01,.022][t]),e.fillStyle="#112f35",e.fillRect(5,6,229,349),e.fillStyle=["#fffbf0","#e3eef4","#f7f1df"][t],e.fillRect(0,0,229,349),t===0){s("図書室から",113,46,32,p,d,800),e.fillStyle="#723e39",e.fillRect(19,80,189,4);for(let i=0;i<8;i++){e.fillStyle=["#b6ac6f","#386476","#6ea59b","#c27c61"][i%4];let n=39+i*17%26;e.fillRect(34+i*20,175-n,14,n)}s("本 と 出 会 う 日",114,219,20,p)}else if(t===1){e.fillStyle="#28558b",e.fillRect(0,0,229,349),D(151,170,48,"#ffd595"),s("青凪祭",112,72,58,z,d,800);for(let i=0;i<7;i++)e.fillStyle=["#4a8898","#c5ded6","#436d9d"][i%3],e.beginPath(),e.moveTo(0,225+i*11),e.quadraticCurveTo(54,194+i*11,125,218+i*11),e.lineTo(229,194+i*13),e.lineTo(229,349),e.lineTo(0,349),e.fill();s("AONAGI  FESTIVAL",114,318,16,z,q,700)}else{s("吹奏楽部",114,55,39,"#792e37",d);for(let i=0;i<5;i++)e.fillStyle="#9d7865",e.fillRect(28,133+10*i,171,1.4);for(let i=0;i<4;i++){let n=53+i*37,c=170-[11,3,28,23][i];D(n,c,7,"#583236"),e.fillStyle="#583236",e.fillRect(n+6,c-53,3,53)}s("定期演奏会",115,213,26,p)}if(t!==1){e.fillStyle="#7f8e89";for(let i=0;i<5;i++)e.fillRect(24,257+i*13,i===4?106:180-i*11%24,4)}D(114,10,5,"#b8544e"),e.restore()}F(r,o,.18)}),B("sign",210,836,814,188,P,(r,o)=>{y(r,o,8,"#ad8558",3),E(92,94,71),s(L,474,76,71,z,d,700,553),s("A O N A G I    H I G H    S C H O O L",472,141,23,R),F(r,o,.116)});let O=new se(f);return O.anisotropy=4,O.name="Aonagi • school metalwork and notices",{map:O,uv:j}}function fe(f,e){return new le({name:"Aonagi • cut granite, standing seam copper and enamel",uniforms:{press:{value:e},sun:f.sunDir,night:f.night,dusk:f.afternoon,wet:f.shower||{value:0},skyMap:f.cityShadow,shadowPV:f.lightPV,shadowSize:f.shadowSize},side:oe,vertexShader:`
   attribute vec4 wash;
   varying vec4 pigment;
   varying vec3 localP,gN,worldP;
   varying vec2 letters;
   void main(){
     localP=position;gN=normal;letters=uv;pigment=wash;
     vec4 p=modelMatrix*vec4(position,1.);
     worldP=p.xyz;
     gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:`
 varying vec4 pigment;
 varying vec3 localP,gN,worldP;
 varying vec2 letters;
 uniform sampler2D press,skyMap;
 uniform mat4 shadowPV;
 uniform vec3 sun;
 uniform float night,dusk,wet,shadowSize;
 float sat(float p){return clamp(p,0.,1.);}
 float grain(vec2 p){
   vec3 r=fract(p.xyx*vec3(.1031,.1030,.0973));
   r+=dot(r,r.yzx+33.33);
   return fract((r.x+r.y)*r.z);
 }
 float fleck(vec2 p){
   vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
   return mix(mix(grain(i),grain(i+vec2(1.,0.)),f.x),mix(grain(i+vec2(0.,1.)),grain(i+1.),f.x),f.y);
 }
 float sunVisibility(vec3 n){
   if(shadowSize<1.)return 1.;
   vec3 q=(shadowPV*vec4(worldP+.017*n,1.)).xyz*.5+.5;
   if(any(greaterThan(abs(q-.5),vec3(.491))))return 1.;
   float sm=.00013+.00022*(1.-abs(dot(n,sun)));
   vec2 d=vec2(.39,-.39)/shadowSize;
   vec4 b=vec4(texture2D(skyMap,q.xy+d).r,texture2D(skyMap,q.xy-d).r,texture2D(skyMap,q.xy+d.xx).r,texture2D(skyMap,q.xy+d.yy).r);
   return dot(smoothstep(vec4(-.0001),vec4(.0001),b-q.z+sm),vec4(.25));
 }
 float shadow(vec2 v,vec2 ctr,float roof,vec2 halfsize,vec2 slope){
   vec2 r=v-ctr;
   float k=clamp(-dot(r,slope)/max(.008,dot(slope,slope)),0.,roof);
   vec2 d=abs(r+k*slope)-halfsize;
   return 1.-smoothstep(-.025,.047+.009*k,max(d.x,d.y));
 }
 void main(){
  int id=int(pigment.a+.5);
  vec3 v=normalize(cameraPosition-worldP);
  vec3 n=normalize(gN); if(dot(n,v)<0.)n=-n;
  vec3 l=normalize(sun),h=normalize(v+l);
  vec3 p=localP;
  bool top=worldP.z<230.;
  vec2 ctr=top?vec2(2.147,.244):vec2(2.3,0.);
  vec2 u=p.xz*abs(n.y)+vec2(p.x,p.y)*abs(n.z)+vec2(p.z,p.y)*abs(n.x);
  float filterWidth=length(fwidth(u));
  float micro=1.-smoothstep(.005,.027,filterWidth);
  vec3 albedo=pigment.rgb;
  float sel=.045,gloss=21.,metal=0.;
  if(id==1||id==6){
    float a=fleck(u*3.7),b=fleck(u*46.);
    float d=fleck(197.*u);
    albedo*=.864+.144*a+.107*b+micro*(.28*d-.14-.092*step(.81,d));
    albedo+=micro*step(.82,b)*vec3(.051,.037,.02);
    if(id==6){
      vec2 grid=u*vec2(2.,2.6);
      grid.x+=.5*mod(floor(grid.y),2.);
      vec2 seam=min(fract(grid),1.-fract(grid));
      vec2 width=max(vec2(.006),fwidth(grid));
      float grout=min(smoothstep(0.,width.x+.009,seam.x),smoothstep(0.,width.y+.009,seam.y));
      albedo*=.761+.201*grout+.08*grain(floor(grid));
      vec2 d=abs(vec2(abs(p.x),p.z)-ctr);
      float base=max(d.x-.494,d.y-.484);
      albedo*=.67+.33*smoothstep(.0,.43,base);
      albedo*=.915+.085*smoothstep(.0,.128,base);
    }else{
      albedo*=.856+.144*smoothstep(.0,.45,p.y);
      albedo*=1.-.12*(1.-smoothstep(0.,.134,abs(p.y-(top?2.214:2.462))));
    }
    sel+=wet*.18;
  }else if(id==2||id==3){
    sel=id==2?.29:.52;
    metal=id==2?.46:.87;gloss=id==2?38.:54.;
    albedo*=.957+.079*fleck(u*vec2(124.,11.));
  }else if(id==4){
    albedo=texture2D(press,letters).rgb;sel=.144;gloss=48.;
  }else if(id==5){
    albedo*=.88+.12*n.y;
  }
  float day=1.-night,sky=.5+.5*n.y;
  vec2 slope=l.xz/max(.16,l.y);
  float occlusion=sunVisibility(n);
  if(id==6||p.y<.063){
    float H=top?2.50:2.81;
    float sh=max(shadow(p.xz,ctr,H,vec2(.46,.46),slope),shadow(p.xz,vec2(-ctr.x,ctr.y),H,vec2(.46,.46),slope));
    // Intersect the sun ray with the side gate. Bars and cross rails let
    // slivers of sunlight through instead of casting a solid rectangle.
    if(top && abs(slope.x)>.038){
      float sg=sign(slope.x);
      float ht=(1.771*sg-p.x)/slope.x;
      float dist=-p.z-ht*slope.y;
      float u=abs(fract((dist-.099)/.143+.5)-.5)*.143;
      float v=min(min(abs(ht-.426),abs(ht-1.412)),abs(ht-1.624));
      float pen=.009+.009*clamp(ht,0.,2.)+min(.044,filterWidth*.54);
      float bars=1.-smoothstep(.014,.018+pen,u);
      float crossbar=1.-smoothstep(.025,.034+pen,v);
      float gate=smoothstep(.047,.095,dist)*(1.-smoothstep(1.814,1.877,dist));
      gate*=smoothstep(.131,.173,ht)*(1.-smoothstep(1.697,1.753,ht));
      sh=max(sh,gate*max(max(bars,crossbar),1.-smoothstep(.082,.109,abs(ht-.32)))*.83);
      albedo*=1.-.28*(1.-smoothstep(0.,.325,abs(abs(p.x)-1.771)))*smoothstep(-1.999,-1.801,p.z)*(1.-smoothstep(-.08,.224,p.z));
    }
    occlusion*=1.-.91*sh;
  }
  // Break the sunlight at the adjacent evergreens, in the true sun direction.
  vec2 needles=(worldP.xz+max(0.,19.-worldP.y)*slope)*1.94;
  float skyCut=mix(.45,1.,smoothstep(.24,.61,fleck(needles*.79)*.61+.39*fleck(needles*4.13)));
  occlusion*=mix(.95,skyCut,.72);
  float incidence=max(0.,dot(n,l));
  vec3 direct=mix(vec3(1.04,.997,.928),vec3(1.25,.775,.44),dusk);
  vec3 ambient=mix(vec3(.626,.702,.78),vec3(.695,.616,.633),dusk);
  ambient=mix(ambient,vec3(.273,.347,.539),night);
  float fres=pow(1.-sat(dot(n,v)),3.);
  float shine=pow(max(0.,dot(n,h)),gloss);
  albedo*=1.-.133*wet;
  vec3 c=albedo*ambient*(.79+sky*.39);
  c+=direct*(day*(.59*incidence*albedo+shine*sel)*occlusion*(1.-wet*.62));
  c+=mix(vec3(.14,.208,.32),albedo,metal)*(sky*.31+fres)*sel;
  if(id==4)c+=albedo*.153*(.68+night);
  vec3 to=vec3(abs(p.x)-ctr.x,p.y-(top?2.647:2.934),p.z-ctr.y);
  float lit=clamp(night+dusk*.67+wet*.16,0.,1.);
  c+=vec3(.9,.532,.25)*lit*(albedo+.32)*.56/(.57+dot(to,to)*1.76);
  if(id==5)c=mix(vec3(.89,.888,.798),vec3(1.,.872,.593),.23+.77*lit);
  if(id==3)c+=albedo*.128;
  float air=1.-exp(-max(0.,distance(worldP,cameraPosition)-10.)*.0023);
  gl_FragColor=vec4(mix(c,mix(vec3(.611,.744,.888),vec3(.068,.128,.26),night),air),1.);
 }`})}var{sin:Se,cos:we,PI:ke}=Math,I=[-1,1],$=14800575,X=11709601,K=9933448,W=7827304,k=1782840,A=3233624,ee=5336165,me=9016196,g=13737045,de=16770991,Z=1648942;function ue(f,e){let j=[],P=[],R=[],z=[],p=[],N=f?2.147:2.3,d=f?.244:0;function q(o,t,a,l,i,n,c=0,u=0){j.push(o,t,a),P.push(...l),R.push(c,u),z.push((i>>16)/255,(i>>8&255)/255,(i&255)/255,n)}function B(o,t,a,l,i,n,c,u){let v=j.length/3,[h,M,H,m]=u||[0,0,0,0];q(...o,i,n,c,h,M),q(...t,i,n,c,H,M),q(...a,i,n,c,H,m),q(...l,i,n,c,h,m),p.push(v,v+1,v+2,v,v+2,v+3)}function s(o,t,a,l,i,n,c,u=1,v=0,h=1){let M=t-i*.5,H=t+i*.5,m=l*.5,x=n*.5,S=Math.min(v,m*.64,x*.64),w=S>0?[[-m+S,x],[m-S,x],[m,x-S],[m,-x+S],[m-S,-x],[-m+S,-x],[-m,-x+S],[-m,x-S]]:[[-m,x],[m,x],[m,-x],[-m,-x]],V=w.map(([b,T])=>[o+b,M,a+T]),_=w.map(([b,T])=>[o+b*h,H,a+T*h]);for(let b=0;b<w.length;b++){let T=(b+1)%w.length,G=w[T][0]-w[b][0],C=w[T][1]-w[b][1],te=(C*w[b][0]-G*w[b][1])*(h-1)/i,U=Math.hypot(G,te,C);B(V[b],V[T],_[T],_[b],[-C/U,te/U,G/U],c,u)}for(let b of[-1,1]){let T=b>0?_:V,G=j.length/3;for(let C of T)q(...C,[0,b,0],c,u);for(let C=1;C<T.length-1;C++)p.push(G,G+C+(b<0?1:0),G+C+(b<0?0:1))}}function y(o,t,a,l,i,n,c=1){let u=i*.5*c,v=n*.5;s(t,a,l-.022*c,i+.058,n+.061,.042,Z,2,.009),s(t,a,l+.005*c,i+.031,n+.03,.017,g,3,.004),B([t-u,a-v,l+.016*c],[t+u,a-v,l+.016*c],[t+u,a+v,l+.016*c],[t-u,a+v,l+.016*c],[0,0,c],16777215,4,e[o]);for(let h of I)for(let M of I)s(t+h*(i*.5-.018),a+M*(n*.5-.018),l+.021*c,.016,.016,.012,g,3,.005)}function D(o,t,a,l){let i=(n,c,u,v,h,M,H,m=2,x=.009,S=1)=>s(o+n*l,t+c*l,a+u*l,v*l,h*l,M*l,H,m,x*l,S);i(0,.036,0,.46,.072,.46,k,2,.026),i(0,.101,0,.393,.064,.393,A,2,.02,.884),i(0,.144,0,.439,.026,.439,g,3),i(0,.345,0,.354,.38,.354,de,5,.016,1.103);for(let n of I)for(let c of I)i(n*.189,.339,c*.189,.027,.392,.027,k);for(let n of[.201,.479])i(0,n,0,.414,.019,.414,k);i(0,.55,0,.472,.052,.472,Z),i(0,.587,0,.683,.029,.683,g,3,.023),i(0,.625,0,.702,.051,.702,A,2,.024,.887),i(0,.742,0,.624,.198,.624,ee,2,.019,.181),i(0,.857,0,.132,.052,.132,k),i(0,.915,0,.078,.081,.078,g,3,.024,.28)}function E(o){let t=o*N,a=f?2.233:2.521,l=f?.951:1,i=d,n=(h,M,H,m,x,S=1,w=.024,V=1)=>s(t,h,i,M*l,H,m*l,x,S,w,V);n(.087,1.012,.206,.994,W,1,.036),n(.283,.942,.192,.909,K),n(.427,.968,.096,.931,X,1,.024,.952),n(.484,.902,.027,.876,k,2);let c=(a-.5)/4;n((a+.5)*.5,.818,a-.5,.779,W);for(let h=0;h<4;h++)n(.5+c*(.5+h),.837,c-.007,.804,h===1?14275009:h===3?13682612:$,1,.03);n(a+.01,.886,.043,.861,X),n(a+.05,.914,.044,.882,k,2),n(a+.092,1.008,.044,.948,K),n(a+.166,1.048,.122,1.009,$,1,.026,.95),n(a+.239,1.012,.023,.972,g,3),n(a+.272,.965,.05,.93,A,2,.016,.92),D(t,a+.292,i,f?.757:.865);let u=i+.402*l+.047;f?(y("seal",t,1.682,u,.518,.518),s(o*1.947,1.025,.685,.172,.173,.138,A,2,.015),s(o*1.947,1.025,.758,.123,.122,.029,g,3,.012)):o===1?y("name",t,a*.555,u,.352*l,1.752*l):(y("seal",t,a*.718,u,.578*l,.578*l),y("entry",t,1.166,u,.58,.414));let v=f||o===1;y(v?"seal":"entry",t,a*.62,i-.402*l-.047,.54,v?.54:.396,-1)}function F(o){let t=o*1.771;for(let a=0;a<=12;a++){let l=-.099-a*.143;s(t,.939,l,.041,1.504,.032,A,2,.004),s(t,1.722,l,.043,.056,.034,g,3,.003,.26)}for(let a of[-.091,-1.823])s(t,.96,a,.094,1.776,.083,k,2,.009),s(t,1.86,a,.104,.047,.099,g,3,.011);for(let a of[.207,.426,1.412,1.624])s(t,a,-.96,.076,.064,1.797,A,2,.006),s(t,a+.036,-.96,.074,.011,1.802,me,2);s(t,.32,-.96,.054,.193,1.669,ee,2);for(let a of[.354,1.032,1.582])s(o*1.852,a,-.083,.246,.075,.085,g,3,.004),s(t,a,-.083,.106,.165,.108,Z,2,.019);s(t-o*.049,1,-1.747,.073,.195,.078,g,3,.009),s(t-o*.084,1.036,-1.668,.04,.027,.184,de,3,.005)}function O(o){let t=o*3.302;s(t,.132,-.121,1.227,.298,.654,W,1,.03),s(t,.37,-.121,1.167,.172,.554,X),s(t,.494,-.121,1.2,.088,.612,$);for(let a=0;a<8;a++)s(o*(2.757+a*.152),.871,-.147,.038,.676,.044,k,2);if(s(t,.581,-.146,1.152,.061,.063,A,2),s(t,1.14,-.146,1.152,.061,.067,A,2),s(o*3.86,.74,-.146,.114,.924,.132,A,2,.012),s(o*3.86,1.227,-.146,.13,.064,.143,g,3,.013),o<0){for(let a of I)s(t+a*.453,1.278,-.075,.062,1.515,.075,k,2);s(t,1.474,.042,1.123,.765,.158,A,2,.013),s(t,1.912,.059,1.187,.074,.305,Z,2,.009),s(t,1.956,.059,1.17,.025,.295,ee,2,.011),y("board",t,1.486,.159,1.028,.617)}}for(let o of I)if(E(o),f){let t=o*3.17;s(t,.152,.245,1.313,.354,.598,W);for(let a=0;a<4;a++)s(t,.348+a*.326+.153,.245,1.284,.318,.514,a%2?13090734:13747635);s(t,1.662,.245,1.343,.067,.578,k,2),s(t,1.729,.245,1.36,.087,.621,X),o<0?y("sign",t,1.163,.556,1.197,.288):y("board",t,1.042,.556,1.21,.721),y(o<0?"board":"sign",t,1.069,-.067,1.153,o<0?.694:.276,-1),F(o)}else O(o);for(let[o,t,a,l,i,n]of ne)o===Q===f&&s(t,(n-.01)*.5,a,l,n+.01,i,f?13089446:a<1?13286827:K,6);if(f){for(let o of I)s(o*1.534,.054,-.68,.123,.009,2.887,W),s(o*1.451,.055,-.68,.011,.011,2.887,g,3),s(0,.056,o*.029+.201,3.064,.008,.018,g,3),s(o*1.423,.057,-1.793,.045,.013,.106,g,3),s(o*1.21,.05,-4.872,.088,.009,5.494,W),s(o*1.155,.052,-4.872,.009,.008,5.494,g,3);s(0,.053,-7.535,2.306,.008,.082,W);for(let o=0;o<56;o++)s(-1.103+o*.04,.057,-7.535,.013,.006,.078,k,2)}else{for(let o of I)s(o*1.65,.012,.209,.129,.015,1.421,W),s(o*1.561,.014,.209,.022,.012,1.421,g,3);for(let o=0;o<3;o++)s(0,.014,.686+o*.038,3.06,.013,.017,g,3);for(let o=0;o<66;o++)s(-1.498+o*.046,.015,-.368,.018,.012,.141,k,2)}let r=new ie;return r.setAttribute("position",new Y(j,3)),r.setAttribute("normal",new Y(P,3)),r.setAttribute("uv",new Y(R,2)),r.setAttribute("wash",new Y(z,4)),r.setIndex(p),r.computeBoundingSphere(),r}function Pe(f,e){let j=f.root,P=ce(),R=fe(e,P.map),z=[J,Q].map((p,N)=>{let d=new ae(ue(N===1,P.uv),R);return d.position.set(p.x,p.y,p.z).sub(j.position),d.name=N?"D04 • 正門・校庭側":"D04 • 青凪湖高等学校",d.userData.cast=1,d.updateMatrix(),d.matrixAutoUpdate=!1,f.environment.add(d),d});return{update(p){let N=(p.x-J.x)**2+(p.z-J.z)**2;for(let d of z)d.visible=N<(d.visible?168:156)**2},dispose(){for(let p of z)p.removeFromParent(),p.geometry.dispose();R.dispose(),P.map.dispose()}}}export{Pe as installSchool};
