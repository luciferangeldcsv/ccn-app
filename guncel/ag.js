'use strict';
/* Uygulama için çevrim içi oda: herkese açık MQTT aracısı üzerinden, Claude odasıyla aynı arayüz.
   Gelen her veri oyun.js içinde sınırlanıp temizlenir (say, met, temizD). */
function mqttOda(){
 const ADR=window.AGADRES||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],KOK='sehirhastanesi/a4/p/';
 let kim;try{kim=sessionStorage.getItem('agKim')}catch(e){}if(!kim){kim='u'+Math.random().toString(36).slice(2,12);try{sessionStorage.setItem('agKim',kim)}catch(e){}}
 const enc=new TextEncoder(),dec=new TextDecoder(),durum={},es=new Map();let ws=null,acik=false,cb=null,dus=null,kirli=false,sonY=0,sonJ='',sira=0,tampon=new Uint8Array(0),kapali=false;
 const yaz=s=>{const b=enc.encode(s),o=new Uint8Array(b.length+2);o[0]=b.length>>8;o[1]=b.length&255;o.set(b,2);return o};
 const paket=(tip,...p)=>{const n=p.reduce((a,b)=>a+b.length,0),u=[];let k=n;do{let d=k%128;k=Math.floor(k/128);if(k)d|=128;u.push(d)}while(k);const o=new Uint8Array(1+u.length+n);o[0]=tip;o.set(u,1);let i=1+u.length;for(const b of p){o.set(b,i);i+=b.length}return o};
 const bildir=()=>{if(!cb)return;const l=[{peer:kim,sameTab:true,kind:'viewer',presence:durum,updatedAt:Date.now()}];for(const e of es.values())l.push(e);try{cb({peers:l})}catch(e){}};
 const gonder=()=>{if(!acik)return;const j=JSON.stringify(durum);if(j.length>9000)return;sonJ=j;sonY=Date.now();kirli=false;try{ws.send(paket(0x30,yaz(KOK+kim),enc.encode(j)))}catch(e){}};
 function isle(b){tampon=tampon.length?(()=>{const o=new Uint8Array(tampon.length+b.length);o.set(tampon);o.set(b,tampon.length);return o})():b;
  for(;;){if(tampon.length<2)return;let n=0,c=1,i=1,d;do{if(i>=tampon.length)return;d=tampon[i++];n+=(d&127)*c;c*=128}while(d&128&&i<5);if(n>20000){try{ws.close()}catch(e){}tampon=new Uint8Array(0);return}if(tampon.length<i+n)return;const p=tampon.subarray(i,i+n),tip=tampon[0]>>4;tampon=tampon.slice(i+n);
   if(tip===2){acik=true;ws.send(paket(0x82,new Uint8Array([0,1]),yaz(KOK+'+'),new Uint8Array([0])));gonder()}
   else if(tip===3&&p.length>2){const tl=p[0]<<8|p[1],konu=dec.decode(p.subarray(2,2+tl)),id=konu.slice(KOK.length);if(!konu.startsWith(KOK)||id===kim||!/^[a-z0-9]{3,14}$/.test(id))continue;const g=p.subarray(2+tl);
    if(!g.length){if(es.delete(id))bildir();continue}let v;try{v=JSON.parse(dec.decode(g))}catch(e){continue}if(!v||typeof v!=='object'||Array.isArray(v))continue;if(!es.has(id)&&es.size>=24)continue;es.set(id,{peer:id,sameTab:false,kind:'viewer',presence:v,updatedAt:Date.now()});bildir()}}}
 function baglan(){if(kapali)return;acik=false;tampon=new Uint8Array(0);let w;try{w=new WebSocket(ADR[sira++%ADR.length],'mqtt')}catch(e){setTimeout(baglan,8000);return}ws=w;w.binaryType='arraybuffer';
  w.onopen=()=>w.send(paket(0x10,yaz('MQTT'),new Uint8Array([4,6,0,30]),yaz('sh'+kim),yaz(KOK+kim),new Uint8Array([0,0])));
  w.onmessage=e=>{if(w===ws&&e.data instanceof ArrayBuffer)isle(new Uint8Array(e.data))};
  w.onclose=()=>{if(w!==ws)return;acik=false;if(es.size){es.clear();if(dus)try{dus()}catch(e){}bildir()}setTimeout(baglan,5000)};w.onerror=()=>{try{w.close()}catch(e){}}}
 setInterval(()=>{const t=Date.now();if(acik){if(kirli&&t-sonY>190||t-sonY>4000)gonder();if(t%20000<260)try{ws.send(new Uint8Array([0xC0,0]))}catch(e){}}let d=false;for(const[k,e]of es)if(t-e.updatedAt>15000){es.delete(k);d=true}if(d)bildir()},250);
 addEventListener('pagehide',()=>{try{if(acik)ws.send(paket(0x30,yaz(KOK+kim),new Uint8Array(0)))}catch(e){}});
 baglan();
 return{kimlik:kim,baglimi:()=>acik,onPeers(f,d){cb=f;dus=d;bildir()},presence(o){for(const k in o)if(o[k]===null||o[k]===undefined)delete durum[k];else durum[k]=o[k];kirli=true;bildir.ben||(bildir.ben=1,setTimeout(()=>{bildir.ben=0;bildir()},0));return Promise.resolve()}};
}
