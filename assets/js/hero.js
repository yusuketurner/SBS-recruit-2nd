/* ===== HERO cut-sequence orchestration ===== */
(function(){
  const hero=document.querySelector('.hero');
  if(!hero) return;
  const cuts=[...hero.querySelectorAll('.cut')];
  const flashes=[...hero.querySelectorAll('.flash')];
  const reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  if(reduce){
    cuts.forEach((c,i)=>c.classList.toggle('show',i===cuts.length-1));
    hero.classList.add('text-in');
    return;
  }

  // build speed lines
  const stage=hero.querySelector('.truck-stage');
  if(stage){
    for(let i=0;i<7;i++){
      const s=document.createElement('div');
      s.className='speedline';
      s.style.top=(20+Math.random()*55)+'%';
      s.style.left='-'+(10+Math.random()*30)+'%';
      s.style.width=(60+Math.random()*120)+'px';
      s.style.animationDelay=(0.3+Math.random()*0.8)+'s';
      stage.appendChild(s);
    }
  }

  const wait=(ms)=>new Promise(r=>setTimeout(r,ms));
  const playFlash=async(f)=>{ f.classList.add('go'); await wait(310); };

  async function run(){
    hero.classList.add('run');           // truck drives across
    await wait(2000);                    // truck exits, stage fades

    // CUT 1
    cuts[0].classList.add('show');
    hero.classList.add('text-in');       // headline burns in over first real cut
    await wait(2600);

    // CUT 2 (flash sky)
    await playFlash(flashes[0]);
    cuts[0].classList.remove('show');
    cuts[1].classList.add('show');
    await wait(2600);

    // CUT 3 (flash accent)
    await playFlash(flashes[1]);
    cuts[1].classList.remove('show');
    cuts[2].classList.add('show');
    await wait(2600);

    // back to CUT 1 loop (flash navy)
    loop(0);
  }
  async function loop(i){
    while(true){
      const next=(i+1)%cuts.length;
      const f=flashes[i%flashes.length];
      f.classList.remove('go');void f.offsetWidth;
      await playFlash(f);
      cuts[i].classList.remove('show');
      cuts[next].classList.add('show');
      i=next;
      await wait(3000);
    }
  }

  // kick off after a tick so fonts/layout settle
  window.addEventListener('load',()=>setTimeout(run,250));
})();
