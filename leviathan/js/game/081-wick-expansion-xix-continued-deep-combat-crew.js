/* Leviathan game script 081 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XIX, continued — Deep combat, crew shore
   leave chapter ten, crew personal quests ninth chapters,
   the eighth rematch season against the whole rival
   roster, and the eleventh verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff19(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed19(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle19(){return L.ngCycle?L.ngCycle():0}
function odessaSettled19(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint19(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined19(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled19();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled19();
}

/* ---------- combat: kinds, the Unlatered, Eleventh Keeping -- */
var KIND19=L.kind19;
function addKind19(kind,map,x,y,scale){
  var base=(kind==="laterwraith"||kind==="unlatered")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="laterwraith"?270:290)*(scale||1));
  return e;
}
var bossWarnAt19=0;
var _damageEnemy19=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unlatered"&&!flag("echoesLaterDone")){
    if(performance.now()-bossWarnAt19>4000){
      bossWarnAt19=performance.now();
      toast("It does not stir",
        "The Unlatered sleeps until the eleven later-echoes stand rung in order — four, nine, two, eleven, six, one, eight, three, ten, five, seven.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy19(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unlatered"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNLATERED OPENS THE ELEVENTH KEEPING":"THE UNLATERED CRACKS LIKE OPAL GLASS",
          frac>0.5?"Later wraiths answer the eleventh keeping!":"One more breath, captain — finish the eleventh keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#d8a8e8",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind19("laterwraith","laterward",14,10,1.3);
          addKind19("laterwraith","laterward",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy19=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND19[e.kind]){
    var k=KIND19[e.kind];
    e.dead=e.kind==="unlatered"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#d8a8e8":"#f0dcf8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"opalplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unlatered"&&!flag("latermereBoss")){
      setFlag("latermereBoss");
      aff19("Wren Halloway",3);aff19("Maren Quill",3);aff19("Tova Renn",2);aff19("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff19("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unlatered",text:"...THE CREW... IS... KEPT AFTER AFTER... IN THE KEPT-AFTER-AFTER SHORE... THE ELEVENTH KEEPING... IS... WHOLE..."},
        {who:"The Laterward Deep",text:"The great opal of its body cracks along a seam of sea-glass, and the inside of the keeping-after-after lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, and one new shore kept after after in opal ink, in sight of Sothmere."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next — and in what was kept after after. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Nineteen shores, six berths, one chord, heard ten times. There is one verse left, little sword-bearer: the Still Water is listening for it, in kept-after-after order."},
        {who:"Wren Halloway",text:"Together, as always. Take the After Orb, captain, and the Eleventh Keeping Blade — then Lumen's kettle, Odile's kettle, Alba's kettle, Berta's kettle, Mabel's kettle, Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the nineteenth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, KEPT AFTER AFTER","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next — and the keeping-after-after kept around them, announced in opal ink.",7600)})},600);
    }
    return;
  }
  _killEnemy19(e);
};
var _castSpell19=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="later"){_castSpell19();return}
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
      damageEnemy(e,Math.round(rand(66,80))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#d8a8e8",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(32);restoreMp(15);
  if(L.addCharge)L.addCharge(12);
  toast("THE ELEVENTH KEEPING","Everything kept after after shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unlatered sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova19={phase:"idle",t:3,x:0,y:0};
var _updateEnemies19=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unlatered"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesLaterDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unlatered"&&e.hp>0&&!flag("echoesLaterDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies19(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova19.phase="idle";nova19.t=3;return}
  nova19.t-=dt;
  if(nova19.phase==="idle"&&nova19.t<=0){
    nova19.phase="warn";nova19.t=1.15;
    nova19.x=P.x;nova19.y=P.y;
    dmgNumber(nova19.x,nova19.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova19.phase==="warn"&&nova19.t<=0){
    nova19.phase="idle";nova19.t=rand(3.4,4.8);
    spawnBurst(nova19.x,nova19.y-.4,"#d8a8e8",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova19.x,nova19.y)<1.9){
      hurtPlayer(rand(40,49),nova19.x,nova19.y);
      toast("The eleventh keeping lands!","It has your address, captain — kept after after. Keep moving.");
    }else dmgNumber(nova19.x,nova19.y-1.8,"missed","xp");
  }
};
L.nova19State=function(){return nova19};
var _openChest19=openChest;
openChest=function(c){
  if((c.loot.orb==="later"||c.loot.gear==="eleventhKeepingBlade")&&!flag("echoesLaterDone")){
    SFX.deny();
    showDialogue("The later reliquary",["No lock, no keyhole — eleven mirror-shaped hollows in the lid, opal and sea-glass. The later-echoes are waiting, in the order the shore remembers."]);
    return;
  }
  _openChest19(c);
};

/* Odessa answers the Unlatered too */
var ally19=null,ally19CooldownUntil=0,ally19Summoned=false;
function bossNear19(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unlatered"||e.map!==P.map||e.hp<=0||!flag("echoesLaterDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa19=L.summonOdessa;
function summonOdessa19(){
  var boss=bossNear19();
  if(!boss||!flag("rivalAlly"))return _summonOdessa19();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally19){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally19Summoned||performance.now()<ally19CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally19Summoned=true;
  ally19CooldownUntil=performance.now()+90000;
  var odessa=npcNamed19("Odessa Rusk");
  ally19={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally19.x,ally19.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,88+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unlatered. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa19;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear19()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa19();
  }
},true);
var _ensureHUD19=ensureHUD;
ensureHUD=function(){
  _ensureHUD19();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden19Hook){
    b.dataset.warden19Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear19()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa19();
      }
    },true);
  }
};
L.ally19State=function(){return ally19};
L.bossNear19=bossNear19;

/* the full crew, kept after after: the Eleventh Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="eleventhkeeping"}))
  L.combos.push({id:"eleventhkeeping",name:"The Eleventh Keeping",crew:"the full crew",cost:90,color:"#d8a8e8",
    desc:"Six berths, one keeping-after-after shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("latermereBoss")&&odessaSettled19()},
    hint:"Silence the Unlatered below Latermere, with Odessa settled one way or the other."});
function eleventhKeepingSelected19(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="eleventhkeeping"&&sel.unlocked());
}
function triggerEleventhKeeping19(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="eleventhkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the eleventh keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(70,82))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(30);
  toast("THE ELEVENTH KEEPING","Six berths, one keeping-after-after: “Kept after after — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo19=L.triggerCombo;
L.triggerCombo=function(){
  if(eleventhKeepingSelected19())return triggerEleventhKeeping19();
  return _triggerCombo19();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&eleventhKeepingSelected19()){
    e.preventDefault();e.stopPropagation();audio();triggerEleventhKeeping19();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&eleventhKeepingSelected19()){
    e.preventDefault();e.stopPropagation();audio();triggerEleventhKeeping19();
  }
},true);

/* ---------- crew shore leave, chapter ten ----------
   The crew, ashore a tenth time, further along still: each
   scene asks for chapter nine first, and pays regard for
   having come back nine times. */
var SHORE_LEAVE10=[
  {id:"wren_latermere",x:3.5,y:99.5,crew:"Wren Halloway",needs:"leave9_wren_aftermere",
   needsWhere:"Wren on the Aftermere silver salt terrace",
   label:"Shore leave X: Wren, opal salt terrace",
   lines:function(){return[
     {who:"Opal salt terrace, Latermere",text:"Wren is haggling with Noel over opalplums with the seriousness of a treaty negotiation. Noel is losing on purpose. Some things travel every shore, and chapter ten is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter ten rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts and afters all allowed. We used to race to a fountain. Look at us now — nineteen shores, and this one is in sight of Sothmere. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆65)",
        effect:function(){
          if(P.gold<65)return["Your purse disagrees. Noel presses two opalplums on you anyway. “For the crew,” he says. “Pay me in stories.” (+2 Opalplums, somehow)"];
          P.gold-=65;if(P.inv.opalplum!=null)P.inv.opalplum+=3;aff19("Wren Halloway",2);updateHUD();
          return["Noel wraps the basket like a christening. Wren eats an opalplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter ten.” (+3 Opalplums)"]}},
       {label:"“Race you to the later-echoes. Loser carries the plums.”",
        effect:function(){aff19("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in eleven stands. You carry the plums. The kept-after-after shore applauds nobody in particular."]}},
       {label:"Sit by the salt terrace and watch the light keep after after a while.",
        effect:function(){aff19("Wren Halloway",1);healPlayer(28);
          return["Mirror rows, kettle smoke, a pool holding stars at noon, and Sothmere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Nineteen shores. So are we.”"]}}]}]}},
  {id:"maren_aftermere",x:104.5,y:76.5,crew:"Maren Quill",needs:"leave9_maren_nextmere",
   needsWhere:"Maren on the Nextmere tomorrow terrace",
   label:"Shore leave X: Maren, silver terrace",
   lines:function(){return[
     {who:"Silver terrace, Aftermere",text:"Maren is copying the shell rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, ten chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the west sea that nobody charted at all, because it was kept after after. Progress, captain. What does the deep sound like to you, here, in the silver?",choice:[
       {label:"“Like a question, finally answered back. Ten times.”",
        effect:function(){aff19("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in kept-after-next order. That's the whole arrangement, kept after after.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff19("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, eleven later-echoes. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff19("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The mirror pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_nextmere",x:58.5,y:85.5,crew:"Tova Renn",needs:"leave9_tova_keptmere",
   needsWhere:"Tova on the Keptmere amber terrace",
   label:"Shore leave X: Tova, tomorrow terrace",
   lines:function(){return[
     {who:"Tomorrow terrace, Nextmere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a tenth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter ten?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff19("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Alba says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept next.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff19("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, and now the mirror keeps later.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff19("Tova Renn",1);healPlayer(28);
          return["Tomorrow meadow turns. Kettle sings. Some shore leave is just being warm, together, in the mint."]}}]}]}},
  {id:"briony_keptmere",x:31.5,y:65.5,crew:"Ser Briony Hart",needs:"leave9_briony_tendermere",
   needsWhere:"Briony on the Tendermere hearth terrace",
   label:"Shore leave X: Briony, amber terrace",
   lines:function(){return[
     {who:"Amber terrace, Keptmere",text:"Briony stands below the lantern rows with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter ten."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, and the mirror kept it later. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff19("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the lantern rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept after after.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff19("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, mirror, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff19("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The lantern rows pretend not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_aftermere",x:114.5,y:81.5,crew:"Odessa Rusk",needs:"leave9_odessa_nextmere",
   needsWhere:"Odessa on the Nextmere east terrace",
   label:"Shore leave X: Odessa, Aftermere east terrace",
   lines:function(){return[
     {who:"East terrace, Aftermere",text:"Odessa Rusk is leaving a chart kept after next with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, ten chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter ten: no tolls, no duels, no charting anything that hums — except this shore, which the deep left kept after next for us, and the one in the west sea, which it left kept after after. Odile's kitchen is arguing with the silverplum terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Odile's rules.”",
        effect:function(){aff19("Odessa Rusk",2);healPlayer(30);
          return["Afterfin, silverplum, two crews arguing about whose captain eats first until Odile settles it with a spoon and leaves the count kept after next. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept after after.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff19("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tansy taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the silver.",
        effect:function(){aff19("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the silver of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_latermere",x:9.5,y:99.5,crew:"the full crew",needs:"leave9_crew_aftermere",
   needsWhere:"the full crew on the Aftermere silver green",
   label:"Shore leave X: the full crew, opal green",
   lines:function(){return[
     {who:"Opal green, Latermere",text:"Six mugs from Lumen, mirror pools holding stars at noon, opalplums on the terrace wall, and the Laterward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping-after-after, with Sothmere on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, and kept after after. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff19("Wren Halloway",2);aff19("Maren Quill",1);aff19("Tova Renn",1);aff19("Ser Briony Hart",1);aff19("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept after after,” Odessa adds, and raises her mug to the kept-after-after shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, nineteen shores' worth of nerve.”",
        effect:function(){aff19("Tova Renn",2);aff19("Ser Briony Hart",1);aff19("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, mirror, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the kept-after-after part of the chart.",
        effect:function(){aff19("Maren Quill",2);aff19("Wren Halloway",1);aff19("Odessa Rusk",1);
          return["“To the keeping-after-after,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Petal definitely taught them that."]}}]}]}}
];
SHORE_LEAVE10.forEach(function(sl){
  clearPoint19(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined19(sl.crew)){
        showDialogue("Shore leave, chapter ten",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter ten",[
          "Chapter ten asks for chapter nine first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave10_"+sl.id)){
        showDialogue("Shore leave, chapter ten",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps after after. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave10_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave10=SHORE_LEAVE10;
function leave10Count(){
  return SHORE_LEAVE10.filter(function(sl){return flag("leave10_"+sl.id)}).length;
}
L.leave10Count=leave10Count;

/* ---------- crew personal quests, ninth chapters ----------
   Each asks for the eighth chapter first, begins where that
   choice landed on Aftermere, and resolves on Latermere, the
   nineteenth shore. Stage rides the same q.talk counter:
   16 = eighth chapter done, 17 = ninth begun, 18 = ninth
   done. Odessa's ninth chapter asks for her Aftermere shore
   leave and rides its own counter, so her eighth chapter is
   never un-written. */
function personal9Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff19(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff19(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff19(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff19(crew,3);P.ownedGear[gearId]=true;gainXp(68,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff19(crew,3);P.ownedGear[gearId]=true;gainXp(68,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff19(crew,3);P.ownedGear[gearId]=true;gainXp(68,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL9=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Later",gear:"wrenLater",
   start:{x:115.5,y:80.5,label:"Personal IX: Wren, Aftermere dock"},
   resolve:{x:17.5,y:99.5,label:"Personal IX: Wren, Latermere dock"}},
   personal9Lines("Wren Halloway","Aftermere dock, the Kept-After-Next Shore","Latermere dock, the Kept-After-After Shore",
    ["Wren is turning an opal echo-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later. The handwriting is hers, kept after after. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore in the west sea that exists because the deep asked what we would keep after after, and Lumen keeps a mirror for sailors coming home laterward. I want to leave a later properly — not to him, not from me. For whoever sails after after after. Will you take me to Latermere?",
     "“Latermere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Latermere dock, captain, by the later stones. Ask me there — and mean it.”",
     "“What later does a scout leave?”",
     "“A lit one, finally.” She grins, wobbly at the edges. “Latermere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the silver a while first.",
     "Gulls, silver light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Latermere, then. When you're ready. I almost am.”"],
    ["Opal salt terraces, mirror pools, and Wren reading an opal echo-token aloud to the west sea. The mirror rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Sothmere watching.",
     "...Huh. Kept after after, I think. Captain — what does it say, for the record? I wrote it three ways and Lumen refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the later, captain. Wren's Later — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Latermere, for whoever sails after after.”",
     "She sets it by Lumen's mirror, and keeps the copy for the ship. “For the later captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the later agrees. Especially the later.”"],
    "wrenLater","Wren's Later")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Later Atlas",gear:"marenLaterAtlas",
   start:{x:111.5,y:78.5,label:"Personal IX: Maren, Aftermere terrace"},
   resolve:{x:13.5,y:97.5,label:"Personal IX: Maren, Latermere terrace"}},
   personal9Lines("Maren Quill","Silver terrace, Aftermere","Opal terrace, Latermere",
    ["Maren is copying the finished keeping-after-next into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next in a careful hand. After it, one more page — kept after after in opal ink that is not hers, with a shore in the west sea.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, and the keeping-after-next for one after that. Now the deep has left my atlas kept after after. Cedar Quire keeps the laterwright's bothy on Latermere. I want the atlas finished properly — afterwright to laterwright. Will you take me?",
     "“Latermere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Opal terrace, captain. Lantern lit, chart open, keeping-after-after coming. That's the whole arrangement.”",
     "“Ready to be left kept after after by the deep?”",
     "“The rule was a keeper stays.” She looks at the opal ink, then at you. “Then a captain asked, nine times. Latermere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The silver ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping-after-after, and the last margin.”"],
    ["Cedar Quire's salt-cloth covers the terrace stones, opal ink and white saltglass in a careful hand. Maren opens the atlas to the kept-after-after page and waits, pen ready, lantern lit against a keeping-after-after that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one kept-after-after line. What do I write under Latermere?",
     "“Here be listening — kept after after, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, kept after after.' Cedar pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be laterward, if you sail it right.”",
     "“Laterward.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping-after-after from inside it, in sight of Sothmere. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails after after after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping-after-after is the later crew's,” Maren says, smiling."],
    "marenLaterAtlas","Maren's Later Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Later Spring",gear:"tovaLaterSpring",
   start:{x:110.5,y:82.5,label:"Personal IX: Tova, Aftermere south terrace"},
   resolve:{x:12.5,y:101.5,label:"Personal IX: Tova, Latermere south terrace"}},
   personal9Lines("Tova Renn","South terrace, Aftermere","South terrace, Latermere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in silver light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping-after-after.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, and my after here, captain. Now I want the kept-after-after shore: mirror pool, mirror rows, no ice anywhere in the story. Latermere. Will you take me?",
     "“Latermere's mirror pool. Warmest keeping-after-after we know.”",
     "“Kept-after-after shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping-after-after does it with me.” She grins into the steam. “Latermere, captain. Defrosting in the west sea this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, silver light, ten notes breathing in. “Latermere next, captain. The mirror pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, opalplums on the wall, mirror rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping-after-after, entirely.",
     "Ask me properly, captain. Warm water, kept-after-after shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, kept-after-after shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping-after-after.”",
     "“Staying by choice is different.” She raises a mug Lumen left on the stones. “Lumen says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept after after to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, opal light, ten notes breathing in. Some answers are just being warm, together, in the keeping-after-after."],
    "tovaLaterSpring","Tova's Later Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Later Standard",gear:"brionyLaterStandard",
   start:{x:109.5,y:81.5,label:"Personal IX: Briony, Aftermere green"},
   resolve:{x:11.5,y:100.5,label:"Personal IX: Briony, Latermere green"}},
   personal9Lines("Ser Briony Hart","Silver green, Aftermere","Opal green, Latermere",
    ["Briony is reading the silver salt terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and an opal ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the tenth note itself. Now there is a nineteenth shore keeping the keeping-after-after in later-echoes, in the west sea, and a herald should announce her crew there too — properly, within sight of Sothmere. Will you take me?",
     "“Latermere's opal green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Opal green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, kept after after.” No deliberation at all. “Six berths, eighteen shores, one chord. Opal green, captain. Let the keeping-after-after hear it.”",
     "Watch the silver a while first.",
     "Silver, shell light, slow time below. “Three hundred years of weather,” Briony says. “Now Latermere, and an announcement in the west sea.”"],
    ["Opal salt terraces, white saltglass, and the mirror rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping-after-after itself. Who are we, for the record — kept after after?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in ten notes. “The crew of the Gullwing — six berths, nineteen shores, one chord — together, as always!” She ties the opal ribbon to your satchel.",
     "“Listeners. Above, below, and kept after after, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Sothmere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, and in the keeping-after-after, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, kept after after!” The banners at home will hear about this. So will the keeping-after-after."],
    "brionyLaterStandard","Briony's Later Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Later Berth",gear:"odessaLaterBerth",
   start:{x:116.5,y:78.5,label:"Personal IX: Odessa, Aftermere dock"},
   resolve:{x:18.5,y:97.5,label:"Personal IX: Odessa, Latermere dock"}},
   personal9Lines("Captain Odessa Rusk","Aftermere dock, the Kept-After-Next Shore","Latermere dock, the Kept-After-After Shore",
    ["Odessa Rusk is leaving a chart kept after next with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and kept after after.",
     "A personal matter, Gullwing, which I do not have, officially, ninth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a kept-after-after shore in the west sea with a laterwright's bothy, and Cedar Quire will witness a kept-after-after berth properly. Will you take me to Latermere and watch me claim it?",
     "“Latermere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Latermere dock, captain, by the later stones. Ask me there — and mean it. Manners impeccable, keeping-after-after otherwise.”",
     "“What does a captain claim, ninth chapter?”",
     "“Her own keeping-after-after, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Latermere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the silver. “Latermere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Opal salt terraces, mirror pools, and Captain Odessa Rusk claiming her own kept-after-after berth under her own nameplate, witnessed by Cedar Quire, two crews, and every gull in the west sea. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Cedar refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Later Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and kept after after lit.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping-after-after. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping-after-after itself. “Captain, crew, rival, ally — kept after after, and mine.” The gulls applaud. Petal definitely taught them that."],
    "odessaLaterBerth","Odessa's Later Berth"))
];
function personal9Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal9SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal9Need(q){return q.id==="odessa"?10:16}
function personal9Begun(q){return q.id==="odessa"?11:17}
function personal9DoneStage(q){return q.id==="odessa"?12:18}
PERSONAL9.forEach(function(q){
  clearPoint19(q.start.x,q.start.y);
  clearPoint19(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal9Stage(q);
      if(!crewJoined19(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a ninth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a ninth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave10_odessa_aftermere")){
        showDialogue(q.title,["A ninth chapter waits here, captain — but Odessa's Aftermere shore leave comes first. Take the afternoon with her on the east terrace, chapter ten of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal9Need(q)){
        showDialogue(q.title,["A ninth chapter waits here, captain — but the eighth comes first. See "+q.crew.split(" ")[0]+"'s eighth personal matter through on Aftermere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal9DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping-after-after. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal9Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Latermere — "+q.resolve.label.replace("Personal IX: ","")+". The memory builds, like a chart, kept after after."]);
        return;
      }
      personal9SetStage(q,personal9Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal9Stage(q);
      if(!crewJoined19(q.crew)||st<personal9Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the ninth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal IX: ","")+"."]);
        return;
      }
      if(st>=personal9DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping-after-after. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal9SetStage(q,personal9DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests9=PERSONAL9;
L.personal9Stage=function(id){
  var q=PERSONAL9.filter(function(x){return x.id===id})[0];
  return q?personal9Stage(q):0;
};
function personal9Count(){
  return PERSONAL9.filter(function(q){
    return personal9Stage(q)>=personal9DoneStage(q)}).length;
}
L.personal9Count=personal9Count;

/* ---------- two new routes on the later run ---------------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="latermere"}))
    L.races.push({id:"latermere",name:"Aftermere → Latermere",from:"aftermere",to:"latermere",
      buoys:[[104,104],[76,108],[44,104]],rival:"Captain Odessa Rusk",speed:9.4,par:72,prize:2600,
      known:function(){return flag("latermereVisited")},
      gate:"Tenth-verse water — stand on Latermere first, in the far west sea."});
  if(!L.races.some(function(r){return r.id==="longlatermere"}))
    L.races.push({id:"longlatermere",name:"Latermere → Gulvane (the Long Later Run)",from:"latermere",to:"harbor",
      buoys:[[6,76],[24,58],[48,58]],rival:"Bex, first mate of the Knife",speed:9.5,par:60,prize:2500,
      known:function(){return flag("latermereVisited")},
      gate:"Tenth-verse water — stand on Latermere first, in the far west sea."});
}

/* ---------- the eighth rematch season ----------
   The whole roster is beaten seven times; now every rival on
   the board wants an eighth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH8_LADDER=[
  {id:"pell",name:"Old Pell",route:"keptmere",boost:.4,prize:800,
   line:"Eighth season, allegedly retired. Tendermere to Keptmere, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"nextmere",boost:.35,prize:950,
   line:"The next run, Gullwing, the way the seasons taught us. Buoys in order. No cutting the pale water."},
  {id:"odo",name:"Captain Odo Marr",route:"longnextmere",boost:.3,prize:1100,
   line:"The long next run, captain, and a coin left for safe returns. Buoys in order. The mint is watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"aftermere",boost:.25,prize:1250,
   line:"Nextmere to Aftermere, Gullwing. Buoys in order. Mind the kept-after-next margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"longaftermere",boost:.2,prize:1500,
   line:"The long after run, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longlatermere",boost:.15,prize:1850,
   line:"Captain's orders, Gullwing: eighth season, race you proper, no quarter, supper after. The long later run. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"latermere",boost:.1,prize:2400,
   line:"The eighth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Aftermere to Latermere, on kept-after-after water. Manners impeccable — canvas otherwise."}];
function rematch8Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch8Won(id){return flag("rematch8Win_"+id)}
function rematch8Count(){
  return REMATCH8_LADDER.filter(function(r){return rematch8Won(r.id)}).length;
}
function rematch8Unlocked(i){
  return flag("rematch7LadderDone")&&(i===0||rematch8Won(REMATCH8_LADDER[i-1].id));
}
function restoreRematch8Speed(){
  REMATCH8_LADDER.forEach(function(rung){
    var r=rematch8Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch8(i){
  var rung=REMATCH8_LADDER[i],route=rematch8Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Eighth Rematch Season",text:"A race is already on the water, captain. The season keeps after after — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch8Unlocked(i)){
    scene([{who:"The Eighth Rematch Season",text:flag("rematch7LadderDone")?
      "That rung is covered, captain: beat "+REMATCH8_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The eighth-season board is chalked but covered, captain: beat the whole rival roster in the eighth rematch season first — Pell to Odessa herself — and every rival on the board will want an eighth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Eighth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch8RaceActive",i+1);
  setNum("#rematch8RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch8RaceActive",0);
    restoreRematch8Speed();
    return false;
  }
  setTimeout(function(){
    toast("EIGHTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH8_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch8Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Eighth Rematch Season",text:"A race is already on the water, captain. The season keeps after after — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch7LadderDone")){
    scene([
      {who:"The Eighth Rematch Season",text:"The eighth-season board is chalked but covered, captain: beat the whole rival roster in the eighth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want an eighth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all seven times first, Gullwing. Then we queue up to lose to you properly an eighth time, one rung at a time, and I insist on going last, on kept-after-after water. Manners.”"}]);
    return;
  }
  var lines=["The eighth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, an eighth time, pays the Eighth Season Pennant. Odessa's final waits on Latermere — tenth-verse water.",
    "Rungs beaten: "+rematch8Count()+" / "+REMATCH8_LADDER.length];
  REMATCH8_LADDER.forEach(function(rung,i){
    var route=rematch8Route(rung);
    lines.push((rematch8Won(rung.id)?"⚓ ":rematch8Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch8Won(rung.id)?" · beaten":
      rematch8Unlocked(i)?" · uncovered":" · beat "+REMATCH8_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH8_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch8Won(rung.id)?" · beaten again for pride":"")+
        (rematch8Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch8Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH8_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch8(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps after after.”"]}});
  scene([{who:"The Eighth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:60.5,y:59.5,r:2.6,label:"The Eighth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch8Ladder()}},
  {map:"world",x:103.5,y:82.5,r:2.6,label:"The Eighth Rematch Season board — Aftermere",verb:"READ",
   fn:function(){openRematch8Ladder()}},
  {map:"world",x:4.5,y:101.5,r:2.6,label:"The Eighth Rematch Season board — Latermere",verb:"READ",
   fn:function(){openRematch8Ladder()}},
  {map:"world",x:3.5,y:96.5,r:2.3,label:"The Shore-to-Shore Regatta board — Latermere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:2.5,y:100.5,r:2.3,label:"The Regatta Season ladder — Latermere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint19(60.5,59.5);clearPoint19(103.5,82.5);clearPoint19(4.5,101.5);
clearPoint19(3.5,96.5);clearPoint19(2.5,100.5);
L.rematch8Ladder=REMATCH8_LADDER;
L.openRematch8Ladder=openRematch8Ladder;
L.startRematch8=startRematch8;
L.rematch8Count=rematch8Count;
L.rematch8Unlocked=rematch8Unlocked;

/* mirrorfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO19=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere"];
var _buyEntry19=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO19.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO19.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry19(e);
};
/* laterfin run opal off the Latermere dock */
var _onCatch19=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="latermere"&&caught!=="laterfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.laterfin=(P.inv.laterfin||0)+1;
    caught="laterfin";
    setTimeout(function(){
      toast("Caught: Laterfin!","Always arriving a breath late, opal as kept-after-after light. Noel pays ◆126 — or bake it with opalplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch19)_onCatch19(caught,zone);
};

/* ---------- the Still Water: the eleventh verse ----------
   On the eleventh listening, with the whole chord heard again,
   the tenth verse answered again, and the Unlatered
   silenced, the stillness asks for the answer in
   kept-after-after order — above, prism, gale, tide, and the
   rest left kept after after, on purpose. Listening, not
   killing; the mystery deepens and holds. */
var stillVerse11=null,stillVerse11Cooldown=0;
function stillVerse11Done(){return num("#stillVerse11Cycle")===ngCycle19()+1}
function stillVerse11Ready(){
  return ngCycle19()>=10&&L.chordWhole&&L.chordWhole()&&flag("stillVerse10Met")&&
    num("#stillVerse10Cycle")===ngCycle19()+1&&flag("latermereBoss")&&!stillVerse11Done();
}
var NOTE_ANSWER11=[
  {id:"above",label:"Answer with the above note first — first light, announced properly, kept after after.",color:"#ffd98a",freq:1046},
  {id:"prism",label:"Answer with the prism note — light, folded true.",color:"#b8e8e2",freq:784},
  {id:"gale",label:"Answer with the bell note — the gale, rung under water.",color:"#d8a8e8",freq:587},
  {id:"tide",label:"Answer with the tide note — G, warm as a held hand.",color:"#3aa8d8",freq:392}];
function stillVerse11Step(step){
  var want=NOTE_ANSWER11[step];
  var options=NOTE_ANSWER11.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in kept-after-after order — and the rest it is not asking for. Answer the four the way the kept-after-after shore answers a chart: above first, captain, laterward, and leave the rest kept after after. The crew holds its breath in harmony, kept after after.":
    "Note "+(step+1)+" of four, in kept-after-after order. The stillness leans closer, the way a harbor leans toward a bell it has heard ten times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse11Finale()},60);return null}
          setTimeout(function(){scene([stillVerse11Step(step+1)])},60);
          return["True, in kept-after-after order. The ring under the Gullwing brightens at the edges, like a chart learning what it left kept after after."];
        }
        setTimeout(function(){scene([stillVerse11Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a mirror rung in the tenth listening's order. Maren, quietly: “Above, prism, gale, tide, captain. Kept-after-after order, laterward — and the rest left kept after after. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse11(){
  if(stillVerse11||!stillVerse11Ready())return false;
  stillVerse11={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the eleventh verse is this listening's answer; the earlier
     verses will keep after after for another listening */
  setNum("#leviathanCycle",ngCycle19()+1);
  setNum("#stillVerse11Visits",num("#stillVerse11Visits")+1);
  [1046,784,587].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still an eleventh time — not calm, still, the way a room goes still when someone in it starts listening for the eleventh time. The Gullwing's wake stops braiding, kept after after. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left kept after after around them."},
    {who:"Maren Quill",text:"Captain. I charted this water ten times and called the chart finished ten times. The eleventh listening disagrees, in opal ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will keep after after after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in kept-after-after order. Whatever it is, it listened to the whole chord ten times and would like to hear it the way the kept-after-after shore hears a chart. On purpose. From us."}];
  if(flag("latermereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in kept-after-after order. Some audiences are not announced to. Some audiences are answered — eleven times, and left the keeping-after-after of their own."});
  lines.push(stillVerse11Step(0));
  scene(lines);
  return true;
}
function stillVerse11Finale(){
  scene([
    {who:"The Still Water",text:"Above. Prism. Gale. Tide. The four rings under the Gullwing close into one, kept after after, and the rest stay open, kept after after, the way a mirror stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard eleven times."},
    {who:"The Listener",text:"...You hear it too, then. Eleven times. Not waking. Not sleeping. Listening back — and now, keeping after after. Little sword-bearer. Little crew. When the chart runs out an eleventh time, what will you keep after after after? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the eleventh time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse11Withdraw()},50);return null}},
      {label:"Leave the rest kept after after, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse11Complete("keptafter")},50);return null}},
      {label:"“Our names, captain and crew, kept after after.”",
       effect:function(){setTimeout(function(){stillVerse11Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse11Complete("silence")},50);return null}}]}]);
}
function stillVerse11Withdraw(){
  stillVerse11=null;stillVerse11Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, kept after after. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the eleventh time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping-after-after and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In kept-after-after order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse11Complete(how){
  var first=!flag("stillVerse11Met");
  setFlag("stillVerse11Met");
  setNum("#stillVerse11Cycle",ngCycle19()+1);
  setNum("#stillVerse11Answer",how==="keptafter"?1:how==="names"?2:3);
  stillVerse11={t:0,phase:"afterglow"};
  var gold=first?2500:1250;
  gainGold(gold,ship.x,ship.y);gainXp(first?460:230,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff19(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff19("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.eleventhVerse=true;
    rewardLine=" The Eleventh Verse is yours — MENU → GEAR.";
  }
  if(how==="keptafter")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [1046,784,587,392].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#d8a8e8",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptafter:[{who:"The Still Water",text:"Four notes go into the keeping-after-after in Maren's careful hand, and the rest stays kept after after, together, kept after after — and under the hull, vast and unhurried, something harmonizes around the gap, the way a mirror harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, nineteen shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping-after-after in Maren's careful hand — captain and crew, berth by berth, kept after after — and under the hull, vast and unhurried, something harmonizes, kept after after, the way an eleventh keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, nineteen shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, kept after after, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, nineteen shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — eleven times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping-after-after keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in kept-after-after order, and it asked us a question back, and nobody can prove a word of it. Lumen's kettle. Odile's kettle. Alba's kettle. Berta's kettle. Mabel's kettle. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Eleven times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE ELEVENTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse11Ready=stillVerse11Ready;
L.startStillVerse11=startStillVerse11;
L.stillVerse11State=function(){return stillVerse11};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc19=0;
var _updatePlayer19=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the nineteenth shore's road, like
     every other shore's: later-echoes sleep again, the
     Unlatered sleeps again. The keeping-after-after itself —
     stillVerse10Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#latermereCycleSeen")!==ngCycle19()){
    setNum("#latermereCycleSeen",ngCycle19());
    ["latermereVisited","enteredLaterward","echoesLaterDone","latermereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoLater",0);
  }
  if(stillVerse11Cooldown>0)stillVerse11Cooldown-=dt;
  if(stillVerse11&&stillVerse11.phase==="afterglow"){
    stillVerse11.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#d8a8e8",3,1.2,1.1,.1,-.6);
    if(stillVerse11.t>26)stillVerse11=null;
  }
  /* the eleventh verse takes this listening's Still Water once
     the tenth verse has been answered again */
  if(stillVerse11Ready()&&stillVerse11Cooldown<=0&&!stillVerse11&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse11();
  }
  _updatePlayer19(dt);
  if(!P.started)return;
  tickAcc19+=dt;
  if(tickAcc19>=.5){
    tickAcc19=0;
    /* an eighth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch8=Math.round(num("#rematch8RaceActive"));
    if(activeRematch8>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH8_LADDER[activeRematch8-1];
      setNum("#rematch8RaceActive",0);
      restoreRematch8Speed();
      if(rung&&num("#raceWins")>num("#rematch8RaceWins0")){
        var firstWin=!rematch8Won(rung.id);
        if(firstWin){
          setFlag("rematch8Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(64,P.x,P.y);
          aff19("Wren Halloway",1);
          if(rung.id==="odessa")aff19("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Eighth Rematch Season",text:"Rung "+activeRematch8+" of "+REMATCH8_LADDER.length+" chalks itself in opal and sea-glass: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch8Count()+" / "+REMATCH8_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("EIGHTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch8+" / "+REMATCH8_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("EIGHTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps after after your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("EIGHTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps after after the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten an eighth time in order */
    if(rematch8Count()>=REMATCH8_LADDER.length&&!flag("rematch8LadderDone")&&!uiOpen){
      setFlag("rematch8LadderDone");
      P.ownedGear.eighthSeasonPennant=true;
      aff19("Odessa Rusk",3);aff19("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Eighth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten an eighth time in order on newer water. The Eighth Season Pennant flies, opal and sea-glass, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the eighth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, kept after after.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE EIGHTH SEASON","The Eighth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter ten, complete: six afternoons */
    if(leave10Count()>=6&&!flag("leave10Done")&&!uiOpen){
      setFlag("leave10Done");
      P.ownedGear.tenthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter ten",text:"An opal salt terrace, a silver terrace, a tomorrow terrace, an amber terrace, an east terrace, and an opal green — six afternoons, ten chapters each, every choice landed kindly on the kept-after-after shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Tenth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept after after."}],
        function(){updateObjective();
          toast("THE TENTH AFTERNOON","All six chapter-ten shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal ninth chapters, complete: five matters, witnessed */
    if(personal9Count()>=5&&!flag("personal9Done")&&!uiOpen){
      setFlag("personal9Done");
      P.ownedGear.ninthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, ninth chapters",text:"A later, an atlas, a spring, a standard, and a berth — five personal matters, nine chapters each, every choice landed kindly on the kept-after-after shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Ninth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept after after."}],
        function(){updateObjective();
          toast("THE NINTH CHAPTER","All five ninth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse10Met")&&!flag("latermereVisited")&&
         !flag("latermereAnnounced")&&P.mode==="sail"){
        setFlag("latermereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the west sea west of Sothmere, north of Vaelmere, the later current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Latermere, the Kept-After-After Shore. Nineteenth shore. Opal salt terraces, opalplum terraces, and a deep of eleven later-echoes."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would keep after after, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels kept after after. And captain: chapter ten of shore leave and our ninth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse11Ready()&&num("#stillVerse11AnnouncedCycle")!==ngCycle19()+1&&
               P.mode==="sail"){
        setNum("#stillVerse11AnnouncedCycle",ngCycle19()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still an eleventh time — kept after after, if a stillness can be kept after after. The whole chord is whole an eleventh time, the tenth verse answered again, and something under that stillness is listening for the eleventh verse, in kept-after-after order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer kept after after. Together, as always. Quietly. In kept-after-after order."}],
          function(){updateObjective()});
      }else if(flag("rematch7LadderDone")&&!flag("rematch8Announced")&&
               P.mode==="sail"){
        setFlag("rematch8Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten seven times, and every rival on the board wants an eighth season! The eighth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Aftermere, and Latermere, Gullwing. I go last, obviously, on kept-after-after water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
