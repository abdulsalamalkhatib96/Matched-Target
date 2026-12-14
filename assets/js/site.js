/* Progressive enhancement; no external dependencies or network requests. */
(() => {
  'use strict';
  const root = document.documentElement, ar = root.lang === 'ar';
  const mobile = document.querySelector('#mobile-nav');
  const toggle = document.querySelector('#menu-toggle');
  const dropdown = document.querySelector('#company-menu');
  const trigger = document.querySelector('#company-trigger');
  const setMobile = (open, restore = false) => {
    if (!mobile || !toggle) return;
    mobile.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? (ar ? 'إغلاق القائمة' : 'Close menu') : (ar ? 'فتح القائمة' : 'Open menu'));
    document.body.classList.toggle('menu-open', open);
    toggle.querySelector('.menu-icon').hidden = open;
    toggle.querySelector('.close-icon').hidden = !open;
    if (restore) toggle.focus();
  };
  const setDrop = (open, restore = false) => {
    if (!dropdown || !trigger) return;
    dropdown.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    if (restore) trigger.focus();
  };
  toggle?.addEventListener('click', () => setMobile(mobile.hidden));
  trigger?.addEventListener('click', () => setDrop(dropdown.hidden));
  document.addEventListener('click', e => {
    if (dropdown && !dropdown.hidden && !e.target.closest('.nav-group')) setDrop(false);
    if (mobile && !mobile.hidden && !e.target.closest('.site-header')) setMobile(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (mobile && !mobile.hidden) setMobile(false, true);
      if (dropdown && !dropdown.hidden) setDrop(false, true);
    }
  });
  mobile?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMobile(false)));
  const mq = window.matchMedia('(min-width: 961px)');
  mq.addEventListener?.('change', e => { if (e.matches) setMobile(false); else setDrop(false); });
  document.querySelectorAll('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
  const topBtn = document.querySelector('#back-top');
  const onScroll = () => { if (topBtn) topBtn.hidden = window.scrollY < 650; };
  window.addEventListener('scroll', onScroll, {passive: true}); onScroll();
  topBtn?.addEventListener('click', () => window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
  const intent = new URLSearchParams(location.search).get('interest');
  const interest = document.querySelector('select[name="interest"]');
  if (interest && intent && [...interest.options].some(o => o.value === intent)) interest.value = intent;
  document.querySelectorAll('form[data-draft-form]').forEach(form => {
    const status = form.querySelector('.form-status'), output = status?.querySelector('textarea'), mail = status?.querySelector('[data-open-mail]'), copy = status?.querySelector('[data-copy]'), message = status?.querySelector('.copy-status');
    const site = form.querySelector('input[name="website"]'), type = form.querySelector('select[name="publisher_type"]');
    const updateSite = () => {
      if (!site || !type) return;
      site.required = type.value === 'website';
      const label = form.querySelector('[data-site-required]');
      if (label) label.hidden = !site.required;
    };
    type?.addEventListener('change', updateSite); updateSite();
    const clearDraft = () => { if (status && !status.hidden) { status.hidden = true; if (message) message.textContent = ''; } };
    form.addEventListener('input', clearDraft); form.addEventListener('change', clearDraft);
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const lines = [];
      for (const control of form.elements) {
        if (!control.name || control.type === 'checkbox' || !control.value.trim()) continue;
        const label = control.dataset.label || control.name;
        const val = control.tagName === 'SELECT' ? control.selectedOptions[0].textContent : control.value.trim();
        lines.push(`${label}: ${val}`);
      }
      const subject = form.dataset.subject || 'Matched Target inquiry';
      const body = lines.join('\n\n');
      if (output) output.value = body;
      if (mail) mail.href = 'mailto:info@matched.se?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      if (message) message.textContent = '';
      if (status) { status.hidden = false; status.focus(); status.scrollIntoView({block:'nearest', behavior:'auto'}); }
    });
    form.querySelector('button[type=submit]').disabled = false;
    copy?.addEventListener('click', async () => {
      if (!output) return;
      let ok = false;
      try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(output.value); ok = true; } } catch {}
      if (!ok) { output.focus(); output.select(); try { ok = document.execCommand('copy'); } catch {} }
      if (message) message.textContent = ok ? (ar?'تم نسخ المسودة.':'Draft copied.') : (ar?'حدد النص وانسخه يدوياً.':'Select the text and copy it manually.');
    });
  });
})();
