/* مطعم زين — Space FX v2: Starfield, shooting stars, molten embers,
   scroll parallax, progress laser, 3D card tilt & cinematic intro */
(function () {
  "use strict";

  // Quick cinematic intro splash (always dismisses fast & never blocks)
  var intro = document.getElementById("introSplash");
  if (intro) {
    var dismissIntro = function () {
      intro.classList.add("is-done");
      window.setTimeout(function () {
        if (intro.parentNode) intro.parentNode.removeChild(intro);
      }, 650);
    };
    intro.addEventListener("click", dismissIntro);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dismissIntro();
    } else {
      window.setTimeout(dismissIntro, 950);
    }
  }

  // Scroll energy progress bar + hero parallax + back-to-top button
  var progressEl = document.getElementById("scrollProgress");
  var heroInner = document.querySelector(".hero__inner");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressEl) {
      progressEl.style.transform = "scaleX(" + Math.min(1, y / docH).toFixed(4) + ")";
    }
    if (heroInner && y < 520) {
      heroInner.style.transform = "translate3d(0, " + (y * 0.22).toFixed(1) + "px, 0)";
      heroInner.style.opacity = String(Math.max(0.18, 1 - y / 460));
    }
    if (toTop) {
      toTop.hidden = y < 480;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  onScroll();

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Live cosmic canvas
  var canvas = document.getElementById("spaceCanvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");

  var w = 0, h = 0, dpr = 1;
  var stars = [];
  var embers = [];
  var shooters = [];
  var pointer = { x: -999, y: -999 };
  var nextShooterAt = 2.2;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var starCount = Math.min(120, Math.max(48, Math.floor((w * h) / 11500)));
    stars = [];
    for (var i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.35,
        a: Math.random() * 0.72 + 0.16,
        speed: Math.random() * 0.02 + 0.006,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.56
      });
    }

    var emberCount = Math.min(38, Math.max(18, Math.floor(w / 32)));
    embers = [];
    for (var j = 0; j < emberCount; j++) embers.push(newEmber(true));
  }

  function newEmber(randomY) {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 14,
      r: Math.random() * 2.5 + 0.8,
      vy: -(Math.random() * 0.72 + 0.25),
      vx: (Math.random() - 0.5) * 0.34,
      life: Math.random() * 0.72 + 0.28,
      hue: Math.random() > 0.42 ? "255, 132, 36" : "255, 200, 74"
    };
  }

  function spawnShooter() {
    var fromRight = Math.random() > 0.5;
    shooters.push({
      x: fromRight ? w * (0.45 + Math.random() * 0.55) : w * Math.random() * 0.55,
      y: Math.random() * h * 0.4,
      vx: (fromRight ? -1 : 1) * (5 + Math.random() * 3.5),
      vy: 2.2 + Math.random() * 1.8,
      len: 85 + Math.random() * 55,
      alpha: 0.9
    });
  }

  var t = 0;
  function frame() {
    t += 0.016;
    ctx.clearRect(0, 0, w, h);

    // Subtle cursor glow nebula
    if (pointer.x > 0) {
      var pg = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
      pg.addColorStop(0, "rgba(255, 126, 28, 0.14)");
      pg.addColorStop(0.5, "rgba(255, 84, 0, 0.045)");
      pg.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = pg;
      ctx.fillRect(pointer.x - 260, pointer.y - 260, 520, 520);
    }

    // Twinkling stars
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var tw = 0.52 + 0.48 * Math.sin(t * 2.3 * (s.speed * 100) + s.phase);
      var alpha = s.a * tw;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.warm
        ? "rgba(255, 214, 152, " + alpha.toFixed(3) + ")"
        : "rgba(255, 255, 255, " + alpha.toFixed(3) + ")";
      ctx.fill();
    }

    // Occasional golden shooting stars
    if (t >= nextShooterAt) {
      spawnShooter();
      nextShooterAt = t + 3.2 + Math.random() * 3.8;
    }
    for (var k = shooters.length - 1; k >= 0; k--) {
      var sh = shooters[k];
      sh.x += sh.vx;
      sh.y += sh.vy;
      sh.alpha -= 0.018;
      if (sh.alpha <= 0) {
        shooters.splice(k, 1);
        continue;
      }
      var mag = Math.hypot(sh.vx, sh.vy);
      var tx = sh.x - (sh.vx / mag) * sh.len;
      var ty = sh.y - (sh.vy / mag) * sh.len;
      var grad = ctx.createLinearGradient(sh.x, sh.y, tx, ty);
      grad.addColorStop(0, "rgba(255, 238, 194, " + sh.alpha.toFixed(3) + ")");
      grad.addColorStop(0.35, "rgba(255, 138, 36, " + (sh.alpha * 0.55).toFixed(3) + ")");
      grad.addColorStop(1, "rgba(255, 90, 0, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }

    // Rising molten grill embers
    for (var j = 0; j < embers.length; j++) {
      var e = embers[j];
      e.y += e.vy;
      e.x += e.vx + Math.sin(t * 1.5 + j) * 0.2;
      var fade = Math.max(0, Math.min(1, e.y / (h * 0.22))) * e.life;
      if (e.y < -18 || e.x < -20 || e.x > w + 20) {
        embers[j] = newEmber(false);
        continue;
      }
      var eg = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3.6);
      eg.addColorStop(0, "rgba(" + e.hue + ", " + fade.toFixed(3) + ")");
      eg.addColorStop(0.45, "rgba(" + e.hue + ", " + (fade * 0.35).toFixed(3) + ")");
      eg.addColorStop(1, "rgba(" + e.hue + ", 0)");
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r * 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  // Interactive card spotlight + subtle 3D tilt (desktop pointer only)
  var activeCard = null;
  window.addEventListener("pointermove", function (ev) {
    pointer.x = ev.clientX;
    pointer.y = ev.clientY;
    var card = ev.target && ev.target.closest ? ev.target.closest(".card") : null;
    if (activeCard && activeCard !== card) {
      activeCard.style.removeProperty("--rx");
      activeCard.style.removeProperty("--ry");
      activeCard = null;
    }
    if (card) {
      activeCard = card;
      var rect = card.getBoundingClientRect();
      var px = ev.clientX - rect.left;
      var py = ev.clientY - rect.top;
      card.style.setProperty("--mx", px + "px");
      card.style.setProperty("--my", py + "px");
      if (ev.pointerType === "mouse") {
        var rx = ((py / rect.height) - 0.5) * -5.5;
        var ry = ((px / rect.width) - 0.5) * 5.5;
        card.style.setProperty("--rx", rx.toFixed(2) + "deg");
        card.style.setProperty("--ry", ry.toFixed(2) + "deg");
      }
    }
  }, { passive: true });

  window.addEventListener("resize", resize);
  resize();
  frame();
})();
