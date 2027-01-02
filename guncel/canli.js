'use strict';
/* Canlı hastane: botlar, sedye bakımı, içecek otomatı, duvara yaslanma, su, yağmur ve son işlem (yansıma + parlama) */

/* ---------- su: ıslak zemin lekeleri ---------- */
const SU=[],suM=[],levM=[];
const gLevha=geoYap([['b','#f2c21a',.3,.62,.025,0,.31,.1,-.2,0,0],['b','#f2c21a',.3,.62,.025,0,.31,-.1,.2,0,0],['b','#1a1d1f',.2,.05,.03,0,.42,.078,-.2,0,0],['b','#1a1d1f',.05,.16,.03,0,.27,.108,-.2,0,0],['b','#1a1d1f',.2,.05,.03,0,.42,-.078,.2,0,0],['b','#1a1d1f',.05,.16,.03,0,.27,-.108,.2,0,0]]);ORTAK.add(gLevha);
const mSu=new THREE.MeshStandardMaterial({map:dok('golge'),color:'#eef6f8',transparent:true,opacity:.2,roughness:.06,metalness:0,envMapIntensity:1.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
/* k: güç 0..1, t: kalan süre, l: uyarı levhası */
function suEkle(f,x,z,r,t=70,l=0){const q=SU.find(s=>s.f===f&&Math.hypot(s.x-x,s.z-z)<r*.7);if(q){q.t=Math.max(q.t,t);q.r=Math.min(1.5,Math.max(q.r,r)+.05);q.l=q.l||l;return q}const s={f,x,z,r,t,l,k:0,ts:Math.random()*9};SU.push(s);if(SU.length>26)SU.shift();return s}
let suA=[],damT=0;
function suAdim(dt,hiz){for(let i=SU.length-1;i>=0;i--){const s=SU[i];s.t-=dt;s.k+=((s.t>0?1:0)-s.k)*Math.min(1,dt*(s.t>0?2.5:.35));if(s.t<0&&s.k<.03)SU.splice(i,1)}
 const l=SU.filter(s=>s.f===G.f).map(s=>({...s}));
 l.forEach(s=>s.d=Math.hypot(s.x-G.x,s.z-G.z));l.sort((a,b)=>a.d-b.d);suA=l.filter(s=>s.d<24).slice(0,6);let n=0;
 suA.forEach((s,i)=>{let m=suM[i];if(!m){m=suM[i]=new THREE.Mesh(gGol,mSu);m.renderOrder=2;sahne.add(m)}m.visible=true;m.position.set(s.x,.004,s.z);m.scale.set(s.r*2.2*s.k,1,s.r*2*s.k);m.rotation.y=s.x*3;if(s.l){let v=levM[n];if(!v){v=levM[n]=new THREE.Mesh(gLevha,mGen);v.castShadow=true;sahne.add(v)}n++;v.visible=true;v.position.set(s.x+s.r+.25,0,s.z+.1);v.rotation.y=s.x}});
 for(let i=suA.length;i<suM.length;i++)suM[i].visible=false;for(let i=n;i<levM.length;i++)levM[i].visible=false;
 /* suya basınca sıçrar */
 if((damT-=dt)<0&&hiz>.8){const s=suA.find(q=>q.d<q.r*.9);if(s){damT=G.ar?.12:.3;prAt(7,G.x,.05,G.z,{sac:.14,sure:.45,hiz:.75,vy:1.1,yer:5.5,renk:[.8,.92,.98,.75],boy:.035});hisir(.16,2600,.03)}}}

/* ---------- yağmur ---------- */
let yagK=0,yagM=null,yagS=0;const YN=340;
const disMi_=(x,z,f)=>f===CT?1:f===1&&(x<15||x>DX1+1)&&!(x>8.9&&x<15.1&&z>14&&z<27)&&!(x>DX1&&x<DX1+6.6&&z>14&&z<26);
const yagmurMu=()=>ozet('hava'+D.g+'/'+(D.s/360|0))<.42;
function yagmurAdim(dt){const acik_=G.f===CT||G.f===1&&(G.x<46||G.x>DX1-32);yagK+=((yagmurMu()?1:0)-yagK)*Math.min(1,dt*.5);if(!K.gk||!acik_||yagK<.05){if(yagM)yagM.visible=false;return}
 if(!yagM){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(YN*6),3));yagM=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#cfe2ea',transparent:true,opacity:.42,depthWrite:false}));yagM.frustumCulled=false;yagM.d=[...Array(YN)].map(()=>({x:0,y:-9,z:0}));sahne.add(yagM)}
 yagM.visible=true;yagM.material.opacity=.42*yagK;const P_=yagM.geometry.attributes.position.array,m=G.f===CT?[G.x,G.z]:[G.x<46?6:DX1+12,G.z];yagM.d.forEach((q,i)=>{q.y-=dt*11;if(q.y<.03){if(q.y>-5&&i%3===0&&Math.hypot(q.x-G.x,q.z-G.z)<16)prAt(1,q.x,.03,q.z,{sac:.02,sure:.25,hiz:.3,vy:.7,yer:5,renk:[.85,.93,.97,.55],boy:.05});q.y=4.8*(.4+Math.random()*.6);for(let k=0;k<5;k++){q.x=m[0]+rnd(-12,12);q.z=m[1]+rnd(-13,13);if(disMi_(q.x,q.z,G.f))break;q.y=-9}}const o=i*6,a=q.y<-1?-99:q.y;P_[o]=q.x;P_[o+1]=a;P_[o+2]=q.z;P_[o+3]=q.x+.02;P_[o+4]=a+.34;P_[o+5]=q.z+.01});yagM.geometry.attributes.position.needsUpdate=true;
 const ic=G.f===CT||G.x<15||G.x>DX1+1;if((yagS-=dt)<0){yagS=.55;hisir(1.3,ic?5200:2400,yagK*(ic?.035:.012))}}

/* ---------- çarşaf: serilen kumaş ---------- */
const CU=12,CV=24,mBez=new THREE.MeshStandardMaterial({color:'#dfeff3',normalMap:dok('kumas_n',0,1.6),normalScale:nS(.5),roughness:.95,envMapIntensity:.35,side:THREE.DoubleSide}),mBezK=mBez.clone();mBezK.color.set('#cdbf9a');
const bezG=()=>new THREE.PlaneGeometry(1,1,CU,CV);
/* k 0..1 serilme; buruş 0..1 kirli görünüm */
function bezYap(g,k,bur=0,t=0){const P_=g.attributes.position.array,on=k*1.35,ot=Math.min(1,Math.max(0,(k-.72)/.28));for(let j=0;j<=CV;j++)for(let i=0;i<=CU;i++){const u=i/CU-.5,s=j/CV,a=kis((on-s)*3.2,0,1),e=a*a*(3-2*a),d=Math.min(1,on/1),x=u*.94,ax=Math.abs(x),z0=-.99+s*1.98,z1=-.99+Math.min(on,1)*1.75;
  let y=.872,X=x,Z=z0;const sark=Math.max(0,ax-.3);if(sark>0){X=Math.sign(x)*(.3+.018+sark*.06);y=.865-sark*1.15}
  const dalga=(1-ot)*(.2*Math.sin(s*Math.PI)*Math.sin(k*Math.PI)+.035*Math.sin(s*15-t*9)*(1-u*u*2));y=y+(1-ot)*sark*1.0+dalga*e;
  Z=z1+(z0-z1)*e;y+=(1-e)*(.3+.07*Math.sin(s*20))*(1-ot);X=X*(.35+.65*e)+(1-e)*(1-ot)*.03*Math.sin(s*31);
  if(bur){y+=bur*(.02*Math.sin(i*2.3+j*1.7)+.022*Math.sin(j*2.9-i*1.3));X+=bur*.02*Math.sin(j*1.9)}
  const o=(j*(CU+1)+i)*3;P_[o]=X;P_[o+1]=y;P_[o+2]=Z}g.attributes.position.needsUpdate=true;g.computeVertexNormals()}
/* kirli çarşafı topla: k 0 serili, 1 top halinde */
function bezTopla(g,k){bezYap(g,1,1);const P_=g.attributes.position.array;for(let j=0;j<=CV;j++)for(let i=0;i<=CU;i++){const u=i/CU-.5,s=j/CV,o=(j*(CU+1)+i)*3,e=kis(k*1.5-Math.abs(s-.57)*.6,0,1),w=e*e*(3-2*e);P_[o]+=(.19*Math.sin(s*7+u*4)*(1-Math.abs(u)*.5)-P_[o])*w;P_[o+1]+=(.97+.075*Math.sin(u*9+s*5)+.05*Math.cos(s*11-u*6)-P_[o+1])*w;P_[o+2]+=(.15+.24*Math.cos(s*6-u*3)-P_[o+2])*w}g.attributes.position.needsUpdate=true;g.computeVertexNormals()}
const gTemizB=(()=>{const g=bezG();bezYap(g,1);return g})(),gKirliB=(()=>{const g=bezG();bezYap(g,1,1);return g})();ORTAK.add(gTemizB);ORTAK.add(gKirliB);
/* her sedyede çarşaf görünür: temiz ya da kirli */
{const e=Arac.prototype.kur;Arac.prototype.kur=function(ar,pt,s,kir){e.call(this,ar,pt,s,kir);const S=ar==='sedye';if(S&&!this.cs){this.cs=new THREE.Mesh(gTemizB,mBez);this.cs.receiveShadow=this.cs.castShadow=true;this.g.add(this.cs)}if(this.cs){this.cs.visible=S&&!this.bezsiz;this.cs.geometry=kir?gKirliB:gTemizB;this.cs.material=kir?mBezK:mBez}if(this.bezsiz)this.kir.visible=false}}
/* sahne: bir sedyenin temizlenip çarşafının serilmesi. t saniye, toplam BAKIM_S */
const BAKIM_S=10.5,BAKIM=[[0,2,'Kirli çarşafı topluyorsun'],[2,6,'Dezenfektan sıkıp siliyorsun'],[6,9.2,'Temiz çarşafı seriyorsun'],[9.2,10.5,'Kenarları düzeltiyorsun']];
class Bakim{constructor(){this.a=new Arac;this.a.bezsiz=1;this.b=new THREE.Mesh(bezG(),mBez);this.b.castShadow=this.b.receiveShadow=true;this.b.frustumCulled=false;this.a.g.add(this.b);this.p=new THREE.Mesh(new THREE.PlaneGeometry(.56,1.84).rotateX(-Math.PI/2),mSu.clone());this.p.material.map=null;this.p.position.y=.862;this.a.g.add(this.p);this.top=null;sahne.add(this.a.g)}
 kur(x,z,a){this.a.kur('sedye',null,null,0);this.a.g.position.set(x,0,z);this.a.g.rotation.y=a;this.ev=-1;return this}
 dunya(x,y,z){return this.a.g.localToWorld(V3(x,y,z))}
 /* ellerin çalıştığı nokta (yerel), yan: +1/-1 */
 el(t,yan){if(t<2)return[yan*.16,1+.1*Math.sin(t*3),.55-t*.3];if(t<6){const q=(t-2)/4;return[Math.sin(t*6.5)*.19,.9,-.75+1.5*q]}if(t<9.2){const q=Math.min(1,(t-6)/2.6);return[yan*.12,1.02+.16*Math.sin(q*Math.PI),-.85+1.6*q]}return[yan*.24,.9,Math.sin(t*5)*.6]}
 ciz(t,ses=1){const g=this.b.geometry;this.b.visible=true;this.p.visible=false;if(t<2){this.b.material=mBezK;const k=Math.min(1,t/1.5);bezTopla(g,k*k);this.b.position.set(0,t>1.5?(t-1.5)*.5:0,0);this.b.position.x=t>1.5?(t-1.5)*1.6:0;this.b.position.y-=t>1.7?(t-1.7)*2.4:0}
  else if(t<6){this.b.visible=false;this.p.visible=true;const q=(t-2)/4;this.p.material.opacity=.55*Math.min(1,q*4)*(1-Math.max(0,q-.8)*5);const a=Math.floor(t*(t<3?9:2.5));if(a!==this.ev){this.ev=a;const w=this.dunya(Math.sin(t*6.5)*.15,.95,t<3?-.7+(t-2)*1.4:-.75+1.5*q);if(t<3){prAt(7,w.x,w.y+.16,w.z,{sac:.1,sure:.55,hiz:.25,vy:-.35,yer:.8,renk:[.85,.96,1,.45],boy:.07,buyu:.22});if(ses)hisir(.13,4200,.06*ses)}else{prAt(3,w.x,w.y,w.z,{sac:.14,sure:.5,hiz:.15,vy:.1,renk:[.95,1,1,.5],boy:.03});if(ses)hisir(.2,1400,.025*ses)}}}
  else{this.b.material=mBez;this.b.position.set(0,0,0);const k=kis((t-6)/3,0,1);bezYap(g,k,0,t);const a=t<9?Math.floor((t-6)*1.4):9;if(a!==this.ev){this.ev=a;if(ses)hisir(.5,900,.06*ses)}}}
 bitir(){this.a.g.visible=false}}
let bkS=null,bkB=null;
/* oyuncu: sedyenin yanında durup tüm bakımı yapar */
function*bakimYap(x,z,a,yan){const b=bkS||(bkS=new Bakim);b.kur(x,z,a);const c=Math.cos(a),s=Math.sin(a),px=x+c*.92*yan,pz=z-s*.92*yan;yield*yuru(px,pz,Math.atan2(x-px,z-pz),-.62,.7);bPoz='silm';const e=$('sure');e.hidden=false;const y=G.y;let t=0;while(t<BAKIM_S){t+=yield;if(t>=BAKIM_S)break;const f=BAKIM.find(q=>t<q[1])||BAKIM[3];e.querySelector('p').textContent=f[2];e.querySelector('i').style.width=t/BAKIM_S*100+'%';bPoz=t<2||t>=6?'ser':'silm';b.ciz(t);const l=b.el(t,1),m=b.el(t,-1);const w=b.dunya(0,0,t<6&&t>=2?l[2]:(l[2])*.8),h=Math.atan2(w.x-G.x,w.z-G.z);G.y=la(G.y,y+kis(aci(h-y),-.75,.75),.12);kam.updateMatrixWorld();
  for(const i of[0,1]){const q=i?l:m,v=kam.worldToLocal(b.dunya(t>=2&&t<6?(i?q[0]:-yan*-.18):q[0],q[1],t>=2&&t<6&&!i?-.2:q[2]+(i?.12:-.12)));v.x=kis(v.x,-.42,.42);v.y=kis(v.y,-.5,.05);v.z=kis(v.z,-.95,-.42);eller[i].ozel=(eller[i].ozel||v.clone()).lerp(v,.35)}}
 e.hidden=true;indir();b.bitir();tok(.04);G.p=-.2}
const dez0=dezenfekte;
dezenfekte=function*(){if(G.ar!=='sedye')return yield*dez0();const X=G.x,Z=G.z,Y=G.y,A=G.a,x=G.x+Math.sin(G.a)*AU.sedye,z=G.z+Math.cos(G.a)*AU.sedye;const ic=q=>!dolu(G.f,Math.floor(x+Math.cos(A)*.92*q),Math.floor(z-Math.sin(A)*.92*q));const yan=ic(1)?1:ic(-1)?-1:1;if(G.cek)G.cek=0;sabit={x,z,a:A};gizle.sedye=1;yield*bakimYap(x,z,A,yan);gizle.sedye=0;G.hasar=0;G.kir=0;yield*yuru(X,Z,Y,0,.6);sabit=null;G.a=A;msj('Sedye temiz, çarşafı serili','iyi');melodi(880,1175)};
ISLER[3].push(['Sedye hazırlığı','Parktaki kirli sedye temizlenip çarşafı serilecek',[['ekp','sedye','','Kirli sedyeyi temizle, çarşafını ser']],2]);
const bakYer=o=>[...LP(o,o.w/2-1.75,3.1),o.a];
IS.sedye=function*(t,o){const q=bakYer(o);yield*bakimYap(q[0],q[1],q[2],-1);const a=new Arac;a.kur('sedye',null,null,0);a.g.position.set(q[0],0,q[1]);a.g.rotation.y=q[2];kat.g.add(a.g);setTimeout(()=>a.g.parent&&a.g.parent.remove(a.g),25000);msj('Sedye kullanıma hazır','iyi');this.sonra(t)};
const pas0=IS.paspas;IS.paspas=function*(t,o){const X=o.px??nokta(o)[0],Z=o.pz??nokta(o)[1];const s=suEkle(G.f,X,Z,.95,90,1);for(let i=0;i<5;i++)setTimeout(()=>{hisir(.35,1100,.045);prAt(4,X,.06,Z,{sac:.35,sure:.5,hiz:.4,vy:.5,yer:4,renk:[.85,.95,1,.6],boy:.035})},500+i*650);yield*pas0.call(this,t,o);s.t=75};

/* ---------- içecek otomatı ---------- */
const ICK=[['Kola','#b3161c','#f4f2ea',25],['Portakallı gazoz','#e8702a','#fff3d0',25],['Limonlu soda','#3a9a58','#f2e86a',20],['Ayran','#eef3f6','#3d86c6',20],['Su','#9fd0e8','#2f6c9e',10],['Soğuk kahve','#5a3a24','#e9dcc0',35]];
const gKutu=ICK.map(([a,r,y])=>{const g=a==='Su'?geoYap([['c','#bfe0ee',.06,.13,.06,0,-.01,0],['c','#2f6c9e',.062,.045,.062,0,0,0],['c','#2f6c9e',.03,.025,.03,0,.075,0]]):geoYap([['c',r,.066,.11,.066],['c',y,.0675,.03,.0675,0,.006,0],['c','#d5dadb',.056,.008,.056,0,.058,0],['c','#d5dadb',.056,.008,.056,0,-.058,0],['b','#8f9d9d',.02,.004,.012,0,.063,0]]);ORTAK.add(g);return g});
{const q=new THREE.Mesh(gKutu[0],mGen);q.visible=false;q.castShadow=true;sahne.add(q);esM.kutu=q;TUTUS.kutu=[.19,-.2,-.42,.1,0,0]}
const otoYakin=u=>{if(!kat||!kat.oto||G.f!==kat.f)return null;let e=null;for(const m of kat.oto){const d=Math.hypot(m.x-.12-G.x,33.4-G.z);if(d<u){u=d;e=m}}return e};
/* otomatın yanında boş duvar */
function duvarYer(m){if(m.y!==undefined)return m.y;const bos=x=>[-.45,0,.45].every(d=>dolu(kat.f,Math.floor(x+d),31)&&!dolu(kat.f,Math.floor(x+d),32))&&!kat.ob.some(b=>b[2]<33&&b[3]>31.9&&x>b[0]-.35&&x<b[1]+.35);const l=[];for(const d of[-1.05,-1.35,1.85,2.2,-1.8,2.7,-2.4,-3,3.4,4])if(bos(m.x+d))l.push(m.x+d);m.y=l;return l}
CIZ.otomat=p=>`<h2>İçecek otomatı</h2><div class="sec">${ICK.map((a,i)=>dug('oto:'+i,a[0],a[3]+' ₺')).join('')}</div>${ana('kapat','Kapat')}`;
ISLEM.oto=i=>{const m=pano.m;kapat();seq=otomatAl(m,+i)};
function*otomatAl(m,i){K.para=Math.max(0,K.para-ICK[i][3]);kaydet();yield*yuru(m.x-.1,33.5,Math.PI,-.1,.6);const e1=eller[1];e1.ozel=V3(.18,-.16,-.6);yield*bekle(.25);for(let k=0;k<3;k++){yield*tw(.18,q=>e1.ozel.z=-.6-.12*Math.sin(q*Math.PI));bip(1250+k*130,.06,'square',.03)}bip(2100,.05,'sine',.05);setTimeout(()=>bip(2700,.12,'sine',.05),70);yield*bekle(.35);
 const q=new THREE.Mesh(gKutu[i],mGen),x0=m.x-.36+(i%5)*.12,y0=.68+(i%4)*.28;q.position.set(x0,y0,32.74);kat.g.add(q);motor(.7,.09);yield*tw(.7,k=>q.position.z=32.74+.05*k);let y=y0,v=0;while(y>.34||Math.abs(v)>.25){const dt=yield;v-=9.8*dt;y+=v*dt;if(y<.34){y=.34;if(v<-.6)tok(.09);v=-v*.35;if(Math.abs(v)<.3)break}q.position.y=y;q.rotation.z+=dt*7;q.position.x+=(m.x-.12-q.position.x)*dt*4}q.rotation.z=Math.PI/2;
 yield*tw(.45,k=>{G.p=-.1-.85*k;e1.ozel.set(.1,-.16-.16*k,-.6-.1*k)});yield*bekle(.15);kat.g.remove(q);esM.kutu.geometry=gKutu[i];elAlet='kutu';e1.ozel=null;tok(.04);yield*tw(.45,k=>G.p=-.95+.85*k);
 /* kapağı aç */yield*bekle(.25);bip(1900,.03,'square',.05);hisir(.45,5200,.09);{const w=kam.localToWorld(V3(.19,-.1,-.42));prAt(9,w.x,w.y,w.z,{sac:.03,sure:.5,hiz:.22,vy:.5,yer:1.2,renk:[1,1,1,.6],boy:.025,buyu:.05})}
 const l=duvarYer(m);if(l.length){const x=l.find(q=>!halk.some(a=>a.f===G.f&&Math.hypot(a.x-q,a.z-32.4)<.7))??l[0];yield*yaslan(x,32.3,0,12,i)}else yield*iciyor(3);
 elAlet=null;bip(700,.05,'square',.04);hisir(.18,2300,.05);G.en=100;msj(ICK[i][0]+' iyi geldi, enerjin doldu','iyi')}
function*iciyor(n){const T_=TUTUS.kutu;for(let k=0;k<n;k++){yield*bekle(.7);yield*tw(.9,q=>{const s=Math.sin(q*Math.PI);T_[0]=.19-.17*s;T_[1]=-.2+.12*s;T_[2]=-.42+.16*s;T_[3]=.1+1.1*s;G.p=.12*s});bip(190,.07,'sine',.03,120)}T_[0]=.19;T_[1]=-.2;T_[2]=-.42;T_[3]=.1}
/* duvara yaslan: kamera karşıya geçer, karakterin görünür. Dokununca ya da yürüyünce biter */
function*yaslan(x,z,y,sn,ick=-1){yield*yuru(x+Math.sin(y)*.5,z+Math.cos(y)*.5,y,0,.9);yield*yuru(x+Math.sin(y)*.02,z+Math.cos(y)*.02,y,0,.4);tok(.03);bPoz=ick>=0?'yaslai':'yasla';const sx=Math.sin(y),sz=Math.cos(y);G.sine={k:0,x:x+sx*2.35+sz*1.15,y:1.5,z:z+sz*2.35-sx*1.15,bx:x,by:1.18,bz:z,ick};cekBas=false;let t=0;while(t<sn){const dt=yield;t+=dt;G.sine.k=Math.min(1,G.sine.k+dt*1.6);G.sine.x+=Math.cos(y)*dt*-.05;if(t>1.2&&(Math.hypot(gir.x,gir.y)>.3||tus.u||tus.d))break}G.en=Math.min(100,G.en+35);G.sine=null;bPoz='';yield*yuru(x+sx*.6,z+sz*.6,y,0,.5)}
/* yakındaki duvarı bul */
function duvarBul(){let e=null,u=1.3;for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]])for(let d=.3;d<u;d+=.1){const X=G.x+dx*d,Z=G.z+dz*d;if(dolu(G.f,Math.floor(X),Math.floor(Z))){u=d;const wx=dx>0?Math.floor(X):dx<0?Math.floor(X)+1:G.x,wz=dz>0?Math.floor(Z):dz<0?Math.floor(Z)+1:G.z;e={x:wx-dx*.3,z:wz-dz*.3,y:Math.atan2(-dx,-dz)};break}}return e}
const ses0=CIZ.sesler;CIZ.sesler=p=>ses0(p).replace('</div>',dug('yas','Duvara yaslan','Kısa bir soluk al')+dug('hav','El salla')+'</div>');
ISLEM.yas=()=>{kapat();if(G.ar||G.pt||seq){msj('Önce ekipmanı bırak');return}const w=duvarBul();if(!w){msj('Bir duvarın yanına gel');return}seq=yaslan(w.x,w.z,w.y,14)};
ISLEM.hav=()=>{kapat();if(seq)return;seq=(function*(){bPoz='salla';benSoz='Selam!';benT=2.5;const e=eller[1];if(!G.ar){e.ozel=V3(.24,-.1,-.5);yield*tw(1.8,k=>{e.ozel.x=.24+.09*Math.sin(k*22);e.ozel.y=-.1+.12*Math.sin(k*Math.PI)});e.ozel=null}else yield*bekle(1.5)})()};
const yap0=yapilabilir;yapilabilir=function(){const r=yap0();if(r||seq||pano||G.ar||G.pt)return r;const m=Math.cos(G.y)<-.45&&otoYakin(1.25);return m?{s:'İçecek al',f(){ac({n:'otomat',m})}}:null};

/* personel otomattan içecek alır, duvara yaslanıp içer */
function otmAdim(a,dt){const q=a.otm;q.t+=dt;a.hz=0;if(a.f!==q.f){a.otm=null;a.zp='';a.ick=-1;return}if(q.s===0){a.y=la(a.y,Math.PI,Math.min(1,dt*6));a.zp=q.t<2.6?'ver':'egil';if(q.t>2.2&&!q.c){q.c=1;const u=Math.hypot(a.x-G.x,a.z-G.z);if(a.f===G.f&&u<12){motor(.5,.05*(1-u/12));setTimeout(()=>tok(.06*(1-u/12)),600)}}if(q.t>3.6){q.s=1;a.ick=q.i;a.zp=''}return}
 const dx=q.x-a.x,dz=32.3-a.z,d=Math.hypot(dx,dz);if(q.s===1){if(d<.07){q.s=2;q.t=0;return}const v=Math.min(1,d*4);a.x+=dx/d*v*dt;a.z+=dz/d*v*dt;a.hz=v;a.y=la(a.y,d>.5?Math.atan2(dx,dz):0,Math.min(1,dt*6));return}
 a.y=la(a.y,0,Math.min(1,dt*6));a.zp='yaslai';if(q.t>q.n){a.otm=null;a.zp='';a.ick=-1;a.z=32.75;a.du=.5}}
const hs0=hedefSec;hedefSec=function(a){if(!a.bot&&kat&&a.f===kat.f&&a.f===G.f&&!a.don&&!a.sb&&a.mes<9&&a.mes!==5&&!a.ar&&Math.random()<.3){const l=(kat.oto||[]).filter(m=>Math.abs(m.x-a.x)<34&&!halk.some(q=>q.otm&&q.otm.m===m));if(l.length){const m=sec(l),y=duvarYer(m);if(y.length){a.otm={m,s:0,t:0,f:a.f,i:tam(0,5),x:sec(y),n:rnd(14,30)};a.is='';return yolla(a,{px:m.x-.1,pz:33.5,f:a.f,cx:m.x})}}}hs0(a);if(a.bot)return;if(a.is==='sil'&&a.yol)a.silN=1};

/* ---------- botlar: gerçek talepleri alıp bitiren personel ---------- */
const BOTAD=[['Kerem',0,0],['Seda',1,1],['Umut',0,0],['Gamze',3,1],['Barış',2,0],['Tuna',5,0],['Deniz',0,1],['Volkan',3,0],['Ece',6,1],['Yiğit',4,0],['Aslı',1,1]],botlar=[];
const BOTYER={0:'ekp',1:'servis',2:'pol',3:'ekp',4:'bekle',5:'kayit',6:'ofis'};
function botKur(){BOTAD.forEach(([ad,m,k],i)=>{const o=enYakin(BOTYER[m],{f:1,cx:BX[i%NB]+20,kor:'A'}),a=kisiYap(m,o,0,-1);a.bot=i+1;a.ad=ad+' (bot)';a.kad=k;a.ort=-1;a.hiz=1.75;a.ar=null;a.h=null;const p=LP(o,rnd(-.6,.6),1.6);a.f=o.f;a.x=p[0];a.z=p[1];a.ick=-1;a.bt=rnd(1,7);botlar.push(a)})}
const hk0=halkKur;halkKur=function(){hk0();if(!botlar.length)botKur()};
const ister=t=>G.mod==='personel'&&G.kart&&K.mes===t.m&&benimAlan(t)||[...P.values()].some(p=>p.ms===t.m&&(!p.al||alanVar(t,p.al)));
const fl0=m=>G.mod==='personel'&&G.kart&&K.mes===m||[...P.values()].some(p=>p.ms===m);
function botSec_(a){const l=D.isler.filter(t=>t.m===a.mes&&!t.kim&&!t.vip&&!(t.tip==='is'&&['ameliyat','cpr','entu'].some(c=>isTan(t)[2].some(q=>q[1]===c))));let e=null,u=1e9;for(const t of l){const ac=t.tip==='amb'||t.tip==='hel';if(ister(t)&&(t.s>t.top*(ac?.8:.86)||l.length<2&&t.s>t.top*.6))continue;const d=uzak(ODA[t.r[0]]||AMB,{f:a.f,cx:a.x,kor:a.z<ZO?'A':'B'})+(ac?-60:0)+t.o*12;if(d<u){u=d;e=t}}return e}
const BSOZ={hastaAl:'Hastamızı götürüyorum, geçmiş olsun.',gorAl:'Çekim bitti, yatağınıza dönüyoruz.',ambAl:'Hastayı teslim aldım, yol açın.',helAl:'Hastayı teslim aldım, yol açın.',yatir:'Hastayı yatağa aldık.',kanAl:'Kan torbasını aldım.',kanVer:'Kan geldi, imzalar mısınız?',numAl:'Numuneyi aldım.',numVer:'Numuneler geldi.',ilacVer:'İlacınız geldi.',sedye:'Çarşaf serildi, sedye hazır.',paspas:'Burası ıslak, dikkat edin.',yolAl:'Buyurun, yavaş yavaş binin.',yolVer:'Geldik, geçmiş olsun.',exAl:'Başımız sağ olsun.'};
function botBirak(a){const t=D.isler.find(q=>q.id===a.gi);if(t&&t.bo===a.bot){t.kim=null;delete t.bo}a.gi=0;a.gs=0;a.gd=0;a.h=null;a.ar=null;a.zp='';a.bk=0}
/* true: bu karede yürüme koduna gerek yok */
function botAdim(a,dt){if(!host()){const q=D.bot&&D.bot[a.bot-1];a.gi=0;if(!q)return true;if(a.f!==q.f||Math.hypot(q.x-a.x,q.z-a.z)>9){a.f=q.f;a.x=q.x;a.z=q.z}const dx=q.x-a.x,dz=q.z-a.z,d=Math.hypot(dx,dz);if(d>.06){const v=Math.min(d/Math.max(dt,.02),Math.max(1.6,d*2));a.x+=dx/d*v*dt;a.z+=dz/d*v*dt;a.hz=v}else a.hz=0;a.y=la(a.y,q.y,Math.min(1,dt*6));a.ar=q.ar;a.h=q.h;a.zp=q.zp;a.yol=null;a.bn=q.bn;a.bk=q.zp==='silm'||q.zp==='ser'?(a.bk||0)+dt:0;return true}
 if(a.kon>0||a.yol)return false;a.hz=0;if((a.bt-=dt)>0){botIs(a,dt);return true}
 if(a.don){const q=a.don;a.don=null;yolla(a,q);return true}
 const t=a.gi&&D.isler.find(q=>q.id===a.gi);if(a.gi&&(!t||t.bo!==a.bot)){a.gi=0;a.gs=0;a.gd=0;a.h=null;a.ar=null;a.zp='';a.bk=0;a.bt=2;return true}
 if(!t){const e=botSec_(a);a.zp='';if(!e){a.bt=rnd(1,2.5);if(Math.random()<.12){const l=odalar.filter(o=>o.f===a.f&&(HED[a.mes]||['bekle']).includes(o.tip)&&Math.abs(o.cx-a.x)<60);if(l.length){a.hd=null;yolla(a,sec(l))}}a.bn='Boşta, talep bekliyor';return true}
  e.kim='npc';e.kn=a.ad;e.bo=a.bot;a.gi=e.id;a.gs=0;a.gd=0;a.hd=null;a.zp='tel';a.bt=1.1;a.soz='Talebi aldım, geliyorum.';a.st=2.6;if(G.mod==='personel'&&G.kart&&K.mes===e.m&&benimAlan(e))gunluk(a.ad+', '+isAd(e)+' talebini üstlendi');return true}
 const L=adimlar(t),q=L[a.gs];a.bn=isAd(t);if(t.s<-90||!q||!q[0]){botBirak(a);a.bt=2;return true}const h=q[0],c=q[1];
 if(!a.gd){if(a.hd&&(a.hd===h||h.px!==undefined&&a.hd.px===h.px&&a.hd.pz===h.pz)&&a.f===h.f){a.gd=1;a.hd=null}else{if(t.v&&t.tip!=='ilac'&&!a.ar&&(t.v!=='golf'||a.f===1))a.ar=t.v==='bisiklet'&&a.bot%2?'ayakta':t.v==='araba'?'sedye':t.v;if(a.ar==='golf')a.y=a.y;yolla(a,h);return true}}
 if(a.gd===1){const v=c==='helAl'?D.hel:c==='ambAl'?D.amb:null;if(v&&v.d!==2){if(v.d===1){a.bt=.6;return true}botBirak(a);return true}
  const sr={sedye:BAKIM_S,paspas:6,hastaAl:3.2,gorAl:3.2,exAl:3.2,yatir:3.2,gorVer:3,morg:3,ugurla:2.5,ambAl:3,helAl:3}[c]||2.6;a.gd=2;a.bt=sr;a.bsr=sr;a.bk=0;a.bc=c;a.zp=c==='paspas'?'sil':c==='sedye'?'ser':['hastaAl','gorAl','exAl','yatir','gorVer','morg','ugurla','ambAl','helAl'].includes(c)?'cek':['bak','tut'].includes(c)?'belge':c==='sor'?'konus':'ver';
  if(h.px===undefined&&h.bant!=='Y'){if(c==='sedye'){const b=bakYer(h),s=LP(h,h.w/2-1.75-.92,3.1);a.x=s[0];a.z=s[1];a.y=Math.atan2(b[0]-s[0],b[1]-s[1])}else if(YATAK.has(h.tip)){const y=yatakYeri(h),w=LP(h,y.x,y.z);a.y=Math.atan2(w[0]-a.x,w[1]-a.z)}else a.y=h.a}
  if(c==='paspas')suEkle(a.f,a.x+Math.sin(a.y)*.8,a.z+Math.cos(a.y)*.8,.9,80,1);return true}
 /* adım bitti */
 a.zp='';a.gd=0;a.bk=0;a.bt=.3;if(BSOZ[c]){a.soz=BSOZ[c];a.st=2.8}
 if(['hastaAl','gorAl','exAl'].includes(c)){a.h=t.k;a.ar=a.ar||t.v||'sedye';if(YATAK.has(h.tip)||h.tip==='uya')uygula(D,'npc',{k:'yat',r:h.id,h:0},a.ad)}
 else if(c==='ambAl'||c==='helAl'){a.h=t.k;a.ar='sedye';uygula(D,'npc',{k:'git',h:c==='helAl'?1:0},a.ad)}
 else if(['yatir','gorVer','morg','ugurla'].includes(c)){a.h=null;if(c==='yatir'&&(YATAK.has(h.tip)||h.tip==='uya'))uygula(D,'npc',{k:'yat',r:h.id,h:t.k},a.ad)}
 if(++a.gs>=L.length){uygula(D,'npc',{k:'bit',i:t.id,ok:1},a.ad);a.say=(a.say||0)+1;a.gi=0;a.gs=0;a.ar=null;a.h=null;a.bt=rnd(1.5,4);a.bn='Boşta, talep bekliyor'}return true}
function botIs(a,dt){if(a.gd===2&&a.bc==='sedye'){a.bk+=dt;a.zp=a.bk>2&&a.bk<6?'silm':'ser'}}
/* görünen bot sedye bakımı yapıyorsa sahnesini çiz */
function bakimCiz(){const a=botlar.find(q=>q.bk>0&&q.f===G.f&&Math.hypot(q.x-G.x,q.z-G.z)<22);if(!a){if(bkB&&bkB.ac){bkB.ac=0;bkB.bitir()}return}const o=odaBul(a.f,a.x,a.z);if(!o||o.tip!=='ekp')return;if(!bkB)bkB=new Bakim;if(!bkB.ac){const q=bakYer(o);bkB.kur(q[0],q[1],q[2]);bkB.ac=1}bkB.a.g.visible=true;bkB.ciz(Math.min(a.bk,BAKIM_S-.01),Math.max(0,1-Math.hypot(a.x-G.x,a.z-G.z)/12)*.6)}
/* dünya durumuna eklenecek bot özeti (yalnızca sunucu oyuncu yollar) */
const botOz=()=>botlar.map(a=>[yv(a.x),yv(a.z),yv(aci(a.y)),a.f,a.ar||0,a.h||0,a.zp||0,met(a.bn||'',40)]);
const temizBot=l=>Array.isArray(l)?l.slice(0,BOTAD.length).map(q=>Array.isArray(q)?{x:say(q[0],0,W),z:say(q[1],0,H),y:say(q[2],-9,9),f:say(q[3],0,CT)|0,ar:AU[q[4]]?q[4]:null,h:q[5]?tHasta(q[5]):null,zp:met(q[6],8),bn:met(q[7],40)}:null):null;
/* botlar boşken onlara da iş çıkar; oyuncunun talepleri bundan etkilenmez */
let botT=6;function botTalep(dt){if(!host()||!botlar.length||(botT-=dt)>0)return;botT=rnd(7,13);if(D.isler.length>12)return;const l=botlar.filter(a=>!a.gi&&!D.isler.some(t=>t.m===a.mes&&!t.kim));if(!l.length)return;const a=sec(l);if(fl0(a.mes)&&Math.random()<.5)return;const t=isUret(D,a.mes,{f:a.f,cx:a.x,kor:a.z<ZO?'A':'B'});if(t&&fl0(a.mes))t.s=Math.min(t.s,t.top*.99)}

/* ---------- çevrim içi: kim nerede, yanına git ---------- */
const kmAd=(p)=>`${KAT[p.f]||''}, ${bolge(p.f||0,p.hx||0,p.hz||0)}`;
CIZ.cevrim=()=>{const l=[...P];return`<h2>Çevrim içi: ${l.length+1} gerçek oyuncu</h2><div class="sec"><div class="talep"><div class="b"><span>${kacis(K.ad)} (sen)</span><span>${G.mod==='personel'?MESLEK[K.mes].ad:'Geziyor'}</span></div><dl><dt>Yer</dt><dd>${KAT[G.f]}, ${bolge(G.f,G.x,G.z)}</dd></dl></div>${l.map(([k,p])=>`<div class="talep"><div class="b"><span>${kacis(p.ad)}</span><span>${p.ms==null?'Geziyor':MESLEK[p.ms].ad}</span></div><dl><dt>Yer</dt><dd>${kmAd(p)}</dd></dl>${dug('yanina:'+k,'Yanına git','Yolu yerde göster')}</div>`).join('')}</div>${oda?l.length?'':'<p>Şu an başka gerçek oyuncu yok. Giren olunca burada ve haritada pembe noktayla görünür.</p>':'<p>Sunucuya bağlanılamadı, yalnızca botlarla oynuyorsun.</p>'}<h2>Botlar: ${botlar.length}</h2><div class="sec">${botlar.map(a=>`<div class="talep"><div class="b"><span>${kacis(a.ad)}</span><span>${MESLEK[a.mes].ad}</span></div><dl><dt>Yer</dt><dd>${KAT[a.f]}, ${bolge(a.f,a.x,a.z)}</dd><dt>Yaptığı iş</dt><dd>${kacis(a.bn||'Boşta, talep bekliyor')}</dd></dl></div>`).join('')}</div>${ana('kapat','Kapat')}`};
ISLEM.yanina=k=>{const p=P.get(k);if(!p)return pciz();G.izO=k;kapat();yaninaT=0;msj(p.ad+' için yol yerde gösteriliyor','iyi')};
let yaninaT=0;function yaninaAdim(dt){if(!G.izO)return;const p=P.get(G.izO);if(!p||benim().length||p.f===G.f&&Math.hypot(p.x-G.x,p.z-G.z)<3){if(G.nav&&G.nav.oy)G.nav=null;G.izO=null;return}if((yaninaT-=dt)<0){yaninaT=1.5;G.nav={px:p.hx,pz:p.hz,f:p.f,ad:p.ad,cx:p.hx,kor:p.hz<ZO?'A':'B',oy:1};rotaT=0}}

/* ---------- her kare ---------- */
function canliAdim(dt,hiz){if(!basla||!kat)return;hizAdim(dt,hiz);suAdim(dt,hiz);yagmurAdim(dt);bakimCiz();botTalep(dt);yaninaAdim(dt);benArac.g.visible=benArac.g.visible&&!gizle.sedye;
 for(const a of halk)if(a.silN&&!a.yol&&a.f===G.f){a.silN=0;suEkle(a.f,a.x+Math.sin(a.y)*.8,a.z+Math.cos(a.y)*.8,.8,55,1)}
 if(G.sine&&K.gk!==undefined){const s=G.sine,k=yum(Math.min(1,s.k));v1.set(s.x,s.y,s.z);kam.position.lerp(v1,Math.max(.02,k));kam.lookAt(s.bx,s.by,s.bz)}}
/* elde içecek kutusu: kemiğe takılı */
function kutuTak(r,i){if(!(i>=0)){if(r.ku)r.ku.visible=false;return}if(!r.ku){r.ku=new THREE.Mesh(gKutu[0],mGen);r.ku.castShadow=true;r.ks[BK['R Hand']].add(r.ku);r.ku.position.set(.085,-.035,.02);r.ku.rotation.set(Math.PI/2,0,0)}r.ku.visible=true;r.ku.geometry=gKutu[i]}

/* ---------- son işlem: gölge, yansıma, parlama, kenar yumuşatma ---------- */
const PY=`precision highp float;uniform sampler2D tD,tC;uniform vec2 nf,pr;uniform mat4 cw,vw;uniform vec3 kp;uniform vec4 su[6];uniform float T,yag,ktb;uniform vec2 dx;varying vec2 vUv;
float Z(float d){return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}float H(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
void main(){gl_FragColor=vec4(0.);float z=Z(texture2D(tD,vUv).x);if(z>34.)return;vec3 w=(cw*vec4(vec3((vUv*2.-1.)/pr,-1.)*z,1.)).xyz;if(abs(w.y)>.022+.0035*z)return;
vec3 r=normalize(w-kp);float c=abs(r.y);r.y=c;float dis=step(.5,ktb)*(1.-step(dx.x,w.x)*step(w.x,dx.y));
float is=0.;vec2 dl=vec2(0.);for(int i=0;i<6;i++){vec4 s=su[i];if(s.z<=0.)continue;vec2 q=w.xz-s.xy;float u=length(q)/s.z+(N(w.xz*5.+float(i)*7.)-.5)*.5;float k=smoothstep(1.,.8,u)*s.w;is=max(is,k);float d=length(q);dl+=k*q/max(d,.05)*sin(d*26.-T*5.)*.012*exp(-d*2.);}
if(dis>.5){float g=smoothstep(.42,.62,N(w.xz*.55))*yag;is=max(is,max(g,yag*.35));dl+=g*(vec2(N(w.xz*9.+T*2.),N(w.xz*9.-T*2.+5.))-.5)*.03;}
if(dis>.5&&is<.02)return;
r.xz+=dl;r=normalize(r);
float F=pow(1.-c,4.),guc=mix(.1+.16*F,.22+.7*F,is),uz=mix(5.5,20.,is);
float t=.12,t0=0.,st=.12;vec4 h=vec4(0.);for(int i=0;i<ADIM;i++){vec3 p=w+r*t,v=(vw*vec4(p,1.)).xyz;if(v.z>-.06)break;vec2 u=v.xy*pr/-v.z*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;float a=Z(texture2D(tD,u).x),e=-v.z-a;
if(e>0.){if(e<st*1.1+.12){float lo=t0,hi=t;for(int j=0;j<4;j++){float m=.5*(lo+hi);vec3 q=(vw*vec4(w+r*m,1.)).xyz;vec2 g=q.xy*pr/-q.z*.5+.5;if(-q.z>Z(texture2D(tD,g).x)){hi=m;u=g;}else lo=m;}vec2 k=smoothstep(vec2(0.),vec2(.12),u)*smoothstep(vec2(0.),vec2(.12),1.-u);vec3 q2=w+r*hi;h=vec4(texture2D(tC,u).rgb,k.x*k.y*(1.-smoothstep(uz*.35,uz,hi))*mix(1.-smoothstep(.9,2.3,q2.y),1.,is));break;}}
t0=t;st*=BUYU;t+=st;}
/* ekranda olmayan tavan: ışık panellerinin yeri belli, yansımasını hesapla */
float so=1.-smoothstep(20.,34.,z);vec3 kc=vec3(0.);float ka=0.;if(h.a<.99){if(dis>.5){kc=vec3(.72,.79,.84);ka=is;}else{vec3 q=w+r*(3.6/max(c,.08));float kz=step(16.,w.z)*step(w.z,24.)+step(32.,w.z)*step(w.z,39.),b=mix(.14,.05,is);
vec2 f=vec2(mod(q.x+.1,3.),q.z);float lx=smoothstep(-b,b,f.x)*smoothstep(1.2+b,1.2-b,f.x);float lz=0.;lz+=smoothstep(17.15-b,17.15+b,f.y)*smoothstep(17.85+b,17.85-b,f.y);lz+=smoothstep(21.15-b,21.15+b,f.y)*smoothstep(21.85+b,21.85-b,f.y);lz+=smoothstep(33.15-b,33.15+b,f.y)*smoothstep(33.85+b,33.85-b,f.y);lz+=smoothstep(36.15-b,36.15+b,f.y)*smoothstep(36.85+b,36.85-b,f.y);
float l=lx*lz*kz;kc=mix(vec3(.85,.89,.89),vec3(1.),l);ka=is;}}
float a=h.a*guc*so,e2=(1.-h.a)*ka*guc*so;gl_FragColor=vec4(h.rgb*a+kc*e2,a+e2);}`,
PB1=`precision highp float;uniform sampler2D tC;uniform vec2 px;varying vec2 vUv;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec2 o=(vec2(mod(float(i),2.),floor(float(i)*.5))*2.-1.)*px*1.5;vec3 c=texture2D(tC,vUv+o).rgb;float m=max(c.r,max(c.g,c.b));s+=c*smoothstep(.985,1.,m);}gl_FragColor=vec4(s*.25,1.);}`,
PB2=`precision highp float;uniform sampler2D tX;uniform vec2 yon;varying vec2 vUv;void main(){vec3 s=texture2D(tX,vUv).rgb*.2;s+=(texture2D(tX,vUv+yon*1.4).rgb+texture2D(tX,vUv-yon*1.4).rgb)*.17;s+=(texture2D(tX,vUv+yon*3.3).rgb+texture2D(tX,vUv-yon*3.3).rgb)*.12;s+=(texture2D(tX,vUv+yon*5.6).rgb+texture2D(tX,vUv-yon*5.6).rgb)*.075;s+=(texture2D(tX,vUv+yon*8.5).rgb+texture2D(tX,vUv-yon*8.5).rgb)*.035;gl_FragColor=vec4(s,1.);}`;
function PC2(ao){let f=PC.replace('uniform sampler2D tC,tA;','uniform sampler2D tC,tA,tR,tB;uniform float dml,T;').replace('void main(){',`float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}
vec2 damla(vec2 u){vec2 g=u*vec2(9.,6.),i=floor(g),f=fract(g)-.5;float a=h1(i),q=fract(T*.13+a*7.);vec2 c=(vec2(h1(i+3.),h1(i+9.))-.5)*.6;c.y+=(.5-q)*.35*step(.6,a);vec2 d=(f-c)*vec2(1.,1.5);float r=.05+.09*h1(i+5.),l=length(d);return step(.55,h1(i+floor(T*.13+a*7.)))*smoothstep(r,0.,l)*(1.-q)*d*-1.6;}
void main(){vec2 U=vUv+(dml>.01?damla(vUv)*dml:vec2(0.));`);const i=f.indexOf('vec2 U=')+10;f=f.slice(0,i)+f.slice(i).replace(/vUv/g,(m,o,t)=>o<70?m:'U');
 if(!ao){const a=f.indexOf('float ao=0.;'),b=f.indexOf('ao/=9.;')+7;f=f.slice(0,a)+'float ao=1.;'+f.slice(b)}
 return f.replace('k*=ao;','k*=ao;vec4 yR=texture2D(tR,U)*.4;for(int i=0;i<4;i++){vec2 o=(vec2(mod(float(i),2.),floor(float(i)*.5))*2.-1.)*px*1.6;yR+=texture2D(tR,U+o)*.15;}k=k*(1.-yR.a)+yR.rgb;').replace('vec2 q=vUv-.5','vec2 q=U-.5').replace('gl_FragColor=vec4(k,1.);','vec3 pr_=texture2D(tB,U).rgb*.34;k=k+pr_*(1.-k*.8);gl_FragColor=vec4(k,1.);')}
const pp0=ppKur,ppB0=ppBoyut;
function efKur(){if(PP.ef!==undefined)return PP.ef;if(!pp0())return PP.ef=false;try{const o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false},rt=()=>new THREE.WebGLRenderTarget(8,8,o);PP.ry=rt();PP.b1=rt();PP.b2=rt();Object.assign(PP.u,{tR:{value:PP.ry.texture},tB:{value:PP.b1.texture},tX:{value:null},yon:{value:new THREE.Vector2},cw:{value:new THREE.Matrix4},vw:{value:new THREE.Matrix4},kp:{value:new THREE.Vector3},su:{value:[...Array(6)].map(()=>new THREE.Vector4)},T:{value:0},yag:{value:0},ktb:{value:0},dx:{value:new THREE.Vector2(15,DX1+1)},dml:{value:0}});
 const sm=(f,d)=>new THREE.ShaderMaterial({uniforms:PP.u,vertexShader:PV,fragmentShader:f,defines:d||{},depthTest:false,depthWrite:false});PP.mY=sm(PY,{ADIM:22,BUYU:'1.16'});PP.mYa=sm(PY,{ADIM:16,BUYU:'1.2'});PP.mB1=sm(PB1);PP.mB2=sm(PB2);PP.mCa=sm(PC2(1));PP.mCy=sm(PC2(0));PP.ef=true;ppBoyut()}catch(e){console.warn(e);PP.ef=false}return PP.ef}
ppBoyut=function(){ppB0();if(!PP.ef)return;const s=cizer.getDrawingBufferSize(new THREE.Vector2),b=q=>Math.max(1,Math.round(q));PP.ry.setSize(b(s.x/1.5),b(s.y/1.5));PP.b1.setSize(b(s.x/5),b(s.y/5));PP.b2.setSize(b(s.x/5),b(s.y/5))};
const gec=(m,rt)=>{PP.q.material=m;cizer.setRenderTarget(rt);cizer.render(PP.s,PP.k)};
const ciz0=cizKare,efAcik=()=>K.ef===1||K.ef===undefined&&K.gk>1;
cizKare=function(){if(K.gk<1||!efAcik()||!efKur())return ciz0();const u=PP.u,e=kam.projectionMatrix.elements,y=K.gk>1;u.nf.value.set(kam.near,kam.far);u.pr.value.set(e[0],e[5]);kam.updateMatrixWorld();u.cw.value.copy(kam.matrixWorld);u.vw.value.copy(kam.matrixWorldInverse);u.kp.value.setFromMatrixPosition(kam.matrixWorld);u.T.value=T%600;u.ktb.value=G.f===1||G.f===CT?1:0;if(G.f===CT)u.dx.value.set(-99,-98);else u.dx.value.set(15,DX1+1);u.yag.value=yagK;
 const dis=G.f===CT||G.f===1&&disMi_(G.x,G.z,G.f);u.dml.value+=((dis&&!G.sine?yagK:0)*.5-u.dml.value)*.03;u.su.value.forEach((v,i)=>{const s=suA[i];s?v.set(s.x,s.z,s.r,s.k):v.set(0,0,0,0)});
 cizer.setRenderTarget(PP.rt);cizer.render(sahne,kam);if(y)gec(PP.mA,PP.ao);gec(y?PP.mY:PP.mYa,PP.ry);gec(PP.mB1,PP.b1);u.tX.value=PP.b1.texture;u.yon.value.set(1/PP.b1.width,0);gec(PP.mB2,PP.b2);u.tX.value=PP.b2.texture;u.yon.value.set(0,1/PP.b1.height);gec(PP.mB2,PP.b1);gec(y?PP.mCa:PP.mCy,null);
 /* telefonda gölgelendirici derlenmezse ekran kararmasın: düz çizime dön */
 if(!PP.dn){PP.dn=1;if(cizer.info.programs.some(q=>q.diagnostics&&q.diagnostics.runnable===false)){PP.ef=false;K.ef=0;cizer.setRenderTarget(null);cizer.render(sahne,kam)}}};

const cm0=CIZ.menu;CIZ.menu=p=>cm0(p).replace(/(<button data-a="ay:ses")/,dug('ay:ef','Yansıma ve parlama','Zemin yansıması ve ışık parlaması. Bozuk görünürse kapat',efAcik()?'Açık':'Kapalı')+'$1');
const ay0=ISLEM.ay;ISLEM.ay=k=>{if(k==='ef'){K.ef=efAcik()?0:1;kaydet();ayarla();return pciz()}ay0(k)};

/* ---------- akıcılık ---------- */
const kamY=new THREE.Vector3(0,0,1);let fov0=0,fovK=0;
function rigGor(r,a,dt){const m=r.r.m;if(!m)return dt;const cx=a.x-kam.position.x,cz=a.z-kam.position.z,cd=Math.hypot(cx,cz),v=cd<3||!!AY.o||(cx*kamY.x+cz*kamY.z)>cd*.3;m.visible=v;m.castShadow=cd<9;if(!v){r.r.ilk=1;r.bk=0;return 0}if(cd>13){r.bk=(r.bk||0)+dt;r.sy=(r.sy|0)+1;if(r.sy&1)return 0;const d=r.bk;r.bk=0;return d}r.bk=0;return dt}
/* kapısı kapalı, uzaktaki odanın içi çizilmez */
function icGor(q,o){if(q===o||q.u<6)return true;if(q.kp)return(q.ka[0]>.01||q.ka[1]>.01)&&q.u<26||q.kt==='c'&&q.u<20;if(q.ak)return q.aac>.01;return q.u<20}
function hizAdim(dt,hiz){if((gir.bx||gir.by)&&!pano)bakis(gir.bx*dt*470,gir.by*dt*240,.0052);if(!hizAdim.b&&benRig&&G.mod!=='izle'){hizAdim.b=1;try{giyOzel(benRig,G.mod==='personel'?K.mes:8,K.gor=gorTemiz(K.gor))}catch(e){}}kam.getWorldDirection(kamY);kamY.y=0;if(kamY.lengthSq()<1e-4)kamY.set(Math.sin(G.y),0,Math.cos(G.y));else kamY.normalize();aynaSec();
 /* koşarken görüş açısı hafif genişler */
 fovK+=((G.ks&&hiz>4.4?1:0)-fovK)*Math.min(1,dt*4);{const hd=(kam.fv||kam.fov)+fovK*7;if(Math.abs(kam.fov-hd)>.02){kam.fov=hd;kam.updateProjectionMatrix()}}
 if(gir.kos&&G.en<=1.5&&!sur()){gir.kos=0;$('kos').classList.remove('on');msj('Nefesin tükendi. Biraz yürü, enerjin dolsun')}}
/* dokunmatik: bir parmak yürütürken öbür parmakla basılan düğme de çalışsın */
{const SEC='#kos,#zil,#isl,#cekit,#oto';let sonD=0,sonE=null;
 addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'||!basla)return;const b=e.target.closest&&e.target.closest(SEC);if(!b||b.hidden)return;e.preventDefault();sonD=performance.now();sonE=b;b.click()},true);
 addEventListener('click',e=>{if(e.isTrusted&&sonE&&e.target.closest&&e.target.closest(SEC)===sonE&&performance.now()-sonD<900){e.stopImmediatePropagation();e.preventDefault()}},true)}

/* ---------- asansör aynası: sahne aynanın arkasındaki sanal kameradan bir kez daha çizilir ---------- */
const AY={o:null,rt:null,m:null,kam:new THREE.PerspectiveCamera(),tm:new THREE.Matrix4()},ayV=[...Array(6)].map(()=>new THREE.Vector3()),ayR=new THREE.Matrix4(),ayP=new THREE.Plane(),ayC=new THREE.Vector4(),ayQ=new THREE.Vector4();
function aynaKur(){const n=[384,512,768][K.gk]||512;AY.rt=new THREE.WebGLRenderTarget(n,Math.round(n*1.46/1.9),{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,encoding:THREE.sRGBEncoding});
 AY.m=new THREE.ShaderMaterial({uniforms:{t:{value:AY.rt.texture},tm:{value:AY.tm}},vertexShader:'uniform mat4 tm;varying vec4 u;varying vec2 k;void main(){k=uv;u=tm*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;varying vec4 u;varying vec2 k;void main(){vec3 c=texture2DProj(t,u).rgb;vec2 e=smoothstep(vec2(0.),vec2(.012,.016),k)*smoothstep(vec2(0.),vec2(.012,.016),1.-k);gl_FragColor=vec4((c*vec3(.93,.96,.96)+.012)*mix(.72,1.,e.x*e.y),1.);}'})}
function aynaSec(){if(!kat)return;const o=odaBul(G.f,G.x,G.z);let e=o&&o.tip==='asa'&&o.g&&o.ay?o:null;if(!e)for(const q of kat.od)if(q.tip==='asa'&&q.g&&q.g.visible&&q.ay&&q.aac>.05&&q.u<9){e=q;break}
 if(e!==AY.o){if(AY.o&&AY.o.ay)AY.o.ay.material=mAynaB;AY.o=e;if(e){if(!AY.rt)aynaKur();e.ay.material=AY.m}}}
function aynaCiz(){const o=AY.o;if(!o||!o.ay||!o.g||!o.ay.parent)return;const m=o.ay,c=kam,[rp,cp,nr,vw,lp,tg]=ayV,v=AY.kam;sahne.updateMatrixWorld();rp.setFromMatrixPosition(m.matrixWorld);cp.setFromMatrixPosition(c.matrixWorld);ayR.extractRotation(m.matrixWorld);nr.set(0,0,1).applyMatrix4(ayR);vw.subVectors(rp,cp);if(vw.dot(nr)>0)return;vw.reflect(nr).negate().add(rp);ayR.extractRotation(c.matrixWorld);lp.set(0,0,-1).applyMatrix4(ayR).add(cp);tg.subVectors(rp,lp).reflect(nr).negate().add(rp);
 v.position.copy(vw);v.up.set(0,1,0).applyMatrix4(ayR).reflect(nr);v.lookAt(tg);v.near=c.near;v.far=c.far;v.updateMatrixWorld();v.projectionMatrix.copy(c.projectionMatrix);
 AY.tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse).multiply(m.matrixWorld);
 /* aynanın arkasındaki duvar görüntüye girmesin: yakın düzlem ayna yüzeyine yatırılır */
 ayP.setFromNormalAndCoplanarPoint(nr,rp).applyMatrix4(v.matrixWorldInverse);ayC.set(ayP.normal.x,ayP.normal.y,ayP.normal.z,ayP.constant);const pe=v.projectionMatrix.elements;ayQ.set((Math.sign(ayC.x)+pe[8])/pe[0],(Math.sign(ayC.y)+pe[9])/pe[5],-1,(1+pe[10])/pe[14]);ayC.multiplyScalar(2/ayC.dot(ayQ));pe[2]=ayC.x;pe[6]=ayC.y;pe[10]=ayC.z+1-.003;pe[14]=ayC.w;
 const bv=benRig.g.visible,eg=eller.map(e=>e.h.visible),es=[];benRig.g.visible=G.mod!=='izle';eller.forEach(e=>e.h.visible=false);for(const k in esM)if(esM[k].visible){es.push(esM[k]);esM[k].visible=false}m.visible=false;
 cizer.setRenderTarget(AY.rt);cizer.render(sahne,v);cizer.setRenderTarget(null);
 m.visible=true;benRig.g.visible=bv;eller.forEach((e,i)=>e.h.visible=eg[i]);es.forEach(q=>q.visible=true)}
let kareN=0;const ciz1=cizKare;
cizKare=function(){kareN++;cizer.shadowMap.autoUpdate=false;cizer.shadowMap.needsUpdate=K.gk>1||!!AY.o||(kareN&1)===0;aynaCiz();ciz1()};
/* asansör: kabine girilir, kapı kapanır, yolculuk aynanın karşısında geçer */
asansorGit=function*(f){const o=odaBul(G.f,G.x,G.z),b=o.b,zi=G.ar?3.35:4.3;o.acik=1;bip(880,.2);yield*bekle(.9);const p=LP(o,0,zi);if(G.cek){G.cek=0;G.y=G.a}const d=LP(o,0,G.ar?1.5:2);yield*yuru(d[0],d[1],o.a,0);yield*yuru(p[0],p[1],o.a,-.04,1.3);o.acik=0;yield*bekle(1.2);
 const e=$('asa'),n=Math.abs(f-G.f),f0=G.f,y=Math.sign(f-f0),P0=G.p;e.classList.add('kab');e.hidden=false;e.style.opacity=1;
 for(let i=0;i<=n;i++){e.querySelector('b').textContent=KK[f0+i*y];e.querySelector('span').textContent=(i<n?(y>0?'▲ ':'▼ '):'')+KAT[f0+i*y];if(i<n){motor(.9,.05);yield*tw(unvan()>1?.55:.85,k=>{G.p=P0+Math.sin(k*38)*.0022})}}
 katDegis(f);const q=asansor(f,b),r=LP(q,0,zi);G.x=r[0];G.z=r[1];G.y=G.a=q.a;G.p=P0;yakinKur(G.x,G.z,8);q.acik=0;q.aac=0;aynaSec();bip(300+n*40,.3,'sine',.02);yield*bekle(.5);melodi(1046,784);
 if(G.ar){e.classList.remove('kab');e.style.opacity=0;yield*tw(.25,k=>e.style.opacity=k);const r2=LP(q,0,5.45);G.x=r2[0];G.z=r2[1];G.y=G.a=q.a+Math.PI;q.acik=1;yield*tw(.3,k=>e.style.opacity=1-k)}
 else{e.hidden=true;yield*tw(.8,k=>{G.y=q.a+Math.PI*k});q.acik=1}
 e.hidden=true;e.classList.remove('kab');e.style.opacity=0;yield*bekle(.6);const s=LP(q,0,G.ar?3.6:1.8);yield*yuru(s[0],s[1],q.a+Math.PI,0,1.1);setTimeout(()=>q.acik=0,3500);msj(KAT[f])};

/* menü: çalışma alanı */
{const cm1=CIZ.menu;CIZ.menu=p=>{let s=cm1(p);if(G.mod==='personel'&&K.mes<4)s=s.replace(/(<button data-a="ay:ef")/,dug('ay:alan','Çalışma alanı',ALANA[alanim()],ALAN[alanim()])+'$1');return s};
 const ay1=ISLEM.ay;ISLEM.ay=k=>{if(k==='alan'){K.alan=((K.alan|0)+1)%6;kaydet();msj('Çalışma alanın: '+ALAN[alanim()],'iyi');return pciz()}ay1(k)}}
