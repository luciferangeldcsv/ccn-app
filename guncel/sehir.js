'use strict';
/* Bahşiş, protokol ziyareti, bina dış görünüşü ve şehir hayatı */
K.sh=Object.assign({ev:0,araba:0,moral:60,sarhos:0,sig:0,ick:0,yemek:0,bah:0},K.sh||{});
const SH=K.sh,tl=n=>Math.round(n).toLocaleString('tr')+' ₺';

/* ---------- bahşiş ---------- */
const bahsis=kal=>{const u=Math.random();return kis(Math.round((10+990*u*u*u*(.5+kal/200)*(SH.moral>=70?1.2:1))/10)*10,10,1000)};
const bitir0=bitir;
bitir=function(t,ek){const b=B[t.id]||{kal:80},kal=kis(b.kal,0,100),zam=t.s>0;bitir0(t,ek);let p=0,kim='Hasta yakını';
 if(t.vip){p=2000;kim=(t.vipAd||'Protokol')+' heyeti'}
 else if(t.tip==='nak'){const h=ODA[t.r[1]].tip,ol=h==='kayit'?.8:h==='servis'||h==='ybu'?.5:h==='morg'?0:.22;if(Math.random()<ol*(zam?1:.4)*(kal>50?1:.4))p=bahsis(kal);if(h==='kayit')kim='Taburcu olan hasta'}
 else if(['don','amb','hel','yol'].includes(t.tip)){if(Math.random()<.18*(kal>50?1:.3))p=bahsis(kal);if(t.tip==='yol')kim='Yolcular'}
 if(p)setTimeout(()=>{K.para+=p;SH.bah+=p;G.ist.bah=(G.ist.bah||0)+p;kaydet();bip(1318,.08,'triangle',.06);setTimeout(()=>bip(1760,.16,'triangle',.06),90);msj(kim+' '+tl(p)+' bahşiş verdi','iyi');gunluk('Bahşiş: '+tl(p)+', '+kim)},2000)};
{const r0=CIZ.rapor;CIZ.rapor=p=>r0(p).replace('<p>',`<p>Bu vardiyada bahşiş: <b>${tl(G.ist.bah||0)}</b>. Cebindeki para: <b>${tl(K.para)}</b>.</p><p>`).replace('<button data-a="p:cik">',dug('p:sehir','Şehre çık','Ev, market, eğlence')+'<button data-a="p:cik">')}

/* ---------- protokol ziyareti: vali ya da cumhurbaşkanı, korumalarıyla ---------- */
const VIPIS=['Protokol refakati','Heyeti Ana Giriş’teki danışmada karşıla, ziyaret edeceği odaya kadar eşlik et. Korumalar peşinden gelir.',[['kayit','vipAl','','Heyeti karşıla'],['servis','vipVer','','Ziyaret odasına kadar eşlik et']],1];
let vip=null,vipT=rnd(140,260);
function vipKur(){const o=enYakin('kayit',{f:1,cx:DX1-12,kor:'A'}),mk=(mes,ad)=>{const a=kisiYap(mes,o,0,-1);a.vp=1;a.bot=99;a.ad=ad;a.kad=0;a.ort=-1;a.f=9;a.yol=null;return a};vip={o,d:0,t:0,uye:[mk(6,'Sayın Vali'),mk(4,'Koruma'),mk(4,'Koruma'),mk(4,'Koruma')]}}
function vipBasla(){if(!vip)vipKur();if(vip.d)return;const cb=Math.random()<.3,ad=cb?'Sayın Cumhurbaşkanı':'Sayın Vali',h=sec(odalar.filter(q=>q.tip==='servis'&&q.f>=3&&hastaOf(q.id)))||odalar.find(q=>q.tip==='servis');if(!h)return;
 const t=isEkle(D,{m:K.mes,tip:'is',vip:1,vipAd:ad,n:0,r:[vip.o.id,h.id],k:hastaOf(h.id)||null,x:0,e:'',o:1});t.s=t.top=520;vip.t=t.id;vip.d=1;vip.uye[0].ad=ad;const d=durak(vip.o);vip.uye.forEach((a,i)=>{a.f=1;a.gz=0;a.x=d.px+[0,-1,1,0][i]*.9;a.z=d.pz+(vip.o.kor==='A'?1:-1)*[.6,1.5,1.5,2.4][i]*-1;a.y=0;a.hz=0;a.zp=''});rT=0;
 anons('Protokol ziyareti. '+ad+' hastanemizde. Ana Giriş’te karşılama yapılacaktır.')}
function vipBit(){vip.d=0;vip.t=0;for(const a of vip.uye){a.f=9;a.gz=1}rT=0}
function vipAdim(a,dt){a.yol=null;a.kon=0;a.gz=0;const i=vip.uye.indexOf(a);if(vip.d!==2){a.hz=0;if(a.f===G.f)a.y=la(a.y,Math.atan2(G.x-a.x,G.z-a.z),Math.min(1,dt*3));return}
 a.f=G.f;const of=[[0,-1.4],[-.9,-2.3],[.9,-2.3],[0,-3.2]][i],sx=Math.sin(G.y),cx=Math.cos(G.y);let tx=G.x+sx*of[1]+cx*of[0],tz=G.z+cx*of[1]-sx*of[0];if(dolu(G.f,Math.floor(tx),Math.floor(tz))){tx=G.x+sx*of[1]*.55;tz=G.z+cx*of[1]*.55}
 const dx=tx-a.x,dz=tz-a.z,d=Math.hypot(dx,dz);if(d>10){a.x=tx;a.z=tz;a.hz=0;return}const v=Math.min(6.6,d*3);if(d>.08){a.x+=dx/d*v*dt;a.z+=dz/d*v*dt}a.hz=d>.2?v:0;a.y=la(a.y,d>.4?Math.atan2(dx,dz):G.y,Math.min(1,dt*8))}
IS.vipAl=function*(t,o){const a=vip&&vip.uye[0];if(!a||vip.t!==t.id){this.sonra(t);return}const y=Math.atan2(a.x-G.x,a.z-G.z),u=Math.hypot(a.x-G.x,a.z-G.z);yield*yuru(a.x-Math.sin(y)*1.5,a.z-Math.cos(y)*1.5,y,-.03,kis(u/3,.5,2.2));benSoz='Hoş geldiniz efendim. Buyurun, size eşlik edeyim.';benT=3;yield*bekle(1.8);a.soz='Teşekkür ederim. Hastalarımızı ziyaret edeceğiz.';a.st=3.2;yield*bekle(2);for(const k of vip.uye.slice(1)){k.soz='Yolu açık tutun.';k.st=2;break}vip.d=2;this.sonra(t)};
IS.vipVer=function*(t,o){const a=vip&&vip.uye[0];if(a&&vip.t===t.id){let s=0;while(s<6&&Math.hypot(a.x-G.x,a.z-G.z)>3.5)s+=yield;vip.d=3;vip.bt=22;a.soz='Geçmiş olsun. Emeğinize sağlık, bu sizin.';a.st=3.6;yield*bekle(2.4);benSoz='Sağ olun efendim.';benT=2}this.sonra(t)};

/* ---------- bina dışı: iki katlı ana kütle, altı kule, tüp geçitler ---------- */
function disKur(){const P_=[],x0=15,x1=DX1+1,cx0=(x0+x1)/2;
 P_.push(['b','#e4e1d6',x1-x0,3.6,44,cx0,6.9,27],['b','#0f4548',x1-x0+.4,.4,44.4,cx0,8.8,27],['b','#2d4a5c',x1-x0+.1,1.3,40,cx0,6.9,27],['b','#2d4a5c',x1-x0-6,1.3,44.1,cx0,6.9,27]);
 for(let i=0;i<3;i++){const a=BX[1+2*i]+5,b=BX[1+2*i]+91,cx=(a+b)/2,w=b-a;
  for(const[z,kz]of[[13.5,0],[40.5,1]]){const rk=KRK[CIFT[i][kz]];P_.push(['b','#ece9df',w,17.4,16,cx,17.7,z],['b',rk,w+.3,.6,16.3,cx,26.5,z],['b',rk,w+.3,.45,16.3,cx,9.3,z]);for(let k=0;k<4;k++)P_.push(['b','#2d4a5c',w-4,1.6,16.12,cx,11.4+k*3.9,z],['b','#2d4a5c',w+.12,1.6,12.5,cx,11.4+k*3.9,z])}
  P_.push(['b','#8fc3d4',5,3,11.2,cx-w/4,12.2,27],['b','#8fc3d4',5,3,11.2,cx+w/4,12.2,27],['b','#d5dadb',5.3,.25,11.3,cx-w/4,13.8,27],['b','#d5dadb',5.3,.25,11.3,cx+w/4,13.8,27]);
  if(i<2)for(const z of[13.5,40.5])P_.push(['b','#8fc3d4',10.2,3,4.6,b+5,12.2,z],['b','#d5dadb',10.3,.25,4.9,b+5,13.8,z])}
 /* ana giriş saçağı ve otobüs durağı */
 P_.push(['b','#0f4548',7,.5,13,DX1+4.6,5.4,18.5],['b','#e8eceb',6.6,.12,12.6,DX1+4.6,5.08,18.5],['c','#5b6668',.12,2.6,.12,DX1+11.2,1.3,23.4],['c','#5b6668',.12,2.6,.12,DX1+11.2,1.3,26.6],['b','#2f6c9e',.9,.12,3.8,DX1+11,2.62,25],['b','#8fc3d4',.06,1.6,3.2,DX1+11.55,1.5,25],['r','#b98c5c',.45,.06,2.6,DX1+11.1,.46,25],['r','#5b6668',.4,.44,.06,DX1+11.1,.22,23.9],['r','#5b6668',.4,.44,.06,DX1+11.1,.22,26.1]);
 const m=new THREE.Mesh(geoYap(P_),mGen);m.frustumCulled=false;kat.g.add(m);
 const t=yazi('ŞEHİR HASTANESİ',9.5,1.3,'#0f4548','#ffffff',.7);t.position.set(DX1+8.14,5.4,18.5);t.rotation.y=Math.PI/2;const u=yazi('Şehir otobüsü',2.6,.46,'#2f6c9e','#ffffff',.7);u.position.set(DX1+10.5,2.62,25);u.rotation.y=-Math.PI/2;kat.g.add(t,u)}
{const kk0=katKur;katKur=function(f){kk0(f);if(f===1)try{disKur()}catch(e){console.warn(e)}}}

/* ---------- şehir ---------- */
const EV=[['Hastane misafirhanesi',0,0,'Ücretsiz ranza. Dinlendirir ama moral bozar'],['Kiralık 1+1',350,0,'Günlük kira 350 ₺'],['Kiralık 3+1',700,0,'Günlük kira 700 ₺'],['Kendi evin, 2+1 daire',0,450000,'Kira yok'],['Kendi evin, bahçeli villa',0,2500000,'Kira yok']],
 ARABA=[['Araban yok, otobüse biniyorsun',0],['İkinci el hatchback',150000],['Sedan',420000],['SUV',1100000]];
const saatGec=dk=>{iste('saat',{v:dk});katIsik()},moral=v=>SH.moral=kis(SH.moral+v,0,100),ode=n=>{if(K.para<n)return false;K.para-=n;return true};
const YER=[['ev','Evin',()=>EV[SH.ev][0]],['market','Market','Yemek, sigara, içki'],['bar','Bar','Bir iki kadeh'],['pavyon','Pavyon','Canlı müzik, masa'],['kulup','Striptiz kulübü','Gece gösterisi'],['kumar','Kumarhane','Rulet, slot, zar'],['emlak','Emlakçı','Ev kirala ya da satın al'],['galeri','Oto galeri','Araba al']];
CIZ.sehir=p=>{const y=p.y||'ana',ust=`<h2>${y==='ana'?'Şehir':YER.find(q=>q[0]===y)[1]}</h2><div class="istem">Saat <b>${saatS()}</b> · Cebinde <b>${tl(K.para)}</b> · Moral <b>%${SH.moral|0}</b>${SH.sarhos>25?' · <b>'+(SH.sarhos>60?'Sarhoşsun':'Çakırkeyifsin')+'</b>':''}</div>${p.m?`<p><b>${kacis(p.m)}</b></p>`:''}`,geri=`<button data-a="sh:git:ana">Şehre dön</button>`,B_=(a,s,alt,f)=>dug('sh:'+a,s,alt,f?tl(f):'');
 if(y==='ana')return ust+(G.kart?'<p>Mesain sürüyor. Vardiya bitmeden yalnızca markete gidebilirsin.</p>':'')+`<div class="sec">${YER.filter(q=>!G.kart||q[0]==='market').map(q=>dug('sh:git:'+q[0],q[1],typeof q[2]==='function'?q[2]():q[2])).join('')}</div><p>${ARABA[SH.araba][0]}.</p>${ana('kapat','Hastaneye dön')}`;
 let s='';
 if(y==='ev')s=B_('uyu','Uyu, sabah 07.00’ye kadar',EV[SH.ev][3],EV[SH.ev][1])+(SH.yemek?B_('ye','Yemek ye','Dolapta '+SH.yemek+' öğün var'):'')+(SH.ick?B_('ic','Bir kadeh iç','Evde '+SH.ick+' kadeh var'):'')+(SH.sig?B_('sig','Balkonda sigara iç',SH.sig+' dal kaldı'):'');
 if(y==='market')s=B_('al:yemek','Hazır yemek','3 öğün',450)+B_('al:sig','Sigara','1 paket, 20 dal',95)+B_('al:bira','Bira','6’lı',480)+B_('al:raki','Rakı','Büyük şişe',950);
 if(y==='bar')s=B_('bar:1','Bira',' ',180)+B_('bar:2','Kokteyl',' ',350)+B_('bar:3','Arkadaşlara ısmarla','Herkese birer tane',1400);
 if(y==='pavyon')s=B_('pav:1','Masa aç','Meze, içki, canlı fasıl. 3 saat',3000)+B_('pav:2','Assoliste çiçek gönder',' ',1000)+B_('pav:3','İstek şarkı yaptır',' ',500);
 if(y==='kulup')s=B_('klp:1','Giriş ve bir içki','Sahne gösterisini izlersin. 2 saat',1500)+B_('klp:2','Sahne önü masa','Gösteri, ikram dahil',4000);
 if(y==='kumar')s=`<p>Bahis: ${[100,500,2000,10000].map(b=>`<button data-a="sh:bahis:${b}" class="${(p.b||100)===b?'on':''}">${tl(b)}</button>`).join(' ')}</p>`+B_('rul:k','Rulet: kırmızı','Tutarsa 2 katı')+B_('rul:s','Rulet: siyah','Tutarsa 2 katı')+B_('rul:n','Rulet: tek sayı','Tutarsa 36 katı')+B_('slot','Slot makinesi','Üçü tutarsa 20 katı')+B_('zar','Barbut','Zar at, büyük atan alır');
 if(y==='emlak')s=EV.slice(1).map((e,i)=>SH.ev===i+1?`<div class="istem">Şu an burada oturuyorsun: <b>${e[0]}</b></div>`:B_('ev:'+(i+1),e[0],e[2]?'Satın al':e[3],e[2]||e[1])).join('');
 if(y==='galeri')s=ARABA.slice(1).map((a,i)=>SH.araba===i+1?`<div class="istem">Senin araban: <b>${a[0]}</b></div>`:B_('ar:'+(i+1),a[0],SH.araba>i+1?'Daha iyisi var':'Satın al',a[1])).join('');
 return ust+`<div class="sec">${s}</div>${geri}`};
function sehirIs(a){const p=pano,[k,v]=a.split(':');let m='';const yok='Paran yetmiyor.';
 if(k==='git'){p.y=v;p.m='';return}if(k==='bahis'){p.b=+v;return}
 if(k==='uyu'){const kira=EV[SH.ev][1];if(kira&&!ode(kira)){SH.ev=0;m='Kirayı ödeyemedin, ev sahibi çıkardı. Misafirhaneye döndün.'}else{const dk=((420-D.s)%1440+1440)%1440||1440;saatGec(dk);G.en=100;const ak=SH.sarhos>50;moral(SH.ev?6+SH.ev*3:-4);if(SH.araba)moral(2);SH.sarhos=0;m=(kira?tl(kira)+' kira ödedin. ':'')+(ak?'Başın çatlıyor ama uyudun.':'İyi uyudun.')+' Saat 07.00.';if(ak)G.en=70}}
 else if(k==='ye'){SH.yemek--;G.en=Math.min(100,G.en+40);moral(3);saatGec(30);m='Karnın doydu.'}
 else if(k==='ic'){SH.ick--;moral(5);SH.sarhos=Math.min(100,SH.sarhos+14);saatGec(30);m='Bir kadeh içtin.'}
 else if(k==='sig'){SH.sig--;moral(3);G.en=Math.max(0,G.en-3);saatGec(8);m='Bir sigara içtin.'}
 else if(k==='al'){const[f,ad]={yemek:[450,'Yemek aldın.'],sig:[95,'Bir paket sigara aldın.'],bira:[480,'Altı bira aldın.'],raki:[950,'Bir büyük rakı aldın.']}[v];if(!ode(f))m=yok;else{if(v==='yemek')SH.yemek+=3;if(v==='sig')SH.sig+=20;if(v==='bira')SH.ick+=6;if(v==='raki')SH.ick+=10;saatGec(10);m=ad}}
 else if(k==='bar'){const[f,mo,sa,ad]=[[180,4,12,'Biran geldi.'],[350,7,20,'Kokteylini yudumladın.'],[1400,14,16,'Masa sana kadeh kaldırdı.']][v-1];if(!ode(f))m=yok;else{moral(mo);SH.sarhos=Math.min(100,SH.sarhos+sa);saatGec(45);m=ad}}
 else if(k==='pav'){const[f,mo,sa,dk,ad]=[[3000,18,30,180,'Fasıl güzeldi, gece uzadı.'],[1000,7,0,10,'Assolist sahneden selam gönderdi.'],[500,5,0,10,'İstek şarkın çalındı.']][v-1];if(!ode(f))m=yok;else{moral(mo);SH.sarhos=Math.min(100,SH.sarhos+sa);saatGec(dk);m=ad}}
 else if(k==='klp'){const[f,mo,sa,ad]=[[1500,12,14,'Gösteriyi izledin.'],[4000,22,26,'Sahne önünden gösteriyi izledin.']][v-1];if(!ode(f))m=yok;else{moral(mo);SH.sarhos=Math.min(100,SH.sarhos+sa);saatGec(120);m=ad}}
 else if(k==='rul'||k==='slot'||k==='zar'){const b=p.b||100;if(!ode(b))m=yok;else{saatGec(6);let kz=0;
   if(k==='rul'){const n=tam(0,36),kr=n&&[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(n),r=n?(kr?'kırmızı':'siyah'):'yeşil';if(v==='n'){const sn=tam(0,36);kz=sn===n?b*36:0;m=`Sayın ${sn}, top ${n} ${r}. `}else{kz=(v==='k'?kr:n&&!kr)?b*2:0;m=`Top ${n} ${r}. `}}
   else if(k==='slot'){const S=['Kiraz','Limon','Çan','Yedi'],a=[sec(S),sec(S),sec(S)];kz=a[0]===a[1]&&a[1]===a[2]?b*(a[0]==='Yedi'?20:10):a[0]===a[1]||a[1]===a[2]?b*1.5:0;m=a.join(' · ')+'. '}
   else{const s=tam(1,6)+tam(1,6),o=tam(1,6)+tam(1,6);kz=s>o?b*2:s===o?b*.95:0;m=`Sen ${s}, karşı taraf ${o}. `}
   K.para+=Math.round(kz);moral(kz>b?4:kz?0:-3);m+=kz>b?'Kazandın: '+tl(kz-b):kz?'Başa baş, '+tl(kz)+' geri aldın':'Kaybettin: '+tl(b);bip(kz>b?1318:196,.14,'triangle',.06)}}
 else if(k==='ev'){const e=EV[+v],f=e[2]||e[1];if(!ode(f))m=yok;else{SH.ev=+v;moral(e[2]?25:8);m=e[2]?'Tapu senin. Hayırlı olsun!':'Sözleşmeyi imzaladın, ilk günün kirasını ödedin.'}}
 else if(k==='ar'){const a=ARABA[+v];if(SH.araba>=+v)m='Daha iyisi zaten sende.';else if(!ode(a[1]))m=yok;else{SH.araba=+v;moral(15);m='Anahtar senin. Hayırlı olsun!'}}
 p.m=m;kaydet()}
ISLEM.sh=a=>{sehirIs(a);pciz()};
{const cm2=CIZ.menu;CIZ.menu=p=>cm2(p).replace(/(<button data-a="ay:ef")/,dug('p:sehir','Şehir','Ev, market, eğlence. Cebinde '+tl(K.para))+'$1');
 const yp1=yapilabilir;yapilabilir=function(){const r=yp1();if(r||seq||pano||G.ar||G.pt||G.f!==1||G.x<DX1+8.6)return r;return{s:'Şehre çık',f(){ac({n:'sehir'})}}};
 const mb0=mesaiBas;mesaiBas=function(){mb0();if(SH.sarhos>40){G.en=55;msj('Akşamdan kalmasın, enerjin düşük başladı','kotu')}vipT=rnd(140,260)}}
function sehirAdim(dt){if(!basla||!kat)return;if(G.mod==='personel'&&G.kart&&host()&&!(G.mola>0)&&(vipT-=dt)<0){vipT=rnd(460,760);vipBasla()}
 if(vip&&vip.d){const t=D.isler.find(q=>q.id===vip.t);if(vip.d===3){if((vip.bt-=dt)<0)vipBit()}else if(!t||t.kim&&t.kim!==ben)vipBit()}}
{const ca0=canliAdim;canliAdim=function(dt,hiz){ca0(dt,hiz);sehirAdim(dt)}}

/* ---------- tokat: istediğin kişiye atarsın, şikayet edilir, anında ceza kesilir ---------- */
const TOKS=['Ne yapıyorsun sen!','Ayıp, ayıp! Şikayet edeceğim seni!','Hop, ne oluyor!','Güvenlik! Güvenlik!','El kaldırmak ha? Başhekime gidiyorum.','Delirdin mi sen!'];
function*tokatla(a){const y=Math.atan2(a.x-G.x,a.z-G.z),u=Math.hypot(a.x-G.x,a.z-G.z);yield*yuru(a.x-Math.sin(y)*.85,a.z-Math.cos(y)*.85,y,-.02,kis(u/3,.25,.7));a.kon=4.5;a.yol=null;a.hz=0;a.y=y+Math.PI;
 const e=eller[1];e.ozel=V3(.42,-.1,-.45);bPoz='salla';yield*tw(.18,k=>e.ozel.set(.42+.12*k,-.1+.14*k,-.45+.1*k));yield*tw(.1,k=>e.ozel.set(.54-.8*k,.04-.05*k,-.35-.33*k));
 hisir(.1,2400,.25);bip(230,.09,'square',.1,90);sars=.22;prAt(6,a.x,1.55,a.z,{sac:.12,sure:.3,hiz:.8,vy:.4,renk:[1,.95,.8,.8],boy:.03});
 a.x+=Math.sin(y)*.22;a.z+=Math.cos(y)*.22;a.zp='egil';a.zt=.9;a.soz=sec(TOKS);a.st=3.4;yield*tw(.3,k=>e.ozel.set(-.26+.5*k,-.01-.2*k,-.68+.2*k));e.ozel=null;bPoz='';yield*bekle(.5);
 const c=a.vp?2000:500;K.para-=c;G.ist.sik=(G.ist.sik||0)+1;iste('sik');kaydet();msj(`${a.ad} seni şikayet etti. Anında ${tl(c)} ceza kesildi`,'kotu');gunluk('Şikayet: '+a.ad+'. Ceza '+tl(c));bip(180,.3,'square',.05,110);
 if(a.vp&&vip){for(const k of vip.uye.slice(1)){k.soz='Uzaklaş! Hemen!';k.st=3}}}
ISLEM.tokat=()=>{const a=pano&&pano.k&&pano.k.x!==undefined?pano.k:yakinKisi();kapat();if(!a)return msj('Yakınında kimse yok');if(seq)return;if(G.ar||G.pt)return msj('Önce elindeki sedyeyi ya da arabayı bırak');seq=tokatla(a)};
{const s1=CIZ.sesler;CIZ.sesler=p=>{const a=yakinKisi();return s1(p).replace('</div>',(a?dug('tokat','Tokat at: '+a.ad,'Şikayet edilirsin, '+(a.vp?'2.000':'500')+' ₺ ceza'):'')+'</div>')};
 const k1=CIZ.konus;if(k1)CIZ.konus=p=>k1(p).replace(/(<button[^>]*data-a="kapat")/,dug('tokat','Tokat at','Şikayet edilirsin, 500 ₺ ceza')+'$1')}
