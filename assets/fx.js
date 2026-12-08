(()=>{
const R=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=s=>[...document.querySelectorAll(s)];
if(document.querySelector('.hero')){const n=document.createElement('nav');n.className='nav over';n.innerHTML='<a href="index.html">Eco-Driving Assistant</a><div class="l"><a href="index.html#sdg">Goals</a><a href="impact.html">Impact</a><a href="try.html">Try it</a></div>';document.body.prepend(n)}
const f=document.createElement('footer');f.className='ft';f.innerHTML='Research prototype by Mahmudul Islam Bhuiyan · CSE 525 Pattern Recognition, East West University, Dhaka.<br>Results are predictions from an LSTM surrogate trained on eVED trips (Ann Arbor, USA), not measurements from Dhaka roads.';document.body.append(f);
$$('.how .c,.facts>div,.sd').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));
$$('.sat').forEach(s=>{const c=document.querySelector('.sd[data-sdg="'+s.dataset.sdg+'"]');['mouseenter','focus'].forEach(v=>s.addEventListener(v,()=>c.classList.add('hot')));['mouseleave','blur'].forEach(v=>s.addEventListener(v,()=>c.classList.remove('hot')))});
if(!window.gsap||R)return;
gsap.registerPlugin(ScrollTrigger);
const pg=document.createElement('div');pg.className='pg';document.body.prepend(pg);
gsap.to(pg,{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.2}});
const h=document.querySelector('.hc h1');
if(h){h.innerHTML=h.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');
 gsap.timeline({defaults:{ease:'power3.out'}}).from('.nav.over',{y:-20,opacity:0,duration:.6}).from('.hc .bn',{y:14,opacity:0,duration:.6},.1).from('.hc h1 .w',{y:46,opacity:0,duration:.9,stagger:.07},0).from('.hc p,.hc small',{y:20,opacity:0,duration:.7,stagger:.12},'-=.4').from('.dots',{opacity:0,duration:.6},'-=.4');
 gsap.to('.hc',{y:-80,opacity:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom 30%',scrub:true}})}
$$('.p,.how h2,.gr3 .c,.facts>div,.dest,.tr,header,.how .btn,.sd,.sdg-note,.tick').forEach(el=>gsap.from(el,{y:36,opacity:0,duration:.8,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
if(document.querySelector('.cn')){const st={trigger:'.cn',start:'top 80%',once:true};gsap.from('.cn line',{strokeDashoffset:1,duration:1.2,stagger:.2,ease:'power2.out',scrollTrigger:st});gsap.from('.sat',{scale:0,opacity:0,transformOrigin:'50% 50%',duration:.7,ease:'back.out(2)',stagger:.2,scrollTrigger:st})}
const cnt=(el,t,pre,suf,dec)=>{const o={v:0};el.textContent=pre+(0).toFixed(dec)+suf;ScrollTrigger.create({trigger:el,start:'top 92%',once:true,onEnter:()=>gsap.to(o,{v:t,duration:1.6,ease:'power2.out',onUpdate:()=>el.textContent=pre+o.v.toFixed(dec)+suf})})};
$$('[data-count]').forEach(e=>cnt(e,+e.dataset.count,e.dataset.pre||'',e.dataset.suf||'',0));
if(document.getElementById('rows')){
 $$('.st b').forEach(e=>{const m=e.textContent.match(/^([−+-]?)(\d+(?:\.\d+)?)(.*)$/);if(m)cnt(e,+m[2],m[1],m[3],(m[2].split('.')[1]||'').length)});
 gsap.from('.bar i',{scaleX:0,transformOrigin:'0 50%',duration:1.1,ease:'power3.out',stagger:.06,scrollTrigger:{trigger:'#rows',start:'top 85%',once:true}})}
if(matchMedia('(hover:hover) and (pointer:fine)').matches)$$('.gr3 .c').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(c,{rotationY:x*10,rotationX:-y*10,duration:.4,ease:'power2.out'})});c.addEventListener('pointerleave',()=>gsap.to(c,{rotationX:0,rotationY:0,duration:.6}))});
})();
