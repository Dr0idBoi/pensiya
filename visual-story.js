(() => {
 const toggleGroups = document.querySelectorAll('.segmented,.persona-controls');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 for (const group of toggleGroups) {
   const mark=document.createElement('span');mark.className='switch-indicator';mark.setAttribute('aria-hidden','true');
   group.append(mark); group.classList.add('animated-switch');
   const layout=()=>{const selected=group.querySelector('.selected'); if(!selected)return;
     const a=selected.getBoundingClientRect(),g=group.getBoundingClientRect();
     group.style.setProperty('--switch-x',a.left-g.left+'px');group.style.setProperty('--switch-y',a.top-g.top+'px');
     group.style.setProperty('--switch-w',a.width+'px');group.style.setProperty('--switch-h',a.height+'px');
   };
   layout();group.addEventListener('click',layout);new ResizeObserver(layout).observe(group);
 }
 const links=[...document.querySelectorAll('header nav a[href^="#"]')], sections=links.map(a=>document.querySelector(a.getAttribute('href')));
 let pending=false;
 function activeChapter(){pending=false;const y=document.querySelector('header').getBoundingClientRect().bottom+Math.min(innerHeight*.25,160);let active=-1;
  sections.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<=y)active=i;});
  links.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
 }
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(activeChapter)}},{passive:true});
 addEventListener('resize',activeChapter);activeChapter();
 const share=document.querySelector('.social-share');
 if(share&&!reduced.matches&&'IntersectionObserver' in window){
   const squares=share.querySelectorAll('svg rect[fill="#193e95"]');
   squares.forEach((r,i)=>r.style.animationDelay=(i*17)+'ms');
   const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){share.classList.add('share-visible');observer.disconnect()}},{threshold:.35});
   observer.observe(share);
 }
})();

(() => {
 const input=document.getElementById('ipk');
 if(!input)return;
 const rate=156.76, fixed=9584.69;
 const format=n=>n.toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2})+' ₽';
 const el=id=>document.getElementById(id);
 const presets=[...document.querySelectorAll('[data-ipk]')];
 function updateFormula(){
   const value=Number(input.value),part=value*rate,total=part+fixed,pct=part/total*100;
   el('ipk-value').textContent=String(value);
   el('ipk-math').textContent=value+' × '+format(rate);
   el('ipk-part').textContent=format(part);
   el('ipk-total').textContent=format(total);
   el('ipk-meter').style.width=pct+'%';
   el('fixed-meter').style.width=(100-pct)+'%';
   el('ipk-meter').parentElement.setAttribute('aria-label','Балльная часть '+format(part)+', фиксированная '+format(fixed));
   presets.forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.ipk)===value)));
 }
 presets.forEach(button=>button.addEventListener('click',()=>{input.value=button.dataset.ipk;updateFormula()}));
 input.addEventListener('input',updateFormula);
 updateFormula();
})();
