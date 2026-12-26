// ---------- idioma: PT / EN ----------
const T = {
  pt: {
    nav_label:'Seções', open:'abrir', c_src:'Fonte dos resultados: <a href="https://github.com/f1db/f1db" target="_blank" rel="noopener">f1db</a> (CC BY 4.0), 1984 a 1994.', r_sim:'vel. simulada', b_lead:'Pole', nav_monaco:'Mônaco 88', stage_label:'Passe o cursor sobre o retrato para ver o capacete', r_bar:'Mônaco · volta da pole', r_laps:'tempo de volta', r_map:'traçado esquemático', nav_titles:'Títulos', nav_helmets:'Capacetes', nav_chapters:'Capítulos', nav_sign:'Assinatura',
    lede:'Uma homenagem contada em resultados: onde ele largou, onde chegou e o que fez no meio.',
    f_titles:'Títulos', f_wins:'Vitórias', f_poles:'Poles', f_podiums:'Pódios',
    t_h1:'Títulos', t_h2:'mundiais.', t_first:'Primeiro título', t_bi:'Bicampeão', t_tri:'Tricampeão',
    g_h:'Onze anos,<br>um capacete.', g_p:'O amarelo com faixas verde e azul mudou de patrocinador e de equipe, nunca de cara.',
    row1:'três vezes campeão do mundo · quarenta e uma vitórias · sessenta e cinco poles · ',
    row2:'ONDE ELE LARGOU · ONDE ELE CHEGOU · ONDE ELE LARGOU · ONDE ELE CHEGOU · ',
    c_h:'Quatro perguntas.', c_p:'Cada uma vira uma tela com dados reais, com seletor de ano.',
    c1t:'Soberania na chuva', c1d:'Senna na chuva: posição, resultado e adversários em corridas molhadas.',
    c2d:'Classificação, vitórias, poles, pódios, abandonos e confrontos diretos.',
    c3t:'A arte da pole', c3d:'As 65 poles e quantas viraram vitória.', c4t:'O Rei de Mônaco', c4d:'Seis vitórias, cinco consecutivas entre 1989 e 1993.',
    soon:'dados na próxima etapa', m_s:'Mônaco', m_h:'Rei<br>do principado',
    foot:'Projeto independente, feito como homenagem e sem fins comerciais. Fotos e marcas pertencem aos seus titulares; nenhuma ligação com a família Senna, o Instituto Ayrton Senna ou a Fórmula 1.'
  },
  en: {
    nav_label:'Sections', open:'open', c_src:'Results source: <a href="https://github.com/f1db/f1db" target="_blank" rel="noopener">f1db</a> (CC BY 4.0), 1984 to 1994.', r_sim:'simulated speed', b_lead:'Pole', nav_monaco:'Monaco 88', stage_label:'Hover the portrait to see the helmet', r_bar:'Monaco · pole lap', r_laps:'lap time', r_map:'schematic layout', nav_titles:'Titles', nav_helmets:'Helmets', nav_chapters:'Chapters', nav_sign:'Signature',
    lede:'A tribute told in results: where he started, where he finished and what he did in between.',
    f_titles:'Titles', f_wins:'Wins', f_poles:'Poles', f_podiums:'Podiums',
    t_h1:'World', t_h2:'titles.', t_first:'First title', t_bi:'Two-time champion', t_tri:'Three-time champion',
    g_h:'Eleven years,<br>one helmet.', g_p:'The yellow with green and blue stripes changed sponsors and teams, never its face.',
    row1:'three-time world champion · forty-one wins · sixty-five poles · ',
    row2:'WHERE HE STARTED · WHERE HE FINISHED · WHERE HE STARTED · WHERE HE FINISHED · ',
    c_h:'Four questions.', c_p:'Each one becomes a screen with real data and a year selector.',
    c1t:'Supremacy in the rain', c1d:'Senna in the rain: position, result and rivals in wet races.',
    c2d:'Standings, wins, poles, podiums, retirements and head-to-head results.',
    c3t:'The art of the pole', c3d:'The 65 poles and how many became wins.', c4t:'The King of Monaco', c4d:'Six wins, five in a row between 1989 and 1993.',
    soon:'data in the next stage', m_s:'Monaco', m_h:'King<br>of the principality',
    foot:'Independent project, made as a tribute and not for profit. Photos and trademarks belong to their owners; no affiliation with the Senna family, the Instituto Ayrton Senna or Formula 1.'
  }
};
const STEPS = {
  pt: [
    ['Classificação em Mônaco','Senna vai à pista com a McLaren em 1988. Ele usa pneus de corrida, o que permite dar muitas voltas seguidas.'],
    ['Uma volta melhor que a outra','A cada passagem o tempo cai. Em certo momento, ele está a mais de dois segundos de todo mundo.'],
    ['Cada vez mais rápido','Ele continua baixando o tempo, e o circuito de rua, sem margem para erro, não o faz recuar.'],
    ['Como sobre trilhos','Depois, Senna diria que o circuito era "um túnel" para ele e que era como estar sobre trilhos.'],
    ['1,427 segundo','A pole sai em 1min23s998. Prost, na mesma McLaren, fez 1min25s425. Senna disse ter percebido que era demais e voltou aos boxes.']
  ],
  en: [
    ['Monaco qualifying','Senna takes the McLaren out in 1988. He uses race tyres, which lets him run many laps in a row.'],
    ['Each lap better than the last','Every time past the line the time drops. At one point he is more than two seconds clear of everyone.'],
    ['Faster and faster','He keeps taking time off, on a street circuit with no room for error, and does not back off.'],
    ['Like being on rails','Senna would later say the circuit was "a tunnel" for him and that it felt like being on rails.'],
    ['1.427 seconds','Pole is 1m23.998s. Prost, in the same McLaren, did 1m25.425s. Senna said he realised it was too much and drove back to the pits.']
  ]
};
const TITLE = { pt:'Senna — uma homenagem em dados', en:'Senna — a tribute in data' };
function setLang(l) {
  const d = T[l];
  document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
  document.title = TITLE[l];
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = d[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = d[el.dataset.i18nHtml]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', d[el.dataset.i18nAria]));
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  try { localStorage.setItem('senna-lang', l); } catch (e) {}
  if (typeof paint === 'function') requestAnimationFrame(paint);   // as faixas mudam de largura
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
let startLang = 'pt';
try { startLang = localStorage.getItem('senna-lang') || ((navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en'); } catch (e) {}

// ---------- seção da assinatura: faixas de texto e traço ligados ao scroll ----------
const sign = document.getElementById('assinatura');
const ink = document.getElementById('ink');
const row1 = document.getElementById('row1'), row2 = document.getElementById('row2');
let ticking = false;
function paint() {
  const r = sign.getBoundingClientRect();
  const total = r.height - innerHeight;
  const raw = Math.min(1, Math.max(0, -r.top / total));
  const p = Math.min(1, Math.max(0, (raw - .12) / .62));
  ink.style.setProperty('--p', p.toFixed(4));
  const w1 = row1.scrollWidth / 2, w2 = row2.scrollWidth / 2;
  row1.style.transform = `translateX(${(-raw * w1 * .9).toFixed(1)}px)`;
  row2.style.transform = `translateX(${(-w2 + raw * w2 * .9).toFixed(1)}px)`;
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
addEventListener('resize', paint);
document.fonts.ready.then(paint); paint();

setLang(startLang);

// ---------- hero: cena do Unicorn Studio (SDK oficial local; a foto estática fica de reserva) ----------
(function(){
  const uni=document.getElementById('uni');
  if(!uni || !matchMedia('(hover:hover)').matches) return;
  uni.classList.add('ready');
  import('./js/unicorn/unicornStudio.js')
    .then(sdk=>sdk.init())
    .then(sc=>{ console.log('[senna] cenas do Unicorn:',sc); if(sc&&sc.length) setTimeout(()=>document.getElementById('stage').classList.add('live'),700); })
    .catch(e=>console.warn('[senna] Unicorn Studio nao carregou:',e));
})();

// ---------- rastro do cursor: amarelo, verde e azul ----------
(function () {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.id = 'trail'; document.body.appendChild(c);
  const x = c.getContext('2d'); let w, h, dpr, pts = [], run = false, last = 0;
  const COLORS = ['#ffd500', '#00a651', '#2a6fdb'], LIFE = 700, FOLLOW = .32;
  let tx = 0, ty = 0, hx = 0, hy = 0, has = false;
  function size() { dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); addEventListener('resize', size);
  function kick() { if (!run) { run = true; last = performance.now(); requestAnimationFrame(tick); } }
  addEventListener('pointermove', e => {
    tx = e.clientX; ty = e.clientY;
    if (!has) { hx = tx; hy = ty; has = true; }
    kick();
  }, { passive: true });
  document.addEventListener('pointerleave', () => { has = false; });
  // curva suave pelos pontos médios de cada trecho
  function stroke(off, color, now) {
    const n = pts.length; if (n < 3) return;
    x.strokeStyle = color; x.lineCap = 'round'; x.lineJoin = 'round';
    for (let i = 2; i < n; i++) {
      const a = pts[i - 2], b = pts[i - 1], p = pts[i], f = i / n, age = (now - p.t) / LIFE;
      if (age >= 1) continue;
      const m1x = (a.x + b.x) / 2, m1y = (a.y + b.y) / 2, m2x = (b.x + p.x) / 2, m2y = (b.y + p.y) / 2;
      const dx = p.x - a.x, dy = p.y - a.y, d = Math.hypot(dx, dy) || 1, ox = -dy / d * off * f, oy = dx / d * off * f;
      x.globalAlpha = Math.pow(1 - age, 1.4) * .95; x.lineWidth = .6 + 2.4 * f * (1 - age);
      x.beginPath(); x.moveTo(m1x + ox, m1y + oy); x.quadraticCurveTo(b.x + ox, b.y + oy, m2x + ox, m2y + oy); x.stroke();
    }
  }
  function tick(now) {
    const dt = Math.min(48, now - last); last = now;
    if (has) {
      const k = 1 - Math.pow(1 - FOLLOW, dt / 16.67);
      hx += (tx - hx) * k; hy += (ty - hy) * k;
      const q = pts[pts.length - 1];
      if (!q || Math.hypot(hx - q.x, hy - q.y) > .4) pts.push({ x: hx, y: hy, t: now });
    }
    pts = pts.filter(p => now - p.t < LIFE);
    x.clearRect(0, 0, w, h);
    if (pts.length > 2) {
      stroke(-4.6, COLORS[2], now); stroke(0, COLORS[1], now); stroke(4.6, COLORS[0], now);
      const q = pts[pts.length - 1]; x.globalAlpha = 1; x.fillStyle = '#ffd500';
      x.beginPath(); x.arc(q.x, q.y, 4, 0, 6.2832); x.fill();
    }
    const moving = has && Math.hypot(tx - hx, ty - hy) > .4;
    if (pts.length || moving) requestAnimationFrame(tick); else { run = false; x.clearRect(0, 0, w, h); }
  }
})();

// ---------- Mônaco 1988: a volta da pole contada pelo scroll ----------
(function () {
  const sec = document.getElementById('monaco88'); if (!sec) return;
  const order = document.getElementById('order'), lapsEl = document.getElementById('laps'), gfill = document.getElementById('gfill');
  const nt = document.getElementById('nt'), nx = document.getElementById('nx'), rp = document.getElementById('rp');
  const trk = document.getElementById('trk'), done = document.getElementById('trkdone');
  const dS = document.getElementById('dotS'), halo = document.getElementById('halo');
  const kmh = document.getElementById('kmh'), needle = document.getElementById('gneedle'), dots = document.querySelectorAll('#odots i');
  const fin = document.getElementById('finale'), bs = document.getElementById('bs');
  const len = trk.getTotalLength(), LAP_MS = 83998;

  // velocímetro: marcas e números (0 a 320 km/h, arco de 270 graus)
  const ticks = document.getElementById('gticks'); let tk = '';
  for (let v = 0; v <= 320; v += 20) {
    const a = (-225 + v / 320 * 270) * Math.PI / 180, major = v % 80 === 0, r1 = major ? 98 : 102, r2 = 112;
    const x1 = 120 + Math.cos(a) * r1, y1 = 120 + Math.sin(a) * r1, x2 = 120 + Math.cos(a) * r2, y2 = 120 + Math.sin(a) * r2;
    tk += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${v >= 280 ? '#ff3b30' : 'rgba(243,241,232,.5)'}" stroke-width="${major ? 2.2 : 1.2}"/>`;
    if (major) { const tx = 120 + Math.cos(a) * 82, ty = 120 + Math.sin(a) * 82 + 4; tk += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#f3f1e8" font-size="12" font-weight="700" text-anchor="middle">${v}</text>`; }
  }
  ticks.innerHTML = tk;

  // perfil de velocidade (simulado a partir da curvatura do desenho do traçado)
  const N = 500, pts = [], prof = [];
  for (let k = 0; k < N; k++) pts.push(trk.getPointAtLength(k / N * len));
  const curv = pts.map((_, k) => { const w = 5, a = pts[(k - w + N) % N], b = pts[k], c = pts[(k + w) % N];
    let d = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(b.y - a.y, b.x - a.x); d = Math.atan2(Math.sin(d), Math.cos(d)); return Math.abs(d); });
  for (let k = 0; k < N; k++) { let s = 0; for (let j = -12; j <= 12; j++) s += curv[(k + j + N) % N]; prof.push(s / 25); }
  const pmax = Math.max(...prof);
  const speedAt = pos => { const k = Math.floor(Math.min(.9999, Math.max(0, pos)) * N); return 85 + (1 - Math.min(1, prof[k] / (pmax * .8))) * 205; };
  let shown = 0;

  const STEP_AT = [0, .2, .42, .66, .82];
  const END = .8; // fim da volta; depois entra o SENNA
  let cur = -1, curLang = null;
  const fmt = ms => { const s = ms / 1000, m = Math.floor(s / 60); return m + ':' + (s - m * 60).toFixed(3).padStart(6, '0'); };
  function renderOrder(i) {
    const rows = [['Senna', 1, '1:23.998'], ['Prost', 0, '1:25.425']];
    order.innerHTML = rows.map((r, k) => `<li class="${r[1] ? 'me' : ''}"><span>${String(k + 1).padStart(2, '0')}</span>${r[0]}${i >= 4 ? `<small>${r[2]}</small>` : ''}</li>`).join('');
  }
  function renderText(i) {
    const lang = document.documentElement.lang.startsWith('pt') ? 'pt' : 'en';
    nt.textContent = STEPS[lang][i][0]; nx.textContent = STEPS[lang][i][1];
  }
  const ease = t => t * t * (3 - 2 * t);
  function update() {
    const r = sec.getBoundingClientRect(), total = r.height - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / total));
    let i = 0; STEP_AT.forEach((s, k) => { if (p >= s) i = k; });
    const lang = document.documentElement.lang;
    if (i !== cur || lang !== curLang) { cur = i; curLang = lang; renderOrder(i); renderText(i); dots.forEach((d, k) => d.classList.toggle('on', k <= i)); }
    const lp = Math.min(1, p / END);
    lapsEl.textContent = fmt(lp * LAP_MS);
    rp.style.width = (p * 100).toFixed(1) + '%';
    const pos = lp >= .999 ? .9999 : lp;
    const pS = trk.getPointAtLength(pos * len);
    dS.setAttribute('cx', pS.x); dS.setAttribute('cy', pS.y); halo.setAttribute('cx', pS.x); halo.setAttribute('cy', pS.y);
    done.setAttribute('stroke-dasharray', `${(lp * 1000).toFixed(1)} 1000`);
    const target = p <= 0 ? 0 : (lp >= 1 ? 0 : speedAt(pos)); shown += (target - shown) * .3;
    const v = Math.round(shown); kmh.textContent = v;
    needle.style.transform = `rotate(${-135 + Math.min(320, v) / 320 * 270}deg)`;
    gfill.setAttribute('stroke-dasharray', `${Math.min(100, v / 320 * 100).toFixed(1)} 100`);
    // SENNA gigante entra no fim da volta
    const f = ease(Math.min(1, Math.max(0, (p - END) / .16)));
    fin.style.opacity = f; fin.style.visibility = f > 0 ? 'visible' : 'hidden';
    bs.style.transform = `translateY(${((1 - f) * 38).toFixed(1)}%) scale(${(.9 + .1 * f).toFixed(3)})`;
    fin.style.setProperty('--f', f.toFixed(3)); sec.classList.toggle('fin', f > .4);
  }
  let tkk = false;
  addEventListener('scroll', () => { if (!tkk) { tkk = true; requestAnimationFrame(() => { update(); tkk = false; }); } }, { passive: true });
  addEventListener('resize', update);
  new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  update();
})();

// ---------- análises com dados (1984-1994) e seletor de ano ----------
(function () {
  const D = window.SENNA; if (!D) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const YEARS = Array.from({ length: 11 }, (_, i) => 1984 + i);
  const TX = {
    pt: { all: 'Todos', yr: 'Ano', races: 'corridas', wins: 'vitórias', poles: 'poles', podiums: 'pódios', dnfs: 'abandonos', gp: 'GP', grid: 'Largada', fin: 'Chegada', dnf: 'abandonou', wet: 'chuva', mixed: 'chuva parcial', verified: 'conferida', todo: 'a conferir', src_asc: 'ayrton-senna.com', src_wiki: 'Wikipédia', v_wins: 'vitórias', v_all: 'vitórias no ano', q_leg3: 'vitórias no ano',
      r_sum: (n, w, p) => `${n} corridas molhadas ou parcialmente molhadas: ${w} vitórias (${Math.round(w / n * 100)}%) e ${p} pódios (${Math.round(p / n * 100)}%).`,
      r_note: 'Totais e critério (chuva na pista enquanto ele ainda estava na corrida) segundo ayrton-senna.com. A tabela mostra as 18 corridas que consegui identificar uma a uma; as 3 restantes dessa contagem não têm lista pública. Chegada e largada vêm do f1db.',
      r_none: 'Nenhuma corrida da lista neste ano.',
      p_none: 'Prost não correu este ano.', p_team: 'Companheiros de equipe na McLaren.', p_q: 'À frente no grid', p_f: 'À frente na chegada (os dois terminaram)', p_h: 'Confronto direto', p_sh: 'Quem teve mais em cada item',
      p_note: 'Somados só os anos em que os dois correram (1984 a 1991 e 1993).',
      q_sum: (p, w) => `${p} pole${p === 1 ? '' : 's'}, ${w} virou vitória (${p ? Math.round(w / p * 100) : 0}%).`, q_sum2: (p, w) => `${p} poles, ${w} viraram vitória (${Math.round(w / p * 100)}%).`, q_leg1: 'poles', q_leg2: 'viraram vitória', q_tot: v => `Ao todo, ${v} vitória${v === 1 ? '' : 's'} no período.`,
      m_sum: 'Seis vitórias em Mônaco: 1987 e cinco seguidas de 1989 a 1993. Largou na pole em cinco edições.', m_sel: (y) => `Mônaco ${y}`, m_nr: 'Não largou', m_pole: 'pole', m_win: 'vitória', m_dnf: 'abandonou' },
    en: { all: 'All', yr: 'Year', races: 'races', wins: 'wins', poles: 'poles', podiums: 'podiums', dnfs: 'retirements', gp: 'GP', grid: 'Grid', fin: 'Finish', dnf: 'retired', wet: 'rain', mixed: 'partly wet', verified: 'checked', todo: 'to be checked', src_asc: 'ayrton-senna.com', src_wiki: 'Wikipedia', v_wins: 'wins', v_all: 'wins in the year', q_leg3: 'wins in the year',
      r_sum: (n, w, p) => `${n} wet or partly wet races: ${w} wins (${Math.round(w / n * 100)}%) and ${p} podiums (${Math.round(p / n * 100)}%).`,
      r_note: 'Totals and criterion (rain on the track while he was still in the race) according to ayrton-senna.com. The table lists the 18 races I could identify one by one; the other 3 in that count have no public list. Grid and finish come from f1db.',
      r_none: 'No race from the list in this year.',
      p_none: 'Prost did not race this year.', p_team: 'Teammates at McLaren.', p_q: 'Ahead on the grid', p_f: 'Ahead at the flag (both finished)', p_h: 'Head to head', p_sh: 'Who had more in each category',
      p_note: 'Only years in which both raced are added up (1984 to 1991 and 1993).',
      q_sum: (p, w) => `${p} pole${p === 1 ? '' : 's'}, ${w} became a win (${p ? Math.round(w / p * 100) : 0}%).`, q_sum2: (p, w) => `${p} poles, ${w} became wins (${Math.round(w / p * 100)}%).`, q_leg1: 'poles', q_leg2: 'became wins', q_tot: v => `In total, ${v} win${v === 1 ? '' : 's'} in the period.`,
      m_sum: 'Six wins in Monaco: 1987 and five in a row from 1989 to 1993. He started from pole in five editions.', m_sel: (y) => `Monaco ${y}`, m_nr: 'Did not start', m_pole: 'pole', m_win: 'win', m_dnf: 'retired' }
  };
  const lang = () => document.documentElement.lang.startsWith('pt') ? 'pt' : 'en';
  const t = () => TX[lang()];
  const gpn = id => (D.gp[id] || { pt: id, en: id })[lang()];
  let sel = 'all', open = null;
  const yrs = sel => sel === 'all' ? YEARS : [sel];

  // seletor
  const yEl = $('#years');
  function renderYears() {
    yEl.innerHTML = ['all', ...YEARS].map(y => `<button type="button" class="${y === sel ? 'on' : ''}" data-y="${y}" aria-pressed="${y === sel}">${y === 'all' ? t().all : y}</button>`).join('');
  }
  yEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; sel = b.dataset.y === 'all' ? 'all' : +b.dataset.y; renderYears(); renderOpen(); });

  const stat = (v, l) => `<div class="st"><b>${v}</b><small>${l}</small></div>`;
  const fin = r => !r.finish ? t().dnf : (r.dnf ? `${r.finish}º (${t().dnf})` : r.finish + 'º');

  const views = {
    rain() {
      const x = t(), T = D.rainTotals, rows = D.rain.map(r => ({ ...r, rc: D.races.find(c => c.year === r.year && c.gp === r.gp) })).filter(r => r.rc);
      const list = rows.filter(r => sel === 'all' || r.year === sel).sort((a, b) => a.year - b.year);
      return `<p class="sum">${x.r_sum(T.races, T.wins, T.podiums)}</p>
        ${list.length ? `<table class="tb"><thead><tr><th>${x.yr}</th><th>${x.gp}</th><th>${x.grid}</th><th>${x.fin}</th><th></th></tr></thead><tbody>${list.map(r => `<tr class="${r.rc.finish === 1 && !r.rc.dnf ? 'win' : ''}"><td>${r.year}</td><td>${gpn(r.gp)}</td><td>${r.rc.grid || '-'}º</td><td>${fin(r.rc)}</td><td><span class="bd">${x['src_' + r.src]}</span></td></tr>`).join('')}</tbody></table>` : `<p class="muted">${x.r_none}</p>`}
        <p class="note">${x.r_note}</p>`;
    },
    prost() {
      const x = t(), ys = yrs(sel).filter(y => D.senna[y] && D.prost[y]);
      if (!ys.length) return `<p class="muted">${x.p_none}</p>`;
      const sum = (o, k) => ys.reduce((a, y) => a + (o[y][k] || 0), 0), hs = k => ys.reduce((a, y) => a + (D.h2h[y] ? D.h2h[y][k] : 0), 0);
      const items = [['wins', x.wins], ['poles', x.poles], ['podiums', x.podiums], ['dnfs', x.dnfs]];
      const bars = items.map(([k, l]) => { const a = sum(D.senna, k), b = sum(D.prost, k), mx = Math.max(a, b, 1);
        return `<div class="vs"><span class="vl">${l}</span><div class="vb"><i class="sn" style="width:${a / mx * 100}%"></i><em>${a}</em></div><div class="vb"><i class="pr" style="width:${b / mx * 100}%"></i><em>${b}</em></div></div>`; }).join('');
      const tm = sel !== 'all' && D.h2h[sel] && D.h2h[sel].teammates;
      return `<div class="legend"><span class="sn">Senna</span><span class="pr">Prost</span></div><div class="vsgrid">${bars}</div>
        <div class="h2"><h4>${x.p_h}</h4><p>${x.p_q}: <b>Senna ${hs('qSenna')}</b> · <b>Prost ${hs('qProst')}</b></p><p>${x.p_f}: <b>Senna ${hs('finBothSenna')}</b> · <b>Prost ${hs('finBothProst')}</b></p></div>
        <p class="note">${tm ? x.p_team + ' ' : ''}${sel === 'all' ? x.p_note : ''}</p>`;
    },
    quali() {
      const x = t(), mx = Math.max(...YEARS.map(y => D.senna[y].poles)), NOLBL = [1987, 1992, 1993, 1994];
      const cols = YEARS.map(y => { const s = D.senna[y], ph = s.poles / mx * 100, gh0 = s.poleWins / mx * 100, show = s.poleWins > 0 && !NOLBL.includes(y), gh = show ? Math.max(gh0, 11.5) : gh0;
        const inside = true, lbl = show ? `<u class="${inside ? 'in' : ''}" style="bottom:${gh}%">${s.poleWins}</u>` : '';
        return `<div class="qc ${sel === y ? 'on' : ''}" title="${y}: ${s.poles} ${x.poles}, ${s.poleWins} ${x.q_leg2}"><div class="qb"><i class="a" style="height:${ph}%"></i><i class="b" style="height:${gh}%"></i>${lbl}</div><em>${s.poles}</em><span>${y}</span></div>`; }).join('');
      const P = yrs(sel).reduce((a, y) => a + D.senna[y].poles, 0), W = yrs(sel).reduce((a, y) => a + D.senna[y].poleWins, 0);
      const list = D.poles.filter(p => sel === 'all' || p.year === sel);
      return `<p class="sum">${sel === 'all' ? x.q_sum2(P, W) : x.q_sum(P, W)}</p>
        <div class="legend"><span class="sn">${x.q_leg1}</span><span class="gr">${x.q_leg2}</span></div><div class="qchart">${cols}</div>
        ${sel === 'all' ? '' : `<div class="chips">${list.map(p => `<span class="${p.won ? 'win' : ''}">${gpn(p.gp)} · ${p.finish && !p.status ? p.finish + 'º' : x.dnf}</span>`).join('')}</div>`}`;
    },
    monaco() {
      const x = t(), M = D.monaco;
      const cards = M.map(m => { const w = m.finish === 1, cls = (m.year === sel ? 'on ' : '') + (w ? 'win ' : '') + (!m.started ? 'nr' : '');
        return `<div class="mc ${cls}"><span class="my">${m.year}</span>${m.started ? `<b>${m.finish && !m.dnf ? m.finish + 'º' : x.m_dnf}</b><small>${x.grid} ${m.grid || '-'}º${m.grid === 1 ? ' · ' + x.m_pole : ''}</small><small>${m.team || ''}</small>` : `<b>-</b><small>${x.m_nr}</small>`}</div>`; }).join('');
      return `<p class="sum">${x.m_sum}</p><div class="mrow">${cards}</div>`;
    }
  };
  function renderOpen() { if (open) { const li = $(`[data-ch="${open}"]`); $('.panel', li).innerHTML = views[open](); } renderYears(); }
  $('#chlist').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const li = b.parentElement, id = li.dataset.ch, was = open === id;
    $$('#chlist li').forEach(l => { l.classList.remove('open'); $('button', l).setAttribute('aria-expanded', 'false'); $('.panel', l).hidden = true; });
    open = was ? null : id;
    if (open) { li.classList.add('open'); b.setAttribute('aria-expanded', 'true'); const p = $('.panel', li); p.innerHTML = views[open](); p.hidden = false; }
  });
  new MutationObserver(renderOpen).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  renderYears();
})();
