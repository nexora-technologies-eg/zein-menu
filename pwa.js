/* مطعم زين — زر تثبيت التطبيق على التليفون (PWA)
 * - يدعم التثبيت المباشر على أندرويد / Chrome / Edge (beforeinstallprompt)
 * - يدعم شرح التثبيت خطوة بخطوة على iPhone / iPad (Safari)
 * - يختفي تلقائياً لو المستخدم فاتح المنيو كتطبيق مثبّت بالفعل
 */
(function () {
  'use strict';

  var DISMISS_KEY = 'zein_pwa_dismissed_v1';
  var deferredPrompt = null;
  var installBtn = null;
  var modal = null;

  function isStandalone() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.navigator.standalone === true
    );
  }

  function isIOS() {
    var ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function isDismissed() {
    try {
      return localStorage.getItem(DISMISS_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function injectStyles() {
    if (document.getElementById('zein-pwa-style')) return;
    var css = [
      '.zein-pwa-btn{',
      '  display:inline-flex;align-items:center;gap:7px;',
      '  padding:8px 15px;border-radius:999px;',
      '  border:1.5px solid #fff;background:#fff;color:#c2410c;',
      '  font-family:inherit;font-size:13px;font-weight:800;',
      '  line-height:1;cursor:pointer;white-space:nowrap;',
      '  box-shadow:0 4px 14px rgba(124,45,18,.22);',
      '  transition:transform .15s,opacity .15s;',
      '}',
      '.zein-pwa-btn:active{transform:scale(.96);}',
      '.zein-pwa-btn svg{width:15px;height:15px;flex:0 0 auto;}',
      '.zein-pwa-btn.is-hidden{display:none!important;}',
      '.zein-pwa-modal{',
      '  position:fixed;inset:0;z-index:95;',
      '  display:none;align-items:center;justify-content:center;',
      '  padding:20px;background:rgba(36,26,20,.62);',
      '}',
      '.zein-pwa-modal.show{display:flex;}',
      '.zein-pwa-card{',
      '  width:min(420px,100%);background:#fff;color:#241a14;',
      '  border:2px solid #ea580c;border-radius:24px;',
      '  padding:22px;box-shadow:0 20px 50px rgba(36,26,20,.28);',
      '  text-align:right;',
      '}',
      '.zein-pwa-head{display:flex;align-items:center;gap:12px;margin-bottom:10px;}',
      '.zein-pwa-icon{width:48px;height:48px;border-radius:12px;flex:0 0 auto;background:#ea580c;}',
      '.zein-pwa-card h4{margin:0;font-size:18px;font-weight:900;color:#c2410c;line-height:1.3;}',
      '.zein-pwa-sub{margin:0 0 12px;font-size:13.5px;color:#6e5b4e;font-weight:600;line-height:1.5;}',
      '.zein-pwa-steps{margin:0;padding:0 18px;font-size:13.5px;line-height:1.75;font-weight:600;}',
      '.zein-pwa-steps li{margin-bottom:6px;}',
      '.zein-pwa-note{',
      '  margin:12px 0 0;padding:9px 12px;border-radius:12px;',
      '  background:#fff1e6;color:#9a3412;font-size:12.5px;font-weight:700;line-height:1.5;',
      '}',
      '.zein-pwa-actions{display:flex;gap:8px;margin-top:16px;}',
      '.zein-pwa-btn-primary{',
      '  flex:1;border:0;border-radius:999px;padding:11px 16px;',
      '  background:#ea580c;color:#fff;font-family:inherit;',
      '  font-size:14px;font-weight:800;cursor:pointer;',
      '}',
      '.zein-pwa-btn-ghost{',
      '  border:1.5px solid #f0dfd0;border-radius:999px;',
      '  padding:11px 14px;background:#fff;color:#6e5b4e;',
      '  font-family:inherit;font-size:13px;font-weight:700;cursor:pointer;',
      '}'
    ].join('\n');
    var style = document.createElement('style');
    style.id = 'zein-pwa-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function ensureModal() {
    if (modal) return modal;
    var ios = isIOS();
    var steps = ios
      ? [
          'اضغط على زر المشاركة <strong>Share</strong> أسفل المتصفح (أيقونة المربع اللي طالع منه سهم لفوق).',
          'انزل لتحت واختر <strong>إضافة إلى الشاشة الرئيسية (Add to Home Screen)</strong>.',
          'اضغط <strong>إضافة (Add)</strong> من أعلى الشاشة، وهتلاقي أيقونة مطعم زين على تليفونك.'
        ]
      : [
          'اضغط على قائمة المتصفح (الثلاث نقاط <strong>⋮</strong> في الأعلى أو الأسفل).',
          'اختر <strong>تثبيت التطبيق (Install app)</strong> أو <strong>إضافة إلى الشاشة الرئيسية</strong>.',
          'أكّد التثبيت وهتلاقي أيقونة مطعم زين على تليفونك.'
        ];

    modal = document.createElement('div');
    modal.className = 'zein-pwa-modal';
    modal.innerHTML = [
      '<div class="zein-pwa-card" role="dialog" aria-modal="true">',
      '  <div class="zein-pwa-head">',
      '    <img src="assets/icon-192.png" alt="مطعم زين" class="zein-pwa-icon">',
      '    <h4>ثبّت منيو مطعم زين على تليفونك</h4>',
      '  </div>',
      '  <p class="zein-pwa-sub">افتح المنيو بسرعة من الشاشة الرئيسية كأنه تطبيق كامل.</p>',
      '  <ol class="zein-pwa-steps">' + steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>',
      ios ? '  <p class="zein-pwa-note">على الآيفون، يفضّل فتح الموقع في Safari لو مش لاقي خيار الإضافة.</p>' : '',
      '  <div class="zein-pwa-actions">',
      '    <button type="button" class="zein-pwa-btn-primary">فهمت</button>',
      '    <button type="button" class="zein-pwa-btn-ghost">إخفاء الزر</button>',
      '  </div>',
      '</div>'
    ].join('');

    modal.addEventListener('click', function (e) {
      if (e.target === modal) modal.classList.remove('show');
    });
    modal.querySelector('.zein-pwa-btn-primary').addEventListener('click', function () {
      modal.classList.remove('show');
    });
    modal.querySelector('.zein-pwa-btn-ghost').addEventListener('click', function () {
      try { localStorage.setItem(DISMISS_KEY, '1'); } catch (_) {}
      modal.classList.remove('show');
      if (installBtn) installBtn.classList.add('is-hidden');
    });

    document.body.appendChild(modal);
    return modal;
  }

  function handleInstallClick() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted' && installBtn) {
          installBtn.classList.add('is-hidden');
        }
        deferredPrompt = null;
      });
      return;
    }
    ensureModal().classList.add('show');
  }

  function mountTopButton() {
    if (isStandalone() || isDismissed()) return;
    injectStyles();
    var topBar = document.getElementById('heroTop');
    if (!topBar) return;

    installBtn = document.createElement('button');
    installBtn.type = 'button';
    installBtn.className = 'zein-pwa-btn';
    installBtn.setAttribute('aria-label', 'تثبيت التطبيق');
    installBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 3v12"/>' +
      '<path d="m7 10 5 5 5-5"/>' +
      '<path d="M5 20h14"/>' +
      '</svg>' +
      '<span>تثبيت التطبيق</span>';
    installBtn.addEventListener('click', handleInstallClick);
    topBar.appendChild(installBtn);
  }

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function () {});
    });
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn && !isStandalone() && !isDismissed()) {
      installBtn.classList.remove('is-hidden');
    }
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    if (installBtn) installBtn.classList.add('is-hidden');
    if (modal) modal.classList.remove('show');
  });

  registerSW();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountTopButton);
  } else {
    mountTopButton();
  }
})();
