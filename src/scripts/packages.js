
(function(){try{
  const layers=[...document.querySelectorAll('.pg-layer')];
  const cap=document.getElementById('pg-cap-t');
  const names=['Zanzibar \u00b7 Beaches and Stone Town','Safaris \u00b7 Plains and wildlife','Arusha \u00b7 Gateway to the north','Kilimanjaro \u00b7 Mountain treks'];
  const map={zanzibar:0,safaris:1,arusha:2,kilimanjaro:3,afcon:2};
  let timer=null;
  function setLayer(i){ layers.forEach((l,k)=>l.classList.toggle('on',k===i)); var bgEl=document.querySelector('.pg-bg'); if(bgEl) bgEl.classList.toggle('is-kili',i===3); cap.textContent=names[i]; }
  function stop(){ if(timer){clearInterval(timer);timer=null;} }
  function cycle(){ stop(); let i=0; setLayer(0); timer=setInterval(()=>{ i=(i+1)%layers.length; setLayer(i); },4000); }
  const tabs=[...document.querySelectorAll('.cat-tab')], panels=[...document.querySelectorAll('.cat-panel')];
  function show(k){
    tabs.forEach(t=>{ const on=t.dataset.cat===k; t.classList.toggle('on',on); t.setAttribute('aria-selected',on); });
    panels.forEach(p=>p.hidden=p.dataset.panel!==k);
    stop(); setLayer(map[k]); window.scrollTo({top:0,behavior:'smooth'});
  }
  tabs.forEach(t=>t.addEventListener('click',()=>{
    if(t.dataset.cat==='all'){ tabs.forEach(x=>x.classList.toggle('on',x===t)); cycle(); }
    else show(t.dataset.cat);
  }));
  setLayer(0);
}catch(e){}})();

(function(){try{
  const layers=[...document.querySelectorAll('.ph-layer')];
  const dots=[...document.querySelectorAll('.ph-dots button')];
  const slides=[
    {k:"Zanzibar Tours", t:"Zanzibar Packages", s:"Turquoise lagoons and island beaches on the Indian Ocean."},
    {k:"Arusha Experience", t:"Arusha", s:"Cultural heritage and the gateway to the northern parks."},
    {k:"Safaris", t:"Safari Adventures", s:"Lions and big game on the northern and southern circuits."},
    {k:"Safaris", t:"Tarangire", s:"Giraffes and baobabs in one of Tanzania's most scenic parks."},
    {k:"Mt Kilimanjaro Adventures", t:"Mt Kilimanjaro", s:"Guided ascents of Africa's highest mountain."},
    {k:"AFCON 2027", t:"Benjamin Mkapa Stadium", s:"Dar es Salaam, one of Tanzania's flagship stadiums."},
    {k:"AFCON 2027", t:"Hoima City Stadium", s:"A modern venue in Uganda, part of the East Africa Pamoja project."},
    {k:"AFCON 2027", t:"Kenya Stadium", s:"A new AFCON 2027 stadium rising in Kenya."},
    {k:"AFCON 2027", t:"AFCON 2027 Stadium", s:"Design of an AFCON 2027 stadium for the East Africa circuit."},
    {k:"East Africa Pamoja", t:"Pamoja AFCON 2027", s:"Kenya, Uganda and Tanzania together for AFCON 2027."}
  ];
  const map={zanzibar:0,arusha:1,safaris:2,kilimanjaro:4,afcon:5};
  const k=document.getElementById('ph-k'), t=document.getElementById('ph-t'), s=document.getElementById('ph-s'), crumb=document.getElementById('ph-crumb');
  let idx=0, timer=null;
  function show(i){ idx=i; layers.forEach((l,n)=>l.classList.toggle('on',n===i)); dots.forEach((d,n)=>d.classList.toggle('on',n===i));
    k.textContent=slides[i].k; t.textContent=slides[i].t; s.textContent=slides[i].s; crumb.textContent=slides[i].k; }
  function start(){ stop(); timer=setInterval(()=>show((idx+1)%slides.length),4000); }
  function stop(){ if(timer){clearInterval(timer);timer=null;} }
  dots.forEach((d,n)=>d.addEventListener('click',()=>{show(n);start();}));
  document.querySelectorAll('.cat-tab[data-cat]').forEach(tb=>{ if(map[tb.dataset.cat]!==undefined) tb.addEventListener('click',()=>{show(map[tb.dataset.cat]);start();}); });
  show(0); start();
}catch(e){}})();

(function(){try{var h=location.hash.slice(1);var b=document.querySelector('.cat-tab[data-cat="'+h+'"]');if(b){b.click();}}catch(e){}})();
setTimeout(function(){try{var h=location.hash.slice(1);var b=document.querySelector('.cat-tab[data-cat="'+h+'"]');if(b)b.click();}catch(e){}},0);
