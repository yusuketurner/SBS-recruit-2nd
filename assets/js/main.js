/* ===== shared interactions ===== */
(function(){
  // sticky header solid state
  const head=document.querySelector('.site-head');
  const onScroll=()=>{ if(head){ head.classList.toggle('solid', window.scrollY>40); } };
  onScroll(); window.addEventListener('scroll',onScroll,{passive:true});

  // mobile nav
  const burger=document.querySelector('.burger');
  const mnav=document.querySelector('.mobile-nav');
  if(burger&&mnav){
    burger.addEventListener('click',()=>{
      const o=mnav.classList.toggle('open');
      burger.classList.toggle('open',o);
      document.body.style.overflow=o?'hidden':'';
    });
    mnav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      mnav.classList.remove('open');burger.classList.remove('open');document.body.style.overflow='';
    }));
  }

  // reveal on scroll
  const io=new IntersectionObserver((es)=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:.15,rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // count-up numbers
  const cu=new IntersectionObserver((es)=>{
    es.forEach(e=>{
      if(!e.isIntersecting) return;
      const el=e.target;
      const target=parseFloat(el.dataset.count);
      const dec=(el.dataset.dec|0);
      const dur=1400; const t0=performance.now();
      const step=(t)=>{
        const p=Math.min(1,(t-t0)/dur);
        const ease=1-Math.pow(1-p,3);
        el.textContent=(target*ease).toFixed(dec);
        if(p<1) requestAnimationFrame(step); else el.textContent=target.toFixed(dec);
      };
      requestAnimationFrame(step);
      cu.unobserve(el);
    });
  },{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(el=>cu.observe(el));

  // active nav highlight
  const here=(location.pathname.split('/').pop()||'index.html');
  document.querySelectorAll('.nav a[href]').forEach(a=>{
    if(a.getAttribute('href')===here) a.classList.add('active');
  });
})();
