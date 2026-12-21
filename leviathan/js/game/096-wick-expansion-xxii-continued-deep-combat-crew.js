/* Leviathan game script 096 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXII, continued — Deep combat, crew shore
   leave chapter thirteen, crew personal quests twelfth chapters,
   the eleventh rematch season against the whole rival
   roster, and the fourteenth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff22(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed22(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle22(){return L.ngCycle?L.ngCycle():0}
function odessaSettled22(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint22(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined22(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled22();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled22();
}

/* ---------- combat: kinds, the Unreturned, Fourteenth Keeping -- */
var KIND22=L.kind22;
function addKind22(kind,map,x,y,scale){
  var base=(kind==="returnwraith"||kind==="unreturned")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="returnwraith"?320:340)*(scale||1));
  return e;
}
var bossWarnAt22=0;
var _damageEnemy22=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unreturned"&&!flag("echoesReturnDone")){
    if(performance.now()-bossWarnAt22>4000){
      bossWarnAt22=performance.now();
      toast("It does not stir",
        "The Unreturned sleeps until the fourteen return-lanterns stand rung in order — seven, thirteen, four, fourteen, nine, two, eleven, six, twelve, eight, one, ten, five, three.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy22(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unreturned"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNRETURNED OPENS THE FOURTEENTH KEEPING":"THE UNRETURNED CRACKS LIKE OPAL GLASS",
          frac>0.5?"Return wraiths answer the fourteenth keeping!":"One more breath, captain — finish the fourteenth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#f28ab2",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind22("returnwraith","homeward",14,10,1.3);
          addKind22("returnwraith","homeward",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy22=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND22[e.kind]){
    var k=KIND22[e.kind];
    e.dead=e.kind==="unreturned"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#f28ab2":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"homeplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unreturned"&&!flag("returnmereBoss")){
      setFlag("returnmereBoss");
      aff22("Wren Halloway",3);aff22("Maren Quill",3);aff22("Tova Renn",2);aff22("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff22("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unreturned",text:"...THE CREW... IS... KEPT RETURN... IN THE KEPT-AFTER-AFTER SHORE... THE FOURTEENTH KEEPING... IS... WHOLE..."},
        {who:"The Homeward Deep",text:"The great tideglass of its body cracks along a seam of star-glass, and the inside of the keeping of the return lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, and one new shore welcomed home in tideglass ink, in sight of Frostmere's far shore."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next — and in what was welcomed home. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Twenty-two shores, six berths, one chord, heard thirteen times. There is one verse left, little sword-bearer: the Still Water is listening for it, in kept-return order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Return Orb, captain, and the Fourteenth Keeping Blade — then Ines's kettle, Mira Solace's kettle, Odile's kettle, Alba's kettle, Berta's kettle, Mabel's kettle, Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-second dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, KEPT RETURN","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next — and the keeping of the return kept around them, announced in tideglass ink.",7600)})},600);
    }
    return;
  }
  _killEnemy22(e);
};
var _castSpell22=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="return"){_castSpell22();return}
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
      spawnBurst(e.x,e.y-1.4,"#f28ab2",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(32);restoreMp(15);
  if(L.addCharge)L.addCharge(12);
  toast("THE FOURTEENTH KEEPING","Everything welcomed home shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unreturned sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova22={phase:"idle",t:3,x:0,y:0};
var _updateEnemies22=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unreturned"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesReturnDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unreturned"&&e.hp>0&&!flag("echoesReturnDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies22(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova22.phase="idle";nova22.t=3;return}
  nova22.t-=dt;
  if(nova22.phase==="idle"&&nova22.t<=0){
    nova22.phase="warn";nova22.t=1.15;
    nova22.x=P.x;nova22.y=P.y;
    dmgNumber(nova22.x,nova22.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova22.phase==="warn"&&nova22.t<=0){
    nova22.phase="idle";nova22.t=rand(3.4,4.8);
    spawnBurst(nova22.x,nova22.y-.4,"#f28ab2",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova22.x,nova22.y)<1.9){
      hurtPlayer(rand(45,56),nova22.x,nova22.y);
      toast("The fourteenth keeping lands!","It has your address, captain — welcomed home. Keep moving.");
    }else dmgNumber(nova22.x,nova22.y-1.8,"missed","xp");
  }
};
L.nova22State=function(){return nova22};
var _openChest22=openChest;
openChest=function(c){
  if((c.loot.orb==="return"||c.loot.gear==="fourteenthKeepingBlade")&&!flag("echoesReturnDone")){
    SFX.deny();
    showDialogue("The return reliquary",["No lock, no keyhole — thirteen tideglass-shaped hollows in the lid, tideglass and star-glass. The return-lanterns are waiting, in the order the shore remembers."]);
    return;
  }
  _openChest22(c);
};

/* Odessa answers the Unreturned too */
var ally22=null,ally22CooldownUntil=0,ally22Summoned=false;
function bossNear22(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unreturned"||e.map!==P.map||e.hp<=0||!flag("echoesReturnDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa22=L.summonOdessa;
function summonOdessa22(){
  var boss=bossNear22();
  if(!boss||!flag("rivalAlly"))return _summonOdessa22();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally22){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally22Summoned||performance.now()<ally22CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally22Summoned=true;
  ally22CooldownUntil=performance.now()+90000;
  var odessa=npcNamed22("Odessa Rusk");
  ally22={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally22.x,ally22.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,94+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unreturned. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa22;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear22()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa22();
  }
},true);
var _ensureHUD22=ensureHUD;
ensureHUD=function(){
  _ensureHUD22();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden22Hook){
    b.dataset.warden22Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear22()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa22();
      }
    },true);
  }
};
L.ally22State=function(){return ally22};
L.bossNear22=bossNear22;

/* the full crew, welcomed home: the Fourteenth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="fourteenthkeeping"}))
  L.combos.push({id:"fourteenthkeeping",name:"The Fourteenth Keeping",crew:"the full crew",cost:90,color:"#f28ab2",
    desc:"Six berths, one keeping of the return shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("returnmereBoss")&&odessaSettled22()},
    hint:"Silence the Unreturned below Returnmere, with Odessa settled one way or the other."});
function fourteenthKeepingSelected22(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="fourteenthkeeping"&&sel.unlocked());
}
function triggerThirteenthKeeping22(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="fourteenthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the fourteenth keeping for when it counts.");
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
  toast("THE FOURTEENTH KEEPING","Six berths, one keeping of the return: “Kept after after — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo22=L.triggerCombo;
L.triggerCombo=function(){
  if(fourteenthKeepingSelected22())return triggerThirteenthKeeping22();
  return _triggerCombo22();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&fourteenthKeepingSelected22()){
    e.preventDefault();e.stopPropagation();audio();triggerThirteenthKeeping22();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&fourteenthKeepingSelected22()){
    e.preventDefault();e.stopPropagation();audio();triggerThirteenthKeeping22();
  }
},true);

/* ---------- crew shore leave, chapter thirteen ----------
   The crew, ashore a twelfth time, further along still: each
   scene asks for chapter twelve first, and pays regard for
   having come back eleven times. */
var SHORE_LEAVE13=[
  {id:"wren_returnmere",x:143.5,y:85.5,crew:"Wren Halloway",needs:"leave12_wren_welcomemere",
   needsWhere:"Wren on the Welcomemere return terrace",
   label:"Shore leave XIII: Wren, return terrace",
   lines:function(){return[
     {who:"Return terrace, Returnmere",text:"Wren is haggling with Petra over homeplums with the seriousness of a treaty negotiation. Petra is losing on purpose. Some things travel every shore, and chapter thirteen is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter thirteen rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — twenty-two shores, and this one is in sight of Frostmere's far shore. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆65)",
        effect:function(){
          if(P.gold<65)return["Your purse disagrees. Petra presses two homeplums on you anyway. “For the crew,” he says. “Pay me in stories.” (+2 Homeplums, somehow)"];
          P.gold-=65;if(P.inv.homeplum!=null)P.inv.homeplum+=3;aff22("Wren Halloway",2);updateHUD();
          return["Petra wraps the basket like a christening. Wren eats a homeplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter thirteen.” (+3 Homeplums)"]}},
       {label:"“Race you to the return-lanterns. Loser carries the plums.”",
        effect:function(){aff22("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The kept-return shore applauds nobody in particular."]}},
       {label:"Sit by the return terrace and watch the light keep after after a while.",
        effect:function(){aff22("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, kettle smoke, a pool holding stars at noon, and Returnmere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Twenty-two shores. So are we.”"]}}]}]}},
  {id:"maren_welcomemere",x:131.5,y:7.5,crew:"Maren Quill",needs:"leave12_maren_somedaymere",
   needsWhere:"Maren on the Somedaymere terrace",
   label:"Shore leave XIII: Maren, return terrace",
   lines:function(){return[
     {who:"Return terrace, Welcomemere",text:"Maren is copying the tideglass rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, thirteen chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore at the south-east edge of the chart that nobody charted at all, because it was welcomed home. Progress, captain. What does the deep sound like to you, here, in the tideglass?",choice:[
       {label:"“Like a question, finally answered back. Thirteen times.”",
        effect:function(){aff22("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in kept-after-next order. That's the whole arrangement, welcomed home.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff22("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, fourteen return-lanterns. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff22("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The tideglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_latermere",x:11.5,y:101.5,crew:"Tova Renn",needs:"leave12_tova_latermere",
   needsWhere:"Tova on the Latermere terrace",
   label:"Shore leave XIII: Tova, tideglass terrace",
   lines:function(){return[
     {who:"Tideglass terrace, Latermere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a twelfth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter thirteen?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff22("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Alba says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept next.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff22("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, and now the tideglass keeps later.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff22("Tova Renn",1);healPlayer(28);
          return["Tomorrow meadow turns. Kettle sings. Some shore leave is just being warm, together, in the mint."]}}]}]}},
  {id:"briony_aftermere",x:113.5,y:82.5,crew:"Ser Briony Hart",needs:"leave12_briony_aftermere",
   needsWhere:"Briony on the Aftermere silver terrace",
   label:"Shore leave XIII: Briony, silver terrace",
   lines:function(){return[
     {who:"Silver terrace, Aftermere",text:"Briony stands below the tomorrow-bells with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter thirteen."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the tideglass kept it later, and the welcome kept it home. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff22("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the return rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept after after.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff22("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, tideglass, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff22("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The return rows pretend not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_welcomemere",x:128.5,y:10.5,crew:"Odessa Rusk",needs:"leave12_odessa_somedaymere",
   needsWhere:"Odessa on the Somedaymere terrace",
   label:"Shore leave XIII: Odessa, Welcomemere east terrace",
   lines:function(){return[
     {who:"East terrace, Welcomemere",text:"Odessa Rusk is leaving a chart kept return with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, thirteen chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter thirteen: no tolls, no duels, no charting anything that hums — except this shore, which the deep left kept return for us, and the one at the south-east edge of the chart, which it left welcomed home. Mira Solace's kitchen is arguing with the tideglass terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Mira Solace's rules.”",
        effect:function(){aff22("Odessa Rusk",2);healPlayer(30);
          return["Laterfin, tideglassplum, two crews arguing about whose captain eats first until Mira Solace settles it with a spoon and leaves the count kept return. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept after after.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff22("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tansy taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the tideglass.",
        effect:function(){aff22("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the tideglass of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_returnmere",x:137.5,y:85.5,crew:"the full crew",needs:"leave12_crew_welcomemere",
   needsWhere:"the full crew on the Welcomemere return green",
   label:"Shore leave XIII: the full crew, return green",
   lines:function(){return[
     {who:"Return green, Returnmere",text:"Six mugs from Lumen, tideglass pools holding stars at noon, homeplums on the terrace wall, and the Homeward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the return, with Frostmere on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, and welcomed home. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff22("Wren Halloway",2);aff22("Maren Quill",1);aff22("Tova Renn",1);aff22("Ser Briony Hart",1);aff22("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept after after,” Odessa adds, and raises her mug to the kept-return shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, twenty-two shores' worth of nerve.”",
        effect:function(){aff22("Tova Renn",2);aff22("Ser Briony Hart",1);aff22("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, tideglass, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the kept-return part of the chart.",
        effect:function(){aff22("Maren Quill",2);aff22("Wren Halloway",1);aff22("Odessa Rusk",1);
          return["“To the keeping of the return,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Noor definitely taught them that."]}}]}]}}
];
SHORE_LEAVE13.forEach(function(sl){
  clearPoint22(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined22(sl.crew)){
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
          "Chapter thirteen asks for chapter twelve first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave13_"+sl.id)){
        showDialogue("Shore leave, chapter thirteen",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave13_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave13=SHORE_LEAVE13;
function leave13Count(){
  return SHORE_LEAVE13.filter(function(sl){return flag("leave13_"+sl.id)}).length;
}
L.leave13Count=leave13Count;

/* ---------- crew personal quests, twelfth chapters ----------
   Each asks for the tenth chapter first, begins where that
   choice landed on Welcomemere, and resolves on Returnmere, the
   twenty-second shore. Stage rides the same q.talk counter:
   16 = tenth chapter done, 17 = eleventh begun, 18 = eleventh
   done. Odessa's twelfth chapter asks for her Welcomemere shore
   leave and rides its own counter, so her tenth chapter is
   never un-written. */
function personal12Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff22(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff22(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff22(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff22(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff22(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff22(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL12=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Return",gear:"wrenReturn",
   start:{x:129.5,y:7.5,label:"Personal XII: Wren, Welcomemere dock"},
   resolve:{x:129.5,y:85.5,label:"Personal XII: Wren, Returnmere dock"}},
   personal12Lines("Wren Halloway","Welcomemere dock, the Shore of the Kept Welcome","Returnmere dock, the Shore of the Kept Return",
    ["Wren is turning a tideglass bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later. The handwriting is hers, welcomed home. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore at the south-east edge of the chart that exists because the deep asked what we would keep after after, and Ines keeps a tideglass for sailors coming home homeward. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes next after. Will you take me to Returnmere?",
     "“Returnmere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Returnmere dock, captain, by the return stones. Ask me there — and mean it.”",
     "“What later does a scout leave?”",
     "“A lit one, finally.” She grins, wobbly at the edges. “Returnmere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the tideglass a while first.",
     "Gulls, tideglass light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Returnmere, then. When you're ready. I almost am.”"],
    ["Return terraces, tideglass pools, and Wren reading a tideglass bell-token aloud to the south-east sea. The return rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Returnmere watching.",
     "...Huh. Kept after after, I think. Captain — what does it say, for the record? I wrote it three ways and Ines refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Return — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Returnmere, for whoever sails after after.”",
     "She sets it by Ines's tideglass, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenReturn","Wren's Return")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Return Atlas",gear:"marenReturnAtlas",
   start:{x:135.5,y:5.5,label:"Personal XII: Maren, Welcomemere terrace"},
   resolve:{x:133.5,y:83.5,label:"Personal XII: Maren, Returnmere terrace"}},
   personal12Lines("Maren Quill","Return terrace, Welcomemere","Tideglass terrace, Returnmere",
    ["Maren is copying the finished keeping-after-next into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next in a careful hand. After it, one more page — welcomed home in tideglass ink that is not hers, with a shore at the south-east edge of the chart.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, and the keeping-after-next for one after that. Now the deep has left my atlas welcomed home. Joss Marlin keeps the returnwright's bothy on Returnmere. I want the atlas finished properly — lanternwright to returnwright. Will you take me?",
     "“Returnmere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Tideglass terrace, captain. Lantern lit, chart open, keeping of the return coming. That's the whole arrangement.”",
     "“Ready to be left welcomed home by the deep?”",
     "“The rule was a keeper stays.” She looks at the tideglass ink, then at you. “Then a captain asked, nine times. Returnmere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The tideglass ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the return, and the last margin.”"],
    ["Joss Marlin's return-cloth covers the terrace stones, tideglass ink and white saltglass in a careful hand. Maren opens the atlas to the kept-return page and waits, pen ready, lantern lit against a keeping of the return that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one kept-return line. What do I write under Returnmere?",
     "“Here be listening — welcomed home, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, welcomed home.' Joss pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be homeward, if you sail it right.”",
     "“Homeward.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the return from inside it, in sight of Frostmere's far shore. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the return is the later crew's,” Maren says, smiling."],
    "marenReturnAtlas","Maren's Return Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Return Spring",gear:"tovaReturnSpring",
   start:{x:134.5,y:9.5,label:"Personal XII: Tova, Welcomemere south terrace"},
   resolve:{x:134.5,y:87.5,label:"Personal XII: Tova, Returnmere south terrace"}},
   personal12Lines("Tova Renn","South terrace, Welcomemere","South terrace, Returnmere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in tideglass light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the return.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, and my after here, captain. Now I want the kept-return shore: tideglass pool, return rows, no ice anywhere in the story. Returnmere. Will you take me?",
     "“Returnmere's tideglass pool. Warmest keeping of the return we know.”",
     "“Kept-after-after shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the return does it with me.” She grins into the steam. “Returnmere, captain. Defrosting at the south-east edge of the chart this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, tideglass light, twelve notes breathing in. “Returnmere next, captain. The tideglass pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, homeplums on the wall, return rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the return, entirely.",
     "Ask me properly, captain. Warm water, kept-return shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, kept-return shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the return.”",
     "“Staying by choice is different.” She raises a mug Ines left on the stones. “Mira Solace says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count welcomed home to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, tideglass light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the return."],
    "tovaReturnSpring","Tova's Return Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Return Standard",gear:"brionyReturnStandard",
   start:{x:135.5,y:8.5,label:"Personal XII: Briony, Welcomemere green"},
   resolve:{x:135.5,y:86.5,label:"Personal XII: Briony, Returnmere green"}},
   personal12Lines("Ser Briony Hart","Return green, Welcomemere","Tideglass green, Returnmere",
    ["Briony is reading the tideglass terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a tideglass ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the twelfth note itself. Now there is a twenty-second shore keeping the keeping of the return in return-lanterns, at the south-east edge of the chart, and a herald should announce her crew there too — properly, within sight of Frostmere's far shore. Will you take me?",
     "“Returnmere's tideglass green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Tideglass green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, welcomed home.” No deliberation at all. “Six berths, twenty shores, one chord. Tideglass green, captain. Let the keeping of the return hear it.”",
     "Watch the tideglass a while first.",
     "Tideglass, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Returnmere, and an announcement at the south-east edge of the chart.”"],
    ["Return terraces, white saltglass, and the return rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the return itself. Who are we, for the record — welcomed home?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, twenty-two shores, one chord — together, as always!” She ties the tideglass ribbon to your satchel.",
     "“Listeners. Above, below, and welcomed home, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Returnmere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, and in the keeping of the return, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, welcomed home!” The banners at home will hear about this. So will the keeping of the return."],
    "brionyReturnStandard","Briony's Return Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Return Berth",gear:"odessaReturnBerth",
   start:{x:128.5,y:5.5,label:"Personal XII: Odessa, Welcomemere dock"},
   resolve:{x:128.5,y:83.5,label:"Personal XII: Odessa, Returnmere dock"}},
   personal12Lines("Captain Odessa Rusk","Welcomemere dock, the Shore of the Kept Welcome","Returnmere dock, the Shore of the Kept Return",
    ["Odessa Rusk is leaving a chart kept after next with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and welcomed home.",
     "A personal matter, Gullwing, which I do not have, officially, twelfth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a kept-return shore at the south-east edge of the chart with a returnwright's bothy, and Joss Marlin will witness a kept-return berth properly. Will you take me to Returnmere and watch me claim it?",
     "“Returnmere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Returnmere dock, captain, by the return stones. Ask me there — and mean it. Manners impeccable, keeping of the return otherwise.”",
     "“What does a captain claim, twelfth chapter?”",
     "“Her own keeping of the return, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Returnmere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the tideglass. “Returnmere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Return terraces, tideglass pools, and Captain Odessa Rusk claiming her own kept-return berth under her own nameplate, witnessed by Joss Marlin, two crews, and every gull at the south-east edge of the chart. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Joss refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Return Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and welcomed home lit.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the return. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the return itself. “Captain, crew, rival, ally — welcomed home, and mine.” The gulls applaud. Noor definitely taught them that."],
    "odessaReturnBerth","Odessa's Return Berth"))
];
function personal12Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal12SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal12Need(q){return q.id==="odessa"?16:22}
function personal12Begun(q){return q.id==="odessa"?17:23}
function personal12DoneStage(q){return q.id==="odessa"?18:24}
PERSONAL12.forEach(function(q){
  clearPoint22(q.start.x,q.start.y);
  clearPoint22(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal12Stage(q);
      if(!crewJoined22(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a twelfth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a twelfth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave13_odessa_welcomemere")){
        showDialogue(q.title,["An twelfth chapter waits here, captain — but Odessa's Welcomemere shore leave comes first. Take the afternoon with her on the east terrace, chapter thirteen of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal12Need(q)){
        showDialogue(q.title,["An twelfth chapter waits here, captain — but the tenth comes first. See "+q.crew.split(" ")[0]+"'s tenth personal matter through on Welcomemere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal12DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the return. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal12Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Returnmere — "+q.resolve.label.replace("Personal XII: ","")+". The memory builds, like a chart, welcomed home."]);
        return;
      }
      personal12SetStage(q,personal12Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal12Stage(q);
      if(!crewJoined22(q.crew)||st<personal12Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the twelfth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XII: ","")+"."]);
        return;
      }
      if(st>=personal12DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal12SetStage(q,personal12DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests12=PERSONAL12;
L.personal12Stage=function(id){
  var q=PERSONAL12.filter(function(x){return x.id===id})[0];
  return q?personal12Stage(q):0;
};
function personal12Count(){
  return PERSONAL12.filter(function(q){
    return personal12Stage(q)>=personal12DoneStage(q)}).length;
}
L.personal12Count=personal12Count;

/* ---------- two new routes on the return run ---------------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="returnmere"}))
    L.races.push({id:"returnmere",name:"Welcomemere → Returnmere (the Return Crossing)",from:"welcomemere",to:"returnmere",
      buoys:[[146,24],[146,48],[145,70]],rival:"Captain Odessa Rusk",speed:9.9,par:78,prize:3100,
      known:function(){return flag("returnmereVisited")},
      gate:"Thirteenth-verse water — stand on Returnmere first, in the far south-east sea."});
  if(!L.races.some(function(r){return r.id==="longreturnmere"}))
    L.races.push({id:"longreturnmere",name:"Returnmere → Gulvane (the Long Return Run)",from:"returnmere",to:"harbor",
      buoys:[[142,102],[112,108],[84,100],[64,58]],rival:"Bex, first mate of the Knife",speed:10.0,par:110,prize:3000,
      known:function(){return flag("returnmereVisited")},
      gate:"Thirteenth-verse water — stand on Returnmere first, in the far south-east sea."});
}

/* ---------- the eleventh rematch season ----------
   The whole roster is beaten nine times; now every rival on
   the board wants an eleventh season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH11_LADDER=[
  {id:"pell",name:"Old Pell",route:"latermere",boost:.4,prize:900,
   line:"Eleventh season, allegedly retired. Aftermere to Latermere, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longlatermere",boost:.35,prize:1050,
   line:"The long later run, Gullwing, the way the seasons taught us. Buoys in order. No cutting the silver water."},
  {id:"odo",name:"Captain Odo Marr",route:"somedaymere",boost:.3,prize:1200,
   line:"Latermere to Somedaymere, captain, and a coin left for safe returns. Buoys in order. The nacre is watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longsomedaymere",boost:.25,prize:1350,
   line:"The long someday run, Gullwing. Buoys in order. Mind the kept-return margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"welcomemere",boost:.2,prize:1600,
   line:"Somedaymere to Welcomemere, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longreturnmere",boost:.15,prize:2000,
   line:"Captain's orders, Gullwing: eleventh season, race you proper, no quarter, supper after. The long return run, home from the edge of the chart. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"returnmere",boost:.1,prize:2550,
   line:"The eleventh season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Welcomemere to Returnmere, the Return Crossing, on kept-return water. Manners impeccable — canvas otherwise."}];
function rematch11Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch11Won(id){return flag("rematch11Win_"+id)}
function rematch11Count(){
  return REMATCH11_LADDER.filter(function(r){return rematch11Won(r.id)}).length;
}
function rematch11Unlocked(i){
  return flag("rematch10LadderDone")&&(i===0||rematch11Won(REMATCH11_LADDER[i-1].id));
}
function restoreRematch10Speed(){
  REMATCH11_LADDER.forEach(function(rung){
    var r=rematch11Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch10(i){
  var rung=REMATCH11_LADDER[i],route=rematch11Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Eleventh Rematch Season",text:"A race is already on the water, captain. The season keeps after after — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch11Unlocked(i)){
    scene([{who:"The Eleventh Rematch Season",text:flag("rematch10LadderDone")?
      "That rung is covered, captain: beat "+REMATCH11_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The eleventh-season board is chalked but covered, captain: beat the whole rival roster in the tenth rematch season first — Pell to Odessa herself — and every rival on the board will want an eleventh season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Eleventh Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch11RaceActive",i+1);
  setNum("#rematch11RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch11RaceActive",0);
    restoreRematch10Speed();
    return false;
  }
  setTimeout(function(){
    toast("ELEVENTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH11_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch10Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Eleventh Rematch Season",text:"A race is already on the water, captain. The season keeps after after — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch10LadderDone")){
    scene([
      {who:"The Eleventh Rematch Season",text:"The eleventh-season board is chalked but covered, captain: beat the whole rival roster in the tenth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want an eleventh season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all seven times first, Gullwing. Then we queue up to lose to you properly an eleventh time, one rung at a time, and I insist on going last, on kept-return water. Manners.”"}]);
    return;
  }
  var lines=["The eleventh rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, an eleventh time, pays the Eleventh Season Pennant. Odessa's final waits on Returnmere — thirteenth-verse water.",
    "Rungs beaten: "+rematch11Count()+" / "+REMATCH11_LADDER.length];
  REMATCH11_LADDER.forEach(function(rung,i){
    var route=rematch11Route(rung);
    lines.push((rematch11Won(rung.id)?"⚓ ":rematch11Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch11Won(rung.id)?" · beaten":
      rematch11Unlocked(i)?" · uncovered":" · beat "+REMATCH11_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH11_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch11Won(rung.id)?" · beaten again for pride":"")+
        (rematch11Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch11Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH11_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch10(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps after after.”"]}});
  scene([{who:"The Eleventh Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:59.5,r:2.6,label:"The Eleventh Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch10Ladder()}},
  {map:"world",x:142.5,y:9.5,r:2.6,label:"The Eleventh Rematch Season board — Welcomemere",verb:"READ",
   fn:function(){openRematch10Ladder()}},
  {map:"world",x:142.5,y:87.5,r:2.6,label:"The Eleventh Rematch Season board — Returnmere",verb:"READ",
   fn:function(){openRematch10Ladder()}},
  {map:"world",x:143.5,y:82.5,r:2.3,label:"The Shore-to-Shore Regatta board — Returnmere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:144.5,y:86.5,r:2.3,label:"The Regatta Season ladder — Returnmere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint22(59.5,59.5);clearPoint22(142.5,9.5);clearPoint22(142.5,9.5);
clearPoint22(143.5,4.5);clearPoint22(144.5,8.5);
L.rematch11Ladder=REMATCH11_LADDER;
L.openRematch10Ladder=openRematch10Ladder;
L.startRematch10=startRematch10;
L.rematch11Count=rematch11Count;
L.rematch11Unlocked=rematch11Unlocked;

/* returnfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO22=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoWelcomemere","cargoReturnmere"];
var _buyEntry22=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO22.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO22.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry22(e);
};
/* returnfin run tideglass off the Returnmere dock */
var _onCatch22=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="returnmere"&&caught!=="returnfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.returnfin=(P.inv.returnfin||0)+1;
    caught="returnfin";
    setTimeout(function(){
      toast("Caught: Returnfin!","Always arriving a breath late, tideglass as kept-return light. Petra pays ◆146 — or bake it with homeplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch22)_onCatch22(caught,zone);
};

/* ---------- the Still Water: the fourteenth verse ----------
   On the fourteenth listening, with the whole chord heard again,
   the thirteenth verse answered again, and the Unreturned
   silenced, the stillness asks for the answer in
   kept-return order — tide, gale, prism, above, and the
   rest left welcomed home, on purpose. Listening, not
   killing; the mystery deepens and holds. */
var stillVerse14=null,stillVerse14Cooldown=0;
function stillVerse14Done(){return num("#stillVerse14Cycle")===ngCycle22()+1}
function stillVerse14Ready(){
  return ngCycle22()>=13&&L.chordWhole&&L.chordWhole()&&flag("stillVerse13Met")&&
    num("#stillVerse13Cycle")===ngCycle22()+1&&flag("returnmereBoss")&&!stillVerse14Done();
}
var NOTE_ANSWER14=[
  {id:"tide",label:"Answer with the tide note first — G, warm as a held hand, home first.",color:"#3aa8d8",freq:392},
  {id:"gale",label:"Answer with the bell note — the gale, rung under water, for whoever is still out in it.",color:"#f28ab2",freq:587},
  {id:"prism",label:"Answer with the prism note — light, folded true, left burning in the window.",color:"#b8e8e2",freq:784},
  {id:"above",label:"Answer with the above note last — first light, announced properly, over a kept return.",color:"#ffd98a",freq:1046}];
function stillVerse14Step(step){
  var want=NOTE_ANSWER14[step];
  var options=NOTE_ANSWER14.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in kept-return order — and the rest it is not asking for. Answer the four the way the kept-return shore answers a chart: tide first, captain, homeward, and leave the rest welcomed home. The crew holds its breath in harmony, welcomed home.":
    "Note "+(step+1)+" of four, in kept-return order. The stillness leans closer, the way a harbor leans toward a bell it has heard thirteen times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse14Finale()},60);return null}
          setTimeout(function(){scene([stillVerse14Step(step+1)])},60);
          return["True, in kept-return order. The ring under the Gullwing brightens at the edges, like a chart learning what it left welcomed home."];
        }
        setTimeout(function(){scene([stillVerse14Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a tideglass rung in the twelfth listening's order. Maren, quietly: “Tide, gale, prism, above, captain. Kept-after-after order, homeward — and the rest left welcomed home. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse13(){
  if(stillVerse14||!stillVerse14Ready())return false;
  stillVerse14={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the fourteenth verse is this listening's answer; the earlier
     verses will keep after after for another listening */
  setNum("#leviathanCycle",ngCycle22()+1);
  setNum("#stillVerse14Visits",num("#stillVerse14Visits")+1);
  [1046,784,587].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a fourteenth time — not calm, still, the way a room goes still when someone in it starts listening for the fourteenth time. The Gullwing's wake stops braiding, welcomed home. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left welcomed home around them."},
    {who:"Maren Quill",text:"Captain. I charted this water thirteen times and called the chart finished thirteen times. The fourteenth listening disagrees, in tideglass ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what homecoming we will keep for whoever comes next after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in kept-return order. Whatever it is, it listened to the whole chord thirteen times and would like to hear it the way the kept-return shore hears a chart. On purpose. From us."}];
  if(flag("returnmereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in kept-return order. Some audiences are not announced to. Some audiences are answered — thirteen times, and left the keeping of the return of their own."});
  lines.push(stillVerse14Step(0));
  scene(lines);
  return true;
}
function stillVerse14Finale(){
  scene([
    {who:"The Still Water",text:"Tide. Gale. Prism. Above. The four rings under the Gullwing close into one, welcomed home, and the rest stay open, welcomed home, the way a tideglass stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard thirteen times."},
    {who:"The Listener",text:"...You hear it too, then. Thirteen times. Not waking. Not sleeping. Listening back — and now, keeping for whoever comes next. Little sword-bearer. Little crew. When the chart runs out a fourteenth time, what will you welcome home whoever comes after you? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the fourteenth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse14Withdraw()},50);return null}},
      {label:"Leave the rest welcomed home, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse14Complete("keptafter")},50);return null}},
      {label:"“Our names, captain and crew, welcomed home.”",
       effect:function(){setTimeout(function(){stillVerse14Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse14Complete("silence")},50);return null}}]}]);
}
function stillVerse14Withdraw(){
  stillVerse14=null;stillVerse14Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, welcomed home. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the fourteenth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the return and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In kept-return order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse14Complete(how){
  var first=!flag("stillVerse14Met");
  setFlag("stillVerse14Met");
  setNum("#stillVerse14Cycle",ngCycle22()+1);
  setNum("#stillVerse14Answer",how==="keptafter"?1:how==="names"?2:3);
  stillVerse14={t:0,phase:"afterglow"};
  var gold=first?2900:1450;
  gainGold(gold,ship.x,ship.y);gainXp(first?540:270,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff22(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff22("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.fourteenthVerse=true;
    rewardLine=" The Fourteenth Verse is yours — MENU → GEAR.";
  }
  if(how==="keptafter")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,784,1046].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#f28ab2",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptafter:[{who:"The Still Water",text:"Four notes go into the keeping of the return in Maren's careful hand, and the rest stays welcomed home, together, welcomed home — and under the hull, vast and unhurried, something harmonizes around the gap, the way a tideglass harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-two shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the return in Maren's careful hand — captain and crew, berth by berth, welcomed home — and under the hull, vast and unhurried, something harmonizes, welcomed home, the way a fourteenth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-two shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, welcomed home, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, twenty-two shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — thirteen times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the return keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in kept-return order, and it asked us a question back, and nobody can prove a word of it. Ines's kettle. Mira Solace's kettle. Odile's kettle. Alba's kettle. Berta's kettle. Mabel's kettle. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Thirteen times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE FOURTEENTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse14Ready=stillVerse14Ready;
L.startStillVerse13=startStillVerse13;
L.stillVerse14State=function(){return stillVerse14};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc22=0;
var _updatePlayer22=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the twenty-second shore's road, like
     every other shore's: return-lanterns sleep again, the
     Unreturned sleeps again. The keeping of the return itself —
     stillVerse13Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#returnmereCycleSeen")!==ngCycle22()){
    setNum("#returnmereCycleSeen",ngCycle22());
    ["returnmereVisited","enteredHomeward","echoesReturnDone","returnmereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoReturn",0);
  }
  if(stillVerse14Cooldown>0)stillVerse14Cooldown-=dt;
  if(stillVerse14&&stillVerse14.phase==="afterglow"){
    stillVerse14.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#f28ab2",3,1.2,1.1,.1,-.6);
    if(stillVerse14.t>26)stillVerse14=null;
  }
  /* the fourteenth verse takes this listening's Still Water once
     the thirteenth verse has been answered again */
  if(stillVerse14Ready()&&stillVerse14Cooldown<=0&&!stillVerse14&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse13();
  }
  _updatePlayer22(dt);
  if(!P.started)return;
  tickAcc22+=dt;
  if(tickAcc22>=.5){
    tickAcc22=0;
    /* a eleventh-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch10=Math.round(num("#rematch11RaceActive"));
    if(activeRematch10>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH11_LADDER[activeRematch10-1];
      setNum("#rematch11RaceActive",0);
      restoreRematch10Speed();
      if(rung&&num("#raceWins")>num("#rematch11RaceWins0")){
        var firstWin=!rematch11Won(rung.id);
        if(firstWin){
          setFlag("rematch11Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(64,P.x,P.y);
          aff22("Wren Halloway",1);
          if(rung.id==="odessa")aff22("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Eleventh Rematch Season",text:"Rung "+activeRematch10+" of "+REMATCH11_LADDER.length+" chalks itself in tideglass and star-glass: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch11Count()+" / "+REMATCH11_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("ELEVENTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch10+" / "+REMATCH11_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("ELEVENTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps after after your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("ELEVENTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps after after the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten an eleventh time in order */
    if(rematch11Count()>=REMATCH11_LADDER.length&&!flag("rematch11LadderDone")&&!uiOpen){
      setFlag("rematch11LadderDone");
      P.ownedGear.eleventhSeasonPennant=true;
      aff22("Odessa Rusk",3);aff22("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Eleventh Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten an eleventh time in order on newer water. The Eleventh Season Pennant flies, tideglass and star-glass, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the eleventh season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, welcomed home.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE ELEVENTH SEASON","The Eleventh Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter thirteen, complete: six afternoons */
    if(leave13Count()>=6&&!flag("leave13Done")&&!uiOpen){
      setFlag("leave13Done");
      P.ownedGear.thirteenthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter thirteen",text:"A return terrace, a tideglass terrace, a silver terrace, a tomorrow terrace, an east terrace, and a return green — six afternoons, thirteen chapters each, every choice landed kindly on the kept-return shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Thirteenth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, welcomed home."}],
        function(){updateObjective();
          toast("THE TWELFTH AFTERNOON","All six chapter-thirteen shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal twelfth chapters, complete: five matters, witnessed */
    if(personal12Count()>=5&&!flag("personal12Done")&&!uiOpen){
      setFlag("personal12Done");
      P.ownedGear.twelfthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, twelfth chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, twelve chapters each, every choice landed kindly on the kept-return shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twelfth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, welcomed home."}],
        function(){updateObjective();
          toast("THE ELEVENTH CHAPTER","All five twelfth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse13Met")&&!flag("returnmereVisited")&&
         !flag("returnmereAnnounced")&&P.mode==="sail"){
        setFlag("returnmereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the far south-east sea east of Frostmere Reach, past the ember water, the return current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Returnmere, the Shore of the Kept Return. Twenty-second shore. Return terraces, homeplum terraces, and a deep of fourteen return-lanterns."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what homecoming we would keep, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels welcomed home. And captain: chapter thirteen of shore leave and our twelfth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse14Ready()&&num("#stillVerse14AnnouncedCycle")!==ngCycle22()+1&&
               P.mode==="sail"){
        setNum("#stillVerse14AnnouncedCycle",ngCycle22()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a fourteenth time — welcomed home, if a stillness can be welcomed home. The whole chord is whole a fourteenth time, the thirteenth verse answered again, and something under that stillness is listening for the fourteenth verse, in kept-return order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer welcomed home. Together, as always. Quietly. In kept-return order."}],
          function(){updateObjective()});
      }else if(flag("rematch10LadderDone")&&!flag("rematch11Announced")&&
               P.mode==="sail"){
        setFlag("rematch11Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten nine times, and every rival on the board wants an eleventh season! The eleventh rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Welcomemere, and Returnmere, Gullwing. I go last, obviously, on kept-return water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
