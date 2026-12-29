import{a as Yt,b as no,c as so,g as co}from"./part-5VZF22OC.js";import{A as oo,Ja as ro,Ka as Jt,La as lo,Za as io,a as g1,f as lt,h as eo,pa as ao,qb as jt,t as St,ta as Tt,u as to,w as qt}from"./part-ZHLP2ZKU.js";import"./part-VJ5UJVD5.js";import{f as Ht,g as Q1}from"./part-SHC7PUEW.js";import"./part-3EIAL5G4.js";import"./part-6676N62H.js";import"./part-GLPQ2U65.js";import"./part-SFIAGLSN.js";import{b as h1,d as v1,e as _t,f as x1,g as ae,h as K1}from"./part-A34B5SOK.js";import{e as W1,m as $1}from"./part-VTITIPGD.js";import{$ as Ge,Aa as Dt,Eb as Ie,Ja as Z1,P as dt,R as u1,S as kt,T as ut,Ua as X1,Va as H1,Y as G1,Za as ht,ca as at,da as I1,ea as L1,f as d1,fa as Zt,ga as Qe,l as Et,la as m1,lb as J1,ma as Pt,na as E1,o as B1,qb as Y1,rb as O1,ta as Xt,v as U1,ya as mt,z as F1,za as Mt}from"./part-4QZ2GUMH.js";function fo(e){let t=new DataView(e),a=new Uint8Array(e),r=0,u=()=>{let n=t.getUint32(r,!0);return r+=4,n};function i(n,v=1,o=!1,l=!1){let c=l?new Uint16Array(n*v):new Uint32Array(n*v);for(let f=0;f<v;f++){let p=0,s=r;for(let d=f;d<c.length;d+=v,s++){let x=a[s]|a[s+n]<<8|a[s+2*n]<<16|a[s+3*n]<<24;c[d]=p=o?p+x|0:p^x}r+=n*4}return o?c:new Float32Array(c.buffer)}return{u32:u,values:i,done:()=>{if(r!==a.byteLength)throw Error("山道页结束位置有误")}}}function po(e){let t=fo(e),a=new Map,r=t.u32();if(r!==13824)throw Error("山道格网校验失败");let u=t.values(r,2,!0),i=t.values(r,2),n=new Float64Array(i.buffer),v=t.values(t.u32());t.done();let o=0;for(let l=0;l<r;l++){let c=(l/96|0)-72,f=l%96-96,p=u[l*2],s=u[l*2+1];if(!p||s&&s!==(p+1)**2)throw Error("山地高程校验失败");let d={ix:c,iz:f,n:p,d:n[l]};s&&(d.values=v.subarray(o,o+s),o+=s),a.set(c*32768+f,d)}if(v.length!==o)throw Error("山地采样数量有误");return a}async function uo(e,t,a,r,u,i,n){let v=fo(t),o=v.u32();if(!o||o>512)throw Error("山道区段索引有误");for(let l=0;l<o;l++){let c=v.u32(),f=v.u32(),p=v.u32(),s=v.u32();if(!c||c>3e5||f>3e6||p>f)throw Error("山道几何量校验失败");let d=new e.BufferGeometry;d.setAttribute("position",new e.BufferAttribute(v.values(c,3),3)),d.setAttribute("color",new e.BufferAttribute(v.values(c,3),3)),d.setIndex(new e.BufferAttribute(v.values(f,1,!0,!!(s&1)),1)),d.computeVertexNormals(),d.computeBoundingSphere();let x=new e.Mesh(d,r.terrain),{center:g,radius:h}=d.boundingSphere;x.name="Ridge",x.castShadow=h<295,x.userData.audit="ground",x.receiveShadow=!0,a.add(x);let w;p&&(w=new e.BufferGeometry,w.attributes={...d.attributes},w.setIndex(new e.BufferAttribute(v.values(p,1,!0,!!(s&2)),1)),w.boundingSphere=d.boundingSphere,n.swappable++),n.fine+=f/3,n.far+=(p||f)/3,u.push({group:x,p:g,radius:h,kind:"land",full:d,reduced:w}),await i()}v.done()}var Ot=[{url:"./media/map-hill0-67919d1d83ea65.bin",n:953862},{url:"./media/map-hill1-d77b253126e5a4.bin",n:731269},{url:"./media/map-hill2-9f05b2333878fc.bin",n:608130},{url:"./media/map-hill3-40cb971b3f803e.bin",n:654500},{url:"./media/map-hill4-275d38cad5e6eb.bin",n:651816},{url:"./media/map-hill5-093661371db6d8.bin",n:700576},{url:"./media/map-hill6-17a8d57389784a.bin",n:553472}];async function mo(e,t,a,r){let u={fine:0,far:0,swappable:0},i=new AbortController,n=new Map;function v(l){l>=Ot.length||n.has(l)||n.set(l,$1(Ot[l],i.signal).then(c=>({buffer:c}),c=>({error:c})))}let o;try{v(0);for(let l=0;l<Ot.length;l++){v(l+1);let{buffer:c,error:f}=await n.get(l);if(n.delete(l),f)throw f;await ae();let p=await W1(c);l===0?o=po(p):await uo(e,p,t,a,r,ae,u)}if(u.fine!==913400||u.far!==432894||r.length!==321)throw Error("山道区段不完整");return{grid:o,counts:u}}finally{i.abort(),n.clear()}}var Ko={clean_asphalt_diff:"./media/akina-1-ddf9224e9cfa3e.jpg",clean_asphalt_nor_gl:"./media/akina-2-99cdf6b6f0b8a3.jpg",clean_asphalt_arm:"./media/akina-3-dedb9a28ebadd2.jpg",worn_asphalt_diff:"./media/akina-4-3bf71ad2907300.jpg",rock_3_diff:"./media/akina-5-e68a81e113a417.jpg",rock_3_nor_gl:"./media/akina-6-a83383a7468879.jpg",rock_wall_08_diff:"./media/akina-7-9cd907e8d8ce93.jpg",rock_wall_08_nor_gl:"./media/akina-8-862f7ed95069bc.jpg",rock_wall_08_arm:"./media/akina-9-c53192d14045ad.jpg",rock_wall_08_disp:"./media/akina-10-542dad1fad9d72.jpg",bark_willow_02_nor_gl:"./media/akina-11-7d6f905fe7225d.jpg",forest_ground_04_nor_gl:"./media/akina-12-9c3a0200e02ce4.jpg",Maple:"./media/akina-13-399f5bf4f057fe.png",Station_diff:"./media/akina-14-6e40c0fc908f4d.jpg",Station_arm:"./media/akina-15-b21e63637d04b9.jpg",Station_nor_gl:"./media/akina-16-523bd94a1be5dd.jpg",forest_ground_04:"./media/akina-17-50a4dda3087502.jpg",leafy_grass:"./media/akina-18-cfa40bc9d9417d.jpg",rock_face_03:"./media/akina-19-ea48e0e47ad42c.jpg",bark_willow_02:"./media/akina-20-95e1380566834a.jpg"},qo=[0,1742,3497,5451,7552],ea=["溪谷口","杉林坂","五折岭","天镜湖"],Le=7552,De=(e,t=0,a=1)=>Math.max(t,Math.min(a,e)),xe=(e,t,a)=>e+(t-e)*a;function te(e,t,a){let r=De((a-e)/(t-e));return r*r*(3-2*r)}var{sin:ke,cos:Te,abs:Ee,PI:Rt,hypot:Qt,exp:ho,floor:Ye}=Math,vo=[[130,116,36],[306,99,-18],[537,158,-66],[753,123,34],[930,137,69],[1126,124,-11],[1307,116,-72],[1461,142,28],[1643,85,0],[1768,195,73],[2013,138,-53],[2200,90,-78],[2340,167,48],[2551,94,8],[2695,181,-82],[2917,162,56],[3157,115,-36],[3325,142,-77],[3522,118,-151],[3730,122,28],[4015,104,-144],[4283,127,30],[4578,111,-149],[4860,123,22],[5090,136,-136],[5280,140,-186],[5466,149,-135],[5684,142,-179],[5873,115,-136],[6066,143,-164],[6330,145,-177],[6710,172,-161],[6980,130,-205],[7165,97,-172],[7294,118,-302]],y1=[[0,0],[70,0],[215,.09],[360,.111],[444,.113],[515,.132],[710,.133],[885,.12],[975,.132],[1200,.121],[1380,.153],[1490,.152],[1742,.118],[1930,.151],[2070,.126],[2300,.135],[2430,.152],[2630,.121],[2830,.132],[3030,.139],[3280,.158],[3497,.137],[3700,.145],[3977,.12],[4255,.132],[4500,.14],[4720,.129],[4940,.116],[5107,.117],[5300,.133],[5451,.15],[5620,.139],[5860,.145],[6120,.127],[6250,.149],[6520,.138],[6800,.129],[7060,.083],[7160,.077],[7240,.055],[7360,.038],[7412,0],[7552,0]];function ta(e){return e<1742?0:e<3497?1:e<5451?2:3}function yt(e){let t=te(40,76,e)*(1-te(99,126,e)),a=te(7420,7465,e);return[-5.05-5*t-8*a,5.05+16*a]}function S1(e){for(let[t,a,r]of[[620,867,-1],[1190,1420,1],[1840,1980,-1],[2120,2290,1],[2435,2590,-1],[2740,2915,1],[3015,3140,-1],[3250,3420,1],[3610,3690,1],[3895,3980,-1],[4170,4240,1],[4440,4550,-1],[4720,4830,1],[5050,5130,-1],[5370,5550,1],[5770,5960,-1],[6190,6360,1]])if(e>=t&&e<=a)return r;return 0}function A1(){let e=vo.map(([N,R,B],G)=>{let U=G?vo[G-1][2]:0,E=(B-U)*Rt/180,Z=Math.round(R*.21);return{id:G+1,start:N,end:N+R,len:R,enter:U,out:B,turn:E,ease:Z,hairpin:G>=19&&G<=23}}),t=[],a=new Map,r=(N,R)=>N*32768+R,u=0,i=0,n=0,v=0,o=0,l=0;function c(N){for(;N>y1[o+1][0];)o++;let[R,B]=y1[o],[G,U]=y1[o+1];return xe(B,U,te(R,G,N))}function f(N){let R=e[l];return!R||N<R.start||N>R.end?0:R.turn/(R.len-R.ease)*De(Math.min(N-R.start,R.end-N)/R.ease)}for(let N=0;N<=Le;N++){N>e[l]?.end&&l++;let R=c(N),B=f(N),G=-De(2.15*B,-.052,.052);t.push({s:N,x:i,y:n,z:v,heading:u,grade:R,bank:G,k:B});let U=r(Ye(i/48),Ye(v/48));a.has(U)||a.set(U,[]);let E=a.get(U);if(!E.length||E[E.length-1][1]!==N-1?E.push([N,N]):E[E.length-1][1]=N,N===Le)break;let Z=f(N+.5),X=c(N+.5),ee=1/Qt(1,X);i+=ke(u+Z*.5)*ee,v-=Te(u+Z*.5)*ee,n+=ee*X,u+=Z}function p(N,R=0){N=De(N,0,Le);let B=Math.min(Ye(N),Le-1),G=t[B],U=t[B+1],E=N-B,Z=xe(G.heading,U.heading,E),X=xe(G.bank,U.bank,E);return{s:N,d:R,x:xe(G.x,U.x,E)+R*Te(Z),z:xe(G.z,U.z,E)+R*ke(Z),y:xe(G.y,U.y,E)+X*R,heading:Z,bank:X,grade:xe(G.grade,U.grade,E),k:xe(G.k,U.k,E),section:ta(N)}}function s(N,R,B=1/0){let G=B*B,U=-1,E=Ye(N/48),Z=Ye(R/48);function X(oe,se){let Me=a.get(r(oe,se));if(Me)for(let[We,Fe]of Me)for(let Je=Math.max(0,We-1);Je<=Math.min(Le-1,Fe);Je++){let Oe=t[Je],Xe=t[Je+1],tt=Xe.x-Oe.x,ot=Xe.z-Oe.z,zt=N-Oe.x,Lt=R-Oe.z,Y=De((tt*zt+ot*Lt)/(tt*tt+ot*ot)),re=(zt-tt*Y)**2+(Lt-ot*Y)**2;re<G&&(G=re,U=Je+Y)}}if(B===1/0&&(Ee(N)>6e3||Ee(R)>7e3))for(let oe of a.keys()){let se=Math.round(oe/32768);X(se,oe-se*32768)}else for(let oe=0;oe<190;oe++){for(let se=-oe;se<=oe;se++)X(E+se,Z-oe),oe&&X(E+se,Z+oe),Ee(se)<oe&&(X(E-oe,Z+se),X(E+oe,Z+se));if((oe*48)**2>=G)break}if(U<0)return null;let ee=p(U),he=N-ee.x,ve=R-ee.z;for(let oe=0;oe<3;oe++){let se=ee.heading,Me=he*ke(se)-ve*Te(se);if(Ee(Me)<1e-6||G>625)break;let We=De(U+Me/Math.max(.34,1/Qt(1,ee.grade)-ee.k*(he*Te(se)+ve*ke(se))),0,Le);if(We===U)break;U=We,ee=p(U),he=N-ee.x,ve=R-ee.z}return ee.d=he*Te(ee.heading)+ve*ke(ee.heading),ee.along=U===0||U===Le?he*ke(ee.heading)-ve*Te(ee.heading):0,ee.distance=Math.sqrt(G),ee}let d=t[Le],x=p(7496),g=ke(x.heading),h=Te(x.heading),w=p(7519),b=(N,R)=>{let B=209+272*N,G=134*R-118-.451*B;return{x:w.x+g*B+h*G,z:w.z-h*B+g*G}},q={...b(0,0),y:d.y-4.4,rx:272,rz:134},_={join:p(0),start:p(0),finish:p(Le),foot:p(0,-1.94),summit:{...p(Le,1.94),heading:d.heading+Rt},lookout:p(7496,31.53),parking:p(7472.15,18.59)},z={..._.lookout,y:d.y+1.72},S=1600,y=Math.atan2(h,g)-5*Rt/180,k=(S-z.z)/g,C={eye:z,target:{x:z.x+(S-z.z)*Math.tan(y),y:-15,z:S},halfAngle:47*Rt/180,yaw:Rt+y,pitch:-.386,deck:x};function M(N,R){let B=N-z.x,G=R-z.z,U=B*h+G*g,E=B*g-G*h;return{t:U,side:E,lateral:Ee(E),ceiling:z.y-(z.y+15)*U/k}}function P(N,R){let B=(N-w.x)*g-(R-w.z)*h,G=(N-w.x)*h+(R-w.z)*g,U=(B-209)/272,E=(G+118+.451*B)/134;return Qt(U,E)+.017*ke(U*9)*Te(E*6)+.017*ke(12*E+2*U)}let m=N=>ho(-N*N),D=189,V=160,T=24,j=-2760,W=-3792,A=new Float32Array(D*V),I=new Float32Array(D*V);for(let N=0;N<=Le;N+=16){let R=t[N],B=(R.x-j)/T,G=(R.z-W)/T;for(let U=Math.max(0,Ye(G)-18);U<=Math.min(V-1,Ye(G)+19);U++)for(let E=Math.max(0,Ye(B)-18);E<=Math.min(D-1,Ye(B)+19);E++){let Z=(B-E)**2+(G-U)**2;if(Z>340)continue;let X=E+U*D,ee=(1-Z/340)**3/(5+Z)**1.46;I[X]+=ee,A[X]+=ee*R.y}}for(let N=0;N<V;N++)for(let R=0;R<D;R++){let B=R+N*D,G=j+R*T,U=W+N*T,E=De(-U/2830),Z=te(-80,-964,G),X=532*E,ee=956-278*te(798,2662,-U),he=xe(X,ee,Z)*te(0,716,-U);A[B]=I[B]?xe(he,A[B]/I[B],te(9e-5,.009,I[B])):he}function F(N,R){let B=De((N-j)/T,0,D-1.001),G=De((R-W)/T,0,V-1.001),U=Ye(B),E=Ye(G),Z=U+D*E;return xe(xe(A[Z],A[Z+1],B-U),xe(A[Z+D],A[Z+D+1],B-U),G-E)}function O(N,R){let B=P(N,R),G=ke(N*.0043+R*73e-5)*ke(N*.002-R*.0059),U=ke(N*.011+ke(R*.014))*18+ke(R*.013+N*.008)*14+Te(N*.023-R*.019)*7+ke(N*.054+ke(R*.046))*3+Te(R*.106+N*.081)*1.18,E=92*ke(R*.0037+Te(.004*N))+39*Te(N*.008-R*.0055)+31*ke(N*.017-R*.004)+16*Te(N*.031+R*.029),Z=De(te(334,1332,N)+te(-1340,-2340,N)+te(2744,4040,-R)),X=F(N,R)+U*(.568+.7*Z)+Z*(193+E+137*G);if(X+=224*m((N-791)/366)*m((R+1441)/643),X+=136*m((N+1739)/383)*m((R+2085)/619),B<2.61){let Oe=32*m((B-1.23)/.219)*(1+.392*G);X=xe(X,q.y+11+U*.36+Oe,te(2.61,1.17,B)*te(720,888,X)),X=xe(q.y+De((B-1)*55,-26,10),X,te(1.057,1.43,B))}let{t:ee,lateral:he,side:ve}=M(N,R);if(ee>-16){let Oe=1-te(71+1.52*Math.max(0,ee),154+2.15*Math.max(0,ee),he),Xe=Math.max(0,ee+8),tt=.877*Xe+134*(1-ho(-Xe/172)),ot=De(Xe/136)*(.85*U+36*ke(ve*.019+Xe*.0081)+18*Te(ve*.037-Xe*.0075)),zt=Math.max(-15+.012*Math.max(0,-R),d.y-.72-tt+Math.min(.153*Xe,ot));X=xe(X,Math.min(X,zt),Oe*te(-16,-4,ee))}let oe=De(te(-3150,-1670,N)*(1-te(1450,2390,N))),se=te(0,810,-R),Me=14.65+.21*U+E*.041,We=Me+(X-Me)*se;X=xe(X,We,oe*(1-te(588,812,-R)));let Fe=(1-te(82,172,Ee(N)))*te(-260,-108,R)*(1-te(26,139,R));X=xe(X,.039+.082*ke(N*.142)+.099*ke(R*.075)-Math.min(R+78,0)*.026,Fe);let Je=te(127,334,N)*te(-641,-129,R)*(1-te(1096,1610,N));return Je>0&&(X=xe(X,Math.min(X,-17.02-.097*R+Math.min(0,U*.117)),Je)),X+=te(2760,6040,Ee(N))*(484+226*ke(N*.003)*Te(R*.0021)+E+105*G),R>0&&(X=xe(X,-18,te(0,381,R))),X}function J(N,R,B=s(N,R,108)){let G=O(N,R);if(!B||B.distance>108)return G;let[U,E]=yt(B.s),Z=B.d,X=Z<0?-1:1,ee=Qt(Math.max(0,U-Z,Z-E),B.along),he=S1(B.s)===X,ve=B.y+De(Z,U,E)*B.bank-.28,oe=ve+De(G-ve,-ee*.72,ee*(he?1.32:.63))*te(0,5,ee);if(he&&(oe=Math.max(oe,ve+3.5*te(0,3.5,ee)*(1-te(10,37,ee)))),oe=xe(oe,G,te(13,75,ee)),B.s>380&&B.s<540&&(oe-=18*m((B.s-459)/18)*te(102,40,Ee(Z))),B.s===Le&&B.along>0){let se=Math.max(0,B.along-16,-16-Z,Z-23);oe=Math.min(oe,ve+.25*se)}if(B.s===0&&B.along<0&&(oe=Math.min(oe,ve+.17*Math.max(0,-B.along-18,Ee(Z)-7))),B.s>7330&&Z<-14&&P(N,R)<1.12){let se=te(14,31,-Z);oe=xe(oe,G,se)}if(B.s>7370&&Z>20){let se=M(N,R);if(B.s>7454&&B.s<7487){let Me=te(7454,7462,B.s)*(1-te(7477,7487,B.s));oe=xe(oe,Math.min(oe,d.y-.34-1.09*Math.max(0,Math.min(23,Z-21.23))),Me)}oe=xe(oe,Math.min(oe,d.y-.32-Math.max(0,se.t+8)*1.085+Math.max(0,se.lateral-38)*.55),1-te(12,55,se.t))}return oe}function $(N,R){let B=s(N,R),G=yt(B.s),U=B.s>=7478&&B.s<=7514&&B.d>20&&B.d<=32.1,E=B.d>=G[0]-1e-6&&B.d<=G[1]+1e-6&&Ee(B.along)<.001,Z=E?Ee(B.d)<4.05?"asphalt":Ee(B.d)<4.58?"shoulder":Ee(B.d)>5.05?"parking":"drain":U?"deck":P(N,R)<1?"water":"ground",X=J(N,R,B);return{...B,x:N,z:R,y:E?B.y+B.d*B.bank:U?d.y:Z==="water"?Math.max(q.y,X):X,ground:X,limits:G,type:Z,driveable:E}}return{at:p,project:s,surface:$,terrain:J,wild:O,anchors:_,corridor:C,sight:M,lake:q,lakeR:P,lakePoint:b,bends:e,points:t,length:Le,sections:qo,bounds:yt}}function oa(e,t,a={x:0,y:0,z:0},r=0){let{group:u,route:i}=t,n=Math.cos(r),v=Math.sin(r);u.position.set(a.x,a.y,a.z),u.rotation.set(0,r,0),u.updateMatrixWorld(!0),t.align?.();function o(p){let s=p.x-a.x,d=p.z-a.z;return{x:s*n-d*v,y:(p.y??a.y)-a.y,z:s*v+d*n}}function l(p){let s={...p,x:a.x+p.x*n+p.z*v,y:a.y+p.y,z:a.z-p.x*v+p.z*n};return"heading"in p&&(s.heading=p.heading-r),"ground"in p&&(s.ground=p.ground+a.y),s}function c(p){let s=o(p);if(!i.project(s.x,s.z,40))return null;let d=i.surface(s.x,s.z);return Math.abs(d.along)>.001?null:l(d)}function f(p,s,d=.89,x=2.14){let g=Math.sin(s),h=Math.cos(s),w=1/0;for(let b of[-d,d])for(let q of[-x,0,x]){let _=o({x:p.x+b*h+q*g,z:p.z+b*g-q*h}),z=i.project(_.x,_.z,26);if(!z)return{clear:!1,reason:"outside"};if(z.along<-.001)return{clear:!1,reason:"handoff"};if(z.along>3.5)return{clear:!1,reason:"end"};let[S,y]=i.bounds(z.s);w=Math.min(w,z.d-S,y-z.d)}return{clear:w>=0,clearance:w,reason:w<0?"edge":"ok"}}return{toLocal:o,toWorld:l,surface:c,testVehicle:f,worldAt:(p,s)=>l(i.at(p,s)),anchors:Object.fromEntries(Object.entries(i.anchors).map(([p,s])=>[p,l(s)])),corridor:{eye:l(i.corridor.eye),target:l(i.corridor.target),halfAngle:i.corridor.halfAngle,yaw:i.corridor.yaw+r,pitch:i.corridor.pitch},update:p=>t.update(o(p)),time:(p,s)=>t.time(p,s),prepare:(p,s,d,x=!1)=>t.prepare(p,s,d,x),release:()=>t.dispose()}}var ct=Object.freeze({id:"D12-West-01",version:1,x:-1280,y:18,z:438,dx:-1,dz:0,yaw:Math.PI/2,pavementWidth:7,walkWidth:2,grade:0,bank:0,apron:40}),aa=(e,t,a)=>({x:ct.z-a,y:t-ct.y,z:e-ct.x}),Ml=[[-665,1240,6,10,-928,1168,156,0,"西港住商带","西侧由低至高，给港口留下视线"],[700,1225,8,9,1035,1223,266,0,"南湾办公带","承接主城东区的第二组天际线"],[-1440,1330,6,8,-1510,2190,91,0,"西南低层区","避开西侧郊野通路"],[1590,1320,6,8,1840,1160,123,2,"东南制造区","接港区物流轴"],[-1005,95,8,7,-811,-365,112,0,"潮汐住区","退出秋叶原西面，留出山地视廊"],[1005,95,8,7,1180,292,299,0,"东站商务区","对齐中央路口的东西干道"],[-1840,160,5,6,-1665,-1400,69,0,"北西住区","高度递减，避开郊野通道"],[1840,160,5,6,1960,237,125,0,"白塔混合区","东岸形成连续低街廓"],[-1120,-1060,9,9,-743,-1440,157,0,"西北商住区","与北侧产业带以运河分界"],[300,-1160,9,8,330,-1291,163,2,"北岸工业区","保留船坞北向水面"],[1420,-980,7,8,1415,-997,108,0,"东北住宅区","避开北岸港务楼"],[-580,2220,9,5,-605,2240,121,0,"南湾西区","保留南湾航道"],[720,2200,9,5,605,2240,133,0,"南湾东区","南湾两岸共用同一滨线"],[-210,-535,5,2,27,-537,84,2,"船坞仓储区","降低近机库的遮挡"]].map(([e,t,a,r,u,i,n,v,o,l],c)=>({id:"G"+String(c+1).padStart(2,"0"),ox:e,oz:t,x:u,z:i,n:a,m:r,w:a*110+15,d:r*110+15,peak:n,style:v,name:o,use:l})),ra=376,i1=417.515,la=16.5,c1=[];function N1(e,t,a,r,u,i=16){for(let n=0;n<=i;n++){let v=(r+(u-r)*n/i)*Math.PI;c1.push([e+a*Math.cos(v),t+a*Math.sin(v)])}}c1.push([-87.04,i1]);N1(-109,i1-10,10,.5,1);N1(-109,386,10,1,1.5);c1.push([la,ra]);N1(126,387,11,-.5,0);c1.push([137,410]);var ia=[],b1=[443.56,545.44],na=e=>{let t=Math.max(0,Math.min(1,(e-447.6)/93.8));return 332+58*t*t*(3-2*t)},sa=e=>78+16*Math.min(1,Math.max(0,(e-447.6)/93.8));for(let e=0;e<=92;e++){let t=b1[0]+(b1[1]-b1[0])*e/92;ia.push([na(t),t,sa(t)])}var st=[[112,i1,3],[205,i1,3],[310,378,3],[449,407,3.25],[519,398,3.82],[610,400,4.09],[737,459,5.9],[828,498,8.5],[951,476,12.4],[1070,402,16.82],[1142,417,18.24],[1220,438,18],[1280,438,18]],xo=(e,t)=>{let a=st[e],r=st[e-1],u=st[e+1];return!r||!u||(a[t]-r[t])*(u[t]-a[t])<=0?0:(u[t]-r[t])/(u[0]-r[0])};function Vt(e,t=1){if(e<=st[0][0])return st[0][t];for(let a=0;a<st.length-1;a++){let r=st[a],u=st[a+1];if(e>u[0])continue;let i=u[0]-r[0],n=(e-r[0])/i,v=1-n;return r[t]*v*v*(1+2*n)+u[t]*n*n*(3-2*n)+i*n*v*(v*xo(a,t)-n*xo(a+1,t))}return t===1?ct.z:ct.y}function ca(e){let t=Math.max(0,Math.min(1,(-1240-e)/40)),a=t*t*(3-2*t);return{q:a,road:3.5+.55*a,outer:5.5-.45*a}}function fa(e){let t=ct.x+e,a=Vt(-t,2)-ct.y+.009*Math.min(1,Math.max(0,e/50)),r=ct.z-Vt(-t),u=Vt(-t+.05)-Vt(-t-.05),i=Math.atan2(-u,.1),n=Vt(-t+.05,2)-Vt(-t-.05,2),{road:v,outer:o}=ca(t);return{x:r,z:e,y:a,s:0,d:0,along:-e,grade:n/Math.hypot(.1,u),heading:i,k:0,bank:0,lo:-o,hi:o,road:v,section:0}}var Dl=[["远郊","gate",-1280,18,438],["青凪湖","d04Water",-984,-2.1,-154],["青桥","d04Town",-908.8,10.005,320.55],["高校","d04Town",-937.247,26.46,180.679],["秋叶原","akiba",-89,18,445],["美乐蒂","mall",-8.67,21.698,428.24],["星见站","rail",337,18,517],["双塔连廊","link",350.58,83.12,483],["南侧外环 H3","crossing",-596,20.6,691],["大桥西塔","bridge",1618,155,454],["大桥东塔","bridge",1945,155,781],["星环塔","skyline",-226,456,1140],["中枢塔","skyline",742,346,15],["蓝调西塔","skyline",735,98,508],["白塔","skyline",415,297,-80],["海湾","sea",1350,-3.8,635]].map(([e,t,a,r,u])=>({label:e,id:t,world:{x:a,y:r,z:u},local:aa(a,r,u)})),vt={x:-73.04,z:411.56,yaw:Math.PI},_l=vt.z-1.486,w1={x:-74.03,z:420.85,pitch:.131};w1.yaw=Math.atan2(w1.x-(vt.x-1.51),w1.z-vt.z);var pa=-75.366,Sl=[[-79.42,409.57-5.58,5.31,5.97],[-79.42,409.57-.12,2.78,.984],[-79.42+1.935,409.57-.052,1.222,.261],[-79.42+2.18,409.57+.265,.61,.53],[-79.42-2.557,409.57+.21,.154,.364],[-79.42-2.97,409.57+.21,.54,.55],[-79.42-2.57,409.57-1.709,.194,3.633],[-79.42+2.57,409.57-1.709,.194,3.633],[-79.42+2.237,409.57-1.54,.532,1.681],[vt.x,vt.z-4.19,3.68,.683],[vt.x+1.138,vt.z-3.772,.102,.11],[-86.35,410.685,1.71,1.77],[-88.11,402.27,.631,18.577],[-84.576,405.919,1.412,2.345],[-87.61,423.21,.35,.36],[-86.44,424.78,1.456,1.447],[-82.736,424.78,1.456,1.447]],ql=Object.freeze({x:136,z:570}),Vl=[["南口步行道","枫川町 · 红桥",137,496.7,Math.PI],["枫川町","往右转  →",137,509.94,Math.PI],["枫川町","←  往左转",122.07,508,Math.PI/2],["涩谷","往右转  →",124,506.08,0],["涩谷","←  往左转",138.92,508,-Math.PI/2],["涩谷南口","商店街 · 十字路口",124,518.57,0]],rt={edge:7.58,water:1.39,bridge:-24.65,foot:22,store:-13.55,front:11.55,min:-52,max:42,eye:1.72},a1=["枫川町",-10.3,0,-.685],Cl=[{id:"bench",name:"枫树长椅",x:a1[1],z:a1[2],yaw:a1[3],pitch:.052,dx:0,dy:66},{id:"bridge",name:"红色石拱桥",x:-9.616,z:rt.bridge,yaw:-Math.PI/2,pitch:.001,dx:-48,dy:68},{id:"shop",name:"河畔便利店",x:8.596,z:rt.store,yaw:-Math.PI/2,pitch:-.064,dx:-57,dy:-68},{id:"sweets",name:"和菓子铺",x:8.784,z:-5.24,yaw:-Math.PI/2,pitch:-.138,dx:77,dy:-65},{id:"wood",name:"木桥",x:9.171,z:rt.foot,yaw:1.379,pitch:-.093,dx:28,dy:-67}],Al=[[10.85,-10.78,.731,2.158],[10.815,-8.41,1.073,.95],[10.962,-5.046,1.37,3.04],[10.91,-1.11,.947,1.19],[10.749,-18.458,.494,.511],[10.918,-22.7,.683,.726],[11.15,4.34,.795,1.046],[10.9,13.434,1.14,1.316],[10.8,-34.7,.71,.91],[-15.98,-19.3,1.55,1.788],[14.102,rt.store-1.917,2.28,.789],[14.102,rt.store+1.932,2.28,.789],[17.63,rt.store,.901,7.6],[16.01,rt.store+2.216,.811,2.88],[16.849,rt.store+2.111,.49,.49],[13.5,rt.store-1.132,.48,.48]],Nl=[{code:"01",name:"星见百货",x:320,z:416,y:78,side:1},{code:"02",name:"东口车站",x:402,z:573,y:94,side:-1}].map(e=>({...e,yaw:e.side*Math.PI/2,lx:e.x+29.6*e.side,lz:e.z+13*e.side,bx:e.x+6.8*e.side})),da={x:137,z:445,min:58,top:407,bottom:478,doorX:199,doorZ:435},Tl=[["中央路口",352.78,444,Math.PI+.93],["灯笼横丁",344,487,Math.PI/2],["星见车站",353.65,539.6,.31],["海滨步道",232.1,447,Math.PI-.46],["涩谷十字路口",123.14,461.62,-.742],["蓝白便利店",199,440.96,0],["站前拉面店",353.19,474.17,Math.PI/2],a1],{PI:ua,sin:jl,cos:Rl,abs:Wl}=Math,Bl=ua/2,{x:Ul,z:Fl}=da,{PI:Gl,atan:Il,abs:Ll,max:El,min:Zl}=Math,$t=Math.PI/2,ma=["parts","books","retro","crane","capsule","figures","manga","av","pc","camera","coffee","disc"],ha=["cables","manga","console","arcade","capsule","cases","books","speaker","keyboards","lenses","cakes","manga"];function va(e,t){let[a,r,u,i,n,v,o]=e,l=v?-1:1,c=Math.min(i-.986,8.41+.264*(t%3)),f=u/2,p=[],s=[],d=(_,z,S,y,k,C,M)=>{let P=Math.abs(Math.sin(S))>.5,m=a+l*_,D=r+l*z;s.push([m,D,(P?k:y)+.072,(P?y:k)+.072]),p.push({x:m,z:D,yaw:S+v*$t,span:y,depth:k,type:C,zone:M,seed:t*7+p.length*3})},x=ma[o],g=ha[o],h=t===4?"fans":x,w=_=>t===4?_===-1?"fans":"capsule":_<0||o===3?x:g;s.push([a,r-l*(i+c)*.5,u,i-c]);for(let _ of[-1,1]){s.push([a+l*_*(f-.141),r-l*c*.5,.293,c+.038]),s.push([a+l*_*(u/4+.533),r,u/2-1.065,.166]);let z=f-1.487;d(_*(z/2+1.213),-1.061,0,z-.095,1.081,w(_),"front");let S=_===-1?x:g;for(let k=0;k<2;k++){let C=(c-2.877)*.5;d(_*(f-.69),-1.866-(k+.5)*C,-_*$t,C-.121,.775,k?S:g,"side")}let y=Math.min(2.334,f-2.673);if(o===3)d(_*(1.448+y*.5),-4.48,0,y,1.126,"crane","island"),u>15&&d(_*7.46,-4.48,0,3.448,1.126,"arcade","island");else if(o===10)d(_*(1.34+y*.5),-4.62,0,y,1.724,"table","island");else if(o===4)d(_*(1.42+y*.5),-4.553,-_*$t,2.388,.875,_===-1?h:x,"island");else{let k=(t%3===1||o===2||o===8)&&u>9.8;d(_*(1.19+y*.5),-4.542,k?-_*$t:0,k?2.579:y,.946,_===-1?h:g,"island")}}let b=Math.max(3,Math.round((u-.73)/3.28)),q=(u-.772)/b;for(let _=0;_<b;_++){let z=_===Math.floor(b/2),S=o===3?"arcade":o===10?z?"coffee":"cakes":o===4?t===4&&_%2?"fans":"capsule":z?"till":_%2?g:h;d((_+.5-b*.5)*q,-c+.49,0,q-.067,.902,S,"back")}return{D:c,items:p,solid:s,core:x,secondary:g}}var q1={x:2.176,z:422.27,base:7.3,bed:.898,hole:{x:-.471,z:.271},reach:.528,depth:.342},{x:Xl,z:Hl,base:Jl,bed:Yl,hole:Ol}=q1,Vo=[[],[],[],[]],xa=[["gift","tag","plush","bag","wrap"],["plush","tag","doll","paper","plush"],["bag","home","mirror","mirror","bag"],["gift","home","tea","coffee","tea"]],ga=[["wrap","bag","hero","tag","plush"],["tag","paper","plush","tag","doll"],["bag","home","bag","fashion","home"],["gift","tea","coffee","menu","gift"]];for(let e=0;e<4;e++){let t=(a,r,u,i,n,v=.935)=>Vo[e].push({x:a,z:r,yaw:u,w:i,depth:v,type:n});for(let a=0;a<5;a++)e===2&&a===3||(e===2&&a===2?t(-1.93,414.654,0,6.41,"mirror",1.022):t(-10.412+a*3.39,414.654,0,3.325,xa[e][a]));t(-12.436,416.917,Math.PI/2,3.346,["plush","tag","bag","tea"][e]);for(let a=0;a<5;a++)t(10.379,415.973+a*3.135,-Math.PI/2,3.057,ga[e][a]);if(t(9.226,414.61,0,1.142,["tag","paper","bag","tea"][e],.782),e>0)for(let a=0;a<2;a++)t(5.774+2.695*a,429.771,Math.PI,2.634,["gift","plush","home","gift"][e],.813)}var ya=Vo.map(e=>e.map(({x:t,z:a,yaw:r,w:u,depth:i})=>Math.abs(Math.sin(r))>.5?[t,a,i+.151,u+.059]:[t,a,u+.059,i+.151]));ya[1].push([q1.x,q1.z-.071,1.483,1.55]);var Ql=[[17,-8.42,421.69,Math.PI,"browse",0],[36,-1.64,423.18,.63,"browse",0],[8,6.72,420.655,0,"serve",4.3],[27,-6.36,424.599,-.78,"browse",4.3],[21,-8.49,428.28,2.358,"browse",4.3],[7,9.15,424.63,Math.PI/2,"browse",4.3],[4,-8.42,421.19,Math.PI,"browse",8],[11,6.85,420.643,0,"serve",8],[42,-1.953,417.51,Math.PI,"text",8],[13,6.451,422.674,0,"serve",11.7],[2,-9.207,426.25,Math.PI/2,"dine",11.7],[7,-6.977,426.25,-Math.PI/2,"dine",11.7],[11,-1.266,421.762,-Math.PI/2,"dine",11.7],[33,-3.254,417.656,Math.PI/2,"dine",11.7]],ba=[[-65,430,11,15,4,0,0],[-54,430,10.6,15,5,0,1],[-43.5,430,10,15,6,0,2,"ruby"],[-33.7,430,9.3,15,4,0,3],[-21.8,430,13.8,15,6,0,4,"azure"],[28,430,12,15,5,0,5],[40,430,11.8,15,4,0,6,"ruby"],[51,430,9.9,15,6,0,7],[-64,460,13,15,5,2,8],[-51,460,12.8,15,4,2,9,"azure"],[-30,460,11,15,6,2,10],[-18,460,12,15,4,2,11],[-6.5,460,10.5,15,5,2,5,"ruby"],[13,460,10.5,15,4,2,4],[34,460,12,15,5,2,7,"azure"],[47,460,13,15,4,2,8],[-68,406,10,14,4,0,10],[-57,406,11,14,4,0,1],[-43,406,9,14,5,0,11],[-24,398,22,10,5,0,3,"game"],[-5,406,10,14,4,0,5],[6,406,11,14,3,0,2],[26,406,10,17,4,0,0],[37,406,11.8,17,3,0,1],[50,406,11.2,17,5,0,6],...[-66,-54,-31,-19,-6,7,19,35,48].map((e,t)=>[e,483,11.5,16,3+t%3,2,[9,8,7,10,6,11,4,5,2][t]])],wa=[-68,-46,-28,-12,10,30,48],za=[-62,-38,-18,6,25,43,53],ka=[-55,-20.82,-4.73,32,51.94],nt=[];for(let[e,t]of ba.entries())nt.push(...va(t,e).solid);for(let e of[-1,1]){for(let t of wa)nt.push([t,445+13.04*e,1.32,1.32]);for(let t of ka)nt.push([t,445+e*10.13,.29,.29]);for(let t of za)nt.push([t,445+10.14*e,.27,.27]);for(let[t,a]of[[-67,-47],[-35,-25],[-13,-5],[5,10],[22,36],[44,53]])nt.push([(t+a)/2,445+e*9.46,a-t,.16]);nt.push([e<0?pa:-73.33,445+e*14.22,.82,.715]),nt.push([3.25+e*3.57,467.5,1.18,15]),nt.push([-24+e*9.3,403,1.54,1.54])}var{abs:$l,sin:Kl,cos:ei,min:ti,max:oi,hypot:ai}=Math,{abs:Pe,sin:go,cos:z1,hypot:Pa,min:Ma,max:Da,PI:ri}=Math;function _a(e,t=!1){let a=(n,v,o)=>{if(t&&v>0){let c=fa(v);return c.d=(n-c.x)*z1(c.heading),c.city=!0,Math.abs(c.d)>42?null:c}let l=o?.city?null:o;if(!l||Pe(n-l.x)+Pe(v-l.z)>45)return e.project(n,v,41);for(let c=0;c<4;c++){let f=n-l.x,p=v-l.z,s=go(l.heading),d=z1(l.heading),x=f*s-p*d,g=f*d+p*s;if(Pe(x)<1e-6||l.s===0&&x<0||l.s===e.length&&x>0)return{...l,d:g,along:x,y:l.y};let h=De(l.s+x/Da(.309,1/Pa(1,l.grade)-l.k*g),0,e.length);l=e.at(h)}return e.project(n,v,41)};function r(n,v,o){let l=a(n,v,o);if(!l)return null;if(l.city)return{...l,deck:!1,level:l.y+(Pe(l.d)>l.road?.028:0)};let[c,f]=yt(l.s),p=l.s>=7478&&l.s<=7514&&l.d>=f-.01&&l.d<=32.1;return{...l,lo:c,hi:f,deck:p,level:l.y+l.d*l.bank+(Pe(l.d)>4.03&&Pe(l.d)<=5.05?.011:0)}}function u(n,v,o=.34,l=!1,c){let f=r(n,v,c);if(!f)return!0;let{s:p,d:s,along:d,lo:x,hi:g}=f,h=p>=7478+o&&p<=7514-o;return l?d>8.85||d<(t?-1154:-8.85)||(s<x-.12||s>(h?32.84:g+.12))&&(Pe(s)>Pe(s<0?x:g)+1.71||S1(p)===Math.sign(s)):!!(d<(t?-1147:-3.61)+o||d>3.55-o||s-o<x||s+o>(h?31.967:g)||s>24.8&&Pe(p-7496)<17.21&&Pe(s-25.58)<.323+o&&Ma(Pe(Pe(p-7496)-8.72),Pe(Pe(p-7496)-14.96))<1.041+o||p>=7466&&p<=7478&&s>20.82-o||p>7458&&Pe(s-20.95)<.265+o&&[7460,7466,7478,7514,7523,7532,7541,7550].some(w=>Pe(p-w)<.276+o)||p>7440&&Pe(s-20.04)<.145+o&&[-35,-23,24,39].some(w=>w!==-23&&Pe(p-7496-w)<.17+o))}function i(n,v){let o=z1(n.yaw),l=go(n.yaw),c=a(n.x,n.z,v);if(!c)return"道路边界";for(let f of[-.879,.879])for(let p of[-2.132,0,2.132]){let s=n.x+o*f+l*p,d=n.z-l*f+o*p,x=a(s,d,c);if(!x)return"道路边界";let[g,h]=x.city?[x.lo,x.hi]:yt(x.s);if(x.d<=g+.016||x.d>=h-.016)return S1(x.s)===Math.sign(x.d)?"挡土墙":x.s>7477&&x.s<7515&&x.d>0?"观景平台":"护栏";if(x.along<(t?-1147:-4.26))return t?"城西交接":"山脚入口";if(x.along>3.86)return"山顶终点";if(x.s>7458&&x.d>20.68&&[7460,7466,7478,7514,7523,7532,7541,7550].some(w=>Pe(x.s-w)<.28))return"石柱";if(x.s>7460&&x.d>19.78&&[-35,-23,24,39].some(w=>Pe(x.s-7496-w)<.27&&w!==-23))return"停车区灯柱";if(x.s>=7466&&x.s<=7478&&x.d>20.74)return"临崖车挡";if(x.s>7460&&((x.s<7466||x.s>7514)&&Pe(x.d-18.97)<.13||Pe(x.d+11.845)<.13))return"停车挡块"}return""}return{resolve:a,location:r,blocked:u,testVehicle:i}}function Sa(e){let t={};for(let a of["diff","nor_gl","arm"]){let r=Ht(e["Station_"+a]);r.anisotropy=4,r.wrapS=r.wrapT=Et,r.needsUpdate=!0,t["worn_"+a]={value:r}}return t}var T1=`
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
`,qa=`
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
`,Va=`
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
`,Ca=`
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
`,Aa=`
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
`,Na=`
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
`,f1=`
uniform vec3 sunDir;
uniform sampler2D noiseMap,heights;
uniform float uTime,night,afternoon,stationView;
`+Va+`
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
`,V1=f1+`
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
}`,li=T1+qa+f1+`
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
`+Ca+Aa+Na+`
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
}`,ii=f1+`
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
}`,ni=f1+`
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
}`;function be(e=12){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Ta(e,t,a,r,u=!1){let i=document.createElement("canvas");i.width=t,i.height=a,r(i.getContext("2d"),t,a);let n=new e.CanvasTexture(i);return n.colorSpace=e.SRGBColorSpace,u&&(n.wrapS=n.wrapT=e.RepeatWrapping),n.anisotropy=4,n}function He(e,t=0,a=0,r=0){let u=Math.cos(e.heading),i=Math.sin(e.heading);return[e.x+t*u+r*i,e.y+a,e.z+t*i-r*u]}function qe(e){let t=[],a=[],r=[],u=[],i=new e.Color,n=(c,f,p,s)=>{t.push(...c),i.set(f),a.push(i.r,i.g,i.b),r.push(p,s)};function v(c,f,p,s,d,x=0,g=0,h=1,w=1){let b=t.length/3;n(c,d,x,g),n(f,d,h,g),n(p,d,h,w),n(s,d,x,w),u.push(b,b+1,b+2,b,b+2,b+3)}function o(c,f,p,s,d,x,g,h){let w=(M,P,m)=>He(c,f+d*M/2,p+x*P/2,s+g*m/2),b=w(-1,-1,-1),q=w(1,-1,-1),_=w(1,-1,1),z=w(-1,-1,1),S=w(-1,1,-1),y=w(1,1,-1),k=w(1,1,1),C=w(-1,1,1);v(S,y,k,C,h),v(z,_,q,b,h),v(b,q,y,S,h),v(q,_,k,y,h),v(_,z,C,k,h),v(z,b,S,C,h)}function l(c,f,p=!1,s=!0){if(!u.length)return;let d=new e.BufferGeometry;for(let[g,h,w]of[["position",t,3],["color",a,3],["uv",r,2]])d.setAttribute(g,new e.Float32BufferAttribute(h,w));d.setIndex(u),d.computeVertexNormals(),d.computeBoundingSphere();let x=new e.Mesh(d,f);return x.castShadow=p,x.receiveShadow=s,c.add(x),x}return{box:o,quad:v,flush:l}}function ja(e,t,a,r,u,i="#195649",n=3.2,v=1.32,o=1){let l=Ta(e,512,216,(f,p,s)=>{f.fillStyle=i,f.fillRect(0,0,p,s),f.strokeStyle="#fff8df",f.lineWidth=6,f.strokeRect(9,9,p-18,s-18),f.textAlign="center",f.fillStyle="#fff9df",f.font="bold 80px sans-serif",f.fillText(r,256,106,464),f.font="bold 36px sans-serif",f.fillText(u,256,171,460)}),c=new e.Mesh(new e.PlaneGeometry(n,v),new e.MeshLambertMaterial({map:l,emissiveMap:l,emissive:5723991}));return c.position.set(a.x,a.y,a.z),c.rotation.y=-a.heading+(o<0?Math.PI:0),t.add(c),c}var Ra=V1.slice(0,V1.indexOf("varying vec3 ray;")),Wa=`
 vec3 layerAir(vec3 v){
   float heat=pow(max(0.,dot(v,sunDir)),12.);
   vec3 day=mix(vec3(.716,.805,.878),vec3(.865,.866,.812),heat);
   vec3 eve=mix(vec3(.631,.474,.546),vec3(.922,.59,.396),heat);
   return mix(mix(day,eve,afternoon),vec3(.074,.122,.212),night);
 }`,Ba=V1.replace("varying vec3 ray;",Wa+" varying vec3 ray;").replace("gl_FragColor=vec4(c,1.);","c=mix(c,layerAir(D),(1.-smoothstep(-.043,.023,D.y))*smoothstep(330.,782.,cameraPosition.y));gl_FragColor=vec4(c,1.);").replace(/float dusk=.+;/,"float dusk=afternoon;").replace("c=mix(c,mix(vec3(.99,.568,.299),vec3(.331,.337,.538),smoothstep(.12,.88,D.y))+.18*cloud*low,.78*dusk);",`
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
  `);function Ua(e,t){let a=l=>({value:l}),r=be(128),u=new Uint8Array(256*256);for(let l=0;l<u.length;l++)u[l]=r()*256;let i=new e.DataTexture(u,256,256,e.RedFormat);i.wrapS=i.wrapT=e.RepeatWrapping,i.magFilter=e.LinearFilter,i.minFilter=e.LinearMipmapLinearFilter,i.generateMipmaps=!0,i.needsUpdate=!0;let n=l=>{let c=Ht(t[l]);return c.anisotropy=4,c.wrapS=c.wrapT=e.RepeatWrapping,c.needsUpdate=!0,c},v=new e.DataTexture(new Uint8Array([0,0,0,0]),1,1);v.needsUpdate=!0;let o=new e.DataTexture(new Uint8Array([255,255,255,255]),1,1);return o.needsUpdate=!0,{...Sa(t),forestGround:a(n("forest_ground_04")),grassGround:a(n("leafy_grass")),rockFace:a(n("rock_face_03")),bark:a(n("bark_willow_02")),sunDir:a(new e.Vector3(.827,.512,.38).normalize()),noiseMap:a(i),uTime:a(0),night:a(0),afternoon:a(0),actorPV:a(new e.Matrix4),actorMap:a(o),actorLit:a(0),localPV:a(new e.Matrix4),lightPV:a(new e.Matrix4),localShadow:a(o),cityShadow:a(o),shadowTexel:a(1/2048),passInv:a(new e.Matrix4),passHub:a(new e.Vector4),stationView:a(0),laneView:a(0),saturationWet:a(0),shower:a(0),heights:a(v),carSpot:a(new e.Vector4),carDir:a(new e.Vector3(0,0,-1)),tail:a(0),streetMirror:a(v),streetWet:a(0),puddlePV:a(new e.Matrix4),lakeMirror:a(v),lakePV:a(new e.Matrix4),lakeWet:a(0),illumination:a(v),leadMap:a(t.Lead?n("Lead"):v),castMap:a(v),focal:a(new e.Vector3),wide:a(0),sunShade:a(1),roadUV:a(new e.Vector3)}}function Fa(e,t,a){let r=new e.Mesh(new e.BoxGeometry(1,1,1),new e.ShaderMaterial({uniforms:t,vertexShader:`varying vec3 ray;
 void main(){
    ray=position;
    vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=clip.xyww;
 }`,fragmentShader:Ba,side:e.BackSide,depthWrite:!1,depthTest:!0}));return r.name="Dock 12 · sky",r.frustumCulled=!1,r.renderOrder=999,a.add(r),r}var $e=Ra+`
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
`,Ga=`
 attribute vec3 color;
 varying vec3 P,N,tint;
 varying vec2 st;
 void main(){
   vec4 p=vec4(position,1.);vec3 n=normal;tint=color;
   #ifdef USE_INSTANCING
    p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
   #endif
   #ifdef USE_INSTANCING_COLOR
    tint*=instanceColor;
   #endif
   vec4 w=modelMatrix*p;P=w.xyz;N=normalize(mat3(modelMatrix)*n);st=uv;
   gl_Position=projectionMatrix*viewMatrix*w;
 }`,Ke=$e+`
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
`,Ia=Ke+`void main(){
  vec3 n=face(),c=pow(max(tint,vec3(.0001)),vec3(1./2.2));
  float bright=smoothstep(.61,.93,c.g);
  float metal=1.-smoothstep(.013,.186,abs(c.b-c.r)+abs(c.b-c.g));
  vec3 v=metalTone(c,n,metal*.83);
  v+=bright*vec3(.081,.098,.145)*night;
  gl_FragColor=vec4(aerial(v,P),1.);
}`,La=Ke+`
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
 }`,Ea=Ke+`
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
 }`,Za=Ke+T1+`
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
  }`;function Ze(e,t,a,r=Ga,u={}){return new e.ShaderMaterial({uniforms:t,vertexShader:r,fragmentShader:a,side:e.DoubleSide,...u})}function Xa(e,t){let a=Ze(e,t,Ke+`void main(){
   vec3 c=pow(max(tint,vec3(.0001)),vec3(.4545));
   c*=.785+.13*shadowPass(P,face())+.21*night;
   vec3 local=passLocal(P);
   if(local.y>passHub.y+.81) c+=vec3(.259,.213,.115)*clamp(night+afternoon,0.,1.);
   gl_FragColor=vec4(aerial(c,P),1.);
 }`),r=Ze(e,t,Ke+`void main(){
   vec3 n=face();
   vec2 g=st*vec2(4.,14.);
   float cover=1.-smoothstep(.08,.39,max(fwidth(g.x),fwidth(g.y)));
   vec2 bar=abs(fract(g)-.5);
   float lit=max(smoothstep(.371,.44,bar.x),smoothstep(.31,.4,bar.y));
   vec3 c=mix(vec3(.114,.128,.158),vec3(.583,.607,.624),mix(.37,lit,cover));
   gl_FragColor=vec4(aerial(metalTone(c,n,.586),P),1.);
 }`),u=Ze(e,t,Ke+T1+`
 void main(){
   vec3 n=face();
   vec2 coord=vec2(st.x,st.y);
   float slab=1.-smoothstep(155.,288.,st.y);
   vec2 tile=coord*mix(vec2(1.57,.993),vec2(2.238,1.69),slab);
   vec2 gap=abs(fract(tile)-.5);
   float wear=noise(coord*19.);
   float edge=smoothstep(.471,.494,max(gap.x,gap.y)+.007*wear);
   float joint=(.19+.699*slab)*edge*(1.-smoothstep(.1,.61,fwidth(tile.y)));
   vec3 col=mix(vec3(.438,.444,.473),mix(vec3(.732,.616,.571),vec3(.651,.639,.651),smoothstep(0.,97.,st.y)),slab);
   float stain=fb(coord*vec2(4.,1.09));
   col*=.679+.364*stain+.145*h21(floor(tile))-.476*joint;
   col=mix(col,vec3(.409,.424,.42),tint.r*.428);
   col=mineral(col,coord*.45,n,sunDir,normalize(cameraPosition-P),.083);
   vec3 c=col*shadeAt(P,n,.921,shadowPass(P,n));
   gl_FragColor=vec4(aerial(c,P),1.);
 }`),i=Ze(e,t,Ke+`
 uniform sampler2D foliageAtlas;
 void main(){
   vec4 f=texture2D(foliageAtlas,st);
   if(f.a<.42)discard;
   vec3 c=mix(f.rgb,tint,.17)*.739*shadeAt(P,vec3(0.,1.,0.),.8,shadowPass(P,vec3(0.,1.,0.)));
   gl_FragColor=vec4(aerial(c,P),1.);
 }`),n=Ze(e,t,Ke+`
 void main(){
   vec2 uv=st-.5;
   float distort=uv.x+.832*abs(uv.y)-.178;
   float edge=max(abs(uv.x),abs(uv.y));
   float aa=clamp(fwidth(distort)*.48,.003,.06);
   float arrow=(1.-smoothstep(.158-aa,.158+aa,abs(distort)))*(1.-smoothstep(.428-aa,.428+aa,abs(uv.y)));
   vec3 col=mix(vec3(.963,.926,.634),vec3(.897,.243,.084),arrow);
   col=mix(col,vec3(.52,.55,.52),smoothstep(.462,.482,edge));
   vec3 beam=headlight(P);
   col*=.809+.158*shadowPass(P,face())-.412*night+beam*2.4;
   gl_FragColor=vec4(aerial(col,P),1.);
 }
 `);return{paddy:Ze(e,t,Ke+`
   void main(){
     vec3 n=face();
     if(n.y<0.)n=-n;
     vec2 u=passLocal(P).xz;
     float chop=noise(u*vec2(20.7,13.14));
     float ripples=fb(u*vec2(3.42,.67));
     float stems=abs(fract(u.x*2.168+.246*ripples+.117*sin(u.y*.7))-.5);
     float wave=fb(u*.33);
     float value=.31*chop+.413*ripples+.19*wave-.278*smoothstep(.342,.51,stems);
     vec3 base=mix(vec3(.645,.388,.093),vec3(.899,.707,.248),tint.g);
     base=mix(base,vec3(.618,.546,.191),tint.b*.777);
     base=mix(base,vec3(.456,.558,.171),1.-smoothstep(.24,.67,tint.r));
     base*=.589+.958*value;
     base*=.88+.211*fb(u*.063)+.174*noise(u*.7)-.078*step(.742,st.x);
     vec3 col=base*shadeAt(P,n,.953,shadowPass(P,n));
     gl_FragColor=vec4(aerial(col,P),1.);
   }
 `),arrows:n,shoulder:u,litter:i,land:Ze(e,t,La),asphalt:Ze(e,t,Ea),wall:Ze(e,t,Za),solid:Ze(e,t,Ia),glow:a,grate:r,U:t}}var{sin:si,cos:ci,abs:fi,floor:pi,hypot:di,max:ui,min:mi}=Math,Ha=$e+`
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
 }`;function Ja(e,t,a,r){let{x:u,z:i,y:n}=t.lake,v=[0,0,0],o=[],l=320;for(let p=0;p<l;p++){let s=p*Math.PI*2/l,d=Math.cos(s),x=Math.sin(s),g=.86,h=1.15;for(let b=0;b<17;b++){let q=(g+h)*.5,_=t.lakePoint(q*d,q*x);t.lakeR(_.x,_.z)<1.008?g=q:h=q}let w=t.lakePoint(h*d,h*x);v.push(w.x-u,0,w.z-i),o.push(0,(p+1)%l+1,p+1)}let c=new e.BufferGeometry;c.setAttribute("position",new e.Float32BufferAttribute(v,3)),c.setIndex(o),c.computeVertexNormals();let f=new e.Mesh(c,Ze(e,r.U,Ha,`
   varying vec3 P;
   void main(){vec4 p=modelMatrix*vec4(position,1.);P=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`));return f.position.set(u,n,i),a.add(f),f.name="Crater lake",f}function Ya(e,t,a,r,u,{study:i=!1}={}){let n=new e.Group;a.add(n),n.name="Skyline deck";let v=qe(e),o=qe(e),l=qe(e),c=qe(e),f=qe(e),p=be(913),s=Ze(e,r.U,$e+`
    varying vec3 P,N,tint;varying vec2 st;
    uniform sampler2D bark;
    void main(){
      vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;
      vec2 q=passLocal(P).xz*vec2(.39,4.8);
      float grain=noise(q*5.)*.3+fb(q)*.7;
      vec3 c=pow(tint,vec3(.4545))*(.719+.61*grain);
      float shade=shadowPass(P,n);
      gl_FragColor=vec4(aerial(c*shadeAt(P,n,.91,shade),P),1.);
    }`),d=Ze(e,r.U,$e+`
   varying vec3 P,N,tint;
   uniform sampler2D rockFace;
   void main(){
      vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;
      vec3 p=passLocal(P)-passHub.xyz;
      vec2 e=vec2(cos(passHub.w),sin(passHub.w));
      vec2 rd=vec2(dot(p.xz,e),dot(p.xz,vec2(e.y,-e.x)));
      vec2 uv=abs(n.y)>.6?rd:vec2(rd.x+rd.y,p.y);
      vec3 flake=texture2D(rockFace,uv*1.48).rgb;
      float grain=fb(uv*13.);
      vec3 base=pow(tint,vec3(.4545));
      vec3 c=base*(vec3(.65)+.62*flake+.21*grain);
      float light=shadowPass(P,n);
      c*=shadeAt(P,n,.86,light);
      gl_FragColor=vec4(aerial(c,P),1.);
   }`),x=3884622,g=10383695,h=14672614,w=11817267,b=t.at(7496);for(let S=0;S<64;S++){let y=21.021+(S+.5)*.1731,k=S%4*1.16;for(let C=-18;C<18;){let M=Math.min(C===-18?4.86-k:5.953,18-C);f.box(b,y,-.049,C+M*.5,.168,.098,M-.012,[9528390,10713427,9530704,9924168][Math.floor(p()*4)]),C+=M}}l.box(b,26.5,-.17,0,11.15,.19,36,3223340);for(let S=-18;S<=18;S+=2){if(S%6===0){l.box(b,26.56,-.49,S,11.38,.57,.23,x);for(let y of[22.91,30.714])l.box(b,y,-7.2,S,.453,14.16,.453,x)}l.box(b,32.02,.468,S===18?S:S+.837,.051,1.01,.063,4473928),l.box(b,32.02,.056,S===18?S:S+.837,.134,.093,.153,x)}for(let S=0;S<6;S++)l.box(b,32.021,.133+.141*S,0,.015,.012,36,6515064);f.box(b,32.02,1.009,0,.088,.057,36.12,g);for(let S of[-1,1]){for(let y=21;y<32;y+=2)l.box(b,y,.5,S*17.959,.07,1.013,.06,x);for(let y=0;y<6;y++)l.box(b,26.538,.133+.141*y,S*17.963,11.035,.012,.013,6515064);f.box(b,26.53,1.012,S*17.96,11.057,.073,.107,g);for(let y of[8.72,14.96]){for(let k=0;k<4;k++)f.box(b,25.41+k*.13,.443,S*y,.117,.052,2.06,g),f.box(b,25.358-k*.028,.628+k*.084,S*y,.063,.071,2.06,g);for(let k of[-.747,.747])l.box(b,25.631,.194,S*y+k,.449,.431,.064,x),l.box(b,25.336,.652,S*y+k,.079,.543,.067,x)}}for(let S of[-1,1]){let y=S>0?16.691:-9.565;for(let k=-35;k<51;k+=3.2)if(!(S>0&&k>=-32&&k<=18.6)&&(o.box(b,y,.009,k,5.68,.015,.108,h),k<47)){l.box(b,y+S*2.28,.075,k+1.6,.214,.142,1.536,9145735);for(let C of[-.517,.517])c.box(b,y+S*2.28,.147,k+1.6+C,.222,.011,.094,16240754)}}for(let S of[-27.25,-20.45]){o.box(b,18.591,.012,S,3.24,.018,.102,h),l.box(b,20.72,.068,S,.262,.136,1.246,10328208);for(let y of[-.429,.429])c.box(b,20.717,.142,S+y,.264,.019,.151,16763752)}o.box(b,16.954,.012,-23.85,.094,.018,6.84,h);for(let S=-19;S<=17.1;S+=1.8)o.box(b,16.11,.014,S,.129,.018,1.17,15190164),o.box(b,19.91,.014,S,.102,.018,1.16,15786448);for(let S=6.1;S<16;S+=.82)o.box(b,S,.012,0,.378,.018,3.43,14933712);for(let S=0;S<7;S++){let y=-18.54+.719*S;for(let k of[16.99,19.22])o.box(b,k,.012,y,1.032,.017,.153,13544035)}for(let S of[-35,24,39]){let y=t.at(7496+S,20.04);l.box(y,0,.565,0,.19,1.13,.19,x),c.box(y,0,1.173,0,.196,.195,.196,16766349),l.box(y,0,1.296,0,.278,.054,.278,x)}for(let S of[7460,7466,7478,7514,7523,7532,7541,7550]){let y=t.at(S,20.95);v.box(y,0,.492,0,.417,.984,.453,7827306),v.box(y,0,.104,0,.526,.193,.533,5657935),v.box(y,0,.979,0,.531,.109,.546,9667696);for(let k=0;k<3;k++)l.box(y,0,.239+k*.242,0,.425,.018,.463,5131083);c.box(y,0,1.183,0,.271,.315,.269,16764542);for(let k of[-.139,.139])for(let C of[-.139,.139])l.box(y,k,1.186,C,.027,.318,.028,x);for(let k=0;k<4;k++)l.box(y,0,1.358+k*.035,0,.427-k*.073,.035,.427-k*.073,3618614)}let q=t.at(t.length),_=qe(e),z=(S,y)=>He(q,S,0,y);_.quad(z(-13.05,0),z(21.05,0),z(21.05,5.44),z(-13.05,5.44),h,-13.05,7552,21.05,7557.44);for(let S=-13;S<=21;S+=2)l.box(q,S,.41,4.46,.154,.88,.139,x),l.box(q,S,.632,4.46,2,.281,.084,9805484),c.box(q,S,.667,4.401,.94,.101,.033,S%4===1?h:w);_.flush(n,r.asphalt).userData.noReflection=!0,o.flush(n,r.solid).userData.noReflection=!0,v.flush(n,d,!0),f.flush(n,s,!0),l.flush(n,r.solid,!0),c.flush(n,r.glow),u.push({group:n,p:b,radius:87,kind:"road"})}var{sin:bt,cos:Gt,abs:Co,max:hi,min:Oa,floor:j1,exp:vi}=Math,Kt=[[0,"山麓稻田",.1,.06,.02,.08,.72,.02,.28,.08,.12],[188,"溪边杂木",.53,.16,.1,.15,.85,.12,.67,.54,.22],[356,"桥头黄叶",.48,.14,.06,.35,.92,.42,.78,.69,.38],[458,"朱溪桥",.19,.22,.12,.12,.77,.71,.96,.18,.57],[616,"西谷崖壁",.64,.3,.11,.1,.94,.85,.68,.78,.65],[814,"湿岩",.88,.32,.05,.07,.99,.58,.97,1.04,.78],[999,"南坡杂木",.79,.13,.17,.23,.92,.12,.42,1.12,.61],[1188,"深切坡",.93,.57,.04,.06,1.06,.6,.72,.68,.8],[1365,"背阴蕨坡",.92,.41,.07,.07,1.08,.47,.98,.76,.86],[1532,"向阳浅谷",.61,.13,.17,.24,.82,.18,.45,.93,.37],[1686,"上坡杉林",.92,.59,.06,.05,1.11,.15,.73,.61,.59],[1866,"杉林坂",.97,.8,.02,.02,1.22,.18,.84,.52,.48],[2082,"石台地",.83,.58,.1,.07,1.06,.76,.57,.84,.61],[2245,"沟谷深处",.98,.71,.04,.03,1.17,.44,.96,.71,.94],[2424,"苔壁",.91,.38,.16,.07,1.04,.61,.91,1.06,.81],[2598,"背风缓坡",.6,.28,.08,.19,.89,.24,.45,.77,.63],[2786,"林荫回廊",.99,.77,.04,.05,1.25,.19,.84,.66,.52],[2998,"岩脊",.74,.56,.08,.12,1.02,.93,.49,.74,.84],[3215,"黄栌沟",.87,.24,.11,.37,.93,.34,.65,1.27,.69],[3396,"西谷林隙",.69,.55,.06,.17,1.12,.72,.44,.71,.46],[3581,"鞍部密林",.95,.62,.07,.06,1.07,.6,.79,.96,.66],[3791,"枫红石垣",.92,.41,.11,.08,1.04,.42,.82,1.18,.82],[4067,"阴坡冷杉",.96,.76,.03,.04,1.16,.85,.86,.63,.91],[4347,"赤岩与黄叶",.81,.31,.13,.34,.94,.94,.46,1.29,.57],[4634,"松岸风口",.64,.66,.09,.06,.93,.54,.35,.55,.63],[4922,"谷口红叶",.81,.22,.33,.18,.88,.32,.63,1.36,.86],[5158,"上谷开口",.58,.44,.1,.1,.84,.67,.29,.68,.59],[5350,"风剪林",.63,.61,.11,.06,.79,.74,.47,.57,.41],[5541,"山脊芒草",.39,.29,.08,.17,.75,.45,.32,.36,.54],[5755,"西坡落石",.72,.52,.08,.16,.88,.88,.71,.97,.76],[5931,"北坡金林",.81,.22,.16,.41,.87,.37,.66,1.27,.85],[6138,"缓坡草甸",.43,.31,.05,.22,.73,.22,.48,.34,.41],[6403,"火山岩切口",.69,.54,.05,.18,.8,.96,.82,.71,.72],[6590,"高地白桦",.66,.17,.11,.35,.81,.27,.49,.87,.42],[6796,"山口",.42,.45,.08,.11,.7,.81,.36,.4,.3],[7045,"湖盆外缘",.77,.43,.23,.17,.85,.54,.79,.98,.56],[7214,"湖畔落叶林",.6,.22,.28,.26,.78,.33,.87,.85,.45],[7353,"山顶回头弯",.66,.48,.15,.15,.81,.61,.57,.73,.34],[7480,"临湖栈道",.08,.22,.08,.23,.71,.2,.61,.17,.32],[7552,"天镜湖",.17,.37,.16,.2,.75,.23,.69,.22,.25]],yo=["density","cedar","maple","gold","height","crags","wet","litter","wear"];function Qa(e){let t=0;for(;t<Kt.length-2&&e>Kt[t+1][0];)t++;let a=Kt[t],r=Kt[t+1],u=te(a[0],r[0],e),i={name:(u<.5?a:r)[1]};for(let n=0;n<yo.length;n++)i[yo[n]]=xe(a[n+2],r[n+2],u);return i}var R1=[[242,310,-1,1.38,1,0,.12],[616,868,-1,3.4,0,1,.05],[951,1056,1,2.06,1,0,.47],[1188,1422,1,3.83,2,1,.56],[1562,1632,-1,1.41,0,0,.32],[1838,1982,-1,3.29,0,0,.24],[2020,2114,-1,3.82,2,1,.35],[2118,2290,1,4.13,0,1,.67],[2350,2432,1,2.83,1,0,.26],[2434,2592,-1,3.92,0,1,.66],[2738,2918,1,3.54,0,0,.25],[3014,3140,-1,4.32,2,1,.5],[3248,3422,1,3.37,0,1,.23],[3518,3584,-1,2.58,1,0,.5],[3608,3690,1,3.62,2,0,.36],[3713,3867,1,3.44,0,1,.5],[3894,3982,-1,3.48,1,0,.52],[4002,4144,-1,4.66,2,1,.72],[4168,4242,1,3.63,0,0,.23],[4282,4418,1,2.43,1,0,.36],[4438,4550,-1,3.9,0,1,.66],[4584,4668,-1,1.58,0,0,.39],[4718,4832,1,3.55,2,1,.31],[4894,4960,1,1.86,1,0,.25],[5048,5130,-1,3.17,0,0,.45],[5368,5552,1,3.68,2,1,.59],[5768,5962,-1,3.54,0,1,.71],[6188,6360,1,3.73,2,0,.48],[6380,6516,-1,3.71,0,1,.57],[6722,6894,-1,4.12,2,1,.39],[7004,7100,-1,2.77,0,0,.48],[7162,7252,1,1.65,1,0,.46]].map(([e,t,a,r,u,i,n],v)=>({a:e,b:t,side:a,H:r,type:u,net:i,rise:n,i:v})),Ao=new Array(7554);for(let e of R1)for(let t=e.a;t<=e.b;t++)Ao[t]=e;function ft(e,t){let a=Ao[j1(e)];return a&&e<=a.b&&(!t||a.side===t)?a:null}var et=(e,t,a)=>5.14+(a.type===1?.284:a.type===2?.165:.224)*t+.087*bt(.075*e);function Re(e,t){let{a,b:r,H:u}=t;if(a===3713)return .18+(3.44+.42*bt((e-3741)*.079)+.19*Gt(e*.19)+.5*te(3782,3810,e))*te(3713,3738,e)*te(3867,3840,e);let i=Oa(24,(r-a)*.224),n=t.rise*te(a+(r-a)*.37,a+(r-a)*.79,e);return .18+(u*(1+.089*bt(e*.082+t.i)+.045*Gt(e*.171)+.062*Gt(e*.046-t.i*1.22))+n)*te(a,a+i,e)*te(r,r-i*1.08,e)}var $a=[[265,362,1,.61],[390,521,0,.91],[548,614,-1,.65],[752,877,1,.56],[1311,1379,-1,.63],[1482,1580,1,.57],[1760,1853,1,.4],[2542,2670,-1,.78],[3324,3457,-1,.76],[3695,3854,-1,.91],[4044,4096,1,.38],[4286,4411,-1,.72],[4564,4734,1,.89],[4824,4973,-1,.59],[5104,5194,1,.68],[5262,5405,-1,.59],[5473,5664,-1,.94],[6032,6184,-1,.76],[6690,6857,1,.91],[6965,7011,1,.61],[7170,7261,-1,.83],[7330,7412,1,.92],[7417,7553,0,1]],No=Array.from({length:7554},()=>null);for(let e of $a)for(let t=e[0];t<=e[1];t++)No[t]=e;function r1(e,t){let a=No[j1(e)];if(!a||a[2]&&a[2]!==t)return 0;let[r,u,,i]=a,n=(u-r)*.33;return i*te(r,r+n,e)*(r>=7417?1:te(u,u-n,e))}var e1=[[-82,27.3],[-67,20.7],[-54,16.9],[-42,14.5],[-20,14.16],[4,13.82],[8,11.46],[12,8.91],[17,5.23],[21,2.53],[24,-.41],[31,-5.12],[36,-8.21],[41,-9.72],[55,-10.98]];function Ka(e){let t=0;for(;t<e1.length-2&&e>e1[t+1][0];)t++;let[a,r]=e1[t],[u,i]=e1[t+1],n=De((e-a)/(u-a)),v=e>4&&e<41?.826:.348,o=xe(r,i,xe(n,te(0,1,n),v)),l=458.389+.794*bt(e*.144)+.491*Gt(e*.314)+1.756*bt(e*.133)*te(4,28,Co(e)),c=3.22+.623*bt(.276*e)+.496*Gt(.502*e)+.974*te(29,49,e);return{y:o,s:l,w:c,flow:te(1.1,7,e)*te(48,36,e)}}function er(e){let t=Array.from({length:e.length+1},(i,n)=>Qa(n)),a=i=>t[De(Math.round(i),0,e.length)],r=e.bends.map(i=>{let n=(i.start+i.end)*.5,v=e.at(n),o=a(n),l=[-42,-13,13,42].map(c=>{let f=e.at(n,c);return+(e.terrain(f.x,f.z)-v.y).toFixed(2)});return{id:i.id,s:n,turn:i.out-i.enter,name:o.name,relief:l,grade:v.grade,side:ft(n)?.side||0}}),u=new Map;for(let i of e.bends){let n=Co(i.out-i.enter),v=Math.sign(i.turn);if(n<59)continue;let o=i.start+i.ease*.67,l=i.end-i.ease*.67,c=De(Math.round(n/21),3,9),f=i.id===20?[3748,3757.5,3768,3780,3792.5,3806,3819.5,3831]:Array.from({length:c},(p,s)=>+(xe(o,l,s/(c-1))+.53*bt(s*3.67+i.id)).toFixed(2));for(let p of f)u.set(j1(p),{s:p,side:-v,shift:i.id%3,sign:v})}return{local:a,terrain:r,markers:u}}var{sin:xi,cos:gi,abs:yi,floor:t1,hypot:bi,max:wi,min:bo}=Math;async function tr(e,t,a,r,u){let{grid:i,counts:n}=await mo(e,a,r,u),v=96,o=(l,c)=>l*32768+c;return{tiles:i,ground:(l,c)=>{let f=t1(l/v),p=t1(c/v),s=i.get(o(f,p));if(!s?.values)return t.terrain(l,c);let{n:d,values:x}=s,g=d+1,h=(l-f*v)*(d/v),w=(c-p*v)*(d/v),b=bo(d-1,t1(h)),q=bo(d-1,t1(w)),_=b+q*g,z=x[_],S=x[_+g],y=x[_+g+1],k=x[_+1],C=h-b,M=w-q;return z+(C>M?C*(k-z)+M*(y-k):M*(S-z)+C*(y-S))},counts:n}}var k1=4541527,or=6637368,P1=4470835,Wt=8949915;function ar(e,t,a,r,u){let i=be(64701+r*8713),n=(g,h,w)=>({x:g,y:a.ground(g,h)+.178,z:h,heading:w}),v=r<0?n(-35,-29,2.016):n(46,-96,-1.826),o=r<0?n(-46,-96,1.608):n(35,-29,-1.87),l={...v,y:v.y+2.89},c=r<0?6570038:7492420;u(e,l,r<0?14862503:12172225,r<0?k1:8408904);let f=(...g)=>e.box(v,...g);f(0,-.765,.124,7.054,2.09,9.026,7500919),f(0,1.612,0,6.875,2.96,8.764,r<0?11237219:10850940),f(0,.424,0,6.927,.361,8.944,c),f(0,2.817,0,7.178,.27,8.977,c),f(0,.182,4.966,7.162,.208,1.371,7955281),f(.2,.093,5.947,2.433,.174,1.061,10197648);for(let g of[-1,1]){for(let h=-3;h<=3;h++){let w=h*1.112;f(g*3.484,1.655,w,.085,1.692,1.061,3491922),f(g*3.531,1.652,w,.084,1.721,.038,P1),f(g*3.51,1.629,w+.541,.137,2.541,.12,c)}f(g*3.534,1.77,0,.039,.047,7.774,P1),f(g*3.522,.791,0,.176,.087,8.463,c),f(g*3.494,1.967,4.281,.162,3.63,.131,5653559),f(g*3.536,4.159,4.536,.063,3.15,.063,8223344);for(let h=-2;h<=2;h++)f(g*(1.965+h*.443),1.575,4.436,.379,1.861,.056,3556428),f(g*(1.965+h*.443),1.578,4.485,.391,.063,.047,P1),(g===-1&&h<0||g===1&&h>0)&&t.box(v,g*(1.965+h*.443),1.835,4.469,.362,.402,.011,12424822);f(g*.458,1.391,4.433,.827,2.283,.107,4601644);for(let h=0;h<6;h++)f(g*.463,.763+h*.292,4.501,.732,.256,.031,9081485);f(g*.081,1.397,4.533,.034,.386,.066,Wt);for(let h of[1.04,3.21])f(g*h,1.464,5.482,.133,2.411,.131,c),f(g*h,.303,5.482,.217,.22,.201,Wt)}f(0,2.585,5.491,7.511,.178,.143,or),f(0,2.655,5.849,7.791,.093,.119,Wt);let p=(g,h,w)=>He(v,g,h,w);e.quad(p(-3.941,3.264,4.13),p(3.941,3.264,4.13),p(3.941,2.693,5.898),p(-3.941,2.693,5.898),k1);for(let g=-11;g<=11;g++){let h=g*.351;e.quad(p(h,3.292,4.13),p(h+.048,3.292,4.13),p(h+.048,2.716,5.897),p(h,2.716,5.897),8289921)}f(-2.472,4.217,-2.941,.103,6.618,.093,Wt);for(let g of[7.523,7.762])f(-2.472,g,-2.941,1.116,.026,.031,Wt);f(1.691,6.931,-2.031,.437,1.494,.459,5524554),f(1.691,7.726,-2.031,.533,.067,.564,6316640),u(e,o,r<0?10851197:12037533,r<0?9853263:5135208);let s=(...g)=>e.box(o,...g);s(-1.073,1.307,4.442,3.475,2.498,.316,4736321);for(let g=0;g<19;g++)s(-1.073,.193+g*.132,4.607,3.242,.119,.047,8619658);for(let g of[-2.781,.595,2.884])s(g,1.33,4.674,.149,2.696,.162,c);s(0,2.671,4.815,6.988,.139,1.7,k1),s(1.819,.811,4.396,1.881,.744,.157,6770751);for(let g=0;g<5;g++)s(1.803+(i()-.5)*.32,.304+.158*g,5.057,1.444,.141,.79,9992289);let d=r<0?n(-60,-69,.017):n(56,-44,-.102),x=(g,h,w=0)=>He(d,(3.942+w)*Math.cos(g),.438+(3.051+w)*Math.sin(g),h);for(let g=0;g<12;g++){let h=g*Math.PI/12,w=h+Math.PI/12;e.quad(x(h,-14),x(h,14),x(w,14),x(w,-14),g<4?8821673:11189444);for(let b of[-14,14])e.quad(x(h,b),x(w,b),He(d,.01,-.383,b),He(d,-.01,-.383,b),10004654);for(let b=-14;b<14.01;b+=2)e.quad(x(h,b,.049),x(h,b+.064,.049),x(w,b+.064,.049),x(w,b,.049),5465717)}for(let g of[-1,1])e.box(d,3.911*g,.117,0,.052,.72,28.117,7505799),e.box(d,0,.177,14.028*g,7.79,.649,.067,6847106),e.box(d,0,1.151,14.086*g,1.636,2.383,.134,4609120),e.box(d,0,1.281,14.161*g,1.493,1.801,.048,10399151)}var wo=e=>ft(e)?.side||0,{abs:je,sin:zo,cos:zi,min:rr,max:lr,floor:ki}=Math,Bt=8752788,M1=10658463,ko=15065807,it=7688507,Ut=3685698,ir=(e,t,a,r,u)=>{let i=t;for(let n=1;n<=7;n++){let v=n/7,o=a.map((c,f)=>c*v+t[f]*(1-v));o[1]-=r*4*v*(1-v);let l=([c,f,p])=>[c,f+.018,p];e.quad(i,o,l(o),l(i),u),i=o}};async function nr(e,t,a,r,u,i,{host:n=!1,connected:v=!1}={}){n=n||v;let o=[],l=(m,D=5,V="sign")=>{let T=new e.Group;return a.add(T),u.push({group:T,p:m,radius:D,kind:V}),T};function c(m,D,V,T,j="#234362",W=3.065,A=1.323,I=3.351,F=0){let O=-D,J=yt(m)[O>0?1:0]+O*(wo(m)===O?.48:.572),$=t.at(m,J),N=l($),R=qe(e),B=(Z,X,ee)=>He($,Z,X,ee*D);R.box($,0,(I-.4)/2,0,.117,I+1.18,.117,Bt),R.box($,0,.187,0,.327,.47,.327,M1);for(let Z of[-.28,.28])R.box($,F*.5,I+Z*A,0,je(F)+W-.212,.073,.075,Bt),R.box($,0,I+Z*A,0,.176,.114,.171,12829113);R.box($,F,I,-D*.082,W+.069,A+.061,.079,7568514),R.flush(N,r.solid,!0);let[G,U,E]=B(F,I,-.143);ja(e,N,{x:G,y:U,z:E,heading:$.heading},V,T,j,W,A,D),N.name=V,o.push({s:m,d:J,w:W,h:A,label:V})}c(43,1,"秋 名 山  ↗","AKINA PASS    7.55 km","#23496d",3.719,1.466,4.215,1.352),c(31,-1,"山 麓","FOOTHILLS   ·   0 km");for(let m=1;m<4;m++)for(let D of[-1,1])c(qo[m]+D*28,D,ea[m-(D<0?1:0)],["RIVER VALLEY","CEDAR PASS","FIVE BENDS","LAKE SUMMIT"][m-(D<0?1:0)],"#234b68",2.56,1.084,3.358);for(let m=1;m<=7;m++)for(let D of[-1,1])c(m*1e3,D,m+" km","AKINA","#285c58",1.097,.516,1.651);c(368,1,"朱 溪 橋","AKANE BRIDGE  ·  56 m","#2c5867",2.541,1.044),c(3511,1,"連 続 急 カ ー ブ","5   B E N D S","#805239",2.891,1.043,3.213),c(7402,1,"P   天 鏡 湖","LAKE   ·   PARKING","#21456e",3.341,1.284,3.621),c(7456,-1,"秋 名 山","AKINA   •   7.55 km","#23496d",2.826,1.219,3.354);for(let[m,D,V]of[[0,1598,1],[1690,3510,-1],[3527,5070,1],[5267,6240,1],[6800,7470,-1]]){let T=null,j,W,A,I=0;for(let F=m;F<=D;F+=F<320?34:F>3500&&F<5100?29:41){if(I%5||await ae(),F>=417&&F<=498||F>=3690&&F<=3890||F>=7150&&F<7395){T=null;continue}I++%5===0&&(j&&(j.flush(A,r.solid,!0),W.flush(A,r.glow)),A=l(t.at(rr(D,F+68)),134,"road"),j=qe(e),W=qe(e));let O=V*(lr(je(yt(F)[V>0?1:0]),5.071)+(wo(F)===V?1.53:.691)),J=t.at(F,O),$=8.28+.317*zo(F*.42);j.box(J,0,$*.5-1.2,0,.164,$+2.4,.164,7632245),j.box(J,0,.836,0,.226,1.52,.21,5593180);for(let N=0;N<4;N++)W.box(J,0,.421+N*.286,0,.238,.106,.218,14002504);j.box(J,0,$-.377,0,1.743,.097,.112,Bt);for(let N of[-.713,0,.713])j.box(J,N,$-.268,0,.074,.184,.076,ko),j.box(J,N,$-.151,0,.138,.056,.131,6185571),T&&ir(j,He(T.p,N,T.h-.144,0),He(J,N,$-.144,0),.466+.092*zo(F*.31),2500912);(F<140||F>7380)&&(j.box(J,-V*.476,5.724,0,1.045,.087,.086,Bt),j.box(J,-V*1.031,5.702,0,.499,.109,.273,Ut),W.box(J,-V*1.031,5.634,0,.448,.044,.223,16768694)),T={p:J,h:$}}j.flush(A,r.solid,!0),W.flush(A,r.glow)}let f=(m,D,V=14011318,T=4409682)=>{let j=(W,A,I)=>He(D,W,A,I);m.box(D,0,-1.64,0,6.68,3.57,8.762,7829880),m.box(D,0,1.456,0,6.521,2.854,8.332,V);for(let W of[-1,1]){for(let A=-2;A<=2;A++)m.box(D,W*3.274,1.675,A*1.434,.047,1.199,1.289,3557714),m.box(D,W*3.324,1.653,A*1.434,.092,1.239,.05,it),m.box(D,W*3.32,1.061,A*1.434,.185,.099,1.39,it);m.box(D,0,1.625,W*4.204,4.821,1.153,.065,2965835);for(let A=-2;A<=2;A++)m.box(D,A,1.61,W*4.251,.069,1.219,.065,it);for(let A=-3;A<=3;A++)m.box(D,A,2.426,W*4.443,.09,.221,.683,it);m.box(D,W*3.873,2.761,0,.143,.202,9.739,4214875),m.quad(j(0,4.239,-4.895),j(0,4.239,4.895),j(W*3.947,2.819,4.895),j(W*3.947,2.819,-4.895),T),m.quad(j(-3.262,2.82,W*4.193),j(3.262,2.82,W*4.193),j(.01,4.113,W*4.193),j(-.01,4.113,W*4.193),7951162);for(let A=-13;A<=13;A++){let I=.365*A;m.quad(j(0,4.278,I),j(0,4.278,I+.037),j(W*3.943,2.85,I+.037),j(W*3.943,2.85,I),6910331)}for(let A of[-1,1])m.box(D,W*3.321,1.441,A*4.217,.168,2.889,.176,it)}m.box(D,0,4.263,0,.138,.131,9.85,Ut),m.box(D,0,2.696,0,7.02,.211,8.853,it)},p=l(t.at(61),137,"road"),s=qe(e),d=qe(e),x=t.at(0),g=(m,D)=>He(x,m,0,D);n||(s.quad(g(-5.05,-7),g(5.05,-7),g(5.05,0),g(-5.05,0),ko,-5.05,-7,5.05,0),s.flush(p,r.asphalt).userData.noReflection=!0);let h=qe(e),w=qe(e),b=qe(e),q=be(77116);for(let m of[-1,1]){await ae();let D=m*5.05,V=(W,A)=>He(x,W,.008,A),T=4.027*m;if(!n){b.quad(V(T,-7),V(D,-7),V(D,0),V(T,0),1980985,-1.023,-7,0,0),d.box(x,D+m*.159,.047,-3.5,.323,.131,7,M1),d.box(x,D+m*.161,.502,-3.5,.146,.181,7,7505564),d.box(x,D+m*.161,.713,-3.5,.153,.228,7,11058380);for(let W of[-6.74,-3.88])d.box(x,D+m*.181,.436,W,.145,.81,.132,8624552)}for(let W=0;W<120;W+=2){let A=8.436*m,I=9.713*m,F=(O,J,$,N,R)=>{let B=(G,U,E)=>[G,i.ground(G,U)+E,U];d.quad(B(O,-W,$),B(J,-W,N),B(J,-W-2,N),B(O,-W-2,$),R)};F(A,I,.126,.126,5340309);for(let O of[A,I])F(O,O,.034,.296,6446929),F(O,O+.132*m,.296,.296,11841183)}ar(d,w,i,m,f);let j=(W,A,I=0)=>[W,i.ground(W,A)+I,A];for(let W=11.717;W<68;W+=1.214)for(let A=-122;A<0;A+=3){if(A===-122&&await ae(),je(W-35)<7.8&&je(A+29)<7.2||je(W-46)<8.1&&je(A+96)<7.4||(m<0?je(W-60)<5.7&&je(A+69)<16.7:je(W-56)<7.1&&je(A+44)<16.7)||m<0&&A<-88&&W>56||m>0&&A>-11&&W>46||A%30===-2||je(W-30)<.64||je(W-51)<1)continue;let I=Math.floor(W/21)+Math.floor(je(A)/30)+m,F=[16770842,16748586,16507308,14790437,8371029][je(I)%5],O=m*W,J=m*(W+.593),$=m*(W+1.211),N=.243+.036*q()+.083*(je(I)%3);h.quad(j(O,A,.201),j(J,A,N),j(J,A+3,N),j(O,A+3,.201),F),h.quad(j(J,A,N),j($,A,.201),j($,A+3,.201),j(J,A+3,N),F);for(let R of[O,$])d.quad(j(R,A,-.173),j(R,A,.198),j(R,A+3,.198),j(R,A+3,-.173),9007670);for(let R of[A,A+3])d.quad(j(O,R,-.166),j($,R,-.166),j($,R,.235),j(O,R,.235),9532216)}}await ae(),d.flush(p,r.solid,!0),await ae(),h.flush(p,r.paddy),w.flush(p,r.glow),n||(b.flush(p,r.shoulder).userData.noReflection=!0);let _=l(t.at(7500),134,"road"),z=qe(e),S=qe(e),y=t.at(7519,-13.14),k=t.at(7471,-19.141);k.y=i.ground(k.x,k.z)+.045,f(z,k);for(let m=0;m<129;m++){let D=m*.266,V=-Math.min(3.78,D*.209);if(z.box(y,-D,V-.103,0,.257,.176,3.203,m%3?9134661:7950907),m%9===0)for(let T of[-1,1])z.box(y,-D,V-4.27,T*1.456,.123,10.251,.141,Ut),z.box(y,-D,V+.858,T*1.456,.149,.082,.167,Bt)}for(let m=-30;m<=30;m++)z.box(y,-35.584,-3.882,m*.24,4.173,.17,.224,9134661);for(let m of[-1,1])for(let D of[-6.806,0,6.806])z.box(y,-35.58+m*1.867,-7.919,D,.18,9.849,.187,Ut);for(let m of[-1,1]){let D=t.at(7543+m*2.76,-17);for(let V of[-2,2])z.box(D,V,-1.953,0,.142,9.467,.146,it);z.box(D,0,2.678,0,4.826,.211,.151,Ut)}let C=t.at(7543,-17);z.box(C,0,2.929,0,5.466,.248,7.151,4410196),z.box(C,0,.182,0,4.55,.266,5.91,M1),z.box(C,-1,.457,0,.513,.267,3.583,it),S.box(C,0,2.778,0,.181,.047,3.631,16771776),z.flush(_,r.solid,!0),S.flush(_,r.glow);let M=l(t.at(459),96,"road"),P=qe(e);for(let m of[-1,1])for(let D of[435,453,471,484]){let V=t.at(D,3.27*m);P.box(V,0,-11,0,1.172,20.92,1.642,7695977),P.box(V,0,-1.586,0,1.841,1.132,2.009,9846583)}return P.flush(M,r.solid,!0),o}var ne=(e=0,t=0,a=0)=>new ut(e,t,a),Ue=ne(0,1,0),sr=ne(1),{sin:K,cos:ce,hypot:Pi,max:_e,min:Se,PI:Mi,abs:le,sqrt:cr,floor:ue,pow:Di,ceil:_i,atan2:Si}=Math,me=Math.PI*2,ze=(e,t=1)=>[(e>>16&255)*t/255,(e>>8&255)*t/255,(e&255)*t/255],ie=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Q=(e,t,a=0)=>ne(ce(e)*t,a,K(e)*t),Ct=e=>ne(e.x,e.y,e.z),L=(e,t,a=1,r,u=1,i,n=1)=>{let v=e.clone().addScaledVector(t,a);return r&&v.addScaledVector(r,u),i&&v.addScaledVector(i,n),v},ye=(e,t,a)=>{let r=_e(0,Se(1,(a-e)/(t-e)));return r*r*(3-2*r)};function To(e){let t=ne().crossVectors(e,le(e.y)>.92?sr:Ue).normalize(),a=ne().crossVectors(e,t).normalize();return[t,a]}var we=class{constructor(e=""){this.name=e,this.p=new _t,this.t=new _t,this.c=new _t,this.u=new _t,this.q=new _t(!0)}vert(e,t,a=0,r=0,u=0){let i=this.p.length/3;return this.p.push(e.x,e.y,e.z),this.t.push(a,r),this.u.push(u),typeof t=="number"?this.c.push((t>>16&255)/255,(t>>8&255)/255,(t&255)/255):this.c.push(t[0],t[1],t[2]),i}tri(e,t,a,r,u=0){let i=this.vert(e,r,0,0,u);this.vert(t,r,.5,1,u),this.vert(a,r,1,0,u),this.q.push(i,i+1,i+2)}quad(e,t,a,r,u,i=0,n=0,v=1,o=0,l=1){let c=this.vert(e,u,n,o,i);this.vert(t,u,v,o,i),this.vert(a,u,v,l,i),this.vert(r,u,n,l,i),this.turn(c,c+1,c+2,c+3)}turn(e,t,a,r){this.q.push(e,t,r,r,t,a)}orientBox(e,t,a,r,u,i,n,v,o=0){let l=t.clone().multiplyScalar(u*.5),c=a.clone().multiplyScalar(i*.5),f=r.clone().multiplyScalar(n*.5),p=(_,z,S)=>L(e,l,_,c,z,f,S),s=p(-1,-1,-1),d=p(1,-1,-1),x=p(1,-1,1),g=p(-1,-1,1),h=p(-1,1,-1),w=p(1,1,-1),b=p(1,1,1),q=p(-1,1,1);this.quad(h,w,b,q,v,o,0,u,0,n),this.quad(s,g,x,d,v,o,0,n,0,u),this.quad(s,d,w,h,v,o,0,u,0,i),this.quad(x,g,q,b,v,o,0,u,0,i),this.quad(d,x,b,w,v,o,0,n,0,i),this.quad(g,s,h,q,v,o,0,n,0,i)}tube(e,t,a,r,u,i=6,n=!1,v=0,o=0,l=1){let c=t.clone().sub(e),f=c.length();if(f<1e-5)return;let[p,s]=To(c.multiplyScalar(1/f)),d=this.p.length/3;for(let x=0;x<=i;x++){let g=me*x/i,h=ce(g),w=K(g),b=x/i*l;if(this.vert(L(e,p,h*a,s,w*a),u,b,o,v),this.vert(L(t,p,h*r,s,w*r),u,b,o+f,v),x){let q=d+2*x;this.turn(q-2,q,q+1,q-1)}}if(n){let x=this.vert(e,u,0,0,v),g=this.vert(t,u,1,1,v);for(let h=d;h<d+i*2;h+=2)this.q.push(x,h+2,h,g,h+1,h+3)}}rib(e,t,a,r,u,i=0,n=1){this.quad(L(e,a,-1),L(e,a),L(t,a),L(t,a,-1),r,u,0,1,i,n)}geo(e=!0){let t=new E1;return t.setAttribute("position",new Qe(this.p.take(),3)),t.setAttribute("uv",new Qe(this.t.take(),2)),t.setAttribute("color",new Qe(this.c.take(),3)),t.setAttribute("aux",new Qe(this.u.take(),1)),t.setIndex(new Qe(this.q.take(this.p.length/3<65535),1)),t.computeVertexNormals(),t.computeBoundingSphere(),t.name=this.name,e&&(this.p.clear(),this.q.clear(),this.u.clear(),this.c.clear(),this.t.clear()),v1(t),t}mesh(e,t,a=!0){if(this.q.length===0)return null;let r=this.geo(),u=new Xt(r,t);return u.name=this.name,u.castShadow=a,u.frustumCulled=!0,e.add(u),u}};function n1(e,t){let a=e.at(t),r=ne(K(a.heading),a.grade,-ce(a.heading)).normalize(),u=ne(ce(a.heading),a.bank,K(a.heading)).normalize(),i=ne().crossVectors(u,r).normalize(),n=Ct(a);return{p:a,along:r,across:u,normal:i,at:(v,o=0,l=0)=>ne(a.x+v*ce(a.heading)+l*K(a.heading),a.y+v*a.bank+o+l*a.grade,a.z+v*K(a.heading)-l*ce(a.heading)),box:(v,o,l,c,f,p,s,d,x)=>v.orientBox(L(n,u,o,Ue,l,r,c),u,Ue,r,f,p,s,d,x)}}function de(e,t,a,r=0){let u=e.at(t,a);return ne(u.x,u.y+r,u.z)}function fr(e){let t=document.createElement("canvas");t.width=e.width,t.height=e.height;let a=t.getContext("2d",{willReadFrequently:!0});a.drawImage(e,0,0);let{width:r,height:u}=t,i=a.getImageData(0,0,r,u).data;return(n,v)=>i[(Math.floor((1-v)*u)&u-1)*4*r+(Math.floor(n*r)&r-1)*4]/255}function pr(e,t,a,r,u,i=!0){if(!r.length)return;let n=new Mt(t,a,r.length),v=new kt,o=ne(),l=new Ge,c=new I1;return r.forEach(({p:f,a:p,s,c:d,y:x},g)=>{v.setFromAxisAngle(Ue,p),o.set(s,x??s,s),n.setMatrixAt(g,l.compose(f,v,o)),n.setColorAt(g,c.setRGB(...d))}),n.computeBoundingSphere(),n.name=u,n.castShadow=i,e.add(n),n}function jo(e,t){let a=new we("穗与叶鞘"),r=t===0,u=t===2;for(let i=0;i<(r?7:u?13:17);i++){let n=i*2.4+e()*.762,v=Q(n,.077*e(),-.045),o=(.009+e()*.011)*(r?1.28:1.037),l=Q(n+1.56,o),c=(r?.36:u?.79:.536)*(.59+.872*e()),f=L(v,Q(n,.24*c,c*.79)),p=L(v,Q(n,c*(.34+.71*e()),c*(1.05-e()*.42))),s=ze(r?9865005:u?6650936:7959346,.69+.492*e()),d=L(f,l,-1),x=L(f,l);a.quad(L(v,l,-.53),L(v,l,.53),x,d,ie(s,.74),.185),a.tri(d,p,x,ie(s,1.18),.71)}for(let i=0;i<(r?3:5);i++){let n=i*2.401+e()*.91,v=Q(n,.082*e()),o=(r?.43:u?.947:.97)*(.63+.491*e()),l=L(v,Q(n,o*(.091+e()*.278),o*.86)),c=L(l,Q(n,r?.104:.092,r?.045:.136)),f=L(c,Q(n,r?.096:.129,r?-.061:.162)),p=Q(n+1.57,r?.013:.023),s=ze(r?13870644:u?10977105:14206106,.81+.24*e()),d=ze(r?12559427:11180130,.81+.28*e());a.rib(v,l,p.clone().multiplyScalar(.348),d,.57);let x=L(c,p,-1),g=L(c,Ue,.02),h=L(c,p);if(a.tri(x,g,l,ie(s,.881),.79),a.tri(g,h,l,s,.86),a.tri(x,f,g,s,.941),a.tri(g,f,h,ie(s,1.126),.963),!r)for(let w=0;w<5;w++){let b=l.clone().lerp(f,w*.148),q=w%2===0?-1:1,_=L(b,Q(n+q*(.44+e()*.968),.05+e()*.059,.122+e()*.039));a.tri(b,_,L(b,p,q*.773),ie(s,.772+.384*e()),.763)}}return a.geo()}function dr(e,t,a,r,u){let i=be(94612),n=[0,1,2].map(l=>jo(i,l)),v=[0,0,0];function o(l,c,f,p){let s=new at,d=[];function x(b,q,_,z,S){b.y=t.ground(b.x,b.z)+_;let y=.79+.33*i();d.push({p:b,a:S??i()*me,s:q,y:q*(.77+.491*i()),c:[y*z,y,y*(1.4-.38*z)]})}if(p(x),!d.length)return;v[f]+=d.length;let g=pr(s,n[f],r.leaf,d,["稻穗","山脊芒花","水边灯心草"][f],f!==0),{center:h,radius:w}=g.boundingSphere;s.name="乡野 · "+l,a.add(s),u.push({p:h,radius:w,kind:"herb",group:s})}for(let l of[-1,1])for(let c=0;c<120;c+=30)o(c,30,0,f=>{for(let p=11.717;p<26.1;p+=1.214)for(let s=c+2.12;s<c+29;s+=.429){if(le(s-68)<3.2&&p>21&&p<24&&l>0)continue;let d=Math.floor(p/21)+Math.floor(s/30)+l;if(le(d)%5===2&&i()>.19||le(d)%5===4&&i()>.35)continue;let x=1+.134*K(s*.56+p*.181);for(let g=0;g<2;g++){let h=l*(p+.239+.563*g+.083*i()),w=.546+.594*i();f(ne(h,0,-s-.193*i()),w*x+.14,.284,le(d)%5===4?.53:1.073,.75+i()*.93)}}}),o(c,30,2,f=>{for(let p=0;p<263;p++){let s=c+i()*30,d=le(e.bounds(s)[l<0?0:1]),x=5.478+i()*2.8;if(x<d+.397||le(x-5.722)<.323&&s%34<1.2)continue;let g=.63+.279*ce(s*.587+l)+.31*K(s*.134+l*.83);i()<g&&f(de(e,s,x*l),.246+.398*i()+(x>7.49?.162:0),-.043,.907)}});for(let[l,c,f,p,s]of[[4639,4685,1,1.7,.76],[5466,5654,-1,3.46,1.19],[6051,6194,-1,4.64,.95],[6740,6820,1,3.03,1.08],[7360,7413,1,1.86,.71]])for(let d=l;d<c;d+=32)o(d,32,1,x=>{for(let g=0;g<517;g++){let h=d+Se(32,c-d)*i(),w=5.478+p*i()**1.46,b=.47+.25*ce(h*.541-w*.722)+.294*K(h*.202-w*1.91)+.116*K(h*.412);if(i()>b)continue;let q=de(e,h,f*w),_=t.ground(q.x,q.z),z=.413+.829*i();_>q.y+3.47||_<q.y-4.88||x(q,z*s,-.053,1.17,1.23+.87*i())}});for(let l=7420;l<7552;l+=22)for(let c=1;c<=2;c++)o(l,22,c,f=>{for(let p=0;p<521;p++){let s=l+i()*22,d=le(e.bounds(s)[0])+.531+i()**1.39*(c===1?7:31);if(le(s-7519)<2.319||le(s-7471)<5.187&&le(d-19.14)<4.031||le(s-7543)<3.917&&le(d-17)<3.1)continue;let x=de(e,s,-d),g=e.lakeR(x.x,x.z);if(c===1&&g<1.045||c===2&&(g<1.003||g>1.041))continue;let h=.54+.33*K(s*.51+d*1.14)+.214*ce(s*.187-d);i()>h||f(x,(c===2?.527:.254)+.581*i(),-.048,.948+i()*.177)}});return v}function Ft(e,t,a,r,u,i,n,v,o=!1){let l=Q(n,r),c=Q(n+Math.PI*.5,i),f=o?10:7,p=o?6:3,s=[],d=(t()-.5)*.436,x=(t()-.5)*.447,g=(t()-.5)*.414,h=t()*6.28;for(let _=0;_<f;_++){let z=me*(_+.425*t())/f,S=.821+t()*.296,y=k=>Math.sign(k)*Math.pow(le(k),o?.571:.819)*S;s.push([y(ce(z)),y(K(z)),t()*.24-.12])}let w=[];for(let _=0;_<=p;_++){let z=_/p,S=o?[.719,.944,.991,.948,.967,.889,.482][_]:[.753,1.018,.873,.351][_],y=[];for(let C=0;C<f;C++){let[M,P,m]=s[C],D=S*(1+.072*K(h+_*1.64+C*.917)+t()*.06),V=L(a,l,M*D+x*z,c,P*D+.078*K(1.9*_)+g*z);V.y+=u*(z*1.56-.727+m*.717+d*M+.063*K(P*3.03+h)+t()*.037);let T=1+.08*ce(C*.83+z)+.09*z-.19*(1-z);y.push(e.vert(V,ie(v,T),C/f,z,z))}if(w.push(y),_===0)continue;let k=w[_-1];for(let C=0;C<f;C++){let M=(C+1)%f;e.turn(k[C],y[C],y[M],k[M])}}let b=L(a,l,x,c,g,Ue,u*.89),q=e.vert(b,ie(v,1.041),.5,1,1);for(let _=0;_<f;_++)e.q.push(w[p][(_+1)%f],w[p][_],q)}async function ur(e,t,a,r,u){let i=0,n=(s,d,x=!0)=>{if(!s.q.length)return;let g=s.mesh(a,d,x),h=g.geometry.boundingSphere;u.push({group:g,kind:"bank",p:h.center,radius:h.radius}),i+=g.geometry.index.count/3},v=[[1091,1166,-1,2.7,10528670,.318],[1213,1249,-1,1.5,8093818,.687],[2315,2388,-1,1.84,7898758,-.68],[2967,3100,1,3.36,8488580,.221],[4166,4239,-1,2.391,11044466,-.181],[4260,4302,1,1.87,11700333,.515],[5604,5647,1,1.68,10394753,-.21],[5681,5762,1,3.156,8094072,-.538],[6319,6370,-1,3.66,6909549,.131],[6390,6499,1,4.38,8487037,.21],[6792,6843,1,1.762,8617330,-.256],[7330,7386,-1,1.96,8422277,-.317]];for(let[s,d,x,g,h,w]of v){await ae();let b=be(72727+s),q=new we("裸露岩层 "+s);for(let _=s;_<d;_+=1.17+b()*2.61){let z=ye(s,s+13,_)*ye(d,d-8,_);if(z<.17)continue;let S=z*(.665+.212*K(_*.295)+.159*ce(_*.198)),y=ft(_,x),k=y?et(_,Re(_,y),y)+1.79:5.77,C=-e.at(_).heading+w;for(let M=0;M<3;M++){if(M===2&&b()<.473)continue;let P=(.61+b()*1.44)*(.74+S),m=k+P*1.794+1.67*M+.63*b(),D=de(e,_+.95*b(),m*x),V=t.ground(D.x,D.z);if(V-D.y<.29)continue;let T=(.79+.649*b())*(.38+g*S);D.y=V-.297*T;let j=.906+.378*b(),W=ze(h,j*1.436);Ft(q,b,D,P,T,P*(.615+.624*b()),C+.249*b(),W,!0);for(let A=0;A<4;A++){let I=.144+.672*b()**1.6,F=de(e,_+b()*2.74,(k+I*1.643+b()*1.643)*x);F.y=t.ground(F.x,F.z)-.171*I,Ft(q,b,F,I,I*(.614+.625*b()),I*.859,C,W)}}}n(q,r.rugged)}let o=be(3138961),l=new we("朱溪桥 · 山涧"),c=new we("溪岸与跌水"),f=16;for(let s=0;s<=504;s++){s&63||await ae();let d=-75+s*.25,x=Ka(d);for(let g=0;g<=f;g++){let h=g*2/f-1,w=de(e,x.s+h*(x.w+2.094),d);w.y=x.y+.024*K(g*.91+d*1.31)+.038*x.flow*K(s*.82+g*.37)+.011*ce(g*.22+s*1.274);let b=l.vert(w,16777215,h,d,x.flow);s&&g&&l.turn(b-f-2,b-f-1,b,b-1)}if(!(s%2)){for(let g of[-1,1]){let h=.237+.874*o()**1.56,w=x.s+g*(x.w+o()*4.161-.36),b=de(e,w,d);b.y=t.ground(b.x,b.z)-.135*h,Ft(c,o,b,h,h*.98,h*(.617+o()*.54),1.36+o()*.867,ze(11183769,.82+.629*o()))}if(o()<.27*x.flow){let g=de(e,x.s+(o()-.5)*x.w*1.54,d);g.y=x.y-.291,Ft(c,o,g,.527,.711,.916,o()*me,[.82,.811,.735])}}}await ae(),n(l,r.stream,!1),await ae(),n(c,r.rugged);let p=new we("湖岸火山砾");for(let s=0;s<376;s++){let d=7446+o()*106,x=le(e.bounds(d)[0]),g=x+.95+o()**1.767*29.25;if(le(d-7519)<3.6||le(d-7471)<6.016&&le(g-19.14)<5.22||le(d-7543)<4.6&&le(g-17)<4.1)continue;let h=de(e,d,-g),w=e.lakeR(h.x,h.z);if(w<.994||w>1.032&&o()>.386+.286*K(d*.678))continue;let b=Se((g-x)*.568,.16+o()**1.53*(w>1.047?.911:1.463));h.y=t.ground(h.x,h.z)-.135*b,Ft(p,o,h,b,b*(.673+o()*.321),b*(.79+.423*o()),o()*me,ze(9936531,1.04+.421*o()))}return n(p,r.rugged),{outcrops:v.length,triangles:i}}var mr=$e.slice($e.indexOf("uniform mat4 localPV"),$e.indexOf("float staticShade"))+$e.slice($e.indexOf("vec3 lamplight"),$e.indexOf("vec3 aerial")),hr=`
attribute vec3 color;
attribute float aux;
#ifdef TREE_BAND
 attribute vec2 lodBand;
 varying vec2 transfer;
 uniform vec3 focal;
#endif
varying vec3 wp,wn,base;
varying vec2 tex;
varying float tag;
void main(){
  vec4 pos=vec4(position,1.); vec3 n=normal; base=color;
  #ifdef USE_INSTANCING
    pos=instanceMatrix*pos;n=mat3(instanceMatrix)*n;
    #ifdef TREE_BAND
      float range=distance(focal,instanceMatrix[3].xyz);
      transfer=smoothstep(lodBand*.91,lodBand*1.09+vec2(.001),vec2(range));
      if(lodBand.x<.01)transfer.x=1.;
    #endif
  #endif
  #ifdef USE_INSTANCING_COLOR
    base*=instanceColor;
  #endif
  pos=modelMatrix*pos;
  wp=pos.xyz;wn=normalize(mat3(modelMatrix)*n);
  tag=aux;tex=uv;
  gl_Position=projectionMatrix*viewMatrix*pos;
}`,vr=`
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
${mr}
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
`,xr=`
uniform sampler2D clean_asphalt_diff,clean_asphalt_nor_gl,clean_asphalt_arm,worn_asphalt_diff;
void main(){
 vec3 n=normalFace();
 float sun=occ(n),d=length(cameraPosition-wp);
 vec2 q=tex,st=wp.xz;
 vec2 street=st*.395;
 vec3 tone=texture2D(clean_asphalt_diff,street).rgb;
 vec3 arm=texture2D(clean_asphalt_arm,street).rgb;
 vec3 wear=texture2D(worn_asphalt_diff,vec2(st.x*.193+st.y*.168,st.y*.193-st.x*.168)).rgb;
 float offset=abs(q.x),coarse=fbm(st*.765);
 float lot=smoothstep(7415.,7461.,q.y);
 float patina=mix(base.r,.25,lot),moisture=mix(base.g,.69,lot);
 float old=smoothstep(.28,.79,fbm(st*.195)+.185*(coarse-.5)+.274*(patina-.82));
 float boundary=smoothstep(3.27,4.45,offset+.275*(coarse-.43))*(1.-.84*lot);
 float grit=dot(tone,vec3(.296,.53,.174));
 float fleck=nse(st*63.)*.73+nse(st*119.)*.27;
 float gravel=smoothstep(.295,.441,grit+.201*(fleck-.5));
 vec3 a=mix(vec3(.269,.281,.295),vec3(.232,.238,.258),old)*(.45+grit*1.92);
 a=mix(a,wear*vec3(.626,.623,.644),(.24+.35*old+.31*boundary)*(.62+.38*coarse));
 float dusty=smoothstep(.414,.72,coarse+.084*nse(st*14.));
 a*=.704+.591*coarse+.811*(fleck-.5);
 a=mix(a,a*vec3(1.26,1.12,.954),boundary*(.58+.42*dusty));
 a+=gravel*vec3(.193,.19,.187);
 float path=min(abs(offset-1.288),abs(offset-2.737));
 float tracks=1.-smoothstep(.06,.422,path+.14*(nse(st*.86)-.5));
 a*=1.-.139*tracks*(.611+.86*old);
 float broken=.47*fbm(st*3.5)+.57*fbm(st*1.1)+.068*nse(st*21.);
 float tw=clamp(fwidth(q.x)*.533,.001,.34);
 float seam=abs(fract((q.y+.44*(broken-.49)+q.x*.38+.55*coarse)/11.6)-.5)*11.6;
 float cracks=(1.-smoothstep(.004,.019+tw,seam))*smoothstep(.29,.69,old+coarse*.349);
 float edge=abs(offset-3.483-.4*fbm(st*1.63)-.12*broken);
 cracks+=.63*(1.-smoothstep(.002,.016+tw,edge))*smoothstep(.287,.61,coarse);
 float repair=(1.-smoothstep(.0,.06,abs(q.y-3772.2-q.x*.093-.13*broken)-.775))*(1.-smoothstep(1.26,1.27,abs(q.x-1.997)));
 float patchRow=mod(q.y+91.13,182.26)-91.13;
 float segment=floor((q.y+91.13)/182.26);
 float seed=nse(vec2(segment*21.,94.));
 float cut=abs(patchRow-(seed-.5)*100.+q.x*(seed-.43)*.69-.186*broken);
 float seal=(1.-smoothstep(.0,.045,cut-1.2-seed*2.5))*(1.-smoothstep(1.06,1.087,abs(q.x-sign(seed-.5)*2.1)));
 a*=1.-.56*cracks*(.58+.52*patina)-.144*repair-.138*seal;
 a*=mix(vec3(1.077,1.065,1.041),vec3(.96,.971,.971),moisture);
 float cutoff=(nse(st*49.)-.5)*.009+(nse(st*9.)-.5)*.014;
 float side=(1.-smoothstep(.065-tw,.065+tw,abs(offset-3.787)+cutoff))*min(1.,.124/tw);
 float middle=(1.-smoothstep(.069-tw,.069+tw,offset+cutoff))*min(1.,.132/tw);
 vec3 lines=mix(vec3(.839,.85,.834),vec3(.995,.639,.136),middle);
 float chips=smoothstep(.454,.741,.33*nse(st*6.7)+.27*nse(st*15.1)+.43*nse(st*48.7));
 side*=1.-smoothstep(.02,.67,base.b);
 middle*=1.-smoothstep(7426.,7452.,q.y);
 side*=1.-lot;
 float paint=max(side,middle)*(.958-.34*chips-.18*dusty-.6*cracks);
 a=mix(a,lines*(.841+.394*fleck),paint);
 vec3 b=Nmap(clean_asphalt_nor_gl,street,n,.86-.29*paint);
 float ao=mix(1.013,.596,smoothstep(3.83,4.34,offset)*(1.-base.b)*(1.-lot))*(.28+.72*arm.r);
 vec3 C=light(a,b,ao,sun);
 float granule=texture2D(worn_asphalt_diff,st*.87).r;
 C+=vec3(.183,.185,.189)*(granule-.318)*ao;
 C+=vec3(.03,.029,.032)*ao*(1.-paint)*(.693+.987*gravel);
 vec3 V=normalize(cameraPosition-wp),R=reflect(-V,b);
 float skyGlint=pow(1.-sat(dot(n,V)),3.1);
 float rough=mix(.23,.86,arm.g);
 float damp=.26+.42*old+.29*tracks;
 float flint=smoothstep(.645,.859,granule*.395+grit*.361+fleck*.623);
 C+=sun*sunColor()*sat(R.y+.89)*pow(sat(dot(R,sunDir)),mix(87.,13.,rough))*(.124+.172*gravel+.21*skyGlint)*damp;
 C+=sunColor()*(.061+.248*sun)*flint*(1.-paint)*ao;
 C+=mix(vec3(.066,.084,.099),vec3(.119,.086,.083),afternoon)*skyGlint*(.36+.64*damp);
 outColor(C);
}`,gr=`
uniform sampler2D rock_wall_08_diff,rock_wall_08_nor_gl,rock_wall_08_arm,rock_wall_08_disp,leafy_grass,rock_3_diff;
void main(){
 vec3 n=normalFace();
 // The rough, almost vertical bank spans multiple shadow texels.
 // Scale its normal offset independently of the very small gutter details.
 float key=surfaceShadow(n,vec4(.033,.021,.014,.016));
 vec2 t=tex;
 vec3 raw=texture2D(rock_wall_08_diff,t).rgb;
 vec3 arm=texture2D(rock_wall_08_arm,t).rgb;
 float height=texture2D(rock_wall_08_disp,t).r,low=1.-smoothstep(.1,1.65,tag);
 float leak=fbm(vec2(tex.x*4.81,tex.y*1.27))*.52+.48*fbm(tex*7.27+fbm(tex*16.15));
 float salt=fbm(tex*vec2(73.,10.)),grain=nse(wp.xy*38.+wp.z*58.);
 float lichen=smoothstep(.49,.721,.38*fbm(tex*55.)+.37*salt+.49*leak+.125*grain-.088);
 // Downstreaks originate at the weepholes, every third cap stone.
 float along=base.x;
 float dx=mod(along+.5,3.)-1.5;
 float drop=.48+.19*sin((along-dx)*.62)-tag;
 float side=dx+.051*(salt-.5)+.122*(leak-.5)*max(drop,0.);
 float streak=(1.-smoothstep(.047,.172+.127*max(0.,drop),abs(side)))*smoothstep(-.136,.016,drop);
 float ring=1.-smoothstep(.064,.156,length(vec2(dx,drop)));
 float trail=clamp(streak*(.25+.59*salt+.271*grain)+ring*.67,0.,1.);
 float crown=1.-smoothstep(.066,.272,base.y-tag);
 float wet=smoothstep(.426,.733,.426*salt+.574*leak+.136*low+.226*trail+.093*crown);
 vec3 c=raw*vec3(1.055,1.113,1.141)*(.884+.227*grain);
 vec3 chip=texture2D(rock_3_diff,vec2(tex.x*4.186-tex.y*2.361,tex.y*4.186+tex.x*2.361)).rgb;
 c*=.821+.398*chip;
 c*=1.-wet*.269-.227*trail-.173*crown;
 vec3 moss=texture2D(leafy_grass,wp.xz*.715+vec2(wp.y*.56,-wp.y*.61)).rgb;
 float green=smoothstep(.536,.756,.391*(1.-height)+.292*lichen+.169*wet+.1*low+.099*grain+.114*n.y+.144*fbm(tex*34.2)+.128*streak+.166*crown*lichen);
 c=mix(c,(moss*vec3(.588,.682,.525)+vec3(.057,.078,.035))*(1.-.342*trail),green*.874);
 vec3 b=Nmap(rock_wall_08_nor_gl,t,n,.934);
 float ao=(.34+.66*arm.r)*(.633+.36*smoothstep(.045,.61,tag));
 if(base.z>1.5){
    float t=step(2.5,base.z);
    float warm=smoothstep(.20,.73,fbm(tex*.62));
    c*=mix(vec3(1.17,1.04,.921),vec3(.881,.963,1.015),t)*(.884+warm*.183);
 }
 if(base.z>2.5){
   vec2 v=vec2(along*.233+tag*.031,tag*.244+along*.075);
   vec3 basalt=texture2D(rock_3_diff,v).rgb;
   float stain=smoothstep(.441,.693,.536*leak+.331*lichen+.185*salt+.206*wet);
   vec3 iron=basalt*(.528+.34*grain)*vec3(.748,.782,.795);
   c=mix(iron,c,.109+.327*green);
   c=mix(c,moss*vec3(.514,.658,.436),.612*stain);
   b=normalize(mix(n,b,.423+.236*lichen));
   ao*=.734+.344*height;
 }else if(base.z>1.5){
   c*=vec3(1.083,1.013,.93)*(.833+.199*arm.r);
 }
 vec3 o=light(c,b,ao,key);
 vec3 H=normalize(sunDir+normalize(cameraPosition-wp));
 o+=sunColor()*key*(.025+.07*wet)*pow(sat(dot(b,H)),22.);
 outColor(o);
}`,yr=`
uniform sampler2D forestGround,forest_ground_04_nor_gl,grassGround,rockFace,rock_3_diff;
void main(){
 vec3 n=normalFace();float key=occ(n);
 vec2 t=wp.xz+vec2(wp.y*.157,wp.y*.265);
 float d=length(wp-cameraPosition);
 float mixq=fbm(t*.291);
 float dry=smoothstep(.184,.718,fbm(t*.163)+.192*mixq);
 vec3 mud=texture2D(forestGround,t*.245).rgb,grass=texture2D(grassGround,t*.306).rgb;
 vec3 basalt=texture2D(rock_3_diff,vec2((wp.x+wp.z)*.209,wp.y*.207)).rgb;
 vec3 stone=texture2D(rockFace,vec2((wp.z-wp.x)*.084,wp.y*.092)).rgb;
 float slope=1.-abs(n.y);
 vec3 a=mix(grass*vec3(.749,.876,.618),mud*vec3(.861,.801,.747),dry);
 a=mix(a,mix(stone,basalt,mixq)*.842,smoothstep(.19,.82,slope+.19*mixq));
 float forest=smoothstep(61.,233.,d);
 float peaks=.49*fbm(t*.0093)+.312*fbm(t*.0611)+.2*fbm(t*.142);
 float plants=fbm(t*.447+.186*wp.y);
 float foliation=fbm(vec2(t.x*.0783+t.y*.0243,wp.y*.118+t.y*.023));
 vec3 montane=mix(vec3(.063,.117,.099),vec3(.318,.344,.138),smoothstep(.268,.737,peaks));
 montane*=.536+.414*plants+.84*foliation;
 montane=mix(montane,stone*(.372+.548*foliation),smoothstep(.312,.619,slope+.13*peaks+.23*(plants-.5)));
 vec3 shrub=mix(vec3(.194,.255,.128),vec3(.528,.329,.111),smoothstep(.446,.741,peaks));
 montane=mix(montane,shrub,.49*smoothstep(.522,.733,plants-.295*slope));
 a=mix(a,montane,forest*.932);
 vec3 b=Nmap(forest_ground_04_nor_gl,t*.245,n,.651*(1.-forest));
 outColor(light(a,b,.823,key));
}`,br=`
uniform sampler2D bark,bark_willow_02_nor_gl;
void main(){
 vec3 n=normalFace();float key=occ(n);
 vec2 uv=tex*vec2(1.,.461);
 vec3 skin=texture2D(bark,uv).rgb;
 float moss=smoothstep(.48,.749,fbm(wp.xz*3.23+wp.y*.725)+.098*n.y+.208*(1.-tag));
 vec3 a=mix(base*(.414+skin*1.625),vec3(.26,.322,.129)*(.37+skin),moss*.843);
 vec3 b=Nmap(bark_willow_02_nor_gl,uv,n,.739);
 outColor(light(a,b,.638+.313*tag,key));
}`,wr=`
uniform sampler2D rock_3_diff,rock_3_nor_gl,grassGround;
void main(){
 vec3 n=normalFace();
 float key=occ(n);
 vec2 uv=vec2(wp.x+.3*wp.z+.128*wp.y,wp.y+.345*wp.z-.02*wp.x)*.48;
 vec3 a=texture2D(rock_3_diff,uv).rgb;
 float moss=smoothstep(.473,.783,fbm(uv*7.)+.115*n.y+.091*nse(uv*76.));
 vec3 gr=texture2D(grassGround,uv*.63).rgb;
 a=mix(a*vec3(.81,.887,.86),gr*vec3(.822,.926,.64),moss);
 outColor(light(a*base,Nmap(rock_3_nor_gl,uv,n,.882),.79*tag+.16,key));
}`,zr=`
uniform float uTime;
void main(){
 vec3 n=normalFace(),eye=normalize(cameraPosition-wp);
 vec2 uv=tex;float speed=.49+1.46*tag;
 float rip=nse(vec2(uv.x*2.9,uv.y*1.17-uTime*speed));
 float w=fbm(vec2(uv.x*1.367,uv.y*.519-uTime*speed*.536));
 float backwash=abs(uv.x)*.21+.611*rip+.881*w;
 float froth=smoothstep(.948,1.275,backwash)*(.62*tag+.273);
 vec3 dark=mix(vec3(.071,.203,.219),vec3(.143,.387,.398),w);
 vec3 ripple=normalize(n+vec3(.085*(rip-.5),.036,.141*(w-.54)));
 vec3 sky=mix(vec3(.567,.774,.843),vec3(.977,.611,.408),afternoon);
 vec3 color=mix(dark,sky,.181+.526*pow(1.-sat(dot(ripple,eye)),3.));
 color=mix(color,vec3(.858,.896,.868),froth);
 vec3 c=light(color,ripple,.927,occ(n));
 c+=pow(sat(dot(normalize(sunDir+eye),ripple)),139.)*sunColor()*.635;
 outColor(c);
}`,kr=`
uniform sampler2D rock_3_diff,rock_3_nor_gl;
void main(){
 vec3 n=normalFace();
 float key=occ(n);
 vec2 uv=(wp.xz+vec2(1.03,-.52)*wp.y)*.612;
 vec3 grain=texture2D(rock_3_diff,uv).rgb;
 float wet=fbm(uv*.482);
 vec3 a=base*(.61+.55*grain+.18*nse(uv*63.));
 a=mix(a,a*vec3(.583,.557,.476),.65*smoothstep(.41,.68,wet));
 vec3 b=Nmap(rock_3_nor_gl,uv,n,.264);
 outColor(light(a,b,.84,key));
}`,Pr=`
void main(){
 vec3 n=normalFace();float key=occ(n);
 float d=length(wp-cameraPosition);
 vec3 V=normalize(cameraPosition-wp),R=reflect(-V,n);
 vec2 t=wp.xz+wp.y*vec2(.61,-.83);
 float g=nse(t*88.);
 float oxide=smoothstep(.661,.854,.56*fbm(t*3.73)+.28*fbm(t*14.73)+.212*g);
 float rail=1.-step(.001,abs(tag-.94));
 float lip=0.;
 if(rail>.5){
    float zinc=fbm(tex*vec2(55.,94.));
    float scrub=nse(tex*vec2(7.,613.));
    float runoff=fbm(tex*vec2(54.,5.1)+.45*fbm(tex*21.));
    float bloom=fbm(tex*vec2(4.4,7.51));
    float seam=abs(fract((tex.x-2.+.113)*.25+.5)-.5)*4.;
    float joint=1.-smoothstep(.0,.023,seam);
    lip=(1.-smoothstep(.002,.019,abs(tex.y-.552)))+.87*(1.-smoothstep(.002,.013,abs(tex.y-.741)));
    oxide=smoothstep(.642,.851,.312*zinc+.345*runoff+.348*bloom+.294*joint);
    g=.372*zinc+.217*scrub+.328*runoff-.81*joint+.41*lip;
 }
 vec3 a=base*(.89+.122*fbm(t*3.594)+.154*g);
 a=mix(a,vec3(.395,.251,.132),oxide*.844);
 a*=1.+rail*(.258*(g-.5)+.042*lip);
 float gloss=sat(tag)*(.93-.503*oxide);
 vec3 hemi=mix(vec3(.066,.073,.058),mix(vec3(.48,.586,.768),vec3(.769,.492,.337),afternoon),smoothstep(-.06,.63,R.y));
 float lamp=pow(sat(dot(R,sunDir)),64.)*key;
 float small=pow(sat(dot(R,sunDir)),8.)*key;
 vec3 c=light(a,n,.933,key);
 c=mix(c,hemi,.247*gloss);
 c+=vec3(.075,.084,.096)*gloss*(.44+.86*smoothstep(-.08,.45,R.y));
 c+=gloss*sunColor()*(lamp*.588+small*.162);
 if(rail>.5){
    float turn=smoothstep(-.43,.68,R.y);
    vec3 forest=mix(vec3(.072,.081,.065),mix(vec3(.411,.518,.652),vec3(.728,.489,.359),afternoon),turn);
    float shine=pow(1.-sat(dot(n,V)),3.);
    c=mix(c,forest*(.37+.529*g),.156+shine*.217);
    c+=gloss*(.061+.162*key)*lip*sunColor();
    c+=vec3(.021,.029,.036)*smoothstep(.674,.97,turn);
 }
 if(tag>1.3){
    vec2 p=tex*7.47;
    p.x+=mod(floor(p.y),2.)*.5;
    float cell=length(fract(p)-.5);
    float facet=1.-smoothstep(.263,.487,cell);
    float rim=1.-smoothstep(.794,.994,length(tex));
    float hot=1.-smoothstep(.137,.38,length(tex-vec2(-.37,.341)));
    float detail=1.-smoothstep(2.3,7.1,d);
    vec3 amber=mix(vec3(.815,.319,.037),vec3(1.,.737,.158),.63+.36*key);
    c=amber*(.843+.344*mix(.57,facet,detail))*(.656+.434*rim);
    c+=vec3(.487,.449,.221)*hot*detail+vec3(.137,.066,.017)*key;
    c=mix(c,vec3(1.,.742,.239),smoothstep(5.,20.,d)*.572);
 }
 outColor(c);
}`,Mr=`
void main(){
 vec3 n=normalFace();
 float key=occ(n);
 vec2 q=tex*2.-1.;q.x*=sign(tag);
 float offset=q.x+abs(q.y)*.927-.461;
 float z=max(abs(offset)-.342,abs(q.y)-.903);
 float mask=1.-smoothstep(-fwidth(z),fwidth(z),z);
 vec3 a=mix(base,vec3(.862,.135,.039),mask)*(.931+.159*nse(tex*82.));
 outColor(a*mix(light(vec3(1.),n,1.,key),vec3(1.,.901,.818),.54));
}`,Dr=`
void main(){
 vec3 n=normalFace();vec3 color=light(base,n,.83,.69);
 outColor(color);
}`,_r=`
void main(){
 vec3 n=normalFace();
 float key=occ(n), L=length(cameraPosition-wp);
 float seed=nse(wp.xz*428.);
 float dust=fbm(wp.xz*118.);
 vec2 p=tex-vec2(0.,.17);
 float ribs;
 if(tag>.5){
   float theta=atan(p.x,p.y)/.557;
   ribs=length(p)*abs(fract(theta+.5)-.5)*.584;
 }else ribs=abs(tex.x);
 float edge=smoothstep(.012,.043,ribs);
 float secondary=1.-smoothstep(.008,.026,abs(fract((tex.y-.41*abs(tex.x))*9.)-.5));
 float vein=((1.-edge)*.41+secondary*.12)*(1.-smoothstep(1.3,5.,L));
 vec3 a=base*(.738+.267*seed+.247*dust)+vec3(.256,.137,.05)*vein;
 a*=.737+.243*smoothstep(.11,.65,tex.y)+.13*dust;
 vec3 o=light(a,n,.871,key);
 o+=key*sunColor()*.041*pow(sat(dot(n,normalize(sunDir+normalize(cameraPosition-wp)))),6.);
 outColor(o);
}`,Sr=`
void main(){
 vec3 n=normalFace();
 float key=occ(n),back=sat(dot(normalize(wp-cameraPosition),sunDir));
 #ifdef TREE_BAND
  float range=distance(cameraPosition,wp);
  float lobe=length(tex-.5);
  if(range>15.&&.172*nse(wp.xz*3.91+wp.y*.193)+.41*nse(wp.xz*11.9+wp.y*.897)<.025+.339*lobe*smoothstep(15.,39.,range))discard;
 #endif
 float seed=nse(wp.xz*64.+wp.y*.472);
 float ridge=1.-smoothstep(.006,.033,abs(tex.x-.5));
 float glint=pow(max(0.,dot(n,normalize(normalize(cameraPosition-wp)+sunDir))),14.);
 float leafVein=1.-smoothstep(.031,.164,abs(fract((tex.y-.218*abs(tex.x-.5))*6.)-.5));
 vec3 body=base*(.867+.19*seed+.092*ridge+.054*leafVein);
 float transmission=.26+.61*pow(back,3.);
 vec3 sky=fillColor(n)*(.634+.426*tag);
 vec3 diff=sunColor()*key*(.24+.48*abs(dot(n,sunDir)))*(.87+.24*tag);
 vec3 rim=sunColor()*key*transmission*vec3(1.05,1.,.523);
 vec3 hue=body*(sky+diff+rim)+vec3(.154,.131,.063)*key*glint;
 hue+=pow(back,6.)*key*vec3(.058,.04,.018)*(.27+.78*afternoon);
 outColor(hue);
}`,qr=`
void main(){
 vec3 n=normalFace();
 if(tag<-.5){outColor(base*vec3(.366,.424,.382));return;}
 if(distance(wp,cameraPosition)>345.){
    float a=nse(wp.xz*.927+.418*wp.y);
    vec3 c=base*(.71+.173*tag+.274*a)*(fillColor(n)*.81+sunColor()*(.19+.221*sat(n.y)));
    outColor(c);return;
 }
 vec2 t=wp.xz+vec2(.43,-.78)*wp.y;
 float seed=nse(t*6.302),pattern=nse(t*2.838),clump=fbm(t*1.675);
 float rough=.482*seed+.308*pattern+.21*clump;
 float edge=length(tex-.5);
 if(rough<.239+.395*edge-.031*tag+.058*nse(t*4.317))discard;
 vec3 a=base*(.38+.25*tag+.51*rough+.271*(pattern-.5));
 float lightness=.53*sat(n.y)+.354*sat(dot(n,sunDir))+.22*pattern;
 vec3 c=a*(fillColor(n)*.817+sunColor()*(.17+.366*lightness));
 outColor(c);
}`,Vr=`
void main(){
 vec3 n=normalFace();
 vec2 t=wp.xz+vec2(.431,-.68)*wp.y;
 float s=nse(t*4.92)*.35+nse(t*8.22)*.43+nse(t*15.7)*.22;
 if(s<.22+.28*length(tex-.5))discard;
 vec3 a=base*(.411+.281*tag+.46*(s-.321));
 vec3 c=a*(fillColor(n)+sunColor()*.441*abs(dot(n,sunDir)));
 outColor(c);
}`;function Cr(e,t){let a=u=>{let i=Ht(u);return i.anisotropy=8,i.wrapS=i.wrapT=Et,i.needsUpdate=!0,{value:i}};for(let u in e)/^(clean_asphalt_|worn_asphalt_|rock_3_|rock_wall_08_|forest_ground_04_nor|bark_willow_02_nor)/.test(u)&&(t[u]=a(e[u]));t.leafy_grass=t.grassGround,t.shade=t.localShadow,t.contact={value:t.localShadow.value},t.farPV=t.localPV,t.nearPV={value:new Ge},t.hiDetail={value:1},t.shadowStep={value:1/3072},t.closeStep={value:1/1536};let r={};for(let[u,i]of Object.entries({stone:gr,terrain:yr,bark:br,rugged:wr,stream:zr,asphalt:xr,concrete:kr,leaf:Sr,litter:_r,timberline:qr,distant:Vr,enamel:Mr,wire:Dr,metal:Pr}))r[u]=new ht({name:u,defines:u==="asphalt"?{AS_ROAD:1}:u==="metal"?{AS_METAL:1}:u==="enamel"?{AS_SIGN:1}:{},vertexShader:hr,uniforms:t,side:d1,forceSinglePass:!0,fragmentShader:vr+i});for(let[u,i]of[["woodBark","bark"],["woodLeaf","leaf"],["woodBranch","distant"],["woodFar","timberline"]]){let n=r[i];r[u]=new ht({name:u,defines:{TREE_BAND:1},vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,uniforms:t,side:d1,forceSinglePass:!0})}return r}async function Ar(e,t,a,r,u){let i=new Map,n=t.ground,v=(l,c)=>l*32768+c;async function o(l){let c=l.attributes.position.array,f=l.index.array;for(let p=0;p<f.length;p+=3){p%6144||await ae();let s=f[p]*3,d=f[p+1]*3,x=f[p+2]*3,g=c[s],h=c[s+2],w=c[d]-g,b=c[d+2]-h,q=c[x]-g,_=c[x+2]-h,z=w*_-q*b;if(le(z)<1e-8)continue;let S=[g,h,c[s+1],_/z,-q/z,-b/z,w/z,c[d+1]-c[s+1],c[x+1]-c[s+1]];for(let y=ue(Se(g,c[d],c[x])*.5);y<=ue(_e(g,c[d],c[x])*.5);y++)for(let k=ue(Se(h,c[d+2],c[x+2])*.5);k<=ue(_e(h,c[d+2],c[x+2])*.5);k++){let C=v(y,k),M=i.get(C);M||i.set(C,M=[]),M.push(S)}}}for(let l of R1){let c=new we("墙顶覆土 "+l.a),f=9,p=2;for(let x=0;x<=(l.b-l.a)*p;x++){x&63||await ae();let g=l.a+x/p,h=Re(g,l),w=et(g,h,l)+.164,b=ye(l.a,l.a+5,g)*ye(l.b,l.b-5,g),q=13.13;for(let _=0;_<=f;_++){let z=w+(q-w)*_/f,S=de(e,g,z*l.side),y=n(S.x,S.z),k=S.y+h-.084+(z-w)*.246+.23*K(g*.42+z)+.137*K(z*3.61+g*.316),C=_e(y,k-(k-y)*ye(w+1.4,q,z)-.05);S.y=y+(C-y)*b-(_===f?.21:0)-(_===0?.21:0)-.195*(1-b),_===0&&(S.y=Se(S.y,e.at(g,z*l.side).y+h-.11));let M=c.vert(S,16777215);x&&_&&c.turn(M-f-2,M-1,M,M-f-1)}}let s=c.mesh(a,r.terrain),d=s.geometry.boundingSphere;await o(s.geometry),u.push({group:s,kind:"bank",p:d.center,radius:d.radius})}t.base=n,t.ground=(l,c)=>{let f=n(l,c),p=i.get(v(ue(l*.5),ue(c*.5)));if(p)for(let s of p){let d=l-s[0],x=c-s[1],g=s[3]*d+s[4]*x,h=s[5]*d+s[6]*x;g>=-1e-6&&h>=-1e-6&&g+h<=1.000001&&(f=_e(f,s[2]+g*s[7]+h*s[8]))}return f}}function Po(e,t,a,r,u,i,n,v,o,l){let{a:c,b:f,side:p,type:s}=t,d=_e(a,c),x=Se(r,f),g=l?Se(46,Math.ceil(t.H*10)+5):4,h=l?9:1,w=z=>(z-3713)*[.1575,.202,.128][s]+.056*K(z*.221)+.038*K(z*.517);for(let z=0;z<=(x-d)*h;z++){let S=d+z/h,y=n1(e,S),k=w(S),C=Re(S,t);for(let M=0;M<=g;M++){let P=-.146+(C+.146)*M/g,m=P*[.1712,.209,.137][s]+.012*ce(S*.313)+.003*K(S*1.185),D=l?(.55-o(k,m))*.17*ye(0,.15,P)*ye(C,C-.12,P):0,V=y.at(p*(et(S,P,t)+D),P),T=u.vert(V,[S,C,1+s],k,m,P);z&&M&&u.turn(T-g-2,T-1,T,T-g-1)}}let b=c+Se(18,ue((f-c)*.21)),q=f-Se(16,ue((f-c)*.19));function _(z,S,y=0){let k=Re(z,t);return de(e,z,p*(et(z,k,t)+.105+y+_e(0,S-1.256)*.38),k+.151+S)}for(let z=d;z<x;z++){let S=(m,D,V)=>de(e,m,p*(et(m,Re(m,t),t)+D),Re(m,t)+V),y=z+(l?.003:0),k=z+1-(l?.003:0),C=ze([9998986,10916992,9343634][s],.933+.077*K(z*.706)),M=(m,D,V,T,j)=>i.quad(S(y,m,D),S(y,V,T),S(k,V,T),S(k,m,D),j,.1,m,V,y,k);if(M(-.138,-.083,-.138,.128,C),M(-.138,.128,-.109,.157,C),M(-.109,.157,.337,.157,C),l){M(.337,.157,.337,-.1,6315861);for(let m of[y,k])i.quad(S(m,-.138,-.083),S(m,-.138,.128),S(m,.337,.157),S(m,.337,-.08),6249036);if(z%3===1&&Re(z,t)>1.72){let m=.48+.19*K(z*.62),D=n1(e,z),V=et(z,m,t);n.tube(D.at(p*(V+.106),m),D.at(p*(V-.083),m),.069,.07,7105897,12,!0,.73),n.tube(D.at(p*(V-.083),m),D.at(p*(V-.087),m),.049,.056,1053201,12,!0,.01)}}if(s===2&&Re(z+.5,t)>.41){let m=(j,W,A=.11)=>{let I=.173+(Re(j,t)-.185)*W;return de(e,j,p*_e(5.093,et(j,I,t)-A),I)},D=c+ue((z-c)/4)*4,V=ze(10066322,.81+.19*ce(D*.42)),T=(j,W,A,I,F,O)=>{let J=(U,E,Z,X)=>m(U+(O?Z:0),E+(O?0:Z),X),$=(U,E)=>[J(j,A,U,E),J(W,I,U,E)],[N,R]=$(-F,.151),[B,G]=$(F,.151);i.quad(N,B,G,R,V,.24);for(let U of[-1,1]){let[E,Z]=$(U*F,.151),[X,ee]=$(U*F,-.031);i.quad(X,E,Z,ee,6711134,.18)}};for(let j=1;j<3;j++){let W=j/3;T(z,z+1,W,W,.091/_e(1,Re(z+.5,t)),!1)}if((z-c)%4===1){let j=z+.175;T(j,j,0,1,.102,!0);for(let W=1;W<3;W++){let A=W/3;n.tube(m(j,A,.148),m(j,A,.194),.112,.108,5791835,l?8:4,!0,.57),l&&n.tube(m(j,A,.193),m(j,A,.236),.037,.034,9014140,6,!0,.76)}}if(t.i%2===0&&z+1<t.b-2&&z>t.a+2){let j=W=>1-le(1-(W-c)%8/4);T(z,z+1,j(z)*.935+.03,j(z+1)*.935+.03,.079/_e(1,Re(z+.5,t)),!1)}}if(!t.net||z<b||z>q)continue;if((z-b)%3===0||z===q){if(n.tube(_(z,0),_(z,1.26),.049,.04,5398875,l?8:4,!1,.81),n.tube(_(z,1.24),_(z,1.57),.04,.04,5792602,l?8:4,!1,.81),l)for(let m of[.094,1.13,1.561])n.tube(_(z,m-.022),_(z,m+.022),.055,.055,8949378,7,!0,.92);z<=q-3&&(z-b)%12===0&&n.tube(_(z,.04,.045),_(z+2.99,1.23,.045),.018,.019,6383965,5,!1,.69)}if(z===q)continue;for(let m of l?[.102,1.197,1.346,1.535]:[.102,1.197,1.535])n.tube(_(z,m),_(z+1,m),m>1.201?.006:.016,m>1.201?.006:.016,6646622,l?5:3,!1,.71);if(!l)continue;let P=.125;for(let m of[-1,1])for(let D=-9;D<8;D++){let V=D*P,T=_e(0,-V),j=Se(1.103,1-V);if(j-T<.005)continue;let W=A=>_(z+V+A,m===1?.094+A:1.197-A,.003*m-.017);v.tube(W(T),W(j),.00295,.00295,5331797,3,!1,.416)}}}var Ro=e=>e>=431&&e<487,Nr=(e,t)=>t===1&&e>=7478&&e<7514,At=(e,t,a)=>a===1&&t>=7420||a===-1&&(t<127||t>7419)?le(e.bounds(t)[a===1?1:0])-5.05:0,o1=(e,t,a)=>a*(t>=7460&&a>0?5.05:4.265)+a*At(e,t,a);function Tr(e,t,a,r,u,i){let n=new we("Asphalt");for(let o=t;o<a;o++){let l=[-4.265,-4.03,-1.955,0,1.955,4.03,4.265];for(let c=0;c<6;c++){let f=c<3?-1:1,p=i.local(o),s=At(e,o,f),d=c===0?o1(e,o,-1):l[c],x=c===0?o1(e,o+1,-1):d,g=c===5?o1(e,o,1):l[c+1],h=c===5?o1(e,o+1,1):g,w=[p.wear,p.wet,ye(.01,2.61,s)],b=n.vert(de(e,o,d),w,d,o);n.vert(de(e,o,g),w,g,o),n.vert(de(e,o+1,h),w,h,o+1),n.vert(de(e,o+1,x),w,x,o+1),n.turn(b,b+1,b+2,b+3)}}let v=n.mesh(r,u.asphalt,!1);v.userData.audit="road",v.userData.driveable=!0,v.userData.noReflection=!0}function Mo(e,t,a,r,u,i,n){let v=be(20351+t);for(let o=t;o<a;o++){let l=i.local(o),c=Ro(o);for(let f of[-1,1]){if(f>0&&o>=7460)continue;let p=(g,h,w)=>de(e,w,(g+At(e,w,f))*f,h),s=ft(o+.5,f),d=(g,h,w,b,q,_=o,z=o+1,S=8750721,y=0)=>{g.quad(p(h,b,_),p(w,q,_),p(w,q,z),p(h,b,z),S,y,h,w,_,z)};if((c||o>401&&o<516)&&(d(r,5.309,5.309,.092,-1.26,o,o+1,4933701),d(r,5.31,0,-1.23,-1.23,o,o+1,4143158),c&&(d(u,5.325,5.325,-.09,-1.06,o,o+1,9717304,.6),d(u,5.325,5.417,-1.06,-1.06,o,o+1,11816498,.7))),!n){d(r,4.259,4.92,-.002,.013,o,o+1,o%5?8683643:7499628),d(r,4.92,4.96,.012,.127,o,o+1,5855315),d(r,4.96,5.31,.127,.127,o,o+1,10261642),d(r,5.31,5.31,.127,-.72,o,o+1,6315870);continue}if(d(r,4.254,4.313,-.003,.004,o,o+1,6776424),d(r,4.313,4.33,.004,.01),d(r,4.33,4.397,.01,.01),d(r,4.397,4.405,.01,-.16,o,o+1,3683893),d(r,4.405,4.812,-.16,-.16,o,o+1,1316370),d(r,4.812,4.817,-.16,.012,o,o+1,4670529),d(r,4.817,4.95,.012,.016),d(r,4.95,4.959,.016,.111,o,o+1,6446680),d(r,4.959,4.976,.111,.127,o,o+1,10588549),d(r,4.976,5.286,.127,.127,o,o+1,10261642),d(r,5.286,5.311,.127,.097,o,o+1,8420990),d(r,5.311,5.311,.097,-.65,o,o+1,6774617),!n){d(r,4.397,4.817,.009,.009,o,o+1,7762027);continue}let x=(o+3721+(f>0?5:0))%(s?7:c?13:l.wet>.74?10:l.wet<.46?17:12);if(x===0||x===1&&l.wet>.49||[3742,3743,3767,3768,3792,3793,3818,3819,3832,3833].includes(o)){let g=v(),h=ze(9014667,.73+g*.28);for(let b of[4.397,4.784])d(u,b,b+.033,.015,.015,o+.006,o+.994,h,.7),d(u,b+.013,b+.013,.014,-.074,o+.006,o+.994,3554104,.3);for(let b=0;b<3;b++){let q=4.505+.103*b;d(u,q,q+.008,.008,.008,o+.006,o+.994,6975089,.69),d(u,q,q,.008,-.055,o+.006,o+.994,3290937,.3)}let w=l.wet>.71?25:21;for(let b=0;b<=w;b++){let q=o+.017+b*.966/w,_=b===0||b===w?.012:.0045;d(u,4.421,4.797,.014,.014,q-_,q+_,h,.87);for(let z of[q-_,q+_]){let S=p(4.422,.014,z),y=p(4.797,.014,z);u.quad(S,y,p(4.797,-.049,z),p(4.422,-.049,z),4277311,.36)}}for(let b of[4.414,4.799])for(let q of[.095,.896])u.tube(p(b,.013,o+q),p(b,.021,o+q),.013,.011,5528153,6,!0,.91)}else{let g=ze(9474188,.85+v()*.16),h=o%5===0||l.wet<.4?1:2;for(let w=0;w<h;w++){let b=o+w/h+.008,q=o+(w+1)/h-.008;d(r,4.4,4.815,.009,.012,b,q,g);for(let _ of[4.453,4.719])d(u,_,_+.041,.014,.014,b+.104,Se(b+.184,q-.025),2434594,.082)}}d(r,4.98,5.29,.129,.129,o,o+.013,3355703),d(r,4.955,4.956,.019,.11,o,o+.013,4078648)}}}var xt=[[-.005,.421],[.006,.451],[.016,.469],[.079,.505],[.079,.551],[.011,.601],[.004,.618],[.011,.635],[.079,.692],[.079,.741],[.012,.782],[-.003,.818]],It=[xt[0]];for(let e=1;e<xt.length-1;e++){let t=xt[e-1],a=xt[e],r=xt[e+1],u=i=>Se(.292,.0087/Math.hypot(i[0]-a[0],i[1]-a[1]));for(let i of[0,.5,1]){let n=u(t)*(1-i)**2,v=u(r)*i*i;It.push([0,1].map(o=>a[o]+n*(t[o]-a[o])+v*(r[o]-a[o])))}}It.push(xt.at(-1));var jr=(e,t,a)=>{let r=Ue.clone().cross(a).normalize(),u=a.clone().cross(r).normalize(),i=e.vert(L(t,a,.0061),16753447,0,0,2);for(let n=0;n<=18;n++){let v=me*n/18,o=ce(v),l=K(v),c=L(t,r,o*.053,u,l*.053),f=e.vert(c,16751647,o,l,2);n&&e.q.push(i,f-1,f)}};function Rr(e,t,a,{s:r,side:u,shift:i}){let n=ft(r,u),v=n?Re(r,n)+.014:(i-1)*.087,o=n1(e,r),l=o.at(u*5.76,1.704+v);t.tube(o.at(u*5.76,-.84),o.at(u*5.76,1.906+v),.05,.044,8949133,10,!0,.67);for(let c of[1,-1]){let f=o.along.clone().multiplyScalar(-c).addScaledVector(o.across,-u*.13).normalize(),p=Ue.clone().cross(f).normalize(),s=L(l,f,.104),d=(h,w,b=.033)=>L(s,p,h,Ue,w,f,b),x=[[-.322,-.361],[.322,-.361],[.322,.361],[-.322,.361]],g=[[-.307,-.344],[.307,-.344],[.307,.344],[-.307,.344]];for(let h=0;h<4;h++){let w=(h+1)%4,b=x[h],q=x[w];t.quad(d(...b,-.023),d(...q,-.023),d(...q,.031),d(...b,.031),5658703,.562),t.quad(d(...b,.031),d(...q,.031),d(...g[w]),d(...g[h]),8158834,.637)}t.quad(...x.map(h=>d(...h,-.023)),5790548,.548),a.quad(...g.map(h=>d(...h)),15986122,-u*c);for(let h of[-.27,.27])for(let w of[-.316,.316])t.tube(d(h,w,.033),d(h,w,.041),.011,.008,9734247,6,!0,.34)}}function Do(e,t,a,r,u,i){let n=be(3204+t),v=i?It:xt;for(let o of[-1,1])for(let l=t;l<a;l++){if(Nr(l,o))continue;let c=ft(l+.5,o),f=Ro(l),p=m=>5.05+At(e,m,o),s=n1(e,l);if(o>0&&l>=7460){let m=p(l),D=p(l+1),V=(T,j,W,A,I,F)=>r.quad(de(e,l,m+T,j),de(e,l+1,D+T,j),de(e,l+1,D+W,A),de(e,l,m+W,A),I,F);if(l>=7466&&l<7478){for(let T of[.338,.484,.636,.795])V(.048,T,.048,T+.009,6777970,.83);V(.014,.942,.092,.95,10711372,.28),V(.014,.908,.014,.945,6243895,.22),(l-7466)%3===0&&s.box(r,m+.042,.561,0,.052,.787,.056,4671816,.79)}else{V(.061,.201,.196,.201,6379861,.35),V(.058,.111,.059,.243,5789269,.43);for(let T of[.361,.956])V(.084,T,.086,T+.053,4667694,.31),V(.067,T+.051,.198,T+.051,9332808,.31);(l-7460)%3===0&&(s.box(r,m+.123,.602,0,.122,1.017,.132,4668209,.21),s.box(r,m+.123,.193,0,.278,.325,.283,8025200,.49))}continue}if(c&&l>=c.a+5&&l<c.b-5)continue;let d=.872+.083*K(ue((l+2)/4)*.92+.82*o),x=l>=1764&&l<=2259||l>=2900&&l<3180||l>=6720&&l<=7043,g=l>=4590&&l<4719||l>5425&&l<5662||l>6130&&l<6396,h=l>=524&&l<752||l>1076&&l<1540||l>4225&&l<4442,w=ze(f?9980471:x?6705995:g?8554375:11580856,d),b=ze(f?14771257:x?8742996:g?10331306:h?15525583:12830919,d);if(f||g){let m=(V,T,j)=>de(e,V,o*(p(V)+T),j),D=(V,T,j,W,A)=>{r.quad(m(l,V,T),m(l+1,V,T),m(l+1,j,W),m(l,j,W),A,.714,l,l+1,T,W)};if(f){D(.032,1.046,.033,1.158,12665895),D(.033,1.158,.209,1.158,15298628),D(.209,1.158,.21,1.045,8794913),D(.21,1.045,.032,1.046,7944999),l%2===1&&(s.box(r,o*5.19,.604,0,.136,1.032,.127,11155750,.62),s.box(r,o*5.19,.177,0,.228,.133,.235,7679776,.517),s.box(r,o*5.19,1.152,0,.21,.044,.21,11882030,.59));for(let V=0;V<4;V++)s.box(r,o*5.204,.608,(V+.5)*.25,.026,1.01,.033,9515297,.448)}else D(.14,.966,.141,1.013,9475224),D(.142,1.016,.192,1.016,10988969),l%4===2&&s.box(r,o*5.208,.721,0,.068,.563,.072,w,.662)}let q=le(s.p.k),_=i?q>.011?4:q>.004?2:1:1;if(l===0){let m=(D,V)=>s.at(o*(p(l)+.174-.163*ce(D)),V+.095,-.172*K(D));for(let D=0;D<14;D++){let V=D*Math.PI/14,T=(D+1)*Math.PI/14;r.quad(m(V,.413),m(T,.413),m(T,.819),m(V,.819),w,.77),r.quad(m(V,.764),m(T,.764),m(T,.781),m(V,.781),13157036,.85)}s.box(r,o*5.196,.521,.26,.124,.827,.205,w,.79)}let z=l%4===2,S=(m,D,V,T=0)=>de(e,m,o*(p(m)+.053-D-T),V+.096);for(let m=z&&i?-1:0;m<_;m++){let D=m<0?l-.113:l+m/_,V=l+(m+1)/_,T=i&&z?.012*ye(.15,-.032,D-l):0,j=i&&z?.012*ye(.15,-.032,V-l):0;for(let W=1;W<v.length;W++){let[A,I]=v[W-1],[F,O]=v[W],J=ie(b,.841+.178*ye(-.08,.055,(A+F)*.5)-.088*ye(.495,.421,I));r.quad(S(D,A,I,T),S(V,A,I,j),S(V,F,O,j),S(D,F,O,T),J,.94,D,V,I,O)}if(i)for(let[W,A]of[It[0],It.at(-1)])r.quad(S(D,W,A,T),S(V,W,A,j),S(V,W-.047,A,j),S(D,W-.047,A,T),w,.84)}if(!z)continue;let y=At(e,l,o),k=(m,D,V=0)=>s.at(o*(m+y),D,V);if(r.tube(k(5.19,.108),k(5.19,.926),.074,.072,w,i?10:5,i,.78),i){r.tube(k(5.19,.917),k(5.19,.94),.076,.075,12831178,10,!0,.76),s.box(r,o*(5.184+y),.141,0,.213,.046,.231,7369847,.43),s.box(r,o*(5.19+y),.673,0,.116,.215,.161,7897737,.53);for(let m of[.624,.714,.814])for(let D of[-.068,.053]){let V=(m===.714?5.098:5.024)-.012*ye(.15,-.032,D),T=j=>de(e,l+D,o*(V+At(e,l+D,o)-j),m);r.tube(T(-.01),T(.003),.023,.022,4673105,8,!0,.76),r.tube(T(.003),T(.017),.017,.013,10331814,6,!0,.878)}for(let m of[5.13,5.246])for(let D of[-.081,.081])r.tube(k(m,.164,D),k(m,.189,D),.016,.014,6449772,6,!0,.68)}let C=q>.008||l>3530&&l<5110||f?8:16;if(l%C!==2)continue;r.tube(k(5.165,.906),k(5.165,1.087),.024,.021,11976128,i?7:4,!1,.91);let M=s.along.clone().multiplyScalar(o).addScaledVector(s.across,-o*.187).normalize(),P=k(5.166,1.091);r.tube(L(P,M,-.028),L(P,M,.028),.075,.075,13881544,i?16:6,!0,.81);for(let m of[-1,1])i&&(r.tube(L(P,M,m*.026),L(P,M,m*.032),.065,.061,9868939,14,!0,.91),r.tube(L(P,M,m*.031),L(P,M,m*.038),.06,.056,3749426,14,!0,.76)),jr(u,L(P,M,m*.039),M.clone().multiplyScalar(m))}}async function Wr(e,t,a,r,u,i,n){let v=[],o=fr(i.rock_wall_08_disp);await Ar(e,u,t,a,r);function*l(h,w){let{from:b,to:q,base:_}=h,z=new at;z.name=w?"近景构件":"中景构件";let S=new we("边沟与压顶"),y=new we("波形梁与格栅"),k=new we("透镜"),C=new we("石垣"),M=new we("落石网");if(w){for(let P=b;P<q;P+=8)Mo(e,P,P+8,S,y,n,!0),yield;for(let P=b;P<q;P+=4)Do(e,P,P+4,y,k,!0),yield}else Mo(e,b,q,S,y,n,!1),Do(e,b,q,y,k,!1);for(let P of R1)if(P.a<q&&P.b>b)if(w)for(let m=b;m<q;m+=4)P.a<m+4&&P.b>m&&(Po(e,P,m,m+4,C,S,y,M,o,!0),yield);else Po(e,P,b,q,C,S,y,M,o,!1);S.mesh(z,a.concrete,!0),w&&(yield),y.mesh(z,a.metal,!0),w&&(yield),k.mesh(z,a.metal,!1),M.mesh(z,a.wire,!1),C.mesh(z,a.stone,!0),w?h.fine=z:h.coarse=z,_.add(z)}let c=h=>{for(;!h.next().done;);};for(let h=0;h<e.length;h+=32){await ae();let w=h+32,b=new at,q=e.at(h+32/2),_={base:b,from:h,to:w,pt:q,coarse:null,fine:null,job:null,near:!1};b.name="Road "+h,Tr(e,h,w,b,a,n);let z=new we("指示牌立柱"),S=new we("线形诱导标");for(let y=h;y<w;y++){let k=n.markers.get(y);k&&Rr(e,z,S,k)}z.mesh(b,a.metal),S.mesh(b,a.enamel,!1),_.middle=()=>c(l(_,!1)),h===0&&_.middle(),t.add(b),r.push({group:b,kind:"road",p:q,radius:h>7392?34:21,tile:_}),v.push(_)}let f=new Set,p=[],s=ne(1e7,1e7,1e7),d={built:0,resident:0,high:0,queued:0,evicted:0,overruns:0,cost:0},x=-1;function g(h,w,b){let q=[26,42,56][b],_=s.distanceToSquared(h)>50**2||b!==x;if(s.distanceToSquared(h)>1||b!==x||w){s.copy(h),x=b,p.length=0;for(let k of v){let C=h.distanceTo(k.pt);if(K1(k,C,b),k.dist=C,k.fine&&C>q+149){k.fine.removeFromParent();for(let M of k.fine.children)M.geometry.dispose();k.fine=null,f.delete(k),d.evicted++}!k.fine&&C<q+98?p.push(k):C>q+119&&(k.job=null)}p.sort((k,C)=>k.dist-C.dist)}let z=performance.now();for(;p.length;){let k=p[0];if(!_&&performance.now()-z>1.29&&k.dist>q+4||_&&k.dist>q+15)break;k.job||(k.job=l(k,!0)),k.job.next().done&&(k.job=null,p.shift(),f.add(k),d.built++)}let S=performance.now()-z;d.cost=S,S>5&&!_&&d.overruns++;let y=0;for(let k of f)k.near=k.dist<q+(k.near?22:15),k.coarse.visible=!k.near,k.fine.visible=k.near,k.near&&y++;d.high=y,d.queued=p.length,d.resident=f.size}return{tiles:v,update:g,audit:d}}function wt(e,t,a,r,u=7,i=.76){let n=e.p.length/3,v=null,o=0;for(let f=0;f<t.length;f++){let p=t[f],s=t[Se(t.length-1,f+1)].clone().sub(t[_e(0,f-1)]).normalize();f&&(o+=p.distanceTo(t[f-1])),v?v.addScaledVector(s,-s.dot(v)).normalize():v=To(s)[0];let d=ne().crossVectors(s,v).normalize(),x=f/(t.length-1),g=i+(.99-i)*x,h=ie(r,.87+.17*g);for(let w=0;w<=u;w++){let b=me*w/u,q=a[f]*(1+(.024+.124*(1-g))*K(b*4+f*.19)+.052*K(b*3)),_=L(p,v,q*ce(b),d,q*K(b)),z=e.vert(_,h,w/u,o*1.238,g);w&&f&&e.turn(z-u-2,z-u-1,z,z-1)}}let l=t.at(-1),c=e.vert(l,r);for(let f=c-u-1;f<c-1;f++)e.q.push(c,f,f+1)}var D1=[[.136,.023],[.009,.374],[.257,.243],[.268,.62],[.395,.35],[.703,.526],[.52,.246],[.79,.282],[1,0],[.78,-.267],[.542,-.245],[.704,-.501],[.395,-.382],[.27,-.605],[.255,-.212],[.008,-.349]];function Nt(e,t,a,r,u,i,n=0,v=0){let o=ne(-a.z,0,a.x).normalize().multiplyScalar(r);o.y=r*v;let l=L(t,a,.496),c=r*.212;if(l.y+=c,n===4){let f=L(L(t,a,.421),o,-.861),p=L(L(t,a,.523),o,.957),s=L(t,a);f.y+=c*.472,p.y+=c*.62,e.quad(t,f,s,p,u,i)}else if(n===3){let f=e.vert(t,ie(u,.746),.5,0,i);for(let d=0;d<3;d++){let x=[.231,.492,.787][d],g=[.769,1,.681][d],h=L(t,a,x),w=L(h,o,-g),b=L(h,o,g*(1-x*.14));h.y+=c*g,w.y-=c*.32,b.y+=c*.195;let q=e.vert(w,ie(u,.977),.5-.5*g,x-.041,i);e.vert(h,ie(u,1.088),.5,x,i),e.vert(b,u,.5+.5*g,x+.019,i),d?(e.turn(q-3,q-2,q+1,q),e.turn(q-2,q-1,q+2,q+1)):e.q.push(f,q,q+1,f,q+1,q+2)}let p=L(t,a);p.y-=c;let s=e.vert(p,ie(u,1.045),.5,1,i);e.q.push(s-3,s,s-2,s-2,s,s-1)}else if(n===2){let f=e.vert(l,ie(u,1.035),.5,.46,i);for(let p=0;p<D1.length;p++){let[s,d]=D1[p],x=L(t,a,s,o,d);x.y+=(K(s*3.14)*.36-le(d)*.42)*c;let g=e.vert(x,u,.5+d*.81,s,i);e.q.push(f,g,p===D1.length-1?f+1:g+1)}}else{let f=L(l,o,-1),p=L(l,o),s=L(t,a);if(f.y-=c,p.y-=c,n===0)e.tri(f,s,p,u,i);else{let d=e.vert(t,u,.5,0,i);e.vert(f,u,0,.44,i),e.vert(s,ie(u,1.12),.5,1,i),e.vert(p,u,1,.44,i),e.vert(l,ie(u,1.03),.5,.45,i),e.q.push(d,d+1,d+4,d+1,d+2,d+4,d+2,d+3,d+4,d+3,d,d+4)}}}function _1(e,t,a,r,u,i,n){let v=ne(-a.z,0,a.x).normalize().multiplyScalar(r);v.y=n*r;let o=e.vert(t,ie(u,.791),.5,0,i);e.vert(L(t,a,.461,v,-.481),ie(u,.864),.25,.514,i),e.vert(L(t,a,.393,v,.42),u,.75,.493,i);let l=e.vert(L(t,a),u,.5,1,i);e.vert(L(t,a,.674,v,-1.1,Ue,.057),ie(u,1.015),.03,.732,i),e.vert(L(t,a,.752,v,1,Ue,-.055),ie(u,.931),.97,.784,i),e.q.push(o,o+1,o+2,o+1,l,o+2,o+1,l+1,o+2,o+2,l+2,o+1)}function Wo(e,t,a,r,u,i,n,v,o,l=0,c=!1,f=!1){let p=L(a,Q(r,u,i));l===0&&t.tube(a,p,.0075,.0028,6574644,3,!1,.7),l===1&&t.rib(a,p,Q(r+1.57,.008,.004),6375988,.788);let s=f?9:l===0?7:l===1?6:5;for(let d=0;d<s;d++){let x=(d+o()*.539)/s,g=a.clone().lerp(p,x),h=r+(d%2?1:-1)*(.42+o()*.94)*(1.239-.85*x),w=(f?.125:c?.132:.17)*(.67+o()*.62)*(l===0?1.25:l===1?1.42:2.43),b=Q(h,w,(-.57+o()*.94+i*.354)*w),q=l===0?f?.246:c?.86:.313:l===1?c?.628:.431:.56,_=ie(n,(.806+.283*o())*(.94+.124*x));Nt(e,g,b,q*w,_,v,f?3:l===0?c?2:1:4,(o()-.5)*1.42)}}var Br=[6649137,7967544,4678444,5732393,5205029],Ur=[12069138,12988939,14500882,12006676,14899475,11674895],Fr=[12348435,13410349,14195245,12022040],_o=[2311982,3298871,3561261,2312507];function Bo(e,t,a,r,u,i){if(!(i>1))for(let n=0;n<(i?5:8);n++){let v=me*n/8+.227*u(),o=.57+u()*.68;wt(e,[t[1],Q(v,a*.68,.34),Q(v+.18,a*1.84,.109),Q(v+.3,o,-.167),Q(v+.46,o+.235,-.52)],[a*.47,a*.571,a*.461,a*.185,.006],r,5,.22)}}function Gr(e,t,a,r,u,i){let n=be(a),v=be(a+218874),o=be(a*871),l=(r?8.2:11.6)*(.925+.133*n()),c=r?.163:.226,f=ze(r?6508874:5851449,.764+.407*n()),p=r?Ur:u?Fr:Br,s=n()*me,d=(n()-.5)*1.86,x=[ne(0,-1.04),ne(0,.077),Q(s,.126,l*.153),Q(s+.352,.372,l*.28),Q(s+.851,.537,l*.437),Q(s+.395,.731,l*.561),Q(s+.362,.522+d,l*.688),Q(s+.723,1.091+d,l*.829),Q(s+.971,1.306+d,l*.897)],g=[1.7,1.38,1,.864,.733,.619,.448,.24,.077].map(w=>w*c);wt(e,x,g,f,i===0?13:i===1?8:5,.242),Bo(e,x,c,f,o,i);let h=12;for(let w=0;w<h;w++){let b=w/(h-1),q=2.63+b*4.676,_=Math.floor(q),z=s+2.398*w+.534*n(),S=x[_].clone().lerp(x[_+1],q-_),y=(.2+.212*K(b*2.82+.49))*(.836+.31*n())*l*(r?1.169:1),k=(.233+.067*n()-.071*b)*l*(.752+n()*.365),C=(.67-n())*.534,M=L(S,Q(z,y*.176,k*.376)),P=L(S,Q(z+C*.5,y*.427,k*.562)),m=L(S,Q(z+C,y*.708,k*.727)),D=L(S,Q(z+C,y,k*.89)),V=[S,M,P,m,D],T=g[_]*(.589+.16*n());i<2?wt(e,V,[T,T*.78,T*.488,T*.278,.009],f,i?4:7,.723):i===2&&e.tube(S,m,T,.022,f,3,!1,.821);for(let j=0;j<6;j++){let W=1.28+j*.462+.12*n(),A=Math.floor(W),I=V[A].clone().lerp(V[A+1],W-A),F=z+C+(j%2?1:-1)*(.384+.752*n())*(1-.11*j),O=l*(.067+.116*n()),J=l*(.074+.085*n()),$=L(I,Q(F,O*.501,J*.338)),N=L(I,Q(F+.19,O,J)),R=ie(ze(p[Math.floor(p.length*n())]),.817+.12*b+.19*n());i<1?wt(e,[I,$,N],[T*.4,.017,.0051],f,4,.821):i===1&&e.tube(I,N,T*.361,.006,f,3,!1,.863);let B=i===0||i===1||i===2?5:4;for(let G=0;G<B;G++){let U=be(a*437+Math.round(W*22467)+G*1234>>>0),E=F+G*2.39+U()*.82,Z=$.clone().lerp(N,.303+.692*U()),X=(.57+U()*.61)*l*.103,ee=L(Z,Q(E,X,(U()-.257)*1.41)),he=ie(R,.739+.38*U()+.17*b),ve=.338+.377*b+.209*U();if(i===0&&e.tube(Z,ee,.013,.004,f,3,!1,.9),i===1&&e.rib($,ee,Q(E+1.57,.011,.009),f,.874),i>=2){let se=(i===2?.168:.237)*(.62+U()*.683),Me=ee.clone().sub(Z);Me.y+=.233,i===2?(_1(t,Z,Me,se,he,ve,.842*U()-.487),_1(t,Z,Q(E-.68,.67,.27-U()*.317),se*.948,ie(he,.89),ve,-.34),_1(t,Z,Q(E+1.211,.83,.12-U()*.533),se*.938,ie(he,1.029),ve,.681)):(Nt(t,Z,Me,se,he,ve,4,.842*U()-.487),Nt(t,Z,Q(E-.68,.67,.27-U()*.317),se*.861,ie(he,.89),ve,4,-.34));continue}let oe=i===0?4:3;for(let se=0;se<oe;se++){let Me=Z.clone().lerp(ee,.164+.921*se/oe),We=E+(se%2?1:-1)*U()*1.51;Wo(t,e,Me,We,.44+U()*.372,U()*.53-.15,ie(he,.9+.258*U()),ve,U,i,r)}}}}}function Ir(e,t,a,r){let u=be(a),i=be(a+84),n=15+u()*3.354,v=.196+.066*u(),o=u()*me,l=ze(6768689,.972+.21*u()),c=ze(_o[ue(u()*_o.length)]),f=[ne(0,-1.13),ne(0,.042),Q(o,.061,.626)],p=[v*1.7,v*1.53,v*1.14];for(let s=1;s<=10;s++)f.push(Q(o+.231*K(s),s*.064,n*s/10)),p.push(.015+v*(1-s*.097));wt(e,f,p,l,r===0?12:r===1?8:4,.219),Bo(e,f,v,l,i,r);for(let s=0;s<18;s++){let d=s/18,x=n*(.225+.758*d),g=n*(.111+.106*K((d+.12)*2.81))*(.99-.655*d),h=7-(s>=14?2:0);for(let w=0;w<h;w++){let b=o+s*.647+w*(me/h)+u()*.39,q=Q(o,.634*x/n,x+u()*.458),_=g*(.754+u()*.393),z=(d*.542-.36)*_+.415*u(),S=L(q,Q(b,_*.566,z*.65-.194)),y=L(q,Q(b+.132*K(b*7),_,z+.248)),k=ie(c,.653+.574*u()+d*.32),C=.49+d*.451;r===0?wt(e,[q,S,y],[.044*(1-.68*d),.021,.005],l,4,.81):r===1&&e.tube(q,S,.035,.015,l,3,!1,.78);let M=r===0?10:r===1?8:r===2?6:4;for(let P=0;P<M;P++){let m=.105+.895*P/M,D=m<.564?q.clone().lerp(S,m/.564):S.clone().lerp(y,(m-.564)/.436),V=b+(P%2?1:-1)*(.562+i()*.76),T=(.125+_*(.232+i()*.199))*(1.095-m*.552),j=L(D,Q(V,T,-T*.54+m*.268+i()*.176));r===0&&e.tube(D,j,.009,.003,l,3,!1,.77);let W=r===0?8:r===1?6:r===2?4:3;for(let A=0;A<W;A++){let I=A/W,F=V+(A%2?1:-1)*(.47+i()*.82),O=D.clone().lerp(j,I),J=(.118+T*.241)*(r===0?1.164:r===1?1.4:1.92),$=Q(F,J*(.782+.477*i()),(.318+i()*.483)*J*(d>.84?1.04:-.72));$.y+=i()*.261;let N=(r===0?.203:r===1?.207:.289)*J,R=ie(k,.694+.442*i()+.123*m);if(Nt(t,O,$,N,R,C,r===0?1:r===1?4:0,1.34*i()-.672),r===0&&A%3===1){let B=O.clone().addScaledVector($,.317);for(let G of[-1,1])t.tri(B,L(O,$,1.184),L(B,Q(F+G,.108,.029)),R,C)}}}}}}function Lr(e,t,a){let r=new we("枝干 / "+e),u=new we("叶簇 / "+e);return e===0?Ir(r,u,t,a):Gr(r,u,t,e===2,e===3,a),[r.geo(),u.geo()]}function C1(e,t,a,r,u,i=!0,n=!1){let v=new mt(new Float32Array(u*16),16).setUsage(dt),o=new mt(new Float32Array(u*3),3).setUsage(dt),l=n?new mt(new Float32Array(u*2),2).setUsage(dt):null,c=a.map((x,g)=>{let h=new Mt(x,r[g],0);return h.instanceMatrix=v,h.instanceColor=o,l&&x.setAttribute("lodBand",l),h.frustumCulled=!1,h.visible=!1,h.count=0,h.castShadow=i,h.name=t+(a.length>1?" / "+(g?"冠":"枝"):""),h.matrixAutoUpdate=!1,e.add(h),h}),f=0;function p(x,g=0,h=1e4){if(f===u)return!1;let w=v.array,b=o.array,q=f*16,_=f*3;if(x.mat)w.set(x.mat,q);else{let z=x.xf,S=x.zf;w[q]=z,w[q+2]=-S,w[q+5]=x.h,w[q+8]=S,w[q+10]=z,w[q+12]=x.p.x,w[q+13]=x.p.y,w[q+14]=x.p.z,w[q+15]=1}return l&&(l.array[f*2]=g,l.array[f*2+1]=h),b[_]=x.c[0],b[_+1]=x.c[1],b[_+2]=x.c[2],f++,!0}let s=x=>{x.clearUpdateRanges(),x.addUpdateRange(0,f*x.itemSize),x.needsUpdate=!0};function d(){for(let x of c)x.count=f,x.visible=f!==0;f&&(s(v),s(o),l&&s(l)),f=0}return{push:p,flush:d,meshes:c}}function s1(e){let t=new Map,a=Math.floor,r=(v,o)=>v*32768+o;function u(v){let{x:o,y:l,z:c}=v.p,f=a(o/e),p=a(c/e),s=r(f,p),d=t.get(s);d||(d={box:new Zt,list:[]},t.set(s,d)),d.list.push(v),d.box.expandByPoint(v.p)}function i(v,o){for(let{box:l}of t.values())l.min.x-=v,l.min.y-=1.4,l.min.z-=v,l.max.x+=v,l.max.y+=o,l.max.z+=v}function n(v,o,l,c){let f=a((v.x-l)/e),p=a((v.z-l)/e),s=a((v.x+l)/e),d=a((v.z+l)/e);for(let x=f;x<=s;x++)for(let g=p;g<=d;g++){let h=t.get(r(x,g));if(!(!h||!o.intersectsBox(h.box)))for(let w of h.list)c(w)}}return{cells:t,insert:u,finalize:i,select:n}}function Er(e,t,a,r,u,i,n,v,o){let l=ne(-r.z,0,r.x).normalize().multiplyScalar(i);l.y=i*u;let c=.041+.154*o(),f=.021+.056*o(),p=.53-o();function s(x,g,h,w){let b=L(a,r,g,l,x);return b.y+=i*_e(-.007,h+(g-.236)**2*c*.356+p*x*.12),e.vert(b,ie(n,w),x,g,v?1:0)}if(v){let x=s(0,.17,f*.35,.945),g=0,h=0;for(let b=-3;b<=3;b++){let q=le(b),_=(.827-.042*q-.035*q*q)*(.916+.163*o()),z=.557,S=b*z+(o()-.5)*.048,y=.747+.16*o(),k=[[-.52,.33],[-.32,.61],[-.28,.563],[-.196,.818],[-.17,.76],[0,1],[.161,.749],[.215,.823],[.27,.58],[.325,.61]];for(let[C,M]of k){let P=S+C*z,m=_*M,D=Math.sin(P)*m*y,V=.17+Math.cos(P)*m,T=s(D,V,le(D)*c+.12*f*ce(P*11)+M*M*f,.86+.14*o()+.094*M);g?e.q.push(x,g,T):h=T,g=T}}let w=s(.279,.091,c*.27,.791);e.q.push(x,g,w,x,w,h)}else{let x=.134+.104*o(),g=o()*.106-.053,h=.79+o()*.295,w=s(0,0,0,.7);for(let q=1;q<8;q++){let _=q*.125,z=g*K(_*3.14),S=x*K(3.14*_)**.89*(.998+.39*ce(_*3.142)),y=s(z-S*(.916+o()*.177),_+.022,c*S*1.88,.829+.172*o());s(z,_,f*K(_*3.141)*.561,1.071),s(z+S*h,_-.026,c*S*(1.21+o()),.877+.131*o()),q===1?e.q.push(w,y,y+1,w,y+1,y+2):(e.turn(y-3,y-2,y+1,y),e.turn(y-2,y-1,y+2,y+1))}let b=s(g*.6,1,c*.365,1.047);e.q.push(b,b-3,b-2,b,b-2,b-1)}let d=L(a,r,v?-.239:-.103,l,-.018);d.y+=.0014,t.tube(L(a,r,v?.17:.062),d,.00133,91e-5,8409638,3,!1,.657)}function Zr(e,t){let a=new we("林下草叶"),r=t===1?32:t===0?28:21,u=ze([8492345,7901502,12817478,4619055][t]);for(let i=0;i<r;i++){let n=me*e(),v=(.165+.281*e())*(t===1?1.33:1),o=e()*.123+.009,l=Q(n,o,-.059),c=.15+.754*e(),f=v*(1-.55*c),p=Q(n,o+.332*v*c,f*.726),s=Q(n+.118,o+v*c,f*(1.219-.639*c)),d=(.0071+e()*.009)*(t===1?1.78:1),x=Q(n+1.57,d,.0043),g=ie(u,.592+e()*.67),h=a.vert(L(l,x,-.733),ie(g,.434),.1,0,.22);a.vert(L(l,x,.733),ie(g,.434),.9,0,.22),a.vert(L(p,x),g,.82,.65,.733),a.vert(L(p,x,-1),ie(g,.871),.1,.63,.69),a.vert(s,ie(g,1.15),.5,1,1),a.turn(h,h+1,h+2,h+3),a.q.push(h+2,h+4,h+3)}return a.geo()}function Xr(e){let t=new we("蕨叶");for(let a=0;a<6;a++){let r=a*2.398+.13*e(),u=.374+e()*.42,i=.274+e()*.258,n=ie(ze(7904571),.61+.454*e()),v=ne(0,-.079);for(let o=0;o<13;o++){let l=(o+1)/13,c=Q(r,u*l*l,i*(1-(1.315*l-1)**2));if(t.tube(v,c,.005,.004,6849588,3,!1,.651),v=c,!!o)for(let f of[-1,1]){let p=(.11+e()*.055)*(1-.713*l*l),s=Q(r+f*(1.374-.385*l),p,p*.32);Nt(t,c,s,p*.245,n,.681+l*.257,4,f*.416)}}}return t.geo()}function Hr(e,t){let a=new we("灌丛树枝"),r=new we("常绿灌木"),u=[4352806,5666867,3558687,7836468,8537120],i=ze(u[Math.floor(e()*u.length)]),n=t?9:6;for(let v=0;v<n;v++){let o=v*2.39+e()*.44,l=.39+.531*e(),c=.66+e()*.469,f=ne(0,-.257),p=Q(o,l*.463,c*.362),s=Q(o+.071,l,c);wt(a,[f,p,s],[.022,.012,.003],ze(6902329),4,.24);for(let d=0;d<(t?5:3);d++){let x=ie(i,.627+.57*e()),g=p.clone().lerp(s,d/(t?5:3));Wo(r,a,g,o+e()*2.465-1.3,.279+.184*e(),.074+e()*.269,x,.61+.38*d/5,e,1,!1,!1)}}return[a.geo(),r.geo()]}function Jr(e){let t=new H1(1,14,10),a=t.attributes.position,r=[],u=[],i=e()*me;for(let n=0;n<a.count;n++){let v=a.getX(n),o=a.getY(n),l=a.getZ(n),c=1+.154*ce(v*4+o*2+i)+.088*K(l*6.23-o*4.188)+.085*ce(v*8-l*4),f=o*c-.18+v*.18;a.setXYZ(n,(v+.167*l)*c,f*.721,l*c*(1+.342*ce(i)));let p=.682+.309*ce(v*.837-l*.92);u.push(.956*p,.987*p,p),r.push(ye(-.411,.361,o))}return t.setAttribute("color",new m1(u,3)),t.setAttribute("aux",new m1(r,1)),t.computeVertexNormals(),t.computeBoundingSphere(),t}function Yr(e,t){let a=new we("石缝悬垂藤蔓"),r=ue(4+e()*5);for(let u=0;u<r;u++){let i=(.64+e()**3*1.4)*(.6+.47*e()),n,v=e()*.54-.29;for(let o=-.29;o<i;o+=.07){v+=(e()-.5)*.123;let l=ne(-t*o-.191-.032*K(o*5),.126-o,v);n&&a.tube(n,l,.005,.004,5984305,3,!1,.853);let c=me*e(),f=.074+.087*e();Nt(a,l,Q(c,f,-f*.776),.357*f,ie(ze(6587181),.62+.61*e()),.876,3,e()*.69),n=l}}return a.geo()}var So=[9584151,13525537,11225369,13535273,7619105,8538399,7679773,10116129,12753736,11287833,10170392,12469785,6831648,10049332,8339495,6437671];function Or(e,t,a,r,u){let i=be(36427151+r*71191),n=[],v=be(139673+r);function o(c,f,p,s=1,d=p,x=me*i(),g=null){let h=.718+.493*i();n.push({p:f,k:c,xf:ce(x)*p,zf:K(x)*p,h:d,rad:p*(c<4?.61:c<6?.91:c<11?2.1:c<15?1.57:2.6),c:g||[h*(.89+i()*.238)*s,h,h*(.81+i()*.34)]})}function l(c,f,p,s){let d=(p>4.385?.016:p>4.265?.009:.001)+.0024+i()*.004,x=e.at(c,f*p),g=Ct(x);g.y+=d;let h=me*i(),w=.042+i()*.078,b=x.heading,q=K(b),_=ce(b),z=ce(h)*w,S=K(h)*w,y=x.grade/(1/Math.hypot(1,x.grade)-x.k*f*p),k=[q*z+_*S,y*z+x.bank*S,-_*z+q*S,0,0,w,0,0,_*z-q*S,x.bank*z-y*S,q*z+_*S,0,g.x,g.y,g.z,1],C=i()<.211+s.maple*1.127+s.gold*.409?18+ue(v()*3):21+ue(v()*2),M=.766+.543*i(),P=ze(So[ue(i()*So.length)],M);s.gold>.26&&(P[1]*=1.23,P[0]*=1.08),n.push({p:g,k:C,mat:k,c:P,rad:.16})}for(let c=r;c<u;c++){let f=a.local(c);for(let p of[-1,1]){let s=ft(c+.5,p),d=r1(c,p),x=f.wet;if(c<117&&p<0||c>7417)continue;let g=(9.8+7.7*(K(.572*c+.31*p)+.522*ce(c*.941)+.394*ce(c*1.958)))*f.litter*(1-.386*d),h=[3743,3767,3774,3780,3793,3803,3814,3820].includes(c)||i()<.076*f.litter,w=i()<.49?4.172:4.802;for(let z=0;z<g+(h?29:0);z++){let S=z<g?4.264+.084*i()-.685*i()**2.94-i()**12*1.61+(i()<.412?.607:0):w-.224*(i()+i()-1)-.058*i();S>4.878||S<.14||l(c+i(),p,S,f)}if(c>401&&c<512)continue;let b=.812+.414*K(c*.417+p)+.329*ce(c*.27);for(let z=0;z<b*(1.24+x*1.37);z++){let S=c+i(),y=(s?5.012:4.94+i()*.24)*p,k=de(e,S,y,le(y)>4.965?.103:.002),C=.112+i()*.25;o(i()<.631?1:0,k,C,1,C*1.41)}let q=f.crags;if(s&&c>s.a+12&&c<s.b-11&&i()<.031+.185*x){let z=c+i(),S=Re(z,s),y=de(e,z,p*et(z,S,s),S),k=.5+i()*.612,C=15+s.type,M=i()<.112?[1.731,.571,.33]:null;o(C,y,k,1,k,-e.at(z).heading+(p===-1?Math.PI:0),M)}if(c<84)continue;let _=4.26+x*4+b*4.3+q*2.3;for(let z=0;z<_;z++){let S=c+i(),y=i(),k=f.height<.81,C=0,M,P,m,D;y<.575?(C=k&&i()<.562?2:ue(i()*4),M=(.494+i()*.93)*_e(.42,b),P=M*(k?1.94:1.329),m=.08+i()**2*2.67,D=-.036):y<.705&&x>.58?(C=4+ue(i()*2),M=.57+i()*.789,P=M,m=.21+M*.657+i()*2.85,D=-.051):y<.83?(C=6+ue(i()*5),M=(.43+i()**1.08*1.39)*(1-.368*d),P=M*(.817+i()*.417),m=.18+M*1.33+i()*4.41,D=-.126):(C=11+ue(i()*4),M=.056+i()**2.13*(.327+q*.66),i()<q*.148&&(M*=2.837),P=M*(.659+i()*.811),m=.107+1.53*M+i()**2*3.37,D=-.062-M*.153);let V=p*((s?et(S,Re(S,s),s)+.362:5.298)+m),T=de(e,S,V);T.y=t.ground(T.x,T.z)+D,(c<7300||e.lakeR(T.x,T.z)>1.024)&&o(C,T,M,k?1.108:.97,P)}}}return n}function Qr(e,t,a,r,u){let i=[],n=be(81427);for(let s=0;s<23;s++){let d,x,g,h;if(s<4)d=[Zr(n,s)],x=[r.leaf],g="地被芒草",h=1300;else if(s<6)d=[Xr(n)],x=[r.leaf],g="林下蕨叶",h=470;else if(s<11)d=Hr(n,!1),x=[r.bark,r.leaf],g="灌丛",h=330;else if(s<15)d=[Jr(n)],x=[r.rugged],g="碎岩",h=530;else if(s<18)d=[Yr(n,[.224,.284,.165][s-15])],x=[r.leaf],g="垂藤",h=66;else{let w=new we("枫叶与枯叶");Er(w,w,ne(),ne(1,0,0),0,1,[1,1,1],s<=20,n),d=[w.geo()],x=[r.litter],g="沟边落叶",h=2600}i.push(C1(a,g+" "+s,d,x,h,s<18))}let v=Array.from({length:e.length/16},(s,d)=>({s:d*16,p:Ct(e.at(d*16+8)),rows:null})),o={resident:0,last:0,visible:0,skipped:0},l=new Pt,c=new Set,f=ne(1e6,1e6,1e6);function p(s,d,x,g,h){if(f.distanceToSquared(d)>4){let q=f.distanceToSquared(d)>2304;f.copy(d);let _=[];for(let z of v)z.d=d.distanceTo(z.p),z.d>134&&(z.rows=null,c.delete(z)),z.d<88&&!z.rows&&_.push(z);_.sort((z,S)=>z.d-S.d);for(let z of _)if(q&&z.d>66||(z.rows=Or(e,t,u,z.s,z.s+16),c.add(z),!q&&z.d>53))break}o.resident=c.size;let w=h==="mirror"?.43:h==="shadow"?.71:[.53,.77,1][g],b=0;for(let q of c)if(!(q.d>62))for(let _ of q.rows){let z=_.p.distanceToSquared(d),S=_.k,y=(S<4?29:S<6?21:S<11?43:S<15?47:S<18?35:22)*w;z>y*y||S>=18&&h!=="main"||(l.center.copy(_.p),l.radius=_.rad+.43,x.intersectsSphere(l)&&(i[S].push(_)||o.skipped++,b++))}for(let q of i)q.flush();o.visible=b}return{update:p,stats:o}}function $r(e,t,a=!1,r=!1){let u=be(e),i=new we("对坡树冠"),n=a?9463084:t?5796659:3165494,v=t?10.71:14.88,o=Q(u()*me,u()*(t?1.77:.94)),l=f=>L(ne(0,v*f),o,f);i.tube(ne(0,-1.97),l(.945),.236,.052,5457976,4,!1,-1);let c=r?t?12:17:t?32:54;for(let f=0;f<c;f++){let p=(f+.362*u())/c,s=f*2.399+u()*.762,d=t?.216+p*.61:.167+p*.81,x=(t?1.64+1.85*K(p*2.86+.37):.33+2.912*(1-p)**.681)*(.714+.461*u()),g=t?(2.16+u()*1.37)*(1-.51*p):(.812*p-.542)*x+.664*u(),h=ze(n,.64+.416*u()+.322*p),w=(t?1.03:1-.526*p)*(r?1.23:1),b=l(d),q=L(b,Q(s,x,g)),_=L(b,Q(s+.271*(u()-.5),x*.501,g*.626+.23*(u()-.5))),z=L(_,Ue,w*(.53+.42*u())),S=L(b,Ue,.156*w),y=i.vert(z,ie(h,1.147),.5,.5,p),k=0,C=0;for(let M=0;M<(r?6:10);M++){let P=r?3:5,m=M<P?-1:1,D=M<=P?M/P:(2*P-M)/P,V=w*(t?1.18:.857)*(.66+.551*u())*K(D*3.1415)**.671,T=D<=.5?S.clone().lerp(_,D*2):_.clone().lerp(q,(D-.5)*2),j=L(T,Q(s+m*(1.48-.49*D),V,w*(u()*.72-.53)));M===0&&j.copy(b);let W=.49+.37*p,A=i.vert(j,ie(h,.81+.36*u()),.5+m*V*.44,D,W);if(M===0?C=A:i.q.push(k,y,A),k=A,!r&&M!==0&&M!==5&&M%2===0){let I=L(j,Q(s+m*1.07,w*(.271+.46*u()),w*(u()*.731-.159))),F=i.vert(I,h,.12,D,.83),O=i.vert(L(j,Ue,.285*w),ie(h,1.08),.92,D,.791);i.q.push(A,F,y,F,O,y)}}i.q.push(k,y,C)}return i.geo()}function Kr(e){let t=new we("远坡树影"),a=be(621+e),r=[2704180,5465402,8209195,8742701][e],u=e?6:7,i=e?10.8:15.41,n=ne(0,-1.1,0),v=ne(0,i*.68,0);t.tri(L(n,ne(.22)),v,L(n,ne(-.22)),4602673,-1);for(let o=0;o<u;o++){let l=(o+.5)/u,c=o*2.399+a()*.27,f=ne(0,i*(.139+l*.764)),p=e?2.1:2.46,s=e?3.28+.78*a():3.92-2.19*l,d=L(f,Q(c,.97,p+.39*a())),x=L(f,Q(c-.826,s*.89)),g=L(f,Q(c+.893,s*.869)),h=L(f,Q(c,s,.12)),w=ze(r,.729+.391*l+.18*a());t.tri(x,d,h,ie(w,.972),l),t.tri(h,d,g,w,l),t.tri(g,d,x,ie(w,.784),l)}return t.geo()}var{hypot:qi}=Math;async function el(e,t,a){let r=s1(48),u=s1(178),i=[],n=new Map,v=be(62892),o=be(32179021),l=new Uint32Array(4),c=e.bends.map(y=>[0,0,0,0]);function f(y,k){let C=ue(y.x/5),M=ue(y.z/5);for(let P=C-1;P<=C+1;P++)for(let m=M-1;m<=M+1;m++){let D=n.get(P*32768+m);if(D){for(let V of D)if((V.p.x-y.x)**2+(V.p.z-y.z)**2<((V.s+k)*1.68)**2)return!1}}return!0}function p(y,k,C,M,P,m,D,V=!1,T=-1){let j={p:y,s:k,k:C,a:M,y:P,c:m,id:D,near:V,phase:.84+.305*o()};if(l[C]++,i.push(j),T>=0){for(let A of e.bends)if(T>=A.start&&T<A.end){c[A.id-1][C]++;break}}let W=ue(y.x/5)*32768+ue(y.z/5);n.has(W)||n.set(W,[]),n.get(W).push(j)}function s(y,k){if(y.z>-.18||e.lakeR(y.x,y.z)<1.038)return!1;let C=e.sight(y.x,y.z);return!(C.t>-22&&C.t<78&&C.lateral<31+_e(0,C.t+16)*1.39||C.t>0&&C.t<275&&C.lateral<58+1.51*C.t&&o()<.72||C.t>0&&C.lateral<52+1.26*C.t&&y.y+k>C.ceiling-.18*C.t-4)}function d(y,k,C=0){let M=.51*K(k.x*.133-k.z*.089)+.48*ce(k.x*.038+k.z*.116),P=o(),m=Se(.95,_e(.025,y.cedar+.174*M+.081*C)),D=y.maple*(1-.38*M);return P<m?0:P<m+D?2:P<m+D+y.gold?3:1}function x(y,k,C,M,P=!1){let m=de(e,y,k),D=e.project(m.x,m.z,57);if(!D||le(D.d)<6.1||le(D.s-y)>.43||le(D.along)>1.2||!P&&!f(m,M*(y>3622&&y<3955?1.055:1))||(m.y=t.ground(m.x,m.z)-.18,!s(m,M*20)))return;let V=.73+v()*.457,T=v()*me,j=M*(.92+v()*.281),W=[V*(.91+v()*.18),V,V*(.88+v()*.16)],A=ue(v()*16);p(m,M,C,T,j,W,A,le(k)<9.65,y)}for(let[y,k,C,M]of[[3730,-7.86,0,.96],[3733,-9.6,1,1.08],[3740,-7.38,1,.932],[3747.4,-6.58,2,1.084],[3753.3,-8.56,0,1.278],[3755,-6.96,0,1.074],[3764.35,-7.337,1,.945],[3770.5,-7.27,2,1.09],[3780,-7.4,0,.981],[3782,-9.119,0,.835],[3789,-7.4,1,1.2],[3798,-6.53,2,1.136],[3804.26,-8.35,0,1.211],[3806.1,-9.103,0,1.09],[3813.68,-7.18,1,1.188],[3818.77,-6.557,2,1.086],[3828.65,-7.9,0,1.158],[3835.31,-6.95,1,1.104],[3843.377,-7.41,0,1.25],[3846,-9.121,0,1.134],[3745,7.98,0,.91],[3757,7.4,1,1.159],[3767.68,7.489,2,.848],[3779,7.36,1,.862],[3793,7.25,0,1.031],[3803.9,7.285,2,.98],[3815,7.99,0,1.29],[3819,7.79,1,.842],[3835.29,8.28,2,1.12],[3840,9.27,0,1.261],[3845,11.68,0,1.042]])x(y,k,C,M,!0);for(let y=0;y<1730;y++){y&255||await ae();let k=3622+v()*333,C=(v()>.527?-1:1)*(7.69+v()**2*34.13),M=v(),P=M<.41?0:M<.872?1:M<.944?3:2;k>3769&&k<3811&&C<-8&&v()<.712||x(k,C,P,.69+v()*.66)}let g=Ct(e.at(3791,15));for(let y=0;y<1650;y++){y&255||await ae();let k=L(g,Q(v()*me,24+v()*132)),C=e.project(k.x,k.z,23);if(C&&C.distance<18.2||!f(k,1.177)||(k.y=t.ground(k.x,k.z)-.21,le(k.y-g.y)>120))continue;let M=v(),P=.64+v()*.624,m=.718+v()*.378;p(k,P,M<.49?0:M<.898?1:M<.954?3:2,v()*me,P,[m*.997,m,m*.935],ue(v()*15),!1)}for(let y of[-1,1])for(let k=122+o()*12;k<7420;){(k|0)%96||await ae();let C=a.local(k),M=r1(k,y),P=ft(k,y);if((k<3655||k>3925)&&!(k>402&&k<505)&&o()<Se(1,C.density+.159-M*.61)){let m=(P?et(k,Re(k,P),P)+1.12:6.536)+o()*2.69,D=de(e,k,m*y),V=t.ground(D.x,D.z)-D.y;if(le(V)<8.7&&!(le(k-7400)<5&&y<0)){let T=d(C,D,P?.47:-M),j=(.77+.46*o())*C.height*(1-.25*M);x(k,y*m,T,j),T===0&&o()<C.cedar*.57&&x(k+1.75+o()*1.72,y*(m+2.03+1.87*o()),T,j*.89)}}k+=3.52+o()*4.51+2.95*(1-C.density)}for(let y of[-1,1])for(let k=116;k<7431;k+=1.61){if((k|0)%96||await ae(),k>3645&&k<3932)continue;let C=a.local(k),M=r1(k,y);for(let P=0;P<3;P++){let m=k+o()*3.87,D=y*(7.03+o()**1.31*32.36);if(m>407&&m<505&&le(D)<28||m>7162&&y<0&&o()<.71||o()>C.density*(1-M*.63)+.037)continue;let V=de(e,m,D),T=t.ground(V.x,V.z)-V.y;m>3769&&m<3811&&D<-8&&o()<.64||le(T)>le(D)*1.19||x(m,D,d(C,V,T/38),(.65+.6*o())*C.height*(1-.27*M))}}for(let[y,k,C,M]of[[-13,-23,1,.67],[-16,-48,3,.83],[-18,-95,0,.89],[-14,-113,2,.92],[9,-16,1,.73],[12,-52,2,.89],[15,-75,1,.78],[10,-110,3,.92],[31,-68,1,.63],[-41,-12,0,.91],[-41,-30,1,.92],[55,-13,0,.98],[54,-55,0,1.12],[-34,-69,0,1.1],[63,-87,1,1.11]]){let P=ne(y,t.ground(y,k)-.18,k);f(P,M)&&p(P,M,C,o()*me,M*1.14,[1,.97,.95],ue(o()*16),!0)}for(let{ix:y,iz:k,d:C}of t.tiles.values()){if((C<200||!(k&15))&&await ae(),C>840||C>337&&e.lakeR((y+.5)*96,(k+.5)*96)>2.13&&C>685)continue;let M=C<131?237:C<256?149:C<435?94:52;for(let P=0;P<M;P++){let m=(y+o())*96,D=(k+o())*96,V=C<136?e.project(m,D,74):null;if(V&&(V.distance<15||V.s<126&&V.distance<71||V.s>7394&&V.distance<48))continue;let T=t.ground(m,D),j=ne(m,T-.295,D);if(!s(j,23)||T<-2||T>1020)continue;let W=V?a.local(V.s):a.local(Se(7421,_e(160,8*T+141))),A=.294*K(.071*m+.028*D)+.358*ce(.088*D-.037*m)+.179*ce(.116*m+.174*D);if(o()>.392+.73*W.density+A||V&&V.distance<40&&o()<.54)continue;let I=V?r1(V.s,V.d<0?-1:1):0,F=(.68+o()*.716)*(1+ye(190,772,C)*.38)*(1-.233*I);if(!f(j,F))continue;let O=d(W,j),J=.64+.531*o();p(j,F,O,o()*me,F*(.903+.294*o()),[J*(.93+.16*o()),J,J*(.85+.21*o())],ue(o()*16),!1,V?.s)}}let h=Ct(e.at(3775.2,-3.04)),w=be(72531);for(let y=0;y<8350;y++){y&255||await ae();let k=25+w()**1.36*429,C=y<3500?1.459+(w()-.5)*2.48:y<6500?3.08+(w()-.5)*1.39:w()*me,M=L(h,Q(C,k)),P=e.project(M.x,M.z,29);if(P&&P.distance<15||(M.y=t.ground(M.x,M.z)-.41,M.y<121||M.y>909||M.y-h.y>k*.94))continue;let m=(.639+w()*.571)*(.81+.43*w());if(!f(M,m))continue;let D=.69+w()*.569,V=w()<.51?0:w()<.078?3:w()<.083?2:1;p(M,m,V,me*w(),m*(.89+w()*.27),[D*(.86+w()*.304),D,D*(.824+w()*.29)],ue(16*w()),!1)}for(let[y,k,C,M]of[[7426,9.4,0,1.14],[7433,10.7,2,1],[7435,18,1,.82],[7440,12.87,0,1.17],[7443,17.6,1,1.12],[7447,15.8,0,.8],[7450,22.1,0,.93],[7454,18.45,3,.865],[7457,25.3,1,.91],[7460,16.19,2,.94],[7462,23.8,0,1.18],[7465,29.6,0,.9],[7470,27.9,1,1.03],[7477,24.4,0,.9],[7481.3,15.63,2,.91],[7485,19.6,1,1.03],[7489,22.1,0,.85],[7492,15.37,0,1.112],[7506,16.68,3,.753],[7511,19.42,1,.931],[7528,17.5,2,.79],[7534,15.05,0,.982],[7536,20.9,1,.698],[7549,19.13,3,.881],[7551,15.03,0,1.147]])x(y,-k,C,M);for(let y=0;y<9900;y++){y&255||await ae();let k=-1671+o()*1473,C=-17-650*o(),M=1.039+.647*o(),P=t.ground(k,C),m=ne(k,P-.413,C),D=e.sight(k,C);if(D.t<126||D.ceiling<P+43||e.project(k,C,55)?.distance<49||!f(m,M)||.284*K(k*.057+C*.119)+.16*ce(k*.031+C*.018)-.16*K(k*.021-C*.052)<o()-.797)continue;let V=o()>.41?0:o()>.91?3:1,T=.682+.398*o();p(m,M,V,o()*me,M*(.82+.28*o()),[T*.949,T,T*.863],ue(o()*16))}let b=be(2476480);for(let y=0;y<2482;y++){y&255||await ae();let k=me*b(),C=1.022+b()**1.57*.539,M=e.lakePoint(ce(k)*C,K(k)*C),P=ne(M.x,t.ground(M.x,M.z)-.15,M.z);if(P.y<e.lake.y-.05||!s(P,21)||e.project(P.x,P.z,43)?.distance<41)continue;let m=b()<.486?0:b()<.186?2:b()<.26?3:1,D=(.58+.784*b())*(.84+.284*C),V=.718+.397*b();f(P,D)&&p(P,D,m,b()*me,D*(.82+.334*b()),[V*.974,V,V*.93],ue(b()*16))}let q=de(e,e.length,0),_=e.at(e.length).heading;for(let y=0;y<171;y++){let k=8.51+b()**1.346*42,C=b()*51-24.6,M=ne(q.x+k*K(_)+C*ce(_),0,q.z-k*ce(_)+C*K(_));if(M.y=t.ground(M.x,M.z)-.217,M.y<e.lake.y+.8||!s(M,19))continue;let P=.621+.564*b(),m=.807+.291*b();if(!f(M,P))continue;let D=b()<.39?0:b()<.33?2:b()<.45?3:1;p(M,P,D,b()*me,P*(.821+.218*b()),[m,m,m*.933],ue(b()*16))}let z=Ct(e.at(3775.2,-3.04)),S=0;for(let y of i){S++&1023||await ae();let k=y.p.z-z.z,C=y.p.x-z.x;if(k>11&&k<147&&C>0){let V=Math.hypot(C,k),T=ye(.146,.602,C/V)*ye(.99,.823,C/V)*ye(14,32,k)*ye(146,88,k);y.y=(y.y||y.s)*(1-.578*T),y.s*=1-.344*T}if(k<1.8||k>68)continue;if(k<6.3&&le(C)>4.791){if(Math.abs(C+5.819)<.032&&y.k===0){let V=de(e,3781.42,-9.857);y.p.copy(V),y.p.y=t.ground(V.x,V.z)-.123,y.s*=.94,y.y*=1.09}continue}let M=ye(2.25+k*.373,5.61+k*.532,le(C-k*.077+.768*K(k*.28))),P=ye(1.8,4.7,k)*ye(68,32,k)*(1-M),m=ye(73,29,k)*ye(3,8,k)*ye(6.91+k*.36,2.7+k*.29,le(C-k*.382)),D=1-.742*_e(P,m*.73);y.y=(y.y||y.s)*D,y.s*=.32+.68*D}for(let y of i){S++&1023||await ae(),y.xf=ce(y.a)*y.s,y.zf=K(y.a)*y.s,y.h=y.y||y.s,y.mid=y.p.y+y.h*[8.2,7.3,5.57,7.3][y.k],y.bound=y.h*[9.68,8.77,7.16,8.77][y.k]+.7,r.insert(y);let k=y.p.z>-917&&y.p.x>-1780&&y.p.x<853&&(y.p.x<-173||y.id%3!==0);(k||y.id<5&&y.h>.837)&&(y.reach=k?.917+.232*y.phase:.243+.042*y.id+.022*y.h,u.insert(y))}return r.finalize(10,30),u.finalize(11,34),{grid:r,distant:u,count:i.length,tally:c,trees:[...l]}}async function tl(e,t,a,r,u,i){let n=new at;n.name="山道针阔混交林",a.add(n);let{grid:v,distant:o,count:l,tally:c,trees:f}={grid:s1(48),distant:s1(178),count:0,tally:[],trees:[]},p={count:l,trees:f,tally:c,selected:[],dropped:0,changes:0},s=[],d=[],x=[[0,12,21,43,73,178],[5.4,15.2,28,52,108,252],[10.5,21.6,39.3,67,121,414]];for(let P=0;P<6;P++)for(let m=0;m<4;m++)for(let D=0;D<(P<3?2:1);D++){await ae();let V=P*8+m*2+D,T=172+7123*m+1187*D,j=P<4?Lr(m,T,P):[$r(1623+m*821,m!==0,m>=2,P===5)],W=P<4?[r.woodBark,P>2?r.woodBranch:r.woodLeaf]:[r.woodFar];s[V]=C1(n,"林木 "+P+" / "+m+" · "+D,j,W,[40,92,180,420,1400,3550][P],P<5,!0),d.push(...s[V].meshes)}for(let P=0;P<4;P++){let m=48+P*2;s[m]=C1(n,"林木 6 / "+P,[Kr(P)],[r.woodFar],17800,!1,!0),d.push(...s[m].meshes)}let g=Qr(e,t,n,r,u);p.floor=g.stats;let h=new Ge,w=new Dt,b=new Pt,q=ne(1/0,1/0,1/0),_=new kt,z=-1,S=0,y=0;function k(P,m,D,V="main",T=!1){let j=V==="main",W=V==="mirror",A=V==="surface",I=V==="shadow";if(!T&&j&&z===D&&m.distanceToSquared(q)<.145&&le(_.dot(P.quaternion))>.999938&&S===P.aspect&&le(y-P.fov)<.56)return;z=j?D:-1,j&&(q.copy(m),_.copy(P.quaternion),S=P.aspect,y=P.fov);let F=x[D],O=[0,0,0,0,0,0,0],J=W?119:A?372:I?102:F[5]*1.192,$=J*J,N=w.setFromProjectionMatrix(h.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse).multiply(a.matrixWorld));for(let B of N.planes)B.constant+=j?1.28:.35;let R=(B,G,U,E)=>{let Z=G*8+B.k*2+(G<3?B.id%2:0);s[Z].push(B,U,E)?O[G]++:p.dropped++};if(v.select(m,N,J,B=>{let G=B.p.distanceToSquared(m);if(G>$||(b.center.set(B.p.x,B.mid,B.p.z),b.radius=B.bound,!w.intersectsSphere(b)))return;let U=cr(G);if(!j){let X=A?5:W?U<19?3:U<58?4:5:U<18&&D>0?1:U<34?2:U<55?3:4;R(B,X,0,1e4);return}let E=B.phase*(B.near?p.nearFactor:p.farFactor)*(B.near?1.38:B.h<.8?.855:1),Z=U/E;for(let X=0;X<6;X++){if(!F[X])continue;let ee=X?F[X-1]:0,he=F[X];if(Z<ee*.905-.86)break;Z>he*1.095+.86||R(B,X,ee*E,he*E)}}),j&&m.y>538){let B=ye(538,838,m.y)*[1380,1750,2100][D];B>F[5]*.63&&o.select(m,N,B*1.21,G=>{let U=G.reach*B,E=F[5]*(G.phase*(G.near?p.nearFactor:p.farFactor))*(G.near?1.38:G.h<.8?.855:1);if(U<=E*1.12)return;let Z=G.p.distanceToSquared(m);Z>1.21*U*U||Z<.82*E*E||(b.center.set(G.p.x,G.mid,G.p.z),b.radius=G.bound,w.intersectsSphere(b)&&R(G,6,E,U))})}for(let B of s)B?.flush();A||g.update(P,m,N,D,V),j&&(p.selected=O,p.changes++)}let C=P=>k(P,P.position.clone().applyMatrix4(i.passInv.value),0,"mirror",!0);function M(P){for(let{x:m,y:D,z:V,h:T,s:j,tall:W,seed:A}of P){let I=W?0:A>.841?3:1,F=Se(1.49,_e(.39,T/(W?15.9:13.3))),O=F*j*1.27,J=A*me,$=.86+.247*A,N=ne(m,D-.113,V);v.insert({p:N,k:I,s:O,h:F,id:ue(A*16),xf:ce(J)*O,zf:K(J)*O,c:[$*.97,$,$*.961],phase:.855+.295*A,mid:N.y+F*(W?8.2:7.3),bound:F*9.68+.7})}return v.finalize(10,30),p.west=P.length,P.length}return{update:k,rear:C,pools:d,count:l,grove:n,stats:p,grid:v,registerGrove:M,install(P){for(let m of v.cells.values())for(let D of m.list)P.grid.insert(D);v=this.grid=P.grid,o=P.distant,v.finalize(10,30),this.count=p.count=P.count,p.trees=P.trees,p.tally=P.tally,z=-1}}}var ol=`
uniform sampler2D frameColor,depthBuffer,shade;
uniform mat4 world,inverseP,farPV;
uniform vec3 eye,sunDir;
uniform vec2 pixel,planes;
uniform float afternoon,night;
varying vec2 uv0;
float sat(float f){return clamp(f,0.,1.);}
float eyeZ(float d){return planes.x*planes.y/(planes.y-(planes.y-planes.x)*d);}
float horizon(float a,float b,float z,float rad){
 float u=clamp(z-a,-rad*2.,rad*2.),v=clamp(z-b,-rad*2.,rad*2.);
 float h=max(0.,u+v-.004*rad);
 float w=max(0.,u)*exp(-abs(u)/rad)+max(0.,v)*exp(-abs(v)/rad);
 return (h/(rad+h))*min(1.,1.85*w/rad);
}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
 vec2 q=uv0;float dep=texture2D(depthBuffer,q).x;
 float z=eyeZ(dep);
 vec3 color=texture2D(frameColor,q).rgb;
 vec4 view=inverseP*vec4(q*2.-1.,1.,1.);
 vec3 ray=normalize(mat3(world)*view.xyz);
 float lit=max(0.,dot(sunDir,ray));
 float jitter=hash(gl_FragCoord.xy);
 float dim=0.;
 if(z<82.){
    for(int i=0;i<5;i++){
       float f=float(i)*1.6+.37*jitter;
       float a=f*2.39996+.71*jitter;
       float rad=.034+.0073*f*f;
       vec2 d=vec2(cos(a)*pixel.x,sin(a)*pixel.y)*clamp((rad*.52)/(z*pixel.y),.95,46.);
       float p=eyeZ(texture2D(depthBuffer,q+d).r);
       float b=eyeZ(texture2D(depthBuffer,q-d).r);
       dim+=horizon(p,b,z,rad);
    }
 }
 color*=1.-.49*dim*.2;
 float end=min(84.,z*length(view.xyz)/(-view.z));
 vec4 a=farPV*vec4(eye,1.);
 vec3 unit=mat3(farPV)*ray;
 float glow=0.;
 for(int i=0;i<10;i++){
    float t=(float(i)+jitter)/10.,s=t*t*end;
    vec3 coord=(a.xyz+unit*s)*.5+.5;
    float u=step(coord.z,texture2D(shade,coord.xy).x);
    glow+=u*step(max(abs(coord.x-.5),abs(coord.y-.5)),.499)*t*exp(-s*.018);
 }
 glow*=end*.00124;
 vec3 halo=vec3(.995,.62,.322)*(.05+.95*afternoon)*(1.-night);
 float shafts=glow*(.231+.953*pow(lit,3.)+.817*pow(lit,18.));
 shafts=.233*(1.-exp(-shafts/.233));
 color+=halo*shafts;
 color+=halo*((.018*pow(lit,16.)+.082*pow(lit,294.))*(.63+.37*smoothstep(4.,23.,z)));
 float L=dot(color,vec3(.2126,.7152,.0722));
 color=mix(vec3(L),color,1.078);
 color=clamp((color-.259)*mix(1.049,1.002,night)+.259,0.,1.);
 color+=vec3(.004,.009,.018)*(1.-smoothstep(.05,.238,L))*(.8+.4*afternoon);
 vec2 vign=(q-.5)*1.32;
 color*=1.-.138*pow(dot(vign,vign),1.62);
 color+=(jitter-.5)*.005;
 gl_FragColor=vec4(color,1.);
}`;function l1(e,t=0){let a=new G1(e,e,{format:F1,samples:t,depthBuffer:!0,stencilBuffer:!1,depthTexture:new Z1(e,e,U1)});return a.depthTexture.minFilter=a.depthTexture.magFilter=B1,a}function al(e){let t=l1(1,4),a=new L1,r=new Y1(-1,1,1,-1,0,1),u={eye:{value:ne()},world:{value:new Ge},inverseP:{value:new Ge},planes:{value:new u1},pixel:{value:new u1},depthBuffer:{value:null},frameColor:{value:null},shade:e.shade,sunDir:e.sunDir,farPV:e.farPV,afternoon:e.afternoon,night:e.night},i=new Xt(new X1(2,2),new ht({depthTest:!1,depthWrite:!1,uniforms:u,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ol}));i.frustumCulled=!1,a.add(i);let n=function(v,o,l,c,f){let p=v.getRenderTarget(),s=v.domElement.width,d=v.domElement.height,x=c>0&&p===null;x&&((t.width!==s||t.height!==d)&&t.setSize(s,d),v.setRenderTarget(t)),v.render(o,l),f.triangles=v.info.render.triangles,f.calls=v.info.render.calls,x&&(u.eye.value.copy(l.position),u.world.value.copy(l.matrixWorld),u.inverseP.value.copy(l.projectionMatrixInverse),u.pixel.value.set(1/s,1/d),u.planes.value.set(l.near,l.far),u.depthBuffer.value=t.depthTexture,u.frameColor.value=t.texture,v.setRenderTarget(p),v.render(a,r))};return n.dispose=()=>{i.material.dispose(),t.dispose(),i.geometry.dispose()},n}async function rl(e,t,a=A1(),r={}){let u=performance.now(),i={},n={build:i,triangles:0,calls:0,casts:0,depth:0},v=Y=>i[Y]=Math.round(performance.now()-u),o=Ua(e,t),l=Xa(e,o),c=Cr(t,o),f=[],p=a.corridor.deck;o.passHub.value.set(p.x,p.y,p.z,p.heading);let s=new e.Scene,d=new e.Group;s.add(d),d.name="秋名山 · V3";let x=Fa(e,o,s),g=r.host?d:s,h=er(a),w={ground:a.terrain,tiles:new Map},b={update(){}},q=await tl(a,w,d,c,h,o),_=new e.Group,z=null,S=new e.InstancedMesh(jo(be(94612),0),c.leaf,1);S.name="稻穗",S.visible=!1,d.add(S),v("verge"),x1(),await ae();async function y(Y){if(b.mounted)return;u=performance.now();let re=new e.Group,H=[],pe=await tr(e,a,re,c,H,r);v("terrain"),await ae();let Ve=await Wr(a,re,c,H,pe,t,h);v("road"),await ae();let Ce=await el(a,pe,h);v("forest"),await ae();let ge=Ja(e,a,re,l);Ya(e,a,re,{...l,asphalt:c.asphalt},H,r),await ae();let Ne=await nr(e,a,re,l,H,pe,r);await ae(),n.rock=await ur(a,pe,re,c,H),await ae(),n.plots=dr(a,pe,re,c,H),v("sites"),x1(),await ae();let Be=[];re.traverse(Ae=>{Ae.geometry&&Be.push(Ae.geometry)});for(let Ae of Be)v1(Ae),await ae();Be.length=0,Y&&await Y(H,pe,Ce),Object.assign(w,pe),q.install(Ce),b=Ve,b.mounted=!0,_=ge,z=Ne,f.push(...H),d.add(...re.children.slice()),d.updateWorldMatrix(!0,!0),P=!0}let k=new e.DirectionalLight(16773065,1.36),C=new e.HemisphereLight(14479871,5794119,1.16);s.add(k,C);let M=-1,P=!0,m=0,D=!1,V=2,T=new e.Vector3;function j(Y,re){if(o.uTime.value=re,M===Y)return;M=Y,P=!0,o.afternoon.value=+(Y===1),o.night.value=+(Y===2);let H=o.sunDir.value;Y===0?H.set(.424,.837,.452):Y===1?H.set(-.116,.267,.957):H.set(-.495,.347,.869),H.normalize(),r.host&&H.transformDirection(d.matrixWorld),k.position.copy(H),k.intensity=[1.36,1.09,.13][Y],C.intensity=[1.47,1.01,.339][Y]}function W(){d.updateWorldMatrix(!0,!1),o.passInv.value.copy(d.matrixWorld).invert();let Y=M;M=-1,j(Y,o.uTime.value)}j(0,0);let A=l1(3072),I=l1(1536),F=l1(768),O=new e.OrthographicCamera(-61,61,61,-61,.1,268),J=new e.OrthographicCamera(-18,18,18,-18,.1,147),$=new e.OrthographicCamera(-7.5,7.5,7.5,-7.5,.1,47),N=new e.MeshDepthMaterial({side:e.DoubleSide,colorWrite:!1}),R=al(o),B=new e.PerspectiveCamera,G=new e.WebGLRenderTarget(613,318,{depthBuffer:!0,stencilBuffer:!1}),U=new e.Vector3,E=new e.Vector3,Z=new e.Vector3,X=new e.Vector3,ee=new e.Vector3(1/0,1/0,1/0),he=ee.clone(),ve=(Y,re)=>Math.hypot(Y.x-re.x,Y.y-re.y,Y.z-re.z);function oe(Y){if(Y===V)return;V=Y,P=!0;let re=[1536,2048,3072][V],H=[768,1152,1536][V];A.setSize(re,re),I.setSize(H,H),o.hiDetail.value=+(V>0),o.shadowStep.value=o.shadowTexel.value=1/re,o.closeStep.value=1/H}function se(Y,re=!1){if(o.focal.value.copy(Y),M===1){let H=te(754,921,Y.y);T.set(-.116+.083*H,.267-.248*H,.957+.043*H).normalize(),r.host&&T.transformDirection(d.matrixWorld),T.distanceToSquared(o.sunDir.value)>8e-6&&(o.sunDir.value.copy(T),k.position.copy(T))}for(let H of f){let pe=ve(Y,H.p)-H.radius;if(H.dist=pe,H.tile){let Ve=pe>(V===0?196:V===1?286:374);if(H.group.visible=pe<(Y.y>847?3950:Y.y>372?1770:662),H.far!==Ve){H.far=Ve;for(let Ce of H.group.children)Ce.name!=="Asphalt"&&(Ce===H.tile.fine?Ce.visible=!Ve&&H.tile.near:Ce===H.tile.coarse?Ce.visible=!Ve&&!H.tile.near:Ce.visible=!Ve)}}else{let Ve=H.kind==="land"?Y.y>575?17340:6490:H.kind==="bank"?586:H.kind==="sign"?216:H.kind==="herb"?[49,75,98][V]:532;if(H.group.visible=pe<=Ve,H.reduced&&H.group.visible){let Ce=[208,318,448][V]+(H.group.geometry===H.full?44:0);H.group.geometry=pe>Ce?H.reduced:H.full}}}b.update(Y,re,V),_.visible=!!b.mounted&&ve(Y,a.lake)<1720}function Me(Y,re,H,pe,Ve,Ce,ge,Ne=!1){let Be=[],Ae=[];if(pe.position.copy(re).addScaledVector(o.sunDir.value,ge),pe.lookAt(re),pe.updateMatrixWorld(),Ce.value.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),Ne||q.update(pe,H,V,"shadow"),!r.host)for(let fe of s.children)fe.visible&&!!fe.userData.mobileCaster!==Ne&&(fe.visible=!1,Ae.push(fe));if(!Ne)for(let fe of d.children)fe.visible&&fe.userData.noReflection&&fe.isGroup&&(fe.visible=!1,Ae.push(fe));g.traverseVisible(fe=>{if(fe.isMesh){if(!fe.castShadow){fe.visible=!1,Ae.push(fe);return}Be.push([fe,fe.material]),fe.material=fe.customDepthMaterial||N}}),Y.setRenderTarget(Ve),Y.render(g,pe);for(let fe of Ae)fe.visible=!0;for(let[fe,Qo]of Be)fe.material=Qo;Ne?n.actor=Y.info.render.triangles:(n.casts++,n.depth+=Y.info.render.triangles)}let We=new e.Plane,Fe=new e.Vector4,Je=new e.Vector4;function Oe(Y,re){let H=tt,pe=Z.set(0,1,0),Ve=re.position;B.position.copy(Ve).addScaledVector(pe,-2*pe.dot(X.subVectors(Ve,H)));let Ce=re.getWorldDirection(U).reflect(pe);B.up.set(0,1,0).applyQuaternion(re.quaternion).reflect(pe),B.lookAt(U.add(B.position)),B.aspect=re.aspect,B.fov=re.fov+3,B.near=.15,B.far=4892,B.updateProjectionMatrix(),B.updateMatrixWorld(),We.set(pe,-H.y+.028).applyMatrix4(B.matrixWorldInverse),Fe.set(We.normal.x,We.normal.y,We.normal.z,We.constant);let ge=B.projectionMatrix.elements;Je.set((Math.sign(Fe.x)+ge[8])/ge[0],(Math.sign(Fe.y)+ge[9])/ge[5],-1,(1+ge[10])/ge[14]),Fe.multiplyScalar(2/Fe.dot(Je)),ge[2]=Fe.x,ge[6]=Fe.y,ge[10]=Fe.z+1,ge[14]=Fe.w,B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),o.lakePV.value.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse);let Ne=[],Be=fe=>{fe.visible&&(Ne.push(fe),fe.visible=!1)};Be(_);for(let fe of f)fe.kind!=="land"&&Be(fe.group);g.traverseVisible(fe=>{fe.userData.noReflection&&Be(fe)}),q.update(B,Xe,V,"surface",!0);let Ae=x.clone();d.add(Ae);try{Y.setRenderTarget(G),Y.render(g,B)}finally{Ae.removeFromParent()}for(let fe of Ne)fe.visible=!0;o.lakeMirror.value=G.texture,o.lakeWet.value=1}let Xe=new e.Vector3,tt=new e.Vector3;function ot(Y,re,H,pe=!1){let Ve=Y.getRenderTarget(),Ce=Y.autoClear;re.updateMatrixWorld();let ge=re.position,Ne=r.host?Xe.copy(ge).applyMatrix4(o.passInv.value):ge;se(Ne,pe),m++,n.depth=n.casts=n.actor=0;try{Y.autoClear=!0;let Be=P||pe;(Be||M!==2&&ee.distanceToSquared(ge)>(V===0?225:144))&&(Me(Y,ge,Ne,O,A,o.localPV,134),o.localShadow.value=A.depthTexture,ee.copy(ge)),V>0&&M!==2&&(Be||he.distanceToSquared(ge)>38&&!n.casts)&&(Me(Y,ge,Ne,J,I,o.nearPV,73),o.contact.value=I.depthTexture,he.copy(ge)),o.actorLit.value=+(!!r.dynamic&&o.night.value<.9&&ve(ge,o.carSpot.value)<40),o.actorLit.value&&(Me(Y,E.copy(o.carSpot.value),Ne,$,F,o.actorPV,22,!0),o.actorMap.value=F.depthTexture);let Ae=tt.copy(a.lake).applyMatrix4(d.matrixWorld),fe=_.visible&&ge.y>Ae.y&&ve(ge,Ae)<629&&re.getWorldDirection(U).dot(E.subVectors(Ae,ge).normalize())>-.32;fe&&(!o.lakeWet.value||Be||m%(V===2?6:10)===0)&&Oe(Y,re),fe||(o.lakeWet.value=0),o.streetWet.value=0,q.update(re,Ne,V,"main",pe),P=!1}finally{Y.setRenderTarget(Ve),Y.autoClear=Ce}}function zt(Y,re,H,pe=!1){ot(Y,re,H,pe),R(Y,s,re,V,n)}function Lt(){if(D)return;D=!0,R.dispose();let Y=new Set([A,I,F,G,N]);for(let H of Object.values(o))H.value?.isTexture&&Y.add(H.value);let re=H=>{if(H.geometry&&Y.add(H.geometry),H.isInstancedMesh&&Y.add(H),H.material)for(let pe of Array.isArray(H.material)?H.material:[H.material])pe.map&&Y.add(pe.map),Y.add(pe);H.customDepthMaterial&&Y.add(H.customDepthMaterial)};for(let H of f)H.reduced&&(Y.add(H.reduced),Y.add(H.full));d.traverse(re),re(x),r.host||s.traverse(re);for(let H of Y)H.dispose();d.removeFromParent(),x.removeFromParent()}return{group:d,route:a,U:o,mats:l,chunks:f,scene:s,extend:y,wood:q,terrain:w,sky:x,get lake(){return _},get signs(){return z},treeCount:q.count,align:W,time:j,prepare:ot,draw:zt,update:se,dispose:Lt,quality:oe,stats:n,art:c,data:h,road:b}}var gt={version:3,seam:"D12-West-01",x:-1280,y:18,z:438,yaw:Math.PI/2,length:7552};async function ll(e=Ko){let t={};return await Promise.all(Object.entries(e).map(async([a,r])=>{t[a]=await Q1(r)})),t}async function il(e,t=A1(),a){if(!a?.clean_asphalt_diff)throw Error("Use V3 loadMountainMaps or loadMountain");let r=await rl(e,a,t,{host:!0,connected:!0}),{group:u,time:i,align:n,dispose:v,quality:o,treeCount:l,sky:c,U:f,terrain:p,wood:s,stats:d}=r,x=new e.PerspectiveCamera,g=new e.Vector3;o(1);function h(w,b,q,_=!1){b.updateWorldMatrix(!0,!1),x.copy(b,!1),x.parent=null,b.matrixWorld.decompose(x.position,x.quaternion,x.scale),x.matrixAutoUpdate=!0,x.matrixWorldAutoUpdate=!0,x.updateMatrixWorld(!0),r.prepare(w,x,q,_)}return{route:t,group:u,update:(w,b)=>r.update(g.copy(w),b),prepare:h,time:i,align:n,dispose:v,quality:o,extend:r.extend,art:r.art,get treeCount(){return s.count},sky:c,uniforms:f,terrain:p,stats:d,wood:s,contact:_a(t,!0)}}async function nl(e,t=A1()){return il(e,t,await ll())}async function Uo(e,t,{quality:a=1,sky:r=!1,route:u}={}){let i=await nl(e,u),n=oa(e,i,gt,gt.yaw);t.add(i.group),r&&t.add(i.sky),i.quality(a);let v=(o,l)=>n.toLocal({x:o,z:l});return{...n,pass:i,sample:n.worldAt,project(o,l){return n.surface({x:o,z:l})},terrainHeight(o,l){let c=v(o,l);return i.terrain.ground(c.x,c.z)+gt.y},blocked(o,l,c=.34){let f=v(o,l);return i.contact.blocked(f.x,f.z,c)},vehicleContact(o,l,c){let f=v(o,l);return i.contact.testVehicle({x:f.x,z:f.z,yaw:c-gt.yaw})}}}async function Fo(e){let{wood:t,terrain:a}=e;if(!a?.tiles||!t?.grid?.select)return;let r=512,u=800,i=new Float32Array(r*u).fill(-2e4),{min:n,max:v,abs:o}=Math,l=0;for(let q of a.tiles.values()){l++&127||await ae();let{n:_,ix:z,iz:S,values:y}=q;if(!y||_<16||_%16)continue;let k=z*16+256,C=S*16+u;if(k<0||k+16>r||C<0||C+16>u)continue;let M=_/16;for(let P=0;P<16;P++)for(let m=0;m<16;m++){let D=1e5;for(let V=P*M;V<=(P+1)*M;V++)for(let T=m*M;T<=(m+1)*M;T++)D=n(D,y[V*(_+1)+T]);i[(P+C)*r+m+k]=D-3.5}}async function c(q){let _=new Float32Array(r*u).fill(-2e4);for(let z=r+1;z<r*(u-1)-1;z++)z&32767||await ae(),!(q[z]<=-18e3)&&(_[z]=n(q[z-1],q[z],q[z+1],q[z-1-r],q[z-r],q[z+1-r],q[z-1+r],q[z+r],q[z+1+r]));return _}let f=await c(i),p=await c(f),s,d,x;function g(q){let _=q.p.x-s,z=q.p.z-x,S=_*_+z*z;if(S<5625||S>500*500)return!1;let y=q.bound+1.45,k=q.mid+y-d;for(let C=1;C<4;C++){let M=.2*C,P=M*y;if(P>11.95)break;let m=Math.floor((s+M*_)/6)+256,D=Math.floor((x+M*z)/6)+u;if(m<=0||m>=r-1||D<=0||D>=u-1)continue;if((P>5.95?p:f)[D*r+m]>d+M*k)return!0}return!1}let h={blocked:0,total:0,screen:!1},w=t.grid.select;t.grid.select=function(q,_,z,S){return q.z>-45||z<160||z>550?w.call(this,q,_,z,S):(s=q.x,d=q.y,x=q.z,h.blocked=0,h.total=0,w.call(this,q,_,z,y=>{if(h.total++,g(y)){h.blocked++;return}S(y)}))};function b(q){let _=lt.x-q.x;if(_<520||q.y>lt.y+920)return h.screen=!1;let z=lt.z-q.z,S=q.y-lt.y;for(let y of[17,33,58,90,132]){let k=y/_,C=Math.floor((z+n(0,-2750-z)*k)/6)+255,M=Math.ceil((z+v(0,3e3-z)*k)/6)+257,P=Math.floor((y-_)/6)+u;if(C<0||M>=r||P<=0||P>=u-1)continue;let m=!0,D=S+v(0,530-S)*k;for(let V=C;V<=M;V++)if(f[P*r+V]<=D){m=!1;break}if(m)return h.screen=!0}return h.screen=!1}return{masksTown:b,data:h}}function Go(e,t){let a=0;for(let r of new Set(Object.values(e))){let u=r.fragmentShader;if(!u?.includes("float shadePCF("))continue;let i=u.replace("float m=shadePCF(shade,u,shadowStep,1.03);","float m;").replace(`float local=shadePCF(contact,q,closeStep,1.19);
    m=mix(local,m,smoothstep(.416,.49,nearEdge));
 }`,`m=shadePCF(contact,q,closeStep,1.19);
    if(nearEdge>.416)m=mix(m,shadePCF(shade,u,shadowStep,1.03),smoothstep(.416,.49,nearEdge));
 }else m=shadePCF(shade,u,shadowStep,1.03);`);if(i.includes("if(nearEdge>.416)")){if(r===e.terrain&&i.includes("a=mix(a,montane,forest*.932);")&&(i=i.replace("float peaks=.49*fbm",`if(forest>0.){
 float peaks=.49*fbm`).replace("a=mix(a,montane,forest*.932);",`a=mix(a,montane,forest*.932);
 }`)),i.includes("haze*=1.-.819*valley;")&&(i=i.replace("haze*=1.-.819*valley;",`haze*=1.-.819*valley;
 float linkMist=smoothstep(560.,885.,cameraPosition.y)*smoothstep(1540.,3060.,d)
      *smoothstep(-2350.,-1280.,wp.x)*(1.-smoothstep(-1200.,-215.,wp.z));`).replace("return mix(c,sky,clamp(haze,0.,.92));",`
 if(linkMist<=0.)return mix(c,sky,clamp(haze,0.,.92));
 float low=1.-smoothstep(50.,304.,wp.y);
 vec3 air=mix(vec3(.517,.667,.786),vec3(.54,.503,.613),afternoon);
 vec3 floorLight=mix(vec3(.174,.319,.201),vec3(.282,.292,.168),afternoon);
 vec3 earth=mix(c,floorLight,.46+.17*low);
 vec3 joined=mix(earth,air,.475-.153*low);
 return mix(mix(c,sky,clamp(haze,0.,.92)),joined,linkMist);`)),r===e.woodLeaf){let n="float key=occ(n),back=sat(dot(normalize(wp-cameraPosition),sunDir));",v="float seed=nse(wp.xz*64.";i.includes(n)&&i.includes(v)&&(i=i.replace(n,"").replace(v,n+`
 `+v))}if(r.defines?.TREE_BAND){let n="if(lodBand.x<.01)transfer.x=1.;";r.vertexShader=r.vertexShader.replace(n,n+`
 if(transfer.x<=transfer.y){gl_Position=vec4(2.,2.,2.,1.);return;}`)}r.fragmentShader=i,a++}}for(let r of t.pools){let u=/^林木 (\d)/.exec(r.name);u&&!r.material.transparent&&r.material.depthWrite&&(r.renderOrder=10+Number(u[1]))}return a}function Io(e,t,a){let r=t.pass.wood,u=e.world,i=t.pass.group,n=[];for(let c of["woodLeaf","woodBranch","woodFar","woodBark"]){let f=a[c];if(!f)continue;let p=f.fragmentShader,s=p.match(/float mask=fract\(52\.982[^;]*;\s*if\(mask>=transfer\.x\|\|mask<transfer\.y\)discard;/);!s||!p.includes("void main(){")||(f.fragmentShader=p.replace(s[0],"").replace("void main(){","void main(){\\n"+s[0]+"\\n").replaceAll("\\n",`
`))}let v=c=>{c?.visible&&(n.push(c),c.visible=!1)},o=()=>{for(let c of n)c.visible=!0;n.length=0};u.userData.beforeReflection=(c,f)=>{if(c){for(let p of e.plan.street.cast?.children||[])p.userData.silhouette&&v(p);if(f.position.x>-421&&v(e.lake?.root),f.position.x>-79&&v(e.homes?.root),f.position.x>71)v(i);else if(f.position.x>-600)for(let p of i.children)p!==r.grove&&!p.isLight&&v(p);return o}};let l=r.stats;return l.nearFactor=l.farFactor=1,(c,f)=>{l.nearFactor=e.speedMode.enabled?.914:1,l.farFactor=e.speedMode.enabled?f===2?.823:.924:1}}var{abs:Lo,min:sl,max:cl,sin:fl,cos:pl,round:Eo}=Math,dl=e=>sl(1,cl(0,e));function Zo(e){let t={...e.art};e.group.traverse(a=>{if(!a.isMesh)return;let r=a.material;r?.name&&r.isShaderMaterial&&!t[r.name]&&(t[r.name]=r)});for(let a of["asphalt","concrete","terrain","metal","leaf","bark"])if(!t[a])throw Error("缺少山路材质 "+a);return t}async function Xo(e,t,a){let{asphalt:r,concrete:u,terrain:i,metal:n}=a,v=[r,u,i,n],o=[],l=[],c=[],f=new ht({name:"X4 · 边坡与路面",defines:{...r.defines},uniforms:t.uniforms,side:r.side,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader.replace("float paint=max(side,middle)*","float paint=(tag>.5?0.:max(side,middle))*").replace("vec3 color=fog(c);","vec3 color=fog(c);"+io(!1,!0))});if(!f.fragmentShader.includes("tag>.5?0."))throw Error("山路标线接口有变化");v[0]=f;let p=/^(西口公路|城西 · 地势|秋叶原北街 · 北口通|西郊農園 · 田畦|A03 · |D04-[ELRWJ] 路面|D04 · 东麓南环引道|西口支路|青凪湖 · 南岸连接道)/,s=[];async function d(h){if(!h.isMesh||!p.test(h.name))return;let w=h.geometry,b=w.attributes,q=b.position,_=b.style,z=b.finishTint;if(!_||!z||!w.index)return;let S=h.name.startsWith("西口公路"),y=h.name.startsWith("城西"),k=h.name.startsWith("西郊"),C=h.name.startsWith("秋叶原北街"),M=[[],[],[],[],[]],P=b.uv,m=w.index,D=w.groups.map(N=>({...N})),V=h.material,T=P.clone(),j=new Qe(new Float32Array(3*q.count),3),W=new Qe(new Float32Array(q.count),1);for(let N=0;N<q.count;N++){N&2047||await ae();let R=q.getX(N),B=q.getY(N),G=q.getZ(N),U=Eo(_.getX(N)),E=z.getX(N),Z=z.getY(N),X=z.getZ(N);if(U===11&&!(S&&E>.27)){let ee=(St(-R)-G)/qt(R),he=Jt(R).w-.263;T.setXY(N,S?ee*3.787/he:0,-1280-R);let ve=ee>0?oo(R,1.6)||ao(R,1.6):Lo(R+692)<5.6||Lo(R+575)<7.1,oe=dl((1280+R)/100);j.setXYZ(N,.12+oe*(.183+.116*fl(R*.019)),.28+oe*(.105+.081*pl(R*.071)),+(S&&ve)),W.setX(N,+(!S||R>-129)+Math.max(0,-_.getW(N)))}else j.setXYZ(N,E*E,Z*Z,X*X),T.setXY(N,-R,G-B)}let A=w.index.array;for(let N=0;N<A.length;N+=3){N%6144||await ae();let R=A[N],B=A[N+1],G=A[N+2],U=Eo(_.getX(R)),E=(q.getX(R)+q.getX(B)+q.getX(G))/3,Z=(q.getZ(R)+q.getZ(B)+q.getZ(G))/3,X=0;if(y)U===43&&E<-440&&(X=3);else if(k)(U===0||U===12)&&(X=U===12?2:4),U===43&&(X=2);else if(C)U===11&&E<-48&&Z>410&&(X=1);else if(U===11)S&&z.getX(R)>.27?X=2:X=1;else if(U===12&&S&&E<-462)X=2;else if(U===13&&S&&E<-130)continue;M[X].push(R,B,G)}if(!M.slice(1).some(N=>N.length))return;let I=m.array.constructor,F=new I(M.reduce((N,R)=>N+R.length,0)),O=[],J=0;for(let N=0;N<M.length;N++){let R=M[N];R.length&&(F.set(R,J),O.push({start:J,count:R.length,materialIndex:N}),J+=R.length)}let $=new Qe(F,1);s.push(()=>{w.dispose(),w.setAttribute("uv",T),w.setAttribute("color",j),w.setAttribute("aux",W),w.groups=O,w.setIndex($),h.material=[V,...v]}),c.push(()=>{w.dispose(),w.setAttribute("uv",P),w.deleteAttribute("color"),w.deleteAttribute("aux"),w.setIndex(m),w.groups=D,h.material=V}),(y?l:o).push(h)}let x=[];e.city.traverse(h=>{h.isMesh&&p.test(h.name)&&x.push(h)});for(let h of x)await d(h);let g=!1;return{roadMesh:o,terrainMesh:l,palette:v,install(){for(let h of s)h();s.length=0,g=!0},dispose(){if(g)for(let h of c)h();s.length=c.length=0,g=!1,f.dispose()}}}var{abs:pt,max:ul,min:ml,hypot:hl,floor:p1,sin:Ho,cos:Jo,PI:Yo}=Math,vl=(e,t,a)=>ml(1,ul(0,(a-e)/(t-e)));async function Oo(e,t,a){let r=t.pass,u=e.plan.street,i=u.grove,n=[],v=762150,o=()=>((v=Math.imul(v,1664525)+1013904223|0)>>>0)/4294967296,l=(M,P,m,D,V,T,j)=>{n.push({...eo(M,P,m),h:D,s:V,tall:T,seed:j})},c=new Map,f=new at;f.name="西郊 · 沟畔与林缘",f.visible=!1;let p=new Map;r.wood.grove.traverse(M=>{if(!M.isInstancedMesh||!M.name)return;let P=M.name.match(/^(地被芒草|林下蕨叶|灌丛|碎岩|沟边落叶) (\d+)/);if(!P)return;let m=+P[2];p.has(m)||p.set(m,[]),p.get(m).push(M)});function s(M,P,m,D,V,T,j=V){if(!p.has(M))return;let W=c.get(M);W||(W=[],c.set(M,W));let A=o()*2*Yo,I=Jo(A)*V,F=Ho(A)*V;W.push({x:P,y:m,z:D,a:I,b:F,h:j,color:T})}let d=[],x=(M,P)=>no(u,M,P),g=0;for(let M of i){g++&255||await ae();let P=so(u,M);if(!P)continue;let{x:m,z:D,h:V,s:T,tall:j,seed:W}=M,{Y:A,d:I}=P;if(l(m,A,D,V,T,j,W),pt(I)<38&&d.push([m,D]),pt(I)<16&&pt(I)>5.94)for(let F=0;F<4;F++){let O=o()*2*Yo,J=.23+o()*.82;s(+(F%2),m+J*Ho(O),A+.02,D+J*Jo(O),o()*.83+.74,[.75,.89,.82])}}let h=n.length;for(let M of[-1,1]){for(let P=456;P<1279;P+=4.2+o()*5.7){if(g++&127||await ae(),Yt(P,0,M)||pt(P-575)<14||pt(P-1192)<13)continue;let m=-P,D=St(P),V=qt(m),T=P<619?10.8+o()*3.8:P<988?11.2+o()*2.61:7.7+o()*3.9,j=D+V*M*T;if(x(m,j)||Tt(m,j,2)||d.some(([I,F])=>hl(m-I,j-F)<5)||P>619&&P<993&&o()>.23)continue;let W=5.54+o()*6.32,A=jt(m,j)+(P>622&&P<1016?.29:0);l(m,A,j,W,.61+o()*.19,o()<.27,o()),d.push([m,j])}for(let P=458;P<1279;P+=.32+.61*o()){if(g++&127||await ae(),Yt(P,0,M)||pt(P-575)<8)continue;let m=-P,D=St(P),V=qt(m),T=Jt(m).edge,j=P>=622&&P<1021,W=D+M*V*(T+.19+o()*(j?.38:1.81));if(x(m,W)||Tt(m,W,.55))continue;let A=jt(m,W)+.02,I=.62+.5*o(),F=[I,I*.983,I*.85];if((o()<.84||P>970)&&s(o()>.65?2:0,m,A,W,.69+1.29*o(),F),o()<(j?.09:.34)){let O=D+M*V*(j?8.12:7.56+1.2*o());if(!Tt(m,O,1)){let J=o()<.53?6:8;s(J,m,jt(m,O),O,.47+o()*.67,F)}}if(P>962&&o()<.15&&s(11,m,A,W,.48+o()*.77,F),o()<.64){let O=D+M*V*(T-.2-.24*o()),J=o();s(18+p1(o()*5),m,to(m)+.055,O,.066+o()*.102,[.32+J*.34,.069+J*.109,.021])}}}let w=null;if(r.group.traverse(M=>{M.isInstancedMesh&&M.name==="稻穗"&&!w&&(w=M)}),w){p.set(30,[w]);for(let M of[-1,1])for(let P=0;P<2;P++){let m=P?1210:625,D=P?1279:1012;for(let V=m;V<D;V+=.48){if(g++&127||await ae(),Yt(V,0,M)||pt(V-692)<12)continue;let T=-V,j=St(V),W=qt(T);for(let A=0;A<12;A++){let I=j+M*W*((P?10.62:9.61)+A*.584+o()*.15);if(x(T,I)||Tt(T,I,1.17))continue;let F=o(),O=jt(T,I)+(P?.02:.337);s(30,T+o()*.088,O,I,.72+.54*F,[1.04,.895+.18*F,.808])}}}}r.wood.registerGrove(n);let b=[];for(let[M,P]of c){await ae();let m=[],D=M===30?3912:M<4?348:M<11?125:193,V=new mt(new Float32Array(D*16),16).setUsage(dt),T=new mt(new Float32Array(D*3),3).setUsage(dt);for(let W of p.get(M)){let A=new Mt(W.geometry,W.material,0);A.name="西郊 · "+W.name,A.instanceMatrix=V,A.instanceColor=T,A.count=0,A.visible=!1,A.frustumCulled=!1,A.matrixAutoUpdate=!1,f.add(A),m.push(A)}let j=new Map;for(let W of P){let A=p1(-W.x/16);j.has(A)||j.set(A,[]),j.get(A).push(W)}b.push({meshes:m,mat:V,tint:T,tiles:j,lim:D,k:M})}e.world.add(f);let q=new Ge,_=new Dt,z=new Pt,S=new ut(1e4,0,0),y=new kt,k=-1;function C(M,P){let m=M.position;if(f.visible=m.x>-1395&&m.x<-30&&m.y<117&&e.sight.outside,!!f.visible&&!(P===k&&S.distanceToSquared(m)<.18&&pt(y.dot(M.quaternion))>.99994)){k=P,S.copy(m),y.copy(M.quaternion),_.setFromProjectionMatrix(q.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));for(let{meshes:D,mat:V,tint:T,tiles:j,lim:W,k:A}of b){let I=(A===30?37:A>17?33:A<4?52:79)*[.76,1,1.14][P],F=V.array,O=T.array,J=0;for(let $=p1((-m.x-I)/16);$<=p1((-m.x+I)/16);$++){let N=j.get($);if(N)for(let R of N){if(J>=W)break;if(z.center.set(R.x,R.y+.4,R.z),z.radius=2.46,!_.intersectsSphere(z))continue;let B=m.distanceToSquared(z.center);if(B>I*I)continue;let G=1-vl(I*I*.64,I*I,B),U=J*16;F[U]=F[U+10]=R.a*G,F[U+2]=-R.b*G,F[U+8]=R.b*G,F[U+5]=R.h*G,F[U+12]=R.x,F[U+13]=R.y,F[U+14]=R.z,F[U+15]=1,O.set(R.color,J*3),J++}}for(let $ of D)$.count=J,$.visible=J>0;if(J)for(let $ of[V,T])$.clearUpdateRanges(),$.addUpdateRange(0,$.itemSize*J),$.needsUpdate=!0}}}return{focus:C,sites:n,original:h,groundCover:[...c.values()].reduce((M,P)=>M+P.length,0),shell:f}}function xl(e,t,a,r){return g1(e,t.pass.uniforms,(u,i)=>{for(let n of t.pass.group.children)n.isLight&&u.add(n.clone(!1));for(let n of r.palette)i(r.roadMesh[0],n);for(let n of a.shell.children)i(n,n.material);t.pass.wood.grove.traverse(n=>{n.isMesh&&(i(n,n.material),i(n,n.customDepthMaterial))})})}async function un(e,t){if(gt.seam!==lt.id||gt.version!==3)throw Error("不是已交付的秋名山 V3");let a=await Uo(Ie,e.world,{quality:1,sky:!1,route:e.survey}),r=a.pass.group,u=a.pass.uniforms,i=()=>{let g=new Set(Object.values(e.U));a.release();for(let h of Object.values(u))!g.has(h)&&h?.value?.isTexture&&(h.value=null)};r.name="秋名山 V3 · 城西共用里程零点";let n=new J1(14479871,5794119,1.01),v=new O1(16773065,1.09);r.add(n,v,v.target),r.visible=!1,e.verge=a;let o=Zo(a.pass);e.programSavings=Go(o,a.pass.wood);let l;try{e.border=await Oo(e,a,o),e.x4=await Xo(e,a.pass,o),a.packed=h1(r,"akina"),l=Io(e,a,o),await xl(t,a,e.border,e.x4),e.x4.install()}catch(g){throw delete e.world.userData.beforeReflection,e.border?.shell.removeFromParent(),e.x4?.dispose(),e.verge=e.border=e.x4=null,i(),g}let c=1,f=!1,p=-1/0;e.extendPass=async()=>{let g,h=w=>g1(t,{},(b,q)=>{if(!r.visible)for(let S of r.children)S.isLight&&b.add(S.clone(!1));let _=t.camera.position.clone().applyMatrix4(u.passInv.value),z=_.z>0;for(let S of w){if(!S.p||!S.group||!Number.isFinite(S.radius))continue;let{x:y,y:k,z:C}=S.p;Math.hypot(y-_.x,k-_.y,C-_.z)-S.radius>354&&(!z||Math.hypot(y,C)-S.radius>140)||S.group.traverse(M=>{M.isMesh&&q(M,M.material)})}});return await a.pass.extend(async(w,b,q)=>{await h(w),g=await Fo({terrain:b,wood:q})}),lo(a),co(a),e.screen=g,a.packed=h1(r,"akina"),e.pass=a,f=!1,{...a.pass.stats.build}};let s=new Dt,d=new Ge,x=new Zt(new ut(-5100,-226,-1150),new ut(-1279,1210,2340));return e.refreshMountain=(g,h,w,b,q)=>{let _=h.position,z=_.x<160&&_.x>-1542&&_.z>58&&_.z<855&&_.y<168,S=_.x<-1179||z;h.updateMatrixWorld(!0);let y=e.sight.outside&&(S||s.setFromProjectionMatrix(d.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse)).intersectsBox(x));if(r.visible=y,!y){f=!1;return}let C=!(_.y>50)&&_.x>-827&&!z,M=b;l(_,M),e.border.focus(h,M),c!==M&&(a.pass.quality(M),c=M),a.time(q.daylight,w),n.intensity=[1.47,1.01,.339][q.daylight],v.intensity=[1.36,1.09,.13][q.daylight],v.position.copy(u.sunDir.value).transformDirection(u.passInv.value);let P=q.motor;if(P&&(u.carSpot.value.set(P.x,P.trackY,P.z,+P.lampReady),u.carDir.value.set(-Math.sin(P.yaw),0,-Math.cos(P.yaw)),P.normalQ&&u.carDir.value.applyQuaternion(P.normalQ),u.tail.value=P.ignition?.239+.761*P.brake:0),C)(!f||w-p>.32)&&(a.update(_),a.pass.wood.update(h,u.focal.value,M,"main",!f),p=w);else{let m=P?.occupant?P:q.walk,D=m&&m.x<lt.x+1?a.surface(m):null;a.prepare(g,h,D,!f||w-p>.53),p=w}f=!0},e.leaveMountain=()=>{delete e.world.userData.beforeReflection,e.refreshMountain=null,e.border.shell.removeFromParent(),e.border.shell.traverse(g=>{g.isInstancedMesh&&g.dispose()}),e.x4.dispose(),i(),Object.assign(ro,{world:null,trace:null,ready:!1}),e.screen=e.border=e.x4=e.pass=e.verge=e.extendPass=e.leaveMountain=null},a}export{un as attachPass};
