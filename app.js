(function () {
  "use strict";

  var STORAGE_LANG = "dautay_lang_v1";

  var I18N = {
    en: {
      eyebrow: "OUR LITTLE BERRY TURNS ONE",
      heroName: "Dâu Tây's",
      heroSubtitle: "First Birthday",
      heroTagline: "Come celebrate her very first birthday!",
      heroDate: "Saturday, January 16, 2027",
      heroTime: "3:00 PM – 5:00 PM",
      heroCta: "RSVP →",
      detailsHeading: "Party Details",
      whenTitle: "When",
      addToCalendar: "Add to Calendar (.ics)",
      whereTitle: "Where",
      goodToKnowTitle: "Good to Know",
      dressCodeLabel: "Dress code",
      giftNoteLabel: "Gifts",
      hostContactLabel: "Questions",
      rsvpHeading: "Will You Join Us?",
      rsvpSubheading: "Let us know your name, whether you can make it, and how many adults and children are joining — it takes less than 30 seconds.",
      rsvpPrivacyNote: "No email required · Exact venue address & Google Maps link appear right after you submit.",
      rsvpFormBtn: "RSVP on Google Form →",
      rsvpPendingNote: "Google Form link will be connected before invites go out.",
      footerNote: "Made with love for Dâu Tây’s first birthday · January 16, 2027",
      pageTitle: "Dâu Tây turns one!",
      candleWish: "Make a wish",
      candleBlown: "Happy first birthday!",
      candleAriaBlow: "Blow out the birthday candle",
      candleAriaRelight: "Relight the candle",
      stickerAriaPrefix: "Toss the "
    },
    vi: {
      eyebrow: "TIỆC THÔI NÔI",
      heroName: "Dâu Tây",
      heroSubtitle: "tròn một tuổi",
      heroTagline: "Mời bạn đến chung vui tiệc mừng thôi nôi bé!",
      heroDate: "Thứ Bảy, ngày 16 tháng 1 năm 2027",
      heroTime: "15:00 – 17:00",
      heroCta: "Xác nhận tham dự →",
      detailsHeading: "Thông Tin Buổi Tiệc",
      whenTitle: "Thời Gian",
      addToCalendar: "Thêm vào Lịch (.ics)",
      whereTitle: "Địa Điểm",
      goodToKnowTitle: "Lưu Ý Nhỏ",
      dressCodeLabel: "Trang phục",
      giftNoteLabel: "Quà tặng",
      hostContactLabel: "Liên hệ",
      rsvpHeading: "Bạn Đến Chung Vui Nhé!",
      rsvpSubheading: "Cho ba mẹ biết tên của bạn, bạn có đến được không, cùng số người lớn và trẻ em tham dự — chỉ mất chưa đầy 30 giây.",
      rsvpPrivacyNote: "Không cần nhập email · Địa chỉ cụ thể và link Google Maps sẽ hiện ngay sau khi bạn gửi xác nhận.",
      rsvpFormBtn: "Xác nhận qua Google Form →",
      rsvpPendingNote: "Link Google Form sẽ được gắn trước khi gửi thiệp mời.",
      footerNote: "Làm bằng cả yêu thương cho tiệc thôi nôi bé Dâu Tây · 16/01/2027",
      pageTitle: "Mừng Dâu Tây tròn một tuổi!",
      candleWish: "Ước đi nào!",
      candleBlown: "Mừng thôi nôi!",
      candleAriaBlow: "Thổi nến sinh nhật",
      candleAriaRelight: "Thắp lại nến",
      stickerAriaPrefix: "Tung "
    }
  };

  var config = window.PARTY_CONFIG || {};
  var venueCfg = config.venue || {};
  var rsvpCfg = config.rsvp || {};
  var detailsCfg = config.details || {};
  var formUrl = typeof rsvpCfg.googleFormUrl === "string" ? rsvpCfg.googleFormUrl.trim() : "";
  var embedForm = Boolean(rsvpCfg.embedForm && formUrl);

  var prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var currentLang = "en";

  function $(sel) {
    return document.querySelector(sel);
  }

  function $$(sel) {
    return Array.prototype.slice.call(document.querySelectorAll(sel));
  }

  function t(key) {
    var dict = I18N[currentLang] || I18N.en;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (I18N.en[key] || "");
  }

  function pickLocalized(obj, enKey, viKey) {
    if (!obj) return "";
    var primary = currentLang === "vi" ? obj[viKey] : obj[enKey];
    var fallback = currentLang === "vi" ? obj[enKey] : obj[viKey];
    return typeof primary === "string" && primary.trim()
      ? primary.trim()
      : (typeof fallback === "string" ? fallback.trim() : "");
  }

  function toCssUnit(val, defaultUnit) {
    if (typeof val === "number") return val + defaultUnit;
    if (typeof val === "string") return val.trim();
    return "";
  }

  function detectInitialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "en" || q === "vi") return q;
    } catch (_) {}
    try {
      var saved = window.localStorage.getItem(STORAGE_LANG);
      if (saved === "en" || saved === "vi") return saved;
    } catch (_) {}
    var nav = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    return nav.indexOf("vi") === 0 ? "vi" : "en";
  }

  function formatEventDate(dateStr, lang) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr || "");
    if (!m) return lang === "vi" ? I18N.vi.heroDate : I18N.en.heroDate;
    var y = parseInt(m[1], 10);
    var mo = parseInt(m[2], 10);
    var d = parseInt(m[3], 10);
    var utc = new Date(Date.UTC(y, mo - 1, d, 12, 0, 0));
    if (lang === "vi") {
      var viDays = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
      return viDays[utc.getUTCDay()] + ", ngày " + d + " tháng " + mo + " năm " + y;
    }
    try {
      return new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC"
      }).format(utc);
    } catch (_) {
      return I18N.en.heroDate;
    }
  }

  function formatTimeToken(hhmm, lang) {
    var m = /^(\d{1,2}):(\d{2})$/.exec((hhmm || "").trim());
    if (!m) return hhmm || "";
    var h = parseInt(m[1], 10);
    var min = parseInt(m[2], 10);
    if (lang === "vi") return String(h).padStart(2, "0") + ":" + String(min).padStart(2, "0");
    return (h % 12 || 12) + ":" + String(min).padStart(2, "0") + " " + (h >= 12 ? "PM" : "AM");
  }

  function burst(el, count) {
    if (prefersReducedMotion || !el) return;
    var stage = el.closest(".hero-stage") || $(".hero-stage") || document.body;
    var box = el.getBoundingClientRect();
    var base = stage.getBoundingClientRect();
    var symbols = ["✿", "♥", "✦", "●"];
    var colors = ["#E95D70", "#F6B5C2", "#C94D55", "#88A872"];

    for (var i = 0; i < count; i++) {
      var b = document.createElement("span");
      b.className = "bit";
      b.textContent = symbols[i % symbols.length];
      b.setAttribute("aria-hidden", "true");
      b.style.left = box.left - base.left + box.width / 2 + "px";
      b.style.top = box.top - base.top + box.height * 0.25 + "px";
      b.style.color = colors[i % colors.length];
      stage.appendChild(b);

      var x = (Math.random() - 0.62) * base.width * (count > 15 ? 1.45 : 0.42);
      var y = -base.width * (0.07 + Math.random() * (count > 15 ? 0.65 : 0.17));

      if (typeof b.animate === "function") {
        (function (particle) {
          var anim = particle.animate(
            [
              { transform: "scale(.2)" },
              { transform: "translate(" + x * 0.7 + "px," + y + "px) rotate(150deg)", offset: 0.48 },
              { transform: "translate(" + x + "px,160px) rotate(350deg)", opacity: 0 }
            ],
            { duration: 950 + Math.random() * 850, easing: "ease-out" }
          );
          anim.onfinish = function () {
            if (particle.parentNode) particle.parentNode.removeChild(particle);
          };
        })(b);
      } else {
        b.remove();
      }
    }
  }

  function mountArtwork() {
    var art = window.PARTY_ART;
    if (!art) return;

    var picnicEl = $("#picnic-svg");
    if (picnicEl && typeof art.landSvg === "string") {
      picnicEl.innerHTML = art.landSvg.trim();
    }

    var stickersLayer = $("#stickers-layer");
    if (stickersLayer && Array.isArray(art.stickers)) {
      stickersLayer.innerHTML = "";
      art.stickers.forEach(function (sticker) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sticker";
        if (sticker.id) btn.dataset.stickerId = sticker.id;
        btn.style.left = toCssUnit(sticker.x, "%");
        btn.style.top = toCssUnit(sticker.y, "%");
        btn.style.width = toCssUnit(sticker.size, "%");
        btn.style.setProperty("--a", toCssUnit(sticker.angle, "deg"));
        btn.style.setProperty("--delay", toCssUnit(sticker.delay, "s"));
        btn.innerHTML = sticker.svg || "";

        var startX = 0, startY = 0, dx = 0, dy = 0, dragging = false, draggedFar = false;

        btn.addEventListener("pointerdown", function (e) {
          if (typeof btn.getAnimations === "function") {
            btn.getAnimations().forEach(function (a) { a.cancel(); });
          }
          if (typeof btn.setPointerCapture === "function") {
            try { btn.setPointerCapture(e.pointerId); } catch (_) {}
          }
          dragging = true;
          draggedFar = false;
          startX = e.clientX;
          startY = e.clientY;
          dx = 0;
          dy = 0;
        });

        btn.addEventListener("pointermove", function (e) {
          if (!dragging) return;
          dx = e.clientX - startX;
          dy = e.clientY - startY;
          if (Math.hypot(dx, dy) > 10) draggedFar = true;
          btn.style.translate = dx + "px " + dy + "px";
        });

        function finishDrag() {
          if (!dragging) return;
          dragging = false;
          var rdx = dx, rdy = dy;
          btn.style.translate = "";
          if (!prefersReducedMotion && (rdx !== 0 || rdy !== 0) && typeof btn.animate === "function") {
            btn.animate(
              [
                { translate: rdx + "px " + rdy + "px" },
                { translate: -rdx * 0.14 + "px " + -rdy * 0.14 + "px" },
                { translate: "0 0" }
              ],
              { duration: 520, easing: "ease-out" }
            );
          }
        }

        btn.addEventListener("lostpointercapture", finishDrag);
        btn.addEventListener("pointercancel", finishDrag);
        btn.addEventListener("click", function () {
          if (!draggedFar) burst(btn, 10);
          draggedFar = false;
        });

        stickersLayer.appendChild(btn);
      });
    }
  }

  function updateStickerLabels() {
    var art = window.PARTY_ART;
    if (!art || !Array.isArray(art.stickers)) return;
    $$("#stickers-layer .sticker").forEach(function (btn, idx) {
      var item = art.stickers[idx];
      if (!item) return;
      var name = currentLang === "vi" ? (item.nameVi || item.nameEn || "") : (item.nameEn || item.nameVi || "");
      btn.setAttribute("aria-label", t("stickerAriaPrefix") + name);
    });
  }

  function updateCandleText() {
    var scene = $("#scene");
    var hint = $("#candle-hint");
    var candleBtn = $("#candle-btn");
    if (!scene) return;
    var isOut = scene.classList.contains("out");
    if (hint) hint.textContent = isOut ? t("candleBlown") : t("candleWish");
    if (candleBtn) candleBtn.setAttribute("aria-label", isOut ? t("candleAriaRelight") : t("candleAriaBlow"));
  }

  function hydrateDetails() {
    var dateEl = $("#detail-date");
    if (dateEl) dateEl.textContent = formatEventDate(config.eventDate || "2027-01-16", currentLang);

    var timeEl = $("#detail-time");
    if (timeEl) {
      timeEl.textContent =
        formatTimeToken(config.defaultStartTime || "15:00", currentLang) +
        " – " +
        formatTimeToken(config.defaultEndTime || "17:00", currentLang);
    }

    var venueNameEl = $("#detail-venue-name");
    if (venueNameEl) venueNameEl.textContent = pickLocalized(venueCfg, "nameEn", "nameVi");

    var venueAddrEl = $("#detail-venue-address");
    if (venueAddrEl) {
      venueAddrEl.textContent = pickLocalized(venueCfg, "addressEn", "addressVi");
    }

    var venueNoteEl = $("#detail-venue-note");
    if (venueNoteEl) {
      var vNote = pickLocalized(venueCfg, "noteEn", "noteVi");
      venueNoteEl.textContent = vNote;
      venueNoteEl.hidden = !vNote;
    }

    var dressEl = $("#detail-dress-code");
    if (dressEl) dressEl.textContent = pickLocalized(detailsCfg, "dressCodeEn", "dressCodeVi");

    var giftEl = $("#detail-gift-note");
    if (giftEl) giftEl.textContent = pickLocalized(detailsCfg, "giftNoteEn", "giftNoteVi");

    var contactEl = $("#detail-host-contact");
    if (contactEl) contactEl.textContent = pickLocalized(detailsCfg, "hostContactEn", "hostContactVi");

    var deadlineEl = $("#detail-rsvp-deadline");
    if (deadlineEl) {
      var deadline = pickLocalized(rsvpCfg, "deadlineEn", "deadlineVi");
      deadlineEl.textContent = deadline;
      deadlineEl.hidden = !deadline;
    }
  }

  function configureGoogleForm() {
    var btn = $("#rsvp-form-btn");
    var pendingNote = $("#rsvp-pending-note");
    var embedWrap = $("#rsvp-embed-wrap");
    var iframe = $("#rsvp-embed-iframe");

    if (formUrl) {
      if (btn) {
        btn.href = formUrl;
        btn.removeAttribute("aria-disabled");
      }
      if (pendingNote) pendingNote.hidden = true;
      if (embedForm && embedWrap && iframe) {
        var sep = formUrl.indexOf("?") === -1 ? "?" : "&";
        iframe.src = formUrl.indexOf("embedded=true") !== -1 ? formUrl : formUrl + sep + "embedded=true";
        embedWrap.hidden = false;
      } else if (embedWrap) {
        embedWrap.hidden = true;
      }
    } else {
      if (btn) {
        btn.href = "#rsvp";
        btn.setAttribute("aria-disabled", "true");
        btn.addEventListener("click", function (e) {
          e.preventDefault();
        });
      }
      if (pendingNote) pendingNote.hidden = false;
      if (embedWrap) embedWrap.hidden = true;
    }
  }

  function applyLanguage(lang, persist) {
    currentLang = lang === "vi" ? "vi" : "en";
    if (persist) {
      try { window.localStorage.setItem(STORAGE_LANG, currentLang); } catch (_) {}
    }
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");

    $$("nav[data-lang-switch] button[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.lang === currentLang ? "true" : "false");
    });

    $$("[data-i18n]").forEach(function (el) {
      var key = el.dataset.i18n;
      if (key && Object.prototype.hasOwnProperty.call(I18N[currentLang], key)) {
        el.textContent = I18N[currentLang][key];
      }
    });

    hydrateDetails();
    updateCandleText();
    updateStickerLabels();
  }

  // ---------- Add to Calendar (.ics) ----------

  function zonedDateTimeToUtc(dateStr, timeStr, timeZone) {
    var dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec((dateStr || "").trim());
    var tm = /^(\d{1,2}):(\d{2})$/.exec((timeStr || "").trim());
    var y = dm ? parseInt(dm[1], 10) : 2027;
    var mo = dm ? parseInt(dm[2], 10) : 1;
    var d = dm ? parseInt(dm[3], 10) : 16;
    var h = tm ? parseInt(tm[1], 10) : 15;
    var mi = tm ? parseInt(tm[2], 10) : 0;
    var guessMs = Date.UTC(y, mo - 1, d, h, mi, 0);
    var tz = timeZone || "Asia/Ho_Chi_Minh";

    try {
      var fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
      });
      function partsToUtcMs(ms) {
        var parts = fmt.formatToParts(new Date(ms));
        var map = {};
        for (var i = 0; i < parts.length; i++) map[parts[i].type] = parseInt(parts[i].value, 10);
        return Date.UTC(map.year, map.month - 1, map.day, map.hour % 24, map.minute, map.second || 0);
      }
      var o1 = partsToUtcMs(guessMs) - guessMs;
      var o2 = partsToUtcMs(guessMs - o1) - (guessMs - o1);
      return new Date(guessMs - o2);
    } catch (_) {
      return new Date(guessMs - 7 * 3600 * 1000);
    }
  }

  function formatIcsUtc(date) {
    return (
      date.getUTCFullYear() +
      String(date.getUTCMonth() + 1).padStart(2, "0") +
      String(date.getUTCDate()).padStart(2, "0") +
      "T" +
      String(date.getUTCHours()).padStart(2, "0") +
      String(date.getUTCMinutes()).padStart(2, "0") +
      String(date.getUTCSeconds()).padStart(2, "0") +
      "Z"
    );
  }

  function escapeIcsText(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/\r\n|\r|\n/g, "\\n")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,");
  }

  function downloadIcs() {
    var eventDate = config.eventDate || "2027-01-16";
    var tz = config.timezone || "Asia/Ho_Chi_Minh";
    var dtStart = zonedDateTimeToUtc(eventDate, config.defaultStartTime || "15:00", tz);
    var dtEnd = zonedDateTimeToUtc(eventDate, config.defaultEndTime || "17:00", tz);
    var childName = config.childName || "Dâu Tây";
    var summary = currentLang === "vi" ? "Tiệc thôi nôi bé " + childName : childName + "'s First Birthday";
    var desc = currentLang === "vi"
      ? "Mời bạn đến chung vui tiệc mừng thôi nôi bé " + childName + "! Địa chỉ cụ thể và link Google Maps hiện ngay sau khi gửi phiếu xác nhận."
      : "Come celebrate " + childName + "'s very first birthday! Exact venue address & Google Maps link appear right after submitting the RSVP form.";
    var loc = pickLocalized(venueCfg, "nameEn", "nameVi");

    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Dau Tay 1st Birthday//Invitation//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "X-WR-TIMEZONE:" + tz,
      "BEGIN:VEVENT",
      "UID:dautay-1st-birthday-" + eventDate + "@dautay.party",
      "DTSTAMP:" + formatIcsUtc(new Date()),
      "DTSTART:" + formatIcsUtc(dtStart),
      "DTEND:" + formatIcsUtc(dtEnd),
      "SUMMARY:" + escapeIcsText(summary),
      "DESCRIPTION:" + escapeIcsText(desc)
    ];
    if (loc) lines.push("LOCATION:" + escapeIcsText(loc));
    lines.push("END:VEVENT", "END:VCALENDAR");

    var blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "dautay-1st-birthday.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function init() {
    currentLang = detectInitialLang();
    mountArtwork();
    configureGoogleForm();

    $$("nav[data-lang-switch] button[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.dataset.lang, true);
      });
    });

    var candleBtn = $("#candle-btn");
    var scene = $("#scene");
    if (candleBtn && scene) {
      candleBtn.addEventListener("click", function (e) {
        var isOut = scene.classList.toggle("out");
        updateCandleText();
        if (isOut) burst(e.currentTarget, 55);
      });
    }

    var calBtn = $("#add-calendar-btn");
    if (calBtn) calBtn.addEventListener("click", downloadIcs);

    applyLanguage(currentLang, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
