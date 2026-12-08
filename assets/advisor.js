
const D=window.ECO.trips,$=id=>document.getElementById(id),W=600;
const COL=['#b42318','#d4571f','#e08a1e','#d9b82a','#a6c23a','#6bb34a','#3a9a5b','#1f7a4d'];
let T,S=0,mode='opt';const sel=$('trip'),sl=$('sol');
D.forEach((t,i)=>sel.add(new Option(`Trip ${t.trip} · Vehicle ${t.veh} · ${Math.round(t.human_time_min)} min · ${t.dist_km} km`,i)));
const best=t=>t.solutions.reduce((b,s,i)=>s.saving_pct>t.solutions[b].saving_pct?i:b,0);
function proj(t){const c=Math.cos(t.lat[0]*Math.PI/180),xs=t.lon.map(v=>v*c),ys=t.lat.map(v=>-v);
const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),k=Math.min(520/((x1-x0)||1e-6),340/((y1-y0)||1e-6));
const ox=(W-(x1-x0)*k)/2,oy=(400-(y1-y0)*k)/2;return xs.map((x,i)=>[+((x-x0)*k+ox).toFixed(1),+((ys[i]-y0)*k+oy).toFixed(1)])}
function pick(i){T=D[i];if(!T._v){let m=Math.max(...T.human_kmh);T.solutions.forEach(s=>{m=Math.max(m,...s.speed_kmh)});T._v=m;T._p=proj(T)}sl.max=T.solutions.length-1;setSol(best(T))}
function setSol(k){S=k;sl.value=k;render()}
function render(){const s=T.solutions[S],d=T.human_time_min-s.time_min,sv=s.saving_pct;
$('e').textContent=(sv>=0?'−':'+')+Math.abs(sv).toFixed(2)+'%';
$('t').textContent=s.time_min.toFixed(1)+' min';$('tl').textContent=`recorded ${T.human_time_min.toFixed(1)} min (${d>=0?'−':'+'}${Math.abs(d).toFixed(2)})`;
$('v').textContent=s.avg_kmh.toFixed(1)+' km/h';$('vl').textContent=`recorded ${T.human_avg_kmh.toFixed(1)} km/h`;
$('sum').textContent=`This profile uses ${Math.abs(sv).toFixed(2)}% ${sv>=0?'less':'more'} predicted energy and finishes ${Math.abs(d).toFixed(2)} min ${d>=0?'sooner':'later'} than the recorded driver.`;
route();chart(s);pareto(s)}
function route(){const s=mode==='opt'?T.solutions[S].speed_kmh:T.human_kmh,P=T._p,b=COL.map(()=>'');
for(let i=1;i<s.length;i++){b[Math.min(7,Math.floor(s[i]/T._v*8))]+=`M${P[i-1]}L${P[i]}`}
const e=P.length-1,dot=(p,c)=>`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${c}" stroke="var(--panel)" stroke-width="3"/>`;
$('map').innerHTML=b.map((d,k)=>d?`<path d="${d}" fill="none" stroke="${COL[k]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`:'').join('')+dot(P[0],'var(--acc)')+dot(P[e],'var(--text)');
$('lmax').textContent=Math.round(T._v)+' km/h'}
function chart(s){const L=56,R=12,Tp=14,B=34,w=W-L-R,h=240-Tp-B,n=T.steps,M=n*T.dt/60,ym=Math.ceil(T._v/20)*20;
const X=i=>L+i/(n-1)*w,Y=v=>Tp+h-v/ym*h,pl=a=>a.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ');let g='';
for(let k=0;k<=4;k++){const v=ym*k/4;g+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="${L-8}" y="${Y(v)+6}" class="ax" text-anchor="end">${Math.round(v)}</text><text x="${L+k/4*w}" y="232" class="ax" text-anchor="middle">${Math.round(M*k/4)}</text>`}
$('ch').innerHTML=g+`<polyline points="${pl(T.human_kmh)}" class="hl"/><polyline points="${pl(s.speed_kmh)}" class="ol"/><text x="${W-R}" y="${Tp+14}" class="ax" text-anchor="end">km/h · minutes</text>`}
function pareto(s){const L=66,R=16,Tp=14,B=44,w=W-L-R,h=260-Tp-B,A=T.solutions,xs=A.map(a=>a.avg_kmh).concat(T.human_avg_kmh),ys=A.map(a=>a.energy).concat(T.human_energy);
let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const px=(x1-x0||1)*.08,py=(y1-y0||1)*.08;x0-=px;x1+=px;y0-=py;y1+=py;
const X=v=>L+(v-x0)/(x1-x0)*w,Y=v=>Tp+h-(v-y0)/(y1-y0)*h;let g='';
for(let k=0;k<=3;k++){const yv=y0+(y1-y0)*k/3,xv=x0+(x1-x0)*k/3;g+=`<line x1="${L}" x2="${W-R}" y1="${Y(yv)}" y2="${Y(yv)}" class="gl"/><text x="${L-8}" y="${Y(yv)+6}" class="ax" text-anchor="end">${yv.toFixed(2)}</text><text x="${X(xv)}" y="238" class="ax" text-anchor="middle">${xv.toFixed(1)}</text>`}
g+=`<text x="${L+w/2}" y="257" class="ax" text-anchor="middle">Average speed (km/h) · predicted energy (dataset units)</text>`;
A.forEach((a,k)=>{const on=k===S,cx=X(a.avg_kmh),cy=Y(a.energy);g+=`<circle cx="${cx}" cy="${cy}" r="${on?10:6}" fill="${a.saving_pct>0?'var(--acc)':'var(--warn)'}" stroke="${on?'var(--text)':'none'}" stroke-width="3"/><circle data-k="${k}" cx="${cx}" cy="${cy}" r="18" fill="transparent"/>`});
const hx=X(T.human_avg_kmh),hy=Y(T.human_energy),right=hx>W/2;
g+=`<path d="M${hx-8},${hy-8}L${hx+8},${hy+8}M${hx+8},${hy-8}L${hx-8},${hy+8}" stroke="#d92d20" stroke-width="5" stroke-linecap="round"/><text x="${right?hx-14:hx+14}" y="${hy+6}" class="ax" text-anchor="${right?'end':'start'}">Recorded</text>`;
$('pf').innerHTML=g}
sel.onchange=()=>pick(+sel.value);sl.oninput=()=>setSol(+sl.value);
$('best').onclick=()=>setSol(best(T));$('fast').onclick=()=>setSol(T.solutions.length-1);
$('pf').addEventListener('click',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k!==undefined)setSol(+k)});
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===b));route()});
pick(0);
