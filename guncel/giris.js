'use strict';
/* açılış: buğulu camın ardında gece hastanesi, ambulans ışıkları ve süzülen damlalar */
window.giris=(()=>{const B=document.getElementById('bugu'),C=document.getElementById('damla'),k=document.getElementById('kapak'),b=B.getContext('2d'),c=C.getContext('2d');let calis=0,t0=0,son=0,D=[],iz=[],w=0,h=0;const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const BW=160,BH=90;B.width=BW;B.height=BH;B.style.imageRendering='auto';B.style.filter='blur(5px)';B.style.transform='scale(1.04)';
 const kule=[[4,34,15],[22,24,17],[42,30,15],[60,20,18],[81,28,16],[100,24,17],[120,32,15],[138,27,18]],pen=[];for(const[x,y,g]of kule)for(let j=y+3;j<62;j+=3)for(let i=x+2;i<x+g-2;i+=3)if(Math.random()<.45)pen.push([i,j,Math.random()]);
 function boy(){w=C.width=Math.round(innerWidth*Math.min(1.5,devicePixelRatio||1));h=C.height=Math.round(innerHeight*Math.min(1.5,devicePixelRatio||1));D=[];const o=w/900+.35;for(let i=0;i<130;i++)D.push({x:Math.random()*w,y:Math.random()*h,r:(1+Math.random()*Math.random()*7)*o,v:0,b:Math.random()*20})}
 const isik=(x,y,r,rk,a)=>{if(a<=0)return;const g=b.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rk},${a})`);g.addColorStop(.35,`rgba(${rk},${a*.38})`);g.addColorStop(1,`rgba(${rk},0)`);b.fillStyle=g;b.fillRect(0,0,BW,BH)};
 function ciz(n){if(!calis)return;requestAnimationFrame(ciz);if(n-son<(az?900:33))return;const dt=Math.min(.1,(n-son)/1000);son=n;const t=(n-t0)/1000;
  // ambulans sağdan yaklaşır, acilin önünde durur
  const g=Math.min(1,t/5),yum=1-Math.pow(1-g,3),ax=168-yum*112,ay=71,f=az?0:t*2.1%1,kr=f<.12||f>.2&&f<.32?1:.08,mv=f>.5&&f<.62||f>.7&&f<.82?1:.08;
  b.globalCompositeOperation='source-over';const s=b.createLinearGradient(0,0,0,BH);s.addColorStop(0,'#050b14');s.addColorStop(.6,'#122533');s.addColorStop(.72,'#1b2c33');s.addColorStop(1,'#060d11');b.fillStyle=s;b.fillRect(0,0,BW,BH);
  for(const[x,y,q]of kule){b.fillStyle='#0a161d';b.fillRect(x,y,q,64-y)}for(const[x,y,q]of pen){b.fillStyle=q<.5?'#ffd48a':q<.8?'#bfe6ee':'#7fa9b5';b.globalAlpha=.35+.5*q;b.fillRect(x,y,1.5,1.3)}b.globalAlpha=1;
  b.fillStyle='#0c1b22';b.fillRect(0,60,BW,10);b.fillStyle='#d0342c';b.fillRect(38,61,26,5);b.fillStyle='#ffe9e2';b.fillRect(42,62.6,18,1.6);b.fillStyle='#cfeaf0';b.fillRect(36,67,30,4);
  b.globalCompositeOperation='lighter';isik(51,66,30,'208,52,44',.35);isik(51,70,26,'190,230,240',.3);isik(ax-9,ay+4,26,'255,240,205',.75);isik(ax-3,ay-4,58,'255,30,24',.95*kr);isik(ax+5,ay-4,62,'40,90,255',1*mv);isik(ax-3,88,34,'255,40,30',.45*kr);isik(ax+5,88,36,'50,100,255',.5*mv);
  b.globalCompositeOperation='source-over';b.fillStyle='#e8ece8';b.fillRect(ax-8,ay-3,20,9);b.fillStyle='#d0342c';b.fillRect(ax-8,ay+1,20,1.6);b.fillStyle='#16242a';b.fillRect(ax-8,ay-2,4,3);
  b.fillStyle=`rgba(150,175,182,${.13+.03*Math.sin(t*.7)})`;b.fillRect(0,0,BW,BH);
  // damlalar
  c.clearRect(0,0,w,h);const rk=kr>.5?'255,140,130':mv>.5?'150,180,255':'215,235,238';
  for(const d of D){if(!az){d.b-=dt;if(d.b<0&&d.r>3){d.v=Math.min(h*.5,d.v+h*.35*dt);d.y+=d.v*dt;if(Math.random()<.12)d.v*=.25;if(Math.random()<.25)iz.push([d.x,d.y,d.r*.35,1]);if(d.y>h+20){d.y=-10;d.x=Math.random()*w;d.v=0;d.b=Math.random()*14}}}
   const q=c.createRadialGradient(d.x-d.r*.3,d.y-d.r*.35,0,d.x,d.y,d.r);q.addColorStop(0,`rgba(${rk},.75)`);q.addColorStop(.55,`rgba(${rk},.16)`);q.addColorStop(1,'rgba(0,0,0,.28)');c.fillStyle=q;c.beginPath();c.ellipse(d.x,d.y,d.r*.9,d.r*(1+Math.min(.5,d.v/h)),0,0,7);c.fill()}
  iz=iz.filter(a=>(a[3]-=dt*.35)>0).slice(-220);for(const a of iz){c.fillStyle=`rgba(${rk},${a[3]*.35})`;c.beginPath();c.arc(a[0],a[1],a[2],0,7);c.fill()}}
 const api={basla(){if(calis)return;calis=1;t0=son=performance.now();boy();requestAnimationFrame(ciz)},dur(){calis=0},bitir(){k.classList.remove('film','s1','s2')}};
 addEventListener('resize',()=>calis&&boy());k.addEventListener('pointerdown',api.bitir,{once:true});
 if(az)api.bitir();else{setTimeout(()=>k.classList.add('s1'),900);setTimeout(()=>k.classList.add('s2'),2900);setTimeout(api.bitir,4600)}
 api.basla();return api})();
