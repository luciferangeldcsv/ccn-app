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
 a.x+=Math.sin(y)*.22;a.z+=Math.cos(y)*.22;a.zp='egil';a.zt=.9;a.soz=a.mes===2&&!a.vp?sec(['Ben bu hastanenin hekimiyim! Tutanak tutuyorum!','Hekime şiddet ha? Beyaz kod veriyorum!','Güvenlik! Beyaz kod!']):sec(TOKS);a.st=3.4;if(a.mes===2&&!a.vp)anons('Beyaz kod. Güvenlik ekibi olay yerine.');yield*tw(.3,k=>e.ozel.set(-.26+.5*k,-.01-.2*k,-.68+.2*k));e.ozel=null;bPoz='';yield*bekle(.5);
 const c=a.vp?2000:a.mes===2?1000:500;K.para-=c;G.ist.sik=(G.ist.sik||0)+1;iste('sik');kaydet();msj(`${a.ad} seni şikayet etti. Anında ${tl(c)} ceza kesildi`,'kotu');gunluk('Şikayet: '+a.ad+'. Ceza '+tl(c));bip(180,.3,'square',.05,110);
 if(a.vp&&vip){for(const k of vip.uye.slice(1)){k.soz='Uzaklaş! Hemen!';k.st=3}}}
ISLEM.tokat=()=>{const a=pano&&pano.k&&pano.k.x!==undefined?pano.k:yakinKisi();kapat();if(!a)return msj('Yakınında kimse yok');if(seq)return;if(G.ar||G.pt)return msj('Önce elindeki sedyeyi ya da arabayı bırak');seq=tokatla(a)};
{const s1=CIZ.sesler;CIZ.sesler=p=>{const a=yakinKisi();return s1(p).replace('</div>',(a?dug('tokat','Tokat at: '+a.ad,'Şikayet edilirsin, '+(a.vp?'2.000':a.mes===2?'1.000':'500')+' ₺ ceza'):'')+'</div>')};
 const k1=CIZ.konus;if(k1)CIZ.konus=p=>k1(p).replace(/(<button[^>]*data-a="kapat")/,dug('tokat','Tokat at','Şikayet edilirsin, 500 ₺ ceza')+'$1')}

/* ---------- gün evde başlar; mesai dışında şehir serbest; harita; soygun ve hırsızlık ---------- */
SH.aranma=SH.aranma|0;SH.sabika=SH.sabika|0;
YER.push(['banka','Banka','Kasa dairesi, veznedar'],['kuyumcu','Kuyumcu','Vitrin dolu altın']);
const mesaiS=()=>VARD[secV][1]*60,mesaiFark=()=>(mesaiS()-D.s+1440)%1440,mesaide=()=>(D.s-mesaiS()+1440)%1440<480,saatY=dk=>{dk=(dk+1440)%1440;return String(dk/60|0).padStart(2,'0')+'.'+String(dk%60|0).padStart(2,'0')},yolDk=()=>[40,22,18,15][SH.araba];
const mesaiYazi=()=>{const f=mesaiFark(),v=VARD[secV];return`Mesain: <b>${v[0]}, ${saatY(mesaiS())}–${saatY(mesaiS()+480)}</b>. `+(G.kart?'Şu an mesaidesin.':mesaide()?'<b>Mesai saatin, işe gitmen gerek.</b>':`Mesaine <b>${f>=60?(f/60|0)+' saat '+(f%60?f%60+' dakika':''):f+' dakika'}</b> var. O zamana kadar serbestsin.`)};
const HRT=[['ev','Evin',8,10,'#2f7d4f'],['ise','Hastane',40,6,'#c9281f'],['market','Market',72,10,'#2f6c9e'],['banka','Banka',10,44,'#7a5a94'],['kuyumcu','Kuyumcu',34,48,'#b8860b'],['emlak','Emlakçı',58,44,'#1b6265'],['galeri','Oto galeri',80,48,'#4a5352'],['bar','Bar',6,80,'#a3482c'],['pavyon','Pavyon',28,84,'#8c2d5a'],['kulup','Kulüp',50,80,'#5a3a8c'],['kumar','Kumarhane',72,84,'#1d6b3a']];
const harita=()=>`<div style="position:relative;height:250px;border-radius:14px;overflow:hidden;background:#cfd8c8;margin:8px 0"><svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><rect x="0" y="27" width="100" height="9" fill="#8b9095"/><rect x="0" y="64" width="100" height="9" fill="#8b9095"/><rect x="24" y="0" width="5" height="100" fill="#8b9095"/><rect x="66" y="0" width="5" height="100" fill="#8b9095"/><path d="M0 31.5H100M0 68.5H100" stroke="#f2efe6" stroke-width=".6" stroke-dasharray="3 3"/><rect x="31" y="2" width="33" height="23" rx="2" fill="#ece9df"/><rect x="2" y="2" width="20" height="23" rx="2" fill="#b9cdb0"/><rect x="73" y="2" width="25" height="23" rx="2" fill="#b7c6d6"/><rect x="2" y="38" width="20" height="24" rx="2" fill="#c9bfd6"/><rect x="31" y="38" width="33" height="24" rx="2" fill="#d9d2b8"/><rect x="73" y="38" width="25" height="24" rx="2" fill="#c3c9c6"/><rect x="2" y="75" width="20" height="23" rx="2" fill="#d6b9a8"/><rect x="31" y="75" width="33" height="23" rx="2" fill="#cbb6cf"/><rect x="73" y="75" width="25" height="23" rx="2" fill="#b6cfba"/></svg>${HRT.map(h=>G.kart&&h[0]!=='market'&&h[0]!=='ise'?'':`<button data-a="sh:${h[0]==='ise'?'ise':'git:'+h[0]}" style="position:absolute;left:${h[2]}%;top:${h[3]}%;min-height:38px;padding:5px 10px;border-radius:12px;background:${h[4]};color:#fff;font-weight:700;font-size:14px;border:2px solid #fff;box-shadow:0 2px 6px #0005;white-space:nowrap">${h[1]}</button>`).join('')}</div>`;
{const c0=CIZ.sehir;CIZ.sehir=p=>{const y=p.y||'ana',ar=SH.aranma?` · Aranma <b>${'★'.repeat(SH.aranma)}</b>`:'';let s=c0(p).replace('</div>',ar+'</div>');const B_=(a,t,alt)=>dug('sh:'+a,t,alt),ek=(h)=>s=s.replace('<button data-a="sh:git:ana">',h+'<button data-a="sh:git:ana">');
 if(y==='ana'){const i=s.indexOf('<div class="sec">'),j=s.indexOf('</div>',i)+6;s=s.slice(0,i)+`<p>${mesaiYazi()}</p>`+haritaC(p)+s.slice(j).replace(/<p>Mesain sürüyor[^<]*<\/p>/,'');if(!G.kart)s=s.replace(/<button[^>]*data-a="kapat"[^>]*>[^<]*<\/button>/,dug('ise','İşe git',mesaide()||mesaiFark()<=90?'Yol '+yolDk()+' dakika. Hastaneye varınca mesain başlar':'Mesaine daha var; gidersen hastanede serbest dolaşırsın')+(mesaide()||mesaiFark()<=45?'':dug('bekle','Mesai saatine kadar vakit geçir','Saat '+saatY(mesaiS()-45)+' olur')))}
 if(y==='ev')ek(`<p>${mesaiYazi()}</p>`);
 if(y==='banka')ek(`<p>Gişeler açık, kapıda bir güvenlik görevlisi var.</p><div class="sec">${B_('suc:banka','Bankayı soy','Tutarsa büyük para. Yakalanırsan nezaret ve ağır ceza')}</div>`);
 if(y==='kuyumcu')ek(`<p>Vitrinde bilezikler, içeride tek tezgâhtar.</p><div class="sec">${B_('suc:kuyum','Kuyumcuyu soy','Orta risk, iyi para')}</div>`);
 if(y==='market')ek(`<div class="sec">${B_('suc:raf','Raftan bir şeyler aşır','Küçük para, düşük risk')}</div>`);
 if(y==='bar'||y==='pavyon'||y==='kumar')ek(`<div class="sec">${B_('suc:cep','Yankesicilik yap','Kalabalıkta bir cüzdan')}</div>`);
 return s};
 const SUC={banka:[.24,150000,600000,20000,2,2,'Kasayı boşalttın, arka kapıdan çıktın.'],kuyum:[.36,40000,140000,8000,1,1,'Vitrini çantaya doldurup kaçtın.'],raf:[.68,200,1500,1000,0,0,'Kimse fark etmedi.'],cep:[.55,300,3500,2000,0,1,'Cüzdan cebinde.']};
 const yakalan=(ceza,gun,ad)=>{const c=gun?Math.max(ceza,Math.round(Math.max(0,K.para)*.3)):ceza;K.para-=c;SH.aranma=0;SH.sabika++;moral(-25);if(gun)saatGec(gun*1440);G.ist.sik=(G.ist.sik||0)+1;bip(180,.4,'square',.06,90);return`${ad} ${tl(c)} ceza ödedin`+(gun?`, ${gun} gün nezarette kaldın.`:'.')+' Sabıkana işlendi.'};
 const s0=sehirIs;sehirIs=function(a){const p=pano,[k,v]=a.split(':');
  if(k==='ise'){const dk=yolDk(),gec=mesaide()&&(D.s-mesaiS()+1440)%1440>15;saatGec(dk);G.disari=mesaide()||mesaiFark()<=20?0:1;kapat();G.f=1;if(kat.f!==1)katKur(1);G.x=DX1+9.5;G.z=19;G.y=-Math.PI/2;G.a=G.y;G.vx=G.vz=0;yakinKur(G.x,G.z,8);msj((SH.araba?'Arabayla':'Otobüsle')+' hastaneye geldin. '+(G.disari?'Mesaine daha var, menüden başlatabilirsin.':gec?'Geç kaldın!':'Mesain başlıyor.'),gec?'kotu':'iyi');if(gec)moral(-4);return}
  if(k==='bekle'){saatGec((mesaiFark()-45+1440)%1440);p.m='Vakit geçti. Mesaine 45 dakika var.';return}
  if(k==='suc'){const[ol,mn,mx,ceza,gun,ar,ad]=SUC[v],sans=kis(ol-SH.aranma*.06+SH.araba*.04,.05,.9);saatGec(v==='banka'?40:15);if(Math.random()<sans){const kz=Math.round(rnd(mn,mx)/50)*50;K.para+=kz;SH.aranma=Math.min(5,SH.aranma+ar);moral(6);bip(1318,.1,'triangle',.06);p.m=ad+' Kazancın '+tl(kz)+'.'+(ar?' Polis peşinde, aranma seviyen arttı.':'')}else p.m=yakalan(ceza,gun,v==='banka'?'Alarm çaldı, polis kapıda yakaladı.':v==='kuyum'?'Tezgâhtar butona bastı, yakalandın.':'Yakalandın.');kaydet();return}
  if(k==='uyu'&&SH.aranma>=3&&Math.random()<.4){p.m=yakalan(15000,1,'Gece polis evi bastı.');kaydet();return}
  s0(a);if(k==='uyu'&&SH.aranma)SH.aranma--;kaydet()};
 const vb0=vardiyaBit;vardiyaBit=function(){vb0();G.disari=1};
 const cm3=CIZ.menu;CIZ.menu=p=>{let s=cm3(p);if(G.mod==='personel'&&G.disari&&!G.kart)s=s.replace(/(<button data-a="p:sehir")/,dug('mbasla','Mesaiye başla',mesaide()?'Mesai saatin':'Mesai saatin değil, yine de başlatabilirsin')+'$1');return s};
 ISLEM.mbasla=()=>{G.disari=0;kapat()};ISLEM.ise=()=>{sehirIs('ise')};ISLEM.bekle=()=>{sehirIs('bekle');pciz()}}
/* oyun açılınca: evdesin, mesaine az kaldı */
let evOn=false;
function evBasla(){G.disari=1;if(host())iste('saat',{v:-50});katIsik();ac({n:'sehir',y:'ana',m:'Günaydın. Evdesin.'})}
{const sa0=sehirAdim;sehirAdim=function(dt){sa0(dt);if(!basla){evOn=false;return}if(!evOn){evOn=true;if(G.mod==='personel'&&!navigator.webdriver&&!pano&&!seq)evBasla()}}}

/* ---------- canlı şehir haritası: sokaklar, insanlar, araçlar, hayvanlar ---------- */
const HW=1600,HH=1120,HX=[200,400,600,800,1000,1200,1400],HY=[180,370,560,750,940],ANAX=[200,600,1000,1400],ANAY=[180,560,940];
const POI=[['ev','Evin',300,275,'#2f7d4f'],['ise','Hastane',700,262,'#c9281f'],['market','Market',1100,275,'#2f6c9e'],['banka','Banka',300,465,'#7a5a94'],['kuyumcu','Kuyumcu',500,465,'#b8860b'],['emlak','Emlakçı',900,465,'#1b6265'],['galeri','Oto galeri',1300,465,'#4a5352'],['bar','Bar',300,655,'#a3482c'],['pavyon','Pavyon',700,655,'#8c2d5a'],['kulup','Kulüp',1100,655,'#5a3a8c'],['kumar','Kumarhane',1300,845,'#1d6b3a']];
const HV={ox:0,oy:0,px:300,py:335,yol:null,sur:null,t:0},HA=[],hr=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
function hKur(){if(HA.length)return;const ek=(tur,n,o={})=>{for(let i=0;i<n;i++){const ana=tur==='amb'||tur==='pol'||tur==='oto',X=ana?ANAX:HX,Y=ana?ANAY:HY;HA.push({tur,x:sec(X),y:sec(Y),hx:0,hy:0,v:o.v||26,r:Math.random()*9,rk:o.rk||sec(['#3d5a80','#8d5524','#6a4c93','#2a9d8f','#e76f51','#457b9d','#606c38']),X,Y,...o});const a=HA[HA.length-1];a.hx=a.x;a.hy=a.y}};
 ek('sivil',34);ek('sarhos',5,{v:12,rk:'#9c6b30'});ek('hirsiz',4,{v:34,rk:'#22262a'});ek('dolan',4,{v:20,rk:'#b5179e'});ek('kedi',8,{v:30,rk:'#e0a458'});ek('kopek',6,{v:38,rk:'#7f5539'});ek('oto',12,{v:120});ek('amb',2,{v:190});ek('pol',3,{v:150})}
function hAdim(dt){for(const a of HA){const dx=a.hx-a.x,dy=a.hy-a.y,d=Math.hypot(dx,dy);if(d<2){const yat=Math.random()<.5,l=yat?a.X:a.Y,c=yat?a.x:a.y;let i=l.indexOf(c);if(i<0){i=0;let e=1e9;l.forEach((q,k)=>{if(Math.abs(q-c)<e){e=Math.abs(q-c);i=k}})}const j=kis(i+(Math.random()<.5?-1:1),0,l.length-1);if(yat)a.hx=l[j];else a.hy=l[j];continue}const v=a.v*dt;a.x+=dx/d*Math.min(v,d);a.y+=dy/d*Math.min(v,d);a.yn=Math.atan2(dy,dx)}}
function hCiz(c,w,h,t){const x=c.getContext('2d'),s=w/760;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);const k=c.width/w;x.setTransform(k*s,0,0,k*s,-HV.ox*k*s,-HV.oy*k*s);
 x.fillStyle='#b9cfa4';x.fillRect(0,0,HW,HH);
 /* yapı adaları */
 const bx=[0,...HX,HW],by=[0,...HY,HH];let n=0;for(let i=0;i<bx.length-1;i++)for(let j=0;j<by.length-1;j++){const x0=bx[i]+(ANAX.includes(bx[i])?26:12),x1=bx[i+1]-(ANAX.includes(bx[i+1])?26:12),y0=by[j]+(ANAY.includes(by[j])?26:12),y1=by[j+1]-(ANAY.includes(by[j+1])?26:12);n++;if(x1-x0<40||y1-y0<40)continue;const park=(i===3&&j===4)||(i===6&&j===1)||(i===0&&j===3);x.fillStyle=park?'#8fbf7a':'#d9d4c5';x.fillRect(x0,y0,x1-x0,y1-y0);
   if(park){x.fillStyle='#7fb8d6';x.beginPath();x.ellipse((x0+x1)/2,(y0+y1)/2,(x1-x0)*.22,(y1-y0)*.18,0,0,7);x.fill();for(let q=0;q<9;q++){x.fillStyle=q%2?'#3f7d3a':'#4f9446';x.beginPath();x.arc(x0+14+hr(n*7+q)*(x1-x0-28),y0+14+hr(n*3+q*5)*(y1-y0-28),9+hr(q+n)*5,0,7);x.fill()}continue}
   const cx=2,cy=2,gw=(x1-x0-8)/cx,gh=(y1-y0-8)/cy;for(let a=0;a<cx;a++)for(let b=0;b<cy;b++){const r=hr(n*13+a*3+b);x.fillStyle=['#c9b79c','#b8c4cc','#d2bfa8','#c4cbb4','#cdb4b4','#b9b6c9'][r*6|0];x.fillRect(x0+4+a*gw+3,y0+4+b*gh+3,gw-6,gh-6);x.fillStyle='#0002';x.fillRect(x0+4+a*gw+3,y0+4+b*gh+gh-12,gw-6,6)}}
 /* yollar: ana cadde ve ara sokak */
 for(const X of HX){const a=ANAX.includes(X);x.fillStyle=a?'#6f757b':'#8c9196';x.fillRect(X-(a?22:9),0,a?44:18,HH)}for(const Y of HY){const a=ANAY.includes(Y);x.fillStyle=a?'#6f757b':'#8c9196';x.fillRect(0,Y-(a?22:9),HW,a?44:18)}
 x.strokeStyle='#f2efe6';x.lineWidth=2;x.setLineDash([14,12]);for(const X of ANAX){x.beginPath();x.moveTo(X,0);x.lineTo(X,HH);x.stroke()}for(const Y of ANAY){x.beginPath();x.moveTo(0,Y);x.lineTo(HW,Y);x.stroke()}x.setLineDash([]);
 /* kaldırım ağaçları */
 for(const Y of ANAY)for(let X=60;X<HW;X+=66){if(HX.some(q=>Math.abs(q-X)<34))continue;x.fillStyle='#3f7d3a';x.beginPath();x.arc(X,Y-30,7,0,7);x.arc(X+20,Y+30,7,0,7);x.fill()}
 /* mekânlar */
 x.textAlign='center';x.font='700 17px Barlow,system-ui,sans-serif';for(const p of POI){const buyuk=p[0]==='ise',W_=buyuk?150:108,H_=buyuk?96:74,kap=G.kart&&p[0]!=='market'&&p[0]!=='ise';x.globalAlpha=kap?.45:1;x.fillStyle='#0003';x.fillRect(p[2]-W_/2+4,p[3]-H_/2+6,W_,H_);x.fillStyle=p[4];x.fillRect(p[2]-W_/2,p[3]-H_/2,W_,H_);x.fillStyle='#fff3';x.fillRect(p[2]-W_/2,p[3]-H_/2,W_,10);x.strokeStyle='#fff';x.lineWidth=3;x.strokeRect(p[2]-W_/2,p[3]-H_/2,W_,H_);x.fillStyle='#fff';x.fillText(p[1],p[2],p[3]+6);x.globalAlpha=1}
 /* canlılar ve araçlar */
 for(const a of HA){const y=a.tur==='sarhos'?Math.sin(t*3+a.r)*6:0,ax=a.x+(a.yn!==undefined?Math.sin(a.yn)*(a.tur==='oto'||a.tur==='amb'||a.tur==='pol'?-9:0):0)+y,ay=a.y+(a.yn!==undefined?Math.cos(a.yn)*(a.tur==='oto'||a.tur==='amb'||a.tur==='pol'?9:0):0)+(a.tur==='sarhos'?Math.cos(t*2.3+a.r)*4:0);
  if(a.tur==='oto'||a.tur==='amb'||a.tur==='pol'){x.save();x.translate(ax,ay);x.rotate(a.yn||0);x.fillStyle=a.tur==='amb'?'#f4f4f0':a.tur==='pol'?'#1d3557':a.rk;x.fillRect(-14,-7,28,14);x.fillStyle='#0004';x.fillRect(2,-6,7,12);if(a.tur==='amb'){x.fillStyle='#d0342c';x.fillRect(-9,-2,10,4);x.fillRect(-6,-5,4,10)}if(a.tur!=='oto'){x.fillStyle=Math.sin(t*12+a.r)>0?'#ff3b30':'#2f7bff';x.fillRect(-3,-8,6,16)}x.restore();continue}
  if(a.tur==='kedi'||a.tur==='kopek'){const r=a.tur==='kedi'?4:5.5;x.fillStyle=a.rk;x.beginPath();x.ellipse(ax,ay,r*1.5,r,a.yn||0,0,7);x.fill();x.beginPath();x.arc(ax+Math.cos(a.yn||0)*r*1.6,ay+Math.sin(a.yn||0)*r*1.6,r*.7,0,7);x.fill();continue}
  x.fillStyle='#0003';x.beginPath();x.ellipse(ax+2,ay+3,6,4,0,0,7);x.fill();x.fillStyle=a.rk;x.beginPath();x.arc(ax,ay,6.5,0,7);x.fill();x.fillStyle='#f1d3b3';x.beginPath();x.arc(ax,ay,3.4,0,7);x.fill();
  if(a.tur!=='sivil'){x.fillStyle=a.tur==='sarhos'?'#e9c46a':a.tur==='hirsiz'?'#111':'#b5179e';x.font='700 12px system-ui';x.fillText(a.tur==='sarhos'?'~':a.tur==='hirsiz'?'!':'₺',ax,ay-9);x.font='700 17px Barlow,system-ui,sans-serif'}}
 /* sen */
 x.fillStyle='#0004';x.beginPath();x.ellipse(HV.px+3,HV.py+5,12,7,0,0,7);x.fill();x.fillStyle='#eeb21c';x.strokeStyle='#12292b';x.lineWidth=3;x.beginPath();x.arc(HV.px,HV.py,11,0,7);x.fill();x.stroke();x.fillStyle='#12292b';x.font='700 13px Barlow,system-ui,sans-serif';x.fillText('SEN',HV.px,HV.py+27)}
let hSon=0;function hDongu(n){requestAnimationFrame(hDongu);const c=document.getElementById('hrt');if(!c){hSon=n;return}const dt=Math.min(.05,(n-hSon)/1000||0);hSon=n;hKur();hAdim(dt);HV.t+=dt;const w=c.clientWidth,h=c.clientHeight;if(!w)return;const k=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(w*k)){c.width=Math.round(w*k);c.height=Math.round(h*k)}const s=w/760;if(!c._m){c._m=1;HV.ox=HV.px-380;HV.oy=HV.py-h/s/2}
 if(HV.yol){const q=HV.yol[0],dx=q[0]-HV.px,dy=q[1]-HV.py,d=Math.hypot(dx,dy),v=(SH.araba?620:380)*dt;if(d<=v){HV.px=q[0];HV.py=q[1];HV.yol.shift();if(!HV.yol.length){HV.yol=null;const y=HV.hedef;HV.hedef=null;if(pano&&pano.n==='sehir'){if(y==='ise')sehirIs('ise');else{sehirIs('git:'+y);olayDene(pano)}if(pano)pciz()}}}else{HV.px+=dx/d*v;HV.py+=dy/d*v}HV.ox=HV.px-380;HV.oy=HV.py-h/s/2}
 HV.ox=kis(HV.ox,0,HW-760);HV.oy=kis(HV.oy,0,Math.max(0,HH-h/s));hCiz(c,w,h,HV.t)}
requestAnimationFrame(hDongu);
const haritaC=p=>`<canvas id="hrt" style="display:block;width:100%;height:${innerHeight<520?210:320}px;border-radius:14px;margin:8px 0;touch-action:none;background:#b9cfa4"></canvas><p style="font-size:14px">Haritayı sürükle, gitmek istediğin yere dokun. Sarı nokta sensin.</p>`;
{let sr=null;const yer=(e,c)=>{const r=c.getBoundingClientRect(),s=r.width/760;return[(e.clientX-r.left)/s+HV.ox,(e.clientY-r.top)/s+HV.oy,s]};
 document.addEventListener('pointerdown',e=>{if(e.target.id!=='hrt')return;sr={x:e.clientX,y:e.clientY,ox:HV.ox,oy:HV.oy,m:0};try{e.target.setPointerCapture(e.pointerId)}catch(_){}});
 document.addEventListener('pointermove',e=>{if(!sr||e.target.id!=='hrt')return;const s=e.target.getBoundingClientRect().width/760,dx=e.clientX-sr.x,dy=e.clientY-sr.y;sr.m=Math.max(sr.m,Math.hypot(dx,dy));if(sr.m>8&&!HV.yol){HV.ox=sr.ox-dx/s;HV.oy=sr.oy-dy/s}});
 document.addEventListener('pointerup',e=>{if(!sr||e.target.id!=='hrt'){sr=null;return}const m=sr.m;sr=null;if(m>8||HV.yol)return;const[x,y]=yer(e,e.target);let p=null,u=95;for(const q of POI){const d=Math.hypot(q[2]-x,q[3]-y);if(d<u){u=d;p=q}}if(!p)return;if(G.kart&&p[0]!=='market'&&p[0]!=='ise')return msj('Mesaideyken yalnızca markete gidebilirsin');
  /* önce en yakın sokağa, sokaktan hedefe */
  const yk=l=>l.reduce((a,b)=>Math.abs(b-HV.py)<Math.abs(a-HV.py)?b:a),sy=yk(HY);HV.yol=[[HV.px,sy],[p[2],sy],[p[2],p[3]+(p[0]==='ise'?70:60)]];HV.hedef=p[0];bip(660,.05,'triangle',.04)})}
/* sokakta başına gelenler */
function olayDene(p){if(!p||Math.random()>.3)return;const t=sec(['dolan','hirsiz','sarhos','kedi','kopek','sarhos','dolan']);
 if(t==='dolan')p.olay={s:'Köşede bir adam yanaştı: “Abi kutusunda sıfır telefon, 2.000 liraya veriyorum, acil para lazım.”',d:[['dolan1','Al',tl(2000)],['gec','Yürü geç']]};
 else if(t==='hirsiz'){const c=Math.min(3000,Math.round(Math.max(0,K.para)*.05/10)*10);if(c<20)return;K.para-=c;moral(-5);p.olay={s:`Kalabalıkta biri sana çarptı. Cebine baktın: cüzdanından ${tl(c)} eksik!`,d:[['kov','Peşinden koş'],['gec','Boş ver']],c}}
 else if(t==='sarhos')p.olay={s:'Yalpalayan bir sarhoş kolunu omzuna attı: “Kardeş, bir ekmek parası…”',d:[['ver','50 ₺ ver'],['gec','Yürü geç']]};
 else p.olay={s:t==='kedi'?'Bir sokak kedisi bacağına sürtündü.':'Bir sokak köpeği kuyruk sallayarak peşine takıldı.',d:[['sev','Sev'],['mama','Mama al',tl(40)],['gec','Yürü geç']]}}
{const c1=CIZ.sehir;CIZ.sehir=p=>{const s=c1(p);if(!p.olay)return s;const i=s.indexOf('</div>')+6;return s.slice(0,i)+`<div class="istem" style="border-left:5px solid #eeb21c"><b>${kacis(p.olay.s)}</b><div class="sec" style="margin-top:8px">${p.olay.d.map(d=>dug('sh:olay:'+d[0],d[1],'',d[2]||'')).join('')}</div></div>`+s.slice(i)};
 const s1=sehirIs;sehirIs=function(a){const p=pano,[k,v]=a.split(':');if(k!=='olay'){if(p)p.olay=null;return s1(a)}const o=p.olay;p.olay=null;let m='';
  if(v==='dolan1'){if(!ode(2000))m='Paran yetmiyor, adam homurdanıp gitti.';else if(Math.random()<.85){moral(-8);m='Kutuyu açtın: içinden kalıp sabun çıktı. Dolandırıldın.'}else{K.para+=6500;moral(6);m='Telefon gerçekmiş! İkinci el dükkânına 6.500 ₺’ye sattın.'}}
  else if(v==='kov'){if(Math.random()<.35+SH.araba*.05){K.para+=o.c;moral(6);m='Hırsızı ara sokakta yakaladın, paranı geri aldın.'}else m='Ara sokaklarda izini kaybettin.'}
  else if(v==='ver'){if(ode(50)){moral(3);m='Sarhoş dua etti: “Allah tuttuğunu altın etsin.”'}else m='Cebinde o da yok.'}
  else if(v==='sev'){moral(4);m='Biraz sevdin, için açıldı.'}else if(v==='mama'){if(ode(40)){moral(7);m='Mama aldın, afiyetle yedi.'}else m='Paran yetmedi.'}
  else m=o&&o.s.includes('sarhoş')&&Math.random()<.25?(moral(-3),'Sarhoş arkandan söylendi.'):'Yoluna devam ettin.';
  p.m=m;kaydet()}}

/* ---------- ezme: golf arabası ya da bisikletle hızlı çarparsan kişi yere düşer, tutanak ve ceza ---------- */
const EZS=['Ahh! Bacağım!','Üstümden geçtin be!','İmdat! Ezdi beni!','Ayağım! Ayağım!','Kör müsün, adam eziyorsun!'];
function ez(a,nx,nz){if(a.dus>0)return;a.dus=5;a.kon=5;a.yol=null;a.hz=0;a.zp='';a.soz=sec(EZS);a.st=3.6;const c=a.vp?5000:a.mes===2?2000:1000;K.para-=c;G.ist.carp++;G.ist.sik=(G.ist.sik||0)+1;G.hasar=Math.min(100,(G.hasar||0)+6);G.vx*=.45;G.vz*=.45;sars=.35;carpB=.8;bip(80,.28,'triangle',.2,40);hisir(.2,700,.3);prAt(8,a.x,.5,a.z,{sac:.25,sure:.4,hiz:1,vy:.6,renk:[.8,.78,.7,.7],boy:.04});
 if(a.mes===2&&!a.vp||a.vp)anons(a.vp?'Güvenlik ekibi acil olay yerine.':'Beyaz kod. Güvenlik ekibi olay yerine.');msj(`${a.ad} adlı kişiyi ezdin! Tutanak tutuldu, ${tl(c)} ceza kesildi`,'kotu');gunluk('Kaza: '+a.ad+' ezildi. Ceza '+tl(c));kaydet()}
if(typeof AR==='object'&&!AR.ayakta)AR.ayakta='Üç tekerli';
