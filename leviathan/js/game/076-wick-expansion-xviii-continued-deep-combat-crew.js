/* Leviathan game script 076 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XVIII, continued — Deep combat, crew shore
   leave chapter nine, crew personal quests eighth chapters,
   the seventh rematch season against the whole rival
   roster, and the tenth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff18(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed18(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle18(){return L.ngCycle?L.ngCycle():0}
function odessaSettled18(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint18(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined18(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled18();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled18();
}

/* ---------- combat: kinds, the Unaftered, Tenth Keeping -- */
var KIND18=L.kind18;
function addKind18(kind,map,x,y,scale){
  var base=(kind==="afterwraith"||kind==="unaftered")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="afterwraith"?250:270)*(scale||1));
  return e;
}
var bossWarnAt18=0;
var _damageEnemy18=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unaftered"&&!flag("echoesAfterDone")){
    if(performance.now()-bossWarnAt18>4000){
      bossWarnAt18=performance.now();
      toast("It does not stir",
        "The Unaftered sleeps until the ten after-echoes stand rung in order — three, seven, one, nine, five, ten, two, eight, four, six.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy18(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unaftered"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNAFTERED OPENS THE TENTH KEEPING":"THE UNAFTERED CRACKS LIKE SILVER GLASS",
          frac>0.5?"After wraiths answer the tenth keeping!":"One more breath, captain — finish the tenth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#c8d8f2",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind18("afterwraith","afterward",14,10,1.3);
          addKind18("afterwraith","afterward",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy18=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND18[e.kind]){
    var k=KIND18[e.kind];
    e.dead=e.kind==="unaftered"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#c8d8f2":"#d8e4f8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"silverplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unaftered"&&!flag("aftermereBoss")){
      setFlag("aftermereBoss");
      aff18("Wren Halloway",3);aff18("Maren Quill",3);aff18("Tova Renn",2);aff18("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff18("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unaftered",text:"...THE CREW... IS... KEPT AFTER NEXT... IN THE KEPT-AFTER-NEXT SHORE... THE TENTH KEEPING... IS... WHOLE..."},
        {who:"The Afterward Deep",text:"The great silver of its body cracks along a seam of apricot, and the inside of the keeping-after-next lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, and one new shore kept after next in silver ink, in sight of Frostmere."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next — and in what was kept after next. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Eighteen shores, six berths, one chord, heard nine times. There is one verse left, little sword-bearer: the Still Water is listening for it, in kept-after-next order."},
        {who:"Wren Halloway",text:"Together, as always. Take the After Orb, captain, and the Tenth Keeping Blade — then Odile's kettle, Alba's kettle, Berta's kettle, Mabel's kettle, Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the eighteenth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, KEPT AFTER NEXT","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next — and the keeping-after-next kept around them, announced in silver ink.",7600)})},600);
    }
    return;
  }
  _killEnemy18(e);
};
var _castSpell18=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="after"){_castSpell18();return}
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
      damageEnemy(e,Math.round(rand(62,76))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#c8d8f2",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(30);restoreMp(14);
  if(L.addCharge)L.addCharge(12);
  toast("THE TENTH KEEPING","Everything kept after next shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unaftered sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova18={phase:"idle",t:3,x:0,y:0};
var _updateEnemies18=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unaftered"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesAfterDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unaftered"&&e.hp>0&&!flag("echoesAfterDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies18(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova18.phase="idle";nova18.t=3;return}
  nova18.t-=dt;
  if(nova18.phase==="idle"&&nova18.t<=0){
    nova18.phase="warn";nova18.t=1.15;
    nova18.x=P.x;nova18.y=P.y;
    dmgNumber(nova18.x,nova18.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova18.phase==="warn"&&nova18.t<=0){
    nova18.phase="idle";nova18.t=rand(3.4,4.8);
    spawnBurst(nova18.x,nova18.y-.4,"#c8d8f2",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova18.x,nova18.y)<1.9){
      hurtPlayer(rand(37,46),nova18.x,nova18.y);
      toast("The tenth keeping lands!","It has your address, captain — kept after next. Keep moving.");
    }else dmgNumber(nova18.x,nova18.y-1.8,"missed","xp");
  }
};
L.nova18State=function(){return nova18};
var _openChest18=openChest;
openChest=function(c){
  if((c.loot.orb==="after"||c.loot.gear==="tenthKeepingBlade")&&!flag("echoesAfterDone")){
    SFX.deny();
    showDialogue("The after reliquary",["No lock, no keyhole — ten shell-shaped hollows in the lid, silver and apricot. The after-echoes are waiting, in the order the shore remembers."]);
    return;
  }
  _openChest18(c);
};

/* Odessa answers the Unaftered too */
var ally18=null,ally18CooldownUntil=0,ally18Summoned=false;
function bossNear18(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unaftered"||e.map!==P.map||e.hp<=0||!flag("echoesAfterDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa18=L.summonOdessa;
function summonOdessa18(){
  var boss=bossNear18();
  if(!boss||!flag("rivalAlly"))return _summonOdessa18();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally18){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally18Summoned||performance.now()<ally18CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally18Summoned=true;
  ally18CooldownUntil=performance.now()+90000;
  var odessa=npcNamed18("Odessa Rusk");
  ally18={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally18.x,ally18.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,82+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unaftered. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa18;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear18()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa18();
  }
},true);
var _ensureHUD18=ensureHUD;
ensureHUD=function(){
  _ensureHUD18();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden18Hook){
    b.dataset.warden18Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear18()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa18();
      }
    },true);
  }
};
L.ally18State=function(){return ally18};
L.bossNear18=bossNear18;

/* the full crew, kept after next: the Tenth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="tenthkeeping"}))
  L.combos.push({id:"tenthkeeping",name:"The Tenth Keeping",crew:"the full crew",cost:90,color:"#c8d8f2",
    desc:"Six berths, one keeping-after-next shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("aftermereBoss")&&odessaSettled18()},
    hint:"Silence the Unaftered below Aftermere, with Odessa settled one way or the other."});
function tenthKeepingSelected18(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="tenthkeeping"&&sel.unlocked());
}
function triggerTenthKeeping18(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="tenthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the tenth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(66,78))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(28);
  toast("THE TENTH KEEPING","Six berths, one keeping-after-next: “Kept after next — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo18=L.triggerCombo;
L.triggerCombo=function(){
  if(tenthKeepingSelected18())return triggerTenthKeeping18();
  return _triggerCombo18();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&tenthKeepingSelected18()){
    e.preventDefault();e.stopPropagation();audio();triggerTenthKeeping18();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&tenthKeepingSelected18()){
    e.preventDefault();e.stopPropagation();audio();triggerTenthKeeping18();
  }
},true);

/* ---------- crew shore leave, chapter nine ----------
   The crew, ashore a ninth time, further along still: each
   scene asks for chapter eight first, and pays regard for
   having come back eight times. */
var SHORE_LEAVE9=[
  {id:"wren_aftermere",x:101.5,y:80.5,crew:"Wren Halloway",needs:"leave8_wren_nextmere",
   needsWhere:"Wren on the Nextmere tomorrow meadow",
   label:"Shore leave IX: Wren, silver lagoon",
   lines:function(){return[
     {who:"Silver lagoon, Aftermere",text:"Wren is haggling with Jory over silverplums with the seriousness of a treaty negotiation. Jory is losing on purpose. Some things travel every shore, and chapter nine is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter nine rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings and nexts all allowed. We used to race to a fountain. Look at us now — eighteen shores, and this one is in sight of Frostmere. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆65)",
        effect:function(){
          if(P.gold<65)return["Your purse disagrees. Jory presses two silverplums on you anyway. “For the crew,” he says. “Pay me in stories.” (+2 Silverplums, somehow)"];
          P.gold-=65;if(P.inv.silverplum!=null)P.inv.silverplum+=3;aff18("Wren Halloway",2);updateHUD();
          return["Jory wraps the basket like a christening. Wren eats a silverplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter nine.” (+3 Silverplums)"]}},
       {label:"“Race you to the after-echoes. Loser carries the plums.”",
        effect:function(){aff18("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in ten stands. You carry the plums. The kept-after-next shore applauds nobody in particular."]}},
       {label:"Sit by the lagoon and watch the light keep after next a while.",
        effect:function(){aff18("Wren Halloway",1);healPlayer(28);
          return["Reed rows, kettle smoke, a pool holding stars at noon, and Frostmere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Eighteen shores. So are we.”"]}}]}]}},
  {id:"maren_nextmere",x:60.5,y:80.5,crew:"Maren Quill",needs:"leave8_maren_keptmere",
   needsWhere:"Maren on the Keptmere amber terrace",
   label:"Shore leave IX: Maren, tomorrow terrace",
   lines:function(){return[
     {who:"Tomorrow terrace, Nextmere",text:"Maren is copying the bell rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, nine chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next — and a shore in the east sea that nobody charted at all, because it was kept after next. Progress, captain. What does the deep sound like to you, here, in the mint?",choice:[
       {label:"“Like a question, finally answered back. Nine times.”",
        effect:function(){aff18("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in kept-next order. That's the whole arrangement, kept after next.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff18("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff18("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The rain pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_keptmere",x:33.5,y:66.5,crew:"Tova Renn",needs:"leave8_tova_tendermere",
   needsWhere:"Tova on the Tendermere hearth green",
   label:"Shore leave IX: Tova, amber terrace",
   lines:function(){return[
     {who:"Amber terrace, Keptmere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a ninth time."},
     {who:"Tova Renn",text:"Warm terrace, warm lanterns, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter nine?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff18("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Odile says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept after next.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff18("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, and now the shell keeps after.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff18("Tova Renn",1);healPlayer(28);
          return["Orchard turns. Kettle sings. Some shore leave is just being warm, together, in the amber."]}}]}]}},
  {id:"briony_tendermere",x:66.5,y:74.5,crew:"Ser Briony Hart",needs:"leave8_briony_bloomfall",
   needsWhere:"Briony on the Bloomfall blossom terrace",
   label:"Shore leave IX: Briony, hearth terrace",
   lines:function(){return[
     {who:"Hearth terrace, Tendermere",text:"Briony stands below the orchard rows with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter nine."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, and the shell kept it after. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff18("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the orchard. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff18("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff18("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The orchard pretends not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_nextmere",x:67.5,y:80.5,crew:"Odessa Rusk",needs:"leave8_odessa_keptmere",
   needsWhere:"Odessa on the Keptmere west terrace",
   label:"Shore leave IX: Odessa, Nextmere east terrace",
   lines:function(){return[
     {who:"East terrace, Nextmere",text:"Odessa Rusk is leaving a chart kept next with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, nine chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter nine: no tolls, no duels, no charting anything that hums — except this shore, which the deep left kept next for us, and the one in the east sea, which it left kept after next. Alba's kitchen is arguing with the dawnpear terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Alba's rules.”",
        effect:function(){aff18("Odessa Rusk",2);healPlayer(30);
          return["Nextfin, dawnpear, two crews arguing about whose captain eats first until Alba settles it with a spoon and leaves the count exactly as written. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept after next.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff18("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Wisp taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the mint.",
        effect:function(){aff18("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the mint of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_aftermere",x:107.5,y:80.5,crew:"the full crew",needs:"leave8_crew_nextmere",
   needsWhere:"the full crew on the Nextmere tomorrow green",
   label:"Shore leave IX: the full crew, silver green",
   lines:function(){return[
     {who:"Silver green, Aftermere",text:"Six mugs from Odile, ink-dark pools holding stars at noon, silverplums on the lagoon wall, and the Afterward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping-after-next, with Frostmere on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, and kept after next. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff18("Wren Halloway",2);aff18("Maren Quill",1);aff18("Tova Renn",1);aff18("Ser Briony Hart",1);aff18("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept after next,” Odessa adds, and raises her mug to the kept-after-next shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, eighteen shores' worth of nerve.”",
        effect:function(){aff18("Tova Renn",2);aff18("Ser Briony Hart",1);aff18("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the kept-after-next part of the chart.",
        effect:function(){aff18("Maren Quill",2);aff18("Wren Halloway",1);aff18("Odessa Rusk",1);
          return["“To the keeping-after-next,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Tansy definitely taught them that."]}}]}]}}
];
SHORE_LEAVE9.forEach(function(sl){
  clearPoint18(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined18(sl.crew)){
        showDialogue("Shore leave, chapter nine",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter nine",[
          "Chapter nine asks for chapter eight first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave9_"+sl.id)){
        showDialogue("Shore leave, chapter nine",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps after next. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave9_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave9=SHORE_LEAVE9;
function leave9Count(){
  return SHORE_LEAVE9.filter(function(sl){return flag("leave9_"+sl.id)}).length;
}
L.leave9Count=leave9Count;

/* ---------- crew personal quests, eighth chapters ----------
   Each asks for the seventh chapter first, begins where that
   choice landed on Nextmere, and resolves on Aftermere, the
   eighteenth shore. Stage rides the same q.talk counter:
   14 = seventh chapter done, 15 = eighth begun, 16 = eighth
   done. Odessa's eighth chapter asks for her Nextmere shore
   leave and rides its own counter, so her seventh chapter is
   never un-written. */
function personal8Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff18(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff18(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff18(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff18(crew,3);P.ownedGear[gearId]=true;gainXp(64,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff18(crew,3);P.ownedGear[gearId]=true;gainXp(64,P.x,P.y);healPlayer(34);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff18(crew,3);P.ownedGear[gearId]=true;gainXp(64,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL8=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's After",gear:"wrenAfter",
   start:{x:69.5,y:84.5,label:"Personal VIII: Wren, Nextmere dock"},
   resolve:{x:115.5,y:80.5,label:"Personal VIII: Wren, Aftermere dock"}},
   personal8Lines("Wren Halloway","Nextmere dock, the Kept-Next Shore","Aftermere dock, the Kept-After-Next Shore",
    ["Wren is turning a silver echo-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, and a next. The handwriting is hers, kept after next. The token is lit, on purpose, which is new again.",
     "I left the next, captain. Now there's a shore in the east sea that exists because the deep asked what we would keep after next, and Odile keeps a shell for sailors coming home afterward. I want to leave an after properly — not to him, not from me. For whoever sails after after. Will you take me to Aftermere?",
     "“Aftermere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Aftermere dock, captain, by the after stones. Ask me there — and mean it.”",
     "“What after does a scout leave?”",
     "“A lit one, finally.” She grins, wobbly at the edges. “Aftermere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the mint a while first.",
     "Gulls, mint light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Aftermere, then. When you're ready. I almost am.”"],
    ["Silver-reed lagoons, ink-dark pools, and Wren reading a silver echo-token aloud to the east sea. The reed rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Frostmere watching.",
     "...Huh. Kept after next, I think. Captain — what does it say, for the record? I wrote it three ways and Odile refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the after, captain. Wren's After — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Aftermere, for whoever sails after after.”",
     "She sets it by Odile's shell, and keeps the copy for the ship. “For the next captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the after agrees. Especially the after.”"],
    "wrenAfter","Wren's After")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's After Atlas",gear:"marenAfterAtlas",
   start:{x:65.5,y:82.5,label:"Personal VIII: Maren, Nextmere terrace"},
   resolve:{x:111.5,y:78.5,label:"Personal VIII: Maren, Aftermere terrace"}},
   personal8Lines("Maren Quill","Tomorrow terrace, Nextmere","Silver terrace, Aftermere",
    ["Maren is copying the finished keeping-next into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping in a careful hand. After it, one more page — kept after next in silver ink that is not hers, with a shore in the east sea.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, and the keeping-next for one after that. Now the deep has left my atlas kept after next. Alder Quire keeps the afterwright's bothy on Aftermere. I want the atlas finished properly — nextwright to afterwright. Will you take me?",
     "“Aftermere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Silver terrace, captain. Lantern lit, chart open, keeping-after-next coming. That's the whole arrangement.”",
     "“Ready to be left kept after next by the deep?”",
     "“The rule was a keeper stays.” She looks at the silver ink, then at you. “Then a captain asked, eight times. Aftermere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The mint ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping-after-next, and the last margin.”"],
    ["Alder Quire's reed-cloth covers the terrace stones, silver ink and white saltglass in a careful hand. Maren opens the atlas to the kept-after-next page and waits, pen ready, lantern lit against a keeping-after-next that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one kept-after-next line. What do I write under Aftermere?",
     "“Here be listening — kept after next, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, kept after next.' Alder pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be afterward, if you sail it right.”",
     "“Afterward.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping-after-next from inside it, in sight of Frostmere. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails after after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping-after-nexts are the next crew's,” Maren says, smiling."],
    "marenAfterAtlas","Maren's After Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's After Spring",gear:"tovaAfterSpring",
   start:{x:64.5,y:86.5,label:"Personal VIII: Tova, Nextmere south terrace"},
   resolve:{x:110.5,y:82.5,label:"Personal VIII: Tova, Aftermere south terrace"}},
   personal8Lines("Tova Renn","South terrace, Nextmere","South terrace, Aftermere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in mint light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping-after-next.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, and my next here, captain. Now I want the kept-after-next shore: ink-dark pool, reed rows, no ice anywhere in the story. Aftermere. Will you take me?",
     "“Aftermere's ink-dark pool. Warmest keeping-after-next we know.”",
     "“Kept-after-next shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping-after-next does it with me.” She grins into the steam. “Aftermere, captain. Defrosting in the east sea this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, mint light, nine notes breathing in. “Aftermere next, captain. The ink-dark pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, silverplums on the wall, reed rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping-after-next, entirely.",
     "Ask me properly, captain. Warm water, kept-after-next shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping-after-next.”",
     "“Staying by choice is different.” She raises a mug Odile left on the stones. “Odile says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept after next to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, silver light, nine notes breathing in. Some answers are just being warm, together, in the keeping-after-next."],
    "tovaAfterSpring","Tova's After Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's After Standard",gear:"brionyAfterStandard",
   start:{x:63.5,y:85.5,label:"Personal VIII: Briony, Nextmere green"},
   resolve:{x:109.5,y:81.5,label:"Personal VIII: Briony, Aftermere green"}},
   personal8Lines("Ser Briony Hart","Tomorrow green, Nextmere","Silver green, Aftermere",
    ["Briony is reading the tomorrow meadows the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a silver ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the ninth note itself. Now there is an eighteenth shore keeping the keeping-after-next in after-echoes, in the east sea, and a herald should announce her crew there too — properly, within sight of Frostmere. Will you take me?",
     "“Aftermere's silver green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Silver green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, kept after next.” No deliberation at all. “Six berths, eighteen shores, one chord. Silver green, captain. Let the keeping-after-next hear it.”",
     "Watch the mint a while first.",
     "Mint, bell light, slow time below. “Three hundred years of weather,” Briony says. “Now Aftermere, and an announcement in the east sea.”"],
    ["Silver-reed lagoons, white saltglass, and the reed rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping-after-next itself. Who are we, for the record — kept after next?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in nine notes. “The crew of the Gullwing — six berths, eighteen shores, one chord — together, as always!” She ties the silver ribbon to your satchel.",
     "“Listeners. Above, below, and kept after next, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Frostmere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, and in the keeping-after-next, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, kept after next!” The banners at home will hear about this. So will the keeping-after-next."],
    "brionyAfterStandard","Briony's After Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's After Berth",gear:"odessaAfterBerth",
   start:{x:70.5,y:82.5,label:"Personal VIII: Odessa, Nextmere dock"},
   resolve:{x:116.5,y:78.5,label:"Personal VIII: Odessa, Aftermere dock"}},
   personal8Lines("Captain Odessa Rusk","Nextmere dock, the Kept-Next Shore","Aftermere dock, the Kept-After-Next Shore",
    ["Odessa Rusk is leaving a chart kept next with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and kept after next.",
     "A personal matter, Gullwing, which I do not have, officially, eighth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a kept-after-next shore in the east sea with an afterwright's bothy, and Alder Quire will witness a kept-after-next berth properly. Will you take me to Aftermere and watch me claim it?",
     "“Aftermere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Aftermere dock, captain, by the after stones. Ask me there — and mean it. Manners impeccable, keeping-after-next otherwise.”",
     "“What does a captain claim, eighth chapter?”",
     "“Her own keeping-after-next, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Aftermere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the mint. “Aftermere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Silver-reed lagoons, ink-dark pools, and Captain Odessa Rusk claiming her own kept-after-next berth under her own nameplate, witnessed by Alder Quire, two crews, and every gull in the east sea. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Alder refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's After Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and kept after next lit.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping-after-next. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping-after-next itself. “Captain, crew, rival, ally — kept after next, and mine.” The gulls applaud. Tansy definitely taught them that."],
    "odessaAfterBerth","Odessa's After Berth"))
];
function personal8Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal8SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal8Need(q){return q.id==="odessa"?8:14}
function personal8Begun(q){return q.id==="odessa"?9:15}
function personal8DoneStage(q){return q.id==="odessa"?10:16}
PERSONAL8.forEach(function(q){
  clearPoint18(q.start.x,q.start.y);
  clearPoint18(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal8Stage(q);
      if(!crewJoined18(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for an eighth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for an eighth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave9_odessa_nextmere")){
        showDialogue(q.title,["An eighth chapter waits here, captain — but Odessa's Nextmere shore leave comes first. Take the afternoon with her on the east terrace, chapter nine of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal8Need(q)){
        showDialogue(q.title,["An eighth chapter waits here, captain — but the seventh comes first. See "+q.crew.split(" ")[0]+"'s seventh personal matter through on Nextmere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal8DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping-after-next. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal8Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Aftermere — "+q.resolve.label.replace("Personal VIII: ","")+". The memory builds, like a chart, kept after next."]);
        return;
      }
      personal8SetStage(q,personal8Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal8Stage(q);
      if(!crewJoined18(q.crew)||st<personal8Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the eighth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal VIII: ","")+"."]);
        return;
      }
      if(st>=personal8DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping-after-next. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal8SetStage(q,personal8DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests8=PERSONAL8;
L.personal8Stage=function(id){
  var q=PERSONAL8.filter(function(x){return x.id===id})[0];
  return q?personal8Stage(q):0;
};
function personal8Count(){
  return PERSONAL8.filter(function(q){
    return personal8Stage(q)>=personal8DoneStage(q)}).length;
}
L.personal8Count=personal8Count;

/* ---------- two new routes on the after run ---------------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="aftermere"}))
    L.races.push({id:"aftermere",name:"Nextmere → Aftermere",from:"nextmere",to:"aftermere",
      buoys:[[88,73],[102,73]],rival:"Captain Odessa Rusk",speed:9.2,par:34,prize:2250,
      known:function(){return flag("aftermereVisited")},
      gate:"Ninth-verse water — stand on Aftermere first, in the east sea."});
  if(!L.races.some(function(r){return r.id==="longaftermere"}))
    L.races.push({id:"longaftermere",name:"Aftermere → Gulvane (the Long After Run)",from:"aftermere",to:"harbor",
      buoys:[[104,60],[84,58]],rival:"Bex, first mate of the Knife",speed:9.3,par:40,prize:2300,
      known:function(){return flag("aftermereVisited")},
      gate:"Ninth-verse water — stand on Aftermere first, in the east sea."});
}

/* ---------- the seventh rematch season ----------
   The whole roster is beaten six times; now every rival on
   the board wants a seventh season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH7_LADDER=[
  {id:"pell",name:"Old Pell",route:"tendermere",boost:.4,prize:700,
   line:"Seventh season, allegedly retired. Bloomfall to Tendermere, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"keptmere",boost:.35,prize:850,
   line:"The kept run, Gullwing, the way the seasons taught us. Buoys in order. No cutting the pale water."},
  {id:"odo",name:"Captain Odo Marr",route:"longkeptmere",boost:.3,prize:1000,
   line:"The short kept run, captain, and a coin left for safe returns. Buoys in order. The amber is watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"nextmere",boost:.25,prize:1150,
   line:"Keptmere to Nextmere, Gullwing. Buoys in order. Mind the kept-next margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"longnextmere",boost:.2,prize:1400,
   line:"The long next run, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longaftermere",boost:.15,prize:1700,
   line:"Captain's orders, Gullwing: seventh season, race you proper, no quarter, supper after. The long after run. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"aftermere",boost:.1,prize:2250,
   line:"The seventh season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Nextmere to Aftermere, on kept-after-next water. Manners impeccable — canvas otherwise."}];
function rematch7Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch7Won(id){return flag("rematch7Win_"+id)}
function rematch7Count(){
  return REMATCH7_LADDER.filter(function(r){return rematch7Won(r.id)}).length;
}
function rematch7Unlocked(i){
  return flag("rematch6LadderDone")&&(i===0||rematch7Won(REMATCH7_LADDER[i-1].id));
}
function restoreRematch7Speed(){
  REMATCH7_LADDER.forEach(function(rung){
    var r=rematch7Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch7(i){
  var rung=REMATCH7_LADDER[i],route=rematch7Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Seventh Rematch Season",text:"A race is already on the water, captain. The season keeps after next — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch7Unlocked(i)){
    scene([{who:"The Seventh Rematch Season",text:flag("rematch6LadderDone")?
      "That rung is covered, captain: beat "+REMATCH7_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The seventh-season board is chalked but covered, captain: beat the whole rival roster in the sixth rematch season first — Pell to Odessa herself — and every rival on the board will want a seventh season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Seventh Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch7RaceActive",i+1);
  setNum("#rematch7RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch7RaceActive",0);
    restoreRematch7Speed();
    return false;
  }
  setTimeout(function(){
    toast("SEVENTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH7_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch7Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Seventh Rematch Season",text:"A race is already on the water, captain. The season keeps after next — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch6LadderDone")){
    scene([
      {who:"The Seventh Rematch Season",text:"The seventh-season board is chalked but covered, captain: beat the whole rival roster in the sixth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a seventh season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all six times first, Gullwing. Then we queue up to lose to you properly a seventh time, one rung at a time, and I insist on going last, on kept-after-next water. Manners.”"}]);
    return;
  }
  var lines=["The seventh rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a seventh time, pays the Seventh Season Pennant. Odessa's final waits on Aftermere — ninth-verse water.",
    "Rungs beaten: "+rematch7Count()+" / "+REMATCH7_LADDER.length];
  REMATCH7_LADDER.forEach(function(rung,i){
    var route=rematch7Route(rung);
    lines.push((rematch7Won(rung.id)?"⚓ ":rematch7Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch7Won(rung.id)?" · beaten":
      rematch7Unlocked(i)?" · uncovered":" · beat "+REMATCH7_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH7_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch7Won(rung.id)?" · beaten again for pride":"")+
        (rematch7Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch7Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH7_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch7(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps after next.”"]}});
  scene([{who:"The Seventh Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:60.5,y:59.5,r:2.6,label:"The Seventh Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch7Ladder()}},
  {map:"world",x:56.5,y:87.5,r:2.6,label:"The Seventh Rematch Season board — Nextmere",verb:"READ",
   fn:function(){openRematch7Ladder()}},
  {map:"world",x:102.5,y:82.5,r:2.6,label:"The Seventh Rematch Season board — Aftermere",verb:"READ",
   fn:function(){openRematch7Ladder()}},
  {map:"world",x:101.5,y:77.5,r:2.3,label:"The Shore-to-Shore Regatta board — Aftermere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:100.5,y:81.5,r:2.3,label:"The Regatta Season ladder — Aftermere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint18(60.5,59.5);clearPoint18(56.5,87.5);clearPoint18(102.5,82.5);
clearPoint18(101.5,77.5);clearPoint18(100.5,81.5);
L.rematch7Ladder=REMATCH7_LADDER;
L.openRematch7Ladder=openRematch7Ladder;
L.startRematch7=startRematch7;
L.rematch7Count=rematch7Count;
L.rematch7Unlocked=rematch7Unlocked;

/* wakefoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO18=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere"];
var _buyEntry18=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO18.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO18.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry18(e);
};
/* afterfin run silver off the Aftermere dock */
var _onCatch18=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="aftermere"&&caught!=="afterfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.afterfin=(P.inv.afterfin||0)+1;
    caught="afterfin";
    setTimeout(function(){
      toast("Caught: Afterfin!","Always arriving a breath late, silver as kept-after-next light. Jory pays ◆118 — or bake it with silverplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch18)_onCatch18(caught,zone);
};

/* ---------- the Still Water: the tenth verse ----------
   On the tenth listening, with the whole chord heard again,
   the ninth verse answered again, and the Unaftered
   silenced, the stillness asks for the answer in
   kept-after-next order — gale, above, tide, prism, and the
   rest left kept after next, on purpose. Listening, not
   killing; the mystery deepens and holds. */
var stillVerse10=null,stillVerse10Cooldown=0;
function stillVerse10Done(){return num("#stillVerse10Cycle")===ngCycle18()+1}
function stillVerse10Ready(){
  return ngCycle18()>=9&&L.chordWhole&&L.chordWhole()&&flag("stillVerse9Met")&&
    num("#stillVerse9Cycle")===ngCycle18()+1&&flag("aftermereBoss")&&!stillVerse10Done();
}
var NOTE_ANSWER10=[
  {id:"gale",label:"Answer with the bell note first — the gale, rung under water, kept after next.",color:"#c8d8f2",freq:587},
  {id:"above",label:"Answer with the above note — first light, announced properly.",color:"#ffd98a",freq:1046},
  {id:"tide",label:"Answer with the tide note — G, warm as a held hand.",color:"#3aa8d8",freq:392},
  {id:"prism",label:"Answer with the prism note — light, folded true.",color:"#b8e8e2",freq:784}];
function stillVerse10Step(step){
  var want=NOTE_ANSWER10[step];
  var options=NOTE_ANSWER10.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in kept-after-next order — and the rest it is not asking for. Answer the four the way the kept-after-next shore answers a chart: gale first, captain, afterward, and leave the rest kept after next. The crew holds its breath in harmony, kept after next.":
    "Note "+(step+1)+" of four, in kept-after-next order. The stillness leans closer, the way a harbor leans toward a bell it has heard nine times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse10Finale()},60);return null}
          setTimeout(function(){scene([stillVerse10Step(step+1)])},60);
          return["True, in kept-after-next order. The ring under the Gullwing brightens at the edges, like a chart learning what it left kept after next."];
        }
        setTimeout(function(){scene([stillVerse10Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a shell rung in the ninth listening's order. Maren, quietly: “Gale, above, tide, prism, captain. Kept-after-next order, afterward — and the rest left kept after next. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse10(){
  if(stillVerse10||!stillVerse10Ready())return false;
  stillVerse10={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the tenth verse is this listening's answer; the earlier
     verses will keep after next for another listening */
  setNum("#leviathanCycle",ngCycle18()+1);
  setNum("#stillVerse10Visits",num("#stillVerse10Visits")+1);
  [587,1046,392].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a tenth time — not calm, still, the way a room goes still when someone in it starts listening for the tenth time. The Gullwing's wake stops braiding, kept after next. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left kept after next around them."},
    {who:"Maren Quill",text:"Captain. I charted this water nine times and called the chart finished nine times. The tenth listening disagrees, in silver ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will keep after after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in kept-after-next order. Whatever it is, it listened to the whole chord nine times and would like to hear it the way the kept-after-next shore hears a chart. On purpose. From us."}];
  if(flag("aftermereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in kept-after-next order. Some audiences are not announced to. Some audiences are answered — ten times, and left the keeping-after-next of their own."});
  lines.push(stillVerse10Step(0));
  scene(lines);
  return true;
}
function stillVerse10Finale(){
  scene([
    {who:"The Still Water",text:"Gale. Above. Tide. Prism. The four rings under the Gullwing close into one, kept after next, and the rest stay open, kept after next, the way a shell stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard ten times."},
    {who:"The Listener",text:"...You hear it too, then. Ten times. Not waking. Not sleeping. Listening back — and now, keeping after next. Little sword-bearer. Little crew. When the chart runs out a tenth time, what will you keep after after? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the tenth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse10Withdraw()},50);return null}},
      {label:"Leave the rest kept after next, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse10Complete("keptafter")},50);return null}},
      {label:"“Our names, captain and crew, kept after next.”",
       effect:function(){setTimeout(function(){stillVerse10Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse10Complete("silence")},50);return null}}]}]);
}
function stillVerse10Withdraw(){
  stillVerse10=null;stillVerse10Cooldown=45;
  gainXp(56,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, kept after next. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the tenth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping-after-next and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In kept-after-next order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse10Complete(how){
  var first=!flag("stillVerse10Met");
  setFlag("stillVerse10Met");
  setNum("#stillVerse10Cycle",ngCycle18()+1);
  setNum("#stillVerse10Answer",how==="keptafter"?1:how==="names"?2:3);
  stillVerse10={t:0,phase:"afterglow"};
  var gold=first?2300:1150;
  gainGold(gold,ship.x,ship.y);gainXp(first?430:215,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff18(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff18("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.tenthVerse=true;
    rewardLine=" The Tenth Verse is yours — MENU → GEAR.";
  }
  if(how==="keptafter")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [587,1046,392,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#c8d8f2",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptafter:[{who:"The Still Water",text:"Four notes go into the keeping-after-next in Maren's careful hand, and the rest stays kept after next, together, kept after next — and under the hull, vast and unhurried, something harmonizes around the gap, the way a shell harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, eighteen shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping-after-next in Maren's careful hand — captain and crew, berth by berth, kept after next — and under the hull, vast and unhurried, something harmonizes, kept after next, the way a tenth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, eighteen shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, kept after next, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, eighteen shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — ten times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping-after-next keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in kept-after-next order, and it asked us a question back, and nobody can prove a word of it. Odile's kettle. Alba's kettle. Berta's kettle. Mabel's kettle. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Ten times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE TENTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse10Ready=stillVerse10Ready;
L.startStillVerse10=startStillVerse10;
L.stillVerse10State=function(){return stillVerse10};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc18=0;
var _updatePlayer18=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the eighteenth shore's road, like
     every other shore's: after-echoes sleep again, the
     Unaftered sleeps again. The keeping-after-next itself —
     stillVerse9Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     next. */
  if(num("#aftermereCycleSeen")!==ngCycle18()){
    setNum("#aftermereCycleSeen",ngCycle18());
    ["aftermereVisited","enteredAfterward","echoesAfterDone","aftermereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoAfter",0);
  }
  if(stillVerse10Cooldown>0)stillVerse10Cooldown-=dt;
  if(stillVerse10&&stillVerse10.phase==="afterglow"){
    stillVerse10.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#c8d8f2",3,1.2,1.1,.1,-.6);
    if(stillVerse10.t>26)stillVerse10=null;
  }
  /* the tenth verse takes this listening's Still Water once
     the ninth verse has been answered again */
  if(stillVerse10Ready()&&stillVerse10Cooldown<=0&&!stillVerse10&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse10();
  }
  _updatePlayer18(dt);
  if(!P.started)return;
  tickAcc18+=dt;
  if(tickAcc18>=.5){
    tickAcc18=0;
    /* a seventh-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch7=Math.round(num("#rematch7RaceActive"));
    if(activeRematch7>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH7_LADDER[activeRematch7-1];
      setNum("#rematch7RaceActive",0);
      restoreRematch7Speed();
      if(rung&&num("#raceWins")>num("#rematch7RaceWins0")){
        var firstWin=!rematch7Won(rung.id);
        if(firstWin){
          setFlag("rematch7Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(64,P.x,P.y);
          aff18("Wren Halloway",1);
          if(rung.id==="odessa")aff18("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Seventh Rematch Season",text:"Rung "+activeRematch7+" of "+REMATCH7_LADDER.length+" chalks itself in silver and apricot: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch7Count()+" / "+REMATCH7_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("SEVENTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch7+" / "+REMATCH7_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("SEVENTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps after next your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("SEVENTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps after next the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a seventh time in order */
    if(rematch7Count()>=REMATCH7_LADDER.length&&!flag("rematch7LadderDone")&&!uiOpen){
      setFlag("rematch7LadderDone");
      P.ownedGear.seventhSeasonPennant=true;
      aff18("Odessa Rusk",3);aff18("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Seventh Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a seventh time in order on newer water. The Seventh Season Pennant flies, silver and apricot, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the seventh season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, kept after next.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE SEVENTH SEASON","The Seventh Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter nine, complete: six afternoons */
    if(leave9Count()>=6&&!flag("leave9Done")&&!uiOpen){
      setFlag("leave9Done");
      P.ownedGear.ninthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter nine",text:"A silver lagoon, a tomorrow terrace, an amber terrace, a hearth terrace, an east terrace, and a silver green — six afternoons, nine chapters each, every choice landed kindly on the kept-after-next shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Ninth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept after next."}],
        function(){updateObjective();
          toast("THE NINTH AFTERNOON","All six chapter-nine shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal eighth chapters, complete: five matters, witnessed */
    if(personal8Count()>=5&&!flag("personal8Done")&&!uiOpen){
      setFlag("personal8Done");
      P.ownedGear.eighthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, eighth chapters",text:"An after, an atlas, a spring, a standard, and a berth — five personal matters, eight chapters each, every choice landed kindly on the kept-after-next shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Eighth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept after next."}],
        function(){updateObjective();
          toast("THE EIGHTH CHAPTER","All five eighth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse9Met")&&!flag("aftermereVisited")&&
         !flag("aftermereAnnounced")&&P.mode==="sail"){
        setFlag("aftermereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the east sea beyond Vharune, south of the Cindermere Coast, the after current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Aftermere, the Kept-After-Next Shore. Eighteenth shore. Silver-reed lagoons, silverplum terraces, and a deep of ten after-echoes."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would keep after next, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels kept after next. And captain: chapter nine of shore leave and our eighth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse10Ready()&&num("#stillVerse10AnnouncedCycle")!==ngCycle18()+1&&
               P.mode==="sail"){
        setNum("#stillVerse10AnnouncedCycle",ngCycle18()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a tenth time — kept after next, if a stillness can be kept after next. The whole chord is whole a tenth time, the ninth verse answered again, and something under that stillness is listening for the tenth verse, in kept-after-next order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer kept after next. Together, as always. Quietly. In kept-after-next order."}],
          function(){updateObjective()});
      }else if(flag("rematch6LadderDone")&&!flag("rematch7Announced")&&
               P.mode==="sail"){
        setFlag("rematch7Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten six times, and every rival on the board wants a seventh season! The seventh rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Nextmere, and Aftermere, Gullwing. I go last, obviously, on kept-after-next water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
