const D={her:"Her Name",me:"Your Name",music:"media/music.mp3",gifs:{},
sorry:["I raised my voice at you yesterday, and I am so sorry.","You didn't deserve that. Not even for a second.","I was wrong, and it hurts me that I hurt the person I love the most."],
realise:[["I was wrong","Anger is never an excuse to hurt you."],["You matter","Your feelings are more important than my pride."],["I'm here","I want to listen, understand and make it right."]],
promises:["I'll listen first, then speak","I'll take a deep breath before I react","I'll never raise my voice at you again","I'll make you smile every single day"],
flowers:"Not as beautiful as you, but I tried 🌷",
gifts:[["A long, warm hug 🤗","Valid right now, no limit"],["Video-call movie night 🎬","You pick the film, I'll bring the popcorn 🍿"],["A day of only smiles 🕊️","No arguments, I promise"]],
loves:["Your smile makes my whole day","You care for everyone around you","You turn our house into a home","I'm so lucky to have you"],
finalMsg:"I love you more than my words can say. Please forgive me, and let me make it right."};
const C=Object.assign({},D,window.CFG||{});['sorry','realise','promises','gifts','loves'].forEach(k=>{if(!Array.isArray(C[k])||!C[k].length)C[k]=D[k]});
const $=s=>document.querySelector(s),app=$('#app'),nx=$('#next'),rnd=(a,b)=>a+Math.random()*(b-a),sl=ms=>new Promise(r=>setTimeout(r,ms));
let i=0,bgm=null,armed=0,wasP=0;
/* ---------- music ---------- */
function music(){armed=1;if(!bgm){bgm=new Audio(C.music);bgm.loop=true;bgm.volume=.55;bgm.preload='auto';bgm.addEventListener('playing',()=>{$('#mute').hidden=false})}if(bgm.paused)bgm.play().catch(()=>{})}
const retry=()=>{if(armed&&bgm&&bgm.paused)bgm.play().catch(()=>{})};
['pointerup','touchend','click'].forEach(t=>document.addEventListener(t,retry,true));
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(bgm&&!bgm.paused){wasP=1;bgm.pause()}}else if(wasP){wasP=0;bgm.play().catch(()=>{})}});
addEventListener('pagehide',()=>{if(bgm&&!bgm.paused){wasP=1;bgm.pause()}});addEventListener('pageshow',e=>{if(e.persisted&&wasP){wasP=0;bgm.play().catch(()=>{})}});
$('#mute').onclick=function(){bgm.muted=!bgm.muted;this.textContent=bgm.muted?'🔇':'🔊'};
/* ---------- helpers ---------- */
window.gf=im=>im.remove();
const G=k=>C.gifs&&C.gifs[k]?`<img class=gif src="${C.gifs[k]}" alt="" onerror="gf(this)">`:'';
function hearts(n=14,x=innerWidth/2,y=innerHeight/2){for(let k=0;k<n;k++){const d=document.createElement('i');d.className='cf';d.textContent=['💗','💖','💕','🌸','✨'][k%5];d.style.cssText=`left:${x}px;top:${y}px;--x:${rnd(-170,170)}px;--y:${rnd(-280,200)}px`;document.body.appendChild(d);setTimeout(()=>d.remove(),1900)}}
function rainH(n=30){for(let k=0;k<n;k++)petal(['💖','🌸','💗','🌷'][k%4],true)}
function petal(e,once){const d=document.createElement('i');d.className='pt';d.textContent=e;d.style.cssText=`left:${rnd(0,96)}%;font-size:${rnd(16,28)}px;opacity:${rnd(.5,.9)};--x:${rnd(-60,60)}px;animation-duration:${rnd(9,16)}s;animation-delay:${once?rnd(0,1.5):-rnd(0,14)}s${once?';animation-iteration-count:1':''}`;document.body.appendChild(d);if(once)setTimeout(()=>d.remove(),18000)}
for(let k=0;k<12;k++)petal(['🌸','💗','🌷','✨'][k%4]);
/* ---------- screens ---------- */
const S=[
['#ffe6e2','#ffb3c6','#e0c3ff',(e,ok,go)=>{e.innerHTML=`${G('intro')}<p class=sm>for ${C.her}</p><h1 class=sc>I owe you an apology</h1><button class=btn id=go>Please read this 💌</button>`;$('#go').onclick=()=>{music();hearts(14);go()}}],
['#ffe9d6','#ffc9a8','#ffb3c6',async(e,ok)=>{e.innerHTML=`${G('sorry')}<h1 class=sc>I'm sorry</h1><div class="msg glass" id=mg></div>`;const g=$('#mg');for(const t of C.sorry){if(!e.isConnected)return;const p=document.createElement('b');g.appendChild(p);for(const c of t){p.textContent+=c;await sl(38)}await sl(500)}ok()}],
['#ffe0ec','#ff9ec4','#c9b6ff',(e,ok)=>{const R=C.realise;let k=0;const draw=()=>{$('#cd').innerHTML=`<b>${R[k][0]}</b><small>${R[k][1]}</small>`;e.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('f',j<=k))};e.innerHTML=`<p class=sm>what I realised</p><div class="card glass" id=cd></div><div class=dots>${R.map(()=>'<i></i>').join('')}</div><p class=hint>tap the card</p>`;draw();$('#cd').onclick=()=>{if(k<R.length-1){k++;const c=$('#cd');c.style.animation='none';c.offsetHeight;c.style.animation='';draw()}if(k==R.length-1)ok()}}],
['#fff0d6','#ffd88a','#ffb3c6',(e,ok)=>{e.innerHTML=`<h1 class=sc>My promises</h1><div class=pr>${C.promises.map((t,k)=>`<div class=glass style="animation-delay:${.5+k*1.1}s">${t}</div>`).join('')}</div>`;setTimeout(ok,C.promises.length*1100+1200)}],
['#ffe6ea','#ff9eb5','#ffd88a',(e,ok)=>{const F=['🌷','🌹','🌸','🌻','🌺','🌷','🌹'];e.innerHTML=`<h1 class=sc>Flowers for you</h1><div class=bq id=bq>${F.map((f,k)=>`<span style="left:${12+k*34}px;bottom:${70+Math.round(Math.sin(k*.9)*40)}px;--d:${(k*.15).toFixed(2)}s;--r:${(k-3)*7}deg">${f}</span>`).join('')}<div class=vase id=vs>🏺</div></div><p class=fun id=fm>tap the vase</p>`;$('#vs').onclick=()=>{$('#bq').classList.add('on');$('#fm').textContent=C.flowers;hearts(16);ok()}}],
['#ffe9f0','#ffb3c6','#c9b6ff',(e,ok)=>{const Q=C.gifts;e.innerHTML=`<h1 class=sc>Your gifts 🎁</h1><div class=gifts>${Q.map(()=>'<div class="gb glass">🎁</div>').join('')}</div><p class=hint>open them one by one</p>`;let n=0;e.querySelectorAll('.gb').forEach((b,j)=>b.onclick=()=>{if(b.classList.contains('o'))return;b.classList.add('o');b.innerHTML=`${Q[j][0].split(' ').pop()}<small>${Q[j][0].replace(/\s?\S+$/,'')}<br>${Q[j][1]}</small>`;hearts(14);if(++n==Q.length)ok()})}],
['#ffe3e0','#ffa8a8','#ffd88a',(e,ok)=>{const L=C.loves;e.innerHTML=`${G('love')}<h1 class=sc>Why I love you</h1><div class=hr>${L.map(()=>'<button>💗</button>').join('')}</div><div id=lr class=glass>tap the hearts</div>`;let n=0;e.querySelectorAll('.hr button').forEach((b,j)=>b.onclick=()=>{$('#lr').textContent=L[j];hearts(10);if(!b.classList.contains('d')){b.classList.add('d');if(++n==L.length)ok()}})}],
['#ffe6e2','#ffb3c6','#ffd88a',(e,ok)=>{e.innerHTML=`${G('final')}<h1 class=sc>Will you forgive me?</h1><p id=fp>${C.finalMsg}</p><div class=row id=rw><button class=btn id=y>Yes, I forgive you ❤️</button><button class="btn alt" id=n>I need some time 🥺</button></div>`;const done=t=>{$('#rw').remove();$('#fp').innerHTML=`${t}<br><br><span class=fun>— ${C.me}</span>`;hearts(40);rainH();ok()};$('#y').onclick=()=>done('Thank you, my love. I promise to make you proud every day. 🥹💖');$('#n').onclick=()=>done("That's okay. Take all the time you need. I'll be right here, loving you and doing better. 🤍")}]
];
function show(n){nx.classList.remove('on');const old=app.firstElementChild;if(old){old.classList.add('out');setTimeout(()=>old.remove(),500)}i=n;$('#bar').style.width=(n+1)/S.length*100+'%';nx.textContent=n==S.length-1?'Watch again ↻':'Next →';const[b,c1,c2,f]=S[n],st=document.body.style;st.setProperty('--bg',b);st.setProperty('--c1',c1);st.setProperty('--c2',c2);const e=document.createElement('section');e.className='s';app.appendChild(e);f(e,()=>nx.classList.add('on'),()=>show(n+1))}
nx.onclick=()=>{if(i==S.length-1){if(bgm){bgm.currentTime=0;bgm.play().catch(()=>{})}show(0)}else show(i+1)};show(0);
