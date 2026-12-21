/* Leviathan game script 111 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXVI, continued — Deep combat, crew shore
   leave chapter sixteen, crew personal quests fifteenth chapters,
   the fourteenth rematch season against the whole rival
   roster, and the seventeenth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff25(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed25(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle25(){return L.ngCycle?L.ngCycle():0}
function odessaSettled25(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint25(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined25(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled25();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled25();
}

/* ---------- combat: kinds, the Unwarmed, Seventeenth Keeping -- */
var KIND25=L.kind25;
function addKind25(kind,map,x,y,scale){
  var base=(kind==="kettlewraith"||kind==="unwarmed")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="kettlewraith"?340:360)*(scale||1));
  return e;
}
var bossWarnAt25=0;
var _damageEnemy25=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unwarmed"&&!flag("echoesKettleDone")){
    if(performance.now()-bossWarnAt25>4000){
      bossWarnAt25=performance.now();
      toast("It does not stir",
        "The Unwarmed sleeps until the seventeen copper kettles stand warm together — steam three pipes down, nearest two untouched.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy25(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unwarmed"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNWARMED OPENS THE FIFTEENTH KEEPING":"THE UNWARMED CRACKS LIKE OPAL GLASS",
          frac>0.5?"Return wraiths answer the seventeenth keeping!":"One more breath, captain — finish the seventeenth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#e8a13a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind25("kettlewraith","kettledeep",14,10,1.3);
          addKind25("kettlewraith","kettledeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy25=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND25[e.kind]){
    var k=KIND25[e.kind];
    e.dead=e.kind==="unwarmed"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#e8a13a":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"warmpear":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unwarmed"&&!flag("kettlemereBoss")){
      setFlag("kettlemereBoss");
      aff25("Wren Halloway",3);aff25("Maren Quill",3);aff25("Tova Renn",2);aff25("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff25("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unwarmed",text:"...THE CREW... IS... KEPT RETURN... IN THE KEPT-AFTER-AFTER SHORE... THE FIFTEENTH KEEPING... IS... WHOLE..."},
        {who:"The Kettleward Deep",text:"The great copperglass of its body cracks along a seam of copper-glass, and the inside of the keeping of the kettle-warmth lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, and one new shore with the kettle left on in copperglass ink, in sight of Sothmere's standing stones and Vaelmere's banners."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next — and in what was with the kettle left on. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Twenty-five shores, six berths, one chord, heard sixteen times. There is one verse left, little sword-bearer: the Still Water is listening for it, in kettle order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Kettle Orb, captain, and the Seventeenth Keeping Blade — then Ines's kettle, Mira Solace's kettle, Odile's kettle, Alba's kettle, Berta's kettle, Mabel's kettle, Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-fourth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, KEPT RETURN","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next — and the keeping of the kettle-warmth kept around them, announced in copperglass ink.",7600)})},600);
    }
    return;
  }
  _killEnemy25(e);
};
var _castSpell25=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="kettle"){_castSpell25();return}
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
      damageEnemy(e,Math.round(rand(80,94))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#e8a13a",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(34);restoreMp(16);
  if(L.addCharge)L.addCharge(12);
  toast("THE FIFTEENTH KEEPING","Everything with the kettle left on shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unwarmed sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova25={phase:"idle",t:3,x:0,y:0};
var _updateEnemies25=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unwarmed"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesKettleDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unwarmed"&&e.hp>0&&!flag("echoesKettleDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies25(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova25.phase="idle";nova25.t=3;return}
  nova25.t-=dt;
  if(nova25.phase==="idle"&&nova25.t<=0){
    nova25.phase="warn";nova25.t=1.15;
    nova25.x=P.x;nova25.y=P.y;
    dmgNumber(nova25.x,nova25.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova25.phase==="warn"&&nova25.t<=0){
    nova25.phase="idle";nova25.t=rand(3.4,4.8);
    spawnBurst(nova25.x,nova25.y-.4,"#e8a13a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova25.x,nova25.y)<1.9){
      hurtPlayer(rand(52,63),nova25.x,nova25.y);
      toast("The seventeenth keeping lands!","It has your address, captain — with the kettle left on. Keep moving.");
    }else dmgNumber(nova25.x,nova25.y-1.8,"missed","xp");
  }
};
L.nova25State=function(){return nova25};
var _openChest25=openChest;
openChest=function(c){
  if((c.loot.orb==="kettle"||c.loot.gear==="seventeenthKeepingBlade")&&!flag("echoesKettleDone")){
    SFX.deny();
    showDialogue("The kettle reliquary",["No lock, no keyhole — seventeen kettle-shaped hollows in the lid, copper and copper-glass. The copper kettles are waiting to be warmed together, steam three pipes at a time."]);
    return;
  }
  _openChest25(c);
};

/* Odessa answers the Unwarmed too */
var ally25=null,ally24CooldownUntil=0,ally24Summoned=false;
function bossNear25(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unwarmed"||e.map!==P.map||e.hp<=0||!flag("echoesKettleDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa25=L.summonOdessa;
function summonOdessa25(){
  var boss=bossNear25();
  if(!boss||!flag("rivalAlly"))return _summonOdessa25();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally25){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally24Summoned||performance.now()<ally24CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally24Summoned=true;
  ally24CooldownUntil=performance.now()+90000;
  var odessa=npcNamed25("Odessa Rusk");
  ally25={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a25",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally25.x,ally25.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,100+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unwarmed. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa25;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear25()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa25();
  }
},true);
var _ensureHUD25=ensureHUD;
ensureHUD=function(){
  _ensureHUD25();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden25Hook){
    b.dataset.warden25Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear25()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa25();
      }
    },true);
  }
};
L.ally25State=function(){return ally25};
L.bossNear25=bossNear25;

/* the full crew, with the kettle left on: the Seventeenth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="seventeenthkeeping"}))
  L.combos.push({id:"seventeenthkeeping",name:"The Seventeenth Keeping",crew:"the full crew",cost:90,color:"#e8a13a",
    desc:"Six berths, one keeping of the kettle-warmth shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("kettlemereBoss")&&odessaSettled25()},
    hint:"Silence the Unwarmed below Kettlemere, with Odessa settled one way or the other."});
function seventeenthKeepingSelected25(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="seventeenthkeeping"&&sel.unlocked());
}
function triggerSeventeenthKeeping25(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="seventeenthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the seventeenth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(84,96))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(30);
  toast("THE SEVENTEENTH KEEPING","Six berths, one keeping of the kettle-warmth: “Kept warm — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo25=L.triggerCombo;
L.triggerCombo=function(){
  if(seventeenthKeepingSelected25())return triggerSeventeenthKeeping25();
  return _triggerCombo25();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&seventeenthKeepingSelected25()){
    e.preventDefault();e.stopPropagation();audio();triggerSeventeenthKeeping25();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&seventeenthKeepingSelected25()){
    e.preventDefault();e.stopPropagation();audio();triggerSeventeenthKeeping25();
  }
},true);

/* ---------- crew shore leave, chapter sixteen ----------
   The crew, ashore a fifteenth time, further along still: each
   scene asks for chapter twelve first, and pays regard for
   having come back eleven times. */
var SHORE_LEAVE16=[
  {id:"wren_kettlemere",x:50.5,y:102.5,crew:"Wren Halloway",needs:"leave15_wren_windowmere",
   needsWhere:"Wren on the Windowmere windowlight terrace",
   label:"Shore leave XVI: Wren, steamlight terrace",
   lines:function(){return[
     {who:"Kettle terrace, Kettlemere",text:"Wren is haggling with Perrin over warmpears with the seriousness of a treaty negotiation. Perrin is losing on purpose. Some things travel every shore, and chapter sixteen is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter sixteen rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — twenty-five shores, and this one is in sight of Sothmere's standing stones and Vaelmere's banners. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆70)",
        effect:function(){
          if(P.gold<70)return["Your purse disagrees. Perrin presses two warmpears on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Warmpears, somehow)"];
          P.gold-=70;if(P.inv.warmpear!=null)P.inv.warmpear+=3;aff25("Wren Halloway",2);updateHUD();
          return["Perrin wraps the basket like a christening. Wren eats a warmpear walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter sixteen.” (+3 Warmpears)"]}},
       {label:"“Race you to the copper kettles. Loser carries the plums.”",
        effect:function(){aff25("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The kettle-warm shore applauds nobody in particular."]}},
       {label:"Sit by the steamlight terrace and watch the light keep warm a while.",
        effect:function(){aff25("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, kettle smoke, a pool holding stars at noon, and Kettlemere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Twenty-five shores. So are we.”"]}}]}]}},
  {id:"maren_windowmere",x:95.5,y:100.5,crew:"Maren Quill",needs:"leave15_maren_homemere",
   needsWhere:"Maren ashore in chapter fifteen",
   label:"Shore leave XVI: Maren, Windowmere terrace",
   lines:function(){return[
     {who:"Windowlight terrace, Windowmere",text:"Maren is copying the windowglass rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, fifteen chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the south-west water between Sothmere and Vaelmere that nobody charted at all, because it was with the kettle left on. Progress, captain. What does the deep sound like to you, here, in the copperglass?",choice:[
       {label:"“Like a question, finally answered back. Sixteen times.”",
        effect:function(){aff25("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in kept-after-next order. That's the whole arrangement, with the kettle left on.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff25("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, seventeen copper kettles. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff25("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The copperglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_homemere",x:16.5,y:73.5,crew:"Tova Renn",needs:"leave15_tova_homemere",
   needsWhere:"Tova ashore in chapter fifteen",
   label:"Shore leave XVI: Tova, Homemere south terrace",
   lines:function(){return[
     {who:"Threshold terrace, Homemere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a fifteenth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter sixteen?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff25("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Alba says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept next.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff25("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, and now the copperglass keeps later.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff25("Tova Renn",1);healPlayer(28);
          return["Tomorrow meadow turns. Kettle sings. Some shore leave is just being warm, together, in the mint."]}}]}]}},
  {id:"briony_windowmere",x:100.5,y:102.5,crew:"Ser Briony Hart",needs:"leave15_briony_homemere",
   needsWhere:"Briony ashore in chapter fifteen",
   label:"Shore leave XVI: Briony, Windowmere green",
   lines:function(){return[
     {who:"Windowlight terrace, Windowmere",text:"Briony stands below the window-lamps with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter sixteen."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the copperglass kept it later, and the return kept it home. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff25("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the kettle rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept warm.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff25("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, copperglass, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff25("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The kettle rows pretend not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_windowmere",x:94.5,y:102.5,crew:"Odessa Rusk",needs:"leave15_odessa_homemere",
   needsWhere:"Odessa ashore in chapter fifteen",
   label:"Shore leave XVI: Odessa, Windowmere terrace",
   lines:function(){return[
     {who:"Windowlight terrace, Windowmere",text:"Odessa Rusk is leaving a chart with a light in the window with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, fifteen chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter sixteen: no tolls, no duels, no charting anything that hums — except this shore, which the deep left kept return for us, and the one in the south-west water between Sothmere and Vaelmere, which it left with the kettle left on. Mira Solace's kitchen is arguing with the copperglass terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Mira Solace's rules.”",
        effect:function(){aff25("Odessa Rusk",2);healPlayer(30);
          return["Laterfin, copperglassplum, two crews arguing about whose captain eats first until Mira Solace settles it with a spoon and leaves the count kept warm. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept warm.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff25("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tansy taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the copperglass.",
        effect:function(){aff25("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the copperglass of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_kettlemere",x:44.5,y:102.5,crew:"the full crew",needs:"leave15_crew_windowmere",
   needsWhere:"the full crew on the Windowmere windowlight green",
   label:"Shore leave XVI: the full crew, steamlight green",
   lines:function(){return[
     {who:"Kettle green, Kettlemere",text:"Six mugs from Bess, copperglass pools holding stars at noon, warmpears on the terrace wall, and the Kettleward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the kettle-warmth, with Sothmere's stones on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, and with the kettle left on. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff25("Wren Halloway",2);aff25("Maren Quill",1);aff25("Tova Renn",1);aff25("Ser Briony Hart",1);aff25("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept warm,” Odessa adds, and raises her mug to the kettle-warm shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, twenty-five shores' worth of nerve.”",
        effect:function(){aff25("Tova Renn",2);aff25("Ser Briony Hart",1);aff25("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, copperglass, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the kettle-warm part of the chart.",
        effect:function(){aff25("Maren Quill",2);aff25("Wren Halloway",1);aff25("Odessa Rusk",1);
          return["“To the keeping of the kettle-warmth,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Juno definitely taught them that."]}}]}]}}
];
SHORE_LEAVE16.forEach(function(sl){
  clearPoint25(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined25(sl.crew)){
        showDialogue("Shore leave, chapter sixteen",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter sixteen",[
          "Chapter sixteen asks for chapter fifteen first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave16_"+sl.id)){
        showDialogue("Shore leave, chapter sixteen",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave16_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave16=SHORE_LEAVE16;
function leave16Count(){
  return SHORE_LEAVE16.filter(function(sl){return flag("leave16_"+sl.id)}).length;
}
L.leave16Count=leave16Count;

/* ---------- crew personal quests, fifteenth chapters ----------
   Each asks for the thirteenth chapter first, begins where that
   choice landed on Windowmere, and resolves on Kettlemere, the
   twenty-fifth shore. Stage rides the same q.talk counter:
   16 = thirteenth chapter done, 17 = fourteenth begun, 18 = fourteenth
   done. Odessa's fifteenth chapter asks for her Windowmere shore
   leave and rides its own counter, so her thirteenth chapter is
   never un-written. */
function personal15Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff25(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff25(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff25(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff25(crew,3);P.ownedGear[gearId]=true;gainXp(82,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff25(crew,3);P.ownedGear[gearId]=true;gainXp(82,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff25(crew,3);P.ownedGear[gearId]=true;gainXp(82,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL15=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Kettle Welcome",gear:"wrenKettle",
   start:{x:89.5,y:102.5,label:"Personal XV: Wren, Windowmere dock"},
   resolve:{x:36.5,y:102.5,label:"Personal XV: Wren, Kettlemere dock"}},
   personal15Lines("Wren Halloway","Windowmere dock, the Shore of the Light in the Window","Kettlemere dock, the Shore of the Kettle Left On",
    ["Wren is turning a copperglass bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later. The handwriting is hers, with the kettle left on. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore in the south-west water between Sothmere and Vaelmere that exists because the deep asked what we would leave warm, and Bess keeps a kettle on for sailors coming home warm. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes next after. Will you take me to Kettlemere?",
     "“Kettlemere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Kettlemere dock, captain, by the kettle stones. Ask me there — and mean it.”",
     "“What later does a scout leave?”",
     "“A lit one, finally.” She grins, wobbly at the edges. “Kettlemere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the copperglass a while first.",
     "Gulls, copperglass light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Kettlemere, then. When you're ready. I almost am.”"],
    ["Kettle terraces, copperglass pools, and Wren reading a copperglass bell-token aloud to the south-west sea. The kettle rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Kettlemere watching.",
     "...Huh. Kept warm, I think. Captain — what does it say, for the record? I wrote it three ways and Bess refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Kettle Welcome — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Kettlemere, for whoever sails home warm.”",
     "She sets it by Bess's kettle, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenKettle","Wren's Kettle Welcome")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Warm Atlas",gear:"marenKettleAtlas",
   start:{x:93.5,y:100.5,label:"Personal XV: Maren, Windowmere terrace"},
   resolve:{x:40.5,y:100.5,label:"Personal XV: Maren, Kettlemere terrace"}},
   personal15Lines("Maren Quill","Windowlight terrace, Windowmere","Steamlight terrace, Kettlemere",
    ["Maren is copying the finished keeping-after-next into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next in a careful hand. After it, one more page — with the kettle left on in copperglass ink that is not hers, with a shore in the south-west water between Sothmere and Vaelmere.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, and the keeping-after-next for one after that. Now the deep has left my atlas with the kettle left on. Amos Reed keeps the kettlewright's bothy on Kettlemere. I want the atlas finished properly — lanternwright to kettlewright. Will you take me?",
     "“Kettlemere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Duskglass terrace, captain. Lantern lit, chart open, keeping of the kettle-warmth coming. That's the whole arrangement.”",
     "“Ready to be left with the kettle left on by the deep?”",
     "“The rule was a keeper stays.” She looks at the copperglass ink, then at you. “Then a captain asked, nine times. Kettlemere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The copperglass ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the kettle-warmth, and the last margin.”"],
    ["Amos Reed's kettle-cloth covers the terrace stones, copperglass ink and white saltglass in a careful hand. Maren opens the atlas to the kettle-warm page and waits, pen ready, lantern lit against a keeping of the kettle-warmth that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one kettle-warm line. What do I write under Kettlemere?",
     "“Here be listening — with the kettle left on, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, with the kettle left on.' Amos pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be kettle, if you sail it right.”",
     "“Kettle.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the kettle-warmth from inside it, in sight of Sothmere's standing stones and Vaelmere's banners. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the kettle-warmth is the later crew's,” Maren says, smiling."],
    "marenKettleAtlas","Maren's Warm Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Warm Spring",gear:"tovaKettleSpring",
   start:{x:94.5,y:104.5,label:"Personal XV: Tova, Windowmere south terrace"},
   resolve:{x:41.5,y:104.5,label:"Personal XV: Tova, Kettlemere south terrace"}},
   personal15Lines("Tova Renn","South terrace, Windowmere","South terrace, Kettlemere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in copperglass light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the kettle-warmth.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, and my after here, captain. Now I want the kettle-warm shore: copperglass pool, kettle rows, no ice anywhere in the story. Kettlemere. Will you take me?",
     "“Kettlemere's copperglass pool. Warmest keeping of the kettle-warmth we know.”",
     "“Kept-after-after shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the kettle-warmth does it with me.” She grins into the steam. “Kettlemere, captain. Defrosting in the south-west water between Sothmere and Vaelmere this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, copperglass light, twelve notes breathing in. “Kettlemere next, captain. The copperglass pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, warmpears on the wall, kettle rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the kettle-warmth, entirely.",
     "Ask me properly, captain. Warm water, kettle-warm shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, kettle-warm shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the kettle-warmth.”",
     "“Staying by choice is different.” She raises a mug Bess left on the stones. “Mira Solace says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the kettle left on to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, copperglass light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the kettle-warmth."],
    "tovaKettleSpring","Tova's Warm Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Warm Standard",gear:"brionyKettleStandard",
   start:{x:95.5,y:103.5,label:"Personal XV: Briony, Windowmere green"},
   resolve:{x:42.5,y:103.5,label:"Personal XV: Briony, Kettlemere green"}},
   personal15Lines("Ser Briony Hart","Windowlight green, Windowmere","Kettle green, Kettlemere",
    ["Briony is reading the copperglass terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a copperglass ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the fifteenth note itself. Now there is a twenty-fifth shore keeping the keeping of the kettle-warmth in copper kettles, in the south-west water between Sothmere and Vaelmere, and a herald should announce her crew there too — properly, within sight of Sothmere's standing stones and Vaelmere's banners. Will you take me?",
     "“Kettlemere's copperglass green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Duskglass green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, with the kettle left on.” No deliberation at all. “Six berths, twenty shores, one chord. Duskglass green, captain. Let the keeping of the kettle-warmth hear it.”",
     "Watch the copperglass a while first.",
     "Duskglass, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Kettlemere, and an announcement in the south-west water between Sothmere and Vaelmere.”"],
    ["Kettle terraces, white saltglass, and the kettle rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the kettle-warmth itself. Who are we, for the record — with the kettle left on?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, twenty-five shores, one chord — together, as always!” She ties the copperglass ribbon to your satchel.",
     "“Listeners. Above, below, and with the kettle left on, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Kettlemere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, and in the keeping of the kettle-warmth, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, with the kettle left on!” The banners at home will hear about this. So will the keeping of the kettle-warmth."],
    "brionyKettleStandard","Briony's Warm Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Warm Berth",gear:"odessaKettleBerth",
   start:{x:88.5,y:100.5,label:"Personal XV: Odessa, Windowmere dock"},
   resolve:{x:35.5,y:100.5,label:"Personal XV: Odessa, Kettlemere dock"}},
   personal15Lines("Captain Odessa Rusk","Windowmere dock, the Shore of the Light in the Window","Kettlemere dock, the Shore of the Kettle Left On",
    ["Odessa Rusk is leaving a chart kept after next with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and with the kettle left on.",
     "A personal matter, Gullwing, which I do not have, officially, fifteenth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a kettle-warm shore in the south-west water between Sothmere and Vaelmere with a kettlewright's bothy, and Amos Reed will witness a kettle-warm berth properly. Will you take me to Kettlemere and watch me claim it?",
     "“Kettlemere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Kettlemere dock, captain, by the kettle stones. Ask me there — and mean it. Manners impeccable, keeping of the kettle-warmth otherwise.”",
     "“What does a captain claim, fifteenth chapter?”",
     "“Her own keeping of the kettle-warmth, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Kettlemere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the copperglass. “Kettlemere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Kettle terraces, copperglass pools, and Captain Odessa Rusk claiming her own kettle-warm berth under her own nameplate, witnessed by Amos Reed, two crews, and every gull in the south-west water between Sothmere and Vaelmere. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Amos refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Warm Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and with the kettle left on lit.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the kettle-warmth. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the kettle-warmth itself. “Captain, crew, rival, ally — with the kettle left on, and mine.” The gulls applaud. Juno definitely taught them that."],
    "odessaKettleBerth","Odessa's Warm Berth"))
];
function personal15Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal15SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal15Need(q){return q.id==="odessa"?22:28}
function personal15Begun(q){return q.id==="odessa"?23:29}
function personal15DoneStage(q){return q.id==="odessa"?24:30}
PERSONAL15.forEach(function(q){
  clearPoint25(q.start.x,q.start.y);
  clearPoint25(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal15Stage(q);
      if(!crewJoined25(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a fifteenth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a fifteenth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave16_odessa_windowmere")){
        showDialogue(q.title,["A fifteenth chapter waits here, captain — but Odessa's Windowmere shore leave comes first. Take the afternoon with her on the windowlight terrace, chapter sixteen of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal15Need(q)){
        showDialogue(q.title,["A fifteenth chapter waits here, captain — but the fourteenth comes first. See "+q.crew.split(" ")[0]+"'s fourteenth personal matter through on Windowmere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal15DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the kettle-warmth. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal15Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Kettlemere — "+q.resolve.label.replace("Personal XV: ","")+". The memory builds, like a chart, with the kettle left on."]);
        return;
      }
      personal15SetStage(q,personal15Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal15Stage(q);
      if(!crewJoined25(q.crew)||st<personal15Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the fifteenth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XV: ","")+"."]);
        return;
      }
      if(st>=personal15DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the kettle-warmth. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal15SetStage(q,personal15DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests15=PERSONAL15;
L.personal15Stage=function(id){
  var q=PERSONAL15.filter(function(x){return x.id===id})[0];
  return q?personal15Stage(q):0;
};
function personal15Count(){
  return PERSONAL15.filter(function(q){
    return personal15Stage(q)>=personal15DoneStage(q)}).length;
}
L.personal15Count=personal15Count;

/* ---------- two new routes on the return run ---------------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="kettlemere"}))
    L.races.push({id:"kettlemere",name:"Windowmere → Kettlemere (the Warm Crossing)",from:"windowmere",to:"kettlemere",
      buoys:[[78,95],[66,94],[52,93]],rival:"Captain Odessa Rusk",speed:10.3,par:46,prize:3500,
      known:function(){return flag("kettlemereVisited")},
      gate:"Sixteenth-verse water — stand on Kettlemere first, in the south-west sea."});
  if(!L.races.some(function(r){return r.id==="longkettlemere"}))
    L.races.push({id:"longkettlemere",name:"Kettlemere → Gulvane (the Long Warm Run)",from:"kettlemere",to:"harbor",
      buoys:[[42,94],[45,80],[50,66],[58,58]],rival:"Bex, first mate of the Knife",speed:10.4,par:60,prize:3400,
      known:function(){return flag("kettlemereVisited")},
      gate:"Sixteenth-verse water — stand on Kettlemere first, in the south-west sea."});
}

/* ---------- the fourteenth rematch season ----------
   The whole roster is beaten thirteen times; now every rival on
   the board wants a fourteenth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH14_LADDER=[
  {id:"pell",name:"Old Pell",route:"homemere",boost:.42,prize:1100,
   line:"Fourteenth season, allegedly retired. Welcomemere to Homemere, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longhomemere",boost:.37,prize:1250,
   line:"Homemere to Gulvane, Gullwing, the way the seasons taught us. Buoys in order. No cutting the threshold water."},
  {id:"odo",name:"Captain Odo Marr",route:"windowmere",boost:.32,prize:1400,
   line:"Homemere to Windowmere, captain, and a coin left for safe returns. Buoys in order. The window-lamps are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longwindowmere",boost:.27,prize:1550,
   line:"Windowmere to Gulvane, Gullwing, the Long Home Run. Buoys in order. Mind the window margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"kettlemere",boost:.22,prize:1800,
   line:"Windowmere to Kettlemere, charter water, captain. Buoys in order. The court will hear about this either way, and Bess will have the kettle on."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longkettlemere",boost:.16,prize:2250,
   line:"Captain's orders, Gullwing: fourteenth season, race you proper, no quarter, supper after. The long warm run, home from between Sothmere and Vaelmere. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"kettlemere",boost:.1,prize:2900,
   line:"The fourteenth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Windowmere to Kettlemere, the Warm Crossing, on kettle-warm water, faster than Corin ran it. Manners impeccable — canvas otherwise."}];
function rematch14Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch14Won(id){return flag("rematch14Win_"+id)}
function rematch14Count(){
  return REMATCH14_LADDER.filter(function(r){return rematch14Won(r.id)}).length;
}
function rematch14Unlocked(i){
  return flag("rematch13LadderDone")&&(i===0||rematch14Won(REMATCH14_LADDER[i-1].id));
}
function restoreRematch13Speed(){
  REMATCH14_LADDER.forEach(function(rung){
    var r=rematch14Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch13(i){
  var rung=REMATCH14_LADDER[i],route=rematch14Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Fourteenth Rematch Season",text:"A race is already on the water, captain. The season keeps warm — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch14Unlocked(i)){
    scene([{who:"The Fourteenth Rematch Season",text:flag("rematch13LadderDone")?
      "That rung is covered, captain: beat "+REMATCH14_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The fourteenth-season board is chalked but covered, captain: beat the whole rival roster in the thirteenth rematch season first — Pell to Odessa herself — and every rival on the board will want a fourteenth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Fourteenth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch14RaceActive",i+1);
  setNum("#rematch14RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch14RaceActive",0);
    restoreRematch13Speed();
    return false;
  }
  setTimeout(function(){
    toast("FOURTEENTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH14_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch13Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Fourteenth Rematch Season",text:"A race is already on the water, captain. The season keeps warm — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch13LadderDone")){
    scene([
      {who:"The Fourteenth Rematch Season",text:"The fourteenth-season board is chalked but covered, captain: beat the whole rival roster in the thirteenth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a fourteenth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all thirteen times first, Gullwing. Then we queue up to lose to you properly a fourteenth time, one rung at a time, and I insist on going last, on kettle-warm water. Manners.”"}]);
    return;
  }
  var lines=["The fourteenth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a fourteenth time, pays the Fourteenth Season Pennant. Odessa's final waits on Kettlemere — sixteenth-verse water.",
    "Rungs beaten: "+rematch14Count()+" / "+REMATCH14_LADDER.length];
  REMATCH14_LADDER.forEach(function(rung,i){
    var route=rematch14Route(rung);
    lines.push((rematch14Won(rung.id)?"⚓ ":rematch14Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch14Won(rung.id)?" · beaten":
      rematch14Unlocked(i)?" · uncovered":" · beat "+REMATCH14_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH14_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch14Won(rung.id)?" · beaten again for pride":"")+
        (rematch14Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch14Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH14_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch13(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps warm.”"]}});
  scene([{who:"The Fourteenth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:61.5,r:2.6,label:"The Fourteenth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch13Ladder()}},
  {map:"world",x:101.5,y:104.5,r:2.6,label:"The Fourteenth Rematch Season board — Windowmere",verb:"READ",
   fn:function(){openRematch13Ladder()}},
  {map:"world",x:49.5,y:104.5,r:2.6,label:"The Fourteenth Rematch Season board — Kettlemere",verb:"READ",
   fn:function(){openRematch13Ladder()}},
  {map:"world",x:50.5,y:99.5,r:2.3,label:"The Shore-to-Shore Regatta board — Kettlemere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:50.5,y:103.5,r:2.3,label:"The Regatta Season ladder — Kettlemere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint25(59.5,61.5);clearPoint25(101.5,104.5);clearPoint25(49.5,104.5);
clearPoint25(50.5,99.5);clearPoint25(50.5,103.5);
L.rematch14Ladder=REMATCH14_LADDER;
L.openRematch13Ladder=openRematch13Ladder;
L.startRematch13=startRematch13;
L.rematch14Count=rematch14Count;
L.rematch14Unlocked=rematch14Unlocked;

/* steamfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO25=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere","cargoSomedaymere","cargoWelcomemere","cargoReturnmere","cargoHomemere","cargoKettlemere"];
var _buyEntry25=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO25.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO25.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry25(e);
};
/* kettlefin run copperglass off the Kettlemere dock */
var _onCatch25=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="kettlemere"&&caught!=="kettlefin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.kettlefin=(P.inv.kettlefin||0)+1;
    caught="kettlefin";
    setTimeout(function(){
      toast("Caught: Kettlefin!","Always arriving a breath late, copperglass as kettle-warm light. Perrin pays ◆170 — or bake it with warmpear.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch25)_onCatch25(caught,zone);
};

/* ---------- the Still Water: the seventeenth verse ----------
   On the seventeenth listening, with the whole chord heard
   again, the sixteenth verse answered again, and the
   Unwarmed silenced, the stillness asks for the answer in
   kettle order — tide, gale, above, prism, warmth before
   words, and the rest left warm. Listening, not killing;
   the mystery deepens and holds. */
var stillVerse17=null,stillVerse17Cooldown=0;
function stillVerse17Done(){return num("#stillVerse17Cycle")===ngCycle25()+1}
function stillVerse17Ready(){
  return ngCycle25()>=16&&L.chordWhole&&L.chordWhole()&&flag("stillVerse16Met")&&
    num("#stillVerse16Cycle")===ngCycle25()+1&&flag("kettlemereBoss")&&!stillVerse17Done();
}
var NOTE_ANSWER17=[
  {id:"tide",label:"Answer with the tide note first — G, low as a kettle beginning to hum, warmth before words.",color:"#3aa8d8",freq:392},
  {id:"gale",label:"Answer with the gale note — steam finding the spout, breath before song.",color:"#7ad8a8",freq:587},
  {id:"above",label:"Answer with the above note — first light over steam, seen from the water before the house itself.",color:"#ffd98a",freq:1046},
  {id:"prism",label:"Answer with the prism note last — light through copperglass, the table set, the kettle on.",color:"#ff9a4a",freq:784}];
function stillVerse17Step(step){
  var want=NOTE_ANSWER17[step];
  var options=NOTE_ANSWER17.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in kettle order — and the rest it is not asking for. Answer the four the way the kettle-warm shore answers a chart: tide first, captain, warmth before words, and leave the rest warm. The crew holds its breath in harmony, with the kettle left on.":
    "Note "+(step+1)+" of four, in kettle order. The stillness leans closer, the way a harbor leans toward a bell it has heard sixteen times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse17Finale()},60);return null}
          setTimeout(function(){scene([stillVerse17Step(step+1)])},60);
          return["True, in kettle order. The ring under the Gullwing brightens at the edges, like a chart learning what it left with the kettle left on."];
        }
        setTimeout(function(){scene([stillVerse17Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a kettle rung in the sixteenth listening's order. Maren, quietly: “Tide, gale, above, prism, captain. Kettle order — warmth first, and the rest left warm. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse16(){
  if(stillVerse17||!stillVerse17Ready())return false;
  stillVerse17={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the seventeenth verse is this listening's answer; the earlier
     verses will keep warm for another listening */
  setNum("#leviathanCycle",ngCycle25()+1);
  setNum("#stillVerse17Visits",num("#stillVerse17Visits")+1);
  [392,587,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a seventeenth time — not calm, still, the way a room goes still when someone in it starts listening for the seventeenth time. The Gullwing's wake stops braiding, with the kettle left on. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left with the kettle left on around them."},
    {who:"Maren Quill",text:"Captain. I charted this water sixteen times and called the chart finished sixteen times. The seventeenth listening disagrees, in copperglass ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave warm, with the kettle on, for whoever comes next after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in kettle order. Whatever it is, it listened to the whole chord sixteen times and would like to hear it the way the kettle-warm shore hears a chart. On purpose. From us."}];
  if(flag("kettlemereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in kettle order. Some audiences are not announced to. Some audiences are answered — sixteen times, and left the keeping of the kettle-warmth of their own."});
  lines.push(stillVerse17Step(0));
  scene(lines);
  return true;
}
function stillVerse17Finale(){
  scene([
    {who:"The Still Water",text:"Tide. Gale. Above. Prism. The four rings under the Gullwing close into one, with the kettle left on, and the rest stay open, with the kettle left on, the way a copperglass stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard sixteen times."},
    {who:"The Listener",text:"...You hear it too, then. Seventeen times. Not waking. Not sleeping. Listening back — and now, keeping warm for whoever comes next. Little sword-bearer. Little crew. When the chart runs out a seventeenth time, what will you leave set at the table for whoever comes hungry after you, with the kettle on beside it? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the seventeenth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse17Withdraw()},50);return null}},
      {label:"Leave the kettle on, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse17Complete("keptwarm")},50);return null}},
      {label:"“Our names, captain and crew, with the kettle left on.”",
       effect:function(){setTimeout(function(){stillVerse17Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse17Complete("silence")},50);return null}}]}]);
}
function stillVerse17Withdraw(){
  stillVerse17=null;stillVerse17Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, with the kettle left on. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the seventeenth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the kettle-warmth and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In kettle-warm order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse17Complete(how){
  var first=!flag("stillVerse17Met");
  setFlag("stillVerse17Met");
  setNum("#stillVerse17Cycle",ngCycle25()+1);
  setNum("#stillVerse17Answer",how==="keptwarm"?1:how==="names"?2:3);
  stillVerse17={t:0,phase:"afterglow"};
  var gold=first?3550:1775;
  gainGold(gold,ship.x,ship.y);gainXp(first?620:310,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff25(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff25("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.seventeenthVerse=true;
    rewardLine=" The Seventeenth Verse is yours — MENU → GEAR.";
  }
  if(how==="keptwarm")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,1046,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#e8a13a",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptwarm:[{who:"The Still Water",text:"Four notes go into the keeping of the kettle-warmth in Maren's careful hand, and the rest stays with the kettle left on, together, with the kettle left on — and under the hull, vast and unhurried, something harmonizes around the gap, the way a copperglass harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-five shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the kettle-warmth in Maren's careful hand — captain and crew, berth by berth, with the kettle left on — and under the hull, vast and unhurried, something harmonizes, with the kettle left on, the way a seventeenth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-five shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, with the kettle left on, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, twenty-five shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — seventeen times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the kettle-warmth keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in kettle order, and it asked us a question back, and nobody can prove a word of it. Bess's kettle. Sera's kettle. Mira Solace's kettle. Odile's kettle. Alba's kettle. Berta's kettle. Mabel's kettle. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Seventeen times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE SEVENTEENTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse17Ready=stillVerse17Ready;
L.startStillVerse16=startStillVerse16;
L.stillVerse17State=function(){return stillVerse17};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc25=0;
var _updatePlayer25=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the twenty-fifth shore's road, like
     every other shore's: copper kettles sleep again, the
     Unwarmed sleeps again. The keeping of the kettle-warmth itself —
     stillVerse16Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#kettlemereCycleSeen")!==ngCycle25()){
    setNum("#kettlemereCycleSeen",ngCycle25());
    ["kettlemereVisited","enteredKettle","echoesKettleDone","kettlemereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoKettleLo",0);setNum("#echoKettleHi",0);
  }
  if(stillVerse17Cooldown>0)stillVerse17Cooldown-=dt;
  if(stillVerse17&&stillVerse17.phase==="afterglow"){
    stillVerse17.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#e8a13a",3,1.2,1.1,.1,-.6);
    if(stillVerse17.t>26)stillVerse17=null;
  }
  /* the seventeenth verse takes this listening's Still Water once
     the sixteenth verse has been answered again */
  if(stillVerse17Ready()&&stillVerse17Cooldown<=0&&!stillVerse17&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse16();
  }
  _updatePlayer25(dt);
  if(!P.started)return;
  tickAcc25+=dt;
  if(tickAcc25>=.5){
    tickAcc25=0;
    /* a fourteenth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch13=Math.round(num("#rematch14RaceActive"));
    if(activeRematch13>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH14_LADDER[activeRematch13-1];
      setNum("#rematch14RaceActive",0);
      restoreRematch13Speed();
      if(rung&&num("#raceWins")>num("#rematch14RaceWins0")){
        var firstWin=!rematch14Won(rung.id);
        if(firstWin){
          setFlag("rematch14Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(64,P.x,P.y);
          aff25("Wren Halloway",1);
          if(rung.id==="odessa")aff25("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Fourteenth Rematch Season",text:"Rung "+activeRematch13+" of "+REMATCH14_LADDER.length+" chalks itself in copperglass and copper-glass: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch14Count()+" / "+REMATCH14_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("FOURTEENTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch13+" / "+REMATCH14_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("FOURTEENTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps warm your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("FOURTEENTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps warm the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a fourteenth time in order */
    if(rematch14Count()>=REMATCH14_LADDER.length&&!flag("rematch14LadderDone")&&!uiOpen){
      setFlag("rematch14LadderDone");
      P.ownedGear.fourteenthSeasonPennant=true;
      aff25("Odessa Rusk",3);aff25("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Fourteenth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a fourteenth time in order on newer water. The Fourteenth Season Pennant flies, copperglass and copper-glass, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the fourteenth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, with the kettle left on.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE FOURTEENTH SEASON","The Fourteenth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter sixteen, complete: six afternoons */
    if(leave16Count()>=6&&!flag("leave16Done")&&!uiOpen){
      setFlag("leave16Done");
      P.ownedGear.sixteenthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter sixteen",text:"A steamlight terrace, a copperglass terrace, a silver terrace, a tomorrow terrace, an east terrace, and a kettle green — six afternoons, sixteen chapters each, every choice landed kindly on the kettle-warm shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Sixteenth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, with the kettle left on."}],
        function(){updateObjective();
          toast("THE SIXTEENTH AFTERNOON","All six chapter-sixteen shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal fifteenth chapters, complete: five matters, witnessed */
    if(personal15Count()>=5&&!flag("personal15Done")&&!uiOpen){
      setFlag("personal15Done");
      P.ownedGear.fifteenthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, fifteenth chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, fifteen chapters each, every choice landed kindly on the kettle-warm shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Fifteenth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, with the kettle left on."}],
        function(){updateObjective();
          toast("THE FIFTEENTH CHAPTER","All five fifteenth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse16Met")&&!flag("kettlemereVisited")&&
         !flag("kettlemereAnnounced")&&P.mode==="sail"){
        setFlag("kettlemereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the south-west sea between Sothmere and Vaelmere, past the Hollow Crown water, the kettle current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Kettlemere, the Shore of the Kettle Left On. Twenty-fifth shore. Steamlight terraces, warmpear terraces, and a deep of seventeen copper kettles."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave with the kettle left on, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels with the kettle left on. And captain: chapter sixteen of shore leave and our fifteenth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse17Ready()&&num("#stillVerse17AnnouncedCycle")!==ngCycle25()+1&&
               P.mode==="sail"){
        setNum("#stillVerse17AnnouncedCycle",ngCycle25()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a seventeenth time — warm, if a stillness can be warm. The whole chord is whole a seventeenth time, the sixteenth verse answered again, and something under that stillness is listening for the seventeenth verse, in kettle order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer with the kettle left on. Together, as always. Quietly. In kettle-warm order."}],
          function(){updateObjective()});
      }else if(flag("rematch13LadderDone")&&!flag("rematch14Announced")&&
               P.mode==="sail"){
        setFlag("rematch14Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten thirteen times, and every rival on the board wants a fourteenth season! The fourteenth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Windowmere, and Kettlemere, Gullwing. I go last, obviously, on kettle-warm water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
