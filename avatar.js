/* ==========================================================================
   ASHRAF "ELFROUN" — 36-SPRITE 3D PIXAR PHYTOCHEMISTRY COMPANION ENGINE
   مخصص بالكامل لمادة Phytochemistry (PPC 303) - كلية الصيدلة جامعة العلمين
   ========================================================================== */
(function () {
  "use strict";

  var stage = document.getElementById("ashrafAvatar");
  if (!stage) return;

  function $(id) { return document.getElementById(id); }

  var hit = $("avHit"),
      bodyEl = $("avBody"),
      shadowEl = $("avShadow"),
      bubble = $("avBubble"),
      dock = $("avDock"),
      dockBtn = $("avDockBtn"),
      closeBtn = $("avCloseBtn"),
      miniBtn = $("avMiniBtn"),
      controls = $("avControls"),
      portal = $("avPortal"),
      aura = $("avAura"),
      orbit = $("avOrbit"),
      zzz = $("avZzz"),
      flashEl = $("avFlash"),
      ideaEl = $("avIdea"),
      holo = $("avHolo"),
      holoCode = $("avHoloCode"),
      laptopFly = $("avLaptopFly"),
      particles = $("avParticles");

  /* ---------- تحميل جميع الـ 36 Sprite من assets/avatar/ ---------- */
  var POSE_LIST = [
    "idle", "idle_blink", "idle_talk",
    "walkR_0", "walkR_1", "walkR_2", "walkR_3",
    "walkL_0", "walkL_1", "walkL_2", "walkL_3",
    "dance", "king", "super", "genius", "type1", "type2",
    "angry", "cry", "sleepy", "coffee", "skate", "wink", "jump",
    "guitar", "pizza", "selfie", "thinking", "sit_edge",
    "soccer", "rocket", "trophy", "peek", "ninja", "salute", "breakdance"
  ];

  var sprites = {};
  if (bodyEl) {
    POSE_LIST.forEach(function (pose) {
      var img = document.createElement("img");
      img.alt = "";
      img.className = "av-sprite" + (pose === "idle" ? " active" : "");
      img.setAttribute("data-pose", pose);
      img.decoding = "async";
      img.src = "assets/avatar/" + pose + ".webp";
      bodyEl.appendChild(img);
      sprites[pose] = img;
    });
  }

  var curSprite = "idle";
  function showSprite(name) {
    if (!sprites[name] || curSprite === name) return;
    if (sprites[curSprite]) sprites[curSprite].classList.remove("active");
    sprites[name].classList.add("active");
    curSprite = name;
  }

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  /* ---------- Leak-Free Timer Pool & Helpers ---------- */
  var timers = [];
  function later(fn, ms) {
    var id = setTimeout(function () {
      var ix = timers.indexOf(id);
      if (ix > -1) timers.splice(ix, 1);
      fn();
    }, ms);
    timers.push(id);
    return id;
  }
  function clearTimers() {
    for (var j = 0; j < timers.length; j++) clearTimeout(timers[j]);
    timers = [];
  }
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function isMobileView() { return window.innerWidth <= 768; }
  function stageW() { return stage.offsetWidth || (isMobileView() ? 86 : 114); }
  function stageH() { return stage.offsetHeight || (isMobileView() ? 124 : 165); }
  function bottomClearance() { return isMobileView() ? 64 : 8; }
  function groundY() { return Math.max(40, window.innerHeight - stageH() - bottomClearance()); }
  function clampX(v) { return clamp(v, 8, Math.max(8, window.innerWidth - stageW() - 8)); }

  /* ---------- كلام أشرف المتخصص في مادة Phytochemistry (PPC 303) ---------- */
  var phytoTips = [
    "Caffeine هو 1,3,7-Trimethylxanthine: يتسامى ولا يترسب مع Mayer's!",
    "اوعى تتلخبط: Geraniol (+) مع CaCl2 بس Nerol وCitronellol سلبيين!",
    "سؤال مضمون: Auranofin فموي (Oral)، أما Aurothioglucose فحقن عضلي (I.M.)!",
    "خد بالك في اللجنة: Comminution بتتعمل قبل التقطير مش بعده!",
    "الكافور الطبيعي d ويعطي Indigo blue مع Vanillin/HCl… الصناعي أصفر فقط!",
    "فخ مشهور: Noscapine مش مخدر وبيذوب في القلوي الساخن بس عشان حلقة اللاكتون!",
    "الـ 3 Diester alkaloids اللي أكدت عليهم الدكتورة: Cocaine وReserpine وYohimbine!",
    "مسار Shikimic: Anethole وSafrole وEugenol… والتربينات كلها Mevalonic!",
    "انتبه: الإمساك عرض جانبي لـ Sucralfate، لكن Spastic constipation داعي استعمال لـ Buscopan!",
    "Ascaridole بيتقاس باليودوميتري عند -3°C عشان التفاعل عنيف ومتفجر!",
    "تفرقة Vinca: Vinblastine (CH3) وردي لهودجكن… Vincristine (CHO) برتقالي للوكيميا الأطفال!",
    "القلويد الصلب الوحيد الطيار بالبخار: Ephedrine free base… والتربين الصلب الوحيد: Camphene!",
    "أكسدة الجلوكوز عند C1 تعطي Gluconic… وعند C6 تعطي Glucuronic!",
    "اختبار Meconic acid للأفيون: أحمر مع FeCl3 ولا يختفي مع 0.25 ml dil. HCl!",
    "في الـ Enfleurage: الياسمين دهن بارد (Pomade 36)، والورد دهن ساخن!",
    "أثقل من الماء: Anise وCinnamon وClove… أخف من الماء: Lemon وOrange وTurpentine!",
    "القلويدات اليمينية (+) طبياً: Pilocarpine وd-Tubocurarine!",
    "اضغط على أي صورة Structure عشان تكبرها وتشوف الروابط بوضوح!"
  ];

  var correctCheers = [
    "برافو يا دكتور! إجابة مظبوطة 100% — كمل على المستوى ده!",
    "عاش! لو السؤال ده نزل في الفاينال هتحله في ثانية!",
    "ممتاز! واضح إنك فاهم الفايتو صح!",
    "إجابة نموذجية! ده شغل تقفيل PPC 303!",
    "تسلم إيدك! ثبت المعلومة دي وادخل على اللي بعده!"
  ];

  var wrongNudges = [
    "ولا يهمك! اقرأ التفسير تحت — الغلط هنا مكسب عشان متغلطش في اللجنة!",
    "قربت جداً! ركّز في التفسير وثبّت الفخ ده في دماغك.",
    "حصل خير يا بطل، الفخاخ دي بتتكرر في الامتحانات… المهم عرفتها دلوقتي!",
    "اقرأ التفسير كويس وارجع جرّب تاني… هتثبت معاك للأبد!"
  ];

  var tipIx = 0, bubbleTimer = null, speakUntil = 0;

  function say(text, ms) {
    if (!bubble) return;
    bubble.textContent = text;
    bubble.classList.add("show");
    var cx = x + stageW() / 2;
    bubble.classList.toggle("edge-l", cx < 130);
    bubble.classList.toggle("edge-r", cx > window.innerWidth - 130);
    clearTimeout(bubbleTimer);
    var dur = ms || 4400;
    speakUntil = performance.now() + Math.min(dur - 300, Math.max(900, text.length * 48));
    bubbleTimer = setTimeout(function () { bubble.classList.remove("show"); }, dur);
  }

  /* ---------- Particle Burst & Trail FX (رموز كيميائية نظيفة بدون إيموجي) ---------- */
  function burst(items, count, spread) {
    if (reduced || !particles) return;
    spread = spread || 82;
    for (var j = 0; j < (count || 8); j++) {
      (function () {
        var el = document.createElement("span");
        el.textContent = items[Math.floor(Math.random() * items.length)];
        particles.appendChild(el);
        var ang = Math.random() * Math.PI * 2;
        var dist = spread * (0.45 + Math.random() * 0.72);
        var dx = Math.cos(ang) * dist;
        var dy = Math.sin(ang) * dist - 36;
        if (el.animate) {
          var a = el.animate([
            { transform: "translate(-50%,-50%) scale(.6)", opacity: 1 },
            { transform: "translate(calc(-50% + " + dx + "px),calc(-50% + " + dy + "px)) scale(1.1) rotate(" + (Math.random() * 110 - 55) + "deg)", opacity: 0 }
          ], { duration: 760 + Math.random() * 340, easing: "cubic-bezier(.16,.84,.44,1)" });
          a.onfinish = function () { if (el.parentNode) el.parentNode.removeChild(el); };
        } else {
          setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 850);
        }
      })();
    }
  }

  function spawnTrail(glyph, color, dir, yPct) {
    if (reduced || !particles) return;
    var el = document.createElement("span");
    el.textContent = glyph;
    el.style.top = (yPct || 90) + "%";
    if (color) el.style.color = color;
    el.style.fontSize = glyph === "•" ? "11px" : "12px";
    particles.appendChild(el);
    if (el.animate) {
      var a = el.animate([
        { transform: "translate(-50%,0) scale(.9)", opacity: 0.85 },
        { transform: "translate(calc(-50% + " + (-dir * 20) + "px),-12px) scale(1.5)", opacity: 0 }
      ], { duration: 400, easing: "ease-out" });
      a.onfinish = function () { if (el.parentNode) el.parentNode.removeChild(el); };
    } else {
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 420);
    }
  }

  /* ---------- Motion & World Physics State ---------- */
  var x = clampX(16);
  var targetX = x, vx = 0, face = 1;
  var jumpY = 0, vy = 0, jumping = false, flipAir = false, flipAngle = 0;
  var hoverY = 0, hoverTarget = 0, landSquash = 0, crouchUntil = 0;
  var tilt = 0, tiltTarget = 0;
  var stepDist = 0, walkFrame = 0, lastStepIdx = -1, lastTrailT = 0;

  var perchedCard = null, perchOffsetX = 0, perchY = 0;
  var peekSide = -1;

  var mode = "greet", modeUntil = 0, modeStart = performance.now();
  var pendingMode = null, pendingDur = 0;
  var autoMixEnabled = true;
  var lastInteract = Date.now(), lastScrollY = window.scrollY || 0, fastScrollCount = 0;
  var hits = 0, hitReset = null;
  var cursor = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, seen: false, lastMove: 0 };

  var tpPhase = 0, tpT0 = 0, tpScale = 1, tpRot = 0, tpAlpha = 1;
  var lap = { active: false, x: 0, y: 0, vx: 0, vy: 0, rot: 0, caught: false };
  var dragging = false, dragStartX = 0, dragStartY = 0, dragMoved = false;
  var dragOffX = 0, dragOffY = 0, dragVx = 0, dragVy = 0, prevDragX = 0, prevDragY = 0;
  var freeFall = false;

  /* ---------- شاشة الهولوجرام الكيميائية (بدل أكواد البرمجة!) ---------- */
  var holoTimer = null;
  function startHoloTyping() {
    if (!holoCode) return;
    var lines = [
      "PPC 303 Lab Notes:",
      "Mevalonic -> C5H8",
      "Shikimic  -> C6-C3",
      "Van Urk: Ergot=Blue"
    ];
    var li = 0, ci = 0, out = "";
    clearInterval(holoTimer);
    holoTimer = setInterval(function () {
      if (mode !== "genius") { clearInterval(holoTimer); return; }
      if (li >= lines.length) { li = 0; ci = 0; out = ""; }
      out += lines[li].charAt(ci++);
      if (ci > lines[li].length) { out += "\n"; li++; ci = 0; }
      holoCode.textContent = out;
    }, 62);
  }

  /* ---------- البحث عن بطاقة مذاكرة مناسبة للجلوس عليها ---------- */
  function findVisibleCard() {
    var cards = document.querySelectorAll(".lecture-card, .struct-card, .q-card, .lab-card, .comp-card");
    var candidates = [];
    for (var k = 0; k < cards.length; k++) {
      var r = cards[k].getBoundingClientRect();
      if (r.width >= 200 && r.top > 130 && r.top < window.innerHeight - 150 && r.left >= 0 && r.right <= window.innerWidth) {
        candidates.push(cards[k]);
      }
    }
    if (!candidates.length) return null;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function hopOffCard() {
    if (!perchedCard) return;
    perchedCard = null;
    var dropH = Math.max(10, groundY() - perchY);
    jumpY = dropH;
    vy = 240;
    jumping = true;
    showSprite("jump");
  }

  function jump(power, doFlip) {
    if (jumping || dragging || reduced) return;
    perchedCard = null;
    crouchUntil = performance.now() + 115;
    later(function () {
      if (dragging) return;
      jumping = true;
      vy = power || 500;
      jumpY = Math.max(jumpY, 1);
      flipAir = !!doFlip;
      flipAngle = 0;
      showSprite("jump");
    }, 115);
  }

  function startLaptopToss() {
    if (lap.active || reduced) return;
    lap.active = true; lap.caught = false;
    lap.x = stageW() * 0.62; lap.y = stageH() * 0.44;
    lap.vx = (Math.random() < 0.5 ? -1 : 1) * 38;
    lap.vy = -520; lap.rot = 0;
    if (laptopFly) laptopFly.style.opacity = "1";
    showSprite("jump");
  }

  function updateLaptop(dt) {
    if (!lap.active || !laptopFly) return;
    lap.vy += 1380 * dt;
    lap.x += lap.vx * dt; lap.y += lap.vy * dt; lap.rot += 340 * dt;
    tiltTarget = clamp((lap.x - stageW() / 2) / 9, -8, 8);
    laptopFly.style.transform = "translate(" + (lap.x - 16).toFixed(1) + "px," + (lap.y - 12).toFixed(1) + "px) rotate(" + lap.rot.toFixed(1) + "deg)";
    if (lap.vy > 110 && lap.y > stageH() * 0.34 && !lap.caught) {
      lap.caught = true; jump(390, false);
    }
    if (lap.y >= stageH() * 0.48 && lap.vy > 0) {
      lap.active = false; laptopFly.style.opacity = "0"; tiltTarget = 0;
      showSprite("wink");
      say("مسكت القارورة قبل ما تقع! شغّالين بحرص زي المعمل!", 3600);
      burst(["H2O", "OH", "+", "*"], 10, 75);
      later(function () { if (mode === "laptop") scheduleNextMix(2500); }, 1800);
    }
  }

  function setFX(m) {
    if (orbit) orbit.classList.toggle("on", m === "genius");
    if (holo) {
      holo.classList.toggle("show", m === "genius");
      var cx = x + stageW() / 2;
      holo.classList.toggle("edge-l", cx < 130);
      holo.classList.toggle("edge-r", cx > window.innerWidth - 130);
    }
    if (zzz) zzz.classList.toggle("on", m === "sleepy");
    if (aura) aura.classList.toggle("on", m === "super" || m === "king");
    if (ideaEl) ideaEl.classList.toggle("on", m === "thinking");
    if (portal && m !== "teleport") portal.classList.remove("on");
  }

  /* ==========================================================================
     MASTER 24-MODE DIRECTOR (متخصص 100% في مادة Phytochemistry)
     ========================================================================== */
  function enterMode(m, dur, customMsg) {
    clearTimers();
    clearInterval(holoTimer);
    pendingMode = null;
    if (perchedCard && m !== "sit_card") hopOffCard();
    tpPhase = 0; tpScale = 1; tpRot = 0; tpAlpha = 1;
    if (lap.active && m !== "laptop") {
      lap.active = false;
      if (laptopFly) laptopFly.style.opacity = "0";
    }

    mode = m;
    modeStart = performance.now();
    modeUntil = Date.now() + (dur || 6800);
    hoverTarget = (m === "super") ? 64 : (m === "rocket") ? 110 : (m === "zerog") ? 100 : 0;
    tiltTarget = 0;
    setFX(m);

    if (m === "greet") {
      showSprite("idle");
      say(customMsg || "أهلاً يا دكتور! أنا أشرف… يلا نقفل الـ Phytochemistry (PPC 303) سوا!", 3800);
      burst(["C5H8", "OH", "+", "*"], 8, 70);
      later(function () {
        if (mode === "greet") {
          showSprite("salute");
          say("معانا الـ 6 وحدات + 45 Structure + مختبر الألوان والمسارات… ابدأ بأي قسم!", 3800);
        }
      }, 2400);
    } else if (m === "sit_card") {
      var card = findVisibleCard();
      if (!card || reduced) { enterMode("coffee", 6000); return; }
      perchedCard = card;
      var cr = card.getBoundingClientRect();
      perchOffsetX = clamp(cr.width * (0.2 + Math.random() * 0.55) - stageW() / 2, 8, Math.max(8, cr.width - stageW() - 8));
      perchY = cr.top - stageH() + 42;
      x = clampX(cr.left + perchOffsetX);
      targetX = x; vx = 0;
      showSprite("sit_edge");
      landSquash = 0.8;
      burst(["*", "+"], 8, 65);
      say(customMsg || "الكارت ده مهم في الفاينال… هقعد أراجعه معاك من هنا!", 4600);
    } else if (m === "edge_peek") {
      peekSide = Math.random() < 0.5 ? -1 : 1;
      showSprite("peek");
      say(customMsg || "بتراجع إيه؟ افتكر: Meconic acid أحمر مع FeCl3 ولا يختفي بـ HCl!", 4600);
    } else if (m === "guitar") {
      showSprite("guitar");
      say(customMsg || "فاصل موسيقي سريع بعد حفظ الـ Alkaloids عشان نرجع بتركيز عالي!", 4600);
      burst(["*", "+", "~"], 10, 85);
    } else if (m === "pizza") {
      showSprite("pizza");
      say(customMsg || "استراحة بيتزا… بس متنساش إن Auranofin فموي وAurothioglucose عضلي!", 4600);
    } else if (m === "selfie") {
      showSprite("selfie");
      say(customMsg || "سيلفي المذاكرة قبل التقفيل في لجنة الـ Phytochemistry!", 4200);
      later(function () {
        if (mode === "selfie" && flashEl) {
          flashEl.classList.remove("pop");
          void flashEl.offsetWidth;
          flashEl.classList.add("pop");
          burst(["*", "+"], 10, 82);
        }
      }, 950);
    } else if (m === "thinking") {
      showSprite("thinking");
      say(customMsg || "هممم… Geraniol بيدي راسب مع CaCl2، إنما Nerol وCitronellol لأ!", 4800);
    } else if (m === "soccer") {
      showSprite("soccer");
      say(customMsg || "مهارة في الملعب وفي التفريق بين Diosmin (C2=C3) وHesperidin (C2-C3)!", 4600);
    } else if (m === "trophy") {
      showSprite("trophy");
      say(customMsg || "كأس التقفيل في Phytochemistry (PPC 303) مستنيك يا دكتور!", 4600);
      burst(["A+", "*", "+"], 12, 95);
    } else if (m === "rocket") {
      showSprite("rocket");
      say(customMsg || "شغّلت الـ Steam Distillation! زيت التربنتين غلى عند 95.6°C بدل 160°C!", 4800);
      burst(["H2O", "*", "+"], 10, 88);
      targetX = x > window.innerWidth / 2 ? clampX(24) : clampX(window.innerWidth - stageW() - 24);
    } else if (m === "ninja") {
      showSprite("ninja");
      say(customMsg || "وضع النينجا: مفيش فخ T/F هيفلت مننا… حتى فخ Ascaridole عند -3°C!", 4600);
      targetX = x > window.innerWidth / 2 ? clampX(24) : clampX(window.innerWidth - stageW() - 24);
    } else if (m === "salute") {
      showSprite("salute");
      say(customMsg || "تحية لكل دكتور صيدلي بيذاكر بضمير قبل الفاينال!", 4200);
    } else if (m === "breakdance") {
      showSprite("dance");
      say(customMsg || "احتفالية حفظ الـ 45 Structure بالكامل!", 4600);
      later(function () {
        if (mode === "breakdance") {
          showSprite("breakdance");
          burst(["A+", "*", "+"], 12, 90);
        }
      }, 650);
      later(function () {
        if (mode === "breakdance") { jump(430, false); showSprite("trophy"); }
      }, 3900);
    } else if (m === "wink") {
      showSprite("wink");
      say(customMsg || phytoTips[tipIx++ % phytoTips.length], 4800);
    } else if (m === "coffee") {
      showSprite("coffee");
      say(customMsg || "فنجان قهوة = Caffeine (1,3,7-trimethylxanthine): Murexide بنفسجي ولا يترسب بـ Mayer's!", 5000);
    } else if (m === "genius") {
      showSprite("type1");
      say(customMsg || "براجعلك مسارات Shikimic وMevalonic وكواشف الألوان في المعمل!", 4800);
      burst(["C5H8", "OH", "NH2", "pKa"], 10, 82);
      startHoloTyping();
    } else if (m === "skate") {
      showSprite("skate");
      say(customMsg || "سكيت سريع على الـ 6 وحدات… الزيوت الطيارة والقلويدات في الجيب!", 4400);
      targetX = x > window.innerWidth / 2 ? clampX(22) : clampX(window.innerWidth - stageW() - 22);
    } else if (m === "dance") {
      showSprite("dance");
      say(customMsg || "الامتحان هيكون سهل جداً بإذن الله بعد المراجعة دي!", 4400);
      burst(["A+", "*", "+"], 12, 92);
      later(function () { if (mode === "dance") jump(440, false); }, 550);
    } else if (m === "backflip") {
      showSprite("jump");
      say(customMsg || "شقلبة كيميائية! فاكر Ephedrine (1R,2S) وPseudoephedrine (1S,2S)؟", 3800);
      jump(600, true);
      later(function () { if (mode === "backflip") { showSprite("dance"); } }, 1350);
    } else if (m === "king") {
      showSprite("king");
      say(customMsg || "ملك الفايتو وصل! 45 Structure و184 سؤال تحت السيطرة!", 4600);
      burst(["A+", "*", "+"], 12, 95);
    } else if (m === "super") {
      showSprite("super");
      say(customMsg || "وضع سوبر أشرف! جاهزين نفرم أسئلة Midterm 2 والفاينال!", 4600);
      targetX = x > window.innerWidth / 2 ? clampX(30) : clampX(window.innerWidth - stageW() - 30);
    } else if (m === "zerog") {
      showSprite("jump");
      say(customMsg || "تطاير زي الزيوت الطيارة… بس Camphene هو التربين الصلب الوحيد!", 4800);
    } else if (m === "laptop") {
      say(customMsg || "امسك قارورة Cassia flask قبل ما تقع!", 3200);
      startLaptopToss();
    } else if (m === "teleport") {
      if (reduced) { x = clampX(Math.random() * (window.innerWidth - stageW())); enterMode("normal", 5000); return; }
      showSprite("jump");
      say(customMsg || "انتقال فوري بين الزيوت الطيارة والقلويدات!", 3600);
      if (portal) portal.classList.add("on");
      tpPhase = 1; tpT0 = performance.now();
    } else if (m === "sleepy") {
      showSprite("sleepy");
      say(customMsg || "نمت شوية من كتر الـ Color Tests… Marquis برتقالي للمسكالين… Zzz", 5200);
    } else if (m === "angry") {
      showSprite("angry");
      say(customMsg || "يا عم سيبني أراجع مخطط فصل Hyoscine وAtropine!", 4200);
    } else if (m === "cry") {
      showSprite("cry");
      say(customMsg || "لو نسيت الفرق بين Vinblastine وVincristine هعيّط بجد!", 5000);
      later(function () {
        if (mode === "cry") {
          hits = 0; enterMode("salute", 4000, "خلاص سامحتك يا دكتور… يلا نكمل مذاكرة!");
        }
      }, 5200);
    } else if (m === "walk_tour") {
      var dest = x > window.innerWidth / 2
        ? clampX(20 + Math.random() * Math.max(40, window.innerWidth * 0.25))
        : clampX(window.innerWidth - stageW() - 20 - Math.random() * Math.max(40, window.innerWidth * 0.25));
      targetX = dest;
      if (Math.random() < 0.65) say(customMsg || phytoTips[tipIx++ % phytoTips.length], 4200);
    } else {
      showSprite("idle");
    }
  }

  /* ==========================================================================
     SMART AUTO-MIX DIRECTOR (أهدأ قليلاً حتى لا يشتت الطالب أثناء المذاكرة)
     ========================================================================== */
  var mixPool = [
    "wink", "thinking", "coffee", "genius", "sit_card", "walk_tour",
    "rocket", "ninja", "trophy", "edge_peek", "salute", "king",
    "super", "skate", "pizza", "selfie", "guitar", "soccer",
    "dance", "backflip", "breakdance", "laptop", "teleport", "zerog"
  ];
  var mixBag = [];
  var mixTimer = null;

  function pullNextMix() {
    if (!mixBag.length) {
      mixBag = mixPool.slice();
      for (var k = mixBag.length - 1; k > 0; k--) {
        var r = Math.floor(Math.random() * (k + 1));
        var tmp = mixBag[k]; mixBag[k] = mixBag[r]; mixBag[r] = tmp;
      }
    }
    return mixBag.pop();
  }

  function walkThenPerform(nextAct, dur) {
    if (perchedCard) hopOffCard();
    if (["teleport", "skate", "super", "rocket", "ninja", "edge_peek", "sit_card", "walk_tour"].indexOf(nextAct) > -1) {
      enterMode(nextAct, dur);
      return;
    }
    var minX = 14;
    var maxX = isMobileView() ? Math.min(window.innerWidth - stageW() - 14, 140) : (window.innerWidth - stageW() - 20);
    var dest = clampX(minX + Math.random() * Math.max(20, maxX - minX));
    mode = "normal";
    setFX("normal");
    hoverTarget = 0;
    targetX = dest;
    pendingMode = nextAct;
    pendingDur = dur || 6000;
    modeUntil = Date.now() + 9500;
  }

  function scheduleNextMix(delayMs) {
    clearTimeout(mixTimer);
    if (reduced || !autoMixEnabled) return;
    mixTimer = setTimeout(function () {
      if (!autoMixEnabled || dragging || stage.style.display === "none") {
        scheduleNextMix(7000);
        return;
      }
      if (Date.now() - lastInteract > 90000 && mode !== "sleepy") {
        enterMode("sleepy", 16000);
        scheduleNextMix(17000);
        return;
      }
      if (["angry", "cry", "teleport", "laptop"].indexOf(mode) > -1) {
        scheduleNextMix(6000);
        return;
      }
      var nextAct = pullNextMix();
      var dur = (nextAct === "genius" || nextAct === "sit_card" || nextAct === "coffee") ? 6500 : 5400;
      walkThenPerform(nextAct, dur);
    }, delayMs || 11500);
  }

  /* ---------- Interactions: Tap, Drag & Toss, Dock, Minimize ---------- */
  function wake() {
    lastInteract = Date.now();
    if (mode === "sleepy") {
      enterMode("salute", 3800, "صحيت وفُقت يا دكتور! يلا نكمل مذاكرة الفايتو!");
      jump(400, false);
      scheduleNextMix(9000);
    }
  }

  function handleTap(ev) {
    wake();
    if (perchedCard) { hopOffCard(); scheduleNextMix(8000); return; }
    var r = hit.getBoundingClientRect();
    var ry = (ev.clientY - r.top) / r.height;
    var rx = (ev.clientX - r.left) / r.width;
    if (ry < 0.34) {
      hits++;
      clearTimeout(hitReset);
      hitReset = setTimeout(function () { hits = 0; }, 18000);
      if (hits === 1) {
        showSprite("angry"); tiltTarget = -7; later(function () { tiltTarget = 0; }, 420);
        say("آه! متخبطش على التاج… ده فيه كل بصمجة الـ Alkaloids!", 3400);
      } else if (hits === 2) { enterMode("angry", 5200); }
      else { enterMode("cry", 6000); }
    } else if (ry < 0.62 && (rx < 0.28 || rx > 0.72)) {
      hits = 0; enterMode("wink", 4800);
    } else if (ry < 0.76) {
      hits = 0; enterMode("genius", 5200);
    } else {
      hits = 0; enterMode("backflip", 3400);
    }
    scheduleNextMix(10000);
  }

  function onPointerDown(ev) {
    if (ev.button && ev.button !== 0) return;
    wake();
    dragging = true; dragMoved = false;
    dragStartX = ev.clientX; dragStartY = ev.clientY;
    prevDragX = ev.clientX; prevDragY = ev.clientY;
    var curTop = perchedCard ? perchY : (groundY() - jumpY - hoverY);
    dragOffX = ev.clientX - x;
    dragOffY = ev.clientY - curTop;
    dragVx = 0; dragVy = 0;
    if (hit) hit.classList.add("dragging");
    if (hit && hit.setPointerCapture) { try { hit.setPointerCapture(ev.pointerId); } catch (e) {} }
  }

  function onPointerMove(ev) {
    if (!dragging) return;
    if (!dragMoved && (Math.abs(ev.clientX - dragStartX) > 7 || Math.abs(ev.clientY - dragStartY) > 7)) {
      dragMoved = true; clearTimers(); pendingMode = null; perchedCard = null;
      jumping = false; freeFall = false;
      showSprite("jump");
      say("هوووب! نزلني يا دكتور عندي 45 Structure أحفظهم!", 3200);
    }
    if (dragMoved) {
      dragVx = clamp((ev.clientX - prevDragX) * 40, -850, 850);
      dragVy = clamp((ev.clientY - prevDragY) * 40, -850, 850);
      prevDragX = ev.clientX; prevDragY = ev.clientY;
      x = clampX(ev.clientX - dragOffX); targetX = x;
      var newTop = clamp(ev.clientY - dragOffY, 10, groundY());
      jumpY = Math.max(0, groundY() - newTop); hoverY = 0;
      tiltTarget = clamp(-dragVx * 0.035, -18, 18);
    }
  }

  function onPointerUp(ev) {
    if (!dragging) return;
    dragging = false; tiltTarget = 0;
    if (hit) hit.classList.remove("dragging");
    if (!dragMoved) { handleTap(ev); }
    else {
      vx = dragVx * 0.48; vy = -dragVy * 0.42;
      if (jumpY > 6) { jumping = true; freeFall = true; say("طاير زي الـ Steam-Volatile Alkaloids!", 2400); }
      else { showSprite("idle"); }
      scheduleNextMix(9000);
    }
  }

  if (hit) {
    hit.addEventListener("pointerdown", onPointerDown);
    hit.addEventListener("pointermove", onPointerMove);
    hit.addEventListener("pointerup", onPointerUp);
    hit.addEventListener("pointercancel", onPointerUp);
  }

  if (dockBtn && dock) {
    dockBtn.addEventListener("click", function (ev) {
      ev.stopPropagation(); wake();
      var open = dock.classList.toggle("open");
      if (controls) controls.classList.toggle("open", open);
      var cx = x + stageW() / 2;
      dock.classList.toggle("edge-l", cx < 145);
      dock.classList.toggle("edge-r", cx > window.innerWidth - 145);
    });
    dock.addEventListener("click", function (ev) {
      var b = ev.target.closest("button[data-act]");
      if (!b) return;
      ev.stopPropagation();
      var act = b.getAttribute("data-act");
      dock.classList.remove("open");
      if (controls) controls.classList.remove("open");
      runCommand(act);
    });
  }

  document.addEventListener("click", function (ev) {
    if (dock && dock.classList.contains("open") && !stage.contains(ev.target)) {
      dock.classList.remove("open");
      if (controls) controls.classList.remove("open");
    }
  });

  if (closeBtn && miniBtn) {
    closeBtn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      stage.style.display = "none";
      miniBtn.hidden = false;
    });
    miniBtn.addEventListener("click", function () {
      miniBtn.hidden = true; stage.style.display = "";
      wake(); enterMode("salute", 3800, "رجعتلك يا دكتور! جاهز نكمل الفايتو؟");
      jump(420, false); scheduleNextMix(9000);
    });
  }

  document.addEventListener("mousemove", function (ev) {
    cursor.x = ev.clientX; cursor.y = ev.clientY;
    cursor.seen = true; cursor.lastMove = Date.now();
    lastInteract = Date.now();
  }, { passive: true });

  window.addEventListener("scroll", function () {
    var sy = window.scrollY || 0;
    var delta = Math.abs(sy - lastScrollY);
    lastScrollY = sy; lastInteract = Date.now();
    if (mode === "sleepy") wake();
    if (delta > 200 && mode === "normal" && !jumping && !perchedCard) {
      fastScrollCount++;
      if (fastScrollCount >= 5) {
        fastScrollCount = 0;
        say("واحدة واحدة في الـ Scroll يا دكتور عشان نلحق نركز!", 3000);
        jump(300, false);
      }
    }
  }, { passive: true });

  window.addEventListener("resize", function () {
    if (perchedCard) hopOffCard();
    x = clampX(x); targetX = clampX(targetX);
  });

  function runCommand(cmd) {
    wake();
    if (cmd === "tip") {
      enterMode("wink", 5200, phytoTips[tipIx++ % phytoTips.length]);
      scheduleNextMix(10000);
    } else if (cmd === "walk") {
      enterMode("walk_tour", 6000);
      scheduleNextMix(10000);
    } else if (cmd === "surprise") {
      enterMode(pullNextMix(), 6000);
      scheduleNextMix(10000);
    } else if (cmd === "automix") {
      autoMixEnabled = !autoMixEnabled;
      var mixBtn = dock ? dock.querySelector('[data-act="automix"]') : null;
      if (mixBtn) mixBtn.classList.toggle("active-toggle", autoMixEnabled);
      if (autoMixEnabled) {
        say("شغّلت الحركة التلقائية — هفضل أذاكر وأراجع معاك!", 3600);
        walkThenPerform(pullNextMix(), 5800);
      } else {
        clearTimeout(mixTimer);
        say("وقّفت الحركة التلقائية — هفضل ثابت جنبك واختار أي حركة بنفسك.", 3600);
      }
    } else {
      enterMode(cmd, cmd === "backflip" ? 3400 : 6200);
      scheduleNextMix(10000);
    }
  }

  /* ---------- تفاعلات حية مع كل خطوة بيعملها الطالب في الموقع! ---------- */
  var lastReactAt = 0;
  window.AshrafAvatar = {
    do: runCommand,
    say: say,
    react: function (event, detail) {
      if (stage.style.display === "none") return;
      var now = Date.now();
      wake();

      if (event === "answer_correct") {
        if (now - lastReactAt < 1800) return;
        lastReactAt = now;
        var okMsg = correctCheers[Math.floor(Math.random() * correctCheers.length)];
        var okPose = Math.random() < 0.5 ? "trophy" : "dance";
        enterMode(okPose, 3800, okMsg);
        jump(380, false);
        scheduleNextMix(11000);
      } else if (event === "answer_wrong") {
        if (now - lastReactAt < 1800) return;
        lastReactAt = now;
        var badMsg = wrongNudges[Math.floor(Math.random() * wrongNudges.length)];
        enterMode("thinking", 4200, badMsg);
        scheduleNextMix(11000);
      } else if (event === "open_structures") {
        enterMode("genius", 4600, "أطلس الـ 45 Structure! اضغط على أي صورة تكبرها، أو جرّب وضع التسميع!");
        scheduleNextMix(12000);
      } else if (event === "structure_quiz_on") {
        enterMode("ninja", 4600, "تحدي التسميع اشتغل! خمن الاسم والمجموعة من الرسمة قبل ما تكشفها!");
        scheduleNextMix(12000);
      } else if (event === "open_lab") {
        enterMode("thinking", 4600, "أهلاً في مختبر الفايتو! جرّب كواشف الألوان ومصنّف المسارات ومخططات الفصل!");
        scheduleNextMix(12000);
      } else if (event === "lab_correct") {
        enterMode("wink", 3400, detail || "صح 100%! مسار حيوي مظبوط يا دكتور!");
        jump(340, false);
        scheduleNextMix(11000);
      } else if (event === "lab_wrong") {
        enterMode("thinking", 4000, detail || "راجع القاعدة: العطري C6-C3 ده Shikimic، والتربينات C5H8 ده Mevalonic!");
        scheduleNextMix(11000);
      } else if (event === "unit_done") {
        enterMode("salute", 4200, "عاش! وحدة كمان خلصت — خطوة كمان وتقفل منهج PPC 303!");
        jump(420, false);
        scheduleNextMix(11000);
      } else if (event === "exam_finish" && detail) {
        var pct = detail.pct || 0;
        if (pct >= 85) {
          enterMode("king", 6500, "تقدير فاجر " + pct + "% (" + detail.correct + "/" + detail.total + ") — الفاينال في الجيب يا دكتور!");
          jump(480, true);
        } else if (pct >= 60) {
          enterMode("salute", 5800, "نتيجة كويسة " + pct + "% — اضغط «عرض الأخطاء فقط» وثبّت الغلطات وهتوصل لـ 100%!");
        } else {
          enterMode("coffee", 5800, "جبت " + pct + "% — خد نفس وراجع قسم البصمجة ومختبر الألوان وجرب تاني!");
        }
        scheduleNextMix(13000);
      } else if (event === "section_final") {
        enterMode("super", 4200, "أسئلة الفاينال والميدتيرم السابق! ابدأ بـ Midterm 2 وأسئلة الـ Structures بالصور!");
        scheduleNextMix(12000);
      } else if (event === "section_basmaga") {
        enterMode("king", 4200, "قسم البصمجة: كل ألوان الكواشف والفخاخ والمقارنات في مكان واحد!");
        scheduleNextMix(12000);
      } else if (event === "section_sim") {
        enterMode("rocket", 4200, "محاكي الامتحان بالتايمر! جرّب «تحدي الـ 45 Structure كامل»!");
        scheduleNextMix(12000);
      } else if (event === "dark_mode") {
        say("الوضع الليلي الهادي راحة للعين في مذاكرة آخر الليل!", 3200);
      } else if (event === "light_mode") {
        say("الوضع النهاري الكلاسيكي واضح جداً لقراءة الـ Structures!", 3200);
      }
    }
  };

  /* ==========================================================================
     60FPS NATURAL WALK, CARD-PERCH, EDGE-PEEK & PHYSICS LOOP
     ========================================================================== */
  var lastT = performance.now();
  var blinkUntil = 0, nextBlink = performance.now() + 2600;
  var lastTypeSwap = 0, typeIx = 0;

  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    if (document.hidden || stage.style.display === "none") return;
    var t = now / 1000;

    if (modeUntil && Date.now() > modeUntil && ["angry", "cry", "sleepy", "teleport", "laptop"].indexOf(mode) === -1 && mode !== "normal") {
      modeUntil = 0;
      if (perchedCard) hopOffCard();
      enterMode("normal", 16000);
      if (autoMixEnabled) scheduleNextMix(9500);
    }

    if (tpPhase === 1) {
      var p1 = Math.min(1, (now - tpT0) / 440);
      tpScale = 1 - p1 * 0.92; tpRot = p1 * 320; tpAlpha = 1 - p1 * 0.88;
      if (p1 >= 1) {
        x = clampX(20 + Math.random() * (window.innerWidth - stageW() - 40));
        targetX = x; vx = 0; tpPhase = 2; tpT0 = now;
      }
    } else if (tpPhase === 2) {
      if (now - tpT0 > 200) { tpPhase = 3; tpT0 = now; }
    } else if (tpPhase === 3) {
      var p3 = Math.min(1, (now - tpT0) / 480);
      var ease = 1 - Math.pow(1 - p3, 3);
      tpScale = 0.08 + ease * 0.92; tpRot = 320 * (1 - ease); tpAlpha = 0.12 + ease * 0.88;
      if (p3 >= 1) {
        tpPhase = 0; tpScale = 1; tpRot = 0; tpAlpha = 1;
        if (portal) portal.classList.remove("on");
        enterMode("salute", 3200);
        jump(360, false);
        scheduleNextMix(10000);
      }
    }

    var canMove = !dragging && !jumping && !perchedCard && tpPhase === 0 && ["normal", "walk_tour", "skate", "super", "rocket", "ninja"].indexOf(mode) > -1;
    if (canMove) {
      if (mode === "skate" || mode === "super" || mode === "rocket" || mode === "ninja") {
        if (Math.abs(targetX - x) < 28) {
          targetX = x > window.innerWidth / 2 ? clampX(20) : clampX(window.innerWidth - stageW() - 20);
        }
      } else if (mode === "normal" && !pendingMode && finePointer && !isMobileView() && cursor.seen && Date.now() - cursor.lastMove < 1800) {
        var offset = cursor.x > window.innerWidth / 2 ? -105 : 105;
        var desired = clampX(cursor.x - stageW() / 2 + offset);
        if (Math.abs(desired - x) > 90) targetX = desired;
      }

      var dx = targetX - x;
      var maxSpd = mode === "ninja" ? 290 : mode === "rocket" ? 250 : mode === "skate" ? 220 : mode === "super" ? 185 : 118;
      var desVx = clamp(dx * 2.5, -maxSpd, maxSpd);
      vx += (desVx - vx) * Math.min(1, dt * (mode === "ninja" ? 9 : 5.4));
      if (Math.abs(dx) < 4 && Math.abs(vx) < 12) {
        vx = 0; x = targetX;
        if (pendingMode) {
          var pm = pendingMode, pd = pendingDur;
          pendingMode = null;
          enterMode(pm, pd);
          scheduleNextMix(pd + 6000);
        } else if (mode === "walk_tour") {
          enterMode("wink", 3800);
          scheduleNextMix(10000);
        }
      }
      x = clampX(x + vx * dt);
    } else if (mode === "edge_peek") {
      var edgeX = peekSide > 0 ? (window.innerWidth - stageW() * 0.56) : (-stageW() * 0.44);
      x += (edgeX - x) * Math.min(1, dt * 6);
    } else if (!dragging && !freeFall) {
      vx *= Math.max(0, 1 - dt * 8);
    }

    if (jumping) {
      vy -= 1580 * dt;
      jumpY += vy * dt;
      if (freeFall) { x = clampX(x + vx * dt); vx *= Math.max(0, 1 - dt * 1.4); }
      if (flipAir) {
        flipAngle += 540 * dt;
        if (flipAngle >= 360) { flipAngle = 360; flipAir = false; }
      }
      if (jumpY <= 0) {
        jumpY = 0; vy = 0; jumping = false; freeFall = false; flipAir = false; flipAngle = 0;
        landSquash = 1;
        spawnTrail("•", "#8a9992", face, 92);
        if (mode === "normal" || mode === "walk_tour") showSprite("idle");
        else if (mode === "dance") showSprite("dance");
      }
    }
    hoverY += (hoverTarget - hoverY) * Math.min(1, dt * (mode === "zerog" ? 0.8 : 2.8));
    landSquash = Math.max(0, landSquash - dt * 3.8);
    updateLaptop(dt);

    var speed = Math.abs(vx);
    var isWalking = canMove && speed > 14 && (mode === "normal" || mode === "walk_tour");
    var mirrorX = 1, walkLean = 0, stepBob = 0;

    if (isWalking) {
      face = vx > 0 ? 1 : -1;
      stepDist += speed * dt;
      var stepIdx = Math.floor(stepDist / 25);
      walkFrame = stepIdx % 4;
      showSprite((face > 0 ? "walkR_" : "walkL_") + walkFrame);
      walkLean = face * clamp(speed / 44, 1.5, 4.2);
      stepBob = Math.abs(Math.sin((stepDist / 25) * (Math.PI / 2))) * 3.0;
      if (speed > 90 && stepIdx !== lastStepIdx && (walkFrame === 0 || walkFrame === 2)) {
        lastStepIdx = stepIdx;
        spawnTrail("•", "#8a9992", face, 92);
      }
    } else if (!jumping && !dragging && tpPhase === 0) {
      if (mode === "skate" || mode === "rocket") {
        if (speed > 10) face = vx > 0 ? 1 : -1;
        mirrorX = face;
        walkLean = face * clamp(speed / 32, 2, 9);
        if (mode === "rocket" && now - lastTrailT > 130) {
          lastTrailT = now;
          spawnTrail("*", "#9A6324", face, 76);
        }
      } else if (mode === "ninja") {
        if (speed > 10) face = vx > 0 ? 1 : -1;
        mirrorX = -face;
        walkLean = face * 8;
      } else if (mode === "edge_peek") {
        mirrorX = peekSide > 0 ? -1 : 1;
      } else if (mode === "super") {
        if (speed > 10) face = vx > 0 ? 1 : -1;
        walkLean = face * 6 + Math.sin(t * 2.5) * 2.5;
      } else if (mode === "genius") {
        if (now - lastTypeSwap > 210) {
          lastTypeSwap = now;
          typeIx = (typeIx + 1) % 10;
          showSprite(typeIx >= 8 ? "genius" : (typeIx % 2 === 0 ? "type1" : "type2"));
        }
      } else if (mode === "normal" || mode === "greet") {
        if (now > nextBlink) {
          blinkUntil = now + 130;
          nextBlink = now + (Math.random() < 0.2 ? 260 : (2500 + Math.random() * 3000));
        }
        if (mode === "normal" || (mode === "greet" && (now - modeStart) < 2300)) {
          if (now < blinkUntil) showSprite("idle_blink");
          else if (now < speakUntil) showSprite(Math.floor(t * 7.5) % 2 === 0 ? "idle_talk" : "idle");
          else showSprite("idle");
        }
      }
    }

    var breathe = 1 + (mode === "sleepy" ? 0.024 : 0.013) * Math.sin(t * (mode === "sleepy" ? 1.5 : 2.1));
    var idleSway = (isWalking || mode === "genius" || mode === "sit_card") ? 0 : 1.1 * Math.sin(t * 1.45);
    var extraBounce = 0, extraRot = 0;
    if (mode === "dance" && !jumping) extraBounce = Math.abs(Math.sin(t * 6.5)) * 6;
    else if (mode === "guitar") { extraRot = Math.sin(t * 9) * 5; extraBounce = Math.abs(Math.sin(t * 9)) * 3.5; }
    else if (mode === "soccer") { extraBounce = Math.abs(Math.sin(t * 7.5)) * 5.5; extraRot = Math.sin(t * 7.5) * 3; }
    else if (mode === "trophy") { extraBounce = Math.abs(Math.sin(t * 5.5)) * 4.5; extraRot = Math.sin(t * 3.5) * 2.5; }
    else if (mode === "breakdance" && curSprite === "breakdance") { extraRot = Math.sin(t * 6) * 9; }
    else if (mode === "rocket") { extraBounce = Math.sin(t * 6) * 8; }
    else if (mode === "coffee" || mode === "pizza") { extraRot = Math.sin(t * 2) * 2.2; }
    else if (mode === "zerog") { extraRot = Math.sin(t * 1.1) * 12; }
    else if (mode === "sit_card") { extraRot = Math.sin(t * 2.2) * 2; }

    var crouchY = now < crouchUntil ? 0.87 : 1;
    var sqY = crouchY * (1 - landSquash * 0.15) * breathe * tpScale;
    var sqX = (2 - crouchY) * (1 + landSquash * 0.12) * tpScale;
    if (jumping && !flipAir) {
      var stretch = 1 + Math.min(0.08, Math.abs(vy) / 6500);
      sqY *= stretch; sqX /= stretch;
    }

    tilt += (tiltTarget - tilt) * Math.min(1, dt * 8);
    var totalRot = idleSway + walkLean + extraRot + tilt + flipAngle + tpRot;

    var yy;
    if (perchedCard) {
      var crLive = perchedCard.getBoundingClientRect();
      if (crLive.top < 70 || crLive.top > window.innerHeight - 90) {
        hopOffCard();
        yy = groundY() - jumpY;
      } else {
        x = clampX(crLive.left + perchOffsetX);
        perchY = crLive.top - stageH() + 42;
        yy = perchY;
      }
    } else {
      yy = groundY() - jumpY - hoverY - stepBob - extraBounce;
    }

    stage.style.transform = "translate3d(" + x.toFixed(1) + "px," + yy.toFixed(1) + "px,0)";
    stage.style.opacity = tpAlpha.toFixed(2);

    if (bodyEl) {
      bodyEl.style.transform =
        "rotate(" + totalRot.toFixed(2) + "deg) scale(" + (sqX * mirrorX).toFixed(3) + "," + sqY.toFixed(3) + ")";
    }
    if (shadowEl) {
      var hideShadow = perchedCard || mode === "edge_peek";
      var air = clamp((jumpY + hoverY + extraBounce) / 160, 0, 1);
      shadowEl.style.transform = "translateX(-50%) scale(" + (1 - air * 0.48).toFixed(3) + ")";
      shadowEl.style.opacity = hideShadow ? "0" : (1 - air * 0.55).toFixed(2);
    }
  }

  if (reduced) {
    stage.style.transform = "translate3d(" + x + "px," + groundY() + "px,0)";
    say("أهلاً يا دكتور! أنا أشرف رفيق مذاكرة الـ Phytochemistry!", 4500);
  } else {
    requestAnimationFrame(frame);
    later(function () {
      enterMode("greet", 5200);
      scheduleNextMix(10500);
    }, 550);
  }
})();
