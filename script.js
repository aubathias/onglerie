'use strict';

/* ── Data ── */
const SVG = {
  nail:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C8.13 2 5 5.13 5 9c0 3.87 3 7 7 10 4-3 7-6.13 7-10 0-3.87-3.13-7-7-7z"/></svg>`,
  massage:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  soin:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  arrow:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  star:`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  check:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
};

const SERVICES = [
  {id:1,cat:'nail',name:'Pose complète gel',desc:'Gel sur ongles naturels, forme et couleur au choix. Finition brillante ou mate.',price:55,dur:'1h 15'},
  {id:2,cat:'nail',name:'Remplissage gel',desc:'Remplissage repousse, retouche couleur, finition soignée.',price:38,dur:'45 min'},
  {id:3,cat:'nail',name:'Nail art créatif',desc:'Motifs, strass, dégradés, french revisitée — décoration sur-mesure.',price:15,dur:'20 min'},
  {id:4,cat:'nail',name:'Semi-permanent',desc:'Vernis longue tenue 2 à 3 semaines, séchage UV, large choix de teintes.',price:35,dur:'50 min'},
  {id:5,cat:'massage',name:'Massage relaxant',desc:'Massage à l\'huile chaude, techniques suédoises, détente totale du corps.',price:70,dur:'1h'},
  {id:6,cat:'massage',name:'Pierres chaudes',desc:'Basalte chauffé combiné au massage profond. Dénoue les tensions musculaires.',price:85,dur:'1h 15'},
  {id:7,cat:'massage',name:'Dos et nuque',desc:'Ciblé sur les zones de tension : dos, épaules, nuque. Format pause déjeuner.',price:45,dur:'30 min'},
  {id:8,cat:'massage',name:'Réflexologie plantaire',desc:'Stimulation des points réflexes du pied pour un bien-être global.',price:55,dur:'45 min'},
  {id:9,cat:'soin',name:'Soin visage éclat',desc:'Nettoyage, gommage, masque et hydratation profonde. Peau lumineuse.',price:60,dur:'50 min'},
  {id:10,cat:'soin',name:'Gommage corps',desc:'Exfoliation au sucre et huiles essentielles, suivie d\'une hydratation.',price:50,dur:'40 min'},
  {id:11,cat:'soin',name:'Enveloppement détox',desc:'Argile verte et algues marines. Purifie, draine et tonifie.',price:75,dur:'1h'},
  {id:12,cat:'soin',name:'Forfait Éclat Total',desc:'Manucure + massage relaxant + soin visage. La combinaison idéale.',price:140,dur:'2h 30'},
];

const REVIEWS = [
  {name:'Sophie M.',ini:'S',svc:'Pose gel + Nail art',txt:'Un vrai moment de bonheur. Le résultat est magnifique et tient longtemps. L\'équipe est aux petits soins — je recommande sans hésiter à toutes mes amies.'},
  {name:'Claire D.',ini:'C',svc:'Massage pierres chaudes',txt:'Sortie comme sur un nuage. L\'ambiance est incroyable, la masseuse a des mains en or. C\'est devenu mon rituel mensuel indispensable.'},
  {name:'Amina K.',ini:'A',svc:'Forfait Éclat Total',txt:'Le forfait complet est une merveille. Deux heures trente de pur bonheur. Le rapport qualité-prix est imbattable dans le quartier.'},
];

const CATS = [{k:'all',l:'Tout voir'},{k:'nail',l:'Onglerie'},{k:'massage',l:'Massages'},{k:'soin',l:'Soins'}];
const MO = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
const DN = ['Lu','Ma','Me','Je','Ve','Sa','Di'];
const TIME_SLOTS = ['09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00'];

/* ── State ── */
let curCat = 'all';
let BK = { step:1, srv:null, date:null, time:null, mo:new Date().getMonth(), yr:new Date().getFullYear() };

/* ── Marquee ── */
(function initMarquee(){
  const items = ['Onglerie créative','Massages bien-être','Produits naturels','Pierres chaudes','Nail art sur-mesure','Réflexologie','Soins visage','Semi-permanent','Détente absolue','Vernis longue tenue'];
  const html = items.map(t => `<span class="marquee-item">${t}<span class="marquee-sep" aria-hidden="true"></span></span>`).join('');
  const track = document.getElementById('mqTrack');
  track.innerHTML = html.repeat(4);
})();

/* ── Services ── */
function initFilters(){
  const el = document.getElementById('srvFilters');
  el.innerHTML = CATS.map(c =>
    `<button class="filt ${c.k==='all'?'on':''}" data-f="${c.k}" aria-pressed="${c.k==='all'}">${c.l}</button>`
  ).join('');
  el.addEventListener('click', e => {
    const b = e.target.closest('.filt');
    if(!b) return;
    el.querySelectorAll('.filt').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed','false'); });
    b.classList.add('on'); b.setAttribute('aria-pressed','true');
    curCat = b.dataset.f;
    renderServices();
  });
}

function renderServices(){
  const list = curCat === 'all' ? SERVICES : SERVICES.filter(s => s.cat === curCat);
  const grid = document.getElementById('srvGrid');
  grid.innerHTML = list.map((s, i) => `
    <article class="srv-card reveal d${(i%4)+1}" role="listitem">
      <div class="srv-accent ${s.cat}" aria-hidden="true"></div>
      <div class="srv-body">
        <div class="srv-icon ${s.cat}" aria-hidden="true">${SVG[s.cat]}</div>
        <div class="srv-name">${s.name}</div>
        <div class="srv-desc">${s.desc}</div>
      </div>
      <div class="srv-foot">
        <div>
          <div class="srv-price">${s.price}\u202F€</div>
          <div class="srv-dur">${s.dur}</div>
        </div>
        <button class="srv-btn" onclick="quickBook(${s.id})" aria-label="Réserver ${s.name}">${SVG.arrow}</button>
      </div>
    </article>`
  ).join('');
  observeReveal();
}

/* ── Reviews ── */
function renderReviews(){
  document.getElementById('revGrid').innerHTML = REVIEWS.map((r, i) => `
    <article class="rev-card reveal d${i+1}" role="listitem" aria-label="Avis de ${r.name}">
      <div class="rev-quote" aria-hidden="true">\u201C</div>
      <div class="rev-stars" aria-label="5 étoiles sur 5">${SVG.star.repeat(5)}</div>
      <p class="rev-text">${r.txt}</p>
      <div class="rev-author">
        <div class="rev-avatar" aria-hidden="true">${r.ini}</div>
        <div>
          <div class="rev-name">${r.name}</div>
          <div class="rev-svc">${r.svc}</div>
        </div>
        <div class="rev-verified" aria-label="Avis vérifié">
          ${SVG.check} Vérifié
        </div>
      </div>
    </article>`
  ).join('');
}

/* ── Booking — Services ── */
function renderBkServices(){
  document.getElementById('bkSrvList').innerHTML = SERVICES.map(s => `
    <div class="bk-srv ${BK.srv?.id===s.id?'picked':''}"
         onclick="pickService(${s.id})"
         role="radio" aria-checked="${BK.srv?.id===s.id}"
         tabindex="0"
         onkeydown="if(event.key==='Enter'||event.key===' ')pickService(${s.id})">
      <div class="bk-srv-ico" style="background:${{nail:'var(--c-warm-6)',massage:'var(--c-sage-5)',soin:'var(--c-rose-5)'}[s.cat]};color:${{nail:'var(--c-warm)',massage:'var(--c-sage)',soin:'var(--c-rose)'}[s.cat]}" aria-hidden="true">${SVG[s.cat]}</div>
      <div>
        <div class="bk-srv-name">${s.name}</div>
        <div class="bk-srv-meta">${s.dur}</div>
      </div>
      <div class="bk-srv-price">${s.price}\u202F€</div>
    </div>`
  ).join('');
}

function pickService(id){
  BK.srv = SERVICES.find(s => s.id === id);
  renderBkServices();
}

function quickBook(id){
  BK.srv = SERVICES.find(s => s.id === id);
  document.getElementById('booking').scrollIntoView({behavior:'smooth'});
  setTimeout(() => { renderBkServices(); goStep(2); }, 500);
}

/* ── Booking — Calendar ── */
function renderCalendar(){
  document.getElementById('calMonth').textContent = `${MO[BK.mo]} ${BK.yr}`;
  const today = new Date();
  const firstDay = new Date(BK.yr, BK.mo, 1).getDay();
  const daysInMonth = new Date(BK.yr, BK.mo+1, 0).getDate();
  const offset = firstDay === 0 ? 6 : firstDay - 1;

  let html = DN.map(d => `<div class="cal-dn" aria-hidden="true">${d}</div>`).join('');
  for(let i = 0; i < offset; i++) html += `<div class="cal-d nil" aria-hidden="true"></div>`;

  for(let d = 1; d <= daysInMonth; d++){
    const dt = new Date(BK.yr, BK.mo, d);
    const isToday = d===today.getDate() && BK.mo===today.getMonth() && BK.yr===today.getFullYear();
    const isPast = dt < new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const isOff = isPast || dt.getDay() === 0 || dt.getDay() === 1;
    const isSel = BK.date && BK.date.getDate()===d && BK.date.getMonth()===BK.mo && BK.date.getFullYear()===BK.yr;
    html += `<div class="cal-d${isToday?' today':''}${isSel?' sel':''}${isOff?' off':''}"
               onclick="${isOff?'':` pickDate(${d})`}"
               role="gridcell"
               aria-label="${d} ${MO[BK.mo]}${isToday?' (aujourd\'hui)':''}${isSel?' (sélectionné)':''}${isOff?' (indisponible)':''}"
               aria-disabled="${isOff}"
               tabindex="${isOff?-1:0}"
               onkeydown="if(!${isOff}&&(event.key==='Enter'||event.key===' '))pickDate(${d})">${d}</div>`;
  }
  document.getElementById('calGrid').innerHTML = html;
}

function pickDate(d){
  BK.date = new Date(BK.yr, BK.mo, d);
  renderCalendar();
  renderSlots();
}

function moveMo(delta){
  BK.mo += delta;
  if(BK.mo > 11){ BK.mo = 0; BK.yr++; }
  if(BK.mo < 0){ BK.mo = 11; BK.yr--; }
  renderCalendar();
}

function renderSlots(){
  const el = document.getElementById('slotsGrid');
  if(!BK.date){
    el.innerHTML = `<p style="font-size:var(--t-xs);color:var(--c-ink-4);grid-column:span 3;text-align:center;padding:var(--sp-5) 0">Sélectionnez une date</p>`;
    return;
  }
  const seed = BK.date.getDate();
  el.innerHTML = TIME_SLOTS.map((t, i) => {
    const unavail = (i + seed) % 5 === 0;
    const sel = BK.time === t;
    return `<button class="slot${unavail?' na':''}${sel?' sel':''}"
              onclick="${unavail?'':` pickSlot('${t}')`}"
              aria-label="${t}${unavail?' (indisponible)':''}${sel?' (sélectionné)':''}"
              ${unavail?'aria-disabled="true" tabindex="-1"':''}>${t}</button>`;
  }).join('');
}

function pickSlot(t){
  BK.time = t;
  renderSlots();
}

/* ── Booking — Steps ── */
function goStep(n){
  if(n === 2 && !BK.srv){ alert('Veuillez sélectionner une prestation.'); return; }
  if(n === 3 && (!BK.date || !BK.time)){ alert('Veuillez sélectionner une date et un créneau.'); return; }

  BK.step = n;
  document.querySelectorAll('.step').forEach(p => p.classList.remove('on'));
  document.getElementById('s'+n).classList.add('on');

  document.querySelectorAll('.bk-step').forEach(s => {
    const sn = +s.dataset.s;
    s.classList.remove('active','done');
    s.setAttribute('aria-selected', sn === n ? 'true' : 'false');
    if(sn === n) s.classList.add('active');
    else if(sn < n) s.classList.add('done');
  });

  if(n === 3) renderSummary();
}

function renderSummary(){
  const s = BK.srv;
  const ds = BK.date ? BK.date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}) : '';
  document.getElementById('bkSum').innerHTML = `
    <div class="sum-row"><span class="l">Prestation</span><span class="v">${s.name}</span></div>
    <div class="sum-row"><span class="l">Durée</span><span class="v">${s.dur}</span></div>
    <div class="sum-row"><span class="l">Date</span><span class="v" style="text-transform:capitalize">${ds}</span></div>
    <div class="sum-row"><span class="l">Heure</span><span class="v">${BK.time}</span></div>
    <div class="sum-row sum-total"><span class="l">Total</span><span class="v">${s.price}\u202F€</span></div>`;
}

/* ── API send (placeholder) ── */
async function sendToAPI(data){
  // Replace with: fetch('/api/bookings', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) })
  console.log('Booking payload:', JSON.stringify(data, null, 2));
  return new Promise(res => setTimeout(() => res({
    ok:true,
    id:'ECL-' + Math.random().toString(36).slice(2,10).toUpperCase()
  }), 1200));
}

async function submitBk(){
  const fn = document.getElementById('fn').value.trim();
  const ln = document.getElementById('ln').value.trim();
  const ph = document.getElementById('ph').value.trim();
  const em = document.getElementById('em').value.trim();
  if(!fn||!ln||!ph||!em){ alert('Veuillez remplir tous les champs obligatoires.'); return; }

  const btn = document.getElementById('subBtn');
  btn.textContent = 'Envoi en cours\u2026';
  btn.disabled = true;

  try {
    const res = await sendToAPI({
      service:{ id:BK.srv.id, name:BK.srv.name, price:BK.srv.price, duration:BK.srv.dur, category:BK.srv.cat },
      date: BK.date.toISOString().split('T')[0],
      time: BK.time,
      client:{ firstName:fn, lastName:ln, phone:ph, email:em, notes:document.getElementById('nt').value.trim() },
      createdAt: new Date().toISOString(),
    });

    if(res.ok){
      const ds = BK.date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
      document.getElementById('confDetails').innerHTML = `
        <div class="confirm-row"><span class="l">Référence</span><span>${res.id}</span></div>
        <div class="confirm-row"><span class="l">Prestation</span><span>${BK.srv.name}</span></div>
        <div class="confirm-row"><span class="l">Date</span><span style="text-transform:capitalize">${ds}</span></div>
        <div class="confirm-row"><span class="l">Heure</span><span>${BK.time}</span></div>
        <div class="confirm-row"><span class="l">Montant</span><span>${BK.srv.price}\u202F€</span></div>`;

      document.querySelectorAll('.step').forEach(p => p.classList.remove('on'));
      document.getElementById('s4').classList.add('on');
      document.querySelectorAll('.bk-step').forEach(s => s.classList.add('done'));
    }
  } catch(e){
    alert('Une erreur est survenue. Veuillez réessayer.');
    console.error(e);
  } finally {
    btn.textContent = 'Confirmer';
    btn.disabled = false;
  }
}

function resetBk(){
  BK = { step:1, srv:null, date:null, time:null, mo:new Date().getMonth(), yr:new Date().getFullYear() };
  document.querySelectorAll('.finput').forEach(el => el.value = '');
  renderBkServices();
  renderCalendar();
  renderSlots();
  goStep(1);
}

/* ── Scroll progress bar ── */
window.addEventListener('scroll', () => {
  const el = document.documentElement;
  const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
  document.getElementById('progress').style.width = pct + '%';
  document.getElementById('hdr').classList.toggle('pinned', window.scrollY > 50);
}, { passive: true });

/* ── Reveal on scroll ── */
function observeReveal(){
  if(!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){ e.target.classList.add('in'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin:'0px 0px -40px 0px' });
  document.querySelectorAll('.reveal:not(.in)').forEach(el => obs.observe(el));
}

/* ── Mobile menu ── */
function toggleMob(){
  const mob = document.getElementById('mob');
  const btn = document.getElementById('burgerBtn');
  const isOpen = mob.classList.toggle('open');
  mob.hidden = !isOpen;
  btn.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

/* ── Smooth anchors ── */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if(!a) return;
  const target = document.querySelector(a.getAttribute('href'));
  if(!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior:'smooth' });
});

/* ── Init ── */
initFilters();
renderServices();
renderReviews();
renderBkServices();
renderCalendar();
renderSlots();
observeReveal();
