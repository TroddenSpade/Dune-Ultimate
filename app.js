/* Dune: Imperium — browser UI (renders window.Game state) */
(function () {
  'use strict';

  let D = window.DATA;
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const FACTIONS = ['emperor', 'guild', 'bg', 'fremen'];
  const FACTION_SHORT = { emperor: 'Emperor', guild: 'Guild', bg: 'B.G.', fremen: 'Fremen' };
  const ICONS = {
    emperor: { sym: '♛', label: 'Emperor', color: 'var(--emperor)' },
    guild:   { sym: '∞', label: 'Spacing Guild', color: 'var(--guild)' },
    bg:      { sym: '◈', label: 'Bene Gesserit', color: 'var(--bgf)' },
    fremen:  { sym: '⌁', label: 'Fremen', color: 'var(--fremen)' },
    landsraad: { sym: '⚖', label: 'Landsraad', color: 'var(--landsraad)' },
    city:    { sym: '▣', label: 'City', color: 'var(--city)' },
    spice:   { sym: '✦', label: 'Spice', color: 'var(--desert)' },
  };
  const AREA_LABEL = {
    emperor: 'House Corrino', guild: 'Spacing Guild', bg: 'Bene Gesserit',
    fremen: 'Fremen', landsraad: 'Landsraad Council', choam: 'CHOAM',
    city: 'Cities of Arrakis', desert: 'Deep Desert',
  };

  let selectedUid = null;
  let inspect = null;
  let busy = false;
  let handCollapsed = false;
  let promptText = '';
  let toastTimer = null;
  let bgSel = null;
  let choamEnabled = true;  // optional CHOAM module, chosen in the setup wizard
  let rowOpen = false;      // slide-down Imperium Row banner
  const LOCAL_GAME = window.Game;
  let online = null;        // active online room: { gameId, seat, token, view, seats, decidingId }
  const ONLINE_API_BASE = (function () {
    if (window.DUNE_API_BASE) return String(window.DUNE_API_BASE).replace(/\/+$/, '');
    const meta = document.querySelector('meta[name="dune-api-base"]');
    if (meta && meta.content) return meta.content.replace(/\/+$/, '');
    if (location.hostname === 'dune.parsasam.ir') return 'https://dune-api.parsasam.ir';
    return '';
  })();
  function apiPath(path) {
    return (ONLINE_API_BASE && String(path).startsWith('/api/')) ? ONLINE_API_BASE + path : path;
  }

  /* ---------------- helpers ---------------- */
  function humanPlayer() {
    const S = window.Game.getState();
    if (!S) return null;
    if (online) return S.players[online.seat] || null;
    return S.players.find((p) => !p.isAI) || S.players[0];
  }
  function isYourTurn() {
    const S = window.Game.getState();
    const h = humanPlayer();
    return !!(S && h && S.phase === 'playerTurns' && S.current === h.idx && !h.done && !S.over);
  }
  function cardDef(c) { return window.Game.cardById(c.id || c); }
  function spaceDef(id) { return window.Game.spaceById(id); }
  function cardHasKwisatz(def) { return !!(def && (def.agent || []).some((e) => e.kind === 'kwisatz')); }

  /* Shield Wall (Uprising): the token sits below Spice Refinery and protects
     Arrakeen, Spice Refinery and Imperial Basin from sandworms while it stands. */
  const SW_LOCATION_NAMES = ['Arrakeen', 'Spice Refinery', 'Imperial Basin'];
  const SW_SPACE_LOCATIONS = { arrakeen: 'Arrakeen', 'spice-refinery': 'Spice Refinery', 'imperial-basin': 'Imperial Basin' };
  function shieldWallLocation(card) {
    if (window.Game && window.Game.shieldWallLocation) {
      const loc = window.Game.shieldWallLocation(card);
      return loc ? (typeof loc === 'string' ? loc : (loc.name || String(loc))) : null;
    }
    if (!card) return null;
    const name = String(card.name || '');
    return SW_LOCATION_NAMES.find((loc) => name.includes(loc)) || null;
  }
  function shieldWallProtectedSpace(id) {
    if (window.Game && window.Game.shieldWallProtectedSpace) return window.Game.shieldWallProtectedSpace(id);
    return Object.prototype.hasOwnProperty.call(SW_SPACE_LOCATIONS, id);
  }
  function shieldTokenSVG() {
    return `<img class="swt-img" src="assets/uprising/shield-wall-token.png" alt="" draggable="false" />`;
  }
  const SHIELD_ICON_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6 13 3v4.3c0 3.2-2 5.6-5 7-3-1.4-5-3.8-5-7V3z" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 8a2.6 2.6 0 0 1 5.2 0" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="8.1" cy="8" r="1.15" fill="currentColor"/></svg>';
  const DETONATE_ICON_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.4 13.4 5v6L8 14.6 2.6 11V5z" fill="#5a1a12" stroke="#e3b85a" stroke-width="1.1"/><path d="m8 3.4 1.1 2.6 2.2-.7-1.3 2.1 1.9 1.2-2.3.7.2 2.5L8 10.3l-1.8 1.5.2-2.5-2.3-.7 1.9-1.2L4.7 5.3l2.2.7z" fill="#f0c14b"/><path d="m8.4 5.6-1.2 2 1 .7-.9 1.9" fill="none" stroke="#a62c1c" stroke-width=".9" stroke-linejoin="round"/></svg>';

  /* Every card face comes from a downloaded image; bookkeeping data lives in data.js. */
  function upAsset(img) { return img ? 'assets/uprising/' + img : ''; }
  function cardImage(def) {
    if (!def) return '';
    if (def.img) return upAsset(def.img);
    const kind = def.kind || 'imperium';
    return `assets/cards/${kind}/${def.id}.webp`;
  }
  function leaderImage(id) {
    const l = (D.LEADERS || []).find((x) => x.id === id) || (D.REVEREND_MOTHER_JESSICA && D.REVEREND_MOTHER_JESSICA.id === id ? D.REVEREND_MOTHER_JESSICA : null);
    if (l && l.img) return upAsset(l.img);
    return `assets/cards/leader/${id}.webp`;
  }
  function intrigueImage(id) {
    const c = (D.INTRIGUES || []).find((x) => x.id === id);
    if (c && c.img) return upAsset(c.img);
    return `assets/cards/intrigue/${id}.webp`;
  }
  function conflictImage(c) {
    if (c && c.img) return upAsset(c.img);
    return `assets/cards/conflict/${c.id}.webp`;
  }
  function spaceImage(id) {
    const s = (D.SPACES || []).find((x) => x.id === id);
    if (s && s.img) return upAsset(s.img) + '?v=60';
    return `assets/spaces/${id}.webp?v=60`;
  }
  function imgTag(src, alt, cls) {
    return `<img class="${cls || ''}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" draggable="false">`;
  }

  function icon(f) {
    const i = ICONS[f];
    if (!i) return esc(f);
    return `<span class="ico ico-${f}" title="${esc(i.label)}">${i.sym}</span>`;
  }
  function icons(list) {
    if (!list || !list.length) return '<span class="dim">none</span>';
    return list.map(icon).join(' ');
  }
  function pip(kind) {
    const k = String(kind || '').toLowerCase();
    const cls = ['spice', 'water', 'solari', 'troops', 'troop'].includes(k) ? (k === 'troops' ? 'troop' : k) : 'resource';
    return `<i class="pip pip-${cls}"></i>`;
  }
  function resource(name, n) {
    return `<span class="res">${pip(name)}<b>${n}</b> ${name}</span>`;
  }
  function bonusText(b) {
    if (!b) return '';
    const n = b.n || 1;
    const names = { troops: 'Troop', solari: 'Solari', water: 'Water', spice: 'Spice', intrigue: 'Intrigue', spy: 'Spy', vp: 'VP' };
    return `+${n} ${names[b.kind] || b.kind}`;
  }

  function effText(e) {
    if (!e) return '';
    const n = e.n || 1;
    switch (e.kind) {
      case 'persuasion': return `+${n} Persuasion`;
      case 'swords': return `+${n} Strength`;
      case 'spice': return `+${n} Spice`;
      case 'solari': return `+${n} Solari`;
      case 'water': return `+${n} Water`;
      case 'troops': return `+${n} Troop${n > 1 ? 's' : ''}`;
      case 'troopsin': return `+${n} Troops to Conflict`;
      case 'draw': return `Draw ${n}`;
      case 'intrigue': return `Gain ${n} Intrigue`;
      case 'vp': return `+${n} Victory Point${n > 1 ? 's' : ''}`;
      case 'inf': return `+${n} ${D.FACTIONS[e.arg] ? D.FACTIONS[e.arg].short : e.arg} Influence`;
      case 'infany': return `+${n} Influence (any)`;
      case 'perfaction': return `+${n} Influence per ${e.arg} card`;
      case 'trash': return 'Trash a card';
      case 'trashself': return 'Trash this card';
      case 'trashacq': return 'Trash the acquired card';
      case 'deploy': return `Deploy ${n} troop${n > 1 ? 's' : ''}`;
      case 'deployx': return `Deploy up to ${n} troop${n > 1 ? 's' : ''}`;
      case 'retreat': return `Retreat up to ${n} troop${n > 1 ? 's' : ''}`;
      case 'mentat': return 'Take the Mentat';
      case 'signet': return 'Use your Signet ability';
      case 'control': return `Control ${D.CONTROL[e.arg] ? D.CONTROL[e.arg].name : e.arg}`;
      case 'if': return `If ${condText(e.arg)}: ${effList(e.then)}`;
      case 'or': return (e.or || []).map(effList).join(' / ');
      case 'pay': return `Pay ${costText(e.cost)}: ${effList(e.then)}`;
      case 'oppgarrison': return 'Each opponent loses a garrison troop';
      case 'oppdiscard': return `An opponent discards ${n}`;
      case 'oppchoose': return 'Test of Humanity';
      case 'smf': return `${n} Persuasion off each Spice Must Flow`;
      case 'voice': return 'Bar a board space (The Voice)';
      case 'kwisatz': return 'Take an extra Agent turn';
      case 'spaceinf': return 'Gain the space’s Influence';
      case 'secrets': return 'Steal 1 Intrigue';
      case 'carryall': return 'Move troops / harvest (Carryall)';
      case 'foldspace': return 'Acquire a Foldspace card';
      case 'council': return 'Take a High Council seat';
      case 'swordmaster': return 'Gain the Swordmaster';
      case 'bgdiscard': return 'Discard a Bene Gesserit card';
      case 'detonate': return 'Detonate the Shield Wall (may remove it)';
      case 'sandworm': return `Summon ${n} Sandworm${n > 1 ? 's' : ''}`;
      case 'makerhook': return 'Take Maker Hooks';
      case 'spy': return `Place ${n} Spy${n > 1 ? '/Spies' : ''}`;
      case 'recallspy': return `Recall ${n} Spy${n > 1 ? '/Spies' : ''}`;
      case 'gather': return 'Recall 1 Spy to draw 1 card';
      case 'contract': return 'Take a Contract';
      case 'stealintrigue': return 'Steal an Intrigue card';
      case 'recallagent': return 'Recall an Agent';
      case 'trashintrigue': return 'Trash an Intrigue card';
      case 'acquire': return `Acquire a card costing ${n} or less`;
      case 'discard': return `Discard ${n} card${n > 1 ? 's' : ''}`;
      case 'ignoreinf': return 'Ignore Influence requirements this turn';
      case 'deployall': return 'Deploy troops recruited this turn';
      case 'highcouncilvisit': return 'Take a High Council seat, or revisit for bonus';
      case 'exchangeintrigue': return 'May exchange an Intrigue card';
      case 'returnself': return 'Return this card to hand';
      case 'recalledspy': return 'if you recalled a Spy';
      case 'buysolari': return 'Acquire a card to hand with Solari';
      case 'percontract': return '+1 Persuasion per completed contract';
      case 'infchoose2': return 'Gain 1 Influence with two different Factions';
      case 'infchoice': return 'Gain Influence with one of two Factions';
      case 'calltoarms': return 'Recruit 1 troop whenever you acquire a card this Reveal';
      case 'distraction': return 'When deploying 3+ units this turn, place a Spy';
      case 'specialmission': return 'Place a City Spy OR recall a Spy to destroy Shield Wall + 2 spice';
      case 'flipicon': return 'Flip a matching/wild Conflict or Objective for 1 VP';
      case 'swordsemperors': return '+1 strength per Emperor card revealed';
      case 'swordsperother': return '+1 strength per other revealed card providing swords';
      case 'drawworms': return 'Draw 1 card per sandworm in the Conflict';
      case 'inspect3': return 'Look at top 3: draw 1, discard 1, trash 1';
      case 'manipulate': return 'Set aside a Row card (acquire later for 1 less)';
      case 'destroywall': return 'Destroy the Shield Wall';
      case 'retreatspy': return 'Retreat 1–2 troops to place a Spy';
      case 'retreatcontract': return 'Retreat 1–2 troops to complete a contract';
      case 'treacherous': return 'Trash this and an Emperor card to gain 2 Influence instead of 1';
      case 'spaceinfbonus': return '+1 extra Influence with the space’s Faction';
      case 'oppdiscardall': return 'Each opponent discards 1 card';
      case 'default': return e.kind || '';
    }
  }
  function effList(list) { return (list || []).map(effText).filter(Boolean).join(', ') || '—'; }
  function condText(c) {
    if (!c) return '';
    const p = String(c).split(':');
    if (p[0] === 'card') return `you played a ${p[1]} card`;
    if (p[0] === 'ally') return `${p[1]} Alliance`;
    if (p[0] === 'inf') return `${p[1]} Influence ${p[2]}+`;
    return c;
  }
  function costText(cost) {
    return (cost || []).map((c) => `${c.n} ${c.k || c.kind}`).join(' + ') || 'nothing';
  }
  function rewardText(rewards) {
    return (rewards || []).map((r) => {
      switch (r.k || r.kind) {
        case 'vp': return `+${r.n} VP`;
        case 'spice': return `+${r.n} Spice`;
        case 'solari': return `+${r.n} Solari`;
        case 'water': return `+${r.n} Water`;
        case 'troops': return `+${r.n} Troops`;
        case 'intrigue': return `+${r.n} Intrigue`;
        case 'inf': return `+${r.n} ${D.FACTIONS[r.arg] ? D.FACTIONS[r.arg].short : r.arg} Influence`;
        case 'infany': return `+${r.n} Influence (any)`;
        case 'influence2': return '+2 Influence (any)';
        case 'mentat': return 'Take the Mentat';
        case 'trash': return 'Trash a card';
        case 'control': return `Control ${D.CONTROL[r.arg] ? D.CONTROL[r.arg].name : r.arg}`;
        case 'choice': return (r.options || []).map(effList).join(' / ');
        case 'choosetwo': return 'Choose two: ' + (r.options || []).map(effList).join(' / ');
        default: return effText(r) || r.k;
      }
    }).join(', ');
  }
  function spaceEffectText(sp) {
    if (sp.text) return sp.text;
    if (sp.maker) {
      const base = sp.id === 'imperial-basin' ? 1 : sp.id === 'hagga' ? 2 : 3;
      return `Harvest ${base} spice (+ bonus)`;
    }
    const parts = [];
    if (sp.gain && sp.gain.length) parts.push(effList(sp.gain));
    if (sp.options && sp.options.length) parts.push(sp.options.map((o) => o.label).join(' / '));
    return parts.join(' · ') || '—';
  }
  function spaceCostText(sp) {
    const c = sp.cost || [];
    if (!c.length) return '';
    return c.map((x) => `${x.n} ${x.kind}`).join(' + ');
  }
  function spaceCostHTML(sp) {
    const c = sp.cost || [];
    if (!c.length) return ''; // free spaces show no cost chip
    return `<span class="sp-cost">${c.map((x) => `<span class="sp-cost-i">${pip(x.kind)}${x.n}</span>`).join('')}</span>`;
  }

  function reqLabel(req) {
    if (!req) return '';
    if (req === 'fremen2') return '2 Fremen inf.';
    if (req === 'noswordmaster') return 'Once / game';
    if (req === 'nocouncil') return 'Once / game';
    const m = String(req).match(/^inf:(\w+):(\d+)$/);
    if (m) return `${m[2]} ${D.FACTIONS[m[1]] ? (D.FACTIONS[m[1]].short || D.FACTIONS[m[1]].name) : m[1]} inf.`;
    return req;
  }
  const GAIN_LABEL = {
    draw: 'Draw', intrigue: 'Intrigue', vp: 'VP', contract: 'Contract', spy: 'Spy',
    persuasion: 'Persuasion', swords: 'Strength', troopsin: 'Troops', deploy: 'Deploy',
    control: 'Control', mentat: 'Mentat', swordmaster: 'Swordmaster', council: 'Council',
    spaceinf: 'Influence', secrets: 'Steal Intrigue', carryall: 'Carryall', foldspace: 'Foldspace',
    infany: 'Influence', recallagent: 'Recall', trash: 'Trash', makerhook: 'Maker Hooks',
    sandworm: 'Sandworm', shieldwall: 'Shield Wall',
  };
  function gainTokenHTML(e) {
    if (!e || !e.kind) return '';
    const n = e.n || 1;
    const k = e.kind;
    if (['spice', 'water', 'solari', 'troops'].includes(k)) {
      return `<span class="gt">${pip(k)}${n > 1 ? `<b>${n}</b>` : ''}</span>`;
    }
    if (k === 'inf') {
      const f = D.FACTIONS[e.arg];
      return `<span class="gt gt-txt">+${n} ${esc(f ? f.short : e.arg || '')}</span>`;
    }
    const label = GAIN_LABEL[k];
    if (label) return `<span class="gt gt-txt">${label}${n > 1 ? ` ${n}` : ''}</span>`;
    return '';
  }
  function spaceGainHTML(sp) {
    if (sp.maker) return `<span class="sp-gain sp-gain-txt">${esc(spaceEffectText(sp))}</span>`;
    const g = (sp.gain || []).map(gainTokenHTML).filter(Boolean);
    if (g.length) return `<span class="sp-gain">${g.join('')}</span>`;
    return `<span class="sp-gain sp-gain-txt">${esc(spaceEffectText(sp))}</span>`;
  }

  /* ---------------- modal ---------------- */
  const modal = $('#modal');
  const modalbox = $('#modalbox');

  function openModal(html, opts) {
    const closable = !!(opts && opts.closable);
    const classes = [];
    if (closable) classes.push('closable');
    if (opts && opts.className) classes.push(opts.className);
    modalbox.className = classes.join(' ');
    modalbox.innerHTML = (closable ? '<button type="button" class="modal-x" data-modal-x aria-label="Close">&times;</button>' : '') + html;
    modal.hidden = false;
    const x = modalbox.querySelector('[data-modal-x]');
    if (x) x.onclick = closeModal;
  }
  function closeModal() { modal.hidden = true; modalbox.innerHTML = ''; modalbox.className = ''; }
  /* click on the dim backdrop closes "closable" modals (informational ones) */
  modal.addEventListener('click', (e) => { if (e.target === modal && modalbox.classList.contains('closable')) closeModal(); });

  /* ---------------- command drawer ---------------- */
  const drawer = $('#drawer');
  const menuScrim = $('#menuScrim');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (menuScrim) menuScrim.classList.add('on');
    const mb = $('#menuBtn'); if (mb) mb.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (menuScrim) menuScrim.classList.remove('on');
    const mb = $('#menuBtn'); if (mb) mb.setAttribute('aria-expanded', 'false');
  }
  function toggleDrawer() { if (drawer && drawer.classList.contains('open')) closeDrawer(); else openDrawer(); }

  function newGame() {
    if (busy || !modal.hidden) return;
    if (!confirmRestart()) return;
    if (online) {
      online = null;
      window.Game = LOCAL_GAME;
      const inv = $('#drInvite'); if (inv) inv.hidden = true;
      try { history.replaceState(null, '', location.pathname); } catch (_) { /* ignore */ }
    } else {
      const S = window.Game.getState();
      if (S) S.over = true;
    }
    busy = false;
    closeDrawer();
    $('#game').hidden = true;
    $('#start').hidden = false;
    selectedUid = null; inspect = null;
    handCollapsed = false;
  }

  function initDrawer() {
    const close = $('#drawerClose'); if (close) close.onclick = closeDrawer;
    if (menuScrim) menuScrim.onclick = closeDrawer;
    const help = $('#drHelp'); if (help) help.onclick = () => { closeDrawer(); showHelp(); };
    const inv = $('#drInvite'); if (inv) inv.onclick = () => { closeDrawer(); openInviteModal(); };
    const ng = $('#drNew'); if (ng) ng.onclick = newGame;
    document.querySelectorAll('#drawer [data-drawer-link]').forEach((a) => {
      a.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });
  }
  function modalButtons(handler) {
    modalbox.querySelectorAll('button[data-val]').forEach((b) => {
      b.addEventListener('click', () => handler(b.dataset.val));
    });
  }

  function uiChoose(title, options, optional) {
    return new Promise((resolve) => {
      let html = `<h3>${esc(title)}</h3>`;
      options.forEach((o, i) => {
        html += `<button class="opt" data-val="${i}">${o.label}${o.sub ? `<small>${o.sub}</small>` : ''}</button>`;
      });
      if (optional) html += `<button class="opt" data-val="cancel"><small>Cancel</small></button>`;
      openModal(html);
      modalButtons((v) => {
        closeModal();
        if (v === 'cancel') resolve(undefined);
        else resolve(options[+v].value);
      });
    });
  }

  function uiConfirm(title) {
    return new Promise((resolve) => {
      openModal(`<h3>${esc(title)}</h3>
        <button class="opt" data-val="yes">Yes</button>
        <button class="opt" data-val="no">No</button>`);
      modalButtons((v) => { closeModal(); resolve(v === 'yes'); });
    });
  }

  function uiChooseNumber(title, min, max, def) {
    return new Promise((resolve) => {
      openModal(`<h3>${esc(title)}</h3>
        <div class="numrow"><input id="numInput" type="range" min="${min}" max="${max}" value="${def}" />
        <b id="numVal">${def}</b></div>
        <button class="opt" data-val="ok">Confirm</button>`);
      const inp = $('#numInput');
      const out = $('#numVal');
      inp.addEventListener('input', () => { out.textContent = inp.value; });
      modalButtons(() => {
        const v = parseInt(inp.value, 10);
        closeModal();
        resolve(isNaN(v) ? def : v);
      });
    });
  }

  function uiChooseFaction(title, list) {
    return new Promise((resolve) => {
      let html = `<h3>${esc(title)}</h3>`;
      list.forEach((f) => {
        const fac = D.FACTIONS[f] || { name: f, short: f, color: '#888' };
        html += `<button class="opt" data-val="${f}" style="border-left:4px solid ${fac.color}">${esc(fac.name)}</button>`;
      });
      openModal(html);
      modalButtons((v) => { closeModal(); resolve(v); });
    });
  }

  function uiAcquireChoice(p) {
    return new Promise((resolve) => {
      const costOf = (def) => window.Game.cardCost(p, def);
      let html = `<h3>Acquire Cards</h3>
        <p class="acqinfo">You have <b>${p.persuasion}</b> Persuasion to spend. Acquisitions go to your discard pile (or top of deck if an effect says so).</p>`;
      html += `<div class="acqlist">`;
      const S = window.Game.getState();
      S.imperiumRow.forEach((c, i) => {
        const def = cardDef(c);
        const cost = costOf(def);
        const can = cost <= p.persuasion;
        html += `<button class="opt acq ${can ? '' : 'off'}" data-val="row:${i}">
          ${imgTag(cardImage(def), def.name, 'acq-img')}
          <div class="acq-info">
            <span class="cn">${esc(def.name)}</span>
            <span class="cost">${cost} Persuasion</span>
            <small>${icons(def.icons)} · ${def.agent && def.agent.length ? 'Agent: ' + effList(def.agent) : 'No Agent effect'}
            ${def.reveal && def.reveal.length ? ' · Reveal: ' + effList(def.reveal) : ''}</small>
          </div>
        </button>`;
      });
      for (const [which, left] of Object.entries(S.reserve || {})) {
        if (!(left > 0) || which === 'foldspace') continue;
        const def = D.CARDS.find((c) => c.id === which);
        if (!def) continue;
        const cost = costOf(def);
        const can = cost <= p.persuasion;
        html += `<button class="opt acq ${can ? '' : 'off'}" data-val="res:${which}">
          ${imgTag(cardImage(def), def.name, 'acq-img')}
          <div class="acq-info">
            <span class="cn">${esc(def.name)} <span class="tag">Reserve</span></span>
            <span class="cost">${cost} Persuasion</span>
            <small>${left} left · ${icons(def.icons)} · Reveal: ${effList(def.reveal)}${def.acquire && def.acquire.length ? ' · Acquire: ' + effList(def.acquire) : ''}</small>
          </div>
        </button>`;
      }
      if (p.manipCard) {
        const md = D.CARDS.find((c) => c.id === p.manipCard);
        const mc = costOf(md);
        html += `<button class="opt acq ${mc <= p.persuasion ? '' : 'off'}" data-val="manip">
          ${imgTag(cardImage(md), md.name, 'acq-img')}
          <div class="acq-info">
            <span class="cn">${esc(md.name)} <span class="tag">Set aside</span></span>
            <span class="cost">${mc} Persuasion</span>
            <small>${icons(md.icons)} · ${effList([...(md.agent || []), ...(md.reveal || [])])}</small>
          </div>
        </button>`;
      }
      html += `</div><button class="opt done" data-val="done">Done acquiring</button>`;
      openModal(html);
      modalButtons((v) => { closeModal(); resolve(v); });
    });
  }

  /* ---------- Zone modal: full location image + written details (hold a zone) ---------- */
  function openSpaceModal(spId) {
    const S = window.Game.getState();
    const sp = spaceDef(spId);
    if (!sp) return;
    const st = (S && S.spaces && S.spaces[spId]) || {};
    const html = `<div class="zone-modal">
      <div class="zm-kicker">${esc(AREA_LABEL[sp.area] || sp.area)}</div>
      <h3 class="zm-name">${esc(sp.name)}</h3>
      <div class="zm-art"><img src="${spaceImage(spId)}" alt="${esc(sp.name)}"></div>
      <div class="zm-info">
        <div><b>Cost:</b> ${esc(spaceCostText(sp) || 'Free')}</div>
        <div><b>Effect:</b> ${esc(spaceEffectText(sp))}</div>
        ${sp.faction ? `<div><b>Influence:</b> +1 ${esc(D.FACTIONS[sp.faction].name)}</div>` : ''}
        ${sp.combat ? '<div><b>Combat:</b> you may deploy troops here.</div>' : ''}
        ${sp.maker ? `<div><b>Maker:</b> banked spice +${st.bonusSpice || 0}. Unoccupied makers accumulate +1 spice each round.</div>` : ''}
        ${sp.req ? `<div><b>Requirement:</b> ${esc(reqLabel(sp.req))}</div>` : ''}
        ${D.CONTROL[spId] ? `<div><b>Control:</b> ${esc(D.CONTROL[spId].name)}</div>` : ''}
        ${spId === 'council' ? `<div class="zm-seats"><b>High Council seats:</b> <span class="sp-seats-inline">${S.players.map((p) => `<i class="seat${p.council ? ' on' : ''}" style="--pc:${p.color}" title="${esc(p.name)}${p.council ? ' — High Council' : ''}"></i>`).join('')}</span></div>` : ''}
      </div>
    </div>`;
    openModal(html, { closable: true, className: 'zone-modal-box' });
  }

  /* ---------- Card modal for full view ---------- */
  function openCardModal(data) {
    let def, html;
    if (data.type === 'card') {
      def = D.CARDS.find((c) => c.id === data.id);
      if (def) {
        html = `<div class="modal-card card-detail">
          <div class="cd-art">${imgTag(cardImage(def), def.name, 'full')}</div>
          <div class="cd-body">
            <div class="cd-head">
              <span class="ititle">${esc(def.name)}</span>
              ${def.faction ? `<span class="tag">${esc(D.FACTIONS[def.faction] ? D.FACTIONS[def.faction].name : def.faction)}</span>` : ''}
            </div>
            <div class="cd-meta">
              <span class="cd-chip">${icons(def.icons)}</span>
              <span class="cd-chip">Cost <b>${def.cost}</b></span>
              <span class="cd-chip">Copies <b>${def.copies || 1}</b></span>
            </div>
            <div class="itext">
              ${def.text ? `<div class="eff-line"><b>Text</b><span>${esc(def.text)}</span></div>` : `
              <div class="eff-line"><b>Agent</b><span>${def.agent && def.agent.length ? effList(def.agent) : '—'}</span></div>
              <div class="eff-line"><b>Reveal</b><span>${def.reveal && def.reveal.length ? effList(def.reveal) : '—'}</span></div>
              ${def.acquire && def.acquire.length ? `<div class="eff-line"><b>Acquire</b><span>${effList(def.acquire)}</span></div>` : ''}`}
            </div>
          </div>
        </div>`;
      }
    } else if (data.type === 'intrigue') {
      def = D.INTRIGUES.find((c) => c.id === data.id);
      if (def) {
        html = `<div class="modal-card card-detail">
          <div class="cd-art">${imgTag(intrigueImage(def.id), def.name, 'full')}</div>
          <div class="cd-body">
            <div class="cd-head"><span class="ititle">${esc(def.name)}</span><span class="tag">${esc(def.type)}</span></div>
            <div class="itext"><div class="eff-line"><b>Effect</b><span>${esc(def.text || effList((def.plot && def.plot.length) ? def.plot : ((def.combat && def.combat.length) ? def.combat : (def.endgame || []))))}</span></div></div>
          </div>
        </div>`;
      }
    } else if (data.type === 'leader') {
      def = D.LEADERS.find((l) => l.id === data.id) || (D.REVEREND_MOTHER_JESSICA && D.REVEREND_MOTHER_JESSICA.id === data.id ? D.REVEREND_MOTHER_JESSICA : null);
      if (def) {
        html = `<div class="modal-card">
          ${imgTag(leaderImage(def.id), def.name, 'full')}
          <div class="ititle">${esc(def.name)}</div>
          <div class="itext">
            <div><b>House:</b> ${esc(def.house)}</div>
            <div><b>Ability:</b> ${esc(def.ability)}</div>
            <div><b>Signet:</b> ${esc(def.signet)}</div>
            <div>Complexity: ${'◆'.repeat(def.complexity)}</div>
          </div>
        </div>`;
      }
    } else if (data.type === 'conflict') {
      const c = data.data;
      if (c) {
        html = `<div class="modal-card card-detail">
          <div class="cd-art">${imgTag(conflictImage(c), c.name, 'full')}</div>
          <div class="cd-body">
            <div class="cd-head"><span class="ititle">${esc(c.name)}</span></div>
            <div class="cd-meta"><span class="cd-chip">Level <b>${['', 'I', 'II', 'III'][c.level] || c.level}</b></span></div>
            <div class="itext">
              ${(c.rewards || []).map((r, i) => `<div class="eff-line"><b>${['1st', '2nd', '3rd'][i]} place</b><span>${esc(rewardText(r))}</span></div>`).join('')}
            </div>
          </div>
        </div>`;
      }
    }
    if (html) openModal(html, { closable: true });
  }

  /* ---------------- public UI API ---------------- */
  window.UI = {
    render: render,
    log: (msg, cls) => {
      const S = window.Game.getState();
      if (!S) return;
      const el = $('#log');
      if (!el) return;
      const d = document.createElement('div');
      if (cls) d.className = 'entry ' + cls; else d.className = 'entry';
      d.textContent = msg;
      el.appendChild(d);
      el.scrollTop = el.scrollHeight;
    },
    toast: (msg) => {
      const t = $('#toast');
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
    },
    setPrompt: (text) => { promptText = text || ''; renderPrompt(); },
    confirm: (title) => uiConfirm(title),
    choose: (opts) => uiChoose(opts.title || 'Choose', opts.options || [], !!opts.optional),
    chooseNumber: (title, min, max, def) => uiChooseNumber(title, min, max, def),
    chooseFaction: (title, list) => uiChooseFaction(title, list),
    acquireChoice: (p) => uiAcquireChoice(p),
  };

  /* ---------------- render ---------------- */
  function render() {
    const S = window.Game.getState();
    if (!S) return;
    hideZoneTip();
    if (!isYourTurn()) promptText = '';
    renderTopbar(S);
    renderBoard(S);
    renderBattleground(S);
    renderRow(S);
    renderHand(S);
    renderInspector(S);
    renderLog(S);
    renderPrompt();
  }

  function renderTopbar(S) {
    let extra = '';
    if (S.over && S.winner) extra += `<span class="pill win">Winner: <b>${esc(S.winner.name)}</b></span>`;
    if (online) extra += `<span class="pill">Online · Seat ${online.seat + 1}</span>`;
    const modeLabel = D.VARIANT === 'uprising' ? 'Uprising' : D.VARIANT === 'ultimate' ? 'Ultimate' : 'Imperium';
    const gameEl = $('#game');
    if (gameEl) gameEl.dataset.variant = D.VARIANT || 'imperium';
    const rowToggle = $('#rowToggle');
    const rowwrap = $('#rowwrap');
    $('#topbar').innerHTML = `
      <span class="logo">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="12" cy="12" r="10"/><path d="M12 2c3 3 4.5 6.4 4.5 10S15 19 12 22c-3-3-4.5-6.4-4.5-10S9 5 12 2z"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/></svg>
        <span class="logo-copy">
          <span class="title">DUNE · IMPERIUM</span>
          <span class="subtitle">${esc(modeLabel)} · Arrakis</span>
        </span>
      </span>
      <span class="tb-div" aria-hidden="true"></span>
      <span class="tb-pills">
        <span class="pill">Round <b>${S.round}</b></span>
        ${extra}
      </span>
      <span class="tb-phases">${phaseList(S)}</span>
      <span class="spacer"></span>
      ${online ? '<button type="button" class="tb-roster" id="inviteBtn" aria-label="Invite players" title="Invite players"><span class="tb-roster-cap">Invite</span></button>' : ''}
      <button type="button" class="tb-roster" id="rosterBtn" aria-label="View all players and houses" title="View all players">
        <span class="tb-roster-cap">Players</span>
        <span class="tb-faces">${playerFacesHTML(S)}</span>
        <span class="tb-roster-more" aria-hidden="true">›</span>
      </button>
      <span class="tb-right">
        <button type="button" class="menu-btn" id="menuBtn" aria-label="Open command menu" aria-controls="drawer" aria-expanded="false" title="Menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </span>`;
    if (rowToggle) $('#topbar').appendChild(rowToggle);
    if (rowwrap) $('#topbar').appendChild(rowwrap);
    const menuBtn = $('#menuBtn');
    if (menuBtn) menuBtn.onclick = toggleDrawer;
    const rosterBtn = $('#rosterBtn');
    if (rosterBtn) rosterBtn.onclick = () => openRosterModal(S);
    const inviteBtn = $('#inviteBtn');
    if (inviteBtn) inviteBtn.onclick = () => openInviteModal();
    const rb = $('#drRulebook');
    if (rb) rb.hidden = (D.VARIANT !== 'ultimate');
  }
  function confirmRestart() { return window.confirm('Abandon this game and start over?'); }

  /* Player faces live in the command bar; details open in a modal. */
  function playerInfluenceHTML(p) {
    return FACTIONS.map((f) => {
      const val = p.influence[f];
      const alli = p.alliance[f] === p.idx;
      const star = val >= 2;
      return `<span class="icell${val > 0 ? ' has' : ''}${star ? ' star' : ''}${alli ? ' ally' : ''}" style="--fc:${D.FACTIONS[f].color}" title="${esc(D.FACTIONS[f].name)} influence: ${val}">
        <span class="isym">${ICONS[f].sym}</span><span class="ival">${val}</span></span>`;
    }).join('');
  }

  function orderedPlayers(S) {
    const n = S.players.length;
    if (!n) return [];
    const first = Number.isInteger(S.first) ? ((S.first % n) + n) % n : 0;
    return Array.from({ length: n }, (_, i) => S.players[(first + i) % n]);
  }

  function playerFacesHTML(S) {
    return orderedPlayers(S).map((p) => {
      const cls = ['tb-face'];
      if (S.current === p.idx && !p.done && !S.over) cls.push('active');
      if (p.done) cls.push('done');
      return `<span class="${cls.join(' ')}" style="--pc:${p.color}" title="${esc(p.name)} — ${p.vp} VP">
        ${p.leader ? `<img src="${leaderImage(p.leader.id)}" alt="">` : ''}
        ${p.firstPlayer ? '<span class="tb-face-first" title="First Player">★</span>' : ''}
        <span class="tb-face-vp" title="${p.vp} Victory Points">${p.vp}<small>VP</small></span>
      </span>`;
    }).join('');
  }

  /* The roster modal reuses the old left-rail player card design. */
  function playerCardHTML(S, p) {
    const cls = ['pcard'];
    if (S.current === p.idx && !p.done && !S.over) cls.push('active');
    if (p.done) cls.push('done');
    const badges = [
      p.council ? '<span class="badge">Council</span>' : '',
      p.swordmaster ? '<span class="badge">Swordmaster</span>' : '',
      p.hasMentat ? '<span class="badge">Mentat</span>' : '',
    ].filter(Boolean).join(' ');
    return `<article class="${cls.join(' ')}" data-pidx="${p.idx}" style="--pc:${p.color}" role="button" tabindex="0" aria-label="Open ${esc(p.name)} dossier">
      ${p.leader ? `<span class="pc-art" aria-hidden="true" style="background-image:url('${leaderImage(p.leader.id)}')"></span>` : ''}
      <div class="pc-top">
        ${p.leader ? `<img class="pc-leader" src="${leaderImage(p.leader.id)}" alt="">` : ''}
        <div class="pc-id">
          <div class="pc-name"><i class="dot" style="background:${p.color}"></i>${esc(p.name)}${p.isAI ? ' <span class="pc-ai">AI</span>' : ''}</div>
          <div class="pc-lead">${esc(p.leader ? p.leader.name : '')}</div>
        </div>
        ${p.firstPlayer ? '<span class="pc-first-pin">★ First</span>' : ''}
        <div class="pc-vp">${p.vp}<small>VP</small></div>
      </div>
      <div class="pc-res">
        ${resource('Solari', p.solari)} ${resource('Spice', p.spice)} ${resource('Water', p.water)}
      </div>
      <div class="pc-stats">
        <span class="st">⚔ <b>${p.troopsInConflict}</b> conflict</span>
        <span class="st">Garrison <b>${p.garrison}</b></span>
        <span class="st">Agents <b>${p.agentsAvail}/${p.agentsTotal}</b></span>
        <span class="st">Deck <b>${p.deckCount != null ? p.deckCount : (p.deck ? p.deck.length : 0)}</b></span>
        <span class="st">Hand <b>${p.handCount != null ? p.handCount : (p.hand ? p.hand.length : 0)}</b></span>
        <span class="st">Intrigue <b>${p.intrigueCount != null ? p.intrigueCount : (p.intrigue ? p.intrigue.length : 0)}</b></span>
        ${D.VARIANT === 'uprising' ? `<span class="st">Spies <b>${p.spies}</b></span><span class="st">Contracts <b>${p.completedContracts || 0}</b></span>` : ''}
      </div>
      ${D.VARIANT === 'uprising' && p.objective ? `<div class="pc-obj"><b>Objective:</b> ${esc(p.objective.name)}${p.objectiveFlipped ? ' (flipped)' : ''}${p.objective.firstPlayer ? ' ★ First' : ''}</div>` : ''}
      <div class="pc-infl">${playerInfluenceHTML(p)}</div>
      ${badges ? `<div class="pc-badges">${badges}</div>` : ''}
    </article>`;
  }

  function openRosterModal(S) {
    const cards = orderedPlayers(S).map((p) => playerCardHTML(S, p)).join('');
    openModal(`<div class="roster-modal">
      <header class="roster-head">
        <div class="roster-heading">
          <span class="roster-kicker">The Great Houses</span>
          <h3>Players of Arrakis</h3>
        </div>
        <span class="roster-count">${S.players.length} players · Round ${S.round}</span>
      </header>
      <div class="roster-grid">${cards}</div>
      <p class="roster-hint">Select a house to inspect its leader.</p>
    </div>`, { closable: true, className: 'roster-box' });
    $('#modalbox').querySelectorAll('.pcard').forEach((el) => {
      const open = () => {
        inspect = { type: 'player', idx: +el.dataset.pidx };
        openDossier(S);
      };
      el.onclick = open;
      el.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      };
    });
  }

  /* ---------- board components ---------- */
  function spaceHTML(sp, ctx, style) {
    const S = ctx.S, h = ctx.h, yourTurn = ctx.yourTurn, selDef = ctx.selDef;
    // Spaces from a switched-off optional module have no runtime state — render them as ghosts.
    const st = S.spaces[sp.id] || { agents: [] };
    const valid = yourTurn && selDef && window.Game.canPlace(h, selDef, sp.id);
    const cls = ['space', 't-' + sp.area];
    if (valid) cls.push('valid');
    if (st.agents.length && !valid) cls.push('busy');
    if (st.voiceBlock != null) cls.push('barred');
    const occ = st.agents.map((idx) =>
      `<i class="sp-tok" style="--pc:${S.players[idx].color}" title="${esc(S.players[idx].name)}"><b></b></i>`).join('');
    let flag = '';
    if (D.CONTROL[sp.id]) {
      const owner = Object.entries(S.control).find(([k, v]) => k === sp.id && v != null);
      if (owner) {
        const pl = S.players[owner[1]];
        flag = `<span class="sp-flag" style="color:${pl.color}">⚑ ${esc(pl.name)}</span>`;
      }
    }
    const bank = sp.maker && st.bonusSpice ? `<span class="sp-bank">✦ ${st.bonusSpice} banked</span>` : '';
    const reqChip = sp.req ? `<span class="tagchip req">${esc(reqLabel(sp.req))}</span>` : '';
    const makerChip = sp.maker ? '<span class="tagchip maker">✦ Maker</span>' : '';
    const facChip = sp.faction ? `<span class="tagchip fac-inf" style="color:${D.FACTIONS[sp.faction].color};border-color:${D.FACTIONS[sp.faction].color}66">+1 ${D.FACTIONS[sp.faction].short}</span>` : '';
    const stAttr = style ? ` style="${style}"` : '';
    // High Council shows a seat for each player, like the physical board
    const chairSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3.5h6v10H9z"/><path d="M6.5 13.5h11V18h-11z"/><path d="M7.5 18v3M16.5 18v3"/><path d="M10.5 7h3"/></svg>';
    const seats = (sp.id === 'council' || sp.id === 'high-council')
      ? `<span class="sp-seats" title="High Council seats">
          <span class="sp-seats-ico" aria-hidden="true">${chairSVG}</span>
          <span class="sp-seat-row">${S.players.map((p) => `<i class="seat${p.council ? ' on' : ''}" style="--pc:${p.color}" title="${esc(p.name)}${p.council ? ' — High Council' : ''}">${chairSVG}</i>`).join('')}</span>
        </span>`
      : '';
    // Protected locations are grouped inside the Shield Wall border on the
    // right of the Arrakis map. The Shield Wall token itself sits in the
    // marked slot at the lower-left of that cluster, below Spice Refinery.
    const swLoc = D.VARIANT === 'uprising' && shieldWallProtectedSpace(sp.id);
    if (swLoc) cls.push('sw-loc');
    return `<button class="${cls.join(' ')}" data-space="${esc(sp.id)}"${stAttr} aria-label="${esc(sp.name)} — ${esc(spaceEffectText(sp))}" title="${esc(sp.text || spaceEffectText(sp))}">
      <span class="sp-art" style="background-image:url('${spaceImage(sp.id)}')">
        <span class="sp-tl">
          <span class="sp-mark" title="${esc(AREA_LABEL[sp.area] || sp.area)}">${icon(sp.icon)}</span>
          <span class="sp-enter" title="Cost to enter">${spaceCostHTML(sp)}</span>
          ${reqChip}${makerChip}
        </span>
        <span class="sp-reward" title="Reward">${spaceGainHTML(sp)}${facChip}</span>
        ${sp.combat ? '<span class="sp-combat" title="Combat space">⚔</span>' : ''}
        ${occ ? `<span class="sp-tokens">${occ}</span>` : ''}
        ${flag}${bank}${seats}
      </span>
    </button>`;
  }

  function factionPanel(f, ctx) {
    const S = ctx.S;
    const spaces = D.SPACES.filter((s) => s.area === f);
    const fac = D.FACTIONS[f];
    const humanIdx = humanPlayer() ? humanPlayer().idx : -1;
    const cells = [0, 1, 2, 3, 4].map((v) => {
      const toks = S.players
        .filter((p) => Math.min(4, p.influence[f]) === v)
        .map((p) => `<i class="infl-tok${p.idx === humanIdx ? ' me' : ''}" style="background:${p.color}" title="${esc(p.name)}: ${p.influence[f]}"></i>`)
        .join('');
      const cls = ['infl-cell'];
      if (v === 2) cls.push('vp');
      if (v === 4) cls.push('ally');
      return `<div class="${cls.join(' ')}" title="${v} influence">${v}<span class="infl-toks">${toks}</span></div>`;
    }).join('');
    return `<div class="faction f-${f}">
      <div class="fac-head">
        <span class="fac-emblem">${ICONS[f].sym}</span>
        <span class="fac-name" title="${esc(fac.name)}">${esc(fac.short || fac.name)}</span>
        <span class="fac-bonus">4◆ <b>${esc(bonusText(fac.bonus))}</b></span>
      </div>
      <div class="spaces">${spaces.map((s) => spaceHTML(s, ctx)).join('')}</div>
      <div class="infl">${cells}</div>
    </div>`;
  }

  function combatStrength(p) {
    const t = p.troopsInConflict || 0, w = p.sandwormsInConflict || 0;
    if (t + w <= 0) return 0;
    return t * 2 + w * 3 + (p.combatSwords || 0) + (p.combatBonus || 0);
  }

  // Troop markers use the red troop cube printed in the rulebook. The four
  // garrison rings and the central Conflict quadrants both show live units,
  // so deploying or retreating troops updates the board immediately.
  function unitMarkersHTML(t, w, p) {
    let out = '';
    for (let i = 0; i < t; i++) {
      out += `<i class="cz-troop" style="--pc:${p.color}" aria-hidden="true"></i>`;
    }
    for (let i = 0; i < w; i++) {
      out += `<svg class="cz-worm" viewBox="0 0 16 10" aria-hidden="true"><path d="M1 8c2.6-4 5-4 7-1s4.6 2.6 7-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>`;
    }
    return out;
  }

  // Board-game Conflict area: four circular garrisons around a crossed-swords
  // field. Each player's deployed units are massed in the quadrant nearest
  // their own garrison, exactly like the troops on the physical board.
  function conflictZoneHTML(S) {
    const players = S.players || [];
    const corners = { 1: ['tl'], 2: ['tl', 'br'], 3: ['tl', 'tr', 'bl'], 4: ['tl', 'tr', 'bl', 'br'] };
    const slots = corners[players.length] || corners[4];
    const humanIdx = humanPlayer() ? humanPlayer().idx : -1;
    const seats = players.map((p, i) => {
      const base = p.garrison || 0;
      const troops = p.troopsInConflict || 0;
      const worms = p.sandwormsInConflict || 0;
      const deployed = troops + worms;
      const baseLabel = `${p.name} garrison: ${base} troop${base === 1 ? '' : 's'} in the base`;
      const conflictLabel = `${p.name} in the Conflict: ${troops} troop${troops === 1 ? '' : 's'}${worms ? ` and ${worms} sandworm${worms === 1 ? '' : 's'}` : ''} · ${combatStrength(p)} strength`;
      return `<div class="cz-seat cz-${slots[i] || 'tl'}${p.idx === humanIdx ? ' me' : ''}" style="--pc:${p.color}" role="group" aria-label="${esc(baseLabel)}. ${esc(conflictLabel)}">
        <div class="cz-garrison" title="${esc(baseLabel)}">
          <span class="cz-ring"><span class="cz-marks">${unitMarkersHTML(base, 0, p)}</span></span>
          <span class="cz-gname"><i class="cz-dot"></i><span class="cz-nm">${esc(p.name)}</span><b>${base}</b></span>
        </div>
        <div class="cz-conflict" title="${esc(conflictLabel)}">
          <span class="cz-marks">${unitMarkersHTML(troops, worms, p)}</span>
          ${deployed ? `<span class="cz-cnum" aria-hidden="true">×${deployed}</span>` : ''}
        </div>
      </div>`;
    }).join('');
    return `<section class="conflict-zone" aria-label="Conflict Zone — four garrisons around the Conflict">
      <svg class="cz-swords" viewBox="0 0 180 120" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-linecap="round">
          <path d="M24 18 158 102" stroke-width="7"/>
          <path d="M156 18 22 102" stroke-width="7"/>
          <path d="M33 38 54 24" stroke-width="5"/>
          <path d="M147 38 126 24" stroke-width="5"/>
          <path d="M147 82 126 96" stroke-width="5"/>
          <path d="M33 82 54 96" stroke-width="5"/>
        </g>
      </svg>
      <div class="cz-grid">${seats}</div>
    </section>`;
  }

  function conflictHTML(S) {
    const c = S.conflict;
    if (!c) return '<div class="no-conflict">No active Conflict</div>';
    const rewards = (c.rewards || []).map((r, i) =>
      `<div class="reward"><div class="place">${['1st', '2nd', '3rd'][i] || 'Place'}</div><div class="rt">${esc(rewardText(r)) || '—'}</div></div>`).join('');
    let swBadges = '';
    if (D.VARIANT === 'uprising') {
      const loc = shieldWallLocation(c);
      const canDetonate = (c.rewards || []).some((r) => (r || []).some((e) => (e.kind || e.k) === 'detonate'));
      const bits = [];
      if (loc) bits.push(S.shieldWall
        ? `<span class="cc-shield standing" title="Shield Wall protects ${esc(loc)} — sandworms cannot be summoned to this Conflict">${SHIELD_ICON_SVG}<b>Shield Wall</b> · ${esc(loc)}</span>`
        : `<span class="cc-shield breached" title="Shield Wall breached — sandworms may be summoned to this Conflict">${SHIELD_ICON_SVG}<b>Shield Wall</b> breached</span>`);
      if (canDetonate) bits.push(S.shieldWall
        ? `<span class="cc-shield detonate" title="Detonation — winning this reward lets you remove the Shield Wall token">${DETONATE_ICON_SVG}<b>Detonation</b> · remove Shield Wall</span>`
        : `<span class="cc-shield detonate spent" title="Detonation — the Shield Wall is already breached">${DETONATE_ICON_SVG}<b>Detonation</b></span>`);
      if (bits.length) swBadges = `<div class="cc-shieldrow">${bits.join('')}</div>`;
    }
    return `<div class="conflict-card${S.phase === 'combat' ? ' combat' : ''}">
      <div class="cc-art" data-conflict="1" title="View Conflict card">
        <img src="${conflictImage(c)}" alt="${esc(c.name)}">
        <span class="cc-lvl">${['', 'I', 'II', 'III'][c.level] || c.level}</span>
      </div>
      <div class="cc-main">
        <div class="cc-name">${esc(c.name)} ${S.phase === 'combat' ? '<span class="badge gold">Combat</span>' : ''}</div>
        ${swBadges}
        <div class="cc-rewards">${rewards}</div>
      </div>
    </div>`;
  }

  // Combat track beside the Conflict card, modelled on the board: a 0 target
  // followed by 1–10 / 11–20, with each player's combat marker on their
  // strength (over 20 flips to the +20 side and restarts, per the rulebook).
  function strengthTrackHTML(S) {
    const players = (S.players || []).map((p) => ({ p, str: combatStrength(p) }));
    const tokensAt = (cell) => players.filter(({ str }) => {
      const pos = str > 20 ? str - 20 : str;
      return Math.min(pos, 20) === cell;
    }).map(({ p, str }) => {
      const over = str > 20;
      const parts = [];
      if (p.troopsInConflict) parts.push(`${p.troopsInConflict} troop${p.troopsInConflict === 1 ? '' : 's'} ×2`);
      if (p.sandwormsInConflict) parts.push(`${p.sandwormsInConflict} sandworm${p.sandwormsInConflict === 1 ? '' : 's'} ×3`);
      if (p.combatSwords) parts.push(`${p.combatSwords} sword${p.combatSwords === 1 ? '' : 's'} ×1`);
      if (p.combatBonus) parts.push(`${p.combatBonus} bonus`);
      const detail = parts.length ? parts.join(' + ') : 'no units in the Conflict';
      return `<i class="cbt-tok${over ? ' over' : ''}" style="--pc:${p.color}" title="${esc(p.name)} — ${str} strength${over ? ' (+20 side)' : ''}: ${esc(detail)}">⚔</i>`;
    }).join('');
    let cells = '';
    for (let n = 1; n <= 20; n++) {
      cells += `<div class="cbt-cell" data-str="${n}"><span class="cbt-toks">${tokensAt(n)}</span><span class="cbt-num">${n}</span></div>`;
    }
    return `<section class="strength-panel" aria-label="Combat strength track">
      <div class="cbt-head">
        <span class="cbt-title">Strength</span>
        <span class="cbt-legend" title="Strength values">
          <span><span class="cbt-sw">⚔</span><b>1</b></span>
          <span><i class="lg-troop"></i><b>2</b></span>
          <span><svg class="lg-worm" viewBox="0 0 16 10" aria-hidden="true"><path d="M1 8c2.6-4 5-4 7-1s4.6 2.6 7-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><b>3</b></span>
        </span>
      </div>
      <div class="cbt-track">
        <div class="cbt-zero" data-str="0"><span class="cbt-zero-n">0</span><span class="cbt-toks">${tokensAt(0)}</span></div>
        <div class="cbt-cells">${cells}</div>
      </div>
    </section>`;
  }

  function vpTrack(S) {
    const humanIdx = humanPlayer() ? humanPlayer().idx : -1;
    let rows = '';
    for (let v = 12; v >= 0; v--) {
      const toks = S.players.filter((p) => p.vp === v)
        .map((p) => `<i class="vp-tok${p.idx === humanIdx ? ' me' : ''}" style="background:${p.color}" title="${esc(p.name)}"></i>`).join('');
      const cls = 'vp-row' + (v === 10 ? ' goal' : v >= 11 ? ' hi' : '');
      rows += `<div class="${cls}"><span class="n">${v}</span><span class="vp-toks">${toks}</span></div>`;
    }
    return rows;
  }

  function phaseList(S) {
    const items = [
      ['roundStart', '◐', 'Round Start'],
      ['playerTurns', '☰', 'Player Turns'],
      ['combat', '⚔', 'Combat'],
      ['makers', '✦', 'Makers'],
      ['recall', '↺', 'Recall'],
    ];
    return items.map(([k, sym, label]) =>
      `<div class="phase-item${S.phase === k ? ' on' : ''}"><span class="pn">${sym}</span>${label}</div>`).join('');
  }

  function renderBoard(S) {
    if (D.VARIANT === 'uprising') return renderBoardUprising(S);
    const h = humanPlayer();
    const yourTurn = isYourTurn();
    const selDef = (selectedUid && h) ? (() => {
      const c = h.hand.find((x) => x.uid === selectedUid);
      return c ? cardDef(c) : null;
    })() : null;
    const ctx = { S, h, yourTurn, selDef };

    const rail = FACTIONS.map((f) => factionPanel(f, ctx)).join('');

    const council = D.SPACES.filter((s) => s.area === 'landsraad');
    const choamSpaces = D.SPACES.filter((s) => s.area === 'choam');
    const choam = choamEnabled ? choamSpaces : [];
    // Keep the printed-board reading order for the two location bands.
    const pick = (ids) => ids.map((id) => D.SPACES.find((s) => s.id === id)).filter(Boolean);
    const city = pick(['carthag', 'arrakeen', 'sietch', 'research']);
    const desert = pick(['hagga', 'imperial-basin', 'great-flat']);

    // --- Ultimate: the classic spaces become a compact "Court" beside the hex map.
    if (D.VARIANT === 'ultimate') {
      $('#factioncol').innerHTML = `
        <section class="ct-factions">
          <div class="ct-head">Factions<span>Agent placement</span></div>
          <div class="faction-rail">${rail}</div>
        </section>`;
      const councilSec = `<section class="ct-sec">
              <div class="ct-head">Landsraad Council<span>Influence &amp; offices</span></div>
              <div class="spaces sp-council">${council.map((s) => spaceHTML(s, ctx)).join('')}</div>
            </section>`;
      const choamSec = choam.length ? `<section class="ct-sec">
              <div class="ct-head">CHOAM<span>Spice &amp; contracts</span></div>
              <div class="spaces sp-choam">${choam.map((s) => spaceHTML(s, ctx)).join('')}</div>
            </section>` : '';
      const topRow = choam.length ? `<div class="ct-row">${councilSec}${choamSec}</div>` : councilSec;
      const mapSpaces = city.concat(desert);
      $('#victorycol').innerHTML = '';
      $('#tablemid').classList.remove('has-side');
      $('#board').innerHTML = `
        <div class="ct-main">${topRow}
          <section class="ct-sec">
            <div class="ct-head">Arrakis<span>Send agents · harvest spice</span></div>
            <div class="spaces sp-map">${mapSpaces.map((s) => spaceHTML(s, ctx)).join('')}</div>
          </section>
        </div>`;
      $('#board').querySelectorAll('.space').forEach((el) => {
        el.onclick = () => onSpaceClick(el.dataset.space);
      });
      return;
    }

    const councilHTML = council.map((s) => spaceHTML(s, ctx)).join('');
    const ghostCtx = { ...ctx, yourTurn: false, selDef: null };
    const choamHTML = (choam.length ? choam : choamSpaces)
      .map((s) => spaceHTML(s, choam.length ? ctx : ghostCtx)).join('');

    // Board-style Arrakis field: bottom-left column stacks the Conflict card
    // directly over the Conflict Zone; the right column puts the location
    // zones in the remaining top space above the horizontal Strength track.
    const mapHTML = `
      <div class="arrakis-left">
        <div class="conflict-slot">${conflictHTML(S)}</div>
        ${conflictZoneHTML(S)}
      </div>
      <div class="arrakis-right">
        <div class="map-bands">
          <div class="map-band map-band-city">${city.map((s) => spaceHTML(s, ctx)).join('')}</div>
          <div class="map-band map-band-desert">${desert.map((s) => spaceHTML(s, ctx)).join('')}</div>
        </div>
        ${strengthTrackHTML(S)}
      </div>`;

    $('#factioncol').innerHTML = `<div class="rail">${rail}</div>`;
    const sideHTML = `<section class="zone zone-vp">
      <div class="zone-head vp-head"><h3>Victory</h3><span class="zh-sub">10 to win</span></div>
      <div class="track">${vpTrack(S)}</div>
    </section>`;
    $('#victorycol').innerHTML = sideHTML;
    $('#tablemid').classList.add('has-side');
    $('#board').innerHTML = `
      <div class="board">
        <div class="field">
          <div class="field-top">
            <section class="zone zone-council">
              <div class="zone-head"><h3>Landsraad Council</h3><span class="zh-sub zh-accent">Influence &amp; offices</span></div>
              <div class="spaces">${councilHTML}</div>
            </section>
            <section class="zone zone-choam${choam.length ? '' : ' is-off'}"${choam.length ? '' : ' aria-disabled="true"'}>
              <div class="zone-head"><h3>CHOAM</h3>${choam.length ? '' : '<span class="zh-sub off">Module disabled</span>'}</div>
              <div class="spaces">${choamHTML}</div>
              ${choam.length ? '' : '<span class="zone-off-note">Disabled</span>'}
            </section>
          </div>
          <section class="zone zone-map">
            <div class="zone-head"><h3>Arrakis</h3><span class="zh-sub">Send Agents · Harvest spice</span></div>
            <div class="map-inner"><div class="map-grid">${mapHTML}</div></div>
          </section>
        </div>
      </div>`;

    $('#board').querySelectorAll('.space').forEach((el) => {
      if (el.closest('.is-off')) return;
      el.onclick = () => onSpaceClick(el.dataset.space);
    });
    const cc = $('#board').querySelector('.cc-art');
    if (cc) cc.onclick = () => { if (S.conflict) openCardModal({ type: 'conflict', data: S.conflict }); };
  }

  function spyBoxHTML(S) {
    const rows = (D.POSTS || []).map((post) => {
      const raw = S.posts ? S.posts[post.id] : null;
      const owners = Array.isArray(raw) ? raw : (raw === null || raw === undefined ? [] : [raw]);
      const who = owners.length ? owners.map((idx) => S.players[idx] ? S.players[idx].name : '?').join(', ') : '—';
      const names = post.spaces.map((id) => { const s = D.SPACES.find((x) => x.id === id); return s ? s.name : id; }).join(', ');
      return `<div class="spyrow"><span class="spyname">${esc(names)}</span><span class="spyown ${owners.length ? '' : 'dim'}">${esc(who)}</span></div>`;
    }).join('');
    const standing = !!S.shieldWall;
    const meta = D.VARIANT === 'uprising'
      ? `<div class="sw-status ${standing ? 'standing' : 'breached'}" title="${standing ? 'Shield Wall token standing below Spice Refinery — sandworms cannot be summoned to Conflicts at Arrakeen, Spice Refinery or Imperial Basin.' : 'Shield Wall token removed and returned to the box — sandworms may be summoned to any Conflict.'}">
          <span class="sw-status-token">${shieldTokenSVG()}</span>
          <span class="sw-status-copy"><b>Shield Wall</b> <em>${standing ? 'standing' : 'breached'}</em></span>
          <span class="sw-status-locs">Arrakeen · Spice Refinery · Imperial Basin</span>
        </div>`
      : `<div class="spymeta">Shield Wall: <b>${standing ? 'standing' : 'breached'}</b></div>`;
    return `<div class="spybox">${rows}${meta}</div>`;
  }


  function contractDef(id) { return (D.CONTRACTS || []).find((c) => c.id === id); }
  function objectiveBoxHTML(S) {
    const h = humanPlayer();
    if (!h || !h.objective) return '';
    const o = h.objective;
    const icon = o.battleIcon || 'wild';
    return `<div class="objbox">
      <div class="obj-card${h.objectiveFlipped ? ' flipped' : ''}">
        <span class="obj-icon" title="${esc(icon)} battle icon">${esc(icon === 'desertmouse' ? 'Mouse' : icon === 'crysknife' ? 'Knife' : icon === 'ornithopter' ? 'Ornithopter' : icon)}</span>
        <span class="obj-copy"><b>${esc(o.name)}</b><small>${h.objectiveFlipped ? 'Flipped face down (matched)' : esc(o.text || '')}</small></span>
        ${o.firstPlayer ? '<span class="obj-first" title="First Player marker">★ First</span>' : ''}
      </div>
    </div>`;
  }
  function contractsBoxHTML(S) {
    if (D.VARIANT !== 'uprising') return '';
    const h = humanPlayer();
    const disp = (S.contractDisplay || []).map((id) => {
      const c = contractDef(id);
      if (!c) return '';
      return `<div class="ctr-row"><img src="assets/uprising/${esc(c.img || '')}" alt="" loading="lazy"><span class="ctr-copy"><b>${esc(c.name)}</b><small>${esc(c.text || '')}</small></span></div>`;
    }).join('');
    const mine = h ? (h.activeContracts || []).map((id) => {
      const c = contractDef(id);
      return c ? `<div class="ctr-mine-row"><b>${esc(c.name)}</b><small>${esc(c.text || '')}</small></div>` : '';
    }).join('') : '';
    const done = h ? (h.completedContracts || 0) : 0;
    return `<div class="contractbox">
      <div class="ctr-label">Face-up Contracts${(S.rules && S.rules.noChoam) ? ' (CHOAM off)' : ''}</div>
      ${disp || '<div class="dim">No contracts remain — contract icons give 2 Solari.</div>'}
      ${mine ? `<div class="ctr-label">Your Active Contracts</div>${mine}` : ''}
      <div class="ctr-done">Completed: <b>${done}</b></div>
    </div>`;
  }

  function renderBoardUprising(S) {
    const h = humanPlayer();
    const yourTurn = isYourTurn();
    const selDef = (selectedUid && h) ? (() => { const c = h.hand.find((x) => x.uid === selectedUid); return c ? cardDef(c) : null; })() : null;
    const ctx = { S, h, yourTurn, selDef };
    const ghostCtx = { ...ctx, yourTurn: false, selDef: null };
    const rail = FACTIONS.map((f) => factionPanel(f, ctx)).join('');
    const zone = (area, title, sub) => {
      const off = area === 'choam' && !choamEnabled && D.VARIANT !== 'uprising';
      let sp = D.SPACES.filter((s) => s.area === area);
      // High Council closes the council row so its seat bench can extend to the right.
      if (area === 'landsraad') sp = sp.filter((s) => s.id !== 'high-council').concat(sp.filter((s) => s.id === 'high-council'));
      if (!sp.length) return '';
      return `<section class="zone zone-${area}${off ? ' is-off' : ''}"${off ? ' aria-disabled="true"' : ''}><div class="zone-head"><h3>${title}</h3><span class="zh-sub${off ? ' off' : ''}">${off ? 'Module disabled' : (sub || '')}</span></div><div class="spaces">${sp.map((s) => spaceHTML(s, off ? ghostCtx : ctx)).join('')}</div>${off ? '<span class="zone-off-note">Disabled</span>' : ''}</section>`;
    };
    const pick = (ids) => ids.map((id) => D.SPACES.find((s) => s.id === id)).filter(Boolean);
    // Match the physical board: unprotected locations on the left, and the
    // three Shield Wall locations grouped on the right inside one border.
    const cityOpen = pick(['research-station', 'sietch-tabr']);
    const desertOpen = pick(['deep-desert', 'hagga-basin']);
    const cityShield = pick(['spice-refinery', 'arrakeen']);
    const desertShield = pick(['imperial-basin']);
    const shieldStanding = !!S.shieldWall;

    $('#factioncol').innerHTML = `<div class="rail">${rail}</div>`;
    $('#victorycol').innerHTML = `
      <section class="zone zone-vp"><div class="zone-head vp-head"><h3>Victory</h3><span class="zh-sub">10 to win</span></div><div class="track">${vpTrack(S)}</div></section>
      <section class="zone zone-phase"><div class="zone-head"><h3>Round</h3></div><div class="phase-list">${phaseList(S)}</div></section>
      <section class="zone zone-objective"><div class="zone-head"><h3>Objective</h3></div>${objectiveBoxHTML(S)}</section>
      <section class="zone zone-contracts"><div class="zone-head"><h3>Contracts</h3><span class="zh-sub">CHOAM</span></div>${contractsBoxHTML(S)}</section>
      <section class="zone zone-spies"><div class="zone-head"><h3>Spies</h3></div>${spyBoxHTML(S)}</section>`;
    $('#tablemid').classList.add('has-side');

    // Same board-game Arrakis design as Imperium: Conflict card over the
    // Conflict Zone at left; the Uprising Arrakis zones in two rows with the
    // Strength track below, and the Shield Wall cluster on the right.
    const mapHTML = `
      <div class="arrakis-left">
        <div class="conflict-slot">${conflictHTML(S)}</div>
        ${conflictZoneHTML(S)}
      </div>
      <div class="arrakis-right">
        <div class="map-bands sw-layout">
          <div class="map-side map-side-open">
            <div class="map-band map-band-city" aria-label="Cities of Arrakis">${cityOpen.map((s) => spaceHTML(s, ctx)).join('')}</div>
            <div class="map-band map-band-desert" aria-label="Deep Desert">${desertOpen.map((s) => spaceHTML(s, ctx)).join('')}</div>
          </div>
          <div class="map-side map-side-shield ${shieldStanding ? 'standing' : 'breached'}" aria-label="Shield Wall protected locations: Spice Refinery, Arrakeen, Imperial Basin" title="${shieldStanding ? 'Protected by the Shield Wall — no sandworms may be summoned to Conflicts at Arrakeen, Spice Refinery or Imperial Basin' : 'Shield Wall breached — token removed and returned to the box; sandworms may be summoned to any Conflict'}">
            <svg class="sw-zone-border" viewBox="0 0 400 280" preserveAspectRatio="none" aria-hidden="true">
              <path d="M22 2H336L398 46V236L372 278H24L2 246V46Z" vector-effect="non-scaling-stroke"></path>
            </svg>
            <span class="sw-zone-label">${SHIELD_ICON_SVG}<b>Shield Wall</b></span>
            <div class="map-band map-band-city" aria-label="Protected Cities of Arrakis">${cityShield.map((s) => spaceHTML(s, ctx)).join('')}</div>
            <div class="map-band map-band-desert map-band-shield" aria-label="Protected Deep Desert">
              <span class="sw-token-slot${shieldStanding ? ' standing' : ' breached'}" title="${shieldStanding ? 'Shield Wall token standing in its marked area below Spice Refinery — protects Arrakeen, Spice Refinery and Imperial Basin from sandworms. Detonation effects may remove it.' : 'Shield Wall breached — the token has been removed and returned to the box; sandworms may be summoned to any Conflict.'}">
                <span class="shield-wall-token ${shieldStanding ? 'standing' : 'breached'}" role="img" aria-label="${shieldStanding ? 'Shield Wall token standing — protects Arrakeen, Spice Refinery and Imperial Basin from sandworms' : 'Shield Wall breached — token removed and returned to the box'}">${shieldTokenSVG()}</span>
              </span>
              ${desertShield.map((s) => spaceHTML(s, ctx)).join('')}
            </div>
          </div>
        </div>
        ${strengthTrackHTML(S)}
      </div>`;

    $('#board').innerHTML = `
      <div class="board">
        <div class="field">
          <div class="field-top uprising-top">
            ${zone('landsraad', 'Landsraad Council', 'Influence & offices')}
            ${zone('choam', 'CHOAM', 'Shipping & contracts')}
          </div>
          <section class="zone zone-map">
            <div class="zone-head"><h3>Arrakis</h3><span class="zh-sub">Cities of Arrakis · Deep Desert</span></div>
            <div class="map-inner"><div class="map-grid">${mapHTML}</div></div>
          </section>
        </div>
      </div>`;
    $('#board').querySelectorAll('.space').forEach((el) => { if (!el.closest('.is-off')) el.onclick = () => onSpaceClick(el.dataset.space); });
    const cc = $('#board').querySelector('.cc-art');
    if (cc) cc.onclick = () => { if (S.conflict) openCardModal({ type: 'conflict', data: S.conflict }); };
  }

  function renderBattleground(S) {
    const el = $('#bgpanel');
    if (!el) return;
    if (D.VARIANT !== 'ultimate' || !S.bg) { el.hidden = true; el.innerHTML = ''; return; }
    el.hidden = false;
    const bg = S.bg;
    const h = humanPlayer();
    const yourTurn = isYourTurn();
    const acts = (yourTurn && window.Game.bgLegalActions) ? (window.Game.bgLegalActions(h.idx) || []) : [];
    const home = h ? bg.homeBaseOf[h.idx] : null;
    const regs = bg.order.map((id) => bg.regions[id]).filter((r) => r && r.named !== false).filter((r) => r.x != null);
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    regs.forEach((r) => { minX = Math.min(minX, r.x); maxX = Math.max(maxX, r.x); minY = Math.min(minY, r.y); maxY = Math.max(maxY, r.y); });
    const W = 1000, H = 620, pad = 50;
    const sx = (x) => pad + ((x - minX) / ((maxX - minX) || 1)) * (W - 2 * pad);
    const sy = (y) => pad + ((y - minY) / ((maxY - minY) || 1)) * (H - 2 * pad);
    // size the hexagons from the closest adjacent pair so the board reads as a hex grid
    let minD = 1e9;
    regs.forEach((r) => (r.adjacent || []).forEach((nb) => {
      const o = bg.regions[nb]; if (!o || o.named === false || o.x == null) return;
      const d = Math.hypot(sx(r.x) - sx(o.x), sy(r.y) - sy(o.y));
      if (d > 0.1) minD = Math.min(minD, d);
    }));
    const hexR = Math.max(12, Math.min(34, (minD === 1e9 ? 42 : minD) * 0.5));
    const hexPts = (cx, cy, rr) => {
      const p = [];
      for (let i = 0; i < 6; i++) { const a = Math.PI / 180 * (60 * i - 30); p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); }
      return p.join(' ');
    };
    const BLOC_COLOR = { emperor: '#e2b23e', guild: '#d24a3f', bene_gesserit: '#a06fd0', fremen: '#4a9fe0' };
    const seen = {};
    let edges = '';
    regs.forEach((r) => {
      (r.adjacent || []).forEach((nb) => {
        const key = r.id < nb ? r.id + '|' + nb : nb + '|' + r.id;
        if (seen[key]) return; seen[key] = true;
        const o = bg.regions[nb]; if (!o || o.named === false || o.x == null) return;
        edges += `<line x1="${sx(r.x)}" y1="${sy(r.y)}" x2="${sx(o.x)}" y2="${sy(o.y)}" />`;
      });
    });
    let nodes = '';
    regs.forEach((r) => {
      const cx = sx(r.x), cy = sy(r.y);
      const ctrl = r.control;
      const own = (ctrl === null || ctrl === undefined) ? null : S.players[ctrl];
      const fill = own ? own.color : (BLOC_COLOR[r.bloc] || '#6b6250');
      const fillOp = own ? 0.9 : (r.bloc ? 0.34 : 0.24);
      let tot = r.neutral || 0;
      Object.keys(r.troops || {}).forEach((k) => { tot += r.troops[k]; });
      const isConflict = bg.conflictRegion === r.id;
      const isSel = bgSel === r.id;
      const isHome = home === r.id;
      const cls = ['bghex'];
      if (isConflict) cls.push('conflict');
      if (isSel) cls.push('sel');
      if (own) cls.push('control');
      const detail = r.name + (r.seat ? ' (seat)' : '') + (isHome ? ' (your base)' : '') + ' · def ' + (r.defense_bonus || 0) + ' · troops ' + tot;
      nodes += `<g class="${cls.join(' ')}" data-region="${esc(r.id)}">
        <title>${esc(detail)}</title>
        <polygon class="hex-fill" points="${hexPts(cx, cy, hexR)}" fill="${fill}" fill-opacity="${fillOp}" />
        ${tot ? `<text x="${cx}" y="${cy + 4}" text-anchor="middle" class="bgnum">${tot}</text>` : ''}
        <text x="${cx}" y="${cy + hexR + 14}" text-anchor="middle" class="bglabel">${esc(shortName(r.name))}</text>
        ${r.seat ? `<text x="${cx - hexR + 2}" y="${cy - hexR + 6}" class="bgseat">★</text>` : ''}
        ${isHome ? `<text x="${cx + 1}" y="${cy - hexR + 2}" text-anchor="middle" class="bghome">⌂</text>` : ''}
        ${own ? `<circle cx="${cx}" cy="${cy - hexR + 6}" r="3.4" fill="${own.color}" stroke="rgba(0,0,0,.65)"/>` : ''}
      </g>`;
    });
    const selR = bgSel ? bg.regions[bgSel] : null;
    const groups = {};
    const consider = acts.filter((a) => {
      if (a.action === 'pass' || a.action === 'reveal') return true;
      if (!selR) return false;
      if (selR.id === home) return a.action === 'deploy' || a.action === 'orbital' || a.from === selR.id;
      return a.from === selR.id || a.to === selR.id || a.region === selR.id;
    });
    consider.forEach((a) => {
      const key = a.action + '|' + (a.from || '') + '|' + (a.to || '') + '|' + (a.region || '');
      if (!groups[key]) groups[key] = { a: a, max: 0 };
      groups[key].max = Math.max(groups[key].max || 0, a.n || 0);
    });
    let btns = '';
    Object.keys(groups).forEach((k) => {
      const g = groups[k], a = g.a;
      let label = a.action;
      if (a.action === 'reveal') label = 'Reveal';
      else if (a.action === 'pass') label = 'Pass';
      else if (a.action === 'march') label = 'March ' + (g.max > 1 ? g.max + ' ' : '') + nm(a.from) + ' → ' + nm(a.to);
      else if (a.action === 'deploy') label = 'Deploy ' + (g.max > 1 ? g.max + ' ' : '') + '→ ' + nm(a.to);
      else if (a.action === 'orbital') label = 'Orbital ' + (g.max > 1 ? g.max + ' ' : '') + '→ conflict';
      else if (a.action === 'claim') label = 'Claim ' + nm(a.region);
      else if (a.action === 'fortify') label = 'Fortify ' + nm(a.region);
      const sel = (a.region === bgSel || a.to === bgSel || a.from === bgSel) ? ' sel' : '';
      const rev = a.action === 'reveal' ? ' reveal' : '';
      btns += `<button class="bgbtn${sel}${rev}" data-bg="${esc(JSON.stringify(a))}" data-max="${g.max}">${esc(label)}</button>`;
    });
    const apron = h && bg.p ? bg.p[h.idx] : null;
    el.innerHTML = `
      <div class="hero">
        <header class="conflict-helm">
          ${conflictHTML(S)}
          <div class="helm-side">
            <div class="helm-stat"><span class="hl-l">Military orders</span><span class="hl-v">${yourTurn && apron ? apron.ap : '—'}</span></div>
            <div class="helm-stat region"><span class="hl-l">Conflict region</span><span class="hl-v">${esc(nm(bg.conflictRegion))}</span></div>
            <div class="helm-note">${yourTurn ? (selR ? ('Selected <b>' + esc(selR.name) + '</b>. Choose an order below.') : 'Select one of your hexes (or your home base) to issue orders.') : 'Waiting for other players…'}</div>
          </div>
        </header>
        <div class="map-hero">
          <svg class="bgmap" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
            <g class="bgedges">${edges}</g>
            ${nodes}
          </svg>
          <div class="map-legend">
            <span><i style="background:#e2b23e"></i>Emperor</span>
            <span><i style="background:#d24a3f"></i>Guild</span>
            <span><i style="background:#a06fd0"></i>Bene Gesserit</span>
            <span><i style="background:#4a9fe0"></i>Fremen</span>
            <span><i style="background:#6b6250"></i>Neutral</span>
            <span>★ seat · ⌂ base</span>
          </div>
        </div>
        <div class="map-actions">${btns || (yourTurn ? '<span class="dim">No orders available here.</span>' : '<span class="dim">Waiting…</span>')}</div>
      </div>`;
    el.querySelectorAll('.bghex').forEach((n) => {
      n.onclick = () => { bgSel = (bgSel === n.dataset.region) ? null : n.dataset.region; render(); };
    });
    el.querySelectorAll('.bgbtn').forEach((b) => {
      b.onclick = async () => {
        let a; try { a = JSON.parse(b.dataset.bg); } catch (e) { return; }
        const mx = parseInt(b.dataset.max, 10) || 1;
        if (a.action === 'reveal') { window.Game.takeReveal(); return; }
        let n = a.n;
        if ((a.action === 'march' || a.action === 'deploy' || a.action === 'orbital') && mx > 1) {
          n = await uiChooseNumber(bgActionTitle(a), 1, mx, Math.min(mx, a.n || mx));
        }
        try { await window.Game.bgAction(Object.assign({}, a, { n: n })); } catch (err) { window.UI.toast('Error: ' + err.message); }
      };
    });
  }
  function stateBgRegion(id) { const S = window.Game.getState(); return S && S.bg ? S.bg.regions[id] : null; }
  function nm(id) { const r = stateBgRegion(id); return r ? r.name : id; }
  function shortName(name) {
    const s = String(name || '').replace(/^The\s+/i, '');
    return s.length > 12 ? s.slice(0, 11) + '…' : s;
  }
  function bgActionTitle(a) {
    if (a.action === 'march') return 'March how many troops?';
    if (a.action === 'deploy') return 'Deploy how many troops?';
    if (a.action === 'orbital') return 'Orbital-deploy how many troops?';
    return 'How many?';
  }

  function renderRow(S) {
    $('#row').innerHTML = S.imperiumRow.map((c) => {
      const def = cardDef(c);
      return `<div class="icard" data-card="${esc(def.id)}" title="${esc(def.name)}">
        ${imgTag(cardImage(def), def.name)}
        <span class="cost">${def.cost}</span>
      </div>`;
    }).join('') || '<span class="dim">The Imperium deck is empty.</span>';
    $('#row').querySelectorAll('.icard').forEach((el) => {
      el.onclick = () => { inspect = { type: 'card', id: el.dataset.card }; openDossier(S); };
    });
  }

  function renderHand(S) {
    const h = humanPlayer();
    if (!h) { $('#handbar').innerHTML = ''; const ls = $('#leaderSlot'); if (ls) ls.innerHTML = ''; return; }
    const yourTurn = isYourTurn();
    let cards = h.hand.map((c) => {
      const def = cardDef(c);
      const hasAgentOption = (def.icons && def.icons.length) || cardHasKwisatz(def) || h.anyIconThisTurn;
      const canPlay = yourTurn && hasAgentOption && (h.agentsAvail > 0 || cardHasKwisatz(def));
      return `<div class="hcard${selectedUid === c.uid ? ' sel' : ''}${canPlay ? '' : ' noplay'}" data-uid="${esc(c.uid)}" title="${esc(def.name)}" aria-label="${esc(def.name)}">
        ${imgTag(cardImage(def), def.name)}
        <div class="ic">${icons(def.icons)}</div>
      </div>`;
    }).join('') || '<span class="dim">No cards in hand.</span>';

    const plotCards = h.intrigue.map((id) => D.INTRIGUES.find((c) => c.id === id)).filter((c) => c && c.type === 'plot');
    const combatCards = h.intrigue.map((id) => D.INTRIGUES.find((c) => c.id === id)).filter((c) => c && (c.type === 'combat' || c.type === 'combo' || (c.combat && c.combat.length)));
    const endCards = h.intrigue.map((id) => D.INTRIGUES.find((c) => c.id === id)).filter((c) => c && (c.type === 'endgame' || (c.endgame && c.endgame.length)));

    let actions = '';
    if (yourTurn) {
      actions += `<button class="btn-primary" data-act="reveal" title="Take your Reveal turn">Reveal</button>`;
      actions += `<button data-act="intrigue" title="Play a Plot Intrigue card" ${plotCards.length ? '' : 'disabled'}>Intrigue (${plotCards.length})</button>`;
    }
    if (busy) actions += '<span class="dim">Resolving…</span>';

    let hint = '';
    if (S.over) hint = 'The game has ended.';
    else if (S.phase === 'combat') hint = 'Combat phase — play Combat Intrigue when prompted.';
    else if (!yourTurn) hint = `Waiting for ${esc(S.players[S.current] ? S.players[S.current].name : 'other players')}…`;
    else if (h.agentsAvail <= 0 && !h.hand.some((c) => cardHasKwisatz(cardDef(c)))) hint = 'You have no Agents left — take your Reveal turn.';
    else if (selectedUid) hint = 'Now click a highlighted board space to send your Agent, or click the card again to deselect.';
    else hint = "Select a card in your hand, then choose a space on the board. Playing the Signet Ring card activates your Leader's Signet ability.";

    const leaderSlot = $('#leaderSlot');
    const upExtra = D.VARIANT === 'uprising' ? `<span class="leader-up" title="Spies in supply / on board · Maker Hooks · Completed contracts · Objective${h.leader && h.leader.id === 'feyd-rautha-harkonnen' ? ' · Feyd training position' : ''}${h.leader && h.leader.id === 'lady-jessica' ? ' · Memories' : ''}">
        <span title="Spies: ${h.spies} in supply, ${Math.max(0, (h.spySupply||3)-(h.spies||0))} on the board">🕵 <b>${h.spies}</b>/${h.spySupply || 3}</span>
        ${h.makerHooks ? '<span title="Maker Hooks">🪝</span>' : ''}
        <span title="Contracts completed">📜 <b>${h.completedContracts || 0}</b></span>
        ${h.leader && h.leader.id === 'feyd-rautha-harkonnen' ? `<span title="Feyd Training track position">🥊 <b>${h.feydPos || 0}</b>/4</span>` : ''}
        ${(h.memories || 0) > 0 ? `<span title="Memories on the Bene Gesserit area">🧠 <b>${h.memories}</b></span>` : ''}
      </span>` : '';
    const prescience = (h.leader && h.leader.id === 'paul') ? `<span class="leader-up" title="Prescience: you may look at the top card of your deck at any time">👁 <b>${esc(h.deck && h.deck.length ? cardDef(h.deck[h.deck.length - 1]).name : 'Deck empty')}</b></span>` : '';
    if (leaderSlot) leaderSlot.innerHTML = `
      <button type="button" class="dossier-tab" id="dossierTab" title="${esc(h.leader ? h.leader.name : 'Your Leader')}" aria-label="Open your leader details">
        ${h.leader ? `<img class="dt-art" src="${leaderImage(h.leader.id)}" alt="${esc(h.leader.name)}">` : '<span class="dt-glyph">◈</span>'}
        <span class="leader-res" title="Your resources">
          <span class="lres"><img src="assets/tokens/solari.png?v=1" alt="Solari"><b>${h.solari}</b></span>
          <span class="lres"><img src="assets/tokens/spice.png?v=1" alt="Spice"><b>${h.spice}</b></span>
          <span class="lres"><img src="assets/tokens/water.png?v=1" alt="Water"><b>${h.water}</b></span>
          ${upExtra}${prescience}
        </span>
      </button>`;
    $('#handbar').innerHTML = `
      <div class="hand-panel" id="handPanel">
        <div class="hand-top">
          <span class="hand-label">Your Hand <b>${h.hand.length}</b></span>
          <span class="hint">${esc(promptText || hint)}</span>
        </div>
        <div class="hrow" id="handCards">${cards}</div>
      </div>
      <div class="actions-box">
        <div class="actions">${actions}</div>
        <span class="intr-summary">Intrigue — Plot: <b>${plotCards.length}</b>, Combat: <b>${combatCards.length}</b>, Endgame: <b>${endCards.length}</b></span>
      </div>`;
    $('#handbar').querySelectorAll('.hcard').forEach((el) => {
      const uid = el.dataset.uid;
      let holdTimer = null, held = false, sx = 0, sy = 0;
      const cancel = () => { if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; } };
      const beginHold = (e) => {
        if (e.button && e.button !== 0) return;
        const p = e.touches ? e.touches[0] : e;
        sx = p.clientX; sy = p.clientY; held = false;
        cancel();
        holdTimer = setTimeout(() => {
          holdTimer = null; held = true;
          const st = window.Game.getState();
          const hp = humanPlayer();
          const card = hp && hp.hand.find((c) => c.uid === uid);
          if (card) { inspect = { type: 'card', id: card.id }; openDossier(st); }
        }, 450);
      };
      const trackHold = (e) => {
        const p = e.touches ? e.touches[0] : e;
        if (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10) cancel();
      };
      el.addEventListener('pointerdown', beginHold);
      el.addEventListener('pointermove', trackHold);
      el.addEventListener('pointerup', cancel);
      el.addEventListener('pointerleave', cancel);
      el.addEventListener('pointercancel', cancel);
      el.addEventListener('contextmenu', (e) => e.preventDefault());
      el.onclick = () => {
        if (held) { held = false; return; }
        onCardClick(uid);
      };
    });
    const dt = $('#dossierTab');
    if (dt) dt.onclick = () => {
      if (!h.leader) return;
      inspect = { type: 'leader', id: h.leader.id };
      openDossier(S);
    };
    const a = (name) => $('#handbar').querySelector(`[data-act="${name}"]`);
    if (a('reveal')) a('reveal').onclick = onReveal;
    if (a('intrigue')) a('intrigue').onclick = () => openPlotIntrigue(plotCards);
  }

  /* Dossier: inspector content is rendered on demand into a modal. */
  function inspectorTitle(S, ins) {
    if (!ins) return 'Leader';
    if (ins.type === 'card') { const d = D.CARDS.find((c) => c.id === ins.id); return d ? d.name : 'Card'; }
    if (ins.type === 'space') { const sp = spaceDef(ins.id); return sp ? sp.name : 'Board Space'; }
    if (ins.type === 'player') { const p = S.players[ins.idx]; return p ? p.name : 'Player'; }
    if (ins.type === 'leader') { const l = D.LEADERS.find((x) => x.id === ins.id); return l ? l.name : 'Leader'; }
    if (ins.type === 'intrigue') { const c = D.INTRIGUES.find((x) => x.id === ins.id); return c ? c.name : 'Intrigue'; }
    if (ins.type === 'conflict') { return S.conflict ? S.conflict.name : 'Conflict'; }
    return 'Dossier';
  }

  function inspectorHTML(S, ins) {
    const h = humanPlayer();
    let html = '';
    if (ins && ins.type === 'card') {
      const def = D.CARDS.find((c) => c.id === ins.id);
      if (def) {
        html = `<div class="inspector-card card-detail">
          <div class="cd-art">${imgTag(cardImage(def), def.name, 'large')}</div>
          <div class="cd-body">
            <div class="cd-head">
              <span class="ititle">${esc(def.name)}</span>
              ${def.faction ? `<span class="tag">${esc(D.FACTIONS[def.faction] ? D.FACTIONS[def.faction].name : def.faction)}</span>` : ''}
            </div>
            <div class="cd-meta">
              <span class="cd-chip">${icons(def.icons)}</span>
              <span class="cd-chip">Cost <b>${def.cost}</b></span>
              <span class="cd-chip">Copies <b>${def.copies || 1}</b></span>
              ${def.kind && def.kind !== 'imperium' ? `<span class="cd-chip">${esc(def.kind)}</span>` : ''}
            </div>
            <div class="itext">
              ${def.text ? `<div class="eff-line"><b>Text</b><span>${esc(def.text)}</span></div>` : `
              <div class="eff-line"><b>Agent</b><span>${def.agent && def.agent.length ? effList(def.agent) : '—'}</span></div>
              <div class="eff-line"><b>Reveal</b><span>${def.reveal && def.reveal.length ? effList(def.reveal) : '—'}</span></div>
              ${def.acquire && def.acquire.length ? `<div class="eff-line"><b>Acquire</b><span>${effList(def.acquire)}</span></div>` : ''}`}
            </div>
          </div>
        </div>`;
      }
    } else if (ins && ins.type === 'space') {
      const sp = spaceDef(ins.id);
      if (sp) {
        const st = S.spaces[sp.id];
        html = `<div class="ihead">${icon(sp.icon)}<span class="ititle">${esc(sp.name)}</span></div>
          <div class="itext">
            <div>${esc(AREA_LABEL[sp.area] || sp.area)}</div>
            <div>Cost: <b>${esc(spaceCostText(sp) || 'none')}</b></div>
            <div><b>Effect:</b> ${esc(spaceEffectText(sp))}</div>
            ${sp.faction ? `<div><b>Influence:</b> +1 ${esc(D.FACTIONS[sp.faction].name)}</div>` : ''}
            ${sp.combat ? '<div><b>Combat space:</b> you may deploy troops here.</div>' : ''}
            ${sp.maker ? `<div><b>Maker:</b> banked spice +${st.bonusSpice}. Unoccupied makers accumulate +1 spice each round.</div>` : ''}
            ${sp.req ? `<div><b>Requirement:</b> ${esc(reqLabel(sp.req))}</div>` : ''}
            ${sp.control ? `<div><b>Control:</b> ${esc(D.CONTROL[sp.id] ? D.CONTROL[sp.id].name : sp.control)}</div>` : ''}
          </div>`;
      }
    } else if (ins && ins.type === 'player') {
      const p = S.players[ins.idx];
      html = `<div class="ihead"><i class="dot" style="background:${p.color}"></i><span class="ititle">${esc(p.name)}</span></div>
        <div class="itext">
          <div><b>Leader:</b> ${esc(p.leader ? p.leader.name : '')}</div>
          <div><b>Ability:</b> ${esc(p.leader ? p.leader.ability : '')}</div>
          <div><b>Signet:</b> ${esc(p.leader ? p.leader.signet : '')}</div>
          <div>Influence: ${FACTIONS.map((f) => `${FACTION_SHORT[f]} ${p.influence[f]}`).join(' · ')}</div>
          <div>Alliances: ${FACTIONS.filter((f) => p.alliance[f] === p.idx).map((f) => D.FACTIONS[f].name).join(', ') || 'none'}</div>
        </div>`;
    } else if (ins && ins.type === 'leader') {
      const l = D.LEADERS.find((x) => x.id === ins.id) || (D.REVEREND_MOTHER_JESSICA && D.REVEREND_MOTHER_JESSICA.id === ins.id ? D.REVEREND_MOTHER_JESSICA : null);
      if (l) {
        html = `<div class="inspector-card leader-detail">
          ${imgTag(leaderImage(l.id), l.name, 'large')}
          <div class="leader-explanation">
            <div class="ititle">${esc(l.name)}</div>
            <div class="itext">
              <div><b>House:</b> ${esc(l.house)}</div>
              <div><b>Ability:</b> ${esc(l.ability)}</div>
              <div><b>Signet:</b> ${esc(l.signet)}</div>
              <div>Complexity: ${'◆'.repeat(l.complexity)}</div>
            </div>
          </div>
        </div>`;
      }
    } else if (ins && ins.type === 'intrigue') {
      const c = D.INTRIGUES.find((x) => x.id === ins.id);
      if (c) {
        html = `<div class="inspector-card card-detail">
          <div class="cd-art">${imgTag(intrigueImage(c.id), c.name, 'large')}</div>
          <div class="cd-body">
            <div class="cd-head"><span class="ititle">${esc(c.name)}</span><span class="tag">${esc(c.type)}</span></div>
            <div class="itext"><div class="eff-line"><b>Effect</b><span>${esc(c.text || effList((c.plot && c.plot.length) ? c.plot : ((c.combat && c.combat.length) ? c.combat : (c.endgame || []))))}</span></div></div>
          </div>
        </div>`;
      }
    } else if (ins && ins.type === 'conflict') {
      const c = S.conflict;
      if (c) {
        html = `<div class="inspector-card card-detail">
          <div class="cd-art">${imgTag(conflictImage(c), c.name, 'large')}</div>
          <div class="cd-body">
            <div class="cd-head"><span class="ititle">${esc(c.name)}</span></div>
            <div class="cd-meta"><span class="cd-chip">Level <b>${['', 'I', 'II', 'III'][c.level] || c.level}</b></span></div>
            <div class="itext">
              ${(c.rewards || []).map((r, i) => `<div class="eff-line"><b>${['1st', '2nd', '3rd'][i]} place</b><span>${esc(rewardText(r))}</span></div>`).join('')}
            </div>
          </div>
        </div>`;
      }
    }
    return html;
  }

  function renderInspector(S) {
    const sub = $('#dossierSub');
    if (sub) sub.textContent = inspect ? inspectorTitle(S, inspect) : 'Leader';
  }

  function openDossier(S) {
    if (!S) S = window.Game.getState();
    if (!S) return;
    openModal(`<div class="dossier-modal">
        <h3>${esc(inspectorTitle(S, inspect))}</h3>
        <div id="inspector">${inspectorHTML(S, inspect)}</div>
      </div>`, { closable: true });
  }

  function renderLog(S) {
    const el = $('#log');
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
    el.innerHTML = S.log.map((e) => `<div class="entry ${esc(e.cls)}">${esc(e.msg)}</div>`).join('');
    if (nearBottom) el.scrollTop = el.scrollHeight;
  }

  function renderPrompt() {
    const el = $('#handbar .hint');
    if (el && promptText) el.textContent = promptText;
  }

  /* ---------------- interactions ---------------- */
  function onCardClick(uid) {
    const S = window.Game.getState();
    const h = humanPlayer();
    if (!h) return;
    const card = h.hand.find((c) => c.uid === uid);
    if (!card) return;
    inspect = { type: 'card', id: card.id };
    if (!isYourTurn()) { renderInspector(S); return; }
    if (selectedUid === uid) selectedUid = null;
    else {
      const def = cardDef(card);
      const kw = cardHasKwisatz(def);
      if ((!def.icons || !def.icons.length) && !kw && !h.anyIconThisTurn) {
        window.UI.toast('That card has no Agent icon, so it can only be used during your Reveal turn.');
        selectedUid = null;
      } else if (h.agentsAvail <= 0 && !kw) {
        window.UI.toast('You have no Agents left. Take your Reveal turn.');
        selectedUid = null;
      } else {
        selectedUid = uid;
      }
    }
    render();
  }

  async function onSpaceClick(spaceId) {
    hideZoneTip();
    const S = window.Game.getState();
    const h = humanPlayer();
    inspect = { type: 'space', id: spaceId };
    const sp = spaceDef(spaceId);
    if (!isYourTurn() || busy || !h) { renderInspector(S); return; }
    if (!selectedUid) { window.UI.toast('Select a card from your hand first.'); renderInspector(S); return; }
    const card = h.hand.find((c) => c.uid === selectedUid);
    if (!card) { selectedUid = null; render(); return; }
    const def = cardDef(card);
    if (!window.Game.canPlace(h, def, spaceId)) {
      window.UI.toast(`Cannot send an Agent to ${sp.name} with ${def.name}.`);
      renderInspector(S);
      return;
    }
    busy = true;
    render();
    try {
      await window.Game.playAgent(card.uid, spaceId);
      selectedUid = null;
    } catch (err) {
      console.error(err);
      window.UI.toast('Error: ' + err.message);
    } finally {
      busy = false;
      render();
    }
  }

  async function onReveal() {
    if (!isYourTurn() || busy) return;
    const h = humanPlayer();
    if (!h) return;
    busy = true;
    selectedUid = null;
    render();
    try {
      await window.Game.takeReveal();
    } catch (err) {
      console.error(err);
      window.UI.toast('Error: ' + err.message);
    } finally {
      busy = false;
      render();
    }
  }

  function openPlotIntrigue(plotCards) {
    if (!plotCards.length) { window.UI.toast('No Plot Intrigue cards.'); return; }
    const options = plotCards.map((c) => ({
      label: `${imgTag(intrigueImage(c.id), c.name, 'modal-img')} <b>${esc(c.name)}</b>`,
      sub: esc(c.text || effList(c.plot && c.plot.length ? c.plot : (c.combat || []))),
      value: c.id,
    }));
    options.push({ label: 'Cancel', value: null });
    uiChoose('Play a Plot Intrigue', options).then(async (id) => {
      if (!id) return;
      busy = true; render();
      try { await window.Game.playIntrigue(id); }
      catch (err) { console.error(err); window.UI.toast('Error: ' + err.message); }
      finally { busy = false; render(); }
    });
  }

  const PHASE_NAMES = {
    playerTurns: 'Player Turns', combat: 'Combat', makers: 'Makers',
    recall: 'Recall', roundStart: 'Round Start', end: 'Game Over',
  };

  function guideStatusHTML(S) {
    if (!S) return '';
    const active = S.players[S.current];
    const first = S.players[S.first];
    const rows = [
      ['Round', S.round],
      ['Phase', PHASE_NAMES[S.phase] || S.phase],
      ['First player', first ? first.name : '—'],
      ['Current turn', active ? active.name : '—'],
      ['Conflicts left', S.conflictDeckCount != null ? S.conflictDeckCount : (S.conflictDeck ? S.conflictDeck.length : 0)],
      ['VP to win', (S.rules && S.rules.vpTarget) || 10],
    ];
    return `<div class="guide-kicker">Now on the table</div>
      <div class="guide-status">${rows.map(([k, v]) => `<div class="gs-row"><span class="gs-k">${esc(k)}</span><span class="gs-v">${esc(v)}</span></div>`).join('')}</div>`;
  }

  function showHelp() {
    const S = window.Game.getState();
    openModal(`<h3>Guide</h3>
      ${S ? guideStatusHTML(S) : ''}
      <div class="help">
      <p><b>Goal:</b> first to 10 Victory Points (VP) wins. The game also ends after the Conflict deck is empty (10 rounds). Tiebreak: most spice, then Solari, then water, then troops in garrison.</p>
      <p><b>Round:</b> Round Start (reveal Conflict, draw to 5) → Player Turns → Combat → Makers → Recall.</p>
      <p><b>Agent turn:</b> play one card from your hand and send an Agent to a board space whose icon matches one of the card’s icons. Pay the space’s cost, resolve the space, then the card’s Agent effect. Combat spaces let you deploy troops recruited this turn plus up to 2 from your garrison.</p>
      <p><b>Reveal turn:</b> when you have no Agents left (or choose to stop), reveal all remaining cards, resolve their Reveal effects, then spend Persuasion to acquire cards from the Imperium Row, Arrakis Liaison or The Spice Must Flow. Purchases go to your discard pile. Then set your combat strength and discard all played cards.</p>
      <p><b>Combat:</b> strength = 2 per troop in the Conflict + bonus strength from cards. Highest wins; ties take the lower place’s reward. Third place is only rewarded in 4-player games. Troops return to your supply after Combat.</p>
      <p><b>Influence:</b> reaching 2 Influence with a Faction gains 1 VP; reaching 4 gains that Faction’s bonus and the Alliance token (+1 VP). Bonus: Emperor +2 troops, Guild +3 Solari, Bene Gesserit +1 Intrigue, Fremen +1 water.</p>
      <p><b>Makers:</b> unoccupied Maker spaces bank +1 spice each round; the next player to harvest there gains the banked spice too.</p>
      <p><b>Control spaces:</b> win a Conflict that grants control of Arrakeen, Carthag or the Imperial Basin. While you control one, gain its bonus whenever any player sends an Agent there.</p>
      <p><b>Intrigue:</b> Plot cards can be played during your turn; Combat cards during Combat; Endgame cards at the end.</p>
      </div>`, { closable: true });
  }

  /* ---------------- online multiplayer (Worker API) ---------------- */
  function checkJoinUrl() {
    const q = new URLSearchParams(location.search);
    if (!q.get('join') || q.get('seat') === null || !q.get('token')) return false;
    joinOnlineGame(q.get('join'), q.get('seat'), q.get('token'));
    return true;
  }

  async function onlineApi(path, opts) {
    const res = await fetch(apiPath(path), opts);
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (_) { data = { message: text }; }
    if (!res.ok) {
      const msg = data && (data.message || data.error) ? (data.message || data.error) : ('HTTP ' + res.status);
      const err = new Error(msg);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  function inviteUrlFor(gameId, seat, token) {
    return `${location.origin}${location.pathname}?join=${encodeURIComponent(gameId)}&seat=${encodeURIComponent(seat)}&token=${encodeURIComponent(token)}`;
  }

  function storeOnlineSeats(gameId, seats) {
    try { if (seats) localStorage.setItem('dune-online-' + gameId, JSON.stringify(seats)); } catch (_) { /* ignore */ }
  }

  function loadOnlineSeats(gameId) {
    try {
      const raw = localStorage.getItem('dune-online-' + gameId);
      const seats = raw ? JSON.parse(raw) : null;
      return Array.isArray(seats) ? seats : null;
    } catch (_) { return null; }
  }

  function onlineActionUrl() {
    return `/api/games/${encodeURIComponent(online.gameId)}/actions?seat=${online.seat}&token=${encodeURIComponent(online.token)}`;
  }
  function onlineDecisionUrl() {
    return `/api/games/${encodeURIComponent(online.gameId)}/decisions?seat=${online.seat}&token=${encodeURIComponent(online.token)}`;
  }
  function onlineStateUrl() {
    return `/api/games/${encodeURIComponent(online.gameId)}/state?seat=${online.seat}&token=${encodeURIComponent(online.token)}`;
  }

  async function onlineAction(payload) {
    if (!online) throw new Error('Not in an online game');
    const view = await onlineApi(onlineActionUrl(), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (online) setOnlineView(view);
    return view;
  }

  function onlineLookup(kind, id) {
    const S = online && online.view ? online.view.state : null;
    const dat = (S && window.DATA_VARIANTS && window.DATA_VARIANTS[S.variant]) || D;
    const key = { card: 'CARDS', space: 'SPACES', intrigue: 'INTRIGUES' }[kind];
    return dat && Array.isArray(dat[key]) ? (dat[key].find((x) => x.id === id) || null) : null;
  }

  function makeOnlineGame() {
    return {
      getState: () => (online && online.view ? online.view.state : null),
      cardById: (id) => onlineLookup('card', id),
      spaceById: (id) => onlineLookup('space', id),
      intrigueById: (id) => onlineLookup('intrigue', id),
      cardCost: (p, def) => (def ? def.cost : 0),
      canPlace: (p, def, spaceId) => {
        if (!online || !online.view || !online.view.legalActions || !def) return false;
        return online.view.legalActions.some((a) => a.type === 'playAgent' && a.cardId === def.id && a.spaceId === spaceId);
      },
      shieldWallLocation: (card) => (LOCAL_GAME && LOCAL_GAME.shieldWallLocation ? LOCAL_GAME.shieldWallLocation(card) : null),
      shieldWallProtectedSpace: (id) => (LOCAL_GAME && LOCAL_GAME.shieldWallProtectedSpace ? LOCAL_GAME.shieldWallProtectedSpace(id) : false),
      bgLegalActions: () => (online && online.view ? (online.view.legalActions || []).filter((a) => a.type === 'battleground') : []),
      playAgent: async (cardUid, spaceId) => { await onlineAction({ type: 'playAgent', cardUid, spaceId }); },
      takeReveal: async () => { await onlineAction({ type: 'takeReveal' }); },
      playIntrigue: async (cardId) => { await onlineAction({ type: 'playIntrigue', cardId }); },
      bgAction: async (payload) => { await onlineAction(Object.assign({}, payload, { type: 'battleground' })); return true; },
    };
  }

  function setOnlineView(view) {
    if (!online) return;
    online.view = view;
    online.version = view.version || 0;
    const S = view.state;
    if (S) {
      const dat = window.DATA_VARIANTS && window.DATA_VARIANTS[S.variant];
      if (dat) D = dat;
      choamEnabled = !(S.rules && S.rules.noChoam);
    }
    if (view.prompt) promptText = view.prompt;
    else if (view.pending && !view.pending.mine) {
      const who = S && S.players && S.players[view.pending.seat] ? S.players[view.pending.seat].name : 'another player';
      promptText = `Waiting for ${who} to decide…`;
    } else if (S && S.phase === 'playerTurns' && S.current !== online.seat) promptText = '';
    const inv = $('#drInvite'); if (inv) inv.hidden = false;
    render();
    if (view.pending && view.pending.mine) queueOnlineDecision(view.pending);
  }

  function onlineOptionModal(title, options, optional) {
    return new Promise((resolve) => {
      let html = `<h3>${esc(title)}</h3>`;
      options.forEach((o, i) => {
        html += `<button class="opt" data-idx="${i}">${o.label}${o.sub ? `<small>${o.sub}</small>` : ''}</button>`;
      });
      if (optional) html += '<button class="opt" data-idx="cancel"><small>Cancel</small></button>';
      openModal(html);
      modalbox.querySelectorAll('button[data-idx]').forEach((b) => {
        b.onclick = () => {
          const v = b.dataset.idx;
          closeModal();
          resolve(v === 'cancel' ? 'cancel' : options[+v].value);
        };
      });
    });
  }

  function onlineAcquireModal(pending) {
    return new Promise((resolve) => {
      const acq = pending.acquire || { persuasion: 0, options: [] };
      let html = `<h3>Acquire Cards</h3>
        <p class="acqinfo">You have <b>${acq.persuasion}</b> Persuasion to spend.</p><div class="acqlist">`;
      let doneIndex = null;
      for (const o of acq.options || []) {
        if (o.kind === 'done') { doneIndex = o.index; continue; }
        const def = o.cardId ? cardDef(o.cardId) : null;
        const can = o.affordable !== false;
        const tag = o.kind === 'reserve' ? ' <span class="tag">Reserve</span>'
          : o.kind === 'manip' ? ' <span class="tag">Set aside</span>' : '';
        const img = def ? imgTag(cardImage(def), o.name || def.name, 'acq-img') : '';
        const small = def ? `${icons(def.icons)}${def.agent && def.agent.length ? ' · Agent: ' + effList(def.agent) : ''}${def.reveal && def.reveal.length ? ' · Reveal: ' + effList(def.reveal) : ''}` : '';
        html += `<button class="opt acq${can ? '' : ' off'}" data-idx="${o.index}" ${can ? '' : 'disabled'}>
          ${img}<div class="acq-info">
            <span class="cn">${esc(o.name || (def ? def.name : o.cardId))}${tag}</span>
            <span class="cost">${o.cost} Persuasion</span>
            <small>${small}</small>
          </div></button>`;
      }
      if (doneIndex !== null) html += `<button class="opt done" data-idx="${doneIndex}">Done acquiring</button>`;
      html += '</div>';
      openModal(html);
      modalbox.querySelectorAll('button[data-idx]').forEach((b) => {
        if (b.disabled) return;
        b.onclick = () => { closeModal(); resolve({ index: +b.dataset.idx }); };
      });
    });
  }

  async function askOnlineDecision(pending) {
    if (pending.type === 'confirm') {
      const yes = await uiConfirm(pending.title);
      return { value: !!yes };
    }
    if (pending.type === 'chooseNumber') {
      const v = await uiChooseNumber(pending.title, pending.min, pending.max, pending.default);
      return { value: v };
    }
    if (pending.type === 'choose') {
      const opts = (pending.options || []).map((o) => ({ label: o.label, value: o.index }));
      const pick = await onlineOptionModal(pending.title, opts, !!pending.optional);
      if (pick === 'cancel') return { cancel: true };
      return { index: pick };
    }
    if (pending.type === 'chooseFaction') {
      const opts = (pending.options || []).map((o) => ({ label: esc(o.name || o.value), value: o.index }));
      const pick = await onlineOptionModal(pending.title, opts, false);
      return { index: pick };
    }
    if (pending.type === 'acquire') return await onlineAcquireModal(pending);
    throw new Error('Unknown decision type: ' + pending.type);
  }

  async function refreshOnlineView() {
    if (!online) return;
    try {
      const view = await onlineApi(onlineStateUrl());
      if (online) setOnlineView(view);
    } catch (_) { /* ignore */ }
  }

  function queueOnlineDecision(pending) {
    if (!online || !pending || online.decidingId === pending.id) return;
    online.decidingId = pending.id;
    (async () => {
      try {
        const body = await askOnlineDecision(pending);
        if (!online || online.decidingId !== pending.id) return;
        const view = await onlineApi(onlineDecisionUrl(), {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(Object.assign({ decisionId: pending.id }, body)),
        });
        if (!online) return;
        online.decidingId = null;
        setOnlineView(view);
      } catch (err) {
        console.error(err);
        if (online) online.decidingId = null;
        window.UI.toast('Decision error: ' + err.message);
        setTimeout(() => { if (online) refreshOnlineView(); }, 900);
      }
    })();
  }

  async function onlinePollLoop(gameId, token) {
    while (online && online.gameId === gameId && online.token === token) {
      if (online.decidingId || (online.view && online.view.pending && online.view.pending.mine)) {
        await new Promise((r) => setTimeout(r, 400));
        continue;
      }
      let view;
      try {
        const since = online.view ? online.view.version : 0;
        view = await onlineApi(`/api/games/${encodeURIComponent(gameId)}/wait?seat=${online.seat}&token=${encodeURIComponent(token)}&since=${since}&timeout=20000`);
      } catch (err) {
        if (!online || online.gameId !== gameId || online.token !== token) return;
        if (err.status === 404 || err.status === 410) {
          window.UI.toast('This online room is no longer available. Start a new game or reopen your invite link.');
          return;
        }
        if (err.status === 401 || err.status === 403) {
          window.UI.toast('Your online seat link is no longer valid. Reopen your invite link.');
          return;
        }
        console.warn('Online wait failed', err);
        await new Promise((r) => setTimeout(r, 1500));
        continue;
      }
      if (!online || online.gameId !== gameId || online.token !== token) return;
      setOnlineView(view);
      if (view.over) return;
    }
  }

  async function enterOnlineGame(gameId, seat, token, seats) {
    online = { gameId, seat: Number(seat), token, seats: seats || null, view: null, version: 0, decidingId: null };
    storeOnlineSeats(gameId, seats || loadOnlineSeats(gameId));
    window.Game = makeOnlineGame();
    $('#start').hidden = true;
    $('#game').hidden = false;
    selectedUid = null; inspect = null; busy = false; promptText = '';
    const inv = $('#drInvite'); if (inv) inv.hidden = false;
    try {
      const view = await onlineApi(onlineStateUrl());
      if (!online || online.gameId !== gameId) return;
      setOnlineView(view);
      setTimeout(() => {
        if (!online || online.gameId !== gameId) return;
        if (online.seat === 0 && !online.decidingId && !(online.view && online.view.pending)) openInviteModal();
      }, 500);
      onlinePollLoop(gameId, token);
    } catch (err) {
      console.error(err);
      online = null;
      window.Game = LOCAL_GAME;
      $('#game').hidden = true;
      $('#start').hidden = false;
      const inv2 = $('#drInvite'); if (inv2) inv2.hidden = true;
      window.UI.toast('Could not open online game: ' + err.message);
    }
  }

  async function startOnlineGame(info) {
    const rules = info.playVariant === 'ultimate' ? ultimateRules() : {};
    rules.noChoam = !choamEnabled;
    const seats = Array.from({ length: info.count }, (_, i) => ({
      type: 'external',
      name: 'Player ' + (i + 1),
      leader: i === 0 ? info.chosen : undefined,
    }));
    let created;
    try {
      created = await onlineApi('/api/games', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          variant: info.playVariant,
          playerCount: info.count,
          seats,
          baronChoices: info.baronChoices,
          rules,
        }),
      });
    } catch (err) {
      console.error(err);
      window.UI.toast('Online startup error: ' + err.message);
      return;
    }
    storeOnlineSeats(created.gameId, created.seats);
    await enterOnlineGame(created.gameId, 0, created.seats[0].token, created.seats);
  }

  async function joinOnlineGame(gameId, seat, token) {
    const seats = loadOnlineSeats(gameId);
    await enterOnlineGame(gameId, seat, token, seats);
  }

  function openInviteModal() {
    if (!online) return;
    const seats = (online.seats && online.seats.length) ? online.seats : loadOnlineSeats(online.gameId);
    let list;
    if (Array.isArray(seats) && seats.length) {
      list = seats.map((s) => ({
        seat: s.index,
        name: s.name || ('Seat ' + (s.index + 1)),
        url: inviteUrlFor(online.gameId, s.index, s.token),
      }));
    } else {
      list = [{ seat: online.seat, name: 'Your seat', url: inviteUrlFor(online.gameId, online.seat, online.token) }];
    }
    const html = `<div class="invite-modal">
      <h3>Invite Players</h3>
      <p class="acqinfo">Room <b>${esc(online.gameId)}</b> · Send each friend their private seat link. Opening it joins that seat automatically.</p>
      ${list.map((s) => `<div class="invite-row">
        <div class="invite-top"><b>${esc(s.name)}</b><span>${s.seat === online.seat ? 'You' : 'Seat ' + (s.seat + 1)}</span></div>
        <div class="invite-link"><input type="text" readonly value="${esc(s.url)}" data-invite-input="${s.seat}"><button type="button" class="btn-primary" data-copy-seat="${s.seat}">Copy</button></div>
      </div>`).join('')}
      <p class="fine">Keep this tab open or return to your link later. Each seat has its own private token.</p>
    </div>`;
    openModal(html, { closable: true });
    modalbox.querySelectorAll('[data-copy-seat]').forEach((btn) => {
      btn.onclick = async () => {
        const seat = btn.dataset.copySeat;
        const input = modalbox.querySelector(`[data-invite-input="${seat}"]`);
        const text = input ? input.value : '';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
          else { if (input) { input.select(); document.execCommand('copy'); } }
          btn.textContent = 'Copied';
          setTimeout(() => { btn.textContent = 'Copy'; }, 1400);
        } catch (_) {
          if (input) { input.select(); try { document.execCommand('copy'); } catch (e) { /* ignore */ } }
          window.UI.toast('Select the link and copy it.');
        }
      };
    });
  }

  /* ---------------- start screen ---------------- */
  const WIZARD_STEPS = [
    { label: 'Step I of III', hint: 'Choose the edition that will host your story.' },
    { label: 'Step II of III', hint: 'Pick an expansion, then gather the houses around the table.' },
    { label: 'Step III of III', hint: 'Select the leader who will carry your banner.' },
  ];

  let chosenLeader = 'paul';
  let chosenCount = 4;
  let chosenVariant = 'imperium';
  let chosenExpansion = 'base';
  let wizardStep = 0;

  const VARIANT_META = {
    imperium: {
      kicker: 'Base Game',
      name: 'Dune: Imperium',
      sub: 'The original deck-building & worker-placement struggle for Arrakis.',
      img: 'assets/game-imperium.jpg',
    },
    uprising: {
      kicker: 'Standalone',
      name: 'Dune: Imperium – Uprising',
      sub: 'Spies, sandworms & the Shield Wall in a complete standalone game.',
      img: 'assets/game-uprising.jpg',
    },
  };

  const EXPANSION_META = {
    imperium: [
      { id: 'base', kicker: 'Core Experience', name: 'Base Game', badge: 'Included', icon: 'sun',
        sub: 'Influence, alliances and the Imperium Row — the classic conflict.' },
      { id: 'ultimate', kicker: 'Expansion', name: 'Ultimate: Battleground', badge: 'Expansion', icon: 'hex',
        sub: 'Adds the hex Battleground, military action points and battle dice.' },
    ],
    uprising: [
      { id: 'uprising', kicker: 'Standalone', name: 'Uprising Core', badge: 'Complete', icon: 'worm',
        sub: 'Spies, sandworms and the Shield Wall. A full game played on its own.' },
    ],
  };

  const EXP_ICONS = {
    sun: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="24" cy="24" r="8.5"/><circle cx="24" cy="24" r="2.2" fill="currentColor" stroke="none"/><path d="M24 4v7M24 37v7M4 24h7M37 24h7M9.9 9.9l5 5M33.1 33.1l5 5M38.1 9.9l-5 5M14.9 33.1l-5 5"/></svg>',
    hex: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.1"><path d="M24 5l16 9.5v19L24 43 8 33.5v-19z"/><path d="M24 14l9.5 5.5v9L24 34l-9.5-5.5v-9z"/><circle cx="24" cy="24" r="1.8" fill="currentColor" stroke="none"/></svg>',
    worm: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.1"><path d="M5 22c5-9 11-8 15-1s10 6 14-2 7-6 9-1"/><path d="M5 32c5-9 11-8 15-1s10 6 14-2 7-6 9-1"/><circle cx="39" cy="12" r="2.6"/><path d="M39 8.5v-2M43.5 12h2M34.5 12h-2"/></svg>',
  };

  /* ---------- location art tooltip (hover / hold) ---------- */
  let tipTimer = null;
  let tipReleaseTimer = null;

  function showZoneTip(el) {
    const sp = spaceDef(el.dataset.space);
    const tip = $('#zoneTip');
    if (!sp || !tip) return;
    const tags = [];
    if (sp.combat) tags.push('Combat');
    if (sp.maker) tags.push('Maker');
    if (sp.faction && D.FACTIONS[sp.faction]) tags.push('+1 ' + (D.FACTIONS[sp.faction].short || D.FACTIONS[sp.faction].name));
    if (sp.req) tags.push(reqLabel(sp.req));
    if (sp.control) tags.push('Control');
    tip.innerHTML = `
      <div class="zt-kicker">${esc(AREA_LABEL[sp.area] || sp.area)}</div>
      <div class="zt-name">${esc(sp.name)}</div>
      <div class="zt-eff">${esc(spaceEffectText(sp))}</div>
      ${tags.length ? `<div class="zt-tags">${tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
      <div class="zt-foot"><span>Cost <b>${esc(spaceCostText(sp) || '—')}</b></span><span>Click for details</span></div>`;
    tip.hidden = false;
    const r = el.getBoundingClientRect();
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    const hand = $('#handbar');
    const handTop = hand && getComputedStyle(hand).position === 'fixed' ? hand.getBoundingClientRect().top : window.innerHeight;
    const limit = Math.min(window.innerHeight, handTop) - 8;
    let left = r.left + r.width / 2 - tw / 2;
    left = Math.max(8, Math.min(window.innerWidth - tw - 8, left));
    let top = r.top - th - 10;
    if (top < 8) top = r.bottom + 10;
    if (top + th > limit) top = Math.max(8, limit - th);
    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
  }

  function hideZoneTip() {
    clearTimeout(tipTimer);
    clearTimeout(tipReleaseTimer);
    const tip = $('#zoneTip');
    if (tip) tip.hidden = true;
  }

  function initRowBanner() {
    const btn = $('#rowToggle');
    const w = $('#rowwrap');
    const syncTogglePosition = () => {
      const bar = $('#topbar');
      if (bar && w) bar.style.setProperty('--row-height', `${w.offsetHeight}px`);
    };
    if (w && window.ResizeObserver) new ResizeObserver(syncTogglePosition).observe(w);
    window.addEventListener('resize', syncTogglePosition);
    if (btn) btn.onclick = () => {
      rowOpen = !rowOpen;
      if (w) w.classList.toggle('open', rowOpen);
      syncTogglePosition();
      btn.setAttribute('aria-expanded', rowOpen ? 'true' : 'false');
      btn.title = rowOpen ? 'Hide the Imperium Row' : 'Show the Imperium Row';
    };
  }

  function initZoneTips() {
    const board = $('#board');
    if (!board) return;
    // long-press a zone to open its full-image details modal (doesn't trigger placement)
    let zoneHoldTimer = null, zoneHeld = false;
    board.addEventListener('pointerdown', (e) => {
      const el = e.target.closest('.space');
      if (!el || e.button !== 0) return;
      clearTimeout(zoneHoldTimer);
      zoneHeld = false;
      const id = el.dataset.space;
      zoneHoldTimer = setTimeout(() => { zoneHoldTimer = null; zoneHeld = true; hideZoneTip(); openSpaceModal(id); }, 450);
    });
    const endHold = () => { clearTimeout(zoneHoldTimer); };
    board.addEventListener('pointerup', endHold);
    board.addEventListener('pointercancel', endHold);
    board.addEventListener('click', (e) => {
      if (zoneHeld) { e.stopPropagation(); e.preventDefault(); zoneHeld = false; }
    }, true);
    board.addEventListener('pointerover', (e) => {
      const el = e.target.closest('.space');
      if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      clearTimeout(tipTimer);
      tipTimer = setTimeout(() => showZoneTip(el), 110);
    });
    board.addEventListener('pointerout', (e) => {
      const el = e.target.closest('.space');
      if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      hideZoneTip();
    });
    board.addEventListener('pointerdown', (e) => {
      const el = e.target.closest('.space');
      if (!el || e.pointerType === 'mouse') return;
      clearTimeout(tipTimer);
      tipTimer = setTimeout(() => showZoneTip(el), 280);
    });
    board.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'mouse') return;
      clearTimeout(tipTimer);
      clearTimeout(tipReleaseTimer);
      tipReleaseTimer = setTimeout(hideZoneTip, 900);
    });
    board.addEventListener('pointercancel', hideZoneTip);
    board.addEventListener('focusin', (e) => {
      const el = e.target.closest('.space');
      if (el) showZoneTip(el);
    });
    board.addEventListener('focusout', hideZoneTip);
    document.addEventListener('scroll', hideZoneTip, true);
    window.addEventListener('resize', hideZoneTip);
  }

  function initStart() {
    renderGames();
    renderCountPicker();
    selectVariant(chosenVariant);
    populateMapOptions();
    updateTagline();
    updateAdvSettings();

    document.querySelectorAll('.wizard-tab').forEach((tab) => {
      tab.onclick = () => goStep(parseInt(tab.dataset.step, 10));
    });
    const prev = $('#wizPrev');
    const next = $('#wizNext');
    if (prev) prev.onclick = () => goStep(wizardStep - 1);
    if (next) next.onclick = () => goStep(wizardStep + 1);
    const back = $('#wizBackBtn');
    if (back) back.onclick = () => goStep(wizardStep - 1);
    const nextBtn = $('#wizNextBtn');
    if (nextBtn) nextBtn.onclick = () => goStep(wizardStep + 1);
    const startBtn = $('#startBtn');
    if (startBtn) startBtn.onclick = startGame;
    const optChoam = $('#optChoam');
    if (optChoam) optChoam.addEventListener('change', () => { if (chosenVariant === 'uprising') renderLeaders(); });
    const optOnline = $('#optOnline');
    if (optOnline) optOnline.addEventListener('change', updatePlayerNote);
    fetch(apiPath('/api/health')).then((r) => { if (!r.ok) throw new Error('offline'); }).catch(() => {
      if (!optOnline) return;
      optOnline.disabled = true;
      const note = $('#onlineNote');
      if (note) note.textContent = 'Online play needs the Worker API. Open the deployed site or run server.js.';
    });
    initZoneTips();
    initDrawer();
    initRowBanner();
    goStep(0);
    checkJoinUrl();
  }

  function goStep(n) {
    wizardStep = Math.max(0, Math.min(WIZARD_STEPS.length - 1, n));
    const startEl = $('#start');
    if (startEl) startEl.dataset.step = String(wizardStep + 1);
    document.querySelectorAll('.wizard-step').forEach((s) => {
      const active = parseInt(s.dataset.step, 10) === wizardStep;
      s.hidden = !active;
      if (active) { s.style.animation = 'none'; void s.offsetWidth; s.style.animation = ''; }
    });
    document.querySelectorAll('.wizard-tab').forEach((tab) => {
      const step = parseInt(tab.dataset.step, 10);
      tab.classList.toggle('on', step === wizardStep);
      tab.classList.toggle('done', step < wizardStep);
      if (step === wizardStep) tab.setAttribute('aria-current', 'step');
      else tab.removeAttribute('aria-current');
    });
    const meta = WIZARD_STEPS[wizardStep];
    const label = $('#wizardStepLabel');
    const hint = $('#wizardHint');
    if (label) label.textContent = meta.label;
    if (hint) hint.textContent = meta.hint;
    const prev = $('#wizPrev');
    const next = $('#wizNext');
    if (prev) prev.disabled = wizardStep === 0;
    if (next) next.disabled = wizardStep === WIZARD_STEPS.length - 1;
    const back = $('#wizBackBtn');
    const nextBtn = $('#wizNextBtn');
    const startBtn = $('#startBtn');
    if (back) back.hidden = wizardStep === 0;
    if (nextBtn) nextBtn.hidden = wizardStep === WIZARD_STEPS.length - 1;
    if (startBtn) startBtn.hidden = wizardStep !== WIZARD_STEPS.length - 1;
  }

  function renderGames() {
    const grid = $('#gameSelect');
    if (!grid) return;
    grid.innerHTML = Object.entries(VARIANT_META).map(([id, m]) =>
      `<button type="button" class="game-tile" data-variant="${id}" aria-pressed="false">
        <span class="gt-art"><img src="${esc(m.img)}" alt="${esc(m.name)}" loading="lazy"></span>
        <span class="gt-body">
          <span class="gt-kicker">${esc(m.kicker)}</span>
          <span class="gt-name">${esc(m.name)}</span>
          <span class="gt-sub">${esc(m.sub)}</span>
        </span>
      </button>`).join('');
    grid.querySelectorAll('.game-tile').forEach((b) => { b.onclick = () => selectVariant(b.dataset.variant); });
  }

  function renderCountPicker() {
    const wrap = $('#playerCount');
    if (!wrap) return;
    wrap.innerHTML = [2, 3, 4].map((n) =>
      `<button type="button" data-count="${n}" aria-pressed="false">${n}<small>${n - 1} AI</small></button>`).join('');
    wrap.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        chosenCount = parseInt(b.dataset.count, 10);
        syncCountPicker();
        populateMapOptions();
        updatePlayerNote();
      };
    });
    syncCountPicker();
    updatePlayerNote();
  }

  function syncCountPicker() {
    const wrap = $('#playerCount');
    if (!wrap) return;
    wrap.querySelectorAll('button').forEach((b) => {
      const on = parseInt(b.dataset.count, 10) === chosenCount;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function updatePlayerNote() {
    const note = $('#playerNote');
    if (!note) return;
    const optOnline = $('#optOnline');
    const isOnline = optOnline && optOnline.checked;
    const n = chosenCount - 1;
    const word = n === 1 ? 'one' : n === 2 ? 'two' : 'three';
    note.textContent = isOnline
      ? `You and ${word} other human player${n > 1 ? 's' : ''} online.`
      : `You and ${word} AI opponent${n > 1 ? 's' : ''}.`;
  }

  function renderExpansions() {
    const wrap = $('#expansionSelect');
    if (!wrap) return;
    const list = EXPANSION_META[chosenVariant] || EXPANSION_META.imperium;
    if (!list.some((e) => e.id === chosenExpansion)) chosenExpansion = list[0].id;
    wrap.classList.toggle('single', list.length === 1);
    wrap.innerHTML = list.map((e) =>
      `<button type="button" class="expansion-card" data-exp="${e.id}" aria-pressed="false">
        <span class="exp-sigil">${EXP_ICONS[e.icon] || ''}</span>
        <span class="exp-body">
          <span class="exp-kicker">${esc(e.kicker)}</span>
          <span class="exp-name">${esc(e.name)}</span>
          <span class="exp-sub">${esc(e.sub)}</span>
        </span>
        <span class="exp-badge">${esc(e.badge)}</span>
      </button>`).join('');
    wrap.querySelectorAll('.expansion-card').forEach((b) => {
      b.onclick = () => {
        chosenExpansion = b.dataset.exp;
        syncExpansions();
        updateAdvSettings();
        updateTagline();
      };
    });
    syncExpansions();
  }

  function syncExpansions() {
    const wrap = $('#expansionSelect');
    if (!wrap) return;
    wrap.querySelectorAll('.expansion-card').forEach((b) => {
      const on = b.dataset.exp === chosenExpansion;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function updateAdvSettings() {
    const show = chosenVariant === 'imperium' && chosenExpansion === 'ultimate';
    const cfg = $('#ultConfig');
    if (cfg) cfg.hidden = !show;
  }

  function updateTagline() {
    const tag = $('#startTagline');
    if (!tag) return;
    const mode = chosenVariant === 'uprising' ? 'Uprising'
      : chosenExpansion === 'ultimate' ? 'Ultimate (Battleground)' : 'Base game';
    tag.innerHTML = `Deck&#8209;building &amp; worker placement on Arrakis <i>·</i> ${mode}`;
  }

  function updateStepCopy() {
    WIZARD_STEPS[1].hint = chosenVariant === 'uprising'
      ? 'Choose the table size for your standalone Uprising game.'
      : 'Pick an expansion, then gather the houses around the table.';
    const hint = $('#wizardHint');
    if (hint && wizardStep === 1) hint.textContent = WIZARD_STEPS[1].hint;
    const p = document.querySelector('.wizard-step[data-step="1"] .step-head p');
    if (!p) return;
    p.textContent = chosenVariant === 'uprising'
      ? 'Spies, sandworms and the Shield Wall. Decide how many houses will contend for Arrakis.'
      : 'Add the Battleground if you wish, then decide how many houses will contend for Arrakis.';
  }

  function populateMapOptions() {
    const sel = $('#ultMap');
    if (!sel) return;
    const bgData = window.DATA_ULTIMATE_BATTLEGROUND;
    if (!bgData || !bgData.SHAPES) return;
    const n = chosenCount;
    const shapes = bgData.SHAPES.filter((s) => s.minPlayers <= n && n <= s.maxPlayers)
      .sort((a, b) => a.totalHexes - b.totalHexes);
    const autoKey = bgData.DEFAULT_BY_COUNT ? bgData.DEFAULT_BY_COUNT[String(n)] : null;
    const autoShape = shapes.find((s) => s.key === autoKey);
    let html = `<option value="auto">Auto — ${esc(autoShape ? autoShape.family : 'default')}</option>`;
    html += shapes.map((s) => `<option value="${esc(s.key)}">${esc(s.name)}</option>`).join('');
    sel.innerHTML = html;
  }

  function ultimateRules() {
    const rules = {};
    const map = $('#ultMap');
    const ap = $('#ultAP');
    const dice = $('#ultDice');
    if (map && map.value !== 'auto') rules.map = map.value;
    if (ap) rules.military = { actionPoints: Math.max(1, Math.min(6, parseInt(ap.value, 10) || 3)) };
    if (dice && dice.value === 'deck') rules.battle = { dice: 'deck' };
    return rules;
  }

  function selectVariant(v) {
    chosenVariant = v;
    D = window.DATA_VARIANTS[v] || window.DATA;
    const mod = document.querySelector('#moduleBlock .st-copy');
    if (mod) {
      mod.innerHTML = v === 'uprising'
        ? '<b>CHOAM module</b><small>20 contracts, 4 Imperium cards, 4 Intrigues &amp; Shaddam</small>'
        : '<b>CHOAM spaces</b><small>Include the CHOAM agent spaces (Sell Melange · Contract)</small>';
    }
    const grid = $('#gameSelect');
    if (grid) grid.querySelectorAll('.game-tile').forEach((b) => {
      const on = b.dataset.variant === v;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (!(EXPANSION_META[chosenVariant] || []).some((e) => e.id === chosenExpansion)) {
      chosenExpansion = (EXPANSION_META[chosenVariant] || EXPANSION_META.imperium)[0].id;
    }
    renderExpansions();
    updateAdvSettings();
    updateStepCopy();
    updateTagline();
    const firstLeader = orderedLeaders()[0];
    chosenLeader = firstLeader ? firstLeader.id : null;
    renderLeaders();
  }

  function orderedLeaders() {
    const optChoam = $('#optChoam');
    const choamOn = optChoam ? optChoam.checked : true;
    const pool = (D.LEADERS || []).filter((l) => !(chosenVariant === 'uprising' && !choamOn && l.module === 'choam'));
    return pool.slice().sort((a, b) => (a.complexity || 0) - (b.complexity || 0));
  }

  function renderLeaders() {
    const gallery = $('#leaderGallery');
    if (!gallery) return;
    const ordered = orderedLeaders();
    gallery.innerHTML = ordered.map((l) =>
      `<button type="button" class="leader-chip" data-id="${l.id}" role="option" aria-selected="false">
        <img src="${leaderImage(l.id)}" alt="${esc(l.name)}" loading="lazy">
        <span class="lc-name">${esc(l.name)}<br><span class="lc-house">${esc(l.house)}</span></span>
      </button>`).join('');
    gallery.querySelectorAll('.leader-chip').forEach((b) => { b.onclick = () => selectLeader(b.dataset.id); });
    if (!ordered.some((l) => l.id === chosenLeader)) chosenLeader = ordered[0] ? ordered[0].id : null;
    if (chosenLeader) selectLeader(chosenLeader);
  }

  function selectLeader(id) {
    chosenLeader = id;
    const gallery = $('#leaderGallery');
    if (gallery) gallery.querySelectorAll('.leader-chip').forEach((b) => {
      const on = b.dataset.id === id;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const l = D.LEADERS.find((x) => x.id === id);
    const preview = $('#leaderPreview');
    if (!l || !preview) return;
    preview.innerHTML = `<img src="${leaderImage(l.id)}" alt="${esc(l.name)} — ${esc(l.house)}. ${esc(l.ability)}">`;
    preview.classList.remove('pop');
    void preview.offsetWidth;
    preview.classList.add('pop');
  }

  async function startGame() {
    const count = chosenCount;
    const chosen = chosenLeader;
    const playVariant = (chosenVariant === 'imperium' && chosenExpansion === 'ultimate') ? 'ultimate' : chosenVariant;
    const optChoam = $('#optChoam');
    choamEnabled = optChoam ? optChoam.checked : true;
    D = window.DATA_VARIANTS[playVariant] || window.DATA;
    let baronChoices = null;
    if (chosen === 'baron') {
      const factionOpts = FACTIONS.map((f) => ({ label: `${D.FACTIONS[f].name}`, value: f }));
      const first = await uiChoose('Baron Masterstroke — choose your first secret Faction', factionOpts);
      const second = await uiChoose('Baron Masterstroke — choose your second secret Faction',
        factionOpts.filter((o) => o.value !== first));
      baronChoices = [first, second];
    }
    const optOnline = $('#optOnline');
    if (optOnline && optOnline.checked) {
      await startOnlineGame({ count, chosen, playVariant, baronChoices });
      return;
    }
    window.Game = LOCAL_GAME;
    online = null;
    const leaders = [chosen];
    const pool = D.LEADERS.filter((l) => l.id !== chosen).map((l) => l.id);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    for (let i = 1; i < count; i++) leaders.push(pool[i - 1]);
    const names = ['You'];
    for (let i = 1; i < count; i++) names.push('AI ' + i);
    const isAI = names.map((_, i) => i !== 0);
    $('#start').hidden = true;
    $('#game').hidden = false;
    selectedUid = null; inspect = null; busy = false; promptText = '';
    const rules = playVariant === 'ultimate' ? ultimateRules() : {};
    rules.noChoam = !choamEnabled;
    window.Game.start({ playerCount: count, names, isAI, leaders, baronChoices, variant: playVariant, rules }).catch((err) => {
      console.error(err);
      window.UI.toast('Startup error: ' + err.message);
    });
  }

  document.addEventListener('DOMContentLoaded', initStart);
  if (document.readyState !== 'loading') initStart();
})();
