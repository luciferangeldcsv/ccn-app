'use strict';
/* Uygulama için çevrim içi oda: herkese açık MQTT aracısı üzerinden, Claude odasıyla aynı arayüz.
   Gelen her veri oyun.js içinde sınırlanıp temizlenir (say, met, temizD). */
function mqttOda(){
 const ADR=window.AGADRES||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],KOK='sehirhastanesi/a4/p/';
 let kim;try{kim=sessionStorage.getItem('agKim')}catch(e){}if(!kim){kim='u'+Math.random().toString(36).slice(2,12);try{sessionStorage.setItem('agKim',kim)}catch(e){}}
 const enc=new TextEncoder(),dec=new TextDecoder(),durum={},es=new Map(),BG=[];let cb=null,dus=null,kirli=false,sonY=0;
 const yaz=s=>{const b=enc.encode(s),o=new Uint8Array(b.length+2);o[0]=b.length>>8;o[1]=b.length&255;o.set(b,2);return o};
 const paket=(tip,...p)=>{const n=p.reduce((a,b)=>a+b.length,0),u=[];let k=n;do{let d=k%128;k=Math.floor(k/128);if(k)d|=128;u.push(d)}while(k);const o=new Uint8Array(1+u.length+n);o[0]=tip;o.set(u,1);let i=1+u.length;for(const b of p){o.set(b,i);i+=b.length}return o};
 const acikMi=()=>BG.some(b=>b.acik);
 const bildir=()=>{if(!cb)return;const l=[{peer:kim,sameTab:true,kind:'viewer',presence:durum,updatedAt:Date.now()}];for(const e of es.values())l.push(e);try{cb({peers:l})}catch(e){}};
 /* herkes birbirini görsün diye ileti açık olan her sunucuya gider; sn ile yinelenen ve geciken ileti atılır */
 const gonder=b_=>{if(!acikMi())return;durum.sn=Date.now();const j=JSON.stringify(durum);if(j.length>15000)return;sonY=Date.now();kirli=false;const p=paket(0x30,yaz(KOK+kim),enc.encode(j));for(const b of b_?[b_]:BG)if(b.acik)try{b.ws.send(p)}catch(e){}};
 function isle(B,b){B.t=B.t.length?(()=>{const o=new Uint8Array(B.t.length+b.length);o.set(B.t);o.set(b,B.t.length);return o})():b;
  for(;;){const T_=B.t;if(T_.length<2)return;let n=0,c=1,i=1,d;do{if(i>=T_.length)return;d=T_[i++];n+=(d&127)*c;c*=128}while(d&128&&i<5);if(n>24000){try{B.ws.close()}catch(e){}B.t=new Uint8Array(0);return}if(T_.length<i+n)return;const p=T_.subarray(i,i+n),tip=T_[0]>>4;B.t=T_.slice(i+n);
   if(tip===2){B.acik=true;B.ws.send(paket(0x82,new Uint8Array([0,1]),yaz(KOK+'+'),new Uint8Array([0])));gonder(B)}
   else if(tip===3&&p.length>2){const tl=p[0]<<8|p[1],konu=dec.decode(p.subarray(2,2+tl)),id=konu.slice(KOK.length);if(!konu.startsWith(KOK)||id===kim||!/^[a-z0-9]{3,14}$/.test(id))continue;const g=p.subarray(2+tl);
    if(!g.length)continue;let v;try{v=JSON.parse(dec.decode(g))}catch(e){continue}if(!v||typeof v!=='object'||Array.isArray(v))continue;if(v.cik){if(es.delete(id))bildir();continue}const e=es.get(id);if(e&&typeof v.sn==='number'&&e.presence.sn>=v.sn&&e.presence.sn-v.sn<6e4)continue;if(!e&&es.size>=24)continue;es.set(id,{peer:id,sameTab:false,kind:'viewer',presence:v,updatedAt:Date.now()});bildir()}}}
 function baglan(B){B.acik=false;B.t=new Uint8Array(0);let w;try{w=new WebSocket(B.adr,'mqtt')}catch(e){setTimeout(baglan,15000,B);return}B.ws=w;w.binaryType='arraybuffer';
  w.onopen=()=>w.send(paket(0x10,yaz('MQTT'),new Uint8Array([4,2,0,30]),yaz('sh'+kim)));
  w.onmessage=e=>{if(w===B.ws&&e.data instanceof ArrayBuffer)isle(B,new Uint8Array(e.data))};
  w.onclose=()=>{if(w!==B.ws)return;B.acik=false;if(!acikMi()&&es.size){es.clear();if(dus)try{dus()}catch(e){}bildir()}B.dn=Math.min(40000,(B.dn||2500)*1.6);setTimeout(baglan,B.dn,B)};w.onerror=()=>{try{w.close()}catch(e){}}}
 let pg=0;setInterval(()=>{const t=Date.now();if(acikMi()){if(kirli&&t-sonY>190||t-sonY>4000)gonder();if(t-pg>18000){pg=t;for(const b of BG)if(b.acik){b.dn=0;try{b.ws.send(new Uint8Array([0xC0,0]))}catch(e){}}}}let d=false;for(const[k,e]of es)if(t-e.updatedAt>15000){es.delete(k);d=true}if(d)bildir()},250);
 addEventListener('pagehide',()=>{for(const b of BG)try{if(b.acik)b.ws.send(paket(0x30,yaz(KOK+kim),enc.encode('{"cik":1}')))}catch(e){}});
 for(const adr of ADR){const b={adr,acik:false,t:new Uint8Array(0)};BG.push(b);baglan(b)}
 return{kimlik:kim,baglimi:acikMi,onPeers(f,d){cb=f;dus=d;bildir()},presence(o){for(const k in o)if(o[k]===null||o[k]===undefined)delete durum[k];else durum[k]=o[k];kirli=true;bildir.ben||(bildir.ben=1,setTimeout(()=>{bildir.ben=0;bildir()},0));return Promise.resolve()}};
}
