{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// ad tracking: GA4 + Google Ads, switched on in cfg.js
const C=window.CFG||{},tid=C.GA4||C.ADS;
window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};
if(tid){const g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+tid;document.head.append(g);gtag('js',new Date());if(C.GA4)gtag('config',C.GA4);if(C.ADS)gtag('config',C.ADS)}
const track=(ev,p)=>{const o=Object.assign({transport_type:'beacon'},p);gtag('event',ev,o);const l=ev==='click_call'?C.ADS_CALL:C.ADS_LEAD;if(C.ADS&&l)gtag('event','conversion',{send_to:C.ADS+'/'+l,transport_type:'beacon'})};
// remember the ad source and add it to the WhatsApp message
const SRC=(()=>{try{const q=new URLSearchParams(location.search),s=q.get('utm_source'),c=q.get('utm_campaign'),k=q.get('utm_term');
  let v='';if(s||q.get('gclid')||q.get('gbraid')||q.get('wbraid'))v=[s||'google',c,k].filter(Boolean).join(' / ').replace(/[^\p{L}\p{N} _.,+\/-]/gu,'').slice(0,90);
  if(v)sessionStorage.setItem('src',v);return v||sessionStorage.getItem('src')||''}catch(e){return ''}})();
const tail=SRC?'\n\nИсточник: '+SRC:'';
if(SRC)$$('a[href*="wa.me/"]').forEach(a=>{try{const u=new URL(a.href);u.searchParams.set('text',(u.searchParams.get('text')||'')+tail);a.href=u.href.replace(/\+/g,'%20')}catch(e){}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;if(a.href.includes('wa.me/'))track('click_whatsapp',{page:location.pathname});else if(a.href.startsWith('tel:'))track('click_call',{page:location.pathname})});
const send=(t,form)=>{track('generate_lead',{form});setTimeout(()=>{location.href='https://wa.me/'+(window.WA||'')+'?text='+encodeURIComponent(t.trim()+tail)},tid?250:0)};
// catalog filter
const g=$('#g');
if(g){
  const btns=$$('.fl button'),q=$('#q'),em=$('#em');
  let cur='all';
  const apply=()=>{const t=(q.value||'').trim().toLowerCase();let n=0;
    for(const c of $$('.card',g)){const ok=(cur==='all'||c.dataset.cat===cur)&&(!t||c.dataset.q.includes(t));c.style.display=ok?'':'none';if(ok)n++}
    em.style.display=n?'none':'block';
    btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===cur))};
  const fromHash=()=>{const h=location.hash.slice(1);cur=btns.some(b=>b.dataset.f===h)?h:'all';apply()};
  btns.forEach(b=>b.addEventListener('click',()=>{cur=b.dataset.f;try{history.replaceState(null,'',cur==='all'?location.pathname:'#'+cur)}catch(e){}apply()}));
  q.addEventListener('input',apply);
  addEventListener('hashchange',fromHash);fromHash();
}
// gallery
const gs=$('#gs');
if(gs){
  const th=$$('#th button'),sl=[...gs.children];
  const go=i=>{i=Math.max(0,Math.min(sl.length-1,i));gs.scrollTo({left:sl[i].offsetLeft,behavior:'smooth'})};
  const idx=()=>Math.round(gs.scrollLeft/gs.clientWidth);
  $('.gp').addEventListener('click',()=>go(idx()-1));
  $('.gn').addEventListener('click',()=>go(idx()+1));
  th.forEach(b=>b.addEventListener('click',()=>go(+b.dataset.i)));
  let tm;gs.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{const i=idx();th.forEach((b,k)=>b.setAttribute('aria-current',k===i));
    const v=$('video',gs);if(v&&i!==0)v.pause();th[i]&&th[i].scrollIntoView({block:'nearest',inline:'nearest'})},80)},{passive:true});
  gs.tabIndex=0;gs.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(idx()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(idx()-1)}});
}
// lead form -> WhatsApp
const f=$('#lf');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
  const t=`Заявка с сайта TehStroiAsia\nИмя: ${d.get('n')}\nТелефон: ${d.get('p')}\nИнтересует: ${d.get('c')}\n${d.get('m')||''}`;
  send(t,'contacts')})}

// modal
const md=$('#md');
if(md){
  const open=w=>{$('#mw').value=w||'';$('#mdt').textContent=!w||['Заявка с сайта','Расчёт стоимости'].includes(w)?'Рассчитать стоимость':/^(Подбор|Генератор:)/.test(w)?w:'Рассчитать: '+w;md.classList.add('on');document.body.style.overflow='hidden';setTimeout(()=>$('#mn').focus(),50)};
  const close=()=>{md.classList.remove('on');document.body.style.overflow=''};
  document.addEventListener('click',e=>{const b=e.target.closest('[data-modal]');if(b){e.preventDefault();const mm=b.closest('details');if(mm)mm.open=false;open(b.dataset.modal)}});
  $('.x',md).addEventListener('click',close);
  md.addEventListener('click',e=>{if(e.target===md)close()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&md.classList.contains('on'))close()});
  $('#mf').addEventListener('submit',e=>{e.preventDefault();
    send(`Заявка с сайта TehStroiAsia\nИнтересует: ${$('#mw').value||'расчёт стоимости'}\nИмя: ${$('#mn').value}\nТелефон: ${$('#mp').value}\n${$('#mc').value}`,'modal')});
}
// closing form
const cf=$('#cfm');
if(cf)cf.addEventListener('submit',e=>{e.preventDefault();send(`Заявка на звонок с сайта TehStroiAsia\nИмя: ${$('#cn').value}\nТелефон: ${$('#cp').value}`,'callback')});
// quiz
const qs=$$('.qs');
if(qs.length){
  let i=0;const bar=$('#qbar');
  const show=n=>{i=n;qs.forEach((q,k)=>q.classList.toggle('on',k===i));bar.style.width=((i+1)/qs.length*100)+'%'};
  qs.forEach(q=>{
    $$('input[type=radio]',q).forEach(r=>r.addEventListener('change',()=>setTimeout(()=>show(Math.min(i+1,qs.length-1)),180)));
    const nx=$('.qnx',q);if(nx)nx.addEventListener('click',()=>{if(!$('input:checked',q)){$('.qo',q).animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:200});return}show(i+1)});
    const bk=$('.qbk',q);if(bk)bk.addEventListener('click',()=>show(i-1));
  });
  $('.qgo').addEventListener('click',()=>{const v=n=>($('input[name='+n+']:checked')||{}).value||'-';
    if(!$('#qp').value){$('#qp').focus();return}
    send(`Подбор генератора с сайта TehStroiAsia\nОбъект: ${v('o')}\nМощность: ${v('p')}\nИсполнение: ${v('e')}\nИмя: ${$('#qn').value}\nТелефон: ${$('#qp').value}`,'quiz')});
  show(0);
}
// counters
const cn=$$('[data-n]');
if(cn.length&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>{es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);const el=en.target,n=+el.dataset.n,t0=performance.now();
    const step=t=>{const p=Math.min(1,(t-t0)/1100);el.textContent=Math.round(n*(1-(1-p)**3))+(p<1?'':el.dataset.s||'');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)})},{threshold:.4});
  cn.forEach(c=>io.observe(c));
}
}
