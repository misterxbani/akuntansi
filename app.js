(function () {
  "use strict";

  var SITE = window.SITE || {};
  var COURSES = window.COURSES || {};
  var KEY = "ruangangka.v1";
  var PASS = 0.6; // minimal 60% benar agar materi dihitung selesai

  /* ---------- Penyimpanan ---------- */
  var state = load();
  function load() {
    var s = {};
    try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { s = {}; }
    s.done = s.done || {};
    s.premium = !!s.premium;
    s.name = s.name || "";
    return s;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* abaikan */ } }
  function k(c, l) { return c + "/" + l; }
  function isDone(c, l) { return !!state.done[k(c, l)]; }
  function doneCount(c) {
    return COURSES[c].lessons.filter(function (l) { return isDone(c, l.id); }).length;
  }
  function isLocked(l) { return !!l.premium && !state.premium; }

  /* ---------- Util ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function h(tag, props, kids) {
    var n = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (p) {
      if (p === "text") n.textContent = props[p];
      else if (p === "html") n.innerHTML = props[p];
      else if (p === "class") n.className = props[p];
      else n.setAttribute(p, props[p]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function waLink(text) {
    var n = String(SITE.whatsapp || "");
    if (/^\d{8,15}$/.test(n)) return "https://wa.me/" + n + "?text=" + encodeURIComponent(text || "");
    return "#";
  }
  function buyLink() {
    if (/^https?:\/\//.test(SITE.premiumUrl || "")) return SITE.premiumUrl;
    return waLink("Halo, saya ingin membeli akses premium " + (SITE.brand || ""));
  }
  function applyBrand() {
    $all("[data-brand]").forEach(function (n) { n.textContent = SITE.brand; });
    var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
    var wa = $("#wa-help");
    if (wa) {
      wa.href = waLink("Halo, saya butuh bantuan di " + SITE.brand);
      if (wa.getAttribute("href") === "#") { wa.removeAttribute("href"); wa.textContent = "Kontak WhatsApp belum diatur"; }
      else { wa.target = "_blank"; wa.rel = "noopener"; }
    }
  }

  /* ---------- Dialog premium ---------- */
  function openPremium() {
    var d = $("#premium-dialog");
    if (!d) {
      d = h("dialog", { id: "premium-dialog", "aria-labelledby": "pd-title" });
      var box = h("div", { class: "dlg" });
      box.appendChild(h("h2", { id: "pd-title", text: "Buka materi premium" }));
      box.appendChild(h("p", { text: "Akses premium membuka semua materi dan sertifikat di seluruh kelas. Sudah punya kode? Masukkan di bawah." }));
      var buy = h("a", { class: "btn", text: "Beli akses premium" });
      buy.href = buyLink();
      if (buy.getAttribute("href") === "#") { buy.setAttribute("aria-disabled", "true"); buy.textContent = "Tautan pembelian belum diatur"; }
      else { buy.target = "_blank"; buy.rel = "noopener"; }
      box.appendChild(buy);
      var form = h("form", { method: "dialog" });
      form.appendChild(h("label", { for: "pd-code", text: "Kode akses" }));
      var input = h("input", { type: "text", id: "pd-code", autocomplete: "off", autocapitalize: "characters", spellcheck: "false" });
      form.appendChild(input);
      var msg = h("div", { class: "msg", role: "status", "aria-live": "polite" });
      form.appendChild(msg);
      var row = h("div", { class: "row" });
      var go = h("button", { class: "btn", type: "submit", text: "Buka dengan kode" });
      var close = h("button", { class: "btn btn-ghost", type: "button", text: "Tutup" });
      row.appendChild(go); row.appendChild(close);
      form.appendChild(row);
      box.appendChild(form);
      d.appendChild(box);
      document.body.appendChild(d);
      close.addEventListener("click", function () { d.close(); });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var code = input.value.trim().toUpperCase();
        var ok = (SITE.accessCodes || []).some(function (c) { return String(c).toUpperCase() === code; });
        if (code && ok) {
          state.premium = true; save();
          msg.className = "msg ok"; msg.textContent = "Kode benar. Memuat ulang halaman.";
          setTimeout(function () { location.reload(); }, 600);
        } else {
          msg.className = "msg bad"; msg.textContent = "Kode tidak cocok. Periksa lagi penulisannya.";
        }
      });
    }
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }
  function bindPremiumButtons() {
    $all("[data-premium]").forEach(function (b) {
      if (state.premium) { b.classList.add("hidden"); return; }
      b.addEventListener("click", openPremium);
    });
    var slot = $("#premium-slot");
    if (slot) {
      slot.innerHTML = "";
      if (state.premium) slot.appendChild(h("span", { class: "status-premium", text: "Premium aktif" }));
      else slot.appendChild(h("button", { class: "btn btn-small", type: "button", text: "Buka premium", id: "hdr-premium" }));
      var hb = $("#hdr-premium"); if (hb) hb.addEventListener("click", openPremium);
    }
  }

  /* ---------- Halaman utama ---------- */
  function initIndex() {
    var list = $("#course-list");
    (SITE.order || Object.keys(COURSES)).forEach(function (id) {
      var c = COURSES[id]; if (!c) return;
      var total = c.lessons.length, done = doneCount(id);
      var free = c.lessons.filter(function (l) { return !l.premium; }).length;
      var row = h("div", { class: "crow" });
      row.style.setProperty("--tabc", c.color || "#f4c542");
      row.appendChild(h("div", { class: "tab", "aria-hidden": "true" }));
      var inner = h("div", { class: "inner" });
      var text = h("div");
      text.appendChild(h("h3", { text: c.title }));
      text.appendChild(h("p", { text: c.summary }));
      var meter = h("div", { class: "meter" });
      meter.appendChild(h("span", { text: total + " materi, " + free + " gratis. Selesai " + done + " dari " + total + "." }));
      var bar = h("div", { class: "bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(total), "aria-valuenow": String(done), "aria-label": "Progres " + c.title });
      var fill = h("span"); fill.style.width = (total ? Math.round(done / total * 100) : 0) + "%";
      bar.appendChild(fill); meter.appendChild(bar);
      var go = h("a", { class: "btn", text: done ? "Lanjutkan" : "Masuk kelas" });
      go.href = "course.html?c=" + encodeURIComponent(id);
      inner.appendChild(text); inner.appendChild(meter); inner.appendChild(go);
      row.appendChild(inner);
      list.appendChild(row);
    });

    var dsel = $("#j-debit"), ksel = $("#j-kredit"), fb = $("#j-feedback");
    function say(cls, msg) { fb.className = "feedback " + cls; fb.textContent = msg; }
    $("#j-check").addEventListener("click", function () {
      var d = dsel.value, kr = ksel.value;
      if (!d || !kr) return say("bad", "Pilih akun debit dan akun kredit dulu.");
      if (d === kr) return say("bad", "Akun debit dan kredit tidak boleh sama.");
      if (d === "Beban Sewa" && kr === "Kas") return say("ok", "Benar. Beban sewa bertambah (debit) dan kas berkurang (kredit). Total debit sama dengan total kredit: Rp2.000.000.");
      if (d === "Kas" && kr === "Beban Sewa") return say("bad", "Posisinya terbalik. Uang keluar membuat kas berkurang, dan akun yang berkurang berada di kredit.");
      if (kr !== "Kas") return say("bad", "Pembayarannya tunai. Coba pikirkan akun mana yang berkurang karena uang keluar.");
      say("bad", "Kas di kredit sudah benar. Tapi akun yang bertambah adalah biaya sewa, bukan akun itu.");
    });
    $("#j-reset").addEventListener("click", function () {
      dsel.value = ""; ksel.value = ""; fb.className = "feedback"; fb.textContent = "";
    });
  }

  /* ---------- Halaman kelas ---------- */
  function initCourse() {
    var id = new URLSearchParams(location.search).get("c");
    var c = COURSES[id];
    var main = $("#course-main");
    if (!c) {
      main.innerHTML = "";
      main.appendChild(h("h1", { text: "Kelas tidak ditemukan" }));
      var back = h("a", { class: "btn", text: "Kembali ke daftar kelas" }); back.href = "index.html";
      main.appendChild(back);
      return;
    }
    document.title = c.title + " | " + SITE.brand;
    $("#c-title").textContent = c.title;
    $("#c-summary").textContent = c.summary;

    var sideList = $("#lesson-list");
    var lessonBox = $("#lesson");

    function currentLesson() {
      var hash = decodeURIComponent(location.hash.replace("#", ""));
      var found = c.lessons.filter(function (l) { return l.id === hash; })[0];
      if (found) return found;
      var next = c.lessons.filter(function (l) { return !isDone(id, l.id) && !isLocked(l); })[0];
      return next || c.lessons[0];
    }

    function renderSide(cur) {
      sideList.innerHTML = "";
      c.lessons.forEach(function (l, i) {
        var li = h("li");
        var b = h("button", { class: "lesson-link", type: "button" });
        if (cur && cur.id === l.id) b.setAttribute("aria-current", "true");
        b.appendChild(h("span", { text: (i + 1) + ". " + l.title }));
        if (isDone(id, l.id)) b.appendChild(h("span", { class: "badge done", text: "Selesai" }));
        else if (isLocked(l)) b.appendChild(h("span", { class: "badge lock", text: "Premium" }));
        b.addEventListener("click", function () { location.hash = l.id; window.scrollTo({ top: $("#lesson").offsetTop - 12 }); });
        li.appendChild(b); sideList.appendChild(li);
      });
      var total = c.lessons.length, done = doneCount(id);
      $("#p-text").textContent = "Selesai " + done + " dari " + total + " materi";
      var fill = $("#p-fill"); fill.style.width = Math.round(done / total * 100) + "%";
      $("#p-bar").setAttribute("aria-valuenow", String(done));
      $("#p-bar").setAttribute("aria-valuemax", String(total));
    }

    function renderLesson() {
      var l = currentLesson();
      var idx = c.lessons.indexOf(l);
      renderSide(l);
      lessonBox.innerHTML = "";
      lessonBox.appendChild(h("h2", { text: l.title }));
      lessonBox.appendChild(h("div", { class: "meta", text: "Materi " + (idx + 1) + " dari " + c.lessons.length + ", sekitar " + l.minutes + " menit" }));

      if (isLocked(l)) {
        if (l.teaser) lessonBox.appendChild(h("div", { class: "prose", html: "<p>" + l.teaser + "</p>" }));
        var lb = h("div", { class: "lockbox" });
        lb.appendChild(h("h3", { text: "Materi ini khusus premium" }));
        lb.appendChild(h("p", { text: "Buka akses premium untuk membaca materi lengkap dan mengerjakan kuisnya." }));
        var act = h("div", { class: "hero-actions" });
        var ob = h("button", { class: "btn", type: "button", text: "Buka premium" });
        ob.addEventListener("click", openPremium);
        act.appendChild(ob); lb.appendChild(act);
        lessonBox.appendChild(lb);
        return;
      }

      lessonBox.appendChild(h("div", { class: "prose", html: l.html }));
      lessonBox.appendChild(buildQuiz(l, idx));
    }

    function buildQuiz(l, idx) {
      var wrap = h("section", { class: "quiz", "aria-labelledby": "quiz-title" });
      wrap.appendChild(h("h3", { id: "quiz-title", text: "Kuis: " + l.quiz.length + " pertanyaan" }));
      if (isDone(id, l.id)) wrap.appendChild(h("p", { class: "note", text: "Materi ini sudah selesai. Kamu boleh mengerjakan kuisnya lagi." }));
      var form = h("form", { novalidate: "novalidate" });
      l.quiz.forEach(function (q, qi) {
        var fs = h("fieldset");
        fs.appendChild(h("legend", { text: (qi + 1) + ". " + q.q }));
        q.options.forEach(function (o, oi) {
          var lab = h("label", { class: "opt" });
          var inp = h("input", { type: "radio", name: "q" + qi, value: String(oi) });
          lab.appendChild(inp); lab.appendChild(h("span", { text: o }));
          fs.appendChild(lab);
        });
        fs.appendChild(h("div", { class: "why", "data-why": String(qi) }));
        form.appendChild(fs);
      });
      var actions = h("div", { class: "quiz-actions" });
      actions.appendChild(h("button", { class: "btn", type: "submit", text: "Periksa jawaban" }));
      form.appendChild(actions);
      var result = h("div", { class: "result hidden", role: "status", "aria-live": "polite" });
      form.appendChild(result);

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var picks = l.quiz.map(function (q, qi) {
          var sel = form.querySelector('input[name="q' + qi + '"]:checked');
          return sel ? parseInt(sel.value, 10) : -1;
        });
        if (picks.indexOf(-1) !== -1) {
          result.className = "result info"; result.textContent = "Jawab semua pertanyaan dulu, lalu periksa lagi.";
          return;
        }
        var score = 0;
        l.quiz.forEach(function (q, qi) {
          var fs = form.querySelectorAll("fieldset")[qi];
          var opts = fs.querySelectorAll(".opt");
          opts.forEach(function (o) { o.classList.remove("is-right", "is-wrong"); });
          var right = picks[qi] === q.answer;
          if (right) score++;
          opts[picks[qi]].classList.add(right ? "is-right" : "is-wrong");
          if (!right) opts[q.answer].classList.add("is-right");
          fs.querySelector(".why").textContent = (right ? "Benar. " : "Kurang tepat. ") + q.why;
        });
        var passed = score / l.quiz.length >= PASS;
        var need = Math.ceil(l.quiz.length * PASS);
        actions.innerHTML = "";
        actions.appendChild(h("button", { class: "btn" + (passed ? " btn-ghost" : ""), type: "submit", text: "Periksa ulang" }));
        if (passed) {
          var was = isDone(id, l.id);
          state.done[k(id, l.id)] = true; save();
          result.className = "result ok";
          result.textContent = "Skor " + score + " dari " + l.quiz.length + ". Materi ini selesai.";
          renderSide(l);
          if (idx < c.lessons.length - 1) {
            var nx = h("button", { class: "btn", type: "button", text: "Materi berikutnya" });
            nx.addEventListener("click", function () { location.hash = c.lessons[idx + 1].id; window.scrollTo({ top: $("#lesson").offsetTop - 12 }); });
            actions.insertBefore(nx, actions.firstChild);
          }
          updateCert(!was);
        } else {
          result.className = "result bad";
          result.textContent = "Skor " + score + " dari " + l.quiz.length + ". Butuh minimal " + need + " jawaban benar. Baca lagi materinya, ubah jawabanmu, lalu periksa ulang.";
        }
      });
      wrap.appendChild(form);
      return wrap;
    }

    /* Sertifikat */
    var certBox = $("#cert");
    var certForm = $("#cert-form"), certName = $("#cert-name"), certStatus = $("#cert-status");
    var canvas = $("#cert-canvas"), dl = $("#cert-dl");
    certName.value = state.name;
    function allDone() { return doneCount(id) === c.lessons.length; }
    function updateCert(justFinished) {
      if (allDone()) {
        certStatus.textContent = "Semua materi selesai. Tulis namamu seperti yang ingin tercetak di sertifikat.";
        certForm.classList.remove("hidden");
        if (justFinished) certBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        var left = c.lessons.length - doneCount(id);
        certStatus.textContent = "Sertifikat terbuka setelah semua materi selesai. Tersisa " + left + " materi" + (state.premium ? "." : ", termasuk materi premium.");
        certForm.classList.add("hidden");
        canvas.classList.add("hidden"); dl.classList.add("hidden");
      }
    }
    certForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = certName.value.trim();
      if (!name) { certStatus.textContent = "Nama tidak boleh kosong."; return; }
      state.name = name; save();
      drawCertificate(canvas, name, c).then(function () {
        canvas.classList.remove("hidden");
        dl.href = canvas.toDataURL("image/png");
        dl.download = "sertifikat-" + id + "-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".png";
        dl.classList.remove("hidden");
      });
    });

    window.addEventListener("hashchange", renderLesson);
    updateCert(false);
    renderLesson();
  }

  /* ---------- Sertifikat (canvas) ---------- */
  function hash36(str) {
    var x = 5381;
    for (var i = 0; i < str.length; i++) x = ((x << 5) + x + str.charCodeAt(i)) >>> 0;
    return x.toString(36).toUpperCase().padStart(6, "0").slice(-6);
  }
  function drawCertificate(canvas, name, course) {
    var W = 1600, H = 1131;
    canvas.width = W; canvas.height = H;
    var fontsReady = (document.fonts && document.fonts.load)
      ? Promise.all([document.fonts.load('800 80px "Bricolage Grotesque"'), document.fonts.load('400 30px "Source Sans 3"')]).catch(function () {})
      : Promise.resolve();
    return fontsReady.then(function () {
      var ctx = canvas.getContext("2d");
      var DISP = '"Bricolage Grotesque", "Segoe UI", Arial, sans-serif';
      var BODY = '"Source Sans 3", "Segoe UI", Arial, sans-serif';
      var INK = "#162036", RED = "#d8433a", GRID = "#dce5ec", TAB = "#f4c542";

      ctx.fillStyle = "#fbfcfd"; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = GRID; ctx.lineWidth = 2;
      for (var y = 160; y < H - 60; y += 44) { ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(W - 60, y); ctx.stroke(); }

      ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(40, 40, W - 80, H - 80);
      ctx.lineWidth = 2; ctx.strokeRect(58, 58, W - 116, H - 116);

      ctx.strokeStyle = RED; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(190, 58); ctx.lineTo(190, H - 58); ctx.stroke();

      ctx.fillStyle = TAB; ctx.fillRect(190, 120, 14, 150);

      var x = 250;
      ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      ctx.fillStyle = INK;
      ctx.font = "700 34px " + DISP; ctx.fillText(SITE.brand, x, 160);
      ctx.font = "800 84px " + DISP; ctx.fillText("Sertifikat Penyelesaian", x, 270);

      ctx.font = "400 32px " + BODY; ctx.fillStyle = "#2a3550";
      ctx.fillText("Diberikan kepada", x, 400);

      var size = 120;
      ctx.fillStyle = INK;
      do { ctx.font = "800 " + size + "px " + DISP; size -= 4; } while (ctx.measureText(name).width > W - x - 140 && size > 40);
      ctx.fillText(name, x, 540);
      var nw = Math.min(ctx.measureText(name).width, W - x - 140);
      ctx.strokeStyle = INK; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, 568); ctx.lineTo(x + nw + 20, 568); ctx.stroke();

      ctx.font = "400 32px " + BODY; ctx.fillStyle = "#2a3550";
      ctx.fillText("yang telah menyelesaikan seluruh materi dan kuis pada kelas", x, 650);
      ctx.fillStyle = INK; ctx.font = "700 56px " + DISP;
      ctx.fillText(course.title, x, 730);
      ctx.font = "400 30px " + BODY; ctx.fillStyle = "#2a3550";
      ctx.fillText(course.lessons.length + " materi dengan kuis, lulus pada setiap materi.", x, 786);

      var date = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
      var number = "RA-" + course.id.slice(0, 3).toUpperCase() + "-" + hash36(name + "|" + course.id + "|" + date);
      ctx.font = "400 28px " + BODY; ctx.fillStyle = "#2a3550";
      ctx.fillText("Tanggal: " + date, x, 960);
      ctx.fillText("Nomor: " + number, x, 1004);
    });
  }

  /* ---------- Mulai ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    applyBrand();
    bindPremiumButtons();
    var page = document.body.getAttribute("data-page");
    if (page === "index") initIndex();
    if (page === "course") initCourse();
  });
})();
