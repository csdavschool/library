/* CSDAV worksheet engine: each worksheet page sets window.WS (theme, helper, questions) and loads this file.
   Question kinds: tap, tf, match, order, sort, num, write. */
(function(){
const W=window.WS,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,N=W.questions.length;
const UI=Object.assign({start:'Start',next:'Next',score:'See my score',again:'Try again',print:'Print a paper copy',check:'Check',clear:'Clear',done:'Done',tru:'True',fal:'False',of:'of',question:'Question',more:'Write a little more: at least three words!',meter:'Score',printNote:'Printing works on the school website. Open this worksheet there to print it.',name:'Name',date:'Date'},W.ui||{});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=`
*{box-sizing:border-box;min-width:0}html,body{height:100%}
body{margin:0;font:17px/1.5 var(--fb);color:var(--ink);background:var(--bg);overflow-x:hidden;display:flex;flex-direction:column}
h1,h2{font-family:var(--fh);font-weight:700;line-height:1.08;margin:0;text-wrap:balance}
button{font:inherit;color:inherit;cursor:pointer}:focus-visible{outline:3px solid var(--acc2);outline-offset:3px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
.wtop{position:relative;z-index:2;display:flex;align-items:center;gap:12px;padding:12px max(3vw,14px);background:var(--bar);color:var(--barink)}
.wtop .t{flex:1;display:grid}.wtop b{font:700 20px var(--fh)}.wtop small{opacity:.85;font-weight:700;font-size:13px}
.badge.cls{background:linear-gradient(90deg,#9aa0a8,#eef0f3,#9aa0a8);color:#2b2f36}
.badge{padding:3px 10px;border-radius:999px;background:linear-gradient(90deg,#c99a2e,#f6dc8a,#c99a2e);color:#3a2a08;font:800 12px var(--fb);letter-spacing:.06em;white-space:nowrap}
.ic{width:46px;height:46px;flex:none;border-radius:50%;border:2px solid currentColor;opacity:.9;background:transparent;display:grid;place-items:center}
.ic[aria-pressed=true]{background:var(--acc2);color:var(--btnink);border-color:var(--acc2);opacity:1}
.wstage{flex:1;position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1fr) 110px;gap:18px;padding:clamp(14px,3vw,32px) max(3vw,14px) 60px;max-width:1100px;width:100%;margin:0 auto}
.wcard{position:relative;background:var(--card);color:var(--cardink,var(--ink));border-radius:var(--rad,26px);padding:clamp(20px,3vw,36px);box-shadow:var(--shadow,0 14px 0 rgba(0,0,0,.12),0 30px 60px rgba(0,0,0,.18));display:grid;gap:18px;align-content:start;min-height:440px;border:var(--cardborder,0)}
.qn{display:flex;gap:8px;flex-wrap:wrap}.pill{padding:3px 12px;border-radius:999px;background:var(--soft);font:700 14px var(--fb)}
.q{font-size:clamp(22px,2.9vw,32px)}
.helper{display:flex;align-items:flex-end;gap:12px}
.bubble{position:relative;padding:10px 14px;border-radius:16px;background:var(--soft);font-weight:700;max-width:46ch}
.bubble::before{content:"";position:absolute;left:-10px;bottom:14px;border:10px solid transparent;border-right-color:var(--soft);border-left:0}
.hlp{width:74px;flex:none;animation:hbob 2.6s ease-in-out infinite;overflow:visible}
.hlp.yay{animation:hhop .5s 2}.hlp.hmm{animation:hwob .5s 2}
@keyframes hbob{50%{transform:translateY(-6px)}}@keyframes hhop{50%{transform:translateY(-18px) scale(1.05)}}@keyframes hwob{25%{transform:rotate(-10deg)}75%{transform:rotate(10deg)}}
.hlp .eye{animation:hblink 4s infinite;transform-box:fill-box;transform-origin:center}@keyframes hblink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
.opts{display:flex;flex-wrap:wrap;gap:12px}
.op{min-height:56px;padding:8px 20px;border-radius:var(--oprad,16px);border:3px solid var(--opline);background:var(--opbg);color:var(--cardink,var(--ink));font:700 19px var(--fh);transition:transform .15s,background .2s,border-color .2s;text-align:left}
.op:hover{transform:translateY(-3px)}
.op.right{background:var(--ok);border-color:var(--ok);color:#fff}.op.wrong{background:var(--badbg,#ffe6e2);border-color:var(--bad);animation:hshake .35s}
.op.sel{border-color:var(--acc);box-shadow:0 0 0 3px var(--acc) inset}
@keyframes hshake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.blank{display:inline-block;min-width:4em;border-bottom:4px dashed var(--acc);text-align:center;color:var(--acc)}
.nav{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.go{min-height:54px;padding:0 26px;border:0;border-radius:999px;background:var(--acc);color:var(--btnink2,#fff);font:700 19px var(--fh);box-shadow:0 6px 0 var(--accdark)}
.go:active{transform:translateY(4px);box-shadow:0 2px 0 var(--accdark)}
.go.alt{background:var(--acc2);color:var(--btnink);box-shadow:0 6px 0 var(--acc2dark)}
.go.ghost{background:transparent;color:var(--cardink,var(--ink));box-shadow:inset 0 0 0 2px var(--opline)}
.go[hidden]{display:none}
.match{display:grid;grid-template-columns:1fr 1fr;gap:12px 44px;position:relative}
.match svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.order{display:grid;gap:10px}.order .op{display:flex;gap:12px;align-items:center}
.order .op i{font-style:normal;flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--soft);font-size:16px}
.order .op.right i{background:#fff;color:var(--ok)}
.bins{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.bin{min-height:120px;border-radius:18px;border:3px dashed var(--opline);background:var(--soft);padding:10px;display:grid;align-content:start;gap:8px;text-align:left;font:700 17px var(--fh);color:var(--cardink,var(--ink))}
.bin .chips{display:flex;flex-wrap:wrap;gap:6px}.bin .chips span{padding:4px 10px;border-radius:999px;background:var(--ok);color:#fff;font:700 14px var(--fb)}
.bin.wrong{border-color:var(--bad);animation:hshake .35s}
.pad{display:grid;grid-template-columns:repeat(6,58px);gap:8px}
.pad button{height:54px;border-radius:14px;border:3px solid var(--opline);background:var(--opbg);color:var(--cardink,var(--ink));font:700 21px var(--fh)}
.ans{font:700 38px var(--fh);min-width:140px;padding:6px 18px;border-radius:16px;background:var(--soft);display:inline-block;text-align:center}
.ans.right{background:var(--ok);color:#fff}
.unit{font:700 20px var(--fh);margin-left:8px}
textarea{width:100%;min-height:110px;padding:14px;border-radius:16px;border:3px solid var(--opline);background:var(--opbg);font:600 18px var(--fb);color:var(--cardink,var(--ink));resize:vertical}
.end{text-align:center;justify-items:center}
.stars{font:700 46px var(--fh);color:var(--opline);letter-spacing:4px}.stars .on{color:#f5b301;display:inline-block;animation:hpop .5s both}
@keyframes hpop{from{transform:scale(0) rotate(-40deg)}}
.cover .big{font-size:clamp(38px,6vw,64px);color:var(--titlec,var(--acc))}
.note{font-size:14px;opacity:.75;margin:0}
.meter{position:sticky;top:20px;display:grid;justify-items:center;gap:6px;align-self:start;font:700 14px var(--fh);color:var(--meterink,var(--ink));text-align:center}
.meter .box{position:relative;width:78px;height:300px;border-radius:var(--mrad,20px);border:5px solid var(--mline);background:var(--mbg,rgba(255,255,255,.5));overflow:hidden}
.meter .fill{position:absolute;left:0;right:0;bottom:0;height:0;background:var(--mfill);transition:height .9s cubic-bezier(.3,1.4,.5,1)}
.meter .tick{position:absolute;left:0;width:14px;height:2px;background:var(--mline);opacity:.5}
.meter .mi{width:44px;height:44px}
@media(max-width:720px){.wstage{grid-template-columns:minmax(0,1fr);padding-bottom:150px}.meter{position:fixed;top:auto;bottom:12px;right:10px;z-index:3}.meter .box{width:42px;height:110px;border-width:4px}.meter .lbl{display:none}.meter .mi{width:30px;height:30px}.wcard{min-height:0}.hlp{width:58px}.match{gap:10px 18px}.op{font-size:16px;padding:8px 12px}.pad{grid-template-columns:repeat(4,58px)}.bins{grid-template-columns:1fr}}
@media print{.wtop,.meter,.nav,.helper,.scene{display:none!important}body{background:#fff}.wcard{box-shadow:none}}`;
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);

document.body.insertAdjacentHTML('beforeend',`<header class="wtop">${W.logo||''}<div class="t"><b>${esc(W.title)}</b><small>CSDAV Worksheet · ${esc(W.cls)} · ${esc(W.subject)}</small></div>${W.by==='classroom'?'<span class="badge cls">🏫 CLASSROOM</span>':'<span class="badge">✨ STUDIO</span>'}
<button class="ic" id="read" aria-pressed="false" aria-label="Read to me" title="Read to me"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
<button class="ic" id="snd" aria-pressed="true" aria-label="Sounds" title="Sounds"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor"/><circle cx="16.5" cy="16" r="2.5" fill="currentColor"/></svg></button></header>
<main class="wstage"><section class="wcard" id="card" aria-live="polite"></section><aside class="meter" aria-label="${esc(UI.meter)}">${W.meterIcon||''}<span class="lbl">${esc(UI.meter)}</span><div class="box" id="box"><div class="fill" id="fill"></div></div><span id="tk">0 / ${N}</span></aside></main>
<canvas id="fx" style="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:20" aria-hidden="true"></canvas>`);
const $=s=>document.querySelector(s),card=$('#card');

/* sound */
let AC=null,soundOn=true;addEventListener('pointerdown',()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.state==='suspended'&&AC.resume()}catch(e){}});
function tone(f1,f2,d,type='sine',v=.15,dl=0){if(!soundOn||!AC)return;try{const t=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
const SFX={ok:()=>{tone(660,990,.15);tone(990,1320,.2,'sine',.13,.1)},no:()=>tone(240,170,.25,'triangle',.12),tick:()=>tone(1200,800,.08,'sine',.1),tada:()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,.25,'triangle',.13,i*.1))};
$('#snd').onclick=()=>{soundOn=!soundOn;$('#snd').setAttribute('aria-pressed',soundOn)};

/* confetti in the theme's colours */
const cv=$('#fx'),cx=cv.getContext('2d');let bits=[],raf=0;const COLS=W.confetti||['#ffc93c','#ff6b5a','#5cc7f2','#7b5cff','#2e9e5b'];
function burst(n=60){if(RM)return;cv.width=innerWidth;cv.height=innerHeight;for(let i=0;i<n;i++)bits.push({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*13,vy:-Math.random()*13-4,s:4+Math.random()*6,a:Math.random()*6,c:COLS[i%COLS.length],l:0});if(!raf)raf=requestAnimationFrame(st)}
function st(){cx.clearRect(0,0,cv.width,cv.height);bits=bits.filter(b=>b.l++<120);bits.forEach(b=>{b.vy+=.35;b.x+=b.vx;b.y+=b.vy;b.a+=.2;cx.save();cx.translate(b.x,b.y);cx.rotate(b.a);cx.fillStyle=b.c;cx.fillRect(-b.s/2,-b.s/4,b.s,b.s/2);cx.restore()});raf=bits.length?requestAnimationFrame(st):0}

/* meter */
let score=0;const box=$('#box');for(let i=1;i<N;i++){const t=document.createElement('i');t.className='tick';t.style.bottom=(i*100/N)+'%';box.append(t)}
const fill=()=>{$('#fill').style.height=(score/N*100)+'%';$('#tk').textContent=score+' / '+N};

/* read aloud in the worksheet's language, a clear female voice where the device has one */
const SY=window.speechSynthesis,LANG=W.lang||'en-US';let reading=false,VOICE=null;
const FEM=['google','sfg','tpc','tpf','iob','iog','jenny','aria','ava','samantha','allison','susan','zira','emma','joanna','lekha','swara','pallavi','kalpana','heera'],MALE=/\b(alex|fred|daniel|david|guy|mark|tom|aaron|eric|ryan|brian|matthew|justin|iol|iom|tpd|hemant|madhur|valluvar|ravi|male)\b/i;
function pickV(){const v=SY.getVoices(),pre=LANG.slice(0,2).toLowerCase(),same=v.filter(x=>x.lang.replace('_','-').toLowerCase()===LANG.toLowerCase()),fam=v.filter(x=>x.lang.toLowerCase().startsWith(pre)),pool=same.length?same:fam,n=x=>x.name.toLowerCase();
  VOICE=FEM.map(f=>pool.find(x=>n(x).includes(f)&&!MALE.test(x.name))).find(Boolean)||pool.find(x=>!MALE.test(x.name))||pool[0]||null}
if(SY){pickV();SY.addEventListener&&SY.addEventListener('voiceschanged',pickV)}else $('#read').hidden=true;
function speak(){if(!SY||!reading)return;SY.cancel();const u=new SpeechSynthesisUtterance([...card.querySelectorAll('.q,.bubble,.op,.bin b')].map(e=>e.textContent.replace(/_{2,}/g,' … ')).join('. '));if(VOICE){u.voice=VOICE;u.lang=VOICE.lang}else u.lang=LANG;u.rate=.9;u.pitch=1.05;SY.speak(u)}
$('#read').onclick=()=>{reading=!reading;$('#read').setAttribute('aria-pressed',reading);reading?speak():SY.cancel()};

const helper=t=>`<div class="helper">${W.helper}<div class="bubble" id="bub">${t}</div></div>`;
const mood=m=>{const d=card.querySelector('.hlp');if(!d)return;d.classList.remove('yay','hmm');void d.offsetWidth;d.classList.add(m)};
const say=t=>{const b=$('#bub');if(b)b.textContent=t};
let i=-1,first=true;
function won(q){if(first){score++;fill()}mood('yay');say(q.yes);SFX.ok();burst(40);const nx=$('#nx');nx.hidden=false;nx.textContent=i===N-1?UI.score:UI.next;nx.focus()}
function miss(q){first=false;mood('hmm');say(q.hint);SFX.no()}
const shuffle=(a,seed)=>{const r=a.map((v,k)=>[v,Math.sin((k+1)*(seed+7)*99.1)]);return r.sort((x,y)=>x[1]-y[1]).map(x=>x[0])};

function cover(){i=-1;score=0;fill();card.className='wcard cover';
 card.innerHTML=`<div class="qn"><span class="pill">CSDAV Worksheet · ${esc(W.cls)} · ${esc(W.subject)}</span><span class="pill">${esc(W.topic)}</span></div><h1 class="big">${esc(W.title)}</h1>${helper(esc(W.intro))}<div class="nav"><button class="go alt" id="start">${esc(UI.start)}</button><button class="go ghost" id="pr">${esc(UI.print)}</button></div><p class="note" id="msg"></p>`;
 $('#start').onclick=()=>show(0);$('#pr').onclick=printIt;speak()}

function show(n){i=n;first=true;if(n>=N)return end();const q=W.questions[n];card.className='wcard';let body='';
 if(q.k==='tap')body=`<div class="opts">${q.opts.map((o,j)=>`<button class="op" data-j="${j}">${esc(o)}</button>`).join('')}</div>`;
 if(q.k==='tf')body=`<div class="opts"><button class="op" data-v="1">${esc(UI.tru)}</button><button class="op" data-v="0">${esc(UI.fal)}</button></div>`;
 if(q.k==='match'){const R=shuffle(q.pairs.map((p,j)=>j),n);body=`<div class="match" id="mt"><svg id="ln"></svg>${q.pairs.map((p,j)=>`<button class="op" data-l="${j}" style="grid-column:1;grid-row:${j+1}">${esc(p[0])}</button>`).join('')}${R.map((j,r)=>`<button class="op" data-r="${j}" style="grid-column:2;grid-row:${r+1}">${esc(q.pairs[j][1])}</button>`).join('')}</div>`}
 if(q.k==='order'){const S=shuffle(q.items.map((t,j)=>j),n+3);body=`<div class="order">${S.map(j=>`<button class="op" data-o="${j}"><i>?</i>${esc(q.items[j])}</button>`).join('')}</div>`}
 if(q.k==='sort')body=`<div class="opts" id="pool">${shuffle(q.items.map((t,j)=>j),n).map(j=>`<button class="op" data-it="${j}">${esc(q.items[j][0])}</button>`).join('')}</div><div class="bins">${q.bins.map((b,j)=>`<button class="bin" data-b="${j}"><b>${esc(b)}</b><div class="chips"></div></button>`).join('')}</div>`;
 if(q.k==='num')body=`<div><span class="ans" id="ab">?</span><span class="unit">${esc(q.unit||'')}</span></div><div class="pad">${[1,2,3,4,5,6,7,8,9,0,'.'].map(d=>`<button data-d="${d}">${d}</button>`).join('')}<button data-d="del" aria-label="${esc(UI.clear)}">⌫</button></div><div class="nav"><button class="go alt" id="chk">${esc(UI.check)}</button></div>`;
 if(q.k==='write')body=`<textarea id="ta" aria-label="Your answer" placeholder="${esc(q.ph||'')}"></textarea><div class="nav"><button class="go alt" id="chk">${esc(UI.done)}</button></div>`;
 card.innerHTML=`<div class="qn"><span class="pill">${esc(UI.question)} ${n+1} ${esc(UI.of)} ${N}</span></div><h2 class="q">${q.q}</h2>${helper(esc(q.say||W.nudge||''))}${body}<div class="nav"><button class="go" id="nx" hidden>${esc(UI.next)}</button></div>`;
 $('#nx').onclick=()=>show(n+1);wire(q);speak();card.scrollIntoView({block:'start',behavior:RM?'auto':'smooth'})}

function flash(el){el.classList.add('wrong');setTimeout(()=>el.classList.remove('wrong'),420)}
function wire(q){const open=()=>$('#nx').hidden;
 if(q.k==='tap')card.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{if(!open())return;if(+b.dataset.j===q.a){b.classList.add('right');const bl=card.querySelector('.blank');if(bl)bl.textContent=q.opts[q.a];won(q)}else{b.classList.add('wrong');miss(q)}});
 if(q.k==='tf')card.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{if(!open())return;if((b.dataset.v==='1')===q.a){b.classList.add('right');won(q)}else{b.classList.add('wrong');miss(q)}});
 if(q.k==='match'){let sel=null,done=0;const ln=$('#ln'),mt=$('#mt');
  const line=(a,b)=>{const r=mt.getBoundingClientRect(),p=a.getBoundingClientRect(),s=b.getBoundingClientRect();ln.insertAdjacentHTML('beforeend',`<line x1="${p.right-r.left}" y1="${p.top+p.height/2-r.top}" x2="${s.left-r.left}" y2="${s.top+s.height/2-r.top}" stroke="var(--ok)" stroke-width="4" stroke-linecap="round"/>`)};
  card.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(b.classList.contains('right'))return;card.querySelectorAll('[data-l]').forEach(x=>x.classList.remove('sel'));sel=b;b.classList.add('sel')});
  card.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{if(!sel||b.classList.contains('right'))return;if(sel.dataset.l===b.dataset.r){sel.classList.remove('sel');sel.classList.add('right');b.classList.add('right');line(sel,b);SFX.tick();sel=null;if(++done===q.pairs.length)won(q)}else{flash(b);miss(q)}})}
 if(q.k==='order'){let step=0;card.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(b.classList.contains('right'))return;if(+b.dataset.o===step){b.classList.add('right');b.querySelector('i').textContent=++step;SFX.tick();if(step===q.items.length)won(q)}else{flash(b);miss(q)}})}
 if(q.k==='sort'){let it=null,done=0;card.querySelectorAll('[data-it]').forEach(b=>b.onclick=()=>{card.querySelectorAll('[data-it]').forEach(x=>x.classList.remove('sel'));it=b;b.classList.add('sel')});
  card.querySelectorAll('[data-b]').forEach(bn=>bn.onclick=()=>{if(!it)return;const item=q.items[+it.dataset.it];if(item[1]===+bn.dataset.b){bn.querySelector('.chips').insertAdjacentHTML('beforeend',`<span>${esc(item[0])}</span>`);it.remove();it=null;SFX.tick();if(++done===q.items.length)won(q)}else{flash(bn);miss(q)}})}
 if(q.k==='num'){let v='';const ab=$('#ab');card.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(!open())return;const d=b.dataset.d;if(d==='del')v=v.slice(0,-1);else if(v.length<7&&!(d==='.'&&v.includes('.')))v+=d;ab.textContent=v||'?'});
  $('#chk').onclick=()=>{if(!open()||!v)return;if(Math.abs(parseFloat(v)-q.a)<1e-9){ab.classList.add('right');won(q)}else{miss(q);v='';ab.textContent='?'}}}
 if(q.k==='write')$('#chk').onclick=()=>{if(!open())return;const t=$('#ta').value.trim();if(t.split(/\s+/).filter(Boolean).length<(q.min||3)){say(UI.more);mood('hmm');return}$('#ta').readOnly=true;won(q)};
}

function end(){i=N;card.className='wcard end';const st=score>=N-1?3:score>=N*.6?2:score>=N*.35?1:0;
 card.innerHTML=`<h2 class="q">${esc(W.endTitle?W.endTitle(score,N):score+' / '+N)}</h2><div class="stars">${[0,1,2].map(k=>`<span class="${k<st?'on':''}" style="animation-delay:${k*.25}s">★</span>`).join('')}</div>${helper(esc(score===N?W.endPerfect:score>=N*.6?W.endGood:W.endTry))}<div class="nav" style="justify-content:center"><button class="go alt" id="again">${esc(UI.again)}</button><button class="go ghost" id="pr">${esc(UI.print)}</button></div><p class="note" id="msg"></p>`;
 SFX.tada();burst(score===N?160:80);$('#again').onclick=cover;$('#pr').onclick=printIt;speak()}

function printIt(){const strip=s=>String(s).replace(/<[^>]+>/g,'').replace(/_{2,}/g,'__________');
 const html=`<h1 style="margin:0">${esc(W.title)}</h1><p>CSDAV Worksheet · ${esc(W.cls)} · ${esc(W.subject)} · ${esc(W.topic)}</p><p>${esc(UI.name)}: ______________________ &nbsp; ${esc(UI.date)}: ____________</p><ol>`+W.questions.map(q=>`<li style="margin:14px 0"><b>${esc(strip(q.q))}</b><br>`+(q.k==='tap'?q.opts.map(o=>'○ '+esc(o)).join('&nbsp;&nbsp; '):q.k==='tf'?`○ ${esc(UI.tru)} &nbsp;&nbsp; ○ ${esc(UI.fal)}`:q.k==='match'?q.pairs.map((p,j,a)=>`${esc(p[0])} ........ ${esc(a[(j+1)%a.length][1])}`).join('<br>'):q.k==='order'?q.items.map(t=>'( &nbsp; ) '+esc(t)).join('<br>'):q.k==='sort'?q.bins.map(b=>esc(b)+': ______________________').join('<br>')+'<br><i>'+q.items.map(x=>esc(x[0])).join(', ')+'</i>':'<br>__________________________________________ '+esc(q.unit||''))+`</li>`).join('')+`</ol>`;
 try{const p=window.open('','_blank');if(!p)throw 0;p.document.write(`<html><head><meta charset="utf-8"><title>${esc(W.title)}</title><style>body{font:16px/1.5 sans-serif;padding:30px}</style></head><body>${html}<script>print()<\/script></body></html>`);p.document.close()}catch(e){const m=$('#msg');if(m)m.textContent=UI.printNote}}

cover();
})();
