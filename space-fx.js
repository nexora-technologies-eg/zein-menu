/* مطعم زين — Ultra-Fast Space FX: Lightweight starfield, embers, scroll progress */
(function () {
  "use strict";

  var progressEl = document.getElementById("scrollProgress");
  var toTop = document.getElementById("toTop");
  var maxScroll = 1;
  var scrollTicking = false;

  function calcMaxScroll() {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  function updateScrollUI() {
    scrollTicking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    if (progressEl) {
      progressEl.style.transform = "scaleX(" + Math.min(1, y / maxScroll).toFixed(3) + ")";
    }
    if (toTop) {
      toTop.hidden = y < 520;
    }
  }

  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });

  window.addEventListener("resize", calcMaxScroll, { passive: true });
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  // Recalculate once menu content is built/synced
  window.addEventListener("load", calcMaxScroll, { passive: true });
  window.setTimeout(calcMaxScroll, 400);
  updateScrollUI();

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var canvas = document.getElementById("spaceCanvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d", { alpha: true });

  var w = 0, h = 0;
  var stars = [];
  var embers = [];
  var shooters = [];
  var nextShooterAt = 2.6;
  var lastTime = 0;
  var t = 0;

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    // Use 1x backing store: huge GPU savings with identical soft cosmic look
    canvas.width = w;
    canvas.height = h;
    calcMaxScroll();

    var starCount = w < 640 ? 36 : 62;
    stars = [];
    for (var i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.5,
        a: Math.random() * 0.58 + 0.2,
        speed: Math.random() * 1.6 + 0.7,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.55
      });
    }

    var emberCount = w < 640 ? 12 : 20;
    embers = [];
    for (var j = 0; j < emberCount; j++) embers.push(newEmber(true));
  }

  function newEmber(randomY) {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 10,
      r: Math.random() * 2 + 1,
      vy: -(Math.random() * 0.7 + 0.3),
      vx: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.55 + 0.25,
      warm: Math.random() > 0.45
    };
  }

  function spawnShooter() {
    var fromRight = Math.random() > 0.5;
    shooters.push({
      x: fromRight ? w * (0.5 + Math.random() * 0.5) : w * Math.random() * 0.5,
      y: Math.random() * h * 0.35,
      vx: (fromRight ? -1 : 1) * (8 + Math.random() * 4),
      vy: 3.2 + Math.random() * 2,
      len: 75 + Math.random() * 45,
      alpha: 0.85
    });
  }

  // Capped ~30fps: silky smooth background while using almost zero CPU/battery
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || now - lastTime < 32) return;
    lastTime = now;
    t += 0.032;

    ctx.clearRect(0, 0, w, h);

    // Stars (fast filled arcs — zero per-frame gradient allocations!)
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var tw = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
      ctx.globalAlpha = s.a * tw;
      ctx.fillStyle = s.warm ? "#ffd698" : "#ffffff";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, 6.2832);
      ctx.fill();
    }

    // Rising embers (fast double-circle glow instead of expensive radial gradients)
    for (var j = 0; j < embers.length; j++) {
      var e = embers[j];
      e.y += e.vy;
      e.x += e.vx;
      if (e.y < -12 || e.x < -12 || e.x > w + 12) {
        embers[j] = newEmber(false);
        continue;
      }
      var fade = Math.min(1, e.y / (h * 0.25)) * e.alpha;
      ctx.fillStyle = e.warm ? "#ff8424" : "#ffc84a";
      ctx.globalAlpha = fade * 0.28;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r * 2.5, 0, 6.2832);
      ctx.fill();
      ctx.globalAlpha = fade;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, 6.2832);
      ctx.fill();
    }

    // Occasional golden shooting stars
    if (t >= nextShooterAt) {
      spawnShooter();
      nextShooterAt = t + 4.5 + Math.random() * 4;
    }
    if (shooters.length) {
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#ffd99a";
      for (var k = shooters.length - 1; k >= 0; k--) {
        var sh = shooters[k];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.alpha -= 0.036;
        if (sh.alpha <= 0) {
          shooters.splice(k, 1);
          continue;
        }
        ctx.globalAlpha = sh.alpha;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.vx * 6, sh.y - sh.vy * 6);
        ctx.stroke();
      }
    }

    ctx.globalAlpha = 1;
  }

  window.addEventListener("resize", resize, { passive: true });
  resize();
  requestAnimationFrame(frame);
})();
