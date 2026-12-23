(() => {
  const initContactEnhancements = () => {
    if (window.__osakaContactEnhancements) return;
    window.__osakaContactEnhancements = true;

    const style = document.createElement('style');
    style.textContent = `
      .contact-item.email-contact h3{display:flex;align-items:center;justify-content:center;gap:10px}
      .contact-item.email-contact .email-logo{font-size:30px;line-height:1;display:inline-flex;align-items:center;justify-content:center;transform:translateY(-1px)}
      .tiktok-follow-link{display:flex!important;width:100%;flex-direction:column;align-items:center;justify-content:flex-start;gap:7px;margin:28px 0!important;color:#fff!important;font-size:16px!important;font-weight:800!important;text-align:center}
      .tiktok-follow-link .tiktok-logo{width:68px;height:68px;flex:0 0 auto;margin:0 auto;border-radius:16px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 25px rgba(0,0,0,.28);transition:transform .25s ease,box-shadow .25s ease;overflow:hidden}
      .tiktok-follow-link .tiktok-logo svg{width:43px;height:43px;display:block}
      .tiktok-follow-link .tiktok-handle{display:block;width:100%;text-align:center}
      .social .facebook-follow-link{display:flex!important;width:100%;flex-direction:column;align-items:center;gap:7px;margin:28px 0!important;color:#fff!important;font-size:16px!important;font-weight:800!important;text-align:center;overflow-wrap:anywhere}
      .facebook-follow-link .facebook-logo{width:68px;height:68px;display:flex;align-items:center;justify-content:center;border-radius:16px;background:#fff;color:#1877f2;box-shadow:0 10px 25px rgba(0,0,0,.28)}
      .facebook-follow-link .facebook-logo svg{width:43px;height:43px;display:block}
      @media(max-width:600px){.facebook-follow-link .facebook-logo{width:62px;height:62px}.facebook-follow-link .facebook-logo svg{width:39px;height:39px}}
      .social .instagram-follow-link{display:flex!important;width:100%;flex-direction:column;align-items:center;gap:7px;margin:28px 0!important;color:#fff!important;font-size:16px!important;font-weight:800!important;text-align:center;overflow-wrap:anywhere}
      .instagram-follow-link .instagram-logo{width:68px;height:68px;display:flex;align-items:center;justify-content:center;border-radius:16px;background:#fff;color:#c13584;box-shadow:0 10px 25px rgba(0,0,0,.28)}
      .instagram-follow-link .instagram-logo svg{width:43px;height:43px;display:block}
      @media(max-width:600px){.instagram-follow-link .instagram-logo{width:62px;height:62px}.instagram-follow-link .instagram-logo svg{width:39px;height:39px}}
      .tiktok-follow-link:hover .tiktok-logo{transform:translateY(-3px) scale(1.04);box-shadow:0 14px 30px rgba(0,0,0,.4)}
      @media(max-width:600px){.contact-item.email-contact .email-logo{font-size:26px}.tiktok-follow-link .tiktok-logo{width:62px;height:62px}.tiktok-follow-link .tiktok-logo svg{width:39px;height:39px}}
    `;
    document.head.appendChild(style);

    const emailHeading = Array.from(document.querySelectorAll('.contact-item h3')).find(el => /EMAIL/i.test(el.textContent || ''));
    if(emailHeading){
      const item = emailHeading.closest('.contact-item');
      item.classList.add('email-contact');
      emailHeading.innerHTML = '<span class="email-logo" aria-hidden="true">✉</span><span>EMAIL</span>';
    }

    const social = document.querySelector('.contact .social');
    if(social){
      social.querySelectorAll('a').forEach(a => a.remove());
      const link = document.createElement('a');
      link.className = 'tiktok-follow-link';
      link.href = 'https://www.tiktok.com/@osakawindscreen';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label','Osaka Windscreen on TikTok');
      link.innerHTML = '<span class="tiktok-logo"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#111" d="M16.5 3c.4 1.8 1.4 3.1 3.2 3.8v3.1c-1.5-.1-2.8-.6-4-1.4v6.8c0 4.1-2.7 6.7-6.4 6.7-3.2 0-5.8-2.3-5.8-5.4 0-3.3 2.8-5.6 6.2-5.6.4 0 .8 0 1.2.1v3.1c-.4-.1-.8-.2-1.2-.2-1.5 0-2.8 1-2.8 2.5 0 1.3 1.1 2.4 2.5 2.4 1.8 0 2.8-1.2 2.8-3.4V3h4.3z"/></svg></span><span class="tiktok-handle">@osakawindscreen</span>';
      social.appendChild(link);
      const facebook = document.createElement('a');
      facebook.className = 'facebook-follow-link';
      facebook.href = 'https://www.facebook.com/osakawindcsreen';
      facebook.target = '_blank';
      facebook.rel = 'noopener noreferrer';
      facebook.setAttribute('aria-label', 'Osaka Windscreen on Facebook');
      facebook.innerHTML = '<span class="facebook-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a23 23 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.6v8z"/></svg></span><span>facebook.com/osakawindcsreen</span>';
      social.appendChild(facebook);
      const instagram = document.createElement('a');
      instagram.className = 'instagram-follow-link';
      instagram.href = 'https://www.instagram.com/osaka_windscreen/';
      instagram.target = '_blank';
      instagram.rel = 'noopener noreferrer';
      instagram.setAttribute('aria-label', 'Osaka Windscreen on Instagram');
      instagram.innerHTML = '<span class="instagram-logo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></span><span>@osaka_windscreen</span>';
      social.appendChild(instagram);
    }

    const googleMapsDirect = 'https://goo.gl/maps/SvesNAt1qWMs38aP7';
    const normalize = s => (s || '').replace(/\s+/g,' ').trim().toLowerCase();
    document.querySelectorAll('a').forEach(a => {
      const label = normalize(a.textContent);
      if (label.includes('google map location') || label.includes('google maps location') || label === 'view map' || label.includes('view google map')) {
        a.href = googleMapsDirect;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      if (label.includes('view more google rating') || label.includes('google rating')) {
        a.href = googleMapsDirect;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
    });

    // Insurance screenshot-reference logos need to override the premium wall's
    // generic object-fit: contain rule. The reference asset is a sprite, so
    // each card must reveal only its own crop.
    const insuranceStyle = document.createElement('style');
    insuranceStyle.id = 'insurance-logo-reference-fix';
    insuranceStyle.textContent = `
      .insurance-panel-card .reference-logo{width:218px!important;max-width:none!important;height:100px!important;object-fit:none!important;object-position:center!important;image-rendering:auto!important}
      .insurance-panel-card .insurance-logo-chubb.reference-logo{object-position:center 36px!important}
      .insurance-panel-card .insurance-logo-generali.reference-logo{object-position:center -36px!important}
      .insurance-panel-card .insurance-logo-lonpac.reference-logo{object-position:center -151px!important}
      .insurance-panel-card .insurance-logo-rhb.reference-logo{object-position:center -240px!important}
      .insurance-panel-card .insurance-logo-takaful-ikhlas.reference-logo{object-position:center -320px!important}
      .insurance-panel-card .insurance-logo-takaful-malaysia.reference-logo{object-position:center -438px!important}
      .insurance-panel-card .insurance-logo-aig{object-fit:contain!important}
      @media(max-width:700px){.insurance-panel-card .reference-logo{width:190px!important;height:90px!important}}
      @media(max-width:420px){.insurance-panel-card .reference-logo{width:170px!important;height:82px!important}}
    `;
    document.head.appendChild(insuranceStyle);
  };

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded',initContactEnhancements,{once:true});
  else initContactEnhancements();
})();
