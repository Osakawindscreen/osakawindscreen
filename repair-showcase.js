(() => {
  const repairCard = document.querySelector('#windscreen-repair');
  if (!repairCard || document.querySelector('#repair-results')) return;

  const servicesSection = repairCard.closest('.section');
  if (!servicesSection) return;

  const style = document.createElement('style');
  style.textContent = `
    .repair-showcase{padding:88px 0;background:#111;color:#fff}.repair-showcase .section-intro{max-width:740px}.repair-showcase .section-intro p:not(.eyebrow){color:#c8c8c8}.chip-type-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:38px 0 56px}.chip-type{background:#181818;border:1px solid #363636;padding:26px}.chip-type h3{font-size:20px;margin-top:22px}.chip-type p{color:#bbb;margin:0;font-size:15px}.chip-mark{position:relative;display:block;width:62px;height:62px;border:2px solid var(--yellow);border-radius:50%}.chip-mark:before,.chip-mark:after{content:"";position:absolute;top:50%;left:50%;background:var(--yellow);transform:translate(-50%,-50%)}.bullseye:before{width:25px;height:25px;border:2px solid var(--yellow);border-radius:50%;background:transparent}.bullseye:after{width:7px;height:7px;border-radius:50%}.star:before{width:2px;height:62px;transform:translate(-50%,-50%) rotate(45deg)}.star:after{width:2px;height:62px;transform:translate(-50%,-50%) rotate(-45deg)}.combo:before{width:30px;height:30px;border:2px solid var(--yellow);border-radius:50%;background:transparent}.combo:after{width:2px;height:62px;transform:translate(-50%,-50%) rotate(45deg)}.repair-result{display:grid;grid-template-columns:1.25fr .75fr;background:#0b0b0b;border:1px solid #363636}.repair-image{position:relative;min-height:390px}.repair-visual{display:grid;grid-template-columns:1fr 1fr;height:100%;min-height:390px;background:linear-gradient(145deg,#293237,#68747a 47%,#1d2428);overflow:hidden}.repair-visual img{width:100%;height:100%;min-height:390px;object-fit:cover;object-position:center;display:block}.repair-stage{position:relative;background:linear-gradient(135deg,rgba(230,245,248,.38),rgba(26,38,43,.7)),repeating-linear-gradient(105deg,transparent 0 28px,rgba(255,255,255,.08) 29px 30px);border-right:2px solid #fff6}.repair-stage:before{content:"";position:absolute;inset:28px;border:1px solid rgba(255,255,255,.38);border-radius:50%;transform:skewX(-10deg)}.repair-stage.after-stage{border:0;background:linear-gradient(135deg,rgba(235,250,252,.52),rgba(25,45,51,.58)),repeating-linear-gradient(105deg,transparent 0 28px,rgba(255,255,255,.10) 29px 30px)}.repair-impact{position:absolute;top:53%;left:50%;width:44px;height:44px;border:2px solid #fff;transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 0 8px rgba(255,255,255,.12)}.repair-impact:before,.repair-impact:after{content:"";position:absolute;top:50%;left:50%;width:2px;height:120px;background:#fff;transform:translate(-50%,-50%) rotate(45deg);box-shadow:0 0 9px #fff}.repair-impact:after{transform:translate(-50%,-50%) rotate(-45deg)}.repair-finish{position:absolute;top:53%;left:50%;width:38px;height:38px;border-radius:50%;transform:translate(-50%,-50%);border:2px solid rgba(255,255,255,.64);box-shadow:0 0 30px 8px rgba(255,255,255,.19),inset 0 0 16px rgba(255,255,255,.26)}.repair-label{position:absolute;top:20px;padding:8px 11px;background:rgba(9,9,9,.86);border-left:3px solid var(--red);font-size:12px;font-weight:900;letter-spacing:1.1px}.repair-label span{display:block;color:#d7d7d7;font-size:11px;letter-spacing:0;margin-top:2px}.repair-label.before{left:20px}.repair-label.after{left:calc(50% + 14px);border-left-color:var(--green)}.repair-copy{padding:42px 35px;display:flex;flex-direction:column;justify-content:center}.repair-copy h2{font-size:clamp(30px,3vw,42px);letter-spacing:-1.2px}.repair-copy p:not(.eyebrow){color:#c8c8c8}.repair-copy .repair-note{padding-top:15px;border-top:1px solid #363636;color:#999;font-size:14px}.repair-copy .button{align-self:flex-start;margin-top:12px}@media(max-width:850px){.repair-result{grid-template-columns:1fr}.chip-type-grid{grid-template-columns:repeat(3,1fr)}.repair-image,.repair-visual{min-height:330px}}@media(max-width:520px){.repair-showcase{padding:58px 0}.chip-type-grid{grid-template-columns:1fr}.repair-image,.repair-visual{min-height:250px}.repair-label{top:12px;font-size:10px}.repair-label.before{left:12px}.repair-label.after{left:calc(50% + 8px)}.repair-copy{padding:30px 24px}}
  `;
  document.head.appendChild(style);

  repairCard.insertAdjacentHTML('beforeend', '<a class="text-link" href="#repair-results">See repair results ↓</a>');
  servicesSection.insertAdjacentHTML('afterend', `
    <section class="repair-showcase" id="repair-results" aria-labelledby="repair-results-title">
      <div class="wrap">
        <div class="section-intro">
          <p class="eyebrow">WINDSCREEN REPAIR</p>
          <h2 id="repair-results-title">Small stone chip. Professional assessment.</h2>
          <p>Act early when you spot a chip. Our team checks its size, depth and location before recommending repair or replacement.</p>
        </div>
        <div class="chip-type-grid">
          <article class="chip-type"><span class="chip-mark bullseye" aria-hidden="true"></span><h3>Bullseye chip</h3><p>A rounded impact point. It may be repairable when it is small and away from the edge.</p></article>
          <article class="chip-type"><span class="chip-mark star" aria-hidden="true"></span><h3>Star break</h3><p>Fine lines radiate from the impact. Prompt assessment helps prevent further spreading.</p></article>
          <article class="chip-type"><span class="chip-mark combo" aria-hidden="true"></span><h3>Combination break</h3><p>A chip with more than one pattern. Our team will assess whether a safe repair is suitable.</p></article>
        </div>
        <div class="repair-result">
          <div class="repair-image"><div class="repair-visual"><img src="repair-before-t2.jpg" alt="Stone chip before repair"><img src="repair-after-t2.jpg" alt="Same windscreen after repair"></div><div class="repair-label before">BEFORE<span>Stone chip</span></div><div class="repair-label after">AFTER<span>Professional repair</span></div></div>
          <div class="repair-copy"><p class="eyebrow">THE RESULT</p><h2>Clearer appearance. Careful workmanship.</h2><p>For suitable damage, a professional resin repair can improve the appearance of a stone chip and help stabilise the damaged area.</p><p class="repair-note">Photos show an actual Osaka Windscreen repair. Every windscreen is assessed individually. Repair results and suitability vary depending on the chip type, size, depth and location.</p><a class="button primary" href="https://wa.me/60103209929?text=Hi%2C+I%27d+like+to+check+if+my+windscreen+chip+can+be+repaired.">Check My Windscreen Repair</a></div>
        </div>
        <div class="repair-result" style="margin-top:20px">
          <div class="repair-image"><div class="repair-visual"><img src="repair-before-j7.jpg" alt="Stone chip and cracks before repair" loading="lazy"><img src="repair-after-j7.jpg" alt="Windscreen after repair of the stone chip" loading="lazy"></div><div class="repair-label before">BEFORE<span>Stone chip</span></div><div class="repair-label after">AFTER<span>Professional repair</span></div></div>
          <div class="repair-copy"><p class="eyebrow">ANOTHER REPAIR</p><h2>Another example of our work.</h2><p>These photographs show a real windscreen before and after repair by Osaka Windscreen.</p><p class="repair-note">Each chip is assessed individually; repair suitability and appearance vary.</p><a class="button primary" href="https://wa.me/60103209929?text=Hi%2C+I%27d+like+to+check+if+my+windscreen+chip+can+be+repaired.">Ask About Your Windscreen</a></div>
        </div>
      </div>
    </section>
  `);
})();
