/* Leviathan game script 091 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XX, continued — Deep combat, crew shore
   leave chapter twelve, crew personal quests eleventh chapters,
   the tenth rematch season against the whole rival
   roster, and the thirteenth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff21(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed21(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle21(){return L.ngCycle?L.ngCycle():0}
function odessaSettled21(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint21(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined21(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled21();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled21();
}

/* ---------- combat: kinds, the Unwelcomed, Thirteenth Keeping -- */
var KIND21=L.kind21;
function addKind21(kind,map,x,y,scale){
  var base=(kind==="welcomewraith"||kind==="unwelcomed")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="welcomewraith"?320:340)*(scale||1));
  return e;
}
var bossWarnAt21=0;
var _damageEnemy21=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unwelcomed"&&!flag("echoesWelcomeDone")){
    if(performance.now()-bossWarnAt21>4000){
      bossWarnAt21=performance.now();
      toast("It does not stir",
        "The Unwelcomed sleeps until the thirteen welcome-bells stand rung in order — six, twelve, three, thirteen, eight, two, ten, five, eleven, seven, one, nine, four.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy21(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unwelcomed"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNWELCOME OPENS THE THIRTEENTH KEEPING":"THE UNWELCOME CRACKS LIKE OPAL GLASS",
          frac>0.5?"Welcome wraiths answer the thirteenth keeping!":"One more breath, captain — finish the thirteenth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#ffb84a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind21("welcomewraith","guestward",14,10,1.3);
          addKind21("welcomewraith","guestward",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy21=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND21[e.kind]){
    var k=KIND21[e.kind];
    e.dead=e.kind==="unwelcomed"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#ffb84a":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"guestplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unwelcomed"&&!flag("welcomemereBoss")){
      setFlag("welcomemereBoss");
      aff21("Wren Halloway",3);aff21("Maren Quill",3);aff21("Tova Renn",2);aff21("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff21("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unwelcomed",text:"...THE CREW... IS... KEPT WELCOME... IN THE KEPT-AFTER-AFTER SHORE... THE THIRTEENTH KEEPING... IS... WHOLE..."},
        {who:"The Guestward Deep",text:"The great amberglass of its body cracks along a seam of star-glass, and the inside of the keeping of the welcome lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, and one new shore kept for whoever comes next in amberglass ink, in sight of Welcomemere."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next — and in what was kept for whoever comes next. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Twenty-one shores, six berths, one chord, heard twelve times. There is one verse left, little sword-bearer: the Still Water is listening for it, in kept-welcome order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Welcome Orb, captain, and the Thirteenth Keeping Blade — then Sella's kettle, Mira Solace's kettle, Odile's kettle, Alba's kettle, Berta's kettle, Mabel's kettle, Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-first dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, KEPT WELCOME","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next — and the keeping of the welcome kept around them, announced in amberglass ink.",7600)})},600);
    }
    return;
  }
  _killEnemy21(e);
};
var _castSpell21=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="welcome"){_castSpell21();return}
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
      spawnBurst(e.x,e.y-1.4,"#ffb84a",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(32);restoreMp(15);
  if(L.addCharge)L.addCharge(12);
  toast("THE THIRTEENTH KEEPING","Everything kept for whoever comes next shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unwelcomed sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova21={phase:"idle",t:3,x:0,y:0};
var _updateEnemies21=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unwelcomed"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesWelcomeDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unwelcomed"&&e.hp>0&&!flag("echoesWelcomeDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies21(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova21.phase="idle";nova21.t=3;return}
  nova21.t-=dt;
  if(nova21.phase==="idle"&&nova21.t<=0){
    nova21.phase="warn";nova21.t=1.15;
    nova21.x=P.x;nova21.y=P.y;
    dmgNumber(nova21.x,nova21.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova21.phase==="warn"&&nova21.t<=0){
    nova21.phase="idle";nova21.t=rand(3.4,4.8);
    spawnBurst(nova21.x,nova21.y-.4,"#ffb84a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova21.x,nova21.y)<1.9){
      hurtPlayer(rand(45,56),nova21.x,nova21.y);
      toast("The thirteenth keeping lands!","It has your address, captain — kept for whoever comes next. Keep moving.");
    }else dmgNumber(nova21.x,nova21.y-1.8,"missed","xp");
  }
};
L.nova21State=function(){return nova21};
var _openChest21=openChest;
openChest=function(c){
  if((c.loot.orb==="welcome"||c.loot.gear==="thirteenthKeepingBlade")&&!flag("echoesWelcomeDone")){
    SFX.deny();
    showDialogue("The welcome reliquary",["No lock, no keyhole — thirteen amberglass-shaped hollows in the lid, amberglass and star-glass. The welcome-bells are waiting, in the order the shore remembers."]);
    return;
  }
  _openChest21(c);
};

/* Odessa answers the Unwelcomed too */
var ally21=null,ally21CooldownUntil=0,ally21Summoned=false;
function bossNear21(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unwelcomed"||e.map!==P.map||e.hp<=0||!flag("echoesWelcomeDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa21=L.summonOdessa;
function summonOdessa21(){
  var boss=bossNear21();
  if(!boss||!flag("rivalAlly"))return _summonOdessa21();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally21){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally21Summoned||performance.now()<ally21CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally21Summoned=true;
  ally21CooldownUntil=performance.now()+90000;
  var odessa=npcNamed21("Odessa Rusk");
  ally21={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally21.x,ally21.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,94+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unwelcomed. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa21;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear21()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa21();
  }
},true);
var _ensureHUD21=ensureHUD;
ensureHUD=function(){
  _ensureHUD21();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden21Hook){
    b.dataset.warden21Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear21()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa21();
      }
    },true);
  }
};
L.ally21State=function(){return ally21};
L.bossNear21=bossNear21;

/* the full crew, kept for whoever comes next: the Thirteenth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="thirteenthkeeping"}))
  L.combos.push({id:"thirteenthkeeping",name:"The Thirteenth Keeping",crew:"the full crew",cost:90,color:"#ffb84a",
    desc:"Six berths, one keeping of the welcome shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("welcomemereBoss")&&odessaSettled21()},
    hint:"Silence the Unwelcomed below Welcomemere, with Odessa settled one way or the other."});
function thirteenthKeepingSelected21(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="thirteenthkeeping"&&sel.unlocked());
}
function triggerThirteenthKeeping21(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="thirteenthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the thirteenth keeping for when it counts.");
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
  toast("THE THIRTEENTH KEEPING","Six berths, one keeping of the welcome: “Kept after after — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo21=L.triggerCombo;
L.triggerCombo=function(){
  if(thirteenthKeepingSelected21())return triggerThirteenthKeeping21();
  return _triggerCombo21();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&thirteenthKeepingSelected21()){
    e.preventDefault();e.stopPropagation();audio();triggerThirteenthKeeping21();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&thirteenthKeepingSelected21()){
    e.preventDefault();e.stopPropagation();audio();triggerThirteenthKeeping21();
  }
},true);

/* ---------- crew shore leave, chapter twelve ----------
   The crew, ashore a twelfth time, further along still: each
   scene asks for chapter eleven first, and pays regard for
   having come back ten times. */
var SHORE_LEAVE12=[
  {id:"wren_welcomemere",x:143.5,y:7.5,crew:"Wren Halloway",needs:"leave11_wren_somedaymere",
   needsWhere:"Wren on the Somedaymere lantern terrace",
   label:"Shore leave XII: Wren, lantern terrace",
   lines:function(){return[
     {who:"Lantern terrace, Welcomemere",text:"Wren is haggling with Bram over guestplums with the seriousness of a treaty negotiation. Bram is losing on purpose. Some things travel every shore, and chapter twelve is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter twelve rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — twenty-one shores, and this one is in sight of Welcomemere. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆65)",
        effect:function(){
          if(P.gold<65)return["Your purse disagrees. Bram presses two guestplums on you anyway. “For the crew,” he says. “Pay me in stories.” (+2 Guestplums, somehow)"];
          P.gold-=65;if(P.inv.guestplum!=null)P.inv.guestplum+=3;aff21("Wren Halloway",2);updateHUD();
          return["Bram wraps the basket like a christening. Wren eats a guestplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter twelve.” (+3 Guestplums)"]}},
       {label:"“Race you to the welcome-bells. Loser carries the plums.”",
        effect:function(){aff21("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The kept-welcome shore applauds nobody in particular."]}},
       {label:"Sit by the lantern terrace and watch the light keep after after a while.",
        effect:function(){aff21("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, kettle smoke, a pool holding stars at noon, and Welcomemere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Twenty-one shores. So are we.”"]}}]}]}},
  {id:"maren_somedaymere",x:118.5,y:5.5,crew:"Maren Quill",needs:"leave11_maren_latermere",
   needsWhere:"Maren on the Latermere amberglass terrace",
   label:"Shore leave XII: Maren, lantern terrace",
   lines:function(){return[
     {who:"Lantern terrace, Somedaymere",text:"Maren is copying the amberglass rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, twelve chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore at the north-east edge of the chart that nobody charted at all, because it was kept for whoever comes next. Progress, captain. What does the deep sound like to you, here, in the amberglass?",choice:[
       {label:"“Like a question, finally answered back. Twelve times.”",
        effect:function(){aff21("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in kept-after-next order. That's the whole arrangement, kept for whoever comes next.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff21("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, thirteen welcome-bells. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff21("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The amberglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_latermere",x:11.5,y:101.5,crew:"Tova Renn",needs:"leave11_tova_aftermere",
   needsWhere:"Tova on the Aftermere silver terrace",
   label:"Shore leave XII: Tova, amberglass terrace",
   lines:function(){return[
     {who:"Amberglass terrace, Latermere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a twelfth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter twelve?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff21("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Alba says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept next.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff21("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, and now the amberglass keeps later.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff21("Tova Renn",1);healPlayer(28);
          return["Tomorrow meadow turns. Kettle sings. Some shore leave is just being warm, together, in the mint."]}}]}]}},
  {id:"briony_aftermere",x:113.5,y:82.5,crew:"Ser Briony Hart",needs:"leave11_briony_nextmere",
   needsWhere:"Briony on the Nextmere tomorrow terrace",
   label:"Shore leave XII: Briony, silver terrace",
   lines:function(){return[
     {who:"Silver terrace, Aftermere",text:"Briony stands below the tomorrow-bells with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter twelve."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, and the amberglass kept it later. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff21("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the lantern rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept after after.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff21("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff21("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The lantern rows pretend not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_somedaymere",x:121.5,y:9.5,crew:"Odessa Rusk",needs:"leave11_odessa_latermere",
   needsWhere:"Odessa on the Latermere east terrace",
   label:"Shore leave XII: Odessa, Somedaymere east terrace",
   lines:function(){return[
     {who:"East terrace, Somedaymere",text:"Odessa Rusk is leaving a chart kept welcome with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, twelve chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter twelve: no tolls, no duels, no charting anything that hums — except this shore, which the deep left kept welcome for us, and the one at the north-east edge of the chart, which it left kept for whoever comes next. Mira Solace's kitchen is arguing with the amberglass terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Mira Solace's rules.”",
        effect:function(){aff21("Odessa Rusk",2);healPlayer(30);
          return["Laterfin, amberglassplum, two crews arguing about whose captain eats first until Mira Solace settles it with a spoon and leaves the count kept welcome. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept after after.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff21("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tansy taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the amberglass.",
        effect:function(){aff21("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the amberglass of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_welcomemere",x:137.5,y:7.5,crew:"the full crew",needs:"leave11_crew_somedaymere",
   needsWhere:"the full crew on the Somedaymere lantern green",
   label:"Shore leave XII: the full crew, lantern green",
   lines:function(){return[
     {who:"Lantern green, Welcomemere",text:"Six mugs from Lumen, amberglass pools holding stars at noon, guestplums on the terrace wall, and the Guestward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the welcome, with Welcomemere on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, and kept for whoever comes next. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff21("Wren Halloway",2);aff21("Maren Quill",1);aff21("Tova Renn",1);aff21("Ser Briony Hart",1);aff21("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept after after,” Odessa adds, and raises her mug to the kept-welcome shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, twenty-one shores' worth of nerve.”",
        effect:function(){aff21("Tova Renn",2);aff21("Ser Briony Hart",1);aff21("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the kept-welcome part of the chart.",
        effect:function(){aff21("Maren Quill",2);aff21("Wren Halloway",1);aff21("Odessa Rusk",1);
          return["“To the keeping of the welcome,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Pippa definitely taught them that."]}}]}]}}
];
SHORE_LEAVE12.forEach(function(sl){
  clearPoint21(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined21(sl.crew)){
        showDialogue("Shore leave, chapter twelve",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter twelve",[
          "Chapter twelve asks for chapter eleven first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave12_"+sl.id)){
        showDialogue("Shore leave, chapter twelve",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a welcome. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave12_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave12=SHORE_LEAVE12;
function leave12Count(){
  return SHORE_LEAVE12.filter(function(sl){return flag("leave12_"+sl.id)}).length;
}
L.leave12Count=leave12Count;

/* ---------- crew personal quests, eleventh chapters ----------
   Each asks for the tenth chapter first, begins where that
   choice landed on Somedaymere, and resolves on Welcomemere, the
   twenty-first shore. Stage rides the same q.talk counter:
   16 = tenth chapter done, 17 = eleventh begun, 18 = eleventh
   done. Odessa's eleventh chapter asks for her Somedaymere shore
   leave and rides its own counter, so her tenth chapter is
   never un-written. */
function personal11Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff21(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff21(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff21(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff21(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff21(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff21(crew,3);P.ownedGear[gearId]=true;gainXp(76,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL11=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Welcome",gear:"wrenWelcome",
   start:{x:122.5,y:7.5,label:"Personal XI: Wren, Somedaymere dock"},
   resolve:{x:129.5,y:7.5,label:"Personal XI: Wren, Welcomemere dock"}},
   personal11Lines("Wren Halloway","Somedaymere dock, the Kept-After-After-After Shore","Welcomemere dock, the Shore of the Kept Welcome",
    ["Wren is turning an amberglass bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later. The handwriting is hers, kept for whoever comes next. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore at the north-east edge of the chart that exists because the deep asked what we would keep after after, and Sella keeps an amberglass for sailors coming home guestward. I want to leave a welcome properly — not to him, not from me. For whoever sails for whoever comes next after. Will you take me to Welcomemere?",
     "“Welcomemere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Welcomemere dock, captain, by the welcome stones. Ask me there — and mean it.”",
     "“What later does a scout leave?”",
     "“A lit one, finally.” She grins, wobbly at the edges. “Welcomemere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the amberglass a while first.",
     "Gulls, amberglass light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Welcomemere, then. When you're ready. I almost am.”"],
    ["Lantern terraces, amberglass pools, and Wren reading an amberglass bell-token aloud to the north-east sea. The lantern rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Welcomemere watching.",
     "...Huh. Kept after after, I think. Captain — what does it say, for the record? I wrote it three ways and Sella refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the welcome, captain. Wren's Welcome — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Welcomemere, for whoever sails after after.”",
     "She sets it by Sella's amberglass, and keeps the copy for the ship. “For the welcome captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the welcome agrees. Especially the welcome.”"],
    "wrenWelcome","Wren's Welcome")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Welcome Atlas",gear:"marenWelcomeAtlas",
   start:{x:118.5,y:5.5,label:"Personal XI: Maren, Somedaymere terrace"},
   resolve:{x:133.5,y:5.5,label:"Personal XI: Maren, Welcomemere terrace"}},
   personal11Lines("Maren Quill","Lantern terrace, Somedaymere","Amberglass terrace, Welcomemere",
    ["Maren is copying the finished keeping-after-next into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next in a careful hand. After it, one more page — kept for whoever comes next in amberglass ink that is not hers, with a shore at the north-east edge of the chart.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, and the keeping-after-next for one after that. Now the deep has left my atlas kept for whoever comes next. Hester Loom keeps the lanternwright's bothy on Welcomemere. I want the atlas finished properly — afterwright to lanternwright. Will you take me?",
     "“Welcomemere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Amberglass terrace, captain. Lantern lit, chart open, keeping of the welcome coming. That's the whole arrangement.”",
     "“Ready to be left kept for whoever comes next by the deep?”",
     "“The rule was a keeper stays.” She looks at the amberglass ink, then at you. “Then a captain asked, nine times. Welcomemere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The amberglass ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the welcome, and the last margin.”"],
    ["Hester Loom's lantern-cloth covers the terrace stones, amberglass ink and white saltglass in a careful hand. Maren opens the atlas to the kept-welcome page and waits, pen ready, lantern lit against a keeping of the welcome that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one kept-welcome line. What do I write under Welcomemere?",
     "“Here be listening — kept for whoever comes next, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, kept for whoever comes next.' Hester pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be guestward, if you sail it right.”",
     "“Guestward.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the welcome from inside it, in sight of Welcomemere. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the welcome is the later crew's,” Maren says, smiling."],
    "marenWelcomeAtlas","Maren's Welcome Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Welcome Spring",gear:"tovaWelcomeSpring",
   start:{x:117.5,y:9.5,label:"Personal XI: Tova, Somedaymere south terrace"},
   resolve:{x:134.5,y:9.5,label:"Personal XI: Tova, Welcomemere south terrace"}},
   personal11Lines("Tova Renn","South terrace, Somedaymere","South terrace, Welcomemere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in amberglass light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the welcome.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, and my after here, captain. Now I want the kept-welcome shore: amberglass pool, lantern rows, no ice anywhere in the story. Welcomemere. Will you take me?",
     "“Welcomemere's amberglass pool. Warmest keeping of the welcome we know.”",
     "“Kept-after-after shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the welcome does it with me.” She grins into the steam. “Welcomemere, captain. Defrosting at the north-east edge of the chart this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, amberglass light, twelve notes breathing in. “Welcomemere next, captain. The amberglass pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, guestplums on the wall, lantern rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the welcome, entirely.",
     "Ask me properly, captain. Warm water, kept-welcome shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, kept-welcome shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the welcome.”",
     "“Staying by choice is different.” She raises a mug Sella left on the stones. “Mira Solace says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept for whoever comes next to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, amberglass light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the welcome."],
    "tovaWelcomeSpring","Tova's Welcome Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Welcome Standard",gear:"brionyWelcomeStandard",
   start:{x:116.5,y:8.5,label:"Personal XI: Briony, Somedaymere green"},
   resolve:{x:135.5,y:8.5,label:"Personal XI: Briony, Welcomemere green"}},
   personal11Lines("Ser Briony Hart","Lantern green, Somedaymere","Amberglass green, Welcomemere",
    ["Briony is reading the amberglass terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and an amberglass ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the twelfth note itself. Now there is a twenty-first shore keeping the keeping of the welcome in welcome-bells, at the north-east edge of the chart, and a herald should announce her crew there too — properly, within sight of Welcomemere. Will you take me?",
     "“Welcomemere's amberglass green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Amberglass green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, kept for whoever comes next.” No deliberation at all. “Six berths, twenty shores, one chord. Amberglass green, captain. Let the keeping of the welcome hear it.”",
     "Watch the amberglass a while first.",
     "Amberglass, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Welcomemere, and an announcement at the north-east edge of the chart.”"],
    ["Lantern terraces, white saltglass, and the lantern rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the welcome itself. Who are we, for the record — kept for whoever comes next?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, twenty-one shores, one chord — together, as always!” She ties the amberglass ribbon to your satchel.",
     "“Listeners. Above, below, and kept for whoever comes next, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Welcomemere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, and in the keeping of the welcome, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, kept for whoever comes next!” The banners at home will hear about this. So will the keeping of the welcome."],
    "brionyWelcomeStandard","Briony's Welcome Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Welcome Berth",gear:"odessaWelcomeBerth",
   start:{x:123.5,y:5.5,label:"Personal XI: Odessa, Somedaymere dock"},
   resolve:{x:128.5,y:5.5,label:"Personal XI: Odessa, Welcomemere dock"}},
   personal11Lines("Captain Odessa Rusk","Somedaymere dock, the Kept-After-After-After Shore","Welcomemere dock, the Shore of the Kept Welcome",
    ["Odessa Rusk is leaving a chart kept after next with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and kept for whoever comes next.",
     "A personal matter, Gullwing, which I do not have, officially, eleventh chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a kept-welcome shore at the north-east edge of the chart with a lanternwright's bothy, and Hester Loom will witness a kept-welcome berth properly. Will you take me to Welcomemere and watch me claim it?",
     "“Welcomemere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Welcomemere dock, captain, by the welcome stones. Ask me there — and mean it. Manners impeccable, keeping of the welcome otherwise.”",
     "“What does a captain claim, eleventh chapter?”",
     "“Her own keeping of the welcome, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Welcomemere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the amberglass. “Welcomemere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Lantern terraces, amberglass pools, and Captain Odessa Rusk claiming her own kept-welcome berth under her own nameplate, witnessed by Hester Loom, two crews, and every gull at the north-east edge of the chart. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Hester refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Welcome Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and kept for whoever comes next lit.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the welcome. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the welcome itself. “Captain, crew, rival, ally — kept for whoever comes next, and mine.” The gulls applaud. Pippa definitely taught them that."],
    "odessaWelcomeBerth","Odessa's Welcome Berth"))
];
function personal11Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal11SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal11Need(q){return q.id==="odessa"?14:20}
function personal11Begun(q){return q.id==="odessa"?15:21}
function personal11DoneStage(q){return q.id==="odessa"?16:22}
PERSONAL11.forEach(function(q){
  clearPoint21(q.start.x,q.start.y);
  clearPoint21(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal11Stage(q);
      if(!crewJoined21(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a eleventh chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a eleventh chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave12_odessa_somedaymere")){
        showDialogue(q.title,["An eleventh chapter waits here, captain — but Odessa's Somedaymere shore leave comes first. Take the afternoon with her on the east terrace, chapter twelve of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal11Need(q)){
        showDialogue(q.title,["An eleventh chapter waits here, captain — but the tenth comes first. See "+q.crew.split(" ")[0]+"'s tenth personal matter through on Somedaymere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal11DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the welcome. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal11Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Welcomemere — "+q.resolve.label.replace("Personal XI: ","")+". The memory builds, like a chart, kept for whoever comes next."]);
        return;
      }
      personal11SetStage(q,personal11Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal11Stage(q);
      if(!crewJoined21(q.crew)||st<personal11Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the eleventh chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XI: ","")+"."]);
        return;
      }
      if(st>=personal11DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the welcome. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal11SetStage(q,personal11DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests11=PERSONAL11;
L.personal11Stage=function(id){
  var q=PERSONAL11.filter(function(x){return x.id===id})[0];
  return q?personal11Stage(q):0;
};
function personal11Count(){
  return PERSONAL11.filter(function(q){
    return personal11Stage(q)>=personal11DoneStage(q)}).length;
}
L.personal11Count=personal11Count;

/* ---------- two new routes on the welcome run ---------------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="welcomemere"}))
    L.races.push({id:"welcomemere",name:"Somedaymere → Welcomemere (the Welcome Crossing)",from:"somedaymere",to:"welcomemere",
      buoys:[[130,16],[140,18],[145,10]],rival:"Captain Odessa Rusk",speed:9.7,par:42,prize:2900,
      known:function(){return flag("welcomemereVisited")},
      gate:"Twelfth-verse water — stand on Welcomemere first, at the far north-east edge of the chart."});
  if(!L.races.some(function(r){return r.id==="longwelcomemere"}))
    L.races.push({id:"longwelcomemere",name:"Welcomemere → Gulvane (the Long Welcome Run)",from:"welcomemere",to:"harbor",
      buoys:[[128,26],[112,44],[90,58],[64,58]],rival:"Bex, first mate of the Knife",speed:9.8,par:92,prize:2800,
      known:function(){return flag("welcomemereVisited")},
      gate:"Twelfth-verse water — stand on Welcomemere first, in the far north-east sea."});
}

/* ---------- the tenth rematch season ----------
   The whole roster is beaten eight times; now every rival on
   the board wants a tenth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH10_LADDER=[
  {id:"pell",name:"Old Pell",route:"aftermere",boost:.4,prize:900,
   line:"Tenth season, allegedly retired. Nextmere to Aftermere, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longaftermere",boost:.35,prize:1050,
   line:"The long after run, Gullwing, the way the seasons taught us. Buoys in order. No cutting the silver water."},
  {id:"odo",name:"Captain Odo Marr",route:"latermere",boost:.3,prize:1200,
   line:"Aftermere to Latermere, captain, and a coin left for safe returns. Buoys in order. The silver is watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longlatermere",boost:.25,prize:1350,
   line:"The long later run, Gullwing. Buoys in order. Mind the kept-welcome margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"longsomedaymere",boost:.2,prize:1600,
   line:"The long someday run, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longwelcomemere",boost:.15,prize:2000,
   line:"Captain's orders, Gullwing: tenth season, race you proper, no quarter, supper after. The long welcome run, home from the edge of the chart. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"welcomemere",boost:.1,prize:2550,
   line:"The tenth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Somedaymere to Welcomemere, the Welcome Crossing, on kept-welcome water. Manners impeccable — canvas otherwise."}];
function rematch10Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch10Won(id){return flag("rematch10Win_"+id)}
function rematch10Count(){
  return REMATCH10_LADDER.filter(function(r){return rematch10Won(r.id)}).length;
}
function rematch10Unlocked(i){
  return flag("rematch9LadderDone")&&(i===0||rematch10Won(REMATCH10_LADDER[i-1].id));
}
function restoreRematch9Speed(){
  REMATCH10_LADDER.forEach(function(rung){
    var r=rematch10Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch10(i){
  var rung=REMATCH10_LADDER[i],route=rematch10Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Tenth Rematch Season",text:"A race is already on the water, captain. The season keeps after after — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch10Unlocked(i)){
    scene([{who:"The Tenth Rematch Season",text:flag("rematch9LadderDone")?
      "That rung is covered, captain: beat "+REMATCH10_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The tenth-season board is chalked but covered, captain: beat the whole rival roster in the ninth rematch season first — Pell to Odessa herself — and every rival on the board will want a tenth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Tenth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch10RaceActive",i+1);
  setNum("#rematch10RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch10RaceActive",0);
    restoreRematch9Speed();
    return false;
  }
  setTimeout(function(){
    toast("TENTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH10_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch10Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Tenth Rematch Season",text:"A race is already on the water, captain. The season keeps after after — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch9LadderDone")){
    scene([
      {who:"The Tenth Rematch Season",text:"The tenth-season board is chalked but covered, captain: beat the whole rival roster in the ninth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a tenth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all seven times first, Gullwing. Then we queue up to lose to you properly a tenth time, one rung at a time, and I insist on going last, on kept-welcome water. Manners.”"}]);
    return;
  }
  var lines=["The tenth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a tenth time, pays the Tenth Season Pennant. Odessa's final waits on Welcomemere — twelfth-verse water.",
    "Rungs beaten: "+rematch10Count()+" / "+REMATCH10_LADDER.length];
  REMATCH10_LADDER.forEach(function(rung,i){
    var route=rematch10Route(rung);
    lines.push((rematch10Won(rung.id)?"⚓ ":rematch10Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch10Won(rung.id)?" · beaten":
      rematch10Unlocked(i)?" · uncovered":" · beat "+REMATCH10_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH10_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch10Won(rung.id)?" · beaten again for pride":"")+
        (rematch10Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch10Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH10_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch10(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps after after.”"]}});
  scene([{who:"The Tenth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:59.5,r:2.6,label:"The Tenth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch10Ladder()}},
  {map:"world",x:109.5,y:9.5,r:2.6,label:"The Tenth Rematch Season board — Somedaymere",verb:"READ",
   fn:function(){openRematch10Ladder()}},
  {map:"world",x:142.5,y:9.5,r:2.6,label:"The Tenth Rematch Season board — Welcomemere",verb:"READ",
   fn:function(){openRematch10Ladder()}},
  {map:"world",x:143.5,y:4.5,r:2.3,label:"The Shore-to-Shore Regatta board — Welcomemere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:144.5,y:8.5,r:2.3,label:"The Regatta Season ladder — Welcomemere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint21(59.5,59.5);clearPoint21(109.5,9.5);clearPoint21(142.5,9.5);
clearPoint21(143.5,4.5);clearPoint21(144.5,8.5);
L.rematch10Ladder=REMATCH10_LADDER;
L.openRematch10Ladder=openRematch10Ladder;
L.startRematch10=startRematch10;
L.rematch10Count=rematch10Count;
L.rematch10Unlocked=rematch10Unlocked;

/* lanternfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO21=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoSomedaymere","cargoWelcomemere"];
var _buyEntry21=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO21.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO21.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry21(e);
};
/* welcomefin run amberglass off the Welcomemere dock */
var _onCatch21=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="welcomemere"&&caught!=="welcomefin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.welcomefin=(P.inv.welcomefin||0)+1;
    caught="welcomefin";
    setTimeout(function(){
      toast("Caught: Welcomefin!","Always arriving a breath late, amberglass as kept-welcome light. Bram pays ◆146 — or bake it with guestplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch21)_onCatch21(caught,zone);
};

/* ---------- the Still Water: the thirteenth verse ----------
   On the thirteenth listening, with the whole chord heard again,
   the twelfth verse answered again, and the Unwelcomed
   silenced, the stillness asks for the answer in
   kept-welcome order — tide, gale, prism, above, and the
   rest left kept for whoever comes next, on purpose. Listening, not
   killing; the mystery deepens and holds. */
var stillVerse13=null,stillVerse13Cooldown=0;
function stillVerse13Done(){return num("#stillVerse13Cycle")===ngCycle21()+1}
function stillVerse13Ready(){
  return ngCycle21()>=12&&L.chordWhole&&L.chordWhole()&&flag("stillVerse12Met")&&
    num("#stillVerse12Cycle")===ngCycle21()+1&&flag("welcomemereBoss")&&!stillVerse13Done();
}
var NOTE_ANSWER13=[
  {id:"tide",label:"Answer with the tide note first — G, warm as a held hand, home first.",color:"#3aa8d8",freq:392},
  {id:"gale",label:"Answer with the bell note — the gale, rung under water, for whoever is still out in it.",color:"#ffb84a",freq:587},
  {id:"prism",label:"Answer with the prism note — light, folded true, left burning in the window.",color:"#b8e8e2",freq:784},
  {id:"above",label:"Answer with the above note last — first light, announced properly, over a kept welcome.",color:"#ffd98a",freq:1046}];
function stillVerse13Step(step){
  var want=NOTE_ANSWER13[step];
  var options=NOTE_ANSWER13.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in kept-welcome order — and the rest it is not asking for. Answer the four the way the kept-welcome shore answers a chart: tide first, captain, guestward, and leave the rest kept for whoever comes next. The crew holds its breath in harmony, kept for whoever comes next.":
    "Note "+(step+1)+" of four, in kept-welcome order. The stillness leans closer, the way a harbor leans toward a bell it has heard twelve times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse13Finale()},60);return null}
          setTimeout(function(){scene([stillVerse13Step(step+1)])},60);
          return["True, in kept-welcome order. The ring under the Gullwing brightens at the edges, like a chart learning what it left kept for whoever comes next."];
        }
        setTimeout(function(){scene([stillVerse13Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like an amberglass rung in the twelfth listening's order. Maren, quietly: “Tide, gale, prism, above, captain. Kept-after-after order, guestward — and the rest left kept for whoever comes next. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse13(){
  if(stillVerse13||!stillVerse13Ready())return false;
  stillVerse13={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the thirteenth verse is this listening's answer; the earlier
     verses will keep after after for another listening */
  setNum("#leviathanCycle",ngCycle21()+1);
  setNum("#stillVerse13Visits",num("#stillVerse13Visits")+1);
  [1046,784,587].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a thirteenth time — not calm, still, the way a room goes still when someone in it starts listening for the thirteenth time. The Gullwing's wake stops braiding, kept for whoever comes next. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left kept for whoever comes next around them."},
    {who:"Maren Quill",text:"Captain. I charted this water twelve times and called the chart finished twelve times. The thirteenth listening disagrees, in amberglass ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what welcome we will keep for whoever comes next after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in kept-welcome order. Whatever it is, it listened to the whole chord twelve times and would like to hear it the way the kept-welcome shore hears a chart. On purpose. From us."}];
  if(flag("welcomemereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in kept-welcome order. Some audiences are not announced to. Some audiences are answered — twelve times, and left the keeping of the welcome of their own."});
  lines.push(stillVerse13Step(0));
  scene(lines);
  return true;
}
function stillVerse13Finale(){
  scene([
    {who:"The Still Water",text:"Tide. Gale. Prism. Above. The four rings under the Gullwing close into one, kept for whoever comes next, and the rest stay open, kept for whoever comes next, the way an amberglass stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard twelve times."},
    {who:"The Listener",text:"...You hear it too, then. Twelve times. Not waking. Not sleeping. Listening back — and now, keeping for whoever comes next. Little sword-bearer. Little crew. When the chart runs out a thirteenth time, what will you keep a welcome for whoever comes after you? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the thirteenth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse13Withdraw()},50);return null}},
      {label:"Leave the rest kept for whoever comes next, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse13Complete("keptafter")},50);return null}},
      {label:"“Our names, captain and crew, kept for whoever comes next.”",
       effect:function(){setTimeout(function(){stillVerse13Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse13Complete("silence")},50);return null}}]}]);
}
function stillVerse13Withdraw(){
  stillVerse13=null;stillVerse13Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, kept for whoever comes next. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the thirteenth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the welcome and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In kept-welcome order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse13Complete(how){
  var first=!flag("stillVerse13Met");
  setFlag("stillVerse13Met");
  setNum("#stillVerse13Cycle",ngCycle21()+1);
  setNum("#stillVerse13Answer",how==="keptafter"?1:how==="names"?2:3);
  stillVerse13={t:0,phase:"afterglow"};
  var gold=first?2900:1450;
  gainGold(gold,ship.x,ship.y);gainXp(first?540:270,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff21(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff21("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.thirteenthVerse=true;
    rewardLine=" The Thirteenth Verse is yours — MENU → GEAR.";
  }
  if(how==="keptafter")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,784,1046].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#ffb84a",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptafter:[{who:"The Still Water",text:"Four notes go into the keeping of the welcome in Maren's careful hand, and the rest stays kept for whoever comes next, together, kept for whoever comes next — and under the hull, vast and unhurried, something harmonizes around the gap, the way an amberglass harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-one shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the welcome in Maren's careful hand — captain and crew, berth by berth, kept for whoever comes next — and under the hull, vast and unhurried, something harmonizes, kept for whoever comes next, the way a thirteenth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-one shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, kept for whoever comes next, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, twenty-one shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — twelve times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the welcome keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in kept-welcome order, and it asked us a question back, and nobody can prove a word of it. Sella's kettle. Mira Solace's kettle. Odile's kettle. Alba's kettle. Berta's kettle. Mabel's kettle. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Twelve times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE THIRTEENTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse13Ready=stillVerse13Ready;
L.startStillVerse13=startStillVerse13;
L.stillVerse13State=function(){return stillVerse13};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc21=0;
var _updatePlayer21=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the twenty-first shore's road, like
     every other shore's: welcome-bells sleep again, the
     Unwelcomed sleeps again. The keeping of the welcome itself —
     stillVerse12Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#welcomemereCycleSeen")!==ngCycle21()){
    setNum("#welcomemereCycleSeen",ngCycle21());
    ["welcomemereVisited","enteredGuestward","echoesWelcomeDone","welcomemereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoWelcome",0);
  }
  if(stillVerse13Cooldown>0)stillVerse13Cooldown-=dt;
  if(stillVerse13&&stillVerse13.phase==="afterglow"){
    stillVerse13.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#ffb84a",3,1.2,1.1,.1,-.6);
    if(stillVerse13.t>26)stillVerse13=null;
  }
  /* the thirteenth verse takes this listening's Still Water once
     the twelfth verse has been answered again */
  if(stillVerse13Ready()&&stillVerse13Cooldown<=0&&!stillVerse13&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse13();
  }
  _updatePlayer21(dt);
  if(!P.started)return;
  tickAcc21+=dt;
  if(tickAcc21>=.5){
    tickAcc21=0;
    /* a tenth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch10=Math.round(num("#rematch10RaceActive"));
    if(activeRematch10>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH10_LADDER[activeRematch10-1];
      setNum("#rematch10RaceActive",0);
      restoreRematch9Speed();
      if(rung&&num("#raceWins")>num("#rematch10RaceWins0")){
        var firstWin=!rematch10Won(rung.id);
        if(firstWin){
          setFlag("rematch10Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(64,P.x,P.y);
          aff21("Wren Halloway",1);
          if(rung.id==="odessa")aff21("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Tenth Rematch Season",text:"Rung "+activeRematch10+" of "+REMATCH10_LADDER.length+" chalks itself in amberglass and star-glass: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch10Count()+" / "+REMATCH10_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("TENTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch10+" / "+REMATCH10_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("TENTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps after after your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("TENTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps after after the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a tenth time in order */
    if(rematch10Count()>=REMATCH10_LADDER.length&&!flag("rematch10LadderDone")&&!uiOpen){
      setFlag("rematch10LadderDone");
      P.ownedGear.tenthSeasonPennant=true;
      aff21("Odessa Rusk",3);aff21("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Tenth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a tenth time in order on newer water. The Tenth Season Pennant flies, amberglass and star-glass, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the tenth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, kept for whoever comes next.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE TENTH SEASON","The Tenth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter twelve, complete: six afternoons */
    if(leave12Count()>=6&&!flag("leave12Done")&&!uiOpen){
      setFlag("leave12Done");
      P.ownedGear.twelfthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter twelve",text:"A lantern terrace, an amberglass terrace, a silver terrace, a tomorrow terrace, an east terrace, and a lantern green — six afternoons, twelve chapters each, every choice landed kindly on the kept-welcome shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twelfth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept for whoever comes next."}],
        function(){updateObjective();
          toast("THE TWELFTH AFTERNOON","All six chapter-ten shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal eleventh chapters, complete: five matters, witnessed */
    if(personal11Count()>=5&&!flag("personal11Done")&&!uiOpen){
      setFlag("personal11Done");
      P.ownedGear.eleventhChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, eleventh chapters",text:"A welcome, an atlas, a spring, a standard, and a berth — five personal matters, eleven chapters each, every choice landed kindly on the kept-welcome shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Eleventh Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept for whoever comes next."}],
        function(){updateObjective();
          toast("THE ELEVENTH CHAPTER","All five eleventh chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse12Met")&&!flag("welcomemereVisited")&&
         !flag("welcomemereAnnounced")&&P.mode==="sail"){
        setFlag("welcomemereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the far north-east sea beyond Welcomemere, past the end of the chart, the welcome current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Welcomemere, the Shore of the Kept Welcome. Twenty-first shore. Lantern terraces, guestplum terraces, and a deep of thirteen welcome-bells."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what welcome we would keep for whoever comes next, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels kept for whoever comes next. And captain: chapter twelve of shore leave and our eleventh chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse13Ready()&&num("#stillVerse13AnnouncedCycle")!==ngCycle21()+1&&
               P.mode==="sail"){
        setNum("#stillVerse13AnnouncedCycle",ngCycle21()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a thirteenth time — kept for whoever comes next, if a stillness can be kept for whoever comes next. The whole chord is whole a thirteenth time, the twelfth verse answered again, and something under that stillness is listening for the thirteenth verse, in kept-welcome order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer kept for whoever comes next. Together, as always. Quietly. In kept-welcome order."}],
          function(){updateObjective()});
      }else if(flag("rematch9LadderDone")&&!flag("rematch10Announced")&&
               P.mode==="sail"){
        setFlag("rematch10Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten eight times, and every rival on the board wants a tenth season! The tenth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Somedaymere, and Welcomemere, Gullwing. I go last, obviously, on kept-welcome water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
