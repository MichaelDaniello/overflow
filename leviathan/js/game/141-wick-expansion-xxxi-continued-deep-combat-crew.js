/* Leviathan game script 141 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXXI, continued — Deep combat, crew shore
   leave chapter twenty-two, crew personal quests twenty-first chapters,
   the twentieth rematch season against the whole rival
   roster, and the twenty-third verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff31(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed31(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle31(){return L.ngCycle?L.ngCycle():0}
function odessaSettled31(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint31(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined31(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled31();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled31();
}

/* ---------- combat: kinds, the Unhung, Twenty-third Keeping -- */
var KIND31=L.kind31;
function addKind31(kind,map,x,y,scale){
  var base=(kind==="hookwraith"||kind==="unhung")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="hookwraith"?360:380)*(scale||1));
  return e;
}
var bossWarnAt31=0;
var _damageEnemy31=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unhung"&&!flag("echoesHookDone")){
    if(performance.now()-bossWarnAt31>4000){
      bossWarnAt31=performance.now();
      toast("It does not stir",
        "The Unhung sleeps until the twenty-three door-hooks stand lit together — five hooks back and seven hooks on down, nearest hooks untouched.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy31(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unhung"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNHUNG OPENS THE TWENTY-SECOND KEEPING":"THE UNHUNG CRACKS LIKE RUSSET",
          frac>0.5?"Hook wraiths answer the twenty-third keeping!":"One more breath, captain — finish the twenty-third keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#2f8a76",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind31("hookwraith","hookdeep",14,10,1.3);
          addKind31("hookwraith","hookdeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy31=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND31[e.kind]){
    var k=KIND31[e.kind];
    e.dead=e.kind==="unhung"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#2f8a76":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"brineplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unhung"&&!flag("hookmereBoss")){
      setFlag("hookmereBoss");
      aff31("Wren Halloway",3);aff31("Maren Quill",3);aff31("Tova Renn",2);aff31("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff31("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unhung",text:"...THE DOOR... IS... UNLATCHED... IN THE DOOR-UNLATCHED SHORE... THE TWENTY-FIRST KEEPING... IS... WHOLE..."},
        {who:"The Hookward Deep",text:"The great sea-green of its body cracks along a seam of sandstone, and the inside of the keeping of the hook lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, sea-green light, and one new shore left hanging by the door in sea-green ink, in sight of Vesperine's dusk and Tablemere's linenlight."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next, in what was left with the door unlatched, in what was left with the porch light on, in what was left on the step, in what was left on the mat — and in what was left hanging by the door. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Thirty-one shores, six berths, one chord, heard twenty-two times. There is one verse left, little sword-bearer: the Still Water is listening for it, in hook order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Hook Orb, captain, and the Twenty-third Keeping Blade — then Maud's door, Clover's door, Miriam's table, Bess's kettle, Mira Solace's table, Odile's table, Alba's table, Berta's table, Mabel's table, Hazel's table, Briar's table, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-eighth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, DOOR UNLATCHED","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the step — and the keeping of the hook around them, announced in sea-green ink.",7600)})},600);
    }
    return;
  }
  _killEnemy31(e);
};
var _castSpell31=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="hook"){_castSpell31();return}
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
      spawnBurst(e.x,e.y-1.4,"#2f8a76",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(44);restoreMp(21);
  if(L.addCharge)L.addCharge(12);
  toast("THE TWENTY-THIRD KEEPING","Everything left hanging by the door shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unhung sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova31={phase:"idle",t:3,x:0,y:0};
var _updateEnemies31=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unhung"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesHookDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unhung"&&e.hp>0&&!flag("echoesHookDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies31(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova31.phase="idle";nova31.t=3;return}
  nova31.t-=dt;
  if(nova31.phase==="idle"&&nova31.t<=0){
    nova31.phase="warn";nova31.t=1.15;
    nova31.x=P.x;nova31.y=P.y;
    dmgNumber(nova31.x,nova31.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova31.phase==="warn"&&nova31.t<=0){
    nova31.phase="idle";nova31.t=rand(3.4,4.8);
    spawnBurst(nova31.x,nova31.y-.4,"#2f8a76",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova31.x,nova31.y)<1.9){
      hurtPlayer(rand(65,78),nova31.x,nova31.y);
      toast("The twenty-third keeping lands!","It has your address, captain — and the hook is still straight. Keep moving.");
    }else dmgNumber(nova31.x,nova31.y-1.8,"missed","xp");
  }
};
L.nova30State=function(){return nova31};
var _openChest31=openChest;
openChest=function(c){
  if((c.loot.orb==="hook"||c.loot.gear==="twentythirdKeepingBlade")&&!flag("echoesHookDone")){
    SFX.deny();
    showDialogue("The hook reliquary",["No lock, no keyhole — twenty-three door-hook-shaped hollows in the lid, sea-green and sandstone. The door-hooks are waiting to be lit together, five hooks back and seven hooks on at a time."]);
    return;
  }
  _openChest31(c);
};

/* Odessa answers the Unhung too */
var ally31=null,ally30CooldownUntil=0,ally30Summoned=false;
function bossNear31(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unhung"||e.map!==P.map||e.hp<=0||!flag("echoesHookDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa31=L.summonOdessa;
function summonOdessa31(){
  var boss=bossNear31();
  if(!boss||!flag("rivalAlly"))return _summonOdessa31();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally31){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally30Summoned||performance.now()<ally30CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally30Summoned=true;
  ally30CooldownUntil=performance.now()+90000;
  var odessa=npcNamed31("Odessa Rusk");
  ally31={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a28",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally31.x,ally31.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,116+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unhung. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa31;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear31()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa31();
  }
},true);
var _ensureHUD31=ensureHUD;
ensureHUD=function(){
  _ensureHUD31();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden31Hook){
    b.dataset.warden31Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear31()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa31();
      }
    },true);
  }
};
L.ally30State=function(){return ally31};
L.bossNear31=bossNear31;

/* the full crew, left hanging by the door: the Twenty-third Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="twentythirdkeeping"}))
  L.combos.push({id:"twentythirdkeeping",name:"The Twenty-third Keeping",crew:"the full crew",cost:90,color:"#2f8a76",
    desc:"Six berths, one keeping of the hook shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("hookmereBoss")&&odessaSettled31()},
    hint:"Silence the Unhung below Hookmere, with Odessa settled one way or the other."});
function twentythirdKeepingSelected31(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="twentythirdkeeping"&&sel.unlocked());
}
function triggerTwentythirdKeeping31(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="twentythirdkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the twenty-third keeping for when it counts.");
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
  toast("THE TWENTY-THIRD KEEPING","Six berths, one keeping of the hook: “The hook left ready — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo31=L.triggerCombo;
L.triggerCombo=function(){
  if(twentythirdKeepingSelected31())return triggerTwentythirdKeeping31();
  return _triggerCombo31();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&twentythirdKeepingSelected31()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentythirdKeeping31();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&twentythirdKeepingSelected31()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentythirdKeeping31();
  }
},true);

/* ---------- crew shore leave, chapter twenty-two ----------
   The crew, ashore a twenty-second time, further along still: each
   scene asks for chapter twenty-one first, and pays regard for
   having come back twenty-one times. */
var SHORE_LEAVE22=[
  {id:"wren_hookmere",x:161.5,y:63.5,crew:"Wren Halloway",needs:"leave21_wren_matmere",
   needsWhere:"Wren on the Matmere wovenlight terrace",
   label:"Shore leave XXII: Wren, hooklight terrace",
   lines:function(){return[
     {who:"Hook terrace, Hookmere",text:"Wren is haggling with Greta over brineplums with the seriousness of a treaty negotiation. Greta is losing on purpose. Some things travel every shore, and chapter twenty-two is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter twenty-two rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — thirty-one shores, and this one is in sight of Vesperine's dusk and Tablemere's linenlight. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆70)",
        effect:function(){
          if(P.gold<70)return["Your purse disagrees. Greta presses two brineplums on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Brineplums, somehow)"];
          P.gold-=70;if(P.inv.brineplum!=null)P.inv.brineplum+=3;aff31("Wren Halloway",2);updateHUD();
          return["Greta wraps the basket like a christening. Wren eats a brineplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter twenty-two.” (+3 Brineplums)"]}},
       {label:"“Race you to the door-hooks. Loser carries the plums.”",
        effect:function(){aff31("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The hook shore applauds nobody in particular."]}},
       {label:"Sit by the hooklight terrace and watch the light keep the hook left ready a while.",
        effect:function(){aff31("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, brinefoam, a pool holding dusk at noon, and Hookmere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Thirty-one shores. So are we.”"]}}]}]}},
  {id:"maren_matmere",x:70.5,y:93.5,crew:"Maren Quill",needs:"leave21_maren_stepmere",
   needsWhere:"Maren on the Stepmere steplight terrace",
   label:"Shore leave XXII: Maren, Matmere terrace",
   lines:function(){return[
     {who:"Wovenlight terrace, Matmere",text:"Maren is copying the russet rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, twenty-one chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the east water beyond Vesperine and Tablemere, past the old chart's edge that nobody charted at all, because it was left hanging by the door. Progress, captain. What does the deep sound like to you, here, in the sea-green?",choice:[
       {label:"“Like a question, finally answered back. Twenty-two times.”",
        effect:function(){aff31("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in hook order. That's the whole arrangement, left hanging by the door.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff31("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, twenty-two mat-knots, twenty-three door-hooks. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff31("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The amberglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_stepmere",x:113.5,y:41.5,crew:"Tova Renn",needs:"leave21_tova_porchmere",
   needsWhere:"Tova on the Porchmere south terrace",
   label:"Shore leave XXII: Tova, Stepmere south terrace",
   lines:function(){return[
     {who:"Steplight terrace, Stepmere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a twenty-second time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter twenty-two?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff31("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Bess says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the kettle on.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff31("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, the amberglass keeps set, the mossgreen keeps swept, the russet keeps left out, and now the sea-green keeps hanging.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff31("Tova Renn",1);healPlayer(28);
          return["Steamlight turns. Kettle sings. Some shore leave is just being warm, together, in the steam."]}}]}]}},
  {id:"briony_matmere",x:73.5,y:95.5,crew:"Ser Briony Hart",needs:"leave21_briony_stepmere",
   needsWhere:"Briony on the Stepmere green",
   label:"Shore leave XXII: Briony, Matmere green",
   lines:function(){return[
     {who:"Wovenlight terrace, Matmere",text:"Briony stands below the mat-knots with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter twenty-two."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the amberglass kept it set, and the sea-green keeps it lit. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff31("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the hook rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept warm. Kept set.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff31("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, mossgreen, russet, sea-green, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff31("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The hook rows pretend not to witness it, and fail, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_matmere",x:66.5,y:94.5,crew:"Odessa Rusk",needs:"leave21_odessa_stepmere",
   needsWhere:"Odessa on the Stepmere terrace",
   label:"Shore leave XXII: Odessa, Matmere terrace",
   lines:function(){return[
     {who:"Wovenlight terrace, Matmere",text:"Odessa Rusk is leaving a chart with the mat left out with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, twenty-one chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter twenty-two: no tolls, no duels, no charting anything that hums — except this shore, which the deep left with the mat left out for us, and the one in the east water beyond Vesperine and Tablemere, past the old chart's edge, which it left hanging by the door. Maud's kitchen is arguing with the wovenlight terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Miriam's rules.”",
        effect:function(){aff31("Odessa Rusk",2);healPlayer(30);
          return["Matfin, brineplum, two crews arguing about whose captain eats first until Maud settles it with a spoon and leaves the count with the mat left out. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept set.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff31("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tess taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the mossgreen.",
        effect:function(){aff31("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the mossgreen of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_hookmere",x:157.5,y:63.5,crew:"the full crew",needs:"leave21_crew_matmere",
   needsWhere:"the full crew on the Matmere mat green",
   label:"Shore leave XXII: the full crew, hooklight green",
   lines:function(){return[
     {who:"Hook green, Hookmere",text:"Six mugs from Maud, brineglass pools holding dusk at noon, brineplums on the terrace wall, and the Hookward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the hook, with Vesperine's dusk on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, with the door unlatched, with the step swept, and left hanging by the door. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff31("Wren Halloway",2);aff31("Maren Quill",1);aff31("Tova Renn",1);aff31("Ser Briony Hart",1);aff31("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Hook swept,” Odessa adds, and raises her mug to the hook shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, thirty-one shores' worth of nerve.”",
        effect:function(){aff31("Tova Renn",2);aff31("Ser Briony Hart",1);aff31("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, mossgreen, russet, sea-green, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the hook part of the chart.",
        effect:function(){aff31("Maren Quill",2);aff31("Wren Halloway",1);aff31("Odessa Rusk",1);
          return["“To the keeping of the hook,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Ned definitely taught them that."]}}]}]}}
];
SHORE_LEAVE22.forEach(function(sl){
  clearPoint31(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined31(sl.crew)){
        showDialogue("Shore leave, chapter twenty-two",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter twenty-two",[
          "Chapter twenty-two asks for chapter twenty first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave22_"+sl.id)){
        showDialogue("Shore leave, chapter twenty-two",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave22_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave22=SHORE_LEAVE22;
function leave22Count(){
  return SHORE_LEAVE22.filter(function(sl){return flag("leave22_"+sl.id)}).length;
}
L.leave22Count=leave22Count;

/* ---------- crew personal quests, twenty-first chapters ----------
   Each asks for the twentieth chapter first, begins where that
   choice landed on Matmere, and resolves on Hookmere, the
   thirty-first shore. Stage rides the same q.talk counter:
   39 = twentieth chapter done, 40 = twenty-first begun, 41 =
   twenty-first done. Odessa's twenty-first chapter asks for her
   Matmere shore leave and rides its own counter (34/35/36),
   so her twentieth chapter is never un-written. */
function personal21Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff31(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff31(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff31(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff31(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff31(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff31(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL21=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Hook Welcome",gear:"wrenHook",
   start:{x:64.5,y:95.5,label:"Personal XXI: Wren, Matmere dock"},
   resolve:{x:149.5,y:63.5,label:"Personal XXI: Wren, Hookmere dock"}},
   personal21Lines("Wren Halloway","Matmere dock, the Shore of the Mat Left Out","Hookmere dock, the Shore of What Was Left Hanging",
    ["Wren is turning a sea-green bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, a later, and a door unlatched. The handwriting is hers, left hanging by the door. The token is lit, on purpose, which is new again.",
     "I left the mat out, captain. Now there's a shore in the east water beyond Vesperine and Tablemere, past the old chart's edge that exists because the deep asked what we would leave hanging by the door, and Maud keeps the hook left ready for sailors coming home late. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes late after. Will you take me to Hookmere?",
     "“Hookmere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Hookmere dock, captain, by the hook stones. Ask me there — and mean it.”",
     "“What door does a scout leave?”",
     "“A swept one, finally.” She grins, wobbly at the edges. “Hookmere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the sea-green a while first.",
     "Gulls, sea-green light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Hookmere, then. When you're ready. I almost am.”"],
    ["Hook terraces, brineglass pools, and Wren reading a sea-green bell-token aloud to the south water. The hook rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Hookmere watching.",
     "...Huh. Left properly, I think. Captain — what does it say, for the record? I wrote it three ways and Maud refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Hook Welcome — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Hookmere, for whoever sails home late.”",
     "She sets it by Maud's door, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenHook","Wren's Hook Welcome")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Hook Atlas",gear:"marenHookAtlas",
   start:{x:68.5,y:93.5,label:"Personal XXI: Maren, Matmere terrace"},
   resolve:{x:153.5,y:61.5,label:"Personal XXI: Maren, Hookmere terrace"}},
   personal21Lines("Maren Quill","Wovenlight terrace, Matmere","Hooklight terrace, Hookmere",
    ["Maren is copying the finished keeping of the unlatched door into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next and keeping-after-next in a careful hand. After it, one more page — left hanging by the door in sea-green ink that is not hers, with a shore in the east water beyond Vesperine and Tablemere, past the old chart's edge.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, the keeping-after-next for one after that, and the unlatched door for one after that. Now the deep has left my atlas left hanging by the door. Otto Harrow keeps the hookwright's bothy on Hookmere. I want the atlas finished properly — lanternwright to hookwright. Will you take me?",
     "“Hookmere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Hooklight terrace, captain. Lantern lit, chart open, keeping of the hook coming. That's the whole arrangement.”",
     "“Ready to be left hanging by the door by the deep?”",
     "“The rule was a keeper stays.” She looks at the sea-green ink, then at you. “Then a captain asked, eleven times. Hookmere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The sea-green ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the hook, and the last margin.”"],
    ["Otto Harrow's hook-cloth covers the terrace stones, sea-green ink and white saltglass in a careful hand. Maren opens the atlas to the hook page and waits, pen ready, lantern lit against a keeping of the hook that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one hook line. What do I write under Hookmere?",
     "“Here be listening — left hanging by the door, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, left hanging by the door.' Otto pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be hook, if you sail it right.”",
     "“Hook.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the hook from inside it, in sight of Vesperine's dusk and Tablemere's linenlight. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the hook is the later crew's,” Maren says, smiling."],
    "marenHookAtlas","Maren's Hook Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Hook Spring",gear:"tovaHookSpring",
   start:{x:69.5,y:97.5,label:"Personal XXI: Tova, Matmere south terrace"},
   resolve:{x:154.5,y:65.5,label:"Personal XXI: Tova, Hookmere south terrace"}},
   personal21Lines("Tova Renn","South terrace, Matmere","South terrace, Hookmere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in sea-green light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the hook.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, my after at Aftermere, my place set at Tablemere, my door unlatched at Latchmere, and my mat left out at Matmere, captain. Now I want the hook shore: brineglass pool, hook rows, no ice anywhere in the story. Hookmere. Will you take me?",
     "“Hookmere's brineglass pool. Warmest keeping of the hook we know.”",
     "“Hook shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the hook does it with me.” She grins into the steam. “Hookmere, captain. Defrosting in the east water beyond Vesperine and Tablemere, past the old chart's edge this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, sea-green light, twelve notes breathing in. “Hookmere next, captain. The brineglass pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, brineplums on the wall, hook rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the hook, entirely.",
     "Ask me properly, captain. Warm water, hook shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore, step shore, hook shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the hook.”",
     "“Staying by choice is different.” She raises a mug Maud left on the stones. “Maud says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the hook left ready to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, sea-green light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the hook."],
    "tovaHookSpring","Tova's Hook Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Hook Standard",gear:"brionyHookStandard",
   start:{x:70.5,y:96.5,label:"Personal XXI: Briony, Matmere green"},
   resolve:{x:155.5,y:64.5,label:"Personal XXI: Briony, Hookmere green"}},
   personal21Lines("Ser Briony Hart","Mat green, Matmere","Hook green, Hookmere",
    ["Briony is reading the sea-green terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a sea-green ribbon is tied where the herald's hook should be.",
     "I announced us here, captain, to the twenty-second note itself. Now there is a thirty-first shore keeping the keeping of the hook in door-hooks, in the east water beyond Vesperine and Tablemere, past the old chart's edge, and a herald should announce her crew there too — properly, within sight of Vesperine's dusk and Tablemere's linenlight. Will you take me?",
     "“Hookmere's sea-green green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Hook green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, left hanging by the door.” No deliberation at all. “Six berths, thirty-one shores, one chord. Hook green, captain. Let the keeping of the hook hear it.”",
     "Watch the sea-green a while first.",
     "Sea-green, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Hookmere, and an announcement in the east water beyond Vesperine and Tablemere, past the old chart's edge.”"],
    ["Hook terraces, white saltglass, and the hook rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the hook itself. Who are we, for the record — left hanging by the door?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, thirty-one shores, one chord — together, as always!” She ties the sea-green ribbon to your satchel.",
     "“Listeners. Above, below, and left hanging by the door, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Hookmere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, in the keeping of the unlatched door, in the keeping of the step, and in the keeping of the hook, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, left hanging by the door!” The banners at home will hear about this. So will the keeping of the hook."],
    "brionyHookStandard","Briony's Hook Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Hook Berth",gear:"odessaHookBerth",
   start:{x:63.5,y:93.5,label:"Personal XXI: Odessa, Matmere dock"},
   resolve:{x:148.5,y:61.5,label:"Personal XXI: Odessa, Hookmere dock"}},
   personal21Lines("Captain Odessa Rusk","Matmere dock, the Shore of the Mat Left Out","Hookmere dock, the Shore of What Was Left Hanging",
    ["Odessa Rusk is leaving a chart with the step swept with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and left hanging by the door.",
     "A personal matter, Gullwing, which I do not have, officially, twenty-first chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a hook shore in the east water beyond Vesperine and Tablemere, past the old chart's edge with a hookwright's bothy, and Otto Harrow will witness a hook berth properly. Will you take me to Hookmere and watch me claim it?",
     "“Hookmere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Hookmere dock, captain, by the hook stones. Ask me there — and mean it. Manners impeccable, keeping of the hook otherwise.”",
     "“What does a captain claim, twenty-first chapter?”",
     "“Her own keeping of the hook, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Hookmere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the sea-green. “Hookmere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Hook terraces, brineglass pools, and Captain Odessa Rusk claiming her own hook berth under her own nameplate, witnessed by Otto Harrow, two crews, and every gull in the east water beyond Vesperine and Tablemere, past the old chart's edge. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Otto refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Hook Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and left hanging by the door.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the hook. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the hook itself. “Captain, crew, rival, ally — left hanging by the door, and mine.” The gulls applaud. Ned definitely taught them that."],
    "odessaHookBerth","Odessa's Hook Berth"))
];
function personal21Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal21SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal21Need(q){return q.id==="odessa"?34:40}
function personal21Begun(q){return q.id==="odessa"?35:41}
function personal21DoneStage(q){return q.id==="odessa"?36:42}
PERSONAL21.forEach(function(q){
  clearPoint31(q.start.x,q.start.y);
  clearPoint31(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal21Stage(q);
      if(!crewJoined31(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a twenty-first chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a twenty-first chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave22_odessa_matmere")){
        showDialogue(q.title,["A twenty-first chapter waits here, captain — but Odessa's Matmere shore leave comes first. Take the afternoon with her on the wovenlight terrace, chapter twenty-two of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal21Need(q)){
        showDialogue(q.title,["A twenty-first chapter waits here, captain — but the twentieth comes first. See "+q.crew.split(" ")[0]+"'s twentieth personal matter through on Matmere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal21DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the hook. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal21Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Hookmere — "+q.resolve.label.replace("Personal XXI: ","")+". The memory builds, like a chart, left hanging by the door."]);
        return;
      }
      personal21SetStage(q,personal21Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal21Stage(q);
      if(!crewJoined31(q.crew)||st<personal21Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the twenty-first chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XXI: ","")+"."]);
        return;
      }
      if(st>=personal21DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the hook. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal21SetStage(q,personal21DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests21=PERSONAL21;
L.personal21Stage=function(id){
  var q=PERSONAL21.filter(function(x){return x.id===id})[0];
  return q?personal21Stage(q):0;
};
function personal21Count(){
  return PERSONAL21.filter(function(q){
    return personal21Stage(q)>=personal21DoneStage(q)}).length;
}
L.personal21Count=personal21Count;

/* ---------- two new routes, and the bay re-buoyed ----------
   Hookmere stands past the old chart's edge, in water older routes never reached, so
   those buoys move to open water in this layer — same route
   ids, same pars, no rival left rounding a terrace. */
if(L.races){
  var rebuoy={vesperine:[[120,48],[136,50],[146,54]]};
  L.races.forEach(function(r){if(rebuoy[r.id])r.buoys=rebuoy[r.id]});
  if(!L.races.some(function(r){return r.id==="hookmere"}))
    L.races.push({id:"hookmere",name:"Matmere \u2192 Hookmere (the Hook Crossing)",from:"matmere",to:"hookmere",
      buoys:[[96,76],[124,64],[146,56]],rival:"Captain Odessa Rusk",speed:11.4,par:92,prize:5200,
      known:function(){return flag("hookmereVisited")},
      gate:"Twenty-second-verse water — stand on Hookmere first, in the east water."});
  if(!L.races.some(function(r){return r.id==="longhookmere"}))
    L.races.push({id:"longhookmere",name:"Hookmere \u2192 Gulvane (the Long Hook Run)",from:"hookmere",to:"harbor",
      buoys:[[140,48],[104,52],[76,58]],rival:"Bex, first mate of the Knife",speed:11.5,par:88,prize:5100,
      known:function(){return flag("hookmereVisited")},
      gate:"Twenty-second-verse water — stand on Hookmere first, in the east water."});
}

/* ---------- the twentieth rematch season ----------
   The whole roster is beaten nineteen times; now every rival on
   the board wants a twentieth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH20_LADDER=[
  {id:"pell",name:"Old Pell",route:"stepmere",boost:.48,prize:1600,
   line:"Twentieth season, allegedly retired. Porchmere to Stepmere, captain, and the step-stones are watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longstepmere",boost:.43,prize:1800,
   line:"Stepmere to Gulvane, Gullwing, the Long Step Run. Buoys in order. No cutting the step water."},
  {id:"odo",name:"Captain Odo Marr",route:"matmere",boost:.38,prize:2000,
   line:"Stepmere to Matmere, captain, and a coin left for safe returns. Buoys in order. The mat-knots are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longmatmere",boost:.33,prize:2150,
   line:"Matmere to Gulvane, Gullwing, the Long Mat Run. Buoys in order. Mind the mat margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"hookmere",boost:.28,prize:2500,
   line:"Matmere to Hookmere, charter water, captain. Buoys in order. The court will hear about this either way, and Maud will have the hook left ready."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longhookmere",boost:.22,prize:3100,
   line:"Captain's orders, Gullwing: twentieth season, race you proper, no quarter, supper after. The long hook run, home from beyond Vesperine and Tablemere. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"hookmere",boost:.16,prize:4000,
   line:"The twentieth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Matmere to Hookmere, the Hook Crossing, on hook water, faster than Corin ran it. Manners impeccable — canvas otherwise."}];
function rematch20Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch20Won(id){return flag("rematch20Win_"+id)}
function rematch20Count(){
  return REMATCH20_LADDER.filter(function(r){return rematch20Won(r.id)}).length;
}
function rematch20Unlocked(i){
  return flag("rematch19LadderDone")&&(i===0||rematch20Won(REMATCH20_LADDER[i-1].id));
}
function restoreRematch17Speed(){
  REMATCH20_LADDER.forEach(function(rung){
    var r=rematch20Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch17(i){
  var rung=REMATCH20_LADDER[i],route=rematch20Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Twentieth Rematch Season",text:"A race is already on the water, captain. The season keeps the hook left ready — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch20Unlocked(i)){
    scene([{who:"The Twentieth Rematch Season",text:flag("rematch19LadderDone")?
      "That rung is covered, captain: beat "+REMATCH20_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The nineteenth-season board is chalked but covered, captain: beat the whole rival roster in the nineteenth rematch season first — Pell to Odessa herself — and every rival on the board will want a twentieth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Twentieth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch20RaceActive",i+1);
  setNum("#rematch20RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch20RaceActive",0);
    restoreRematch17Speed();
    return false;
  }
  setTimeout(function(){
    toast("TWENTIETH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH20_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch17Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Twentieth Rematch Season",text:"A race is already on the water, captain. The season keeps the hook left ready — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch19LadderDone")){
    scene([
      {who:"The Twentieth Rematch Season",text:"The nineteenth-season board is chalked but covered, captain: beat the whole rival roster in the nineteenth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a twentieth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all eighteen times first, Gullwing. Then we queue up to lose to you properly a twentieth time, one rung at a time, and I insist on going last, on hook water. Manners.”"}]);
    return;
  }
  var lines=["The twentieth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a twentieth time, pays the Twentieth Season Pennant. Odessa's final waits on Hookmere — twenty-second-verse water.",
    "Rungs beaten: "+rematch20Count()+" / "+REMATCH20_LADDER.length];
  REMATCH20_LADDER.forEach(function(rung,i){
    var route=rematch20Route(rung);
    lines.push((rematch20Won(rung.id)?"⚓ ":rematch20Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch20Won(rung.id)?" · beaten":
      rematch20Unlocked(i)?" · uncovered":" · beat "+REMATCH20_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH20_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch20Won(rung.id)?" · beaten again for pride":"")+
        (rematch20Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch20Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH20_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch17(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps the hook left ready.”"]}});
  scene([{who:"The Twentieth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:62.5,r:2.6,label:"The Twentieth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch17Ladder()}},
  {map:"world",x:75.5,y:97.5,r:2.6,label:"The Twentieth Rematch Season board — Matmere",verb:"READ",
   fn:function(){openRematch17Ladder()}},
  {map:"world",x:160.5,y:65.5,r:2.6,label:"The Twentieth Rematch Season board — Hookmere",verb:"READ",
   fn:function(){openRematch17Ladder()}},
  {map:"world",x:154.5,y:59.5,r:2.3,label:"The Shore-to-Shore Regatta board — Hookmere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:161.5,y:64.5,r:2.3,label:"The Regatta Season ladder — Hookmere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint31(59.5,62.5);clearPoint31(75.5,97.5);clearPoint31(160.5,65.5);
clearPoint31(154.5,59.5);clearPoint31(161.5,64.5);
L.rematch20Ladder=REMATCH20_LADDER;
L.openRematch17Ladder=openRematch17Ladder;
L.startRematch17=startRematch17;
L.rematch20Count=rematch20Count;
L.rematch20Unlocked=rematch20Unlocked;

/* brinefoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO31=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere","cargoSomedaymere","cargoWelcomemere","cargoReturnmere","cargoHomemere","cargoWindowmere","cargoKettlemere","cargoTablemere","cargoLatchmere","cargoStepmere","cargoMatmere","cargoHookmere"];
var _buyEntry31=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO31.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO31.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry31(e);
};
/* hookfin run sea-green off the Hookmere dock */
var _onCatch31=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="hookmere"&&caught!=="hookfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.hookfin=(P.inv.hookfin||0)+1;
    caught="hookfin";
    setTimeout(function(){
      toast("Caught: Hookfin!","Always slipping in a breath late, sea-green as hook-light. Greta pays ◆256 — or bake it with brineplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch31)_onCatch31(caught,zone);
};

/* ---------- the Still Water: the twenty-third verse ----------
   On the twenty-third listening, with the whole chord heard
   again, the twenty-second verse answered again, and the
   Unhung silenced, the stillness asks for the answer in
   hook order — above, prism, gale, tide, the hook over the
   lintel before the weather, and the rest left hanging by the door. Listening,
   not killing; the mystery deepens and holds. */
var stillVerse23=null,stillVerse23Cooldown=0;
function stillVerse23Done(){return num("#stillVerse23Cycle")===ngCycle31()+1}
function stillVerse23Ready(){
  return ngCycle31()>=22&&L.chordWhole&&L.chordWhole()&&flag("stillVerse22Met")&&
    num("#stillVerse22Cycle")===ngCycle31()+1&&flag("hookmereBoss")&&!stillVerse23Done();
}
var NOTE_ANSWER23=[
  {id:"above",label:"Answer with the above note first — the hook over the lintel, first light before the weather.",color:"#ffd98a",freq:1046},
  {id:"prism",label:"Answer with the prism note — light through wet oilskin, the guest seen before the greeting.",color:"#a8e0c8",freq:784},
  {id:"gale",label:"Answer with the gale note — the wind shaking the eaves, the coat still hanging for the latecomer.",color:"#7ad8a8",freq:587},
  {id:"tide",label:"Answer with the tide note last — G, low in the hall, the sea dripping from the hem.",color:"#3aa8d8",freq:392}];
function stillVerse23Hook(hook){
  var want=NOTE_ANSWER23[hook];
  var options=NOTE_ANSWER23.filter(function(n,i){return i!==hook}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(hook+31))%7)-((b.freq*(hook+31))%7)});
  return{who:"The Still Water",text:hook===0?
    "The water is listening in four notes, in hook order — and the rest it is not asking for. Answer the four the way the hook shore answers a chart: above first, captain, the hook over the lintel before the weather, and leave the rest hanging by the door. The crew holds its breath in harmony, left hanging by the door.":
    "Note "+(hook+1)+" of four, in hook order. The stillness leans closer, the way a harbor leans toward a bell it has heard twenty-two times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(hook>=3){setTimeout(function(){stillVerse23Finale()},60);return null}
          setTimeout(function(){scene([stillVerse23Hook(hook+1)])},60);
          return["True, in hook order. The ring under the Gullwing brightens at the edges, like a chart learning what it left hanging by the door."];
        }
        setTimeout(function(){scene([stillVerse23Hook(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a door-hook rung in the twenty-second listening's order. Maren, quietly: “Above, prism, gale, tide, captain. Hook order — the lintel first, and the rest left hanging by the door. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse22(){
  if(stillVerse23||!stillVerse23Ready())return false;
  stillVerse23={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the twenty-third verse is this listening's answer; the earlier
     verses will keep the hook left ready for another listening */
  setNum("#leviathanCycle",ngCycle31()+1);
  setNum("#stillVerse23Visits",num("#stillVerse23Visits")+1);
  [392,587,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a twenty-third time — not calm, still, the way a room goes still when someone in it starts listening for the twenty-third time. The Gullwing's wake stops braiding, left hanging by the door. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left hanging by the door around them."},
    {who:"Maren Quill",text:"Captain. I charted this water twenty-two times and called the chart finished twenty-two times. The twenty-third listening disagrees, in sea-green ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave drying by the fire, for whoever comes in soaked after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in hook order. Whatever it is, it listened to the whole chord twenty-two times and would like to hear it the way the hook shore hears a chart. On purpose. From us."}];
  if(flag("hookmereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in hook order. Some audiences are not announced to. Some audiences are answered — twenty-two times, and left the keeping of the hook of their own."});
  lines.push(stillVerse23Hook(0));
  scene(lines);
  return true;
}
function stillVerse23Finale(){
  scene([
    {who:"The Still Water",text:"Above. Prism. Gale. Tide. The four rings under the Gullwing close into one, left hanging by the door, and the rest stay open, left hanging by the door, the way a coat stays hanging after the guest has come in. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard twenty-two times."},
    {who:"The Listener",text:"...You hear it too, then. Twenty-two times. Not waking. Not sleeping. Listening back — and now, keeping the hook ready for whoever comes in dripping. Little sword-bearer. Little crew. When the chart runs out a twenty-third time, what will you leave drying by the fire for whoever comes in soaked after you, the hook left ready and the mat left out beside it? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the twenty-third time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse23Withdraw()},50);return null}},
      {label:"Leave it on the hook, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse23Complete("keptonhook")},50);return null}},
      {label:"“Our names, captain and crew, left hanging by the door.”",
       effect:function(){setTimeout(function(){stillVerse23Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse23Complete("silence")},50);return null}}]}]);
}
function stillVerse23Withdraw(){
  stillVerse23=null;stillVerse23Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, left hanging by the door. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the twenty-third time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the hook and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In hook order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse23Complete(how){
  var first=!flag("stillVerse23Met");
  setFlag("stillVerse23Met");
  setNum("#stillVerse23Cycle",ngCycle31()+1);
  setNum("#stillVerse23Answer",how==="keptonhook"?1:how==="names"?2:3);
  stillVerse23={t:0,phase:"afterglow"};
  var gold=first?4750:2375;
  gainGold(gold,ship.x,ship.y);gainXp(first?800:400,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff31(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff31("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.twentythirdVerse=true;
    rewardLine=" The Twenty-third Verse is yours — MENU → GEAR.";
  }
  if(how==="keptonhook")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,1046,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#2f8a76",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptonhook:[{who:"The Still Water",text:"Four notes go into the keeping of the hook in Maren's careful hand, and the rest stays lit, together, left hanging by the door — and under the hull, vast and unhurried, something harmonizes around the gap, the way a sea-green porch swing harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirty-one shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the hook in Maren's careful hand — captain and crew, berth by berth, left hanging by the door — and under the hull, vast and unhurried, something harmonizes, left hanging by the door, the way a twenty-third keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirty-one shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, left hanging by the door, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, thirty-one shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — twenty-three times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the hook keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in hook order, and it asked us a question back, and nobody can prove a word of it. Maud's door. Clover's door. Odette's door. Miriam's table. Bess's kettle. Sera's table. Mira Solace's table. Odile's table. Alba's table. Berta's table. Mabel's table. Hazel's table. Briar's table. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Twenty-two times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE TWENTY-THIRD VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse23Ready=stillVerse23Ready;
L.startStillVerse22=startStillVerse22;
L.stillVerse23State=function(){return stillVerse23};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc31=0;
var _updatePlayer31=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the thirty-first shore's road, like
     every other shore's: door-hooks sleep again, the
     Unhung sleeps again. The keeping of the hook itself —
     stillVerse22Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#hookmereCycleSeen")!==ngCycle31()){
    setNum("#hookmereCycleSeen",ngCycle31());
    ["hookmereVisited","enteredHook","echoesHookDone","hookmereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoHookLo",0);setNum("#echoHookMid",0);setNum("#echoHookHi",0);
  }
  if(stillVerse23Cooldown>0)stillVerse23Cooldown-=dt;
  if(stillVerse23&&stillVerse23.phase==="afterglow"){
    stillVerse23.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#2f8a76",3,1.2,1.1,.1,-.6);
    if(stillVerse23.t>26)stillVerse23=null;
  }
  /* the twenty-third verse takes this listening's Still Water once
     the twenty-second verse has been answered again */
  if(stillVerse23Ready()&&stillVerse23Cooldown<=0&&!stillVerse23&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse22();
  }
  _updatePlayer31(dt);
  if(!P.started)return;
  tickAcc31+=dt;
  if(tickAcc31>=.5){
    tickAcc31=0;
    /* a twentieth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch18=Math.round(num("#rematch20RaceActive"));
    if(activeRematch18>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH20_LADDER[activeRematch18-1];
      setNum("#rematch20RaceActive",0);
      restoreRematch17Speed();
      if(rung&&num("#raceWins")>num("#rematch20RaceWins0")){
        var firstWin=!rematch20Won(rung.id);
        if(firstWin){
          setFlag("rematch20Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(66,P.x,P.y);
          aff31("Wren Halloway",1);
          if(rung.id==="odessa")aff31("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Twentieth Rematch Season",text:"Rung "+activeRematch18+" of "+REMATCH20_LADDER.length+" chalks itself in sea-green and sandstone: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch20Count()+" / "+REMATCH20_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("TWENTIETH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch18+" / "+REMATCH20_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("TWENTIETH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best, hook left ready.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("TWENTIETH SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now, hook left ready. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a twentieth time in order */
    if(rematch20Count()>=REMATCH20_LADDER.length&&!flag("rematch20LadderDone")&&!uiOpen){
      setFlag("rematch20LadderDone");
      P.ownedGear.twentiethSeasonPennant=true;
      aff31("Odessa Rusk",3);aff31("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Twentieth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a twentieth time in order on newer water. The Twentieth Season Pennant flies, sea-green and sandstone, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the twentieth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, left hanging by the door.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE TWENTIETH SEASON","The Twentieth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter twenty-two, complete: six afternoons */
    if(leave22Count()>=6&&!flag("leave22Done")&&!uiOpen){
      setFlag("leave22Done");
      P.ownedGear.twentysecondAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter twenty-two",text:"A hooklight terrace, a wovenlight terrace, a steplight terrace, a wovenlight terrace, a wovenlight terrace, and a hook green — six afternoons, twenty-two chapters each, every choice landed kindly on the hook shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twenty-second Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left hanging by the door."}],
        function(){updateObjective();
          toast("THE TWENTY-FIRST AFTERNOON","All six chapter-twenty-two shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal twenty-first chapters, complete: five matters, witnessed */
    if(personal21Count()>=5&&!flag("personal21Done")&&!uiOpen){
      setFlag("personal21Done");
      P.ownedGear.twentyfirstChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, twenty-first chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, twenty chapters each, every choice landed kindly on the hook shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twenty-first Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left hanging by the door."}],
        function(){updateObjective();
          toast("THE TWENTIETH CHAPTER","All five twenty-first chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse22Met")&&!flag("hookmereVisited")&&
         !flag("hookmereAnnounced")&&P.mode==="sail"){
        setFlag("hookmereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the east water beyond Vesperine and Tablemere, past the old chart's edge, the hook current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Hookmere, the Shore of What Was Left Hanging. Thirty-first shore. Hooklight terraces, brineplum rows, and a deep of twenty-three door-hooks."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave hanging by the door, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels with the hook left ready. And captain: chapter twenty-two of shore leave and our twenty-first chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse23Ready()&&num("#stillVerse23AnnouncedCycle")!==ngCycle31()+1&&
               P.mode==="sail"){
        setNum("#stillVerse23AnnouncedCycle",ngCycle31()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a twenty-third time — warm, if a stillness can be warm. The whole chord is whole a twenty-third time, the twenty-second verse answered again, and something under that stillness is listening for the twenty-third verse, in hook order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer left hanging by the door. Together, as always. Quietly. In hook order."}],
          function(){updateObjective()});
      }else if(flag("rematch19LadderDone")&&!flag("rematch20Announced")&&
               P.mode==="sail"){
        setFlag("rematch20Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten nineteen times, and every rival on the board wants a twentieth season! The twentieth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Matmere, and Hookmere, Gullwing. I go last, obviously, on hook water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
