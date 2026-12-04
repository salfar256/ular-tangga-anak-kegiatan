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
  const adaGambar = {};
  const isiGambar = (el, n) => {
    if (adaGambar[n] === false) { el.innerHTML = `<span class="ikon">${PETAK[n - 1].ikon}</span>`; return; }
    const img = new Image();
    img.alt = "";
    img.onload = () => { adaGambar[n] = true; };
    img.onerror = () => { adaGambar[n] = false; el.innerHTML = `<span class="ikon">${PETAK[n - 1].ikon}</span>`; };
    img.src = `assets/petak/${nomor2(n)}.png`;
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
      d.className = "petak" + (TANGGA[n] ? " tangga" : "") + (ULAR[n] ? " ular" : "") + (n === 1 || n === TOTAL ? " akhir" : "");
      d.dataset.n = n;
      const p = posisiGrid(n);
      d.style.gridRow = p.row; d.style.gridColumn = p.col;
      d.title = `${n}. ${PETAK[n - 1].k}`;
      const isi = document.createElement("div");
      isi.style.cssText = "width:100%;height:100%;display:grid;place-items:center";
      d.appendChild(isi);
      const no = document.createElement("span");
      no.className = "no"; no.textContent = n;
      d.appendChild(no);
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
    return `<g opacity=".92">${anak}${rel(1)}${rel(-1)}</g>`;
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
    return `<g opacity=".95">
      <path d="${d}" fill="none" stroke="#7a1f1f" stroke-width="${w * 0.24}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="${warna}" stroke-width="${w * 0.17}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="#ffe08a" stroke-width="${w * 0.05}" stroke-dasharray="${w * 0.08} ${w * 0.14}" stroke-linecap="round"/>
      <circle cx="${kepala.x}" cy="${kepala.y}" r="${r * 1.15}" fill="#7a1f1f"/>
      <circle cx="${kepala.x}" cy="${kepala.y}" r="${r}" fill="${warna}"/>
      <circle cx="${kepala.x - r * .4}" cy="${kepala.y - r * .25}" r="${r * .28}" fill="#fff"/>
      <circle cx="${kepala.x + r * .4}" cy="${kepala.y - r * .25}" r="${r * .28}" fill="#fff"/>
      <circle cx="${kepala.x - r * .4}" cy="${kepala.y - r * .2}" r="${r * .13}" fill="#222"/>
      <circle cx="${kepala.x + r * .4}" cy="${kepala.y - r * .2}" r="${r * .13}" fill="#222"/>
    </g>`;
  };

  const gambarLapisan = () => {
    const b = wrapPapan.getBoundingClientRect();
    lapisan.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
    const warnaUlar = ["#ef5b5b", "#9b5de5", "#00a6a6", "#f15bb5"];
    let s = "";
    Object.entries(TANGGA).forEach(([a, z]) => { const p = pusat(+a); s += gambarTangga(p, pusat(+z), p.w); });
    Object.entries(ULAR).forEach(([a, z], i) => { const p = pusat(+a); s += gambarUlar(p, pusat(+z), p.w, warnaUlar[i % 4]); });
    lapisan.innerHTML = s;
    letakkanBidak();
  };

  // ---------- Pemain ----------
  const BAWAAN = [
    { nama: "Ayah", warna: "#1e88e5" },
    { nama: "Ibu", warna: "#e91e63" },
    { nama: "Uto", warna: "#43a047" },
    { nama: "", warna: "#ff9800" },
  ];
  let st = { pemain: [], giliran: 0, selesai: false };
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
    $("kgTeks").textContent = PETAK[n - 1].k;
    const efek = $("kgEfek");
    if (TANGGA[n]) { efek.textContent = `Hebat! Naik tangga ke petak ${TANGGA[n]} 🪜`; efek.className = "kg-efek naik"; }
    else if (ULAR[n]) { efek.textContent = `Yah, turun lewat ular ke petak ${ULAR[n]} 🐍`; efek.className = "kg-efek turun"; }
    else { efek.textContent = ""; efek.className = "kg-efek"; }
    $("layarKegiatan").hidden = false;
    $("btnSudah").focus();
    $("btnSudah").onclick = () => { $("layarKegiatan").hidden = true; selesai(); };
  });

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
    for (let i = 0; i < 8; i++) { tampilDadu(1 + Math.floor(Math.random() * 6)); await tunggu(70); }
    const angka = 1 + Math.floor(Math.random() * 6);
    tampilDadu(angka); dadu.classList.remove("kocok");
    await tunggu(300);

    const p = st.pemain[st.giliran];
    const tujuan = Math.min(TOTAL, Math.max(1, p.pos) + (p.pos === 0 ? angka - 1 : angka));
    while (p.pos < tujuan) { p.pos = p.pos === 0 ? 1 : p.pos + 1; letakkanBidak(); await tunggu(260); }
    tampilDaftar();

    await tampilKegiatan(p.pos, p);
    const loncat = TANGGA[p.pos] || ULAR[p.pos];
    if (loncat) { p.pos = loncat; letakkanBidak(); await tunggu(500); }

    if (p.pos >= TOTAL) {
      st.selesai = true; simpan(); sibuk = false; tampilDaftar();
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
    st = { pemain, giliran: 0, selesai: false };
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
  buatPapan();
  tampilDadu(1);
  const lama = muat();
  if (lama && !lama.selesai) {
    st = lama; $("layarMulai").hidden = true; tampilDaftar();
    // musik baru boleh bunyi setelah layar disentuh
    document.addEventListener("pointerdown", () => { if (musikNyala) musik.play().catch(() => {}); aturMusik(); }, { once: true });
  } else { st.pemain = []; tampilFormMulai(); }
  $("btnMusik").textContent = musikNyala ? "🔊" : "🔇";

  const ro = new ResizeObserver(() => {
    const kolBaru = window.innerWidth < 600 ? 5 : 10;
    if (kolBaru !== kolom) buatPapan();
    gambarLapisan();
  });
  ro.observe(wrapPapan);
}
