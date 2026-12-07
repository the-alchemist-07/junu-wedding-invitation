/* ===================================================================
   Wedding invitation · Mohammed Junaid & Nafiya Benzy
   Edit the CONFIG below to change the date, venue link or the programme.
   =================================================================== */
const CONFIG = {
  // 26 December 2026, 11:00 AM India Standard Time
  eventStart: '2026-12-26T11:00:00+05:30',
  eventEnd: '2026-12-26T15:00:00+05:30', // used for the calendar entry only
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Fujairah+Palace+Tirur+Road+Kuttippuram+Malappuram+Kerala',
  // Programme shown in "The Day". Leave `time` empty to hide it.
  programme: [
    { time: { en: '11:00 AM', ml: 'രാവിലെ 11:00' }, title: { en: 'Guests Arrival & Welcome', ml: 'അതിഥികളുടെ ആഗമനവും സ്വാഗതവും' }, icon: 'icon-arch' },
    { time: null, title: { en: 'Wedding Ceremony', ml: 'വിവാഹ ചടങ്ങ്' }, icon: 'icon-lantern' },
    { time: null, title: { en: 'Duas & Blessings', ml: 'ദുആയും ആശീർവാദവും' }, icon: 'icon-bouquet' },
    { time: null, title: { en: 'Wedding Feast', ml: 'വിവാഹ സൽക്കാരം' }, icon: 'icon-feast' },
    { time: null, title: { en: 'Memories & Farewell', ml: 'ഓർമ്മകളും യാത്രയയപ്പും' }, icon: 'icon-rings' },
  ],
};

const I18N = {
  en: {
    tap: 'Tap to open',
    bismillahEn: 'In the name of Allah,<br>the Most Beneficent &amp; Merciful',
    groom: 'Mohammed Junaid', bride: 'Nafiya Benzy',
    invite: 'We invite you to<br>celebrate our wedding',
    month: 'December', weekday: 'Saturday', heldAt: 'To be held at',
    venueShort: 'Fujairah Palace,<br>Kuttippuram',
    countdown: 'Countdown', until: 'Until 26 December 2026',
    days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds',
    today: 'Today is the day!<br>Alhamdulillah', after: 'Alhamdulillah —<br>thank you for celebrating with us',
    story: 'Our Story',
    story1: 'Some stories are written long before they begin. By the will of Allah, two paths that were always meant to meet have found each other.',
    story2: 'What began with the blessings of our families has grown into a promise of companionship, kindness and faith.',
    story3: 'With hearts full of gratitude, we are ready to begin our greatest journey yet — a lifetime together, under His mercy.',
    verse: '“And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.”',
    verseRef: 'The Qur’an, Ar-Rum 30:21 · Sahih International',
    celebration: 'The Celebration', ceremony: 'Wedding Ceremony',
    venueName: 'Fujairah Palace', venueAddr: 'Tirur Road · Kuttippuram',
    celebrationDesc: 'Join us as Mohammed Junaid and Nafiya Benzy begin their life together, surrounded by the love and duas of family and friends.',
    fullDate: 'Saturday, 26 December 2026', time: '11:00 AM onwards', viewMap: 'View on map',
    theDay: 'The Day', program: 'Program&nbsp;&nbsp;·&nbsp;&nbsp;Saturday 26 December',
    tagline: 'Our wedding day, from the first welcome to the final dua.',
    awaiting: 'Awaiting Your Presence', awaitingText: 'Your presence and duas will make our day complete.',
    invitedBy: 'Invited by', hosts: 'Mr. Ummer T &amp; Mrs. Jabeen', hostsPlace: 'Kuttippuram, Malappuram',
    brideParents: 'D/O Mr. Abdul Latheef NC &amp; Mrs. Suhra · Kizhisseri, Malappuram',
    addCal: 'Add to calendar',
  },
  ml: {
    tap: 'തുറക്കാൻ ടാപ്പ് ചെയ്യുക',
    bismillahEn: 'പരമകാരുണികനും കരുണാനിധിയുമായ<br>അല്ലാഹുവിന്റെ നാമത്തിൽ',
    groom: 'മുഹമ്മദ് ജുനൈദ്', bride: 'നഫിയ ബെൻസി',
    invite: 'ഞങ്ങളുടെ വിവാഹ ചടങ്ങിലേക്ക്<br>സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു',
    month: 'ഡിസംബർ', weekday: 'ശനിയാഴ്ച', heldAt: 'വേദി',
    venueShort: 'ഫുജൈറ പാലസ്,<br>കുറ്റിപ്പുറം',
    countdown: 'ഇനി ദിവസങ്ങൾ മാത്രം', until: '2026 ഡിസംബർ 26 വരെ',
    days: 'ദിവസം', hours: 'മണിക്കൂർ', minutes: 'മിനിറ്റ്', seconds: 'സെക്കൻഡ്',
    today: 'ഇന്നാണ് ആ ദിനം!<br>അൽഹംദുലില്ലാഹ്', after: 'അൽഹംദുലില്ലാഹ് —<br>ഞങ്ങളോടൊപ്പം ആഘോഷിച്ചതിന് നന്ദി',
    story: 'ഞങ്ങളുടെ കഥ',
    story1: 'ചില കഥകൾ തുടങ്ങുന്നതിനു മുമ്പേ എഴുതപ്പെട്ടവയാണ്. അല്ലാഹുവിന്റെ നിശ്ചയത്താൽ, കണ്ടുമുട്ടാൻ വിധിക്കപ്പെട്ട രണ്ടു വഴികൾ ഇന്ന് ഒന്നാകുന്നു.',
    story2: 'കുടുംബങ്ങളുടെ അനുഗ്രഹത്തോടെ തുടങ്ങിയ ഈ ബന്ധം, സ്നേഹത്തിന്റെയും കരുതലിന്റെയും വിശ്വാസത്തിന്റെയും വാഗ്ദാനമായി വളർന്നിരിക്കുന്നു.',
    story3: 'നന്ദി നിറഞ്ഞ ഹൃദയങ്ങളോടെ, അവന്റെ കാരുണ്യത്തിൻ തണലിൽ ഒരു ജീവിതകാലം ഒന്നിച്ചുള്ള യാത്രയ്ക്ക് ഞങ്ങൾ ഒരുങ്ങുകയാണ്.',
    verse: '“നിങ്ങൾക്ക് സമാധാനപൂർവ്വം ഒത്തുചേരാനായി നിങ്ങളിൽ നിന്നു തന്നെ അവൻ നിങ്ങൾക്ക് ഇണകളെ സൃഷ്ടിച്ചതും, നിങ്ങൾക്കിടയിൽ സ്നേഹവും കാരുണ്യവും ഉണ്ടാക്കിയതും അവന്റെ ദൃഷ്ടാന്തങ്ങളിൽ പെട്ടതാണ്.”',
    verseRef: 'വിശുദ്ധ ഖുർആൻ, അർറൂം 30:21',
    celebration: 'വിവാഹാഘോഷം', ceremony: 'വിവാഹ ചടങ്ങ്',
    venueName: 'ഫുജൈറ പാലസ്', venueAddr: 'തിരൂർ റോഡ് · കുറ്റിപ്പുറം',
    celebrationDesc: 'കുടുംബാംഗങ്ങളുടെയും സുഹൃത്തുക്കളുടെയും സ്നേഹവും പ്രാർത്ഥനയും നിറഞ്ഞ ചടങ്ങിൽ, മുഹമ്മദ് ജുനൈദും നഫിയ ബെൻസിയും പുതിയ ജീവിതത്തിലേക്ക് കാലെടുത്തുവെക്കുന്നു.',
    fullDate: '2026 ഡിസംബർ 26, ശനിയാഴ്ച', time: 'രാവിലെ 11 മണി മുതൽ', viewMap: 'മാപ്പിൽ കാണുക',
    theDay: 'ആ ദിനം', program: 'കാര്യപരിപാടി · ശനി, ഡിസംബർ 26',
    tagline: 'ആദ്യ സ്വാഗതം മുതൽ അവസാന ദുആ വരെ, ഞങ്ങളുടെ വിവാഹ ദിനം.',
    awaiting: 'നിങ്ങളുടെ സാന്നിധ്യം പ്രതീക്ഷിക്കുന്നു', awaitingText: 'നിങ്ങളുടെ സാന്നിധ്യവും പ്രാർത്ഥനയും ഞങ്ങളുടെ ഈ ദിനം പൂർണ്ണമാക്കും.',
    invitedBy: 'ക്ഷണിക്കുന്നത്', hosts: 'ഉമ്മർ ടി &amp; ജബീൻ', hostsPlace: 'കുറ്റിപ്പുറം, മലപ്പുറം',
    brideParents: 'അബ്ദുൽ ലത്തീഫ് എൻ.സി &amp; സുഹ്റ ദമ്പതികളുടെ മകൾ · കിഴിശ്ശേരി, മലപ്പുറം',
    addCal: 'കലണ്ടറിൽ ചേർക്കുക',
  },
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lang = 'en';
try { const saved = localStorage.getItem('inv-lang'); if (saved && I18N[saved]) lang = saved; } catch (e) {}

/* ---------- language ---------- */
function applyLang(l) {
  lang = l;
  document.documentElement.lang = l;
  $$('[data-i18n]').forEach((el) => { const v = I18N[l][el.dataset.i18n]; if (v != null) el.innerHTML = v; });
  $$('.lang-btn').forEach((b) => { const on = b.dataset.lang === l; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); });
  buildTimeline();
  tickCountdown(true);
  try { localStorage.setItem('inv-lang', l); } catch (e) {}
}
$$('.lang-btn').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));

/* ---------- music ---------- */
const music = $('#music');
const soundBtn = $('#sound');
let fadeTimer;
function setPlaying(on) {
  soundBtn.setAttribute('aria-pressed', on);
  clearInterval(fadeTimer);
  if (on) {
    music.volume = 0;
    const p = music.play();
    if (p && p.catch) p.catch(() => soundBtn.setAttribute('aria-pressed', false));
    fadeTimer = setInterval(() => { music.volume = Math.min(0.55, music.volume + 0.03); if (music.volume >= 0.55) clearInterval(fadeTimer); }, 80);
  } else {
    fadeTimer = setInterval(() => { music.volume = Math.max(0, music.volume - 0.05); if (music.volume <= 0) { clearInterval(fadeTimer); music.pause(); } }, 50);
  }
}
soundBtn.addEventListener('click', () => setPlaying(soundBtn.getAttribute('aria-pressed') !== 'true'));
document.addEventListener('visibilitychange', () => { if (document.hidden && !music.paused) { music.pause(); music.dataset.resume = '1'; } else if (!document.hidden && music.dataset.resume) { music.play().catch(() => {}); delete music.dataset.resume; } });

/* ---------- envelope opening ---------- */
// Sequence mirrors the reference: bow pulls into a knot → ribbon slides out
// along the diagonal → flap lifts → envelope body glides down to reveal the
// invitation underneath → text fades in.
const intro = $('#intro');
let opened = false;
// deckled (hand-torn) edge for the paper flap
(function deckle() {
  const pts = ['0% 0%', '100% 0%'];
  const n = 46;
  for (let i = 1; i <= n; i++) { const t = i / n; pts.push(`${(100 - 50 * t + (Math.random() - .5) * .5).toFixed(2)}% ${(100 * t + (Math.random() - .5) * .7).toFixed(2)}%`); }
  for (let i = 1; i < n; i++) { const t = i / n; pts.push(`${(50 - 50 * t + (Math.random() - .5) * .5).toFixed(2)}% ${(100 - 100 * t + (Math.random() - .5) * .7).toFixed(2)}%`); }
  $$('.flap').forEach((f) => { f.style.clipPath = `polygon(${pts.join(',')})`; });
})();
function openInvite() {
  if (opened) return; opened = true;
  setPlaying(true);
  const at = (ms, fn) => setTimeout(fn, ms);
  intro.classList.add('untie');
  at(380, () => intro.classList.add('pull'));
  at(1700, () => intro.classList.add('lift'));
  at(2850, () => intro.classList.add('drop'));
  at(4150, () => {
    document.body.classList.remove('is-locked');
    document.body.classList.add('is-open');
    $('#controls').classList.add('is-on');
  });
  at(4700, () => { intro.classList.add('is-gone'); });
  at(5200, () => intro.remove());
}
intro.addEventListener('click', openInvite);
intro.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openInvite(); } });
window.scrollTo(0, 0);

/* ---------- countdown ---------- */
const target = new Date(CONFIG.eventStart).getTime();
const endT = new Date(CONFIG.eventEnd).getTime();
const els = { d: $('#cd-days'), h: $('#cd-hours'), m: $('#cd-mins'), s: $('#cd-secs') };
const last = {};
function setNum(key, val, force) {
  const v = String(val).padStart(2, '0');
  if (last[key] === v && !force) return;
  last[key] = v; els[key].textContent = v;
  els[key].classList.remove('tick'); void els[key].offsetWidth; els[key].classList.add('tick');
}
function tickCountdown(force) {
  const now = Date.now();
  let diff = Math.max(0, target - now);
  const done = $('#clockDone');
  if (diff === 0) {
    $$('.unit').forEach((u) => (u.hidden = true));
    done.hidden = false;
    done.innerHTML = now < endT + 6 * 3600e3 ? I18N[lang].today : I18N[lang].after;
    return;
  }
  const d = Math.floor(diff / 864e5); diff -= d * 864e5;
  const h = Math.floor(diff / 36e5); diff -= h * 36e5;
  const m = Math.floor(diff / 6e4); diff -= m * 6e4;
  const s = Math.floor(diff / 1e3);
  setNum('d', d, force); setNum('h', h, force); setNum('m', m, force); setNum('s', s, force);
}
tickCountdown(true);
setInterval(tickCountdown, 1000);

/* ---------- programme timeline ---------- */
function buildTimeline() {
  const ol = $('#timeline');
  const wasIn = new Set($$('.tl-item.in', ol).map((x) => x.dataset.i));
  ol.innerHTML = CONFIG.programme.map((it, i) => `
    <li class="tl-item ${i % 2 ? 'r' : 'l'} ${wasIn.has(String(i)) ? 'in' : ''}" data-i="${i}">
      <div class="tl-text">${it.time ? `<span class="t">${it.time[lang]}</span>` : ''}<span class="n">${it.title[lang]}</span></div>
      <svg class="tl-node" viewBox="0 0 32 30" aria-hidden="true"><use href="#heart" /></svg>
      <img class="tl-icon" src="assets/img/${it.icon}.webp" alt="" loading="lazy" />
    </li>`).join('');
  $$('.tl-item', ol).forEach((li) => io.observe(li));
}

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
$$('[data-reveal]').forEach((el) => io.observe(el));

// timeline line draws as you scroll
const tl = $('#timeline');
function drawLine() {
  const r = tl.getBoundingClientRect();
  const vh = window.innerHeight;
  const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / r.height));
  tl.style.setProperty('--line', p.toFixed(3));
}
window.addEventListener('scroll', drawLine, { passive: true });
window.addEventListener('resize', drawLine);

/* ---------- add to calendar (.ics) ---------- */
function icsDate(iso) { return new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
$('#calBtn').addEventListener('click', () => {
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Junaid & Nafiya//Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:junaid-nafiya-wedding-20261226@invite',
    'DTSTAMP:' + icsDate(new Date().toISOString()),
    'DTSTART:' + icsDate(CONFIG.eventStart),
    'DTEND:' + icsDate(CONFIG.eventEnd),
    'SUMMARY:Wedding of Mohammed Junaid & Nafiya Benzy',
    'LOCATION:Fujairah Palace\\, Tirur Road\\, Kuttippuram\\, Malappuram\\, Kerala',
    'DESCRIPTION:Wedding ceremony\\, 11 AM onwards. Map: ' + CONFIG.mapUrl,
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Wedding of Junaid & Nafiya tomorrow', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Junaid-Nafiya-Wedding.ics';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});

applyLang(lang);
drawLine();
