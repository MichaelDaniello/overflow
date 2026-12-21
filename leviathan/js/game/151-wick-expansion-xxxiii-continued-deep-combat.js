/* Leviathan game script 151 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXXIII, continued — Deep combat, crew shore
   leave chapter twenty-four, crew personal quests twenty-third chapters,
   the twenty-second rematch season against the whole rival
   roster, and the twenty-fifth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff33(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed33(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle33(){return L.ngCycle?L.ngCycle():0}
function odessaSettled33(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint33(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined33(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled33();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled33();
}

/* ---------- combat: kinds, the Unrested, Twenty-fifth Keeping -- */
var KIND33=L.kind33;
function addKind33(kind,map,x,y,scale){
  var base=(kind==="chairwraith"||kind==="unrested")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="chairwraith"?405:425)*(scale||1));
  return e;
}
var bossWarnAt33=0;
var _damageEnemy33=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unrested"&&!flag("echoesChairDone")){
    if(performance.now()-bossWarnAt33>4000){
      bossWarnAt33=performance.now();
      toast("It does not stir",
        "The Unrested sleeps until the twenty-five chairs stand lit together — seven chairs back and nine chairs on down, nearest chairs untouched.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy33(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unrested"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNRESTED OPENS THE TWENTY-FIFTH KEEPING":"THE UNRESTED CRACKS LIKE HONEY",
          frac>0.5?"Chair wraiths answer the twenty-fifth keeping!":"One more breath, captain — finish the twenty-fifth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#a8742c",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind33("chairwraith","chairdeep",14,10,1.3);
          addKind33("chairwraith","chairdeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy33=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND33[e.kind]){
    var k=KIND33[e.kind];
    e.dead=e.kind==="unrested"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#a8742c":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"restplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unrested"&&!flag("chairmereBoss")){
      setFlag("chairmereBoss");
      aff33("Wren Halloway",3);aff33("Maren Quill",3);aff33("Tova Renn",2);aff33("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff33("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unrested",text:"...THE CHAIR... IS... WARM... IN THE DRYING SHORE... THE TWENTY-FOURTH KEEPING... IS... WHOLE..."},
        {who:"The Chairward Deep",text:"The great honey of its body cracks along a seam of oakwood, and the inside of the keeping of the chair lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, honey light, and one new shore left pulled up by the fire in honey ink, in sight of Drymere's ember."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next, in what was left with the door unlatched, in what was left with the porch light on, in what was left on the step, in what was left on the mat, in what was left hanging by the door, in what was left drying by the fire — and in what was left pulled up by the fire. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Thirty-three shores, six berths, one chord, heard twenty-four times. There is one verse left, little sword-bearer: the Still Water is listening for it, in chair order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Chair Orb, captain, and the Twenty-fifth Keeping Blade — then Marta's door, Petra's door, Maud's door, Miriam's table, Bess's kettle, Mira Solace's table, Odile's table, Alba's table, Berta's table, Mabel's table, Hazel's table, Briar's table, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the thirtieth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, LEFT DRYING","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the step, keeping of the mat, keeping of the hook, keeping of the drying — and the keeping of the chair around them, announced in honey ink.",7600)})},600);
    }
    return;
  }
  _killEnemy33(e);
};
var _castSpell33=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="chair"){_castSpell33();return}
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
      damageEnemy(e,Math.round(rand(114,128))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#a8742c",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(50);restoreMp(24);
  if(L.addCharge)L.addCharge(12);
  toast("THE TWENTY-FIFTH KEEPING","Everything left pulled up by the fire shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unrested sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova33={phase:"idle",t:3,x:0,y:0};
var _updateEnemies33=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unrested"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesChairDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unrested"&&e.hp>0&&!flag("echoesChairDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies33(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova33.phase="idle";nova33.t=3;return}
  nova33.t-=dt;
  if(nova33.phase==="idle"&&nova33.t<=0){
    nova33.phase="warn";nova33.t=1.15;
    nova33.x=P.x;nova33.y=P.y;
    dmgNumber(nova33.x,nova33.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova33.phase==="warn"&&nova33.t<=0){
    nova33.phase="idle";nova33.t=rand(3.4,4.8);
    spawnBurst(nova33.x,nova33.y-.4,"#a8742c",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova33.x,nova33.y)<1.9){
      hurtPlayer(rand(74,88),nova33.x,nova33.y);
      toast("The twenty-fifth keeping lands!","It has your address, captain — and the chair is still warm. Keep moving.");
    }else dmgNumber(nova33.x,nova33.y-1.8,"missed","xp");
  }
};
L.nova32State=function(){return nova33};
var _openChest33=openChest;
openChest=function(c){
  if((c.loot.orb==="chair"||c.loot.gear==="twentyfifthKeepingBlade")&&!flag("echoesChairDone")){
    SFX.deny();
    showDialogue("The chair reliquary",["No lock, no keyhole — twenty-five chair-shaped hollows in the lid, honey and oakwood. The chairs are waiting to be lit together, seven chairs back and nine chairs on at a time."]);
    return;
  }
  _openChest33(c);
};

/* Odessa answers the Unrested too */
var ally33=null,ally32CooldownUntil=0,ally32Summoned=false;
function bossNear33(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unrested"||e.map!==P.map||e.hp<=0||!flag("echoesChairDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa33=L.summonOdessa;
function summonOdessa33(){
  var boss=bossNear33();
  if(!boss||!flag("rivalAlly"))return _summonOdessa33();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally33){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally32Summoned||performance.now()<ally32CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally32Summoned=true;
  ally32CooldownUntil=performance.now()+90000;
  var odessa=npcNamed33("Odessa Rusk");
  ally33={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a28",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally33.x,ally33.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,124+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(14);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unrested. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa33;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear33()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa33();
  }
},true);
var _ensureHUD33=ensureHUD;
ensureHUD=function(){
  _ensureHUD33();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden32Dry){
    b.dataset.warden32Dry="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear33()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa33();
      }
    },true);
  }
};
L.ally32State=function(){return ally33};
L.bossNear33=bossNear33;

/* the full crew, left pulled up by the fire: the Twenty-fifth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="twentyfifthkeeping"}))
  L.combos.push({id:"twentyfifthkeeping",name:"The Twenty-fifth Keeping",crew:"the full crew",cost:90,color:"#a8742c",
    desc:"Six berths, one keeping of the chair shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("chairmereBoss")&&odessaSettled33()},
    hint:"Silence the Unrested below Chairmere, with Odessa settled one way or the other."});
function twentyfifthKeepingSelected33(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="twentyfifthkeeping"&&sel.unlocked());
}
function triggerTwentyfifthKeeping33(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="twentyfifthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the twenty-fifth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(112,124))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(34);
  toast("THE TWENTY-FIFTH KEEPING","Six berths, one keeping of the chair: “The chair left pulled up — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo33=L.triggerCombo;
L.triggerCombo=function(){
  if(twentyfifthKeepingSelected33())return triggerTwentyfifthKeeping33();
  return _triggerCombo33();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&twentyfifthKeepingSelected33()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentyfifthKeeping33();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&twentyfifthKeepingSelected33()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentyfifthKeeping33();
  }
},true);

/* ---------- crew shore leave, chapter twenty-four ----------
   The crew, ashore a twenty-fourth time, further along still: each
   scene asks for chapter twenty-three first, and pays regard for
   having come back twenty-three times. */
var SHORE_LEAVE24=[
  {id:"wren_chairmere",x:197.5,y:63.5,crew:"Wren Halloway",needs:"leave23_wren_drymere",
   needsWhere:"Wren on the Drymere emberlight terrace",
   label:"Shore leave XXIV: Wren, honeylight terrace",
   lines:function(){return[
     {who:"Honeylight terrace, Chairmere",text:"Wren is haggling with Rosa over restplums with the seriousness of a treaty negotiation. Rosa is losing on purpose. Some things travel every shore, and chapter twenty-four is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter twenty-four rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — thirty-three shores, and this one is in sight of Drymere's ember. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆70)",
        effect:function(){
          if(P.gold<70)return["Your purse disagrees. Rosa presses two restplums on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Restplums, somehow)"];
          P.gold-=70;if(P.inv.restplum!=null)P.inv.restplum+=3;aff33("Wren Halloway",2);updateHUD();
          return["Rosa wraps the basket like a christening. Wren eats a restplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter twenty-four.” (+3 Restplums)"]}},
       {label:"“Race you to the chairs. Loser carries the plums.”",
        effect:function(){aff33("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The chair shore applauds nobody in particular."]}},
       {label:"Sit by the honeylight terrace and watch the light keep the chair left pulled up a while.",
        effect:function(){aff33("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, cushionfoam, a pool holding dusk at noon, and Chairmere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Thirty-three shores. So are we.”"]}}]}]}},
  {id:"maren_drymere",x:170.5,y:61.5,crew:"Maren Quill",needs:"leave23_maren_hookmere",
   needsWhere:"Maren on the Hookmere hooklight terrace",
   label:"Shore leave XXIV: Maren, Drymere terrace",
   lines:function(){return[
     {who:"Emberlight terrace, Drymere",text:"Maren is copying the ember rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, twenty-three chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the east water beyond Drymere, past the third chart's edge that nobody charted at all, because it was left pulled up by the fire. Progress, captain. What does the deep sound like to you, here, in the ember?",choice:[
       {label:"“Like a question, finally answered back. Twenty-four times.”",
        effect:function(){aff33("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in chair order. That's the whole arrangement, left pulled up by the fire.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff33("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, twenty-two mat-knots, twenty-three door-hooks, twenty-four drying-racks, twenty-five chairs. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff33("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The brineglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_hookmere",x:154.5,y:65.5,crew:"Tova Renn",needs:"leave23_tova_matmere",
   needsWhere:"Tova on the Matmere south terrace",
   label:"Shore leave XXIV: Tova, Hookmere south terrace",
   lines:function(){return[
     {who:"Hooklight terrace, Hookmere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a twenty-fourth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter twenty-four?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff33("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Bess says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the kettle on.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff33("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, the amberglass keeps set, the mossgreen keeps swept, the russet keeps left out, the ember keeps hanging, and now the honey keeps drying.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff33("Tova Renn",1);healPlayer(28);
          return["Steamlight turns. Kettle sings. Some shore leave is just being warm, together, in the steam."]}}]}]}},
  {id:"briony_drymere",x:176.5,y:63.5,crew:"Ser Briony Hart",needs:"leave23_briony_hookmere",
   needsWhere:"Briony on the Hookmere green",
   label:"Shore leave XXIV: Briony, Drymere green",
   lines:function(){return[
     {who:"Emberlight terrace, Drymere",text:"Briony stands below the drying-racks with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter twenty-four."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the amberglass kept it set, the ember kept it hanging, and the honey keeps it drying. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff33("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the hook rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept warm. Kept set. Kept hanging. Kept drying.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff33("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, mossgreen, russet, ember, honey, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff33("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The hook rows pretend not to witness it, and fail, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_drymere",x:173.5,y:61.5,crew:"Odessa Rusk",needs:"leave23_odessa_hookmere",
   needsWhere:"Odessa on the Hookmere terrace",
   label:"Shore leave XXIV: Odessa, Drymere terrace",
   lines:function(){return[
     {who:"Emberlight terrace, Drymere",text:"Odessa Rusk is leaving a chart with the rack left warm with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, twenty-three chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter twenty-four: no tolls, no duels, no charting anything that hums — except this shore, which the deep left with the rack left warm for us, and the one in the east water beyond Drymere, past the third chart's edge, which it left pulled up by the fire. Petra's kitchen is arguing with the emberlight terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Miriam's rules.”",
        effect:function(){aff33("Odessa Rusk",2);healPlayer(30);
          return["Dryfin, hearthplum, two crews arguing about whose captain eats first until Petra settles it with a spoon and leaves the count with the rack left warm. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept set.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff33("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tess taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the ember.",
        effect:function(){aff33("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the ember of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_chairmere",x:193.5,y:63.5,crew:"the full crew",needs:"leave23_crew_drymere",
   needsWhere:"the full crew on the Drymere hook green",
   label:"Shore leave XXIV: the full crew, honeylight green",
   lines:function(){return[
     {who:"Chair green, Chairmere",text:"Six mugs from Marta, beeswaxglass pools holding dusk at noon, restplums on the terrace wall, and the Chairward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the chair, with Drymere's ember on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, with the door unlatched, with the step swept, with the mat left out, with the rack left warm, and left pulled up by the fire. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff33("Wren Halloway",2);aff33("Maren Quill",1);aff33("Tova Renn",1);aff33("Ser Briony Hart",1);aff33("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Chair warm,” Odessa adds, and raises her mug to the chair shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, thirty-three shores' worth of nerve.”",
        effect:function(){aff33("Tova Renn",2);aff33("Ser Briony Hart",1);aff33("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, mossgreen, russet, ember, honey, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the chair part of the chart.",
        effect:function(){aff33("Maren Quill",2);aff33("Wren Halloway",1);aff33("Odessa Rusk",1);
          return["“To the keeping of the chair,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Kit definitely taught them that."]}}]}]}}
];
SHORE_LEAVE24.forEach(function(sl){
  clearPoint33(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined33(sl.crew)){
        showDialogue("Shore leave, chapter twenty-four",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter twenty-four",[
          "Chapter twenty-four asks for chapter twenty-three first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave24_"+sl.id)){
        showDialogue("Shore leave, chapter twenty-four",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave24_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave24=SHORE_LEAVE24;
function leave24Count(){
  return SHORE_LEAVE24.filter(function(sl){return flag("leave24_"+sl.id)}).length;
}
L.leave24Count=leave24Count;

/* ---------- crew personal quests, twenty-third chapters ----------
   Each asks for the twenty-second chapter first, begins where that
   choice landed on Drymere, and resolves on Chairmere, the
   thirty-third shore. Stage rides the same q.talk counter:
   42 = twenty-second chapter done, 43 = twenty-third begun, 44 =
   twenty-third done. Odessa's twenty-third chapter asks for her
   Drymere shore leave and rides its own counter (36/37/38),
   so her twenty-second chapter is never un-written. */
function personal23Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff33(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff33(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff33(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff33(crew,3);P.ownedGear[gearId]=true;gainXp(96,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff33(crew,3);P.ownedGear[gearId]=true;gainXp(96,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff33(crew,3);P.ownedGear[gearId]=true;gainXp(96,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL23=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Chair Welcome",gear:"wrenChair",
   start:{x:167.5,y:63.5,label:"Personal XXIII: Wren, Drymere dock"},
   resolve:{x:185.5,y:63.5,label:"Personal XXIII: Wren, Chairmere dock"}},
   personal23Lines("Wren Halloway","Drymere dock, the Shore of What Was Left Hanging","Chairmere dock, the Shore of the Chair Left Pulled Up",
    ["Wren is turning an honey bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, a later, and a door unlatched. The handwriting is hers, left pulled up by the fire. The token is lit, on purpose, which is new again.",
     "I left the hook ready, captain. Now there's a shore in the east water beyond Drymere, past the third chart's edge that exists because the deep asked what we would leave pulled up by the fire, and Marta keeps the chair left pulled up for sailors coming home late. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes late after. Will you take me to Chairmere?",
     "“Chairmere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Chairmere dock, captain, by the chair stones. Ask me there — and mean it.”",
     "“What door does a scout leave?”",
     "“A swept one, finally.” She grins, wobbly at the edges. “Chairmere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the honey a while first.",
     "Gulls, honey light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Chairmere, then. When you're ready. I almost am.”"],
    ["Honeylight terraces, beeswaxglass pools, and Wren reading an honey bell-token aloud to the south water. The cushion rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Chairmere watching.",
     "...Huh. Left properly, I think. Captain — what does it say, for the record? I wrote it three ways and Marta refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Chair Welcome — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Chairmere, for whoever sails home late.”",
     "She sets it by Marta's door, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenChair","Wren's Chair Welcome")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Chair Atlas",gear:"marenChairAtlas",
   start:{x:171.5,y:61.5,label:"Personal XXIII: Maren, Drymere terrace"},
   resolve:{x:189.5,y:61.5,label:"Personal XXIII: Maren, Chairmere terrace"}},
   personal23Lines("Maren Quill","Emberlight terrace, Drymere","Honeylight terrace, Chairmere",
    ["Maren is copying the finished keeping of the unlatched door into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next, keeping-after-next and keeping of the drying in a careful hand. After it, one more page — left pulled up by the fire in honey ink that is not hers, with a shore in the east water beyond Drymere, past the third chart's edge.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, the keeping-after-next for one after that, and the unlatched door for one after that. Now the deep has left my atlas left pulled up by the fire. Emrys Hallis keeps the chairwright's bothy on Chairmere. I want the atlas finished properly — lanternwright to chairwright. Will you take me?",
     "“Chairmere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Honeylight terrace, captain. Lantern lit, chart open, keeping of the chair coming. That's the whole arrangement.”",
     "“Ready to be left pulled up by the fire by the deep?”",
     "“The rule was a keeper stays.” She looks at the honey ink, then at you. “Then a captain asked, twelve times. Chairmere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The honey ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the chair, and the last margin.”"],
    ["Emrys Hallis's chair-cloth covers the terrace stones, honey ink and white saltglass in a careful hand. Maren opens the atlas to the chair page and waits, pen ready, lantern lit against a keeping of the chair that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one chair line. What do I write under Chairmere?",
     "“Here be listening — left pulled up by the fire, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, left pulled up by the fire.' Emrys pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be dry, if you sail it right.”",
     "“Dry.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the chair from inside it, in sight of Drymere's ember. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the chair is the later crew's,” Maren says, smiling."],
    "marenChairAtlas","Maren's Chair Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Chair Spring",gear:"tovaChairSpring",
   start:{x:172.5,y:65.5,label:"Personal XXIII: Tova, Drymere south terrace"},
   resolve:{x:190.5,y:65.5,label:"Personal XXIII: Tova, Chairmere south terrace"}},
   personal23Lines("Tova Renn","South terrace, Drymere","South terrace, Chairmere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in honey light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the chair.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, my after at Aftermere, my place set at Tablemere, my door unlatched at Latchmere, and my mat left out at Hookmere, and my rack left warm at Drymere, captain. Now I want the chair shore: beeswaxglass pool, cushion rows, no ice anywhere in the story. Chairmere. Will you take me?",
     "“Chairmere's beeswaxglass pool. Warmest keeping of the chair we know.”",
     "“Chair shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the chair does it with me.” She grins into the steam. “Chairmere, captain. Defrosting in the east water beyond Drymere, past the third chart's edge this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, honey light, twelve notes breathing in. “Chairmere next, captain. The beeswaxglass pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, restplums on the wall, cushion rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the chair, entirely.",
     "Ask me properly, captain. Warm water, chair shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore, step shore, mat shore, hook shore, dry shore, chair shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the chair.”",
     "“Staying by choice is different.” She raises a mug Marta left on the stones. “Marta says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the chair left pulled up to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, honey light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the chair."],
    "tovaChairSpring","Tova's Chair Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Chair Standard",gear:"brionyChairStandard",
   start:{x:173.5,y:64.5,label:"Personal XXIII: Briony, Drymere green"},
   resolve:{x:191.5,y:64.5,label:"Personal XXIII: Briony, Chairmere green"}},
   personal23Lines("Ser Briony Hart","Hook green, Drymere","Chair green, Chairmere",
    ["Briony is reading the honey terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and an honey ribbon is tied where the herald's hook should be.",
     "I announced us here, captain, to the twenty-fourth note itself. Now there is a thirty-third shore keeping the keeping of the chair in chairs, in the east water beyond Drymere, past the third chart's edge, and a herald should announce her crew there too — properly, within sight of Drymere's ember. Will you take me?",
     "“Chairmere's honey green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Chair green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, left pulled up by the fire.” No deliberation at all. “Six berths, thirty-three shores, one chord. Chair green, captain. Let the keeping of the chair hear it.”",
     "Watch the honey a while first.",
     "Honey, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Chairmere, and an announcement in the east water beyond Drymere, past the third chart's edge.”"],
    ["Honeylight terraces, white saltglass, and the cushion rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the chair itself. Who are we, for the record — left pulled up by the fire?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, thirty-three shores, one chord — together, as always!” She ties the honey ribbon to your satchel.",
     "“Listeners. Above, below, and left pulled up by the fire, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Chairmere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, in the keeping of the unlatched door, in the keeping of the step, in the keeping of the mat, in the keeping of the drying, and in the keeping of the chair, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, left pulled up by the fire!” The banners at home will hear about this. So will the keeping of the chair."],
    "brionyChairStandard","Briony's Chair Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Chair Berth",gear:"odessaChairBerth",
   start:{x:166.5,y:61.5,label:"Personal XXIII: Odessa, Drymere dock"},
   resolve:{x:184.5,y:61.5,label:"Personal XXIII: Odessa, Chairmere dock"}},
   personal23Lines("Captain Odessa Rusk","Drymere dock, the Shore of What Was Left Hanging","Chairmere dock, the Shore of the Chair Left Pulled Up",
    ["Odessa Rusk is leaving a chart with the rack left warm with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and left pulled up by the fire.",
     "A personal matter, Gullwing, which I do not have, officially, twenty-third chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a chair shore in the east water beyond Drymere, past the third chart's edge with a chairwright's bothy, and Emrys Hallis will witness a chair berth properly. Will you take me to Chairmere and watch me claim it?",
     "“Chairmere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Chairmere dock, captain, by the chair stones. Ask me there — and mean it. Manners impeccable, keeping of the chair otherwise.”",
     "“What does a captain claim, twenty-third chapter?”",
     "“Her own keeping of the chair, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Chairmere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the honey. “Chairmere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Honeylight terraces, beeswaxglass pools, and Captain Odessa Rusk claiming her own chair berth under her own nameplate, witnessed by Emrys Hallis, two crews, and every gull in the east water beyond Drymere, past the third chart's edge. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Emrys refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Chair Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and left pulled up by the fire.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the chair. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the chair itself. “Captain, crew, rival, ally — left pulled up by the fire, and mine.” The gulls applaud. Kit definitely taught them that."],
    "odessaChairBerth","Odessa's Chair Berth"))
];
function personal23Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal23SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal23Need(q){return q.id==="odessa"?38:44}
function personal23Begun(q){return q.id==="odessa"?39:45}
function personal23DoneStage(q){return q.id==="odessa"?40:46}
PERSONAL23.forEach(function(q){
  clearPoint33(q.start.x,q.start.y);
  clearPoint33(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal23Stage(q);
      if(!crewJoined33(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a twenty-third chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a twenty-third chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave24_odessa_drymere")){
        showDialogue(q.title,["A twenty-third chapter waits here, captain — but Odessa's Drymere shore leave comes first. Take the afternoon with her on the emberlight terrace, chapter twenty-four of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal23Need(q)){
        showDialogue(q.title,["A twenty-third chapter waits here, captain — but the twenty-second comes first. See "+q.crew.split(" ")[0]+"'s twenty-second personal matter through on Drymere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal23DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the chair. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal23Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Chairmere — "+q.resolve.label.replace("Personal XXIII: ","")+". The memory builds, like a chart, left pulled up by the fire."]);
        return;
      }
      personal23SetStage(q,personal23Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal23Stage(q);
      if(!crewJoined33(q.crew)||st<personal23Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the twenty-third chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XXIII: ","")+"."]);
        return;
      }
      if(st>=personal23DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the chair. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal23SetStage(q,personal23DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests23=PERSONAL23;
L.personal23Stage=function(id){
  var q=PERSONAL23.filter(function(x){return x.id===id})[0];
  return q?personal23Stage(q):0;
};
function personal23Count(){
  return PERSONAL23.filter(function(q){
    return personal23Stage(q)>=personal23DoneStage(q)}).length;
}
L.personal23Count=personal23Count;

/* ---------- two new routes ----------
   Chairmere stands past the third chart's edge, east of
   Drymere, in water the chair current keeps until the
   twenty-fourth verse. */
if(L.races){
  var rebuoy={vesperine:[[120,48],[136,50],[146,54]]};
  L.races.forEach(function(r){if(rebuoy[r.id])r.buoys=rebuoy[r.id]});
  if(!L.races.some(function(r){return r.id==="chairmere"}))
    L.races.push({id:"chairmere",name:"Drymere \u2192 Chairmere (the Chair Crossing)",from:"drymere",to:"chairmere",
      buoys:[[184,50],[190,52]],rival:"Captain Odessa Rusk",speed:11.8,par:36,prize:6100,
      known:function(){return flag("chairmereVisited")},
      gate:"Twenty-fourth-verse water — stand on Chairmere first, in the east water."});
  if(!L.races.some(function(r){return r.id==="longchairmere"}))
    L.races.push({id:"longchairmere",name:"Chairmere \u2192 Gulvane (the Long Chair Run)",from:"chairmere",to:"harbor",
      buoys:[[176,48],[138,50],[92,58]],rival:"Bex, first mate of the Knife",speed:11.9,par:104,prize:6000,
      known:function(){return flag("chairmereVisited")},
      gate:"Twenty-fourth-verse water — stand on Chairmere first, in the east water."});
}

/* ---------- the twenty-second rematch season ----------
   The whole roster is beaten twenty-one times; now every rival on
   the board wants a twenty-second season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH22_LADDER=[
  {id:"pell",name:"Old Pell",route:"hookmere",boost:.52,prize:1950,
   line:"Twenty-second season, allegedly retired. Matmere to Hookmere, captain, and the door-hooks are watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longhookmere",boost:.47,prize:2150,
   line:"Hookmere to Gulvane, Gullwing, the Long Hook Run. Buoys in order. No cutting the hook water."},
  {id:"odo",name:"Captain Odo Marr",route:"drymere",boost:.42,prize:2400,
   line:"Hookmere to Drymere, captain, and a coin left for safe returns. Buoys in order. The drying-racks are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longdrymere",boost:.37,prize:2600,
   line:"Drymere to Gulvane, Gullwing, the Long Dry Run. Buoys in order. Mind the dry margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"chairmere",boost:.32,prize:2950,
   line:"Drymere to Chairmere, charter water, captain. Buoys in order. The court will hear about this either way, and Marta will have the chair left pulled up."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longchairmere",boost:.26,prize:3600,
   line:"Captain's orders, Gullwing: twenty-second season, race you proper, no quarter, supper after. The long chair run, home from beyond Drymere. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"chairmere",boost:.20,prize:4600,
   line:"The twenty-second season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Drymere to Chairmere, the Chair Crossing, on chair water, faster than Corin ran it. Manners impeccable — canvas otherwise."}];
function rematch22Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch22Won(id){return flag("rematch22Win_"+id)}
function rematch22Count(){
  return REMATCH22_LADDER.filter(function(r){return rematch22Won(r.id)}).length;
}
function rematch22Unlocked(i){
  return flag("rematch21LadderDone")&&(i===0||rematch22Won(REMATCH22_LADDER[i-1].id));
}
function restoreRematch21Speed(){
  REMATCH22_LADDER.forEach(function(rung){
    var r=rematch22Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch21(i){
  var rung=REMATCH22_LADDER[i],route=rematch22Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Twenty-second Rematch Season",text:"A race is already on the water, captain. The season keeps the chair left pulled up — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch22Unlocked(i)){
    scene([{who:"The Twenty-second Rematch Season",text:flag("rematch21LadderDone")?
      "That rung is covered, captain: beat "+REMATCH22_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The twentieth-season board is chalked but covered, captain: beat the whole rival roster in the twentieth rematch season first — Pell to Odessa herself — and every rival on the board will want a twenty-second season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Twenty-second Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch22RaceActive",i+1);
  setNum("#rematch22RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch22RaceActive",0);
    restoreRematch21Speed();
    return false;
  }
  setTimeout(function(){
    toast("TWENTY-SECOND SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH22_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch21Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Twenty-second Rematch Season",text:"A race is already on the water, captain. The season keeps the chair left pulled up — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch21LadderDone")){
    scene([
      {who:"The Twenty-second Rematch Season",text:"The twentieth-season board is chalked but covered, captain: beat the whole rival roster in the twentieth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a twenty-second season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all twenty-one times first, Gullwing. Then we queue up to lose to you properly a twenty-second time, one rung at a time, and I insist on going last, on chair water. Manners.”"}]);
    return;
  }
  var lines=["The twenty-second rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a twenty-second time, pays the Twenty-second Season Pennant. Odessa's final waits on Chairmere — twenty-fourth-verse water.",
    "Rungs beaten: "+rematch22Count()+" / "+REMATCH22_LADDER.length];
  REMATCH22_LADDER.forEach(function(rung,i){
    var route=rematch22Route(rung);
    lines.push((rematch22Won(rung.id)?"⚓ ":rematch22Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch22Won(rung.id)?" · beaten":
      rematch22Unlocked(i)?" · uncovered":" · beat "+REMATCH22_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH22_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch22Won(rung.id)?" · beaten again for pride":"")+
        (rematch22Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch22Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH22_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch21(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps the chair left pulled up.”"]}});
  scene([{who:"The Twenty-second Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:62.5,r:2.6,label:"The Twenty-second Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch21Ladder()}},
  {map:"world",x:176.5,y:65.5,r:2.6,label:"The Twenty-second Rematch Season board — Drymere",verb:"READ",
   fn:function(){openRematch21Ladder()}},
  {map:"world",x:196.5,y:65.5,r:2.6,label:"The Twenty-second Rematch Season board — Chairmere",verb:"READ",
   fn:function(){openRematch21Ladder()}},
  {map:"world",x:190.5,y:59.5,r:2.3,label:"The Shore-to-Shore Regatta board — Chairmere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:197.5,y:64.5,r:2.3,label:"The Regatta Season ladder — Chairmere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint33(59.5,62.5);clearPoint33(176.5,65.5);clearPoint33(196.5,65.5);
clearPoint33(190.5,59.5);clearPoint33(197.5,64.5);
L.rematch22Ladder=REMATCH22_LADDER;
L.openRematch21Ladder=openRematch21Ladder;
L.startRematch21=startRematch21;
L.rematch22Count=rematch22Count;
L.rematch22Unlocked=rematch22Unlocked;

/* cushionfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO33=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere","cargoSomedaymere","cargoWelcomemere","cargoReturnmere","cargoHomemere","cargoWindowmere","cargoKettlemere","cargoTablemere","cargoLatchmere","cargoStepmere","cargoMatmere","cargoHookmere","cargoDrymere","cargoChairmere"];
var _buyEntry33=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO33.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO33.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry33(e);
};
/* perchfin run honey off the Chairmere dock */
var _onCatch33=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="chairmere"&&caught!=="perchfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.perchfin=(P.inv.perchfin||0)+1;
    caught="perchfin";
    setTimeout(function(){
      toast("Caught: Perchfin!","Always slipping in a breath late, honey as honey-light. Rosa pays ◆288 — or bake it with restplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch33)_onCatch33(caught,zone);
};

/* ---------- the Still Water: the twenty-fifth verse ----------
   On the twenty-fifth listening, with the whole chord heard
   again, the twenty-fourth verse answered again, and the
   Unrested silenced, the stillness asks for the answer in
   chair order — gale, prism, above, tide, the weary step
   before the fire, and the rest left pulled up by the fire. Listening,
   not killing; the mystery deepens and holds. */
var stillVerse25=null,stillVerse25Cooldown=0;
function stillVerse25Done(){return num("#stillVerse25Cycle")===ngCycle33()+1}
function stillVerse25Ready(){
  return ngCycle33()>=24&&L.chordWhole&&L.chordWhole()&&flag("stillVerse24Met")&&
    num("#stillVerse24Cycle")===ngCycle33()+1&&flag("chairmereBoss")&&!stillVerse25Done();
}
var NOTE_ANSWER25=[
  {id:"gale",label:"Answer with the gale note first — wind through the cushion rows, shaking the road-dust loose.",color:"#7ad8a8",freq:587},
  {id:"prism",label:"Answer with the prism note — light through beeswaxglass, the guest seen whole, seated.",color:"#a8e0c8",freq:784},
  {id:"above",label:"Answer with the above note — firelight from above the chair-back, the guest rested before the greeting.",color:"#ffd98a",freq:1046},
  {id:"tide",label:"Answer with the tide note last — G, low in the hall, the sea settling out of the boots.",color:"#3aa8d8",freq:392}];
function stillVerse25Chair(chair){
  var want=NOTE_ANSWER25[chair];
  var options=NOTE_ANSWER25.filter(function(n,i){return i!==chair}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(chair+33))%7)-((b.freq*(chair+33))%7)});
  return{who:"The Still Water",text:chair===0?
    "The water is listening in four notes, in chair order — and the rest it is not asking for. Answer the four the way the chair shore answers a chart: gale first, captain, the weary step before the fire, and leave the rest drying by the fire. The crew holds its breath in harmony, left pulled up by the fire.":
    "Note "+(chair+1)+" of four, in chair order. The stillness leans closer, the way a harbor leans toward a bell it has heard twenty-four times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(chair>=3){setTimeout(function(){stillVerse25Finale()},60);return null}
          setTimeout(function(){scene([stillVerse25Chair(chair+1)])},60);
          return["True, in chair order. The ring under the Gullwing brightens at the edges, like a chart learning what it left pulled up by the fire."];
        }
        setTimeout(function(){scene([stillVerse25Chair(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a chair rung in the twenty-fourth listening's order. Maren, quietly: “Tide, above, gale, prism, captain. Dry order — the hem first, and the rest left pulled up by the fire. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse24(){
  if(stillVerse25||!stillVerse25Ready())return false;
  stillVerse25={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the twenty-fifth verse is this listening's answer; the earlier
     verses will keep the chair left pulled up for another listening */
  setNum("#leviathanCycle",ngCycle33()+1);
  setNum("#stillVerse25Visits",num("#stillVerse25Visits")+1);
  [392,587,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a twenty-fifth time — not calm, still, the way a room goes still when someone in it starts listening for the twenty-fifth time. The Gullwing's wake stops braiding, left pulled up by the fire. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left pulled up by the fire around them."},
    {who:"Maren Quill",text:"Captain. I charted this water twenty-four times and called the chart finished twenty-four times. The twenty-fifth listening disagrees, in honey ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave pulled up by the fire, for whoever comes in weary after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in chair order. Whatever it is, it listened to the whole chord twenty-four times and would like to hear it the way the chair shore hears a chart. On purpose. From us."}];
  if(flag("chairmereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in chair order. Some audiences are not announced to. Some audiences are answered — twenty-four times, and left the keeping of the chair of their own."});
  lines.push(stillVerse25Chair(0));
  scene(lines);
  return true;
}
function stillVerse25Finale(){
  scene([
    {who:"The Still Water",text:"Gale. Prism. Above. Tide. The four rings under the Gullwing close into one, left pulled up by the fire, and the rest stay open, left pulled up by the fire, the way a coat stays drying after the guest has come in. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard twenty-four times."},
    {who:"The Listener",text:"...You hear it too, then. Twenty-four times. Not waking. Not sleeping. Listening back — and now, keeping the chair pulled up for whoever comes in weary. Little sword-bearer. Little crew. When the chart runs out a twenty-fifth time, what will you leave within reach of the chair for whoever sits down tired after you, the chair left pulled up and the rack left warm beside it? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the twenty-fifth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse25Withdraw()},50);return null}},
      {label:"Leave it drying, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse25Complete("leftpulledup")},50);return null}},
      {label:"“Our names, captain and crew, left pulled up by the fire.”",
       effect:function(){setTimeout(function(){stillVerse25Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse25Complete("silence")},50);return null}}]}]);
}
function stillVerse25Withdraw(){
  stillVerse25=null;stillVerse25Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, left pulled up by the fire. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the twenty-fifth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the chair and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In chair order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse25Complete(how){
  var first=!flag("stillVerse25Met");
  setFlag("stillVerse25Met");
  setNum("#stillVerse25Cycle",ngCycle33()+1);
  setNum("#stillVerse25Answer",how==="leftpulledup"?1:how==="names"?2:3);
  stillVerse25={t:0,phase:"afterglow"};
  var gold=first?5300:2650;
  gainGold(gold,ship.x,ship.y);gainXp(first?890:445,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff33(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff33("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.twentyfifthVerse=true;
    rewardLine=" The Twenty-fifth Verse is yours — MENU → GEAR.";
  }
  if(how==="leftpulledup")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,1046,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#a8742c",90,4.2,1.4,.12,-1.6);
  var howLines={
    leftpulledup:[{who:"The Still Water",text:"Four notes go into the keeping of the chair in Maren's careful hand, and the rest stays lit, together, left pulled up by the fire — and under the hull, vast and unhurried, something harmonizes around the gap, the way an honey drying-row harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirty-three shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the chair in Maren's careful hand — captain and crew, berth by berth, left pulled up by the fire — and under the hull, vast and unhurried, something harmonizes, left pulled up by the fire, the way a twenty-fifth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirty-three shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, left pulled up by the fire, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, thirty-three shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — twenty-five times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the chair keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in chair order, and it asked us a question back, and nobody can prove a word of it. Marta's door. Petra's door. Maud's door. Clover's door. Odette's door. Miriam's table. Bess's kettle. Sera's table. Mira Solace's table. Odile's table. Alba's table. Berta's table. Mabel's table. Hazel's table. Briar's table. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Twenty-four times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE TWENTY-FIFTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse25Ready=stillVerse25Ready;
L.startStillVerse24=startStillVerse24;
L.stillVerse25State=function(){return stillVerse25};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc33=0;
var _updatePlayer33=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the thirty-third shore's road, like
     every other shore's: chairs sleep again, the
     Unrested sleeps again. The keeping of the chair itself —
     stillVerse24Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#chairmereCycleSeen")!==ngCycle33()){
    setNum("#chairmereCycleSeen",ngCycle33());
    ["chairmereVisited","enteredChair","echoesChairDone","chairmereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoChairLo",0);setNum("#echoChairMid",0);setNum("#echoChairHi",0);
  }
  if(stillVerse25Cooldown>0)stillVerse25Cooldown-=dt;
  if(stillVerse25&&stillVerse25.phase==="afterglow"){
    stillVerse25.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#a8742c",3,1.2,1.1,.1,-.6);
    if(stillVerse25.t>26)stillVerse25=null;
  }
  /* the twenty-fifth verse takes this listening's Still Water once
     the twenty-fourth verse has been answered again */
  if(stillVerse25Ready()&&stillVerse25Cooldown<=0&&!stillVerse25&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse24();
  }
  if(ally33&&P.mode==="foot"&&P.started&&!uiOpen){
    ally33.t-=dt;ally33.shotCd-=dt;ally33.walkPh+=dt*4;
    var ab=bossNear33();
    var ax=(ab?ab.x:P.x)+1.8,ay=(ab?ab.y:P.y)+1.2;
    var adx=ax-ally33.x,ady=ay-ally33.y,ad=Math.sqrt(adx*adx+ady*ady)||1;
    ally33.moving=ad>1.2;
    if(ally33.moving){ally33.x+=adx/ad*Math.min(ad,4.6*dt);ally33.y+=ady/ad*Math.min(ad,4.6*dt);
      ally33.dir=Math.abs(adx)>Math.abs(ady)?(adx>0?"right":"left"):(ady>0?"down":"up");}
    if(ab&&ally33.shotCd<=0){
      ally33.shotCd=1.7;
      var bdx=ab.x-ally33.x,bdy=ab.y-ally33.y,bd=Math.sqrt(bdx*bdx+bdy*bdy)||1;
      damageEnemy(ab,26+P.lv,bdx/bd,bdy/bd,1.2,false);
      spawnBurst(ab.x,ab.y-1,"#c83a4a",10,2,.7,.08,-1.2);
    }
    if(ally33.t<=0){spawnBurst(ally33.x,ally33.y-.8,"#c83a4a",24,2.6,.9,.09,-1.2);ally33=null;}
  }
  _updatePlayer33(dt);
  if(!P.started)return;
  tickAcc33+=dt;
  if(tickAcc33>=.5){
    tickAcc33=0;
    /* a twenty-second-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch22=Math.round(num("#rematch22RaceActive"));
    if(activeRematch22>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH22_LADDER[activeRematch22-1];
      setNum("#rematch22RaceActive",0);
      restoreRematch21Speed();
      if(rung&&num("#raceWins")>num("#rematch22RaceWins0")){
        var firstWin=!rematch22Won(rung.id);
        if(firstWin){
          setFlag("rematch22Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(66,P.x,P.y);
          aff33("Wren Halloway",1);
          if(rung.id==="odessa")aff33("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Twenty-second Rematch Season",text:"Rung "+activeRematch22+" of "+REMATCH22_LADDER.length+" chalks itself in honey and oakwood: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch22Count()+" / "+REMATCH22_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("TWENTY-SECOND SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch22+" / "+REMATCH22_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("TWENTY-SECOND SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best, chair left pulled up.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("TWENTY-SECOND SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now, chair left pulled up. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a twenty-second time in order */
    if(rematch22Count()>=REMATCH22_LADDER.length&&!flag("rematch22LadderDone")&&!uiOpen){
      setFlag("rematch22LadderDone");
      P.ownedGear.twentysecondSeasonPennant=true;
      aff33("Odessa Rusk",3);aff33("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Twenty-second Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a twenty-second time in order on newer water. The Twenty-second Season Pennant flies, honey and oakwood, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the twenty-second season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, left pulled up by the fire.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE TWENTY-SECOND SEASON","The Twenty-second Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter twenty-four, complete: six afternoons */
    if(leave24Count()>=6&&!flag("leave24Done")&&!uiOpen){
      setFlag("leave24Done");
      P.ownedGear.twentyfourthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter twenty-four",text:"A honeylight terrace, a emberlight terrace, a hooklight terrace, a emberlight terrace, a emberlight terrace, and a chair green — six afternoons, twenty-four chapters each, every choice landed kindly on the chair shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twenty-fourth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left pulled up by the fire."}],
        function(){updateObjective();
          toast("THE TWENTY-FOURTH AFTERNOON","All six chapter-twenty-four shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal twenty-third chapters, complete: five matters, witnessed */
    if(personal23Count()>=5&&!flag("personal23Done")&&!uiOpen){
      setFlag("personal23Done");
      P.ownedGear.twentythirdChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, twenty-third chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, twenty-three chapters each, every choice landed kindly on the chair shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twenty-third Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left pulled up by the fire."}],
        function(){updateObjective();
          toast("THE TWENTY-THIRD CHAPTER","All five twenty-third chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse24Met")&&!flag("chairmereVisited")&&
         !flag("chairmereAnnounced")&&P.mode==="sail"){
        setFlag("chairmereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the east water beyond Drymere, past the third chart's edge, the chair current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Chairmere, the Shore of the Chair Left Pulled Up. Thirty-third shore. Honeylight terraces, restplum rows, and a deep of twenty-five chairs."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave pulled up by the fire, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels with the chair left pulled up. And captain: chapter twenty-four of shore leave and our twenty-third chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse25Ready()&&num("#stillVerse25AnnouncedCycle")!==ngCycle33()+1&&
               P.mode==="sail"){
        setNum("#stillVerse25AnnouncedCycle",ngCycle33()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a twenty-fifth time — warm, if a stillness can be warm. The whole chord is whole a twenty-fifth time, the twenty-fourth verse answered again, and something under that stillness is listening for the twenty-fifth verse, in chair order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer left pulled up by the fire. Together, as always. Quietly. In chair order."}],
          function(){updateObjective()});
      }else if(flag("rematch21LadderDone")&&!flag("rematch22Announced")&&
               P.mode==="sail"){
        setFlag("rematch22Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten twenty-one times, and every rival on the board wants a twenty-second season! The twenty-second rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Drymere, and Chairmere, Gullwing. I go last, obviously, on chair water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
