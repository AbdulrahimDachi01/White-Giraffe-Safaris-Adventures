
(function(){
  const WA='255693067599', EMAIL='whitegirraffesafaris@gmail.com';
  const $=id=>document.getElementById(id);
  const val=id=>($(id).value||'').trim();
  const checked=n=>[...document.querySelectorAll('input[name="'+n+'"]:checked')].map(i=>i.value);
  const groups=[['exp','Zanzibar experience'],['saf','Safari'],['aru','Arusha experience'],['kil','Kilimanjaro route'],['cus','Custom']];
  function selections(){ return groups.reduce((a,g)=>a.concat(checked(g[0]).map(v=>({type:g[1],name:v}))),[]); }
  function setStep(n){
    document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('on',Number(p.dataset.p)===n));
    document.querySelectorAll('.step').forEach(s=>{const k=Number(s.dataset.s); s.classList.toggle('on',k===n); s.classList.toggle('done',k<n);});
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function renderSide(){
    const s=selections();
    $('count').textContent=s.length+(s.length===1?' selected item':' selected items');
    $('side-title').textContent=s.length?'Trip quote request':'Nothing selected';
    $('side-text').textContent=s.length?'Review your selections on the right. You can remove any item before sending.':'Choose at least one experience, safari or route to begin.';
    $('empty').style.display=s.length?'none':'block';
    $('items').innerHTML=s.map((x,i)=>'<li><div><small>'+x.type+'</small>'+x.name+'</div><button type="button" class="link" data-rm="'+i+'">Remove</button></li>').join('');
    $('kili').classList.toggle('hidden', checked('kil').length===0);
  }
  $('items').addEventListener('click',e=>{
    const b=e.target.closest('[data-rm]'); if(!b) return;
    const s=selections()[Number(b.dataset.rm)];
    const grp=groups.find(g=>g[1]===s.type)[0];
    document.querySelectorAll('input[name="'+grp+'"]').forEach(i=>{ if(i.value===s.name) i.checked=false; });
    renderSide();
  });
  document.querySelectorAll('input[type=checkbox]').forEach(c=>c.addEventListener('change',renderSide));
  document.querySelectorAll('input[name="dtype"]').forEach(r=>r.addEventListener('change',()=>{
    $('dates').classList.toggle('hidden', checked('dtype')[0]!=='known');
  }));
  function err(id,msg){ const el=$(id); if(el) el.textContent=msg||''; }
  function validate(n){
    if(n===1){ const ok=selections().length>0; err('err-1',ok?'':'Please choose at least one option to continue.'); return ok; }
    if(n===2){
      const known=document.querySelector('input[name="dtype"]:checked').value==='known';
      if(known && val('start') && val('end') && val('end')<val('start')){ err('err-2','The end date must be after the start date.'); return false; }
      if(!(Number(val('adults'))>=1)){ err('err-2','Please enter at least one adult.'); return false; }
      err('err-2',''); return true;
    }
    if(n===3){
      const a=!!val('name'), b=!!val('phone'), c=$('consent').checked;
      err('err-name',a?'':'Please enter your full name.');
      err('err-phone',b?'':'Please enter your phone or WhatsApp number.');
      err('err-consent',c?'':'Please agree so we can reply to your enquiry.');
      return a&&b&&c;
    }
    return true;
  }
  function refId(){
    const d=new Date(), p=n=>String(n).padStart(2,'0'), ch='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let r=''; for(let i=0;i<4;i++) r+=ch[Math.floor(Math.random()*ch.length)];
    return 'WG-'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+r;
  }
  function dates(){
    if(checked('dtype')[0]!=='known') return 'Flexible';
    const s=val('start'), e=val('end');
    return s&&e?s+' to '+e:(s?'From '+s:'Not set');
  }
  function rows(){
    const s=selections();
    const r=[['Selected', s.map(x=>x.name).join(', ')||'-'],['Dates', dates()+(val('when')?' ('+val('when')+')':'')],['Travellers', val('adults')+' adults, '+(val('children')||'0')+' children'],['Pickup or hotel', val('pickup')||'-']];
    if(checked('kil').length){ r.push(['Climbers', val('climbers')||'1']); r.push(['Hiking experience', $('experience').value||'Not stated']); }
    if(val('needs')) r.push(['Requirements', val('needs')]);
    r.push(['Name', val('name')]); r.push(['Email', val('email')||'-']);
    r.push(['Phone', (val('code')+' '+val('phone')).trim()]);
    r.push(['Preferred reply', checked('reply')[0]||'WhatsApp']);
    if(val('more')) r.push(['Message', val('more')]);
    return r;
  }
  function buildReview(){
    const r=rows();
    const pick=(k)=>r.filter(x=>k.includes(x[0]));
    const row=x=>'<div class="rrow"><span>'+x[0]+'</span><span>'+x[1]+'</span></div>';
    const yourReq=pick(['Selected']);
    const details=r.filter(x=>!['Selected','Name','Email','Phone','Preferred reply','Message'].includes(x[0]));
    const contact=pick(['Name','Email','Phone','Preferred reply','Message']);
    $('review').innerHTML='<div class="rsec"><h3>Your request</h3><button type="button" class="link" data-go="1">Change</button></div>'
      +'<div class="rrow"><span>Type</span><span>Trip quote request</span></div>'+yourReq.map(row).join('')
      +'<div class="rsec"><h3>Details</h3><button type="button" class="link" data-go="2">Change</button></div>'+details.map(row).join('')
      +'<div class="rsec"><h3>Contact</h3><button type="button" class="link" data-go="3">Change</button></div>'+contact.map(row).join('');
  }
  function message(ref){
    const lines=['Reference: '+ref].concat(rows().map(x=>x[0]+': '+x[1]));
    return 'Hello White Giraffe, I would like to request a quote.\n\n'+lines.join('\n');
  }
  document.addEventListener('click',e=>{
    const n=e.target.closest('[data-next]'), b=e.target.closest('[data-back]');
    if(n){ const k=Number(n.dataset.next); if(validate(k)){ if(k===3) buildReview(); setStep(k+1); } }
    if(b){ setStep(Number(b.dataset.back)-1); }
    const g=e.target.closest('[data-go]');
    if(g){ setStep(Number(g.dataset.go)); }
  });
  let REF=null;
  $('enq').addEventListener('submit',function(e){
    e.preventDefault();
    if(!validate(3)){ setStep(3); return; }
    if(!$('policy-agree').checked){ err('err-policy','Please confirm that you have read and agree to the Booking & Cancellation Policy.'); return; }
    err('err-policy','');
    REF=refId();
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(message(REF)),'_blank','noopener');
    showReceipt();
  });
  $('send-mail').addEventListener('click', async function(){
    if(!validate(3)){ setStep(3); return; }
    if(!$('policy-agree').checked){ err('err-policy','Please confirm that you have read and agree to the Booking & Cancellation Policy.'); return; }
    err('err-policy','');
    REF=refId();
    var payload={ref:REF,name:val('name'),email:val('email'),phone:(val('code')+' '+val('phone')).trim(),text:message(REF)};
    if(!payload.email){ err('err-email','Please enter your email address to receive the receipt.'); return; }
    var btn=$('send-mail'); btn.disabled=true;
    try{
      var res=await fetch('/api/booking',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      if(!res.ok) throw new Error('booking failed');
    }catch(e){
      location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Booking request '+REF)+'&body='+encodeURIComponent(message(REF));
    }finally{ btn.disabled=false; }
    showReceipt();
  });
  function receiptUrl(){
    const data={ref:REF, name:val('name'), email:val('email'), phone:(val('code')+' '+val('phone')).trim(), date:new Date().toLocaleString('en-GB'), rows:rows().map(x=>[String(x[0]), String(x[1]).slice(0,240)])};
    const bytes=new TextEncoder().encode(JSON.stringify(data));
    let bin=''; bytes.forEach(b=>{bin+=String.fromCharCode(b);});
    const b64=btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
    return location.origin+'/api/receipt?d='+b64;
  }
  function showReceipt(){
    $('r-name').textContent=val('name');
    $('r-ref').textContent=REF;
    var url=receiptUrl();
    if(window.wgMakeQR && $('r-qr')){ window.wgMakeQR(url, $('r-qr')); }
    if($('r-pdf')){ $('r-pdf').href=url; $('r-pdf').setAttribute('download', REF+'.pdf'); }
    $('r-list').innerHTML=rows().map(x=>'<li><div>'+x[0]+'</div><span>'+x[1]+'</span></li>').join('');
    $('r-date').textContent='Prepared '+new Date().toLocaleString();
    $('enq').style.display='none'; $('steps').style.display='none';
    $('receipt').classList.add('show');
    window.scrollTo({top:0,behavior:'smooth'});
  }
  $('again').addEventListener('click',()=>location.reload());
  renderSide();
})();
