const $=s=>document.querySelector(s), PASS=52;
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ALL=Object.entries(BANK).flatMap(([c,l])=>l.map(q=>({c,q:q[0],right:q[1],opts:q.slice(1,5),img:q[5]})));
let list,n,answers;

function pic(s){
  const [t,v]=s.split(":");
  if(v===undefined) return `<span class="emoji" aria-hidden="true">${s}</span>`;
  const txt=(y,size,fill="#111")=>`<text x="50" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}">${v}</text>`;
  const ring=(fill)=>`<circle cx="50" cy="50" r="44" fill="${fill}" stroke="#c8102e" stroke-width="9"/>`;
  const shapes={
    v:`<path d="M50 6 96 88H4Z" fill="#ffd100" stroke="#c8102e" stroke-width="7" stroke-linejoin="round"/>${txt(75,32)}`,
    f:ring("#ffd100")+txt(63,38),
    p:`<circle cx="50" cy="50" r="47" fill="#005aa7"/>`+txt(72,62,"#fff"),
    stop:`<path d="M31 4H69L96 31V69L69 96H31L4 69V31Z" fill="#c8102e"/>`+txt(59,26,"#fff"),
    yield:`<path d="M5 10H95L50 90Z" fill="#ffd100" stroke="#c8102e" stroke-width="9" stroke-linejoin="round"/>`,
    pri:`<path d="M50 4 96 50 50 96 4 50Z" fill="#fff" stroke="#111"/><path d="M50 18 82 50 50 82 18 50Z" fill="#ffd100"/>`,
    noentry:`<circle cx="50" cy="50" r="47" fill="#c8102e"/><rect x="18" y="42" width="64" height="16" fill="#ffd100"/>`,
    park:ring("#005aa7")+`<path d="M20 20 80 80${v==2?"M80 20 20 80":""}" stroke="#c8102e" stroke-width="9"/>`
  };
  return `<svg viewBox="0 0 100 100" role="img" aria-label="Vägmärke">${shapes[t]}</svg>`;
}

function start(){
  list=mix([...ALL]).slice(0,65).map(q=>({...q,opts:mix([...q.opts])}));
  n=0;answers=[];show();
}
function show(){
  const q=list[n];
  $("#app").innerHTML=`<p>Fråga ${n+1} av ${list.length}, ${q.c}</p><progress value="${n}" max="${list.length}"></progress>
  <div class="pic">${pic(q.img)}</div><h2>${q.q}</h2>
  ${q.opts.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join("")}`;
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    answers[n]=q.opts[b.dataset.i];
    ++n<list.length?show():result();
    scrollTo(0,0);
  });
}
function result(){
  const score=list.filter((q,i)=>answers[i]===q.right).length;
  const cats=Object.keys(BANK).map(c=>{
    const ids=list.map((q,i)=>i).filter(i=>list[i].c===c);
    return `<li>${c}: ${ids.filter(i=>answers[i]===list[i].right).length} av ${ids.length}</li>`;
  }).join("");
  const wrong=list.map((q,i)=>answers[i]===q.right?"":`<li><b>${q.q}</b>${q.img.includes(":")?`<div class="small">${pic(q.img)}</div>`:""}<br>Ditt svar: ${answers[i]}<br>Rätt svar: ${q.right}</li>`).join("");
  $("#app").innerHTML=`<h2>${score>=PASS?"Godkänt":"Inte godkänt än"}</h2>
  <p class="score">${score} av ${list.length} rätt</p><p>Gräns för godkänt: ${PASS}</p>
  <ul>${cats}</ul><button class="go">Gör provet igen</button>
  ${wrong?`<h3>Frågor att öva på</h3><ul>${wrong}</ul>`:""}`;
  $(".go").onclick=start;
}
$(".go").onclick=start;
