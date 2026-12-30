/* Dune: Imperium — base game engine (browser) */
(function(root){
'use strict';
function createDuneEngine(win){
win = win || root;
let D = win.DATA;
let CARD_BY_ID = {}, INTRIGUE_BY_ID = {}, SPACE_BY_ID = {};
function indexData(){
  CARD_BY_ID={}; D.CARDS.forEach(c=>CARD_BY_ID[c.id]=c);
  INTRIGUE_BY_ID={}; D.INTRIGUES.forEach(c=>INTRIGUE_BY_ID[c.id]=c);
  SPACE_BY_ID={}; D.SPACES.forEach(s=>SPACE_BY_ID[s.id]=s);
}
indexData();
function useVariant(name){ const reg=win.DATA_VARIANTS||{}; D=(name&&reg[name])?reg[name]:win.DATA; indexData(); }
function variant(){ return D.VARIANT||'imperium'; }

const FACTIONS=['emperor','guild','bg','fremen'];
const COLORS=['#3b82f6','#ef4444','#22c55e','#eab308','#a855f7','#ec4899'];

let uidCounter=1;
const uid=()=>'c'+(uidCounter++);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const clone=x=>JSON.parse(JSON.stringify(x));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

let state=null;
const G = win.Game = {};
// Extension hooks. The base game leaves these empty; optional overlay modules
// (for example engine-ultimate.js) install handlers to add phases and actions.
G.hooks = G.hooks || {};

G.getState=()=>state;
G.factions=FACTIONS;
G.cardById=id=>CARD_BY_ID[id];
G.spaceById=id=>SPACE_BY_ID[id];
G.intrigueById=id=>INTRIGUE_BY_ID[id];

function log(msg,cls){ state.log.push({msg,cls:cls||''}); if(state.log.length>1200)state.log.shift(); win.UI.log(msg,cls); }
function render(){ win.UI.render(); }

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
async function trashCardEverywhere(p,cu){
  if(!cu) return false;
  const rm=arr=>{const i=arr.findIndex(x=>x.uid===cu.uid); if(i>=0){arr.splice(i,1);return true;} return false;};
  const removed=rm(p.hand)||rm(p.discard)||rm(p.deck)||rm(p.played)||rm(p.setAside||[]);
  if(removed&&cu.id==='assassination-mission'){ p.solari+=4; log(`${p.name} gains 4 Solari from trashing Assassination Mission.`); }
  if(removed){
    const def=CARD_BY_ID[cu.id];
    if(def&&def.kind==='reserve'){
      const map={liaison:'liaison',monopoly:'monopoly','foldspace-card':'foldspace'};
      const key=variant()==='uprising'?cu.id:(map[cu.id]||cu.id);
      if(state&&state.reserve&&state.reserve[key]!==undefined) state.reserve[key]++;
      log(`${def.name} returns to its Reserve stack.`);
    }
    if(def&&def.trashFx&&def.trashFx.length) await applyEffects(p,def.trashFx,{source:'trash',card:cu});
  }
  return removed;
}
function cardFactions(def){
  const out=[]; if(!def)return out;
  if(def.faction)out.push(def.faction); if(def.faction2)out.push(def.faction2);
  if(def.bondFaction&&!out.includes(def.bondFaction))out.push(def.bondFaction);
  return out;
}
function isFactionCard(def,f){ if(!def)return false; return def.faction===f||def.faction2===f||(def.bondFaction===f); }
function postOwners(postId){ const v=state&&state.posts?state.posts[postId]:null; if(Array.isArray(v))return v; return (v===null||v===undefined)?[]:[v]; }
function setPostOwners(postId,arr){ if(state&&state.posts) state.posts[postId]=arr.slice(); }
function ownedPosts(p){ return (D.POSTS||[]).filter(post=>postOwners(post.id).includes(p.idx)); }
function spiesOnBoard(p){ let n=0; for(const post of (D.POSTS||[])) n+=postOwners(post.id).filter(x=>x===p.idx).length; return n; }
function postConnectsSpace(post,spaceId){ return (post.spaces||[]).includes(spaceId); }
function postsForSpace(p,spaceId){ return ownedPosts(p).filter(post=>postConnectsSpace(post,spaceId)); }
function postAllowed(p,post,arg,ctx){
  const parts=String(arg||'').split(',').map(x=>x.trim()).filter(Boolean);
  if(!parts.length) return true;
  if(parts.includes('city') && post.spaces.some(sid=>{const sp=SPACE_BY_ID[sid]; return sp&&(sp.area==='city'||sp.icon==='city');}) && parts.length===1) return true;
  if(parts.includes('maker') && post.spaces.some(sid=>SPACE_BY_ID[sid]&&SPACE_BY_ID[sid].maker) && parts.length===1) return true;
  // Post connected to a space with one of the listed Faction tags/factions/icons
  return post.spaces.some(sid=>{
    const sp=SPACE_BY_ID[sid]; if(!sp)return false;
    for(const tag of parts){
      if(sp.faction===tag||sp.icon===tag||sp.area===tag) return true;
      const sd=D.FACTIONS&&D.FACTIONS[tag]; if(sd&&(sp.faction===tag||sp.icon===sd.icon)) return true;
    }
    return false;
  });
}
async function addSpice(p,n,ctx){
  if(!n||n<=0)return;
  p.spice+=n;
  p.turnSpiceGained=(p.turnSpiceGained||0)+n;
  if(ctx) ctx.spiceGained=(ctx.spiceGained||0)+n;
}
async function discardFromHand(q,n,ctx){
  let done=0;
  for(let i=0;i<(n||1);i++){
    if(!q.hand.length) break;
    let cu;
    if(q.isAI){
      cu=[...q.hand].sort((a,b)=>((CARD_BY_ID[a.id]?.cost||0)-(CARD_BY_ID[b.id]?.cost||0)))[0];
    } else if(q.hand.length===1){
      cu=q.hand[0];
    } else {
      const pick=await win.UI.choose({title:`Discard a card${q.idx!==state.current?` (${q.name})`:''}`,options:q.hand.map(c=>({label:CARD_BY_ID[c.id].name,value:c.uid}))},q.idx);
      cu=q.hand.find(c=>c.uid===pick)||q.hand[0];
    }
    if(!cu) break;
    const idx=q.hand.findIndex(c=>c.uid===cu.uid); if(idx<0)break;
    q.hand.splice(idx,1); q.discard.push(cu); done++;
    if(ctx){ ctx.discardedIds=ctx.discardedIds||[]; ctx.discardedIds.push(cu.id); }
    q.lastDiscarded=cu.id;
    if(ctx) ctx.lastDiscardedId=cu.id;
    const def=CARD_BY_ID[cu.id];
    if(def&&def.discardFx&&def.discardFx.length) await applyEffects(q,def.discardFx,{source:'discard',card:cu});
  }
  if(done) log(`${q.name} discards ${done} card${done>1?'s':''}.`);
  return done;
}
async function trashFromHandOrPlay(q,n,ctx,arg,mandatory){
  let done=0;
  for(let i=0;i<(n||1);i++){
    let pool;
    if(arg){
      // restricted to an in-play card of the given faction (e.g. Calculus of Power)
      pool=q.played.filter(c=>{const d=CARD_BY_ID[c.id]; if(!isFactionCard(d,arg))return false; if(arg==='emperor'&&ctx&&ctx.card&&c.uid===ctx.card.uid)return false; return true;});
      if(!pool.length && q.hand.length){ pool=q.hand.filter(c=>isFactionCard(CARD_BY_ID[c.id],arg)); }
    } else pool=[...q.hand,...q.discard,...q.played];
    if(!pool.length) break;
    let cu;
    if(q.isAI){ cu=pool[0]; }
    else {
      const pick=await win.UI.choose({title:mandatory?'Trash a card (cost)':'Trash a card',optional:!mandatory,options:pool.map(c=>({label:CARD_BY_ID[c.id].name,value:c.uid}))},q.idx);
      if(pick===null||pick===undefined) break; cu=pool.find(c=>c.uid===pick);
    }
    if(!cu) break;
    if(await trashCardEverywhere(q,cu)){ done++; log(`${q.name} trashes ${CARD_BY_ID[cu.id].name}.`); }
  }
  return done;
}

/* ---------- player ---------- */
function makePlayer(i,cfg){
  const leader=D.LEADERS.find(l=>l.id===cfg.leaders[i]) || D.LEADERS[0];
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
    sandwormsInConflict:0, sandwormSupply:0, objective:null, objectiveFlipped:false, completedContracts:0,
    activeContracts:[], completedContractIds:[],
    ignoreInf:false, deployAll:false,
    feydPos:0, memories:0, rmJessica:false, councilVisits:0,
    recalledSpyThisTurn:0, makerThisTurn:false, turnSpiceGained:0, turnSmf:false, turnActions:0,
    guildSpyActive:false, guildSpyTriggered:false,
    callToArms:false, distractionActive:false, distractionUsedThisRound:false,
    troopsRecruitedThisTurn:0, unitsDeployedThisTurn:0,
    noDeployThisTurn:false, turnDeployLocked:false,
    wonCards:[], swordGivers:[], revealedThisTurn:[], lastDiscarded:null,
    setAsideContracts:[], rmRepeatUsedThisTurn:false,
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
function setupData(variantName, rules){
  useVariant(variantName||'imperium');
  const isUp=variant()==='uprising';
  const noChoam=!!(rules&&rules.noChoam);
  if(noChoam){
    // Optional module: remove CHOAM-only cards/intrigues/leaders. Base game also closes its CHOAM spaces.
    const filterMod=arr=>arr.filter(x=>x.module!=='choam');
    D=Object.assign({},D,{
      CARDS:filterMod(D.CARDS),
      INTRIGUES:filterMod(D.INTRIGUES),
      LEADERS:isUp?filterMod(D.LEADERS):D.LEADERS,
      SPACES:isUp?D.SPACES:D.SPACES.filter(s=>s.area!=='choam'),
      CONTRACTS:[],
    });
    indexData();
  }
}
G.start=async function(cfg){
  uidCounter=1;
  setupData(cfg.variant||'imperium', cfg.rules);
  const isUp=variant()==='uprising';
  const noChoam=!!(cfg.rules&&cfg.rules.noChoam);
  const reserve=(function(){
    const r={};
    if(isUp){
      for(const c of D.CARDS.filter(x=>x.kind==='reserve')) r[c.id]=(c.copies||1);
    } else { r.liaison=8; r.monopoly=10; r.foldspace=6; }
    return r;
  })();
  state={
    cfg, players:[], round:0, phase:'setup', current:0, first:0,
    imperiumDeck:makeDeckFrom(D.CARDS.filter(c=>c.kind==='imperium')),
    imperiumRow:[], intrigueDeck:[], conflictDeck:[], conflict:null, conflictIdx:0,
    reserve,
    spaces:{}, control:Object.fromEntries(Object.keys(D.CONTROL||{}).map(k=>[k,null])),
    posts:Object.fromEntries((D.POSTS||[]).map(p=>[p.id,[]])),
    contractsDeck:[], contractDisplay:[],
    shieldWall:isUp,
    log:[], pending:null, over:false, lastRewards:[],
    mentatOnBoard:!isUp,
    rules: Object.assign({vpTarget:10},cfg.rules||{}),
    variant: variant(),
  };
  for(const s of D.SPACES) state.spaces[s.id]={agents:[],bonusSpice:0,voiceBlock:null,usedBy:null};
  for(let i=0;i<cfg.playerCount;i++) state.players.push(makePlayer(i,cfg));
  for(const p of state.players){
    p.deck=startingDeck();
    if(variant()==='uprising' && p.leader&&p.leader.id==='staban-tuek'){
      const di=p.deck.findIndex(c=>c.id==='diplomacy'); if(di>=0)p.deck.splice(di,1);
      log(`${p.name} starts without Diplomacy (Staban Tuek).`);
    }
    drawCards(p,5);
    if(cfg.playerCount===4) p.vp=1;
    if(p.leader&&p.leader.id==='rabban' && !isUp){p.spice+=1;p.solari+=1;}
    if(isUp){
      p.spies=3; p.spySupply=3; p.spiesOnBoard=[];
      p.feydPos=0; p.memories=0;
    }
  }
  // Uprising Objectives: filter by player count, deal one each, first player from objective
  if(isUp){
    const cnt=cfg.playerCount;
    let objs=(D.OBJECTIVES||[]).filter(o=>{
      if(o.counts==='1-3') return cnt<=3;
      if(o.counts==='4-6') return cnt>=4;
      return true;
    });
    objs=shuffle(objs.slice());
    for(const p of state.players){
      p.objective=objs[p.idx]||null;
      p.objectiveFlipped=false;
    }
    const fp=state.players.find(p=>p.objective&&p.objective.firstPlayer);
    state.first=fp?fp.idx:Math.floor(Math.random()*cfg.playerCount);
  } else {
    state.first=Math.floor(Math.random()*cfg.playerCount);
  }
  // Baron secret choices (base/ultimate)
  for(const p of state.players){
    if(p.leader&&p.leader.id==='baron'){
      p.baronChoices=(cfg.baronChoices && p.idx===0) ? cfg.baronChoices.slice(0,2) : shuffle([...FACTIONS]).slice(0,2);
    }
  }
  // Uprising CHOAM contracts: Shaddam sets aside both Sardaukar contracts
  if(variant()==='uprising' && !noChoam){
    let contracts=[];
    for(const c of (D.CONTRACTS||[])) for(let i=0;i<(c.count||1);i++) contracts.push(c.id);
    for(const p of state.players){
      if(p.leader&&p.leader.id==='shaddam-corrino-iv'){
        p.setAsideContracts=['sardaukar-i','sardaukar-ii'].filter(id=>contracts.includes(id));
        contracts=contracts.filter(id=>!p.setAsideContracts.includes(id));
        log(`${p.name} sets aside both Sardaukar contracts.`);
      }
    }
    state.contractsDeck=shuffle(contracts);
    while(state.contractDisplay.length<2 && state.contractsDeck.length) state.contractDisplay.push(state.contractsDeck.pop());
  }
  // conflict deck: 1 x I, 5 x II, all 4 x III (standard game)
  const c1=shuffle(D.CONFLICTS.filter(c=>c.level===1)).slice(0,1);
  const c2=shuffle(D.CONFLICTS.filter(c=>c.level===2)).slice(0,5);
  const c3=shuffle(D.CONFLICTS.filter(c=>c.level===3)).slice(0,4);
  state.conflictDeck=[...c3, ...c2, ...c1]; // pop from end => I first
  // intrigue deck
  let intr=[]; for(const c of D.INTRIGUES){for(let i=0;i<c.copies;i++) intr.push(c.id);}
  state.intrigueDeck=shuffle(intr);
  // imperium row
  for(let i=0;i<5 && state.imperiumDeck.length;i++) state.imperiumRow.push(state.imperiumDeck.pop());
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
          let doIt = p.isAI ? true : await win.UI.confirm(`You control ${D.CONTROL[ctrl].name}. Deploy 1 troop from your supply to the Conflict?`, p.idx);
          if(doIt && p.supplyTroops>0){ p.supplyTroops--; p.troopsInConflict++; log(`${p.name} deploys a defensive troop (controls ${D.CONTROL[ctrl].name}).`); }
        }
      }
    }
  }
  // mentat next round (base/ultimate)
  for(const p of state.players){ if(p.mentatNextRound){p.mentatNextRound=false;p.hasMentat=true;state.mentatOnBoard=false;log(`${p.name} takes the Mentat for this round.`);} }
  if(hookActive('startRound')) await G.hooks.startRound(state);
  // draw hands to 5 and reset round state
  for(const p of state.players){
    drawCards(p, 5-p.hand.length);
    p.done=false; p.agentsAvail=p.agentsTotal+(p.hasMentat?1:0); p.combatSwords=0; p.combatBonus=0; p.combatPassed=false;
    p.ignoreBlocking=false; p.anyIconThisTurn=false; p.persuasion=0;
    p.troopsInConflict=p.troopsInConflict||0; p.acquiredTop=false; p.manipDiscount=0; p.smfDiscount=0; p.bypassLimit=null; p.lastDeploy=0;
    p.callToArms=false; p.distractionActive=false; p.distractionUsedThisRound=false;
    p.noDeployThisTurn=false; p.turnDeployLocked=false; p.deployAll=false;
    p.revealWater=0; p.revealPersuasion=0; p.inReveal=false; p.guildSpyActive=false; p.guildSpyTriggered=false;
  }
  state.phase='playerTurns';
  state.current=state.first;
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
  const hasWorm=(x)=>{
    if(!x)return false;
    if(Array.isArray(x))return x.some(hasWorm);
    if(typeof x!=='object')return false;
    if((x.kind||x.k)==='sandworm')return true;
    return hasWorm(x.then)||hasWorm(x.or)||hasWorm(x.options);
  };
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
  p.turnActions=0;
  p.makerThisTurn=false; p.recalledSpyThisTurn=0; p.turnSpiceGained=0; p.turnSmf=false;
  p.troopsRecruitedThisTurn=0; p.unitsDeployedThisTurn=0; p.deployAll=false; p.noDeployThisTurn=false; p.turnDeployLocked=false;
  p.ignoreBlocking=false; p.anyIconThisTurn=false; p.ignoreInf=false;
  p.guildSpyActive=false; p.guildSpyTriggered=false; p.guildSpySeenSmf=false; p.rmRepeatUsedThisTurn=false;
  p.gurneyTriggeredThisTurn=false; p.feydRevealUsedThisTurn=false; p.amberRevealUsedThisTurn=false;
  p.swordGivers=[]; p.revealedThisTurn=[];
  // voice markers clear at the start of the blocking player's next turn
  for(const s of Object.values(state.spaces)) if(s.voiceBlock===p.idx) s.voiceBlock=null;
  render();
  if(hookActive('beginTurn')){ await G.hooks.beginTurn(p); return; }
  if(p.isAI){ await sleep(420); render(); await aiTurn(p); }
  else win.UI.setPrompt(`${p.name}: choose a card and a board space, or take your Reveal turn.`, p.idx);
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

function hasKwisatz(def){ return (def.agent||[]).some(e=>(e.kind||e.k)==='kwisatz'); }
function optionAvailable(p,o){
  if(!o) return false;
  if(o.req){
    const req=String(o.req);
    if(req==='makerhook') return !!p.makerHooks;
    if(req==='swordmaster') return !!p.swordmaster;
    if(req==='council') return !!p.council;
    const rm=req.match(/^inf:(\w+):(\d+)$/); if(rm) return p.ignoreInf || (p.influence[rm[1]]||0)>=parseInt(rm[2],10);
  }
  return true;
}
G.canPlace=(p,cardDef,spaceId)=>{
  const sp=SPACE_BY_ID[spaceId]; const st=state.spaces[spaceId];
  if(!sp||!st) return false;
  const kw=hasKwisatz(cardDef);
  const hasPlaced=state.players.some(q=>q.idx===p.idx&&Object.values(state.spaces).some(x=>x.agents.includes(q.idx)));
  if(!(p.agentsAvail>0) && !(kw && hasPlaced)) return false;
  // icon match (Kwisatz Haderach ignores icons; Dispatch an Envoy adds the four Faction icons)
  const baseIcons=Array.isArray(cardDef.icons)?cardDef.icons:[];
  const icons=p.anyIconThisTurn?Array.from(new Set([...baseIcons,...FACTIONS])):baseIcons;
  if(!kw && !icons.includes(sp.icon) && !(icons.includes('spy') && spaceHasSpyConnect(p,spaceId))) return false;
  // voice
  if(st.voiceBlock!==null && st.voiceBlock!==undefined && st.voiceBlock!==p.idx) return false;
  // occupation: Kwisatz Haderach may send to occupied space; Helena/effects/Spi infiltration allow sharing
  if(st.agents.length>0){
    if(kw){
      // ok
    } else if(st.agents.includes(p.idx)){
      return false;
    } else {
      const allowsShare = (p.ignoreBlocking || (p.leader&&p.leader.id==='helena' && (sp.area==='landsraad'||sp.area==='city')) || spaceHasSpyConnect(p,spaceId));
      if(!allowsShare) return false;
    }
  }
  // Kwisatz Haderach cannot be used for one-per-game spaces
  if(kw && (sp.id==='council'||sp.id==='swordmaster')) return false;
  // requirements
  const cardIgnoresInf=(cardDef.agent||[]).some(e=>effectKind(e)==='ignoreinf');
  const ignoreInfNow=p.ignoreInf || cardIgnoresInf;
  if(sp.req==='fremen2' && !ignoreInfNow && p.influence.fremen<2) return false;
  if(sp.req==='noswordmaster' && p.swordmaster) return false;
  if(sp.req==='nocouncil' && p.council) return false;
  if(!ignoreInfNow && sp.req){ const rm=String(sp.req).match(/^inf:(\w+):(\d+)$/); if(rm && (p.influence[rm[1]]||0)<parseInt(rm[2],10)) return false; }
  // cost affordability: base cost, plus at least one available affordable option if the space has options
  const cost=spaceCost(p,sp);
  if(!canPay(p,cost)) return false;
  if(sp.options && sp.options.length){
    if(!sp.options.some(o=>optionAvailable(p,o) && canPay(p,optionCost(p,sp,o)))) return false;
  }
  return true;
};
function spaceCost(p,sp){
  let cost=(sp.cost||[]).map(c=>({k:c.kind||c.k,n:c.n}));
  if(p.leader&&p.leader.id==='leto' && variant()!=='uprising' && sp.area==='landsraad'){ cost=cost.map(c=>c.k==='solari'?{k:'solari',n:Math.max(0,c.n-1)}:c); }
  if(variant()==='uprising' && sp.id==='swordmaster' && state.players.some(q=>q.swordmaster)){
    cost=cost.map(c=>c.k==='solari'?{k:'solari',n:6}:c);
  }
  return cost;
}
function optionCost(p,sp,o){
  let cost=((o&&o.cost)||[]).map(c=>({k:c.kind||c.k,n:c.n,arg:c.arg}));
  if(p&&p.leader&&p.leader.id==='leto' && variant()!=='uprising' && sp.area==='landsraad'){
    cost=cost.map(c=>c.k==='solari'?{k:'solari',n:Math.max(0,c.n-1)}:c);
  }
  return cost;
}

/* ---------- agent turn ---------- */
G.playAgent=async function(cardUid,spaceId){
  const p=state.players[state.current];
  if(p.done) return;
  const ci=p.hand.findIndex(c=>c.uid===cardUid); if(ci<0) return;
  const card=p.hand[ci]; const def=CARD_BY_ID[card.id];
  if(!G.canPlace(p,def,spaceId)){ win.UI.toast('You cannot place there.'); return; }
  const sp=SPACE_BY_ID[spaceId], st=state.spaces[spaceId];
  const kw=hasKwisatz(def);
  state.actionCounter=(state.actionCounter||0)+1;
  const actionId=state.actionCounter;
  // Shaddam's signet deploy restriction starts immediately when the Signet Ring is played.
  const shaddamSignetImmediate=(def.id==='signet-ring' && p.leader && p.leader.id==='shaddam-corrino-iv');
  if(shaddamSignetImmediate){ p.noDeployThisTurn=true; p.turnDeployLocked=true; }
  p.hand.splice(ci,1);
  p.turnActions=(p.turnActions||0)+1;
  // Kwisatz Haderach sends one of your Agents from any position (Leader/supply or board) to any space.
  let movedExisting=false;
  let kwUseSupply=false;
  if(kw){
    const spots=[];
    for(const [sid,sst] of Object.entries(state.spaces)) if(sst.agents.includes(p.idx)) spots.push(sid);
    const canSupply=p.agentsAvail>0;
    const sources=[];
    if(canSupply) sources.push({label:'Leader (from supply)',value:'__supply__'});
    for(const sid of spots) sources.push({label:SPACE_BY_ID[sid].name,value:sid});
    let from;
    if(p.isAI) from=canSupply?'__supply__':spots[0];
    else if(sources.length===1) from=sources[0].value;
    else from=await win.UI.choose({title:'Kwisatz Haderach: send which of your Agents?',options:sources},p.idx);
    if(from==='__supply__'&&canSupply){ kwUseSupply=true; }
    else if(from&&from!=='__supply__'&&state.spaces[from]){
      const old=state.spaces[from]; const idx=old.agents.indexOf(p.idx);
      if(idx>=0){ old.agents.splice(idx,1); movedExisting=true; kwUseSupply=false; }
      else if(canSupply){ kwUseSupply=true; }
    } else if(canSupply){ kwUseSupply=true; }
  }
  // Pay board cost, then place Agent.
  await paySpaceCost(p,spaceId);
  if(!st.agents.includes(p.idx)) st.agents.push(p.idx);
  p.lastAgentSpace=spaceId;
  const hasSpaceInf=(def.agent||[]).some(e=>(e.kind||e.k)==='spaceinf');
  const ctx={recruited:0, source:'agent', spaceId, agentSpaceId:spaceId, carryall:def.id==='carryall', card, actionId,
    maker:!!sp.maker, area:sp.area, baseCostPaid:true};
  p.played.push(card);
  log(`${p.name} sends an Agent to ${sp.name} with ${def.name}.`);
  if(sp.maker) p.makerThisTurn=true;
  // Spy actions immediately after placing the Agent, before any board/card effects.
  const occupiedByOther=st.agents.length>1;
  if(occupiedByOther && !kw && !(p.ignoreBlocking || (p.leader&&p.leader.id==='helena'&&(sp.area==='landsraad'||sp.area==='city')))){
    const conn=ownedPosts(p).filter(post=>postConnectsSpace(post,spaceId));
    if(conn.length){
      let post=conn[0];
      if(!p.isAI && conn.length>1){
        const pick=await win.UI.choose({title:`Infiltrate ${sp.name}: recall which Spy?`,options:conn.map(pt=>({label:postLabel(pt),value:pt.id}))},p.idx);
        if(pick) post=conn.find(x=>x.id===pick)||post;
      }
      await recallSpyFromPost(p,post.id,'Infiltrate');
      log(`${p.name} infiltrates ${sp.name}, ignoring the other Agent.`,'hl');
    }
  }
  // Gather Intelligence: may recall one own Spy connected to the space to draw a card.
  const gatherConn=ownedPosts(p).filter(post=>postConnectsSpace(post,spaceId));
  if(gatherConn.length){
    let doGather;
    if(p.isAI) doGather=true;
    else doGather=await win.UI.confirm(`Gather Intelligence at ${sp.name}? Recall a connected Spy to draw 1 card.`,p.idx);
    if(doGather){
      let post=gatherConn[0];
      if(!p.isAI && gatherConn.length>1){
        const pick=await win.UI.choose({title:'Gather Intelligence: recall which Spy?',options:gatherConn.map(pt=>({label:postLabel(pt),value:pt.id}))},p.idx);
        if(pick) post=gatherConn.find(x=>x.id===pick)||post;
      }
      await recallSpyFromPost(p,post.id,'Gather Intelligence');
      drawCards(p,1);
      log(`${p.name} gathers intelligence (draws a card).`);
    }
  }
  // Staban Tuek: whenever another player sends an Agent to a Maker space you are spying on, gain 1 spice.
  if(sp.maker){
    for(const q of state.players){
      if(q.idx===p.idx) continue;
      if(q.leader&&q.leader.id==='staban-tuek' && ownedPosts(q).some(post=>postConnectsSpace(post,spaceId))){
        await addSpice(q,1,{source:'staban'}); log(`${q.name} smuggles 1 spice (Maker space ${sp.name} is spied on).`);
      }
    }
  }
  // Lady Jessica: Other Memories when sending to a Bene Gesserit board space.
  if(variant()==='uprising' && p.leader&&p.leader.id==='lady-jessica' && sp.area==='bg'){
    let flip=p.isAI;
    if(!p.isAI) flip=await win.UI.confirm('Other Memories: return all memories to your supply, draw a card for each, and flip to Reverend Mother Jessica?',p.idx);
    if(flip){
      const mem=p.memories||0;
      p.supplyTroops+=mem; p.memories=0;
      drawCards(p,mem);
      const rmj=D.REVEREND_MOTHER_JESSICA||{id:'reverend-mother-jessica',name:'Reverend Mother Jessica',ability:'Once per turn at a Bene Gesserit or Fremen board space, you may spend 1 water to repeat the printed space effects (not the Influence for sending an Agent).',signet:'Spice Agony: Pay 1 spice to gain 1 water.',signetCost:[{kind:'spice',n:1}],signetFx:[{kind:'water',n:1,arg:''}]};
      p.leader=JSON.parse(JSON.stringify(rmj)); p.rmJessica=true;
      log(`${p.name} returns ${mem} memories, draws ${mem} card(s), and flips to Reverend Mother Jessica.`,'hl');
    }
  }
  // control bonus
  for(const ck in D.CONTROL){
    if(ck===spaceControlKey(spaceId)){
      const owner=state.control[ck];
      if(owner!==null && owner!==undefined){ grant(owner, D.CONTROL[ck].bonus); }
    }
  }
  // board effect
  await applySpace(p,sp,ctx);
  // Reverend Mother Jessica: once per turn repeat printed space effects at a BG or Fremen space
  if(variant()==='uprising' && p.leader&&p.leader.id==='reverend-mother-jessica' && (sp.area==='bg'||sp.area==='fremen') && !p.rmRepeatUsedThisTurn){
    let rep;
    if(p.isAI) rep=p.water>0;
    else rep=await win.UI.confirm(`Reverend Mother Jessica: spend 1 water to repeat ${sp.name}'s printed space effects (not Influence)?`,p.idx);
    if(rep && p.water>0){
      p.water--; p.rmRepeatUsedThisTurn=true;
      log(`${p.name} spends 1 water to repeat ${sp.name}'s effects.`);
      await applySpace(p,sp,Object.assign({},ctx,{repeat:true,baseCostPaid:false}));
    }
  }
  // faction influence (skipped when the card itself gains it, e.g. Power Play)
  if(sp.faction && !hasSpaceInf) await gainInfluence(p,sp.faction,1);
  // card agent effect (the card is already in play so self-trash and "another card" checks work)
  await applyEffects(p,def.agent||[],ctx);
  // Contracts that complete on visiting this space / spice area / harvest threshold
  if(variant()==='uprising') await checkContracts(p,ctx,'agent');
  // deploy step
  const canDeployNormally=!p.noDeployThisTurn && !p.turnDeployLocked;
  if(sp.combat){
    if(canDeployNormally){
      if(hookActive('combatDeploy')){ await G.hooks.combatDeploy(p, ctx); }
      else { await deployPrompt(p, p.troopsRecruitedThisTurn||ctx.recruited||0); }
    }
  } else if(p.deployAll && canDeployNormally && (p.troopsRecruitedThisTurn||0)>0){
    // Sardaukar Coordination permits deploying troops recruited this turn even without a Combat space.
    await deployPrompt(p, Math.min(p.garrison,p.troopsRecruitedThisTurn||0), true);
  }
  if(variant()==='uprising' && p.distractionActive && !p.distractionUsedThisRound && (p.unitsDeployedThisTurn||0)>=3){
    p.distractionUsedThisRound=true;
    log(`${p.name}'s Distraction triggers after deploying at least three units this round.`,'intr');
    await placeSpy(p,1,'',{allowOccupied:true});
  }
  // Baron Masterstroke: triggered by deploying 4+ troops this turn
  await maybeBaron(p);
  if(!movedExisting && (kw?kwUseSupply:true) && p.agentsAvail>0) p.agentsAvail--;
  render();
  afterAction();
};

function spaceControlKey(spaceId){ return (D.CONTROL&&D.CONTROL[spaceId])?spaceId:null; }

/* ---------- Uprising: spies, sandworms, contracts ---------- */
function spaceHasSpyConnect(p,spaceId){
  for(const post of (D.POSTS||[])){ if(postConnectsSpace(post,spaceId) && postOwners(post.id).includes(p.idx)) return true; }
  return false;
}
function postLabel(post){
  return post.spaces.map(id=>SPACE_BY_ID[id]?SPACE_BY_ID[id].name:id).join(' / ');
}
async function recallSpyFromPost(p,postId,reason){
  const owners=postOwners(postId);
  const idx=owners.indexOf(p.idx);
  if(idx<0) return false;
  owners.splice(idx,1); setPostOwners(postId,owners);
  p.spies=Math.min(p.spySupply||3,(p.spies||0)+1);
  p.recalledSpyThisTurn=(p.recalledSpyThisTurn||0)+1;
  const post=(D.POSTS||[]).find(x=>x.id===postId);
  log(`${p.name} recalls a Spy from ${post?postLabel(post):postId}${reason?` (${reason})`:''}.`);
  return true;
}
async function placeSpy(p,n,arg,opts){
  opts=opts||{};
  let placed=null;
  for(let i=0;i<(n||1);i++){
    const buildEligible=()=>{
      let list=(D.POSTS||[]).filter(post=>{
        if(opts.connectedSpaceId && !postConnectsSpace(post,opts.connectedSpaceId)) return false;
        if(!postAllowed(p,post,arg,opts)) return false;
        const owners=postOwners(post.id);
        if(owners.includes(p.idx)) return false;
        if(owners.length>0 && !opts.allowOccupied) return false;
        return true;
      });
      return list;
    };
    let eligible=buildEligible();
    if(!eligible.length && (p.spies||0)<=0){
      // If out of Spies in supply, may first recall one for no effect.
      const mine=ownedPosts(p);
      if(mine.length){
        let post=mine[0];
        if(!p.isAI && mine.length>1){
          const pick=await win.UI.choose({title:'No Spies in supply: recall which Spy to make room?',options:mine.map(pt=>({label:postLabel(pt),value:pt.id}))},p.idx);
          if(pick) post=mine.find(x=>x.id===pick)||post;
        }
        await recallSpyFromPost(p,post.id,'make room');
        eligible=buildEligible();
      }
    }
    if(!eligible.length){
      if(i===0) log('No available observation post for a Spy.');
      break;
    }
    let post=null;
    if(p.isAI){
      // prefer posts connected to Maker/combat/faction spaces
      let best=null,bs=-1;
      for(const cand of eligible){
        let sc=Math.random();
        for(const sid of cand.spaces){ const sd=SPACE_BY_ID[sid]; if(sd){ if(sd.maker)sc+=2; if(sd.combat)sc+=1; if(sd.faction)sc+=1.5; } }
        if(opts.allowOccupied && postOwners(cand.id).length) sc+=1;
        if(sc>bs){bs=sc;best=cand;}
      }
      post=best;
    } else {
      const options=eligible.map(pt=>({label:postLabel(pt),value:pt.id}));
      if(!opts.mandatory) options.push({label:'Do not place a Spy',value:null});
      const pick=await win.UI.choose({title:arg?`Place a Spy (${arg})`:'Place a Spy on an observation post',options,optional:!opts.mandatory},p.idx);
      if(pick===null||pick===undefined) break;
      post=eligible.find(x=>x.id===pick)||eligible[0];
    }
    if(!post) break;
    if((p.spies||0)<=0){ if(!(await recallOwnOne(p))) break; }
    const owners=postOwners(post.id);
    owners.push(p.idx); setPostOwners(post.id,owners);
    p.spies=Math.max(0,(p.spies||0)-1);
    p.lastSpyPost=post.id;
    placed=post;
    log(`${p.name} places a Spy on the observation post connected to ${postLabel(post)}.`);
  }
  return placed;
}
async function recallOwnOne(p){
  const mine=ownedPosts(p); if(!mine.length)return false;
  let post=mine[0];
  if(!p.isAI && mine.length>1){
    const pick=await win.UI.choose({title:'Recall which Spy?',options:mine.map(pt=>({label:postLabel(pt),value:pt.id}))},p.idx);
    if(pick) post=mine.find(x=>x.id===pick)||post;
  }
  return recallSpyFromPost(p,post.id,'');
}
async function recallSpy(p,n,title,filterFn){
  let done=0;
  for(let i=0;i<(n||1);i++){
    let mine=ownedPosts(p);
    if(filterFn) mine=mine.filter(filterFn);
    if(!mine.length) break;
    let post=mine[0];
    if(!p.isAI && mine.length>1){
      const pick=await win.UI.choose({title:title||'Recall a Spy',options:mine.map(pt=>({label:postLabel(pt),value:pt.id}))},p.idx);
      if(pick===null||pick===undefined) break;
      post=mine.find(x=>x.id===pick)||post;
    }
    if(await recallSpyFromPost(p,post.id,'')) done++;
  }
  return done;
}
function hasMakerSpy(p){
  return ownedPosts(p).some(post=>post.spaces.some(sid=>SPACE_BY_ID[sid]&&SPACE_BY_ID[sid].maker));
}
function spiedFactions(p){
  const out=[];
  for(const post of ownedPosts(p)){
    for(const sid of post.spaces){
      const sp=SPACE_BY_ID[sid];
      if(sp&&sp.faction&&!out.includes(sp.faction)) out.push(sp.faction);
    }
  }
  return out;
}
async function summonSandworm(p,n,opts){
  opts=opts||{};
  if(p.noDeployThisTurn || p.turnDeployLocked){ log(`${p.name} cannot deploy units to the Conflict this turn.`); return; }
  if(!p.makerHooks && !opts.nohooks){ log(`${p.name} needs Maker Hooks to summon a sandworm.`); return; }
  if(state.shieldWall && shieldWallProtected(state.conflict)){
    log(`${p.name} cannot summon a sandworm — the Shield Wall protects this Conflict.`);
    return;
  }
  const k=Math.max(0,n||1);
  p.sandwormsInConflict=(p.sandwormsInConflict||0)+k;
  p.unitsDeployedThisTurn=(p.unitsDeployedThisTurn||0)+k;
  adjustStrength(p);
  log(`${p.name} summons ${k} sandworm${k>1?'s':''} to the Conflict.`);
}
function contractDef(id){ return (D.CONTRACTS||[]).find(c=>c.id===id)||null; }
async function refillContractDisplay(){
  while(state.contractDisplay.length<2 && state.contractsDeck.length) state.contractDisplay.push(state.contractsDeck.pop());
}
async function completeContract(p,cid,ctx){
  const ci=p.activeContracts.indexOf(cid); if(ci<0) return false;
  const def=contractDef(cid); if(!def) return false;
  p.activeContracts.splice(ci,1);
  p.completedContractIds.push(cid);
  p.completedContracts=(p.completedContracts||0)+1;
  log(`${p.name} completes the ${def.name} contract.`,'hl');
  await applyEffects(p,def.reward||[],Object.assign({},ctx||{},{source:'contract',contractId:cid,contractDef:def}));
  render();
  return true;
}
async function checkContracts(p,ctx,kind){
  if(variant()!=='uprising' || !p.activeContracts||!p.activeContracts.length) return;
  ctx=ctx||{};
  const snapshot=[...p.activeContracts];
  for(const cid of snapshot){
    if(!p.activeContracts.includes(cid)) continue;
    const def=contractDef(cid); if(!def||!def.condition) continue;
    const cond=def.condition;
    const takenSameAction=(p.contractTakenAt&&p.contractTakenAt[cid]===ctx.actionId);
    let match=false;
    if(cond.type==='immediate') match=false; // handled on take
    else if(cond.type==='space'){
      match=!!(ctx.agentSpaceId && ctx.agentSpaceId===cond.spaceId && !takenSameAction);
    } else if(cond.type==='area'){
      const sp=ctx.agentSpaceId?SPACE_BY_ID[ctx.agentSpaceId]:null;
      match=!!(sp && sp.area===cond.area && !takenSameAction);
    } else if(cond.type==='harvest'){
      match=!!(ctx.maker && (p.turnSpiceGained||0)>=(cond.n||0) && !takenSameAction);
    } else if(cond.type==='acquireSmf'){
      match=!!ctx.acquiredSmf;
    }
    if(match) await completeContract(p,cid,ctx);
  }
}
async function takeContract(p){
  const noChoam=!!(state.rules&&state.rules.noChoam) || !D.CONTRACTS || !D.CONTRACTS.length;
  if(variant()!=='uprising' || noChoam){
    p.solari+=2; log(`${p.name} takes a Contract (no CHOAM module: +2 Solari).`);
    return;
  }
  let choices=[];
  for(const cid of state.contractDisplay){
    if(!choices.some(c=>c.id===cid&&c.src==='display')) choices.push({id:cid,src:'display'});
  }
  if(p.leader&&p.leader.id==='shaddam-corrino-iv'){
    for(const cid of p.setAsideContracts||[]){
      if(p.activeContracts.includes(cid)||p.completedContractIds.includes(cid)) continue;
      if(!choices.some(c=>c.id===cid)) choices.push({id:cid,src:'aside'});
    }
  }
  if(!choices.length){
    p.solari+=2; log(`${p.name} takes a Contract but none remain (+2 Solari).`);
    return;
  }
  let pick=null;
  if(p.isAI){
    let best=choices[0],bs=-1;
    for(const c of choices){
      const d=contractDef(c.id); let sc=Math.random();
      if(d.condition.type==='immediate')sc+=4;
      if(d.condition.type==='space'&&d.condition.spaceId&&SPACE_BY_ID[d.condition.spaceId]){ if(SPACE_BY_ID[d.condition.spaceId].area==='landsraad'||SPACE_BY_ID[d.condition.spaceId].area==='city')sc+=1; }
      if(sc>bs){bs=sc;best=c;}
    }
    pick=best;
  } else {
    const idx=await win.UI.choose({title:'Take a Contract',options:choices.map((c,i)=>{const d=contractDef(c.id); return {label:`${d?d.name:c.id} — ${d?d.text:''}`,value:i};})},p.idx);
    if(idx===null||idx===undefined) return;
    pick=choices[idx]||choices[0];
  }
  if(pick.src==='display'){
    const di=state.contractDisplay.indexOf(pick.id); if(di>=0) state.contractDisplay.splice(di,1);
    await refillContractDisplay();
  } else {
    const ai=(p.setAsideContracts||[]).indexOf(pick.id); if(ai>=0) p.setAsideContracts.splice(ai,1);
  }
  p.activeContracts.push(pick.id);
  p.contractTakenAt=p.contractTakenAt||{};
  p.contractTakenAt[pick.id]=state.actionCounter||0;
  const def=contractDef(pick.id);
  log(`${p.name} takes the ${def?def.name:pick.id} contract.`);
  if(def&&def.condition&&def.condition.type==='immediate') await completeContract(p,pick.id,{source:'contract'});
}
async function recallAgent(p,preferOther,excludeSpaceId){
  let placed=[];
  for(const sid in state.spaces){ const st=state.spaces[sid]; if(st.agents.includes(p.idx)) placed.push(sid); }
  if(preferOther){ const ex=excludeSpaceId||p.lastAgentSpace; if(ex) placed=placed.filter(sid=>sid!==ex); }
  if(!placed.length) return false;
  let sid=placed[0];
  if(!p.isAI && placed.length>1){
    const pick=await win.UI.choose({title:'Recall which Agent?',options:placed.map(s=>({label:SPACE_BY_ID[s].name,value:s}))},p.idx);
    if(pick) sid=pick;
  }
  const st=state.spaces[sid]; const i=st.agents.indexOf(p.idx);
  if(i>=0){ st.agents.splice(i,1); p.agentsAvail=Math.min(p.agentsAvail+1,p.agentsTotal); log(`${p.name} recalls an Agent from ${SPACE_BY_ID[sid].name}.`); return true; }
  return false;
}
async function acquireFree(p,maxCost,opts){
  opts=opts||{};
  const options=state.imperiumRow.map((c,i)=>({label:`${CARD_BY_ID[c.id].name} (${CARD_BY_ID[c.id].cost})`,value:i})).filter(x=>{
    const d=CARD_BY_ID[state.imperiumRow[x.value].id]; return d&&(d.cost||0)<=maxCost;
  });
  if(!options.length){ if(opts.mandatory) log(`${p.name} finds no card costing ${maxCost} or less to acquire.`); return null; }
  let idx;
  if(p.isAI){
    idx=options.slice().sort((a,b)=>(CARD_BY_ID[state.imperiumRow[b.value].id].cost||0)-(CARD_BY_ID[state.imperiumRow[a.value].id].cost||0))[0].value;
  } else {
    const choices=opts.mandatory?options:[...options,{label:'Cancel',value:null}];
    idx=await win.UI.choose({title:`Acquire a card costing ${maxCost} or less${opts.toHand?' to your hand':''}`,options:choices},p.idx);
  }
  if(idx===null||idx===undefined) return null;
  if(typeof idx==='object'&&idx&&idx.value!==undefined) idx=idx.value;
  const card=state.imperiumRow[idx];
  if(!card)return null;
  const def=CARD_BY_ID[card.id];
  state.imperiumRow.splice(idx,1);
  await acquireCard(p,def,false,opts.toHand?'hand':undefined);
  refillRow();
  return def;
}
async function buyWithSolari(p){
  const opts=[];
  state.imperiumRow.forEach((c,i)=>{ const d=CARD_BY_ID[c.id]; if(d) opts.push({label:`${d.name} (${d.cost} Solari)`,value:{kind:'row',idx:i,cost:d.cost||0,def:d}}); });
  for(const [which,left] of Object.entries(state.reserve||{})){
    if(!(left>0)) continue;
    const idMap={liaison:'liaison',monopoly:'monopoly',foldspace:'foldspace-card'};
    const def=CARD_BY_ID[idMap[which]||which];
    if(!def)continue;
    opts.push({label:`${def.name} (${def.cost} Solari, Reserve)`,value:{kind:'res',which,id:def.id,cost:def.cost||0,def}});
  }
  // Price is No Object uses Solari equal to the card cost.
  const affordable=opts.filter(o=>o.value.cost<=p.solari);
  if(!affordable.length){ log(`${p.name} cannot afford a card with Solari.`); return; }
  let choice;
  if(p.isAI){
    choice=affordable.slice().sort((a,b)=>b.value.cost-a.value.cost)[0];
  } else {
    const pick=await win.UI.choose({title:'Price is No Object: acquire a card to your hand using Solari',options:[...affordable.map(o=>({label:o.label,value:o.label})),{label:'Cancel',value:null}]},p.idx);
    if(pick===null||pick===undefined) return;
    choice=affordable.find(o=>o.label===pick)||null;
  }
  if(!choice)return;
  const pick=choice.value;
  p.solari-=pick.cost;
  if(pick.kind==='row'){
    const c=state.imperiumRow[pick.idx];
    if(c){ state.imperiumRow.splice(pick.idx,1); refillRow(); }
  } else if(pick.kind==='res'){
    if(state.reserve[pick.which]!==undefined) state.reserve[pick.which]--;
  }
  log(`${p.name} spends ${pick.cost} Solari to acquire ${pick.def.name} to hand.`);
  await acquireCard(p,defForAcquire(pick.def),false,'hand');
}
function defForAcquire(def){ return def; }
async function payBoardCost(p,cost,ctx){
  let paidSolari=0;
  for(const c of (cost||[])){ if((c.kind||c.k)==='solari') paidSolari+=(c.n||0); }
  await payCosts(p,cost,ctx||{});
  if(paidSolari>0){
    log(`${p.name} pays ${paidSolari} Solari.`);
    if(p.leader&&p.leader.id==='ilban'){ drawCards(p,1); log(`${p.name}'s Ruthless Negotiator draws a card.`); }
  }
}
async function paySpaceCost(p,spaceId){
  const sp=SPACE_BY_ID[spaceId];
  await payBoardCost(p,spaceCost(p,sp),null);
  if(sp.id==='council' && p.leader&&p.leader.id==='memnon'){ await gainInfluence(p,'?',1); }
}
async function loseInfluence(p,n){
  let left=Math.max(0,n||1);
  while(left>0){
    const options=FACTIONS.filter(f=>p.influence[f]>0);
    if(!options.length) break;
    let f;
    if(p.isAI) f=aiPickFaction(p);
    else f=await win.UI.chooseFaction(left>1?`Lose 1 Influence (${left} remaining) with which Faction?`:'Lose 1 Influence with which Faction?',options,p.idx);
    if(!f) break;
    await gainInfluence(p,f,-1);
    left--;
  }
}

async function deployPrompt(p, recruited, recruitedOnly){
  if(p.noDeployThisTurn || p.turnDeployLocked){ log(`${p.name} cannot deploy units to the Conflict this turn.`); return 0; }
  let maxFromGarrison;
  if(recruitedOnly) maxFromGarrison=Math.min(p.garrison, recruited||0);
  else maxFromGarrison=Math.min(p.garrison, (recruited||0)+2);
  if(maxFromGarrison<=0){ return 0; }
  let n;
  if(p.isAI){ n=maxFromGarrison; }
  else n=await win.UI.chooseNumber(`Deploy troops to the Conflict (0–${maxFromGarrison})`,0,maxFromGarrison,Math.min(maxFromGarrison, p.garrison), p.idx);
  n=n||0;
  if(n>0){
    p.garrison-=n; p.troopsInConflict+=n; p.lastDeploy+=n;
    p.unitsDeployedThisTurn=(p.unitsDeployedThisTurn||0)+n;
    adjustStrength(p);
    log(`${p.name} deploys ${n} troop(s) to the Conflict.`);
    await maybeBaron(p);
  }
  return n;
}
async function deployGarrison(p,n,promptText,opts){
  opts=opts||{};
  if(p.noDeployThisTurn || p.turnDeployLocked){ log(`${p.name} cannot deploy units to the Conflict this turn.`); return 0; }
  n=Math.min(n,p.garrison);
  if(n<=0)return 0;
  let k=n;
  if(!p.isAI && promptText){ k=await win.UI.chooseNumber(promptText,0,n,n, p.idx); }
  k=k||0;
  if(k>0){
    p.garrison-=k;p.troopsInConflict+=k;p.lastDeploy+=k;
    p.unitsDeployedThisTurn=(p.unitsDeployedThisTurn||0)+k;
    adjustStrength(p);
    log(`${p.name} deploys ${k} troop(s) to the Conflict.`);
    await maybeBaron(p);
  }
  return k;
}

/* ---------- space effects ---------- */
async function applySpace(p,sp,ctx){
  if(sp.maker){
    const st=state.spaces[sp.id];
    const bonus = st.bonusSpice||0; st.bonusSpice=0;
    if(variant()==='uprising'){
      if(bonus){ await addSpice(p,bonus,ctx); log(`${p.name} gathers ${bonus} bonus spice at ${sp.name}.`); }
      // fall through to the space's own gain / options below
    } else {
      const baseRaw = sp.id==='imperial-basin'?1 : sp.id==='hagga'?2 : 3;
      const base = (ctx&&ctx.carryall) ? baseRaw*2 : baseRaw;
      if(ctx&&ctx.carryall) log(`${p.name}'s Carryall doubles the base spice.`);
      let total=base+bonus;
      if(p.leader&&p.leader.id==='ariana'){ total=Math.max(0,total-1); drawCards(p,1); log('Spice Addict: 1 less spice and draw a card.'); }
      await addSpice(p,total,ctx); log(`${p.name} harvests ${total} spice${bonus?` (incl. ${bonus} bonus)`:''}.`);
      return;
    }
  }
  if(sp.options && sp.options.length){
    const affordable=sp.options.filter(o=>optionAvailable(p,o) && canPay(p,optionCost(p,sp,o)));
    let opt;
    if(p.isAI){
      opt=null; let best=-999;
      for(const o of affordable){
        let sc=0;
        for(const e of (o.gain||[])){
          const k=e.kind||e.k;
          if(k==='spice')sc+=(e.n||0)*2;
          if(k==='solari')sc+=(e.n||0);
          if(k==='water')sc+=(e.n||0)*2;
          if(k==='sandworm')sc+=(e.n||0)*4 + ((state.shieldWall&&shieldWallProtected(state.conflict))?-20:0);
          if(k==='makerhook')sc+=3;
          if(k==='troops')sc+=(e.n||0);
          if(k==='detonate')sc+=((state.shieldWall&&(p.makerHooks||shieldWallBusy(p)))?2:-2);
          if(k==='contract')sc+=2;
        }
        for(const c of optionCost(p,sp,o)){ const k=c.kind||c.k; if(k==='solari')sc-=(c.n||0); if(k==='spice')sc-=(c.n||0)*1.5; if(k==='water')sc-=(c.n||0)*2; }
        if(sc>best){best=sc;opt=o;}
      }
      if(!opt && affordable.length) opt=affordable[0];
    }
    else if(!affordable.length){ win.UI.toast('You cannot afford any option here.'); }
    else opt=await win.UI.choose({title:`${sp.name}: choose an option`,options:affordable.map(o=>({label:o.label,value:o.label}))}, p.idx);
    if(typeof opt==='string') opt=affordable.find(o=>o.label===opt)||null;
    if(opt){ if(!ctx||!ctx.repeat) await payBoardCost(p,optionCost(p,sp,opt),ctx); await applyEffects(p,opt.gain||[],ctx); }
  }
  if(sp.gain&&sp.gain.length){ await applyEffects(p,sp.gain,ctx); }
  // special board effects
  if(sp.id==='secrets'){ await stealIntrigue(p); }
  if(sp.id==='foldspace'){ await acquireReserve(p,'foldspace'); }
  if(sp.id==='mentat'){ if(state.mentatOnBoard){state.mentatOnBoard=false;p.hasMentat=true;p.agentsAvail++;log(`${p.name} takes the Mentat (extra Agent this round).`);} }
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

function canPay(p,cost){
  if(!cost) return true;
  for(const c of cost){
    const k=c.kind||c.k; const n=c.n||0;
    if(n<=0) continue;
    if(k==='solari'){ if(p.solari<n)return false; }
    else if(k==='spice'){ if(p.spice<n)return false; }
    else if(k==='water'){ if(p.water<n)return false; }
    else if(k==='vp'){ if(p.vp<n)return false; }
    else if(k==='loseinf'){ const tot=FACTIONS.reduce((s,f)=>s+(p.influence[f]||0),0); if(tot<n)return false; }
    else if(k==='discard'){ if(p.hand.length<n)return false; }
    else if(k==='trashcard'){
      if(c.arg){
        const pool=p.played.filter(x=>isFactionCard(CARD_BY_ID[x.id],c.arg));
        if(pool.length<n) return false;
      } else if((p.hand.length+p.discard.length+p.played.length)<n) return false;
    }
    else if(k==='trashintrigue'){ if(p.intrigue.length<n)return false; }
    else if(k==='recallspy'){ if(spiesOnBoard(p)<n)return false; }
    else if(k==='retreat'){ if((p.troopsInConflict||0)<n)return false; }
    else if(k==='trashself'){ /* valid when context card present */ }
  }
  return true;
}
async function payCosts(p,cost,ctx){
  ctx=ctx||{};
  for(const c of cost||[]){
    const k=c.kind||c.k; const n=c.n||0;
    if(n<=0 && k!=='trashself') continue;
    if(k==='solari')p.solari-=n;
    else if(k==='spice')p.spice-=n;
    else if(k==='water')p.water-=n;
    else if(k==='vp')p.vp-=n;
    else if(k==='trashself'){ await trashFromSelf(p,ctx); }
    else if(k==='loseinf'){ await loseInfluence(p,n); }
    else if(k==='discard'){ await discardFromHand(p,n,ctx); }
    else if(k==='trashcard'){ await trashFromHandOrPlay(p,n,ctx,c.arg,true); }
    else if(k==='trashintrigue'){
      for(let i=0;i<n;i++){
        if(!p.intrigue.length)break;
        let id;
        if(p.isAI) id=p.intrigue[p.intrigue.length-1];
        else {
          const pick=await win.UI.choose({title:'Trash an Intrigue card (cost)',options:p.intrigue.map((cid,j)=>({label:INTRIGUE_BY_ID[cid]?INTRIGUE_BY_ID[cid].name:cid,value:j}))},p.idx);
          if(pick===null||pick===undefined) break; id=p.intrigue[pick];
        }
        const idx=p.intrigue.indexOf(id); if(idx>=0){p.intrigue.splice(idx,1);log(`${p.name} trashes ${INTRIGUE_BY_ID[id]?INTRIGUE_BY_ID[id].name:id}.`);}
      }
    }
    else if(k==='recallspy'){ await recallSpy(p,n,'Recall Spy (cost)'); }
    else if(k==='retreat'){
      const kk=Math.min(n,p.troopsInConflict||0);
      if(kk>0){ p.troopsInConflict-=kk; p.garrison+=kk; adjustStrength(p); log(`${p.name} retreats ${kk} troop(s).`); }
    }
  }
}
async function trashFromSelf(p,ctx){
  if(ctx&&ctx.card) await trashCardEverywhere(p,ctx.card);
}
/* ---------- effects ---------- */

async function maybeBaron(p){
  if(!p||!p.leader||p.leader.id!=='baron'||p.baronUsed) return;
  if((p.lastDeploy||0)<4) return;
  p.baronUsed=true;
  if(p.baronChoices&&p.baronChoices.length){
    for(const f of p.baronChoices) await gainInfluence(p,f,1);
    log(`${p.name} reveals Masterstroke and gains influence with ${p.baronChoices.map(f=>D.FACTIONS[f].name).join(' and ')}.`,'hl');
  }
}
function grant(idx,bonus){
  if(!bonus||!state.players[idx])return;
  const p=state.players[idx];
  applyBonus(p, bonus);
}
function applyBonus(p,b){
  if(!b)return;
  const k=b.kind||b.k;
  if(k==='solari')p.solari+=b.n;
  else if(k==='spice'){p.spice+=b.n;p.turnSpiceGained=(p.turnSpiceGained||0)+b.n;}
  else if(k==='water')p.water+=b.n;
  else if(k==='troops'){const kk=Math.min(b.n,Math.max(0,p.supplyTroops));p.garrison+=kk;p.supplyTroops-=kk;p.troopsRecruitedThisTurn=(p.troopsRecruitedThisTurn||0)+kk;}
  else if(k==='vp')p.vp+=b.n;
}
function effectKind(e){ return e?(e.kind||e.k):''; }
function cardProvidesSwords(def){
  if(!def||!def.reveal)return false;
  const has=eff=>{
    if(!eff)return false;
    if(Array.isArray(eff))return eff.some(has);
    if(typeof eff!=='object')return false;
    const k=effectKind(eff);
    if(k==='swords'||k==='swordsemperors'||k==='swordsperother')return true;
    if(eff.then&&has(eff.then))return true;
    if(eff.or&&has(eff.or))return true;
    return false;
  };
  return has(def.reveal);
}
async function applyEffects(p,effects,ctx){
  for(const e of effects||[]){ await applyEffect(p,e,ctx); }
}
async function applyEffect(p,e,ctx){
  if(!e) return;
  const k=effectKind(e);
  const n=e.n||0;
  switch(k){
    case 'persuasion': p.persuasion+=n; break;
    case 'swords': {
      p.combatSwords+=n; adjustStrength(p);
      if(ctx&&ctx.card&&ctx.source==='reveal'){
        p.swordGivers=p.swordGivers||[];
        if(!p.swordGivers.includes(ctx.card.uid)) p.swordGivers.push(ctx.card.uid);
      }
      break;
    }
    case 'solari': p.solari+=n; break;
    case 'spice': {
      let nn=n;
      if(ctx&&ctx.harvest && p.leader&&p.leader.id==='ariana'){ nn=Math.max(0,n-1); drawCards(p,1); log('Spice Addict: 1 less spice, draw a card.'); }
      await addSpice(p,nn,ctx); break;
    }
    case 'water': p.water+=n; break;
    case 'troops': {
      const kk=Math.min(n,Math.max(0,p.supplyTroops));
      p.garrison+=kk; p.supplyTroops-=kk;
      p.troopsRecruitedThisTurn=(p.troopsRecruitedThisTurn||0)+kk;
      if(ctx){ctx.recruited=(ctx.recruited||0)+kk;}
      break;
    }
    case 'troopsin': {
      if(p.noDeployThisTurn || p.turnDeployLocked){ log(`${p.name} cannot deploy units to the Conflict this turn.`); break; }
      const kk=Math.min(n,Math.max(0,p.supplyTroops));
      p.troopsInConflict+=kk; p.supplyTroops-=kk;
      p.troopsRecruitedThisTurn=(p.troopsRecruitedThisTurn||0)+kk;
      p.unitsDeployedThisTurn=(p.unitsDeployedThisTurn||0)+kk;
      p.lastDeploy=(p.lastDeploy||0)+kk;
      if(ctx){ctx.recruited=(ctx.recruited||0)+kk;}
      adjustStrength(p); await maybeBaron(p); break;
    }
    case 'draw': drawCards(p,n); break;
    case 'intrigue': await drawIntrigue(p,n); break;
    case 'vp': p.vp+=n; break;
    case 'inf': await gainInfluence(p,e.arg,n); break;
    case 'inf2': await gainInfluence(p,e.arg,n); break;
    case 'infany': {
      let f;
      if(p.isAI){ f=aiPickFaction(p); }
      else f=await win.UI.chooseFaction('Gain '+n+' Influence with which Faction?',FACTIONS, p.idx);
      if(f) await gainInfluence(p,f,n);
      break;
    }
    case 'infchoice': {
      const list=String(e.arg||'').split(',').filter(x=>FACTIONS.includes(x));
      if(!list.length)break;
      let f;
      if(p.isAI) f=list.slice().sort((a,b)=>p.influence[b]-p.influence[a])[0];
      else f=await win.UI.chooseFaction('Gain '+n+' Influence with which Faction?',list,p.idx);
      if(f) await gainInfluence(p,f,n);
      break;
    }
    case 'infchoose2': {
      const picked=[];
      for(let i=0;i<2;i++){
        const avail=FACTIONS.filter(f=>!picked.includes(f));
        if(!avail.length)break;
        let f;
        if(p.isAI) f=avail.slice().sort((a,b)=>p.influence[b]-p.influence[a])[0];
        else f=await win.UI.chooseFaction(i===0?'Gain Influence with Faction 1 of 2':`Gain Influence with Faction 2 of 2 (not ${D.FACTIONS[picked[0]]?D.FACTIONS[picked[0]].name:picked[0]})`,avail,p.idx);
        if(f){ picked.push(f); await gainInfluence(p,f,n||1); }
      }
      break;
    }
    case 'loseinf': await loseInfluence(p,n||1); break;
    case 'trash': await trashPrompt(p); break;
    case 'trashself': await trashCardEverywhere(p,ctx&&ctx.card); break;
    case 'trashacq': if(ctx&&ctx.card){ await trashCardEverywhere(p,ctx.card); log(`${p.name} trashes ${CARD_BY_ID[ctx.card.id]?CARD_BY_ID[ctx.card.id].name:'the acquired card'}.`); } break;
    case 'deploy': await deployGarrison(p,n); break;
    case 'deployx': await deployGarrison(p,n,'Deploy up to '+n+' troops to the Conflict'); break;
    case 'retreat': {
      let k=Math.min(n,p.troopsInConflict||0);
      if(k>0){
        if(!p.isAI) k=await win.UI.chooseNumber(n>=99?`Retreat up to ${k} troops`:'Retreat up to '+k+' troops',0,k,n>=99?0:k,p.idx)||0;
        if(k>0){ p.troopsInConflict-=k; p.garrison+=k; adjustStrength(p); log(`${p.name} retreats ${k} troop(s).`); }
      }
      break;
    }
    case 'retreatany': {
      const max=p.troopsInConflict||0;
      if(max<=0)break;
      let k=max;
      if(!p.isAI) k=await win.UI.chooseNumber(`Retreat up to ${max} troops`,0,max,0,p.idx)||0;
      if(k>0){ p.troopsInConflict-=k; p.garrison+=k; adjustStrength(p); log(`${p.name} retreats ${k} troop(s).`); }
      break;
    }
    case 'retreatcontract': {
      if((p.troopsInConflict||0)<1 || !p.activeContracts.length) break;
      let cid;
      if(p.isAI) cid=p.activeContracts[0];
      else {
        const opts=p.activeContracts.map(id=>{const d=contractDef(id); return {label:d?d.name:id,value:id};});
        cid=await win.UI.choose({title:'Retreat one or two troops to complete which contract?',options:opts},p.idx);
      }
      if(!cid) break;
      let k=1;
      if(!p.isAI && (p.troopsInConflict||0)>=2){
        k=await win.UI.chooseNumber('Retreat 1 or 2 troops',1,2,1,p.idx)||1;
      }
      k=Math.min(k,p.troopsInConflict||0);
      p.troopsInConflict-=k; p.garrison+=k; adjustStrength(p); log(`${p.name} retreats ${k} troop(s).`);
      await completeContract(p,cid,{source:'combat'});
      break;
    }
    case 'retreatspy': {
      if((p.troopsInConflict||0)<1) break;
      let k=1;
      if(!p.isAI && (p.troopsInConflict||0)>=2){
        k=await win.UI.chooseNumber('Retreat 1 or 2 troops to place a Spy',1,2,1,p.idx)||1;
      }
      k=Math.min(k,p.troopsInConflict||0);
      p.troopsInConflict-=k; p.garrison+=k; adjustStrength(p); log(`${p.name} retreats ${k} troop(s).`);
      await placeSpy(p,1,'',{});
      break;
    }
    case 'control': if(D.CONTROL[e.arg]){ state.control[e.arg]=p.idx; log(`${p.name} takes control of ${D.CONTROL[e.arg].name}.`); } break;
    case 'mentat': break; // board space is handled in applySpace (extra Agent this round)
    case 'council': if(!p.council){p.council=true;log(`${p.name} takes a High Council seat (+2 persuasion each Reveal).`);} break;
    case 'highcouncilvisit': {
      if(!p.council){
        p.council=true; p.councilVisits=(p.councilVisits||0)+1;
        log(`${p.name} takes a High Council seat (+2 persuasion each Reveal).`);
      } else {
        p.councilVisits=(p.councilVisits||0)+1;
        await applyEffect(p,{kind:'spice',n:2},ctx);
        await drawIntrigue(p,1);
        await applyEffect(p,{kind:'troops',n:3},ctx);
        log(`${p.name} revisits the High Council.`);
      }
      break;
    }
    case 'swordmaster': if(!p.swordmaster){p.swordmaster=true;p.agentsTotal=3;p.agentsAvail++;log(`${p.name} gains the Swordmaster (third Agent).`);} break;
    case 'signet': await signet(p); break;
    case 'if': {
      if(await checkCond(p,e.arg,ctx)) await applyEffects(p,e.then||[],ctx);
      break;
    }
    case 'or': {
      const branches=e.or||[];
      if(!branches.length)break;
      let idx;
      if(p.isAI) idx=aiPickBranch(p,branches,ctx);
      else idx=await win.UI.choose({title:'Choose one',options:branches.map((b,i)=>({label:summaryEffects(b),value:i}))}, p.idx);
      if(idx!==undefined&&idx!==null) await applyEffects(p,branches[idx],ctx);
      break;
    }
    case 'pay': {
      if(!canPay(p,e.cost)) break;
      let doIt=p.isAI?aiWantsPay(p,e):await win.UI.confirm('Pay '+costText(e.cost)+' to '+summaryEffects(e.then)+'?', p.idx);
      if(doIt){ await payCosts(p,e.cost,ctx); await applyEffects(p,e.then||[],ctx); }
      break;
    }
    case 'carryall': break;
    case 'kwisatz': break;
    case 'voice': await voiceEffect(p); break;
    case 'oppgarrison': {
      for(const q of state.players){
        if(q.idx===p.idx)continue;
        const k=Math.min(n,q.garrison);
        if(k>0){ q.garrison-=k; q.supplyTroops+=k; log(`${q.name} loses ${k} garrison troop(s).`); }
      }
      break;
    }
    case 'oppdiscard': {
      const q=await pickOpponent(p);
      if(q) await discardFromHand(q,n,ctx);
      break;
    }
    case 'oppdiscardall': {
      for(const q of state.players){
        if(q.idx===p.idx)continue;
        await discardFromHand(q,n,ctx);
      }
      break;
    }
    case 'oppchoose': await testOfHumanity(p); break;
    case 'bgdiscard': {
      const picks=p.discard.filter(c=>{const d=CARD_BY_ID[c.id];return d&&isFactionCard(d,'bg');});
      if(!picks.length){ win.UI.toast('No Bene Gesserit card in your discard pile.'); break; }
      let cu;
      if(p.isAI) cu=picks[picks.length-1];
      else {
        const pick=await win.UI.choose({title:'Draw a Bene Gesserit card from your discard pile',options:picks.map(c=>({label:CARD_BY_ID[c.id].name,value:c.uid}))}, p.idx);
        if(!pick) break; cu=picks.find(c=>c.uid===pick);
      }
      if(cu){ p.discard.splice(p.discard.indexOf(cu),1); p.hand.push(cu); log(`${p.name} returns ${CARD_BY_ID[cu.id].name} from the discard pile to hand.`); }
      break;
    }
    case 'smf': p.smfDiscount=Math.max(p.smfDiscount||0,n); break;
    case 'percontract': {
      const cnt=p.completedContracts||0;
      p.persuasion+=n*cnt;
      if(cnt) log(`${p.name} gains ${n*cnt} persuasion from ${cnt} completed contract${cnt>1?'s':''}.`);
      break;
    }
    case 'perfaction': {
      const cnt=p.played.filter(c=>{const d=CARD_BY_ID[c.id];return d&&isFactionCard(d,e.arg);}).length;
      p.persuasion+=n*cnt;
      if(cnt) log(`${p.name} gains ${n*cnt} persuasion from ${e.arg} cards in play.`);
      break;
    }
    case 'spaceinf': {
      const sp=ctx&&ctx.spaceId?SPACE_BY_ID[ctx.spaceId]:null;
      if(sp&&sp.faction) await gainInfluence(p, sp.faction, n);
      else { let f; if(p.isAI)f=aiPickFaction(p); else f=await win.UI.chooseFaction('Gain '+n+' Influence with which Faction?',FACTIONS,p.idx); if(f) await gainInfluence(p,f,n); }
      break;
    }
    case 'spaceinfbonus': {
      const sp=ctx&&ctx.spaceId?SPACE_BY_ID[ctx.spaceId]:null;
      if(sp&&sp.faction){ await gainInfluence(p,sp.faction,n||1); log(`${p.name} gains an extra Influence with ${D.FACTIONS[sp.faction].name}.`); }
      break;
    }
    case 'secrets': break;
    case 'mentatgain': break;
    /* ---- Uprising ---- */
    case 'spy': await placeSpy(p,n,e.arg,{}); break;
    case 'spyhere': await placeSpy(p,n,'',{connectedSpaceId:ctx&&ctx.spaceId,allowOccupied:true}); break;
    case 'recallspy': await recallSpy(p,n,'Recall Spy'); break;
    case 'gather': { await recallSpy(p,1,'Gather Intelligence'); drawCards(p,1); log(`${p.name} recalls a Spy to Gather Intelligence (draws a card).`); break; }
    case 'sandworm': await summonSandworm(p,n,{nohooks:!!e.nohooks}); break;
    case 'makerhook': if(!p.makerHooks){p.makerHooks=true;log(`${p.name} takes a Maker Hooks token.`);} break;
    case 'detonate': {
      if(state.shieldWall){
        const doIt=p.isAI ? shieldWallBusy(p)
          : await win.UI.confirm('Detonate the Shield Wall? Remove the Shield Wall token from the board (sandworms may then be summoned to any Conflict).', p.idx);
        if(doIt){ state.shieldWall=false; log(`${p.name} detonates the Shield Wall — the token is removed and returned to the box.`,'hl'); }
        else log(`${p.name} leaves the Shield Wall standing.`);
      }
      break;
    }
    case 'destroywall': {
      if(state.shieldWall){ state.shieldWall=false; log(`${p.name} destroys the Shield Wall — the token is removed and returned to the box.`,'hl'); }
      break;
    }
    case 'contract': await takeContract(p); break;
    case 'stealintrigue': await stealIntrigue(p); break;
    case 'recallagent': await recallAgent(p,e.arg==='other',ctx&&ctx.spaceId); break;
    case 'trashintrigue': {
      for(let i=0;i<Math.max(1,n);i++){
        if(!p.intrigue.length)break;
        let j;
        if(p.isAI) j=p.intrigue.length-1;
        else {
          const pick=await win.UI.choose({title:'Trash an Intrigue card',optional:true,options:p.intrigue.map((cid,k)=>({label:INTRIGUE_BY_ID[cid]?INTRIGUE_BY_ID[cid].name:cid,value:k}))},p.idx);
          if(pick===null||pick===undefined) break; j=pick;
        }
        const id=p.intrigue[j]; if(id!==undefined){ p.intrigue.splice(j,1); log(`${p.name} trashes ${INTRIGUE_BY_ID[id]?INTRIGUE_BY_ID[id].name:id}.`); }
      }
      break;
    }
    case 'acquire': await acquireFree(p,n||3,{mandatory:!!e.mandatory}); break;
    case 'acquire3worm': await acquireFree(p,3,{toHand:!!(p.sandwormsInConflict>0),mandatory:true}); break;
    case 'buysolari': await buyWithSolari(p); break;
    case 'exchangeintrigue': {
      if(!p.intrigue.length)break;
      let doIt;
      if(p.isAI) doIt=false;
      else doIt=await win.UI.confirm('Imperial Privilege: discard an Intrigue card to draw an Intrigue card?',p.idx);
      if(doIt){
        let idx=0;
        if(!p.isAI && p.intrigue.length>1){
          const pick=await win.UI.choose({title:'Discard which Intrigue card?',options:p.intrigue.map((cid,k)=>({label:INTRIGUE_BY_ID[cid]?INTRIGUE_BY_ID[cid].name:cid,value:k}))},p.idx);
          if(pick===null||pick===undefined)break; idx=pick;
        }
        const id=p.intrigue.splice(idx,1)[0];
        log(`${p.name} discards Intrigue ${INTRIGUE_BY_ID[id]?INTRIGUE_BY_ID[id].name:id} and draws a replacement.`);
        await drawIntrigue(p,1);
      }
      break;
    }
    case 'calltoarms': p.callToArms=true; log(`${p.name} prepares Call to Arms: recruit 1 troop whenever acquiring during this round's Reveal turn.`); break;
    case 'distraction': p.distractionActive=true; log(`${p.name} prepares Distraction.`); break;
    case 'discard': {
      await discardFromHand(p,n,ctx);
      break;
    }
    case 'trashcard': await trashPrompt(p); break;
    case 'ignoreinf': p.ignoreInf=true; log('Influence requirements are ignored this turn.'); break;
    case 'deployall': p.deployAll=true; log(`${p.name} may deploy any troops recruited this turn to the Conflict.`); break;
    case 'drawworms': {
      const k=(p.sandwormsInConflict||0)*(n||1);
      if(k>0){ drawCards(p,k); log(`${p.name} draws ${k} card(s) for sandworms in the Conflict.`); }
      break;
    }
    case 'swordsemperors': {
      const cnt=(p.revealedThisTurn||[]).filter(c=>{const d=CARD_BY_ID[c.id];return d&&isFactionCard(d,'emperor');}).length;
      if(cnt){
        p.combatSwords+=n*cnt; adjustStrength(p);
        if(ctx&&ctx.card){ p.swordGivers=p.swordGivers||[]; if(!p.swordGivers.includes(ctx.card.uid))p.swordGivers.push(ctx.card.uid); }
        log(`${p.name} gains ${n*cnt} strength from Emperor cards revealed.`);
      }
      break;
    }
    case 'swordsperother': {
      const cur=ctx&&ctx.card?ctx.card.uid:null;
      const seen=new Set(); let cnt=0;
      for(const uid of (p.swordGivers||[])){
        if(uid===cur||seen.has(uid))continue;
        seen.add(uid); cnt++;
      }
      if(cnt){
        p.combatSwords+=n*cnt; adjustStrength(p);
        if(ctx&&ctx.card){ p.swordGivers=p.swordGivers||[]; if(!p.swordGivers.includes(ctx.card.uid))p.swordGivers.push(ctx.card.uid); }
        log(`${p.name} gains ${n*cnt} strength from other revealed cards providing swords.`);
      }
      break;
    }
    case 'treacherous': {
      const sp=ctx&&ctx.spaceId?SPACE_BY_ID[ctx.spaceId]:null;
      if(!sp||!sp.faction) break;
      const empCards=p.hand.filter(c=>{const d=CARD_BY_ID[c.id];return d&&isFactionCard(d,'emperor');});
      if(!empCards.length) break;
      let doIt=p.isAI?true:await win.UI.confirm('Treacherous Maneuver: trash this card and an Emperor card from your hand to gain two Influence instead of one?',p.idx);
      if(!doIt) break;
      let cu=null;
      if(p.isAI) cu=empCards.sort((a,b)=>(CARD_BY_ID[a.id].cost||0)-(CARD_BY_ID[b.id].cost||0))[0];
      else if(empCards.length===1) cu=empCards[0];
      else {
        const pick=await win.UI.choose({title:'Trash which Emperor card from your hand?',options:empCards.map(c=>({label:CARD_BY_ID[c.id].name,value:c.uid}))},p.idx);
        cu=empCards.find(c=>c.uid===pick)||empCards[0];
      }
      if(cu) await trashCardEverywhere(p,cu);
      if(ctx&&ctx.card) await trashCardEverywhere(p,ctx.card);
      await gainInfluence(p,sp.faction,1);
      log(`${p.name} gains an extra Influence with ${D.FACTIONS[sp.faction].name}.`);
      break;
    }
    case 'returnself': {
      if(ctx&&ctx.card){
        const i=p.played.findIndex(c=>c.uid===ctx.card.uid);
        if(i>=0){ const c=p.played.splice(i,1)[0]; p.hand.push(c); log(`${p.name} returns ${CARD_BY_ID[c.id].name} to hand.`); }
      }
      break;
    }
    case 'inspect3': {
      if(p.deck.length<3) break;
      const top=p.deck.slice(-3);
      let drawIdx=0,discardIdx=1,trashIdx=2;
      if(!p.isAI){
        const opts=top.map((c,i)=>({label:CARD_BY_ID[c.id].name,value:i}));
        const d=await win.UI.choose({title:'Long Live the Fighters: draw one of the top three',options:opts},p.idx);
        if(d===null||d===undefined)break; drawIdx=d;
        const rest=top.map((c,i)=>({label:CARD_BY_ID[c.id].name,value:i})).filter(o=>o.value!==drawIdx);
        const di=await win.UI.choose({title:'Discard one of the remaining cards',options:rest},p.idx);
        if(di===null||di===undefined)break; discardIdx=di;
        trashIdx=top.findIndex((_,i)=>i!==drawIdx&&i!==discardIdx);
      } else {
        const sorted=top.map((c,i)=>({i,cost:CARD_BY_ID[c.id].cost||0})).sort((a,b)=>b.cost-a.cost);
        drawIdx=sorted[0].i; discardIdx=sorted[1].i; trashIdx=sorted[2].i;
      }
      // remove from top (deck end): highest index = topmost; pop all three then place
      const cDraw=top[drawIdx], cDiscard=top[discardIdx], cTrash=top[trashIdx];
      p.deck.splice(p.deck.length-3,3);
      p.hand.push(cDraw);
      p.discard.push(cDiscard);
      if(cTrash) await trashCardEverywhere(p,cTrash);
      log(`${p.name} looks at the top three: draws ${CARD_BY_ID[cDraw.id].name}, discards ${CARD_BY_ID[cDiscard.id].name}${cTrash?`, trashes ${CARD_BY_ID[cTrash.id].name}`:''}.`);
      break;
    }
    case 'manipulate': {
      if(!state.imperiumRow.length)break;
      let idx=0;
      if(!p.isAI){
        const pick=await win.UI.choose({title:'Manipulate: remove which Imperium Row card?',options:state.imperiumRow.map((c,i)=>({label:CARD_BY_ID[c.id].name,value:i}))},p.idx);
        if(pick===null||pick===undefined)break; idx=pick;
      } else {
        // remove the most expensive card for AI
        idx=state.imperiumRow.reduce((bi,c,i)=>((CARD_BY_ID[c.id].cost||0)>(CARD_BY_ID[state.imperiumRow[bi].id].cost||0)?i:bi),0);
      }
      const card=state.imperiumRow.splice(idx,1)[0];
      if(card){ p.manipCard=card.id; refillRow(); log(`${p.name} sets aside ${CARD_BY_ID[card.id].name} (acquire for 1 less during Reveal).`); }
      break;
    }
    case 'specialmission': {
      const cityPosts=(D.POSTS||[]).filter(post=>postAllowed(p,post,'city',{}) && postOwners(post.id).length===0);
      const canWall=!!(state.shieldWall && ownedPosts(p).length>0);
      const opts=[];
      if(cityPosts.length) opts.push({label:'Place a Spy on a City observation post',value:'city'});
      if(canWall) opts.push({label:'Recall a Spy to destroy the Shield Wall and gain 2 spice',value:'wall'});
      if(!opts.length) break;
      let pick;
      if(p.isAI) pick=opts[0].value;
      else pick=await win.UI.choose({title:'Special Mission',options:opts},p.idx);
      if(!pick) break;
      if(pick==='city'){ await placeSpy(p,1,'city',{mandatory:true}); }
      else if(pick==='wall'){
        const done=await recallSpy(p,1,'Recall Spy to destroy the Shield Wall');
        if(done>0){
          if(state.shieldWall){ state.shieldWall=false; log(`${p.name} destroys the Shield Wall.`,'hl'); }
          await applyEffect(p,{kind:'spice',n:2},ctx);
        }
      }
      break;
    }
    case 'flipicon': {
      const icon=e.arg;
      let target=null, isObj=false;
      if(p.objective&&!p.objectiveFlipped&&p.objective.battleIcon&&(p.objective.battleIcon===icon||p.objective.battleIcon==='wild')){
        target=p.objective; isObj=true;
      }
      if(!target){
        const list=p.wonCards||[];
        const cand=list.find(c=>c.faceUp!==false&&(c.battleIcon===icon||c.battleIcon==='wild'||c.icon===icon||c.icon==='wild'));
        if(cand) target=cand;
      }
      if(!target){ log(`${p.name} has no face-up ${icon} card to flip for ${e.arg}.`); break; }
      if(isObj) p.objectiveFlipped=true;
      else target.faceUp=false;
      p.vp+=n||1;
      log(`${p.name} flips a face-up ${e.arg} card for ${n||1} VP.`,'hl');
      break;
    }
    default: break;
  }
}

function aiPickFaction(p){
  let best=FACTIONS[0],bs=-1;
  for(const f of FACTIONS){ let s=p.influence[f]; if(p.influence[f]===1)s+=2; if(p.influence[f]===3)s+=3; if(p.influence[f]>=3&&p.alliance[f]===undefined)s+=2; if(s>bs){bs=s;best=f;} }
  return best;
}
function aiPickBranch(p,branches,ctx){
  let best=0,bs=-1;
  branches.forEach((b,i)=>{let s=0;b.forEach(e=>{s+=effectScore(p,e,ctx);});if(s>bs){bs=s;best=i;}});
  return best;
}
function effectScore(p,e,ctx){
  if(!e)return 0;
  const n=e.n||0; const k=effectKind(e);
  switch(k){
    case'vp':return n*10; case'inf':return n*5; case'infany':return n*5; case'infchoice':return n*5; case'infchoose2':return n*10;
    case'solari':return n; case'spice':return n*1.5; case'water':return n*2; case'troops':return n; case'troopsin':return n*2;
    case'swords':return n*2; case'persuasion':return n*2; case'deployx':return n*2; case'deploy':return n*2;
    case'intrigue':return n*3; case'draw':return n*2; case'contract':return 4; case'spy':return n*2; case'recallspy':return -n*1; case'sandworm':return n*5;
    case'detonate':return (state&&state.shieldWall&&shieldWallBusy(p))?n+6:(n?1:-1);
    case'destroywall':return (state&&state.shieldWall)?3:-1;
    case'flipicon':return 10;
    case'acf':return 0;
    default:
      if(e.then)return effectScoreTotal(e.then)-costScore(e.cost);
      if(e.or)return Math.max(...e.or.map(b=>b.reduce((s,x)=>s+effectScore(p,x,ctx),0)));
      return 0;
  }
}
function costScore(cost){ let s=0; for(const c of cost||[]){ const k=c.kind||c.k,n=c.n||0; if(k==='solari')s+=n; else if(k==='spice')s+=n*1.5; else if(k==='water')s+=n*2; else if(k==='vp')s+=n*10; else if(k==='loseinf')s+=n*4; else if(k==='discard'||k==='trashcard')s+=n*2; else if(k==='recallspy')s+=n*2; else if(k==='retreat')s+=n*0.5; } return s; }
function aiWantsPay(p,e){ return canPay(p,e.cost) && (effectScoreTotal(e.then)-costScore(e.cost))>0; }
function effectScoreTotal(es){ let s=0; for(const e of es||[])s+=effectScore(null,e); return s; }

async function checkCond(p,cond,ctx){
  if(!cond)return true;
  const parts=String(cond).split(':');
  const type=parts[0];
  if(type==='card'||type==='bond'){
    const f=parts[1];
    const cur=ctx&&ctx.card?ctx.card.uid:null;
    return p.played.some(c=>{ if(c.uid===cur)return false; const d=CARD_BY_ID[c.id]; return d&&isFactionCard(d,f); });
  }
  if(type==='ally') return p.alliance[parts[1]]===p.idx;
  if(type==='inf') return (p.influence[parts[1]]||0)>=parseInt(parts[2],10);
  if(type==='contracts') return (p.completedContracts||0)>=parseInt(parts[1],10);
  if(type==='spies') return spiesOnBoard(p)>=parseInt(parts[1],10);
  if(type==='units') return ((p.troopsInConflict||0)+(p.sandwormsInConflict||0))>=parseInt(parts[1],10);
  if(type==='deck') return p.deck.length>=parseInt(parts[1],10);
  if(type==='smf') return countSMF(p)>=parseInt(parts[1],10);
  if(type==='makerthis') return !!p.makerThisTurn;
  if(type==='makerhook') return !!p.makerHooks;
  if(type==='recalledspy') return (p.recalledSpyThisTurn||0)>0;
  if(type==='spymaker') return hasMakerSpy(p);
  if(type==='gainedspice') return (p.turnSpiceGained||0)>0;
  if(type==='worm') return (p.sandwormsInConflict||0)>0;
  if(type==='council') return !!p.council;
  if(type==='swordmaster') return !!p.swordmaster;
  if(type==='spacefaction'){ const sp=ctx&&ctx.spaceId?SPACE_BY_ID[ctx.spaceId]:null; return !!(sp&&sp.faction); }
  if(type==='shadowalliance'){
    return FACTIONS.some(f=>p.influence[f]>=4 && state.players.some(q=>q.idx!==p.idx&&q.alliance[f]===q.idx));
  }
  if(type==='discarded'){
    const id=ctx&&(ctx.lastDiscardedId||(ctx.discardedIds&&ctx.discardedIds[ctx.discardedIds.length-1]));
    const d=id?CARD_BY_ID[id]:null;
    return !!(d&&(d.faction===parts[1]||d.faction2===parts[1]||d.bondFaction===parts[1]));
  }
  return true;
}

async function trashPrompt(p){
  let pool=[...p.hand,...p.discard,...p.played];
  if(!pool.length)return;
  let cu;
  if(p.isAI){ cu=pool[0]; }
  else {
    const pick=await win.UI.choose({title:'Trash a card (optional)',optional:true,options:pool.map(c=>({label:CARD_BY_ID[c.id].name,value:c.uid}))}, p.idx);
    if(!pick){return;} cu=pool.find(c=>c.uid===pick);
  }
  if(cu&&await trashCardEverywhere(p,cu)) log(`${p.name} trashes ${CARD_BY_ID[cu.id].name}.`);
}

async function testOfHumanity(p){
  const n=state.players.length;
  const order=[];
  for(let i=1;i<n;i++) order.push(state.players[(p.idx+i)%n]);
  for(const q of order){
    const canDiscard=q.hand.length>0, canLose=(q.troopsInConflict||0)>0;
    if(!canDiscard&&!canLose)continue;
    let choice;
    if(q.isAI){ choice=canDiscard?'discard':'lose'; }
    else if(!canDiscard||!canLose){ choice=canDiscard?'discard':'lose'; }
    else choice=await win.UI.choose({title:`Test of Humanity: ${q.name}, discard a card or lose a deployed troop?`,options:[{label:'Discard a card',value:'discard'},{label:'Lose a troop',value:'lose'}]}, q.idx);
    if(choice==='discard'){ await discardFromHand(q,1,{}); }
    else if((q.troopsInConflict||0)>0){ q.troopsInConflict--; q.supplyTroops++; adjustStrength(q); log(`${q.name} loses a troop in the Conflict.`); }
  }
}

async function voiceEffect(p){
  // Must have an available Control marker: markers on controlled spaces count against the 3.
  const controlled=Object.values(state.control||{}).filter(x=>x===p.idx).length;
  const activeVoice=Object.values(state.spaces).filter(s=>s.voiceBlock===p.idx).length;
  if(controlled+activeVoice>=3){ log(`${p.name} has no available Control marker for The Voice.`); return; }
  const opts=D.SPACES.filter(s=>state.spaces[s.id].voiceBlock===null||state.spaces[s.id].voiceBlock===undefined);
  if(!opts.length)return;
  let sid;
  if(p.isAI){ sid=opts.filter(s=>!state.spaces[s.id].agents.length)[0]?.id||opts[0].id; }
  else sid=await win.UI.choose({title:'The Voice: choose a space to bar',options:opts.map(s=>({label:s.name,value:s.id}))}, p.idx);
  if(sid){ state.spaces[sid].voiceBlock=p.idx; log(`${p.name} uses The Voice to bar ${SPACE_BY_ID[sid].name}.`); }
}

function adjustStrength(p){
  const units=(p.troopsInConflict||0)+(p.sandwormsInConflict||0);
  if(units<=0){ p.combatSwords=0; }
  p.strength = units>0 ? (p.troopsInConflict||0)*2 + (p.sandwormsInConflict||0)*3 + (p.combatSwords||0) + (p.combatBonus||0) : 0;
}

/* ---------- influence ---------- */
async function reachTwoTrigger(p,f){
  if(!p.leader)return;
  if(p.leader.id==='princess-irulan' && f==='emperor'){
    await drawIntrigue(p,1);
    log(`${p.name}'s Imperial Birthright: reaches 2 Emperor Influence and draws 1 Intrigue.`,'hl');
  }
  if(p.leader.id==='lady-margot-fenring' && f==='bg'){
    await addSpice(p,2,{});
    log(`${p.name}'s Loyalty: reaches 2 B.G. Influence and gains 2 spice.`,'hl');
  }
}
async function gainInfluence(p,f,n){
  if(f==='?'){ let ff; if(p.isAI)ff=aiPickFaction(p); else ff=await win.UI.chooseFaction('Gain Influence with which Faction?',FACTIONS, p.idx); if(ff) return gainInfluence(p,ff,n); return; }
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
    if(old<2&&nw>=2){
      p.crossed2[f]=true; p.vp+=1;
      log(`${p.name} reaches 2 ${D.FACTIONS[f].name} influence (+1 VP).`);
      await reachTwoTrigger(p,f);
    }
    if(old<4&&nw>=4){
      p.above4[f]=true;
      const bonus=D.FACTIONS[f].bonus;
      if((!hookActive('autoAlliance') || G.hooks.autoAlliance()) && bonus){
        await applyEffect(p,Object.assign({},bonus,{kind:bonus.kind||bonus.k}),{source:'influence'});
      }
      log(`${p.name} reaches 4 ${D.FACTIONS[f].name} influence and earns its bonus.`);
    }
    // alliance (influence 4 grants the token; overlays may replace this)
    if(nw>=4 && (!hookActive('autoAlliance') || G.hooks.autoAlliance())){
      const holder=state.players.find(q=>q.alliance[f]===q.idx);
      if(!holder){ p.alliance[f]=p.idx; p.vp+=1; log(`${p.name} takes the ${D.FACTIONS[f].name} Alliance (+1 VP).`,'hl'); }
      else if(holder.idx!==p.idx && nw>holder.influence[f]){ holder.alliance[f]=undefined; holder.vp-=1; p.alliance[f]=p.idx; p.vp+=1; log(`${p.name} takes the ${D.FACTIONS[f].name} Alliance from ${holder.name} (+1 VP).`,'hl'); }
    }
  } else if(n<0){
    if(old>=2&&nw<2&&p.crossed2[f]){ p.crossed2[f]=false; p.vp-=1; log(`${p.name} drops below 2 ${D.FACTIONS[f].name} influence (-1 VP).`); }
  }
  render();
}
function countSMF(p){ return p.deck.concat(p.discard).filter(c=>c.id==='monopoly'||c.id==='the-spice-must-flow').length; }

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
  if(!def)return;
  if(def.special==='binduSuspension'){
    if(state.phase!=='playerTurns' || p.done || state.current!==p.idx || (p.turnActions||0)>0){
      win.UI.toast('Bindu Suspension must be played at the start of your turn before doing anything else.'); return;
    }
  }
  const canPlot = def.type==='plot' || (def.plot&&def.plot.length);
  const canCombat = def.type==='combat'||def.type==='combo'||(def.combat&&def.combat.length);
  const allowed = (canPlot && state.phase==='playerTurns' && !p.done) || (canCombat && state.phase==='combat');
  if(!allowed){ win.UI.toast('That Intrigue cannot be played now.'); return; }
  p.intrigue.splice(i,1);
  if(def.special!=='binduSuspension') p.turnActions=(p.turnActions||0)+1;
  log(`${p.name} plays Intrigue: ${def.name}.`,'intr');
  await resolveIntrigue(p,def,{combat:state.phase==='combat'});
  render();
  if(def.special==='binduSuspension' && p.done) advancePlayer();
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
      if(p.solari<2){win.UI.toast('Need 2 Solari.');break;}
      if((p.isAI ? true : await win.UI.confirm('Pay 2 Solari for 1 Influence with any Faction?', p.idx))){ p.solari-=2; await gainInfluence(p,'?',1);} break;
    }
    case 'refocus': p.deck=shuffle(p.deck.concat(p.discard)); p.discard=[]; drawCards(p,1); break;
    case 'alliedArmada': {
      if(!hasAlliance(p)){win.UI.toast('Requires a Faction Alliance.');break;}
      if(p.spice<2){win.UI.toast('Need 2 spice.');break;}
      if((p.isAI ? true : await win.UI.confirm('Spend 2 spice for +7 strength?', p.idx))){p.spice-=2;p.combatSwords+=7;adjustStrength(p);log('+7 strength.');}
      break;
    }
    case 'demandRespect': {
      if(!ctx||!ctx.win) break;
      if(p.isAI){
        if(p.spice>=2){ p.spice-=2; await gainInfluence(p,'?',2); }
        else await gainInfluence(p,'?',1);
      } else {
        const opts=[{label:'Gain 1 Influence with any Faction',value:'one'}];
        if(p.spice>=2) opts.push({label:'Pay 2 spice to gain 2 Influence with one Faction',value:'two'});
        const choice=await win.UI.choose({title:'Demand Respect',options:opts},p.idx);
        if(choice==='two'&&p.spice>=2){ p.spice-=2; await gainInfluence(p,'?',2); }
        else await gainInfluence(p,'?',1);
      }
      break;
    }
    case 'poisonSnooper': {
      if(!p.deck.length){win.UI.toast('Deck empty.');break;}
      const card=p.deck[p.deck.length-1];
      const take=(p.isAI ? true : await win.UI.confirm('Top card: '+CARD_BY_ID[card.id].name+'. Draw it? (Cancel = trash it)', p.idx));
      p.deck.pop();
      if(take){
        if(p.inReveal){
          const d=CARD_BY_ID[card.id];
          p.played.push(card);
          log(`Poison Snooper draws and immediately reveals ${d.name}.`);
          await applyEffects(p,d.reveal||[],{source:'reveal',card,recruited:0});
        } else {
          p.hand.push(card); log('Drew '+CARD_BY_ID[card.id].name+'.');
        }
      }
      else {
        const def=CARD_BY_ID[card.id];
        if(card.id==='assassination-mission'){ p.solari+=4; log(`${p.name} gains 4 Solari from trashing Assassination Mission.`); }
        if(def&&def.trashFx&&def.trashFx.length) await applyEffects(p,def.trashFx,{source:'trash',card});
        log('Trashed '+CARD_BY_ID[card.id].name+'.');
      }
      break;
    }
    case 'dispatchEnvoy': p.anyIconThisTurn=true; log('Your card this turn has all Faction icons.'); break;
    case 'infiltrate': p.ignoreBlocking=true; break;
    case 'masterTactician': {
      const c=(p.isAI ? 's' : await win.UI.choose({title:'Master Tactician',options:[{label:'+3 strength',value:'s'},{label:'Retreat up to 3 troops',value:'r'}]}, p.idx));
      if(c==='s'){p.combatSwords+=3;adjustStrength(p);} else {const max=Math.min(3,p.troopsInConflict||0); if(max>0){const k=await win.UI.chooseNumber('Retreat up to '+max+' troops',0,max,max,p.idx)||0; if(k>0){p.troopsInConflict-=k;p.garrison+=k;adjustStrength(p);log('Retreated '+k+' troops.');}}}
      break;
    }
    case 'plansWithinPlans': break; // handled at endgame
    case 'privateArmy': {
      if(p.spice<2){win.UI.toast('Need 2 spice.');break;}
      if((p.isAI ? true : await win.UI.confirm('Spend 2 spice for +5 strength?', p.idx))){p.spice-=2;p.combatSwords+=5;adjustStrength(p);}
      break;
    }
    case 'doubleCross': {
      if(p.solari<1){win.UI.toast('Need 1 Solari.');break;}
      if((p.supplyTroops||0)<1){win.UI.toast('Need a troop in supply to deploy.');break;}
      const cands=state.players.filter(x=>x.idx!==p.idx&&x.troopsInConflict>0);
      if(!cands.length){win.UI.toast('No opponent has a troop in the Conflict.');break;}
      let q;
      if(p.isAI) q=cands[0].idx;
      else q=await win.UI.choose({title:'Choose an opponent',options:cands.map(x=>({label:x.name,value:x.idx}))}, p.idx);
      if(q!==null&&q!==undefined){ const opp=state.players[q]; p.solari-=1; if(opp.troopsInConflict>0){opp.troopsInConflict--;opp.supplyTroops++;adjustStrength(opp);} p.troopsInConflict++; p.supplyTroops--; adjustStrength(p); log(`${p.name} turns ${opp.name}'s troop and deploys one.`); }
      break;
    }
    case 'councilor': if(p.council){await addSpice(p,2,{});} else win.UI.toast('You need a High Council seat.'); break;
    case 'cornerMarket': break;
    case 'charisma': p.revealPersuasion=(p.revealPersuasion||0)+2; log('+2 Persuasion during your Reveal turn.'); break;
    case 'calculatedHire': {
      if(!state.mentatOnBoard){win.UI.toast('The Mentat is not on the board.');break;}
      if(p.spice<1){win.UI.toast('Need 1 spice.');break;}
      if((p.isAI ? true : await win.UI.confirm('Spend 1 spice to take the Mentat?', p.idx))){p.spice-=1;state.mentatOnBoard=false;p.hasMentat=true;p.agentsAvail++;log(`${p.name} takes the Mentat.`);} break;
    }
    case 'choamShares': {
      if(p.solari<7){win.UI.toast('Need 7 Solari.');break;}
      if((p.isAI ? true : await win.UI.confirm('Spend 7 Solari for 1 Victory Point?', p.idx))){p.solari-=7;p.vp+=1;log(`${p.name} gains 1 VP.`);} break;
    }
    case 'bypassProtocol': await bypassProtocol(p); break;
    case 'recruitmentMission': p.revealPersuasion=(p.revealPersuasion||0)+1; p.acquiredTop=true; log('+1 Persuasion during your Reveal turn; acquired cards may be put on top of your deck.'); break;
    case 'reinforcements': {
      if(p.solari<3){win.UI.toast('Need 3 Solari.');break;}
      if((p.isAI ? true : await win.UI.confirm('Spend 3 Solari for 3 troops?', p.idx))){
        p.solari-=3;
        const before=p.garrison;
        await applyEffect(p,{kind:'troops',n:3},{source:'plot'});
        const gained=p.garrison-before;
        if(p.inReveal&&gained>0) await deployGarrison(p,Math.min(gained,p.garrison),'Deploy up to '+Math.min(gained,p.garrison)+' of these troops');
      }
      break;
    }
    case 'binduSuspension': {
      drawCards(p,1);
      p.done=true;
      log(`${p.name} plays Bindu Suspension: draws a card and immediately ends their turn.`);
      break;
    }
    case 'rapidMobilization': await deployGarrison(p,p.garrison,'Deploy any number of garrisoned troops'); break;
    case 'stagedIncident': {
      if(p.troopsInConflict<3){win.UI.toast('Need 3 troops in the Conflict.');break;}
      if((p.isAI ? true : await win.UI.confirm('Lose 3 troops in the Conflict for 1 VP?', p.idx))){p.troopsInConflict-=3;p.supplyTroops+=3;adjustStrength(p);p.vp+=1;log(`${p.name} gains 1 VP.`);}
      break;
    }
    case 'sleeper': { if(p.spice<4){win.UI.toast('Need 4 spice.');break;} if((p.isAI ? true : await win.UI.confirm('Spend 4 spice for 1 VP?', p.idx))){p.spice-=4;p.vp+=1;} break; }
    case 'tiebreaker': {
      if(state.phase==='combat'){p.combatSwords+=2;adjustStrength(p);log('+2 strength.');}
      else p.spice+=10;
      break;
    }
    case 'toTheVictor': if(ctx&&ctx.win){ await addSpice(p,3,{}); log(`${p.name} gains 3 spice from To The Victor…`,'intr'); } break;
    case 'waterOfLife': {
      if(p.water<1||p.spice<1){win.UI.toast('Need 1 water and 1 spice.');break;}
      if((p.isAI ? true : await win.UI.confirm('Spend 1 water and 1 spice to draw 3 cards?', p.idx))){p.water-=1;p.spice-=1;drawCards(p,3);} break;
    }
    case 'urgentMission': await urgentMission(p); break;
  }
}
async function urgentMission(p){
  await recallAgent(p,false);
}
async function bypassProtocol(p){
  const choose=[];
  // option A: acquire a card costing up to 3 into discard
  let optA=null;
  if(p.isAI){
    if(!state.imperiumRow.some(c=>(CARD_BY_ID[c.id].cost||0)<=3)) optA='b';
    else optA='a';
  } else {
    optA=await win.UI.choose({title:'Bypass Protocol',options:[{label:'Acquire a card costing 3 Persuasion or less',value:'a'},{label:'Spend 2 spice: acquire a card costing 5 or less to the top',value:'b'},{label:'Cancel',value:null}]}, p.idx);
  }
  if(optA==='a'){ await acquireFlow(p,3,false,'Acquire a card (cost 3 or less)'); }
  else if(optA==='b'&&p.spice>=2){ p.spice-=2; await acquireFlow(p,5,true,'Acquire a card (cost 5 or less) to the top'); }
}

function hasAlliance(p){ return FACTIONS.some(f=>p.alliance[f]===p.idx); }
function aiOrChooseOpponent(p){ const q=state.players.filter(x=>x.idx!==p.idx&&x.troopsInConflict>0); return q.length?q[0].idx:null; }
async function pickOpponent(p, requireConflict){
  const list=state.players.filter(q=>q.idx!==p.idx&&(!requireConflict||q.troopsInConflict>0));
  if(!list.length) return null;
  if(p.isAI) return list[0];
  const idx=await win.UI.choose({title:'Choose an opponent',options:list.map(q=>({label:q.name,value:q.idx}))}, p.idx);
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
  p.revealedThisTurn=revealed.slice();
  p.swordGivers=[];
  p.turnActions=(p.turnActions||0)+1;
  // council bonus
  if(p.council) p.persuasion+=2;
  // Board spaces with a reveal bonus (e.g. Hall of Oratory, Assembly Hall)
  for(const s of D.SPACES){ if(s.revealBonus && state.spaces[s.id].agents.includes(p.idx)) await applyEffects(p,s.revealBonus,{source:'reveal',spaceId:s.id}); }
  // resolve reveal effects (Leadership last so it can see which other cards actually provided swords)
  const revealOrder=revealed.slice().sort((a,b)=>((CARD_BY_ID[a.id]&&CARD_BY_ID[a.id].id==='leadership')?1:0)-((CARD_BY_ID[b.id]&&CARD_BY_ID[b.id].id==='leadership')?1:0));
  for(const c of revealOrder){
    const def=CARD_BY_ID[c.id];
    if(!def)continue;
    if(variant()==='uprising' && def.id==='guild-spy'){
      p.guildSpyActive=true;
      if(p.turnSmf && !p.guildSpyTriggered) await triggerGuildSpy(p);
    }
    await applyEffects(p,def.reveal||[],{source:'reveal',card:c,recruited:0});
    if(variant()==='uprising'){
      // Gurney Halleck checks strength as it may change while resolving reveal effects.
      if(p.leader&&p.leader.id==='gurney-halleck'&&!p.gurneyTriggeredThisTurn){
        adjustStrength(p);
        const need=state.players.length>=6?10:6;
        if((p.strength||0)>=need){ p.gurneyTriggeredThisTurn=true; p.persuasion+=1; log(`${p.name}'s Always Smiling: 6+ strength grants 1 Persuasion.`); }
      }
    }
  }
  if(variant()==='uprising' && p.leader){
    if(p.leader.id==='muaddib' && (p.sandwormsInConflict||0)>0){
      await drawIntrigue(p,1);
      log(`${p.name}'s Unpredictable Foe: sandworm in the Conflict draws 1 Intrigue.`);
    }
    if(p.leader.id==='gurney-halleck' && !p.gurneyTriggeredThisTurn){
      adjustStrength(p);
      const need=state.players.length>=6?10:6;
      if((p.strength||0)>=need){ p.gurneyTriggeredThisTurn=true; p.persuasion+=1; log(`${p.name}'s Always Smiling: 6+ strength grants 1 Persuasion.`); }
    }
    if(p.leader.id==='feyd-rautha-harkonnen' && !p.feydRevealUsedThisTurn && ownedPosts(p).length>0){
      const canUse=(p.troopsInConflict||0)+(p.sandwormsInConflict||0)>0;
      let yes=p.isAI?canUse:false;
      if(!p.isAI && canUse) yes=await win.UI.confirm('Devious Strength: recall 1 Spy to gain 2 strength?',p.idx);
      if(yes){
        p.feydRevealUsedThisTurn=true;
        const recalled=await recallSpy(p,1,'Devious Strength');
        if(recalled){ p.combatSwords+=2; adjustStrength(p); log(`${p.name}'s Devious Strength: +2 strength.`,'hl'); }
      }
    }
    if(p.leader.id==='lady-amber-metulli' && !p.amberRevealUsedThisTurn && (p.troopsInConflict||0)>0){
      let yes=p.isAI?false:false;
      if(!p.isAI) yes=await win.UI.confirm('Desert Scouts: retreat 1 of your troops from the Conflict?',p.idx);
      if(yes){
        p.amberRevealUsedThisTurn=true;
        p.troopsInConflict-=1; p.garrison+=1; adjustStrength(p); log(`${p.name} retreats 1 troop (Desert Scouts).`);
      }
    }
  }
  // A player may still play Plot Intrigue cards during their own Reveal turn (before Clean Up).
  if(!p.isAI){
    let guard=0;
    while(guard++<20){
      const plots=(p.intrigue||[]).map(id=>INTRIGUE_BY_ID[id]).filter(d=>d&&(d.type==='plot'||(d.plot&&d.plot.length))&&d.special!=='binduSuspension');
      if(!plots.length)break;
      const pick=await win.UI.choose({title:'Play a Plot Intrigue during your Reveal turn, or continue',options:[...plots.map(d=>({label:d.name,value:d.id})),{label:'Continue to Acquire',value:null}]},p.idx);
      if(!pick) break;
      if(!p.intrigue.includes(pick))break;
      p.intrigue.splice(p.intrigue.indexOf(pick),1);
      const def=INTRIGUE_BY_ID[pick];
      log(`${p.name} plays Intrigue: ${def.name}.`,'intr');
      await resolveIntrigue(p,def,{combat:false,reveal:true});
      render();
    }
  }
  p.water+=p.revealWater; p.revealWater=0;
  p.persuasion+=(p.revealPersuasion||0); p.revealPersuasion=0;
  adjustStrength(p);
  render();
  // acquisition
  await acquirePhase(p);
  // set strength
  adjustStrength(p);
  log(`${p.name}: strength ${p.strength}.`);
  render();
  // clean up
  if(hookActive('didReveal')) G.hooks.didReveal(p, revealed);
  p.discard.push(...p.played);
  p.played=[];
  p.revealedThisTurn=[]; p.swordGivers=[];
  p.done=true; p.persuasion=0; p.inReveal=false; p.acquiredTop=false; p.ignoreBlocking=false; p.anyIconThisTurn=false;
  if(p.manipCard) p.manipCard=null;
  p.guildSpyActive=false; p.guildSpyTriggered=false; p.callToArms=false;
  render();
  afterAction();
}

async function acquirePhase(p){
  while(true){
    if(p.isAI){ await aiAcquire(p); break; }
    const choice=await win.UI.acquireChoice(p, p.idx);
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
  while(guard++<24){
    const candidates=[];
    state.imperiumRow.forEach((c,i)=>{ const def=CARD_BY_ID[c.id]; if(!def)return; const cost=costOf(p,def); if(cost<=p.persuasion) candidates.push({kind:'row',idx:i,def,cost,score:(def.cost||0)}); });
    for(const [which,left] of Object.entries(state.reserve||{})){
      if(!(left>0)) continue;
      const idMap={liaison:'liaison',monopoly:'monopoly',foldspace:'foldspace-card'};
      const def=CARD_BY_ID[idMap[which]||which]; if(!def)continue;
      const cost=costOf(p,def); if(cost<=p.persuasion) candidates.push({kind:'res',which,def,cost,score:(def.cost||0)});
    }
    if(p.manipCard){
      const md=CARD_BY_ID[p.manipCard];
      if(md){ const mc=costOf(p,md); if(mc<=p.persuasion) candidates.push({kind:'manip',def:md,cost:mc,score:(md.cost||0)}); }
    }
    if(!candidates.length) break;
    candidates.sort((a,b)=>b.score-a.score);
    const pick=candidates[0];
    if(pick.kind==='row') await acquireRow(p,pick.idx,false);
    else if(pick.kind==='manip') await acquireRow(p,-1,true);
    else await acquireReserve(p,pick.which);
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
    if(!p.manipCard){win.UI.toast('No set-aside card.');return;}
    const def=CARD_BY_ID[p.manipCard];
    if(!def){win.UI.toast('Unknown set-aside card.');return;}
    if(p.persuasion<costOf(p,def)){win.UI.toast('Not enough persuasion.');return;}
    p.persuasion-=costOf(p,def); await acquireCard(p,def,false); p.manipCard=null; return;
  }
  const card=state.imperiumRow[idx]; if(!card)return;
  const def=CARD_BY_ID[card.id]; const cost=costOf(p,def);
  if(cost>p.persuasion){win.UI.toast('Not enough persuasion.');return;}
  p.persuasion-=cost;
  state.imperiumRow.splice(idx,1);
  await acquireCard(p,def,false);
  refillRow();
}
function refillRow(){
  while(state.imperiumRow.length<5&&state.imperiumDeck.length) state.imperiumRow.push(state.imperiumDeck.pop());
}
async function acquireCard(p,def,top,dest){
  if(!def)return;
  const instc=inst(def.id);
  let putTop=!!top;
  if(!putTop && p.acquiredTop && p.inReveal){
    if(p.isAI) putTop=true;
    else putTop=await win.UI.confirm(`Recruitment Mission: put ${def.name} on top of your deck instead of into your discard pile?`,p.idx);
  }
  if(dest==='hand'){ p.hand.push(instc); log(`${p.name} acquires ${def.name} to hand.`); }
  else if(putTop){ p.deck.push(instc); log(`${p.name} acquires ${def.name} (to top of deck).`); }
  else { p.discard.push(instc); log(`${p.name} acquires ${def.name}.`); }
  if(variant()==='uprising' && p.callToArms && p.inReveal){
    const kk=Math.min(1,Math.max(0,p.supplyTroops));
    if(kk>0){ p.garrison+=kk; p.supplyTroops-=kk; p.troopsRecruitedThisTurn=(p.troopsRecruitedThisTurn||0)+kk; log(`${p.name} recruits 1 troop from Call to Arms.`); }
  }
  if(variant()==='uprising' && p.guildSpyActive && !p.guildSpyTriggered && (def.id==='the-spice-must-flow'||def.id==='monopoly')){
    await triggerGuildSpy(p);
  }
  await applyEffects(p,def.acquire||[],{source:'acquire', card:instc, acquiredDef:def});
  if(variant()==='uprising' && (def.id==='the-spice-must-flow'||def.id==='monopoly')){
    p.turnSmf=true;
    await checkContracts(p,{acquiredSmf:true,actionId:state.actionCounter||0},'acquire');
  }
  render();
}
async function triggerGuildSpy(p){
  if(p.guildSpyTriggered) return;
  p.guildSpyTriggered=true;
  const fs=spiedFactions(p);
  if(!fs.length){ log(`${p.name} has no Faction spied on for Guild Spy.`); return; }
  log(`${p.name}'s Guild Spy triggers: gains 1 Influence with each Faction spied on.`,'hl');
  for(const f of fs) await gainInfluence(p,f,1);
}
G.acquireReserve=async function(p,which){ await acquireReserve(p,which); };
async function acquireReserve(p,which){
  const idMap={ liaison:'liaison', monopoly:'monopoly', foldspace:'foldspace-card' };
  const id=idMap[which]||which;
  const def=CARD_BY_ID[id];
  if(!def){ win.UI.toast('Unknown reserve card.'); return; }
  if(state.reserve[which]!==undefined && state.reserve[which]<=0){ win.UI.toast('None of those remain.'); return; }
  const cost=costOf(p,def);
  if(cost>p.persuasion){ win.UI.toast('Not enough persuasion.'); return; }
  p.persuasion-=cost;
  if(state.reserve[which]!==undefined) state.reserve[which]--;
  await acquireCard(p,def,false);
}
async function acquireFlow(p,maxCost,top,title){
  const options=state.imperiumRow.map((c,i)=>({label:`${CARD_BY_ID[c.id].name} (${CARD_BY_ID[c.id].cost})`,value:i})).filter(x=>(CARD_BY_ID[state.imperiumRow[x.value].id].cost||0)<=maxCost);
  if((state.reserve.liaison||0)>0 && CARD_BY_ID.liaison && (CARD_BY_ID.liaison.cost||0)<=maxCost){
    options.push({label:`${CARD_BY_ID.liaison.name} (${CARD_BY_ID.liaison.cost}, Reserve)`,value:'res:liaison'});
  }
  if(!options.length){win.UI.toast('No card available.');return;}
  let val;
  if(p.isAI) val=options[0].value;
  else { val=await win.UI.choose({title,options:[...options,{label:'Cancel',value:null}]}, p.idx); if(val!==null&&val!==undefined&&typeof val==='object')val=val.value; }
  if(val===null||val===undefined)return;
  if(val==='res:liaison'){
    state.reserve.liaison=(state.reserve.liaison||1)-1;
    await acquireCard(p,CARD_BY_ID.liaison,top);
    return;
  }
  const card=state.imperiumRow[val]; if(!card)return;
  const def=CARD_BY_ID[card.id];
  state.imperiumRow.splice(val,1); await acquireCard(p,def,top); refillRow();
}

/* ---------- signet ---------- */
async function signet(p){
  const L=p.leader;
  if(!L) return;
  log(`${p.name} uses the Signet Ring (${L.id}).`);
  if(variant()==='uprising'){
    switch(L.id){
      case 'muaddib':
        drawCards(p,1); log('Lead the Way: draw 1 card.'); return;
      case 'gurney-halleck':
        await applyEffect(p,{kind:'troops',n:1},{source:'signet'}); log('Warmaster: recruit 1 troop.'); return;
      case 'lady-jessica': {
        if(p.spice<1){ win.UI.toast('Need 1 spice.'); break; }
        let yes=p.isAI?true:await win.UI.confirm('Spice Agony: pay 1 spice to draw 1 Intrigue and place 1 supply troop as a memory on the Bene Gesserit area?',p.idx);
        if(!yes)break;
        p.spice-=1;
        await drawIntrigue(p,1);
        if(p.supplyTroops>0){ p.supplyTroops-=1; p.memories=(p.memories||0)+1; log(`${p.name} places 1 troop as a memory on the Bene Gesserit area.`); }
        break;
      }
      case 'reverend-mother-jessica': {
        if(p.spice<1){ win.UI.toast('Need 1 spice.'); break; }
        let yes=p.isAI?true:await win.UI.confirm('Spice Agony: pay 1 spice to gain 1 water?',p.idx);
        if(!yes)break;
        p.spice-=1; p.water+=1; log('Spice Agony: gain 1 water.'); return;
      }
      case 'shaddam-corrino-iv': {
        p.noDeployThisTurn=true; p.turnDeployLocked=true;
        const opts=[{label:'Gain 1 Solari and recruit 1 troop',value:'a'}];
        if(p.solari>=3) opts.push({label:'Pay 3 Solari to gain 1 Influence',value:'b'});
        let pick;
        if(p.isAI) pick=(p.solari>=6? 'b':'a');
        else pick=await win.UI.choose({title:'Emperor of the Known Universe (no units may be deployed to the Conflict this turn)',options:opts},p.idx);
        if(pick==='b' && p.solari>=3){ p.solari-=3; await gainInfluence(p,'?',1); }
        else { p.solari+=1; await applyEffect(p,{kind:'troops',n:1},{source:'signet'}); }
        log(`${p.name}'s Emperor of the Known Universe prevents any units from being deployed to the Conflict this turn.`,'hl');
        return;
      }
      case 'princess-irulan': {
        const canAcquire=state.imperiumRow.some(c=>(CARD_BY_ID[c.id]?.cost||0)<=1);
        const canTrash=p.hand.length>0;
        const opts=[];
        if(canAcquire) opts.push({label:'Acquire a card costing 1 Persuasion or less to your hand',value:'acq'});
        if(canTrash) opts.push({label:'Trash a card from your hand',value:'trash'});
        if(!opts.length)break;
        let pick;
        if(p.isAI) pick=canAcquire?'acq':'trash';
        else pick=await win.UI.choose({title:"Chronicler's Insight",options:opts},p.idx);
        if(pick==='acq'){
          const def=await acquireFree(p,1,{toHand:true,mandatory:true});
          if(def&&(def.cost||0)>=1){ await addSpice(p,2,{}); log(`Chronicler's Insight: gained 2 spice (cost ${def.cost} card).`); }
        } else if(pick==='trash'){
          let cu=null;
          if(p.isAI){ cu=[...p.hand].sort((a,b)=>(CARD_BY_ID[a.id]?.cost||0)-(CARD_BY_ID[b.id]?.cost||0))[0]; }
          else {
            const uidPick=await win.UI.choose({title:'Trash which card from your hand?',options:p.hand.map(c=>({label:CARD_BY_ID[c.id].name,value:c.uid}))},p.idx);
            cu=p.hand.find(c=>c.uid===uidPick)||null;
          }
          if(cu){ const def=CARD_BY_ID[cu.id]; await trashCardEverywhere(p,cu); if(def&&(def.cost||0)>=1){ await addSpice(p,2,{}); log(`Chronicler's Insight: gained 2 spice (cost ${def.cost} card).`); } }
        }
        break;
      }
      case 'lady-margot-fenring':
        await placeSpy(p,1,'city',{}); return;
      case 'feyd-rautha-harkonnen': {
        const TRACK=4;
        if((p.feydPos||0)>=TRACK){ log('Feyd is already at the rightmost Training space; no reward.'); break; }
        p.feydPos=(p.feydPos||0)+1;
        const pos=p.feydPos;
        log(`Feyd advances to Training space ${pos}.`);
        if(pos===1){
          // Spend 1 Solari -> trash a card
          if(p.solari>=1 && (p.hand.length+p.discard.length+p.played.length)>0){
            let doIt=p.isAI?true:await win.UI.confirm('Training reward: pay 1 Solari to trash a card?',p.idx);
            if(doIt){ p.solari-=1; await trashFromHandOrPlay(p,1,{}); }
          }
        } else if(pos===2){
          // Trash a card
          await trashFromHandOrPlay(p,1,{});
        } else if(pos===3){
          // Place a Spy OR gain 2 spice
          let pick;
          if(p.isAI){
            const hasPost=(D.POSTS||[]).some(post=>!postOwners(post.id).length);
            pick=hasPost && (p.spies||0)>0 ? 'spy':'spice';
          } else {
            pick=await win.UI.choose({title:'Training reward: choose one',options:[{label:'Place a Spy',value:'spy'},{label:'Gain 2 spice',value:'spice'}]},p.idx);
          }
          if(pick==='spy') await placeSpy(p,1,'',{});
          else if(pick==='spice'){ await addSpice(p,2,{}); log(`${p.name} gains 2 spice.`); }
        } else if(pos>=4){
          // Recruit 1 troop and place a Spy
          await applyEffect(p,{kind:'troops',n:1},{source:'signet'});
          await placeSpy(p,1,'',{});
        }
        return;
      }
      case 'lady-amber-metulli': {
        p.solari+=1;
        if(hasAlliance(p)) await addSpice(p,1,{});
        log(`${p.name} gains 1 Solari${hasAlliance(p)?' and 1 spice':''}.`);
        return;
      }
      case 'staban-tuek': {
        const post=await placeSpy(p,1,'',{});
        if(!post)break;
        const isLandsraad=post.spaces.some(sid=>{const sp=SPACE_BY_ID[sid];return sp&&(sp.area==='landsraad'||sp.icon==='landsraad');});
        const isFaction=post.spaces.some(sid=>{const sp=SPACE_BY_ID[sid];return sp&&!!sp.faction;});
        if(isLandsraad && p.spice>=1){
          let yes=p.isAI?true:await win.UI.confirm('Spy on a Landsraad post: pay 1 spice to gain 3 Solari?',p.idx);
          if(yes){ p.spice-=1; p.solari+=3; log(`${p.name} pays 1 spice for 3 Solari.`); }
        } else if(isFaction && p.solari>=2){
          let yes=p.isAI?true:await win.UI.confirm('Spy on a Faction post: pay 2 Solari to draw an Intrigue card?',p.idx);
          if(yes){ p.solari-=2; await drawIntrigue(p,1); log(`${p.name} pays 2 Solari for an Intrigue card.`); }
        }
        return;
      }
    }
  }
  switch(L.id){
    case 'baron': if(p.solari>=1){p.solari-=1;await drawIntrigue(p,1);log('Gained an Intrigue card.');} break;
    case 'paul': drawCards(p,1); break;
    case 'ariana': p.water+=1; break;
    case 'memnon': p.spice+=1; break;
    case 'ilban': p.solari+=1; break;
    case 'helena': {
      const opts=state.imperiumRow.map((c,i)=>({label:CARD_BY_ID[c.id].name,value:i}));
      if(!opts.length)break;
      let i; if(p.isAI)i=0; else i=await win.UI.choose({title:'Manipulate: remove which card?',options:opts}, p.idx);
      const card=state.imperiumRow.splice(i,1)[0]; if(card){p.manipCard=card.id; refillRow();
      log(`${p.name} sets aside ${CARD_BY_ID[card.id].name}.`);}
      break;
    }
    case 'rabban': { const n=hasAlliance(p)?2:1; await applyEffect(p,{kind:'troops',n},{source:'signet'}); log('Gained '+n+' troop(s).');break; }
    case 'leto': {
      if(p.spice<1){win.UI.toast('Need 1 spice.');break;}
      const behind=FACTIONS.filter(f=>state.players.some(q=>q.idx!==p.idx&&q.influence[f]>p.influence[f])&&p.spice>=1);
      if(!behind.length){win.UI.toast('No Faction where an opponent leads.');break;}
      let f; if(p.isAI)f=behind[0]; else f=await win.UI.chooseFaction('Gain Influence where an opponent leads',behind, p.idx);
      p.spice-=1; await gainInfluence(p,f,1); break;
    }
    default: if(L.signetFx && L.signetFx.length) await applyEffects(p,L.signetFx,{source:'signet'}); break;
  }
}

/* ---------- combat ---------- */
async function playWinIntrigues(p){
  // Demand Respect and To The Victor... may be played when you win; order is flexible.
  let guard=0;
  while(guard++<8){
    const ids=(p.intrigue||[]).filter(id=>{const d=INTRIGUE_BY_ID[id];return d&&(d.special==='demandRespect'||d.special==='toTheVictor');});
    if(!ids.length)break;
    let pick;
    if(p.isAI) pick=ids[0];
    else {
      const choice=await win.UI.choose({title:'You won the Conflict: play a winning Intrigue?',options:[...ids.map(id=>({label:INTRIGUE_BY_ID[id].name,value:id})),{label:'Done',value:null}]},p.idx);
      if(!choice)break;
      pick=choice;
    }
    const idx=p.intrigue.indexOf(pick); if(idx<0)break;
    const def=INTRIGUE_BY_ID[pick];
    p.intrigue.splice(idx,1);
    log(`${p.name} plays ${def.name}.`,'intr');
    await resolveIntrigue(p,def,{combat:true,win:true});
    render();
  }
}

async function startCombat(){
  state.phase='combat';
  log('— Combat Phase —','hl');
  if(hookActive('beforeCombat')) await G.hooks.beforeCombat();
  for(const p of state.players){ p.combatPassed=false; adjustStrength(p); }
  const order=[]; for(let i=0;i<state.players.length;i++){order.push(state.players[(state.first+i)%state.players.length]);}
  // Combat Intrigue loop: players may play any number; passing does not prevent playing later.
  let someone=true;
  while(someone){
    someone=false;
    for(const p of order){
      if((p.troopsInConflict||0)+(p.sandwormsInConflict||0)<1){continue;}
      if(p.combatPassed)continue;
      let played=false;
      if(p.isAI){ played=await aiCombat(p); }
      else {
        while(true){
          const cards=(p.intrigue||[]).map(id=>INTRIGUE_BY_ID[id]).filter(d=>d&&((d.type==='combat'||d.type==='combo')||(d.combat&&d.combat.length))&&d.special!=='demandRespect'&&d.special!=='toTheVictor');
          if(!cards.length)break;
          const pick=await win.UI.choose({title:`${p.name}: play a Combat Intrigue, or pass`,options:[...cards.map(d=>({label:d.name,value:d.id})),{label:'Pass',value:null}]}, p.idx);
          if(!pick)break;
          if(!p.intrigue.includes(pick))break;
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
    if(someone){
      for(const p of order){ if((p.troopsInConflict||0)+(p.sandwormsInConflict||0)>0) p.combatPassed=false; }
    }
  }
  // Resolve Combat
  const contestants=state.players
    .filter(p=>(p.troopsInConflict||0)+(p.sandwormsInConflict||0)>0)
    .map(p=>({p,str:p.strength||0}))
    .filter(c=>c.str>0)
    .sort((a,b)=>b.str-a.str);
  log('Combat strengths: '+(contestants.length?contestants.map(c=>`${c.p.name} ${c.str}`).join(', '):'no one'));
  const rewards=state.conflict?state.conflict.rewards:[[],[],[]];
  const isBig=state.players.length>=4;
  const groups=[];
  let i=0;
  while(i<contestants.length){ let j=i; while(j+1<contestants.length&&contestants[j+1].str===contestants[i].str)j++; groups.push({str:contestants[i].str,players:contestants.slice(i,j+1).map(c=>c.p)}); i=j+1; }
  const payouts=[]; // {players, rewardIdx, winner}
  let winner=null;
  if(groups.length){
    const g0=groups[0];
    if(g0.players.length===1){
      payouts.push({players:g0.players,rewardIdx:1,winner:true});
      winner=g0.players[0];
      if(groups.length>=2){
        const g1=groups[1];
        if(g1.players.length===1){
          payouts.push({players:g1.players,rewardIdx:2,winner:false});
          if(isBig && groups.length>=3){
            const g2=groups[2];
            if(g2.players.length===1) payouts.push({players:g2.players,rewardIdx:3,winner:false});
            // tie for third: nothing
          }
        } else {
          // Any number tied for second: each gains the third reward, no further rewards.
          payouts.push({players:g1.players,rewardIdx:3,winner:false});
        }
      }
    } else {
      // Tie for first: tied players each gain second reward; no Conflict card / winner.
      payouts.push({players:g0.players,rewardIdx:2,winner:false});
      if(isBig && g0.players.length===2 && groups.length>=2){
        // Remaining players compete for the third reward.
        payouts.push({players:groups[1].players,rewardIdx:3,winner:false});
      }
    }
  }
  const winners=new Set();
  for(const pay of payouts){
    const rw=rewards[pay.rewardIdx-1]||[];
    for(const p of pay.players){
      await applyRewards(p,rw,{win:pay.winner,rewardIdx:pay.rewardIdx,double:(p.sandwormsInConflict||0)>0});
      if(pay.winner) winners.add(p.idx);
    }
  }
  // "When you win a Conflict" Intrigues (after rewards, so spice from rewards is available)
  for(const p of order){
    if(winners.has(p.idx)) await playWinIntrigues(p);
  }
  // Uprising: sole winner takes the Conflict card and checks battle icons
  if(variant()==='uprising' && state.conflict && winner && winners.has(winner.idx)){
    await awardConflictCard(winner, state.conflict);
  }
  if(hookActive('afterCombat')) await G.hooks.afterCombat(state);
  // Cleanup units: troops return to supply (not garrison), sandworms to bank, markers reset
  for(const p of state.players){
    p.supplyTroops=(p.supplyTroops||0)+(p.troopsInConflict||0);
    p.troopsInConflict=0; p.sandwormsInConflict=0; p.combatSwords=0; p.combatBonus=0; p.strength=0; p.combatPassed=false;
  }
  state.phase='makers';
  render();
  // Makers
  for(const s of D.SPACES.filter(x=>x.maker)){
    const st=state.spaces[s.id];
    if(st.agents.length===0) st.bonusSpice++;
  }
  // Recall / endgame check (after Makers)
  if(state.players.some(p=>p.vp>=((state.rules&&state.rules.vpTarget)||10)) || state.conflictDeck.length===0){ await endgame(); return; }
  state.phase='recall';
  for(const s of Object.values(state.spaces)){ s.agents=[]; }
  // The Voice markers are removed on the blocking player's next turn (handled in beginTurn)
  for(const p of state.players){
    if(p.hasMentat){p.hasMentat=false; state.mentatOnBoard=true;}
    p.agentsAvail=p.agentsTotal; p.hasMentat=false;
  }
  state.first=(state.first+1)%state.players.length;
  state.players.forEach((p,idx)=>p.firstPlayer=(idx===state.first));
  state.current=state.first;
  log('— Recall — Agents return. First player: '+state.players[state.first].name);
  render();
  await nextRound();
}

async function gainAnyInfluenceMult(p,total){
  if(total<=0)return;
  if(p.isAI){
    // Choose a Faction (AI prefers one closest to a threshold)
    let f=aiPickFaction(p);
    await gainInfluence(p,f,total);
    return;
  }
  const first=await win.UI.chooseFaction(`Gain Influence with which Faction? (${total} total)`,FACTIONS,p.idx);
  if(!first)return;
  if(total===1){ await gainInfluence(p,first,1); return; }
  const second=await win.UI.chooseFaction(`Choose your second Influence (same Faction again for +2 ${D.FACTIONS[first].name}, or a different Faction)`,FACTIONS,p.idx);
  if(!second||second===first) await gainInfluence(p,first,total);
  else { await gainInfluence(p,first,1); await gainInfluence(p,second,total-1); }
}
async function applyRewards(p,rewards,ctx){
  ctx=ctx||{};
  const double=!!ctx.double;
  for(const r of (rewards||[])){ await applyReward(p,r,Object.assign({},ctx,{mult:double?2:1,double})); }
  render();
}
async function applyReward(p,r,ctx){
  if(!r) return;
  if(hookActive('applyReward') && await G.hooks.applyReward(p,r,ctx||{})) return;
  const k=r.k||r.kind;
  const mult=(ctx&&ctx.mult)||1;
  const double=!!(ctx&&ctx.double);
  if(k==='pay'){
    const maxTimes=double?2:1;
    for(let t=0;t<maxTimes;t++){
      if(!canPay(p,r.cost)) break;
      let doIt;
      if(p.isAI) doIt=aiWantsPay(p,{cost:r.cost,then:r.then});
      else doIt=await win.UI.confirm(`${t===0?'Pay ':'Pay again '}${costText(r.cost)} to ${summaryEffects(r.then)}?`,p.idx);
      if(!doIt) break;
      await payCosts(p,r.cost,Object.assign({},ctx,{fromReward:true}));
      await applyEffects(p,r.then||[],Object.assign({},ctx,{fromReward:true,mult:1}));
    }
    return;
  }
  if(k==='control'){ if(D.CONTROL[r.arg]){ state.control[r.arg]=p.idx; log(`${p.name} takes control of ${D.CONTROL[r.arg].name}.`); } return; }
  if(k==='mentat'){ p.mentatNextRound=true; return; }
  if(k==='infany'){
    await gainAnyInfluenceMult(p,(r.n||1)*mult);
    return;
  }
  if(k==='infchoose2'){
    const picked=[];
    for(let n=0;n<2;n++){
      const avail=FACTIONS.filter(f=>!picked.includes(f));
      let f;
      if(p.isAI) f=avail.slice().sort((a,b)=>p.influence[b]-p.influence[a])[0];
      else f=await win.UI.chooseFaction(n===0?'Gain Influence with Faction 1 of 2':'Gain Influence with Faction 2 of 2',avail,p.idx);
      if(f){ picked.push(f); await gainInfluence(p,f,(r.n||1)*mult); }
    }
    return;
  }
  if(k==='influence2'){ let f; if(p.isAI)f=aiPickFaction(p); else f=await win.UI.chooseFaction('Gain 2 Influence with which Faction?',FACTIONS, p.idx); if(f) await gainInfluence(p,f,2*mult); return; }
  if(k==='choice'){
    let idx; if(p.isAI)idx=0; else idx=await win.UI.choose({title:'Choose one',options:(r.options||[]).map((o,i)=>({label:summaryEffects(o),value:i}))}, p.idx);
    const opt=(r.options||[])[idx]||[];
    if(double) await applyEffects(p,opt,ctx); // option choice doubled for numeric resources below
    await applyEffects(p,opt,ctx);
    return;
  }
  if(k==='choosetwo'){
    let picks;
    if(p.isAI) picks=[0,1];
    else {
      picks=[];
      const opts=(r.options||[]).map((o,i)=>({label:summaryEffects(o),value:i}));
      for(let q=0;q<2;q++){
        const avail=opts.filter(o=>!picks.includes(o.value));
        picks.push(await win.UI.choose({title:'Choose two rewards ('+(q+1)+'/2)',options:avail}, p.idx));
      }
    }
    for(const idx of picks){
      const opt=(r.options||[])[idx]||[];
      if(double) await applyEffects(p,opt,ctx);
      await applyEffects(p,opt,ctx);
    }
    return;
  }
  if(k==='trash'){
    await trashPrompt(p);
    if(double) await trashPrompt(p);
    return;
  }
  if(k==='contract'||k==='spy'||k==='spyhere'){
    for(let q=0;q<mult;q++) await applyEffect(p,Object.assign({},r,{kind:k,n:r.n||0}),ctx);
    return;
  }
  if(['persuasion','swords','solari','spice','water','troops','troopsin','draw','intrigue','vp','inf','inf2','loseinf','deploy','deployx','retreat','retreatany'].includes(k)){
    const eff=Object.assign({},r,{kind:k,n:(r.n||0)*mult});
    await applyEffect(p,eff,ctx);
    return;
  }
  await applyEffect(p,Object.assign({},r,{kind:k,n:(r.n||0)*mult}),ctx);
}

async function aiCombat(p){
  let played=false;
  for(const id of [...p.intrigue]){
    const def=INTRIGUE_BY_ID[id];
    if(!def)continue;
    const isCombat=(def.type==='combat'||def.type==='combo'||(def.combat&&def.combat.length));
    if(!isCombat)continue;
    if(def.special==='demandRespect'||def.special==='toTheVictor')continue;
    if(def.special==='privateArmy'&&p.spice<2)continue;
    if(def.special==='alliedArmada'&&(!hasAlliance(p)||p.spice<2))continue;
    if(def.special==='stagedIncident'&&(p.troopsInConflict||0)<3)continue;
    // Don't play cards that require unavailable costs/conditions
    let can=true;
    const effs=(def.combat&&def.combat.length)?def.combat:(def.effect||[]);
    const scan=es=>{ for(const e of es||[]){ if(!e)continue; const k=effectKind(e); if(k==='pay'&&!canPay(p,e.cost)){can=false;return;} if(e.then)scan(e.then); if(e.or) for(const b of e.or)scan(b); } };
    scan(effs);
    if(!can)continue;
    p.intrigue.splice(p.intrigue.indexOf(id),1);
    log(`${p.name} plays ${def.name}.`,'intr');
    await resolveIntrigue(p,def,{combat:true});
    played=true;
  }
  return played;
}

function faceUpBattleList(p){
  const out=[];
  if(p.objective&&!p.objectiveFlipped){
    out.push({kind:'objective',ref:p.objective,icon:p.objective.battleIcon,label:p.objective.name});
  }
  (p.wonCards||[]).forEach((c,i)=>{
    if(c.faceUp!==false) out.push({kind:'conflict',idx:i,ref:c,icon:c.battleIcon||c.icon,label:c.name||'Conflict'});
  });
  return out;
}
function flipBattleEntry(p,entry){
  if(!entry)return;
  if(entry.kind==='objective') p.objectiveFlipped=true;
  else if(entry.kind==='conflict'&&p.wonCards&&p.wonCards[entry.idx]) p.wonCards[entry.idx].faceUp=false;
}
async function awardConflictCard(p,card){
  if(!card)return;
  p.wonCards=p.wonCards||[];
  const newCard={id:card.id,name:card.name,battleIcon:card.battleIcon,icon:card.battleIcon,faceUp:true,kind:'conflict'};
  const icon=card.battleIcon;
  let matches=[];
  if(icon && icon!=='wild'){
    if(p.objective&&!p.objectiveFlipped&&p.objective.battleIcon===icon) matches.push({kind:'objective',ref:p.objective,label:p.objective.name});
    (p.wonCards||[]).forEach((c,i)=>{ if(c.faceUp!==false && (c.battleIcon===icon||c.icon===icon)) matches.push({kind:'conflict',idx:i,ref:c,label:c.name||'Conflict'}); });
  }
  p.wonCards.push(newCard);
  if(matches.length){
    let pick=matches[0];
    if(!p.isAI && matches.length>1){
      const ans=await win.UI.choose({title:`Battle icon match: flip which pair for 1 VP?`,options:matches.map((m,i)=>({label:m.label,value:i}))},p.idx);
      if(typeof ans==='number'&&matches[ans]) pick=matches[ans];
    }
    flipBattleEntry(p,pick);
    newCard.faceUp=false;
    p.vp+=1;
    log(`${p.name} matches the ${icon} battle icon and flips the pair (+1 VP).`,'hl');
  }
}
async function matchWildEndgame(p){
  let guard=0;
  while(guard++<12){
    const list=faceUpBattleList(p);
    const wild=list.find(x=>x.icon==='wild');
    if(!wild)break;
    const partner=list.find(x=>x!==wild && x.icon && x.icon!=='wild');
    if(!partner)break;
    flipBattleEntry(p,wild);
    flipBattleEntry(p,partner);
    p.vp+=1;
    log(`${p.name} matches the wild battle icon with ${partner.label} during the Endgame (+1 VP).`,'hl');
  }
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
  const order=[]; for(let i=0;i<state.players.length;i++) order.push(state.players[(state.first+i)%state.players.length]);
  for(const p of order){
    for(const id of [...p.intrigue]){
      const def=INTRIGUE_BY_ID[id];
      if(!def)continue;
      const isEnd=def.type==='endgame'||def.type==='combo'||(def.endgame&&def.endgame.length);
      if(!isEnd)continue;
      // Combo Tiebreaker is only an Endgame card if played for spice; base other combos only endgame if type endgame.
      if(!p.isAI && !(await win.UI.confirm(`Play endgame Intrigue ${def.name}?`, p.idx)))continue;
      const idx=p.intrigue.indexOf(id); if(idx<0)continue;
      p.intrigue.splice(idx,1);
      log(`${p.name} plays ${def.name}.`,'intr');
      await resolveEndgame(p,def);
      render();
    }
  }
  // Uprising: wild battle icons may be matched with any one of the three Battle Icons during Endgame.
  if(variant()==='uprising'){
    for(const p of order) await matchWildEndgame(p);
  }
  const ranked=[...state.players].sort((a,b)=> b.vp-a.vp || b.spice-a.spice || b.solari-a.solari || b.water-a.water || b.garrison-a.garrison);
  state.over=true;
  state.winner=ranked[0];
  log(`GAME OVER — Winner: ${ranked[0].name} with ${ranked[0].vp} VP!`,'hl');
  render();
}
async function resolveEndgame(p,def){
  if(def.endgame&&def.endgame.length){ await applyEffects(p,def.endgame,{endgame:true}); return; }
  switch(def.special){
    case 'plansWithinPlans': {
      const three=FACTIONS.filter(f=>p.influence[f]>=3).length;
      if(three>=4)p.vp+=2; else if(three>=3)p.vp+=1;
      break;
    }
    case 'cornerMarket': {
      const mine=countSMF(p);
      if(mine>=2)p.vp+=1;
      let strictly=mine>0;
      for(const q of state.players){ if(q.idx!==p.idx&&countSMF(q)>=mine)strictly=false; }
      if(mine>0&&strictly)p.vp+=1;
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
G.exportState=()=>{
  if(!state) return null;
  return { state: JSON.parse(JSON.stringify(state)), uidCounter };
};
G.importState=(snapshot, variantName, rules)=>{
  if(!snapshot || !snapshot.state) return false;
  const st=JSON.parse(JSON.stringify(snapshot.state));
  const v=variantName||st.variant||(st.cfg&&st.cfg.variant)||'imperium';
  const r=rules||st.rules||(st.cfg&&st.cfg.rules)||{};
  setupData(v, r);
  state=st;
  uidCounter=snapshot.uidCounter||1;
  if(!snapshot.uidCounter){
    try{
      const raw=JSON.stringify(state);
      const re=/"uid":"c(\d+)"/g; let m;
      while((m=re.exec(raw))) uidCounter=Math.max(uidCounter, Number(m[1])+1);
    }catch(_){/* ignore */}
  }
  if(G.hooks && typeof G.hooks.restoreState==='function') G.hooks.restoreState(state);
  return true;
};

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
    case 'oppgarrison':return 'each opponent loses a garrison troop';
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
return G;
}
root.createDuneEngine = createDuneEngine;
if (root.DATA) root.Game = createDuneEngine(root);
})(typeof globalThis !== 'undefined' ? globalThis : this);
