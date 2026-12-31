const surat = {
"1708": `makasii ws mau ddi koncoku selama 3thn++ ikii aku gatauu te ngucapno yapa lagii tp intinee makasii bgt buat ws selalu ada nek aku butuh/ceritaa maaf nek aku dari dulu banyak ngerepotin ee. semoga km takde konflik lagii sm gol an e aul, trs di akhir sekolah iki semoga tmn" nde sekolah juga enak tanpa ada masalah apapun, langgeng teruss sm ukin, bahagia teruss yak. mungkin aku kdg kesel kek pas enek masalah sm aul cerito ng ak pas ws baikan kek aku dilupakan, tp engga ko poko ak liat dirimu bahagia aku seneng, 2027 be better, semoga hidup e lebih bahagiaa dri thn ikii dan semuaa impiane terwujud
if u need me i'm here for uu`,
"0904": `Thanks banget selama ini udah mau dengerin segala keluh kesah dan bebanku di tahun 2026 ini, intinya thanks for all ya. sorry juga kalau aku sering ganggu waktumu atau ada hal yang bikin kamu risih, dan mungkin kesalahanku di masa lalu sg menggores hati kecilmu itu, kan nggak ada yang tau ya hehe. tetep jadi orang baik terus yaa. semoga di tahun 2027 ini semua mimpimu pelan-pelan terwujud, makin dilancarin segala urusannya, dan sehat selalu. Happy New Year! ✨`,
"2811": `"makasii ws mw mendengarkan keluh kesahku ttg sa beat you, fadly alw, new year waktunya diriku tanpa cowo" ituu, intinee makasii bgtt buat thn 2026 semoga thn ikii semua impianmu terwujud, ntah ketrima di ptn impian, atau fotbar pas foto angkatan dengan cowo paskib ituu,thanks for everything yak dan maap nek ak ada salah kata ataupun perbuatan asekk`
};
const notes = [
["bunga","Happiness","Semoga 2027 banyak hal kecil yang bikin km senyum."],
["daun","Luck","Semoga urusan sekolah sampe akhir dilancarin semuaa."],
["plus","Health","Sehat teruss, jangan lupa makan sm istirahat."],
["hati","Love","Semoga km selalu dikelilingi orang yg baik sama kamu."],
["bintang","Dreams","Semoga impian km tercapai semuaa."],
["kado","Us","Apapun yg terjadi, jangan lupa bahagia ya"]
];
const P = {
bunga:'<circle cx="12" cy="6" r="4"/><circle cx="18" cy="11" r="4"/><circle cx="15.5" cy="17.5" r="4"/><circle cx="8.5" cy="17.5" r="4"/><circle cx="6" cy="11" r="4"/><circle cx="12" cy="12" r="3" fill="#fff7f1"/>',
hati:'<path d="M12 21C-6 9 6-2 12 7c6-9 18 2 0 14z"/>',
bintang:'<path d="M12 2l3 7h7l-5.5 4.5 2 7.500-6.500-4.500-6.500 4.500 2-7.500L2 9h7z"/>',
daun:'<circle cx="8" cy="8" r="5"/><circle cx="16" cy="8" r="5"/><circle cx="8" cy="15" r="5"/><circle cx="16" cy="15" r="5"/><path d="M11 17h2v6h-2z"/>',
plus:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
kado:'<path d="M3 8h8v4H3zm10 0h8v4h-8zM5 13h6v8H5zm8 0h6v8h-6zM11 7C3 7 6-1 12 5c6-6 9 2 1 2z"/>',
suara:'<path d="M3 9h4l6-5v16l-6-5H3z"/><path d="M16 8q4 4 0 8" fill="none" stroke="currentColor" stroke-width="2"/>',
bisu:'<path d="M3 9h4l6-5v16l-6-5H3z"/><path d="M16 9l6 6m0-6l-6 6" stroke="currentColor" stroke-width="2"/>'};
const ikonSvg = n => `<svg viewBox="0 0 24 24" width="1.2em" height="1.2em" fill="currentColor" style="vertical-align:middle;color:#c25f7d">${P[n]}</svg>`;
const $ = id => document.getElementById(id);
const pindah = id => { document.querySelectorAll("section").forEach(s => s.hidden = s.id !== id); scrollTo(0,0); };
let nama = "", teks = "", audio, timer, i = 0;

function hujan(isi, n) {
  for (let k = 0; k < n; k++) {
    const s = document.createElement("span");
    s.className = "jatuh";
    s.innerHTML = ikonSvg(isi[k % isi.length]);
    s.style.left = Math.random()*92 + "vw";
    s.style.fontSize = 18 + Math.random()*24 + "px";
    s.style.animationDuration = 2 + Math.random()*3 + "s";
    s.onanimationend = () => s.remove();
    document.body.append(s);
  }
}
const nada = [523,659,784,659,880,784,659,587,523,587,659,784,1047,880,784,0];
function bunyi() {
  const f = nada[i++ % nada.length];
  if (!f) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.frequency.value = f;
  g.gain.setValueAtTime(.1, t);
  g.gain.exponentialRampToValueAtTime(.001, t+.8);
  o.connect(g).connect(audio.destination);
  o.start(t); o.stop(t+.8);
}
$("amplop").onclick = () => {
  $("amplop").disabled = true;
  hujan(["bunga","bunga","hati"], 60);
  try {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    timer = setInterval(bunyi, 340);
    $("musik").hidden = false; $("musik").innerHTML = ikonSvg("suara");
  } catch (e) {}
  setTimeout(() => pindah("s2"), 1600);
};
$("musik").onclick = () => {
  if (timer) { clearInterval(timer); timer = null; $("musik").innerHTML = ikonSvg("bisu"); }
  else { timer = setInterval(bunyi, 340); $("musik").innerHTML = ikonSvg("suara"); }
};
$("fn").onsubmit = e => {
  e.preventDefault();
  nama = $("nm").value.trim();
  if (!nama) return;
  $("halo").textContent = "Happy New Year, " + nama + "!";
  hujan(["bunga","bintang"], 30);
  sfx(880, .3, .15);
  pindah("s3");
};
$("fp").onsubmit = e => {
  e.preventDefault();
  teks = surat[$("pin").value.trim()];
  if (!teks) { $("err").textContent = "PIN-nya salah, coba lagi ya"; sfx(160, .4, .2); return; }
  $("untuk").textContent = "For " + nama + "";
  pindah("s4");
  const huruf = Array.from(teks);
  let n = 0;
  const ketik = setInterval(() => {
    $("surat").textContent = huruf.slice(0, ++n).join("");
    if (n % 3 === 0) sfx(1500, .03, .03);
    if (n >= huruf.length) { clearInterval(ketik); $("lanjut").hidden = false; }
  }, 35);
  $("surat").onclick = () => n = huruf.length;
};
function sfx(f, d = .08, v = .08, t = 0) {
  if (!audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), m = audio.currentTime + t;
  o.type = "triangle";
  o.frequency.value = f;
  g.gain.setValueAtTime(v, m);
  g.gain.exponentialRampToValueAtTime(.001, m + d);
  o.connect(g).connect(audio.destination);
  o.start(m); o.stop(m + d);
}
const kotak = [];
function gerak() {
  for (const k of kotak) {
    k.vy += .5; k.x += k.vx; k.y += k.vy; k.vx *= .98;
    for (const l of kotak) {
      if (l === k) continue;
      const dx = k.x - l.x, dy = k.y - l.y, d = Math.hypot(dx, dy) || 1;
      if (d >= 52) continue;
      const g = (52 - d) / 2, ux = dx / d, uy = dy / d;
      k.x += ux*g; k.y += uy*g; l.x -= ux*g; l.y -= uy*g;
      k.vx += ux*g*.2; k.vy += uy*g*.2;
    }
    if (k.x < 30 || k.x > 204) { k.x = Math.max(30, Math.min(204, k.x)); k.vx *= -.6; }
    if (k.y > 266) { k.y = 266; k.vy *= -.35; k.vx *= .9; if (Math.abs(k.vy) < 1) k.vy = 0; }
    if (k.y < 45) { k.y = 45; k.vy *= -.5; }
    k.a += k.vx * 2;
    k.b.style.transform = `translate(${k.x-26}px,${k.y-26}px) rotate(${k.a}deg)`;
  }
  requestAnimationFrame(gerak);
}
function acak() {
  for (const k of kotak) { k.vx = Math.random()*20 - 10; k.vy = -8 - Math.random()*9; }
  for (let n = 0; n < 14; n++) sfx(250 + Math.random()*900, .06, .1, n*.06);
}
notes.forEach(([ikon, judul, isi]) => {
  const b = document.createElement("button");
  b.innerHTML = ikonSvg(ikon);
  b.setAttribute("aria-label", judul);
  b.onclick = () => { sfx(988, .3, .15); sfx(1319, .4, .15, .12); $("judul").innerHTML = ikonSvg(ikon) + " " + judul; $("isi").textContent = isi; $("kartu").hidden = false; };
  $("botol").append(b);
  const n = kotak.length;
  kotak.push({ b, x: 50 + n%3*66, y: 130 + Math.floor(n/3)*60, vx: 0, vy: 0, a: 0 });
});
gerak();
$("lanjut").onclick = () => { pindah("s5"); setTimeout(acak, 500); };
$("shake").onclick = () => {
  $("botol").classList.remove("kocok");
  void $("botol").offsetWidth;
  $("botol").classList.add("kocok");
  acak();
};
$("tutup").onclick = () => $("kartu").hidden = true;