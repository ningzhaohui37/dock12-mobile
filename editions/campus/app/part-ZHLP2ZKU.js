import{g as zs}from"./part-3EIAL5G4.js";import{B as Ds,k as gs,l as ys,m as bs,n as ws,p as Va}from"./part-6676N62H.js";import{f as A1,g as ls,h as us}from"./part-GLPQ2U65.js";import{a as ks,b as Sa,g as _a}from"./part-A34B5SOK.js";import{r as xs}from"./part-VTITIPGD.js";import{$ as po,Aa as ho,Eb as wt,R as ps,T as We,Za as ds,ca as vs,f as fs,fa as vo,ga as bt,na as ms,ta as mo,za as hs}from"./part-4QZ2GUMH.js";async function Fs(e,t,o){let a=new vs,r=new Set,s=new Set;o(a,(u,v)=>{if(!u||!v?.isShaderMaterial)return;let f=v.uuid+"-"+!!u.isInstancedMesh+"-"+!!u.instanceColor;if(r.has(f))return;r.add(f);let c=u.isInstancedMesh?new hs(u.geometry,v,0):new mo(u.geometry,v);u.instanceColor&&(c.instanceColor=u.instanceColor),a.add(c)});for(let u of Object.values(t)){let v=u?.value;v?.isRenderTargetTexture||v?.isDepthTexture||(v?.isCompressedTexture&&v.mipmaps?.[0]?.data||v?.isDataTexture&&v.image?.data)&&s.add(v)}let n=Promise.resolve(e.prepareStreet(a)),l=async()=>{for(let u of s)await _a(),e.renderer.initTexture(u)};await Promise.all([n,l()]);for(let u of a.children)u.material&&(await _a(),e.renderer.properties.get(u.material).currentProgram?.getUniforms())}var O=Object.freeze({id:"D12-West-01",version:1,x:-1280,y:18,z:438,dx:-1,dz:0,yaw:Math.PI/2,pavementWidth:7,walkWidth:2,grade:0,bank:0,apron:40});var a4=(e,t,o)=>({x:O.x+o,y:O.y+t,z:O.z-e}),s4=(e,t,o)=>({x:O.z-o,y:t-O.y,z:e-O.x});var{abs:La}=Math,Se={world:null,trace:null,ready:!1};function Ve(e){let t=Math.min(1,Math.max(0,(O.x+40-e)/40)),o=t*t*(3-2*t);return{w:3.5+.55*o,edge:5.5-.45*o}}function xo(e,t){return e>=O.x&&e<=O.x+40&&La(t-O.z)<6.6}function n4(e){let t=e.anchors.join||e.anchors.start;if(Math.hypot(t.x-O.x,t.y-O.y,t.z-O.z)>5e-4||La(t.heading+O.yaw)>1e-6||e.pass.route.length!==7552)throw Error("山麓道路接点不匹配");Se.world=e,Se.trace=null,Se.ready=!0}function go(e,t){let{world:o,trace:a}=Se;if(!o||e>O.x)return null;let r=o.pass.contact.location(O.z-t,e-O.x,a);return!r||r.city?null:((!a||La(a.s-r.s)>.41)&&(Se.trace=o.pass.route.at(r.s)),r)}function Es(e,t,o,a){let{world:r,trace:s}=Se;return r?r.pass.contact.blocked(O.z-t,e-O.x,o,!!a,s):!0}function c4(e){return Se.world.vehicleContact(e.x,e.z,e.yaw)}var Ps=(e,t)=>{let o=go(e,t);return o?o.deck?"秋名山 · 观景台":o.s>7440?"秋名山 · 山顶停车场":o.s<65?"秋名山 · 山麓入口":"秋名山 · "+(o.s*.001).toFixed(1)+" km":"秋名山"};var u4=[[-665,1240,6,10,-928,1168,156,0,"西港住商带","西侧由低至高，给港口留下视线"],[700,1225,8,9,1035,1223,266,0,"南湾办公带","承接主城东区的第二组天际线"],[-1440,1330,6,8,-1510,2190,91,0,"西南低层区","避开西侧郊野通路"],[1590,1320,6,8,1840,1160,123,2,"东南制造区","接港区物流轴"],[-1005,95,8,7,-811,-365,112,0,"潮汐住区","退出秋叶原西面，留出山地视廊"],[1005,95,8,7,1180,292,299,0,"东站商务区","对齐中央路口的东西干道"],[-1840,160,5,6,-1665,-1400,69,0,"北西住区","高度递减，避开郊野通道"],[1840,160,5,6,1960,237,125,0,"白塔混合区","东岸形成连续低街廓"],[-1120,-1060,9,9,-743,-1440,157,0,"西北商住区","与北侧产业带以运河分界"],[300,-1160,9,8,330,-1291,163,2,"北岸工业区","保留船坞北向水面"],[1420,-980,7,8,1415,-997,108,0,"东北住宅区","避开北岸港务楼"],[-580,2220,9,5,-605,2240,121,0,"南湾西区","保留南湾航道"],[720,2200,9,5,605,2240,133,0,"南湾东区","南湾两岸共用同一滨线"],[-210,-535,5,2,27,-537,84,2,"船坞仓储区","降低近机库的遮挡"]].map(([e,t,o,a,r,s,i,n,l,u],v)=>({id:"G"+String(v+1).padStart(2,"0"),ox:e,oz:t,x:r,z:s,n:o,m:a,w:o*110+15,d:a*110+15,peak:i,style:n,name:l,use:u}));var qa=376,As=-119,se=417.515,yo=16.5,C1=[];function Ta(e,t,o,a,r,s=16){for(let i=0;i<=s;i++){let n=(a+(r-a)*i/s)*Math.PI;C1.push([e+o*Math.cos(n),t+o*Math.sin(n)])}}C1.push([-87.04,se]);Ta(-109,se-10,10,.5,1);Ta(-109,386,10,1,1.5);C1.push([yo,qa]);Ta(126,387,11,-.5,0);C1.push([137,410]);var vr=C1,f4=[[[16.5,376],[16.5,412.14]],[[-130,417.515],[-108,417.515]]],mr=[],Na=[443.56,545.44],B1=e=>{let t=Math.max(0,Math.min(1,(e-447.6)/93.8));return 332+58*t*t*(3-2*t)},Ra=e=>78+16*Math.min(1,Math.max(0,(e-447.6)/93.8));for(let e=0;e<=92;e++){let t=Na[0]+(Na[1]-Na[0])*e/92;mr.push([B1(t),t,Ra(t)])}var p4=[["中央通",[[-70.5,445],[182,445],[233,457],[482.9,457]],13],["星见大街",[[361,363.65],[361,674.3]],12.48],["涩谷站前",[[137,409.4],[137,498.53]],18.32],["电子零件街",[[-40.5,436],[-40.5,461.93]],6.92],["手办街",[[16.5,410.22],[16.5,437.26]],7.08],["秋叶原站外街",[[-73.04,408.8],[-72.82,441.8],[-69,443]],3.42],["豆腐店门前",[[-87.04,se],[-72.7,se]],6.8]];var v4=[[0,517,1310,!1,!0],[121,-302,890,!1,!1],[0,1923,1770,!1,!1],[566,16,1002,!0,!1],[-595,273,488,!0,!1],[-342,1220,1406,!0,!1],[566,1219,1412,!0,!1],[566,-543.5,483,!0,!1],[-324,-543.5,483,!0,!1]],m4=[[618,66,1460],[1510,54,1160],[-785,60,1890]],h4=[[71,419,71],[91,419,80],[109,418,117],[169,419,126],[71,468,60],[93,471,87],[162,470,78],[182,471,59],[215,422,92]];var kt=[[112,se,3],[205,se,3],[310,378,3],[449,407,3.25],[519,398,3.82],[610,400,4.09],[737,459,5.9],[828,498,8.5],[951,476,12.4],[1070,402,16.82],[1142,417,18.24],[1220,438,18],[1280,438,18]],Bs=[[118,245,"西口街市","小店 · 铁道家属街"],[245,464,"郊外住区","低层住宅 · 沿河社区"],[464,658,"海湾高架","河堤 · 高架下穿"],[658,948,"稻田与林带","水渠 · 温室 · 农舍"],[948,1220,"山麓林地","林场 · 近山草坡"],[1220,1280,"城西公路 · 秋名山脚","向西接秋名山"]],Cs=(e,t)=>{let o=kt[e],a=kt[e-1],r=kt[e+1];return!a||!r||(o[t]-a[t])*(r[t]-o[t])<=0?0:(r[t]-a[t])/(r[0]-a[0])};function Y(e,t=1){if(e<=kt[0][0])return kt[0][t];for(let o=0;o<kt.length-1;o++){let a=kt[o],r=kt[o+1];if(e>r[0])continue;let s=r[0]-a[0],i=(e-a[0])/s,n=1-i;return a[t]*n*n*(1+2*i)+r[t]*i*i*(3-2*i)+s*i*n*(n*Cs(o,t)-i*Cs(o+1,t))}return t===1?O.z:O.y}var fe=e=>Y(-e,2),hr=e=>(Y(.05-e)-Y(-.05-e))/.1,pe=e=>Math.hypot(1,hr(e));var M1=[],dr=()=>M1.pop()||{p:new Float64Array(3072),n:new Float32Array(768),t:new Uint32Array(256),s:new Float32Array(256),b:new Uint8Array(256)};function Ms(e,t){let o=0,a,r=null,s=[];function i(l,u,v,f,c,p,h,y,w,x){let d=o++&255;d||(a=dr(),s.push(a));let m=d*12,g=a.p;g[m]=l[0],g[m+1]=l[1],g[m+2]=l[2],g[m+3]=u[0],g[m+4]=u[1],g[m+5]=u[2],g[m+6]=v[0],g[m+7]=v[1],g[m+8]=v[2],g[m+9]=f[0],g[m+10]=f[1],g[m+11]=f[2];let b=d*3,k=a.n;k[b]=c,k[b+1]=p,k[b+2]=h,a.t[d]=y,a.s[d]=w,a.b[d]=+x}function n(){if(r)return r;let l=new Float64Array(o*12),u=new Float32Array(o*12),v=new Float32Array(o*16),f=new Uint8Array(o*12),c=new(o*4>=65536?Uint32Array:Uint16Array)(o*6);for(let p=0;p<s.length;p++){let h=s[p],y=p*256,w=Math.min(o-y,256);l.set(h.p.subarray(0,w*12),y*12);for(let x=0;x<w;x++){let d=y+x,m=h.t[x],g=d*4,b=d*6,k=h.b[x]?3:1,D=h.n[3*x],F=h.n[3*x+1],E=h.n[3*x+2];for(let C=g;C<g+4;C++){let _=C*3,P=C*4;u[_]=D,u[_+1]=F,u[_+2]=E,f[_]=m>>>16,f[_+1]=m>>>8,f[_+2]=m,v[P]=h.s[x],v[P+1]=.384}c[b]=c[b+3]=g,c[b+2]=c[b+4]=g+2,c[b+1]=g+k,c[b+5]=g+4-k}M1.length<16&&M1.push(h)}return s.length=0,a=null,r={positions:l,normals:u,styles:v,colors:f,indices:c}}return{face:e,strip:t,put:i,get length(){return o},set length(l){if(!Number.isInteger(l)||l<0||l>o||r)throw Error("Invalid road reservation");for(;s.length>Math.ceil(l/256);){let u=s.pop();M1.length<16&&M1.push(u)}a=s.at(-1),o=l},get positions(){return n().positions},get normals(){return n().normals},get styles(){return n().styles},get colors(){return n().colors},get indices(){return n().indices},set indices(l){let u=n();u.indices=new u.indices.constructor(l)}}}function ie(){let e=Ms(t,o);function t(a,r,s,i,n,l=0,u=!0){let v=r[0]-a[0],f=r[1]-a[1],c=r[2]-a[2],p=i[0]-a[0],h=i[1]-a[1],y=i[2]-a[2],w=f*y-c*h,x=c*p-v*y,d=v*h-f*p,m=Math.hypot(w,x,d);if(m<1e-7)return;let g=(u&&x<0?-1:1)/m;w*=g,x*=g,d*=g,e.put(a,r,s,i,w,x,d,n,l,g<0)}function o(a,r,s,i,n,l,u=0,v=n,f=s,c=i){t(a(s,n),r(f,n),r(c,v),a(i,v),l,u)}return e}function k4(e,t,o,a){let r=new ds({uniforms:o.uniforms,vertexShader:`attribute vec3 finishTint;
`+o.vertexShader.replace("mat4 m=instanceMatrix;","mat4 m=mat4(1.);").replace("albedo=instanceColor;","albedo=finishTint;"),fragmentShader:o.fragmentShader,side:fs});for(let s of e.sheets||[]){let{item:i,name:n,floor:l}=s;if(!i.indices.length)continue;let u=new ms;for(let[f,c,p]of[["position",i.positions,3],["normal",i.normals,3],["style",i.styles,4]])u.setAttribute(f,new bt(c instanceof Float32Array?c:new Float32Array(c),p));u.setAttribute("finishTint",new bt(i.colors,3,!0)),u.setAttribute("uv",new bt(new Float32Array(i.colors.length/3*2),2)),u.setIndex(new bt(i.indices,1)),u.computeBoundingSphere();let v=new mo(u,r);v.name=n,t.add(v),l&&a.push(v)}for(let s of e.sheets||[])s.count=s.item.indices.length/3,delete s.item}var xr=[0,1742,3497,5451,7552],Ee=7552,ye=(e,t=0,o=1)=>Math.max(t,Math.min(o,e)),re=(e,t,o)=>e+(t-e)*o;function Z(e,t,o){let a=ye((o-e)/(t-e));return a*a*(3-2*a)}var{sin:ne,cos:ge,abs:Pe,PI:S1,hypot:bo,exp:Ss,floor:Le}=Math,_s=[[130,116,36],[306,99,-18],[537,158,-66],[753,123,34],[930,137,69],[1126,124,-11],[1307,116,-72],[1461,142,28],[1643,85,0],[1768,195,73],[2013,138,-53],[2200,90,-78],[2340,167,48],[2551,94,8],[2695,181,-82],[2917,162,56],[3157,115,-36],[3325,142,-77],[3522,118,-151],[3730,122,28],[4015,104,-144],[4283,127,30],[4578,111,-149],[4860,123,22],[5090,136,-136],[5280,140,-186],[5466,149,-135],[5684,142,-179],[5873,115,-136],[6066,143,-164],[6330,145,-177],[6710,172,-161],[6980,130,-205],[7165,97,-172],[7294,118,-302]],Ga=[[0,0],[70,0],[215,.09],[360,.111],[444,.113],[515,.132],[710,.133],[885,.12],[975,.132],[1200,.121],[1380,.153],[1490,.152],[1742,.118],[1930,.151],[2070,.126],[2300,.135],[2430,.152],[2630,.121],[2830,.132],[3030,.139],[3280,.158],[3497,.137],[3700,.145],[3977,.12],[4255,.132],[4500,.14],[4720,.129],[4940,.116],[5107,.117],[5300,.133],[5451,.15],[5620,.139],[5860,.145],[6120,.127],[6250,.149],[6520,.138],[6800,.129],[7060,.083],[7160,.077],[7240,.055],[7360,.038],[7412,0],[7552,0]];function gr(e){return e<1742?0:e<3497?1:e<5451?2:3}function ja(e){let t=Z(40,76,e)*(1-Z(99,126,e)),o=Z(7420,7465,e);return[-5.05-5*t-8*o,5.05+16*o]}function yr(e){for(let[t,o,a]of[[620,867,-1],[1190,1420,1],[1840,1980,-1],[2120,2290,1],[2435,2590,-1],[2740,2915,1],[3015,3140,-1],[3250,3420,1],[3610,3690,1],[3895,3980,-1],[4170,4240,1],[4440,4550,-1],[4720,4830,1],[5050,5130,-1],[5370,5550,1],[5770,5960,-1],[6190,6360,1]])if(e>=t&&e<=o)return a;return 0}function D4(){let e=_s.map(([B,S,N],R)=>{let T=R?_s[R-1][2]:0,j=(N-T)*S1/180,W=Math.round(S*.21);return{id:R+1,start:B,end:B+S,len:S,enter:T,out:N,turn:j,ease:W,hairpin:R>=19&&R<=23}}),t=[],o=new Map,a=(B,S)=>B*32768+S,r=0,s=0,i=0,n=0,l=0,u=0;function v(B){for(;B>Ga[l+1][0];)l++;let[S,N]=Ga[l],[R,T]=Ga[l+1];return re(N,T,Z(S,R,B))}function f(B){let S=e[u];return!S||B<S.start||B>S.end?0:S.turn/(S.len-S.ease)*ye(Math.min(B-S.start,S.end-B)/S.ease)}for(let B=0;B<=Ee;B++){B>e[u]?.end&&u++;let S=v(B),N=f(B),R=-ye(2.15*N,-.052,.052);t.push({s:B,x:s,y:i,z:n,heading:r,grade:S,bank:R,k:N});let T=a(Le(s/48),Le(n/48));o.has(T)||o.set(T,[]);let j=o.get(T);if(!j.length||j[j.length-1][1]!==B-1?j.push([B,B]):j[j.length-1][1]=B,B===Ee)break;let W=f(B+.5),U=v(B+.5),I=1/bo(1,U);s+=ne(r+W*.5)*I,n-=ge(r+W*.5)*I,i+=I*U,r+=W}function c(B,S=0){B=ye(B,0,Ee);let N=Math.min(Le(B),Ee-1),R=t[N],T=t[N+1],j=B-N,W=re(R.heading,T.heading,j),U=re(R.bank,T.bank,j);return{s:B,d:S,x:re(R.x,T.x,j)+S*ge(W),z:re(R.z,T.z,j)+S*ne(W),y:re(R.y,T.y,j)+U*S,heading:W,bank:U,grade:re(R.grade,T.grade,j),k:re(R.k,T.k,j),section:gr(B)}}function p(B,S,N=1/0){let R=N*N,T=-1,j=Le(B/48),W=Le(S/48);function U(Q,ee){let Ue=o.get(a(Q,ee));if(Ue)for(let[Xt,Ba]of Ue)for(let gt=Math.max(0,Xt-1);gt<=Math.min(Ee-1,Ba);gt++){let yt=t[gt],Je=t[gt+1],$t=Je.x-yt.x,Jt=Je.z-yt.z,fo=B-yt.x,ns=S-yt.z,Ma=ye(($t*fo+Jt*ns)/($t*$t+Jt*Jt)),cs=(fo-$t*Ma)**2+(ns-Jt*Ma)**2;cs<R&&(R=cs,T=gt+Ma)}}if(N===1/0&&(Pe(B)>6e3||Pe(S)>7e3))for(let Q of o.keys()){let ee=Math.round(Q/32768);U(ee,Q-ee*32768)}else for(let Q=0;Q<190;Q++){for(let ee=-Q;ee<=Q;ee++)U(j+ee,W-Q),Q&&U(j+ee,W+Q),Pe(ee)<Q&&(U(j-Q,W+ee),U(j+Q,W+ee));if((Q*48)**2>=R)break}if(T<0)return null;let I=c(T),Fe=B-I.x,ke=S-I.z;for(let Q=0;Q<3;Q++){let ee=I.heading,Ue=Fe*ne(ee)-ke*ge(ee);if(Pe(Ue)<1e-6||R>625)break;let Xt=ye(T+Ue/Math.max(.34,1/bo(1,I.grade)-I.k*(Fe*ge(ee)+ke*ne(ee))),0,Ee);if(Xt===T)break;T=Xt,I=c(T),Fe=B-I.x,ke=S-I.z}return I.d=Fe*ge(I.heading)+ke*ne(I.heading),I.along=T===0||T===Ee?Fe*ne(I.heading)-ke*ge(I.heading):0,I.distance=Math.sqrt(R),I}let h=t[Ee],y=c(7496),w=ne(y.heading),x=ge(y.heading),d=c(7519),m=(B,S)=>{let N=209+272*B,R=134*S-118-.451*N;return{x:d.x+w*N+x*R,z:d.z-x*N+w*R}},g={...m(0,0),y:h.y-4.4,rx:272,rz:134},b={join:c(0),start:c(0),finish:c(Ee),foot:c(0,-1.94),summit:{...c(Ee,1.94),heading:h.heading+S1},lookout:c(7496,31.53),parking:c(7472.15,18.59)},k={...b.lookout,y:h.y+1.72},D=1600,F=Math.atan2(x,w)-5*S1/180,E=(D-k.z)/w,C={eye:k,target:{x:k.x+(D-k.z)*Math.tan(F),y:-15,z:D},halfAngle:47*S1/180,yaw:S1+F,pitch:-.386,deck:y};function _(B,S){let N=B-k.x,R=S-k.z,T=N*x+R*w,j=N*w-R*x;return{t:T,side:j,lateral:Pe(j),ceiling:k.y-(k.y+15)*T/E}}function P(B,S){let N=(B-d.x)*w-(S-d.z)*x,R=(B-d.x)*x+(S-d.z)*w,T=(N-209)/272,j=(R+118+.451*N)/134;return bo(T,j)+.017*ne(T*9)*ge(j*6)+.017*ne(12*j+2*T)}let z=B=>Ss(-B*B),A=189,V=160,q=24,M=-2760,L=-3792,X=new Float32Array(A*V),H=new Float32Array(A*V);for(let B=0;B<=Ee;B+=16){let S=t[B],N=(S.x-M)/q,R=(S.z-L)/q;for(let T=Math.max(0,Le(R)-18);T<=Math.min(V-1,Le(R)+19);T++)for(let j=Math.max(0,Le(N)-18);j<=Math.min(A-1,Le(N)+19);j++){let W=(N-j)**2+(R-T)**2;if(W>340)continue;let U=j+T*A,I=(1-W/340)**3/(5+W)**1.46;H[U]+=I,X[U]+=I*S.y}}for(let B=0;B<V;B++)for(let S=0;S<A;S++){let N=S+B*A,R=M+S*q,T=L+B*q,j=ye(-T/2830),W=Z(-80,-964,R),U=532*j,I=956-278*Z(798,2662,-T),Fe=re(U,I,W)*Z(0,716,-T);X[N]=H[N]?re(Fe,X[N]/H[N],Z(9e-5,.009,H[N])):Fe}function ue(B,S){let N=ye((B-M)/q,0,A-1.001),R=ye((S-L)/q,0,V-1.001),T=Le(N),j=Le(R),W=T+A*j;return re(re(X[W],X[W+1],N-T),re(X[W+A],X[W+A+1],N-T),R-j)}function J(B,S){let N=P(B,S),R=ne(B*.0043+S*73e-5)*ne(B*.002-S*.0059),T=ne(B*.011+ne(S*.014))*18+ne(S*.013+B*.008)*14+ge(B*.023-S*.019)*7+ne(B*.054+ne(S*.046))*3+ge(S*.106+B*.081)*1.18,j=92*ne(S*.0037+ge(.004*B))+39*ge(B*.008-S*.0055)+31*ne(B*.017-S*.004)+16*ge(B*.031+S*.029),W=ye(Z(334,1332,B)+Z(-1340,-2340,B)+Z(2744,4040,-S)),U=ue(B,S)+T*(.568+.7*W)+W*(193+j+137*R);if(U+=224*z((B-791)/366)*z((S+1441)/643),U+=136*z((B+1739)/383)*z((S+2085)/619),N<2.61){let yt=32*z((N-1.23)/.219)*(1+.392*R);U=re(U,g.y+11+T*.36+yt,Z(2.61,1.17,N)*Z(720,888,U)),U=re(g.y+ye((N-1)*55,-26,10),U,Z(1.057,1.43,N))}let{t:I,lateral:Fe,side:ke}=_(B,S);if(I>-16){let yt=1-Z(71+1.52*Math.max(0,I),154+2.15*Math.max(0,I),Fe),Je=Math.max(0,I+8),$t=.877*Je+134*(1-Ss(-Je/172)),Jt=ye(Je/136)*(.85*T+36*ne(ke*.019+Je*.0081)+18*ge(ke*.037-Je*.0075)),fo=Math.max(-15+.012*Math.max(0,-S),h.y-.72-$t+Math.min(.153*Je,Jt));U=re(U,Math.min(U,fo),yt*Z(-16,-4,I))}let Q=ye(Z(-3150,-1670,B)*(1-Z(1450,2390,B))),ee=Z(0,810,-S),Ue=14.65+.21*T+j*.041,Xt=Ue+(U-Ue)*ee;U=re(U,Xt,Q*(1-Z(588,812,-S)));let Ba=(1-Z(82,172,Pe(B)))*Z(-260,-108,S)*(1-Z(26,139,S));U=re(U,.039+.082*ne(B*.142)+.099*ne(S*.075)-Math.min(S+78,0)*.026,Ba);let gt=Z(127,334,B)*Z(-641,-129,S)*(1-Z(1096,1610,B));return gt>0&&(U=re(U,Math.min(U,-17.02-.097*S+Math.min(0,T*.117)),gt)),U+=Z(2760,6040,Pe(B))*(484+226*ne(B*.003)*ge(S*.0021)+j+105*R),S>0&&(U=re(U,-18,Z(0,381,S))),U}function G(B,S,N=p(B,S,108)){let R=J(B,S);if(!N||N.distance>108)return R;let[T,j]=ja(N.s),W=N.d,U=W<0?-1:1,I=bo(Math.max(0,T-W,W-j),N.along),Fe=yr(N.s)===U,ke=N.y+ye(W,T,j)*N.bank-.28,Q=ke+ye(R-ke,-I*.72,I*(Fe?1.32:.63))*Z(0,5,I);if(Fe&&(Q=Math.max(Q,ke+3.5*Z(0,3.5,I)*(1-Z(10,37,I)))),Q=re(Q,R,Z(13,75,I)),N.s>380&&N.s<540&&(Q-=18*z((N.s-459)/18)*Z(102,40,Pe(W))),N.s===Ee&&N.along>0){let ee=Math.max(0,N.along-16,-16-W,W-23);Q=Math.min(Q,ke+.25*ee)}if(N.s===0&&N.along<0&&(Q=Math.min(Q,ke+.17*Math.max(0,-N.along-18,Pe(W)-7))),N.s>7330&&W<-14&&P(B,S)<1.12){let ee=Z(14,31,-W);Q=re(Q,R,ee)}if(N.s>7370&&W>20){let ee=_(B,S);if(N.s>7454&&N.s<7487){let Ue=Z(7454,7462,N.s)*(1-Z(7477,7487,N.s));Q=re(Q,Math.min(Q,h.y-.34-1.09*Math.max(0,Math.min(23,W-21.23))),Ue)}Q=re(Q,Math.min(Q,h.y-.32-Math.max(0,ee.t+8)*1.085+Math.max(0,ee.lateral-38)*.55),1-Z(12,55,ee.t))}return Q}function K(B,S){let N=p(B,S),R=ja(N.s),T=N.s>=7478&&N.s<=7514&&N.d>20&&N.d<=32.1,j=N.d>=R[0]-1e-6&&N.d<=R[1]+1e-6&&Pe(N.along)<.001,W=j?Pe(N.d)<4.05?"asphalt":Pe(N.d)<4.58?"shoulder":Pe(N.d)>5.05?"parking":"drain":T?"deck":P(B,S)<1?"water":"ground",U=G(B,S,N);return{...N,x:B,z:S,y:j?N.y+N.d*N.bank:T?h.y:W==="water"?Math.max(g.y,U):U,ground:U,limits:R,type:W,driveable:j}}return{at:c,project:p,surface:K,terrain:G,wild:J,anchors:b,corridor:C,sight:_,lake:g,lakeR:P,lakePoint:m,bends:e,points:t,length:Ee,sections:xr,bounds:ja}}function F4(e,t,o={x:0,y:0,z:0},a=0){let{group:r,route:s}=t,i=Math.cos(a),n=Math.sin(a);r.position.set(o.x,o.y,o.z),r.rotation.set(0,a,0),r.updateMatrixWorld(!0),t.align?.();function l(c){let p=c.x-o.x,h=c.z-o.z;return{x:p*i-h*n,y:(c.y??o.y)-o.y,z:p*n+h*i}}function u(c){let p={...c,x:o.x+c.x*i+c.z*n,y:o.y+c.y,z:o.z-c.x*n+c.z*i};return"heading"in c&&(p.heading=c.heading-a),"ground"in c&&(p.ground=c.ground+o.y),p}function v(c){let p=l(c);if(!s.project(p.x,p.z,40))return null;let h=s.surface(p.x,p.z);return Math.abs(h.along)>.001?null:u(h)}function f(c,p,h=.89,y=2.14){let w=Math.sin(p),x=Math.cos(p),d=1/0;for(let m of[-h,h])for(let g of[-y,0,y]){let b=l({x:c.x+m*x+g*w,z:c.z+m*w-g*x}),k=s.project(b.x,b.z,26);if(!k)return{clear:!1,reason:"outside"};if(k.along<-.001)return{clear:!1,reason:"handoff"};if(k.along>3.5)return{clear:!1,reason:"end"};let[D,F]=s.bounds(k.s);d=Math.min(d,k.d-D,F-k.d)}return{clear:d>=0,clearance:d,reason:d<0?"edge":"ok"}}return{toLocal:l,toWorld:u,surface:v,testVehicle:f,worldAt:(c,p)=>u(s.at(c,p)),anchors:Object.fromEntries(Object.entries(s.anchors).map(([c,p])=>[c,u(p)])),corridor:{eye:u(s.corridor.eye),target:u(s.corridor.target),halfAngle:s.corridor.halfAngle,yaw:s.corridor.yaw+a,pitch:s.corridor.pitch},update:c=>t.update(l(c)),time:(c,p)=>t.time(c,p),prepare:(c,p,h,y=!1)=>t.prepare(c,p,h,y),release:()=>t.dispose()}}var Ua=Object.freeze({id:"D12-West-01",version:1,x:-1280,y:18,z:438,dx:-1,dz:0,yaw:Math.PI/2,pavementWidth:7,walkWidth:2,grade:0,bank:0,apron:40}),br=(e,t,o)=>({x:Ua.z-o,y:t-Ua.y,z:e-Ua.x}),E4=[[-665,1240,6,10,-928,1168,156,0,"西港住商带","西侧由低至高，给港口留下视线"],[700,1225,8,9,1035,1223,266,0,"南湾办公带","承接主城东区的第二组天际线"],[-1440,1330,6,8,-1510,2190,91,0,"西南低层区","避开西侧郊野通路"],[1590,1320,6,8,1840,1160,123,2,"东南制造区","接港区物流轴"],[-1005,95,8,7,-811,-365,112,0,"潮汐住区","退出秋叶原西面，留出山地视廊"],[1005,95,8,7,1180,292,299,0,"东站商务区","对齐中央路口的东西干道"],[-1840,160,5,6,-1665,-1400,69,0,"北西住区","高度递减，避开郊野通道"],[1840,160,5,6,1960,237,125,0,"白塔混合区","东岸形成连续低街廓"],[-1120,-1060,9,9,-743,-1440,157,0,"西北商住区","与北侧产业带以运河分界"],[300,-1160,9,8,330,-1291,163,2,"北岸工业区","保留船坞北向水面"],[1420,-980,7,8,1415,-997,108,0,"东北住宅区","避开北岸港务楼"],[-580,2220,9,5,-605,2240,121,0,"南湾西区","保留南湾航道"],[720,2200,9,5,605,2240,133,0,"南湾东区","南湾两岸共用同一滨线"],[-210,-535,5,2,27,-537,84,2,"船坞仓储区","降低近机库的遮挡"]].map(([e,t,o,a,r,s,i,n,l,u],v)=>({id:"G"+String(v+1).padStart(2,"0"),ox:e,oz:t,x:r,z:s,n:o,m:a,w:o*110+15,d:a*110+15,peak:i,style:n,name:l,use:u})),wr=376,$s=417.515,kr=16.5,No=[];function r0(e,t,o,a,r,s=16){for(let i=0;i<=s;i++){let n=(a+(r-a)*i/s)*Math.PI;No.push([e+o*Math.cos(n),t+o*Math.sin(n)])}}No.push([-87.04,$s]);r0(-109,$s-10,10,.5,1);r0(-109,386,10,1,1.5);No.push([kr,wr]);r0(126,387,11,-.5,0);No.push([137,410]);var zr=[],Wa=[443.56,545.44],Dr=e=>{let t=Math.max(0,Math.min(1,(e-447.6)/93.8));return 332+58*t*t*(3-2*t)},Fr=e=>78+16*Math.min(1,Math.max(0,(e-447.6)/93.8));for(let e=0;e<=92;e++){let t=Wa[0]+(Wa[1]-Wa[0])*e/92;zr.push([Dr(t),t,Fr(t)])}var P4=[["远郊","gate",-1280,18,438],["青凪湖","d04Water",-984,-2.1,-154],["青桥","d04Town",-908.8,10.005,320.55],["高校","d04Town",-937.247,26.46,180.679],["秋叶原","akiba",-89,18,445],["美乐蒂","mall",-8.67,21.698,428.24],["星见站","rail",337,18,517],["双塔连廊","link",350.58,83.12,483],["南侧外环 H3","crossing",-596,20.6,691],["大桥西塔","bridge",1618,155,454],["大桥东塔","bridge",1945,155,781],["星环塔","skyline",-226,456,1140],["中枢塔","skyline",742,346,15],["蓝调西塔","skyline",735,98,508],["白塔","skyline",415,297,-80],["海湾","sea",1350,-3.8,635]].map(([e,t,o,a,r])=>({label:e,id:t,world:{x:o,y:a,z:r},local:br(o,a,r)})),jt={x:-73.04,z:411.56,yaw:Math.PI},A4=jt.z-1.486,Ha={x:-74.03,z:420.85,pitch:.131};Ha.yaw=Math.atan2(Ha.x-(jt.x-1.51),Ha.z-jt.z);var Er=-75.366,C4=[[-79.42,409.57-5.58,5.31,5.97],[-79.42,409.57-.12,2.78,.984],[-79.42+1.935,409.57-.052,1.222,.261],[-79.42+2.18,409.57+.265,.61,.53],[-79.42-2.557,409.57+.21,.154,.364],[-79.42-2.97,409.57+.21,.54,.55],[-79.42-2.57,409.57-1.709,.194,3.633],[-79.42+2.57,409.57-1.709,.194,3.633],[-79.42+2.237,409.57-1.54,.532,1.681],[jt.x,jt.z-4.19,3.68,.683],[jt.x+1.138,jt.z-3.772,.102,.11],[-86.35,410.685,1.71,1.77],[-88.11,402.27,.631,18.577],[-84.576,405.919,1.412,2.345],[-87.61,423.21,.35,.36],[-86.44,424.78,1.456,1.447],[-82.736,424.78,1.456,1.447]],B4=Object.freeze({x:136,z:570}),M4=[["南口步行道","枫川町 · 红桥",137,496.7,Math.PI],["枫川町","往右转  →",137,509.94,Math.PI],["枫川町","←  往左转",122.07,508,Math.PI/2],["涩谷","往右转  →",124,506.08,0],["涩谷","←  往左转",138.92,508,-Math.PI/2],["涩谷南口","商店街 · 十字路口",124,518.57,0]],st={edge:7.58,water:1.39,bridge:-24.65,foot:22,store:-13.55,front:11.55,min:-52,max:42,eye:1.72},Po=["枫川町",-10.3,0,-.685],S4=[{id:"bench",name:"枫树长椅",x:Po[1],z:Po[2],yaw:Po[3],pitch:.052,dx:0,dy:66},{id:"bridge",name:"红色石拱桥",x:-9.616,z:st.bridge,yaw:-Math.PI/2,pitch:.001,dx:-48,dy:68},{id:"shop",name:"河畔便利店",x:8.596,z:st.store,yaw:-Math.PI/2,pitch:-.064,dx:-57,dy:-68},{id:"sweets",name:"和菓子铺",x:8.784,z:-5.24,yaw:-Math.PI/2,pitch:-.138,dx:77,dy:-65},{id:"wood",name:"木桥",x:9.171,z:st.foot,yaw:1.379,pitch:-.093,dx:28,dy:-67}],_4=[[10.85,-10.78,.731,2.158],[10.815,-8.41,1.073,.95],[10.962,-5.046,1.37,3.04],[10.91,-1.11,.947,1.19],[10.749,-18.458,.494,.511],[10.918,-22.7,.683,.726],[11.15,4.34,.795,1.046],[10.9,13.434,1.14,1.316],[10.8,-34.7,.71,.91],[-15.98,-19.3,1.55,1.788],[14.102,st.store-1.917,2.28,.789],[14.102,st.store+1.932,2.28,.789],[17.63,st.store,.901,7.6],[16.01,st.store+2.216,.811,2.88],[16.849,st.store+2.111,.49,.49],[13.5,st.store-1.132,.48,.48]],V4=[{code:"01",name:"星见百货",x:320,z:416,y:78,side:1},{code:"02",name:"东口车站",x:402,z:573,y:94,side:-1}].map(e=>({...e,yaw:e.side*Math.PI/2,lx:e.x+29.6*e.side,lz:e.z+13*e.side,bx:e.x+6.8*e.side})),Pr={x:137,z:445,min:58,top:407,bottom:478,doorX:199,doorZ:435},L4=[["中央路口",352.78,444,Math.PI+.93],["灯笼横丁",344,487,Math.PI/2],["星见车站",353.65,539.6,.31],["海滨步道",232.1,447,Math.PI-.46],["涩谷十字路口",123.14,461.62,-.742],["蓝白便利店",199,440.96,0],["站前拉面店",353.19,474.17,Math.PI/2],Po],{PI:Ar,sin:N4,cos:q4,abs:T4}=Math,R4=Ar/2,{x:G4,z:j4}=Pr,{PI:U4,atan:W4,abs:H4,max:I4,min:O4}=Math,wo=Math.PI/2,Cr=["parts","books","retro","crane","capsule","figures","manga","av","pc","camera","coffee","disc"],Br=["cables","manga","console","arcade","capsule","cases","books","speaker","keyboards","lenses","cakes","manga"];function Mr(e,t){let[o,a,r,s,i,n,l]=e,u=n?-1:1,v=Math.min(s-.986,8.41+.264*(t%3)),f=r/2,c=[],p=[],h=(b,k,D,F,E,C,_)=>{let P=Math.abs(Math.sin(D))>.5,z=o+u*b,A=a+u*k;p.push([z,A,(P?E:F)+.072,(P?F:E)+.072]),c.push({x:z,z:A,yaw:D+n*wo,span:F,depth:E,type:C,zone:_,seed:t*7+c.length*3})},y=Cr[l],w=Br[l],x=t===4?"fans":y,d=b=>t===4?b===-1?"fans":"capsule":b<0||l===3?y:w;p.push([o,a-u*(s+v)*.5,r,s-v]);for(let b of[-1,1]){p.push([o+u*b*(f-.141),a-u*v*.5,.293,v+.038]),p.push([o+u*b*(r/4+.533),a,r/2-1.065,.166]);let k=f-1.487;h(b*(k/2+1.213),-1.061,0,k-.095,1.081,d(b),"front");let D=b===-1?y:w;for(let E=0;E<2;E++){let C=(v-2.877)*.5;h(b*(f-.69),-1.866-(E+.5)*C,-b*wo,C-.121,.775,E?D:w,"side")}let F=Math.min(2.334,f-2.673);if(l===3)h(b*(1.448+F*.5),-4.48,0,F,1.126,"crane","island"),r>15&&h(b*7.46,-4.48,0,3.448,1.126,"arcade","island");else if(l===10)h(b*(1.34+F*.5),-4.62,0,F,1.724,"table","island");else if(l===4)h(b*(1.42+F*.5),-4.553,-b*wo,2.388,.875,b===-1?x:y,"island");else{let E=(t%3===1||l===2||l===8)&&r>9.8;h(b*(1.19+F*.5),-4.542,E?-b*wo:0,E?2.579:F,.946,b===-1?x:w,"island")}}let m=Math.max(3,Math.round((r-.73)/3.28)),g=(r-.772)/m;for(let b=0;b<m;b++){let k=b===Math.floor(m/2),D=l===3?"arcade":l===10?k?"coffee":"cakes":l===4?t===4&&b%2?"fans":"capsule":k?"till":b%2?w:x;h((b+.5-m*.5)*g,-v+.49,0,g-.067,.902,D,"back")}return{D:v,items:c,solid:p,core:y,secondary:w}}var Ja={x:2.176,z:422.27,base:7.3,bed:.898,hole:{x:-.471,z:.271},reach:.528,depth:.342},{x:Q4,z:Y4,base:Z4,bed:X4,hole:$4}=Ja,Js=[[],[],[],[]],Sr=[["gift","tag","plush","bag","wrap"],["plush","tag","doll","paper","plush"],["bag","home","mirror","mirror","bag"],["gift","home","tea","coffee","tea"]],_r=[["wrap","bag","hero","tag","plush"],["tag","paper","plush","tag","doll"],["bag","home","bag","fashion","home"],["gift","tea","coffee","menu","gift"]];for(let e=0;e<4;e++){let t=(o,a,r,s,i,n=.935)=>Js[e].push({x:o,z:a,yaw:r,w:s,depth:n,type:i});for(let o=0;o<5;o++)e===2&&o===3||(e===2&&o===2?t(-1.93,414.654,0,6.41,"mirror",1.022):t(-10.412+o*3.39,414.654,0,3.325,Sr[e][o]));t(-12.436,416.917,Math.PI/2,3.346,["plush","tag","bag","tea"][e]);for(let o=0;o<5;o++)t(10.379,415.973+o*3.135,-Math.PI/2,3.057,_r[e][o]);if(t(9.226,414.61,0,1.142,["tag","paper","bag","tea"][e],.782),e>0)for(let o=0;o<2;o++)t(5.774+2.695*o,429.771,Math.PI,2.634,["gift","plush","home","gift"][e],.813)}var Vr=Js.map(e=>e.map(({x:t,z:o,yaw:a,w:r,depth:s})=>Math.abs(Math.sin(a))>.5?[t,o,s+.151,r+.059]:[t,o,r+.059,s+.151]));Vr[1].push([Ja.x,Ja.z-.071,1.483,1.55]);var J4=[[17,-8.42,421.69,Math.PI,"browse",0],[36,-1.64,423.18,.63,"browse",0],[8,6.72,420.655,0,"serve",4.3],[27,-6.36,424.599,-.78,"browse",4.3],[21,-8.49,428.28,2.358,"browse",4.3],[7,9.15,424.63,Math.PI/2,"browse",4.3],[4,-8.42,421.19,Math.PI,"browse",8],[11,6.85,420.643,0,"serve",8],[42,-1.953,417.51,Math.PI,"text",8],[13,6.451,422.674,0,"serve",11.7],[2,-9.207,426.25,Math.PI/2,"dine",11.7],[7,-6.977,426.25,-Math.PI/2,"dine",11.7],[11,-1.266,421.762,-Math.PI/2,"dine",11.7],[33,-3.254,417.656,Math.PI/2,"dine",11.7]],Lr=[[-65,430,11,15,4,0,0],[-54,430,10.6,15,5,0,1],[-43.5,430,10,15,6,0,2,"ruby"],[-33.7,430,9.3,15,4,0,3],[-21.8,430,13.8,15,6,0,4,"azure"],[28,430,12,15,5,0,5],[40,430,11.8,15,4,0,6,"ruby"],[51,430,9.9,15,6,0,7],[-64,460,13,15,5,2,8],[-51,460,12.8,15,4,2,9,"azure"],[-30,460,11,15,6,2,10],[-18,460,12,15,4,2,11],[-6.5,460,10.5,15,5,2,5,"ruby"],[13,460,10.5,15,4,2,4],[34,460,12,15,5,2,7,"azure"],[47,460,13,15,4,2,8],[-68,406,10,14,4,0,10],[-57,406,11,14,4,0,1],[-43,406,9,14,5,0,11],[-24,398,22,10,5,0,3,"game"],[-5,406,10,14,4,0,5],[6,406,11,14,3,0,2],[26,406,10,17,4,0,0],[37,406,11.8,17,3,0,1],[50,406,11.2,17,5,0,6],...[-66,-54,-31,-19,-6,7,19,35,48].map((e,t)=>[e,483,11.5,16,3+t%3,2,[9,8,7,10,6,11,4,5,2][t]])],Nr=[-68,-46,-28,-12,10,30,48],qr=[-62,-38,-18,6,25,43,53],Tr=[-55,-20.82,-4.73,32,51.94],Dt=[];for(let[e,t]of Lr.entries())Dt.push(...Mr(t,e).solid);for(let e of[-1,1]){for(let t of Nr)Dt.push([t,445+13.04*e,1.32,1.32]);for(let t of Tr)Dt.push([t,445+e*10.13,.29,.29]);for(let t of qr)Dt.push([t,445+10.14*e,.27,.27]);for(let[t,o]of[[-67,-47],[-35,-25],[-13,-5],[5,10],[22,36],[44,53]])Dt.push([(t+o)/2,445+e*9.46,o-t,.16]);Dt.push([e<0?Er:-73.33,445+e*14.22,.82,.715]),Dt.push([3.25+e*3.57,467.5,1.18,15]),Dt.push([-24+e*9.3,403,1.54,1.54])}var{abs:K4,sin:e5,cos:t5,min:o5,max:a5,hypot:s5}=Math,{abs:r5,sin:i5,cos:n5,hypot:c5,min:l5,max:u5,PI:f5}=Math,Ks=`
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
`,Rr=`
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
`,Gr=`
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
`,jr=`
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
`,Ur=`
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
`,Wr=`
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
`,qo=`
uniform vec3 sunDir;
uniform sampler2D noiseMap,heights;
uniform float uTime,night,afternoon,stationView;
`+Gr+`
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
`,Ka=qo+`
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
}`,p5=Ks+Rr+qo+`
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
`+jr+Ur+Wr+`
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
}`,v5=qo+`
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
}`,m5=qo+`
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
}`,Hr=Ka.slice(0,Ka.indexOf("varying vec3 ray;")),Ir=`
 vec3 layerAir(vec3 v){
   float heat=pow(max(0.,dot(v,sunDir)),12.);
   vec3 day=mix(vec3(.716,.805,.878),vec3(.865,.866,.812),heat);
   vec3 eve=mix(vec3(.631,.474,.546),vec3(.922,.59,.396),heat);
   return mix(mix(day,eve,afternoon),vec3(.074,.122,.212),night);
 }`,h5=Ka.replace("varying vec3 ray;",Ir+" varying vec3 ray;").replace("gl_FragColor=vec4(c,1.);","c=mix(c,layerAir(D),(1.-smoothstep(-.043,.023,D.y))*smoothstep(330.,782.,cameraPosition.y));gl_FragColor=vec4(c,1.);").replace(/float dusk=.+;/,"float dusk=afternoon;").replace("c=mix(c,mix(vec3(.99,.568,.299),vec3(.331,.337,.538),smoothstep(.12,.88,D.y))+.18*cloud*low,.78*dusk);",`
    float warm=pow(max(0.,dot(D,sunDir)),65.);
    vec3 ember=mix(vec3(.816,.423,.381),vec3(.998,.669,.404),warm);
    float ridges=mix(.331,.098,smoothstep(130.,404.,cameraPosition.y));
    vec3 celeste=mix(ember,vec3(.219,.245,.496),smoothstep(.0,ridges,D.y));
    float feather=fb(vec2(D.x*15.7,D.y*81.)+vec2(19.82,.003*uTime));
    float sheet=smoothstep(.481,.727,feather+noise(D.xy*154.)*.129-.047);
    celeste=mix(celeste,vec3(.92,.515,.434),sheet*.71);
    celeste+=vec3(.203,.091,.054)*smoothstep(.53,.678,feather)*(1.-smoothstep(.678,.711,feather));
    float cloudEdge=pow(max(0.,1.-abs(density-.528)*8.),3.);
    c=mix(c,mix(celeste,cloud*vec3(.99,.759,.646),low*.71)*(.945+.075*cloudEdge),.972*dusk);
    float sun=max(0.,dot(D,sunDir));
    c+=dusk*vec3(1.,.72,.381)*(.094*pow(sun,177.)+.196*pow(sun,603.)+.452*pow(sun,4484.)+1.12*smoothstep(.999981,.999988,sun));
    c+=dusk*vec3(.15,.086,.077)*cloudEdge*warm*smoothstep(.024,.126,D.y);
  `),Et=Hr+`
 uniform mat4 localPV,passInv;
 uniform vec4 passHub;
 vec3 passLocal(vec3 pt){return (passInv*vec4(pt,1.)).xyz;}
 uniform sampler2D localShadow;
 uniform float shadowTexel,sunShade,tail,wide;
 uniform vec4 carSpot;
 uniform vec3 carDir,focal,roadUV;
 uniform mat4 actorPV;
 uniform sampler2D actorMap;
 uniform float actorLit;
 float movingShade(vec3 P,vec3 N){
   if(actorLit<.5)return 1.;
   vec3 q=(actorPV*vec4(P+N*.016,1.)).xyz*.5+.5;
   vec2 e=abs(q.xy-.5);
   if(max(e.x,e.y)>.499||q.z>1.||q.z<0.)return 1.;
   float z=q.z-.000258;
   vec2 d=vec2(.715,.399)/768.;
   float value=step(z,texture2D(actorMap,q.xy+d).r)+step(z,texture2D(actorMap,q.xy-d).r);
   value+=step(z,texture2D(actorMap,q.xy+vec2(-d.y,d.x)).r)+step(z,texture2D(actorMap,q.xy+vec2(d.y,-d.x)).r);
   return value*.25;
 }
 float staticShade(vec3 P,vec3 N){
   vec4 sc=localPV*vec4(P+N*.038,1.);
   vec3 q=sc.xyz/sc.w*.5+.5;
   float span=max(abs(q.x-.5),abs(q.y-.5));
   if(span>.499||night>.997||q.z>1.||q.z<0.)return 1.;
   vec2 d=vec2(.63,.291)*shadowTexel;
   float z=q.z-.00031-.00024*(1.-abs(dot(N,sunDir)));
   float s=step(z,texture2D(localShadow,q.xy+d).r)+step(z,texture2D(localShadow,q.xy-d).r);
   s+=step(z,texture2D(localShadow,q.xy+vec2(d.y,-d.x)).r)+step(z,texture2D(localShadow,q.xy+vec2(-d.y,d.x)).r);
   return mix(s*.25,1.,smoothstep(.405,.496,span));
 }
 float shadowPass(vec3 P,vec3 N){
   return min(staticShade(P,N),movingShade(P,N));
 }
 vec3 lamplight(vec3 worldP){
    vec3 P=passLocal(worldP);
    if(night+afternoon<.006)return vec3(0.);
    float lit=.0;
    if(P.z> -148.&&P.z<19.&&abs(P.x)<20.){
      float reach=clamp(floor(-P.z/34.+.5),0.,4.);
      vec3 L=vec3(4.71,5.61,-reach*34.);
      vec3 a=P-L;
      lit=(1.-smoothstep(1.,10.8,length(a.xz)))*exp(-.0171*dot(a,a))*(1.-smoothstep(4.,6.,P.y));
    }else if(abs(P.y-passHub.y)<32.&&distance(P.xz,passHub.xz)<105.){
      vec2 v=P.xz-passHub.xz;
      vec2 e=vec2(cos(passHub.w),sin(passHub.w));
      vec2 uv=vec2(dot(v,vec2(e.y,-e.x)),dot(v,e));
      vec2 a=uv-vec2(0.,20.04);
      float alt=P.y-passHub.y;
      float k=min(abs(a.x+35.),min(abs(a.x-24.),abs(a.x-39.)));
      float d=length(vec3(k,alt-1.173,a.y));
      lit=.67*exp(-.165*d*d)+.136*exp(-.028*d*d);
      float s=uv.x;
      float nearPost=min(min(abs(s+36.),abs(s+30.)),min(abs(s+18.),abs(s-18.)));
      float podium=length(vec3(nearPost,alt-1.183,uv.y-20.95));
      float endPost=min(min(abs(s-27.),abs(s-36.)),min(abs(s-45.),abs(s-54.)));
      podium=min(podium,length(vec3(endPost,alt-1.183,uv.y-20.95)));
      lit+=1.74*exp(-.452*podium*podium)+.382*exp(-.083*podium*podium);
      lit*=1.28+.46*afternoon;
      float j=length(vec3(uv.x-47.,alt-2.778,uv.y+17.));
      lit+=.76*exp(-.039*j*j);
    }
    return vec3(.746,.549,.336)*lit*(.327*afternoon+night);
 }
 vec3 headlight(vec3 P){
   vec3 v=P-carSpot.xyz;
   float f=dot(v,carDir),d=length(v);
   if(d>89.||(tail+carSpot.w<.002))return lamplight(P);
   float right=abs(dot(v.xz,vec2(-carDir.z,carDir.x)));
   float across=max(.001,.665+max(0.,f)*.193);
   float path=(right-.516-f*.042)/across;
   float vert=(v.y-carDir.y*f-.77+.036*f)/(.47+abs(f)*.086);
   float span=exp(-1.04*path*path-.76*vert*vert);
   float a=smoothstep(1.75,3.75,f)*(1.-smoothstep(12.,86.,d))*carSpot.w;
   float stop=exp(-pow(max(.01,right-.46),2.)*1.7-abs(f+2.3)*1.11-abs(v.y)*1.69)*tail;
   return (vec3(.835,.792,.662)*span*a+vec3(.59,.053,.023)*stop)*(.156+.69*night)+lamplight(P);
 }
 vec3 aerial(vec3 c,vec3 P){
    vec3 V=P-cameraPosition;
    float d=max(.0001,length(V));
    vec3 D=V/d;
    float s=pow(max(0.,dot(D,sunDir)),5.);
    vec3 day=mix(vec3(.57,.714,.836),vec3(.924,.815,.648),s*.92);
    vec3 dusk=mix(vec3(.641,.636,.714),vec3(1.,.788,.594),s*.84);
    vec3 sky=mix(mix(day,dusk,afternoon),vec3(.064,.115,.231),night);
    float elevation=passLocal(cameraPosition).y;
    float falloff=mix(.00049,.000081,smoothstep(65.,393.,elevation));
    float haze=smoothstep(passHub.y-102.,passHub.y,elevation);
    float mist=smoothstep(41.,538.,d)*(1.-smoothstep(855.,3251.,d));
    float fog=(1.-exp(-max(0.,d-13.)*falloff*(1.+night*.64)));
    fog=mix(fog,.41,haze*mist*(.216+.105*afternoon));
    float valley=smoothstep(330.,3700.,d)*(1.-smoothstep(0.,.24,D.y));
    fog=mix(fog,.44,min(.27,valley*(.11+.078*afternoon)));
    sky=mix(sky,mix(mix(vec3(.423,.537,.618),vec3(.526,.379,.432),afternoon),vec3(.049,.103,.186),night),haze*.765);
    c+=vec3(.043,.026,.021)*s*afternoon*exp(-d*.0028);
    return mix(c,sky,clamp(fog,0.,.964));
 }
 vec3 shadeAt(vec3 P,vec3 N,float ao,float key){
    float up=.52+.48*N.y;
    vec3 indirect=mix(vec3(.49,.574,.704),vec3(.56,.501,.573),afternoon)*(.74+.38*up);
    vec3 sunlight=mix(vec3(.975,.894,.722),vec3(1.23,.682,.345),afternoon);
    vec3 day=indirect*ao+sunlight*max(.0,dot(N,sunDir))*key*.77;
    vec3 moon=vec3(.143,.221,.396)*(.61+.56*up)*ao;
    return mix(day,moon,night)+headlight(P);
 }
`,To=Et+`
 varying vec3 P,N,tint;
 varying vec2 st;
 vec3 face(){vec3 n=normalize(N);return gl_FrontFacing?n:-n;}
 vec3 metalTone(vec3 col,vec3 n,float shine){
    vec3 V=normalize(cameraPosition-P),R=reflect(-V,n);
    float soft=.6+.4*sat(n.y);
    float sunlit=shadowPass(P,n);
    vec3 raw=col*shadeAt(P,n,.94,sunlit);
    raw+=mix(vec3(.087,.135,.177),vec3(.039,.054,.093),night)*shine*(.36+.64*sat(.35+R.y));
    raw+=vec3(.61,.51,.43)*pow(sat(dot(R,sunDir)),53.)*sunlit*(1.-night)*shine;
    return raw;
 }
`,d5=To+`void main(){
  vec3 n=face(),c=pow(max(tint,vec3(.0001)),vec3(1./2.2));
  float bright=smoothstep(.61,.93,c.g);
  float metal=1.-smoothstep(.013,.186,abs(c.b-c.r)+abs(c.b-c.g));
  vec3 v=metalTone(c,n,metal*.83);
  v+=bright*vec3(.081,.098,.145)*night;
  gl_FragColor=vec4(aerial(v,P),1.);
}`,x5=To+`
 uniform sampler2D grassGround,forestGround,rockFace;
 void main(){
   vec3 n=normalize(N);if(n.y<0.)n=-n;
   float d=length(cameraPosition-P);
   vec2 q=passLocal(P).xz;
   float stand=tint.r,openSlope=tint.g,talus=tint.b;
   float low=fb(q*.047+.021*P.y),med=fb(q*.282),bits=noise(q*2.3);
   float variation=.51*low+.34*med+.15*bits;
   float terrace=smoothstep(.39,.68,low*.7+openSlope*.48);
   vec3 c=mix(vec3(.154,.269,.218),vec3(.399,.495,.292),terrace);
   c=mix(c,vec3(.472,.442,.318),talus*.42);
   float crag=smoothstep(.12,.523,1.-n.y+.28*talus+.271*(med-.52));
   c=mix(c,vec3(.35,.341,.295),crag);
   c*=.57+.956*variation;
   if(d<774.){
     vec2 uv=q*.236;
     vec2 jiggle=.047*vec2(med,low);
     vec3 litter=texture2D(forestGround,uv+jiggle).rgb;
     vec3 grass=texture2D(grassGround,uv*.92+jiggle).rgb;
     float m=smoothstep(.32,.623,.36*stand+.47*med+.31*low);
     vec3 soil=mix(grass*vec3(.91,1.105,.80),litter*vec3(.84,.92,.83),m);
     vec2 cliffCoord=vec2(n.x*n.x>n.z*n.z?q.y:q.x,P.y+.164*(q.y+q.x))*.161;
     vec3 rock=texture2D(rockFace,cliffCoord+jiggle).rgb;
     soil=mix(soil,rock*vec3(.856,.876,.861),crag);
     soil*=.72+.69*(variation-.26);
     c=mix(c,soil,1.-smoothstep(85.,774.,d));
   }
   float ao=(.76+.28*openSlope)*(.95-.129*stand);
   vec3 lit=c*shadeAt(P,n,ao,shadowPass(P,n));
   if(d>128.){
     float distanceNoise=fb(q*.0068);
     lit*=.72+.592*distanceNoise;
     lit*=1.-.193*smoothstep(456.,1222.,d)*smoothstep(passHub.y-89.,passHub.y,passLocal(cameraPosition).y);
     lit=mix(lit,vec3(.144,.237,.276)*(.78+med*.519)*(1.-.717*night),smoothstep(382.,3622.,d)*.499);
   }
   gl_FragColor=vec4(aerial(lit,P),1.);
 }`,g5=To+`
 uniform sampler2D streetMirror;
 uniform mat4 puddlePV;
 uniform float streetWet;
 void main(){
   vec3 n=normalize(N);if(n.y<0.)n=-n;
   vec3 D=normalize(P-cameraPosition),R=reflect(D,n);
   float key=shadowPass(P,n),dist=length(cameraPosition-P);
   vec2 u=passLocal(P).xz;
   float det=noise(u*17.)*.48+noise(u*2.74)*.52;
   float dirt=fb(u*.66);
   float grit=noise(u*89.)*.55+noise(u*38.)*.45;
   float wet=smoothstep(.28,.76,dirt+det*.113);
   float off=abs(st.x);
   float track=min(abs(off-1.28),abs(off-2.69));
   float rubber=1.-smoothstep(.1,.49,track+.11*noise(u*4.1));
   float pits=smoothstep(.615,.858,grit);
   float shine=(.18+.57*wet+.27*night)*(1.-.67*abs(dot(n,D)));
   shine*=.72+.24*wet+.18*rubber;
   vec3 light=shadeAt(P,n,.98,key);
   vec3 base=mix(vec3(.178,.199,.258),vec3(.126,.152,.221),wet*.83);
   float tab=abs(fract((st.y+st.x*.25)*.021)-.5);
   float sealPatch=(1.-smoothstep(.025,.027,tab))*smoothstep(.25,.27,off);
   base*=.89+.148*noise(u*.061)-.106*sealPatch;
   vec3 c=base*(.72+.38*det+.21*dirt)*light;
   c*=.86+.262*grit-.094*rubber;
   c+=vec3(.037,.041,.046)*pits*(.59+.41*key);
   c+=vec3(.022,.036,.061)*night;
   if(streetWet>.001&&dist<137.){
      vec4 sp=puddlePV*vec4(P,1.);
      vec2 uv=sp.xy/sp.w*.5+.5;vec2 baseUV=uv;
      uv+=vec2(noise(u*vec2(22.,49.))-.5,det-.5)*vec2(.011,.052)*(.43+.9*(1.-wet));
      vec2 delta=vec2(.0021,.013)*(1.25-.67*wet);
      vec3 glow=texture2D(streetMirror,uv).rgb*.37;
      glow+=(texture2D(streetMirror,uv+delta).rgb+texture2D(streetMirror,uv-delta).rgb)*.22;
      glow+=(texture2D(streetMirror,uv+2.6*delta).rgb+texture2D(streetMirror,uv-2.6*delta).rgb)*.095;
      shine*=smoothstep(.0,.016,min(min(baseUV.x,baseUV.y),1.-max(baseUV.x,baseUV.y)));
      shine*=streetWet*(1.-smoothstep(48.,105.,dist))*(.42+.25*wet);
      c=mix(c,glow,shine*(.205+.264*night));
      c+=glow*glow*shine*(.105+.329*night);
   }
   float roadSun=pow(sat(dot(R,sunDir)),91.)*key*(1.-night);
   c+=vec3(1.,.72,.439)*roadSun*(.22+.51*wet);
   c+=headlight(P)*(.19+.12*det);
   float w=clamp(fwidth(st.x)*.54,.007,.099);
   float side=1.-smoothstep(.064-w,.064+w,abs(off-3.787));
   float yellow=1.-smoothstep(.066-w,.066+w,off);
   if(st.y>7420.||(st.y>47.&&st.y<111.&&st.x<0.))side*=step(.36,fract(st.y*.23));
   if(st.y>7508.)yellow*=step(.62,fract(st.y*.135));
   vec3 stripe=mix(vec3(.913,.94,.984),vec3(1.,.695,.159),yellow);
   float coverage=max(side,yellow)*(.974-.191*pow(grit,4.));
   vec3 paintLit=mix(vec3(.71,.789,.878),vec3(1.02,.988,.923),key);
   paintLit=mix(paintLit,vec3(.323,.402,.54),night)+headlight(P)*1.37;
   c=mix(c,stripe*paintLit*(.854+.273*grit),coverage);
   gl_FragColor=vec4(aerial(c,P),1.);
 }`,y5=To+Ks+`
  void main(){
    vec3 n=face(),v=normalize(cameraPosition-P);
    vec2 u=vec2(st.y*4.,st.x*4.);
    float slope=step(.5,tint.g);
    vec2 v2=mix(mat2(.707,.707,-.707,.707)*u,u,slope);
    vec2 cells=v2*mix(vec2(1.37),vec2(.991,1.92),slope);
    cells.x+=.5*mod(floor(cells.y),2.)*slope;
    vec2 f=fract(cells);
    vec2 gap=min(f,1.-f);
    float edge=min(gap.x,gap.y);
    float grout=1.-smoothstep(.009,.025,edge+noise(u*28.)*.004);
    float tile=h21(floor(cells));
    float pore=1.-smoothstep(.014,.039,length((f-.5)*vec2(1.,.75)));
    float blotch=fb(P.xz*.77+P.y*.31);
    float damp=.69*fb(u*vec2(1.17,.275))+.31*noise(u*vec2(7.,.209));
    vec3 base=mix(vec3(.361,.376,.383),vec3(.54,.532,.488),tile);
    base*=.78+.268*blotch+.088*noise(u*6.43);
    base*=1.-.49*grout-.53*pore*slope;
    float moss=smoothstep(.46,.74,damp+.25*exp(-min(u.y,4.-u.y)*2.3));
    base=mix(base,vec3(.211,.271,.138),moss*.48);
    base=mineral(base,u*.347,n,sunDir,v,.083);
    base+=vec3(.057)*smoothstep(.97,.999,f.y);
    vec3 col=base*shadeAt(P,n,.844,shadowPass(P,n));
    gl_FragColor=vec4(aerial(col,P),1.);
  }`,{sin:b5,cos:w5,abs:k5,floor:z5,hypot:D5,max:F5,min:E5}=Math,P5=Et+`
 varying vec3 P;
 uniform sampler2D lakeMirror;
 uniform mat4 lakePV;
 uniform float lakeWet;
 void main(){
   vec3 D=normalize(P-cameraPosition);
   vec2 p=P.xz;
   float t=uTime*.42;
   float a=fb(p*vec2(.358,3.21)+t*.38)-.5;
   float b=noise(p*vec2(.97,10.8)+.5*t)-.5;
   float c=noise(p*.061+t*.09);
   vec3 N=normalize(vec3(.047*a,1.,.083*a+.029*b));
   vec3 R=reflect(D,N);
   vec3 top=mix(vec3(.317,.532,.621),vec3(.762,.549,.415),afternoon);
   vec3 bed=mix(vec3(.041,.181,.213),vec3(.079,.292,.299),c);
   bed*=1.-night*.71;
   vec4 q=lakePV*vec4(P,1.);
   vec2 xy=q.xy/q.w*.5+.5;
   vec2 jig=vec2(b*.004,a*.036+b*.009);
   float inside=smoothstep(.004,.039,min(min(xy.x,xy.y),min(1.-xy.x,1.-xy.y)))*lakeWet;
   vec3 reflection=mix(top*(1.-night*.78),texture2D(lakeMirror,xy+jig).rgb,inside);
   float fresnel=pow(clamp(1.+D.y,0.,1.),3.);
   vec3 raw=mix(bed,reflection,.216+.612*fresnel);
   raw+=mix(vec3(1.,.81,.55),vec3(.62,.78,1.),night)*pow(max(0.,dot(R,sunDir)),754.)*(.93-.68*night);
   gl_FragColor=vec4(aerial(raw,P),1.);
 }`,{sin:A5,cos:C5,abs:B5,max:M5,min:S5,floor:_5,exp:V5}=Math,Or=[[242,310,-1,1.38,1,0,.12],[616,868,-1,3.4,0,1,.05],[951,1056,1,2.06,1,0,.47],[1188,1422,1,3.83,2,1,.56],[1562,1632,-1,1.41,0,0,.32],[1838,1982,-1,3.29,0,0,.24],[2020,2114,-1,3.82,2,1,.35],[2118,2290,1,4.13,0,1,.67],[2350,2432,1,2.83,1,0,.26],[2434,2592,-1,3.92,0,1,.66],[2738,2918,1,3.54,0,0,.25],[3014,3140,-1,4.32,2,1,.5],[3248,3422,1,3.37,0,1,.23],[3518,3584,-1,2.58,1,0,.5],[3608,3690,1,3.62,2,0,.36],[3713,3867,1,3.44,0,1,.5],[3894,3982,-1,3.48,1,0,.52],[4002,4144,-1,4.66,2,1,.72],[4168,4242,1,3.63,0,0,.23],[4282,4418,1,2.43,1,0,.36],[4438,4550,-1,3.9,0,1,.66],[4584,4668,-1,1.58,0,0,.39],[4718,4832,1,3.55,2,1,.31],[4894,4960,1,1.86,1,0,.25],[5048,5130,-1,3.17,0,0,.45],[5368,5552,1,3.68,2,1,.59],[5768,5962,-1,3.54,0,1,.71],[6188,6360,1,3.73,2,0,.48],[6380,6516,-1,3.71,0,1,.57],[6722,6894,-1,4.12,2,1,.39],[7004,7100,-1,2.77,0,0,.48],[7162,7252,1,1.65,1,0,.46]].map(([e,t,o,a,r,s,i],n)=>({a:e,b:t,side:o,H:a,type:r,net:s,rise:i,i:n})),Qr=new Array(7554);for(let e of Or)for(let t=e.a;t<=e.b;t++)Qr[t]=e;var Yr=[[265,362,1,.61],[390,521,0,.91],[548,614,-1,.65],[752,877,1,.56],[1311,1379,-1,.63],[1482,1580,1,.57],[1760,1853,1,.4],[2542,2670,-1,.78],[3324,3457,-1,.76],[3695,3854,-1,.91],[4044,4096,1,.38],[4286,4411,-1,.72],[4564,4734,1,.89],[4824,4973,-1,.59],[5104,5194,1,.68],[5262,5405,-1,.59],[5473,5664,-1,.94],[6032,6184,-1,.76],[6690,6857,1,.91],[6965,7011,1,.61],[7170,7261,-1,.83],[7330,7412,1,.92],[7417,7553,0,1]],Zr=Array.from({length:7554},()=>null);for(let e of Yr)for(let t=e[0];t<=e[1];t++)Zr[t]=e;var{sin:L5,cos:N5,abs:q5,floor:T5,hypot:R5,max:G5,min:j5}=Math,{abs:U5,sin:W5,cos:H5,min:I5,max:O5,floor:Q5}=Math,e3=(e=0,t=0,o=0)=>new We(e,t,o),Y5=e3(0,1,0),Z5=e3(1),{sin:X5,cos:$5,hypot:J5,max:K5,min:Xr,PI:el,abs:tl,sqrt:ol,floor:al,pow:sl,ceil:rl,atan2:il}=Math,nl=Math.PI*2,$r=Et.slice(Et.indexOf("uniform mat4 localPV"),Et.indexOf("float staticShade"))+Et.slice(Et.indexOf("vec3 lamplight"),Et.indexOf("vec3 aerial")),cl=`
varying vec3 wp,wn,base;
varying vec2 tex;
varying float tag;
uniform sampler2D noiseMap,shade,contact;
uniform mat4 farPV,nearPV;
uniform vec3 sunDir;
uniform float afternoon,night,shadowStep,closeStep,hiDetail;
#ifdef TREE_BAND
 varying vec2 transfer;
#endif
${$r}
float sat(float v){return clamp(v,0.,1.);}
float nse(vec2 p){return texture2D(noiseMap,p/256.).r;}
float fbm(vec2 p){return .53*nse(p)+.27*nse(p*2.21+24.)+.14*nse(p*5.7+9.)+.06*nse(p*10.5);}
vec3 normalFace(){vec3 n=normalize(wn);return gl_FrontFacing?n:-n;}
vec3 Nmap(sampler2D m,vec2 uv,vec3 n,float strength){
 vec3 p=dFdx(wp),q=dFdy(wp);vec2 a=dFdx(uv),b=dFdy(uv);
 vec3 px=cross(q,n),py=cross(n,p);
 vec3 tx=px*a.x+py*b.x,ty=px*a.y+py*b.y;
 vec3 f=texture2D(m,uv).rgb*2.-1.;
 float s=strength*inversesqrt(max(1.e-12,max(dot(tx,tx),dot(ty,ty))));
 return normalize(n+tx*f.x*s+ty*f.y*s);
}
float tap(sampler2D m,vec3 t,vec2 offset){
 return step(t.z,texture2D(m,t.xy+offset).x);
}
float shadePCF(sampler2D m,vec3 uvz,float pitch,float scale){
 vec2 a=vec2(.658,.299)*pitch*scale;
 vec2 b=vec2(-a.y,a.x);
 float v=tap(m,uvz,a)+tap(m,uvz,-a)+tap(m,uvz,b)+tap(m,uvz,-b);
 a*=1.16;b*=1.16;
 v+=tap(m,uvz,a+b)+tap(m,uvz,a-b)+tap(m,uvz,-a+b)+tap(m,uvz,-a-b);
 return v*.125;
}
float surfaceShadow(vec3 n,vec4 offset){
 if(night>.5)return .37;
 float slope=1.-abs(dot(n,sunDir));
 vec3 u=(farPV*vec4(wp+n*(offset.x+offset.y*slope),1.)).xyz*.5+.5;
 float edge=max(abs(u.x-.5),abs(u.y-.5));
 if(edge>.5||u.z>1.||u.z<0.)return .818;
 u.z-=.000026+.000054*slope;
 float m=shadePCF(shade,u,shadowStep,1.03);
 vec3 q=(nearPV*vec4(wp+n*(offset.z+offset.w*slope),1.)).xyz*.5+.5;
 float nearEdge=max(abs(q.x-.5),abs(q.y-.5));
 if(hiDetail>.5&&nearEdge<.5&&q.z<1.&&q.z>0.){
    q.z-=.000011+.000023*slope;
    float local=shadePCF(contact,q,closeStep,1.19);
    m=mix(local,m,smoothstep(.416,.49,nearEdge));
 }
 return min(mix(m,.851,smoothstep(.434,.5,edge)),movingShade(wp,n));
}
float occ(vec3 n){return surfaceShadow(n,vec4(.018,.014,.005,.004));}
vec3 sunColor(){return mix(vec3(1.03,.944,.768),vec3(1.43,.821,.347),afternoon);}
vec3 fillColor(vec3 n){
 float h=sat(n.y*.47+.53);
 vec3 under=mix(vec3(.318,.301,.273),vec3(.328,.237,.207),afternoon);
 return mix(under,mix(vec3(.629,.691,.802),vec3(.534,.548,.666),afternoon),h);
}
vec3 light(vec3 a,vec3 n,float ao,float key){
 float nl=sat(dot(n,sunDir));
 return a*(fillColor(n)*ao+sunColor()*key*sqrt(nl)*(.592+.319*afternoon));
}
vec3 fog(vec3 c){
 vec3 v=wp-cameraPosition;
 float d=length(v);
 float lobe=pow(max(dot(v/max(.0001,d),sunDir),0.),6.);
 float haze=1.-exp(-max(0.,d-3.)*mix(.00288,.00433,afternoon));
 haze*=.57+.32*smoothstep(18.,148.,d);
 vec3 sky=mix(mix(vec3(.527,.683,.792),vec3(.898,.862,.75),lobe),mix(vec3(.391,.403,.538),vec3(.816,.518,.398),lobe),afternoon);
 float mountain=smoothstep(121.,343.,d);
 float farRidge=smoothstep(252.,1833.,d);
 haze=mix(haze,.291+.311*farRidge+.176*smoothstep(1847.,4580.,d),mountain);
 // When looking down at the valley floor, keep the mountain foreground as
 // clear as the adjoining western part of the town, even over long sight lines.
 float valley=smoothstep(650.,899.,cameraPosition.y)*smoothstep(.237,.61,-v.y/max(d,.01))*(1.-smoothstep(111.,566.,wp.y));
 haze*=1.-.819*valley;
 vec3 cool=mix(vec3(.486,.644,.779),vec3(.443,.363,.538),afternoon);
 sky=mix(sky,cool,farRidge*(.78-.57*lobe));
 float scatter=pow(lobe,3.)*afternoon;
 c+=vec3(.125,.064,.023)*scatter*(.12+.88*smoothstep(3.,72.,d));
 if(night>.5){
   vec3 moon=c*vec3(.198,.276,.432)+vec3(.003,.008,.015);
   return mix(moon,vec3(.054,.094,.169),1.-exp(-max(0.,d-9.)*.0035));
 }
 return mix(c,sky,clamp(haze,0.,.92));
}
void outColor(vec3 c){
 #ifdef TREE_BAND
   float mask=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
   if(mask>=transfer.x||mask<transfer.y)discard;
 #endif
 vec3 color=fog(c);
 if(night+afternoon+tail+carSpot.w>.01){
    vec3 beam=headlight(wp);
    float gain=1.;
    #ifdef AS_ROAD
      gain=1.44;
    #endif
    #ifdef AS_METAL
      gain=tag>1.3?3.8:.87;
    #endif
    #ifdef AS_SIGN
      gain=2.5;
    #endif
    color+=gain*beam*(.205+1.34*max(vec3(0.),c));
 }
 gl_FragColor=vec4(color,1.);
}
`,t1=[[-.005,.421],[.006,.451],[.016,.469],[.079,.505],[.079,.551],[.011,.601],[.004,.618],[.011,.635],[.079,.692],[.079,.741],[.012,.782],[-.003,.818]],t3=[t1[0]];for(let e=1;e<t1.length-1;e++){let t=t1[e-1],o=t1[e],a=t1[e+1],r=s=>Xr(.292,.0087/Math.hypot(s[0]-o[0],s[1]-o[1]));for(let s of[0,.5,1]){let i=r(t)*(1-s)**2,n=r(a)*s*s;t3.push([0,1].map(l=>o[l]+i*(t[l]-o[l])+n*(a[l]-o[l])))}}t3.push(t1.at(-1));var{hypot:ll}=Math,ul={version:3,seam:"D12-West-01",x:-1280,y:18,z:438,yaw:Math.PI/2,length:7552},Ke=-79.42,et=409.57,Ut={x:-73.04,z:411.56,yaw:Math.PI},fl=Ut.z-1.486,Ia={x:-74.03,z:420.85,pitch:.131};Ia.yaw=Math.atan2(Ia.x-(Ut.x-1.51),Ia.z-Ut.z);var Jr=-75.366,pl=[[Ke,et-5.58,5.31,5.97],[Ke,et-.12,2.78,.984],[Ke+1.935,et-.052,1.222,.261],[Ke+2.18,et+.265,.61,.53],[Ke-2.557,et+.21,.154,.364],[Ke-2.97,et+.21,.54,.55],[Ke-2.57,et-1.709,.194,3.633],[Ke+2.57,et-1.709,.194,3.633],[Ke+2.237,et-1.54,.532,1.681],[Ut.x,Ut.z-4.19,3.68,.683],[Ut.x+1.138,Ut.z-3.772,.102,.11],[-86.35,410.685,1.71,1.77],[-88.11,402.27,.631,18.577],[-84.576,405.919,1.412,2.345],[-87.61,423.21,.35,.36],[-86.44,424.78,1.456,1.447],[-82.736,424.78,1.456,1.447]],ko=Math.PI/2,Kr=["parts","books","retro","crane","capsule","figures","manga","av","pc","camera","coffee","disc"],ei=["cables","manga","console","arcade","capsule","cases","books","speaker","keyboards","lenses","cakes","manga"];function ti(e,t){let[o,a,r,s,i,n,l]=e,u=n?-1:1,v=Math.min(s-.986,8.41+.264*(t%3)),f=r/2,c=[],p=[],h=(b,k,D,F,E,C,_)=>{let P=Math.abs(Math.sin(D))>.5,z=o+u*b,A=a+u*k;p.push([z,A,(P?E:F)+.072,(P?F:E)+.072]),c.push({x:z,z:A,yaw:D+n*ko,span:F,depth:E,type:C,zone:_,seed:t*7+c.length*3})},y=Kr[l],w=ei[l],x=t===4?"fans":y,d=b=>t===4?b===-1?"fans":"capsule":b<0||l===3?y:w;p.push([o,a-u*(s+v)*.5,r,s-v]);for(let b of[-1,1]){p.push([o+u*b*(f-.141),a-u*v*.5,.293,v+.038]),p.push([o+u*b*(r/4+.533),a,r/2-1.065,.166]);let k=f-1.487;h(b*(k/2+1.213),-1.061,0,k-.095,1.081,d(b),"front");let D=b===-1?y:w;for(let E=0;E<2;E++){let C=(v-2.877)*.5;h(b*(f-.69),-1.866-(E+.5)*C,-b*ko,C-.121,.775,E?D:w,"side")}let F=Math.min(2.334,f-2.673);if(l===3)h(b*(1.448+F*.5),-4.48,0,F,1.126,"crane","island"),r>15&&h(b*7.46,-4.48,0,3.448,1.126,"arcade","island");else if(l===10)h(b*(1.34+F*.5),-4.62,0,F,1.724,"table","island");else if(l===4)h(b*(1.42+F*.5),-4.553,-b*ko,2.388,.875,b===-1?x:y,"island");else{let E=(t%3===1||l===2||l===8)&&r>9.8;h(b*(1.19+F*.5),-4.542,E?-b*ko:0,E?2.579:F,.946,b===-1?x:w,"island")}}let m=Math.max(3,Math.round((r-.73)/3.28)),g=(r-.772)/m;for(let b=0;b<m;b++){let k=b===Math.floor(m/2),D=l===3?"arcade":l===10?k?"coffee":"cakes":l===4?t===4&&b%2?"fans":"capsule":k?"till":b%2?w:x;h((b+.5-m*.5)*g,-v+.49,0,g-.067,.902,D,"back")}return{D:v,items:c,solid:p,core:y,secondary:w}}var e0={x:2.176,z:422.27,base:7.3,bed:.898,hole:{x:-.471,z:.271},reach:.528,depth:.342},{x:vl,z:ml,base:hl,bed:dl,hole:xl}=e0,o3=[[],[],[],[]],oi=[["gift","tag","plush","bag","wrap"],["plush","tag","doll","paper","plush"],["bag","home","mirror","mirror","bag"],["gift","home","tea","coffee","tea"]],ai=[["wrap","bag","hero","tag","plush"],["tag","paper","plush","tag","doll"],["bag","home","bag","fashion","home"],["gift","tea","coffee","menu","gift"]];for(let e=0;e<4;e++){let t=(o,a,r,s,i,n=.935)=>o3[e].push({x:o,z:a,yaw:r,w:s,depth:n,type:i});for(let o=0;o<5;o++)e===2&&o===3||(e===2&&o===2?t(-1.93,414.654,0,6.41,"mirror",1.022):t(-10.412+o*3.39,414.654,0,3.325,oi[e][o]));t(-12.436,416.917,Math.PI/2,3.346,["plush","tag","bag","tea"][e]);for(let o=0;o<5;o++)t(10.379,415.973+o*3.135,-Math.PI/2,3.057,ai[e][o]);if(t(9.226,414.61,0,1.142,["tag","paper","bag","tea"][e],.782),e>0)for(let o=0;o<2;o++)t(5.774+2.695*o,429.771,Math.PI,2.634,["gift","plush","home","gift"][e],.813)}var si=o3.map(e=>e.map(({x:t,z:o,yaw:a,w:r,depth:s})=>Math.abs(Math.sin(a))>.5?[t,o,s+.151,r+.059]:[t,o,r+.059,s+.151]));si[1].push([e0.x,e0.z-.071,1.483,1.55]);var gl=[[17,-8.42,421.69,Math.PI,"browse",0],[36,-1.64,423.18,.63,"browse",0],[8,6.72,420.655,0,"serve",4.3],[27,-6.36,424.599,-.78,"browse",4.3],[21,-8.49,428.28,2.358,"browse",4.3],[7,9.15,424.63,Math.PI/2,"browse",4.3],[4,-8.42,421.19,Math.PI,"browse",8],[11,6.85,420.643,0,"serve",8],[42,-1.953,417.51,Math.PI,"text",8],[13,6.451,422.674,0,"serve",11.7],[2,-9.207,426.25,Math.PI/2,"dine",11.7],[7,-6.977,426.25,-Math.PI/2,"dine",11.7],[11,-1.266,421.762,-Math.PI/2,"dine",11.7],[33,-3.254,417.656,Math.PI/2,"dine",11.7]],ri=[[-65,430,11,15,4,0,0],[-54,430,10.6,15,5,0,1],[-43.5,430,10,15,6,0,2,"ruby"],[-33.7,430,9.3,15,4,0,3],[-21.8,430,13.8,15,6,0,4,"azure"],[28,430,12,15,5,0,5],[40,430,11.8,15,4,0,6,"ruby"],[51,430,9.9,15,6,0,7],[-64,460,13,15,5,2,8],[-51,460,12.8,15,4,2,9,"azure"],[-30,460,11,15,6,2,10],[-18,460,12,15,4,2,11],[-6.5,460,10.5,15,5,2,5,"ruby"],[13,460,10.5,15,4,2,4],[34,460,12,15,5,2,7,"azure"],[47,460,13,15,4,2,8],[-68,406,10,14,4,0,10],[-57,406,11,14,4,0,1],[-43,406,9,14,5,0,11],[-24,398,22,10,5,0,3,"game"],[-5,406,10,14,4,0,5],[6,406,11,14,3,0,2],[26,406,10,17,4,0,0],[37,406,11.8,17,3,0,1],[50,406,11.2,17,5,0,6],...[-66,-54,-31,-19,-6,7,19,35,48].map((e,t)=>[e,483,11.5,16,3+t%3,2,[9,8,7,10,6,11,4,5,2][t]])],ii=[-68,-46,-28,-12,10,30,48],ni=[-62,-38,-18,6,25,43,53],ci=[-55,-20.82,-4.73,32,51.94],Ft=[];for(let[e,t]of ri.entries())Ft.push(...ti(t,e).solid);for(let e of[-1,1]){for(let t of ii)Ft.push([t,445+13.04*e,1.32,1.32]);for(let t of ci)Ft.push([t,445+e*10.13,.29,.29]);for(let t of ni)Ft.push([t,445+10.14*e,.27,.27]);for(let[t,o]of[[-67,-47],[-35,-25],[-13,-5],[5,10],[22,36],[44,53]])Ft.push([(t+o)/2,445+e*9.46,o-t,.16]);Ft.push([e<0?Jr:-73.33,445+e*14.22,.82,.715]),Ft.push([3.25+e*3.57,467.5,1.18,15]),Ft.push([-24+e*9.3,403,1.54,1.54])}var yl=Object.freeze({x:136,z:570}),bl=[["南口步行道","枫川町 · 红桥",137,496.7,Math.PI],["枫川町","往右转  →",137,509.94,Math.PI],["枫川町","←  往左转",122.07,508,Math.PI/2],["涩谷","往右转  →",124,506.08,0],["涩谷","←  往左转",138.92,508,-Math.PI/2],["涩谷南口","商店街 · 十字路口",124,518.57,0]],rt={edge:7.58,water:1.39,bridge:-24.65,foot:22,store:-13.55,front:11.55,min:-52,max:42,eye:1.72},Ao=["枫川町",-10.3,0,-.685],wl=[{id:"bench",name:"枫树长椅",x:Ao[1],z:Ao[2],yaw:Ao[3],pitch:.052,dx:0,dy:66},{id:"bridge",name:"红色石拱桥",x:-9.616,z:rt.bridge,yaw:-Math.PI/2,pitch:.001,dx:-48,dy:68},{id:"shop",name:"河畔便利店",x:8.596,z:rt.store,yaw:-Math.PI/2,pitch:-.064,dx:-57,dy:-68},{id:"sweets",name:"和菓子铺",x:8.784,z:-5.24,yaw:-Math.PI/2,pitch:-.138,dx:77,dy:-65},{id:"wood",name:"木桥",x:9.171,z:rt.foot,yaw:1.379,pitch:-.093,dx:28,dy:-67}],kl=[[10.85,-10.78,.731,2.158],[10.815,-8.41,1.073,.95],[10.962,-5.046,1.37,3.04],[10.91,-1.11,.947,1.19],[10.749,-18.458,.494,.511],[10.918,-22.7,.683,.726],[11.15,4.34,.795,1.046],[10.9,13.434,1.14,1.316],[10.8,-34.7,.71,.91],[-15.98,-19.3,1.55,1.788],[14.102,rt.store-1.917,2.28,.789],[14.102,rt.store+1.932,2.28,.789],[17.63,rt.store,.901,7.6],[16.01,rt.store+2.216,.811,2.88],[16.849,rt.store+2.111,.49,.49],[13.5,rt.store-1.132,.48,.48]],zl=[{code:"01",name:"星见百货",x:320,z:416,y:78,side:1},{code:"02",name:"东口车站",x:402,z:573,y:94,side:-1}].map(e=>({...e,yaw:e.side*Math.PI/2,lx:e.x+29.6*e.side,lz:e.z+13*e.side,bx:e.x+6.8*e.side})),li={x:137,z:445,min:58,top:407,bottom:478,doorX:199,doorZ:435},Dl=[["中央路口",352.78,444,Math.PI+.93],["灯笼横丁",344,487,Math.PI/2],["星见车站",353.65,539.6,.31],["海滨步道",232.1,447,Math.PI-.46],["涩谷十字路口",123.14,461.62,-.742],["蓝白便利店",199,440.96,0],["站前拉面店",353.19,474.17,Math.PI/2],Ao],Fl=Math.PI/2,ui=Math.PI,El=ui/2,{sin:Pl,cos:Al,PI:Cl}=Math,Bl=Math.PI*.5,{abs:Ml,PI:fi,sin:Sl,cos:_l,min:Vl,max:Ll}=Math,Nl=fi/2,{PI:pi,sin:ql,cos:Tl,abs:Rl}=Math,Gl=pi/2,{x:jl,z:Ul}=li,vi=Math.PI,Wl=vi/2,mi=Math.PI,Hl=mi/2,{max:L1,min:hi,cos:zo,sin:be,atan2:di,hypot:xi,sqrt:Il,abs:a3,pow:s3,floor:Ol,exp:gi}=Math,Vs={x:4370,z:-8776,elevation:1714},t0=e=>hi(1,L1(0,e)),zt=e=>t0(e)**2*(3-2*t0(e)),yi=(e,t,o)=>e+o*(t-e),Do=(e,t)=>s3(a3(be(e)),t);function bi(e,t,o,a){let r=(e-Vs.x)*.978,s=(t-Vs.z)*1.043,i=xi(r,s);if(i>=3870)return o;let n=di(s,r),l=n+.018*be(n*5.1+be(i*.0025))+.015*be(n*11.23+i*.0017),u=286+12*be(n*3)+9*zo(n*9)+5*zo(n*14),v=zt((i-45)/L1(1,u-45)),f=1-zt((i-302)/215),c=a(e/76,t/56),p=a(e/28,t/23),h=a(e/316,t/283),y=a(e/13,t/14),w=(18.5*(c-.48)+8.9*(p-.5)+6.1*(y-.53)+7.3*be(n*4)+6.81*be(8*n))*f,x=1+.034*be(n*6+.15)+.019*zo(n*4)+.023*zo(n*8+be(i*.00207))+.084*(h-.5),d=L1(0,(i-u)/x),m=zt(d/544)*(1-zt((i-1491)/1760)),g=t0(d/3910),b=331+1383*s3(1-g,1.415)-96*(1-v)+w,k=l+.025*(h-.5)+.018*(c-.5),D=Do(8*k+.56*be(3*k+93e-5*i)-.51,.64),F=Do(18*k+.88*be(4*k+.0021*i)+.11,.61),E=Do(41*k+1.89*be(7*k+89e-5*i)+.112,.73),C=Do(97*k+.424*be(11*k+i*.0032),.76),_=gi(-((be(n-2.101+.017*be(.0041*i))/.044)**2)),P=(D-.68)*54+(F-.69)*32+(E-.62)*14+(C-.58)*6.1-51*_,z=8*(c-.5)+6*(p-.5)+4.8*(y-.5)+8*(a(e/170,t/140)-.5),A=(11+zt((i-833)/1131)*98)*(a(e/168,t/143)-.44),V=b+m*(P+z+A)+z*zt((i-190)/125),q=o*(.87+.13*zt((i-750)/1950)),M=L1(0,157-a3(V-q)),L=L1(V,q)+M*M/628;return yi(o,L,1-zt((i-2430)/1440))}var{hypot:Ql,sin:tt,cos:Kt,abs:Co,exp:Ls,min:Ns,max:T1,PI:Yl,floor:qs}=Math,r3=[[11008,-12e3],[11543,-10760],[10634,-9800],[11025,-9321],[10033,-8121],[10387,-7790],[9811,-7362],[10687,-6750],[10128,-6510],[11113,-6425],[11429,-6090],[11838,-5934],[12141,-5778],[12276,-5602],[11734,-5558],[11450,-5499],[11119,-5462],[10668,-5401],[9520,-5311],[8822,-5275],[7890,-4904],[7058,-4842],[6591,-4803],[6011,-4742],[5580,-4694],[4647,-4634],[4438,-4601],[4251,-4498],[4131,-4210],[3804,-3864],[3408,-3670],[3198,-3612],[3043,-3564],[2804,-3551],[2544,-3516],[2379,-3497],[1906,-3468],[1659,-3411],[1361,-3209]],_1=r3.slice(13).reverse();function wi(e){let t=_1.length-1;if(e<_1[0][0])return-3209;let o=0,a=t;for(;a-o>1;){let i=o+a>>1;e<_1[i][0]?a=i:o=i}let r=_1[o],s=_1[a];return r[1]+(e-r[0])/(s[0]-r[0])*(s[1]-r[1])}var te=e=>T1(0,Ns(1,e))**2*(3-2*T1(0,Ns(1,e))),At=(e,t,o)=>e+(t-e)*o,Fo=(e,t)=>{let o=Math.imul(e,2335679)^Math.imul(t,8595589);return o=Math.imul(o>>>14^o,17569703),((o^o>>>12)>>>0)/4294967295};function He(e,t){let o=qs(e),a=qs(t),r=te(e-o),s=te(t-a);return At(At(Fo(o,a),Fo(o+1,a),r),At(Fo(o,a+1),Fo(o+1,a+1),r),s)}var Oa=(e,t)=>Co(2*He(e,t)-1);function ki(e,t,o){if(t>=-2860)return o;let a=wi(e)-t,r=te((e-412)/949)*te((-t-2860)/294),s=te((a-560-74*tt(e*.006))/646),i=e/737,n=t/577;i+=.65*He(i*.748,n*1.66),n+=.412*He(i*1.433,n*.603);let l=1-Oa(i,n),u=zi(l)*.56+.237*(1-Oa(i*2.86,n*2.19))+.116*He(6.1*i,5.8*n)+.081*(1-Oa(10.2*i,8.9*n)),v=254+183*tt(e*.0022+t*.0012)+131*Kt(e*.0031-t*.00274),f=241+198*te((a-1600)/1714),c=.6+.4*He(e/1884,t/1819),p=.66+.34*Kt(.00319*t+.00242*e+.72*Kt(e*.0072)),h=.74+.25*Kt(.00451*t-83e-5*e),y=(.26+u)*f*(.72+.22*p)+.28*v+te((a-1423)/1927)*(.058*a*(.548+.48*h)+274*p)*c,w=te((-t-3200)/1970),x=o*(1-w)+w*(76+310*l+v*.573),d=2.328+te((a-265)/471)*(3.63+18*l),m=1-te((e-7760)/3116),g=At(x,d+s*T1(34,y)*(.123+.494*m),r),b=1-te((e-9277)/1730),k=At(2.59,g,b+.34*(1-b)*(1-te((a-761)/3112))),D=.856*(t+8776)-.517*(e-4370),F=.856*(e-4370)+.517*(t+8776),E=(W,U,I)=>I*Ls(-(((D-W)/U)**2)),C=61*tt(F*.00615)+159*tt(F*.00264)+173*(Ts(e,t)-.5),_=.23+.89*u+.086*l,P=E(2326+C,462,381)+E(3259-C,477,258)+E(4402+C,480,238)+E(5335+C*.6,311,209),z=te((a-574)/532)*te((7e3-Co(F))/1770)*te((-t-3155)/644),A=z*(139+_*P+121*(l-.45)+87*(Ts(e,t)-.45)),V=bi(e,t,k,He),q=T1(V,A)+T1(0,85-Co(V-A))**2/340*z;if(t>-4220||e>4370||e<390||t<-7490||a<677||q<78)return q;let M=.6*(e-1188)-.8*(t+4470),L=.8*(e-1188)+.6*(t+4470),X=te((M+132)/112)*te((2770-M)/603)*te((316+.57*M-Co(L))/Math.min(310,163+M*.179))*te((q-78)/129)*te((a-677)/334)*te((-t-4220)/286);if(X<1e-5)return q;let H=(W,U)=>Ls(-((W/U)**2)),ue=(He(e*.0075,t*.0061)-.5)*24+(He(e*.032,t*.031)-.51)*6+9*tt(.019*e+.011*t),J=196*H(M-55+3*tt(.24*L),112)*(.986-.0033*Math.min(73,Math.max(-65,L))+.026*tt(.147*L+.46)),G=16*H(M-62,55)*H(L+2,27),K=141*H(M-849-.21*L-37*tt(.013*L),189)*(.41+.59*te((193-L)/410)),B=134*H(M-1289-.31*L-79*tt(.0037*L),221)*(.33+.67*te((L+177)/452)),S=93*H(M-1675+.076*L-114*Kt(L*.0081),225),N=te((M-709)/372)*te((2181-M)/262)*H(L-196-110*Kt(M*.00612),130),R=251+.061*M+J+G+K+B+S+ue+22*(He(e*.0047,t*.0039)-.5),T=At(q,R,.928-.308*te((M-98)/963)),j=At(T,269+.017*M+ue*.28,.883*N);return At(q,j,X)}function Ts(e,t){return He(e/590,t/274)}var zi=e=>e*e,Di=[[1050,-890],[1038,-680],[1071,-486],[1056,-389],[1e3,-241],[994,-168],[1068,-78],[1102,14],[1163,72],[1161,112],[1115,156],[1081,212],[1095,286],[1142,335],[1152,378],[1106,443],[1092,482],[1082,540],[1078,616],[1119,685],[1166,731],[1152,772],[1155,885],[1208,971],[1260,1170],[1276,1620]],Fi=[[2050,1210],[2120,1120],[2165,1020],[2140,973],[2180,914],[2260,894],[2482,761],[2760,603],[2846,622],[2990,758],[3196,798],[3325,874],[3598,889],[3807,961],[4124,842],[4292,904],[4411,1096],[4664,1204],[4935,1496],[4901,1946],[5060,2407],[4792,2588],[4591,2642],[4740,3149],[4095,3926],[3504,4187],[2990,4181],[2542,4486],[2350,3895],[2320,3461],[2454,3010],[2284,2608],[2178,2323],[2193,2008],[2145,1693],[2092,1567],[2052,1392]],Ei=-12e3,i3=12e3,Rs=14400,N1=[...r3,[1741,-3137],[2071,-2901],[2366,-2833],[2518,-2667],[2303,-2444],[2256,-2135],[1929,-2042],[1879,-1952],[1765,-1911],[1569,-1855],[1323,-1702],[1397,-1498],[1338,-1358],[1233,-1300],[1201,-1148],[1124,-1091],...Di,[1219,2057],[1247,2191],[1381,2342],[1476,2386],[1428,2522],[1550,2659],[1565,2996],[1187,3326],[1089,3811],[1356,4536],[1250,i3]],Zl=Fi.map(e=>e.slice()),Xl=[...N1,[Rs,i3],[Rs,Ei]],Gs=e=>{let t=0,o=N1.length-1;for(;o-t>1;){let n=t+o>>1;e<N1[n][1]?o=n:t=n}let[a,r]=N1[t],[s,i]=N1[o];return a+(s-a)*Math.min(1,Math.max(0,(e-r)/(i-r)))},$l=[["A01","Q2",600,310,-154,-19,237,314,"秋叶原北侧","留出站北街廓与后勤入口，南侧接北街。"],["A02","R2",774,318,17,62,232,308,"秋叶原东北","保留与涩谷的交界，不侵入现有手办街。"],["A03","Q2",413,377,-352,-282,315,362,"城郊入口北侧","原编号原用途保留。枫川町、红桥和新匝道均不占这里。"],["A04","R3",654,510,4,72,538,578,"秋叶原南岸","沿河预留。枫川町落在西面的 Q3，南缘给步道留净空。"],["B01","R2",911,318,85,145,231,311,"涩谷北侧","留出北侧街巷，保护站前路口与既有商铺。"],["B02","S2",999,327,181,251,315,352,"涩谷东侧","衔接站前商店街与轨道西侧。"],["B03","S4",931,710,183,263,795,885,"南河湾西段","保留低层尺度，位于外环路南侧。"],["B04","S4",1071,701,336,428,771,862,"南河湾东段","靠近轨道南侧，保留河堤绿带。"],["C01","S2",1166,340,496,540,315,359,"星见町站东北","朝商务区的站前预留地，保留交通走廊。"],["C02","T2",1295,237,588,656,140,198,"商务区西侧","商务核心西侧留白，与新规划塔楼分开。"],["C03","T2",1408,328,883,955,270,365,"商务区东侧","临近海岸，避免遮蔽桥梁引道。"],["C04","T3",1323,529,584,681,540,601,"蓝调商业区西南","临近蓝调连廊，地块保留，连廊不落在这里。"],["C05","U4",1486,731,995,1117,772,865,"南端游艇港","港池内侧保留，北侧预留滨海步行通道。"],["D01","P3",145,436,-1168,-1016,482,541,"山脚南侧","山口下游低地，保留道路南侧田野。"],["D02","P3",160,522,-1038,-801,572,634,"田野南侧","保留农田和水渠的连续性。"],["D03","P4",278,676,-1090,-665,730,924,"远郊南端","保留低密度田野，暂不建镇。"],["D04","P2",295,306,-1100,-630,154,352,"青凪湖乡镇","保留学校与镇内原比例。学校后山至山麓共用青凪湖，山顶天镜湖独立。"]].map(([e,t,o,a,r,s,i,n,l,u])=>({id:e,cell:t,u:o,v:a,x0:r,x1:s,z0:i,z1:n,x:(r+s)/2,z:(i+n)/2,name:l,note:u,state:"reserve"})),js={id:"Q3",cell:"Q3",u:506,v:548,x:-322,z:568,x0:-372,x1:-262,z0:538,z1:600,name:"枫川町与红桥",state:"move",note:"在 A04 以西的郊区河段，整组迁入长椅、两桥、两家店和河岸步道。Q3 是定位格，不另占 A03 或 A04。"},Pi=(e,t)=>[js.x-(t-570),js.z+(e-136)],Jl=[["cbd","中央商务区","T1 / T2",769,72,679,860,-134,298,1395,229,"CBD 位于站区东北，楼群从内陆低层沿街抬升。中心塔的高度只作视线测试。"],["blue","蓝调连廊商业区","T3",802,549,702,924,480,634,1444,509,"在星见大街东南规划裙楼和步行连廊。现有两座升降梯之间的连廊留在原位，作为接入起点。"],["sea","东岸海滨","U3",1062,518,1017,1112,413,639,1616,402,"以海岸步道串联码头和海湾桥。老地图的临水步道仍保留为城内水岸。"],["bridge","海湾大桥","U1 起",1132,95,1065,1200,24,108,1642,156,"从东岸 U1 出海，跨海后转向东南，桥塔与桥面按同一米制坐标试排。原横跨车站的高架需另行分段处理。"]].map(([e,t,o,a,r,s,i,n,l,u,v,f])=>({id:e,name:t,cell:o,x:a,z:r,x0:s,x1:i,z0:n,z1:l,u,v,note:f,state:"proposed"})),Ai=[["枫川町原点",136,570,3],["石拱桥正中",136,545.35,3.858],["木桥正中",136,592,3],["枫树长椅视点",125.7,570,3],["便利店门前",144.596,556.45,3],["和菓子铺门前",144.784,564.76,3],["北岸入口",124,518.5,3],["河畔店内",149,556.45,3]],Kl=Ai.map(([e,t,o,a])=>({name:e,was:[t,o],to:Pi(t,o),y:a})),Qa=[[-1740,573],[-1190,564],[-1075,552],[-905,551],[-730,568],[-623,565],[-575,543],[-503,536],[-417,563],[-364,568],[-270,568],[-235,580],[-189,614],[-65,627],[26,616],[156,627],[193,652],[210,685],[274,706],[386,703],[531,693],[684,712],[796,696],[905,701],[1038,737],[1167,742]],Ci=[[982,53,15],[1119,53,25],[1190,68,30],[1252,101,35],[1315,151,38],[1755,591,38],[2031,867,38],[2090,925,34],[2170,973,28],[2260,1008,23]],e6=[["中枢塔",742,15,346,54,52,"cbd"],["北楼",718,-82,216,49,42,"cbd"],["商务西楼",709,102,196,43,43,"cbd"],["北门",814,-98,235,43,54,"cbd"],["东楼",823,16,252,56,54,"cbd"],["东翼",822,135,154,54,55,"cbd"],["南座",720,232,119,56,52,"cbd"],["南角",822,230,139,57,50,"cbd"],["蓝调西塔",735,508,98,52,45,"blue"],["蓝调东塔",894,510,117,50,46,"blue"],["蓝调南塔",824,582,79,54,43,"blue"],["蓝调中塔",771,584,62,36,38,"blue"],["跨海桥近塔",1618,454,155,9,9,"bridge"],["跨海桥远塔",1945,781,155,9,9,"bridge"]].map(([e,t,o,a,r,s,i])=>({name:e,x:t,z:o,y:a,w:r,d:s,area:i})),t6=[["QW","枫川町西路","m",7,[[-575,"west"],[-575,444,3.6],[-564,472,3.4],[-530,493,3.1],[-453,496,3],[-388,496,3],[-310,496,3]],"西郊路分流，在村外停车，不把汽车导向石拱桥。"],["QE","枫川町东路","m",7,[[-310,496,3],[-271,496,3],[-242,489,3],[-212,475,3],[-184,473,3],[-142,475,3],[-119,458,3],[-119,"west"]],"接秋叶原站西侧，保留站房与后街。"],["QP","北岸入町","w",4.8,[[-310,496,3],[-310,527,3],[-297,535,3],[-274,535,3],[-261,546,3],[-261,556,3]],"从村口停车点沿河堤转入原有村门。保留村边的树木与长椅。"],["QB","北岸步道","w",2.55,[[-363,555.3,3],[-344,555.3,3],[-322,555.3,3],[-297.35,555.3,3],[-270.5,556,3]],"复用原有北岸净宽，沿河连接两座桥。"],["QS","南岸步道","w",1.8,[[-363,578.5,3],[-358.5,578.5,3],[-355,577.3,3],[-351,577.3,3],[-348.6,577.1,3],[-344,577.3,3],[-333,577.3,3],[-331,578.25,3],[-330,578.25,3],[-328,577.3,3],[-322,577.3,3],[-316.76,577.3,3],[-308.45,577.3,3],[-297.35,577.3,3],[-295,577.3,3],[-293.5,578.4,3],[-292,578.4,3],[-290,577.3,3],[-284,577.3,3],[-282,578.3,3],[-279,578.3,3],[-276,577.3,3],[-270.5,577.3,3]],"串联河畔便利店与和菓子铺。"],["QR","红色石拱桥","w",3.63,[[-297.35,555.3,3],[-297.35,560.03,3],[-297.35,568,3.858],[-297.35,575.97,3],[-297.35,577.3,3]],"限步行，保留现桥拱高和河面标高。"],["QT","木桥","w",3.72,[[-344,555.3,3],[-344,568,3],[-344,577.3,3]],"第二处过河，形成可绕行的双岸步道。"],["QG","和菓子铺门前","w",1.65,[[-316.76,577.3,3],[-316.76,576.784,3]],"店门前的短连接。"],["QF","河畔便利店","w",1.65,[[-308.45,577.3,3],[-308.45,581,3]],"进入原有店门。"],["SW","涩谷南口河堤","w",5,[[137,488.2,3],[137,504,3],[137,592,3],[83,592,3],[-75,592,3],[-168,588,3],[-199,559,3],[-261,556,3],[-270.5,556,3]],"从原南口接到新村东端。避开 A04，在地面连续步行。"],["D4","湖镇预留口","w",4,[[-928,"west"],[-918,385,10],[-918,352,10]],"只划到 D04 边线，保留未来接入口。"],["E1","星见东口延伸","m",12.54,[[478,457,3],[491,457,3],[566,457,3],[690,457,3],[778,457,3],[982,457,3],[1050,457,3]],"现终点有护栏。后续从同一轴线打开东端，接商务区和海滨。"],["E2","商务大道","m",18,[[778,457,3],[778,374,3],[778,319,3],[778,174,3],[778,53,3],[778,-153,3]],"灯控地面十字路口，办公楼沿街退让。"],["E3","东岸纵路","m",13,[[982,638,3],[982,558,3],[982,457,3],[982,374,3],[982,212,3],[982,53,3]],"由东岸接入北侧跨海桥匝道。"],["E4","中央商务横街","m",12,[[566,457,3],[549,415,3],[549,374,3],[607,374,3],[607,242,3],[594,222,3],[563,213,3],[549,202,3],[549,53,3],[679,53,3],[778,53,3],[834,53,3],[982,53,3]],"穿过商务区，绕开 C01、C02、C03。"],["E5","站东横街","m",10,[[607,374,3],[778,374,3],[982,374,3]],"在预留地南沿汇入海滨。"],["E6","蓝调南环","m",12,[[690,457,3],[690,643,3],[850,643,3],[982,638,3]],"连接裙楼南侧和东岸步道。"],["E7","海滨步道","w",6,[[1064,165,3],[1052,216,3],[1059,312,3],[1080,377,3],[1050,457,3],[1062,518,3],[1050,613,3],[1041,650,3],[1101,714,3]],"东岸滨水行人连续通行，沿海岸留出步行空间。"],["E8","滨海接驳","w",5,[[982,638,3],[1041,650,3]],"连接南环与步道。"],["E9","蓝调西塔入口","w",5,[[778,457,3],[778,480,3],[765,508,3]],"地面过街后从裙楼边进入升降梯。"],["L1","蓝调西梯","l",3,[[765,508,3],[765,508,36]],"电梯垂直连接地面与连廊。"],["L2","蓝调东梯","l",3,[[864,510,3],[864,510,42]],"垂直换层，电梯不当作公路。"],["L3","蓝调南梯","l",3,[[858,609,3],[858,609,36]],"南栋步行落地。"],["S1","蓝调北廊","p",4.8,[[765,508,36],[795,498,37],[824,498,39],[864,510,42]],"上层通行，下层保留街道。"],["S2","蓝调南廊","p",4.8,[[864,510,42],[863,551,39],[858,609,36]],"独立步行层，保护商业街地面。"],["B1","蓝调东门","w",4.5,[[864,510,3],[864,545,3],[932,547,3],[982,558,3]],"伏地步行接入东岸。"],["B2","蓝调南门","w",4.5,[[858,609,3],[861,628,3],[850,643,3]],"由南环进入南塔。"],["H1","上桥引道","a",12,[[834,53,3],[882,65,7],[923,65,10.4],[982,53,15]],"抬高的独立上桥匝道，桥下横街保持 Y=3。"],["H2","东岸跨海桥","a",17,Ci,"方案桥位。U1 引桥向海上延伸，跨湾后朝东南接远端，远端不算已开发街区。"],["H3","南侧外环","a",15,[[-692,"west"],[-692,521,11.1],[-685,602,16.5],[-659,653,18.8],[-596,691,20.6],[-511,695,21.5],[-422,694,22],[-342,698,24],[-171,704,23],[42,721,23],[347,741,23],[531,738,30],[602,737,30],[721,734,21],[862,729,13.5],[937,704,7.5],[970,672,4.4],[982,638,3]],"保留河堤与车站净空。两端需另做缓坡与匝道净空复查。"],["H4","南向高架接续","a",15,[[-342,698,24],[-342,780,22],[-342,870,19.5]],"原 V6 北端止于 Q3 上方，拟缩至南外环，保留南侧既有跨段。"],["R1","星见站轨道走廊","k",9,[[361,-226,31],[361,94,31],[397,198,31],[397,314,31],[381,349,32],[361,403,36],[361,517,41],[361,645,36],[323,695,34],[296,754,33],[296,951,31]],"沿星见大街中线预留高架。原站 30 米静态轨道继续保留，不能算作运营线路。"]].map(([e,t,o,a,r,s])=>({id:e,name:t,mode:o,width:a,path:r,note:s,status:"proposed"})),{max:n3,min:o0,abs:Bi,sin:o6,cos:a6,hypot:s6}=Math,Us=-518,Ws=146;function Mi(e){if(e<-1840||e>1167)return 560;if(e>=-379&&e<=-259)return 568;for(let t=1;t<Qa.length;t++){let[o,a]=Qa[t-1],[r,s]=Qa[t];if(e<=r){let i=a+(s-a)*(e-o)/(r-o);return 568+o0(1,n3(0,(-379-e)*.026,(e+259)*.046))*(i-568)}}return 568}function Si(e,t,o){if(e<Us-24||e>Ws+30||t<498||t>689)return o;let a=Bi(t-Mi(e)),r=n3(0,o0(1,(e-Us+24)/21,(Ws+30-e)/23,(22-a)/9));return o*(1-r)+o0(o,.94)*r}var Hs=Object.freeze({id:"D12-West-01",version:1,x:-1280,y:18,z:438,dx:-1,dz:0,yaw:Math.PI/2,pavementWidth:7,walkWidth:2,grade:0,bank:0,apron:40}),r6=[[-665,1240,6,10,-928,1168,156,0,"西港住商带","西侧由低至高，给港口留下视线"],[700,1225,8,9,1035,1223,266,0,"南湾办公带","承接主城东区的第二组天际线"],[-1440,1330,6,8,-1510,2190,91,0,"西南低层区","避开西侧郊野通路"],[1590,1320,6,8,1840,1160,123,2,"东南制造区","接港区物流轴"],[-1005,95,8,7,-811,-365,112,0,"潮汐住区","退出秋叶原西面，留出山地视廊"],[1005,95,8,7,1180,292,299,0,"东站商务区","对齐中央路口的东西干道"],[-1840,160,5,6,-1665,-1400,69,0,"北西住区","高度递减，避开郊野通道"],[1840,160,5,6,1960,237,125,0,"白塔混合区","东岸形成连续低街廓"],[-1120,-1060,9,9,-743,-1440,157,0,"西北商住区","与北侧产业带以运河分界"],[300,-1160,9,8,330,-1291,163,2,"北岸工业区","保留船坞北向水面"],[1420,-980,7,8,1415,-997,108,0,"东北住宅区","避开北岸港务楼"],[-580,2220,9,5,-605,2240,121,0,"南湾西区","保留南湾航道"],[720,2200,9,5,605,2240,133,0,"南湾东区","南湾两岸共用同一滨线"],[-210,-535,5,2,27,-537,84,2,"船坞仓储区","降低近机库的遮挡"]].map(([e,t,o,a,r,s,i,n,l,u],v)=>({id:"G"+String(v+1).padStart(2,"0"),ox:e,oz:t,x:r,z:s,n:o,m:a,w:o*110+15,d:a*110+15,peak:i,style:n,name:l,use:u})),_i=376,Mo=417.515,Vi=16.5,Ro=[];function i0(e,t,o,a,r,s=16){for(let i=0;i<=s;i++){let n=(a+(r-a)*i/s)*Math.PI;Ro.push([e+o*Math.cos(n),t+o*Math.sin(n)])}}Ro.push([-87.04,Mo]);i0(-109,Mo-10,10,.5,1);i0(-109,386,10,1,1.5);Ro.push([Vi,_i]);i0(126,387,11,-.5,0);Ro.push([137,410]);var Li=[],Ya=[443.56,545.44],Ni=e=>{let t=Math.max(0,Math.min(1,(e-447.6)/93.8));return 332+58*t*t*(3-2*t)},qi=e=>78+16*Math.min(1,Math.max(0,(e-447.6)/93.8));for(let e=0;e<=92;e++){let t=Ya[0]+(Ya[1]-Ya[0])*e/92;Li.push([Ni(t),t,qi(t)])}var Ct=[[112,Mo,3],[205,Mo,3],[310,378,3],[449,407,3.25],[519,398,3.82],[610,400,4.09],[737,459,5.9],[828,498,8.5],[951,476,12.4],[1070,402,16.82],[1142,417,18.24],[1220,438,18],[1280,438,18]],Is=(e,t)=>{let o=Ct[e],a=Ct[e-1],r=Ct[e+1];return!a||!r||(o[t]-a[t])*(r[t]-o[t])<=0?0:(r[t]-a[t])/(r[0]-a[0])};function o1(e,t=1){if(e<=Ct[0][0])return Ct[0][t];for(let o=0;o<Ct.length-1;o++){let a=Ct[o],r=Ct[o+1];if(e>r[0])continue;let s=r[0]-a[0],i=(e-a[0])/s,n=1-i;return a[t]*n*n*(1+2*i)+r[t]*i*i*(3-2*i)+s*i*n*(n*Is(o,t)-i*Is(o+1,t))}return t===1?Hs.z:Hs.y}var Ti=e=>(o1(.05-e)-o1(-.05-e))/.1,Ri=e=>Math.hypot(1,Ti(e)),{abs:Gi,cos:ji,sin:q1,min:a0,max:Ui}=Math,Ne=e=>{let t=a0(1,Ui(0,e));return t*t*(3-2*t)},c3=(e,t,o)=>e+(t-e)*o,Wi=e=>c3(493,635+48*Ne((e-1145)/135),Ne((e-479)/264));function Hi(e,t){let o=Gi(t-o1(e))/Ri(-e),a=q1(e*.031+t*.014)*.59+q1(t*.064-e*.027)*.316+.33*q1(t*.103+e*.074);return o1(e,2)-.088-(.064+.095*q1(-e*.79+t*.27))*Ne((o-7)/8)+Ne((o-11)/30)*a*.28+Ne((e-897)/172)*Ne((o-15)/119)*(10+4.2*a+.013*(e-986))}function Ii(e,t,o){if(e>=-605||e<=-1280||t<494||t>948)return o;let a=-e,r=Wi(a),s=t-r,i=Ne((a-605)/96)*Ne((1280-a)/45),n=Ne((s+49)/48)*(1-Ne((s-6)/a0(232,944-r)));if(n<=0||i<=0)return o;let l=Hi(a,r)-1.598;return c3(o,l+a0(1,Ne(s/22))*(2.3*q1(e*.029-t*.012)+1.51*ji(t*.07)+2.6),i*n)}var{abs:R1,min:So,max:_o,hypot:Oi,cos:Za,sin:ot,floor:i6}=Math,Os=e=>_o(0,So(1,e)),Ae=e=>Os(e)**2*(3-2*Os(e)),Pt=(e,t,o)=>e+(t-e)*o,Qs=(e,t,o,a,r,s)=>Oi(_o(0,o-e,e-a),_o(0,r-t,t-s));function Ys(e,t){let o=-e,a=o1(o),r=R1(t-a),s=o1(o,2),i=2.057+.025*ot(e*.014)*Za(t*.021),n=1.64+(.42+.22*ot(t*.018))*ot(e*.013+t*.005)+.32*ot(e*.043-t*.005),l=Ae((o-368)/198)*(1-Ae((R1(t-419)-241)/196)),u=s-.225-So(1.17,r*.025),v=Ae((R1(t)-2575)/1360),f=Pt(i,n,l);f=Pt(f,u,Ae((o-118)/288)*(1-Ae((r-5)/109))),f=Pt(f,1.6+ot(e*.017)*.14,Ae((e-Gs(t)+39)/37));let c=Ae((-t-1908)/866),p=Ae((t-2635)/827),h=Math.exp(-((t+3042+254*ot(e*.0049))**2)/412e3)+.731*Math.exp(-((t-3900)**2)/73e4),y=(c+p)*(1-Ae((e-Gs(t)+453)/421)),w=31+21*ot(e*.0051)**2+22*Za(t*.0085+e*.0051)+141*h+14*ot(t*.017)*Za(e*.008)+6*ot(e*.036-t*.017);f=Pt(f,2.06+y*So(330,_o(-.27,w)),v+.4*(1-v)*c);let x=Qs(e,t,-1009,-764,128,379);f=Pt(f,2.64,1-Ae(x/19));let d=Qs(e,t,-1235,-640,-444,66);return f=Pt(f,-5.06,1-Ae(d/32)),Si(e,t,f)}var Qi=(e,t)=>{if(t<=e[0][0])return e[0][1];if(t>=e.at(-1)[0])return e.at(-1)[1];let o=0,a=e.length-1;for(;a-o>1;){let r=o+a>>1;t<e[r][0]?a=r:o=r}return Pt(e[o][1],e[a][1],(t-e[o][0])/(e[a][0]-e[o][0]))};function Yi(e,t,o){let a=t<-2860?ki(e,t,Ys(e,t)):Ii(e,t,Ys(e,t));if(!o?.length)return a;let r=72+(154+So(724,R1(t-438)*.215))*Ae((R1(t-438)-765)/420);if(e>=-1280+r)return a;let s=Qi(o,t),i=Ae((e+1280)/r);return Pt(s,a,i)}var G1=[-352,-282,315,362],Ce=338.5,Zi=5.5,Xi=1.25,Xa=2.94,$i=.24,{abs:l3,min:V1,max:$a,floor:Zs}=Math;function Xs(e,t){if(l3(t-Ce)>=6.5)return t<Ce?2.14:2.38;let o=V1(-282,$a(-352,e)),a=V1(-283,Zs(o)),r=o-a,s=Ce+V1(2.5,Zs((t-Ce)*4)*.25),i=V1(1,$a(0,(t-s)*4)),n=(l,u)=>Yi(a+l,s+u*.25)+.087;return n(0,0)*(1-$a(r,i))+n(1,1)*V1(r,i)+(r>i?n(1,0)*(r-i):n(0,1)*(i-r))}function Ie(e,t){let o=l3(t-Ce),a=Math.sign(t-Ce);if(o<=2.75||o>=6.5)return Xs(e,t);let r=Xs(e,Ce+2.75*a)+.08;return r+(o<=4?0:((a<0?2.14:2.38)-r)*(o-4)/2.5)}var u3=[-352,-282].map((e,t)=>({id:t?"A03-E":"A03-W",xyz:[e,Ie(e,Ce),Ce],out:[t?1:-1,0,0],width:Zi,walkWidth:Xi,section:[-4,-2.751,-2.75,-1.375,0,1.375,2.75,2.751,4].map(o=>[e,Ie(e,Ce+o),Ce+o])})),Ji=[["01",-344.75,0,8.56,8.92,2.27,15456444,5459795,5388079,11953222,"front"],["02",-330.5,.194,8.84,8.55,2.43,15262932,4415107,6509902,5208194,"long"],["N",-317,0,7,8,1.885,15918804,12986426,5979694,5275312,"twin"],["S",-304,-.903,8.32,8.32,2.913,16445916,13059903,6767417,4217479,"nohara"],["03",-289.75,.133,8.76,9.07,2.23,15523014,5333080,5324082,10391148,"front"],["04",-339.99,.105,8.32,8.73,2.153,14732987,5002598,5718579,12686177,"front"],["05",-327.07,-.179,8.39,8.83,2.15,16182487,9919558,7162937,8626304,"front"],["06",-314.15,.12,8.62,9.24,2.241,16315878,4546940,4736073,8227741,"long"],["07",-301.23,-.077,8.26,8.82,2.058,15059893,8476489,5912881,12748644,"hip"],["08",-288.385,.1,8.13,8.71,2.028,16183521,5922929,4540503,11053946,"front"]],at={left:-.638,right:1.45,divider:.406,low:.928,high:-.116,front:-1.331,back:-2.949,landing:-3.439},n6=Ji.map(([e,t,o,a,r,s,i,n,l,u,v],f)=>{let c=f>4,p=1,h=t+o,y=c?351.44:325.5,w=Ie(h,y),x=w+$i,d=a/2,m=4-r,g=e==="N",b=e==="S",k=g?at.low:b?3.055:s,D=g?[at.front,at.back]:b?[1.573,-2.175]:[1.148,-2.688],F=g?1.044:b?1.071:1.142,E=A=>h+A,C=A=>y+A,_=(A,V)=>[A-h,V-y],P=c?(d+s+F/2)/2:null,z={kind:g?"return":"straight",start:[E(k),x,C(D[0])],end:[E(g?at.high:k),x+Xa,C(g?at.front:D[1])],count:16,width:F};return g&&(z.turn=[[E(at.low),x+Xa/2,C(at.landing)],[E(at.high),x+Xa/2,C(at.landing)]]),{i:f,id:e,name:g?"野比家":b?"野原家":"住宅 "+e,cx:t,span:[14.5,14,13,13,15.5,12.92,12.92,12.92,12.92,12.77][f],dx:o,x:h,z:y,y:w,f:x,w:a,d:r,a:d,b:m,entry:s,wall:i,roof:n,trim:l,accent:u,profile:v,sign:p,X:E,Z:C,local:_,two:!0,focus:g||b,south:c,topA:g?2.94:b?3.713:d-.35-f%3*.103,topFront:g?3.22:b?3.165:3.31-f%3*.26,topBack:g?m:m+.323,sx:k,flight:D,stairWidth:F,door:[E(s),x,C(4)],gate:[E(s),Ie(E(s),C(9)),C(9)],stair:z,rear:P,serviceDoor:c?[E(P),x,C(m)]:null,serviceGate:c?[E(P),Ie(E(P),C(-8)),C(-8)]:null,spawn:[E(c?P:s),Ie(E(c?P:s),Ce),Ce]}}),{cos:c6,sin:l6,abs:u6,max:f6,min:p6}=Math,Ki=`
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
`,Go=`
uniform vec3 sun;
uniform float night,afternoon,uTime,isMirror;
uniform sampler2D noiseMap,shade;
uniform mat4 shadowPV;
float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1079);
  p3+=dot(p3,p3.yzx+27.13);
  return fract((p3.x+p3.y)*p3.z);
}
float grain(vec2 p){return texture2D(noiseMap,p/256.).r;}
float brush(vec2 p){return grain(p)*.51+grain(p*2.1)*.31+grain(3.83*p)*.18;}
vec3 mist(vec3 c,vec3 pos){
  float d=length(pos-cameraPosition);
  float k=1.-exp(-max(0.,d-2.)*(.0054+.003*night));
  return mix(c,mix(vec3(.68,.746,.953),vec3(.12,.185,.361),night),k);
}
float visibility(vec3 pos,vec3 norm){
  vec4 p=shadowPV*vec4(pos+.016*norm+.006*sun,1.);
  vec3 v=p.xyz*.5+.5;
  if(max(abs(v.x-.5),abs(v.y-.5))>.498)return 1.;
  vec2 d=vec2(.000228,.000133);
  float z=v.z-.000194;
  float a=step(z,texture2D(shade,v.xy+d).r)+step(z,texture2D(shade,v.xy-d).r);
  d=vec2(-d.y,d.x);
  a+=step(z,texture2D(shade,v.xy+d).r)+step(z,texture2D(shade,v.xy-d).r);
  return .25*a;
}
float bar(float x,float width){
  float d=abs(fract(x+.5)-.5);
  float aa=min(.18,max(.0008,.5*fwidth(x)));
  return (1.-smoothstep(width-aa,width+aa,d))*(1.-smoothstep(.34,1.,aa));
}
float pool(vec3 p,vec3 q){
  vec3 d=p-q;
  return 1./(1.+dot(d,d)*.42);
}
float lamps(vec3 p){
  float r=pool(p,vec3(10.63,5.48,-7.7))+pool(p,vec3(10.63,5.4,-3.6))+pool(p,vec3(11.,5.2,-13.44));
  r+=pool(p,vec3(10.72,5.25,-20.4))+pool(p,vec3(10.647,5.2,2.));
  vec3 q=vec3(sign(p.x)*8.22,6.5,(floor((p.z+4.)/13.)*13.)+2.);
  r+=pool(p,vec3(7.78,4.96,-23.071))+pool(p,vec3(-7.78,4.96,-23.071));
  r+=.88*pool(p,vec3(-9.42,4.39,-4.86))+pool(p,vec3(.02,4.87,-23.465));
  return r+pool(p,q);
}
`,v6=Go+`
uniform sampler2D hills;
varying vec3 ray;
void main(){
  vec3 d=normalize(ray);
  float yaw=atan(d.x,-d.z);
  vec2 p=vec2(.56+(yaw-.685)*.521,.054+1.853*d.y);
  vec3 panorama=texture2D(hills,vec2(p.x,clamp(p.y,.002,.998))).rgb;
  vec3 noon=panorama*vec3(.916,1.014,1.031)+vec3(.019,.014,.008);
  vec3 warm=panorama*vec3(1.017,1.008,1.012)+vec3(.019,.009,.009);
  float horizon=1.-smoothstep(.11,.52,d.y);
  warm+=horizon*vec3(.09,.049,.025)*max(dot(sun,d),0.);
  vec3 c=mix(noon,warm,afternoon);
  c=mix(c,mix(vec3(.232,.505,.889),vec3(.108,.288,.59),sat((d.y-.65)*2.6)),smoothstep(.588,.862,d.y));
  float glint=sat(dot(d,sun));c+=vec3(1.,.775,.495)*(.09*pow(glint,9.)+.63*pow(glint,260.)+1.6*smoothstep(.99973,.99991,glint));
  vec3 nocturne=vec3(.038,.063,.151)+panorama*vec3(.106,.154,.315)+vec3(.035,.034,.075)*horizon;
  vec2 grid=vec2(yaw*104.,d.y*127.);
  float star=smoothstep(.961,.994,hash(floor(grid)))*(1.-smoothstep(.025,.166,length(fract(grid)-.5)));
  nocturne+=star*smoothstep(.18,.24,d.y)*(.47+.29*sin(uTime+grid.x));
  float moon=max(0.,dot(d,normalize(vec3(.901,.319,-.251))));
  nocturne+=vec3(.66,.82,1.)*(.23*pow(moon,192.)+1.3*smoothstep(.99931,.99942,moon));
  gl_FragColor=vec4(mix(c,nocturne,night),1.);
}`,en=Ki+Go+`
varying vec3 pt,n,col,local,extent;
varying vec2 st,kind;
void main(){
  if(isMirror>.5&&pt.y<1.385)discard;
  vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.),D=normalize(cameraPosition-pt);
  float typ=floor(kind.x+.5),seed=kind.y;
  float top=max(0.,N.y);
  float nv=abs(dot(N,D));
  float shine=dot(N,sun);
  float sky=visibility(pt,N);
  if(typ==10.&&pt.y<7.1){
    float lightPatch=brush(pt.xz*vec2(8.,5.)+vec2(7.1,3.5)*pt.y+.078*vec2(cos(uTime),sin(uTime)));
    sky=mix(sky,1.,smoothstep(.61,.715,lightPatch));
    shine+=.16;
  }
  float value=shine*.69+.31*smoothstep(-.015,.117,shine);
  float direct=sky*max(.0,value);
  float rough=grain(vec2(pt.x+pt.z*.443,pt.z+pt.y)*23.);
  vec3 base=col,ink=vec3(.18,.152,.214);
  vec2 corner=min(st,1.-st);
  float edge=1.-smoothstep(.0,1.05,min(corner.x/max(.00001,fwidth(st.x)),corner.y/max(.00001,fwidth(st.y))));
  float trim=.0;
  if(typ==1.||typ==10.){
    vec2 p=extent.y>extent.x&&extent.y>extent.z?vec2(st.x*3.,local.y):extent.x>extent.z?vec2(local.y+local.z,local.x):vec2(local.y+local.x,local.z);
    p.x+=seed*.84+.009*sin(p.y*4.)+.016*grain(p*vec2(8.,1.));
    float rings=grain(p*vec2(102.,2.3));
    base*=.906+.124*rings+.09*grain(p*vec2(42.,3.9));
    if(typ==10.){
      float bark=brush(p*vec2(23.,3.7));
      base*=.704+.51*bark;
      base+=.088*vec3(.98,.782,.426)*smoothstep(.602,.712,brush(pt.xz*13.+pt.y*3.));
    }
    trim=typ==10.?.037:.22;
  }else if(typ==2.||typ==3.){
    vec2 p=abs(N.y)>.67?pt.xz:vec2(pt.z-pt.x,pt.y);
    float a=brush(p*7.+24.*seed);
    base*=.885+.137*a+.127*rough;
    if(typ==2.){
      base=mix(base,vec3(.496,.553,.249),smoothstep(.656,.76,brush(p*3.7))*.41);
      base*=1.-.29*(1.-smoothstep(1.391,1.72,pt.y));
    }else{
      float seam=max(bar(p.x/.676,.009),bar(p.y/.917+.5*mod(floor(p.x/.676),2.),.009));
      base*=1.-seam*.32-.053*hash(floor(p*vec2(1.477,1.09)));
    }
    trim=.235;
  }else if(typ==4.||typ==9.){
    base*=.933+.069*rough+.061*brush(vec2(pt.x+pt.z,pt.y)*4.);
    if(typ==9.)base*=.85+.145*cos(st.x*15.)+.07*sin(st.x*9.+.13);
    trim=.13;
  }else if(typ==8.){
    base*=.895+.16*grain(vec2(pt.z+pt.x,pt.y)*17.);
    trim=.32;
  }else if(typ==11.){
    base*=.856+.256*rough;
  }else trim=.19;
  float bridge=1.-smoothstep(2.5,8.2,abs(pt.z+24.65));
  if(bridge>.001&&(typ==2.||typ==3.)){
    vec2 tiles=top>.56?pt.xz:vec2(pt.z-pt.x,pt.y);
    base=mix(base,mineral(base,tiles*.476,N,sun,D,0.)*vec3(.87,.864,.855),bridge);
    if(typ==3.&&abs(pt.x)<8.1){
     base*=.86+.127*hash(floor(tiles/vec2(.676,.917)));
     base*=1.-.29*smoothstep(1.09,1.54,abs(pt.z+24.65));
    }
  }
  if(bridge>.01&&typ==1.){
    vec2 wood=extent.y>.35?vec2(pt.x+pt.z,pt.y):vec2(pt.y+pt.z,pt.x);
    float bark=brush(wood*vec2(86.,2.56)+.24*sin(wood.y*5.));
    base*=mix(vec3(1.),vec3(.88,.81,.758)*(.7+.53*bark),bridge);
    base+=vec3(.19,.134,.096)*sky*pow(max(0.,dot(N,normalize(D+sun))),34.);
  }
  float fill=.83+.198*N.y+.07*dot(N,vec3(-.33,.25,.81));
  vec3 indirect=mix(vec3(.723,.794,.941),vec3(.862,.827,.978),afternoon)*fill;
  indirect+=vec3(.134,.09,.052)*(1.-top)*(.2+.8*smoothstep(.0,1.9,4.91-pt.y));
  vec3 daylight=indirect+mix(vec3(.487,.451,.351),vec3(.658,.52,.29),afternoon)*direct;
  vec3 c=base*daylight;
  float bounce=.13*sat(-N.y)+.031*(1.-sky);
  c+=vec3(.72,.53,.47)*bounce;
  if(typ==10.||typ==1.||typ==3.){
    vec2 q=pt.xz+vec2(-.97,.48)*pt.y+vec2(.011*cos(uTime),.012*sin(uTime));
    float mottled=brush(q*7.86);
    float leafy=smoothstep(.625,.684,mottled)*(1.-smoothstep(2.07,5.421,length(pt.xz-vec2(-10.27,-6.49))));
    c+=leafy*vec3(.34,.239,.132)*(.62+.38*afternoon)*(1.-sky*.75);
  }
  float localLight=lamps(pt);
  if(bridge>.01){
    vec3 delta=vec3(abs(pt.x)-8.385,pt.y-4.64,abs(pt.z+24.65)-1.859);
    localLight+=1.24/(1.+dot(delta,delta)*2.);
    float rimShade=smoothstep(1.211,1.62,abs(pt.z+24.65));
    c*=1.-bridge*.212*rimShade*(1.-smoothstep(3.,4.18,pt.y));
  }
  vec3 dark=base*(vec3(.173,.242,.462)*(.84+.39*top)+vec3(.87,.485,.209)*localLight);
  c=mix(c,dark,night);
  if(typ==5.)c=mix(c,vec3(.98,.69,.325),night*.76+.16);
  if(typ==6.)c=base*(vec3(.963,.943,.911)+vec3(.482,.396,.213)*night);
  if(typ==7.||typ==8.)c+=vec3(.718,.832,.972)*(.122*pow(1.-nv,4.)+.334*pow(max(0.,dot(N,normalize(sun+D))),25.)*sky);
  if(typ==12.)c=base*(.81+.24*top+.076*shine);
  if(typ==13.)c=base*(.937+.15*night);
  c=mix(c,ink*max(.53,dot(c,vec3(.25,.6,.15))),trim*edge);
  c*=1.-.173*(1.-smoothstep(3.,3.207,pt.y))*step(3.002,pt.y)*(1.-top);
  c+=base*.057*pow(1.-nv,3.);
  gl_FragColor=vec4(mist(c,pt),1.);
}`,m6=Go+`
uniform mat4 reflectionPV;
uniform sampler2D reflectionTex;
varying vec3 P;
void main(){
  vec3 V=normalize(cameraPosition-P);
  vec2 base=P.xz;
  float flow=uTime*.39;
  vec2 p=vec2(.66*base.x+.72*base.y,.75*base.x-.67*base.y);
  float r=grain(p*vec2(2.8,12.2)+flow*vec2(.81,1.2));
  float broad=grain(p*vec2(.68,2.63)+vec2(0.,flow));
  vec2 ripple=vec2(brush(p*vec2(2.61,9.1)-flow),r*.72+broad*.28)-.5;
  vec4 mt=reflectionPV*vec4(P,1.);
  vec2 t=mt.xy/mt.w*.5+.5;
  float shore=smoothstep(4.871,7.47,abs(P.x));
  t+=ripple*vec2(.005,.018)+.0019*sin(4.*base+flow);
  vec3 mirror=texture2D(reflectionTex,clamp(t,.003,.997)).rgb;
  float fresnel=pow(1.-max(0.,V.y),3.2);
  float sunlit=visibility(P,vec3(0.,1.,0.));
  vec3 blue=mix(vec3(.174,.455,.674),vec3(.331,.686,.88),broad*.44+.56*sunlit);
  blue=mix(blue,vec3(.192,.453,.505),shore*.61);
  blue=mix(blue,vec3(.047,.154,.278),night);
  vec3 c=mix(blue,mirror,(.243+.421*fresnel+.108*shore+.161*night)*.964);
  vec2 screenF=normalize(cameraPosition.xz-P.xz);
  vec2 rip=vec2(dot(base,vec2(screenF.y,-screenF.x)),dot(base,screenF));
  float wave=grain((rip*.152+p*.848)*vec2(1.682,35.)+flow*.71);
  float line=smoothstep(.739,.87,wave)*smoothstep(.51,.661,r);
  c+=mix(vec3(.628,.899,.985),vec3(.211,.274,.341),night)*line;
  float foam=(1.-smoothstep(.0,.052,abs(P.z+40.+r*.23)))*(1.-smoothstep(3.,6.,abs(P.x)));
  c=mix(c,vec3(.82,.921,1.),foam*.82*(1.-night*.72));
  float key=pow(sat(dot(reflect(-V,normalize(vec3(ripple.x*.54,1.,ripple.y*.62))),sun)),49.);
  c+=vec3(.91,.771,.465)*2.15*key*(1.-night);
  gl_FragColor=vec4(mist(c,P),1.);
}
`,h6=Go+`
uniform sampler2D leaves;
varying vec2 st;
varying vec3 P;
varying vec3 tint;
void main(){
  if(isMirror>.5&&P.y<1.39)discard;
  vec4 a=texture2D(leaves,st);
  if(a.a<.414)discard;
  float sway=grain(P.xz*.86+P.y*.66);
  float backlight=pow(sat(dot(normalize(P-cameraPosition),sun)),6.);
  float pastel=.87+.215*sway+.08*sat((P.y-4.)*.42)+.16*backlight;
  vec3 c=tint*a.rgb*pastel;
  float local=1.-smoothstep(5.,13.,abs(P.z+24.65));
  c*=mix(vec3(1.),mix(vec3(.71,.631,.641),vec3(1.07,1.04,.979),.24+.76*sway)+vec3(.101,.048,.008)*backlight,local);
  c+=vec3(.089,.031,.025)*afternoon*pow(sway,3.);
  c=mix(c,c*vec3(.22,.249,.411)+c*lamps(P)*vec3(.978,.511,.235),night);
  gl_FragColor=vec4(mist(c,P),1.);
}`,{sin:d6,cos:x6,atan:g6,hypot:y6}=Math,{sin:b6,cos:w6,abs:k6,min:z6,max:D6,pow:F6,ceil:E6}=Math,{cos:P6,sin:A6}=Math,{min:C6,max:B6,abs:M6,sin:S6,cos:_6}=Math,{hypot:V6,cos:L6,sin:N6,min:q6,max:T6,ceil:R6}=Math,{abs:G6,max:j6,min:U6,ceil:W6,atan:H6,hypot:I6}=Math,{sin:O6,cos:Q6,ceil:Y6,abs:Z6,min:X6,max:$6}=Math,{abs:J6,hypot:K6,max:e7,min:t7,ceil:o7,floor:a7}=Math,tn=`
uniform sampler2D contactField,nearDepth,indirectField;
uniform vec4 boundLot,stairCut;
uniform float sectionTop;
uniform mat4 proj,inverseProjection;
uniform float useOcclusion;
float ambientVisibility(vec3 P,vec3 N){
 if(useOcclusion<.5)return 1.;
 vec3 p=(viewMatrix*vec4(P,1.)).xyz;
 if(p.z< -46.)return 1.;
 vec3 n=mat3(viewMatrix)*N;
 vec4 projected=proj*vec4(p,1.);
 vec2 uv=projected.xy/projected.w*.5+.5;
 vec2 res=vec2(textureSize(nearDepth,0));
 vec2 radius=min(vec2(.127),vec2(proj[0][0],proj[1][1])*.304/max(.4,-p.z));
 float sum=0.;
 float angle=1.04319*fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
 vec2 dir=vec2(cos(angle),sin(angle));
 float bias=.003+.0014*abs(p.z);
 for(int i=0;i<16;i++){
   float s=(float(i)+1.)/16.;
   vec2 t=(floor((uv+dir*(.057+s*s*.943)*radius)*res)+.5)/res;
   float z=texture2D(nearDepth,t).r;
   vec4 world=inverseProjection*vec4(t*2.-1.,z*2.-1.,1.);
   vec3 d=world.xyz/world.w-p;
   float d2=dot(d,d);
   float H=max(0.,(dot(n,d)-bias)*inversesqrt(.00005+d2));
   float weight=max(0.,1.-d2*2.75);
   sum+=H*weight*weight;
   dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
 }
 return 1.-min(.495,sum*.098)*(1.-smoothstep(26.,46.,abs(p.z)));
}
`,on=`
 }else if(typ==15.){
   vec2 p=local.xz;
   float f=1.-smoothstep(.003,.014,fwidth(p.y));
   base*=.974+.108*(rough-.5)+.057*sin(p.y*694.)*f;
   base*=1.-.067*bar(p.x*20.,.024)-.078*bar(p.y*196.,.034)*(1.-smoothstep(.001,.004,fwidth(p.y)));
   base*=1.-.078*smoothstep(.23,.487,abs(st.x-.5));
   trim=.066;
 }else if(typ==16.||typ==23.||typ==24.){
   bool brick=typ==23.;
   vec2 q=abs(N.y)>.6?pt.xz:vec2(pt.x+pt.z,pt.y);
   vec2 v=q/(brick?vec2(.234,.108):typ==24.?vec2(.491,.243):vec2(.452,.231));
   v.x+=brick?.5*mod(floor(v.y),2.):0.;
   float grout=max(bar(v.x,.012),bar(v.y,.024));
   float bottom=bar(v.y+.034,.016),topEdge=bar(v.y-.042,.02);
   base*=.939+.113*(rough-.49)+.123*(hash(floor(v))-.454)+.137*(brush(q*6.)-.5);
   base+=.031*topEdge-.058*bottom;
   base=mix(base,brick?vec3(.871,.78,.637):base*.619,grout*.819);
   base*=.836+.164*smoothstep(0.,.233,local.y+extent.y*.5-.171);
   trim=.107;
 }else if(typ==17.){
   vec2 p=pt.xz;
   float grainy=(grain(p*152.)-.5)*.37+(grain(p*67.)-.5)*.201;
   base*=.965+grainy+.216*(brush(p*.826)-.515);
   base+=.051*pow(grain(p*81.),7.);
   float v=p.y-338.5;
   base*=1.-.083*pow(abs(cos((v+.011*sin(p.x*1.17))*1.939)),4.)*(1.-smoothstep(2.2,2.41,abs(v)));
   base*=1.-.265*smoothstep(2.28,2.794,abs(v));
   trim=0.;
 }else if(typ==18.){
   vec2 p=pt.xz;
   vec2 v=p/vec2(.147,1.681);v.y+=.34*mod(floor(v.x),3.);
   float g=hash(floor(v));
   vec2 h=vec2((p.x+.038*sin(p.y*.97+.243*g)+g)*74.,p.y*1.68);
   float wood=.133*(brush(h)-.5)+.069*(grain(h*vec2(2.45,.787))-.5);
   base*=.95+.102*g+wood;
   base*=1.-.125*bar(v.x,.014)-.129*bar(v.y,.0018);
   base+=.025*bar(v.x+.018,.01);
   trim=.069;
 }else if(typ==21.){
   vec2 p=abs(N.y)>.72?pt.xz:vec2(pt.x+pt.z,pt.y);
   base*=.968+.118*(grain(p*236.)-.41)+.055*(brush(p*36.)-.483);
   base+=vec3(.061,.053,.038)*pow(1.-nv,3.);
   trim=0.;
 }else if(typ==22.){
   vec2 q=pt.xz;
   float seedG=brush(q*.69)*.67+brush(q*3.27)*.33;
   base=mix(vec3(.307,.407,.147),vec3(.548,.637,.284),smoothstep(.081,.877,seedG));
   base*=.929+.229*(grain(q*99.)-.431)+.21*(grain(q*43.)-.5)+.127*(brush(q*9.)-.491);
   trim=0.;
 }else if(typ==25.){
   base*=.879+.211*brush(pt.xz*14.)+.128*rough;
   base*=1.-.193*max(bar(pt.x/.54,.009),bar(pt.z/.487,.008));
   trim=.081;
 }else trim=.153;`,an=`
 float deck=pt.z<338.5?2.38:2.62;
 float floorIndex=step(deck+2.794,pt.y);
 float above=pt.y-deck-floorIndex*2.94;
 vec2 loc=(pt.xz-vec2(-352.,315.))/vec2(70.,47.);
 vec2 contact=texture2D(contactField,loc).rg;
 float occ=mix(contact.r,contact.g,floorIndex);
 vec4 field=texture2D(indirectField,vec2(loc.x,(loc.y+floorIndex)*.5));
 float inside=field.r*(1.-smoothstep(2.694,2.834,above))*smoothstep(-.216,-.02,above);
 float window=field.g;
 float fixture=field.b;
 float falloff=1.-smoothstep(.016,.643,max(0.,above));
 float lowAO=1.-occ*falloff*.865;
 float ambientAO=ambientVisibility(pt,N);
 vec3 room=vec3(.638,.581,.514)+vec3(.223,.232,.255)*window+vec3(.278,.241,.201)*fixture;
 room+=vec3(.054,.049,.041)*(top+max(.0,-N.y));
 room*=1.-.103*field.a*(1.-window);
 vec3 outside=indirect*vec3(.961,.934,.921)+vec3(.018,.017,.019);
 vec3 light=mix(outside,room,inside);
 light+=mix(vec3(.483,.448,.358),vec3(.568,.396,.208),afternoon)*direct;
 if(typ==11.){
    float vein=1.-smoothstep(.001,.033,abs(st.y-.5));
    base*=.873+.195*st.x+.077*vein+.061*rough;
    float key=max(0.,dot(N,sun))*.579+.35+.262*N.y;
    light=mix(vec3(.451,.589,.419),vec3(1.229,1.21,.823),sky*key);
    light+=vec3(.071,.106,.029)*(1.-nv);
 }
 vec3 c=base*light;
 c+=vec3(.118,.095,.060)*inside*fixture*fixture*(.317+.45*top);
 if(typ==1.||typ==18.){
    float sheen=pow(max(.0,dot(normalize(D+sun),N)),22.);
    c+=vec3(.137,.098,.062)*(sky*.64+.36)*sheen;
 }
`,sn=`
 float vignette=1.-.071*pow(max(0.,1.-nv),1.61);
 float softAO=ambientAO*lowAO;
 if(typ==28.||typ==29.){
   vec3 R=reflect(-D,N);
   float farTree=brush(R.xz*8.1+R.y*3.7);
   float h=smoothstep(-.1,.224,R.y+.209*(farTree-.46));
   vec3 env=mix(vec3(.118,.215,.235),vec3(.57,.744,.89),h);
   env+=vec3(.193,.137,.082)*smoothstep(.62,.71,brush(vec2(R.x+R.z,R.y)*10.75))*h;
   env*=.849+.151*sky;
   float gloss=pow(1.-nv,2.74);
   float glint=pow(max(0.,dot(sun,R)),92.);
   if(typ==28.){
     float w=smoothstep(3.13,3.718,pt.y);
     float dash=smoothstep(3.123,3.342,pt.y);
     c=mix(vec3(.101,.183,.233),env,(.165+.245*w+.28*gloss)*dash+.081);
     c+=vec3(.172,.202,.221)*glint;
     c+=vec3(.074,.096,.112)*smoothstep(.948,.993,cos((R.x+R.z*.356+R.y*.313)*27.))*(.25+w*.68);
   }else{
     c+=env*(gloss*.323+.055+.113*top);
     c+=glint*.433;
   }
   c*=1.-night*.753;
 }
 if(typ==27.){
   float k=1.-smoothstep(.073,.222,min(st.x,1.-st.x));
   vec3 glass=mix(vec3(.147,.22,.291),vec3(.366,.583,.779),st.y);
   c=mix(glass,vec3(.694,.782,.847)*(.848+.142*sin(st.x*134.)),k*.741);
   c=mix(c,vec3(.894,.62,.31),night*.69);
 }
 if(typ==6.)softAO=mix(softAO,1.,.769);
 c*=vec3(softAO,softAO*.993+.007,softAO*.934+.066)*vignette;
 c=max(vec3(0.),c);
 c=(c-.436)*1.065+.436;
 c=min(c,vec3(.839))+.173*(1.-exp(-max(c-.839,vec3(0.))*6.29));
 c=mix(vec3(dot(c,vec3(.279,.604,.117))),c,1.058);
 gl_FragColor=vec4(mist(c,pt),1.);`,s7=tn+en.replace("if(isMirror>.5&&pt.y<1.385)discard;","if(isMirror>.5&&pt.y<1.385)discard; if(pt.y>sectionTop&&(pt.y>sectionTop+1.578||any(greaterThan(abs(pt.xz-stairCut.xy),stairCut.zw))))discard; if(boundLot.z>.01&&any(greaterThan(abs(pt.xz-boundLot.xy),boundLot.zw)))discard;").replace("d-2.)*(.0054+.003*night)","d-7.)*(.00241+.002*night)").replace("vec3(.68,.746,.953)","vec3(.728,.813,.882)").replace("float z=v.z-.000194;","float z=v.z-.000108;").replace("}else trim=.19;",on).replace("base*=.895+.16*grain(vec2(pt.z+pt.x,pt.y)*17.);","base*=.947+.1*grain(vec2(pt.z+pt.x,pt.y)*21.);").replace("trim=.32;","trim=.213;").replace("trim=.13;","trim=.082;").replace("base*=.933+.069*rough+.061*brush(vec2(pt.x+pt.z,pt.y)*4.);","base*=.969+.041*(rough-.52)+.041*brush(vec2(pt.x+pt.z,pt.y)*4.)+.058*(grain(vec2(pt.x+pt.z,pt.y-pt.z)*87.)-.5);").replace("vec3 c=base*daylight;",an).replace("float localLight=lamps(pt);","float localLight=.037+inside*(.496+.976*fixture+.163*window)+.16*sky;").replace("float bounce=.13*sat(-N.y)+.031*(1.-sky);","float bounce=.046*sat(-N.y)+.012*(1.-sky);").replace(/c\*=1\.-\.173.*;/,"").replace("gl_FragColor=vec4(mist(c,pt),1.);",sn),n0="A03-03.1",{sin:r7,cos:i7,hypot:f3,atan2:rn,PI:n7,min:c7,max:l7,floor:nn}=Math,cn=(e,t,o)=>[e,t,-o],ln=(e,t,o)=>e+(t-e)*o,p3=(e,t)=>(e%t+t)%t,s0=[[-97,270,-9.74],[-31,270,-9.74],[31,270,-9.74],[88,270,-9.74],[144,270,-9.55],[189,285,-8.93],[226,334,-8.24],[217,377,-8.66],[244,432,-9.66],[247,491,-9.98],[220,539,-10.16],[232,598,-9.19],[214,649,-7.98],[167,685,-8.21],[119,695,-8.99],[64,732,-9.76],[-3,743,-9.93],[-62,709,-9.41],[-111,720,-8.54],[-177,714,-7.34],[-229,671,-7.97],[-259,611,-9.49],[-244,542,-9.67],[-278,493,-8.51],[-312,447,-7.47],[-299,389,-6.74],[-259,358,-7.96],[-240,311,-9.39],[-196,273,-9.52],[-146,270,-9.74]];function Bo(e){let t=nn(e),o=e-t,a=1-o,r=[a*a*a,4-6*o*o+3*o*o*o,4-6*a*a+3*a*a*a,o*o*o],s=[0,0,0];for(let i=0;i<4;i++){let n=s0[p3(t+i-1,s0.length)];for(let l=0;l<3;l++)s[l]+=r[i]*n[l]/6}return s}var it=[],Vo=0;for(let e=0;e<=s0.length*64;e++){let t=e/64,[o,a,r]=Bo(t),s=it.at(-1);s&&(Vo+=f3(o-s.x,a-s.n)),it.push({x:o,n:a,h:r,s:Vo,t})}var v3=Vo;function Lo(e){e=p3(e,Vo);let t=0,o=it.length-1;for(;o>t+1;){let b=t+o>>1;it[b].s<=e?t=b:o=b}let a=it[t],r=it[o],s=(e-a.s)/(r.s-a.s),i=ln(a.t,r.t,s),[n,l,u]=Bo(i),[v,f,c]=Bo(i+.001),[p,h,y]=Bo(i-.001),w=f3(v-p,f-h),x=(v-p)/w,d=(f-h)/w,m=(x*(f+h-2*l)-d*(v+p-2*n))*4/(w*w),g=(c-y)/w;return{x:n,n:l,h:u,s:e,tx:x,tn:d,nx:-d,nn:x,curvature:m,grade:g,yaw:rn(-x,d)}}function un(e,t){let o=1e9,a=0;for(let s=0;s<it.length;s+=4){let i=it[s],n=(i.x-e)**2+(i.n-t)**2;n<o&&(o=n,a=s)}let r=Lo(it[a].s);for(let s=0;s<4;s++)r=Lo(r.s+(e-r.x)*r.tx+(t-r.n)*r.tn);return r.v=(e-r.x)*r.nx+(t-r.n)*r.nn,r}var c0=(e,t,o=0,a=0)=>cn(e.x+e.nx*t+e.tx*a,e.h+o+e.grade*a,e.n+e.nn*t+e.tn*a),fn=[[-55,270,"高校后门"],[-10.8,270,"旧堤"],[69,270,"东岸"],[-288,384,"山脚"],[221,364,"东麓"]],u7=fn.map(([e,t,o])=>{let a=un(e,t);return{name:o,s:a.s,center:c0(a,0),towardLand:[-a.nx,0,a.nn]}}),jo=`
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
`,f7=jo+`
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
}`,p7=jo+`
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
}`,v7=jo+`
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
`,m7=jo+`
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
}`,pn=`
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
`,vn=`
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
`,mn=`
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
`,hn=`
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
`,dn=`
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
`,xn=`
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
`,gn=`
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
`,Eo=`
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
`,yn=`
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
`,bn=`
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
`,wn=`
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
`,kn=`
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
`,zn=`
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
`,Dn=`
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
`,Fn=`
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
`,En=`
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
`,Uo=`
uniform vec3 sunDir;
uniform sampler2D noiseMap,heights;
uniform float uTime,night,afternoon,stationView;
`+zn+`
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
`,h7=Uo+`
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
}`,d7=wn+kn+Uo+`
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
`+Dn+Fn+En+`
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
}`,x7=Uo+`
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
}`,g7=Uo+`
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
}`,m3=`
varying vec3 wp,wn,objectP,objectN,realP;
varying vec2 st,panelUV;
varying vec4 tint;
uniform float uTime,night,afternoon,_Art;
uniform mat4 localFrame;
const vec3 axes3=vec3(1.,1.,-1.);
`,y7=m3+`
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
}`,e1=m3+`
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
`,Pn=e1+`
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
`+vn+Eo.slice(0,Eo.indexOf("vec3 oiledBoards"))+bn+`
#ifdef ROOM
`+Eo.slice(Eo.indexOf("vec3 oiledBoards"))+`
#else
`+yn+`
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
`+pn.replace("if(k==37.)",`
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
}`,b7={Summer:e1+"uniform sampler2D _MainTex;void main(){setup();"+mn+`
  if(_Art==87.||_Art==88.){
   float fade=smoothstep(.0,.041,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
   if(fade<.32)discard;
   ink=mix(ink,vec3(.681,.592,.526),afternoon*.447);
  }
  float litArt=(_Art>99.&&_Art<106.)?.54:0.;
  gl_FragColor=vec4(lightTime(ink,litArt),1.);}`,Stream:e1+hn+"void main(){setup();vec4 c=river();gl_FragColor=vec4(lightTime(pow(c.rgb,vec3(.4545)),.08),c.a);}",Sash:e1+"uniform sampler2D _GlassTree,_PaneNoise,_AonagiV3Basin;uniform float _AonagiV3BasinWeight;"+dn+`
 void main(){setup();vec4 c=glass();gl_FragColor=vec4(lightTime(c.rgb,.11),c.a);}`,Voile:e1+"const float _Alpha=.8;"+xn+`
 void main(){setup();vec4 c=veil();gl_FragColor=vec4(lightTime(c.rgb,.48),c.a);}`,Cedar:e1+"void main(){setup();"+gn.replace(",sun=normalize(sun)","").replace("rgb=tint;","rgb=tint.rgb;")+`
 gl_FragColor=vec4(lightTime(rgb,0.),1.);}`,Sunlight:Pn},a1={id:"D04",version:2,provisional:!0,units:"metre",axes:"XYZ / east-up-south",local:[-9.2,0,31.45],world:[-918,10,352],translation:[-908.8,10,320.55],tangent:[0,0,-1],pedestrian:!0,drive:!1,gateBox:1839965634,reserved:{x:[-1100,-630],z:[154,352]},riverY:-1.56,lakeY:-12.1,lakeLoop:{drive:!0,merged:!1,water:"D04/Aonagi",file:"map/lake-v2.json"}};var{abs:Oe,min:j1,max:U1,hypot:An,cos:Cn,sin:Bn,PI:l0}=Math,Wt=e=>j1(1,U1(0,e)),he=e=>(e=Wt(e),e*e*(3-2*e)),$=(e,t,o)=>e+(t-e)*o,Mn=338.5,Qe=(e,t)=>e>=G1[0]&&e<=G1[1]&&t>=G1[2]&&t<=G1[3],W1=(e,t)=>e>=-378&&e<=-256&&t>=310&&t<404,ve=(e,t=3.5)=>Y(-e)-pe(e)*t;function Sn(e){let[t,o,a]=e.xyz,r=e.out[0],s=t+16*r,i=ve(s),n=fe(s)-.001,l=4,u=12,v=l+l0*u/2,f=v+i-(a+u),c=[];function p(y){let w=j1(l0/2,U1(0,(y-l)/u)),x=Cn(w),d=Bn(w),m=t+r*(j1(l,y)+d*u),g=a+u*(1-x)+U1(0,y-v),b=-d,k=r*x,D=he((y-f+13.8)/13.8),F=$(2.75,4,D),E=he((y-1)/(f-2.2)),C=he(y/10);function _(P,z=!1,A=0){let V=m+b*P,q=g+k*P+D*(ve(V)-i),M=Ie(t,a+j1(2.75,U1(-2.75,P))*r)-o,L=$(o,n,E)+(1-C)*M+D*(fe(V)-n+.009);return[V,L+A+(z?$(.08,.034,D):0),q]}return{s:y,x:m,z:g,nx:b,nz:k,w:F,walk:1.25,round:D,sample:_,y:_(0)[1]}}for(let y=0;y<=8;y++)c.push(p(y*.5));for(let y=1;y<=40;y++)c.push(p(l+l0*u*y/80));let h=Math.ceil((f-v)/.66);for(let y=1;y<=h;y++)c.push(p(v+(f-v)*y/h));return{id:e.id,rows:c,port:e,x:s,end:f,bend:v,dir:r,name:"A03 住宅街 · "+(r<0?"西口":"东口")}}var h3=u3.map(Sn),u0=(e,t=0)=>Oe(e+368)<4+t||Oe(e+266)<4+t;function d3(e,t,o=0){return e<-382-o||e>-251+o||t<313-o||t>404+o?!1:e>=-352-o&&e<=-282+o&&t>=315-o&&t<=362+o?!0:t>Y(-e)-pe(e)*3.4+o?!1:!!(t>345-o&&u0(e,2+o)||t>=331-o&&t<353+o&&(Oe(e+361)<13+o||Oe(e+273)<13+o))}function Wo(e,t,o){if(e<-390||e>-244||t<297||t>399)return o;let a=1-he(U1(0,-375-e,e+259,310-t,t-375)/10),r=1.72+1.15*he((t-337)/46);return j1(o,$(o,r,a))}function H1(e,t,o=0,a=!1){if(e<-376||e>-258||t<332||t>400||e>=-352&&e<=-282)return null;let r=h3[e>-282?1:0],s=r.rows,i=ve(e);if(t>i+.028)return null;let n=1/0,l;for(let w=1;w<s.length;w++){let x=s[w-1],d=s[w];if(Oe(e-x.x)>6.5||Oe(t-x.z)>7.6)continue;let m=d.x-x.x,g=d.z-x.z,b=e-x.x,k=t-x.z,D=Wt((b*m+k*g)/(m*m+g*g));if(x.round>0&&Oe(e-r.x)<7)for(let C=0;C<3;C++)D=Wt((t-x.z-(i-ve(r.x))*$(x.round,d.round,D))/g);let F=b*$(x.nx,d.nx,D)+k*$(x.nz,d.nz,D),E=(b-m*D)**2+(k-g*D-(x.round>0?(i-ve(r.x))*$(x.round,d.round,D):0))**2;E>=n||(n=E,l=[x,d,D,F])}if(!l)return null;let[u,v,f,c]=l,p=$(u.w,v.w,f),h=p+(a?0:1.25);if(Oe(c)+o>h+.007||n>(h+.07)**2)return null;let y=Oe(c)>p+1e-5;return{name:r.id,label:r.name,y:$(u.sample(c,y)[1],v.sample(c,y)[1],f),s:$(u.s,v.s,f),width:p,offset:c,walk:y}}var x3=(e,t)=>Qe(e,t)&&Oe(t-Mn)<=2.75;function g3(e){for(let t of h3){let o=ie(),{rows:a}=t;for(let i=1;i<a.length;i++){let n=a[i-1],l=a[i],u=n.w,v=l.w,f=n.sample,c=l.sample,p=o.face;for(let h=0;h<22;h++){let y=h/11-1,w=(h+1)/11-1;p(f(u*y),c(v*y),c(v*w),f(u*w),3424073,11)}for(let h of[-1,1]){let y=u*h,w=v*h,x=y+h*1.25,d=w+h*1.25,m=(b=0,k=0)=>f(y+h*b,!0,k),g=(b=0,k=0)=>c(w+h*b,!0,k);if(p(f(y),c(w),g(),m(),7565160,12,!1),p(m(),g(),g(.181),m(.181),12696240,12),p(m(.181),g(.181),g(1.25),m(1.25),9998723,12),p(m(1.25),g(1.25),g(1.25,-2.41),m(1.25,-2.41),7172723,12,!1),n.round<.83){let b=(D,F)=>[f(y-D*h,!1,F),c(w-D*h,!1,F)],k=(D,F,E,C,_)=>{let[P,z]=b(D,E),[A,V]=b(F,E);p(P,z,V,A,C,_)};k(.188,.266,.006,14802642,13),k(.002,.174,.004,8486005,0),p(m(.181,.004),g(.181,.004),g(.194,.004),m(.194,.004),7433574,0),p(m(1.235,.004),g(1.235,.004),g(1.248,.004),m(1.248,.004),7433574,0)}if(n.s>3.2&&n.s<t.end-9){let b=$(1.25,2.5,1-n.round);p(m(1.25,-.04),g(1.25,-.04),g(b,-.18),m(b,-.18),6649946,43)}}n.s>13.6&&t.end-n.s>4.7&&Math.floor(n.s/2.4)%2===0&&p(f(-.044,!1,.007),c(-.044,!1,.007),c(.044,!1,.007),f(.044,!1,.007),14538937,13),t.end-n.s>3.6&&t.end-l.s<3.61&&p(f(-u+.24,!1,.011),c(-v+.24,!1,.011),c(-.08,!1,.011),f(-.08,!1,.011),16775401,13)}let{styles:r,positions:s}=o;for(let i=0;i<s.length/3;i++){if(r[4*i]!==11&&r[4*i]!==12)continue;let n=An(s[i*3]-t.port.xyz[0],s[i*3+2]-338.5);r[i*4+3]=-(1-he((n-4.2)/16))}e.push({name:"A03 · "+t.id,item:o,floor:!0})}}var{abs:s1,hypot:b3,max:y3,min:C7}=Math,ce={area:null,nav:null,interior:null,follow:null,version:n0};async function B7(e,t,o,a){let r=await o({samples:!1,shadowSize:3584,occlusion:!0});try{if(r.houses.length!==10||r.root.position.lengthSq()>0||!r.root.scale.toArray().every(l=>l===1))throw Error("A03 交付坐标不符");await Fs(a,r.uniforms,(l,u)=>{r.root.traverse(v=>{v.isMesh&&u(v,v.material)})})}catch(l){throw r.dispose(),l}ce.area=r,ce.nav=r.nav,r.root.name="A03 · 住宅街 / "+n0,r.root.visible=!1,e.world.add(r.root),e.homes=r;let s=new vo(new We(-358,-3,309),new We(-276,31,368)),i=new ho,n=new po;return(l,u,v,f)=>{let c=u.position,p=y3(0,s1(c.x+317)-35),h=y3(0,s1(c.z-338.5)-23.5),y=b3(p,h),w=y<28||y<241&&i.setFromProjectionMatrix(n.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)).intersectsBox(s);r.root.visible=w,w&&r.prepare(l,u,v,f.daylight)}}function Ho(e,t,o){return ce.nav?.height(e,t,o)??Ie(e,t)}function w3(e,t,o,a,r){return ce.nav?.blocked(e,t,Number.isFinite(a)?a:Ho(e,t,a),o,r)??s1(t-338.5)>4-o}function M7(e){return Qe(e.walk.x,e.walk.z)&&!e.motor?.occupant&&ce.nav?.interactable(e.walk)}function S7(e,t){if(!ce.nav)return;let o=e.walk,a=Qe(o.x,o.z)&&!e.motor?.occupant;(a||ce.idle>0)&&(ce.nav.updateDoors(o,t),ce.idle=a?.91:ce.idle-t);let r=a&&ce.nav.house(o.x,o.z);r&&!ce.interior?(ce.follow=e.third,e.third=!1):!r&&ce.interior&&(!e.third&&e.visit.active&&!e.motor?.occupant&&b3(o.x-ce.interior.x,o.z-ce.interior.z)<19&&(e.third=ce.follow),ce.follow=null),ce.interior=r||null}function k3(e,t,o){let a=ce.nav?.house(e,t);return a?(a.id==="N"?"野比家":a.id==="S"?"野原家":a.id+" 号住宅")+(o>=a.f+2?" · 2F":" · 1F"):"A03 · 住宅街"}function _7(e,t,o){let a=e.walk;return!ce.nav||!Qe(a.x,a.z)||s1(a.z-338.5)<4||e.motor&&s1(e.motor.x-a.x)<4&&s1(e.motor.z-a.z)<4?!1:(ce.nav.move(a,t,o,!1),!0)}function V7(e){for(let t of e.tagged.soil){let o=t.geometry,a=o.attributes.position;for(let r=0;r<a.count;r++){let s=a.getX(r),i=a.getZ(r);s<-390||s>-244||i<297||i>399||a.setY(r,Wo(s,i,a.getY(r)))}a.needsUpdate=!0}}var{max:Ht,min:z3,cos:Io,sin:we,atan2:_n,hypot:Vn,sqrt:N7,abs:D3,pow:F3,floor:q7,exp:Ln}=Math,Qo={x:4370,z:-8776,elevation:1714},f0=e=>z3(1,Ht(0,e)),Bt=e=>f0(e)**2*(3-2*f0(e)),Nn=(e,t,o)=>e+o*(t-e),Oo=(e,t)=>F3(D3(we(e)),t);function E3(e,t,o,a){let r=(e-Qo.x)*.978,s=(t-Qo.z)*1.043,i=Vn(r,s);if(i>=3870)return o;let n=_n(s,r),l=n+.018*we(n*5.1+we(i*.0025))+.015*we(n*11.23+i*.0017),u=286+12*we(n*3)+9*Io(n*9)+5*Io(n*14),v=Bt((i-45)/Ht(1,u-45)),f=1-Bt((i-302)/215),c=a(e/76,t/56),p=a(e/28,t/23),h=a(e/316,t/283),y=a(e/13,t/14),w=(18.5*(c-.48)+8.9*(p-.5)+6.1*(y-.53)+7.3*we(n*4)+6.81*we(8*n))*f,x=1+.034*we(n*6+.15)+.019*Io(n*4)+.023*Io(n*8+we(i*.00207))+.084*(h-.5),d=Ht(0,(i-u)/x),m=Bt(d/544)*(1-Bt((i-1491)/1760)),g=f0(d/3910),b=331+1383*F3(1-g,1.415)-96*(1-v)+w,k=l+.025*(h-.5)+.018*(c-.5),D=Oo(8*k+.56*we(3*k+93e-5*i)-.51,.64),F=Oo(18*k+.88*we(4*k+.0021*i)+.11,.61),E=Oo(41*k+1.89*we(7*k+89e-5*i)+.112,.73),C=Oo(97*k+.424*we(11*k+i*.0032),.76),_=Ln(-((we(n-2.101+.017*we(.0041*i))/.044)**2)),P=(D-.68)*54+(F-.69)*32+(E-.62)*14+(C-.58)*6.1-51*_,z=8*(c-.5)+6*(p-.5)+4.8*(y-.5)+8*(a(e/170,t/140)-.5),A=(11+Bt((i-833)/1131)*98)*(a(e/168,t/143)-.44),V=b+m*(P+z+A)+z*Bt((i-190)/125),q=o*(.87+.13*Bt((i-750)/1950)),M=Ht(0,157-D3(V-q)),L=Ht(V,q)+M*M/628;return Nn(o,L,1-Bt((i-2430)/1440))}function P3(e,t,o){let a=e.length/3,r=[],s=[],i=new Map,n=(c,p)=>c<a?e[3*c+p]:r[3*(c-a)+p],l=(c,p)=>{let h=n(c,0),y=n(c,2),w=n(p,0),x=n(p,2),d=(h+w)*.5-Qo.x,m=(y+x)*.5-Qo.z,g=d*d+m*m,b=(h-w)**2+(y-x)**2;if(y<-4240&&x<-4240&&y>-7215&&x>-7215&&h<4130&&w<4130&&h>774&&w>774){let k=(h+w)*.5-1188,D=(y+x)*.5+4470,F=.6*k-.8*D,E=Math.abs(.8*k+.6*D);if(F>-84&&F<2405&&E<136+.546*F){let C=F<187&&E<158?5.84:F<415?18.95:F<1321?30:42;if(b>C*C)return b}}return g>3350*3350||y>-5550||x>-5550?0:b>=(g<340*340?121:g<1010*1010?225:g<1720*1720?841:g<2400*2400?2601:4761)?b:0};function u(c,p,h){let y=l(c,p),w=l(p,h),x=l(h,c),d=Ht(y,w,x);if(!d){s.push(c,p,h);return}y!==d&&(w===d?[c,p,h]=[p,h,c]:[c,p,h]=[h,c,p]);let m=z3(c,p)*16777216+Ht(c,p),g=i.get(m);if(g===void 0){let b=.5*(n(c,0)+n(p,0)),k=.5*(n(c,2)+n(p,2));g=a+r.length/3,i.set(m,g),r.push(b,o(b,k),k)}u(c,g,h),u(g,p,h)}let v=0;for(;v<t.length&&e[t[v]*3+2]<-3980;){let c=e[t[v]*3];c>=520&&c<=8340?u(t[v],t[v+1],t[v+2]):s.push(t[v],t[v+1],t[v+2]),v+=3}for(;v<t.length;v++)s.push(t[v]);let f=new Float32Array(e.length+r.length);return f.set(e),f.set(r,e.length),{verts:f,index:s,extra:r.length/3}}var{hypot:R7,sin:nt,cos:r1,abs:Zo,exp:A3,min:C3,max:O1,PI:G7,floor:B3}=Math,v0=[[11008,-12e3],[11543,-10760],[10634,-9800],[11025,-9321],[10033,-8121],[10387,-7790],[9811,-7362],[10687,-6750],[10128,-6510],[11113,-6425],[11429,-6090],[11838,-5934],[12141,-5778],[12276,-5602],[11734,-5558],[11450,-5499],[11119,-5462],[10668,-5401],[9520,-5311],[8822,-5275],[7890,-4904],[7058,-4842],[6591,-4803],[6011,-4742],[5580,-4694],[4647,-4634],[4438,-4601],[4251,-4498],[4131,-4210],[3804,-3864],[3408,-3670],[3198,-3612],[3043,-3564],[2804,-3551],[2544,-3516],[2379,-3497],[1906,-3468],[1659,-3411],[1361,-3209]],I1=v0.slice(13).reverse();function qn(e){let t=I1.length-1;if(e<I1[0][0])return-3209;let o=0,a=t;for(;a-o>1;){let i=o+a>>1;e<I1[i][0]?a=i:o=i}let r=I1[o],s=I1[a];return r[1]+(e-r[0])/(s[0]-r[0])*(s[1]-r[1])}var oe=e=>O1(0,C3(1,e))**2*(3-2*O1(0,C3(1,e))),Mt=(e,t,o)=>e+(t-e)*o,Yo=(e,t)=>{let o=Math.imul(e,2335679)^Math.imul(t,8595589);return o=Math.imul(o>>>14^o,17569703),((o^o>>>12)>>>0)/4294967295};function Ye(e,t){let o=B3(e),a=B3(t),r=oe(e-o),s=oe(t-a);return Mt(Mt(Yo(o,a),Yo(o+1,a),r),Mt(Yo(o,a+1),Yo(o+1,a+1),r),s)}var p0=(e,t)=>Zo(2*Ye(e,t)-1);function S3(e,t,o){if(t>=-2860)return o;let a=qn(e)-t,r=oe((e-412)/949)*oe((-t-2860)/294),s=oe((a-560-74*nt(e*.006))/646),i=e/737,n=t/577;i+=.65*Ye(i*.748,n*1.66),n+=.412*Ye(i*1.433,n*.603);let l=1-p0(i,n),u=Tn(l)*.56+.237*(1-p0(i*2.86,n*2.19))+.116*Ye(6.1*i,5.8*n)+.081*(1-p0(10.2*i,8.9*n)),v=254+183*nt(e*.0022+t*.0012)+131*r1(e*.0031-t*.00274),f=241+198*oe((a-1600)/1714),c=.6+.4*Ye(e/1884,t/1819),p=.66+.34*r1(.00319*t+.00242*e+.72*r1(e*.0072)),h=.74+.25*r1(.00451*t-83e-5*e),y=(.26+u)*f*(.72+.22*p)+.28*v+oe((a-1423)/1927)*(.058*a*(.548+.48*h)+274*p)*c,w=oe((-t-3200)/1970),x=o*(1-w)+w*(76+310*l+v*.573),d=2.328+oe((a-265)/471)*(3.63+18*l),m=1-oe((e-7760)/3116),g=Mt(x,d+s*O1(34,y)*(.123+.494*m),r),b=1-oe((e-9277)/1730),k=Mt(2.59,g,b+.34*(1-b)*(1-oe((a-761)/3112))),D=.856*(t+8776)-.517*(e-4370),F=.856*(e-4370)+.517*(t+8776),E=(W,U,I)=>I*A3(-(((D-W)/U)**2)),C=61*nt(F*.00615)+159*nt(F*.00264)+173*(M3(e,t)-.5),_=.23+.89*u+.086*l,P=E(2326+C,462,381)+E(3259-C,477,258)+E(4402+C,480,238)+E(5335+C*.6,311,209),z=oe((a-574)/532)*oe((7e3-Zo(F))/1770)*oe((-t-3155)/644),A=z*(139+_*P+121*(l-.45)+87*(M3(e,t)-.45)),V=E3(e,t,k,Ye),q=O1(V,A)+O1(0,85-Zo(V-A))**2/340*z;if(t>-4220||e>4370||e<390||t<-7490||a<677||q<78)return q;let M=.6*(e-1188)-.8*(t+4470),L=.8*(e-1188)+.6*(t+4470),X=oe((M+132)/112)*oe((2770-M)/603)*oe((316+.57*M-Zo(L))/Math.min(310,163+M*.179))*oe((q-78)/129)*oe((a-677)/334)*oe((-t-4220)/286);if(X<1e-5)return q;let H=(W,U)=>A3(-((W/U)**2)),ue=(Ye(e*.0075,t*.0061)-.5)*24+(Ye(e*.032,t*.031)-.51)*6+9*nt(.019*e+.011*t),J=196*H(M-55+3*nt(.24*L),112)*(.986-.0033*Math.min(73,Math.max(-65,L))+.026*nt(.147*L+.46)),G=16*H(M-62,55)*H(L+2,27),K=141*H(M-849-.21*L-37*nt(.013*L),189)*(.41+.59*oe((193-L)/410)),B=134*H(M-1289-.31*L-79*nt(.0037*L),221)*(.33+.67*oe((L+177)/452)),S=93*H(M-1675+.076*L-114*r1(L*.0081),225),N=oe((M-709)/372)*oe((2181-M)/262)*H(L-196-110*r1(M*.00612),130),R=251+.061*M+J+G+K+B+S+ue+22*(Ye(e*.0047,t*.0039)-.5),T=Mt(q,R,.928-.308*oe((M-98)/963)),j=Mt(T,269+.017*M+ue*.28,.883*N);return Mt(q,j,X)}function M3(e,t){return Ye(e/590,t/274)}var Tn=e=>e*e;var Xo=[[1050,-890],[1038,-680],[1071,-486],[1056,-389],[1e3,-241],[994,-168],[1068,-78],[1102,14],[1163,72],[1161,112],[1115,156],[1081,212],[1095,286],[1142,335],[1152,378],[1106,443],[1092,482],[1082,540],[1078,616],[1119,685],[1166,731],[1152,772],[1155,885],[1208,971],[1260,1170],[1276,1620]],_3=[[2050,1210],[2120,1120],[2165,1020],[2140,973],[2180,914],[2260,894],[2482,761],[2760,603],[2846,622],[2990,758],[3196,798],[3325,874],[3598,889],[3807,961],[4124,842],[4292,904],[4411,1096],[4664,1204],[4935,1496],[4901,1946],[5060,2407],[4792,2588],[4591,2642],[4740,3149],[4095,3926],[3504,4187],[2990,4181],[2542,4486],[2350,3895],[2320,3461],[2454,3010],[2284,2608],[2178,2323],[2193,2008],[2145,1693],[2092,1567],[2052,1392]],St="D12-Bay-02",V3=-3.8,L3=-1280,N3=-12e3,h0=12e3,m0=14400,It=[...v0,[1741,-3137],[2071,-2901],[2366,-2833],[2518,-2667],[2303,-2444],[2256,-2135],[1929,-2042],[1879,-1952],[1765,-1911],[1569,-1855],[1323,-1702],[1397,-1498],[1338,-1358],[1233,-1300],[1201,-1148],[1124,-1091],...Xo,[1219,2057],[1247,2191],[1381,2342],[1476,2386],[1428,2522],[1550,2659],[1565,2996],[1187,3326],[1089,3811],[1356,4536],[1250,h0]],ct=_3.map(e=>e.slice()),Rn=[...It,[m0,h0],[m0,N3]],Ot=e=>{let t=0,o=It.length-1;for(;o-t>1;){let n=t+o>>1;e<It[n][1]?o=n:t=n}let[a,r]=It[t],[s,i]=It[o];return a+(s-a)*Math.min(1,Math.max(0,(e-r)/(i-r)))};function i1(e,t){if(e<2050||t<601||t>4500||e>5170)return!1;let o=!1;for(let a=0,r=ct.length-1;a<ct.length;r=a++){let[s,i]=ct[r],[n,l]=ct[a];i>t!=l>t&&e<s+(n-s)*(t-i)/(l-i)&&(o=!o)}return o}function q3(e,t){return t>N3&&t<h0&&e<m0&&e>Ot(t)&&!i1(e,t)}function T3(e,t,o=[],a=0){let r=f=>new e.Vector2(f[0],f[1]),s=e.ShapeUtils.triangulateShape(t.map(r),o.map(f=>f.map(r))),i=[t,...o].flat(),n=i.flatMap(([f,c,p])=>[f,p??a,c]),l=new e.BufferGeometry,u=new e.Float32BufferAttribute(n,3);l.setAttribute("position",u);let v=[];for(let[f,c,p]of s){let h=i[f],y=i[c],w=i[p];(y[0]-h[0])*(w[1]-h[1])-(y[1]-h[1])*(w[0]-h[0])<0?v.push(f,c,p):v.push(f,p,c)}return l.setIndex(v),l.computeVertexNormals(),l.userData.district=St,l}function R3(e){let t=T3(e,Rn,[ct]);return t.name=St+" / east water",t}function $o(e){let t=T3(e,ct,[],2.06),o=ct.map(([f,c])=>[f,2.06,c]),a=new Map,r=new Set,s=[],i=(f,c)=>f<c?f+":"+c:c+":"+f;for(let f=0;f<o.length;f++)r.add(i(f,(f+1)%o.length));let n=(f,c)=>(o[f][0]-o[c][0])**2+(o[f][2]-o[c][2])**2;function l(f,c,p){let h=n(f,c),y=n(c,p),w=n(f,p);if(h<6400&&y<6400&&w<6400){s.push(f,c,p);return}if(y>h&&y>=w){l(c,p,f);return}if(w>h&&w>y){l(p,f,c);return}let x=i(f,c),d=a.get(x);if(d==null){let m=(o[f][0]+o[c][0])*.5,g=(o[f][2]+o[c][2])*.5,b=(E,C,_)=>Math.exp(-((m-E)**2+(g-C)**2)/(_*_)),k=211*b(3720,1863,730)+164*b(2820,2434,429)+97*b(3017,1394,340)+132*b(4004,2916,545),F=2.06+Math.min(1,Math.max(0,(m-2471)/464))*Math.min(1,Math.max(0,(g-730)/381))*k*(.798+.156*Math.sin(m*.022+g*.015)+.132*Math.cos(g*.032)-.08*Math.sin(g*.054+m*.024));d=o.length,a.set(x,d),r.has(x)&&(r.add(i(f,d)),r.add(i(d,c))),o.push([m,r.has(x)?2.06:F,g])}l(f,d,p),l(d,c,p)}let u=t.index.array;for(let f=0;f<u.length;f+=3)l(u[f],u[f+1],u[f+2]);let v=new e.BufferGeometry;return v.setAttribute("position",new e.Float32BufferAttribute(o.flat(),3)),v.setIndex(s),v.computeVertexNormals(),v.userData.district=St,v.name=St+" / east landing",v}var H7=e=>({x:[1422,1494,1549,1698,1792,1861][e],z:-38,along:!0,span:1580,y:V3});var G3=[["A01","Q2",600,310,-154,-19,237,314,"秋叶原北侧","留出站北街廓与后勤入口，南侧接北街。"],["A02","R2",774,318,17,62,232,308,"秋叶原东北","保留与涩谷的交界，不侵入现有手办街。"],["A03","Q2",413,377,-352,-282,315,362,"城郊入口北侧","原编号原用途保留。枫川町、红桥和新匝道均不占这里。"],["A04","R3",654,510,4,72,538,578,"秋叶原南岸","沿河预留。枫川町落在西面的 Q3，南缘给步道留净空。"],["B01","R2",911,318,85,145,231,311,"涩谷北侧","留出北侧街巷，保护站前路口与既有商铺。"],["B02","S2",999,327,181,251,315,352,"涩谷东侧","衔接站前商店街与轨道西侧。"],["B03","S4",931,710,183,263,795,885,"南河湾西段","保留低层尺度，位于外环路南侧。"],["B04","S4",1071,701,336,428,771,862,"南河湾东段","靠近轨道南侧，保留河堤绿带。"],["C01","S2",1166,340,496,540,315,359,"星见町站东北","朝商务区的站前预留地，保留交通走廊。"],["C02","T2",1295,237,588,656,140,198,"商务区西侧","商务核心西侧留白，与新规划塔楼分开。"],["C03","T2",1408,328,883,955,270,365,"商务区东侧","临近海岸，避免遮蔽桥梁引道。"],["C04","T3",1323,529,584,681,540,601,"蓝调商业区西南","临近蓝调连廊，地块保留，连廊不落在这里。"],["C05","U4",1486,731,995,1117,772,865,"南端游艇港","港池内侧保留，北侧预留滨海步行通道。"],["D01","P3",145,436,-1168,-1016,482,541,"山脚南侧","山口下游低地，保留道路南侧田野。"],["D02","P3",160,522,-1038,-801,572,634,"田野南侧","保留农田和水渠的连续性。"],["D03","P4",278,676,-1090,-665,730,924,"远郊南端","保留低密度田野，暂不建镇。"],["D04","P2",295,306,-1100,-630,154,352,"青凪湖乡镇","保留学校与镇内原比例。学校后山至山麓共用青凪湖，山顶天镜湖独立。"]].map(([e,t,o,a,r,s,i,n,l,u])=>({id:e,cell:t,u:o,v:a,x0:r,x1:s,z0:i,z1:n,x:(r+s)/2,z:(i+n)/2,name:l,note:u,state:"reserve"})),Jo={id:"Q3",cell:"Q3",u:506,v:548,x:-322,z:568,x0:-372,x1:-262,z0:538,z1:600,name:"枫川町与红桥",state:"move",note:"在 A04 以西的郊区河段，整组迁入长椅、两桥、两家店和河岸步道。Q3 是定位格，不另占 A03 或 A04。"},Gn=(e,t)=>[Jo.x-(t-570),Jo.z+(e-136)];var O7=[["cbd","中央商务区","T1 / T2",769,72,679,860,-134,298,1395,229,"CBD 位于站区东北，楼群从内陆低层沿街抬升。中心塔的高度只作视线测试。"],["blue","蓝调连廊商业区","T3",802,549,702,924,480,634,1444,509,"在星见大街东南规划裙楼和步行连廊。现有两座升降梯之间的连廊留在原位，作为接入起点。"],["sea","东岸海滨","U3",1062,518,1017,1112,413,639,1616,402,"以海岸步道串联码头和海湾桥。老地图的临水步道仍保留为城内水岸。"],["bridge","海湾大桥","U1 起",1132,95,1065,1200,24,108,1642,156,"从东岸 U1 出海，跨海后转向东南，桥塔与桥面按同一米制坐标试排。原横跨车站的高架需另行分段处理。"]].map(([e,t,o,a,r,s,i,n,l,u,v,f])=>({id:e,name:t,cell:o,x:a,z:r,x0:s,x1:i,z0:n,z1:l,u,v,note:f,state:"proposed"})),jn=[["枫川町原点",136,570,3],["石拱桥正中",136,545.35,3.858],["木桥正中",136,592,3],["枫树长椅视点",125.7,570,3],["便利店门前",144.596,556.45,3],["和菓子铺门前",144.784,564.76,3],["北岸入口",124,518.5,3],["河畔店内",149,556.45,3]],Q7=jn.map(([e,t,o,a])=>({name:e,was:[t,o],to:Gn(t,o),y:a})),Ko=[[-1740,573],[-1190,564],[-1075,552],[-905,551],[-730,568],[-623,565],[-575,543],[-503,536],[-417,563],[-364,568],[-270,568],[-235,580],[-189,614],[-65,627],[26,616],[156,627],[193,652],[210,685],[274,706],[386,703],[531,693],[684,712],[796,696],[905,701],[1038,737],[1167,742]],Un=[[982,53,15],[1119,53,25],[1190,68,30],[1252,101,35],[1315,151,38],[1755,591,38],[2031,867,38],[2090,925,34],[2170,973,28],[2260,1008,23]],j3=[["中枢塔",742,15,346,54,52,"cbd"],["北楼",718,-82,216,49,42,"cbd"],["商务西楼",709,102,196,43,43,"cbd"],["北门",814,-98,235,43,54,"cbd"],["东楼",823,16,252,56,54,"cbd"],["东翼",822,135,154,54,55,"cbd"],["南座",720,232,119,56,52,"cbd"],["南角",822,230,139,57,50,"cbd"],["蓝调西塔",735,508,98,52,45,"blue"],["蓝调东塔",894,510,117,50,46,"blue"],["蓝调南塔",824,582,79,54,43,"blue"],["蓝调中塔",771,584,62,36,38,"blue"],["跨海桥近塔",1618,454,155,9,9,"bridge"],["跨海桥远塔",1945,781,155,9,9,"bridge"]].map(([e,t,o,a,r,s,i])=>({name:e,x:t,z:o,y:a,w:r,d:s,area:i})),U3=[["QW","枫川町西路","m",7,[[-575,"west"],[-575,444,3.6],[-564,472,3.4],[-530,493,3.1],[-453,496,3],[-388,496,3],[-310,496,3]],"西郊路分流，在村外停车，不把汽车导向石拱桥。"],["QE","枫川町东路","m",7,[[-310,496,3],[-271,496,3],[-242,489,3],[-212,475,3],[-184,473,3],[-142,475,3],[-119,458,3],[-119,"west"]],"接秋叶原站西侧，保留站房与后街。"],["QP","北岸入町","w",4.8,[[-310,496,3],[-310,527,3],[-297,535,3],[-274,535,3],[-261,546,3],[-261,556,3]],"从村口停车点沿河堤转入原有村门。保留村边的树木与长椅。"],["QB","北岸步道","w",2.55,[[-363,555.3,3],[-344,555.3,3],[-322,555.3,3],[-297.35,555.3,3],[-270.5,556,3]],"复用原有北岸净宽，沿河连接两座桥。"],["QS","南岸步道","w",1.8,[[-363,578.5,3],[-358.5,578.5,3],[-355,577.3,3],[-351,577.3,3],[-348.6,577.1,3],[-344,577.3,3],[-333,577.3,3],[-331,578.25,3],[-330,578.25,3],[-328,577.3,3],[-322,577.3,3],[-316.76,577.3,3],[-308.45,577.3,3],[-297.35,577.3,3],[-295,577.3,3],[-293.5,578.4,3],[-292,578.4,3],[-290,577.3,3],[-284,577.3,3],[-282,578.3,3],[-279,578.3,3],[-276,577.3,3],[-270.5,577.3,3]],"串联河畔便利店与和菓子铺。"],["QR","红色石拱桥","w",3.63,[[-297.35,555.3,3],[-297.35,560.03,3],[-297.35,568,3.858],[-297.35,575.97,3],[-297.35,577.3,3]],"限步行，保留现桥拱高和河面标高。"],["QT","木桥","w",3.72,[[-344,555.3,3],[-344,568,3],[-344,577.3,3]],"第二处过河，形成可绕行的双岸步道。"],["QG","和菓子铺门前","w",1.65,[[-316.76,577.3,3],[-316.76,576.784,3]],"店门前的短连接。"],["QF","河畔便利店","w",1.65,[[-308.45,577.3,3],[-308.45,581,3]],"进入原有店门。"],["SW","涩谷南口河堤","w",5,[[137,488.2,3],[137,504,3],[137,592,3],[83,592,3],[-75,592,3],[-168,588,3],[-199,559,3],[-261,556,3],[-270.5,556,3]],"从原南口接到新村东端。避开 A04，在地面连续步行。"],["D4","湖镇预留口","w",4,[[-928,"west"],[-918,385,10],[-918,352,10]],"只划到 D04 边线，保留未来接入口。"],["E1","星见东口延伸","m",12.54,[[478,457,3],[491,457,3],[566,457,3],[690,457,3],[778,457,3],[982,457,3],[1050,457,3]],"现终点有护栏。后续从同一轴线打开东端，接商务区和海滨。"],["E2","商务大道","m",18,[[778,457,3],[778,374,3],[778,319,3],[778,174,3],[778,53,3],[778,-153,3]],"灯控地面十字路口，办公楼沿街退让。"],["E3","东岸纵路","m",13,[[982,638,3],[982,558,3],[982,457,3],[982,374,3],[982,212,3],[982,53,3]],"由东岸接入北侧跨海桥匝道。"],["E4","中央商务横街","m",12,[[566,457,3],[549,415,3],[549,374,3],[607,374,3],[607,242,3],[594,222,3],[563,213,3],[549,202,3],[549,53,3],[679,53,3],[778,53,3],[834,53,3],[982,53,3]],"穿过商务区，绕开 C01、C02、C03。"],["E5","站东横街","m",10,[[607,374,3],[778,374,3],[982,374,3]],"在预留地南沿汇入海滨。"],["E6","蓝调南环","m",12,[[690,457,3],[690,643,3],[850,643,3],[982,638,3]],"连接裙楼南侧和东岸步道。"],["E7","海滨步道","w",6,[[1064,165,3],[1052,216,3],[1059,312,3],[1080,377,3],[1050,457,3],[1062,518,3],[1050,613,3],[1041,650,3],[1101,714,3]],"东岸滨水行人连续通行，沿海岸留出步行空间。"],["E8","滨海接驳","w",5,[[982,638,3],[1041,650,3]],"连接南环与步道。"],["E9","蓝调西塔入口","w",5,[[778,457,3],[778,480,3],[765,508,3]],"地面过街后从裙楼边进入升降梯。"],["L1","蓝调西梯","l",3,[[765,508,3],[765,508,36]],"电梯垂直连接地面与连廊。"],["L2","蓝调东梯","l",3,[[864,510,3],[864,510,42]],"垂直换层，电梯不当作公路。"],["L3","蓝调南梯","l",3,[[858,609,3],[858,609,36]],"南栋步行落地。"],["S1","蓝调北廊","p",4.8,[[765,508,36],[795,498,37],[824,498,39],[864,510,42]],"上层通行，下层保留街道。"],["S2","蓝调南廊","p",4.8,[[864,510,42],[863,551,39],[858,609,36]],"独立步行层，保护商业街地面。"],["B1","蓝调东门","w",4.5,[[864,510,3],[864,545,3],[932,547,3],[982,558,3]],"伏地步行接入东岸。"],["B2","蓝调南门","w",4.5,[[858,609,3],[861,628,3],[850,643,3]],"由南环进入南塔。"],["H1","上桥引道","a",12,[[834,53,3],[882,65,7],[923,65,10.4],[982,53,15]],"抬高的独立上桥匝道，桥下横街保持 Y=3。"],["H2","东岸跨海桥","a",17,Un,"方案桥位。U1 引桥向海上延伸，跨湾后朝东南接远端，远端不算已开发街区。"],["H3","南侧外环","a",15,[[-692,"west"],[-692,521,11.1],[-685,602,16.5],[-659,653,18.8],[-596,691,20.6],[-511,695,21.5],[-422,694,22],[-342,698,24],[-171,704,23],[42,721,23],[347,741,23],[531,738,30],[602,737,30],[721,734,21],[862,729,13.5],[937,704,7.5],[970,672,4.4],[982,638,3]],"保留河堤与车站净空。两端需另做缓坡与匝道净空复查。"],["H4","南向高架接续","a",15,[[-342,698,24],[-342,780,22],[-342,870,19.5]],"原 V6 北端止于 Q3 上方，拟缩至南外环，保留南侧既有跨段。"],["R1","星见站轨道走廊","k",9,[[361,-226,31],[361,94,31],[397,198,31],[397,314,31],[381,349,32],[361,403,36],[361,517,41],[361,645,36],[323,695,34],[296,754,33],[296,951,31]],"沿星见大街中线预留高架。原站 30 米静态轨道继续保留，不能算作运营线路。"]].map(([e,t,o,a,r,s])=>({id:e,name:t,mode:o,width:a,path:r,note:s,status:"proposed"}));var{max:I3,min:d0,abs:Wn,sin:$7,cos:J7,hypot:K7}=Math,W3=-518,H3=146;function Hn(e){if(e<-1840||e>1167)return 560;if(e>=-379&&e<=-259)return 568;for(let t=1;t<Ko.length;t++){let[o,a]=Ko[t-1],[r,s]=Ko[t];if(e<=r){let i=a+(s-a)*(e-o)/(r-o);return 568+d0(1,I3(0,(-379-e)*.026,(e+259)*.046))*(i-568)}}return 568}function O3(e,t,o){if(e<W3-24||e>H3+30||t<498||t>689)return o;let a=Wn(t-Hn(e)),r=I3(0,d0(1,(e-W3+24)/21,(H3+30-e)/23,(22-a)/9));return o*(1-r)+d0(o,.94)*r}var{abs:In,cos:On,sin:Q1,min:x0,max:Qn}=Math,qe=e=>{let t=x0(1,Qn(0,e));return t*t*(3-2*t)},Q3=(e,t,o)=>e+(t-e)*o,Yn=e=>Q3(493,635+48*qe((e-1145)/135),qe((e-479)/264));function Zn(e,t){let o=In(t-Y(e))/pe(-e),a=Q1(e*.031+t*.014)*.59+Q1(t*.064-e*.027)*.316+.33*Q1(t*.103+e*.074);return Y(e,2)-.088-(.064+.095*Q1(-e*.79+t*.27))*qe((o-7)/8)+qe((o-11)/30)*a*.28+qe((e-897)/172)*qe((o-15)/119)*(10+4.2*a+.013*(e-986))}function Y3(e,t,o){if(e>=-605||e<=-1280||t<494||t>948)return o;let a=-e,r=Yn(a),s=t-r,i=qe((a-605)/96)*qe((1280-a)/45),n=qe((s+49)/48)*(1-qe((s-6)/x0(232,944-r)));if(n<=0||i<=0)return o;let l=Zn(a,r)-1.598;return Q3(o,l+x0(1,qe(s/22))*(2.3*Q1(e*.029-t*.012)+1.51*On(t*.07)+2.6),i*n)}var{abs:n1,min:ze,max:pt,hypot:Xn,cos:g0,sin:lt,floor:lu}=Math,Z3=e=>pt(0,ze(1,e)),Be=e=>Z3(e)**2*(3-2*Z3(e)),ft=(e,t,o)=>e+(t-e)*o,X3=(e,t,o,a,r,s,i=0,n=i)=>e+i>o&&e-i<a&&t+n>r&&t-n<s,_t=(e,t,o=0,a=o)=>X3(e,t,-1251,-624,-456,216,o,a)||X3(e,t,-1016,-755,144,380,o,a);function $n(e,t){let o=ze(Ot(e),Ot(t));for(let[a,r]of Xo)r>e&&r<t&&(o=ze(a,o));return o}function ea(e,t,o,a){let r=o/2,s=a/2;if(e-r<L3||_t(e,t,r,s))return!1;if(e+r<=$n(t-s,t+s)-2)return!0;if(e-r>=2051&&t-s>610&&t+s<4499){for(let i=0;i<=8;i++)for(let n=0;n<=8;n++)if(q3(e-r+o*n/8,t-s+a*i/8))return!1;return!0}return!1}var $3=(e,t,o,a,r,s)=>Xn(pt(0,o-e,e-a),pt(0,r-t,t-s));function J3(e,t){let o=-e,a=Y(o),r=n1(t-a),s=Y(o,2),i=2.057+.025*lt(e*.014)*g0(t*.021),n=1.64+(.42+.22*lt(t*.018))*lt(e*.013+t*.005)+.32*lt(e*.043-t*.005),l=Be((o-368)/198)*(1-Be((n1(t-419)-241)/196)),u=s-.225-ze(1.17,r*.025),v=Be((n1(t)-2575)/1360),f=ft(i,n,l);f=ft(f,u,Be((o-118)/288)*(1-Be((r-5)/109))),f=ft(f,1.6+lt(e*.017)*.14,Be((e-Ot(t)+39)/37));let c=Be((-t-1908)/866),p=Be((t-2635)/827),h=Math.exp(-((t+3042+254*lt(e*.0049))**2)/412e3)+.731*Math.exp(-((t-3900)**2)/73e4),y=(c+p)*(1-Be((e-Ot(t)+453)/421)),w=31+21*lt(e*.0051)**2+22*g0(t*.0085+e*.0051)+141*h+14*lt(t*.017)*g0(e*.008)+6*lt(e*.036-t*.017);f=ft(f,2.06+y*ze(330,pt(-.27,w)),v+.4*(1-v)*c);let x=$3(e,t,-1009,-764,128,379);f=ft(f,2.64,1-Be(x/19));let d=$3(e,t,-1235,-640,-444,66);return f=ft(f,-5.06,1-Be(d/32)),O3(e,t,f)}function uu(e){let t=new Map;e.traverse(a=>{if(!a.isMesh||a.name!=="Ridge")return;let r=a.geometry.getAttribute("position");for(let s=0;s<r.count;s++){if(n1(r.getZ(s))>.001)continue;let i=438-r.getX(s),n=r.getY(s)+18;t.set(i,ze(t.get(i)??1e6,n))}});let o=[...t].sort((a,r)=>a[0]-r[0]);if(o.length<50)throw Error("D12–West missing the exposed guest boundary");return o}var Jn=(e,t)=>{if(t<=e[0][0])return e[0][1];if(t>=e.at(-1)[0])return e.at(-1)[1];let o=0,a=e.length-1;for(;a-o>1;){let r=o+a>>1;t<e[r][0]?a=r:o=r}return ft(e[o][1],e[a][1],(t-e[o][0])/(e[a][0]-e[o][0]))};function c1(e,t,o){let a=t<-2860?S3(e,t,J3(e,t)):Y3(e,t,J3(e,t));if(!o?.length)return a;let r=72+(154+ze(724,n1(t-438)*.215))*Be((n1(t-438)-765)/420);if(e>=-1280+r)return a;let s=Jn(o,t),i=Be((e+1280)/r);return ft(s,a,i)}var ut=(e,t,o)=>Array.from({length:Math.ceil((t-e)/o)},(a,r)=>e+r*o),K3=e=>[...new Set(e)].sort((t,o)=>t-o);function Kn(e,t=[]){let o=K3([-12e3,...ut(-11975,-5900,84),...ut(-5900,-3180,42),...ut(-3220,-550,30),...ut(-550,770,10),...ut(512,667,2.66),...ut(770,3180,24),...ut(3180,8610,101),12e3,...It.map(v=>v[1]),...t.map(v=>v[0]),-456,-444,66,121,138,216,352,378,429,432.95,438,443.05,448,510,515,620,631]),a=Array.from({length:149},(v,f)=>(f+1)/150),r=K3([-1280,-1278,-1274,-1268,-1261,...ut(-1251,-615,9),-1240,-1235,-620,-604,-599,...ut(-592,912,16),127,128,129,136,144,145,147,920,945,965]),s=r.length+a.length+4,i=new Float32Array(3*s*o.length),n=[];for(let v=0;v<o.length;v++){let f=o[v],c=Ot(f);for(let p=0;p<s;p++){let h=p<r.length?r[p]:p<s-4?ft(r.at(-1),c-18,a[p-r.length]):p===s-4?c-18:p===s-3?c-6:p===s-2?c-1.8:c,y=p===s-1?1.16:p===s-2?2.12:c1(h,f,t),w=v*s+p;if(p&&h<=i[w*3-3])throw Error("bad mainland strip "+h+" / "+f);i[3*w]=h,i[3*w+1]=y,i[3*w+2]=f,p&&v&&n.push(w-s-1,w-1,w,w,w-s,w-s-1)}}let l=new e.BufferGeometry,u=P3(i,n,(v,f)=>c1(v,f,t));return l.setAttribute("position",new e.BufferAttribute(u.verts,3)),l.setIndex(u.index),l.computeVertexNormals(),l.name=St+" / mainland",l.userData={district:St,summitSamples:u.extra,rows:o.length,cols:s,first:o[0],last:o.at(-1),edge:t.length},l}function e2(e,t,o=!1){let a=[],r=[];for(let[i,n,l]of o?[...t,t[0]]:t){let u=a.length/3;a.push(i,l,n,i,-8.25,n),u&&r.push(u-2,u,u+1,u-2,u+1,u-1)}let s=new e.BufferGeometry;return s.setAttribute("position",new e.Float32BufferAttribute(a,3)),s.setIndex(r),s.computeVertexNormals(),s.name=St+" / quay",s}function fu(e,t=[],o=null){let a=o||Kn(e,t),r=a.getAttribute("position"),s=a.userData.cols,i=[];for(let n=s-1;n<a.userData.rows*s;n+=s)i.push([r.getX(n),r.getZ(n),r.getY(n)]);return{land:a,quay:e2(e,i),far:$o(e),farQuay:e2(e,ct.map(([n,l])=>[n,l,2.06]),!0),sea:R3(e)}}function pu(e){let t=0,o=0,a=e.parts.length,r=s=>s.lakeAttachment||!(s.x<-600&&_t(s.x,s.z,ze(7,s.w*.5),ze(8,s.d*.5)));e.parts=e.parts.filter(r),t=a-e.parts.length;for(let s of e.sheets){if(!/西郊農園|城西 · 地势/.test(s.name))continue;let i=s.item,n=i.indices,l=i.positions,u=[];for(let v=0;v<n.length;v+=3){let f=n[v]*3,c=n[v+1]*3,p=n[v+2]*3,h=ze(l[f],l[c],l[p]),y=pt(l[f],l[c],l[p]),w=ze(l[f+2],l[c+2],l[p+2]),x=pt(l[f+2],l[c+2],l[p+2]);if(_t((h+y)/2,(w+x)/2,(y-h)/2,(x-w)/2)){o++;continue}u.push(n[v],n[v+1],n[v+2])}i.indices=u}return{parts:t,triangles:o}}function vu(e,t){let o=t.outer,a=t.water-2.96,r=e.getAttribute("position"),s=e.userData.cols,i=0;for(let n=1;n<e.userData.rows-1;n++){let l=r.getZ((n-1)*s),u=r.getZ((n+1)*s);if(l>229||u<-455)continue;let v=1/0,f=-1/0;for(let c=1;c<o.length;c++){let p=o[c-1],h=o[c];if(h[2]<p[2]){let m=p;p=h,h=m}if(u<p[2]||l>h[2])continue;let y=h[2]-p[2],w=h[0]-p[0],x=y<1e-9?p[0]:p[0]+w*pt(0,(l-p[2])/y),d=y<1e-9?h[0]:p[0]+w*ze(1,(u-p[2])/y);v=ze(v,x,d),f=pt(f,x,d)}for(let[c,p]of t.inflow||[])c[2]<l-1||c[2]>u+1||(v=ze(v,c[0],p[0]),f=pt(f,c[0],p[0]));if(!(v>f))for(let c=1;c<s-1;c++){let p=n*s+c;r.getX(p-1)>f+.02||r.getX(p+1)<v-.02||r.getY(p)<=a+.001||(r.setY(p,a),i++)}}r.needsUpdate=!0,e.computeVertexNormals(),e.userData.inlet={changed:i,water:t.water,clearance:2.96}}function ec(e,t=14){let o=[];for(let a=1;a<e.length;a++){let r=e[a-2]||e[a-1],s=e[a-1],i=e[a],n=e[a+1]||e[a],l=Math.max(2,Math.ceil(Math.hypot(i[0]-s[0],i[1]-s[1])/t));for(let u=0;u<l;u++){let v=u/l,f=v*v;o.push(i.map((c,p)=>s[p]+.5*v*(c-r[p]+v*(2*r[p]-5*s[p]+4*c-n[p])+f*(3*s[p]-r[p]-3*c+n[p]))))}}return o.push(e.at(-1)),o}var t2=[["N1","丘北上行",17.4,[[-595,308,19.5],[-571,276,20],[-503,193,23],[-491,76,27],[-526,-68,29],[-476,-212,26],[-391,-282,22],[-324,-302,19.5]]],["N2","商务北环线",21.8,[[566,-302,19.5],[546,-351,21.5],[508,-428,24.5],[367,-505,27],[178,-534,29],[85,-633,30],[44,-766,30],[77,-907,32],[224,-1036,30],[509,-1042,27],[662,-1102,25],[731,-1247,23],[732,-1511,20],[650,-1696,17],[639,-1780,13],[669,-1910,6],[696,-1970,3]]],["N3","南町連絡道",17.1,[[566,1220,19.5],[611,1256,21],[727,1278,24],[852,1334,25],[894,1479,25],[855,1628,24],[731,1771,21],[637,1878,19.5],[622,1923,19.5]]],["N4","南町外堀",17.2,[[-342,1275,19.5],[-294,1247,21.5],[-212,1240,27],[-64,1283,31],[42,1274,30],[251,1132,30],[453,1119,24],[553,1192,20.7],[566,1220,19.5]]]].map(([e,t,o,a])=>({id:e,name:t,mode:"a",width:o,path:ec(a)}));var{hypot:X1,min:ta,max:Z1,sqrt:ku,abs:zu,atan2:Du,cos:Fu,sin:Eu,PI:Pu}=Math,tc=([e,t,o])=>t==="west"?[e,Y(-e),Y(-e,2)]:[e,t,o],$1=U3.filter(e=>/^(E[1-9]|H[1-4]|B[12]|S[12]|L[1-3]|QW|QE|QP|SW)$/.test(e.id)).map(e=>({...e,path:e.path.map(tc)})),oc=[...G3,Jo],l1=(e,t,o)=>({id:e,mode:"a",width:t,path:o}),Y1=(e,t,o,a,r=19.5,s=3)=>Array.from({length:17},(i,n)=>{let l=n/16;return[e+l*o,t+l*a,r+(s-r)*l*l*(3-2*l)]}),ac=[l1("V3w",26,Y1(-885,1923,-273,0)),l1("V3e",26,Y1(885,1923,273,0)),l1("V5n",22,Y1(-595,308,0,-279)),l1("V5s",22,[[-595,517,19.5],[-595,558,19.5],[-595,604,19.78],[-595,649,20.28],[-596,691,20.6]]),l1("V8n",26,[[566,-302,19.5],...Y1(566,-489,0,-296)]),l1("V9n",26,[[-324,-302,19.5],...Y1(-324,-489,0,-296)])],u1=[...$1.filter(e=>e.mode!=="l"),...ac,...t2],Au=u1.flatMap(e=>e.path.slice(1).map((t,o)=>[e.path[o],t,e.width/2,e.id])),s2=(e,t)=>X1(t[0]-e[0],t[1]-e[1]),o2=(e,t)=>{let o=s2(e,t);return[(t[0]-e[0])/o,(t[1]-e[1])/o]};function Cu(e,t,o,a){let r=a[0]-o[0],s=a[1]-o[1],i=ta(1,Z1(0,((e-o[0])*r+(t-o[1])*s)/(r*r+s*s||1)));return X1(e-o[0]-r*i,t-o[1]-s*i)}function Bu(e,t,o,a,r=0){let s=o/2+r,i=a/2+r;for(let n of oc)if(e+s>n.x0&&e-s<n.x1&&t+i>n.z0&&t-i<n.z1)return n.id;return""}function Mu(e,t,o){for(let a of j3){if(a.area==="bridge")continue;if(!ea(a.x,a.z,a.w+10,a.d+10))throw Error("Wet site "+a.name);let r=t.length;e(a.x,a.z,a.y-3,a.w,a.d,a.area==="blue"?2:0);let s=o.at(-1);s.site=a.name,s.area=a.area;for(let i of t.slice(r))i.site=a.area,i.landmark=a.name,a.area==="blue"?((i.style===1||i.style===5)&&(i.color=3693958),i.style===2&&(i.color=6865663)):i.style===2&&i.h<4&&(i.color=a.x===742?16758127:9422310)}}function sc(e){let t=e.path,o=0;return t.map((a,r)=>{r&&(o+=s2(t[r-1],a));let s=o2(t[Z1(0,r-1)],t[Z1(1,r)]),i=o2(t[ta(r,t.length-2)],t[ta(r+1,t.length-1)]),n=Z1(.29,1+s[0]*i[0]+s[1]*i[1]);return{s:o,p:a,n:[-(s[1]+i[1])/n,(s[0]+i[0])/n],u:i}})}var a2=(e,t,o)=>e.map((a,r)=>a+o*(t[r]-a));function vt(e){let t=sc(e),o=t.at(-1).s;function a(i){let n=1;for(;n<t.length-1&&t[n].s<i;)n++;let l=t[n-1],u=t[n],v=(i-l.s)/(u.s-l.s);return{p:a2(l.p,u.p,v),n:a2(l.n,u.n,v),u:l.u}}let r=(i,n=0,l=0)=>{let{p:u,n:v}=a(i);return[u[0]+v[0]*n,u[2]+l,u[1]+v[1]*n]};return{pts:t,end:o,local:a,at:r,nearest:(i,n)=>{let l=1/0,u=0;for(let v=1;v<t.length;v++){let f=t[v-1],c=Z1(f.s,ta(t[v].s,f.s+(i-f.p[0])*f.u[0]+(n-f.p[1])*f.u[1])),p=r(c),h=X1(i-p[0],n-p[2]);h<l&&(l=h,u=c)}return{station:u,miss:l}}}}function Su(e){let{quad:t,geometry:o}=ks(e);function a(s,i,n,l,u,v=0){let f=i[0]-s[0],c=i[2]-s[2],p=i[1]-s[1],h=X1(f,c),y=X1(h,p);if(y<1e-5)return;let w=h?f/h:1,x=h?c/h:0,d=(_,P,z)=>[_[0]-x*.5*n*P-w*z*l*.5*p/y,_[1]+z*l*.5*h/y,_[2]+w*.5*n*P-x*z*l*.5*p/y],m=d(s,-1,-1),g=d(s,-1,1),b=d(s,1,1),k=d(s,1,-1),D=d(i,-1,-1),F=d(i,-1,1),E=d(i,1,1),C=d(i,1,-1);t(g,b,E,F,u,v),t(k,m,D,C,u,v),t(m,g,F,D,u,v),t(b,k,C,E,u,v),t(m,k,b,g,u,v),t(D,F,E,C,u,v)}return{bar:a,quad:t,geometry:o,post:([s,i,n],l,u,v,f=0,c=l)=>a([s,i,n],[s,i+u,n],l,c,v,f)}}function _u(){return u1.filter(e=>e.id==="H2"||e.id==="H3"||e.id.startsWith("V")||e.id.startsWith("N")).map(e=>{let t=vt(e);return{id:e.id,survey:t,span:t.end,x:0,y:0,z:0,along:!1}})}var{abs:oa,min:y0,max:rc}=Math,K1=36,z0=vt(u1.find(e=>e.id==="H3")),[f1,r2,i2]=z0.at(K1,0),n2=z0.at(K1,-1),ic=n2[2]-i2;if(oa(n2[0]-f1-1)>1e-6)throw Error("H3 landing moved");var nc=(z0.at(K1+.12)[1]-r2)/.12,J1=e=>Y(-e)+3.5*pe(e),aa=e=>e*e*(3-2*e),p1=(e,t,o)=>e+(t-e)*o,eo=e=>i2+(e-f1)*ic,cc=(e,t)=>(t-J1(e))/(eo(e)-J1(e)),sa=e=>aa(rc(0,y0(1,(e-.031)/.903))),b0=e=>p1(4,6.97,sa(e)),w0=e=>p1(5.11,7.5,sa(e)),k0=e=>p1(.043,.004,sa(e));function c2(e,t){let o=fe(e)+.009,a=eo(e)-J1(e);return p1(o,r2,aa(t))+a*t*(1-t)*(.019*(1-t)-nc*t)}function to(e,t){if(oa(e-f1)>7.525||t<435.7||t>472.75)return null;let o=cc(e,t);if(o<-4e-4||o>1.0001)return null;let a=oa(e-f1),r=w0(o);if(a>r+.012)return null;let s=b0(o),i=a>s;return{name:"H3",mode:"a",walk:i,y:c2(e,o)+(i?k0(o):0),d:a,edge:r,w:s,t:o}}function l2(e,t,o=0){return oa(e-f1)<8.42+o&&t>J1(e)-o-1&&t<541+o}function u2(e){let t=ie(),o=ie(),a=t.face,r=o.face;e.push({item:t,name:"D04 · 东麓南环引道",floor:!0},{item:o,name:"D04 · 南环匝道护栏",floor:!1});let s=(i,n,l=0)=>{let u=f1+n,v=p1(J1(u),eo(u),i);return[u,c2(u,i)+l,v]};for(let i=0,n=64;i<n;i++){let l=i/n,u=(i+1)/n,v=(i+.5)/n,f=(m,g=0)=>s(l,m,g),c=(m,g=0)=>s(u,m,g),p=b0(l),h=b0(u),y=w0(l),w=w0(u),x=k0(l),d=k0(u);if(a(f(-p),c(-h),c(h),f(p),3291976,11),i>7){let m=p1(.064,.207,sa(v));a(f(-m,.014),c(-m,.014),c(m,.014),f(m,.014),15838536,13)}r(f(-y,-1.94),f(y,-1.94),c(w,-1.94),c(-w,-1.94),5464945,0,!1);for(let m of[-1,1]){if(i>0&&a(f(m*(p-.19),.012),c(m*(h-.19),.012),c(m*(h-.04),.012),f(m*(p-.04),.012),14407880,13),a(f(m*p,-.013),c(m*h,-.013),c(m*h,d),f(m*p,x),11974827,12,!1),a(f(m*p,x),c(m*h,d),c(m*w,d),f(m*y,x),9604485,12),r(f(m*y,x),c(m*w,d),c(m*w,-1.95),f(m*y,-1.95),6711139,0,!1),v>.35&&i%14<5){let k=p*.53,D=h*.53;a(f(m*(k-.072),.012),c(m*(D-.072),.012),c(m*(D+.072),.012),f(m*(k+.072),.012),14407883,13)}if(i<10)continue;let g=aa(y0(1,(l-.155)*4.8)),b=aa(y0(1,(u-.155)*4.8));r(f(m*(y-.21),x),c(m*(w-.21),d),c(m*(w-.21),.96*b+d),f(m*(y-.21),.96*g+x),11841443,12,!1),r(f(m*y,x),c(m*w,d),c(m*w,.96*b+d),f(m*y,.96*g+x),7963532,0,!1),r(f(m*y,.96*g+x),c(m*w,.96*b+d),c(m*(w-.21),.96*b+d),f(m*(y-.21),.96*g+x),14735556,12)}}}var f2=[{name:"高校后门",s:39.1667,world:[-963.8,.26,50.55],towardLand:[0,0,1],outer:[-963.8,.381,72.43],role:"pedestrian"},{name:"旧堤",s:83.3666,world:[-919.6,.26,50.55],towardLand:[0,0,1],outer:[-919.6,.381,72.43],role:"reserved"},{name:"东岸",s:163.1666,world:[-839.8,.2694,50.55],towardLand:[0,0,1],outer:[-839.8,.3904,72.43],role:"reserved"},{name:"山脚",s:1448.3236,world:[-1196.7229,2.8334,-63.5112],towardLand:[-.7831,0,.6219],outer:[-1213.8568,2.9544,-49.9037],role:"reserved"},{name:"东麓",s:370.279,world:[-687.2793,1.4364,-43.4307],towardLand:[.9993,0,.0371],outer:[-665.4143,1.5574,-42.62],role:"reserved"}];var{hypot:Vt,abs:de,min:ra,max:Ze,floor:v1,ceil:F0}=Math,oo=f2,h1=(e,t)=>e<-607&&e>-1279.9&&t>-458&&t<508,ao=(e,t)=>e>=-1252&&e<=-623&&t>=-457&&t<218||e>=-1015&&e<-751&&t>140&&t<381;var D0=v3,Lt=4.065,v2=(e,t=0)=>de(e+1200)<4+t||de(e+692)<4+t;function m2(e){let[t,o,a]=e.world,r=e.outer[0]-t,s=e.outer[2]-a,i=Vt(r,s),n=r/i,l=s/i;return{x:t,y:o,z:a,fx:n,fz:l,d:i,point:(u,v=0)=>[t+n*u-l*v,a+l*u+n*v],local:(u,v)=>[(u-t)*n+(v-a)*l,(v-a)*n-(u-t)*l]}}var E0=oo.slice(1).map(m2),m1=16,h2=new Map,d2=new Map,x2=(e,t)=>v1(e/m1)+v1(t/m1)*1e4;function g2(e,t,o,a,r){let[s,i]=o,[n,l]=a;for(let u=v1((ra(s,n)-r)/m1);u<=v1((Ze(s,n)+r)/m1);u++)for(let v=v1((ra(i,l)-r)/m1);v<=v1((Ze(i,l)+r)/m1);v++){let f=u+v*1e4;e.has(f)||e.set(f,[]),e.get(f).push(t)}}var[uc,fc,pc]=a1.translation,vc=(e,t=0)=>{let o=Lo(e),[a,r,s]=c0(o,t,de(t)>4.05?.123:0);return[a+uc,s+pc,r+fc]},p2=[];for(let e=0,t=F0(D0);e<=t;e++){let o=D0*e/t,a=vc(o);if(e){let r=p2.at(-1),s=a[0]-r[0],i=a[1]-r[1],n=Vt(s,i);g2(d2,{a:r,u:s/n,v:i/n,len:n,dy:a[2]-r[2],s:o-D0/t},r,a,9)}p2.push(a)}function Nt(e,t){let o=d2.get(x2(e,t));if(!o)return null;let a=80,r,s,i;for(let n of o){let l=e-n.a[0],u=t-n.a[1],v=ra(n.len,Ze(0,n.u*l+n.v*u)),f=(l-v*n.u)**2+(u-v*n.v)**2;f<a&&(r=n.v*l-n.u*u,a=f,s=v,i=n)}return i?{name:"D04/Aonagi",label:"青凪湖 · 环湖大道",offset:r,s:i.s+s,y:i.a[2]+s/i.len*i.dy+(de(r)>4.05?.123:0)}:null}function y2(e,t,o){if(t>=11.6)return 0;let[a,r]=e.point(3.81,o),s=Nt(a,r);return s?(s.y-(de(s.offset)>4.05?.123:0)-e.y)*(1-he((t-4.02)/7.58)):0}function d1(e,t){let o=m2(e),a=[],r=[],s={id:t,portal:e,points:a,heights:r,axis:o,rows:[],w:2.955,side:1.11};function i(n,l){let u=a.at(-1);a.push([n,l,u?u[2]+Vt(n-u[0],l-u[1]):0])}return s.grade=(n,l=0)=>(r.push([a.at(-1)[2],n,l]),s),s.line=(n,l)=>{let[u,v]=a.at(-1),f=F0(Vt(u-n,v-l)/.98);for(let c=1;c<=f;c++)i($(u,n,c/f),$(v,l,c/f));return s},s.turn=(n,l,u,v,f,c)=>{let[p,h]=a.at(-1),y=Ze(25,F0((Vt(n-p,l-h)+Vt(u-n,v-l)+Vt(f-u,c-v))/.884));for(let w=1;w<=y;w++){let x=w/y,d=1-x;i(d**3*p+3*d*d*x*n+3*d*x*x*u+x**3*f,d**3*h+3*d*d*x*l+3*d*x*x*v+x**3*c)}return s},s.endAtX4=n=>(s.x4=n,s.line(n,ve(n,s.walk?5.5:3.5)).grade(fe(n)+(s.walk?.043:.009)).finish()),s.finish=()=>{let n=s.end=a.at(-1)[2];function l(u){let v=1;for(;v<r.length-1&&r[v][0]<u;)v++;let[f,c,p]=r[v-1],[h,y,w]=r[v],x=Wt((u-f)/(h-f));return $(c,y,he(x))+(h-f)*x*(1-x)*(p*(1-x)-w*x)}for(let u=0;u<a.length;u++){let[v,f,c]=a[u],p=a[Ze(0,u-1)],h=a[ra(a.length-1,u+1)],y=Vt(h[0]-p[0],h[1]-p[1]),w=(p[1]-h[1])/y,x=(h[0]-p[0])/y,d=s.x4?he((c-n+15.6)/15.6):0,m=s.walk?1.62:$(s.w,4,d),g=l(c),b=s.walk?0:s.cross?.082:c<21.88?$(.123,.121,he((c-7)/2))-(g-o.y)*(1-he((c-10)/11.88))+he((c-10)/11.88)*(.083-.121):$(.083,.034,d),k={x:v,z:f,s:c,nx:w,nz:x,blend:d,w:m,curb:b,y:g};k.world=(D,F=0)=>{let E=v+w*D,C=f+x*D,_=s.walk?5.5:3.5,P=!s.walk&&!s.cross&&c<11.6?y2(o,c,D):0;return[E,g+F+P+(d?d*(fe(E)-fe(v)):0),C+(d?d*(ve(E,_)-ve(v,_)):0)]},s.rows.push(k),u&&g2(h2,{a:s.rows[u-1],b:k,r:s},p,a[u],17)}return s},t==="D04-J"?(s.cross=!0,s.w=2.62,s.side=.805,i(o.x,o.z),s.grade(o.y)):t==="D04-T"?(s.walk=!0,s.side=0,i(o.x,o.z),s.grade(o.y)):(i(...o.point(3.88)),s.grade(o.y+.002),s.line(...o.point(7.3)).grade(o.y+.015,.006),s.line(...o.point(o.d)).grade(e.outer[1],0)),s}var ia=3.51,b2=d1(oo[3],"D04-W");b2.turn(-1227,-39.47,-1236,-31,-1236,-9).grade(3.57,.029).line(-1236,102).grade(6.426,.031).turn(-1236,181,-1200,202,-1200,282).grade(11.66,.045).line(-1200,396).grade(17.53,.032).endAtX4(-1200);var w2=d1(oo[4],"D04-E");w2.turn(-649,-42.01,-641,-34,-641,-13).grade(2.079,.019).line(-641,100).grade(ia).line(-641,113.575).line(-641,114.38).line(-641,119.62).line(-641,120.425).line(-641,133).grade(ia).line(-641,218).grade(3.753,.006).turn(-641,257,-692,293,-692,342).grade(4.472,.0075).endAtX4(-692);var me=76.135,mt=1.005;function mc(e,t){if(e<-815){let o=e<-880;return o&&e<-919.6?!1:de(e+(o?919.6:839.8))<=2.955+mt&&t<=me&&Ze(0,de(e+(o?919.6:839.8))-2.955)+Ze(0,me-2.62-t)<mt+.003}return e<-641&&e>=-645.065&&de(t-117)<3.425&&Ze(0,-643.955-e)+Ze(0,de(t-117)-2.62)<mt+.003}var P0=d1(oo[1],"D04-L");P0.line(-919.6,me-2.62-mt).line(-919.6,me-2.62).line(-919.6,me).grade(.381).finish();var A0=d1(oo[2],"D04-R");A0.line(-839.8,me-2.62-mt).line(-839.8,me-2.62).line(-839.8,me).grade(.3904).finish();var k2=d1({name:"南岸连接道",world:[-923.665,.381,me],outer:[-922.665,.381,me]},"D04-J");k2.line(-915.535,me).grade(.381).line(-881,me).grade(.894).line(-843.865,me).grade(.3904).line(-835.735,me).grade(.3904).line(-810,me).grade(2.083,.05).line(-786,me).grade(3.548,.065).turn(-777,me,-772,74.12,-763,74.12).grade(5.017,.071).line(-749,74.12).grade(5.981,.051).turn(-726,74.12,-731.5,117,-699,117).grade(6.588,-.031).line(-649,117).grade(ia).line(-645.065,117).line(-643.955,117).line(-641,117).grade(ia).finish();var z2=d1({world:[-918,10,352],outer:[-918,10,353],name:"旧镇南口"},"D04-T");z2.line(-918,380).grade(10,.002).endAtX4(-918);var x1=[b2,w2,P0,A0,z2,k2];function Xe(e,t,o=0,a=null){let r=h2.get(x2(e,t));if(!r)return null;let s=1/0,i,n,l;for(let x of r){let{a:d,b:m,r:g}=x;if(g===a)continue;let b=e-d.x,k=t-d.z,D=m.x-d.x,F=m.z-d.z,E=o+Ze(d.w,m.w)+g.side+.04;if(de(b)>E+1.5||de(k)>E+5.9)continue;let C=Wt((b*D+k*F)/(D*D+F*F));if(x.r.x4&&d.blend>0&&t>ve(e,g.walk?5.5:3.5)+.025&&o<=0)continue;let _=C;if(d.blend>0)for(let M=0;M<3;M++)_=Wt((t-d.z-$(d.blend,m.blend,_)*(ve(e)-ve(d.x)))/F);let P=$(d.nx,m.nx,_),z=$(d.nz,m.nz,_),A=P*b+z*k;if(de(A)>E)continue;let V=(k-_*F-(d.blend?$(d.blend,m.blend,_)*(ve(e)-ve(d.x)):0))*P-(b-_*D)*z;if(o<=0&&de(V)>(!d.s||m.s===g.end?.042:.125))continue;let q=A*A+V*V;q>(E+.013)**2||q>=s||(s=q,i=x,n=_,l=A)}if(!i)return null;let{a:u,b:v,r:f}=i,c=$(u.s,v.s,n),p=$(u.w,v.w,n),h=de(l),y=mc(e,t)||f.cross&&t<=me&&(de(e+839.8)<2.96||de(e+919.6)<2.96)||(f===P0||f===A0)&&t>=me-2.62||f.id==="D04-E"&&de(t-117)<2.634&&e<=-641,w=!y&&h>p?$(u.curb,v.curb,n):0;return{r:f,s:c,w:p,nx:$(u.nx,v.nx,n),nz:$(u.nz,v.nz,n),offset:l,name:f.id,label:"青凪湖 · "+f.portal.name,y:$(u.y,v.y,n)+w+(!f.walk&&!f.cross?y2(f.axis,c,l):0)+(u.blend?$(u.blend,v.blend,n)*(fe(e)-fe(u.x)):0),walk:f.walk||h>p&&!y}}function Qu(e,t,o=0){if(l2(e,t,o))return!0;if(!h1(e,t))return!1;let a=Xe(e,t,o);return!!a&&(!a.r.x4||t<ve(e,2.85))}var[Qt,so,g1]=a1.translation,{abs:na,min:qt,max:Yt}=Math,ca=23.06,hc=E0.map(e=>{let t=[e.point(3.854,Lt),e.point(3.854,-Lt),e.point(ca,Lt),e.point(ca,-Lt)],o=e.x-Qt,a=e.y-so,r=e.z-g1;return{x0:qt(...t.map(s=>s[0]))-Qt,x1:Yt(...t.map(s=>s[0]))-Qt,z0:qt(...t.map(s=>s[1]))-g1,z1:Yt(...t.map(s=>s[1]))-g1,y0:a-.064,y1:a+7.3,X:o,Y:a,Z:r,...e}});function D2(e,t){let o=e.attributes.position,a=e.index.array,{x0:r,x1:s,y0:i,y1:n,z0:l,z1:u,X:v,Y:f,Z:c,fx:p,fz:h}=t,y=e.boundingBox;if(y&&(y.max.x<r||y.min.x>s||y.max.z<l||y.min.z>u||y.max.y<i||y.min.y>n))return 0;let w=Object.entries(e.attributes).map(([z,A])=>({name:z,data:A,size:A.itemSize,tail:[]})),x=[],d=[],m=o.count,g=m,b=z=>({id:z,x:o.getX(z),y:o.getY(z),z:o.getZ(z),src:[[z,1]]});function k(z,A,V){return{x:z.x+(A.x-z.x)*V,y:z.y+(A.y-z.y)*V,z:z.z+(A.z-z.z)*V,src:[...z.src.map(([q,M])=>[q,M*(1-V)]),...A.src.map(([q,M])=>[q,M*V])]}}function D(z){if(z.id!==void 0)return z.id;for(let{data:A,size:V,tail:q}of w)for(let M=0;M<V;M++){let L=0;for(let[X,H]of z.src)L+=H*A.array[X*V+M];q.push(A.normalized?Math.round(L):L)}return z.id=g++}let F=t.planes??[z=>(z.x-v)*p+(z.z-c)*h-3.889,z=>ca-(z.x-v)*p-(z.z-c)*h,z=>Lt-(z.x-v)*h+(z.z-c)*p,z=>Lt+(z.x-v)*h-(z.z-c)*p,z=>z.y-i,z=>n-z.y];for(let z=0;z<a.length;z+=3){let A=a[z],V=a[z+1],q=a[z+2];if(Yt(o.getX(A),o.getX(V),o.getX(q))<r||qt(o.getX(A),o.getX(V),o.getX(q))>s||Yt(o.getZ(A),o.getZ(V),o.getZ(q))<l||qt(o.getZ(A),o.getZ(V),o.getZ(q))>u||Yt(o.getY(A),o.getY(V),o.getY(q))<i||qt(o.getY(A),o.getY(V),o.getY(q))>n)continue;let M=[b(A),b(V),b(q)],L=[];for(let X of F){let H=[],ue=[],J=M.at(-1),G=X(J);for(let K of M){let B=X(K);if(B>=0!=G>=0){let S=k(J,K,G/(G-B));H.push(S),ue.push(S)}B>=0?H.push(K):ue.push(K),J=K,G=B}if(ue.length>2&&L.push(ue),M=H,M.length<3)break}if(!(M.length<3)){x.push(z);for(let X of L)for(let H=1;H<X.length-1;H++)d.push(D(X[0]),D(X[H]),D(X[H+1]))}}if(!x.length)return 0;let E=g>=65535?Uint32Array:Uint16Array,C=new E(a.length-3*x.length+d.length),_=0,P=0;for(let z of x)C.set(a.subarray(P,z),_),_+=z-P,P=z+3;C.set(a.subarray(P),_),C.set(d,C.length-d.length);for(let{name:z,data:A,size:V,tail:q}of w)if(q.length){let M=new A.array.constructor(g*V);M.set(A.array),M.set(q,m*V),e.setAttribute(z,new bt(M,V,A.normalized))}return e.setIndex(new bt(C,1)),x.length}var F2=[];{let e=x1.find(i=>i.cross),t=e.rows,o=e.w+e.side+.022,a=(i,n)=>{let l=t[i];return[l.x+l.nx*n*o-Qt,l.z+l.nz*n*o-g1]},r=([i,n],[l,u])=>{let v=l-i,f=u-n;return c=>v*(c.z-n)-f*(c.x-i)},s=(i,n)=>{for(let l of[-1,1]){let u=a(i,l),v=a(n,l),f=r(u,v),c=.012*Math.hypot(u[0]-v[0],u[1]-v[1]);for(let p=i+1;p<n;p++){let[h,y]=a(p,l);if(na(f({x:h,z:y}))>c)return!1}}return!0};for(let i=0;i<t.length-1&&t[i].x<-702;){let n=i+1;for(;n+1<t.length&&s(i,n+1);)n++;let l=[a(i,-1),a(n,-1),a(n,1),a(i,1)],u=l.map(h=>h[0]),v=l.map(h=>h[1]),f=qt(...t.slice(i,n+1).map(h=>h.y))-so-.16,c=14-so,p=l.map((h,y)=>{let w=l[(y+1)%4],x=r(h,w),d=y%2===1?.004*Math.hypot(h[0]-w[0],h[1]-w[1]):0;return m=>x(m)+d});p.push(h=>h.y-f,h=>c-h.y),F2.push({x0:qt(...u)-.005,x1:Yt(...u)+.005,z0:qt(...v)-.005,z1:Yt(...v)+.005,y0:f,y1:c,planes:p}),i=n}}function C0(e,t,o){if(!e||t!=="horizon"&&!t.startsWith("lake:")||/^lake:(flow|pool|boats)$/.test(t))return;let a=e.models.get(t);if(!a||a.userData.linked)return;a.userData.linked=!0;let r=[0,0,0,0,0];a.traverse(s=>{if(!s.isMesh||!s.geometry.index)return;let i=s.geometry;if(i.boundingBox||i.computeBoundingBox(),t!=="horizon")for(let n=0;n<4;n++)r[n]+=D2(i,hc[n]);if(t==="horizon"&&s.userData.unityId===1861407079||t==="lake:land"||t==="lake:lane")for(let n of F2)t==="lake:lane"&&n.x0+Qt>-830||(r[4]+=D2(i,n))}),r.some(Boolean)&&(o[t]=r)}function E2(e){let t=[];for(let o of e.ground.all)if(/^(bridge garden|bench|bridge landing rail|back hedge|service pole)$/.test(o.name))for(let a of E0){let[r,s]=a.local(o.x+Qt,o.z+g1),i=na(a.fz*o.c+a.fx*o.s)*o.w+na(a.fx*o.c-a.fz*o.s)*o.d;r<4.015||r>ca||na(s)+i>Lt-.001||o.top+so<a.y-.064||o.bottom+so>a.y+7.3||(t.push([o.name,+(o.x+Qt).toFixed(3),+(o.z+g1).toFixed(3)]),o.bottom=o.top=-1e5)}return t}var{abs:Te,min:r8,max:i8,hypot:dc}=Math,ae={town:null,pending:!1,stats:{trim:{},landing:[],loads:0},errors:[]};async function c8(e,t){globalThis.aonagiFile=xs;let[{createD04:o},{installSchool:a}]=await Promise.all([import("./part-24SNSIVA.js"),import("./part-LFZDQ2AU.js")]),r={...e.U,viewport:{value:new ps(1280,720)}},s=await o({base:"./",lake:!0,horizon:!0,backdrop:!1,shared:r,translation:a1.translation,onLoad:d=>{ae.stats.loads++,C0(ae.town,d,ae.stats.trim),Sa(ae.town?.models.get(d),"lake")}}),i=s.water;if(i.id!=="D04/Aonagi"||!Number.isFinite(i.level)||Te(i.level+2.1)>1e-8||i.road.portals.length!==5||i.contour.length!==2164||i.island.length!==49)throw Error("青凪湖岸线或水位不符");ae.town=s,e.lake=s,e.lakeStatus=ae,ae.stats.landing=E2(s);for(let[d,m]of s.models)C0(s,d,ae.stats.trim),Sa(m,"lake");let n=s.root,l=a(s,r);e.world.add(n),n.visible=!1;let u=new We(0,4.72,457);try{await s.settle(t,62)}catch(d){throw l.dispose(),ae.town=e.lake=null,await s.dispose().catch(()=>{}),d}let v=new vo(new We(-1250,-36,-458),new We(-625,57,380)),f=new ho,c=new po,p=new We(1e6,0,0),h=0,y=0,w=!1,x=d=>{ae.errors.length===0&&console.error(d),ae.errors.push(d.message)};return e.refreshLake=(d,m,g,b,k)=>{let D=m.position,F=v.distanceToPoint(D),E=Math.min(1,Math.max(0,(D.z-211)/84),Math.max(0,(D.x+536)/112),Math.max(0,(24-D.y)/12)),C=D.y>38?3370:535-321*E+(n.visible?20:0),_=F<C;if(_&&F>64&&(m.updateMatrixWorld(),f.setFromProjectionMatrix(c.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse)),_=f.intersectsBox(v)),n.visible=_&&e.sight.outside&&!e.covered,!n.visible){w&&F>=C&&g-y>7&&(y=g,s.update(u,62).catch(x),w=!1);return}l.update(D);let P=k.visit?.active&&!k.visit.roof?k.walk:D;r.viewport.value.set(d.domElement.width,d.domElement.height),(F<90||p.distanceToSquared(P)>5||g-h>.47)&&(p.copy(P),h=g,w=!0,y=g,s.update(P,m.fov).catch(x)),F<171&&(ae.stats.reflection=s.reflect(d,m,b,e.sky))},e.leaveLake=async()=>{++la,e.refreshLake=null,ae.town=null,ae.ready=null,ae.pending=!1,e.lake=null,l.dispose(),await s.dispose(),e.leaveLake=null},s}var la=0;function l8(e,t){let o=++la;if(!ae.town||!t.lake){ae.pending=!1;return}ae.pending=!0;let a=e.walk.clone(),r=ae.town.settle(a,62).then(()=>{o===la&&(ae.pending=!1)}).catch(s=>{o===la&&(ae.pending=!1),ae.errors.push(s.message),console.error(s)});ae.ready=r}function P2(e,t,o){if(!h1(e,t))return null;let a=Xe(e,t);if(a)return a.y;if(!ao(e,t))return null;let r=Nt(e,t);return r&&Te(r.offset)<4.047?r.y:ae.town?.height(e,t,o)??(r&&Te(r.offset)<7.09?r.y:null)}function A2(e,t){if(!h1(e,t))return null;let o=Xe(e,t);if(o&&!o.walk)return o;let a=Nt(e,t);return a&&Te(a.offset)<=4.051?a:null}function C2(e,t,o,a,r=!1){if(!h1(e,t))return null;if(Te(e+918)<=1.62-o&&Te(t-ve(e,5.5))<.965)return!1;let s=Xe(e,t);if(s){if(s.r.cross&&s.s<o+.072)return!0;if(s.walk&&Te(s.offset)+o>s.w+s.r.side+.004&&s.s<s.r.end-2&&s.s>9){let l=Nt(e,t);if((!l||Te(l.offset)>7.11)&&!Xe(e+s.nx*Math.sign(s.offset)*o,t+s.nz*Math.sign(s.offset)*o,0,s.r))return!0}return!r&&Number.isFinite(a)&&Te(s.y-a)>.53}if(!ao(e,t))return null;let i=Nt(e,t);if(i&&Te(i.offset)<4.04)return!1;let n=ae.town;return n?r?n.blocked(e,t,a,o,!0):(!Number.isFinite(a)&&i&&(a=i.y),n.height(e,t,a)==null?!0:o>.29?n.blocked(e,t,a,o,!1):!1):!i||Te(i.offset)>7.26-o}function B2(e,t){if(!h1(e,t))return"";let o=Xe(e,t);if(o)return o.label;if(!ao(e,t))return"";let a=zs(e,t);return a||(Nt(e,t)?"青凪湖 · 环湖大道":t>95?"青凪湖 · 高校与旧镇":"青凪湖 · 沿湖步道")}function u8(e,t,o){let a=e.walk,r=ae.town;if(!r||!ao(a.x,a.z)||Xe(a.x,a.z,.75)||Nt(a.x,a.z)||dc(e.motor.x-a.x,e.motor.z-a.z)<4)return!1;let s=1-.497*(e.stride?.stairs||0);return r.move(a,t*s,o*s),!0}var{abs:M2,min:xc,max:gc}=Math,Re=1.761;function p8(e,t){let o=e.id==="S1",a=o?0:2;if(e.mode!=="p")return t;let r=t.at(0),s=t.at(t.end),i=t.end;function n(l,u=0,v=0){let f=t.at(l,u,v);if(l>4&&l<i-4)return f;let c=l<=4,p=c?r:s,h=p[a]+(c?Re:-Re);if(c?f[a]>=h:f[a]<=h)return f;let y=t.at(c?4:i-4,u,v),w=(h-f[a])/(y[a]-f[a]);return f[2-a]+=(y[2-a]-f[2-a])*w,f[a]=h,f[1]=p[1]+v,f}return{...t,at:n}}function S2(e,t,o,a){let r=e.id==="S1",s=r?e.x===765:e.z===510,i=r?e.x+e.dx===864:e.z+e.dz===609;if(!s&&!i)return a;let n=r?e.dx:e.dz,u=(e.dx*(o-e.z)-e.dz*(t-e.x))*e.inv*(r?-e.dz:e.dx),v=s?(Re-u)/n:0,f=i?1-(Re+u)/n:1;return xc(1,gc(0,(a-v)/(f-v)))}var _2={L1:[[-1,0],[0,-1],[0,1]],L2:[[1,0],[0,-1]],L3:[[1,0],[-1,0],[0,1]]};function V2(e,t,o,a){for(let[r,s]of _2[e.id])if(M2(t*r+o*s-Re)<a+.065&&M2(t*s-o*r)<Re+a)return!0;return!1}function v8(e,t){let{x:o,z:a,top:r}=e,s=(i,n,l,u,v,f,c,p=0)=>t.post([o+i*u,r+l,a+n*u],i?3.52:f,v,c,p,i?f:3.52);for(let[i,n]of[[1,0],[-1,0],[0,-1],[0,1]])s(i,n,-.277,1.694,.279,.146,11712947),s(i,n,.006,1.66,.019,.073,14921560,.25);for(let[i,n]of _2[e.id]){s(i,n,.022,Re,.155,.131,4678012);for(let l of[.54,.862,1.24])s(i,n,l,Re,.084,.086,9547708);s(i,n,1.261,Re,.032,.095,10345972,.41),t.post([o+i*Re,r,a+n*Re],.087,1.32,7441567)}}var{abs:B0,min:M0,max:h8,hypot:yc}=Math,ro=2394,S0=8.5*71/yc(25,71),y1=[[1260,3,S0,S0*(8.5-.53)/8.5,25/71],[1269,2.704,6.94,6.19,0],[1277,2.472,5.47,4.55,0],[1283,2.351,4.66,3.55,0],[1288,2.305,4.55,3.45,0],[1318,2.285,4.55,3.45,0],[1333,2.285,4.55,3.45,0],[1337,2.27,5.12,4.05,0],[1339.4,2.258,5.94,4.98,0]],L2="H2-E",ua={name:L2,mode:"m",road:{id:L2,priority:0},y:0};function N2(e,t,o,a,r){let s=e-ro,i=B0(s);if(!(i>S0||t<1260+s*25/71||t>1341.8)){if(t>1339.4)return i+r>(a===2?4.98:5.87)||B0(o-2.253)>.51?void 0:(ua.y=2.253,ua);for(let n=1;n<y1.length;n++){let l=y1[n];if(t>l[0]+.001)continue;let u=y1[n-1],v=u[0]+s*u[4],f=(t-v)/(l[0]-v),c=u[3]+f*(l[3]-u[3]);if(i+r>(a===2?c:u[2]+f*(l[2]-u[2])-.075))return;let p=u[1]+f*(l[1]-u[1]);return B0(o-p)>.51?void 0:(ua.y=p+(i>c?.048:0),ua)}}}var bc=new Map([[23841270,[2366,999]],[24111123,[2338,993]],[23801053,[2352,999]],[24001178,[2320,990]],[24021269,[2374,1011]],[23891207,[2374,987]],[24101096,[2358,987]],[24131054,[2378,1020]],[23891097,[2386,1158]],[24071243,[2382,1221]]]);function d8(e,t){if(e>2375&&e<2415&&t>1050&&t<1272)return bc.get(Math.round(e)*1e4+Math.round(t))}function x8(e,t,o,a,r,s){if(t===1346&&e===2394)return[r?6.6:5.94,s];if(a===1346&&o===2394)return[0,s-5.94]}var fa=[[2400.07,2.588,1273],[2389.573,2.298,1299],[2398.427,2.285,1325]];function g8(e,t){for(let[o,a,r]of fa){let s=o>ro?-1:1,i=(n,l,u,v,f,c,p=10)=>e("streets",n,a+l,r,u,v,f,c,p,.5,0,"cuboid",!0);i(o,3.53,.135,7.12,.135,5726053),i(o,.36,.233,.74,.233,4608346),i(o+s*.631,7.07,1.34,.141,.162,5331809),i(o+s*1.12,6.963,.857,.167,.38,16768920,11),t.push([o+s*1.12,a+6.924,r])}}function y8(e,t){let o=new Map,a=(i,n)=>Math.floor(i/20)+Math.floor(n/20)*65536;for(let i of t)if(!(i[0]<2030||i[2]<580||i[1]<4))for(let n=-1;n<=1;n++)for(let l=-1;l<=1;l++){let u=a(i[0]+n*20,i[2]+l*20);o.has(u)||o.set(u,[]),o.get(u).push(i)}let r=e.attributes.position.array,s=e.attributes.shine.array;for(let i=0;i<s.length;i+=4)if(!(s[i]>-4.85||s[i]<-5.5||r[3*i]<2050||r[3*i+2]<600))for(let n=i;n<i+4;n++){let l=r[3*n],u=r[3*n+2],v=r[3*n+1],f=0,c=o.get(a(l,u));if(c)for(let p of c){let h=p[1]-v;if(h<3||h>9)continue;let y=(l-p[0])**2+(u-p[2])**2;y<272&&(f+=(1-y/272)**2/(1+y/52))}s[n]=-9-M0(1,f)}return e}function q2(e,t){for(let[s,i,n]of fa)t.push([s+(s>ro?-1.12:1.12),i+6.924,n]);let o=3423048,a=15130572;for(let s=1;s<y1.length;s++){let v=function(c){let p=(c-l)/(u-l),h=y=>i[y]+(n[y]-i[y])*p;return{o:h(2),r:h(3),at:(y,w)=>[ro+y,h(1)+w,c+h(4)*y]}},i=y1[s-1],n=y1[s],l=i[0],u=n[0],f=Math.ceil((u-l)/2.43);for(let c=0;c<f;c++){let p=v(l+(u-l)*c/f),h=v(l+(u-l)*(c+1)/f),y=(w,x,d,m,g,b=d,k=!0)=>e.face(p.at(w(p),d),h.at(w(h),d),h.at(x(h),b),p.at(x(p),b),m,g,k);for(let w of[-1,1]){let x=m=>w*m.r,d=m=>w*m.o;y(()=>0,x,0,o,11),y(x,d,.048,10590861,12),y(x,x,0,9474443,12,.048,!1),y(d,d,.048,7699067,12,-1.1,!1),u<=1333&&y(m=>w*(m.r-.27),m=>w*(m.r-.117),.023,a,13)}u<=1333&&y(w=>-M0(.207,w.r*.031),w=>M0(.207,w.r*.031),.024,16759124,13)}}function r(s,i,n,l){let u=(v,f)=>[ro+v,2.311-.00375*(f-1333),f];e.face(u(s,n),u(s,l),u(i,l),u(i,n),a,13)}for(let s=-4;s<=4;s++)r(s*.765-.211,s*.765+.211,1334.32,1336.56);r(.078,3.24,1333.06,1333.35)}function R2(e,t){return e==="E1"&&t>216&&t<365?1.04:0}var{abs:T2,floor:wc}=Math,b1={id:"QW",x:-575,mouth:7,half:3.5,cut:Y(575)+10,priority:0},V0={id:"QE",x:-119,mouth:5,half:3.5,cut:Y(119)+10,priority:0},_0=[b1,V0];function G2(e){for(let t of _0){let o=e.find(s=>s.id===t.id).path,[a,r]=t===b1?[o[0],o[1]]:[o.at(-1),o.at(-2)];t.terminal=a[2]+(r[2]-a[2])*(t.cut-a[1])/(r[1]-a[1])}}var va=(e,t)=>e.half+(e.mouth-e.half)*(1-t)**3,L0=(e,t)=>e===b1?Y(-t)+3.5*pe(t):Y(115)+3.4,pa={mode:"m"};function j2(e,t,o,a,r){if(t<398||t>428||e<-583||e>-113)return;let s=e<-560?_0[0]:_0[1],i=T2(s.x-e);if(i>s.mouth+.01||t>s.cut)return;let n=L0(s,e),l=(t-n)/(s.cut-n);if(l<0||l>1)return;let u=Math.min(11,wc(l*12)),v=l*12-u,f=va(s,u/12)*(1-v)+va(s,(u+1)/12)*v,c=s===b1,p=a===2?f-.16:s.mouth-.057;if(i+r>p)return;let y=(fe(e)+(c?.009:.012))*(1-l)+s.terminal*l+(i>=f?.012:0);if(!(Number.isFinite(o)&&T2(o-y)>.51))return pa.y=y,pa.name=s.id,pa.road=s,pa}function U2(e,t,o){return e==="QW"&&t<10?13.8:e==="QE"&&t>o-10?o-13.8:t}var xe=1088.6666666666667,N0=1050,io=[[1050,457,3],[1055.5,457,3],[1058,457,2.91],[1068,457,2.39],[1072,457,2.242],[1083,457,2.006],[xe,457,1.927]],W2=(e,t,o,a)=>Math.abs(e-1064.889)<.015&&Math.abs(t-457)<.01&&Math.abs(o-xe)<.015&&Math.abs(a-457)<.01,Ge=6.71,$e=5.09,je=1.927;function z8(e,t){let o=(n,l,u,v,f,c,p,h=10)=>e("streets",n,l,u,v,f,c,p,h,.5,0,"cuboid",!0),s=2.220781454545454;o(1072.989,s+3.72,451.48,.137,7.44,.137,5726053),o(1072.989,s+7.438,451.48,.419,.27,1.78,16768920,11),t.push([1072.989,s+7.601,451.48]);let i=xe-.16;o(i,je+.145,457,.32,.29,Ge*2,8751495);for(let n of[.397,.682,.998])o(i,je+n,457,.092,.074,2*Ge-.16,4542038);for(let n=-4;n<=4;n++){let l=457+(Ge-.15)*n/4,u=Math.abs(n)===4;o(i,je+.665,l,.132,.85,.126,3687505),o(i,je+(u?1.176:1.07),l,.158,u?.257:.046,.181,u?16764793:12698558,u?11:10),u&&t.push([i,je+1.236,l])}for(let n=-2;n<=2;n++){let l=457+1.23*n;o(i-.093,je+.727,l,.076,.285,1.22,15725028),o(i-.14,je+.727,l,.029,.273,.574,14636846,11)}}function H2(e,t){let o=io;for(let a=1;a<o.length;a++){let u=function(f,c,p){return[f,i+(l-i)*(f-r)/(n-r)+p,s+c]},v=function(f,c,p,h,y,w=1050,x=xe,d=!0){let m=Math.max(w,r),g=Math.min(x,n);if(g-m<.001)return;let b=Math.ceil((g-m)/2.1),[k,D]=Array.isArray(p)?p:[p,p],F=y===12?t:e;for(let E=0;E<b;E++){let C=m+(g-m)*E/b,_=m+(g-m)*(E+1)/b;F.face(u(C,f,k),u(_,f,k),u(_,c,D),u(C,c,D),h,y,d)}},[r,s,i]=o[a-1],[n,,l]=o[a];v(-$e,0,.005,3423048,11),v(0,$e,.005,3423048,11);for(let f of[-1,1])v(f*$e,f*Ge,.055,10590861,12,1054.9),v(f*$e,f*Ge,.011,10590861,12,1050,1054.9),v(f*$e,f*$e,[.005,.055],10195847,12,1054.9,xe,!1),v(f*Ge,f*Ge,[.055,-1.34],8486518,12,1050,xe,!1),v(f*$e,f*($e+.123),.064,11973544,12,1054.9),v(f*($e-.36),f*($e-.227),.025,15130572,13,1056,xe-2.6),v(f*.068,f*.152,.025,16298558,13,1056,xe-10.1);v(-4.88,4.88,.024,15130572,13,xe-3.05,xe-2.84)}t.face([xe,je+.059,457-Ge],[xe,je+.059,457+Ge],[xe,je-.92,457+Ge],[xe,je-.92,457-Ge],8486518,12,!1)}var{floor:w1,abs:Q2,min:q0,max:T0,sin:I2,cos:kc,hypot:zc,exp:O2}=Math,k1;function Dc(){let e=$o(wt),t=e.attributes.position.array,o=e.index.array;k1=new Map;for(let a=0;a<o.length;a+=3){let r=3*o[a],s=3*o[a+1],i=3*o[a+2],n=t[r],l=t[r+2],u=t[r+1],v=t[s]-n,f=t[s+2]-l,c=t[i]-n,p=t[i+2]-l,h=v*p-f*c;if(Q2(h)<1e-6)continue;let y={x:n,z:l,h:u,e:t[s+1]-u,f:t[i+1]-u,a:p/h,b:-c/h,c:-f/h,d:v/h};for(let w=w1((n+q0(0,v,c))/64);w<=w1((n+T0(0,v,c))/64);w++)for(let x=w1((l+q0(0,f,p))/64);x<=w1((l+T0(0,f,p))/64);x++){let d=w+x*4096;k1.has(d)||k1.set(d,[]),k1.get(d).push(y)}}e.dispose()}function R0(e,t){k1||Dc();let o=k1.get(w1(e/64)+w1(t/64)*4096);if(o)for(let a of o){let r=e-a.x,s=t-a.z,i=r*a.a+s*a.b,n=r*a.c+s*a.d;if(i>=-1e-4&&n>=-1e-4&&i+n<1.0001)return a.h+i*a.e+n*a.f}return-40}function E8({G:e,add:t,addLine:o,hits:a,intersects:r,ways:s,canBuild:i,trees:n,occupy:l,greens:u}){let v=(d,m)=>R0(d,m),f=(d,m,g=6)=>i1(d-g,m-g)&&i1(d+g,m+g)&&i1(d+g,m-g)&&i1(d-g,m+g),c=(d,m,g)=>d+(m-d)*g,p=[[2260,1008],[2350,1034],[2402,1080],[2419,1189],[2394,1260]];for(let d=1;d<p.length;d++)o(p[d-1],p[d],11,"ramp");let h=[2064,2131,2205,2298,2394,2489,2589,2694,2788,2894,2994,3081,3194,3282,3388,3473,3570,3681,3774,3854,3962,4070,4182,4289,4403,4526,4637,4743,4850],y=[659,735,802,881,959,1042,1137,1260,1346,1441,1567,1673,1799,1907,2016,2118,2252,2359,2475,2582,2696,2819,2943,3078,3192,3326,3472,3599],w=(d,m)=>{let g=h[d],b=y[m],k=q0(1,T0(0,(g-2400)/491));return[g+k*24*I2(b*.006),b+k*(36*kc(g*.00564)+16*I2(b*.008))]},x=(d,m,g)=>f(d,m,g)&&v(d,m)<43&&!a(d,m,g,g,b=>b.type!=="way"&&r(b,d,m,g,g));for(let d of[0,1])for(let m=0;m<h.length-(1-d);m++)for(let g=0;g<y.length-d;g++){if(h[m]>2750&&y[g]>1660&&h[m]<3900)continue;let b=w(m,g),k=w(m+1-d,g+d);if([b,k].some(([_,P])=>!x(_,P,6))||Q2(v(...b)-v(...k))>11)continue;let D=d?m===4||m%4===0:g===7||g%4===0,F=D?13.2:8.6,E=(b[0]+k[0])/2,C=(b[1]+k[1])/2;!x(E,C,9)&&!(b[0]===2394&&b[1]===1260)||(s.push({a:b,b:k,w:F,dir:d,span:zc(b[0]-k[0],b[1]-k[1]),main:D}),o(b,k,F/2+.81,"way"))}for(let d=1;d<h.length;d++)for(let m=1;m<y.length;m++){let g=w(d-1,m-1),b=w(d,m-1),k=w(d,m),D=w(d-1,m),F=e(),E=O2(-(((h[d]-2771)/344)**2+((y[m]-950)/281)**2))+.52*O2(-(((h[d]-4101)/440)**2+((y[m]-1117)/315)**2)),C=E>.29?3:4;for(let _=0;_<C;_++)for(let P=0;P<C;P++){let z=(_+.47)/C,A=(P+.48)/C,V=c(c(g[0],b[0],z),c(D[0],k[0],z),A)+e()*2,q=c(c(g[1],b[1],z),c(D[1],k[1],z),A)+e()*2;if(!f(V,q,9))continue;let M=v(V,q),L=E>.32&&F>.17;if(M>27||!a(V,q,61,61,N=>N.type==="way")){e()<.83&&u.push([V+15*(e()-.5),q+16*(e()-.5),12+16*e(),e()]);continue}let X=L&&e()<.638,H=F<.52&&!L,ue=e(),J=X?2:H?0:1,G=X?ue>.4?3:4:H?0:1,K=X?22.79:H?10.7:14,B=K*(.853+e()*.4),S=K*(.915+e()*.353);if(i(V,q,B,S)&&F>.064){let N=X?25+(135*E+22)*e()**1.7:H?6.8+3*e():11+(21+12*E)*e();if(l(V,q,B,S,J,N,G,"湾岸东口",ue,1,-2))continue}i(V,q,3,3)&&n.push([V,q,6+6*e(),e(),.49])}}}var{abs:le,ceil:Fc,hypot:I0,min:Tt,max:ht,floor:z1}=Math,O0=new Map,Q0=new Map,Z2=(e,t)=>z1(e/32)+z1(t/32)*65536;function X2(e,t,o,a,r,s){for(let i=z1(o/32);i<=z1(r/32);i++)for(let n=z1(a/32);n<=z1(s/32);n++){let l=i+n*65536,u=e.get(l);u||(u=[],e.set(l,u)),u.push(t)}}var G0={SW:"涩谷南口 · 河岸步道",QP:"枫川町 · 入町路",QW:"枫川西路",QE:"枫川东路",E1:"星见东口大道",E2:"中央商务大街",E3:"临湾东路",E4:"都心环路",E5:"星见北通",E6:"蓝调南路",E7:"东岸海滨步道",E8:"海风小径",E9:"北廊广场",S1:"蓝调北廊",S2:"蓝调南廊",B1:"东廊步行街",B2:"南廊步行街",H1:"海湾大桥 · 引道",H2:"海湾大桥","H2-A":"东岸引道","H2-E":"海湾东岸 · 接桥路",H3:"南环高架",H4:"南环联络线",BL:"蓝调商业街"},Ec={id:"H2-A",mode:"a",width:17,path:[[2260,1008,23],[2350,1034,17],[2402,1080,13],[2419,1189,6.9],[2394,1260,3]]},da=$1.filter(e=>e.mode==="l").map(({id:e,path:[[t,o],[,,a]]})=>({id:e,x:t,z:o,top:a,name:["北廊","东廊","南廊"][Number(e[1])-1]})),ha=(e,t)=>e>=682&&e<980&&t>378&&t<=643||e>=581&&e<=682&&t>=379&&t<=532,O8=(e,t)=>da.find(o=>Math.hypot(o.x-e,o.z-t)<1.56);function Pc(e){if(e.id==="QP")return{...e,path:[...e.path.slice(0,-2),[-263.5,540,3],[-261,542.05,3],e.path.at(-1)]};if(e.id==="H1")return{...e,path:[[834,53,3],[850,59,3.013],[858,62,3.019],[871,66,3.036],[888,68,4.1],[923,68,8.5],[982,53,15]]};if(!["N2","N3","N4"].includes(e.id))return e;let t=e.path.map(o=>[...o]);for(let o of e.id==="N2"?[0]:[0,t.length-1]){let[a,r,s]=t[o];for(let i of t){let n=Tt(1,ht(0,(I0(i[0]-a,i[1]-r)-19)/29));i[2]=s+(i[2]-s)*n*n*(3-2*n)}}return{...e,path:t}}var dt=[...u1.map(Pc),Ec];G2(dt);var U0=[],W0=[];function H0(e,t,o,a,r,s=0,i=0){let[n,l,u]=a,v=r[0]-n,f=r[1]-l,c=r[2]-u,p=I0(v,f);if(!(p>.01))return;let h=o/2,y=h-(t==="a"||t==="p"?.32:.075),x=t==="w"||t==="p"?-1:h-(s||(e==="QW"||e==="QE"?.16:.53)),d=e==="H1"&&r[0]===982?2.5:0,m=h+d+1,g={id:e,mode:t,x:n,z:l,y:u,dx:v,dz:f,dh:c,inv:1/(p*p),span:p,r:h,walk:y,drive:x,side:s,priority:i,flare:d};X2(O0,g,Tt(n,r[0])-m,Tt(l,r[1])-m,ht(n,r[0])+m,ht(l,r[1])+m),U0.push(g)}function Y2(e,t=0){let{id:o,path:a,mode:r,width:s}=e;for(let i=1;i<a.length;i++)H0(o,r,s,a[i-1],a[i],0,t)}function ma(e,t,o,a,r=-5,s=29){let i={x:e,z:t,rx:o*.5,rz:a*.5,b:r,t:s};X2(Q0,i,e-i.rx-1.4,t-i.rz-1.4,e+i.rx+1.4,t+i.rz+1.4),W0.push(i)}function j0(e,t,o,a){let r=Q0.get(Z2(e,t));if(!r)return!1;for(let s=0;s<r.length;s++){let i=r[s];if(!(a>i.t+.025||a+1.69<i.b)&&le(e-i.x)<i.rx+o&&le(t-i.z)<i.rz+o)return!0}return!1}var Ac=(e,t)=>e>=-91&&e<=490&&t>=356&&t<=683&&(t<=500||e>219),Y0=(e,t)=>Ac(e,t)||Va(e,t)||e<-89&&e>=-1280&&le(t-Y(-e))<6.25*pe(e);function Q8(e,t){O0.clear(),Q0.clear(),U0=[],W0=[];for(let r of dt)Y2(r);for(let[r,s,i]of fa)ma(r,i,.24,.24,s-.1,s+7.15);for(let{x:r,z:s,span:i,along:n,y:l,train:u,survey:v}of e.routes){if(v||u||!Number.isFinite(i)||l!==20.8)continue;let f=n?0:i/2,c=n?i/2:0;Y2({id:"V",mode:"a",width:23.9,path:[[r-f,s-c,19.5],[r+f,s+c,19.5]]})}let o=(r,s)=>r>565&&r<980&&s>344&&s<653?2.781:r>=2050&&s>600?R0(r,s):c1(r,s,t),a=[];for(let r of e.blocksSI.ways){let{a:[s,i],b:[n,l],span:u,w:v,dir:f,main:c}=r;if(W2(s,i,n,l)){for(let x=1;x<io.length;x++)H0("E1","m",13.42,io[x-1],io[x],1.62);ma(xe-.16,457,.32,13.42,1.45,3.26),ma(1072.989,451.48,.15,.15,2,9.82);continue}if(ht(s,n)<-1280||Tt(s,n)>2460||Tt(i,l)>2040||ht(i,l)<-2005)continue;let p=Fc(u/16),h=(n-s)/p,y=(l-i)/p,w=[s,i,o(s,i)+.193+.032*f];for(let x=1;x<=p;x++){let d=s+x*h,m=i+x*y,g=[d,m,o(d,m)+.193+.032*f];!Y0(d-h*.5,m-y*.5)&&le(g[2]-w[2])<I0(h,y)*.2+.06&&H0(c?"A":"C","m",v,w,g,c?1.62:1.04,1),w=g}a.push(r)}for(let r of[...e.buildings,...e.blocksSI.houses])r.x<-1280||r.z<-2005||r.z>2040||r.x>2460||ma(r.x,r.z,r.w+.21,r.d+.21,r.y-.64,r.top);return e.access={survey:U0,guards:W0,mainRoads:dt,locals:a,lifts:da},e.access}function xa(e,t,o,a=0,r=0){if(e>2385&&e<2403&&t>=1257&&t<=1342){let f=N2(e,t,o,a,r);if(f)return f}if(e<-113&&t>=398&&t<=428){let f=j2(e,t,o,a,r);if(f)return f}let s=O0.get(Z2(e,t));if(!s)return null;let i=1e9,n=null,l=0,u=0,v=Number.isFinite(o)?o:e<-119&&le(t-Y(-e))<9?fe(e):3;for(let f=0;f<s.length;f++){let c=s[f],p=(a===2?c.drive:c.walk)-r;if(p<0||c.id==="H3"&&e<-659&&t<eo(e)-.003||c.id==="E1"&&(e>xe-.15-r||(c.side?e<N0:e>N0)))continue;let h=((e-c.x)*c.dx+(t-c.z)*c.dz)*c.inv,y=h<0?-h*c.span:h>1?(h-1)*c.span:0;if(y>(c.mode==="a"?Tt(2.44,p):p))continue;h=ht(0,Tt(1,h));let w=e-c.x-h*c.dx,x=t-c.z-h*c.dz,d=w*w+x*x,m=c.flare?p+c.flare*h:p;if(d>m*m)continue;let g=le(c.y+h*c.dh-v);if(g>.51)continue;let b=c.priority*4+g*.032+.88*d/(c.r*c.r)+y*.11;b<i&&(n=c,l=h,u=c.side&&d>c.drive*c.drive?.048:0,i=b)}return n?(n.mode==="p"&&(l=S2(n,e,t,l)),no.name=n.id,no.mode=n.mode,no.y=n.y+l*n.dh+u,no.road=n,no):null}var no={name:"",mode:"",y:3,road:null};function Y8(e,t,o,a=0,r=!1){if(r&&(A1(e,t)||ws(e,t,a)))return null;if(e<=O.x&&Se.ready){let s=go(e,t);return s&&s.d>=s.lo+a&&s.d<=(s.deck&&!r?32.1:s.hi)-a?{name:"Akina",mode:"m",y:O.y+s.level}:null}if(xo(e,t)){let s=Ve(e);if(le(t-O.z)<=(r?s.w:s.edge)-a)return{name:"X4",mode:"m",y:O.y}}if(e<-680){let s=to(e,t);if(s)return(r?s.walk:s.d+a>s.edge)?null:s}if(e<-607){let s=A2(e,t);if(s)return s}if(W1(e,t)){if(Qe(e,t))return!r||x3(e,t)?{name:"A03",y:Ho(e,t,o),mode:"m"}:null;let s=H1(e,t,a,r);if(s)return s}return xa(e,t,o,r?2:1,a)}var Z0=(e,t,o)=>Math.abs(e-778)>=8.9&&Math.abs(e-778)<13.19&&t>-146&&t<449.91&&(!Number.isFinite(o)||o<4.3);function Cc(e,t,o){if(Z0(e,t,o))return 3;if(A1(e,t))return ls;let a=gs(e,t,o);if(a!=null)return a;if(e<=O.x){if(!Se.ready)return Number.isFinite(o)?o:O.y;let s=go(e,t);return s?O.y+s.level:Number.isFinite(o)?o:O.y}if(xo(e,t)){let{w:s}=Ve(e);return O.y+.009*(e-O.x)/50+(le(t-O.z)>s?.034*ht(0,(1260+e)/40):0)}if(e<-680){let s=to(e,t);if(s)return s.y}if(e<-607){let s=P2(e,t,o);if(s!=null)return s}if(W1(e,t)){if(Qe(e,t))return Ho(e,t,o);let s=H1(e,t);if(s)return s.y}if(e>760&&e<868&&t>501&&t<614){for(let s of da)if(ht(le(e-s.x),le(t-s.z))<=1.741)return o>16?s.top:3}if(Va(e,t))return Ds(t-568,-322-e);let r=xa(e,t,o);return r?r.y:ha(e,t)?2.957:e<-119&&le(t-Y(-e))<14*pe(e)?fe(e):3}function Z8(e,t,o,a,r=!1){if(A1(e,t))return us(e,t,o);let s=ys(e,t,o,a,r);if(s!==null)return s;if(e<=O.x&&Se.ready)return Es(e,t,o,r);if(xo(e,t))return le(t-O.z)>Ve(e).edge-o;if(e<-680){let n=to(e,t);if(n)return n.d+o>n.edge&&n.t>.09}if(e<-607){let n=C2(e,t,o,a,r);if(n!==null)return n}if(W1(e,t)){if(Qe(e,t))return w3(e,t,o,a,r);if(H1(e,t,o))return!1}if(e>=-89&&e<478&&t>357&&t<497&&!(a>6))return null;let i=xa(e,t,a,1,o);if(e>760&&e<868&&t>501&&t<614)for(let n of da){let l=le(e-n.x),u=le(t-n.z);if(!(l>2.64||u>2.64)){if(a>16&&V2(n,e-n.x,t-n.z,o)||le(l-1.761)<.12+o&&le(u-1.761)<.12+o)return!0;if(ht(l,u)<1.817-o)return!1}}return i?i.road.priority&&Y0(e,t)?null:i.mode==="a"||i.mode==="p"?!1:i.name==="SW"&&e>132&&t<498.86||i.name==="E1"&&e<489.45?null:j0(e,t,o,i.y):Z0(e,t,a)||le(e-778)>=8.19&&le(e-778)<8.91&&Tt(le(t+14.55),le(t-43.69))<=1.23-o&&(!Number.isFinite(a)||a<4.3)?j0(e,t,o,3):ha(e,t)&&(!Number.isFinite(a)||a<4.08)?j0(e,t,o,2.96):a>4.21&&!(e<-119&&le(t-Y(-e))<6*pe(e)&&le(a-fe(e))<1.02)?!0:null}function X8(e,t,o){if(A1(e,t))return"花见游园地";let a=bs(e,t,o);if(a)return a;if(e<=O.x&&Se.ready)return Ps(e,t);if(e<-680&&to(e,t))return"东麓路口 · 南环引道";if(e<-607){let s=B2(e,t);if(s)return s}if(Qe(e,t))return k3(e,t,o);if(W1(e,t)){let s=H1(e,t);if(s)return s.label}if(Y0(e,t)&&!(o>6))return"";let r=xa(e,t,o);if(r){if(G0[r.name])return G0[r.name];if(r.mode==="a")return"城市高架";if(e>1010)return"海湾街区";if(e>517&&t<351)return"中央商务区";if(!ha(e,t))return"市区街巷"}return Z0(e,t,o)?G0.E2:ha(e,t)?"蓝调商业街":""}function J8(e,t=!1){return`
   if(${t?"tag>1.001":e?"(typ==17.||typ==25.)&&abs(pt.z-338.5)<4.001&&pt.y<2.23&&abs(pt.x+317.)>32.4":"section.w<-.01"}&&${t?"wn":"N"}.y>.92){
     vec2 joint=${t?"wp":e?"pt":"P"}.xz;
     float u=abs(joint.x+317.)-35.;
     float a=${t?"tag-1.":e?"smoothstep(-2.6,-.07,u)":"-section.w"};
     // Sample the same small aggregate in metres on either side. The
     // source centre line is Z=338.5, and the drain starts at 2.576 m.
     vec2 t=joint*93.;
     vec3 f=fract(vec3(floor(t).xyx)*vec3(.10519,.10601,.0949));
     f+=dot(f,f.yzx+33.33);
     float grit=fract((f.x+f.y)*f.z)-.5;
     float rolloff=1.-smoothstep(.028,.14,length(fwidth(joint)));
     float tone=(1.+grit*.264*rolloff);
     vec3 aggregate;
     if(${t?"false":e?"typ==25.":"type==12."}){
       vec2 tc=joint/vec2(.54,.487);
       vec2 v=abs(fract(tc+.5)-.5);
       vec2 aa=clamp(fwidth(tc),.003,.5);
       vec2 mortar=1.-smoothstep(vec2(.0),vec2(.019)+aa,v);
       tone*=1.-.21*max(mortar.x,mortar.y)*(1.-smoothstep(.11,.42,max(aa.x,aa.y)));
       aggregate=mix(mix(vec3(.815,.792,.749),vec3(.947,.762,.597),afternoon),vec3(.254,.259,.342),night);
     }else{
       float tyre=cos((joint.y-338.5)*1.939);
       tone*=.996-.063*tyre*tyre*tyre*tyre;
       aggregate=mix(mix(vec3(.382,.415,.482),vec3(.407,.395,.427),afternoon),vec3(.134,.153,.241),night);
     }
     ${t?"color":"c"}=mix(${t?"color":"c"},aggregate*tone,clamp(a,0.,1.));
   }
 `}var{min:Bc,max:Mc,hypot:ga,abs:Me}=Math,Sc=e=>Mc(0,Bc(1,e));var $2=(e,t)=>(t-Y(-e))/pe(e),_c=e=>ga(1,5*(B1(e+.1)-B1(e-.1))),Vc=(e,t)=>(e-B1(t))/_c(t),rf=(e,t,o=.29)=>t>=441.7&&t<=547.3&&Me(Vc(e,t))<=2.115-o,nf=e=>e>=443.01&&e<=545.99,cf=(e,t)=>Ra(t);function lf(e,t){return e<-119&&Me($2(e,t))<32?Bs.find(o=>-e<=o[1])?.[2]||"西郊":e<-88.82&&e>=-127&&t<425&&t>=383?t>411?"秋叶原 · 西口通":"北埠头弯道":t>366&&t<388.3&&e>=-126&&e<146?e<61?"秋叶原 · 北街":"涩谷 · 港口通":t>=383&&t<409&&Me(e-137)<11?"涩谷 · 北口":t<402&&t>381&&Me(e-yo)<4.7?"秋叶原 · 手办街":""}var Lc=e=>Sc((e-387)/21);function uf(e,t,o=!0,a=0){if(e>147||t<350||t>526||e<O.x+a)return!1;if(e<-125){let s=Ve(e),i=(o?s.edge-.07:s.w)-a;return Me($2(e,t))<=i}if(o&&e>=-102+a&&e<=123-a&&t>=367.1+a&&t<=381.29-a)return!0;if(t<367||t>425)return!1;let r=(o?5.65:3.4)-a;return e<=-86.9&&e>=-125&&Me(t-se)<=r||e>=-109&&e<=126&&Me(t-qa)<=r||t>=386&&t<=se-10&&Me(e-As)<=r||t>=387&&t<410&&Me(e-137)<=r+(o?3.41:5.78)*Lc(t)||t>=376&&t<=410.34&&Me(e-yo)<=(o?4.41:3.43)-a||e<=-109&&t>=se-10&&Me(ga(e+109,t-se+10)-10)<=r||e<=-109&&t<=386&&Me(ga(e+109,t-386)-10)<=r?!0:e>=126&&t<=387&&Me(ga(e-126,t-387)-11)<=r}var ff=[[-96,398.94,13,21.88],[-96,427.13,13,5.74]],pf=[[-38.42,388,101.16,.37],[39.42,388,37.16,.37],[-15.5,500,147,.37],[-89,399.9,.35,23.8],[-89,426.63,.35,6.74],[-89,481,.35,42],[57.81,409.61,.34,43.22],[57.81,479.42,.34,41.16]],vf=357.3;var{abs:gf,hypot:Nc,max:co,min:qc}=Math,Tc=e=>e==="H1"||e==="H2"||e==="H2-A"||e==="H3"||e==="H4";function Rc(e,t){let o=vt(e);if(!["H1","H2","H2-A"].includes(e.id))return o;let a=o.pts;function r(s,i,n){let l=t.find(x=>x.id===s),u=t.find(x=>x.id===i),v=l.path.at(-2),f=l.path.at(-1),c=u.path[1],p=(x,d)=>{let m=d[0]-x[0],g=d[1]-x[1],b=1/Nc(m,g);return[m*b,g*b]},h=p(v,f),y=p(f,c),w=co(l.width,u.width)/(e.width*(1+h[0]*y[0]+h[1]*y[1]));a.at(n?-1:0).n=[-(h[1]+y[1])*w,(h[0]+y[0])*w]}return e.id!=="H2-A"&&r("H1","H2",e.id==="H1"),e.id!=="H1"&&r("H2","H2-A",e.id==="H2"),o}function J2(e,t,o){for(let a of t){let d=function(m,g,b,k,D,F,E){for(let C=1;C<n.length;C++){let _=co(b,n[C-1].s),P=qc(k,n[C].s);if(P-_<1e-4)continue;let z=E===13?25:v||f&&_>u-68?2.5:5.65,A=Math.ceil((P-_)/z);for(let V=0;V<A;V++){let q=_+(P-_)*V/A,M=_+(P-_)*(V+1)/A;e.face(x(q,m,D),x(M,m,D),x(M,g,D),x(q,g,D),F,E)}}},{id:r,width:s}=a;if(!Tc(r))continue;let i=Rc(a,t),{pts:n,at:l,end:u}=i,v=r==="H1",f=r==="H3",c=s*.5,p=f?K1:0,h=v?37:p,y=f?u-10.8:u,w=s>14?.207:.086,x=(m,g,b)=>{let k=v?co(0,1-m/46):f?co(0,1-(u-m)/27):0;if(v&&Math.abs(g)===w&&m>n.at(-2).s){let D=(m-n.at(-2).s)/(u-n.at(-2).s);g*=1+(.207*s/17/w-1)*D}return l(m,g,.012*k+b)};for(let m of[-1,1])if(d(m*c,0,p,u,0,3423048,11),d(m*(c-.72),m*(c-.55),h,y,.024,15130572,13),w>.1)for(let g=2;g<u;g+=12)g+3>h&&g+3<y&&d(m*c*.49-.08,m*c*.49+.08,co(g,h),g+3,.024,15130572,13);d(-w,w,h,y,.024,16759124,13);for(let m=4.93,g=0;m<u-3.2;m+=31,g++)if(!(v&&m<40||f&&(m<p||m>u-14)))for(let b of s>=14?[-1,1]:[g%2?1:-1])o.push(l(m,b*(c-1.47),6.19));if(f){let[m,g,b]=l(u),[k,,D]=l(u,c);e.face([m-.2,g+.009,b-.19],[k+.02,g+.009,b-.19],[k+.02,g+.009,D+.05],[m-.2,g+.009,b+.08],3423048,11)}}}var{abs:ya,hypot:Gc,min:J0,max:lo}=Math,jc=e=>/^(?:E[1-9]|SW|QP|QW|QE)$/.test(e),Uc=16298558,X0=15130572,Wc=3423048,Hc=.005,$0=.025;function Ic(e,t,o){let a=[];for(let r of o)if(!(r===t||r.mode==="w"||t.id[0]==="Q"&&r.id[0]==="Q"))for(let[s,i]of r.path){let n=e.nearest(s,i);if(n.miss>.03)continue;let l=r.id==="E4"&&ya(i-457)<.1?3.68:0,u=r.width*.5+.44+l;a.push([n.station-u,n.station+u])}if(t.id==="E4"){let r=e.nearest(834,53).station;a.push([r-4.2,r+37])}return t.id==="E6"&&a.push([e.end-10.5,e.end+1]),t.id==="E1"&&a.push([e.end-3.88,e.end+1]),a.sort((r,s)=>r[0]-s[0])}function K2(e,t,o,a){for(let[r,s]of o)if(!(e>=s)){if(t<=r)break;r-e>.056&&a(e,r),e=lo(e,s)}t-e>.056&&a(e,t)}function tr(e){let t=dt.filter(n=>jc(n.id)),o=ie(),a=ie(),r=[];for(let n of t){let F=function(E,C,_,P,z,A,V){for(let q=1;q<D.length;q++){let M=lo(_,D[q-1]),L=J0(P,D[q],g);if(L-M<.001)continue;let X=V===13?1:Math.ceil((L-M)/2.5),H=V===13?1:Math.ceil(ya(E-C)/2.7);for(let ue=0;ue<X;ue++)for(let J=0;J<H;J++){let G=M+(L-M)*ue/X,K=M+(L-M)*(ue+1)/X,B=E+(C-E)*J/H,S=E+(C-E)*(J+1)/H;h.face(v(G,B,z),v(K,B,z),v(K,S,z),v(G,S,z),A,V)}}},l=vt(n),{end:u,at:v,pts:f}=l,c=n.mode==="w",p=n.width*.5,h=c?a:o,y=n.id==="E1",w=Ic(l,n,t),x=n.id,d=x==="QW"||x==="QE",m=y?5.5:x==="E8"?6.26:x==="E9"?6.37:x==="QW"?10:x==="QP"?3.46:x==="SW"?10.61:0,g=x==="QE"?u-10:x==="QP"?u-2.46:u,b=d?3226185:Wc,k=y?4:m,D=[k,...f.map(E=>E.s).filter(E=>E>k+.001)];if(c){let E=x==="E7"?.026:x==="SW"?.018:.013;F(-p,p,m,u,E,x==="QP"||x==="SW"?12298642:10590861,12);let C=x==="SW"?[[u-12.1,u-6.92]]:x==="E7"?[[u-3.22,u]]:[];for(let _ of[-1,1])K2(m,u,C,(P,z)=>F((p-.2)*_,(p-.05)*_,P,z,E+.005,7366745,12))}else{F(-p,p,m,u,d?0:Hc,b,11);let E=[...w],C=[];if(y){for(let P of[554,578,680,700,765,791,971,993]){let z=P-478;E.push([z-2.12,z+2.12]),C.push(z)}E.sort((P,z)=>P[0]-z[0]);for(let P=1;P<E.length;)E[P][0]-E[P-1][1]<2.9?(E[P-1][1]=lo(E[P-1][1],E[P][1]),E.splice(P,1)):P++;for(let P of C)for(let z=-6;z<=6;z++)F(z*.89-.246,z*.89+.246,P-1.47,P+1.47,$0+.003,15723744,13)}let _=(P,z,A,V,q)=>K2(A,V,E,(M,L)=>F(P,z,M,L,$0,q,13));if(d){let P=x==="QE"?0:u;E.push([P-3.58,P+3.58]),E.sort((z,A)=>z[0]-A[0]),_(-.073,.073,m,g,15248197);for(let z of[-1,1])_(z*(p-.72),z*(p-.55),m,g,15131353)}else{let P=y?5.87:p-.55;for(let z of[-1,1])if(_(z*(P-.06),z*(P+.06),y?4:0,u,X0),_(z*.068,z*.152,y?4:0,u,Uc),y||n.width>14){let A=y?4.94:p*.49;for(let V=y?8:2;V<u-2.9;V+=y?6:12)E.some(([q,M])=>V+2.82>q&&V<M)||F(z*(A-.043),z*(A+.043),V,V+2.82,$0+.002,X0,13)}}if(y)for(let P of[-1,1])F(P*6.27,P*8.89,13,76,.019,9275522,12),F(P*6.27,P*6.46,13,76,.025,X0,12),F(P*7.86,P*8.16,13,76,.029,15382868,14)}r.push({id:n.id,t:l,walk:c,h:p,surface:h})}let s=ie(),i=[];J2(s,dt,i),q2(s,i),er(s,i),e.push({item:s,name:"海湾与南环 · 连续桥面",floor:!0}),H2(o,a);for(let n of[o,a]){let l=n===a?[[1088.5,3.16,451],[1088.5,3.16,463],[1072.989,2.3,451.48]]:[[1072.989,6.3,451.48]];for(let{id:u,t:v,h:f,walk:c,surface:p}of r)if(p===n)for(let h=0,y=4.93;y<v.end-3.2;y+=c?26:39,h++){let w=U2(u,y,v.end),[x,,d]=v.at(w);if(!dt.some(m=>m.id!==u&&m.path.slice(1).some((g,b)=>{let[k,D]=m.path[b],F=g[0]-k,E=g[1]-D,C=J0(1,lo(0,((x-k)*F+(d-D)*E)/(F*F+E*E||1)));return Gc(x-k-C*F,d-D-C*E)<m.width*.5+2.5})))for(let m of f>=7?[-1,1]:[h%2?1:-1])l.push(v.at(w,m*(f-.84+R2(u,w)),c?0:4))}er(n,l),e.push({item:n,name:n===o?"星见与枫川 · 连接路面":"东岸与枫川 · 步道接缝",floor:!0})}}function er(e,t){let o=e.positions,a=e.styles;for(let r=0,s=0;r<o.length;r+=3,s+=4){let i=o[r],n=o[r+2],l=0;for(let u of t){let v=i-u[0],f=n-u[2];if(ya(v)>17||ya(f)>17)continue;let c=v*v+f*f;l+=lo(0,1-c/272)**2/(1+c/(u[1]>5?52:20))}a[s+2]=-5,a[s+3]=J0(1,l)}}var K0={n:362,heads:[[370,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,370,370,-296,-299,-304,-365,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-1800,-1244,-1141,-955,-1258,-1810,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-1933,-753,-235,-140,528,1195,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,383,384,385,386,387,388,389,390,391,392,394,395,397,398,399,401,403,404,406,408,409,411,413,415,417,419,421,423,425,427,428,430,432,434,436,438,440,442,444,463,465,467,468,470,471,473,475,476,494,495,497,498,499,501,502,504,505,520,521,522,524,538,539,553,554,555,556,569,570,571,583,585,597,598,599,611,612,624,625,627,629,631,633,636,639,641,644,648,652,655,659,663,666,671,1219,2108,2998,3592,6491,7364,9406,9404,9393,9385,9374,9367,9355,9348,9340,9333,9322,9314,9307,9299,9292,9297,9265,9170,9055,8980,8862,8756,8690,8595,8542,8467,8423,8370,8360,8334,8312,8337,8357,8392,8446,8501,8577,8658,8731,8803,8877,8959,9036,9099,9180,9307,9360,9447,9500,9602,9684,9774,9889,9931,9976,9983,9982,9962,9926,9835,9777,9709,9644,9530,9562,9576,9562,9511,9472,9347,9264,9095,8960,8825,8672,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3],[-369,-245,-154,-32,72,163,284,340,395,472,286,-84,-336,-542,-542,-542,-476,-2555,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-476,-542,-542,-542,-543,-1020,-1513,-2070,-3207,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-3370,-2611,-1853,-1062,-260,542,1170,1648,2287,2644,2903,3248,3342,3359,3381,3407,3452,3498,3543,3578,3625,3662,3685,3709,3716,3708,3698,3680,3633,3586,3528,3467,3386,3301,3196,3091,3011,2896,2778,2664,2551,2465,2355,2262,2165,2080,2015,1965,1906,1879,1848,1833,1836,1839,1855,1879,1902,1972,2072,2148,2249,2350,2451,2553,2654,2730,2895,3156,3441,3728,4016,4303,4590,4878,5097,5373,5575,5864,6031,6233,6420,6622,6876,7078,7280,7422,7555,7608,7637,7716,7822,7825,7904,8011,8096,8208,8311,8361,8427,8494,8560,8610,8676,8735,8793,8836,8928,9031,9108,9212,9315,9366,9418,9467,9489,9568,9611,9632,9711,9732,9798,9798,9797,9796,9813,9794,9790,9783,9796,9797,9796,9784,9792,9794,9800,9806,9817,9843,9855,9875,9921,9938,9969,10031,10033,10042,10064,10070,10067,10087,10128,10119,10206,10209,10305,10331,10428,10484,10611,10734,10840,10836,10834,10846,10795,10807,10797,10808,10832,10840,10897,10977,10998,10851,10734,10608,10406,10300,10126,10022,9904,9816,9761,9670,9530,9374,9203,9055,8902,8757,8621,8508,8407,8325,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3,-4e3]]};var{abs:or,min:Qc,max:ar,floor:Rt}=Math,Yc=3687507,Zc=9473667,sr=14802125,ba=6251616,wa=6648950;function rr(e,t,o){let a=o.rows,r=a.at(-1),s=o.w,i=s+o.side;if(a.length!==K0.n)throw Error("Update the bank sections with the new alignment");let n=ie(),l=ie(),u=n.face,v=l.face;t.push({item:n,name:"青凪湖 · 南岸连接道",floor:!0},{item:l,name:"青凪湖 · 旧堤桥与东岸挡墙",floor:!1});let f=.082;for(let p=1;p<a.length;p++){let h=a[p-1],y=a[p],w=(h.s+y.s)*.5,x=(h.x+y.x)*.5,d=h.world,m=y.world;if(x>r.x-2.53)break;let g=Math.min(or(x+919.6),or(x+839.8)),b=x>-915.535&&x<-844;if(u(d(-s),m(-s),m(s),d(s),Yc,11),g>7.16&&w<o.end-7&&Rt(w/3)%2===0&&u(d(-.052,.008),m(-.052,.008),m(.052,.008),d(.052,.008),sr,13),b&&v(d(-i,-.62),d(i,-.62),m(i,-.62),m(-i,-.62),4937048,0,!1),b&&Rt(h.s/16)!==Rt(y.s/16)){let[k,D,F]=d(0,-.57);e.box(k,D-3-.22,F,1.29,.51,6.39,ba,12,0,null,!0);for(let E of[-1,1])e.box(k,D-3-3.14,F+E*1.87,.92,5.48,1.12,8290680,12,0,null,!0)}for(let k of[-1,1]){let D=(A=0,V=0)=>d(k*(i+A),f+V),F=(A=0,V=0)=>m(k*(i+A),f+V);if(k<0&&g<4.065||(w>2.2&&o.end-w>4.9&&(g>5.12||k>0)&&u(d(k*(s-.194),.009),m(k*(s-.194),.009),m(k*(s-.098),.009),d(k*(s-.098),.009),sr,13),x>-645.065))continue;u(d(k*s,-.022),m(k*s,-.022),F(-o.side),D(-o.side),12500400,12,!1),u(D(-o.side),F(-o.side),F(-o.side+.127),D(-o.side+.127),13092538,12),u(D(-o.side+.127),F(-o.side+.127),F(),D(),Zc,12);let E=K0.heads[(k+1)/2],C=A=>ar(0,...E.slice(ar(0,A-1),A+2).map(V=>V/1e3-a[A].y+.035)),_=C(p-1),P=C(p),z=b?.68:5.4;if(v(D(),F(),F(0,-z),D(0,-z),ba,12,!1),_+P>.015&&(v(D(),F(),F(0,P+.052),D(0,_+.052),8617847,12,!1),v(D(0,_+.052),F(0,P+.052),F(.193,P+.052),D(.193,_+.052),11709341,12),v(D(.193,_+.052),F(.193,P+.052),F(.193,-.36),D(.193,-.36),ba,12,!1),_+P>.7&&p%3===0)){let[A,V,q]=D(-.016,_*.5);e.box(A,V-3,q,.071,_+.067,.085,6909543,12,0,null,!0)}if(Qc(_,P)<.91){for(let[A,V]of[[.977,.087],[.59,.052],[.292,.038]])v(D(-.071,A),F(-.071,A),F(-.071,A-V),D(-.071,A-V),wa,0,!1),A>.92&&v(D(-.071,A),F(-.071,A),F(.017,A),D(.017,A),11909546,0);if(Rt(h.s/2.13)!==Rt(y.s/2.13)||h.s===0){let[A,V,q]=D(-.024);e.box(A,V+.47-3,q,.102,.98,.098,wa,0,0,null,!0)}}if(w>9&&w<o.end-7&&g>6&&Rt(h.s/25)!==Rt(y.s/25)&&k===(Rt(y.s/25)%2?1:-1)){let[A,V,q]=D(-.061);e.tube(A,V-1.071,q,.119,3.899,.119,5069149,0,0,null,!0),e.box(A,V+.882,q,.47,.212,.32,16766102,2,0,null,!0),e.box(A,V+1.038,q,.54,.084,.41,4346964,0,0,null,!0),e.light(A,q,16760437,4.95,.58)}}}let c=a[0].world;v(c(-i,.088),c(i,.088),c(i,-3.4),c(-i,-3.4),ba,12,!1);for(let p of[.345,.697,1.03])v(c(-i,p),c(i,p),c(i,p+.074),c(-i,p+.074),wa,0,!1);for(let p=-2;p<=2;p++){let[h,y,w]=c(i*p/2);e.box(h+.04,y-2.453,w,.114,1.12,.114,wa,0,0,null,!0)}}var{abs:ts,min:Fa,max:D1,floor:ka,hypot:If}=Math;function os(e,t,o){if(e>-625||e<-1265||t<-100||t>502||t>ve(e,4))return o;let a=Xe(e,t,14);if(!a)return o;let r=ts(a.offset)-a.w,s=he((a.s-18)/9),i=1-he((r-4)/11);return $(o,Fa(o,a.y-.8-D1(0,r)*.115),s*i)}function Of(e){for(let t of e.tagged.soil){let o=t.geometry,a=o.attributes.position;for(let r=0;r<a.count;r++){let s=a.getX(r),i=a.getZ(r);if(s<-1265||s>-625||i<-93||i>503)continue;let n=a.getY(r),l=os(s,i,n);if(s<-812&&s>-937&&i>64&&i<93){let u=1-he(D1(0,i-80,72-i,-924-s,s+824)/11);l=Fa(l,$(n,-2.8,u))}a.setY(r,l)}a.needsUpdate=!0}}var za=3687507,es=14605520,Da=9538950;function Qf(e,t){tr(t),u2(t);for(let o of x1){if(o.cross){rr(e,t,o);continue}let a=o.rows,r=o.walk,s,i,n=-32,l=-12,u=(v,f)=>v.s<o.end-f;for(let v=1;v<a.length;v++){let f=a[v-1],c=a[v],p=(f.s+c.s)/2;(!s||v%140===0)&&(s=ie(),i=ie(),t.push({item:s,name:o.id+" 路面 "+v,floor:!0},{item:i,name:o.id+" 护岸 "+v,floor:!1}));let h=o.id==="D04-L",y=o.id==="D04-R",w=o.id==="D04-E",x=h||y,d=w?ts((f.z+c.z)/2-117):9999;if(x&&o.end-p<2.62)continue;let m=o.end-f.s,g=!1,b=x&&m<4.7?.002:0,k=(P,z=0)=>f.world(P,z+b),D=(P,z=0)=>c.world(P,z+b),F=f.w,E=c.w,C=s.face,_=(P,z,A,V,q=13,M=P,L=z)=>C(k(P,A),D(M,A),D(L,A),k(z,A),V,q);_(-F,F,0,r?Da:za,r?12:11,-E,E),!r&&p>8.8&&m>7&&d>5&&ka(p/2.81)%2===0&&_(-.061,.061,.009,es),!r&&m<=6.95&&m>6.21&&_(-F+.28,-.13,.01,es);for(let P of[-1,1]){let z=F*P,A=E*P,V=P*(F+o.side),q=P*(E+o.side),M=(G=0,K=0)=>k(V+G*P,K+f.curb),L=(G=0,K=0)=>D(q+G*P,K+c.curb),X=d<2.62&&P>0;if(!r){if(X){_(z,V,.006,za,11,A,q);continue}if(x&&m<=2.62+mt+.001&&(!h||P<0)){let G=o.side-mt;C(k(z),D(A),L(-G,-c.curb),M(-o.side,-f.curb),za,11),C(k(z,-.01),L(-G,-c.curb-.01),L(-G),M(-o.side),9344140,12,!1),C(M(-o.side),L(-G),L(-G+.1),M(-o.side+.1),12893875,12),C(M(-o.side+.1),L(-G+.1),L(),M(),Da,12),C(L(-G),L(),L(0,-c.curb),L(-G,-c.curb),9344140,12,!1);continue}if(w&&P>0&&d<3.425){let G=S=>o.side-D1(0,mt+2.62-ts(S.z-117)),K=G(f),B=G(c);C(k(z),D(A),L(-B,-c.curb),M(-K,-f.curb),za,11),C(M(-K,-f.curb-.01),L(-B,-c.curb-.01),L(-B),M(-K),9344140,12,!1),C(M(-K),L(-B),L(),M(),Da,12);continue}if(m>1.9&&p>7.5&&_(z-.22*P,z-.117*P,.008,15460311,13,A-.22*P,A-.117*P),C(k(z,-.018),D(A,-.018),L(-o.side),M(-o.side),9344140,12,!1),C(M(-o.side),L(-o.side),L(-o.side+.118),M(-o.side+.118),12893875,12),C(M(-o.side+.118),L(-o.side+.118),L(),M(),Da,12),!v||m<=3.8&&x)continue}let H=i.face;if(p<22.7&&!r){H(M(),L(),L(0,-.55),M(0,-.55),8356218,12,!1);continue}if(m<4.7||P>0&&d<3.425||r&&f.s<3.1)continue;if(g||m>14&&p>22.7&&(r||h||y||f.z<318||o.id==="D04-W")){let G=g?.99:.87;if(H(M(0,G),L(0,G),L(-.072,G),M(-.072,G),13157811,0),H(M(-.072,G),L(-.072,G),L(-.072,G-.093),M(-.072,G-.093),8095623,0,!1),H(M(-.033,G*.51),L(-.033,G*.51),L(-.033,G*.51-.04),M(-.033,G*.51-.04),5662059,0,!1),ka(f.s/3.32)!==ka(c.s/3.32)){let[K,B,S]=M(-.034,-.08);e.box(K,B+G/2-3,S,.093,G+.099,.097,6648174,0,0,null,!0)}}if(H(M(),L(),L(0,-6.3),M(0,-6.3),5988958,0,!1),g||f.s<22.6)continue;let J=Fa(9.8,D1(0,(p-23)*.78),D1(0,m-5.4),D1(0,d-5));if(J>.15){let G=Fa(J,1.4);H(M(0,-.091),L(0,-.091),L(G,-.237),M(G,-.237),7898979,43),J>G&&(H(M(G,-.237),L(G,-.237),L(J,-J*.643),M(J,-J*.643),5533002,43),H(M(J,-J*.643),L(J,-J*.643),L(J,-24),M(J,-24),5135186,43,!1))}}if(g&&i.face(k(-4.065,-.534),k(4.065,-.534),D(4.065,-.534),D(-4.065,-.534),5398370,0,!1),p-n>31&&p>32&&m>11&&d>13&&(!r||p>23)){n=p;let P=ka(p/31)%2?1:-1,[z,A,V]=k(P*(F+o.side-.043),f.curb);e.tube(z,A-.47,V,.108,5.06,.108,5990510,0,0,null,!0),e.box(z,A+2.05,V,.57,.117,.53,16765832,2,0,null,!0),e.light(z,V,16760437,6.1,.73)}}if(!r){let v=ie(),f=(c,p)=>{let h=c-3.88,y=a.findIndex(g=>g.s>=h),w=a[y-1],x=a[y],d=w.world(p,.009),m=x.world(p,.009);return d.map((g,b)=>$(g,m[b],(h-w.s)/(x.s-w.s)))};for(let c=-5;c<=5;c++){let p=c*.478;v.face(f(4.51,p-.106),f(4.51,p+.106),f(6.65,p+.106),f(6.65,p-.106),es,13)}t.push({item:v,name:o.id+" 过街通道",floor:!0})}}}function ir(e){let t=ie();e.push({item:t,name:"西口支路 · 枫川町东西口",floor:!0});for(let o of[b1,V0]){let{id:a,x:r}=o,s=vt(dt.find(l=>l.id===a)),i=a==="QW",n=(l,u,v=0)=>{let f=r+u,c=L0(o,f),p=s.at(i?10:s.end-10,(i?-1:1)*u),h=fe(f)+(i?.009:.012);return[f,h+(p[1]-h)*l+v,c+(p[2]-c)*l]};for(let l=0;l<12;l++){let u=l/12,v=(l+1)/12,f=x=>va(o,x),c=(x,d=0)=>n(u,x,d),p=(x,d=0)=>n(v,x,d),h=f(u),y=f(v),w=o.mouth+.01;t.face(c(-h),p(-y),p(y),c(h),3226185,11),l>=5&&t.face(c(-.073,.014),p(-.073,.014),p(.073,.014),c(.073,.014),15248197,13);for(let x of[-1,1])t.face(c(x*(h-.72),.012),p(x*(y-.72),.012),p(x*(y-.55),.012),c(x*(h-.55),.012),15131353,13),t.face(c(x*h),p(x*y),p(x*y,-.89),c(x*h,-.89),7432536,0,!1),t.face(c(x*h,.012),p(x*y,.012),p(x*w,.012),c(x*w,.012),9342082,12)}}}var{hypot:f9,abs:nr,min:rs,max:is,sin:as,cos:ss,PI:Zt}=Math,P1=15248197,F1=16775399;var cr=9669508,Ea=3226185,lr=8886181,E1=[-1,1],Gt=(e,t,o,a,r=3)=>(s,i=0)=>[e+s*o,r+i,t+s*a],ur=e=>Gt(e,Y(-e),0,pe(e),fe(e)),fr=e=>.009*is(0,rs(1,(e-O.x)/50)),pr=(e,t,o,a,r,s,i,n,l=0)=>e.box(t,o,a,r,s,i,n,l,0,null,!0);function p9(e,t){let o=ie(),{strip:a}=o,{box:r,light:s}=e;function i(x,d,m,g){let b=(x+d)*.5,k=(m+g)*.5;pr(e,b,-5.189,k,d-x,10,g-m,4741225,9),pr(e,b,-.115,k,d-x,.222,g-m,cr,12)}i(-128,-102.66,345,475),i(-102.66,-91.72,345,388);function n(x,d,m,g){let b=e.parts.length;i(x,d,345,m);let k=e.parts.splice(b);for(let[D,F,E]of g)for(let C of k)e.parts.push({...C,x:(D+F)/2,w:F-D,z:(m+E)/2,d:m-E})}n(-91.72,58,374.45,[[-91.72,16.85,345],[16.85,57.29,349.8],[57.29,58,350.5]]),n(58,225,407,[[58,59.65,365.6],[59.65,70.71,350.5],[70.71,225,345]]),i(-102.66,-91.72,460,475);function l(x,d,m,g,b,k,{city:D=!0,mark:F=!0,side:E=E1,walk:C=!0,paint:_=!0,face:P=!0}={}){a(x,d,-m,m,b,Ea,11,b,-g,g),F&&a(x,d,-.056,.056,b+.006,P1,13);for(let z of E){if(_&&a(x,d,(m-.26)*z,(m-.157)*z,b+.008,F1,13,b+.008,(g-.26)*z,(g-.157)*z),!C)continue;let A=D?2.34:2;a(x,d,m*z,(m+A)*z,b+.028,D?cr:9013379,12,b+.028,g*z,(g+A)*z),a(x,d,m*z,m*z,b,lr,0,b+.042,g*z,g*z),a(x,d,m*z,(m+.165)*z,b+.044,7832965,12,b+.044,g*z,(g+.165)*z),D&&a(x,d,(m+1.306)*z,(m+1.648)*z,b+.037,P1,14,b+.037,(g+1.306)*z,(g+1.648)*z)}}function u(x,d,m,g=3.4,b=.009,k={}){l(m(x),m(d),g,g,b,b,k)}let v=x=>Gt(x,376,0,1),f=x=>Gt(-119,x,1,0),c=x=>Gt(x,se,0,1),p=x=>Gt(137,x,1,0),h=x=>Gt(16.5,x,1,0);u(-109,10.65,v),u(10.65,22.35,v,3.4,.009,{mark:!1,side:[-1]}),u(22.35,126,v);for(let[x,d,m,g,b]of[[-109,386,10,1,1.5],[-109,se-10,10,1,.5],[126,387,11,-.5,0]]){let k=F=>{let E=ss(F*Zt),C=as(F*Zt);return Gt(x+m*E,d+m*C,E,C)},D=d===se-10;for(let F=0;F<24;F++){let E=k(g+(b-g)*F/24),C=k(g+(b-g)*(F+1)/24),_=D&&F>8;l(E,C,3.4,3.4,.009,.009,{mark:!_,side:_?[-1]:E1})}}u(386,se-10,f),u(-109,-87.04,c),u(-128,-124,c,3.4,.012,{mark:!1,side:[1]}),u(-124,-114,c,3.4,.012,{mark:!1,side:[]}),u(-114,-109,c,3.4,.012,{mark:!1,side:[1]}),ir(t);let y=se-10;for(let x=0;x<24;x++){let d=b=>{let k=Zt*(1-b/48);return Gt(-109+10*ss(k),y+10*as(k),ss(k),as(k))},m=d(x),g=d(x+1);if(x===7&&o.face(m(3.4,.009),g(3.4,.009),[-120.55,3.012,se-3.36],[-122.58,3.012,se-3.36],Ea,11),x>=8){let b=m(3.4,.009),k=g(3.4,.009);b[2]<se-3.4&&o.face(b,k,[k[0],3.012,se-3.39],[b[0],3.012,se-3.39],Ea,11)}}u(-128,-122.52,c,3.4,.0095,{mark:!1,side:[-1]}),l(p(387),p(408),3.4,9.18,.009,.009,{});for(let x of E1)a(p(395),p(408),2.74*x,2.84*x,.019,F1,13,.019,4.39*x,4.49*x);u(379.4,381.85,h,3.43,.011,{mark:!1,side:[],paint:!1}),u(381.85,402.21,h,3.43,.009,{side:[],mark:!1}),a(h(381.85),h(402.23),-.0475,.0475,.02,P1,13);for(let x of E1){let d=h(381.86);a(d,h(402.285),3.136*x,3.23*x,.02,F1,13),a(d,h(402.3),3.389*x,3.591*x,.0465,lr,12),a(d,h(402.19),4.2225*x,4.5595*x,.0365,P1,14)}let w=(x,d,m=0)=>{let g=e.face(x,d,m);for(let b=-4;b<=4;b++)g.B(b*.73,.028,0,.389,.012,2.31,F1,13);g.B(0,.028,1.89,6.43,.012,.229,F1,13)};w(16.5,381.82),w(9.39,376,-Zt/2),w(23.64,376,Zt/2),w(-119,403.4,Zt),w(-104,se,Zt/2);for(let[x,d]of[[-89,417.515],[16.5,388.1],[137,407.64]])for(let m of E1)s(x+(x===-89?0:x===137?9.17:4.14)*m,d+(x===-89?4.91:0)*m,16760708,6.2,.65);t.push({name:"秋叶原北街 · 北口通",item:o,floor:!0})}function v9(e,t){g3(t);let o;for(let a=128;a<1280;a+=2){let x=function(d,m,g,b,k,D=d,F=m,E=g){l(s(d,y+g),i(D,w+g),i(F,w+E),s(m,y+E),b,k)},r=a+2,s=ur(-a),i=ur(-r);(!o||(a-128)%192===0)&&(o=ie(),t.push({name:"西口公路 · "+a,item:o,floor:!0}));let{strip:n,face:l}=o,{w:u,edge:v}=Ve(-a),{w:f,edge:c}=Ve(-r),p=u-rs(1,is(0,(150-a)/22))*.1,h=f-rs(1,is(0,(150-r)/22))*.1,y=fr(-a),w=fr(-r);x(-p,p,0,Ea,11,-h,h),a>=130&&x(-.061,.061,.008,P1,13);for(let d of E1){if(d<0&&(u0(-a-1)||v2(-a-1))||d>0&&(nr(a+1-692)<4||nr(a+1-575)<6.51)){if(a%18===0)for(let g=0;g<6;g++)e.r();continue}x(d*(p-.31),d*(p-.213),.006,F1,13,d*(h-.31),d*(h-.213)),x(d*(p-.156),d*p,.002,5594982,11,d*(h-.156),d*h);let m=Math.max(0,Math.min(1,(1260-a)/40))*.034;if(x(d*p,d*p,-.027,13222322,12,d*h,d*h,m),x(d*p,d*v,m,9604485,12,d*h,d*c),a<462&&x(d*4.58,d*4.89,m+.007,P1,14),x(d*v,d*v,-.87,5856345,0,d*c,d*c,m),x(d*(v-.12),d*v,m+.006,12368042,12,d*(c-.12),d*c),a%18===0){let[g,b,k]=s(d*(p-.079)),D=-Math.atan2(i(0)[2]-s(0)[2],-2);e.box(g,b-2.997+y,k,.47,.012,.153,3095357,0,D);for(let F=-2;F<=2;F++)e.box(g+F*.082*Math.cos(D),b-2.986+y,k-F*.082*Math.sin(D),.025,.009,.15,9144192,0,D)}}}}var{cos:F9,sin:Pa,abs:_e,min:uo,max:Aa,PI:E9,floor:P9}=Math,Ca=e=>Math.min(1,Math.max(0,e)),De=e=>Ca(e)**2*(3-2*Ca(e)),xt=(e,t,o)=>e+(t-e)*o;function Xc(e,t){return t<0?xt(345,30-100*De((e-896)/249),De((e-572)/192)):xt(493,635+48*De((e-1145)/135),De((e-479)/264))}var $c=$1.filter(e=>e.id==="QE"||e.id==="QW").flatMap(e=>e.path.slice(1).map(([t,o,a],r)=>{let[s,i,n]=e.path[r],l=t-s,u=o-i;return[s,i,n,l,u,a-n,1/(l*l+u*u)]}));function Jc(e,t,o){if(e>-116||e<-592||t<387||t>512)return o;for(let[a,r,s,i,n,l,u]of $c){let v=Ca(((e-a)*i+(t-r)*n)*u),f=e-a-v*i,c=t-r-v*n;if(_e(f)>14||_e(c)>14)continue;let p=Math.hypot(f,c);o=xt(uo(o,s+l*v-.112),o,De((p-10.4)/3.6))}return o}function Kc(e,t,o){if(e>-603||e<-1280||t>=422||t>=Y(-e)-16)return o;let a=Y(-e)-t,r=De((-e-603)/39)*De((a-16)/26);if(r<=0)return o;let s=c1(e,t,globalThis.window?.ridgeSurvey),i=Math.hypot(Aa(-1016-e,e+755,0),Aa(t-380,0)),n=De((t-238)/123)*De((i-7)/53),l=xt(s-1.43,o,n);if(e<-1095&&t>218){let u=x1[0].rows,v=0,f=u.length-1;for(;v+1<f;){let x=v+f>>1;u[x].z<=t?v=x:f=x}let c=u[v],p=u[f],h=Ca((t-c.z)/(p.z-c.z||1)),y=_e(e-xt(c.x,p.x,h)),w=xt(c.y,p.y,h)-.95+Aa(0,y-10.8)*.345;l=uo(l,w),l=xt(s-1.4,l,De((e+1279)/22))}return xt(o,l,r)}function e4(e,t){let o=-e,a=Y(o,2),r=_e(t-Y(o))/pe(e),s=Pa(o*.031+t*.014)*.59+Pa(t*.064-o*.027)*.316+.33*Pa(t*.103+o*.074),i=De((r-11)/30),l=De((o-897)/172)*De((r-15)/119)*(10+4.2*s+.013*(o-986)),u=.088+(.064+.095*Pa(e*.79+t*.27))*De((r-7)/8);return os(e,t,Kc(e,t,Jc(e,t,Wo(e,t,a-u+i*s*.28+l))))}function A9(e,t){let o;for(let a=128;a<1280;a+=4){(!o||(a-128)%192===0)&&(o=ie(),t.push({name:"城西 · 地势 "+a,item:o,floor:!1}));let r=a<570,s=a>=570&&a<974;for(let i of[-1,1]){let n=function(f,c){let p=Y(f),h=pe(-f),y=Xc(f,i),w=Ve(-f).edge,x=uo(26,(_e(y-p)-w*h)*.61),d=c<=5?(w-.025)*h+c*x/5:xt((w-.025)*h+x,_e(y-p),(c-5)/23),m=p+i*d;return[-f,e4(-f,m),m]},l=n(a,0),u=n(a+4,0);for(let f=1;f<=28;f++){let c=n(a+4,f),p=n(a,f),h=f<=4,y=r?a<462&&h?7828853:a<294?7438456:6324564:s?h?7899464:9212228:5533760;!(i<0&&a>=1248&&Aa(l[2],u[2],c[2],p[2])<=232)&&![l,u,c,p].some(x=>_t(x[0],x[2]))&&o.face(l,u,c,p,y,r&&a<462&&h?12:43),l=p,u=c}!(i<0&&a>=1248)&&!_t(l[0],l[2])&&!_t(u[0],u[2])&&o.face(l,u,[u[0],-3,u[2]],[l[0],-3,l[2]],r?6713466:5661508,r?5:9,!1);let v=i<0&&(a>=216&&a<264||a>=372&&a<432);if(v){let f=c=>{let p=3.95*uo(1,_e(_e(c[0])-216)/9,_e(_e(c[0])-432)/9);return[c[0],uo(1.48,c[1]-.19),c[2]-p]};o.face(l,u,f(u),f(l),a<294?7438456:6324564,43)}if(r&&(v||d3(l[0],l[2],4))?e.r():r&&(e.rod(l[0],l[1]-3,l[2],u[0],u[1]-3,u[2],.624,9015953).far=!0),a>=932&&a%16===0)for(let f=2;f<28;f+=2){let[c,p,h]=n(a,f);_t(c,h,9.5,_e(n(a,f+2)[2]-h)*.5+7)||e.solid(c,h,19,_e(n(a,f+2)[2]-h)+14,p+4.2)}}}}function C9(e){let t=(o,a,r,s,i=5992551,n=1.96)=>{ea(o,a,r,s)&&e.box(o,n-7,a,r,8,s,i,9,0,null,!0)};t(-335,93,544,170,7435634),t(-209,260,453,174,6386027,1.69),t(309,299,560,93,7435892),t(200,374,67,72,6974567),t(66,256,133,194,6189421),t(-101,275,89,166),t(200,107,150,151,7237991),t(-637,-223,758,196),t(828,-238,887,246),t(520,298,67,306),t(627,172,187,777,6910835),t(748,-130,255,142),t(1912,630,485,164),t(1361,665,995,145),t(-977,94,495,132),t(-787,671,434,188),t(1572,123,250,677),t(5,-958,1420,250),t(826,-1088,564,435),t(-902,-848,627,241),t(-1190,-1290,321,569)}export{Fs as a,D4 as b,F4 as c,ie as d,k4 as e,O as f,a4 as g,s4 as h,yo as i,vr as j,f4 as k,mr as l,Na as m,B1 as n,Ra as o,p4 as p,v4 as q,m4 as r,h4 as s,Y as t,fe as u,hr as v,pe as w,Qe as x,ve as y,h3 as z,u0 as A,d3 as B,ce as C,B7 as D,M7 as E,S7 as F,_7 as G,V7 as H,qn as I,St as J,V3 as K,Ot as L,q3 as M,T3 as N,R3 as O,H7 as P,G3 as Q,Jo as R,Ko as S,j3 as T,U3 as U,W3 as V,H3 as W,Hn as X,Yn as Y,_t as Z,ea as _,uu as $,c1 as aa,fu as ba,pu as ca,vu as da,$1 as ea,u1 as fa,Cu as ga,Bu as ha,Mu as ia,vt as ja,Su as ka,_u as la,K1 as ma,to as na,ao as oa,v2 as pa,p2 as qa,x1 as ra,Xe as sa,Qu as ta,ae as ua,c8 as va,l8 as wa,u8 as xa,Re as ya,p8 as za,v8 as Aa,d8 as Ba,x8 as Ca,g8 as Da,y8 as Ea,R2 as Fa,U2 as Ga,W2 as Ha,z8 as Ia,Se as Ja,Ve as Ka,n4 as La,c4 as Ma,R0 as Na,E8 as Oa,da as Pa,O8 as Qa,dt as Ra,ma as Sa,j0 as Ta,Q8 as Ua,Y8 as Va,Cc as Wa,Z8 as Xa,X8 as Ya,J8 as Za,Tc as _a,Rc as $a,jc as ab,Of as bb,Qf as cb,_c as db,rf as eb,nf as fb,cf as gb,lf as hb,uf as ib,ff as jb,pf as kb,vf as lb,ur as mb,p9 as nb,v9 as ob,Xc as pb,e4 as qb,A9 as rb,C9 as sb};
