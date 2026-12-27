/* Dune: Imperium — base game engine (browser) */
(function(){
'use strict';
let D = window.DATA;
let CARD_BY_ID = {}, INTRIGUE_BY_ID = {}, SPACE_BY_ID = {};
function indexData(){
  CARD_BY_ID={}; D.CARDS.forEach(c=>CARD_BY_ID[c.id]=c);
  INTRIGUE_BY_ID={}; D.INTRIGUES.forEach(c=>INTRIGUE_BY_ID[c.id]=c);
  SPACE_BY_ID={}; D.SPACES.forEach(s=>SPACE_BY_ID[s.id]=s);
}
indexData();
function useVariant(name){ const reg=window.DATA_VARIANTS||{}; D=(name&&reg[name])?reg[name]:window.DATA; indexData(); }
function variant(){ return D.VARIANT||'imperium'; }

const FACTIONS=['emperor','guild','bg','fremen'];
const COLORS=['#3b82f6','#ef4444','#22c55e','#eab308'];

let uidCounter=1;
const uid=()=>'c'+(uidCounter++);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const clone=x=>JSON.parse(JSON.stringify(x));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

let state=null;
const G = window.Game = {};
// Extension hooks. The base game leaves these empty; optional overlay modules
// (for example engine-ultimate.js) install handlers to add phases and actions.
G.hooks = G.hooks || {};

G.getState=()=>state;
G.factions=FACTIONS;
G.cardById=id=>CARD_BY_ID[id];
G.spaceById=id=>SPACE_BY_ID[id];
G.intrigueById=id=>INTRIGUE_BY_ID[id];

function log(msg,cls){ state.log.push({msg,cls:cls||''}); if(state.log.length>1200)state.log.shift(); UI.log(msg,cls); }
function render(){ UI.render(); }

/* ---------- card helpers ---------- */
function inst(id){ return {uid:uid(), id}; }
function makeDeckFrom(defs){
  const out=[];
  for(const c of defs){ for(let i=0;i<c.copies;i++) out.push(inst(c.id)); }
  return shuffle(out);
}
function drawCards(p,n){
  for(let i=0;i<n;i++){
    if(p.deck.length===0){
      if(p.discard.length===0) break;
      p.deck=shuffle(p.discard); p.discard=[];
    }
    p.hand.push(p.deck.pop());
  }
}
function trashCardEverywhere(p,cu){
  if(!cu) return false;
  const rm=arr=>{const i=arr.findIndex(x=>x.uid===cu.uid); if(i>=0){arr.splice(i,1);return true;} return false;};
  const removed=rm(p.hand)||rm(p.discard)||rm(p.deck)||rm(p.played)||rm(p.setAside||[]);
  if(removed&&cu.id==='assassination-mission'){ p.solari+=4; log(`${p.name} gains 4 Solari from trashing Assassination Mission.`); }
  return removed;
}

/* ---------- player ---------- */
function makePlayer(i,cfg){
  const leader=D.LEADERS.find(l=>l.id===cfg.leaders[i]);
  const p={
    idx:i, name:cfg.names[i]||('Player '+(i+1)), isAI:!!cfg.isAI[i], color:COLORS[i%COLORS.length],
    leader, spice:0, solari:0, water:1, vp:0,
    garrison:3, supplyTroops:9,
    deck:[], hand:[], discard:[], played:[], setAside:[],
    intrigue:[],
    influence:{emperor:0,guild:0,bg:0,fremen:0},
    crossed2:{},above4:{},alliance:{},
    agentsTotal:2, agentsAvail:2, swordmaster:false, council:false, councilSeat:null,
    persuasion:0, combatSwords:0, troopsInConflict:0, combatPassed:false, combatBonus:0,
    controlMarkers:3, hasMentat:false, mentatNextRound:false,
    revealWater:0, revealPersuasion:0, acquiredTop:false, ignoreBlocking:false, anyIconThisTurn:false, inReveal:false,
    baronChoices:null, baronUsed:false,
    manipCard:null, manipDiscount:0,
    smfDiscount:0, bypassLimit:null,
    done:false,
    firstPlayer:false,
    lastDeploy:0,
    spies:3, spySupply:3, spiesOnBoard:[], makerHooks:false,
    sandwormsInConflict:0, sandwormSupply:0, objective:null, completedContracts:0,
    ignoreInf:false, deployAll:false,
  };
  return p;
}
function startingDeck(){
  const ids=[];
  const add=(id,n)=>{for(let i=0;i<n;i++)ids.push(id);};
  add('convincing-argument',2); add('dagger',2); add('diplomacy',1); add('dune-planet',2);
  add('reconnaissance',1); add('seek-allies',1); add('signet-ring',1);
  return shuffle(ids.map(inst));
}

/* ---------- setup ---------- */
G.start=async function(cfg){
  uidCounter=1;
  useVariant(cfg.variant||'imperium');
  if(cfg.rules && cfg.rules.noChoam){
    // optional module: drop the CHOAM spaces from this game (keeps the global data untouched)
    D=Object.assign({}, D, {SPACES:D.SPACES.filter(s=>s.area!=='choam')});
    indexData();
  }
  const reserve=(function(){ const r={}; if(variant()==='uprising'){ for(const c of D.CARDS.filter(x=>x.kind==='reserve')) r[c.id]=(c.copies||1); } else { r.liaison=8; r.monopoly=10; r.foldspace=6; } return r; })();
  state={
    cfg, players:[], round:0, phase:'setup', current:0, first:0,
    imperiumDeck:makeDeckFrom(D.CARDS.filter(c=>c.kind==='imperium')),
    imperiumRow:[], intrigueDeck:[], conflictDeck:[], conflict:null, conflictIdx:0,
    reserve,
    spaces:{}, control:Object.fromEntries(Object.keys(D.CONTROL||{}).map(k=>[k,null])),
    posts:Object.fromEntries((D.POSTS||[]).map(p=>[p.id,null])),
    shieldWall:variant()==='uprising',
    log:[], pending:null, over:false, lastRewards:[],
    mentatOnBoard:variant()!=='uprising',
    rules: cfg.rules || null,
  };
  for(const s of D.SPACES) state.spaces[s.id]={agents:[],bonusSpice:0,voiceBlock:null,usedBy:null};
  // players
  for(let i=0;i<cfg.playerCount;i++) state.players.push(makePlayer(i,cfg));
  for(const p of state.players){
    p.deck=startingDeck();
    drawCards(p,5);
    if(cfg.playerCount===4) p.vp=1;
    if(p.leader.id==='rabban'){p.spice+=1;p.solari+=1;}
    if(variant()==='uprising'){
      const objs=shuffle([...(D.OBJECTIVES||[])]);
      p.objective=objs[p.idx%Math.max(1,objs.length)]||null;
      p.spies=3; p.spySupply=3;
    }
  }
  // baron secret choices
  for(const p of state.players){
    if(p.leader.id==='baron'){
      p.baronChoices=(cfg.baronChoices && p.idx===0) ? cfg.baronChoices.slice(0,2) : shuffle([...FACTIONS]).slice(0,2);
    }
  }
  // conflict deck: 1 x I, 5 x II, all 4 x III
  const c1=shuffle(D.CONFLICTS.filter(c=>c.level===1)).slice(0,1);
  const c2=shuffle(D.CONFLICTS.filter(c=>c.level===2)).slice(0,5);
  const c3=shuffle(D.CONFLICTS.filter(c=>c.level===3));
  state.conflictDeck=[...c3, ...c2, ...c1]; // pop from end => I first
  // intrigue deck
  let intr=[]; for(const c of D.INTRIGUES){for(let i=0;i<c.copies;i++) intr.push(c.id);}
  state.intrigueDeck=shuffle(intr);
  // imperium row
  for(let i=0;i<5;i++) state.imperiumRow.push(state.imperiumDeck.pop());
  state.first=Math.floor(Math.random()*cfg.playerCount);
  if(variant()==='uprising'){ const fp=state.players.find(p=>p.objective&&p.objective.id==='obj-first'); if(fp) state.first=fp.idx; }
  state.current=state.first;
  state.players[state.first].firstPlayer=true;
  state.phase='roundStart';
  log('Game begins. First player: '+state.players[state.first].name,'hl');
  if(G.hooks && G.hooks.init) G.hooks.init(state);
  render();
  await nextRound();
};

async function nextRound(){
  if(state.phase==='end') return;
  state.round++;
  state.phase='roundStart';
  // conflict
  if(state.conflictDeck.length){
    const card=state.conflictDeck.pop();
    state.conflict=card;
    state.conflictIdx++;
    log(`— Round ${state.round} — New Conflict: ${card.name} (${roman(card.level)})`,'hl');
    // defensive bonus: players controlling the conflict's control space
    const ctrl=controlSpaceOfConflict(card);
    if(ctrl){
      for(const p of state.players){
        if(state.control[ctrl]===p.idx){
          let doIt = p.isAI ? true : await UI.confirm(`You control ${D.CONTROL[ctrl].name}. Deploy 1 troop from your supply to the Conflict?`, p.idx);
          if(doIt && p.supplyTroops>0){ p.supplyTroops--; p.troopsInConflict++; log(`${p.name} deploys a defensive troop (controls ${D.CONTROL[ctrl].name}).`); }
        }
      }
    }
  }
  // mentat next round
  for(const p of state.players){ if(p.mentatNextRound){p.mentatNextRound=false;p.hasMentat=true;state.mentatOnBoard=false;log(`${p.name} takes the Mentat for this round.`);} }
  if(hookActive('startRound')) await G.hooks.startRound(state);
  // draw hands to 5
  for(const p of state.players){ drawCards(p, 5-p.hand.length); p.done=false; p.agentsAvail=p.agentsTotal; p.combatSwords=0; p.combatPassed=false; p.ignoreBlocking=false; p.anyIconThisTurn=false; p.persuasion=0; p.troopsInConflict=p.troopsInConflict||0; p.acquiredTop=false; p.manipDiscount=0; p.smfDiscount=0; p.bypassLimit=null; p.lastDeploy=0; }
  // council persuasion handled in reveal
  state.phase='playerTurns';
  state.current=state.first;
  if(state.players[state.current].firstPlayer){} // marker already
  render();
  if(hookActive('commandPhase')){ await G.hooks.commandPhase(); return; }
  await beginTurn();
}

function controlSpaceOfConflict(card){
  for(const r of (card&&card.rewards)||[]) for(const e of r) if((e.k||e.kind)==='control') return e.arg;
  return null;
}
/* Shield Wall (Uprising): while the token stands, sandworms cannot be
   summoned to Conflicts at Arrakeen, Spice Refinery or Imperial Basin. */
const SHIELD_WALL_LOCATIONS=[
  {name:'Arrakeen', id:'arrakeen', conflictIds:['battle-for-arrakeen','siege-of-arrakeen']},
  {name:'Spice Refinery', id:'spice-refinery', conflictIds:['battle-for-spice-refinery','seize-spice-refinery']},
  {name:'Imperial Basin', id:'imperial-basin', conflictIds:['battle-for-imperial-basin','secure-imperial-basin']},
];
function shieldWallLocation(card){
  if(!card) return null;
  const name=String(card.name||'');
  for(const loc of SHIELD_WALL_LOCATIONS) if(name.indexOf(loc.name)>=0) return loc;
  for(const loc of SHIELD_WALL_LOCATIONS) if(loc.conflictIds.indexOf(card.id)>=0) return loc;
  return null;
}
function shieldWallProtected(card){ return !!shieldWallLocation(card); }
function shieldWallProtectedSpace(id){ return SHIELD_WALL_LOCATIONS.some(loc=>loc.id===id); }
function shieldWallBusy(p){
  if(!state||!state.shieldWall) return false;
  const hasWorm=(list)=>((list||[]).some(e=>e&&(e.kind||e.k)==='sandworm'));
  for(const c of (p&&p.hand)||[]){ const d=CARD_BY_ID[c.id]; if(d&&(hasWorm(d.agent)||hasWorm(d.reveal))) return true; }
  for(const id of (p&&p.intrigue)||[]){ const d=INTRIGUE_BY_ID[id]; if(d&&(hasWorm(d.plot)||hasWorm(d.combat))) return true; }
  return !!(p&&p.sandwormsInConflict>0);
}
function roman(n){return n===1?'I':n===2?'II':'III';}

async function beginTurn(){
  if(state.phase==='end') return;
  if(state.players.every(p=>p.done)){ await startCombat(); return; }
  const p=state.players[state.current];
  if(p.done){ advancePlayer(); return; }
  p.lastDeploy=0;
  // voice markers clear at start of the blocker's turn
  for(const s of Object.values(state.spaces)) if(s.voiceBlock===p.idx) s.voiceBlock=null;
  render();
  if(hookActive('beginTurn')){ await G.hooks.beginTurn(p); return; }
  if(p.isAI){ await sleep(420); render(); await aiTurn(p); }
  else UI.setPrompt(`${p.name}: choose a card and a board space, or take your Reveal turn.`, p.idx);
}
function advancePlayer(){
  // next player in seat order who is not done
  let n=state.current;
  for(let i=0;i<state.players.length;i++){
    n=(n+1)%state.players.length;
    if(!state.players[n].done){ state.current=n; beginTurn(); return; }
  }
  state.current=state.first;
  startCombat();
}
// Called at the end of an agent or Reveal action. An overlay can take over the
// turn loop; otherwise the base game advances to the next player.
function afterAction(){
  if(hookActive('afterAction')){ G.hooks.afterAction(); return; }
  advancePlayer();
}
// A hook only applies when it is installed and its optional isActive() gate
// says so. Without a gate the hook is assumed active.
function hookActive(name){
  return !!(G.hooks && typeof G.hooks[name]==='function' && (!G.hooks.isActive || G.hooks.isActive()));
}

function hasKwisatz(def){ return (def.agent||[]).some(e=>e.kind==='kwisatz'); }
G.canPlace=(p,cardDef,spaceId)=>{
  const sp=SPACE_BY_ID[spaceId]; const st=state.spaces[spaceId];
  if(!sp||!st) return false;
  const kw=hasKwisatz(cardDef);
  if(!(p.agentsAvail>0) && !kw) return false;
  // icon match (Kwisatz Haderach ignores icons)
  const icons=p.anyIconThisTurn?['emperor','guild','bg','fremen','landsraad','city','spice','spy']:cardDef.icons;
  if(!kw && !icons.includes(sp.icon) && !(icons.includes('spy') && spaceHasSpyConnect(p,spaceId))) return false;
  // voice
  if(st.voiceBlock!==null && st.voiceBlock!==p.idx) return false;
  // occupation: Kwisatz Haderach may send to an occupied space; Helena/effects allow sharing
  if(st.agents.length>0 && !kw){
    if(st.agents.includes(p.idx)) return false;
    const allowsShare = (p.ignoreBlocking || (p.leader.id==='helena' && (sp.area==='landsraad'||sp.area==='city')));
    if(!allowsShare) return false;
  }
  // requirements
  if(sp.req==='fremen2' && p.influence.fremen<2) return false;
  if(sp.req==='noswordmaster' && (p.swordmaster || kw)) return false;
  if(sp.req==='nocouncil' && (p.council || kw)) return false;
  if(!p.ignoreInf && sp.req){ const rm=String(sp.req).match(/^inf:(\w+):(\d+)$/); if(rm && (p.influence[rm[1]]||0)<parseInt(rm[2],10)) return false; }
  // cost affordability: base cost, plus at least one affordable option if the space has options
  const cost=spaceCost(p,sp);
  for(const c of cost){ if(c.k==='solari'&&p.solari<c.n)return false; if(c.k==='spice'&&p.spice<c.n)return false; if(c.k==='water'&&p.water<c.n)return false; if(c.k==='vp'&&p.vp<c.n)return false; }
  if(sp.options && sp.options.length && !sp.options.some(o=>canPay(p,o.cost))) return false;
  return true;
};
function spaceCost(p,sp){
  let cost=(sp.cost||[]).map(c=>({k:c.kind,n:c.n}));
  if(p.leader.id==='leto' && sp.area==='landsraad'){ cost=cost.map(c=>c.k==='solari'?{k:'solari',n:Math.max(0,c.n-1)}:c); }
  return cost;
}

/* ---------- agent turn ---------- */
G.playAgent=async function(cardUid,spaceId){
  const p=state.players[state.current];
  if(p.done) return;
  const ci=p.hand.findIndex(c=>c.uid===cardUid); if(ci<0) return;
  const card=p.hand[ci]; const def=CARD_BY_ID[card.id];
  if(!G.canPlace(p,def,spaceId)){ UI.toast('You cannot place there.'); return; }
  p.hand.splice(ci,1);
  // pay space cost
  await paySpaceCost(p,spaceId);
  const sp=SPACE_BY_ID[spaceId], st=state.spaces[spaceId];
  if(!st.agents.includes(p.idx)) st.agents.push(p.idx);
  const hasSpaceInf=(def.agent||[]).some(e=>(e.kind||e.k)==='spaceinf');
  const ctx={recruited:0, source:'agent', spaceId, carryall:def.id==='carryall', card};
  log(`${p.name} sends an Agent to ${sp.name} with ${def.name}.`);
  // control bonus
  for(const ck in D.CONTROL){
    if(ck===spaceControlKey(spaceId)){
      const owner=state.control[ck];
      if(owner!==null && owner!==undefined){ grant(owner, D.CONTROL[ck].bonus); }
    }
  }
  // board effect
  await applySpace(p,sp,ctx);
  // faction influence (skipped when the card itself gains it, e.g. Power Play)
  if(sp.faction && !hasSpaceInf) await gainInfluence(p,sp.faction,1);
  // card agent effect: put the card in play first so self-trash and "another card" checks work
  p.played.push(card);
  await applyEffects(p,def.agent||[],ctx);
  // deploy step
  if(sp.combat){
    if(hookActive('combatDeploy')){ await G.hooks.combatDeploy(p, ctx); }
    else { await deployPrompt(p, ctx.recruited||0); }
  }
  // Baron Masterstroke: triggered by deploying 4+ troops this turn
  if(p.leader.id==='baron' && !p.baronUsed && p.lastDeploy>=4){
    p.baronUsed=true;
    for(const f of p.baronChoices) await gainInfluence(p,f,1);
    log(`${p.name} reveals Masterstroke and gains influence with ${p.baronChoices.map(f=>D.FACTIONS[f].name).join(' and ')}.`,'hl');
  }
  if(p.agentsAvail>0) p.agentsAvail--;
  render();
  afterAction();
};

function spaceControlKey(spaceId){ return (D.CONTROL&&D.CONTROL[spaceId])?spaceId:null; }

/* ---------- Uprising: spies, sandworms, contracts ---------- */
function spaceHasSpyConnect(p,spaceId){
  for(const post of (D.POSTS||[])){ if(post.spaces.includes(spaceId) && state.posts[post.id]===p.idx) return true; }
  return false;
}
async function placeSpy(p,n){
  for(let i=0;i<(n||1);i++){
    let free=(D.POSTS||[]).filter(post=>state.posts[post.id]===null);
    if(!free.length){ log('No free observation post for a Spy.'); break; }
    // AI prefers a post connected to a combat/faction space; human gets the first free one
    const post=free[0];
    state.posts[post.id]=p.idx; p.spies=Math.max(0,(p.spies||0)-1);
    log(`${p.name} places a Spy.`);
  }
}
async function recallSpy(p,n){
  let done=0;
  for(let i=0;i<(n||1);i++){
    const mine=(D.POSTS||[]).filter(post=>state.posts[post.id]===p.idx);
    if(!mine.length) break;
    state.posts[mine[0].id]=null; p.spies=(p.spies||0)+1; done++;
  }
  if(done) log(`${p.name} recalls ${done} Spy.`);
  return done;
}
async function summonSandworm(p,n){
  if(state.shieldWall && shieldWallProtected(state.conflict)){
    log(`${p.name} cannot summon a sandworm — the Shield Wall protects this Conflict.`);
    return;
  }
  p.sandwormsInConflict=(p.sandwormsInConflict||0)+(n||1); adjustStrength(p);
  log(`${p.name} summons ${n||1} sandworm(s) to the Conflict.`);
}
async function takeContract(p){
  p.completedContracts=(p.completedContracts||0)+1;
  p.solari+=2; log(`${p.name} takes a Contract (no CHOAM module: +2 Solari).`);
}
async function recallAgent(p){
  for(const sid in state.spaces){ const st=state.spaces[sid]; const i=st.agents.indexOf(p.idx); if(i>=0){ st.agents.splice(i,1); p.agentsAvail=Math.min(p.agentsAvail+1,p.agentsTotal); log(`${p.name} recalls an Agent from ${SPACE_BY_ID[sid].name}.`); return; } }
}
async function acquireFree(p,maxCost){
  const options=state.imperiumRow.map((c,i)=>({label:`${CARD_BY_ID[c.id].name} (${CARD_BY_ID[c.id].cost})`,value:i})).filter(x=>CARD_BY_ID[state.imperiumRow[x.value].id].cost<=maxCost);
  if(!options.length){ return; }
  let idx; if(p.isAI) idx=options[0].value; else idx=await UI.choose({title:`Acquire a card costing ${maxCost} or less`,options:[...options,{label:'Cancel',value:null}]},p.idx);
  if(idx===null||idx===undefined) return;
  const card=state.imperiumRow.splice(idx,1)[0]; await acquireCard(p,CARD_BY_ID[card.id],false); refillRow();
}

async function payBoardCost(p,cost,ctx){
  let paidSolari=0;
  for(const c of cost){
    if(c.n<=0)continue;
    const k=c.kind||c.k;
    if(k==='solari'){p.solari-=c.n;paidSolari+=c.n;}
    else if(k==='spice')p.spice-=c.n;
    else if(k==='water')p.water-=c.n;
    else if(k==='vp')p.vp-=c.n;
    else if(k==='trashself'&&ctx&&ctx.card) trashCardEverywhere(p,ctx.card);
    else if(k==='loseinf') await loseInfluence(p,1);
  }
  if(paidSolari>0){ log(`${p.name} pays ${paidSolari} Solari.`); if(p.leader.id==='ilban'){ drawCards(p,1); log(`${p.name}'s Ruthless Negotiator draws a card.`);} }
}
async function paySpaceCost(p,spaceId){
  const sp=SPACE_BY_ID[spaceId];
  await payBoardCost(p,spaceCost(p,sp),null);
  if(sp.id==='council' && p.leader.id==='memnon'){ await gainInfluence(p,'?',1); }
}
async function loseInfluence(p,n){
  const options=FACTIONS.filter(f=>p.influence[f]>0);
  if(!options.length) return;
  let f; if(p.isAI) f=aiPickFaction(p); else f=await UI.chooseFaction('Lose 1 Influence with which Faction?',options,p.idx);
  if(f) await gainInfluence(p,f,-n);
}

async function deployPrompt(p, recruited){
  const maxFromGarrison=Math.min(p.garrison, recruited+2);
  if(maxFromGarrison<=0){ return; }
  let n;
  if(p.isAI){ n=maxFromGarrison; }
  else n=await UI.chooseNumber(`Deploy troops to the Conflict (0–${maxFromGarrison})`,0,maxFromGarrison,Math.min(maxFromGarrison, p.garrison), p.idx);
  if(n>0){ p.garrison-=n; p.troopsInConflict+=n; p.lastDeploy+=n; log(`${p.name} deploys ${n} troop(s) to the Conflict.`); }
}
async function deployGarrison(p,n,promptText){
  n=Math.min(n,p.garrison);
  if(n<=0)return 0;
  let k=n;
  if(!p.isAI && promptText){ k=await UI.chooseNumber(promptText,0,n,n, p.idx); }
  if(k>0){p.garrison-=k;p.troopsInConflict+=k;p.lastDeploy+=k;log(`${p.name} deploys ${k} troop(s) to the Conflict.`);}
  return k;
}

/* ---------- space effects ---------- */
async function applySpace(p,sp,ctx){
  if(sp.maker){
    const st=state.spaces[sp.id];
    const bonus = st.bonusSpice||0; st.bonusSpice=0;
    if(variant()==='uprising'){
      if(bonus){ p.spice+=bonus; log(`${p.name} gathers ${bonus} bonus spice at ${sp.name}.`); }
      // fall through to the space's own gain / options below
    } else {
      const baseRaw = sp.id==='imperial-basin'?1 : sp.id==='hagga'?2 : 3;
      const base = (ctx&&ctx.carryall) ? baseRaw*2 : baseRaw;
      if(ctx&&ctx.carryall) log(`${p.name}'s Carryall doubles the base spice.`);
      let total=base+bonus;
      if(p.leader.id==='ariana'){ total=Math.max(0,total-1); drawCards(p,1); log('Spice Addict: 1 less spice and draw a card.'); }
      p.spice+=total; log(`${p.name} harvests ${total} spice${bonus?` (incl. ${bonus} bonus)`:''}.`);
      return;
    }
  }
  if(sp.options && sp.options.length){
    const affordable=sp.options.filter(o=>canPay(p,o.cost));
    let opt;
    if(p.isAI){ opt=affordable.slice(-1)[0]; }
    else if(!affordable.length){ UI.toast('You cannot afford any option here.'); }
    else opt=await UI.choose({title:`${sp.name}: choose an option`,options:affordable.map(o=>({label:o.label,value:o}))}, p.idx);
    if(opt){ await payBoardCost(p,opt.cost||[],ctx); await applyEffects(p,opt.gain||[],ctx); }
  }
  if(sp.gain&&sp.gain.length){ await applyEffects(p,sp.gain,ctx); }
  // special board effects
  if(sp.id==='secrets'){ await stealIntrigue(p); }
  if(sp.id==='foldspace'){ await acquireReserve(p,'foldspace'); }
  if(sp.id==='mentat'){ if(state.mentatOnBoard){state.mentatOnBoard=false;p.hasMentat=true;p.agentsAvail++;p.agentsTotal=p.agentsTotal;log(`${p.name} takes the Mentat (extra Agent this round).`);} }
  if(sp.id==='swordmaster'){ if(!p.swordmaster){p.swordmaster=true;p.agentsTotal=3;p.agentsAvail++;log(`${p.name} gains the Swordmaster (third Agent).`);} }
  if(sp.id==='council'){ if(!p.council){p.council=true; log(`${p.name} takes a High Council seat (+2 persuasion each Reveal).`);} }
  if(sp.id==='sell'){ /* handled by options */ }
}

async function stealIntrigue(p){
  for(const q of state.players){
    if(q.idx===p.idx) continue;
    if(q.intrigue.length>=4){
      const i=Math.floor(Math.random()*q.intrigue.length);
      const id=q.intrigue.splice(i,1)[0];
      p.intrigue.push(id);
      log(`${p.name} steals an Intrigue card from ${q.name}.`);
    }
  }
}

function canPay(p,cost){ return (cost||[]).every(c=>{ const k=c.kind||c.k; const n=c.n; if(k==='solari')return p.solari>=n; if(k==='spice')return p.spice>=n; if(k==='water')return p.water>=n; if(k==='vp')return p.vp>=n; if(k==='loseinf')return FACTIONS.some(f=>p.influence[f]>0); return true; }); }
async function payCosts(p,cost,ctx){
  for(const c of cost||[]){
    const k=c.kind||c.k; const n=c.n;
    if(k==='solari')p.solari-=n; else if(k==='spice')p.spice-=n; else if(k==='water')p.water-=n; else if(k==='vp')p.vp-=n;
    else if(k==='trashself'&&ctx&&ctx.card) trashCardEverywhere(p,ctx.card);
    else if(k==='loseinf') await loseInfluence(p,n);
  }
}

/* ---------- effects ---------- */
function grant(idx,bonus){ if(!bonus)return; applyBonus(state.players[idx], bonus); }
function applyBonus(p,b){
  if(b.kind==='solari')p.solari+=b.n;
  else if(b.kind==='spice')p.spice+=b.n;
  else if(b.kind==='water')p.water+=b.n;
  else if(b.kind==='troops'){p.garrison+=b.n;p.supplyTroops-=b.n;}
}

async function applyEffects(p,effects,ctx){
  for(const e of effects||[]){ await applyEffect(p,e,ctx); }
}
async function applyEffect(p,e,ctx){
  if(!e) return;
  const n=e.n||0;
  switch(e.kind){
    case 'persuasion': p.persuasion+=n; break;
    case 'swords': p.combatSwords+=n; adjustStrength(p); break;
    case 'solari': p.solari+=n; break;
    case 'spice': {
      let nn=n;
      if(ctx&&ctx.harvest && p.leader.id==='ariana'){ nn=Math.max(0,n-1); await drawCards(p,1); log('Spice Addict: 1 less spice, draw a card.'); }
      p.spice+=nn; break;
    }
    case 'water': p.water+=n; break;
    case 'troops': p.garrison+=n; p.supplyTroops-=n; if(ctx){ctx.recruited=(ctx.recruited||0)+n;} break;
    case 'troopsin': p.troopsInConflict+=n; p.supplyTroops-=n; if(ctx){ctx.recruited=(ctx.recruited||0)+n;} break;
    case 'draw': drawCards(p,n); break;
    case 'intrigue': await drawIntrigue(p,n); break;
    case 'vp': p.vp+=n; break;
    case 'inf': await gainInfluence(p,e.arg,n); break;
    case 'infany': {
      let f;
      if(p.isAI){ f=aiPickFaction(p); }
      else f=await UI.chooseFaction('Gain '+n+' Influence with which Faction?',FACTIONS, p.idx);
      await gainInfluence(p,f,n); break;
    }
    case 'inf2': await gainInfluence(p,e.arg,n); break;
    case 'loseinf': {
      let f; if(p.isAI)f=FACTIONS[0]; else f=await UI.chooseFaction('Lose 1 Influence with which Faction?',FACTIONS.filter(x=>p.influence[x]>0), p.idx);
      if(f) await gainInfluence(p,f,-1);
      break;
    }
    case 'trash': await trashPrompt(p); break;
    case 'trashself': trashCardEverywhere(p,ctx.card); break;
    case 'trashacq': if(ctx&&ctx.card){ trashCardEverywhere(p,ctx.card); log(`${p.name} trashes ${CARD_BY_ID[ctx.card.id].name}.`); } break;
    case 'deploy': await deployGarrison(p,n); break;
    case 'deployx': await deployGarrison(p,n,'Deploy up to '+n+' troops to the Conflict'); break;
    case 'retreat': {
      let k=Math.min(n,p.troopsInConflict);
      if(k>0){ if(!p.isAI) k=await UI.chooseNumber('Retreat up to '+k+' troops',0,k,0, p.idx); p.troopsInConflict-=k; p.garrison+=k; adjustStrength(p); log(`${p.name} retreats ${k} troop(s).`); }
      break;
    }
    case 'control': if(D.CONTROL[e.arg]){ state.control[e.arg]=p.idx; log(`${p.name} takes control of ${D.CONTROL[e.arg].name}.`); } break;
    case 'mentat': break; // board space is handled in applySpace (extra Agent this round)
    case 'council': if(!p.council){p.council=true;log(`${p.name} takes a High Council seat (+2 persuasion each Reveal).`);} break;
    case 'swordmaster': if(!p.swordmaster){p.swordmaster=true;p.agentsTotal=3;p.agentsAvail++;log(`${p.name} gains the Swordmaster (third Agent).`);} break;
    case 'signet': await signet(p); break;
    case 'if': {
      if(await checkCond(p,e.arg,ctx)) await applyEffects(p,e.then||[],ctx);
      break;
    }
    case 'or': {
      const branches=e.or||[];
      let idx;
      if(p.isAI) idx=aiPickBranch(p,branches);
      else idx=await UI.choose({title:'Choose one',options:branches.map((b,i)=>({label:summaryEffects(b),value:i}))}, p.idx);
      if(idx!==undefined&&idx!==null) await applyEffects(p,branches[idx],ctx);
      break;
    }
    case 'pay': {
      if(!canPay(p,e.cost)) break;
      let doIt=p.isAI?aiWantsPay(p,e):await UI.confirm('Pay '+costText(e.cost)+' to '+summaryEffects(e.then)+'?', p.idx);
      if(doIt){ await payCosts(p,e.cost,ctx); await applyEffects(p,e.then||[],ctx); }
      break;
    }
    case 'carryall': break;
    case 'kwisatz': break;
    case 'voice': await voiceEffect(p); break;
    case 'oppgarrison': { const q=await pickOpponent(p); if(q){const k=Math.min(n,q.garrison);q.garrison-=k;q.supplyTroops+=k;log(`${q.name} loses ${k} garrison troop(s).`);} break; }
    case 'oppdiscard': { const q=await pickOpponent(p); if(q){for(let i=0;i<n;i++){ if(q.hand.length){const j=Math.floor(Math.random()*q.hand.length);q.discard.push(q.hand.splice(j,1)[0]);}} log(`${q.name} discards ${n} card(s).`);} break; }
    case 'oppchoose': await testOfHumanity(p); break;
    case 'bgdiscard': {
      const picks=p.discard.filter(c=>{const d=CARD_BY_ID[c.id];return d&&(d.faction==='bg'||d.faction2==='bg');});
      if(!picks.length){ UI.toast('No Bene Gesserit card in your discard pile.'); break; }
      let cu;
      if(p.isAI) cu=picks[picks.length-1];
      else {
        const pick=await UI.choose({title:'Draw a Bene Gesserit card from your discard pile',options:picks.map(c=>({label:CARD_BY_ID[c.id].name,value:c.uid}))}, p.idx);
        if(!pick) break; cu=picks.find(c=>c.uid===pick);
      }
      if(cu){ p.discard.splice(p.discard.indexOf(cu),1); p.hand.push(cu); log(`${p.name} returns ${CARD_BY_ID[cu.id].name} from the discard pile to hand.`); }
      break;
    }
    case 'smf': p.smfDiscount=Math.max(p.smfDiscount||0,n); break;
    case 'perfaction': {
      const cnt=p.played.filter(c=>{const d=CARD_BY_ID[c.id];return d&&(d.faction===e.arg||d.faction2===e.arg);}).length;
      p.persuasion+=n*cnt;
      if(cnt) log(`${p.name} gains ${n*cnt} persuasion from ${e.arg} cards in play.`);
      break;
    }
    case 'spaceinf': {
      const sp=ctx&&ctx.spaceId?SPACE_BY_ID[ctx.spaceId]:null;
      if(sp&&sp.faction) await gainInfluence(p, sp.faction, n);
      else { let f; if(p.isAI)f=aiPickFaction(p); else f=await UI.chooseFaction('Gain '+n+' Influence with which Faction?',FACTIONS,p.idx); await gainInfluence(p,f,n); }
      break;
    }
    case 'secrets': break;
    case 'mentatgain': break;
    /* ---- Uprising ---- */
    case 'spy': await placeSpy(p,n); break;
    case 'recallspy': await recallSpy(p,n); break;
    case 'gather': { const ok=await recallSpy(p,1); drawCards(p,1); log(`${p.name} recalls a Spy to Gather Intelligence (draws a card).`); break; }
    case 'sandworm': await summonSandworm(p,n); break;
    case 'makerhook': if(!p.makerHooks){p.makerHooks=true;log(`${p.name} takes a Maker Hooks token.`);} break;
    case 'detonate': {
      if(state.shieldWall){
        const doIt=p.isAI ? shieldWallBusy(p)
          : await UI.confirm('Detonate the Shield Wall? Remove the Shield Wall token from the board (sandworms may then be summoned to any Conflict).', p.idx);
        if(doIt){ state.shieldWall=false; log(`${p.name} detonates the Shield Wall — the token is removed and returned to the box.`,'hl'); }
        else log(`${p.name} leaves the Shield Wall standing.`);
      }
      break;
    }
    case 'contract': await takeContract(p); break;
    case 'stealintrigue': await stealIntrigue(p); break;
    case 'recallagent': await recallAgent(p); break;
    case 'trashintrigue': { if(p.intrigue.length){const j=Math.floor(Math.random()*p.intrigue.length); p.intrigue.splice(j,1); log(`${p.name} trashes an Intrigue card.`);} break; }
    case 'acquire': await acquireFree(p,n||3); break;
    case 'discard': { for(let i=0;i<n;i++){ if(p.hand.length){const j=Math.floor(Math.random()*p.hand.length);p.discard.push(p.hand.splice(j,1)[0]);}} log(`${p.name} discards ${n} card(s).`); break; }
    case 'trashcard': await trashPrompt(p); break;
    case 'ignoreinf': p.ignoreInf=true; log('Influence requirements are ignored this turn.'); break;
    case 'deployall': p.deployAll=true; break;
    case 'default': break;
  }
}

function aiPickFaction(p){ // prefer faction closest to next threshold / alliance
  let best=FACTIONS[0],bs=-1;
  for(const f of FACTIONS){ let s=p.influence[f]; if(p.influence[f]===1)s+=2; if(p.influence[f]===3)s+=3; if(p.alliance[f]===undefined&&p.influence[f]>=3)s+=2; if(s>bs){bs=s;best=f;} }
  return best;
}
function aiPickBranch(p,branches){
  // pick branch with highest heuristic value
  let best=0,bs=-1;
  branches.forEach((b,i)=>{let s=0;b.forEach(e=>{s+=effectScore(p,e);});if(s>bs){bs=s;best=i;}});
  return best;
}
function effectScore(p,e){ const n=e.n||0; switch(e.kind){case'vp':return n*10;case'inf':return n*5;case'infany':return n*5;case'solari':return n;case'spice':return n;case'water':return n*2;case'troops':return n;case'troopsin':return n;case'swords':return n;case'persuasion':return n;case'deployx':return n;case'detonate':return (state&&state.shieldWall&&shieldWallBusy(p))?n+6:(n?1:-1);default:return 0;} }
function aiWantsPay(p,e){ return effectScoreTotal(e.then)>0 && canPay(p,e.cost); }
function effectScoreTotal(es){ let s=0; for(const e of es||[])s+=effectScore(null,e); return s; }

async function checkCond(p,cond,ctx){
  if(!cond)return true;
  const parts=String(cond).split(':');
  if(parts[0]==='card'){
    const cur=ctx&&ctx.card?ctx.card.uid:null;
    return p.played.some(c=>{ if(c.uid===cur)return false; const d=CARD_BY_ID[c.id]; return d&&(d.faction===parts[1]||d.faction2===parts[1]); });
  }
  if(parts[0]==='ally') return p.alliance[parts[1]]===p.idx;
  if(parts[0]==='inf') return p.influence[parts[1]]>=parseInt(parts[2]);
  return true;
}

async function trashPrompt(p){
  let pool=[...p.hand,...p.discard,...p.played];
  if(!pool.length)return;
  let cu;
  if(p.isAI){ cu=pool[0]; }
  else {
    const pick=await UI.choose({title:'Trash a card (optional)',optional:true,options:pool.map(c=>({label:CARD_BY_ID[c.id].name,value:c.uid}))}, p.idx);
    if(!pick){return;} cu=pool.find(c=>c.uid===pick);
  }
  if(cu&&trashCardEverywhere(p,cu)) log(`${p.name} trashes ${CARD_BY_ID[cu.id].name}.`);
}

async function testOfHumanity(p){
  for(const q of state.players){
    if(q.idx===p.idx)continue;
    const canDiscard=q.hand.length>0, canLose=q.troopsInConflict>0;
    if(!canDiscard&&!canLose)continue;
    let choice;
    if(q.isAI){ choice=canDiscard?'discard':'lose'; }
    else if(!canDiscard||!canLose){ choice=canDiscard?'discard':'lose'; }
    else choice=await UI.choose({title:`Test of Humanity: ${q.name}, discard a card or lose a deployed troop?`,options:[{label:'Discard a card',value:'discard'},{label:'Lose a troop',value:'lose'}]}, q.idx);
    if(choice==='discard'){ if(q.hand.length){const j=Math.floor(Math.random()*q.hand.length);q.discard.push(q.hand.splice(j,1)[0]);} }
    else { q.troopsInConflict--; q.supplyTroops++; adjustStrength(q); }
  }
}

async function voiceEffect(p){
  const opts=D.SPACES.filter(s=>!state.spaces[s.id].voiceBlock);
  let sid;
  if(p.isAI) sid=opts[Math.floor(Math.random()*opts.length)].id;
  else sid=await UI.choose({title:'The Voice: choose a space to bar',options:opts.map(s=>({label:s.name,value:s.id}))}, p.idx);
  if(sid){ state.spaces[sid].voiceBlock=p.idx; log(`${p.name} uses The Voice to bar ${SPACE_BY_ID[sid].name}.`); }
}

function adjustStrength(p){
  const units=(p.troopsInConflict||0)+(p.sandwormsInConflict||0);
  if(units<=0){ p.combatSwords=0; }
  p.strength = units>0 ? (p.troopsInConflict||0)*2 + (p.sandwormsInConflict||0)*3 + p.combatSwords + (p.combatBonus||0) : 0;
}

/* ---------- influence ---------- */
async function gainInfluence(p,f,n){
  if(f==='?'){ let ff; if(p.isAI)ff=aiPickFaction(p); else ff=await UI.chooseFaction('Gain Influence with which Faction?',FACTIONS, p.idx); return gainInfluence(p,ff,n); }
  if(!FACTIONS.includes(f))return;
  const old=p.influence[f];
  if(n>0 && hookActive('influenceCap')){
    const cap=G.hooks.influenceCap(p,f);
    if(typeof cap==='number' && old>=cap) { log(`${p.name} cannot gain more ${D.FACTIONS[f].name} influence (cap ${cap}, needs more presence).`); return; }
    p.influence[f]=Math.max(0, Math.min(cap, old+n));
  } else {
    p.influence[f]=Math.max(0, Math.min(6, old+n));
  }
  const nw=p.influence[f];
  if(n>0){
    if(old<2&&nw>=2){ p.crossed2[f]=true; p.vp+=1; log(`${p.name} reaches 2 ${D.FACTIONS[f].name} influence (+1 VP).`); }
    if(old<4&&nw>=4){ p.above4[f]=true; if((!hookActive('autoAlliance') || G.hooks.autoAlliance()) && D.FACTIONS[f].bonus) applyBonus(p,D.FACTIONS[f].bonus); log(`${p.name} reaches 4 ${D.FACTIONS[f].name} influence.`); }
    // alliance (base game: influence 4 grants the token; overlays may replace this)
    if(nw>=4 && (!hookActive('autoAlliance') || G.hooks.autoAlliance())){
      const holder=state.players.find(q=>q.alliance[f]===q.idx);
      if(!holder){ p.alliance[f]=p.idx; p.vp+=1; log(`${p.name} takes the ${D.FACTIONS[f].name} Alliance (+1 VP).`,'hl'); }
      else if(holder.idx!==p.idx && nw>holder.influence[f]){ holder.alliance[f]=undefined; holder.vp-=1; p.alliance[f]=p.idx; p.vp+=1; log(`${p.name} takes the ${D.FACTIONS[f].name} Alliance from ${holder.name}.`,'hl'); }
    }
  } else if(n<0){
    if(old>=2&&nw<2&&p.crossed2[f]){ p.crossed2[f]=false; p.vp-=1; log(`${p.name} drops below 2 ${D.FACTIONS[f].name} influence (-1 VP).`); }
    const holder=state.players.find(q=>q.alliance[f]===q.idx);
    if(holder&&holder.idx===p.idx&&nw<holder.influence[f]){ /* handled by passing above */ }
  }
  render();
}
function countSMF(p){ return p.deck.concat(p.discard,p.hand,p.played).filter(c=>c.id==='monopoly').length; }

/* ---------- intrigue ---------- */
async function drawIntrigue(p,n){
  for(let i=0;i<n;i++){ if(!state.intrigueDeck.length){ // reshuffle played intrigues? There is a single deck of 40; if empty, no more.
      log('The Intrigue deck is empty.'); break; }
    p.intrigue.push(state.intrigueDeck.pop()); }
}
G.playIntrigue=async function(cardId){
  const p=state.players[state.current];
  const i=p.intrigue.indexOf(cardId); if(i<0)return;
  const def=INTRIGUE_BY_ID[cardId];
  const canPlot = def.type==='plot' || (def.plot&&def.plot.length);
  const canCombat = def.type==='combat'||def.type==='combo'||(def.combat&&def.combat.length);
  const allowed = (canPlot && state.phase==='playerTurns' && !p.done) || (canCombat && state.phase==='combat');
  if(!allowed){ UI.toast('That Intrigue cannot be played now.'); return; }
  p.intrigue.splice(i,1);
  log(`${p.name} plays Intrigue: ${def.name}.`,'intr');
  await resolveIntrigue(p,def,{combat:state.phase==='combat'});
  render();
};

async function resolveIntrigue(p,def,ctx){
  if(def.plot!==undefined||def.combat!==undefined||def.endgame!==undefined){
    let eff=def.plot||[];
    if(ctx&&ctx.combat&&def.combat&&def.combat.length) eff=def.combat;
    else if(ctx&&ctx.endgame&&def.endgame&&def.endgame.length) eff=def.endgame;
    await applyEffects(p,eff,ctx); return;
  }
  if(def.effect){ await applyEffects(p,def.effect.map(e=>({...e,kind:e.kind||e.k})),ctx); return; }
  switch(def.special){
    case 'bribery': {
      if(p.solari<2){UI.toast('Need 2 Solari.');break;}
      if((p.isAI ? true : await UI.confirm('Pay 2 Solari for 1 Influence with any Faction?', p.idx))){ p.solari-=2; await gainInfluence(p,'?',1);} break;
    }
    case 'refocus': p.deck=shuffle(p.deck.concat(p.discard)); p.discard=[]; drawCards(p,1); break;
    case 'alliedArmada': {
      if(!hasAlliance(p)){UI.toast('Requires a Faction Alliance.');break;}
      if(p.spice<2){UI.toast('Need 2 spice.');break;}
      if((p.isAI ? true : await UI.confirm('Spend 2 spice for +8 strength?', p.idx))){p.spice-=2;p.combatSwords+=8;adjustStrength(p);log('+8 strength.');}
      break;
    }
    case 'demandRespect': {
      if(ctx&&ctx.win) await gainInfluence(p,'?',1);
      break;
    }
    case 'poisonSnooper': {
      if(!p.deck.length){UI.toast('Deck empty.');break;}
      const card=p.deck[p.deck.length-1];
      const take=(p.isAI ? true : await UI.confirm('Top card: '+CARD_BY_ID[card.id].name+'. Draw it? (Cancel = trash it)', p.idx));
      p.deck.pop(); if(take){p.hand.push(card);log('Drew '+CARD_BY_ID[card.id].name+'.');} else {log('Trashed '+CARD_BY_ID[card.id].name+'.');}
      break;
    }
    case 'dispatchEnvoy': p.anyIconThisTurn=true; log('Your card this turn has all Faction icons.'); break;
    case 'infiltrate': p.ignoreBlocking=true; break;
    case 'masterTactician': {
      const c=(p.isAI ? 's' : await UI.choose({title:'Master Tactician',options:[{label:'+3 strength',value:'s'},{label:'Retreat up to 3 troops',value:'r'}]}, p.idx));
      if(c==='s'){p.combatSwords+=3;adjustStrength(p);} else {const k=Math.min(3,p.troopsInConflict); if(k>0){p.troopsInConflict-=k;p.garrison+=k;adjustStrength(p);log('Retreated '+k+' troops.');}}
      break;
    }
    case 'plansWithinPlans': break; // handled at endgame
    case 'privateArmy': {
      if(p.spice<2){UI.toast('Need 2 spice.');break;}
      if((p.isAI ? true : await UI.confirm('Spend 2 spice for +5 strength?', p.idx))){p.spice-=2;p.combatSwords+=5;adjustStrength(p);}
      break;
    }
    case 'doubleCross': {
      if(p.solari<1){UI.toast('Need 1 Solari.');break;}
      let q; if(p.isAI)q=aiOrChooseOpponent(p); else q=await UI.choose({title:'Choose an opponent',options:state.players.filter(x=>x.idx!==p.idx&&x.troopsInConflict>0).map(x=>({label:x.name,value:x.idx}))}, p.idx);
      if(q&&typeof q==='number'){ const opp=state.players[q]; p.solari-=1; if(opp.troopsInConflict>0){opp.troopsInConflict--;opp.supplyTroops++;adjustStrength(opp);} p.troopsInConflict++; p.supplyTroops--; adjustStrength(p); log(`${p.name} turns ${opp.name}'s troop and deploys one.`); }
      break;
    }
    case 'councilor': if(p.council)p.spice+=2; else UI.toast('You need a High Council seat.'); break;
    case 'cornerMarket': break;
    case 'charisma': p.revealWater+=2; log('+2 water during your Reveal turn.'); break;
    case 'calculatedHire': {
      if(!state.mentatOnBoard){UI.toast('The Mentat is not on the board.');break;}
      if(p.spice<1){UI.toast('Need 1 spice.');break;}
      if((p.isAI ? true : await UI.confirm('Spend 1 spice to take the Mentat?', p.idx))){p.spice-=1;state.mentatOnBoard=false;p.hasMentat=true;p.agentsAvail++;log(`${p.name} takes the Mentat.`);} break;
    }
    case 'choamShares': {
      if(p.solari<7){UI.toast('Need 7 Solari.');break;}
      if((p.isAI ? true : await UI.confirm('Spend 7 Solari for 1 Victory Point?', p.idx))){p.solari-=7;p.vp+=1;log(`${p.name} gains 1 VP.`);} break;
    }
    case 'bypassProtocol': await bypassProtocol(p); break;
    case 'recruitmentMission': p.revealWater+=1; p.acquiredTop=true; break;
    case 'reinforcements': {
      if(p.solari<3){UI.toast('Need 3 Solari.');break;}
      if((p.isAI ? true : await UI.confirm('Spend 3 Solari for 3 troops?', p.idx))){p.solari-=3;p.garrison+=3;p.supplyTroops-=3; if(p.inReveal) await deployGarrison(p,3,'Deploy up to 3 of these troops');}
      break;
    }
    case 'binduSuspension': {
      drawCards(p,1); log('Bindu Suspension: draw a card.');
      if(!p.isAI && state.phase==='playerTurns' && state.current===p.idx && !p.done){
        const pass=await UI.confirm('Pass your turn? (Skip your Agent/Reveal turn this round)', p.idx);
        if(pass){ p.done=true; log(`${p.name} passes their turn.`); advancePlayer(); }
      }
      break;
    }
    case 'rapidMobilization': await deployGarrison(p,p.garrison,'Deploy any number of garrisoned troops'); break;
    case 'stagedIncident': {
      if(p.troopsInConflict<3){UI.toast('Need 3 troops in the Conflict.');break;}
      if((p.isAI ? true : await UI.confirm('Lose 3 troops in the Conflict for 1 VP?', p.idx))){p.troopsInConflict-=3;p.supplyTroops+=3;adjustStrength(p);p.vp+=1;log(`${p.name} gains 1 VP.`);}
      break;
    }
    case 'sleeper': { if(p.spice<4){UI.toast('Need 4 spice.');break;} if((p.isAI ? true : await UI.confirm('Spend 4 spice for 1 VP?', p.idx))){p.spice-=4;p.vp+=1;} break; }
    case 'tiebreaker': {
      if(state.phase==='combat'){p.combatSwords+=2;adjustStrength(p);log('+2 strength.');}
      else p.spice+=10;
      break;
    }
    case 'toTheVictor': p.spice+=3; log(`${p.name} gains 3 spice from To The Victor…`,'intr'); break;
    case 'waterOfLife': {
      if(p.water<1||p.spice<1){UI.toast('Need 1 water and 1 spice.');break;}
      if((p.isAI ? true : await UI.confirm('Spend 1 water and 1 spice to draw 3 cards?', p.idx))){p.water-=1;p.spice-=1;drawCards(p,3);} break;
    }
    case 'urgentMission': await urgentMission(p); break;
  }
}
async function urgentMission(p){
  const placed=[];
  for(const [sid,st] of Object.entries(state.spaces)) if(st.agents.includes(p.idx)) placed.push(sid);
  if(!placed.length){UI.toast('You have no Agents on the board.');return;}
  let sid; if(p.isAI)sid=placed[0]; else sid=await UI.choose({title:'Recall which Agent?',options:placed.map(s=>({label:SPACE_BY_ID[s].name,value:s}))}, p.idx);
  if(sid){ const st=state.spaces[sid]; st.agents=st.agents.filter(x=>x!==p.idx); p.agentsAvail++; log(`${p.name} recalls an Agent from ${SPACE_BY_ID[sid].name}.`); }
  void placed;
}
async function bypassProtocol(p){
  if(p.isAI) return;
  const opt=await UI.choose({title:'Bypass Protocol',options:[{label:'Acquire a card costing 3 persuasion or less',value:'a'},{label:'Spend 2 spice: acquire a card costing 5 or less to the top',value:'b'},{label:'Cancel',value:null}]}, p.idx);
  if(opt==='a'){ await acquireFlow(p,3,false,'Acquire a card (cost 3 or less)'); }
  else if(opt==='b'&&p.spice>=2){ p.spice-=2; await acquireFlow(p,5,true,'Acquire a card (cost 5 or less) to the top'); }
}

function hasAlliance(p){ return FACTIONS.some(f=>p.alliance[f]===p.idx); }
function aiOrChooseOpponent(p){ const q=state.players.filter(x=>x.idx!==p.idx&&x.troopsInConflict>0); return q.length?q[0].idx:null; }
async function pickOpponent(p, requireConflict){
  const list=state.players.filter(q=>q.idx!==p.idx&&(!requireConflict||q.troopsInConflict>0));
  if(!list.length) return null;
  if(p.isAI) return list[0];
  const idx=await UI.choose({title:'Choose an opponent',options:list.map(q=>({label:q.name,value:q.idx}))}, p.idx);
  if(idx===null||idx===undefined) return null;
  return state.players[idx]||null;
}
function summaryEffects(es){ return (es||[]).map(e=>effectText(e)).join(', '); }
function costText(cost){ return (cost||[]).map(c=>{const k=c.kind||c.k; if(k==='trashself')return 'trash this card'; if(k==='loseinf')return `lose ${c.n} influence`; return `${c.n} ${k}`;}).join(' + '); }

/* ---------- reveal turn ---------- */
G.takeReveal=async function(){
  const p=state.players[state.current];
  if(p.done||p.isAI) return;
  if(hookActive('canReveal') && !G.hooks.canReveal(p)) return;
  await revealTurn(p);
};
async function revealTurn(p){
  state.phase='playerTurns';
  p.inReveal=true;
  log(`${p.name} takes a Reveal turn.`,'hl');
  // reveal all hand
  const revealed=[...p.hand]; p.hand=[];
  p.played.push(...revealed);
  // council bonus
  if(p.council) p.persuasion+=2;
  // Uprising: board spaces with a reveal bonus (e.g. Assembly Hall)
  if(variant()==='uprising'){ for(const s of D.SPACES){ if(s.revealBonus && state.spaces[s.id].agents.includes(p.idx)) await applyEffects(p,s.revealBonus,{source:'reveal',spaceId:s.id}); } }
  // resolve reveal effects
  for(const c of revealed){ const def=CARD_BY_ID[c.id]; await applyEffects(p,def.reveal||[],{source:'reveal',card:c,recruited:0}); }
  p.water+=p.revealWater; p.revealWater=0;
  render();
  // acquisition
  await acquirePhase(p);
  // set strength
  adjustStrength(p);
  log(`${p.name}: strength ${p.strength}.`);
  render();
  // clean up
  if(hookActive('didReveal')) G.hooks.didReveal(p, revealed);
  p.discard.push(...p.played); p.played=[];
  p.done=true; p.persuasion=0; p.inReveal=false; p.acquiredTop=false; p.ignoreBlocking=false; p.anyIconThisTurn=false;
  render();
  afterAction();
}

async function acquirePhase(p){
  while(true){
    if(p.isAI){ await aiAcquire(p); break; }
    const choice=await UI.acquireChoice(p, p.idx);
    if(choice==='done') break;
    if(choice==='row'||choice==null) break;
    if(choice.startsWith('row:')){ await acquireRow(p,parseInt(choice.slice(4)),false); }
    else if(choice.startsWith('res:')){ await acquireReserve(p,choice.slice(4)); }
    else if(choice==='manip'){ await acquireRow(p,-1,true); }
    render();
  }
}
async function aiAcquire(p){
  let guard=0;
  while(guard++<20){
    const affordable=state.imperiumRow.map((c,i)=>({i,def:CARD_BY_ID[c.id]})).filter(x=>costOf(p,x.def)<=p.persuasion).sort((a,b)=>b.def.cost-a.def.cost);
    if(!affordable.length) break;
    await acquireRow(p,affordable[0].i,false);
  }
}
function costOf(p,def){
  let c=def.cost;
  if((def.id==='monopoly'||def.id==='the-spice-must-flow')&&p.smfDiscount)c=Math.max(0,c-p.smfDiscount);
  if(p.manipCard===def.id)c=Math.max(0,c-1);
  return c;
}
async function acquireRow(p,idx,manip){
  if(manip){
    if(!p.manipCard){UI.toast('No set-aside card.');return;}
    const def=CARD_BY_ID[p.manipCard];
    if(p.persuasion<costOf(p,def)){UI.toast('Not enough persuasion.');return;}
    p.persuasion-=costOf(p,def); await acquireCard(p,def,true); p.manipCard=null; return;
  }
  const card=state.imperiumRow[idx]; if(!card)return;
  const def=CARD_BY_ID[card.id]; const cost=costOf(p,def);
  if(cost>p.persuasion){UI.toast('Not enough persuasion.');return;}
  p.persuasion-=cost;
  state.imperiumRow.splice(idx,1);
  await acquireCard(p,def,false);
  refillRow();
}
function refillRow(){
  while(state.imperiumRow.length<5&&state.imperiumDeck.length) state.imperiumRow.push(state.imperiumDeck.pop());
}
async function acquireCard(p,def,top){
  const instc=inst(def.id);
  if(top||p.acquiredTop){ p.deck.push(instc); log(`${p.name} acquires ${def.name} (to top of deck).`); }
  else { p.discard.push(instc); log(`${p.name} acquires ${def.name}.`); }
  await applyEffects(p,def.acquire||[],{source:'acquire', card:instc});
  render();
}
G.acquireReserve=async function(p,which){ await acquireReserve(p,which); };
async function acquireReserve(p,which){
  const idMap={ liaison:'liaison', monopoly:'monopoly', foldspace:'foldspace-card' };
  const id=idMap[which]||which;
  const def=CARD_BY_ID[id];
  if(!def){ UI.toast('Unknown reserve card.'); return; }
  if(state.reserve[which]!==undefined && state.reserve[which]<=0){ UI.toast('None of those remain.'); return; }
  const cost=costOf(p,def);
  if(cost>p.persuasion){ UI.toast('Not enough persuasion.'); return; }
  p.persuasion-=cost;
  if(state.reserve[which]!==undefined) state.reserve[which]--;
  await acquireCard(p,def,false);
}
async function acquireFlow(p,maxCost,top,title){
  const options=state.imperiumRow.map((c,i)=>({label:`${CARD_BY_ID[c.id].name} (${CARD_BY_ID[c.id].cost})`,value:i})).filter(x=>CARD_BY_ID[state.imperiumRow[x.value].id].cost<=maxCost);
  if(!options.length){UI.toast('No card available.');return;}
  const idx=await UI.choose({title,options:[...options,{label:'Cancel',value:null}]}, p.idx);
  if(idx===null||idx===undefined)return;
  const card=state.imperiumRow[idx]; const def=CARD_BY_ID[card.id];
  state.imperiumRow.splice(idx,1); await acquireCard(p,def,top); refillRow();
}

/* ---------- signet ---------- */
async function signet(p){
  const L=p.leader;
  log(`${p.name} uses the Signet Ring (${L.id}).`);
  switch(L.id){
    case 'baron': if(p.solari>=1){p.solari-=1;await drawIntrigue(p,1);log('Gained an Intrigue card.');} break;
    case 'paul': drawCards(p,1); break;
    case 'ariana': p.water+=1; break;
    case 'memnon': p.spice+=1; break;
    case 'ilban': p.solari+=1; break;
    case 'helena': {
      const opts=state.imperiumRow.map((c,i)=>({label:CARD_BY_ID[c.id].name,value:i}));
      if(!opts.length)break;
      let i; if(p.isAI)i=0; else i=await UI.choose({title:'Manipulate: remove which card?',options:opts}, p.idx);
      const card=state.imperiumRow.splice(i,1)[0]; p.manipCard=card.id; refillRow();
      log(`${p.name} sets aside ${CARD_BY_ID[card.id].name}.`);
      break;
    }
    case 'rabban': { let n=hasAlliance(p)?2:1; p.garrison+=n;p.supplyTroops-=n;log('Gained '+n+' troop(s).');break; }
    case 'leto': {
      if(p.spice<1){UI.toast('Need 1 spice.');break;}
      const behind=FACTIONS.filter(f=>state.players.some(q=>q.idx!==p.idx&&q.influence[f]>p.influence[f])&&p.spice>=1);
      if(!behind.length){UI.toast('No Faction where an opponent leads.');break;}
      let f; if(p.isAI)f=behind[0]; else f=await UI.chooseFaction('Gain Influence where an opponent leads',behind, p.idx);
      p.spice-=1; await gainInfluence(p,f,1); break;
    }
    default: if(L.signetFx && L.signetFx.length) await applyEffects(p,L.signetFx,{source:'signet'}); break;
  }
}

/* ---------- combat ---------- */
async function playWinIntrigues(p){
  for(const id of [...p.intrigue]){
    const def=INTRIGUE_BY_ID[id];
    if(!def) continue;
    const winCard = def.special==='demandRespect' || def.special==='toTheVictor';
    if(!winCard) continue;
    if(!p.isAI){
      const yes=await UI.confirm(`You won the Conflict. Play ${def.name}?`, p.idx);
      if(!yes) continue;
    }
    p.intrigue.splice(p.intrigue.indexOf(id),1);
    log(`${p.name} plays ${def.name}.`,'intr');
    await resolveIntrigue(p,def,{combat:true,win:true});
    render();
  }
}

async function startCombat(){
  state.phase='combat';
  log('— Combat Phase —','hl');
  if(hookActive('beforeCombat')) await G.hooks.beforeCombat();
  for(const p of state.players){ adjustStrength(p); p.combatPassed=false; }
  // participants in first-player order
  const order=[]; for(let i=0;i<state.players.length;i++){order.push(state.players[(state.first+i)%state.players.length]);}
  // combat intrigue loop
  let someone=true;
  while(someone){
    someone=false;
    for(const p of order){
      if((p.troopsInConflict||0)+(p.sandwormsInConflict||0)<1){continue;}
      if(p.combatPassed)continue;
      let played=false;
      if(p.isAI){ played=await aiCombat(p); }
      else {
        // loop: let human play any number of combat cards
        while(true){
          const cards=p.intrigue.map(id=>INTRIGUE_BY_ID[id]).filter(d=>((d.type==='combat'||d.type==='combo')||(d.combat&&d.combat.length))&&d.special!=='demandRespect'&&d.special!=='toTheVictor');
          if(!cards.length)break;
          const pick=await UI.choose({title:`${p.name}: play a Combat Intrigue, or pass`,options:[...cards.map(d=>({label:d.name,value:d.id})),{label:'Pass',value:null}]}, p.idx);
          if(!pick)break;
          p.intrigue.splice(p.intrigue.indexOf(pick),1);
          const def=INTRIGUE_BY_ID[pick];
          log(`${p.name} plays ${def.name}.`,'intr');
          await resolveIntrigue(p,def,{combat:true});
          played=true; render();
        }
      }
      if(played) someone=true;
      p.combatPassed=true;
    }
    // if someone played, reset passes for others next pass
    if(someone){ for(const p of order){ if(p.troopsInConflict>=1) p.combatPassed=false; } }
  }
  // resolve
  const contestants=state.players.filter(p=>(p.troopsInConflict||0)+(p.sandwormsInConflict||0)>0).map(p=>({p,str:p.strength}));
  contestants.sort((a,b)=>b.str-a.str);
  log('Combat strengths: '+contestants.map(c=>`${c.p.name} ${c.str}`).join(', '));
  const rewards=state.conflict?state.conflict.rewards:[[],[],[]];
  const is4=state.players.length===4;
  const groups=[]; let i=0;
  while(i<contestants.length){ let j=i; while(j+1<contestants.length&&contestants[j+1].str===contestants[i].str)j++; groups.push({str:contestants[i].str,players:contestants.slice(i,j+1).map(c=>c.p)}); i=j+1; }
  let place=1;
  const winners=new Set();
  for(const g of groups){
    if(place>3)break;
    const count=g.players.length;
    const rewardIdx = count>1 ? place : place; // reward for this place
    // tie -> reward for lower position (place+1)
    const useIdx = count>1 ? place+1 : place;
    if(useIdx<=3 && (useIdx<3 || is4)){
      for(const p of g.players){
        if(g.str<=0)continue;
        await applyRewards(p,rewards[useIdx-1]||[],{win:count===1&&useIdx===1,double:(p.sandwormsInConflict||0)>0});
        if(count===1&&useIdx===1) winners.add(p.idx);
      }
    }
    place+=count;
  }
  // when-you-win intrigue (Demand Respect / To The Victor…)
  for(const p of state.players){
    if(winners.has(p.idx)) await playWinIntrigues(p);
  }
  // Uprising: winner takes the Conflict card and checks the battle-icon match
  if(variant()==='uprising' && state.conflict){
    for(const p of state.players){
      if(!winners.has(p.idx)) continue;
      const icon=state.conflict.battleIcon;
      p.wonCards=p.wonCards||[];
      if(icon){
        const mi=p.wonCards.findIndex(c=>c.icon===icon);
        if(mi>=0){ p.wonCards.splice(mi,1); p.vp+=1; log(`${p.name} matches the ${icon} battle icon (+1 VP).`,'hl'); }
        else p.wonCards.push({icon,name:state.conflict.name});
      }
    }
  }
  if (hookActive('afterCombat')) await G.hooks.afterCombat(state);
  // troop / sandworm cleanup
  for(const p of state.players){ p.supplyTroops+=p.troopsInConflict; p.troopsInConflict=0; p.sandwormsInConflict=0; p.combatSwords=0; p.strength=0; p.combatPassed=false; }
  state.phase='makers';
  render();
  // Makers
  for(const s of D.SPACES.filter(x=>x.maker)){
    const st=state.spaces[s.id];
    if(st.agents.length===0) st.bonusSpice++;
  }
  // Recall / end check
  if(state.players.some(p=>p.vp>=((state.rules&&state.rules.vpTarget)||10)) || state.conflictDeck.length===0){ await endgame(); return; }
  state.phase='recall';
  for(const s of Object.values(state.spaces)){ s.agents=[]; s.voiceBlock=null; }
  for(const p of state.players){ if(p.hasMentat){p.hasMentat=false; state.mentatOnBoard=true;} p.agentsAvail=p.agentsTotal; p.hasMentat=false; }
  state.first=(state.first+1)%state.players.length;
  state.players.forEach((p,i)=>p.firstPlayer=(i===state.first));
  state.current=state.first;
  log('— Recall — Agents return. First player: '+state.players[state.first].name);
  render();
  await nextRound();
}

async function applyRewards(p,rewards,ctx){
  const mult=(ctx&&ctx.double)?2:1;
  for(const r of rewards){ await applyReward(p,r,Object.assign({},ctx||{},{mult})); }
  render();
}
async function applyReward(p,r,ctx){
  if(hookActive('applyReward') && await G.hooks.applyReward(p,r,ctx||{})) return;
  const k=r.k||r.kind;
  const mult=(ctx&&ctx.mult)||1;
  const n=(r.n||0)*(k==='control'?1:mult);
  switch(k){
    case 'vp': p.vp+=n; log(`${p.name} gains ${n} VP.`); break;
    case 'spice': p.spice+=n; break;
    case 'solari': p.solari+=n; break;
    case 'water': p.water+=n; break;
    case 'troops': p.garrison+=n;p.supplyTroops-=n; break;
    case 'intrigue': await drawIntrigue(p,n); break;
    case 'inf': await gainInfluence(p,r.arg,n); break;
    case 'infany': await gainInfluence(p,'?',n); break;
    case 'influence2': { let f; if(p.isAI)f=aiPickFaction(p); else f=await UI.chooseFaction('Gain 2 Influence with which Faction?',FACTIONS, p.idx); await gainInfluence(p,f,2); break; }
    case 'control': if(D.CONTROL[r.arg]){ state.control[r.arg]=p.idx; log(`${p.name} takes control of ${D.CONTROL[r.arg].name}.`); } break;
    case 'mentat': p.mentatNextRound=true; break;
    case 'trash': await trashPrompt(p); break;
    case 'choice': { let idx; if(p.isAI)idx=0; else idx=await UI.choose({title:'Choose one',options:r.options.map((o,i)=>({label:summaryEffects(o),value:i}))}, p.idx); await applyEffects(p,r.options[idx]||[],ctx); break; }
    case 'choosetwo': {
      let picks;
      if(p.isAI) picks=[0,1];
      else {
        picks=[];
        const opts=r.options.map((o,i)=>({label:summaryEffects(o),value:i}));
        for(let k=0;k<2;k++){
          const avail=opts.filter(o=>!picks.includes(o.value));
          picks.push(await UI.choose({title:'Choose two rewards ('+(k+1)+'/2)',options:avail}, p.idx));
        }
      }
      for(const idx of picks) await applyEffects(p,r.options[idx]||[],ctx);
      break;
    }
    default: await applyEffect(p,{kind:k,n:(r.n||0),arg:r.arg,then:r.then,or:r.or,cost:r.cost,options:r.options},ctx);
  }
}

async function aiCombat(p){
  let played=false;
  for(const id of [...p.intrigue]){
    const def=INTRIGUE_BY_ID[id];
    if(def.type!=='combat'&&def.type!=='combo')continue;
    // simple: play if it adds strength and affordable
    if(['ambush','privateArmy','alliedArmada','masterTactician','tiebreaker'].includes(def.special)){
      if(def.special==='privateArmy'&&p.spice<2)continue;
      if(def.special==='alliedArmada'&&(!hasAlliance(p)||p.spice<2))continue;
      p.intrigue.splice(p.intrigue.indexOf(id),1);
      log(`${p.name} plays ${def.name}.`,'intr');
      await resolveIntrigue(p,def,{combat:true});
      played=true;
    }
  }
  return played;
}

/* ---------- AI player turns ---------- */
async function aiTurn(p){
  // choose best available card+space
  const options=[];
  for(const card of p.hand){
    const def=CARD_BY_ID[card.id];
    if(!def.icons||!def.icons.length)continue;
    for(const sp of D.SPACES){
      if(G.canPlace(p,def,sp.id)) options.push({card,def,sp});
    }
  }
  if(!options.length){ await revealTurn(p); return; }
  // score: combat spaces with deploy, faction influence, resources
  let best=options[0],bs=-1;
  for(const o of options){
    let s=Math.random();
    s+=effectScoreTotal(o.def.agent)*2;
    if(o.sp.combat)s+=3;
    if(o.sp.faction)s+=2;
    if(o.sp.maker)s+=2;
    s+=o.sp.gain.length;
    if(bs<s){bs=s;best=o;}
  }
  await G.playAgent(best.card.uid,best.sp.id);
}

/* ---------- endgame ---------- */
async function endgame(){
  if(hookActive('beforeEndgame')) G.hooks.beforeEndgame();
  state.phase='end';
  log('— ENDGAME —','hl');
  // endgame intrigues in first-player order
  const order=[]; for(let i=0;i<state.players.length;i++) order.push(state.players[(state.first+i)%state.players.length]);
  for(const p of order){
    for(const id of [...p.intrigue]){
      const def=INTRIGUE_BY_ID[id];
      if(def.type!=='endgame'&&def.type!=='combo'&&!(def.endgame&&def.endgame.length))continue;
      if(!p.isAI && !(await UI.confirm(`Play endgame Intrigue ${def.name}?`, p.idx)))continue;
      p.intrigue.splice(p.intrigue.indexOf(id),1);
      log(`${p.name} plays ${def.name}.`,'intr');
      await resolveEndgame(p,def);
    }
  }
  // Uprising: Objective cards
  if(variant()==='uprising'){
    const KEY={ 'obj-spice':'spice','obj-solari':'solari','obj-water':'water','obj-troops':'garrison' };
    for(const p of state.players){
      const o=p.objective; if(!o||!KEY[o.id]) continue;
      const key=KEY[o.id];
      if(state.players.every(q=>q.idx===p.idx||q[key]<p[key])){ p.vp+=1; log(`${p.name} scores their Objective ${o.name} (+1 VP).`); }
    }
  }
  // VP per influence already tracked. TSMF already gave VP at acquire.
  const ranked=[...state.players].sort((a,b)=> b.vp-a.vp || b.spice-a.spice || b.solari-a.solari || b.water-a.water || b.garrison-a.garrison);
  state.over=true;
  state.winner=ranked[0];
  log(`GAME OVER — Winner: ${ranked[0].name} with ${ranked[0].vp} VP!`,'hl');
  render();
}
async function resolveEndgame(p,def){
  switch(def.special){
    case 'plansWithinPlans': {
      const three=FACTIONS.filter(f=>p.influence[f]>=3).length;
      if(three>=4)p.vp+=2; else if(three>=3)p.vp+=1;
      break;
    }
    case 'cornerMarket': {
      const mine=countSMF(p);
      if(mine>=2)p.vp+=1;
      let more=mine>0;
      for(const q of state.players){ if(q.idx!==p.idx&&countSMF(q)>=mine)more=false; }
      // "more than each opponent"
      if(mine>=2){ let strictly=true; for(const q of state.players){if(q.idx!==p.idx&&countSMF(q)>=mine)strictly=false;} if(strictly)p.vp+=1; }
      break;
    }
    case 'tiebreaker': p.spice+=10; break;
  }
}

/* ---------- helpers for UI ---------- */
G.canPlayIntrigue=(p,def)=>{
  if((def.type==='plot'||(def.plot&&def.plot.length)) && state.phase==='playerTurns'&&!p.done) return true;
  if((def.type==='combat'||(def.combat&&def.combat.length)) && state.phase==='combat') return true;
  return false;
};
G.hasAlliance=hasAlliance;
G.countSMF=countSMF;
G.shieldWallLocation=shieldWallLocation;
G.shieldWallProtected=shieldWallProtected;
G.shieldWallProtectedSpace=shieldWallProtectedSpace;
G.SHIELD_WALL_LOCATIONS=SHIELD_WALL_LOCATIONS;
/* Exposed internals for optional overlay modules (engine-ultimate.js). */
G.advancePlayer=advancePlayer;
G.afterAction=afterAction;
G.beginTurn=beginTurn;
G.startCombat=startCombat;
G.revealTurn=revealTurn;
G.aiTurn=aiTurn;
G.applyEffects=applyEffects;
G.applyEffect=applyEffect;
G.applyReward=applyReward;
G.applyRewards=applyRewards;
G.gainInfluence=gainInfluence;
G.drawIntrigue=drawIntrigue;
G.drawCards=drawCards;
G.adjustStrength=adjustStrength;
G.logMsg=log;
G.render=render;
G.endgame=endgame;
G.cardDef=id=>CARD_BY_ID[id];
G.intrigueDef=id=>INTRIGUE_BY_ID[id];
G.spaceDef=id=>SPACE_BY_ID[id];
G.shuffle=shuffle;
G.sleep=sleep;

function effectText(e){
  if(!e)return '';
  const n=e.n||1;
  switch(e.kind){
    case 'persuasion':return `+${n} persuasion`;
    case 'swords':return `+${n} strength`;
    case 'spice':return `+${n} spice`;
    case 'solari':return `+${n} Solari`;
    case 'water':return `+${n} water`;
    case 'troops':return `+${n} troop${n>1?'s':''}`;
    case 'draw':return `draw ${n}`;
    case 'intrigue':return `+${n} Intrigue`;
    case 'vp':return `+${n} VP`;
    case 'inf':return `+${n} ${D.FACTIONS[e.arg]?D.FACTIONS[e.arg].short:e.arg} influence`;
    case 'infany':return `+${n} influence (any)`;
    case 'trash':return 'trash a card';
    case 'trashself':return 'trash this card';
    case 'trashacq':return 'trash the acquired card';
    case 'deploy':return `deploy ${n} troop`;
    case 'deployx':return `deploy up to ${n}`;
    case 'retreat':return `retreat up to ${n}`;
    case 'mentat':return 'take the Mentat';
    case 'signet':return 'use Signet ability';
    case 'control':return `control ${D.CONTROL[e.arg]?D.CONTROL[e.arg].name:e.arg}`;
    case 'if':return `if ${condText(e.arg)}: ${summaryEffects(e.then)}`;
    case 'or':return (e.or||[]).map(summaryEffects).join(' OR ');
    case 'pay':return `pay ${costText(e.cost)}: ${summaryEffects(e.then)}`;
    case 'oppgarrison':return 'opponent loses a garrison troop';
    case 'oppdiscard':return `opponent discards ${n}`;
    case 'oppchoose':return 'Test of Humanity';
    case 'smf':return 'The Spice Must Flow costs '+n+' less';
    case 'perfaction':return `+${n} persuasion per ${D.FACTIONS[e.arg]?D.FACTIONS[e.arg].short:e.arg} card in play`;
    case 'carryall':return 'double the base spice you harvest';
    case 'bgdiscard':return 'draw a Bene Gesserit card from the discard pile';
    case 'spaceinf':return `gain ${n} influence with the space's faction`;
    case 'voice':return 'bar a board space';
    case 'troopsin':return `+${n} troops to the Conflict`;
    case 'detonate':return 'detonate the Shield Wall (may remove it)';
    case 'sandworm':return `summon ${n} sandworm${n>1?'s':''}`;
    case 'spy':return `place ${n} Spy`;
    case 'recallspy':return `recall ${n} Spy`;
    case 'gather':return 'recall 1 Spy to draw 1 card';
    case 'makerhook':return 'take the Maker Hooks token';
    case 'contract':return 'take a Contract';
    case 'stealintrigue':return 'steal an Intrigue card';
    case 'recallagent':return 'recall an Agent';
    case 'trashintrigue':return 'trash an Intrigue card';
    case 'acquire':return `acquire a card costing ${e.n||3} or less`;
    case 'discard':return `discard ${n} card${n>1?'s':''}`;
    case 'ignoreinf':return 'ignore Influence requirements this turn';
    case 'deployall':return 'deploy all your garrison troops';
    default:return '';
  }
}
function condText(c){ if(!c)return ''; const p=String(c).split(':'); if(p[0]==='card')return `a ${p[1]} card in play`; if(p[0]==='ally')return `${p[1]} alliance`; if(p[0]==='inf')return `${p[1]} influence ${p[2]}+`; return c; }
G.effectText=effectText;
G.spaceCost=spaceCost;
G.cardCost=(p,def)=>costOf(p,def);
})();
