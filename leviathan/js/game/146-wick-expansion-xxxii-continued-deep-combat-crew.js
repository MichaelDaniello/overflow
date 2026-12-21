/* Leviathan game script 146 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXXII, continued — Deep combat, crew shore
   leave chapter twenty-three, crew personal quests twenty-second chapters,
   the twenty-first rematch season against the whole rival
   roster, and the twenty-fourth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff32(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed32(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle32(){return L.ngCycle?L.ngCycle():0}
function odessaSettled32(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint32(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined32(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled32();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled32();
}

/* ---------- combat: kinds, the Undried, Twenty-fourth Keeping -- */
var KIND32=L.kind32;
function addKind32(kind,map,x,y,scale){
  var base=(kind==="drywraith"||kind==="undried")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="drywraith"?385:405)*(scale||1));
  return e;
}
var bossWarnAt32=0;
var _damageEnemy32=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="undried"&&!flag("echoesDryDone")){
    if(performance.now()-bossWarnAt32>4000){
      bossWarnAt32=performance.now();
      toast("It does not stir",
        "The Undried sleeps until the twenty-four drying-racks stand lit together — six racks back and eight racks on down, nearest racks untouched.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy32(e,dmg,kx,ky,knock,crit);
  if(e.kind==="undried"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNDRIED OPENS THE TWENTY-FOURTH KEEPING":"THE UNDRIED CRACKS LIKE EMBER",
          frac>0.5?"Dry wraiths answer the twenty-fourth keeping!":"One more breath, captain — finish the twenty-fourth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#c86a2e",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind32("drywraith","drydeep",14,10,1.3);
          addKind32("drywraith","drydeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy32=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND32[e.kind]){
    var k=KIND32[e.kind];
    e.dead=e.kind==="undried"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#c86a2e":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"hearthplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="undried"&&!flag("drymereBoss")){
      setFlag("drymereBoss");
      aff32("Wren Halloway",3);aff32("Maren Quill",3);aff32("Tova Renn",2);aff32("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff32("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Undried",text:"...THE RACK... IS... WARM... IN THE DRYING SHORE... THE TWENTY-THIRD KEEPING... IS... WHOLE..."},
        {who:"The Dryward Deep",text:"The great ember of its body cracks along a seam of sandstone, and the inside of the keeping of the drying lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, ember light, and one new shore left drying by the fire in ember ink, in sight of Hookmere's sea-green."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next, in what was left with the door unlatched, in what was left with the porch light on, in what was left on the step, in what was left on the mat, in what was left hanging by the door — and in what was left drying by the fire. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Thirty-two shores, six berths, one chord, heard twenty-three times. There is one verse left, little sword-bearer: the Still Water is listening for it, in dry order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Dry Orb, captain, and the Twenty-fourth Keeping Blade — then Petra's door, Maud's door, Miriam's table, Bess's kettle, Mira Solace's table, Odile's table, Alba's table, Berta's table, Mabel's table, Hazel's table, Briar's table, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-ninth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, LEFT DRYING","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the step, keeping of the mat, keeping of the hook — and the keeping of the drying around them, announced in ember ink.",7600)})},600);
    }
    return;
  }
  _killEnemy32(e);
};
var _castSpell32=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="dry"){_castSpell32();return}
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
      damageEnemy(e,Math.round(rand(108,122))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#c86a2e",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(48);restoreMp(23);
  if(L.addCharge)L.addCharge(12);
  toast("THE TWENTY-FOURTH KEEPING","Everything left drying by the fire shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Undried sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova32={phase:"idle",t:3,x:0,y:0};
var _updateEnemies32=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="undried"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesDryDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="undried"&&e.hp>0&&!flag("echoesDryDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies32(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova32.phase="idle";nova32.t=3;return}
  nova32.t-=dt;
  if(nova32.phase==="idle"&&nova32.t<=0){
    nova32.phase="warn";nova32.t=1.15;
    nova32.x=P.x;nova32.y=P.y;
    dmgNumber(nova32.x,nova32.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova32.phase==="warn"&&nova32.t<=0){
    nova32.phase="idle";nova32.t=rand(3.4,4.8);
    spawnBurst(nova32.x,nova32.y-.4,"#c86a2e",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova32.x,nova32.y)<1.9){
      hurtPlayer(rand(70,84),nova32.x,nova32.y);
      toast("The twenty-fourth keeping lands!","It has your address, captain — and the rack is still warm. Keep moving.");
    }else dmgNumber(nova32.x,nova32.y-1.8,"missed","xp");
  }
};
L.nova32State=function(){return nova32};
var _openChest32=openChest;
openChest=function(c){
  if((c.loot.orb==="dry"||c.loot.gear==="twentyfourthKeepingBlade")&&!flag("echoesDryDone")){
    SFX.deny();
    showDialogue("The dry reliquary",["No lock, no keyhole — twenty-four drying-rack-shaped hollows in the lid, ember and sandstone. The drying-racks are waiting to be lit together, six racks back and eight racks on at a time."]);
    return;
  }
  _openChest32(c);
};

/* Odessa answers the Undried too */
var ally32=null,ally32CooldownUntil=0,ally32Summoned=false;
function bossNear32(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="undried"||e.map!==P.map||e.hp<=0||!flag("echoesDryDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa32=L.summonOdessa;
function summonOdessa32(){
  var boss=bossNear32();
  if(!boss||!flag("rivalAlly"))return _summonOdessa32();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally32){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally32Summoned||performance.now()<ally32CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally32Summoned=true;
  ally32CooldownUntil=performance.now()+90000;
  var odessa=npcNamed32("Odessa Rusk");
  ally32={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a28",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally32.x,ally32.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,124+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(14);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Undried. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa32;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear32()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa32();
  }
},true);
var _ensureHUD32=ensureHUD;
ensureHUD=function(){
  _ensureHUD32();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden32Dry){
    b.dataset.warden32Dry="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear32()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa32();
      }
    },true);
  }
};
L.ally32State=function(){return ally32};
L.bossNear32=bossNear32;

/* the full crew, left drying by the fire: the Twenty-fourth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="twentyfourthkeeping"}))
  L.combos.push({id:"twentyfourthkeeping",name:"The Twenty-fourth Keeping",crew:"the full crew",cost:90,color:"#c86a2e",
    desc:"Six berths, one keeping of the drying shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("drymereBoss")&&odessaSettled32()},
    hint:"Silence the Undried below Drymere, with Odessa settled one way or the other."});
function twentyfourthKeepingSelected32(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="twentyfourthkeeping"&&sel.unlocked());
}
function triggerTwentyfourthKeeping32(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="twentyfourthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the twenty-fourth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(106,118))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(34);
  toast("THE TWENTY-FOURTH KEEPING","Six berths, one keeping of the drying: “The rack left warm — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo32=L.triggerCombo;
L.triggerCombo=function(){
  if(twentyfourthKeepingSelected32())return triggerTwentyfourthKeeping32();
  return _triggerCombo32();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&twentyfourthKeepingSelected32()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentyfourthKeeping32();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&twentyfourthKeepingSelected32()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentyfourthKeeping32();
  }
},true);

/* ---------- crew shore leave, chapter twenty-three ----------
   The crew, ashore a twenty-third time, further along still: each
   scene asks for chapter twenty-two first, and pays regard for
   having come back twenty-two times. */
var SHORE_LEAVE23=[
  {id:"wren_drymere",x:179.5,y:63.5,crew:"Wren Halloway",needs:"leave22_wren_hookmere",
   needsWhere:"Wren on the Hookmere hooklight terrace",
   label:"Shore leave XXIII: Wren, emberlight terrace",
   lines:function(){return[
     {who:"Dry terrace, Drymere",text:"Wren is haggling with Clara over hearthplums with the seriousness of a treaty negotiation. Clara is losing on purpose. Some things travel every shore, and chapter twenty-three is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter twenty-three rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — thirty-two shores, and this one is in sight of Hookmere's sea-green. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆70)",
        effect:function(){
          if(P.gold<70)return["Your purse disagrees. Clara presses two hearthplums on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Hearthplums, somehow)"];
          P.gold-=70;if(P.inv.hearthplum!=null)P.inv.hearthplum+=3;aff32("Wren Halloway",2);updateHUD();
          return["Clara wraps the basket like a christening. Wren eats a hearthplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter twenty-three.” (+3 Hearthplums)"]}},
       {label:"“Race you to the drying-racks. Loser carries the plums.”",
        effect:function(){aff32("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The dry shore applauds nobody in particular."]}},
       {label:"Sit by the emberlight terrace and watch the light keep the rack left warm a while.",
        effect:function(){aff32("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, ashfoam, a pool holding dusk at noon, and Drymere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Thirty-two shores. So are we.”"]}}]}]}},
  {id:"maren_hookmere",x:152.5,y:61.5,crew:"Maren Quill",needs:"leave22_maren_matmere",
   needsWhere:"Maren on the Matmere wovenlight terrace",
   label:"Shore leave XXIII: Maren, Hookmere terrace",
   lines:function(){return[
     {who:"Hooklight terrace, Hookmere",text:"Maren is copying the sea-green rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, twenty-two chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the east water beyond Hookmere, past the second chart's edge that nobody charted at all, because it was left drying by the fire. Progress, captain. What does the deep sound like to you, here, in the sea-green?",choice:[
       {label:"“Like a question, finally answered back. Twenty-three times.”",
        effect:function(){aff32("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in dry order. That's the whole arrangement, left drying by the fire.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff32("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, twenty-two mat-knots, twenty-three door-hooks, twenty-four drying-racks. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff32("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The brineglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_matmere",x:75.5,y:96.5,crew:"Tova Renn",needs:"leave22_tova_stepmere",
   needsWhere:"Tova on the Stepmere south terrace",
   label:"Shore leave XXIII: Tova, Matmere south terrace",
   lines:function(){return[
     {who:"Wovenlight terrace, Matmere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a twenty-third time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter twenty-three?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff32("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Bess says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the kettle on.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff32("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, the amberglass keeps set, the mossgreen keeps swept, the russet keeps left out, the sea-green keeps hanging, and now the ember keeps drying.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff32("Tova Renn",1);healPlayer(28);
          return["Steamlight turns. Kettle sings. Some shore leave is just being warm, together, in the steam."]}}]}]}},
  {id:"briony_hookmere",x:158.5,y:63.5,crew:"Ser Briony Hart",needs:"leave22_briony_matmere",
   needsWhere:"Briony on the Matmere green",
   label:"Shore leave XXIII: Briony, Hookmere green",
   lines:function(){return[
     {who:"Hooklight terrace, Hookmere",text:"Briony stands below the door-hooks with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter twenty-three."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the amberglass kept it set, the sea-green kept it hanging, and the ember keeps it drying. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff32("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the hook rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept warm. Kept set. Kept hanging. Kept drying.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff32("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, mossgreen, russet, sea-green, ember, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff32("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The hook rows pretend not to witness it, and fail, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_hookmere",x:155.5,y:61.5,crew:"Odessa Rusk",needs:"leave22_odessa_matmere",
   needsWhere:"Odessa on the Matmere terrace",
   label:"Shore leave XXIII: Odessa, Hookmere terrace",
   lines:function(){return[
     {who:"Hooklight terrace, Hookmere",text:"Odessa Rusk is leaving a chart with the hook left ready with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, twenty-two chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter twenty-three: no tolls, no duels, no charting anything that hums — except this shore, which the deep left with the hook left ready for us, and the one in the east water beyond Hookmere, past the second chart's edge, which it left drying by the fire. Maud's kitchen is arguing with the hooklight terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Miriam's rules.”",
        effect:function(){aff32("Odessa Rusk",2);healPlayer(30);
          return["Hookfin, brineplum, two crews arguing about whose captain eats first until Maud settles it with a spoon and leaves the count with the hook left ready. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept set.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff32("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tess taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the sea-green.",
        effect:function(){aff32("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the sea-green of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_drymere",x:175.5,y:63.5,crew:"the full crew",needs:"leave22_crew_hookmere",
   needsWhere:"the full crew on the Hookmere hook green",
   label:"Shore leave XXIII: the full crew, emberlight green",
   lines:function(){return[
     {who:"Dry green, Drymere",text:"Six mugs from Petra, hearthglass pools holding dusk at noon, hearthplums on the terrace wall, and the Dryward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the drying, with Hookmere's sea-green on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, with the door unlatched, with the step swept, with the mat left out, with the hook left ready, and left drying by the fire. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff32("Wren Halloway",2);aff32("Maren Quill",1);aff32("Tova Renn",1);aff32("Ser Briony Hart",1);aff32("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Rack warm,” Odessa adds, and raises her mug to the dry shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, thirty-two shores' worth of nerve.”",
        effect:function(){aff32("Tova Renn",2);aff32("Ser Briony Hart",1);aff32("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, mossgreen, russet, sea-green, ember, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the dry part of the chart.",
        effect:function(){aff32("Maren Quill",2);aff32("Wren Halloway",1);aff32("Odessa Rusk",1);
          return["“To the keeping of the drying,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Nico definitely taught them that."]}}]}]}}
];
SHORE_LEAVE23.forEach(function(sl){
  clearPoint32(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined32(sl.crew)){
        showDialogue("Shore leave, chapter twenty-three",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter twenty-three",[
          "Chapter twenty-three asks for chapter twenty-two first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave23_"+sl.id)){
        showDialogue("Shore leave, chapter twenty-three",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave23_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave23=SHORE_LEAVE23;
function leave23Count(){
  return SHORE_LEAVE23.filter(function(sl){return flag("leave23_"+sl.id)}).length;
}
L.leave23Count=leave23Count;

/* ---------- crew personal quests, twenty-second chapters ----------
   Each asks for the twenty-first chapter first, begins where that
   choice landed on Hookmere, and resolves on Drymere, the
   thirty-second shore. Stage rides the same q.talk counter:
   42 = twenty-first chapter done, 43 = twenty-second begun, 44 =
   twenty-second done. Odessa's twenty-second chapter asks for her
   Hookmere shore leave and rides its own counter (36/37/38),
   so her twenty-first chapter is never un-written. */
function personal22Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff32(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff32(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff32(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff32(crew,3);P.ownedGear[gearId]=true;gainXp(96,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff32(crew,3);P.ownedGear[gearId]=true;gainXp(96,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff32(crew,3);P.ownedGear[gearId]=true;gainXp(96,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL22=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Dry Welcome",gear:"wrenDry",
   start:{x:149.5,y:63.5,label:"Personal XXII: Wren, Hookmere dock"},
   resolve:{x:167.5,y:63.5,label:"Personal XXII: Wren, Drymere dock"}},
   personal22Lines("Wren Halloway","Hookmere dock, the Shore of What Was Left Hanging","Drymere dock, the Shore of What Was Left Drying",
    ["Wren is turning an ember bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, a later, and a door unlatched. The handwriting is hers, left drying by the fire. The token is lit, on purpose, which is new again.",
     "I left the hook ready, captain. Now there's a shore in the east water beyond Hookmere, past the second chart's edge that exists because the deep asked what we would leave drying by the fire, and Petra keeps the rack left warm for sailors coming home late. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes late after. Will you take me to Drymere?",
     "“Drymere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Drymere dock, captain, by the dry stones. Ask me there — and mean it.”",
     "“What door does a scout leave?”",
     "“A swept one, finally.” She grins, wobbly at the edges. “Drymere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the ember a while first.",
     "Gulls, ember light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Drymere, then. When you're ready. I almost am.”"],
    ["Dry terraces, hearthglass pools, and Wren reading an ember bell-token aloud to the south water. The dry rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Drymere watching.",
     "...Huh. Left properly, I think. Captain — what does it say, for the record? I wrote it three ways and Petra refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Dry Welcome — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Drymere, for whoever sails home late.”",
     "She sets it by Petra's door, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenDry","Wren's Dry Welcome")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Dry Atlas",gear:"marenDryAtlas",
   start:{x:153.5,y:61.5,label:"Personal XXII: Maren, Hookmere terrace"},
   resolve:{x:171.5,y:61.5,label:"Personal XXII: Maren, Drymere terrace"}},
   personal22Lines("Maren Quill","Hooklight terrace, Hookmere","Emberlight terrace, Drymere",
    ["Maren is copying the finished keeping of the unlatched door into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next, keeping-after-next and keeping of the hook in a careful hand. After it, one more page — left drying by the fire in ember ink that is not hers, with a shore in the east water beyond Hookmere, past the second chart's edge.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, the keeping-after-next for one after that, and the unlatched door for one after that. Now the deep has left my atlas left drying by the fire. Jonas Fenn keeps the drywright's bothy on Drymere. I want the atlas finished properly — lanternwright to drywright. Will you take me?",
     "“Drymere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Emberlight terrace, captain. Lantern lit, chart open, keeping of the drying coming. That's the whole arrangement.”",
     "“Ready to be left drying by the fire by the deep?”",
     "“The rule was a keeper stays.” She looks at the ember ink, then at you. “Then a captain asked, twelve times. Drymere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The ember ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the drying, and the last margin.”"],
    ["Jonas Fenn's dry-cloth covers the terrace stones, ember ink and white saltglass in a careful hand. Maren opens the atlas to the dry page and waits, pen ready, lantern lit against a keeping of the drying that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one dry line. What do I write under Drymere?",
     "“Here be listening — left drying by the fire, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, left drying by the fire.' Jonas pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be dry, if you sail it right.”",
     "“Dry.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the drying from inside it, in sight of Hookmere's sea-green. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the drying is the later crew's,” Maren says, smiling."],
    "marenDryAtlas","Maren's Dry Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Dry Spring",gear:"tovaDrySpring",
   start:{x:154.5,y:65.5,label:"Personal XXII: Tova, Hookmere south terrace"},
   resolve:{x:172.5,y:65.5,label:"Personal XXII: Tova, Drymere south terrace"}},
   personal22Lines("Tova Renn","South terrace, Hookmere","South terrace, Drymere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in ember light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the drying.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, my after at Aftermere, my place set at Tablemere, my door unlatched at Latchmere, and my mat left out at Matmere, and my hook left ready at Hookmere, captain. Now I want the dry shore: hearthglass pool, dry rows, no ice anywhere in the story. Drymere. Will you take me?",
     "“Drymere's hearthglass pool. Warmest keeping of the drying we know.”",
     "“Dry shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the drying does it with me.” She grins into the steam. “Drymere, captain. Defrosting in the east water beyond Hookmere, past the second chart's edge this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, ember light, twelve notes breathing in. “Drymere next, captain. The hearthglass pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, hearthplums on the wall, dry rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the drying, entirely.",
     "Ask me properly, captain. Warm water, dry shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore, step shore, mat shore, hook shore, dry shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the drying.”",
     "“Staying by choice is different.” She raises a mug Petra left on the stones. “Petra says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the rack left warm to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, ember light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the drying."],
    "tovaDrySpring","Tova's Dry Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Dry Standard",gear:"brionyDryStandard",
   start:{x:155.5,y:64.5,label:"Personal XXII: Briony, Hookmere green"},
   resolve:{x:173.5,y:64.5,label:"Personal XXII: Briony, Drymere green"}},
   personal22Lines("Ser Briony Hart","Hook green, Hookmere","Dry green, Drymere",
    ["Briony is reading the ember terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and an ember ribbon is tied where the herald's hook should be.",
     "I announced us here, captain, to the twenty-third note itself. Now there is a thirty-second shore keeping the keeping of the drying in drying-racks, in the east water beyond Hookmere, past the second chart's edge, and a herald should announce her crew there too — properly, within sight of Hookmere's sea-green. Will you take me?",
     "“Drymere's ember green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Dry green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, left drying by the fire.” No deliberation at all. “Six berths, thirty-two shores, one chord. Dry green, captain. Let the keeping of the drying hear it.”",
     "Watch the ember a while first.",
     "Ember, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Drymere, and an announcement in the east water beyond Hookmere, past the second chart's edge.”"],
    ["Dry terraces, white saltglass, and the dry rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the drying itself. Who are we, for the record — left drying by the fire?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, thirty-two shores, one chord — together, as always!” She ties the ember ribbon to your satchel.",
     "“Listeners. Above, below, and left drying by the fire, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Drymere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, in the keeping of the unlatched door, in the keeping of the step, in the keeping of the mat, in the keeping of the hook, and in the keeping of the drying, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, left drying by the fire!” The banners at home will hear about this. So will the keeping of the drying."],
    "brionyDryStandard","Briony's Dry Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Dry Berth",gear:"odessaDryBerth",
   start:{x:148.5,y:61.5,label:"Personal XXII: Odessa, Hookmere dock"},
   resolve:{x:166.5,y:61.5,label:"Personal XXII: Odessa, Drymere dock"}},
   personal22Lines("Captain Odessa Rusk","Hookmere dock, the Shore of What Was Left Hanging","Drymere dock, the Shore of What Was Left Drying",
    ["Odessa Rusk is leaving a chart with the hook left ready with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and left drying by the fire.",
     "A personal matter, Gullwing, which I do not have, officially, twenty-second chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a dry shore in the east water beyond Hookmere, past the second chart's edge with a drywright's bothy, and Jonas Fenn will witness a dry berth properly. Will you take me to Drymere and watch me claim it?",
     "“Drymere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Drymere dock, captain, by the dry stones. Ask me there — and mean it. Manners impeccable, keeping of the drying otherwise.”",
     "“What does a captain claim, twenty-second chapter?”",
     "“Her own keeping of the drying, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Drymere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the ember. “Drymere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Dry terraces, hearthglass pools, and Captain Odessa Rusk claiming her own dry berth under her own nameplate, witnessed by Jonas Fenn, two crews, and every gull in the east water beyond Hookmere, past the second chart's edge. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Jonas refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Dry Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and left drying by the fire.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the drying. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the drying itself. “Captain, crew, rival, ally — left drying by the fire, and mine.” The gulls applaud. Nico definitely taught them that."],
    "odessaDryBerth","Odessa's Dry Berth"))
];
function personal22Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal22SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal22Need(q){return q.id==="odessa"?36:42}
function personal22Begun(q){return q.id==="odessa"?37:43}
function personal22DoneStage(q){return q.id==="odessa"?38:44}
PERSONAL22.forEach(function(q){
  clearPoint32(q.start.x,q.start.y);
  clearPoint32(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal22Stage(q);
      if(!crewJoined32(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a twenty-second chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a twenty-second chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave23_odessa_hookmere")){
        showDialogue(q.title,["A twenty-second chapter waits here, captain — but Odessa's Hookmere shore leave comes first. Take the afternoon with her on the hooklight terrace, chapter twenty-three of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal22Need(q)){
        showDialogue(q.title,["A twenty-second chapter waits here, captain — but the twenty-first comes first. See "+q.crew.split(" ")[0]+"'s twenty-first personal matter through on Hookmere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal22DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the drying. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal22Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Drymere — "+q.resolve.label.replace("Personal XXII: ","")+". The memory builds, like a chart, left drying by the fire."]);
        return;
      }
      personal22SetStage(q,personal22Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal22Stage(q);
      if(!crewJoined32(q.crew)||st<personal22Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the twenty-second chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XXII: ","")+"."]);
        return;
      }
      if(st>=personal22DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the drying. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal22SetStage(q,personal22DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests22=PERSONAL22;
L.personal22Stage=function(id){
  var q=PERSONAL22.filter(function(x){return x.id===id})[0];
  return q?personal22Stage(q):0;
};
function personal22Count(){
  return PERSONAL22.filter(function(q){
    return personal22Stage(q)>=personal22DoneStage(q)}).length;
}
L.personal22Count=personal22Count;

/* ---------- two new routes ----------
   Drymere stands past the second chart's edge, east of
   Hookmere, in water the dry current keeps until the
   twenty-third verse. */
if(L.races){
  var rebuoy={vesperine:[[120,48],[136,50],[146,54]]};
  L.races.forEach(function(r){if(rebuoy[r.id])r.buoys=rebuoy[r.id]});
  if(!L.races.some(function(r){return r.id==="drymere"}))
    L.races.push({id:"drymere",name:"Hookmere \u2192 Drymere (the Dry Crossing)",from:"hookmere",to:"drymere",
      buoys:[[166,50],[172,52]],rival:"Captain Odessa Rusk",speed:11.6,par:34,prize:5800,
      known:function(){return flag("drymereVisited")},
      gate:"Twenty-third-verse water — stand on Drymere first, in the east water."});
  if(!L.races.some(function(r){return r.id==="longdrymere"}))
    L.races.push({id:"longdrymere",name:"Drymere \u2192 Gulvane (the Long Dry Run)",from:"drymere",to:"harbor",
      buoys:[[158,48],[120,50],[84,58]],rival:"Bex, first mate of the Knife",speed:11.7,par:96,prize:5700,
      known:function(){return flag("drymereVisited")},
      gate:"Twenty-third-verse water — stand on Drymere first, in the east water."});
}

/* ---------- the twenty-first rematch season ----------
   The whole roster is beaten twenty times; now every rival on
   the board wants a twenty-first season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH21_LADDER=[
  {id:"pell",name:"Old Pell",route:"matmere",boost:.50,prize:1750,
   line:"Twenty-first season, allegedly retired. Stepmere to Matmere, captain, and the mat-knots are watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longmatmere",boost:.45,prize:1950,
   line:"Matmere to Gulvane, Gullwing, the Long Mat Run. Buoys in order. No cutting the mat water."},
  {id:"odo",name:"Captain Odo Marr",route:"hookmere",boost:.40,prize:2200,
   line:"Matmere to Hookmere, captain, and a coin left for safe returns. Buoys in order. The door-hooks are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longhookmere",boost:.35,prize:2400,
   line:"Hookmere to Gulvane, Gullwing, the Long Hook Run. Buoys in order. Mind the hook margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"drymere",boost:.30,prize:2750,
   line:"Hookmere to Drymere, charter water, captain. Buoys in order. The court will hear about this either way, and Petra will have the rack left warm."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longdrymere",boost:.24,prize:3400,
   line:"Captain's orders, Gullwing: twenty-first season, race you proper, no quarter, supper after. The long dry run, home from beyond Hookmere. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"drymere",boost:.18,prize:4400,
   line:"The twenty-first season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Hookmere to Drymere, the Dry Crossing, on dry water, faster than Corin ran it. Manners impeccable — canvas otherwise."}];
function rematch21Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch21Won(id){return flag("rematch21Win_"+id)}
function rematch21Count(){
  return REMATCH21_LADDER.filter(function(r){return rematch21Won(r.id)}).length;
}
function rematch21Unlocked(i){
  return flag("rematch20LadderDone")&&(i===0||rematch21Won(REMATCH21_LADDER[i-1].id));
}
function restoreRematch21Speed(){
  REMATCH21_LADDER.forEach(function(rung){
    var r=rematch21Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch21(i){
  var rung=REMATCH21_LADDER[i],route=rematch21Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Twenty-first Rematch Season",text:"A race is already on the water, captain. The season keeps the rack left warm — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch21Unlocked(i)){
    scene([{who:"The Twenty-first Rematch Season",text:flag("rematch20LadderDone")?
      "That rung is covered, captain: beat "+REMATCH21_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The twentieth-season board is chalked but covered, captain: beat the whole rival roster in the twentieth rematch season first — Pell to Odessa herself — and every rival on the board will want a twenty-first season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Twenty-first Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch21RaceActive",i+1);
  setNum("#rematch21RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch21RaceActive",0);
    restoreRematch21Speed();
    return false;
  }
  setTimeout(function(){
    toast("TWENTY-FIRST SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH21_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch21Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Twenty-first Rematch Season",text:"A race is already on the water, captain. The season keeps the rack left warm — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch20LadderDone")){
    scene([
      {who:"The Twenty-first Rematch Season",text:"The twentieth-season board is chalked but covered, captain: beat the whole rival roster in the twentieth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a twenty-first season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all twenty times first, Gullwing. Then we queue up to lose to you properly a twenty-first time, one rung at a time, and I insist on going last, on dry water. Manners.”"}]);
    return;
  }
  var lines=["The twenty-first rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a twenty-first time, pays the Twenty-first Season Pennant. Odessa's final waits on Drymere — twenty-third-verse water.",
    "Rungs beaten: "+rematch21Count()+" / "+REMATCH21_LADDER.length];
  REMATCH21_LADDER.forEach(function(rung,i){
    var route=rematch21Route(rung);
    lines.push((rematch21Won(rung.id)?"⚓ ":rematch21Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch21Won(rung.id)?" · beaten":
      rematch21Unlocked(i)?" · uncovered":" · beat "+REMATCH21_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH21_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch21Won(rung.id)?" · beaten again for pride":"")+
        (rematch21Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch21Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH21_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch21(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps the rack left warm.”"]}});
  scene([{who:"The Twenty-first Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:62.5,r:2.6,label:"The Twenty-first Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch21Ladder()}},
  {map:"world",x:158.5,y:65.5,r:2.6,label:"The Twenty-first Rematch Season board — Hookmere",verb:"READ",
   fn:function(){openRematch21Ladder()}},
  {map:"world",x:178.5,y:65.5,r:2.6,label:"The Twenty-first Rematch Season board — Drymere",verb:"READ",
   fn:function(){openRematch21Ladder()}},
  {map:"world",x:172.5,y:59.5,r:2.3,label:"The Shore-to-Shore Regatta board — Drymere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:179.5,y:64.5,r:2.3,label:"The Regatta Season ladder — Drymere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint32(59.5,62.5);clearPoint32(158.5,65.5);clearPoint32(178.5,65.5);
clearPoint32(172.5,59.5);clearPoint32(179.5,64.5);
L.rematch21Ladder=REMATCH21_LADDER;
L.openRematch21Ladder=openRematch21Ladder;
L.startRematch21=startRematch21;
L.rematch21Count=rematch21Count;
L.rematch21Unlocked=rematch21Unlocked;

/* ashfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO32=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere","cargoSomedaymere","cargoWelcomemere","cargoReturnmere","cargoHomemere","cargoWindowmere","cargoKettlemere","cargoTablemere","cargoLatchmere","cargoStepmere","cargoMatmere","cargoHookmere","cargoDrymere"];
var _buyEntry32=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO32.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO32.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry32(e);
};
/* dryfin run ember off the Drymere dock */
var _onCatch32=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="drymere"&&caught!=="dryfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.dryfin=(P.inv.dryfin||0)+1;
    caught="dryfin";
    setTimeout(function(){
      toast("Caught: Dryfin!","Always slipping in a breath late, ember as ember-light. Clara pays ◆272 — or bake it with hearthplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch32)_onCatch32(caught,zone);
};

/* ---------- the Still Water: the twenty-fourth verse ----------
   On the twenty-fourth listening, with the whole chord heard
   again, the twenty-third verse answered again, and the
   Undried silenced, the stillness asks for the answer in
   dry order — tide, above, gale, prism, the soaked hem
   before the fire, and the rest left drying by the fire. Listening,
   not killing; the mystery deepens and holds. */
var stillVerse24=null,stillVerse24Cooldown=0;
function stillVerse24Done(){return num("#stillVerse24Cycle")===ngCycle32()+1}
function stillVerse24Ready(){
  return ngCycle32()>=23&&L.chordWhole&&L.chordWhole()&&flag("stillVerse23Met")&&
    num("#stillVerse23Cycle")===ngCycle32()+1&&flag("drymereBoss")&&!stillVerse24Done();
}
var NOTE_ANSWER24=[
  {id:"tide",label:"Answer with the tide note first — G, low in the hall, the sea still dripping from the hem.",color:"#3aa8d8",freq:392},
  {id:"above",label:"Answer with the above note — firelight from above the rack, the guest warmed before the greeting.",color:"#ffd98a",freq:1046},
  {id:"gale",label:"Answer with the gale note — wind through the drying rows, shaking the last rain loose.",color:"#7ad8a8",freq:587},
  {id:"prism",label:"Answer with the prism note last — light through steam, the coat dry, the guest seen whole.",color:"#a8e0c8",freq:784}];
function stillVerse24Dry(dry){
  var want=NOTE_ANSWER24[dry];
  var options=NOTE_ANSWER24.filter(function(n,i){return i!==dry}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(dry+32))%7)-((b.freq*(dry+32))%7)});
  return{who:"The Still Water",text:dry===0?
    "The water is listening in four notes, in dry order — and the rest it is not asking for. Answer the four the way the dry shore answers a chart: tide first, captain, the soaked hem before the fire, and leave the rest drying by the fire. The crew holds its breath in harmony, left drying by the fire.":
    "Note "+(dry+1)+" of four, in dry order. The stillness leans closer, the way a harbor leans toward a bell it has heard twenty-three times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(dry>=3){setTimeout(function(){stillVerse24Finale()},60);return null}
          setTimeout(function(){scene([stillVerse24Dry(dry+1)])},60);
          return["True, in dry order. The ring under the Gullwing brightens at the edges, like a chart learning what it left drying by the fire."];
        }
        setTimeout(function(){scene([stillVerse24Dry(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a drying-rack rung in the twenty-third listening's order. Maren, quietly: “Tide, above, gale, prism, captain. Dry order — the hem first, and the rest left drying by the fire. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse24(){
  if(stillVerse24||!stillVerse24Ready())return false;
  stillVerse24={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the twenty-fourth verse is this listening's answer; the earlier
     verses will keep the rack left warm for another listening */
  setNum("#leviathanCycle",ngCycle32()+1);
  setNum("#stillVerse24Visits",num("#stillVerse24Visits")+1);
  [392,587,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a twenty-fourth time — not calm, still, the way a room goes still when someone in it starts listening for the twenty-fourth time. The Gullwing's wake stops braiding, left drying by the fire. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left drying by the fire around them."},
    {who:"Maren Quill",text:"Captain. I charted this water twenty-three times and called the chart finished twenty-three times. The twenty-fourth listening disagrees, in ember ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave pulled up by the fire, for whoever comes in weary after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in dry order. Whatever it is, it listened to the whole chord twenty-three times and would like to hear it the way the dry shore hears a chart. On purpose. From us."}];
  if(flag("drymereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in dry order. Some audiences are not announced to. Some audiences are answered — twenty-three times, and left the keeping of the drying of their own."});
  lines.push(stillVerse24Dry(0));
  scene(lines);
  return true;
}
function stillVerse24Finale(){
  scene([
    {who:"The Still Water",text:"Tide. Above. Gale. Prism. The four rings under the Gullwing close into one, left drying by the fire, and the rest stay open, left drying by the fire, the way a coat stays drying after the guest has come in. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard twenty-three times."},
    {who:"The Listener",text:"...You hear it too, then. Twenty-three times. Not waking. Not sleeping. Listening back — and now, keeping the rack warm for whoever comes in soaked. Little sword-bearer. Little crew. When the chart runs out a twenty-fourth time, what will you leave pulled up by the fire for whoever comes in weary after you, the rack left warm and the hook left ready beside it? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the twenty-fourth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse24Withdraw()},50);return null}},
      {label:"Leave it drying, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse24Complete("leftdrying")},50);return null}},
      {label:"“Our names, captain and crew, left drying by the fire.”",
       effect:function(){setTimeout(function(){stillVerse24Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse24Complete("silence")},50);return null}}]}]);
}
function stillVerse24Withdraw(){
  stillVerse24=null;stillVerse24Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, left drying by the fire. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the twenty-fourth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the drying and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In dry order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse24Complete(how){
  var first=!flag("stillVerse24Met");
  setFlag("stillVerse24Met");
  setNum("#stillVerse24Cycle",ngCycle32()+1);
  setNum("#stillVerse24Answer",how==="leftdrying"?1:how==="names"?2:3);
  stillVerse24={t:0,phase:"afterglow"};
  var gold=first?5050:2525;
  gainGold(gold,ship.x,ship.y);gainXp(first?850:425,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff32(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff32("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.twentyfourthVerse=true;
    rewardLine=" The Twenty-fourth Verse is yours — MENU → GEAR.";
  }
  if(how==="leftdrying")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,1046,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#c86a2e",90,4.2,1.4,.12,-1.6);
  var howLines={
    leftdrying:[{who:"The Still Water",text:"Four notes go into the keeping of the drying in Maren's careful hand, and the rest stays lit, together, left drying by the fire — and under the hull, vast and unhurried, something harmonizes around the gap, the way an ember drying-row harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirty-two shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the drying in Maren's careful hand — captain and crew, berth by berth, left drying by the fire — and under the hull, vast and unhurried, something harmonizes, left drying by the fire, the way a twenty-fourth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirty-two shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, left drying by the fire, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, thirty-two shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — twenty-four times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the drying keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in dry order, and it asked us a question back, and nobody can prove a word of it. Petra's door. Maud's door. Clover's door. Odette's door. Miriam's table. Bess's kettle. Sera's table. Mira Solace's table. Odile's table. Alba's table. Berta's table. Mabel's table. Hazel's table. Briar's table. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Twenty-three times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE TWENTY-FOURTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse24Ready=stillVerse24Ready;
L.startStillVerse24=startStillVerse24;
L.stillVerse24State=function(){return stillVerse24};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc32=0;
var _updatePlayer32=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the thirty-second shore's road, like
     every other shore's: drying-racks sleep again, the
     Undried sleeps again. The keeping of the drying itself —
     stillVerse23Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#drymereCycleSeen")!==ngCycle32()){
    setNum("#drymereCycleSeen",ngCycle32());
    ["drymereVisited","enteredDry","echoesDryDone","drymereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoDryLo",0);setNum("#echoDryMid",0);setNum("#echoDryHi",0);
  }
  if(stillVerse24Cooldown>0)stillVerse24Cooldown-=dt;
  if(stillVerse24&&stillVerse24.phase==="afterglow"){
    stillVerse24.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#c86a2e",3,1.2,1.1,.1,-.6);
    if(stillVerse24.t>26)stillVerse24=null;
  }
  /* the twenty-fourth verse takes this listening's Still Water once
     the twenty-third verse has been answered again */
  if(stillVerse24Ready()&&stillVerse24Cooldown<=0&&!stillVerse24&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse24();
  }
  if(ally32&&P.mode==="foot"&&P.started&&!uiOpen){
    ally32.t-=dt;ally32.shotCd-=dt;ally32.walkPh+=dt*4;
    var ab=bossNear32();
    var ax=(ab?ab.x:P.x)+1.8,ay=(ab?ab.y:P.y)+1.2;
    var adx=ax-ally32.x,ady=ay-ally32.y,ad=Math.sqrt(adx*adx+ady*ady)||1;
    ally32.moving=ad>1.2;
    if(ally32.moving){ally32.x+=adx/ad*Math.min(ad,4.6*dt);ally32.y+=ady/ad*Math.min(ad,4.6*dt);
      ally32.dir=Math.abs(adx)>Math.abs(ady)?(adx>0?"right":"left"):(ady>0?"down":"up");}
    if(ab&&ally32.shotCd<=0){
      ally32.shotCd=1.7;
      var bdx=ab.x-ally32.x,bdy=ab.y-ally32.y,bd=Math.sqrt(bdx*bdx+bdy*bdy)||1;
      damageEnemy(ab,26+P.lv,bdx/bd,bdy/bd,1.2,false);
      spawnBurst(ab.x,ab.y-1,"#c83a4a",10,2,.7,.08,-1.2);
    }
    if(ally32.t<=0){spawnBurst(ally32.x,ally32.y-.8,"#c83a4a",24,2.6,.9,.09,-1.2);ally32=null;}
  }
  _updatePlayer32(dt);
  if(!P.started)return;
  tickAcc32+=dt;
  if(tickAcc32>=.5){
    tickAcc32=0;
    /* a twenty-first-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch21=Math.round(num("#rematch21RaceActive"));
    if(activeRematch21>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH21_LADDER[activeRematch21-1];
      setNum("#rematch21RaceActive",0);
      restoreRematch21Speed();
      if(rung&&num("#raceWins")>num("#rematch21RaceWins0")){
        var firstWin=!rematch21Won(rung.id);
        if(firstWin){
          setFlag("rematch21Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(66,P.x,P.y);
          aff32("Wren Halloway",1);
          if(rung.id==="odessa")aff32("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Twenty-first Rematch Season",text:"Rung "+activeRematch21+" of "+REMATCH21_LADDER.length+" chalks itself in ember and sandstone: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch21Count()+" / "+REMATCH21_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("TWENTY-FIRST SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch21+" / "+REMATCH21_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("TWENTY-FIRST SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best, rack left warm.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("TWENTY-FIRST SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now, rack left warm. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a twenty-first time in order */
    if(rematch21Count()>=REMATCH21_LADDER.length&&!flag("rematch21LadderDone")&&!uiOpen){
      setFlag("rematch21LadderDone");
      P.ownedGear.twentyfirstSeasonPennant=true;
      aff32("Odessa Rusk",3);aff32("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Twenty-first Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a twenty-first time in order on newer water. The Twenty-first Season Pennant flies, ember and sandstone, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the twenty-first season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, left drying by the fire.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE TWENTY-FIRST SEASON","The Twenty-first Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter twenty-three, complete: six afternoons */
    if(leave23Count()>=6&&!flag("leave23Done")&&!uiOpen){
      setFlag("leave23Done");
      P.ownedGear.twentythirdAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter twenty-three",text:"An emberlight terrace, a hooklight terrace, a wovenlight terrace, a hooklight terrace, a hooklight terrace, and a dry green — six afternoons, twenty-three chapters each, every choice landed kindly on the dry shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twenty-third Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left drying by the fire."}],
        function(){updateObjective();
          toast("THE TWENTY-THIRD AFTERNOON","All six chapter-twenty-three shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal twenty-second chapters, complete: five matters, witnessed */
    if(personal22Count()>=5&&!flag("personal22Done")&&!uiOpen){
      setFlag("personal22Done");
      P.ownedGear.twentysecondChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, twenty-second chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, twenty-two chapters each, every choice landed kindly on the dry shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twenty-second Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left drying by the fire."}],
        function(){updateObjective();
          toast("THE TWENTY-SECOND CHAPTER","All five twenty-second chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse23Met")&&!flag("drymereVisited")&&
         !flag("drymereAnnounced")&&P.mode==="sail"){
        setFlag("drymereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the east water beyond Hookmere, past the second chart's edge, the dry current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Drymere, the Shore of What Was Left Drying. Thirty-second shore. Emberlight terraces, hearthplum rows, and a deep of twenty-four drying-racks."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave drying by the fire, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels with the rack left warm. And captain: chapter twenty-three of shore leave and our twenty-second chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse24Ready()&&num("#stillVerse24AnnouncedCycle")!==ngCycle32()+1&&
               P.mode==="sail"){
        setNum("#stillVerse24AnnouncedCycle",ngCycle32()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a twenty-fourth time — warm, if a stillness can be warm. The whole chord is whole a twenty-fourth time, the twenty-third verse answered again, and something under that stillness is listening for the twenty-fourth verse, in dry order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer left drying by the fire. Together, as always. Quietly. In dry order."}],
          function(){updateObjective()});
      }else if(flag("rematch20LadderDone")&&!flag("rematch21Announced")&&
               P.mode==="sail"){
        setFlag("rematch21Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten twenty times, and every rival on the board wants a twenty-first season! The twenty-first rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Hookmere, and Drymere, Gullwing. I go last, obviously, on dry water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
