/* Hastane planı, kişiler, işler. Koordinatlar metre; ızgara hücresi 1 m. */
const TAU=Math.PI*2,NB=7,H=42,BX=[...Array(NB)].map((_,i)=>15+48*i),DX1=BX[NB-1]+48,W=DX1+13;
const rnd=(a,b)=>a+Math.random()*(b-a),tam=(a,b)=>Math.floor(rnd(a,b+1)),sec=a=>a[Math.random()*a.length|0],kis=(v,a,b)=>Math.max(a,Math.min(b,v));
const karis=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const aci=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a};
const ozet=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return((h^h>>>15)>>>0)/4294967296};
const kacis=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const buyuk=s=>s?s[0].toLocaleUpperCase('tr')+s.slice(1):'';

const KAT=['Bodrum','Zemin','1. kat','2. kat','Çatı'],KK=['B','Z','1','2','Ç'];
const BLOK=['Acil Servis','Genel Hastane','Kalp Damar','Nöroloji Ortopedi','Çocuk','Kadın Doğum ve FTR','Onkoloji'];
const RENK={k:'#d0342c',s:'#eeb21c',y:'#3a9a58',p:'#1b6265',m:'#2f6c9e',v:'#7a5a94'};
/* 16 oda: N0..N4, M1 M2 M4, S0..S7.  Ad#adet|tip|alan rengi */
const PLAN=[
 ['Acil Depo|depo;Acil Sterilizasyon|ster;Morg|morg;Dekontaminasyon|tek;Acil Arşiv|ars;Ambulans Malzeme|depo;Temizlik Deposu|depo;Acil Soyunma|per;Afet Deposu#3|depo;Teknik Oda#3|tek;Nöbet Odası#2|per',
  'Merkez Laboratuvar|lab;Kan Bankası|kan;Merkez Eczane|ecz;Sterilizasyon|ster;Merkez Depo|depo;Taşıma Personeli Merkezi|per;Temizlik Deposu|depo;Soyunma Odası|per;Patoloji|lab;Mikrobiyoloji|lab;Tıbbi Arşiv|ars;Serum Deposu|depo;Oksijen Santrali|tek;Biyomedikal Atölye|tek;Pnömatik Tüp Odası|tek;Evrak Arşivi|ars',
  'Mutfak|mut;Çamaşırhane|cam;Kazan Dairesi|tek;Elektrik Odası|tek;Personel Yemekhanesi|kaf;Tekstil Deposu|depo;Sarf Deposu|depo;Teknik Servis|tek;Sığınak#2|depo;Gıda Deposu|depo;Atık Odası|depo;Jeneratör|tek;Klima Santrali|tek;Telefon Santrali|ofis;Nöbet Odası|per',
  'Kapalı Otopark A#5|oto;Vale|ofis;Otopark Güvenliği|ofis;Yedek Yatak Deposu|depo;İmplant Deposu|depo;Cihaz Deposu#3|depo;Ortez Atölyesi|tek;Teknik Oda#3|tek',
  'Kapalı Otopark B#5|oto;Eczane Deposu|depo;Mama Hazırlama|mut;Temizlik Deposu|depo;Arşiv#2|ars;Depo#4|depo;Personel Odası#2|per',
  'Kapalı Otopark C#5|oto;Hidroterapi|fiz;Havuz|fiz;Temizlik Deposu|depo;Arşiv#2|ars;Depo#4|depo;Teknik Oda#2|tek',
  'Radyoterapi|tom;Nükleer Tıp|tom;PET BT|tom;Hızlandırıcı|tom;Kapalı Otopark D|oto;Radyasyon Güvenliği|ofis;İlaç Hazırlama|ecz;Kurşun Oda|depo;Fizik Mühendisliği|ofis;Depo#4|depo;Arşiv|ars;Teknik Oda#2|tek'],
 ['Kırmızı Alan 1|kir|k;Kırmızı Alan 2|kir|k;Kırmızı Alan 3|kir|k;Kırmızı Alan 4|kir|k;Triyaj ve Acil Kayıt|kayit|k;Kırmızı Alan 5|kir|k;Kırmızı Alan 6|kir|k;Kırmızı Alan 7|kir|k;Kırmızı Alan 8|kir|k;Kırmızı Alan 9|kir|k;Kırmızı Alan 10|kir|k;Kırmızı Alan 11|kir|k;Kırmızı Alan 12|kir|k;Acil Eczane|ecz;Acil Laboratuvar|lab;Acil Hemşire Deski|ofis',
  'Röntgen 1|ron;Röntgen 2|ron;Tomografi 1|tom;Tomografi 2|tom;Görüntüleme Kayıt|kayit;Gözlem 5|goz|s;Gözlem 6|goz|s;Gözlem 7|goz|s;Gözlem 1|goz|y;Gözlem 2|goz|y;Gözlem 3|goz|y;Gözlem 4|goz|y;Görüntüleme Bekleme|bekle;Ultrason|pol;Gözlem 8|goz|s;Gözlem 0|goz|s',
  'Hasta Kabul|kayit;Taburcu İşlemleri|kayit;MR#2|mr;Kardiyoloji Bekleme|bekle;Kan Alma|lab;EKO|pol;Güvenlik Amirliği|ofis;Kardiyoloji Polikliniği#3|pol;Kalp Damar Polikliniği#2|pol;Efor Testi|pol;Holter|pol;Kafeterya|kaf',
  'Danışma|kayit;Radyoloji|ron;Tomografi|tom;Nöroloji MR|mr;Poliklinik Bekleme|bekle;Alçı Odası|pol;EEG|pol;EMG|pol;Nöroloji Polikliniği#2|pol;Ortopedi Polikliniği#3|pol;Beyin Cerrahisi Polikliniği|pol;Dahiliye Polikliniği|pol;Göz Polikliniği|pol',
  'Çocuk Acil Kırmızı Alan|kir|k;Çocuk Acil Kayıt|kayit|k;Çocuk Röntgen|ron;Oyun Salonu|bekle;Çocuk Bekleme|bekle;Çocuk Gözlem 1|goz|s;Çocuk Gözlem 2|goz|s;Çocuk Gözlem 3|goz|y;Çocuk Polikliniği#4|pol;Aşı Odası|pol;Çocuk Kan Alma|lab;Çocuk Eczanesi|ecz;Kantin|kaf',
  'Kadın Doğum Acil|kir|k;Gebe Kayıt|kayit;Fizik Tedavi Salonu|fiz;Robotik Yürüme|fiz;Bekleme Salonu|bekle;NST Odası|pol;Ultrason|pol;Ergoterapi|fiz;Kadın Doğum Polikliniği#4|pol;FTR Polikliniği#2|pol;Diyetisyen|pol;Kantin|kaf',
  'Ana Danışma|kayit;Mamografi|ron;Onkoloji Tomografi|tom;Ana Kafeterya|kaf;Ana Bekleme Salonu|bekle;Banka ve PTT|ofis;Mescit|bos;Hasta Hakları|ofis;Onkoloji Polikliniği#4|pol;Hematoloji Polikliniği|pol;Sosyal Hizmet|ofis;Psikoloji|pol;Onkoloji Eczanesi|ecz'],
 ['Acil Yoğun Bakım#4|ybu|k;Acil Ameliyathane|amel|m;Acil Uyandırma|uya|m;Acil Anjiyo|anj|m;Hekim Odası|ofis;Uzun Gözlem#4|goz|s;Yanık Ünitesi#2|ybu|v;Yakın Bilgilendirme|top;Depo|depo',
  'Genel Yoğun Bakım 3|ybu|k;Cerrahi Yoğun Bakım|ybu|v;Genel Yoğun Bakım#2|ybu|v;Uyandırma Odası|uya|m;Ameliyathane#3|amel|m;Uzun Gözlem#4|goz|s;Hekim Odası|ofis;Yakın Bilgilendirme|top;Hemşire Deski|ofis;Yoğun Bakım Deposu|depo',
  'Anjiyo#2|anj|m;Kalp Ameliyathanesi#2|amel|m;Koroner Yoğun Bakım|ybu|v;KVC Yoğun Bakım#2|ybu|v;Kalp Uyandırma|uya|m;Ara Yoğun Bakım#4|ybu|v;Perfüzyon Odası|tek;Cerrah Odası|per;Hasta Yakını Salonu|bekle;Steril Depo|ster',
  'Ortopedi Ameliyathanesi#2|amel|m;Beyin Ameliyathanesi|amel|m;Nöroloji Yoğun Bakım|ybu|v;Ortopedi Uyandırma|uya|m;İnme Merkezi#2|ybu|v;Nöro Anjiyo|anj|m;Beyin Cerrahisi Yoğun Bakım#4|ybu|v;Cerrah Odası|per;Cerrahi Malzeme|depo;Anestezi Odası|ofis;Bilgilendirme|top',
  'Çocuk Ameliyathanesi#2|amel|m;Yenidoğan Yoğun Bakım#2|kuv|v;Çocuk Uyandırma|uya|m;Çocuk Yoğun Bakım#3|ybu|v;Çocuk Yoğun Bakım İzole#4|ybu|v;Anne Oteli|per;Süt Bankası|lab;Bilgilendirme|top;Depo|depo',
  'Doğumhane#2|dog|v;Sezaryen Ameliyathanesi#2|amel|m;Doğum Uyandırma|uya|m;Travay Odası#3|dog|v;Lohusa Odası#4|servis;Ebe Odası|per;Gebe Okulu|top;Emzirme Odası|bekle;Tüp Bebek|lab',
  'Onkoloji Ameliyathanesi#2|amel|m;Kemoterapi#2|diy|m;Onkoloji Uyandırma|uya|m;Onkoloji Yoğun Bakım#3|ybu|v;Kemik İliği Nakli#4|ybu|v;Aferez|lab;Terapi Odası|pol;Hemşire Odası|per;Depo|depo'],
 ['Acil Dahiliye Servisi#3|servis;Acil Cerrahi Servisi#2|servis;Hemşire Odası|per;Servis Eczanesi|ecz;Doktor Odası|ofis;Toksikoloji Servisi#2|servis;Travma Servisi#3|servis;İzole Oda#2|servis;Servis Sekreterliği|ofis',
  'Dahiliye Servisi#3|servis;Göğüs Hastalıkları|servis;Diyaliz|diy|m;Hemşire Odası|per;Servis Eczanesi|ecz;Doktor Odası|ofis;Genel Cerrahi#3|servis;Gastroenteroloji|servis;Nefroloji|servis;Enfeksiyon|servis;Üroloji|servis;Servis Sekreterliği|ofis',
  'Kardiyoloji Servisi#4|servis;Kalp Damar Cerrahisi|servis;Hemşire Odası|per;Efor Laboratuvarı|fiz;Doktor Odası|ofis;Kardiyoloji Odası#4|servis;KVC Odası#3|servis;Servis Sekreterliği|ofis',
  'Nöroloji Servisi#2|servis;Ortopedi Servisi#3|servis;Hemşire Odası|per;Rehabilitasyon Odası|fiz;Doktor Odası|ofis;Beyin Cerrahisi Servisi#3|servis;Ortopedi Odası#4|servis;Servis Sekreterliği|ofis',
  'Çocuk Servisi#4|servis;Çocuk Cerrahisi|servis;Hemşire Odası|per;Hastane Okulu|top;Doktor Odası|ofis;Çocuk Kardiyoloji#2|servis;Çocuk Nöroloji#2|servis;Çocuk Onkoloji#3|servis;Servis Sekreterliği|ofis',
  'Kadın Doğum Servisi#3|servis;FTR Salonu#2|fiz;Hemşire Odası|per;Konuşma Terapisi|pol;Doktor Odası|ofis;Rehabilitasyon Servisi#4|servis;Jinekoloji Servisi#3|servis;Servis Sekreterliği|ofis',
  'Onkoloji Servisi#3|servis;Konferans Salonu|top;Personel Kafeteryası|kaf;Başhekimlik|ofis;İnsan Kaynakları|ofis;Hastane Müdürlüğü|ofis;Hematoloji Servisi#3|servis;Palyatif Bakım#3|servis;Mali İşler|ofis;Bilgi İşlem|tek']
];
const YATAK=new Set(['goz','kir','ybu','servis','dog']);
const ODA={},odalar=[],AC=new Set();
const SN=[[1,8],[10,17],[19,26],[28,35],[37,47]],SM=[[5,9],[11,15],[17,21],[28,32],[34,38],[40,43]];
function odaEkle(f,b,s,ad,tip,alan,r,bant){const x1=BX[b]+r[0],x2=BX[b]+r[1],z1=bant==='N'?8:bant==='M'?22:34,z2=bant==='N'?14:bant==='M'?27:40;
 const o={id:KK[f]+'ABCDEFG'[b]+s,ad,tip,alan:alan||'',f,b,s,bant,x1,x2,z1,z2,cx:(x1+x2+1)/2,zd:bant==='N'?15:z1,a:bant==='N'?Math.PI:0,D:z2-z1+1,w:x2-x1+1,kor:bant==='S'?'B':'A'};
 const tek=o.w&1;o.k1=tek?x1+(o.w-3)/2:x1+o.w/2-1;o.k2=o.k1+(tek?2:1);o.kw=o.k2-o.k1+1;o.ca=Math.cos(o.a);o.sa=Math.sin(o.a);ODA[o.id]=o;odalar.push(o)}
PLAN.forEach((k,f)=>k.forEach((t,b)=>{const p=t.split(';').flatMap(u=>{const[a,tip,al]=u.split('|'),[ad,n]=a.split('#');return n?[...Array(+n)].map((_,i)=>[ad+' '+(i+1),tip,al]):[[ad,tip,al]]}).slice(0,16);
 p.forEach((u,i)=>{const m=[1,2,4][i-5];if(i<5)odaEkle(f,b,'N'+i,...u,SN[i],'N');else if(i<8)odaEkle(f,b,'M'+m,...u,SM[m],'M');else odaEkle(f,b,'S'+(i-8),...u,[1+6*(i-8),5+6*(i-8)],'S')})}));
for(let f=0;f<5;f++)for(let b=0;b<(f===4?1:NB);b++){if(f<4)odaEkle(f,b,'M0','Sedye Parkı','ekp','',SM[0],'M');odaEkle(f,b,'M3','Asansör','asa','',SM[3],'M');odaEkle(f,b,'M5','Merdiven','mer','',SM[5],'M')}
/* açık alanlar: ambulans, ana giriş, heliport */
const acik=(id,ad,tip,f,b,x1,x2,zx,cx,a,kx,alan='')=>ODA[id]={id,ad,tip,alan,f,b,x1,x2,z1:1,z2:40,cx,zd:18.5,a,ca:Math.cos(a),sa:Math.sin(a),D:5,w:5,kor:'A',bant:'Y',zx,kx};
const AMB=acik('AMB','Ambulans Karşılama','amb',1,0,1,14,14,12.2,-Math.PI/2,14,'k'),ANA=acik('ANA','Ana Giriş','ana',1,NB-1,DX1+1,W-2,DX1+1,DX1+3,Math.PI/2,DX1+1),HEL=acik('HEL','Heliport','hel',4,0,16,62,31,30.2,-Math.PI/2,33,'k');
const izgara=KAT.map((_,f)=>{const g=new Uint8Array(W*H).fill(1),ac=(x1,x2,z1,z2,v=0)=>{for(let z=z1;z<=z2;z++)for(let x=x1;x<=x2;x++)g[z*W+x]=v};
 if(f<4)for(let b=0;b<NB;b++){const o=BX[b];ac(o+1,o+47,16,20);ac(o+1,o+47,29,32);for(const c of[[1,3],[23,26],[45,47]])ac(o+c[0],o+c[1],16,32);if(b){ac(o,o,16,20);ac(o,o,29,32)}}
 else{ac(16,62,8,40);ac(42,59,21,28,1)}
 if(f===1){ac(1,14,1,40);ac(15,15,16,24);ac(DX1+1,W-2,1,40);ac(DX1,DX1,16,20)}
 for(const o of odalar)if(o.f===f){ac(o.x1,o.x2,o.z1,o.z2);if(o.bant==='N')ac(o.k1,o.k2,15,15);else if(o.bant==='S')ac(o.k1,o.k2,33,33);else ac(o.k1,o.k2,21,21)}
 return g});
const dolu=(f,x,z)=>x<0||z<0||x>=W||z>=H?1:izgara[f][z*W+x];
const hucre=KAT.map((_,f)=>{const m=new Map();for(const o of odalar)if(o.f===f)for(let z=o.z1;z<=o.z2;z++)for(let x=o.x1;x<=o.x2;x++)m.set(z*W+x,o);return m});
function odaBul(f,x,z){if(f===1){if(x<15)return AMB;if(x>=DX1+1)return ANA}const i=Math.floor(x),j=Math.floor(z),r=hucre[f].get(j*W+i)||hucre[f].get((j+(j===15?-1:j===33||j===21?1:0))*W+i);return r||(f===4?HEL:undefined)}
const LP=(o,x,z)=>[o.cx+x*o.ca+z*o.sa,o.zd-x*o.sa+z*o.ca];
const KZ={A:18.5,B:31},BAG=BX.flatMap(b=>[b+2.5,b+25,b+46.5]);
const nokta=o=>o.px!==undefined?[o.px,o.pz]:o.bant==='Y'?[o.cx,18.5]:LP(o,0,o.tip==='asa'?1.6:2);
/* koridorda duvar dibinden değil ortadan git: kenardaki eşyaya takılma */
function yolBul(f,x,z,o,hat){const p=yolBul_(f,x,z,o,hat);if(f<4&&p.length>1&&Math.abs(p[1][0]-x)>5&&!odaBul(f,x,z))for(const k of[KZ.A,KZ.B])if(Math.abs(z-k)>.9&&Math.abs(z-k)<2.7)p.splice(1,0,[x+Math.sign(p[1][0]-x)*.8,k]);return p}
function yolBul_(f,x,z,o,hat){const p=[[x,z]],son=nokta(o),r=o.px===undefined||Math.hypot(x-o.px,z-o.pz)>6?odaBul(f,x,z):o;let k,cx=x;
 if(r===o)return[...p,son];
 if(r&&r.bant!=='Y'){const d=LP(r,0,.3);if((x-r.cx)*r.sa+(z-r.zd)*r.ca>.6)p.push(d);k=r.kor;cx=d[0]}else if(r){k='A';cx=r.kx;if(r===ANA?x>cx:x<cx)p.push([cx,18.5]);else cx=x}else k=z<=21.1?'A':z>=28.9?'B':null;
 const tx=o.px!==undefined?o.px:o.bant==='Y'?o.kx:o.cx,tk=o.px!==undefined?(o.pz<25?'A':'B'):o.kor,or=!r&&!!k;if(!r&&!or)k=tk;
 if(k!==tk){const g=c=>Math.abs(c-cx)*1.02+Math.abs(c-tx),b0=BAG.reduce((a,c)=>g(c)<g(a)?c:a),b=hat&&hat.o===o&&g(hat.b)<g(b0)+5?hat.b:b0;if(hat){hat.b=b;hat.o=o}if(!or)p.push([cx,KZ[k]]);if(!or||Math.abs(cx-b)>=1)p.push([b,KZ[k]]);p.push([b,KZ[tk]])}else if(!or&&Math.abs(cx-tx)>=1)p.push([cx,KZ[k]]);
 if(k!==tk||Math.abs(cx-tx)>=1||o.bant==='Y'&&!r)p.push([tx,KZ[tk]]);if(o.px===undefined&&o.bant!=='Y')p.push(LP(o,0,.3));p.push(son);return p}
const uzun=p=>{let u=0;for(let i=1;i<p.length;i++)u+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return u};
const blokOf=x=>kis(Math.floor((x-15)/48),0,NB-1);
const asansor=(f,b)=>ODA[KK[f]+'ABCDEFG'[f===4?0:b]+'M3'],park=(f,b)=>ODA[KK[f]+'ABCDEFG'[b]+'M0'];
const uzak=(a,b)=>Math.abs(a.f-b.f)*35+Math.abs(a.cx-b.cx)+(a.kor!==b.kor?12:0);
const enYakin=(tip,o,kos=()=>1)=>{let e=null,u=1e9;for(const q of odalar)if((Array.isArray(tip)?tip.includes(q.tip):q.tip===tip)&&kos(q)){const d=uzak(q,o);if(d<u){u=d;e=q}}return e};

/* ---------- kişiler ---------- */
const KAD='Ayşe,Fatma,Emine,Hatice,Zeynep,Elif,Sevim,Nurten,Gülsüm,Meryem,Derya,Selin,Büşra,Esra,Songül,Nazlı,Pınar,Hülya'.split(','),ERK='Mehmet,Mustafa,Ahmet,Ali,Hüseyin,Hasan,İsmail,Osman,Kemal,Yusuf,Murat,Emre,Burak,Serkan,Cemal,Tolga,Ramazan,Kadir'.split(',');
const SOY='Yılmaz,Kaya,Demir,Çelik,Şahin,Yıldız,Aydın,Arslan,Doğan,Kılıç,Koç,Kurt,Özkan,Şimşek,Polat,Korkmaz,Erdem,Aksoy,Güneş,Bulut'.split(',');
/* hasta: [ad, yaş, protokol, kadın, saç] */
const hastaYap=(s=Math.random())=>{const r=i=>ozet(s+'/'+i),k=r(1)<.5?1:0,y=Math.round(19+r(2)*68);return[(k?KAD:ERK)[r(3)*18|0]+' '+SOY[r(4)*20|0],y,String(200000+Math.round(r(5)*789999)),k,y>57?3:r(6)*3|0]};
const MESLEK=[
 {ad:'Taşıma personeli',k:'#1f8a86',alt:'#123a3d',is:'Sedyeyle hasta, elde ilaç, üç tekerlekli bisikletle kan ve numune taşırsın.'},
 {ad:'Hemşire',k:'#4b78c2',alt:'#2a477a',is:'Vital ölçer, ilaç uygular, hasta çağrılarına koşarsın.'},
 {ad:'Doktor',k:'#f4f5f2',alt:'#39464f',is:'Muayene eder, tetkik ister, yatış ve taburcu kararı verirsin.'},
 {ad:'Temizlik personeli',k:'#8c5aa0',alt:'#3e2c49',is:'Koridor ve odaları temizler, malzeme ikmali yaparsın.'},
 {ad:'Güvenlik personeli',k:'#26303b',alt:'#1a2027',is:'Devriye gezer, olaylara sakin biçimde müdahale edersin.'},
 {ad:'Danışma personeli',k:'#b5473c',alt:'#33272a',is:'Kayıt yapar, hasta ve yakınlarını doğru bölüme yönlendirirsin.'},
 {ad:'İdari personel',k:'#c9b48a',alt:'#3b3a3c',is:'Evrak dolaştırır, nöbet çizelgesi ve talepleri denetlersin.'},
 {ad:'Hasta',k:'#9cc4cf',alt:'#7aa5b2'},{ad:'Ziyaretçi',k:'#a8693d',alt:'#36404d'},{ad:'Eczacı',k:'#f2f2ec',alt:'#2c5a48'},{ad:'Laborant',k:'#dfeaf0',alt:'#3d5a70'},{ad:'Radyoloji teknikeri',k:'#4f9a8b',alt:'#24504a'},{ad:'Cerrah',k:'#3f9c78',alt:'#2f7a5c'},{ad:'Aşçı',k:'#fafafa',alt:'#4a4a4a'},{ad:'Teknisyen',k:'#3c5578',alt:'#26364e'},{ad:'112 paramediği',k:'#d0442c',alt:'#22324a'}];
const ODAMES={goz:1,kir:1,ybu:1,servis:1,uya:1,dog:1,diy:1,kuv:1,pol:2,ron:11,tom:11,mr:11,anj:12,amel:12,ecz:9,lab:10,kan:10,ster:14,ofis:6,kayit:5,kaf:13,mut:13,per:0,depo:3,cam:3,tek:14,morg:14,ars:6,top:6,fiz:11,oto:4,bekle:8};
const KISILIK=['güler yüzlü','telaşlı','titiz','şakacı','sakin','yorgun','konuşkan','ciddi'];
const SOZ={1:['Serum bitti, yenisini takıyorum.','Hocam birazdan vizite çıkacak.','Çağrı lambası yine yandı.','Nöbet devrinde görüşürüz.'],2:['Tetkik sonucunu bekliyorum.','Konsültasyon istedim, gelen olmadı.','Vizit uzun sürdü bugün.','Hastanın genel durumu iyi.'],0:['Sedye boş mu, alabilir miyim?','Tomografiye hasta indiriyorum.','Asansör yine dolu.','Bugün on beşinci nakil.'],3:['Burası ıslak, dikkat edin.','Az önce sildim, lütfen basmayın.','Malzeme bitti, depoya iniyorum.'],4:['Ziyaret saatleri kapıda yazıyor.','Her şey yolunda.','Lütfen yolu kapatmayalım.'],5:['Sıra numaranızı alın lütfen.','Kimliğinizi görebilir miyim?','Hangi bölüme geldiniz?'],6:['Evrak imzada bekliyor.','Nöbet çizelgesi bugün asılacak.','Talep sistemde görünmüyor.'],7:['Sıram ne zaman gelir acaba?','Sonuçlarım çıktı mı?','Allah razı olsun hepinizden.'],8:['Annemi görmeye geldim.','Kafeterya ne tarafta?','Ziyaret saati bitti mi?'],9:['İstem dosyasını alayım.','Soğuk zinciri bozmayalım.'],10:['Tüpleri çalkalamadan getirin.','Hemogram on dakikaya çıkar.'],11:['Sıradaki hastayı alabiliriz.','Nefesinizi tutun, kıpırdamayın.'],12:['Ameliyat listesi dolu bugün.','Ekip hazır, hastayı bekliyoruz.'],13:['Bugün kuru fasulye var.','Çay yeni demlendi.'],14:['Asansör bakımda, diğerini kullanın.','Monitörün kablosunu değiştirdim.'],15:['112 telsizi hiç susmuyor.']};
const SOHBET=[['Gece nasıldı?','Sorma, acil doluydu.'],['Çaya iniyor musun?','Şu işi bitireyim, geliyorum.'],['Nöbeti değişelim mi?','Cumartesi olursa olur.'],['Üç numaradaki hasta nasıl?','Daha iyi, yemeğini yedi.'],['Yemekte ne var?','Kuru fasulye, pilav.'],['Sedye gördün mü?','Parkta iki tane vardı.'],['Helikopter indi mi?','Beş dakikaya inecekmiş.']];

/* ---------- işler ---------- */
const ILAC=['Seftriakson 1 g flakon;Seftriakson 500 mg flakon','İnsülin glarjin kalem;İnsülin aspart kalem','Heparin 25.000 IU flakon;Heparin 5.000 IU flakon','Parasetamol 1 g infüzyon;Pantoprazol 40 mg flakon','Metoprolol 5 mg ampul;Metoklopramid 10 mg ampul','Ampisilin 1 g flakon;Amikasin 500 mg flakon','Sefazolin 1 g flakon;Sefepim 1 g flakon','Dopamin 200 mg ampul;Dobutamin 250 mg flakon'].map(s=>s.split(';'));
const NUM=['Hemogram ve biyokimya tüpleri','Kan gazı örneği','Kan kültürü şişeleri','Koagülasyon tüpü','İdrar örneği'];
// kaynak, hedef, araç, açıklama, ekler (o oksijen, s serum, m maske, d gidiş dönüş), öncelik
const NAKIL=[[['goz'],'ybu','sedye','Solunum sıkıntısı arttı, yoğun bakım yatağı hazır','os',1],[['kir'],'ybu','sedye','Acilden yoğun bakıma devir','os',1],[['goz','kir'],'tom','sedye','Kontrastlı tomografi','sd',1],[['goz','servis'],'ron','sandalye','Akciğer grafisi, damlacık izolasyonu','md',2],[['goz','servis'],'mr','sedye','Beyin MR','d',2],[['kir','goz'],'anj','sedye','Kalp krizi şüphesi, anjiyo ekibi bekliyor','os',1],[['kir','goz'],'amel','sedye','İç kanama, acil ameliyat','os',1],[['ybu'],'tom','sedye','Yoğun bakım hastası kontrol tomografisi','osd',1],[['servis'],'amel','sedye','Planlı ameliyat, aç ve hazır','s',2],[['uya'],'servis','sedye','Uyandı, servis yatağına dönüyor','os',2],[['goz'],'servis','sedye','Yatış kararı verildi','s',3],[['ybu'],'servis','sedye','Yoğun bakımdan servise çıkıyor','o',3],[['servis'],'diy','sandalye','Haftalık diyaliz seansı','',3],[['servis'],'fiz','sandalye','Fizik tedavi programı','',3],[['servis','goz'],'kayit','sandalye','Taburcu, yakınları bekliyor','',3],[['kir','ybu'],'morg','sedye','Ex. Üzeri örtülü, morga nakil','',3]];
const ONC=['','Acil','Öncelikli','Rutin'];
const ADIM={dosyaAl:'İstem dosyasını hemşireden al',ilacAl:'Dosyayı eczacıya ver, ilacı teslim al',ilacVer:'İlacı ve dosyayı hemşireye ver',numAl:'Numuneyi taşıma çantasına koy',numVer:'Numuneyi laborantla birlikte kaydet',ambAl:'Hastayı ambulanstan sedyene çek',helAl:'Hastayı helikopterden sedyene çek',hastaAl:'Hastayı al',cekim:'Hastayı çekime al',yatir:'Hastayı yatağa çek',ugurla:'Hastayı yakınlarına teslim et',gorVer:'Hastayı teknikere teslim et',gorAl:'Çekimi biten hastayı al',exAl:'Ex hastayı teslim al',morg:'Morga teslim et',kanAl:'Kan merkezinden torbayı al',kanVer:'Kanı hemşireye teslim et',tupAl:'Dolu oksijen tüpünü al (yeşil tüpler)'};
const soru=(b,m,d,y,ac='')=>({b,m,l:karis([d,...y]),d,ac});
const SORU={
 vital(){const s=tam(84,99),n=tam(58,138),t=tam(85,178),a=(36+Math.random()*3).toFixed(1).replace('.',','),k=s<90||n>125||t<90;return soru('Vital bulgular',`SpO₂ %${s}, nabız ${n}, büyük tansiyon ${t}, ateş ${a} °C. Oyun kuralı: SpO₂ 90 altı, nabız 125 üstü ya da tansiyon 90 altı hemen bildirilir.`,k?'Doktora hemen haber ver':'Takip formuna kaydet',[k?'Takip formuna kaydet':'Doktora hemen haber ver','Monitörü kapat'],k?'Sınır dışı değer bildirilir.':'Değerler takip sınırları içinde.')},
 ilac(t){const i=ILAC[t.x%ILAC.length],p=t.k?t.k[2]:'410233';return soru('İlaç güvenliği',`İstem: ${i[0]}, ${t.k?t.k[0]:'yatak 1'}, protokol ${p}. Tepside hangisi doğru?`,`${i[0]}, protokol ${p}`,[`${i[1]}, protokol ${p}`,`${i[0]}, protokol ${tam(200000,989999)}`],'Doğru hasta, doğru ilaç, doğru doz.')},
 cagri(){return sec([soru('Hasta çağrısı','Hasta: “Serumun takıldığı yer yanıyor.”','Damar yolunu kontrol et',['Serumu hızlandır','Geçer deyip çık']),soru('Hasta çağrısı','Hasta: “Başım dönüyor, kalkıp tuvalete gideceğim.”','Yatakta kalmasını iste, eşlik et',['Tek başına gönder','Korkulukları indir, çık']),soru('Hasta çağrısı','Hasta yakını: “Monitör ötüyor!”','Önce hastaya bak, sonra probu kontrol et',['Alarmı kapat ve çık','Sesini kıs'])])},
 devir(){return soru('Nöbet devri','Devirde önce ne söylenir?','Hastanın kimliği, tanısı ve son durumu',['Kafeterya menüsü','Yalnızca yatak numarası'])},
 muayene(){return sec([soru('Muayene','Ani başlayan göğüs ağrısı, terleme.','EKG ve kardiyak enzim iste',['Diz grafisi iste','Cilt testi iste']),soru('Muayene','Düşme sonrası bilekte şişlik ve ağrı.','El bileği grafisi iste',['Beyin MR iste','Solunum testi iste']),soru('Muayene','Üç gündür ateş, öksürük, balgam.','Dinle, akciğer grafisi ve hemogram iste',['Anjiyo planla','Alçıya al']),soru('Muayene','Konuşma bozukluğu, kolda ani güçsüzlük.','İnme ekibine haber ver, acil görüntüleme iste',['Yarına randevu ver','Diyet öner'])])},
 sonuc(){const h=rnd(6,15),d=h<7.5;return soru('Sonuç değerlendirme',`Hemoglobin ${h.toFixed(1).replace('.',',')} g/dL (oyun sınırı 7,5). Kararın?`,d?'Hastayı yeniden değerlendir, kan hazırlığı iste':'Takibe devam et',[d?'Takibe devam et':'Kan hazırlığı iste','Sonucun silinmesini iste'])},
 karar(){const i=Math.random()<.5;return soru('Yatış ya da taburcu',i?'Ağrısı geçti, değerleri normal, yürüyor, yakını yanında.':'Ateşi sürüyor, oksijen ihtiyacı var.',i?'Taburcu et, kontrol randevusu ver':'Servise yatır',[i?'Yoğun bakıma yatır':'Taburcu et','Karar vermeden ayrıl'])},
 kons(){return soru('Konsültasyon','Ortopedi hastasında yeni çarpıntı var. Kime danışırsın?','Kardiyoloji',['Göz hastalıkları','Cildiye'])},
 olay(){return sec([soru('Olay','Hasta yakını bekleme süresine bağırıyor.','Sakin konuş, kenara davet et, bilgi verilmesini sağla',['Sen de bağır','Görmezden gel']),soru('Olay','Ziyaretçi kırmızı alana izinsiz girmeye çalışıyor.','Kibarca durdur, bilgilendirme odasına yönlendir',['İçeri al','İterek çıkar']),soru('Olay','Koridorda sahipsiz bir çanta var.','Alanı boşalt, amirliğe telsizle bildir',['Çantayı aç','Çöpe at']),soru('Olay','Kaybolmuş bir çocuk ağlıyor.','Yanında kal, danışmadan anons iste',['Dışarı yönlendir','Tek başına beklet'])])},
 yon(){const o=sec(odalar.filter(q=>!['ekp','asa','mer','bos'].includes(q.tip)&&!/\d$/.test(q.ad)&&odalar.filter(r=>r.ad===q.ad).length===1)),t=q=>`${BLOK[q.b]}, ${KAT[q.f]}`,y=new Set;while(y.size<2){const q=sec(odalar);if(t(q)!==t(o))y.add(t(q))}return soru('Yönlendirme',`“${o.ad} nerede?”`,t(o),[...y],o.ad+': '+t(o))},
 kayit(){const h=hastaYap(),c=h[2].split('');[c[2],c[4]]=[c[4],c[2]];const y=c.join('')===h[2]?String(+h[2]+9):c.join('');return soru('Hasta kaydı',`${h[0]}, ${h[1]} yaş. Kol bandında protokol ${h[2]}. Hangi kayıt eşleşiyor?`,`${h[0]}, ${h[2]}`,[`${h[0]}, ${y}`,`${hastaYap()[0]}, ${h[2]} (pasif)`])},
 triyaj(){return sec([soru('Triyaj','Bilinci bulanık, nefes almakta zorlanıyor.','Kırmızı alan',['Sarı alan','Yeşil alan']),soru('Triyaj','Karın ağrısı, ateşi var, genel durumu orta.','Sarı alan',['Kırmızı alan','Yeşil alan']),soru('Triyaj','İki gündür boğaz ağrısı, ayakta ve rahat.','Yeşil alan',['Kırmızı alan','Sarı alan'])])},
 cizelge(){const a=karis(ERK).slice(0,3);return soru('Nöbet çizelgesi',`${a[0]} pazartesi gece nöbetinden çıktı. Salı sabahına kimi yazarsın?`,`${a[1]}, pazartesi izinliydi`,[`${a[0]}, yeni çıktı`,`${a[2]}, yıllık izinde`],'Gece nöbetinden sonra dinlenme gerekir.')},
 stok(){const n=tam(3,9);return soru('Malzeme talebi',`Serviste ${n} kutu eldiven kaldı, haftalık kullanım ${n*4} kutu. Talep?`,`${n*4} kutu`,['0 kutu',`${n*400} kutu`])}
};
/* meslek işleri: ad, açıklama, adımlar [hedef tip, tür, soru, yazı], öncelik */
const ISLER={
 1:[['Vital takibi','Saatlik ölçüm zamanı geldi',[['bed','tut','vital','Vital bulguları ölç']],2],['İlaç uygulama','Eczaneden al, hastaya uygula',[['ecz','al','','İlacı eczaneden al'],['bed','tut','ilac','İlacı doğrula ve uygula']],2],['Hasta çağrısı','Çağrı lambası yanıyor',[['bed','sor','cagri','Hastayla ilgilen']],1],['Mavi kod','Arest! Kalp masajını doktor yapıyor, ona yardım et',[['bed','tut','','Doktora yardım ediyorsun']],1],['Nakil hazırlığı','Hasta nakil için hazırlanacak',[['bed','tut','','Hastayı nakle hazırla'],['per','sor','devir','Devir notunu anlat']],3]],
 2:[['Muayene','Hasta değerlendirilmeyi bekliyor',[['bed','tut','muayene','Hastayı muayene et']],2],['Sonuç değerlendirme','Laboratuvar sonucu çıktı',[['lab','sor','sonuc','Sonucu incele'],['bed','sor','karar','Hastaya kararını açıkla']],2],['Konsültasyon','Başka bölümden görüş gerekiyor',[['bed','sor','kons','Konsültasyon iste']],1],['Vizit','Üç hasta sırayla görülecek',[['bed','tut','','Birinci hastayı gör'],['bed','tut','','İkinci hastayı gör'],['bed','tut','karar','Üçüncü hastayı gör']],3],['Mavi kod','Arest! Resüsitasyonu yönet',[['bed','cpr','','Resüsitasyonu başlat']],1],['Entübasyon','Solunum yetmezliği, hasta entübe edilecek',[['kir','entu','','Hastayı entübe et']],1],['Ameliyat','Ekip seni bekliyor',[['amel','ameliyat','','Ameliyata katıl']],1]],
 3:[['Koridor temizliği','Yere dökülme bildirildi',[['kor','paspas','','Dökülmeyi temizle']],1],['Kat temizliği','Üç nokta paspaslanacak',[['kor','paspas','','Birinci noktayı sil'],['kor','paspas','','İkinci noktayı sil'],['kor','paspas','','Üçüncü noktayı sil']],3],['Oda temizliği','Taburcu sonrası oda hazırlanacak',[['bed','paspas','','Odayı temizle']],2],['Malzeme ikmali','Peçete ve dezenfektan bitmiş',[['depo','al','','Malzemeyi depodan al'],['bed','ver','','Malzemeyi yerleştir']],3]],
 4:[['Devriye','Dört nokta kontrol edilecek',[['kor','bak','','Birinci noktayı kontrol et'],['kor','bak','','İkinci noktayı kontrol et'],['kor','bak','','Üçüncü noktayı kontrol et'],['kor','bak','','Dördüncü noktayı kontrol et']],3],['Olay müdahalesi','Telsizden yardım istendi',[['kor','sor','olay','Olaya müdahale et']],1],['Bekleme salonu','Kalabalık düzenlenecek',[['bekle','bak','','Salonu kontrol et'],['bekle','sor','olay','Kişiyle konuş']],2],['Ziyaretçi yardımı','Yolunu kaybeden var',[['kor','sor','yon','Yol tarif et']],2]],
 5:[['Hasta kaydı','Bankoda hasta bekliyor',[['kayit','sor','kayit','Kaydı eşleştir']],2],['Yol tarifi','Hasta yakını soruyor',[['kayit','sor','yon','Bölümü tarif et']],2],['Triyaj desteği','Acil girişinde sıra var',[['kayit','sor','triyaj','Alanı belirle']],1],['Dosya teslimi','Kayıt dosyası bölüme gidecek',[['kayit','al','','Dosyayı al'],['pol','ver','','Dosyayı teslim et']],3]],
 6:[['Evrak dolaşımı','Evrak imzaya gidecek',[['ofis','al','','Evrakı al'],['pol','ver','','İmzalat'],['ofis','ver','','Evrakı kayda ver']],3],['Nöbet çizelgesi','Çizelgede boşluk var',[['ofis','sor','cizelge','Çizelgeyi düzenle']],1],['Malzeme talebi','Servisten talep geldi',[['depo','bak','','Stoğu say'],['ofis','sor','stok','Talebi onayla']],2]]
};
const UNVAN=[['Yeni personel',0,'Standart çalışma'],['Deneyimli personel',120,'Koşarken yarı enerji harcarsın'],['Kıdemli personel',320,'Çarpmalar hastayı daha az sarsar'],['Ekip lideri',650,'Listedeki bir işi ekibe devredebilirsin'],['Bölüm sorumlusu',1100,'Çalışırken hastane panosunu açabilirsin'],['Hastane yönetimi',1800,'Ek ambulans ve helikopter çağırabilirsin']];
const VARD=[['Sabah',8],['Akşam',16],['Gece',0]];

const odaAd=ad=>odalar.find(o=>o.ad===ad),GOR=new Set(['ron','tom','mr']),UCRET=[3000,3500,6000,2800,3000,2900,3200];

const KAN=['Eritrosit süspansiyonu','Taze donmuş plazma','Trombosit süspansiyonu'],GRUP=['A Rh+','0 Rh+','B Rh+','AB Rh+','A Rh−','0 Rh−','B Rh−','AB Rh−'],grupOf=h=>GRUP[[0,0,0,0,1,1,1,2,2,3,4,5,6,7][ozet(h[2]+'g')*14|0]];
