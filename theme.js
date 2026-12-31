/* theme.js - seasonal look of the shop pages (index, Login, pay, profile).
   The Owner picks it in Staff Panel > Shop Settings > Site theme (saved as prices.site_theme).
   'newyear' = New Year festival, 'winter' = the snowy look. Styles are in theme.css. */
(function(){
const root=document.documentElement, DEF='newyear';
const cfg=()=>{try{return JSON.parse(localStorage.getItem('lyr-cfg'))}catch(e){return null}};
const pick=c=>{const t=c&&c.prices&&c.prices.site_theme;return t==='winter'||t==='newyear'?t:DEF};
const on=()=>root.dataset.fest==='newyear';
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
root.dataset.fest=pick(cfg());   // set before the page paints

/* ---------- icons ---------- */
const I=(d,x)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/>${x||''}</svg>`;
const IC={
 pet:I('M12 12.5c-2.6 0-5 2.3-5 4.6 0 1.6 1.2 2.4 2.6 2.4 1 0 1.600-.4 2.400-.4s1.400.4 2.400.4c1.400 0 2.600-.8 2.600-2.400 0-2.300-2.400-4.600-5-4.600z','<ellipse cx="5.500" cy="11" rx="1.700" ry="2.200"/><ellipse cx="9.500" cy="6.800" rx="1.700" ry="2.400"/><ellipse cx="14.500" cy="6.800" rx="1.700" ry="2.400"/><ellipse cx="18.500" cy="11" rx="1.700" ry="2.200"/>'),
 weapon:I('M20.500 3.500l-1 4.500L9.500 18 6 14.500 16 4.500zM4.500 13l6.500 6.500M7 17l-3.500 3.500M19 4.900L8 16'),
 ground:I('M12 3v3M12 18v3M3 12h3M18 12h3M12 7.500l3.900 6.700H8.100z','<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="9.200" stroke-dasharray="3 2.600"/>'),
 cape:I('M8.500 4.500C10 6 14 6 15.500 4.500L20 19.500c-2 .2-2.700 1-4 1s-2.500-1-4-1-2.700 1-4 1-2-.8-4-1zM8.500 4.500L10 19.800M15.500 4.500L14 19.800'),
 helm:I('M5 20v-8a7 7 0 0114 0v8l-4.500-1.500V14l2.500-1.500H7L9.500 14v4.500zM12 5V2.500M12 12.500V17'),
 entity:I('M12 2.500l6 8-6 11-6-11zM6 10.500h12M12 2.500l-2.500 8 2.500 11 2.500-11z','<path d="M3 5v2.500M1.800 6.200h2.500M20.800 16v2.500M19.500 17.200H22"/>'),
 title:I('M6.500 4h11a2 2 0 012 2v1.500h-4V18a2 2 0 01-2 2H6a2 2 0 01-2-2v-1.500h9.500V18M15.500 6v1.500M6.500 4a2 2 0 00-2 2v10.500M8 8.500h4M8 12h4'),
 cls:I('M12 2.800l7.500 2.700v5.800c0 4.700-3.100 8-7.500 9.900-4.400-1.900-7.500-5.200-7.500-9.900V5.500zM12 7.500l1.300 2.700 3 .4-2.200 2.100.6 3-2.700-1.500-2.700 1.500.6-3-2.200-2.100 3-.4z'),
 pack:I('M4 10.500V9a4.500 4.500 0 014.500-4.500h7A4.500 4.500 0 0120 9v1.500M3.500 10.500h17V19h-17zM10 9v4.200h4V9zM7 10.500V19M17 10.500V19'),
 map:I('M3.500 6l5.500-2 6 2 5.500-2v14L15 20l-6-2-5.500 2zM9 4v14M15 6v14'),
 member:I('M3.500 8l4.500 4 4-7 4 7 4.500-4-1.700 10H5.200zM5.500 21h13'),
 store:I('M5 9.500V20h14V9.500M3.500 9.500L5.500 4h13l2 5.500c0 1.500-1.200 2.500-2.800 2.500S15 11 15 9.500c0 1.500-1.300 2.500-3 2.500s-3-1-3-2.500C9 11 7.900 12 6.300 12S3.500 11 3.500 9.500zM10 20v-4.500h4V20')};
const TAB={Items:'weapon',Classes:'cls',Packages:'pack',Maps:'map',Membership:'member',Store:'store'};
const iconOf=(n,tab)=>/\bpet\b/i.test(n)?'pet':/weapon/i.test(n)?'weapon':/ground/i.test(n)?'ground':/cape/i.test(n)?'cape':/helm/i.test(n)?'helm':/entity/i.test(n)?'entity':/title|prefix/i.test(n)?'title':/class/i.test(n)?'cls':/map|guild/i.test(n)?'map':TAB[tab]||'pack';

/* ---------- scene: festival town on the lake ---------- */
const house=(x,w,h,r)=>`<path d="M${x} 345V${300-h}l${w/2}-${r} ${w/2} ${r}V345z"/>`;
const win=(x,y,d)=>`<rect class="ny-w" x="${x}" y="${y}" width="7" height="11" rx="1" style="animation-delay:-${d}s"/>`;
const lamp=(x,y,k)=>`<g class="ny-l" transform="translate(${x} ${y})" style="animation-delay:-${k*.7}s"><path d="M0-9V-5" stroke="#d8b77a"/><rect x="-7" y="-5" width="14" height="15" rx="5" fill="${k%2?'#ff6a47':'#ffc46b'}"/><path d="M-4-5h8M-4 10h8M0 10v6" stroke="#ffe7b5" stroke-width="1.500"/></g>`;
const rope=(x1,x2,y,n)=>{let s=`<path d="M${x1} ${y}Q${(x1+x2)/2} ${y+52} ${x2} ${y}" fill="none" stroke="#40518c" stroke-width="1.500"/>`;for(let i=1;i<n;i++){const t=i/n;s+=lamp(x1+(x2-x1)*t,y+104*t*(1-t)+9,i)}return s};
const SCENE=`<svg class="ny-town" viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice">
 <path d="M0 340V190L110 120 210 185 330 90 450 180 560 130 690 190 820 100 950 185 1070 115 1200 180V340z" fill="#142250"/>
 <path d="M0 340V235Q140 190 300 232T620 226T930 232T1200 214V340z" fill="#101a40"/>
 <g fill="#0a1130">${[[20,60,70,26],[86,44,96,30],[136,70,58,24],[214,50,84,34],[272,64,62,26],[344,46,104,36],[396,72,64,28],[930,60,80,30],[996,48,104,34],[1050,70,62,26],[1126,56,90,32]].map(a=>house(...a)).join('')}
  <path d="M560 345V150h26v-70l28-46 28 46v40h36V62l34-58 34 58v58h30V86l26-42 26 42v64h30v195z"/></g>
 <g fill="#ffcf7a">${[[42,250,1],[104,225,2],[160,262,3],[234,238,.5],[296,258,1.500],[362,218,2.200],[424,254,.8],[611,96,1.200],[611,170,2.600],[709,78,.4],[709,130,1.900],[709,200,2.800],[795,104,1.100],[795,180,.2],[950,240,1.700],[1014,218,.9],[1078,256,2.400],[1148,232,1.300]].map(a=>win(...a)).join('')}</g>
 <g stroke="#d8b77a" stroke-width="2"><path d="M614 34V14M712 4V-14M794 44V26"/></g>
 <g fill="#ff6a47"><path class="ny-f" d="M614 14l22 6-22 7z"/><path class="ny-f" d="M712-14l24 7-24 7z"/><path class="ny-f" d="M794 26l22 6-22 7z"/></g>
 ${rope(-10,330,176,7)}${rope(330,560,176,5)}${rope(856,1210,176,7)}
</svg><div class="ny-quay"></div>`;
const canvas=document.createElement('canvas');canvas.className='ny-sky';

/* ---------- fireworks ---------- */
const COL=['#ff7a55','#ffd27a','#6fe3d6','#ff8fb1','#fff3d6'];
let cx,W,H,D,ro=[],sp=[],run=0,last=0,next=0;
function size(){D=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;canvas.width=W*D;canvas.height=H*D;cx=canvas.getContext('2d');cx.scale(D,D)}
function launch(x,y){const tx=x!=null?x:W*(Math.random()<.6?(Math.random()<.5?.03+Math.random()*.16:.81+Math.random()*.16):.06+Math.random()*.88);ro.push({x:tx+(Math.random()-.5)*60,y:H*.86,tx,ty:y!=null?y:H*(.1+Math.random()*.3),c:COL[Math.random()*COL.length|0],k:Math.random()})}
function burst(r){
 const small=W<700,n=small?34:64,R=(small?95:150)*(.75+Math.random()*.5),c2=COL[Math.random()*COL.length|0];
 for(let i=0;i<n;i++){const a=i/n*6.283+(r.k>.6?0:Math.random()*.2),v=r.k>.75?R:R*Math.sqrt(Math.random());   // ring or full flower
  sp.push({x:r.x,y:r.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:i%3?r.c:c2,t:0,l:1.1+Math.random()*.7})}
}
function frame(t){
 if(!run)return;requestAnimationFrame(frame);
 const dt=Math.min(.05,(t-last)/1000);if(dt<.02)return;last=t;
 if(t>next){if(sp.length<420)launch();next=t+(W<700?1500:750)+Math.random()*1300}
 if(!sp.length&&!ro.length)cx.clearRect(0,0,W,H);
 cx.globalCompositeOperation='destination-out';cx.globalAlpha=1;cx.fillStyle='rgba(0,0,0,.13)';cx.fillRect(0,0,W,H);
 cx.globalCompositeOperation='lighter';
 ro=ro.filter(r=>{const d=r.ty-r.y;r.y+=d*2.4*dt-60*dt;r.x+=(r.tx-r.x)*2*dt;cx.globalAlpha=.9;cx.fillStyle='#ffe7b5';cx.fillRect(r.x-1,r.y,2,5);if(r.y<=r.ty+8){burst(r);return false}return true});
 const k=Math.pow(.18,dt);
 sp=sp.filter(p=>{p.t+=dt;if(p.t>p.l)return false;p.vx*=k;p.vy=p.vy*k+46*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const f=1-p.t/p.l;cx.globalAlpha=Math.sqrt(f)*(p.t>p.l*.6&&Math.random()<.3?.3:1);cx.fillStyle=p.c;const z=1.8+f*2;cx.fillRect(p.x-z/2,p.y-z/2,z,z);return true});
}
function play(){const go=on()&&!document.hidden&&!calm()&&canvas.isConnected;if(go&&!run){run=1;last=performance.now();next=last+500;requestAnimationFrame(frame)}else if(!go)run=0}
function still(){   // reduced motion: a few fireworks frozen in the sky
 [[.12,.24],[.86,.2],[.3,.12]].forEach(([x,y],j)=>{for(let i=0;i<54;i++){const a=i/54*6.283,r=(i%3+1)*24;cx.globalAlpha=.75;cx.fillStyle=COL[(j+i%3)%5];cx.fillRect(W*x+Math.cos(a)*r,H*y+Math.sin(a)*r,2,2)}})}

/* ---------- countdown (Server Time = Asia/Manila) ---------- */
let box,done;
function tick(){
 if(!box)return;const n=new Date(Date.now()+288e5),y=n.getUTCFullYear(),m=n.getUTCMonth();
 if(m===0){if(box.dataset.m!=='hny'){const live=box.dataset.m==='cd';box.dataset.m='hny';box.hidden=false;box.innerHTML=`<small>Happy New Year</small><b>${y}</b>`;if(live&&on()&&run)for(let i=0;i<9;i++)setTimeout(()=>run&&launch(),i*260)}return}
 if(m!==11){box.hidden=true;return}
 const s=Math.max(0,Math.floor((Date.UTC(y+1,0,1)-n)/1000)),z=v=>String(v).padStart(2,'0'),d=Math.floor(s/86400);
 if(box.dataset.m!=='cd'){box.dataset.m='cd';box.hidden=false;box.innerHTML=`<small>${y+1} begins in</small><b></b>`}
 box.lastChild.textContent=(d?d+'d ':'')+z(Math.floor(s%86400/3600))+':'+z(Math.floor(s%3600/60))+':'+z(s%60);
}

/* ---------- party hats instead of Santa hats ---------- */
function hats(){
 const ny=on();
 document.querySelectorAll('.walker svg,#akR svg').forEach(s=>{
  const big=!!s.closest('#akR'),p=[...s.querySelectorAll('path')].filter(e=>/^M(9 8Q9 -8|23 12Q22 -4)/.test(e.dataset.d||e.getAttribute('d'))).pop();if(!p)return;
  if(!p.dataset.d)p.dataset.d=p.getAttribute('d');
  const r=p.nextElementSibling,c=r&&r.nextElementSibling;
  p.setAttribute('d',ny?(big?'M24 12L36 -18L48 12Q36 16 24 12Z':'M11 9L20 -13L29 9Q20 12 11 9Z'):p.dataset.d);
  p.setAttribute('fill',ny?['#ff6a47','#2fa79b','#e0a63c','#d65a86'][(s.closest('.walker')?[...s.closest('#walkers').children].indexOf(s.closest('.walker')):0)%4]:'#D61F26');
  if(r)r.style.display=ny?'none':'';
  if(c){if(!c.dataset.x)c.dataset.x=c.getAttribute('cx');c.setAttribute('cx',ny?(big?36:20):c.dataset.x);c.setAttribute('cy',ny?(big?-19:-14):(big?-7:-10));c.setAttribute('fill',ny?'#ffe7b5':'#fff')}
 });
}

/* ---------- sparks from the pressed button ---------- */
function sparks(b){
 if(!on()||calm()||!document.body.animate)return;const r=b.getBoundingClientRect();
 for(let i=0;i<16;i++){const s=document.createElement('i'),a=Math.random()*6.283,d=40+Math.random()*70;s.className='ny-sp';
  s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;background:${COL[i%5]}`;document.body.append(s);
  s.animate([{transform:'rotate(45deg)',opacity:1},{transform:`translate(${Math.cos(a)*d*1.500}px,${Math.sin(a)*d}px) rotate(45deg) scale(.2)`,opacity:0}],{duration:520+Math.random()*300,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>s.remove()}
}

/* ---------- build once ---------- */
function build(){
 const bg=document.getElementById('bg');
 if(bg){const s=document.createElement('div');s.className='ny ny-scene';s.innerHTML=SCENE;s.prepend(canvas);
  for(let i=0;i<7;i++){const l=document.createElement('span');l.className='ny-fly';l.style.cssText=`left:${4+i*14}%;--t:${26+i*5%17}s;--dl:-${i*7}s;--z:${(.55+i%3*.22).toFixed(2)}`;s.append(l)}
  const w=document.getElementById('walkers');bg.insertBefore(s,w&&w.parentNode===bg?w:null);
  size();addEventListener('resize',()=>{size();if(calm())still()});if(calm())still()}
 document.querySelectorAll('#tabs .pill').forEach(t=>{const n=t.textContent;t.insertAdjacentHTML('afterbegin',`<span class="ny ny-ti">${IC[TAB[n]]||IC.store}</span>`)});
 document.querySelectorAll('#panels .panel').forEach((p,i)=>{const tb=document.querySelectorAll('#tabs .pill')[i],n=tb?tb.textContent.trim():'';
  p.querySelectorAll('.card').forEach((c,j)=>{c.style.setProperty('--i',j);c.insertAdjacentHTML('afterbegin',`<span class="ny ny-ic">${IC[iconOf(c.querySelector('h3').textContent,n)]}</span>`)})});
 const h=document.querySelector('#shopView h1')||document.querySelector('#lg .brand small');
 if(h){box=document.createElement('div');box.className='ny ny-count';h.after(box);tick();setInterval(tick,1000)}
 hats();play();
 document.addEventListener('visibilitychange',play);
 matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',play);
 document.addEventListener('click',e=>{const b=e.target.closest('.card>.btn,.btn.gold');if(b&&!b.disabled)sparks(b)});
}
function set(t){if(root.dataset.fest===t)return;root.dataset.fest=t;hats();play();dispatchEvent(new Event('resize'))}
function start(){build();
 if(!cfg()&&window.LYR_SB&&LYR_SB.rpc)Promise.resolve(LYR_SB.rpc('get_site_config')).then(r=>{if(r&&r.data)set(pick(r.data))}).catch(()=>{});   // first visit: nothing cached yet
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
