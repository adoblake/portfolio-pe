/* Round 31.7 · small, accessible interaction layer over the 31.6.4 design. */
(() => {
  'use strict';
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const body = document.body;
  const locale = () => window.PortfolioI18n?.current || 'en';
  const translate = (english) => window.PortfolioI18n?.translate(english) || english;
  const page = document.documentElement;

  // Light / dark mode is persistent across both pages.
  const themeButtons = $$('[data-theme-toggle]');
  const setTheme = theme => {
    page.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
    themeButtons.forEach(btn => {
      btn.textContent = translate(theme === 'dark' ? 'Light' : 'Dark');
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
    });
  };
  try { setTheme(localStorage.getItem('portfolio-theme') || 'light'); } catch (_) { setTheme('light'); }
  themeButtons.forEach(btn => btn.addEventListener('click', () => setTheme(page.dataset.theme === 'dark' ? 'light' : 'dark')));
  window.addEventListener('portfolio:language', () => setTheme(page.dataset.theme));

  // Contact dock: copy the email address, and show local time in Phoenix.
  const copyButton = $('[data-copy-email]'), dockStatus = $('[data-dock-status]');
  copyButton?.addEventListener('click', async () => {
    const email = copyButton.dataset.copyEmail, hint = $('.dock-hint', copyButton);
    try { await navigator.clipboard.writeText(email); }
    catch (_) { window.location.href = 'mailto:' + email; return; }
    copyButton.classList.add('is-copied');
    hint.textContent = translate('Copied');
    if (dockStatus) dockStatus.textContent = translate('Email copied');
    clearTimeout(copyButton.resetTimer);
    copyButton.resetTimer = setTimeout(() => {
      copyButton.classList.remove('is-copied');
      hint.textContent = translate('Copy');
      if (dockStatus) dockStatus.textContent = '';
    }, 2200);
  });
  const clock = $('[data-phoenix-time]');
  if (clock) {
    const tick = () => {
      const now = new Date();
      clock.textContent = new Intl.DateTimeFormat(locale(), {hour: 'numeric', minute: '2-digit', timeZone: 'America/Phoenix'}).format(now);
      clock.dateTime = now.toISOString();
    };
    tick(); setInterval(tick, 20000);
    window.addEventListener('portfolio:language', tick);
  }

  // Mobile navigation with real expanded state.
  const menu = $('.menu-button');
  const mobileNav = $('#mobileNav');
  if (menu && mobileNav) {
    const mobileWidth = matchMedia('(max-width: 1180px)');
    const setMenu = open => {
      menu.setAttribute('aria-expanded', String(open));
      mobileNav.hidden = !open;
      mobileNav.classList.toggle('is-open', open);
    };
    setMenu(false);
    menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
    $$('a', mobileNav).forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menu.focus();
      }
    });
    mobileWidth.addEventListener('change', () => {
      const hadFocus = mobileNav.contains(document.activeElement);
      setMenu(false);
      if (hadFocus) (mobileWidth.matches ? menu : $('.site-nav a'))?.focus();
    });
  }

  // Reveal is disabled for reduced-motion and if IntersectionObserver is unavailable.
  if (reduced.matches || !('IntersectionObserver' in window)) {
    $$('[data-reveal]').forEach(el => el.classList.add('is-visible'));
  } else {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); reveal.unobserve(entry.target); }
    }), {threshold: .08});
    $$('[data-reveal]').forEach(el => reveal.observe(el));
  }

  // Progressive workflow: highlight the current step as the visitor scrolls.
  // Native <details> remain freely clickable; scrolling does not mutate open state.
  const tabs = $$('.workflow-tab');
  const lines = $$('.workflow-code-lines li');
  let currentStep = 1;
  const setCurrent = n => {
    if (n === currentStep && tabs[n-1]?.classList.contains('is-current')) return;
    currentStep = n;
    tabs.forEach((el,i) => el.classList.toggle('is-current',i === n-1));
    lines.forEach((el,i) => el.classList.toggle('is-current',i === n-1));
  };
  tabs.forEach((tab,i) => tab.addEventListener('toggle',() => {if(tab.open) setCurrent(i+1)}));
  const highlightOnScroll = () => {
    if (!tabs.length || reduced.matches) return;
    const y = window.innerHeight * .51;
    let nearest = 0;
    let distance = Infinity;
    tabs.forEach((tab,i) => {
      const box = tab.getBoundingClientRect();
      const d = Math.abs(box.top + Math.min(box.height,150) / 2 - y);
      if (d < distance) {distance=d;nearest=i;}
    });
    const section=$('.engineering-workflow');
    if(section){const rect=section.getBoundingClientRect(); if(rect.bottom > 0 && rect.top < innerHeight) setCurrent(nearest+1);}
  };
  let scheduled=false;
  window.addEventListener('scroll',() => {
    if(scheduled)return; scheduled=true;
    requestAnimationFrame(()=>{scheduled=false;highlightOnScroll();});
  },{passive:true});
  if(tabs.length) highlightOnScroll();

  // Central modal management preserves focus, Escape and scroll locking.
  let activeDialog=null, focusBefore=null;
  const backgroundState = new Map();
  const openDialog = element => {
    if (!element || activeDialog === element) return;
    if (activeDialog) closeDialog(activeDialog, false);
    focusBefore = document.activeElement;
    element.hidden = false;
    element.inert = false;
    element.classList.add('is-open');
    element.setAttribute('aria-hidden', 'false');
    activeDialog = element;
    body.classList.add('modal-open');
    // Focus a real control, never the non-focusable backdrop.
    element.querySelector('button[data-inquiry-close]')?.focus();
    for (const sibling of body.children) {
      if (sibling === element) continue;
      backgroundState.set(sibling, sibling.inert);
      sibling.inert = true;
    }
  };
  const closeDialog = (element, restore = true) => {
    if (!element) return;
    if (activeDialog === element) {
      for (const [sibling, inert] of backgroundState) sibling.inert = inert;
      backgroundState.clear();
      activeDialog = null;
      body.classList.remove('modal-open');
      if (restore) focusBefore?.focus?.();
    }
    element.classList.remove('is-open');
    element.setAttribute('aria-hidden', 'true');
    element.inert = true;
    element.hidden = true;
  };
  document.addEventListener('keydown',event => {
    if(event.key==='Escape' && activeDialog){closeDialog(activeDialog);return;}
    if(event.key!=='Tab'||!activeDialog)return;
    const controls=$$('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex="0"]',activeDialog).filter(n => n.getClientRects().length);
    if(!controls.length)return;
    const first=controls[0],last=controls.at(-1);
    if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  $$('[data-inquiry-close]').forEach(el=>el.addEventListener('click',()=>closeDialog($('#inquiryModal'))));
  $$('[data-inquiry-open]').forEach(el=>el.addEventListener('click',()=>openDialog($('#inquiryModal'))));

  const form=$('#inquiryForm');
  form?.addEventListener('submit',event=>{
    event.preventDefault();if(!form.reportValidity())return;
    const fields=new FormData(form);
    const text=[
      `${translate('Name')}: ${fields.get('name')||''}`,`${translate('Email')}: ${fields.get('email')||''}`,
      `${translate('Project type')}: ${fields.get('type')||''}`,`${translate('Timeline')}: ${fields.get('timeline')||''}`,
      `${translate('Budget / scope')}: ${fields.get('budget')||''}`,`${translate('Message')}: ${fields.get('message')||''}`
    ].join('\n');
    window.location.href=`mailto:adoblake@gmail.com?subject=${encodeURIComponent('Project inquiry — portfolio')}&body=${encodeURIComponent(text)}`;
  });
})();
