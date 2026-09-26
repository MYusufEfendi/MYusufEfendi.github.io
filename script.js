// ---- typing: hero role (lang-aware, see I18N below) ----
let roles = [
  "Flutter Developer",
  "Pembangun Aplikasi Production",
  "Firebase + Maps + FCM",
  "Rilis ke Play Store & App Store",
];
const typingEl = document.getElementById("typing");
let ri = 0, ci = 0, deleting = false;
function tickRole() {
  if (!typingEl) return;
  const word = roles[ri];
  typingEl.textContent = word.slice(0, ci);
  if (!deleting && ci < word.length) { ci++; setTimeout(tickRole, 55); }
  else if (!deleting) { deleting = true; setTimeout(tickRole, 1400); }
  else if (ci > 0) { ci--; setTimeout(tickRole, 28); }
  else { deleting = false; ri = (ri + 1) % roles.length; setTimeout(tickRole, 300); }
}
tickRole();

// ---- typing: terminal last line ----
const termCmds = ["./run_portfolio --prod", "open projects/ --all", "git push origin main"];
const termEl = document.getElementById("termTyping");
let ti = 0, tj = 0, tdel = false;
function tickTerm() {
  if (!termEl) return;
  const w = termCmds[ti];
  termEl.textContent = w.slice(0, tj);
  if (!tdel && tj < w.length) { tj++; setTimeout(tickTerm, 70); }
  else if (!tdel) { tdel = true; setTimeout(tickTerm, 1800); }
  else if (tj > 0) { tj--; setTimeout(tickTerm, 30); }
  else { tdel = false; ti = (ti + 1) % termCmds.length; setTimeout(tickTerm, 400); }
}
tickTerm();

// ---- reveal on scroll ----
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---- counters ----
const cio = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, target = parseInt(el.dataset.count || "0", 10);
    if (!target) return;
    let cur = 0;
    const step = () => { cur++; el.textContent = cur + "+"; if (cur < target) setTimeout(step, 120); };
    step();
    cio.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));

// ---- project filter ----
const chips = document.querySelectorAll("#filters .chip");
const cards = document.querySelectorAll("#projGrid .card");
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    cards.forEach((card) => {
      const show = f === "all" || card.dataset.cat === f;
      card.classList.toggle("hide", !show);
      if (show) { card.classList.remove("visible"); requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add("visible"))); }
    });
  });
});

// ---- mobile nav ----
const burger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
if (burger && navLinks) {
  burger.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));
}

// ---- active nav on scroll ----
const sections = ["projects", "indie", "skills", "about", "contact"];
const navAnchors = document.querySelectorAll("[data-nav]");
window.addEventListener("scroll", () => {
  const y = window.scrollY + 120;
  let current = "";
  sections.forEach((id) => {
    const s = document.getElementById(id);
    if (s && s.offsetTop <= y) current = id;
  });
  navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  document.getElementById("navbar").style.borderColor = window.scrollY > 10 ? "#2c3f63" : "";
}, { passive: true });

// ---- copy email ----
const toast = document.getElementById("toast");
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}
document.querySelectorAll("[data-copy]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault(); e.stopPropagation();
    const text = el.dataset.copy;
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => showToast(LANG === "en" ? "email copied ✓" : "email tersalin ✓")).catch(() => showToast(text));
    else showToast(text);
  });
});

// ---- year ----
document.getElementById("year").textContent = new Date().getFullYear();

// ---- year ----
document.getElementById("year").textContent = new Date().getFullYear();

// ---- i18n (ID/EN, no reload) ----
const I18N = {
  id: {
    status: "siap kerja",
    hire: "Rekrut Saya",
    hero_desc: "Saya membangun aplikasi Flutter yang <strong>dipakai harian di dunia nyata</strong> — dari operasi logistik realtime hingga layanan publik. Fokus saya: kode bersih, arsitektur scalable, dan rilis yang lolos kurasi Play Store &amp; App Store.",
    cta_projects: "Lihat Projects ↓",
    stat3: "tahun flutter*",
    micronote: "* semua klaim terverifikasi — klik store badge di tiap project",
    sec_projects_sub: "5 aplikasi production untuk perusahaan &amp; institusi — live di store, dipakai operasional harian. Klik store badge untuk verifikasi langsung.",
    d_partner: "Tulang punggung operasional logistik: pantau armada driver secara realtime di Google Maps, terima perintah instan via notifikasi FCM, dan kelola dokumen langsung dari aplikasi.",
    d_shipper: "Sisi pengirim dalam satu ekosistem logistik: buat order cargo dalam hitungan detik, tugaskan ke transporter &amp; driver terbaik, dan pantau statusnya sampai tuntas.",
    d_tasio: "Mengubah pencatatan tabungan manual jadi sistem digital realtime untuk pelajar &amp; institusi — lengkap dengan rekap unduhan, peringkat, grafik, dan filter tanggal yang bikin laporan transparan.",
    d_heyvva: "Pendamping digital ibu hamil: artikel kesehatan terkurasi sebelum, selama, dan setelah kehamilan — plus mood tracker harian dan login sekali sentuh via Google &amp; Apple.",
    d_antara: "Portal berita realtime dengan feed API dinamis — memuat artikel dengan cepat, tampil pixel-perfect dari desain Figma, dan mudah dirawat berkat MVVM + GetX.",
    sec_indie_sub: "Produk mandiri di bawah label <strong>Langit Biru Dev</strong> — saya bangun, publikasikan, dan monetisasi sendiri. Semuanya live dan terverifikasi di Play Store.",
    d_ujian: "Ubah satu HP jadi server ujian digital: peserta join via browser di WiFi/LAN yang sama — tanpa server cloud, tanpa biaya langganan. Ideal untuk sekolah, bimbel, dan lab komputer.",
    u_f1: "Soal PG + import bank soal Excel",
    u_f2: "Nilai otomatis → export Excel",
    u_f3: "Lobby + approval peserta manual",
    u_f4: "Deteksi pelanggaran + auto-lock",
    d_gps: "Dokumentasi lapangan anti-repot: setiap foto otomatis tertanam koordinat GPS di EXIF — tersimpan 100% lokal, tanpa iklan, tanpa upload. Bukti lokasi yang selalu siap dibagikan.",
    g_f1: "GPS otomatis → tertanam di EXIF",
    g_f2: "Kontrol pro: resolusi / fokus / flash",
    g_f3: "Galeri + koordinat + share instan",
    g_f4: "Bilingual ID / EN",
    d_kembalian: "Kasir anti-salah-hitung: ketik total &amp; bayar, kembalian plus rincian pecahan optimal langsung tampil. Ringan, dwibahasa, nyaman dipakai seharian dengan dark/light theme.",
    k_f1: "Kembalian instan Rupiah",
    k_f2: "Breakdown pecahan optimal",
    k_f3: "Dark / light theme",
    k_f4: "Multi-language",
    d_antrian: "Ruang tunggu tanpa drama: satu aplikasi mengatur banyak loket sekaligus — ambil nomor, panggil, lewati, panggil ulang — tampil otomatis di Smart TV. Tanpa internet, tanpa langganan bulanan.",
    a_f1: "Multi loket + display TV",
    a_f2: "Ambil / panggil / skip / recall",
    a_f3: "Prefix &amp; digit custom + bell",
    a_f4: "Operator + display via browser",
    indie_verify: "verifikasi: <a class='c-green' href='https://play.google.com/store/apps/developer?id=Langit+Biru+Dev' target='_blank' rel='noopener'>play.google.com/store/apps/developer?id=Langit+Biru+Dev →</a>",
    sec_skills_sub: "Senjata utama untuk mengubah ide menjadi aplikasi production.",
    sk1: "Aplikasi cross-platform",
    sk2: "Manajemen state",
    sk3: "Arsitektur",
    sk5: "Tracking realtime &amp; push",
    sk6: "UI pixel-perfect",
    sk7: "Integrasi",
    about: "<span class='c-green'>➜</span> <span class='c-dim'>~</span> whoami --long <br /> <span class='c-dim'>></span> Saya developer production, bukan developer demo. Setiap aplikasi di halaman ini <span class='c-green'>live, dipakai pengguna nyata</span>, dan lolos kurasi <span class='c-yellow'>Play Store / App Store</span>. Spesialisasi saya: mengubah desain Figma jadi kode Flutter yang bersih, mengintegrasikan Firebase, FCM, Crashlytics, dan Maps realtime — lalu mengantarnya sampai rilis.",
    sec_contact_sub: "Punya ide aplikasi, butuh developer Flutter, atau mau lisensi produk digital saya? Respons cepat via email / WA — mari diskusi.",
    roles: ["Flutter Developer", "Pembangun Aplikasi Production", "Firebase + Maps + FCM", "Rilis ke Play Store & App Store"],
  },
  en: {
    status: "open to work",
    hire: "Hire Me",
    hero_desc: "I build Flutter apps that <strong>run real-world errands every day</strong> — from realtime logistics operations to public services. My focus: clean code, scalable architecture, and releases that pass Play Store &amp; App Store review.",
    cta_projects: "View Projects ↓",
    stat3: "years of flutter*",
    micronote: "* every claim is verifiable — click the store badge on each project",
    sec_projects_sub: "5 production apps for companies &amp; institutions — live on the stores, running daily operations. Click any store badge to verify.",
    d_partner: "The backbone of logistics operations: track your driver fleet live on Google Maps, receive instant orders via FCM notifications, and manage documents right from the app.",
    d_shipper: "The shipper side of one logistics ecosystem: create cargo orders in seconds, assign them to the best transporters &amp; drivers, and track every status to completion.",
    d_tasio: "Turns manual savings records into a realtime digital system for students &amp; institutions — with downloadable recaps, rankings, charts, and date filters that make every report transparent.",
    d_heyvva: "A digital companion for moms-to-be: curated health articles before, during, and after pregnancy — plus a daily mood tracker and one-tap login with Google &amp; Apple.",
    d_antara: "A realtime news portal with a dynamic API feed — loads articles fast, looks pixel-perfect from Figma designs, and stays maintainable with MVVM + GetX.",
    sec_indie_sub: "Self-published products under the <strong>Langit Biru Dev</strong> label — built, published, and monetized solo. All live and verified on the Play Store.",
    d_ujian: "Turn a single phone into a digital exam server: participants join via browser over the same WiFi/LAN — no cloud server, no subscription fees. Ideal for schools, tutoring centers, and computer labs.",
    u_f1: "Multiple-choice + Excel question import",
    u_f2: "Auto grading → Excel export",
    u_f3: "Lobby + manual participant approval",
    u_f4: "Violation detection + auto-lock",
    d_gps: "Hassle-free field documentation: every photo gets GPS coordinates embedded in EXIF automatically — stored 100% locally, no ads, no uploads. Location proof, always ready to share.",
    g_f1: "Auto GPS → embedded in EXIF",
    g_f2: "Pro controls: resolution / focus / flash",
    g_f3: "Gallery + coordinates + instant share",
    g_f4: "Bilingual ID / EN",
    d_kembalian: "A cashier that never miscalculates: type the total &amp; payment, and the change plus optimal denomination breakdown appears instantly. Lightweight, bilingual, comfortable all day with dark/light themes.",
    k_f1: "Instant Rupiah change",
    k_f2: "Optimal denomination breakdown",
    k_f3: "Dark / light theme",
    k_f4: "Multi-language",
    d_antrian: "Waiting rooms without the drama: one app runs multiple counters at once — take a number, call, skip, recall — shown automatically on the waiting-room Smart TV. No internet, no monthly fees.",
    a_f1: "Multi-counter + TV display",
    a_f2: "Take / call / skip / recall",
    a_f3: "Custom prefix &amp; digits + bell",
    a_f4: "Operator + display via browser",
    indie_verify: "verify: <a class='c-green' href='https://play.google.com/store/apps/developer?id=Langit+Biru+Dev' target='_blank' rel='noopener'>play.google.com/store/apps/developer?id=Langit+Biru+Dev →</a>",
    sec_skills_sub: "The core arsenal for turning ideas into production apps.",
    sk1: "Cross-platform apps",
    sk2: "State management",
    sk3: "Architecture",
    sk5: "Realtime tracking &amp; push",
    sk6: "Pixel-perfect UI",
    sk7: "Integration",
    about: "<span class='c-green'>➜</span> <span class='c-dim'>~</span> whoami --long <br /> <span class='c-dim'>></span> I am a production developer, not a demo developer. Every app on this page is <span class='c-green'>live, used by real users</span>, and approved through <span class='c-yellow'>Play Store / App Store</span> review. My specialty: turning Figma designs into clean Flutter code, wiring up Firebase, FCM, Crashlytics, and realtime Maps — then shipping it to release.",
    sec_contact_sub: "Have an app idea, need a Flutter developer, or want to license my digital products? Fast response via email / WA — let us talk.",
    roles: ["Flutter Developer", "Production App Builder", "Firebase + Maps + FCM", "Shipped to Play Store & App Store"],
  },
};

let LANG = "id";
try { LANG = localStorage.getItem("yusufspace_lang") || "id"; } catch (e) { LANG = "id"; }
if (!I18N[LANG]) LANG = "id";

function setLang(l) {
  if (!I18N[l]) return;
  LANG = l;
  try { localStorage.setItem("yusufspace_lang", l); } catch (e) {}
  document.documentElement.lang = l === "en" ? "en" : "id";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = I18N[l][el.dataset.i18n];
    if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll("#langToggle button").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === l);
  });
  roles = I18N[l].roles; ri = 0; ci = 0; deleting = false;
}

document.querySelectorAll("#langToggle button").forEach((b) => {
  b.addEventListener("click", () => setLang(b.dataset.lang));
});
setLang(LANG);
