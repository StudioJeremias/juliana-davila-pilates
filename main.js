(()=>{
// WhatsApp do estúdio. Vazio = os botões levam ao Instagram.
const ZAP="5535987014819",IG="https://www.instagram.com/judavilapilates/";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,lim=(v,a,b)=>Math.min(b,Math.max(a,v)),sai=t=>1-(1-lim(t,0,1))**3;
const liga=(a,m)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(m)}`:IG;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>{liga(a,"Olá! Vi o site do estúdio e quero marcar uma aula de pilates.");if(!ZAP&&/^\(\d/.test(a.textContent))a.textContent="@judavilapilates"});

// ---- caminho do centro da bola: desce pela perna, faz a curva e sobe pelo tronco
const xE=y=>155.8+.503*(y-171.5),xD=y=>228.6-.4845*(y-200),PT=[];
const FIM=112,TOPO=-45,CUR=226;
for(let y=TOPO;y<CUR;y+=2)PT.push([xD(y),y]);
{const a=[xD(CUR),CUR],b=[199.9,259.2],c=[xE(CUR),CUR];for(let i=0;i<=30;i++){const t=i/30,u=1-t;PT.push([u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]])}}
for(let y=CUR-2;y>=FIM;y-=2)PT.push([xE(y),y]);
const S=[0];for(let i=1;i<PT.length;i++)S.push(S[i-1]+Math.hypot(PT[i][0]-PT[i-1][0],PT[i][1]-PT[i-1][1]));
const TOT=S[S.length-1],em=s=>{s=lim(s,0,TOT);let i=1;while(i<S.length-1&&S[i]<s)i++;const t=(s-S[i-1])/(S[i]-S[i-1]),a=PT[i-1],b=PT[i];return{x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,m:(b[1]-a[1])/(S[i]-S[i-1])}};
const deY=y=>(y-TOPO)*Math.hypot(1,.4845),CAB=[96.1,118.4],G=900,AT=140,VMAX=235;
// solta de uma altura e devolve o filme inteiro: posições a cada 1/120 s e o resultado
const solta=y0=>{let s=deY(y0),v=0,q=[],d=1/120,lado=0,viradas=0;for(let k=0;k<1200;k++){const p=em(s);q.push([p.x,p.y]);
 v+=G*p.m*d;const f=AT*d;v=Math.abs(v)<f&&Math.abs(p.m)<.12?0:v-Math.sign(v)*f;s+=v*d;
 if(s>=TOT){const n=q.length;if(v<=VMAX){const a=em(TOT);for(let i=1;i<=46;i++){const t=i/46;q.push([a.x+(CAB[0]-a.x)*t,a.y+(CAB[1]-a.y)*t-26*Math.sin(Math.PI*t)])}return{q,r:"certo",n}}
  let x=PT[PT.length-1][0],y=FIM,vx=-.449*v,vy=-.893*v;for(let i=0;i<130;i++){vy+=G*d;x+=vx*d*1.5;y+=vy*d;q.push([x,y])}return{q,r:"passou",n}}
 if(Math.sign(v)!=lado&&v){lado=Math.sign(v);viradas++}
 if((v==0&&k>60)||viradas>4||k>420)break}
 return{q,r:"faltou",n:q.length}};

// ---- abertura: a curva se risca, o V se ergue, a bola rola e vira cabeça, o braço fecha a figura, o nome aparece
const topo=$(".topo"),logos=$$(".topo .logo").map(l=>({l,d:$(".f-d",l),v:$(".f-v",l),b:$(".f-b",l),c:$(".f-c",l),n:$$(".f-n .l",l),p:$$(".f-p .l",l)})),riscos=$$(".risco"),filme=solta(26),DUR=3.4;
riscos.forEach(r=>r.style.strokeDasharray="1 2");
const quadro=t=>{const fim=t>=DUR;riscos.forEach(r=>r.style.strokeDashoffset=1-sai(t/.9));
 const i=Math.round((t-1)*120*1.05),n=filme.q.length,p=i<0?[filme.q[0][0],filme.q[0][1]-260*(1-sai((t-.55)/.45))**1]:filme.q[Math.min(i,n-1)],tb=1+n/126;
 for(const o of logos){fim?o.d.removeAttribute("mask"):o.d.setAttribute("mask",o.l.classList.contains("so-largo")?"url(#m1)":"url(#m2)");
  o.v.style.clipPath=fim?"":`inset(${100-100*sai((t-.3)/.75)}% -20% -20% -20%)`;o.b.style.clipPath=fim?"":`inset(0 ${100-100*sai((t-tb+.12)/.5)}% 0 0)`;
  o.c.setAttribute("cx",fim?CAB[0]:p[0]);o.c.setAttribute("cy",fim?CAB[1]:p[1]);o.c.style.opacity=t<.55?0:1;
  const L=(a,t0,h)=>a.forEach((e,k)=>{const u=sai((t-t0-k*.045)/.6);e.style.opacity=fim?"":u;e.style.transform=fim?"":`translateY(${(1-u)*h}px)`});L(o.n,1.75,44);L(o.p,2.45,24)}
 if(t>2.6)topo.classList.add("pronta");return fim};
let t0=0,raf=0;const abre=()=>{cancelAnimationFrame(raf);t0=0;const f=a=>{t0||=a;if(!quadro((a-t0)/1000))raf=requestAnimationFrame(f)};quadro(0);raf=requestAnimationFrame(f)};
calmo?quadro(9):abre();$(".topo__l").onclick=()=>calmo||abre();

// ---- brincadeira
const mesa=$(".mesa"),pega=$("[data-pega]"),alt=$("#alt"),diz=$("[data-diz]"),bt=$("[data-solta]"),conta=$("[data-conta]"),Y0=112,Y1=-40;
let rolando=0,tent=0,certo=0,ult="",pos=[0,0];const poe=p=>{pos=p;pega.setAttribute("transform",`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`)},yDe=v=>Y0+(Y1-Y0)*v/100;
const apoia=()=>{const y=yDe(+alt.value);poe([xD(y),y]);alt.setAttribute("aria-valuetext",`${alt.value} de 100`)};
const limpa=()=>{if(certo){certo=0;tent=0;mesa.classList.remove("certo");bt.textContent="Soltar a bola";conta.hidden=true;diz.textContent="Arraste a bola ou use o controle."}};
const acaba=r=>{rolando=0;bt.disabled=alt.disabled=false;ult=r;if(r=="certo"){certo=1;mesa.classList.add("certo");diz.textContent=tent==1?"No lugar, e de primeira.":`No lugar, em ${tent} tentativas.`;bt.textContent="Jogar de novo";
  conta.hidden=false;liga(conta,`Olá! No site do estúdio, coloquei a cabeça da figura no lugar ${tent==1?"de primeira":`em ${tent} tentativas`}. Agora quero marcar uma aula de pilates.`)}
 else{diz.textContent=r=="faltou"?"Faltou altura. Suba um pouco a bola.":"Passou do ombro. Desça um pouco a bola.";apoia()}};
const vai=()=>{if(rolando)return;if(certo){limpa();alt.value=18;apoia();return}rolando=1;tent++;bt.disabled=alt.disabled=true;diz.textContent="Lá vai ela.";const f=solta(yDe(+alt.value));if(calmo){poe(f.q[f.q.length-1]);return acaba(f.r)}
 let a0=0;const g=a=>{a0||=a;const i=Math.floor((a-a0)/1000*120);poe(f.q[Math.min(i,f.q.length-1)]);i<f.q.length+(f.r=="faltou"?40:0)?requestAnimationFrame(g):acaba(f.r)};requestAnimationFrame(g)};
bt.onclick=vai;alt.oninput=()=>{limpa();apoia()};
let puxa=0;const noSvg=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(mesa.getScreenCTM().inverse());
pega.addEventListener("pointerdown",e=>{if(rolando||certo||e.button)return;e.preventDefault();puxa={d:noSvg(e).y-pos[1],m:0};pega.setPointerCapture(e.pointerId)});
pega.addEventListener("touchstart",e=>{if(!rolando&&!certo)e.preventDefault()},{passive:false});
pega.addEventListener("pointermove",e=>{if(!puxa)return;const y=lim(noSvg(e).y-puxa.d,Y1,Y0),v=Math.round((y-Y0)/(Y1-Y0)*100);if(v!=+alt.value)puxa.m=1;alt.value=v;apoia()});
pega.addEventListener("pointerup",()=>{const m=puxa&&puxa.m;puxa=0;if(m)vai()});pega.addEventListener("pointercancel",()=>puxa=0);apoia();

// ---- horário (Poços de Caldas = Brasília). ?quando=2026-12-28T10:20 simula
const q=new URLSearchParams(location.search).get("quando"),ag=()=>{if(q)return new Date(q+":00Z");const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts().map(x=>[x.type,x.value]));return new Date(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`)};
const feriado=d=>{const a=d.getUTCFullYear(),f=Math.floor,c=a%19,b=f(a/100),h=(b-f(b/4)-f((8*b+13)/25)+19*c+15)%30,i=h-f(h/28)*(1-f(29/(h+1))*f((21-c)/11)),j=(a+f(a/4)+i+2-b+f(b/4))%7,l=i-j,m=3+f((l+40)/44),P=Date.UTC(a,m-1,l+28-31*f(m/4)),k=d.toISOString().slice(5,10),dif=Math.round((Date.UTC(a,d.getUTCMonth(),d.getUTCDate())-P)/864e5);
 return["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"].includes(k)||[-48,-47,-2,60].includes(dif)};
const curva=$(".curva"),tr=$(".curva__p"),LT=tr.getTotalLength(),marcas=$("[data-marcas]"),NS="http://www.w3.org/2000/svg";
for(let h=8;h<=20;h++){const s=(h-8)/12*LT,p=tr.getPointAtLength(s),a=tr.getPointAtLength(Math.max(0,s-1)),b=tr.getPointAtLength(Math.min(LT,s+1)),L=Math.hypot(b.x-a.x,b.y-a.y),nx=-(b.y-a.y)/L,ny=(b.x-a.x)/L;
 if(h%2==0){const t=document.createElementNS(NS,"text");t.setAttribute("x",p.x+nx*31);t.setAttribute("y",p.y+ny*31);t.textContent=h+"h";marcas.append(t)}
 const l=document.createElementNS(NS,"line");for(const[k,v]of[["x1",p.x+nx*17],["y1",p.y+ny*17],["x2",p.x+nx*21],["y2",p.y+ny*21]])l.setAttribute(k,v);marcas.append(l)}
let visto=0;const hora=()=>{const d=ag(),dia=d.getUTCDay(),h=d.getUTCHours()+d.getUTCMinutes()/60,fer=feriado(d),util=dia>0&&dia<6,ab=util&&!fer&&h>=8&&h<20;
 let a="Fechado agora",b="abre segunda, às 8h",fr="Hoje ela descansa.";if(fer){a="Hoje é feriado";b="confirme antes de ir";fr="Hoje é feriado: confirme antes de ir."}else if(ab){a="Aberto agora";b="até as 20h";fr="A bola marca a hora de agora."}
 else if(util&&h<8){b="abre hoje, às 8h";fr="Ela começa às 8h."}else if(util){fr="Por hoje, terminou.";if(dia<5){const am=new Date(d.getTime()+864e5);b=feriado(am)?"amanhã é feriado":"abre amanhã, às 8h"}}else if(dia==0)b="abre amanhã, às 8h";
 if(b.includes("às 8h")&&!b.includes("hoje")){const n=new Date(d.getTime()+864e5*(dia==5?3:dia==6?2:1));if(feriado(n))b=dia==5||dia==6?"segunda é feriado":"amanhã é feriado"}
 $("[data-st]").textContent=a;$("[data-st2]").textContent=b;$("[data-frase]").textContent=fr;$$("[data-dias]").forEach(e=>e.classList.toggle("hoje",!fer&&e.dataset.dias.split(",").includes(""+dia)));
 const u=ab?(h-8)/12:util&&!fer&&h>=20?1:0,p=tr.getPointAtLength(u*LT),o=$("[data-agora]");o.setAttribute("cx",p.x);o.setAttribute("cy",p.y);if(visto)tr.style.strokeDasharray=`${u} 2`};
hora();setInterval(hora,30000);$("[data-ano]").textContent=ag().getUTCFullYear();

// ---- entradas e barra
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);if(e.target==curva){visto=1;hora()}else e.target.classList.add("v")}}),{threshold:.2});$$("[data-v]").forEach(e=>io.observe(e));io.observe(curva);
if(calmo){$$("[data-v]").forEach(e=>e.classList.add("v"));visto=1;hora()}
const barra=$(".barra");new IntersectionObserver(([e])=>{barra.classList.toggle("on",!e.isIntersecting);$$(".barra__l,.barra__b").forEach(a=>a.tabIndex=e.isIntersecting?-1:0)},{rootMargin:"-80px 0px 0px"}).observe(topo);
window.juliana={quadro,solta,yDe,para:()=>cancelAnimationFrame(raf),estado:()=>({altura:+alt.value,ult,tent,certo,diz:diz.textContent})};
})();
