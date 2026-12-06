{
  const TOTAL = 50;
  const KUNCI = "ulartangga-keluarga-v1";
  const $ = (id) => document.getElementById(id);
  const papan = $("papan"), lapisan = $("lapisan"), lapisBidak = $("bidak"), wrapPapan = document.querySelector(".papan-wrap");
  const musik = $("musik");
  const tunggu = (ms) => new Promise((r) => setTimeout(r, ms));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nomor2 = (n) => String(n).padStart(2, "0");

  // ---------- Gambar petak (otomatis pakai ikon kalau gambar belum ada) ----------
  let tema = 1, P = PETAK, T = TANGGA, U = ULAR, FOLDER = "petak";
  const adaGambar = {};
  const isiGambar = (el, n) => {
    if (adaGambar[FOLDER + n] === false) { el.innerHTML = `<span class="ikon">${P[n - 1].ikon}</span>`; return; }
    const img = new Image();
    img.alt = "";
    const kunci = FOLDER + n;
    img.onload = () => { adaGambar[kunci] = true; };
    img.onerror = () => { adaGambar[kunci] = false; el.innerHTML = `<span class="ikon">${P[n - 1].ikon}</span>`; };
    img.src = `assets/${FOLDER}/${nomor2(n)}.png`;
    el.innerHTML = ""; el.appendChild(img);
  };

  // ---------- Papan ----------
  let kolom = 10;
  const posisiGrid = (n) => {
    const baris = Math.floor((n - 1) / kolom);
    let k = (n - 1) % kolom;
    if (baris % 2 === 1) k = kolom - 1 - k;
    const totalBaris = TOTAL / kolom;
    return { row: totalBaris - baris, col: k + 1 };
  };

  const buatPapan = () => {
    kolom = window.innerWidth < 600 ? 5 : 10;
    papan.style.gridTemplateColumns = `repeat(${kolom}, minmax(0, 1fr))`;
    papan.innerHTML = "";
    for (let n = 1; n <= TOTAL; n++) {
      const d = document.createElement("div");
      d.className = "petak" + (T[n] ? " tangga" : "") + (U[n] ? " ular" : "") + (n === 1 || n === TOTAL ? " akhir" : "");
      d.dataset.n = n;
      const p = posisiGrid(n);
      d.style.gridRow = p.row; d.style.gridColumn = p.col;
      d.title = `${n}. ${P[n - 1].k}`;
      const isi = document.createElement("div");
      isi.style.cssText = "width:100%;height:100%;display:grid;place-items:center";
      d.appendChild(isi);
      const no = document.createElement("span");
      no.className = "no"; no.textContent = n;
      d.appendChild(no);
      if (T[n] || U[n]) {
        const tag = document.createElement("span");
        tag.className = "tag " + (T[n] ? "naik" : "turun");
        tag.textContent = T[n] ? `▲${T[n]}` : `▼${U[n]}`;
        d.appendChild(tag);
      }
      papan.appendChild(d);
      isiGambar(isi, n);
    }
  };

  const pusat = (n) => {
    const el = papan.querySelector(`[data-n="${n}"]`);
    const a = el.getBoundingClientRect(), b = wrapPapan.getBoundingClientRect();
    return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2, w: a.width };
  };

  const gambarTangga = (dari, ke, w) => {
    const dx = ke.x - dari.x, dy = ke.y - dari.y, pj = Math.hypot(dx, dy);
    const nx = -dy / pj, ny = dx / pj, lebar = w * 0.17;
    const rel = (s) => `<line x1="${dari.x + nx * lebar * s}" y1="${dari.y + ny * lebar * s}" x2="${ke.x + nx * lebar * s}" y2="${ke.y + ny * lebar * s}"
      stroke="#8a5a1f" stroke-width="${w * 0.09}" stroke-linecap="round"/>`;
    let anak = "";
    const jumlah = Math.max(3, Math.floor(pj / (w * 0.32)));
    for (let i = 1; i < jumlah; i++) {
      const t = i / jumlah, cx = dari.x + dx * t, cy = dari.y + dy * t;
      anak += `<line x1="${cx - nx * lebar}" y1="${cy - ny * lebar}" x2="${cx + nx * lebar}" y2="${cy + ny * lebar}"
        stroke="#c98a3c" stroke-width="${w * 0.07}" stroke-linecap="round"/>`;
    }
    return `${anak}${rel(1)}${rel(-1)}`;
  };

  const gambarUlar = (kepala, ekor, w, warna) => {
    const dx = ekor.x - kepala.x, dy = ekor.y - kepala.y, pj = Math.hypot(dx, dy);
    const nx = -dy / pj, ny = dx / pj, amp = w * 0.28, gelombang = Math.max(2, Math.round(pj / (w * 1.1)));
    let d = "";
    for (let i = 0; i <= 60; i++) {
      const t = i / 60, s = Math.sin(t * Math.PI * gelombang) * amp * (1 - t * 0.5);
      d += (i ? "L" : "M") + (kepala.x + dx * t + nx * s).toFixed(1) + " " + (kepala.y + dy * t + ny * s).toFixed(1);
    }
    const r = w * 0.2;
    return `
      <path d="${d}" fill="none" stroke="#7a1f1f" stroke-width="${w * 0.24}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="${warna}" stroke-width="${w * 0.17}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="#ffe08a" stroke-width="${w * 0.05}" stroke-dasharray="${w * 0.08} ${w * 0.14}" stroke-linecap="round"/>
      <circle cx="${kepala.x}" cy="${kepala.y}" r="${r * 1.15}" fill="#7a1f1f"/>
      <circle cx="${kepala.x}" cy="${kepala.y}" r="${r}" fill="${warna}"/>
      <circle cx="${kepala.x - r * .4}" cy="${kepala.y - r * .25}" r="${r * .28}" fill="#fff"/>
      <circle cx="${kepala.x + r * .4}" cy="${kepala.y - r * .25}" r="${r * .28}" fill="#fff"/>
      <circle cx="${kepala.x - r * .4}" cy="${kepala.y - r * .2}" r="${r * .13}" fill="#222"/>
      <circle cx="${kepala.x + r * .4}" cy="${kepala.y - r * .2}" r="${r * .13}" fill="#222"/>`;
  };

  const gambarLapisan = () => {
    const b = wrapPapan.getBoundingClientRect();
    lapisan.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
    const warnaUlar = ["#ef5b5b", "#9b5de5", "#00a6a6", "#f15bb5"];
    let s = "";
    // Ular & tangga dibuat transparan agar gambar petak tetap terlihat;
    // yang sedang dipakai pemain disorot penuh.
    Object.entries(T).forEach(([a, z]) => { const p = pusat(+a); s += `<g class="jalur" data-dari="${a}">${gambarTangga(p, pusat(+z), p.w)}</g>`; });
    Object.entries(U).forEach(([a, z], i) => { const p = pusat(+a); s += `<g class="jalur" data-dari="${a}">${gambarUlar(p, pusat(+z), p.w, warnaUlar[i % 4])}</g>`; });
    lapisan.innerHTML = s;
    letakkanBidak();
  };

  const pakaiTema = (t) => {
    tema = TEMA[t] ? +t : 1;
    const x = TEMA[tema];
    P = x.petak; T = x.tangga; U = x.ular; FOLDER = x.folder;
    document.body.dataset.tema = tema;
    $("labelTema").textContent = x.nama;
    lapisBidak.innerHTML = "";
    buatPapan(); gambarLapisan();
  };

  // ---------- Pemain ----------
  const BAWAAN = [
    { nama: "Ayah", warna: "#1e88e5" },
    { nama: "Ibu", warna: "#e91e63" },
    { nama: "Uto", warna: "#43a047" },
    { nama: "", warna: "#ff9800" },
  ];
  let st = { pemain: [], giliran: 0, selesai: false, tema: 1 };
  let sibuk = false;

  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(st)); } catch (e) {} };
  const muat = () => { try { const x = JSON.parse(localStorage.getItem(KUNCI)); if (x && x.pemain && x.pemain.length >= 2) return x; } catch (e) {} return null; };

  const letakkanBidak = () => {
    const grup = {};
    st.pemain.forEach((p, i) => { (grup[p.pos] = grup[p.pos] || []).push(i); });
    st.pemain.forEach((p, i) => {
      let el = lapisBidak.querySelector(`[data-i="${i}"]`);
      if (!el) {
        el = document.createElement("div");
        el.className = "bidak"; el.dataset.i = i;
        el.style.background = p.warna; el.textContent = p.nama.charAt(0).toUpperCase();
        lapisBidak.appendChild(el);
      }
      const c = pusat(Math.max(1, p.pos));
      const g = grup[p.pos], k = g.indexOf(i), banyak = g.length;
      const geser = banyak > 1 ? c.w * 0.22 : 0, sudut = (k / banyak) * Math.PI * 2 - Math.PI / 2;
      el.style.setProperty("--uk", Math.max(18, c.w * (banyak > 1 ? 0.38 : 0.48)) + "px");
      el.style.left = c.x + Math.cos(sudut) * geser + "px";
      el.style.top = c.y + Math.sin(sudut) * geser + "px";
      el.classList.toggle("aktif", i === st.giliran && !st.selesai);
    });
  };

  const tampilDaftar = () => {
    $("daftarPemain").innerHTML = st.pemain.map((p, i) =>
      `<li class="${i === st.giliran && !st.selesai ? "aktif" : ""}"><span class="titik" style="background:${esc(p.warna)}"></span>
        <span>${esc(p.nama)}</span><span class="pos">${p.pos || "–"}</span></li>`).join("");
    const p = st.pemain[st.giliran];
    $("giliran").textContent = st.selesai ? "Permainan selesai" : `Giliran: ${p.nama}`;
    $("btnKocok").disabled = sibuk || st.selesai;
    letakkanBidak();
  };

  // ---------- Dadu ----------
  const TITIK = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const tampilDadu = (n) => {
    $("dadu").innerHTML = Array.from({ length: 9 }, (_, i) => TITIK[n].includes(i + 1) ? "<i></i>" : "<span></span>").join("");
    $("dadu").setAttribute("aria-label", `Dadu: ${n}`);
  };

  // ---------- Kartu kegiatan ----------
  const tampilKegiatan = (n, pemain) => new Promise((selesai) => {
    $("kgNomor").textContent = `Petak ${n}`;
    isiGambar($("kgGambar"), n);
    $("kgSiapa").textContent = `${pemain.nama}, ayo lakukan:`;
    $("kgTeks").textContent = P[n - 1].k;
    const efek = $("kgEfek");
    if (T[n]) { efek.textContent = `Hebat! Naik tangga ke petak ${T[n]} 🪜`; efek.className = "kg-efek naik"; }
    else if (U[n]) { efek.textContent = `Yah, turun lewat ular ke petak ${U[n]} 🐍`; efek.className = "kg-efek turun"; }
    else { efek.textContent = ""; efek.className = "kg-efek"; }
    $("layarKegiatan").hidden = false;
    SUARA.kartu();
    $("btnSudah").focus();
    $("btnSudah").onclick = () => { SUARA.sudah(); $("layarKegiatan").hidden = true; selesai(); };
  });

  // ---------- Efek suara (dibuat langsung dengan Web Audio, tanpa file) ----------
  let efekNyala = true;
  try { efekNyala = localStorage.getItem(KUNCI + "-efek") !== "0"; } catch (e) {}
  let ac = null;
  const audio = () => {
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (ac.state === "suspended") ac.resume();
    return ac;
  };
  const nada = (frek, mulai, lama, tipe = "sine", vol = 0.25, frekAkhir) => {
    const a = audio(); if (!a || !efekNyala) return;
    const t = a.currentTime + mulai, o = a.createOscillator(), g = a.createGain();
    o.type = tipe; o.frequency.setValueAtTime(frek, t);
    if (frekAkhir) o.frequency.exponentialRampToValueAtTime(frekAkhir, t + lama);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + lama);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + lama + 0.02);
  };
  const ketuk = (vol = 0.35) => {
    const a = audio(); if (!a || !efekNyala) return;
    const pj = Math.floor(a.sampleRate * 0.05), buf = a.createBuffer(1, pj, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < pj; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / pj, 3);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    f.type = "bandpass"; f.frequency.value = 1800 + Math.random() * 1500; f.Q.value = 2;
    g.gain.value = vol; s.buffer = buf; s.connect(f).connect(g).connect(a.destination); s.start();
  };
  const SUARA = {
    dadu: () => ketuk(0.4),
    daduBerhenti: () => { ketuk(0.5); nada(660, 0.02, 0.12, "triangle", 0.2); },
    langkah: (i) => nada(520 + (i % 6) * 40, 0, 0.09, "square", 0.08),
    kartu: () => { nada(784, 0, 0.12, "triangle", 0.22); nada(1047, 0.09, 0.18, "triangle", 0.22); nada(1319, 0.18, 0.25, "sine", 0.18); },
    sudah: () => nada(880, 0, 0.12, "sine", 0.2),
    naik: () => [523, 659, 784, 1047, 1319].forEach((f, i) => nada(f, i * 0.08, 0.16, "triangle", 0.2)),
    turun: () => nada(700, 0, 0.7, "sawtooth", 0.1, 140),
    menang: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nada(f, i * 0.14, i === 5 ? 0.6 : 0.16, "triangle", 0.25)),
  };
  $("btnEfek").addEventListener("click", () => {
    efekNyala = !efekNyala;
    try { localStorage.setItem(KUNCI + "-efek", efekNyala ? "1" : "0"); } catch (e) {}
    $("btnEfek").textContent = efekNyala ? "🔔" : "🔕";
    SUARA.sudah();
  });
  $("btnEfek").textContent = efekNyala ? "🔔" : "🔕";

  const sorot = (n, nyala) => {
    const g = lapisan.querySelector(`.jalur[data-dari="${n}"]`);
    if (g) g.classList.toggle("sorot", nyala);
  };

  // ---------- Musik ----------
  let musikNyala = true;
  try { musikNyala = localStorage.getItem(KUNCI + "-musik") !== "0"; } catch (e) {}
  musik.volume = 0.35;
  const aturMusik = () => {
    $("btnMusik").textContent = musikNyala ? "🔊" : "🔇";
    if (musikNyala) musik.play().catch(() => {}); else musik.pause();
  };
  $("btnMusik").addEventListener("click", () => {
    musikNyala = !musikNyala;
    try { localStorage.setItem(KUNCI + "-musik", musikNyala ? "1" : "0"); } catch (e) {}
    aturMusik();
  });

  // ---------- Jalannya giliran ----------
  const kocok = async () => {
    if (sibuk || st.selesai) return;
    sibuk = true; tampilDaftar();
    if (musikNyala && musik.paused) musik.play().catch(() => {});
    const dadu = $("dadu");
    dadu.classList.add("kocok");
    for (let i = 0; i < 10; i++) { tampilDadu(1 + Math.floor(Math.random() * 6)); SUARA.dadu(); await tunggu(65 + i * 6); }
    const angka = 1 + Math.floor(Math.random() * 6);
    tampilDadu(angka); dadu.classList.remove("kocok"); SUARA.daduBerhenti();
    await tunggu(350);

    const p = st.pemain[st.giliran];
    const tujuan = Math.min(TOTAL, Math.max(1, p.pos) + (p.pos === 0 ? angka - 1 : angka));
    let langkah = 0;
    while (p.pos < tujuan) { p.pos = p.pos === 0 ? 1 : p.pos + 1; letakkanBidak(); SUARA.langkah(langkah++); await tunggu(280); }
    tampilDaftar();

    const dari = p.pos;
    if (T[dari] || U[dari]) sorot(dari, true);
    await tampilKegiatan(dari, p);
    const loncat = T[dari] || U[dari];
    if (loncat) {
      await tunggu(150);
      T[dari] ? SUARA.naik() : SUARA.turun();
      lapisBidak.classList.add("lambat");
      p.pos = loncat; letakkanBidak();
      await tunggu(900);
      lapisBidak.classList.remove("lambat");
      sorot(dari, false);
    }

    if (p.pos >= TOTAL) {
      st.selesai = true; simpan(); sibuk = false; tampilDaftar();
      SUARA.menang();
      $("mnTeks").textContent = `${p.nama} sampai duluan!`;
      $("layarMenang").hidden = false;
      return;
    }
    // Dadu 6 = main sekali lagi
    if (angka !== 6) st.giliran = (st.giliran + 1) % st.pemain.length;
    simpan(); sibuk = false; tampilDaftar();
  };
  $("btnKocok").addEventListener("click", kocok);
  document.addEventListener("keydown", (e) => {
    if ((e.key === " " || e.key === "Enter") && $("layarKegiatan").hidden && $("layarMulai").hidden && document.activeElement.tagName !== "BUTTON") { e.preventDefault(); kocok(); }
  });

  // ---------- Layar persiapan ----------
  const tampilFormMulai = () => {
    const awal = st.pemain.length ? [...st.pemain.map((p) => ({ nama: p.nama, warna: p.warna })), ...BAWAAN].slice(0, 4) : BAWAAN;
    const pilih = st.tema || tema;
    $("pilihTema").innerHTML = Object.entries(TEMA).map(([k, x]) =>
      `<label class="opsi-tema"><input type="radio" name="tema" value="${k}" ${+k === +pilih ? "checked" : ""}>
       <span><b>${esc(x.nama)}</b><small>${esc(x.ket)}</small></span></label>`).join("");
    $("isianPemain").innerHTML = awal.map((p, i) =>
      `<label><input type="color" id="w${i}" value="${esc(p.warna)}" aria-label="Warna pemain ${i + 1}">
       <input type="text" id="n${i}" value="${esc(p.nama)}" placeholder="Pemain ${i + 1}" maxlength="12"></label>`).join("");
    $("layarMulai").hidden = false;
  };
  $("formMulai").addEventListener("submit", (e) => {
    e.preventDefault();
    const pemain = [];
    for (let i = 0; i < 4; i++) {
      const nama = $("n" + i).value.trim();
      if (nama) pemain.push({ nama, warna: $("w" + i).value, pos: 0 });
    }
    if (pemain.length < 2) { $("n1").focus(); $("n1").placeholder = "Isi minimal 2 pemain"; return; }
    const t = +(document.querySelector('input[name="tema"]:checked')?.value || 1);
    st = { pemain, giliran: 0, selesai: false, tema: t };
    pakaiTema(t);
    lapisBidak.innerHTML = "";
    simpan();
    $("layarMulai").hidden = true;
    aturMusik();
    tampilDaftar();
  });
  const ulang = () => { $("layarMenang").hidden = true; tampilFormMulai(); };
  $("btnUlang").addEventListener("click", ulang);
  $("btnLagi").addEventListener("click", ulang);

  // ---------- Mulai ----------
  pakaiTema(1);
  tampilDadu(1);
  const lama = muat();
  if (lama && !lama.selesai) {
    st = lama; pakaiTema(lama.tema || 1); $("layarMulai").hidden = true; tampilDaftar();
    // musik baru boleh bunyi setelah layar disentuh
    document.addEventListener("pointerdown", () => { if (musikNyala) musik.play().catch(() => {}); aturMusik(); }, { once: true });
  } else { st.pemain = []; if (lama) st.tema = lama.tema; tampilFormMulai(); }
  $("btnMusik").textContent = musikNyala ? "🔊" : "🔇";

  const ro = new ResizeObserver(() => {
    const kolBaru = window.innerWidth < 600 ? 5 : 10;
    if (kolBaru !== kolom) buatPapan();
    gambarLapisan();
  });
  ro.observe(wrapPapan);
}
