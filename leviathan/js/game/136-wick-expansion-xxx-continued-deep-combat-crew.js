/* Leviathan game script 136 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXX, continued — Deep combat, crew shore
   leave chapter twenty-one, crew personal quests twentieth chapters,
   the nineteenth rematch season against the whole rival
   roster, and the twenty-second verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff30(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed30(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle30(){return L.ngCycle?L.ngCycle():0}
function odessaSettled30(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint30(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined30(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled30();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled30();
}

/* ---------- combat: kinds, the Unwiped, Twenty-second Keeping -- */
var KIND30=L.kind30;
function addKind30(kind,map,x,y,scale){
  var base=(kind==="matwraith"||kind==="unwiped")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="matwraith"?360:380)*(scale||1));
  return e;
}
var bossWarnAt30=0;
var _damageEnemy30=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unwiped"&&!flag("echoesMatDone")){
    if(performance.now()-bossWarnAt30>4000){
      bossWarnAt30=performance.now();
      toast("It does not stir",
        "The Unwiped sleeps until the twenty-two mat-knots stand lit together — four knots back and six knots on down, nearest knots untouched.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy30(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unwiped"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNWIPED OPENS THE TWENTY-SECOND KEEPING":"THE UNWIPED CRACKS LIKE RUSSET",
          frac>0.5?"Mat wraiths answer the twenty-second keeping!":"One more breath, captain — finish the twenty-second keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#b06a2e",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind30("matwraith","matdeep",14,10,1.3);
          addKind30("matwraith","matdeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy30=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND30[e.kind]){
    var k=KIND30[e.kind];
    e.dead=e.kind==="unwiped"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#b06a2e":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"rushplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unwiped"&&!flag("matmereBoss")){
      setFlag("matmereBoss");
      aff30("Wren Halloway",3);aff30("Maren Quill",3);aff30("Tova Renn",2);aff30("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff30("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unwiped",text:"...THE DOOR... IS... UNLATCHED... IN THE DOOR-UNLATCHED SHORE... THE TWENTY-FIRST KEEPING... IS... WHOLE..."},
        {who:"The Matward Deep",text:"The great russet of its body cracks along a seam of sandstone, and the inside of the keeping of the mat lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, russet light, and one new shore left on the mat in russet ink, in sight of Vharune's bells and Porchmere's porch light."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next, in what was left with the door unlatched, in what was left with the porch light on, in what was left on the step — and in what was left on the mat. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Thirty shores, six berths, one chord, heard twenty-one times. There is one verse left, little sword-bearer: the Still Water is listening for it, in mat order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Mat Orb, captain, and the Twenty-second Keeping Blade — then Clover's door, Miriam's table, Bess's kettle, Mira Solace's table, Odile's table, Alba's table, Berta's table, Mabel's table, Hazel's table, Briar's table, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-seventh dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, DOOR UNLATCHED","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the step — and the keeping of the mat around them, announced in russet ink.",7600)})},600);
    }
    return;
  }
  _killEnemy30(e);
};
var _castSpell30=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="mat"){_castSpell30();return}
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
      damageEnemy(e,Math.round(rand(100,114))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#b06a2e",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(44);restoreMp(21);
  if(L.addCharge)L.addCharge(12);
  toast("THE TWENTY-FIRST KEEPING","Everything left on the mat shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unwiped sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova30={phase:"idle",t:3,x:0,y:0};
var _updateEnemies30=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unwiped"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesMatDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unwiped"&&e.hp>0&&!flag("echoesMatDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies30(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova30.phase="idle";nova30.t=3;return}
  nova30.t-=dt;
  if(nova30.phase==="idle"&&nova30.t<=0){
    nova30.phase="warn";nova30.t=1.15;
    nova30.x=P.x;nova30.y=P.y;
    dmgNumber(nova30.x,nova30.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova30.phase==="warn"&&nova30.t<=0){
    nova30.phase="idle";nova30.t=rand(3.4,4.8);
    spawnBurst(nova30.x,nova30.y-.4,"#b06a2e",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova30.x,nova30.y)<1.9){
      hurtPlayer(rand(65,78),nova30.x,nova30.y);
      toast("The twenty-second keeping lands!","It has your address, captain — and the mat is still straight. Keep moving.");
    }else dmgNumber(nova30.x,nova30.y-1.8,"missed","xp");
  }
};
L.nova30State=function(){return nova30};
var _openChest30=openChest;
openChest=function(c){
  if((c.loot.orb==="mat"||c.loot.gear==="twentysecondKeepingBlade")&&!flag("echoesMatDone")){
    SFX.deny();
    showDialogue("The mat reliquary",["No lock, no keyhole — twenty-two mat-knot-shaped hollows in the lid, russet and sandstone. The mat-knots are waiting to be lit together, four knots back and six knots on at a time."]);
    return;
  }
  _openChest30(c);
};

/* Odessa answers the Unwiped too */
var ally30=null,ally30CooldownUntil=0,ally30Summoned=false;
function bossNear30(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unwiped"||e.map!==P.map||e.hp<=0||!flag("echoesMatDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa30=L.summonOdessa;
function summonOdessa30(){
  var boss=bossNear30();
  if(!boss||!flag("rivalAlly"))return _summonOdessa30();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally30){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally30Summoned||performance.now()<ally30CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally30Summoned=true;
  ally30CooldownUntil=performance.now()+90000;
  var odessa=npcNamed30("Odessa Rusk");
  ally30={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a28",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally30.x,ally30.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,116+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unwiped. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa30;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear30()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa30();
  }
},true);
var _ensureHUD30=ensureHUD;
ensureHUD=function(){
  _ensureHUD30();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden30Hook){
    b.dataset.warden30Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear30()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa30();
      }
    },true);
  }
};
L.ally30State=function(){return ally30};
L.bossNear30=bossNear30;

/* the full crew, left on the mat: the Twenty-second Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="twentysecondkeeping"}))
  L.combos.push({id:"twentysecondkeeping",name:"The Twenty-second Keeping",crew:"the full crew",cost:90,color:"#b06a2e",
    desc:"Six berths, one keeping of the mat shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("matmereBoss")&&odessaSettled30()},
    hint:"Silence the Unwiped below Matmere, with Odessa settled one way or the other."});
function twentysecondKeepingSelected30(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="twentysecondkeeping"&&sel.unlocked());
}
function triggerTwentysecondKeeping30(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="twentysecondkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the twenty-second keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(98,110))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(30);
  toast("THE TWENTY-FIRST KEEPING","Six berths, one keeping of the mat: “The mat left out — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo30=L.triggerCombo;
L.triggerCombo=function(){
  if(twentysecondKeepingSelected30())return triggerTwentysecondKeeping30();
  return _triggerCombo30();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&twentysecondKeepingSelected30()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentysecondKeeping30();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&twentysecondKeepingSelected30()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentysecondKeeping30();
  }
},true);

/* ---------- crew shore leave, chapter twenty-one ----------
   The crew, ashore a twenty-first time, further along still: each
   scene asks for chapter eighteen first, and pays regard for
   having come back eighteen times. */
var SHORE_LEAVE21=[
  {id:"wren_matmere",x:76.5,y:95.5,crew:"Wren Halloway",needs:"leave20_wren_stepmere",
   needsWhere:"Wren on the Stepmere steplight terrace",
   label:"Shore leave XXI: Wren, wovenlight terrace",
   lines:function(){return[
     {who:"Mat terrace, Matmere",text:"Wren is haggling with Ruth over rushplums with the seriousness of a treaty negotiation. Ruth is losing on purpose. Some things travel every shore, and chapter twenty-one is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter twenty-one rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — thirty shores, and this one is in sight of Vharune's bells and Porchmere's porch light. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆70)",
        effect:function(){
          if(P.gold<70)return["Your purse disagrees. Ruth presses two rushplums on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Rushplums, somehow)"];
          P.gold-=70;if(P.inv.rushplum!=null)P.inv.rushplum+=3;aff30("Wren Halloway",2);updateHUD();
          return["Ruth wraps the basket like a christening. Wren eats a rushplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter twenty-one.” (+3 Rushplums)"]}},
       {label:"“Race you to the mat-knots. Loser carries the plums.”",
        effect:function(){aff30("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The mat shore applauds nobody in particular."]}},
       {label:"Sit by the wovenlight terrace and watch the light keep the mat left out a while.",
        effect:function(){aff30("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, coirfoam, a pool holding dusk at noon, and Matmere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Thirty shores. So are we.”"]}}]}]}},
  {id:"maren_stepmere",x:112.5,y:39.5,crew:"Maren Quill",needs:"leave20_maren_porchmere",
   needsWhere:"Maren ashore in chapter eighteen",
   label:"Shore leave XXI: Maren, Stepmere terrace",
   lines:function(){return[
     {who:"Steplight terrace, Stepmere",text:"Maren is copying the mossgreen rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, twenty chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the south water between Nextmere and Porchmere, below Vharune's bell water that nobody charted at all, because it was left on the mat. Progress, captain. What does the deep sound like to you, here, in the russet?",choice:[
       {label:"“Like a question, finally answered back. Nineteen times.”",
        effect:function(){aff30("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in mat order. That's the whole arrangement, left on the mat.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff30("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, twenty-two mat-knots, twenty-two mat-knots. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff30("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The amberglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_porchmere",x:76.5,y:107.5,crew:"Tova Renn",needs:"leave20_tova_latchmere",
   needsWhere:"Tova ashore in chapter eighteen",
   label:"Shore leave XXI: Tova, Porchmere south terrace",
   lines:function(){return[
     {who:"Porchlight terrace, Porchmere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a twenty-first time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter twenty-one?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff30("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Bess says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the kettle on.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff30("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, the amberglass keeps set, the mossgreen keeps lit, and now the russet keeps swept.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff30("Tova Renn",1);healPlayer(28);
          return["Steamlight turns. Kettle sings. Some shore leave is just being warm, together, in the steam."]}}]}]}},
  {id:"briony_stepmere",x:117.5,y:39.5,crew:"Ser Briony Hart",needs:"leave20_briony_porchmere",
   needsWhere:"Briony ashore in chapter eighteen",
   label:"Shore leave XXI: Briony, Stepmere green",
   lines:function(){return[
     {who:"Steplight terrace, Stepmere",text:"Briony stands below the step-stones with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter twenty-one."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the amberglass kept it set, and the russet keeps it lit. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff30("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the mat rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept warm. Kept set.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff30("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, mossgreen, russet, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff30("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The mat rows pretend not to witness it, and fail, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_stepmere",x:110.5,y:37.5,crew:"Odessa Rusk",needs:"leave20_odessa_porchmere",
   needsWhere:"Odessa ashore in chapter eighteen",
   label:"Shore leave XXI: Odessa, Stepmere terrace",
   lines:function(){return[
     {who:"Steplight terrace, Stepmere",text:"Odessa Rusk is leaving a chart with the step swept with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, twenty chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter twenty-one: no tolls, no duels, no charting anything that hums — except this shore, which the deep left with the step swept for us, and the one in the south water between Nextmere and Porchmere, below Vharune's bell water, which it left on the mat. Odette's kitchen is arguing with the steplight terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Miriam's rules.”",
        effect:function(){aff30("Odessa Rusk",2);healPlayer(30);
          return["Stepfin, rushplum, two crews arguing about whose captain eats first until Odette settles it with a spoon and leaves the count with the step swept. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept set.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff30("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tess taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the mossgreen.",
        effect:function(){aff30("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the mossgreen of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_matmere",x:72.5,y:95.5,crew:"the full crew",needs:"leave20_crew_stepmere",
   needsWhere:"the full crew on the Stepmere step green",
   label:"Shore leave XXI: the full crew, wovenlight green",
   lines:function(){return[
     {who:"Mat green, Matmere",text:"Six mugs from Clover, russet pools holding dusk at noon, rushplums on the terrace wall, and the Matward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the mat, with Porchmere's porch light on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, with the door unlatched, with the step swept, and left on the mat. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff30("Wren Halloway",2);aff30("Maren Quill",1);aff30("Tova Renn",1);aff30("Ser Briony Hart",1);aff30("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Mat swept,” Odessa adds, and raises her mug to the mat shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, thirty shores' worth of nerve.”",
        effect:function(){aff30("Tova Renn",2);aff30("Ser Briony Hart",1);aff30("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, mossgreen, russet, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the mat part of the chart.",
        effect:function(){aff30("Maren Quill",2);aff30("Wren Halloway",1);aff30("Odessa Rusk",1);
          return["“To the keeping of the mat,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Pip definitely taught them that."]}}]}]}}
];
SHORE_LEAVE21.forEach(function(sl){
  clearPoint30(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined30(sl.crew)){
        showDialogue("Shore leave, chapter twenty-one",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter twenty-one",[
          "Chapter twenty-one asks for chapter twenty first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave21_"+sl.id)){
        showDialogue("Shore leave, chapter twenty-one",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave21_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave21=SHORE_LEAVE21;
function leave21Count(){
  return SHORE_LEAVE21.filter(function(sl){return flag("leave21_"+sl.id)}).length;
}
L.leave21Count=leave21Count;

/* ---------- crew personal quests, twentieth chapters ----------
   Each asks for the nineteenth chapter first, begins where that
   choice landed on Stepmere, and resolves on Matmere, the
   thirtieth shore. Stage rides the same q.talk counter:
   37 = nineteenth chapter done, 38 = twentieth begun, 39 =
   twentieth done. Odessa's twentieth chapter asks for her
   Stepmere shore leave and rides its own counter (31/32/33),
   so her nineteenth chapter is never un-written. */
function personal20Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff30(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff30(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff30(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff30(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff30(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff30(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL20=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Mat Welcome",gear:"wrenMat",
   start:{x:108.5,y:39.5,label:"Personal XX: Wren, Stepmere dock"},
   resolve:{x:64.5,y:95.5,label:"Personal XX: Wren, Matmere dock"}},
   personal20Lines("Wren Halloway","Stepmere dock, the Shore of What Was Left on the Step","Matmere dock, the Shore of the Mat Left Out",
    ["Wren is turning a russet bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, a later, and a door unlatched. The handwriting is hers, left on the mat. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore in the south water between Nextmere and Porchmere, below Vharune's bell water that exists because the deep asked what we would leave on the mat, and Clover keeps the mat left out for sailors coming home late. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes late after. Will you take me to Matmere?",
     "“Matmere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Matmere dock, captain, by the mat stones. Ask me there — and mean it.”",
     "“What door does a scout leave?”",
     "“A swept one, finally.” She grins, wobbly at the edges. “Matmere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the russet a while first.",
     "Gulls, russet light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Matmere, then. When you're ready. I almost am.”"],
    ["Mat terraces, russet pools, and Wren reading a russet bell-token aloud to the south water. The mat rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Matmere watching.",
     "...Huh. Left properly, I think. Captain — what does it say, for the record? I wrote it three ways and Clover refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Mat Welcome — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Matmere, for whoever sails home late.”",
     "She sets it by Clover's door, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenMat","Wren's Mat Welcome")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Mat Atlas",gear:"marenMatAtlas",
   start:{x:112.5,y:37.5,label:"Personal XX: Maren, Stepmere terrace"},
   resolve:{x:68.5,y:93.5,label:"Personal XX: Maren, Matmere terrace"}},
   personal20Lines("Maren Quill","Steplight terrace, Stepmere","Wovenlight terrace, Matmere",
    ["Maren is copying the finished keeping of the unlatched door into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next and keeping-after-next in a careful hand. After it, one more page — left on the mat in russet ink that is not hers, with a shore in the south water between Nextmere and Porchmere, below Vharune's bell water.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, the keeping-after-next for one after that, and the unlatched door for one after that. Now the deep has left my atlas left on the mat. Ezra Weft keeps the matwright's bothy on Matmere. I want the atlas finished properly — lanternwright to matwright. Will you take me?",
     "“Matmere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Wovenlight terrace, captain. Lantern lit, chart open, keeping of the mat coming. That's the whole arrangement.”",
     "“Ready to be left on the mat by the deep?”",
     "“The rule was a keeper stays.” She looks at the russet ink, then at you. “Then a captain asked, eleven times. Matmere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The russet ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the mat, and the last margin.”"],
    ["Ezra Weft's mat-cloth covers the terrace stones, russet ink and white saltglass in a careful hand. Maren opens the atlas to the mat page and waits, pen ready, lantern lit against a keeping of the mat that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one mat line. What do I write under Matmere?",
     "“Here be listening — left on the mat, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, left on the mat.' Ezra pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be mat, if you sail it right.”",
     "“Mat.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the mat from inside it, in sight of Vharune's bells and Porchmere's porch light. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the mat is the later crew's,” Maren says, smiling."],
    "marenMatAtlas","Maren's Mat Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Mat Spring",gear:"tovaMatSpring",
   start:{x:113.5,y:41.5,label:"Personal XX: Tova, Stepmere south terrace"},
   resolve:{x:69.5,y:97.5,label:"Personal XX: Tova, Matmere south terrace"}},
   personal20Lines("Tova Renn","South terrace, Stepmere","South terrace, Matmere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in russet light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the mat.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, my after at Aftermere, my place set at Tablemere, my door unlatched at Latchmere, and my step swept here, captain. Now I want the mat shore: russet pool, mat rows, no ice anywhere in the story. Matmere. Will you take me?",
     "“Matmere's russet pool. Warmest keeping of the mat we know.”",
     "“Mat shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the mat does it with me.” She grins into the steam. “Matmere, captain. Defrosting in the south water between Nextmere and Porchmere, below Vharune's bell water this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, russet light, twelve notes breathing in. “Matmere next, captain. The russet pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, rushplums on the wall, mat rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the mat, entirely.",
     "Ask me properly, captain. Warm water, mat shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore, step shore, mat shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the mat.”",
     "“Staying by choice is different.” She raises a mug Clover left on the stones. “Clover says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the mat left out to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, russet light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the mat."],
    "tovaMatSpring","Tova's Mat Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Mat Standard",gear:"brionyMatStandard",
   start:{x:114.5,y:40.5,label:"Personal XX: Briony, Stepmere green"},
   resolve:{x:70.5,y:96.5,label:"Personal XX: Briony, Matmere green"}},
   personal20Lines("Ser Briony Hart","Step green, Stepmere","Mat green, Matmere",
    ["Briony is reading the russet terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a russet ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the twenty-first note itself. Now there is a thirtieth shore keeping the keeping of the mat in mat-knots, in the south water between Nextmere and Porchmere, below Vharune's bell water, and a herald should announce her crew there too — properly, within sight of Vharune's bells and Porchmere's porch light. Will you take me?",
     "“Matmere's russet green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Mat green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, left on the mat.” No deliberation at all. “Six berths, thirty shores, one chord. Mat green, captain. Let the keeping of the mat hear it.”",
     "Watch the russet a while first.",
     "Russet, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Matmere, and an announcement in the south water between Nextmere and Porchmere, below Vharune's bell water.”"],
    ["Mat terraces, white saltglass, and the mat rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the mat itself. Who are we, for the record — left on the mat?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, thirty shores, one chord — together, as always!” She ties the russet ribbon to your satchel.",
     "“Listeners. Above, below, and left on the mat, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Matmere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, in the keeping of the unlatched door, in the keeping of the step, and in the keeping of the mat, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, left on the mat!” The banners at home will hear about this. So will the keeping of the mat."],
    "brionyMatStandard","Briony's Mat Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Mat Berth",gear:"odessaMatBerth",
   start:{x:107.5,y:37.5,label:"Personal XX: Odessa, Stepmere dock"},
   resolve:{x:63.5,y:93.5,label:"Personal XX: Odessa, Matmere dock"}},
   personal20Lines("Captain Odessa Rusk","Stepmere dock, the Shore of What Was Left on the Step","Matmere dock, the Shore of the Mat Left Out",
    ["Odessa Rusk is leaving a chart with the step swept with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and left on the mat.",
     "A personal matter, Gullwing, which I do not have, officially, twentieth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a mat shore in the south water between Nextmere and Porchmere, below Vharune's bell water with a matwright's bothy, and Ezra Weft will witness a mat berth properly. Will you take me to Matmere and watch me claim it?",
     "“Matmere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Matmere dock, captain, by the mat stones. Ask me there — and mean it. Manners impeccable, keeping of the mat otherwise.”",
     "“What does a captain claim, twentieth chapter?”",
     "“Her own keeping of the mat, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Matmere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the russet. “Matmere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Mat terraces, russet pools, and Captain Odessa Rusk claiming her own mat berth under her own nameplate, witnessed by Ezra Weft, two crews, and every gull in the south water between Nextmere and Porchmere, below Vharune's bell water. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Ezra refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Mat Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and left on the mat.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the mat. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the mat itself. “Captain, crew, rival, ally — left on the mat, and mine.” The gulls applaud. Pip definitely taught them that."],
    "odessaMatBerth","Odessa's Mat Berth"))
];
function personal20Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal20SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal20Need(q){return q.id==="odessa"?32:38}
function personal20Begun(q){return q.id==="odessa"?33:39}
function personal20DoneStage(q){return q.id==="odessa"?34:40}
PERSONAL20.forEach(function(q){
  clearPoint30(q.start.x,q.start.y);
  clearPoint30(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal20Stage(q);
      if(!crewJoined30(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a twentieth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a twentieth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave21_odessa_stepmere")){
        showDialogue(q.title,["A twentieth chapter waits here, captain — but Odessa's Stepmere shore leave comes first. Take the afternoon with her on the steplight terrace, chapter twenty-one of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal20Need(q)){
        showDialogue(q.title,["A twentieth chapter waits here, captain — but the nineteenth comes first. See "+q.crew.split(" ")[0]+"'s nineteenth personal matter through on Stepmere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal20DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the mat. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal20Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Matmere — "+q.resolve.label.replace("Personal XX: ","")+". The memory builds, like a chart, left on the mat."]);
        return;
      }
      personal20SetStage(q,personal20Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal20Stage(q);
      if(!crewJoined30(q.crew)||st<personal20Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the twentieth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XX: ","")+"."]);
        return;
      }
      if(st>=personal20DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the mat. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal20SetStage(q,personal20DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests20=PERSONAL20;
L.personal20Stage=function(id){
  var q=PERSONAL20.filter(function(x){return x.id===id})[0];
  return q?personal20Stage(q):0;
};
function personal20Count(){
  return PERSONAL20.filter(function(q){
    return personal20Stage(q)>=personal20DoneStage(q)}).length;
}
L.personal20Count=personal20Count;

/* ---------- two new routes, and the bay re-buoyed ----------
   Matmere stands in water older routes sailed through, so
   those buoys move to open water in this layer — same route
   ids, same pars, no rival left rounding a terrace. */
if(L.races){
  var rebuoy={kettlemere:[[84,98],[68,101],[54,98]]};
  L.races.forEach(function(r){if(rebuoy[r.id])r.buoys=rebuoy[r.id]});
  if(!L.races.some(function(r){return r.id==="matmere"}))
    L.races.push({id:"matmere",name:"Stepmere \u2192 Matmere (the Mat Crossing)",from:"stepmere",to:"matmere",
      buoys:[[104,62],[90,76],[80,86]],rival:"Captain Odessa Rusk",speed:11.2,par:48,prize:4400,
      known:function(){return flag("matmereVisited")},
      gate:"Twenty-first-verse water — stand on Matmere first, in the south water."});
  if(!L.races.some(function(r){return r.id==="longmatmere"}))
    L.races.push({id:"longmatmere",name:"Matmere \u2192 Gulvane (the Long Mat Run)",from:"matmere",to:"harbor",
      buoys:[[56,88],[50,72],[58,60]],rival:"Bex, first mate of the Knife",speed:11.3,par:42,prize:4300,
      known:function(){return flag("matmereVisited")},
      gate:"Twenty-first-verse water — stand on Matmere first, in the south water."});
}

/* ---------- the nineteenth rematch season ----------
   The whole roster is beaten eighteen times; now every rival on
   the board wants a nineteenth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH19_LADDER=[
  {id:"pell",name:"Old Pell",route:"porchmere",boost:.48,prize:1600,
   line:"Nineteenth season, allegedly retired. Latchmere to Porchmere, captain, and the porch-lamps are watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longporchmere",boost:.43,prize:1800,
   line:"Porchmere to Gulvane, Gullwing, the Long Porch Run. Buoys in order. No cutting the porch water."},
  {id:"odo",name:"Captain Odo Marr",route:"stepmere",boost:.38,prize:2000,
   line:"Porchmere to Stepmere, captain, and a coin left for safe returns. Buoys in order. The mat-knots are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longstepmere",boost:.33,prize:2150,
   line:"Stepmere to Gulvane, Gullwing, the Long Step Run. Buoys in order. Mind the mat margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"matmere",boost:.28,prize:2500,
   line:"Stepmere to Matmere, charter water, captain. Buoys in order. The court will hear about this either way, and Clover will have the mat left out."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longmatmere",boost:.22,prize:3100,
   line:"Captain's orders, Gullwing: nineteenth season, race you proper, no quarter, supper after. The long mat run, home from between Nextmere and Porchmere. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"matmere",boost:.16,prize:4000,
   line:"The nineteenth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Stepmere to Matmere, the Mat Crossing, on mat water, faster than Corin ran it. Manners impeccable — canvas otherwise."}];
function rematch19Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch19Won(id){return flag("rematch19Win_"+id)}
function rematch19Count(){
  return REMATCH19_LADDER.filter(function(r){return rematch19Won(r.id)}).length;
}
function rematch19Unlocked(i){
  return flag("rematch18LadderDone")&&(i===0||rematch19Won(REMATCH19_LADDER[i-1].id));
}
function restoreRematch17Speed(){
  REMATCH19_LADDER.forEach(function(rung){
    var r=rematch19Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch17(i){
  var rung=REMATCH19_LADDER[i],route=rematch19Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Nineteenth Rematch Season",text:"A race is already on the water, captain. The season keeps the mat left out — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch19Unlocked(i)){
    scene([{who:"The Nineteenth Rematch Season",text:flag("rematch18LadderDone")?
      "That rung is covered, captain: beat "+REMATCH19_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The eighteenth-season board is chalked but covered, captain: beat the whole rival roster in the eighteenth rematch season first — Pell to Odessa herself — and every rival on the board will want a nineteenth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Nineteenth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch19RaceActive",i+1);
  setNum("#rematch19RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch19RaceActive",0);
    restoreRematch17Speed();
    return false;
  }
  setTimeout(function(){
    toast("NINETEENTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH19_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch17Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Nineteenth Rematch Season",text:"A race is already on the water, captain. The season keeps the mat left out — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch18LadderDone")){
    scene([
      {who:"The Nineteenth Rematch Season",text:"The eighteenth-season board is chalked but covered, captain: beat the whole rival roster in the eighteenth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a nineteenth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all eighteen times first, Gullwing. Then we queue up to lose to you properly a nineteenth time, one rung at a time, and I insist on going last, on mat water. Manners.”"}]);
    return;
  }
  var lines=["The nineteenth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a nineteenth time, pays the Nineteenth Season Pennant. Odessa's final waits on Matmere — twenty-first-verse water.",
    "Rungs beaten: "+rematch19Count()+" / "+REMATCH19_LADDER.length];
  REMATCH19_LADDER.forEach(function(rung,i){
    var route=rematch19Route(rung);
    lines.push((rematch19Won(rung.id)?"⚓ ":rematch19Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch19Won(rung.id)?" · beaten":
      rematch19Unlocked(i)?" · uncovered":" · beat "+REMATCH19_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH19_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch19Won(rung.id)?" · beaten again for pride":"")+
        (rematch19Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch19Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH19_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch17(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps the mat left out.”"]}});
  scene([{who:"The Nineteenth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:62.5,r:2.6,label:"The Nineteenth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch17Ladder()}},
  {map:"world",x:119.5,y:41.5,r:2.6,label:"The Nineteenth Rematch Season board — Stepmere",verb:"READ",
   fn:function(){openRematch17Ladder()}},
  {map:"world",x:75.5,y:97.5,r:2.6,label:"The Nineteenth Rematch Season board — Matmere",verb:"READ",
   fn:function(){openRematch17Ladder()}},
  {map:"world",x:69.5,y:91.5,r:2.3,label:"The Shore-to-Shore Regatta board — Matmere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:76.5,y:96.5,r:2.3,label:"The Regatta Season ladder — Matmere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint30(59.5,62.5);clearPoint30(119.5,41.5);clearPoint30(75.5,97.5);
clearPoint30(69.5,91.5);clearPoint30(76.5,96.5);
L.rematch19Ladder=REMATCH19_LADDER;
L.openRematch17Ladder=openRematch17Ladder;
L.startRematch17=startRematch17;
L.rematch19Count=rematch19Count;
L.rematch19Unlocked=rematch19Unlocked;

/* coirfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO30=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere","cargoSomedaymere","cargoWelcomemere","cargoReturnmere","cargoHomemere","cargoWindowmere","cargoKettlemere","cargoTablemere","cargoLatchmere","cargoStepmere","cargoMatmere"];
var _buyEntry30=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO30.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO30.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry30(e);
};
/* matfin run russet off the Matmere dock */
var _onCatch30=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="matmere"&&caught!=="matfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.matfin=(P.inv.matfin||0)+1;
    caught="matfin";
    setTimeout(function(){
      toast("Caught: Matfin!","Always slipping in a breath late, russet as mat-light. Ruth pays ◆232 — or bake it with rushplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch30)_onCatch30(caught,zone);
};

/* ---------- the Still Water: the twenty-second verse ----------
   On the twenty-second listening, with the whole chord heard
   again, the twenty-first verse answered again, and the
   Unwiped silenced, the stillness asks for the answer in
   mat order — prism, gale, tide, above, light through wet
   reed before the weather, and the rest left on the mat. Listening,
   not killing; the mystery deepens and holds. */
var stillVerse22=null,stillVerse22Cooldown=0;
function stillVerse22Done(){return num("#stillVerse22Cycle")===ngCycle30()+1}
function stillVerse22Ready(){
  return ngCycle30()>=21&&L.chordWhole&&L.chordWhole()&&flag("stillVerse21Met")&&
    num("#stillVerse21Cycle")===ngCycle30()+1&&flag("matmereBoss")&&!stillVerse22Done();
}
var NOTE_ANSWER22=[
  {id:"prism",label:"Answer with the prism note first — light through wet reed, the guest seen before the greeting.",color:"#e8b878",freq:784},
  {id:"gale",label:"Answer with the gale note — the wind shaking the eaves, the mat still straight for the latecomer.",color:"#7ad8a8",freq:587},
  {id:"tide",label:"Answer with the tide note — G, low in the hall, the sea wiped from the doorstep.",color:"#3aa8d8",freq:392},
  {id:"above",label:"Answer with the above note last — first light over the mat for whoever comes in after.",color:"#ffd98a",freq:1046}];
function stillVerse22Mat(mat){
  var want=NOTE_ANSWER22[mat];
  var options=NOTE_ANSWER22.filter(function(n,i){return i!==mat}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(mat+31))%7)-((b.freq*(mat+31))%7)});
  return{who:"The Still Water",text:mat===0?
    "The water is listening in four notes, in mat order — and the rest it is not asking for. Answer the four the way the mat shore answers a chart: prism first, captain, light through wet reed before the weather, and leave the rest on the mat. The crew holds its breath in harmony, left on the mat.":
    "Note "+(mat+1)+" of four, in mat order. The stillness leans closer, the way a harbor leans toward a bell it has heard twenty-one times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(mat>=3){setTimeout(function(){stillVerse22Finale()},60);return null}
          setTimeout(function(){scene([stillVerse22Mat(mat+1)])},60);
          return["True, in mat order. The ring under the Gullwing brightens at the edges, like a chart learning what it left on the mat."];
        }
        setTimeout(function(){scene([stillVerse22Mat(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a mat-knot rung in the twenty-first listening's order. Maren, quietly: “Prism, gale, tide, above, captain. Mat order — light through wet reed first, and the rest left on the mat. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse21(){
  if(stillVerse22||!stillVerse22Ready())return false;
  stillVerse22={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the twenty-second verse is this listening's answer; the earlier
     verses will keep the mat left out for another listening */
  setNum("#leviathanCycle",ngCycle30()+1);
  setNum("#stillVerse22Visits",num("#stillVerse22Visits")+1);
  [392,587,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a twenty-second time — not calm, still, the way a room goes still when someone in it starts listening for the twenty-second time. The Gullwing's wake stops braiding, left on the mat. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left on the mat around them."},
    {who:"Maren Quill",text:"Captain. I charted this water twenty-one times and called the chart finished twenty-one times. The twenty-second listening disagrees, in russet ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave on the step, for whoever comes in out of the rain after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in mat order. Whatever it is, it listened to the whole chord twenty-one times and would like to hear it the way the mat shore hears a chart. On purpose. From us."}];
  if(flag("matmereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in mat order. Some audiences are not announced to. Some audiences are answered — twenty-one times, and left the keeping of the mat of their own."});
  lines.push(stillVerse22Mat(0));
  scene(lines);
  return true;
}
function stillVerse22Finale(){
  scene([
    {who:"The Still Water",text:"Prism. Gale. Tide. Above. The four rings under the Gullwing close into one, left on the mat, and the rest stay open, left on the mat, the way a russet mat stays straight after the guest has come in. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard twenty-one times."},
    {who:"The Listener",text:"...You hear it too, then. Twenty-one times. Not waking. Not sleeping. Listening back — and now, keeping the mat ready for whoever comes in wet-footed. Little sword-bearer. Little crew. When the chart runs out a twenty-second time, what will you leave hanging by the door for whoever comes in dripping after you, the mat left out and the step swept beside it? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the twenty-second time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse22Withdraw()},50);return null}},
      {label:"Leave it on the mat, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse22Complete("keptonmat")},50);return null}},
      {label:"“Our names, captain and crew, left on the mat.”",
       effect:function(){setTimeout(function(){stillVerse22Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse22Complete("silence")},50);return null}}]}]);
}
function stillVerse22Withdraw(){
  stillVerse22=null;stillVerse22Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, left on the mat. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the twenty-second time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the mat and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In mat order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse22Complete(how){
  var first=!flag("stillVerse22Met");
  setFlag("stillVerse22Met");
  setNum("#stillVerse22Cycle",ngCycle30()+1);
  setNum("#stillVerse22Answer",how==="keptonmat"?1:how==="names"?2:3);
  stillVerse22={t:0,phase:"afterglow"};
  var gold=first?4750:2375;
  gainGold(gold,ship.x,ship.y);gainXp(first?800:400,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff30(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff30("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.twentysecondVerse=true;
    rewardLine=" The Twenty-second Verse is yours — MENU → GEAR.";
  }
  if(how==="keptonmat")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,1046,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#b06a2e",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptonmat:[{who:"The Still Water",text:"Four notes go into the keeping of the mat in Maren's careful hand, and the rest stays lit, together, left on the mat — and under the hull, vast and unhurried, something harmonizes around the gap, the way a russet porch swing harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirty shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the mat in Maren's careful hand — captain and crew, berth by berth, left on the mat — and under the hull, vast and unhurried, something harmonizes, left on the mat, the way a twenty-second keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirty shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, left on the mat, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, thirty shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — twenty-two times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the mat keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in mat order, and it asked us a question back, and nobody can prove a word of it. Clover's door. Odette's door. Miriam's table. Bess's kettle. Sera's table. Mira Solace's table. Odile's table. Alba's table. Berta's table. Mabel's table. Hazel's table. Briar's table. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Twenty-one times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE TWENTY-FIRST VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse22Ready=stillVerse22Ready;
L.startStillVerse21=startStillVerse21;
L.stillVerse22State=function(){return stillVerse22};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc30=0;
var _updatePlayer30=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the thirtieth shore's road, like
     every other shore's: mat-knots sleep again, the
     Unwiped sleeps again. The keeping of the mat itself —
     stillVerse21Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#matmereCycleSeen")!==ngCycle30()){
    setNum("#matmereCycleSeen",ngCycle30());
    ["matmereVisited","enteredMat","echoesMatDone","matmereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoMatLo",0);setNum("#echoMatMid",0);setNum("#echoMatHi",0);
  }
  if(stillVerse22Cooldown>0)stillVerse22Cooldown-=dt;
  if(stillVerse22&&stillVerse22.phase==="afterglow"){
    stillVerse22.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#b06a2e",3,1.2,1.1,.1,-.6);
    if(stillVerse22.t>26)stillVerse22=null;
  }
  /* the twenty-second verse takes this listening's Still Water once
     the twenty-first verse has been answered again */
  if(stillVerse22Ready()&&stillVerse22Cooldown<=0&&!stillVerse22&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse21();
  }
  _updatePlayer30(dt);
  if(!P.started)return;
  tickAcc30+=dt;
  if(tickAcc30>=.5){
    tickAcc30=0;
    /* a nineteenth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch17=Math.round(num("#rematch19RaceActive"));
    if(activeRematch17>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH19_LADDER[activeRematch17-1];
      setNum("#rematch19RaceActive",0);
      restoreRematch17Speed();
      if(rung&&num("#raceWins")>num("#rematch19RaceWins0")){
        var firstWin=!rematch19Won(rung.id);
        if(firstWin){
          setFlag("rematch19Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(66,P.x,P.y);
          aff30("Wren Halloway",1);
          if(rung.id==="odessa")aff30("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Nineteenth Rematch Season",text:"Rung "+activeRematch17+" of "+REMATCH19_LADDER.length+" chalks itself in russet and sandstone: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch19Count()+" / "+REMATCH19_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("NINETEENTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch17+" / "+REMATCH19_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("NINETEENTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best, mat left out.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("NINETEENTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now, mat left out. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a nineteenth time in order */
    if(rematch19Count()>=REMATCH19_LADDER.length&&!flag("rematch19LadderDone")&&!uiOpen){
      setFlag("rematch19LadderDone");
      P.ownedGear.nineteenthSeasonPennant=true;
      aff30("Odessa Rusk",3);aff30("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Nineteenth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a nineteenth time in order on newer water. The Nineteenth Season Pennant flies, russet and sandstone, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the nineteenth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, left on the mat.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE NINETEENTH SEASON","The Nineteenth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter twenty-one, complete: six afternoons */
    if(leave21Count()>=6&&!flag("leave21Done")&&!uiOpen){
      setFlag("leave21Done");
      P.ownedGear.twentyfirstAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter twenty-one",text:"A wovenlight terrace, a steplight terrace, a porchlight terrace, a steplight terrace, a steplight terrace, and a mat green — six afternoons, twenty-one chapters each, every choice landed kindly on the mat shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twenty-first Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left on the mat."}],
        function(){updateObjective();
          toast("THE TWENTY-FIRST AFTERNOON","All six chapter-twenty-one shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal twentieth chapters, complete: five matters, witnessed */
    if(personal20Count()>=5&&!flag("personal20Done")&&!uiOpen){
      setFlag("personal20Done");
      P.ownedGear.twentiethChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, twentieth chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, twenty chapters each, every choice landed kindly on the mat shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twentieth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left on the mat."}],
        function(){updateObjective();
          toast("THE TWENTIETH CHAPTER","All five twentieth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse21Met")&&!flag("matmereVisited")&&
         !flag("matmereAnnounced")&&P.mode==="sail"){
        setFlag("matmereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the south water between Nextmere and Porchmere, above Saltmere, the mat current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Matmere, the Shore of the Mat Left Out. Thirtieth shore. Wovenlight terraces, rushplum rows, and a deep of twenty-two mat-knots."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave on the mat, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels with the mat left out. And captain: chapter twenty-one of shore leave and our twentieth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse22Ready()&&num("#stillVerse22AnnouncedCycle")!==ngCycle30()+1&&
               P.mode==="sail"){
        setNum("#stillVerse22AnnouncedCycle",ngCycle30()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a twenty-second time — warm, if a stillness can be warm. The whole chord is whole a twenty-second time, the twenty-first verse answered again, and something under that stillness is listening for the twenty-second verse, in mat order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer left on the mat. Together, as always. Quietly. In mat order."}],
          function(){updateObjective()});
      }else if(flag("rematch18LadderDone")&&!flag("rematch19Announced")&&
               P.mode==="sail"){
        setFlag("rematch19Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten eighteen times, and every rival on the board wants a nineteenth season! The nineteenth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Stepmere, and Matmere, Gullwing. I go last, obviously, on mat water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
