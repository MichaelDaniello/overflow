/* Leviathan game script 106 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXV, continued — Deep combat, crew shore
   leave chapter fifteen, crew personal quests fourteenth chapters,
   the thirteenth rematch season against the whole rival
   roster, and the sixteenth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff24(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed24(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle24(){return L.ngCycle?L.ngCycle():0}
function odessaSettled24(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint24(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined24(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled24();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled24();
}

/* ---------- combat: kinds, the Unlit, Sixteenth Keeping -- */
var KIND24=L.kind24;
function addKind24(kind,map,x,y,scale){
  var base=(kind==="windowwraith"||kind==="unlit")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="windowwraith"?320:340)*(scale||1));
  return e;
}
var bossWarnAt24=0;
var _damageEnemy24=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unlit"&&!flag("echoesWindowDone")){
    if(performance.now()-bossWarnAt24>4000){
      bossWarnAt24=performance.now();
      toast("It does not stir",
        "The Unlit sleeps until the sixteen window-lamps stand lit together — window to window, two at a time, every light lands two windows down.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy24(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unlit"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNWINDOWD OPENS THE FOURTEENTH KEEPING":"THE UNWINDOWD CRACKS LIKE OPAL GLASS",
          frac>0.5?"Return wraiths answer the sixteenth keeping!":"One more breath, captain — finish the sixteenth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#e8a13a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind24("windowwraith","windowdeep",14,10,1.3);
          addKind24("windowwraith","windowdeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy24=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND24[e.kind]){
    var k=KIND24[e.kind];
    e.dead=e.kind==="unlit"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#e8a13a":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"lamppear":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unlit"&&!flag("windowmereBoss")){
      setFlag("windowmereBoss");
      aff24("Wren Halloway",3);aff24("Maren Quill",3);aff24("Tova Renn",2);aff24("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff24("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unlit",text:"...THE CREW... IS... KEPT RETURN... IN THE KEPT-AFTER-AFTER SHORE... THE FOURTEENTH KEEPING... IS... WHOLE..."},
        {who:"The Windowward Deep",text:"The great windowglass of its body cracks along a seam of amber-glass, and the inside of the keeping of the window-light lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, and one new shore with a light in the window in windowglass ink, in sight of Vharune's bells and Aurelith's first light."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next — and in what was with a light in the window. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Twenty-four shores, six berths, one chord, heard fifteen times. There is one verse left, little sword-bearer: the Still Water is listening for it, in window order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Window Orb, captain, and the Sixteenth Keeping Blade — then Ines's kettle, Mira Solace's kettle, Odile's kettle, Alba's kettle, Berta's kettle, Mabel's kettle, Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-fourth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, KEPT RETURN","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next — and the keeping of the window-light kept around them, announced in windowglass ink.",7600)})},600);
    }
    return;
  }
  _killEnemy24(e);
};
var _castSpell24=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="home"){_castSpell24();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=1;P.castAnimT=.5;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,64,3.8,1.1,.11,-1.8);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.9,"sine",.1,null,i*.09)});
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7.5){
      damageEnemy(e,Math.round(rand(74,88))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#e8a13a",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(32);restoreMp(15);
  if(L.addCharge)L.addCharge(12);
  toast("THE FOURTEENTH KEEPING","Everything with a light in the window shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unlit sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova24={phase:"idle",t:3,x:0,y:0};
var _updateEnemies24=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unlit"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesWindowDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unlit"&&e.hp>0&&!flag("echoesWindowDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies24(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova24.phase="idle";nova24.t=3;return}
  nova24.t-=dt;
  if(nova24.phase==="idle"&&nova24.t<=0){
    nova24.phase="warn";nova24.t=1.15;
    nova24.x=P.x;nova24.y=P.y;
    dmgNumber(nova24.x,nova24.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova24.phase==="warn"&&nova24.t<=0){
    nova24.phase="idle";nova24.t=rand(3.4,4.8);
    spawnBurst(nova24.x,nova24.y-.4,"#e8a13a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova24.x,nova24.y)<1.9){
      hurtPlayer(rand(48,59),nova24.x,nova24.y);
      toast("The sixteenth keeping lands!","It has your address, captain — with a light in the window. Keep moving.");
    }else dmgNumber(nova24.x,nova24.y-1.8,"missed","xp");
  }
};
L.nova24State=function(){return nova24};
var _openChest24=openChest;
openChest=function(c){
  if((c.loot.orb==="home"||c.loot.gear==="sixteenthKeepingBlade")&&!flag("echoesWindowDone")){
    SFX.deny();
    showDialogue("The window reliquary",["No lock, no keyhole — sixteen windowglass-shaped hollows in the lid, windowglass and amber-glass. The window-lamps are waiting to be lit together, window to window, two at a time."]);
    return;
  }
  _openChest24(c);
};

/* Odessa answers the Unlit too */
var ally24=null,ally24CooldownUntil=0,ally24Summoned=false;
function bossNear24(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unlit"||e.map!==P.map||e.hp<=0||!flag("echoesWindowDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa24=L.summonOdessa;
function summonOdessa24(){
  var boss=bossNear24();
  if(!boss||!flag("rivalAlly"))return _summonOdessa24();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally24){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally24Summoned||performance.now()<ally24CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally24Summoned=true;
  ally24CooldownUntil=performance.now()+90000;
  var odessa=npcNamed24("Odessa Rusk");
  ally24={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally24.x,ally24.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,94+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unlit. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa24;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear24()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa24();
  }
},true);
var _ensureHUD24=ensureHUD;
ensureHUD=function(){
  _ensureHUD24();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden24Hook){
    b.dataset.warden24Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear24()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa24();
      }
    },true);
  }
};
L.ally24State=function(){return ally24};
L.bossNear24=bossNear24;

/* the full crew, with a light in the window: the Sixteenth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="sixteenthkeeping"}))
  L.combos.push({id:"sixteenthkeeping",name:"The Sixteenth Keeping",crew:"the full crew",cost:90,color:"#e8a13a",
    desc:"Six berths, one keeping of the window-light shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("windowmereBoss")&&odessaSettled24()},
    hint:"Silence the Unlit below Windowmere, with Odessa settled one way or the other."});
function sixteenthKeepingSelected24(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="sixteenthkeeping"&&sel.unlocked());
}
function triggerSixteenthKeeping24(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="sixteenthkeeping"})[0];
  if(!sel||!sel.unlocked())return false;
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  var charge=L.comboCharge?L.comboCharge():0;
  if(charge<sel.cost){
    toast(sel.name+" needs "+sel.cost+" charge","Charge "+Math.floor(charge)+" / 100 — it builds as the crew fights. Land hits, take hits, together.",4200);
    SFX.deny();return false;
  }
  var foes=enemies.filter(function(e){
    return e.map===P.map&&e.hp>0&&dist(P.x,P.y,e.x,e.y)<9.5});
  if(!foes.length){
    toast(sel.name+" held","No foe in reach — the crew keeps the sixteenth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(78,90))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(30);
  toast("THE FIFTEENTH KEEPING","Six berths, one keeping of the window-light: “Kept after after — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo24=L.triggerCombo;
L.triggerCombo=function(){
  if(sixteenthKeepingSelected24())return triggerSixteenthKeeping24();
  return _triggerCombo24();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&sixteenthKeepingSelected24()){
    e.preventDefault();e.stopPropagation();audio();triggerSixteenthKeeping24();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&sixteenthKeepingSelected24()){
    e.preventDefault();e.stopPropagation();audio();triggerSixteenthKeeping24();
  }
},true);

/* ---------- crew shore leave, chapter fifteen ----------
   The crew, ashore a fourteenth time, further along still: each
   scene asks for chapter twelve first, and pays regard for
   having come back eleven times. */
var SHORE_LEAVE15=[
  {id:"wren_windowmere",x:103.5,y:102.5,crew:"Wren Halloway",needs:"leave14_wren_homemere",
   needsWhere:"Wren on the Homemere window terrace",
   label:"Shore leave XV: Wren, windowlight terrace",
   lines:function(){return[
     {who:"Window terrace, Windowmere",text:"Wren is haggling with Noa over lamppears with the seriousness of a treaty negotiation. Noa is losing on purpose. Some things travel every shore, and chapter fifteen is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter fifteen rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — twenty-four shores, and this one is in sight of Vharune's bells and Aurelith's first light. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆65)",
        effect:function(){
          if(P.gold<65)return["Your purse disagrees. Noa presses two lamppears on you anyway. “For the crew,” he says. “Pay me in stories.” (+2 Lamppears, somehow)"];
          P.gold-=65;if(P.inv.lamppear!=null)P.inv.lamppear+=3;aff24("Wren Halloway",2);updateHUD();
          return["Noa wraps the basket like a christening. Wren eats a lamppear walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter fifteen.” (+3 Lamppears)"]}},
       {label:"“Race you to the window-lamps. Loser carries the plums.”",
        effect:function(){aff24("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The window-lit shore applauds nobody in particular."]}},
       {label:"Sit by the windowlight terrace and watch the light keep after after a while.",
        effect:function(){aff24("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, kettle smoke, a pool holding stars at noon, and Windowmere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Twenty-four shores. So are we.”"]}}]}]}},
  {id:"maren_homemere",x:18.5,y:70.5,crew:"Maren Quill",needs:"leave14_maren_returnmere",
   needsWhere:"Maren on the Returnmere terrace",
   label:"Shore leave XV: Maren, Homemere terrace",
   lines:function(){return[
     {who:"Window terrace, Homemere",text:"Maren is copying the windowglass rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, fourteen chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the south-east water between Vharune and Aurelith that nobody charted at all, because it was with a light in the window. Progress, captain. What does the deep sound like to you, here, in the windowglass?",choice:[
       {label:"“Like a question, finally answered back. Fourteen times.”",
        effect:function(){aff24("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in kept-after-next order. That's the whole arrangement, with a light in the window.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff24("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, sixteen window-lamps. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff24("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The windowglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_homemere",x:131.5,y:87.5,crew:"Tova Renn",needs:"leave14_tova_latermere",
   needsWhere:"Tova on the Latermere terrace",
   label:"Shore leave XV: Tova, Homemere south terrace",
   lines:function(){return[
     {who:"Duskglass terrace, Latermere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a fourteenth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter fifteen?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff24("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Alba says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept next.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff24("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, and now the windowglass keeps later.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff24("Tova Renn",1);healPlayer(28);
          return["Tomorrow meadow turns. Kettle sings. Some shore leave is just being warm, together, in the mint."]}}]}]}},
  {id:"briony_homemere",x:12.5,y:72.5,crew:"Ser Briony Hart",needs:"leave14_briony_welcomemere",
   needsWhere:"Briony on the Welcomemere lantern terrace",
   label:"Shore leave XV: Briony, Homemere green",
   lines:function(){return[
     {who:"Lantern terrace, Welcomemere",text:"Briony stands below the welcome-bells with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter fifteen."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the windowglass kept it later, and the return kept it home. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff24("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the window rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept after after.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff24("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, windowglass, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff24("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The window rows pretend not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_homemere",x:18.5,y:72.5,crew:"Odessa Rusk",needs:"leave14_odessa_returnmere",
   needsWhere:"Odessa on the Returnmere east terrace",
   label:"Shore leave XV: Odessa, Homemere terrace",
   lines:function(){return[
     {who:"East terrace, Homemere",text:"Odessa Rusk is leaving a chart kept return with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, fourteen chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter fifteen: no tolls, no duels, no charting anything that hums — except this shore, which the deep left kept return for us, and the one in the south-east water between Vharune and Aurelith, which it left with a light in the window. Mira Solace's kitchen is arguing with the windowglass terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Mira Solace's rules.”",
        effect:function(){aff24("Odessa Rusk",2);healPlayer(30);
          return["Laterfin, windowglassplum, two crews arguing about whose captain eats first until Mira Solace settles it with a spoon and leaves the count kept return. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept after after.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff24("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tansy taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the windowglass.",
        effect:function(){aff24("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the windowglass of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_windowmere",x:97.5,y:102.5,crew:"the full crew",needs:"leave14_crew_homemere",
   needsWhere:"the full crew on the Homemere window green",
   label:"Shore leave XV: the full crew, windowlight green",
   lines:function(){return[
     {who:"Window green, Windowmere",text:"Six mugs from Lumen, windowglass pools holding stars at noon, lamppears on the terrace wall, and the Windowward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the window-light, with Vharune's bells on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, and with a light in the window. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff24("Wren Halloway",2);aff24("Maren Quill",1);aff24("Tova Renn",1);aff24("Ser Briony Hart",1);aff24("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept after after,” Odessa adds, and raises her mug to the window-lit shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, twenty-four shores' worth of nerve.”",
        effect:function(){aff24("Tova Renn",2);aff24("Ser Briony Hart",1);aff24("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, windowglass, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the window-lit part of the chart.",
        effect:function(){aff24("Maren Quill",2);aff24("Wren Halloway",1);aff24("Odessa Rusk",1);
          return["“To the keeping of the window-light,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Fern definitely taught them that."]}}]}]}}
];
SHORE_LEAVE15.forEach(function(sl){
  clearPoint24(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined24(sl.crew)){
        showDialogue("Shore leave, chapter fifteen",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter fifteen",[
          "Chapter fifteen asks for chapter fourteen first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave15_"+sl.id)){
        showDialogue("Shore leave, chapter fifteen",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave15_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave15=SHORE_LEAVE15;
function leave15Count(){
  return SHORE_LEAVE15.filter(function(sl){return flag("leave15_"+sl.id)}).length;
}
L.leave15Count=leave15Count;

/* ---------- crew personal quests, fourteenth chapters ----------
   Each asks for the twelfth chapter first, begins where that
   choice landed on Homemere, and resolves on Windowmere, the
   twenty-fourth shore. Stage rides the same q.talk counter:
   16 = twelfth chapter done, 17 = thirteenth begun, 18 = thirteenth
   done. Odessa's fourteenth chapter asks for her Homemere shore
   leave and rides its own counter, so her twelfth chapter is
   never un-written. */
function personal14Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff24(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff24(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff24(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff24(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff24(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff24(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL14=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Homecoming",gear:"wrenWindow",
   start:{x:6.5,y:71.5,label:"Personal XIV: Wren, Homemere dock"},
   resolve:{x:89.5,y:102.5,label:"Personal XIV: Wren, Windowmere dock"}},
   personal14Lines("Wren Halloway","Homemere dock, the Shore of the Light in the Window","Windowmere dock, the Shore of the Light in the Window",
    ["Wren is turning a windowglass bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later. The handwriting is hers, with a light in the window. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore in the south-east water between Vharune and Aurelith that exists because the deep asked what we would keep after after, and Sera keeps a windowglass for sailors coming home window. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes next after. Will you take me to Windowmere?",
     "“Windowmere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Windowmere dock, captain, by the window stones. Ask me there — and mean it.”",
     "“What later does a scout leave?”",
     "“A lit one, finally.” She grins, wobbly at the edges. “Windowmere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the windowglass a while first.",
     "Gulls, windowglass light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Windowmere, then. When you're ready. I almost am.”"],
    ["Window terraces, windowglass pools, and Wren reading a windowglass bell-token aloud to the south-east sea. The window rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Windowmere watching.",
     "...Huh. Kept after after, I think. Captain — what does it say, for the record? I wrote it three ways and Sera refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Homecoming — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Windowmere, for whoever sails after after.”",
     "She sets it by Sera's windowglass, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenWindow","Wren's Homecoming")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Home Atlas",gear:"marenWindowAtlas",
   start:{x:10.5,y:69.5,label:"Personal XIV: Maren, Homemere terrace"},
   resolve:{x:93.5,y:100.5,label:"Personal XIV: Maren, Windowmere terrace"}},
   personal14Lines("Maren Quill","Window terrace, Homemere","Duskglass terrace, Windowmere",
    ["Maren is copying the finished keeping-after-next into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next in a careful hand. After it, one more page — with a light in the window in windowglass ink that is not hers, with a shore in the south-east water between Vharune and Aurelith.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, and the keeping-after-next for one after that. Now the deep has left my atlas with a light in the window. Caspar Hale keeps the windowwright's bothy on Windowmere. I want the atlas finished properly — lanternwright to windowwright. Will you take me?",
     "“Windowmere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Duskglass terrace, captain. Lantern lit, chart open, keeping of the window-light coming. That's the whole arrangement.”",
     "“Ready to be left with a light in the window by the deep?”",
     "“The rule was a keeper stays.” She looks at the windowglass ink, then at you. “Then a captain asked, nine times. Windowmere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The windowglass ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the window-light, and the last margin.”"],
    ["Caspar Hale's window-cloth covers the terrace stones, windowglass ink and white saltglass in a careful hand. Maren opens the atlas to the window-lit page and waits, pen ready, lantern lit against a keeping of the window-light that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one window-lit line. What do I write under Windowmere?",
     "“Here be listening — with a light in the window, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, with a light in the window.' Caspar pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be window, if you sail it right.”",
     "“Window.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the window-light from inside it, in sight of Vharune's bells and Aurelith's first light. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the window-light is the later crew's,” Maren says, smiling."],
    "marenWindowAtlas","Maren's Home Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Home Spring",gear:"tovaWindowSpring",
   start:{x:11.5,y:73.5,label:"Personal XIV: Tova, Homemere south terrace"},
   resolve:{x:94.5,y:104.5,label:"Personal XIV: Tova, Windowmere south terrace"}},
   personal14Lines("Tova Renn","South terrace, Homemere","South terrace, Windowmere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in windowglass light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the window-light.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, and my after here, captain. Now I want the window-lit shore: windowglass pool, window rows, no ice anywhere in the story. Windowmere. Will you take me?",
     "“Windowmere's windowglass pool. Warmest keeping of the window-light we know.”",
     "“Kept-after-after shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the window-light does it with me.” She grins into the steam. “Windowmere, captain. Defrosting in the south-east water between Vharune and Aurelith this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, windowglass light, twelve notes breathing in. “Windowmere next, captain. The windowglass pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, lamppears on the wall, window rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the window-light, entirely.",
     "Ask me properly, captain. Warm water, window-lit shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, window-lit shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the window-light.”",
     "“Staying by choice is different.” She raises a mug Sera left on the stones. “Mira Solace says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with a light in the window to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, windowglass light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the window-light."],
    "tovaWindowSpring","Tova's Home Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Home Standard",gear:"brionyWindowStandard",
   start:{x:12.5,y:72.5,label:"Personal XIV: Briony, Homemere green"},
   resolve:{x:95.5,y:103.5,label:"Personal XIV: Briony, Windowmere green"}},
   personal14Lines("Ser Briony Hart","Window green, Homemere","Duskglass green, Windowmere",
    ["Briony is reading the windowglass terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a windowglass ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the fourteenth note itself. Now there is a twenty-fourth shore keeping the keeping of the window-light in window-lamps, in the south-east water between Vharune and Aurelith, and a herald should announce her crew there too — properly, within sight of Vharune's bells and Aurelith's first light. Will you take me?",
     "“Windowmere's windowglass green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Duskglass green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, with a light in the window.” No deliberation at all. “Six berths, twenty shores, one chord. Duskglass green, captain. Let the keeping of the window-light hear it.”",
     "Watch the windowglass a while first.",
     "Duskglass, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Windowmere, and an announcement in the south-east water between Vharune and Aurelith.”"],
    ["Window terraces, white saltglass, and the window rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the window-light itself. Who are we, for the record — with a light in the window?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, twenty-four shores, one chord — together, as always!” She ties the windowglass ribbon to your satchel.",
     "“Listeners. Above, below, and with a light in the window, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Windowmere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, and in the keeping of the window-light, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, with a light in the window!” The banners at home will hear about this. So will the keeping of the window-light."],
    "brionyWindowStandard","Briony's Home Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Home Berth",gear:"odessaWindowBerth",
   start:{x:5.5,y:69.5,label:"Personal XIV: Odessa, Homemere dock"},
   resolve:{x:88.5,y:100.5,label:"Personal XIV: Odessa, Windowmere dock"}},
   personal14Lines("Captain Odessa Rusk","Homemere dock, the Shore of the Light in the Window","Windowmere dock, the Shore of the Light in the Window",
    ["Odessa Rusk is leaving a chart kept after next with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and with a light in the window.",
     "A personal matter, Gullwing, which I do not have, officially, fourteenth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a window-lit shore in the south-east water between Vharune and Aurelith with a windowwright's bothy, and Caspar Hale will witness a window-lit berth properly. Will you take me to Windowmere and watch me claim it?",
     "“Windowmere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Windowmere dock, captain, by the window stones. Ask me there — and mean it. Manners impeccable, keeping of the window-light otherwise.”",
     "“What does a captain claim, fourteenth chapter?”",
     "“Her own keeping of the window-light, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Windowmere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the windowglass. “Windowmere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Window terraces, windowglass pools, and Captain Odessa Rusk claiming her own window-lit berth under her own nameplate, witnessed by Caspar Hale, two crews, and every gull in the south-east water between Vharune and Aurelith. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Caspar refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Home Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and with a light in the window lit.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the window-light. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the window-light itself. “Captain, crew, rival, ally — with a light in the window, and mine.” The gulls applaud. Fern definitely taught them that."],
    "odessaWindowBerth","Odessa's Home Berth"))
];
function personal14Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal14SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal14Need(q){return q.id==="odessa"?20:26}
function personal14Begun(q){return q.id==="odessa"?21:27}
function personal14DoneStage(q){return q.id==="odessa"?22:28}
PERSONAL14.forEach(function(q){
  clearPoint24(q.start.x,q.start.y);
  clearPoint24(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal14Stage(q);
      if(!crewJoined24(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a fourteenth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a fourteenth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave15_odessa_homemere")){
        showDialogue(q.title,["A fourteenth chapter waits here, captain — but Odessa's Homemere shore leave comes first. Take the afternoon with her on the east terrace, chapter fifteen of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal14Need(q)){
        showDialogue(q.title,["A fourteenth chapter waits here, captain — but the thirteenth comes first. See "+q.crew.split(" ")[0]+"'s thirteenth personal matter through on Homemere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal14DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the window-light. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal14Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Windowmere — "+q.resolve.label.replace("Personal XIV: ","")+". The memory builds, like a chart, with a light in the window."]);
        return;
      }
      personal14SetStage(q,personal14Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal14Stage(q);
      if(!crewJoined24(q.crew)||st<personal14Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the fourteenth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XIV: ","")+"."]);
        return;
      }
      if(st>=personal14DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the window-light. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal14SetStage(q,personal14DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests14=PERSONAL14;
L.personal14Stage=function(id){
  var q=PERSONAL14.filter(function(x){return x.id===id})[0];
  return q?personal14Stage(q):0;
};
function personal14Count(){
  return PERSONAL14.filter(function(q){
    return personal14Stage(q)>=personal14DoneStage(q)}).length;
}
L.personal14Count=personal14Count;

/* ---------- two new routes on the return run ---------------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="windowmere"}))
    L.races.push({id:"windowmere",name:"Homemere → Windowmere (the Home Crossing)",from:"homemere",to:"windowmere",
      buoys:[[142,102],[112,108],[84,100],[44,94],[18,80]],rival:"Captain Odessa Rusk",speed:10.1,par:132,prize:3300,
      known:function(){return flag("windowmereVisited")},
      gate:"Fifteenth-verse water — stand on Windowmere first, in the far south-east sea."});
  if(!L.races.some(function(r){return r.id==="longwindowmere"}))
    L.races.push({id:"longwindowmere",name:"Windowmere → Gulvane (the Long Home Run)",from:"windowmere",to:"harbor",
      buoys:[[8,62],[24,58],[48,58]],rival:"Bex, first mate of the Knife",speed:10.2,par:64,prize:3200,
      known:function(){return flag("windowmereVisited")},
      gate:"Fifteenth-verse water — stand on Windowmere first, in the far south-east sea."});
}

/* ---------- the thirteenth rematch season ----------
   The whole roster is beaten twelve times; now every rival on
   the board wants a thirteenth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH13_LADDER=[
  {id:"pell",name:"Old Pell",route:"somedaymere",boost:.4,prize:950,
   line:"Thirteenth season, allegedly retired. Latermere to Somedaymere, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longsomedaymere",boost:.35,prize:1100,
   line:"Somedaymere to Gulvane, Gullwing, the way the seasons taught us. Buoys in order. No cutting the starfall water."},
  {id:"odo",name:"Captain Odo Marr",route:"welcomemere",boost:.3,prize:1250,
   line:"Somedaymere to Welcomemere, captain, and a coin left for safe returns. Buoys in order. The lanterns are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"homemere",boost:.25,prize:1400,
   line:"Welcomemere to Homemere, Gullwing, the Home Crossing. Buoys in order. Mind the window margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"longhomemere",boost:.2,prize:1650,
   line:"Homemere to Gulvane, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longwindowmere",boost:.15,prize:2100,
   line:"Captain's orders, Gullwing: thirteenth season, race you proper, no quarter, supper after. The long window run, home from between Vharune and Aurelith. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"windowmere",boost:.1,prize:2700,
   line:"The thirteenth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Homemere to Windowmere, the Window Crossing, on window-lit water. Manners impeccable — canvas otherwise."}];
function rematch13Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch13Won(id){return flag("rematch13Win_"+id)}
function rematch13Count(){
  return REMATCH13_LADDER.filter(function(r){return rematch13Won(r.id)}).length;
}
function rematch13Unlocked(i){
  return flag("rematch12LadderDone")&&(i===0||rematch13Won(REMATCH13_LADDER[i-1].id));
}
function restoreRematch12Speed(){
  REMATCH13_LADDER.forEach(function(rung){
    var r=rematch13Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch12(i){
  var rung=REMATCH13_LADDER[i],route=rematch13Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Thirteenth Rematch Season",text:"A race is already on the water, captain. The season keeps after after — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch13Unlocked(i)){
    scene([{who:"The Thirteenth Rematch Season",text:flag("rematch12LadderDone")?
      "That rung is covered, captain: beat "+REMATCH13_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The thirteenth-season board is chalked but covered, captain: beat the whole rival roster in the twelfth rematch season first — Pell to Odessa herself — and every rival on the board will want a thirteenth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Thirteenth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch13RaceActive",i+1);
  setNum("#rematch13RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch13RaceActive",0);
    restoreRematch12Speed();
    return false;
  }
  setTimeout(function(){
    toast("TWELFTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH13_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch12Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Thirteenth Rematch Season",text:"A race is already on the water, captain. The season keeps after after — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch12LadderDone")){
    scene([
      {who:"The Thirteenth Rematch Season",text:"The thirteenth-season board is chalked but covered, captain: beat the whole rival roster in the twelfth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a thirteenth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all seven times first, Gullwing. Then we queue up to lose to you properly a thirteenth time, one rung at a time, and I insist on going last, on window-lit water. Manners.”"}]);
    return;
  }
  var lines=["The thirteenth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a thirteenth time, pays the Thirteenth Season Pennant. Odessa's final waits on Windowmere — fifteenth-verse water.",
    "Rungs beaten: "+rematch13Count()+" / "+REMATCH13_LADDER.length];
  REMATCH13_LADDER.forEach(function(rung,i){
    var route=rematch13Route(rung);
    lines.push((rematch13Won(rung.id)?"⚓ ":rematch13Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch13Won(rung.id)?" · beaten":
      rematch13Unlocked(i)?" · uncovered":" · beat "+REMATCH13_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH13_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch13Won(rung.id)?" · beaten again for pride":"")+
        (rematch13Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch13Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH13_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch12(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps after after.”"]}});
  scene([{who:"The Thirteenth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:59.5,r:2.6,label:"The Thirteenth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch12Ladder()}},
  {map:"world",x:19.5,y:73.5,r:2.6,label:"The Thirteenth Rematch Season board — Homemere",verb:"READ",
   fn:function(){openRematch12Ladder()}},
  {map:"world",x:102.5,y:104.5,r:2.6,label:"The Thirteenth Rematch Season board — Windowmere",verb:"READ",
   fn:function(){openRematch12Ladder()}},
  {map:"world",x:103.5,y:99.5,r:2.3,label:"The Shore-to-Shore Regatta board — Windowmere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:104.5,y:103.5,r:2.3,label:"The Regatta Season ladder — Windowmere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint24(59.5,59.5);clearPoint24(19.5,73.5);clearPoint24(102.5,104.5);
clearPoint24(103.5,99.5);clearPoint24(104.5,103.5);
L.rematch13Ladder=REMATCH13_LADDER;
L.openRematch12Ladder=openRematch12Ladder;
L.startRematch12=startRematch12;
L.rematch13Count=rematch13Count;
L.rematch13Unlocked=rematch13Unlocked;

/* mothfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO24=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere","cargoSomedaymere","cargoWelcomemere","cargoHomemere","cargoWindowmere"];
var _buyEntry24=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO24.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO24.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry24(e);
};
/* windowfin run windowglass off the Windowmere dock */
var _onCatch24=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="windowmere"&&caught!=="windowfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.windowfin=(P.inv.windowfin||0)+1;
    caught="windowfin";
    setTimeout(function(){
      toast("Caught: Windowfin!","Always arriving a breath late, windowglass as window-lit light. Noa pays ◆156 — or bake it with lamppear.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch24)_onCatch24(caught,zone);
};

/* ---------- the Still Water: the sixteenth verse ----------
   On the sixteenth listening, with the whole chord heard again,
   the fifteenth verse answered again, and the Unlit
   silenced, the stillness asks for the answer in
   window-lit order — tide, gale, prism, above, and the
   rest left with a light in the window, on purpose. Listening, not
   killing; the mystery deepens and holds. */
var stillVerse16=null,stillVerse16Cooldown=0;
function stillVerse16Done(){return num("#stillVerse16Cycle")===ngCycle24()+1}
function stillVerse16Ready(){
  return ngCycle24()>=15&&L.chordWhole&&L.chordWhole()&&flag("stillVerse15Met")&&
    num("#stillVerse15Cycle")===ngCycle24()+1&&flag("windowmereBoss")&&!stillVerse16Done();
}
var NOTE_ANSWER16=[
  {id:"above",label:"Answer with the above note first — first light in the window, seen from the water before the house itself.",color:"#ffd98a",freq:1046},
  {id:"tide",label:"Answer with the tide note — G, warm as a held hand, the shore answering the light.",color:"#3aa8d8",freq:392},
  {id:"prism",label:"Answer with the prism note — light folded true through amber glass, left burning.",color:"#b8e8e2",freq:784},
  {id:"gale",label:"Answer with the gale note last — the bell rung under water, the curtain moving, whoever was out now in.",color:"#e8a13a",freq:587}];
function stillVerse16Step(step){
  var want=NOTE_ANSWER16[step];
  var options=NOTE_ANSWER16.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in window order — and the rest it is not asking for. Answer the four the way the window-lit shore answers a chart: above first, captain, window, and leave the rest with a light in the window. The crew holds its breath in harmony, with a light in the window.":
    "Note "+(step+1)+" of four, in window order. The stillness leans closer, the way a harbor leans toward a bell it has heard fifteen times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse16Finale()},60);return null}
          setTimeout(function(){scene([stillVerse16Step(step+1)])},60);
          return["True, in window order. The ring under the Gullwing brightens at the edges, like a chart learning what it left with a light in the window."];
        }
        setTimeout(function(){scene([stillVerse16Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a windowglass rung in the fifteenth listening's order. Maren, quietly: “Above, tide, prism, gale, captain. Window order, captain — and the rest left with a light in the window. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse15(){
  if(stillVerse16||!stillVerse16Ready())return false;
  stillVerse16={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the sixteenth verse is this listening's answer; the earlier
     verses will keep after after for another listening */
  setNum("#leviathanCycle",ngCycle24()+1);
  setNum("#stillVerse16Visits",num("#stillVerse16Visits")+1);
  [1046,392,784].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a sixteenth time — not calm, still, the way a room goes still when someone in it starts listening for the sixteenth time. The Gullwing's wake stops braiding, with a light in the window. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left with a light in the window around them."},
    {who:"Maren Quill",text:"Captain. I charted this water fifteen times and called the chart finished fifteen times. The sixteenth listening disagrees, in windowglass ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave with a light in the window for whoever comes next after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in window order. Whatever it is, it listened to the whole chord fifteen times and would like to hear it the way the window-lit shore hears a chart. On purpose. From us."}];
  if(flag("windowmereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in window order. Some audiences are not announced to. Some audiences are answered — fifteen times, and left the keeping of the window-light of their own."});
  lines.push(stillVerse16Step(0));
  scene(lines);
  return true;
}
function stillVerse16Finale(){
  scene([
    {who:"The Still Water",text:"Above. Tide. Prism. Gale. The four rings under the Gullwing close into one, with a light in the window, and the rest stay open, with a light in the window, the way a windowglass stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard fifteen times."},
    {who:"The Listener",text:"...You hear it too, then. Sixteen times. Not waking. Not sleeping. Listening back — and now, keeping for whoever comes next. Little sword-bearer. Little crew. When the chart runs out a sixteenth time, what will you keep warm for whoever comes after you, and leave a light in the window for? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the sixteenth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse16Withdraw()},50);return null}},
      {label:"Leave the rest with a light in the window, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse16Complete("keptafter")},50);return null}},
      {label:"“Our names, captain and crew, with a light in the window.”",
       effect:function(){setTimeout(function(){stillVerse16Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse16Complete("silence")},50);return null}}]}]);
}
function stillVerse16Withdraw(){
  stillVerse16=null;stillVerse16Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, with a light in the window. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the sixteenth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the window-light and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In window-lit order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse16Complete(how){
  var first=!flag("stillVerse16Met");
  setFlag("stillVerse16Met");
  setNum("#stillVerse16Cycle",ngCycle24()+1);
  setNum("#stillVerse16Answer",how==="keptafter"?1:how==="names"?2:3);
  stillVerse16={t:0,phase:"afterglow"};
  var gold=first?3300:1650;
  gainGold(gold,ship.x,ship.y);gainXp(first?580:290,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff24(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff24("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.sixteenthVerse=true;
    rewardLine=" The Sixteenth Verse is yours — MENU → GEAR.";
  }
  if(how==="keptafter")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [1046,392,784,587].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#e8a13a",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptafter:[{who:"The Still Water",text:"Four notes go into the keeping of the window-light in Maren's careful hand, and the rest stays with a light in the window, together, with a light in the window — and under the hull, vast and unhurried, something harmonizes around the gap, the way a windowglass harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-four shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the window-light in Maren's careful hand — captain and crew, berth by berth, with a light in the window — and under the hull, vast and unhurried, something harmonizes, with a light in the window, the way a sixteenth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-four shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, with a light in the window, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, twenty-four shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — sixteen times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the window-light keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in window order, and it asked us a question back, and nobody can prove a word of it. Sera's kettle. Mira Solace's kettle. Odile's kettle. Alba's kettle. Berta's kettle. Mabel's kettle. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Sixteen times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE FIFTEENTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse16Ready=stillVerse16Ready;
L.startStillVerse15=startStillVerse15;
L.stillVerse16State=function(){return stillVerse16};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc24=0;
var _updatePlayer24=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the twenty-fourth shore's road, like
     every other shore's: window-lamps sleep again, the
     Unlit sleeps again. The keeping of the window-light itself —
     stillVerse15Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#windowmereCycleSeen")!==ngCycle24()){
    setNum("#windowmereCycleSeen",ngCycle24());
    ["windowmereVisited","enteredWindow","echoesWindowDone","windowmereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoWindowLo",0);setNum("#echoWindowHi",0);
  }
  if(stillVerse16Cooldown>0)stillVerse16Cooldown-=dt;
  if(stillVerse16&&stillVerse16.phase==="afterglow"){
    stillVerse16.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#e8a13a",3,1.2,1.1,.1,-.6);
    if(stillVerse16.t>26)stillVerse16=null;
  }
  /* the sixteenth verse takes this listening's Still Water once
     the fifteenth verse has been answered again */
  if(stillVerse16Ready()&&stillVerse16Cooldown<=0&&!stillVerse16&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse15();
  }
  _updatePlayer24(dt);
  if(!P.started)return;
  tickAcc24+=dt;
  if(tickAcc24>=.5){
    tickAcc24=0;
    /* a thirteenth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch12=Math.round(num("#rematch13RaceActive"));
    if(activeRematch12>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH13_LADDER[activeRematch12-1];
      setNum("#rematch13RaceActive",0);
      restoreRematch12Speed();
      if(rung&&num("#raceWins")>num("#rematch13RaceWins0")){
        var firstWin=!rematch13Won(rung.id);
        if(firstWin){
          setFlag("rematch13Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(64,P.x,P.y);
          aff24("Wren Halloway",1);
          if(rung.id==="odessa")aff24("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Thirteenth Rematch Season",text:"Rung "+activeRematch12+" of "+REMATCH13_LADDER.length+" chalks itself in windowglass and amber-glass: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch13Count()+" / "+REMATCH13_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("TWELFTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch12+" / "+REMATCH13_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("TWELFTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps after after your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("TWELFTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps after after the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a thirteenth time in order */
    if(rematch13Count()>=REMATCH13_LADDER.length&&!flag("rematch13LadderDone")&&!uiOpen){
      setFlag("rematch13LadderDone");
      P.ownedGear.thirteenthSeasonPennant=true;
      aff24("Odessa Rusk",3);aff24("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Thirteenth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a thirteenth time in order on newer water. The Thirteenth Season Pennant flies, windowglass and amber-glass, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the thirteenth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, with a light in the window.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE TWELFTH SEASON","The Thirteenth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter fifteen, complete: six afternoons */
    if(leave15Count()>=6&&!flag("leave15Done")&&!uiOpen){
      setFlag("leave15Done");
      P.ownedGear.fifteenthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter fifteen",text:"A windowlight terrace, a windowglass terrace, a silver terrace, a tomorrow terrace, an east terrace, and a window green — six afternoons, fifteen chapters each, every choice landed kindly on the window-lit shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Fifteenth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, with a light in the window."}],
        function(){updateObjective();
          toast("THE THIRTEENTH AFTERNOON","All six chapter-fourteen shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal fourteenth chapters, complete: five matters, witnessed */
    if(personal14Count()>=5&&!flag("personal14Done")&&!uiOpen){
      setFlag("personal14Done");
      P.ownedGear.fourteenthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, fourteenth chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, thirteen chapters each, every choice landed kindly on the window-lit shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Fourteenth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, with a light in the window."}],
        function(){updateObjective();
          toast("THE TWELFTH CHAPTER","All five fourteenth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse15Met")&&!flag("windowmereVisited")&&
         !flag("windowmereAnnounced")&&P.mode==="sail"){
        setFlag("windowmereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the south-east sea between Vharune and Aurelith, past the bell water, the window current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Windowmere, the Shore of the Light in the Window. Twenty-fourth shore. Windowlight terraces, lamppear terraces, and a deep of sixteen window-lamps."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave with a light in the window, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels with a light in the window. And captain: chapter fifteen of shore leave and our fourteenth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse16Ready()&&num("#stillVerse16AnnouncedCycle")!==ngCycle24()+1&&
               P.mode==="sail"){
        setNum("#stillVerse16AnnouncedCycle",ngCycle24()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a sixteenth time — with a light in the window, if a stillness can be with a light in the window. The whole chord is whole a sixteenth time, the fifteenth verse answered again, and something under that stillness is listening for the sixteenth verse, in window order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer with a light in the window. Together, as always. Quietly. In window-lit order."}],
          function(){updateObjective()});
      }else if(flag("rematch12LadderDone")&&!flag("rematch13Announced")&&
               P.mode==="sail"){
        setFlag("rematch13Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten twelve times, and every rival on the board wants a thirteenth season! The thirteenth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Homemere, and Windowmere, Gullwing. I go last, obviously, on window-lit water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
