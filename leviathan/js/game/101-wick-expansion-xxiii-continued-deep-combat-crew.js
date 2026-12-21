/* Leviathan game script 101 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXIII, continued — Deep combat, crew shore
   leave chapter fourteen, crew personal quests thirteenth chapters,
   the twelfth rematch season against the whole rival
   roster, and the fifteenth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff23(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed23(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle23(){return L.ngCycle?L.ngCycle():0}
function odessaSettled23(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint23(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined23(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled23();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled23();
}

/* ---------- combat: kinds, the Unhomed, Fifteenth Keeping -- */
var KIND23=L.kind23;
function addKind23(kind,map,x,y,scale){
  var base=(kind==="homewraith"||kind==="unhomed")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="homewraith"?320:340)*(scale||1));
  return e;
}
var bossWarnAt23=0;
var _damageEnemy23=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unhomed"&&!flag("echoesHomeDone")){
    if(performance.now()-bossWarnAt23>4000){
      bossWarnAt23=performance.now();
      toast("It does not stir",
        "The Unhomed sleeps until the fifteen threshold-lanterns stand lit together — mirror to mirror, nobody lit alone.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy23(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unhomed"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNHOMED OPENS THE FOURTEENTH KEEPING":"THE UNHOMED CRACKS LIKE OPAL GLASS",
          frac>0.5?"Return wraiths answer the fifteenth keeping!":"One more breath, captain — finish the fifteenth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#e8734a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind23("homewraith","threshold",14,10,1.3);
          addKind23("homewraith","threshold",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy23=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND23[e.kind]){
    var k=KIND23[e.kind];
    e.dead=e.kind==="unhomed"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#e8734a":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"duskplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unhomed"&&!flag("homemereBoss")){
      setFlag("homemereBoss");
      aff23("Wren Halloway",3);aff23("Maren Quill",3);aff23("Tova Renn",2);aff23("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff23("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unhomed",text:"...THE CREW... IS... KEPT RETURN... IN THE KEPT-AFTER-AFTER SHORE... THE FOURTEENTH KEEPING... IS... WHOLE..."},
        {who:"The Threshold Deep",text:"The great duskglass of its body cracks along a seam of star-glass, and the inside of the keeping of the homecoming lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, and one new shore with a light in the window in duskglass ink, in sight of Sothmere's standing stones."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next — and in what was with a light in the window. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Twenty-three shores, six berths, one chord, heard fourteen times. There is one verse left, little sword-bearer: the Still Water is listening for it, in welcomed-home order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Home Orb, captain, and the Fifteenth Keeping Blade — then Ines's kettle, Mira Solace's kettle, Odile's kettle, Alba's kettle, Berta's kettle, Mabel's kettle, Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-third dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, KEPT RETURN","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next — and the keeping of the homecoming kept around them, announced in duskglass ink.",7600)})},600);
    }
    return;
  }
  _killEnemy23(e);
};
var _castSpell23=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="home"){_castSpell23();return}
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
      damageEnemy(e,Math.round(rand(70,84))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#e8734a",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(32);restoreMp(15);
  if(L.addCharge)L.addCharge(12);
  toast("THE FOURTEENTH KEEPING","Everything with a light in the window shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unhomed sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova23={phase:"idle",t:3,x:0,y:0};
var _updateEnemies23=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unhomed"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesHomeDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unhomed"&&e.hp>0&&!flag("echoesHomeDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies23(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova23.phase="idle";nova23.t=3;return}
  nova23.t-=dt;
  if(nova23.phase==="idle"&&nova23.t<=0){
    nova23.phase="warn";nova23.t=1.15;
    nova23.x=P.x;nova23.y=P.y;
    dmgNumber(nova23.x,nova23.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova23.phase==="warn"&&nova23.t<=0){
    nova23.phase="idle";nova23.t=rand(3.4,4.8);
    spawnBurst(nova23.x,nova23.y-.4,"#e8734a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova23.x,nova23.y)<1.9){
      hurtPlayer(rand(45,56),nova23.x,nova23.y);
      toast("The fifteenth keeping lands!","It has your address, captain — welcomed home. Keep moving.");
    }else dmgNumber(nova23.x,nova23.y-1.8,"missed","xp");
  }
};
L.nova23State=function(){return nova23};
var _openChest23=openChest;
openChest=function(c){
  if((c.loot.orb==="home"||c.loot.gear==="fifteenthKeepingBlade")&&!flag("echoesHomeDone")){
    SFX.deny();
    showDialogue("The home reliquary",["No lock, no keyhole — fifteen duskglass-shaped hollows in the lid, duskglass and star-glass. The threshold-lanterns are waiting to be lit together, mirror to mirror."]);
    return;
  }
  _openChest23(c);
};

/* Odessa answers the Unhomed too */
var ally23=null,ally23CooldownUntil=0,ally23Summoned=false;
function bossNear23(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unhomed"||e.map!==P.map||e.hp<=0||!flag("echoesHomeDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa23=L.summonOdessa;
function summonOdessa23(){
  var boss=bossNear23();
  if(!boss||!flag("rivalAlly"))return _summonOdessa23();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally23){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally23Summoned||performance.now()<ally23CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally23Summoned=true;
  ally23CooldownUntil=performance.now()+90000;
  var odessa=npcNamed23("Odessa Rusk");
  ally23={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally23.x,ally23.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,94+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unhomed. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa23;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear23()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa23();
  }
},true);
var _ensureHUD23=ensureHUD;
ensureHUD=function(){
  _ensureHUD23();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden23Hook){
    b.dataset.warden23Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear23()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa23();
      }
    },true);
  }
};
L.ally23State=function(){return ally23};
L.bossNear23=bossNear23;

/* the full crew, welcomed home: the Fifteenth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="fifteenthkeeping"}))
  L.combos.push({id:"fifteenthkeeping",name:"The Fifteenth Keeping",crew:"the full crew",cost:90,color:"#e8734a",
    desc:"Six berths, one keeping of the homecoming shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("homemereBoss")&&odessaSettled23()},
    hint:"Silence the Unhomed below Homemere, with Odessa settled one way or the other."});
function fifteenthKeepingSelected23(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="fifteenthkeeping"&&sel.unlocked());
}
function triggerFourteenthKeeping23(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="fifteenthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the fifteenth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(74,86))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(30);
  toast("THE FIFTEENTH KEEPING","Six berths, one keeping of the homecoming: “Kept after after — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo23=L.triggerCombo;
L.triggerCombo=function(){
  if(fifteenthKeepingSelected23())return triggerFourteenthKeeping23();
  return _triggerCombo23();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&fifteenthKeepingSelected23()){
    e.preventDefault();e.stopPropagation();audio();triggerFourteenthKeeping23();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&fifteenthKeepingSelected23()){
    e.preventDefault();e.stopPropagation();audio();triggerFourteenthKeeping23();
  }
},true);

/* ---------- crew shore leave, chapter thirteen ----------
   The crew, ashore a thirteenth time, further along still: each
   scene asks for chapter twelve first, and pays regard for
   having come back eleven times. */
var SHORE_LEAVE14=[
  {id:"wren_homemere",x:20.5,y:71.5,crew:"Wren Halloway",needs:"leave13_wren_returnmere",
   needsWhere:"Wren on the Returnmere threshold terrace",
   label:"Shore leave XIV: Wren, threshold terrace",
   lines:function(){return[
     {who:"Threshold terrace, Homemere",text:"Wren is haggling with Iris over duskplums with the seriousness of a treaty negotiation. Iris is losing on purpose. Some things travel every shore, and chapter thirteen is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter thirteen rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — twenty-three shores, and this one is in sight of Sothmere's standing stones. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆65)",
        effect:function(){
          if(P.gold<65)return["Your purse disagrees. Iris presses two duskplums on you anyway. “For the crew,” he says. “Pay me in stories.” (+2 Duskplums, somehow)"];
          P.gold-=65;if(P.inv.duskplum!=null)P.inv.duskplum+=3;aff23("Wren Halloway",2);updateHUD();
          return["Iris wraps the basket like a christening. Wren eats a duskplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter thirteen.” (+3 Duskplums)"]}},
       {label:"“Race you to the threshold-lanterns. Loser carries the plums.”",
        effect:function(){aff23("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The welcomed-home shore applauds nobody in particular."]}},
       {label:"Sit by the threshold terrace and watch the light keep after after a while.",
        effect:function(){aff23("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, kettle smoke, a pool holding stars at noon, and Homemere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Twenty-three shores. So are we.”"]}}]}]}},
  {id:"maren_returnmere",x:131.5,y:85.5,crew:"Maren Quill",needs:"leave13_maren_welcomemere",
   needsWhere:"Maren on the Welcomemere terrace",
   label:"Shore leave XIV: Maren, threshold terrace",
   lines:function(){return[
     {who:"Threshold terrace, Returnmere",text:"Maren is copying the duskglass rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, fourteen chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore at the western edge of the chart that nobody charted at all, because it was welcomed home. Progress, captain. What does the deep sound like to you, here, in the duskglass?",choice:[
       {label:"“Like a question, finally answered back. Fourteen times.”",
        effect:function(){aff23("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in kept-after-next order. That's the whole arrangement, welcomed home.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff23("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, fifteen threshold-lanterns. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff23("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The duskglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_latermere",x:11.5,y:101.5,crew:"Tova Renn",needs:"leave13_tova_latermere",
   needsWhere:"Tova on the Latermere terrace",
   label:"Shore leave XIV: Tova, duskglass terrace",
   lines:function(){return[
     {who:"Duskglass terrace, Latermere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a thirteenth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter thirteen?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff23("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Alba says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept next.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff23("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, and now the duskglass keeps later.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff23("Tova Renn",1);healPlayer(28);
          return["Tomorrow meadow turns. Kettle sings. Some shore leave is just being warm, together, in the mint."]}}]}]}},
  {id:"briony_welcomemere",x:135.5,y:8.5,crew:"Ser Briony Hart",needs:"leave13_briony_aftermere",
   needsWhere:"Briony on the Aftermere silver terrace",
   label:"Shore leave XIV: Briony, lantern terrace",
   lines:function(){return[
     {who:"Lantern terrace, Welcomemere",text:"Briony stands below the welcome-bells with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter thirteen."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the duskglass kept it later, and the return kept it home. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff23("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the threshold rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept after after.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff23("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, duskglass, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff23("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The threshold rows pretend not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_returnmere",x:128.5,y:87.5,crew:"Odessa Rusk",needs:"leave13_odessa_welcomemere",
   needsWhere:"Odessa on the Welcomemere terrace",
   label:"Shore leave XIV: Odessa, Returnmere east terrace",
   lines:function(){return[
     {who:"East terrace, Returnmere",text:"Odessa Rusk is leaving a chart kept return with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, fourteen chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter thirteen: no tolls, no duels, no charting anything that hums — except this shore, which the deep left kept return for us, and the one at the western edge of the chart, which it left welcomed home. Mira Solace's kitchen is arguing with the duskglass terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Mira Solace's rules.”",
        effect:function(){aff23("Odessa Rusk",2);healPlayer(30);
          return["Laterfin, duskglassplum, two crews arguing about whose captain eats first until Mira Solace settles it with a spoon and leaves the count kept return. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept after after.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff23("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tansy taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the duskglass.",
        effect:function(){aff23("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the duskglass of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_homemere",x:14.5,y:71.5,crew:"the full crew",needs:"leave13_crew_returnmere",
   needsWhere:"the full crew on the Returnmere threshold green",
   label:"Shore leave XIV: the full crew, threshold green",
   lines:function(){return[
     {who:"Threshold green, Homemere",text:"Six mugs from Lumen, duskglass pools holding stars at noon, duskplums on the terrace wall, and the Threshold Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the homecoming, with Sothmere on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, and welcomed home. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff23("Wren Halloway",2);aff23("Maren Quill",1);aff23("Tova Renn",1);aff23("Ser Briony Hart",1);aff23("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept after after,” Odessa adds, and raises her mug to the welcomed-home shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, twenty-three shores' worth of nerve.”",
        effect:function(){aff23("Tova Renn",2);aff23("Ser Briony Hart",1);aff23("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, duskglass, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the kept-home part of the chart.",
        effect:function(){aff23("Maren Quill",2);aff23("Wren Halloway",1);aff23("Odessa Rusk",1);
          return["“To the keeping of the homecoming,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Tilly definitely taught them that."]}}]}]}}
];
SHORE_LEAVE14.forEach(function(sl){
  clearPoint23(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined23(sl.crew)){
        showDialogue("Shore leave, chapter thirteen",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter thirteen",[
          "Chapter fourteen asks for chapter thirteen first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave14_"+sl.id)){
        showDialogue("Shore leave, chapter thirteen",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave14_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave14=SHORE_LEAVE14;
function leave14Count(){
  return SHORE_LEAVE14.filter(function(sl){return flag("leave14_"+sl.id)}).length;
}
L.leave14Count=leave14Count;

/* ---------- crew personal quests, thirteenth chapters ----------
   Each asks for the eleventh chapter first, begins where that
   choice landed on Returnmere, and resolves on Homemere, the
   twenty-third shore. Stage rides the same q.talk counter:
   16 = eleventh chapter done, 17 = twelfth begun, 18 = twelfth
   done. Odessa's thirteenth chapter asks for her Returnmere shore
   leave and rides its own counter, so her eleventh chapter is
   never un-written. */
function personal13Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff23(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff23(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff23(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff23(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff23(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff23(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL13=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Homecoming",gear:"wrenHome",
   start:{x:129.5,y:85.5,label:"Personal XIII: Wren, Returnmere dock"},
   resolve:{x:6.5,y:71.5,label:"Personal XIII: Wren, Homemere dock"}},
   personal13Lines("Wren Halloway","Returnmere dock, the Shore of the Kept Return","Homemere dock, the Shore of the Welcomed Home",
    ["Wren is turning a duskglass bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later. The handwriting is hers, welcomed home. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore at the western edge of the chart that exists because the deep asked what we would keep after after, and June keeps a duskglass for sailors coming home threshold. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes next after. Will you take me to Homemere?",
     "“Homemere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Homemere dock, captain, by the threshold stones. Ask me there — and mean it.”",
     "“What later does a scout leave?”",
     "“A lit one, finally.” She grins, wobbly at the edges. “Homemere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the duskglass a while first.",
     "Gulls, duskglass light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Homemere, then. When you're ready. I almost am.”"],
    ["Threshold terraces, duskglass pools, and Wren reading a duskglass bell-token aloud to the west sea. The threshold rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Homemere watching.",
     "...Huh. Kept after after, I think. Captain — what does it say, for the record? I wrote it three ways and June refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Homecoming — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Homemere, for whoever sails after after.”",
     "She sets it by June's duskglass, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenHome","Wren's Homecoming")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Home Atlas",gear:"marenHomeAtlas",
   start:{x:135.5,y:83.5,label:"Personal XIII: Maren, Returnmere terrace"},
   resolve:{x:10.5,y:69.5,label:"Personal XIII: Maren, Homemere terrace"}},
   personal13Lines("Maren Quill","Threshold terrace, Returnmere","Duskglass terrace, Homemere",
    ["Maren is copying the finished keeping-after-next into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next in a careful hand. After it, one more page — welcomed home in duskglass ink that is not hers, with a shore at the western edge of the chart.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, and the keeping-after-next for one after that. Now the deep has left my atlas welcomed home. Marlow Fenwick keeps the thresholdwright's bothy on Homemere. I want the atlas finished properly — lanternwright to thresholdwright. Will you take me?",
     "“Homemere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Duskglass terrace, captain. Lantern lit, chart open, keeping of the homecoming coming. That's the whole arrangement.”",
     "“Ready to be left welcomed home by the deep?”",
     "“The rule was a keeper stays.” She looks at the duskglass ink, then at you. “Then a captain asked, nine times. Homemere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The duskglass ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the homecoming, and the last margin.”"],
    ["Marlow Fenwick's threshold-cloth covers the terrace stones, duskglass ink and white saltglass in a careful hand. Maren opens the atlas to the kept-home page and waits, pen ready, lantern lit against a keeping of the homecoming that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one kept-home line. What do I write under Homemere?",
     "“Here be listening — welcomed home, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, welcomed home.' Marlow pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be threshold, if you sail it right.”",
     "“Threshold.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the homecoming from inside it, in sight of Sothmere's standing stones. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the homecoming is the later crew's,” Maren says, smiling."],
    "marenHomeAtlas","Maren's Home Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Home Spring",gear:"tovaHomeSpring",
   start:{x:134.5,y:87.5,label:"Personal XIII: Tova, Returnmere south terrace"},
   resolve:{x:11.5,y:73.5,label:"Personal XIII: Tova, Homemere south terrace"}},
   personal13Lines("Tova Renn","South terrace, Returnmere","South terrace, Homemere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in duskglass light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the homecoming.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, and my after here, captain. Now I want the welcomed-home shore: duskglass pool, threshold rows, no ice anywhere in the story. Homemere. Will you take me?",
     "“Homemere's duskglass pool. Warmest keeping of the homecoming we know.”",
     "“Kept-after-after shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the homecoming does it with me.” She grins into the steam. “Homemere, captain. Defrosting at the western edge of the chart this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, duskglass light, twelve notes breathing in. “Homemere next, captain. The duskglass pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, duskplums on the wall, threshold rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the homecoming, entirely.",
     "Ask me properly, captain. Warm water, welcomed-home shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, welcomed-home shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the homecoming.”",
     "“Staying by choice is different.” She raises a mug June left on the stones. “Mira Solace says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count welcomed home to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, duskglass light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the homecoming."],
    "tovaHomeSpring","Tova's Home Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Home Standard",gear:"brionyHomeStandard",
   start:{x:135.5,y:86.5,label:"Personal XIII: Briony, Returnmere green"},
   resolve:{x:12.5,y:72.5,label:"Personal XIII: Briony, Homemere green"}},
   personal13Lines("Ser Briony Hart","Threshold green, Returnmere","Duskglass green, Homemere",
    ["Briony is reading the duskglass terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a duskglass ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the thirteenth note itself. Now there is a twenty-third shore keeping the keeping of the homecoming in threshold-lanterns, at the western edge of the chart, and a herald should announce her crew there too — properly, within sight of Sothmere's standing stones. Will you take me?",
     "“Homemere's duskglass green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Duskglass green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, welcomed home.” No deliberation at all. “Six berths, twenty shores, one chord. Duskglass green, captain. Let the keeping of the homecoming hear it.”",
     "Watch the duskglass a while first.",
     "Duskglass, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Homemere, and an announcement at the western edge of the chart.”"],
    ["Threshold terraces, white saltglass, and the threshold rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the homecoming itself. Who are we, for the record — welcomed home?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, twenty-three shores, one chord — together, as always!” She ties the duskglass ribbon to your satchel.",
     "“Listeners. Above, below, and welcomed home, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Homemere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, and in the keeping of the homecoming, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, welcomed home!” The banners at home will hear about this. So will the keeping of the homecoming."],
    "brionyHomeStandard","Briony's Home Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Home Berth",gear:"odessaHomeBerth",
   start:{x:128.5,y:83.5,label:"Personal XIII: Odessa, Returnmere dock"},
   resolve:{x:5.5,y:69.5,label:"Personal XIII: Odessa, Homemere dock"}},
   personal13Lines("Captain Odessa Rusk","Returnmere dock, the Shore of the Kept Return","Homemere dock, the Shore of the Welcomed Home",
    ["Odessa Rusk is leaving a chart kept after next with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and welcomed home.",
     "A personal matter, Gullwing, which I do not have, officially, thirteenth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a welcomed-home shore at the western edge of the chart with a thresholdwright's bothy, and Marlow Fenwick will witness a welcomed-home berth properly. Will you take me to Homemere and watch me claim it?",
     "“Homemere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Homemere dock, captain, by the threshold stones. Ask me there — and mean it. Manners impeccable, keeping of the homecoming otherwise.”",
     "“What does a captain claim, thirteenth chapter?”",
     "“Her own keeping of the homecoming, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Homemere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the duskglass. “Homemere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Threshold terraces, duskglass pools, and Captain Odessa Rusk claiming her own welcomed-home berth under her own nameplate, witnessed by Marlow Fenwick, two crews, and every gull at the western edge of the chart. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Marlow refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Home Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and welcomed home lit.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the homecoming. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the homecoming itself. “Captain, crew, rival, ally — welcomed home, and mine.” The gulls applaud. Tilly definitely taught them that."],
    "odessaHomeBerth","Odessa's Home Berth"))
];
function personal13Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal13SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal13Need(q){return q.id==="odessa"?18:24}
function personal13Begun(q){return q.id==="odessa"?19:25}
function personal13DoneStage(q){return q.id==="odessa"?20:26}
PERSONAL13.forEach(function(q){
  clearPoint23(q.start.x,q.start.y);
  clearPoint23(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal13Stage(q);
      if(!crewJoined23(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a thirteenth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a thirteenth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave14_odessa_returnmere")){
        showDialogue(q.title,["A thirteenth chapter waits here, captain — but Odessa's Returnmere shore leave comes first. Take the afternoon with her on the east terrace, chapter fourteen of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal13Need(q)){
        showDialogue(q.title,["A thirteenth chapter waits here, captain — but the twelfth comes first. See "+q.crew.split(" ")[0]+"'s twelfth personal matter through on Returnmere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal13DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the homecoming. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal13Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Homemere — "+q.resolve.label.replace("Personal XIII: ","")+". The memory builds, like a chart, welcomed home."]);
        return;
      }
      personal13SetStage(q,personal13Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal13Stage(q);
      if(!crewJoined23(q.crew)||st<personal13Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the thirteenth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XIII: ","")+"."]);
        return;
      }
      if(st>=personal13DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the homecoming. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal13SetStage(q,personal13DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests13=PERSONAL13;
L.personal13Stage=function(id){
  var q=PERSONAL13.filter(function(x){return x.id===id})[0];
  return q?personal13Stage(q):0;
};
function personal13Count(){
  return PERSONAL13.filter(function(q){
    return personal13Stage(q)>=personal13DoneStage(q)}).length;
}
L.personal13Count=personal13Count;

/* ---------- two new routes on the return run ---------------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="homemere"}))
    L.races.push({id:"homemere",name:"Returnmere → Homemere (the Home Crossing)",from:"returnmere",to:"homemere",
      buoys:[[142,102],[112,108],[84,100],[44,94],[18,80]],rival:"Captain Odessa Rusk",speed:10.1,par:132,prize:3300,
      known:function(){return flag("homemereVisited")},
      gate:"Fourteenth-verse water — stand on Homemere first, in the far west sea."});
  if(!L.races.some(function(r){return r.id==="longhomemere"}))
    L.races.push({id:"longhomemere",name:"Homemere → Gulvane (the Long Home Run)",from:"homemere",to:"harbor",
      buoys:[[8,62],[24,58],[48,58]],rival:"Bex, first mate of the Knife",speed:10.2,par:64,prize:3200,
      known:function(){return flag("homemereVisited")},
      gate:"Fourteenth-verse water — stand on Homemere first, in the far west sea."});
}

/* ---------- the twelfth rematch season ----------
   The whole roster is beaten nine times; now every rival on
   the board wants a twelfth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH12_LADDER=[
  {id:"pell",name:"Old Pell",route:"longlatermere",boost:.4,prize:900,
   line:"Twelfth season, allegedly retired. Latermere to Gulvane, the long later run, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"somedaymere",boost:.35,prize:1050,
   line:"Latermere to Somedaymere, Gullwing, the way the seasons taught us. Buoys in order. No cutting the silver water."},
  {id:"odo",name:"Captain Odo Marr",route:"longsomedaymere",boost:.3,prize:1200,
   line:"Somedaymere to Gulvane, captain, and a coin left for safe returns. Buoys in order. The nacre is watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"welcomemere",boost:.25,prize:1350,
   line:"Somedaymere to Welcomemere, Gullwing, the Welcome Crossing. Buoys in order. Mind the lantern margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"returnmere",boost:.2,prize:1600,
   line:"Welcomemere to Returnmere, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longreturnmere",boost:.15,prize:2000,
   line:"Captain's orders, Gullwing: twelfth season, race you proper, no quarter, supper after. The long return run, home from the south-east edge of the chart. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"homemere",boost:.1,prize:2550,
   line:"The twelfth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Returnmere to Homemere, the Home Crossing, on welcomed-home water. Manners impeccable — canvas otherwise."}];
function rematch12Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch12Won(id){return flag("rematch12Win_"+id)}
function rematch12Count(){
  return REMATCH12_LADDER.filter(function(r){return rematch12Won(r.id)}).length;
}
function rematch12Unlocked(i){
  return flag("rematch11LadderDone")&&(i===0||rematch12Won(REMATCH12_LADDER[i-1].id));
}
function restoreRematch11Speed(){
  REMATCH12_LADDER.forEach(function(rung){
    var r=rematch12Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch11(i){
  var rung=REMATCH12_LADDER[i],route=rematch12Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Twelfth Rematch Season",text:"A race is already on the water, captain. The season keeps after after — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch12Unlocked(i)){
    scene([{who:"The Twelfth Rematch Season",text:flag("rematch11LadderDone")?
      "That rung is covered, captain: beat "+REMATCH12_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The twelfth-season board is chalked but covered, captain: beat the whole rival roster in the eleventh rematch season first — Pell to Odessa herself — and every rival on the board will want a twelfth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Twelfth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch12RaceActive",i+1);
  setNum("#rematch12RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch12RaceActive",0);
    restoreRematch11Speed();
    return false;
  }
  setTimeout(function(){
    toast("TWELFTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH12_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch11Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Twelfth Rematch Season",text:"A race is already on the water, captain. The season keeps after after — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch11LadderDone")){
    scene([
      {who:"The Twelfth Rematch Season",text:"The twelfth-season board is chalked but covered, captain: beat the whole rival roster in the eleventh rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a twelfth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all seven times first, Gullwing. Then we queue up to lose to you properly a twelfth time, one rung at a time, and I insist on going last, on welcomed-home water. Manners.”"}]);
    return;
  }
  var lines=["The twelfth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a twelfth time, pays the Twelfth Season Pennant. Odessa's final waits on Homemere — fourteenth-verse water.",
    "Rungs beaten: "+rematch12Count()+" / "+REMATCH12_LADDER.length];
  REMATCH12_LADDER.forEach(function(rung,i){
    var route=rematch12Route(rung);
    lines.push((rematch12Won(rung.id)?"⚓ ":rematch12Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch12Won(rung.id)?" · beaten":
      rematch12Unlocked(i)?" · uncovered":" · beat "+REMATCH12_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH12_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch12Won(rung.id)?" · beaten again for pride":"")+
        (rematch12Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch12Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH12_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch11(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps after after.”"]}});
  scene([{who:"The Twelfth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:59.5,r:2.6,label:"The Twelfth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch11Ladder()}},
  {map:"world",x:19.5,y:73,r:2.6,label:"The Twelfth Rematch Season board — Returnmere",verb:"READ",
   fn:function(){openRematch11Ladder()}},
  {map:"world",x:19.5,y:73.5,r:2.6,label:"The Twelfth Rematch Season board — Homemere",verb:"READ",
   fn:function(){openRematch11Ladder()}},
  {map:"world",x:20.5,y:68.5,r:2.3,label:"The Shore-to-Shore Regatta board — Homemere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:21.5,y:72.5,r:2.3,label:"The Regatta Season ladder — Homemere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint23(59.5,59.5);clearPoint23(19.5,73.5);clearPoint23(19.5,73.5);
clearPoint23(20.5,68.5);clearPoint23(21.5,72.5);
L.rematch12Ladder=REMATCH12_LADDER;
L.openRematch11Ladder=openRematch11Ladder;
L.startRematch11=startRematch11;
L.rematch12Count=rematch12Count;
L.rematch12Unlocked=rematch12Unlocked;

/* duskfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO23=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoSomedaymere","cargoWelcomemere","cargoReturnmere","cargoHomemere"];
var _buyEntry23=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO23.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO23.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry23(e);
};
/* thresholdfin run duskglass off the Homemere dock */
var _onCatch23=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="homemere"&&caught!=="thresholdfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.thresholdfin=(P.inv.thresholdfin||0)+1;
    caught="thresholdfin";
    setTimeout(function(){
      toast("Caught: Thresholdfin!","Always arriving a breath late, duskglass as kept-home light. Iris pays ◆156 — or bake it with duskplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch23)_onCatch23(caught,zone);
};

/* ---------- the Still Water: the fifteenth verse ----------
   On the fifteenth listening, with the whole chord heard again,
   the fourteenth verse answered again, and the Unhomed
   silenced, the stillness asks for the answer in
   welcomed-home order — tide, gale, prism, above, and the
   rest left welcomed home, on purpose. Listening, not
   killing; the mystery deepens and holds. */
var stillVerse15=null,stillVerse15Cooldown=0;
function stillVerse15Done(){return num("#stillVerse15Cycle")===ngCycle23()+1}
function stillVerse15Ready(){
  return ngCycle23()>=14&&L.chordWhole&&L.chordWhole()&&flag("stillVerse14Met")&&
    num("#stillVerse14Cycle")===ngCycle23()+1&&flag("homemereBoss")&&!stillVerse15Done();
}
var NOTE_ANSWER15=[
  {id:"gale",label:"Answer with the bell note first — the gale, rung under water, the door opening for whoever is still out in it.",color:"#e8734a",freq:587},
  {id:"tide",label:"Answer with the tide note — G, warm as a held hand, home second and home always.",color:"#3aa8d8",freq:392},
  {id:"above",label:"Answer with the above note — first light, announced properly, over a welcomed home.",color:"#ffd98a",freq:1046},
  {id:"prism",label:"Answer with the prism note last — light, folded true, left burning in the window.",color:"#b8e8e2",freq:784}];
function stillVerse15Step(step){
  var want=NOTE_ANSWER15[step];
  var options=NOTE_ANSWER15.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in welcomed-home order — and the rest it is not asking for. Answer the four the way the welcomed-home shore answers a chart: gale first, captain, threshold, and leave the rest welcomed home. The crew holds its breath in harmony, welcomed home.":
    "Note "+(step+1)+" of four, in welcomed-home order. The stillness leans closer, the way a harbor leans toward a bell it has heard fourteen times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse15Finale()},60);return null}
          setTimeout(function(){scene([stillVerse15Step(step+1)])},60);
          return["True, in welcomed-home order. The ring under the Gullwing brightens at the edges, like a chart learning what it left welcomed home."];
        }
        setTimeout(function(){scene([stillVerse15Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a duskglass rung in the thirteenth listening's order. Maren, quietly: “Gale, tide, above, prism, captain. Kept-after-after order, threshold — and the rest left welcomed home. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse14(){
  if(stillVerse15||!stillVerse15Ready())return false;
  stillVerse15={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the fifteenth verse is this listening's answer; the earlier
     verses will keep after after for another listening */
  setNum("#leviathanCycle",ngCycle23()+1);
  setNum("#stillVerse15Visits",num("#stillVerse15Visits")+1);
  [1046,784,587].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a fifteenth time — not calm, still, the way a room goes still when someone in it starts listening for the fifteenth time. The Gullwing's wake stops braiding, welcomed home. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left welcomed home around them."},
    {who:"Maren Quill",text:"Captain. I charted this water fourteen times and called the chart finished fourteen times. The fifteenth listening disagrees, in duskglass ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what homecoming we will keep for whoever comes next after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in welcomed-home order. Whatever it is, it listened to the whole chord fourteen times and would like to hear it the way the welcomed-home shore hears a chart. On purpose. From us."}];
  if(flag("homemereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in welcomed-home order. Some audiences are not announced to. Some audiences are answered — fourteen times, and left the keeping of the homecoming of their own."});
  lines.push(stillVerse15Step(0));
  scene(lines);
  return true;
}
function stillVerse15Finale(){
  scene([
    {who:"The Still Water",text:"Gale. Tide. Above. Prism. The four rings under the Gullwing close into one, welcomed home, and the rest stay open, welcomed home, the way a duskglass stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard fourteen times."},
    {who:"The Listener",text:"...You hear it too, then. Fourteen times. Not waking. Not sleeping. Listening back — and now, keeping for whoever comes next. Little sword-bearer. Little crew. When the chart runs out a fifteenth time, what will you return home whoever comes after you? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the fifteenth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse15Withdraw()},50);return null}},
      {label:"Leave the rest welcomed home, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse15Complete("keptafter")},50);return null}},
      {label:"“Our names, captain and crew, welcomed home.”",
       effect:function(){setTimeout(function(){stillVerse15Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse15Complete("silence")},50);return null}}]}]);
}
function stillVerse15Withdraw(){
  stillVerse15=null;stillVerse15Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, welcomed home. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the fifteenth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the homecoming and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In welcomed-home order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse15Complete(how){
  var first=!flag("stillVerse15Met");
  setFlag("stillVerse15Met");
  setNum("#stillVerse15Cycle",ngCycle23()+1);
  setNum("#stillVerse15Answer",how==="keptafter"?1:how==="names"?2:3);
  stillVerse15={t:0,phase:"afterglow"};
  var gold=first?3100:1550;
  gainGold(gold,ship.x,ship.y);gainXp(first?540:270,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff23(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff23("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.fifteenthVerse=true;
    rewardLine=" The Fifteenth Verse is yours — MENU → GEAR.";
  }
  if(how==="keptafter")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [587,392,1046,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#e8734a",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptafter:[{who:"The Still Water",text:"Four notes go into the keeping of the homecoming in Maren's careful hand, and the rest stays welcomed home, together, welcomed home — and under the hull, vast and unhurried, something harmonizes around the gap, the way a duskglass harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-three shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the homecoming in Maren's careful hand — captain and crew, berth by berth, welcomed home — and under the hull, vast and unhurried, something harmonizes, welcomed home, the way a fifteenth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-three shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, welcomed home, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, twenty-three shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — fourteen times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the homecoming keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in welcomed-home order, and it asked us a question back, and nobody can prove a word of it. June's kettle. Mira Solace's kettle. Odile's kettle. Alba's kettle. Berta's kettle. Mabel's kettle. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Fourteen times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE FIFTEENTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse15Ready=stillVerse15Ready;
L.startStillVerse14=startStillVerse14;
L.stillVerse15State=function(){return stillVerse15};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc23=0;
var _updatePlayer23=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the twenty-third shore's road, like
     every other shore's: threshold-lanterns sleep again, the
     Unhomed sleeps again. The keeping of the homecoming itself —
     stillVerse14Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#homemereCycleSeen")!==ngCycle23()){
    setNum("#homemereCycleSeen",ngCycle23());
    ["homemereVisited","enteredThreshold","echoesHomeDone","homemereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoHomeLo",0);setNum("#echoHomeHi",0);
  }
  if(stillVerse15Cooldown>0)stillVerse15Cooldown-=dt;
  if(stillVerse15&&stillVerse15.phase==="afterglow"){
    stillVerse15.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#e8734a",3,1.2,1.1,.1,-.6);
    if(stillVerse15.t>26)stillVerse15=null;
  }
  /* the fifteenth verse takes this listening's Still Water once
     the fourteenth verse has been answered again */
  if(stillVerse15Ready()&&stillVerse15Cooldown<=0&&!stillVerse15&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse14();
  }
  _updatePlayer23(dt);
  if(!P.started)return;
  tickAcc23+=dt;
  if(tickAcc23>=.5){
    tickAcc23=0;
    /* a twelfth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch11=Math.round(num("#rematch12RaceActive"));
    if(activeRematch11>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH12_LADDER[activeRematch11-1];
      setNum("#rematch12RaceActive",0);
      restoreRematch11Speed();
      if(rung&&num("#raceWins")>num("#rematch12RaceWins0")){
        var firstWin=!rematch12Won(rung.id);
        if(firstWin){
          setFlag("rematch12Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(64,P.x,P.y);
          aff23("Wren Halloway",1);
          if(rung.id==="odessa")aff23("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Twelfth Rematch Season",text:"Rung "+activeRematch11+" of "+REMATCH12_LADDER.length+" chalks itself in duskglass and star-glass: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch12Count()+" / "+REMATCH12_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("TWELFTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch11+" / "+REMATCH12_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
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
    /* the whole roster, beaten a twelfth time in order */
    if(rematch12Count()>=REMATCH12_LADDER.length&&!flag("rematch12LadderDone")&&!uiOpen){
      setFlag("rematch12LadderDone");
      P.ownedGear.twelfthSeasonPennant=true;
      aff23("Odessa Rusk",3);aff23("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Twelfth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a twelfth time in order on newer water. The Twelfth Season Pennant flies, duskglass and star-glass, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the twelfth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, welcomed home.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE TWELFTH SEASON","The Twelfth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter thirteen, complete: six afternoons */
    if(leave14Count()>=6&&!flag("leave14Done")&&!uiOpen){
      setFlag("leave14Done");
      P.ownedGear.fourteenthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter fourteen",text:"A threshold terrace, a duskglass terrace, a silver terrace, a tomorrow terrace, an east terrace, and a threshold green — six afternoons, fourteen chapters each, every choice landed kindly on the welcomed-home shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Fourteenth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, welcomed home."}],
        function(){updateObjective();
          toast("THE THIRTEENTH AFTERNOON","All six chapter-fourteen shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal thirteenth chapters, complete: five matters, witnessed */
    if(personal13Count()>=5&&!flag("personal13Done")&&!uiOpen){
      setFlag("personal13Done");
      P.ownedGear.thirteenthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, thirteenth chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, thirteen chapters each, every choice landed kindly on the welcomed-home shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Thirteenth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, welcomed home."}],
        function(){updateObjective();
          toast("THE TWELFTH CHAPTER","All five thirteenth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse14Met")&&!flag("homemereVisited")&&
         !flag("homemereAnnounced")&&P.mode==="sail"){
        setFlag("homemereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the far west sea west of Sothmere Isle, past the sunset water, the home current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Homemere, the Shore of the Welcomed Home. Twenty-third shore. Threshold terraces, duskplum terraces, and a deep of fifteen threshold-lanterns."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what homecoming we would keep, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels welcomed home. And captain: chapter fourteen of shore leave and our thirteenth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse15Ready()&&num("#stillVerse15AnnouncedCycle")!==ngCycle23()+1&&
               P.mode==="sail"){
        setNum("#stillVerse15AnnouncedCycle",ngCycle23()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a fifteenth time — welcomed home, if a stillness can be welcomed home. The whole chord is whole a fifteenth time, the fourteenth verse answered again, and something under that stillness is listening for the fifteenth verse, in welcomed-home order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer welcomed home. Together, as always. Quietly. In welcomed-home order."}],
          function(){updateObjective()});
      }else if(flag("rematch11LadderDone")&&!flag("rematch12Announced")&&
               P.mode==="sail"){
        setFlag("rematch12Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten nine times, and every rival on the board wants a twelfth season! The twelfth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Returnmere, and Homemere, Gullwing. I go last, obviously, on welcomed-home water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
