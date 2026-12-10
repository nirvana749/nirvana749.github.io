{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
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
  const t=`Заявка с сайта StroiTehAsia\nИмя: ${d.get('n')}\nТелефон: ${d.get('p')}\nИнтересует: ${d.get('c')}\n${d.get('m')||''}`;
  location.href='https://wa.me/'+(window.WA||'')+'?text='+encodeURIComponent(t)})}

const W=t=>'https://wa.me/'+(window.WA||'')+'?text='+encodeURIComponent(t);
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
    location.href=W(`Заявка с сайта StroiTehAsia\nИнтересует: ${$('#mw').value||'расчёт стоимости'}\nИмя: ${$('#mn').value}\nТелефон: ${$('#mp').value}\n${$('#mc').value}`)});
}
// closing form
const cf=$('#cfm');
if(cf)cf.addEventListener('submit',e=>{e.preventDefault();location.href=W(`Заявка на звонок с сайта StroiTehAsia\nИмя: ${$('#cn').value}\nТелефон: ${$('#cp').value}`)});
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
    location.href=W(`Подбор генератора с сайта StroiTehAsia\nОбъект: ${v('o')}\nМощность: ${v('p')}\nИсполнение: ${v('e')}\nИмя: ${$('#qn').value}\nТелефон: ${$('#qp').value}`)});
  show(0);
}
// counters
const cn=$$('[data-n]');
if(cn.length&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>{es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);const el=en.target,n=+el.dataset.n,t0=performance.now();
    const step=t=>{const p=Math.min(1,(t-t0)/1100);el.textContent=Math.round(n*(1-(1-p)**3));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)})},{threshold:.4});
  cn.forEach(c=>io.observe(c));
}
}
