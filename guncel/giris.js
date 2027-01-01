'use strict';
/* açılış: buğulu cam açılır, ambulans çakarları (CSS) ve ince yağmur */
window.giris=(()=>{const C=document.getElementById('yagmur'),k=document.getElementById('kapak'),c=C.getContext('2d'),az=matchMedia('(prefers-reduced-motion:reduce)').matches;let calis=0,son=0,w=0,h=0,D=[];
 const boy=()=>{w=C.width=innerWidth;h=C.height=innerHeight;D=[...Array(Math.min(110,Math.round(w*h/5200)))].map(()=>({x:Math.random()*w*1.1,y:Math.random()*h,z:.4+Math.random()*.6}))};
 function ciz(n){if(!calis)return;requestAnimationFrame(ciz);if(n-son<32)return;const dt=Math.min(.06,(n-son)/1000);son=n;c.clearRect(0,0,w,h);c.lineWidth=1;for(const z of[.5,.7,.9]){c.strokeStyle=`rgba(205,222,232,${z*.27})`;c.beginPath();for(const d of D){if(Math.abs(d.z-z)>.1+(z===.5?.02:0))continue;d.y+=h*2.1*d.z*dt;d.x-=h*.22*d.z*dt;if(d.y>h){d.y=-20;d.x=Math.random()*w*1.1}c.moveTo(d.x,d.y);c.lineTo(d.x+2.2*d.z,d.y-21*d.z)}c.stroke()}}
 const api={basla(){if(calis||az)return;calis=1;son=performance.now();boy();requestAnimationFrame(ciz)},dur(){calis=0},bitir(){k.classList.remove('film','s1','s2')}};
 addEventListener('resize',()=>calis&&boy());k.addEventListener('pointerdown',api.bitir,{once:true});
 if(az)api.bitir();else{setTimeout(()=>k.classList.add('s1'),700);setTimeout(()=>k.classList.add('s2'),2400);setTimeout(api.bitir,3400)}
 api.basla();return api})();
