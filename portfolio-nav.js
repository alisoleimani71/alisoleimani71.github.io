(() => {
  const header = document.querySelector('.portfolio-site-header');
  if (!header) return;
  const groups = [...header.querySelectorAll('.psh-group')];
  let active = null;
  let pinned = false;
  function show(group, hold = false) {
    active = group;
    pinned = hold;
    for (const item of groups) {
      const open = item === active;
      item.classList.toggle('is-open', open);
      item.querySelector('.psh-toggle').setAttribute('aria-expanded', String(open));
    }
  }
  for (const group of groups) {
    const toggle = group.querySelector('.psh-toggle');
    group.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') show(group, active === group && pinned);
    });
    group.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'mouse' && active === group && !pinned && !group.querySelector('.psh-menu').contains(document.activeElement)) show(null);
    });
    toggle.addEventListener('click', () => {
      if (active === group && pinned) show(null);
      else show(group, true);
    });
    group.addEventListener('focusout', (event) => {
      if (active === group && !group.contains(event.relatedTarget) && event.relatedTarget) show(null);
    });
  }
  document.addEventListener('pointerdown', (event) => {
    if (active && !active.contains(event.target)) show(null);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !active) return;
    const toggle = active.querySelector('.psh-toggle');
    const restore = active.contains(document.activeElement);
    show(null);
    if (restore) toggle.focus();
  });
  header.addEventListener('click', (event) => {
    const link = event.target.closest('[data-header-language]');
    if (link) {
      try { localStorage.setItem('site-language', link.dataset.headerLanguage); } catch {}
    }
  });
  function measure() {
    document.documentElement.style.setProperty('--portfolio-header-offset', Math.ceil(header.getBoundingClientRect().height + 18) + 'px');
  }
  const links=header.querySelector('.psh-links');
  const mobile=document.createElement('button');
  mobile.type='button'; mobile.className='psh-mobile-menu'; mobile.textContent=document.documentElement.lang === 'de' ? 'Menü' : 'Menu';
  links.id = 'portfolio-nav-links'; mobile.setAttribute('aria-controls', links.id); mobile.setAttribute('aria-expanded','false');
  links.before(mobile);
  function toggleMobile(open) {
    header.classList.toggle('psh-mobile-open',open); mobile.setAttribute('aria-expanded',String(open)); if (!open) show(null); measure();
  }
  mobile.addEventListener('click',()=>toggleMobile(mobile.getAttribute('aria-expanded')!=='true'));
  header.addEventListener('keydown',e=>{if(e.key==='Escape' && header.classList.contains('psh-mobile-open') && !active){toggleMobile(false);mobile.focus();}});
  links.addEventListener('click',e=>{if(e.target.closest('a'))toggleMobile(false)});
  header.classList.add('psh-enhanced');
  measure();
  if (window.ResizeObserver) new ResizeObserver(measure).observe(header);
})();