/* Leviathan game script 116 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXVI, continued — Deep combat, crew shore
   leave chapter seventeen, crew personal quests sixteenth chapters,
   the fifteenth rematch season against the whole rival
   roster, and the eighteenth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff26(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed26(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle26(){return L.ngCycle?L.ngCycle():0}
function odessaSettled26(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint26(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined26(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled26();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled26();
}

/* ---------- combat: kinds, the Unseated, Eighteenth Keeping -- */
var KIND26=L.kind26;
function addKind26(kind,map,x,y,scale){
  var base=(kind==="tablewraith"||kind==="unseated")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="tablewraith"?340:360)*(scale||1));
  return e;
}
var bossWarnAt26=0;
var _damageEnemy26=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unseated"&&!flag("echoesTableDone")){
    if(performance.now()-bossWarnAt26>4000){
      bossWarnAt26=performance.now();
      toast("It does not stir",
        "The Unseated sleeps until the eighteen place-settings stand set together — five seats down, nearest four untouched.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy26(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unseated"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNSEATED OPENS THE EIGHTEENTH KEEPING":"THE UNSEATED CRACKS LIKE OPAL GLASS",
          frac>0.5?"Table wraiths answer the eighteenth keeping!":"One more breath, captain — finish the eighteenth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#c86a7a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind26("tablewraith","tabledeep",14,10,1.3);
          addKind26("tablewraith","tabledeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy26=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND26[e.kind]){
    var k=KIND26[e.kind];
    e.dead=e.kind==="unseated"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#c86a7a":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"tablefig":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unseated"&&!flag("tablemereBoss")){
      setFlag("tablemereBoss");
      aff26("Wren Halloway",3);aff26("Maren Quill",3);aff26("Tova Renn",2);aff26("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff26("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unseated",text:"...A PLACE... IS... SET... IN THE TABLE-SET SHORE... THE EIGHTEENTH KEEPING... IS... WHOLE..."},
        {who:"The Tableward Deep",text:"The great porcelain of its body cracks along a seam of linenstone, and the inside of the keeping of the set table lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, and one new shore with a place set at the table in porcelain ink, in sight of Vesperine's duskglass and Cindermere's kiln smoke."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next — and in what was with a place set at the table. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Twenty-six shores, six berths, one chord, heard seventeen times. There is one verse left, little sword-bearer: the Still Water is listening for it, in table order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Table Orb, captain, and the Eighteenth Keeping Blade — then Cora's table, Bess's kettle, Mira Solace's table, Odile's table, Alba's table, Berta's table, Mabel's table, Hazel's table, Briar's table, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-fifth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, SET AT TABLE","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the kettle-warmth — and the keeping of the set table around them, announced in porcelain ink.",7600)})},600);
    }
    return;
  }
  _killEnemy26(e);
};
var _castSpell26=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="table"){_castSpell26();return}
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
      damageEnemy(e,Math.round(rand(86,100))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#c86a7a",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(38);restoreMp(18);
  if(L.addCharge)L.addCharge(12);
  toast("THE EIGHTEENTH KEEPING","Everything with a place set at the table shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unseated sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova26={phase:"idle",t:3,x:0,y:0};
var _updateEnemies26=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unseated"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesTableDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unseated"&&e.hp>0&&!flag("echoesTableDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies26(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova26.phase="idle";nova26.t=3;return}
  nova26.t-=dt;
  if(nova26.phase==="idle"&&nova26.t<=0){
    nova26.phase="warn";nova26.t=1.15;
    nova26.x=P.x;nova26.y=P.y;
    dmgNumber(nova26.x,nova26.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova26.phase==="warn"&&nova26.t<=0){
    nova26.phase="idle";nova26.t=rand(3.4,4.8);
    spawnBurst(nova26.x,nova26.y-.4,"#c86a7a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova26.x,nova26.y)<1.9){
      hurtPlayer(rand(55,67),nova26.x,nova26.y);
      toast("The eighteenth keeping lands!","It has your address, captain — with a place set at the table. Keep moving.");
    }else dmgNumber(nova26.x,nova26.y-1.8,"missed","xp");
  }
};
L.nova26State=function(){return nova26};
var _openChest26=openChest;
openChest=function(c){
  if((c.loot.orb==="table"||c.loot.gear==="eighteenthKeepingBlade")&&!flag("echoesTableDone")){
    SFX.deny();
    showDialogue("The table reliquary",["No lock, no keyhole — eighteen setting-shaped hollows in the lid, porcelain and linenstone. The place-settings are waiting to be set together, five seats at a time."]);
    return;
  }
  _openChest26(c);
};

/* Odessa answers the Unseated too */
var ally26=null,ally26CooldownUntil=0,ally26Summoned=false;
function bossNear26(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unseated"||e.map!==P.map||e.hp<=0||!flag("echoesTableDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa26=L.summonOdessa;
function summonOdessa26(){
  var boss=bossNear26();
  if(!boss||!flag("rivalAlly"))return _summonOdessa26();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally26){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally26Summoned||performance.now()<ally26CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally26Summoned=true;
  ally26CooldownUntil=performance.now()+90000;
  var odessa=npcNamed26("Odessa Rusk");
  ally26={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a26",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally26.x,ally26.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,100+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unseated. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa26;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear26()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa26();
  }
},true);
var _ensureHUD26=ensureHUD;
ensureHUD=function(){
  _ensureHUD26();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden26Hook){
    b.dataset.warden26Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear26()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa26();
      }
    },true);
  }
};
L.ally26State=function(){return ally26};
L.bossNear26=bossNear26;

/* the full crew, with a place set at the table: the Eighteenth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="eighteenthkeeping"}))
  L.combos.push({id:"eighteenthkeeping",name:"The Eighteenth Keeping",crew:"the full crew",cost:90,color:"#c86a7a",
    desc:"Six berths, one keeping of the set table shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("tablemereBoss")&&odessaSettled26()},
    hint:"Silence the Unseated below Tablemere, with Odessa settled one way or the other."});
function eighteenthKeepingSelected26(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="eighteenthkeeping"&&sel.unlocked());
}
function triggerEighteenthKeeping26(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="eighteenthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the eighteenth keeping for when it counts.");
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
  toast("THE EIGHTEENTH KEEPING","Six berths, one keeping of the set table: “A place set — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo26=L.triggerCombo;
L.triggerCombo=function(){
  if(eighteenthKeepingSelected26())return triggerEighteenthKeeping26();
  return _triggerCombo26();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&eighteenthKeepingSelected26()){
    e.preventDefault();e.stopPropagation();audio();triggerEighteenthKeeping26();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&eighteenthKeepingSelected26()){
    e.preventDefault();e.stopPropagation();audio();triggerEighteenthKeeping26();
  }
},true);

/* ---------- crew shore leave, chapter seventeen ----------
   The crew, ashore a seventeenth time, further along still: each
   scene asks for chapter sixteen first, and pays regard for
   having come back sixteen times. */
var SHORE_LEAVE17=[
  {id:"wren_tablemere",x:121.5,y:59.5,crew:"Wren Halloway",needs:"leave16_wren_kettlemere",
   needsWhere:"Wren on the Kettlemere steamlight terrace",
   label:"Shore leave XVII: Wren, linenlight terrace",
   lines:function(){return[
     {who:"Table terrace, Tablemere",text:"Wren is haggling with Anselm over tablefigs with the seriousness of a treaty negotiation. Anselm is losing on purpose. Some things travel every shore, and chapter seventeen is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter seventeen rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — twenty-six shores, and this one is in sight of Vesperine's duskglass and Cindermere's kiln smoke. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆70)",
        effect:function(){
          if(P.gold<70)return["Your purse disagrees. Anselm presses two tablefigs on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Tablefigs, somehow)"];
          P.gold-=70;if(P.inv.tablefig!=null)P.inv.tablefig+=3;aff26("Wren Halloway",2);updateHUD();
          return["Anselm wraps the basket like a christening. Wren eats a tablefig walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter seventeen.” (+3 Tablefigs)"]}},
       {label:"“Race you to the place-settings. Loser carries the plums.”",
        effect:function(){aff26("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The table-set shore applauds nobody in particular."]}},
       {label:"Sit by the linenlight terrace and watch the light keep a place set a while.",
        effect:function(){aff26("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, table smoke, a pool holding stars at noon, and Tablemere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Twenty-six shores. So are we.”"]}}]}]}},
  {id:"maren_kettlemere",x:49.5,y:100.5,crew:"Maren Quill",needs:"leave16_maren_windowmere",
   needsWhere:"Maren ashore in chapter sixteen",
   label:"Shore leave XVII: Maren, Kettlemere terrace",
   lines:function(){return[
     {who:"Steamlight terrace, Kettlemere",text:"Maren is copying the copperglass rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, sixteen chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the east water between Vesperine and the Cindermere Coast that nobody charted at all, because it was with a place set at the table. Progress, captain. What does the deep sound like to you, here, in the porcelain?",choice:[
       {label:"“Like a question, finally answered back. Sixteen times.”",
        effect:function(){aff26("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in kept-after-next order. That's the whole arrangement, with a place set at the table.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff26("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, eighteen place-settings. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff26("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The porcelain pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_windowmere",x:94.5,y:104.5,crew:"Tova Renn",needs:"leave16_tova_homemere",
   needsWhere:"Tova ashore in chapter sixteen",
   label:"Shore leave XVII: Tova, Windowmere south terrace",
   lines:function(){return[
     {who:"Windowlight terrace, Windowmere",text:"Tova is teaching the window-light to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a seventeenth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter seventeen?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff26("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Alba says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept next.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff26("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, and now the porcelain keeps later.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff26("Tova Renn",1);healPlayer(28);
          return["Tomorrow meadow turns. Table sings. Some shore leave is just being warm, together, in the mint."]}}]}]}},
  {id:"briony_kettlemere",x:49.5,y:103.5,crew:"Ser Briony Hart",needs:"leave16_briony_windowmere",
   needsWhere:"Briony ashore in chapter sixteen",
   label:"Shore leave XVII: Briony, Kettlemere green",
   lines:function(){return[
     {who:"Steamlight terrace, Kettlemere",text:"Briony stands below the copper kettles with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter seventeen."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the porcelain kept it later, and the return kept it home. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff26("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the table rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept warm.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff26("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, porcelain, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff26("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The table rows pretend not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_kettlemere",x:42.5,y:102.5,crew:"Odessa Rusk",needs:"leave16_odessa_windowmere",
   needsWhere:"Odessa ashore in chapter sixteen",
   label:"Shore leave XVII: Odessa, Kettlemere terrace",
   lines:function(){return[
     {who:"Steamlight terrace, Kettlemere",text:"Odessa Rusk is leaving a chart with a kettle left on with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, sixteen chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter seventeen: no tolls, no duels, no charting anything that hums — except this shore, which the deep left kept return for us, and the one in the east water between Vesperine and the Cindermere Coast, which it left with a place set at the table. Mira Solace's kitchen is arguing with the porcelain terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Mira Solace's rules.”",
        effect:function(){aff26("Odessa Rusk",2);healPlayer(30);
          return["Laterfin, porcelainplum, two crews arguing about whose captain eats first until Mira Solace settles it with a spoon and leaves the count kept set at the table. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept warm.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff26("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tansy taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the porcelain.",
        effect:function(){aff26("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the porcelain of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_tablemere",x:115.5,y:59.5,crew:"the full crew",needs:"leave16_crew_kettlemere",
   needsWhere:"the full crew on the Kettlemere steamlight green",
   label:"Shore leave XVII: the full crew, linenlight green",
   lines:function(){return[
     {who:"Table green, Tablemere",text:"Six mugs from Cora, porcelain pools holding stars at noon, tablefigs on the terrace wall, and the Tableward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the set table, with Vesperine's duskglass on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, and with a place set at the table. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff26("Wren Halloway",2);aff26("Maren Quill",1);aff26("Tova Renn",1);aff26("Ser Briony Hart",1);aff26("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept warm,” Odessa adds, and raises her mug to the table-set shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, twenty-six shores' worth of nerve.”",
        effect:function(){aff26("Tova Renn",2);aff26("Ser Briony Hart",1);aff26("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, porcelain, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the table-set part of the chart.",
        effect:function(){aff26("Maren Quill",2);aff26("Wren Halloway",1);aff26("Odessa Rusk",1);
          return["“To the keeping of the set table,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Tess definitely taught them that."]}}]}]}}
];
SHORE_LEAVE17.forEach(function(sl){
  clearPoint26(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined26(sl.crew)){
        showDialogue("Shore leave, chapter seventeen",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter seventeen",[
          "Chapter seventeen asks for chapter sixteen first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave17_"+sl.id)){
        showDialogue("Shore leave, chapter seventeen",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave17_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave17=SHORE_LEAVE17;
function leave17Count(){
  return SHORE_LEAVE17.filter(function(sl){return flag("leave17_"+sl.id)}).length;
}
L.leave17Count=leave17Count;

/* ---------- crew personal quests, sixteenth chapters ----------
   Each asks for the fifteenth chapter first, begins where that
   choice landed on Kettlemere, and resolves on Tablemere, the
   twenty-sixth shore. Stage rides the same q.talk counter:
   30 = fifteenth chapter done, 31 = sixteenth begun, 32 = sixteenth
   done. Odessa's sixteenth chapter asks for her Kettlemere shore
   leave and rides its own counter, so her fifteenth chapter is
   never un-written. */
function personal16Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff26(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff26(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff26(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff26(crew,3);P.ownedGear[gearId]=true;gainXp(82,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff26(crew,3);P.ownedGear[gearId]=true;gainXp(82,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff26(crew,3);P.ownedGear[gearId]=true;gainXp(82,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL16=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Set Welcome",gear:"wrenTable",
   start:{x:36.5,y:102.5,label:"Personal XVI: Wren, Kettlemere dock"},
   resolve:{x:107.5,y:59.5,label:"Personal XVI: Wren, Tablemere dock"}},
   personal16Lines("Wren Halloway","Kettlemere dock, the Shore of the Kettle Left On","Tablemere dock, the Shore of the Place Set at the Table",
    ["Wren is turning a porcelain bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later. The handwriting is hers, with a place set at the table. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore in the east water between Vesperine and the Cindermere Coast that exists because the deep asked what we would leave set at the table, and Cora keeps a place set for sailors coming home hungry. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes next after. Will you take me to Tablemere?",
     "“Tablemere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Tablemere dock, captain, by the table stones. Ask me there — and mean it.”",
     "“What later does a scout leave?”",
     "“A lit one, finally.” She grins, wobbly at the edges. “Tablemere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the porcelain a while first.",
     "Gulls, porcelain light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Tablemere, then. When you're ready. I almost am.”"],
    ["Table terraces, porcelain pools, and Wren reading a porcelain bell-token aloud to the east sea. The table rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Tablemere watching.",
     "...Huh. Set properly, I think. Captain — what does it say, for the record? I wrote it three ways and Cora refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Set Welcome — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Tablemere, for whoever sails home hungry.”",
     "She sets it by Cora's table, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenTable","Wren's Set Welcome")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Set Atlas",gear:"marenTableAtlas",
   start:{x:40.5,y:100.5,label:"Personal XVI: Maren, Kettlemere terrace"},
   resolve:{x:111.5,y:57.5,label:"Personal XVI: Maren, Tablemere terrace"}},
   personal16Lines("Maren Quill","Steamlight terrace, Kettlemere","Linenlight terrace, Tablemere",
    ["Maren is copying the finished keeping-after-next into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next in a careful hand. After it, one more page — with a place set at the table in porcelain ink that is not hers, with a shore in the east water between Vesperine and the Cindermere Coast.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, and the keeping-after-next for one after that. Now the deep has left my atlas with a place set at the table. Felix Marrow keeps the tablewright's bothy on Tablemere. I want the atlas finished properly — lanternwright to tablewright. Will you take me?",
     "“Tablemere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Duskglass terrace, captain. Lantern lit, chart open, keeping of the set table coming. That's the whole arrangement.”",
     "“Ready to be left with a place set at the table by the deep?”",
     "“The rule was a keeper stays.” She looks at the porcelain ink, then at you. “Then a captain asked, nine times. Tablemere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The porcelain ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the set table, and the last margin.”"],
    ["Felix Marrow's table-cloth covers the terrace stones, porcelain ink and white saltglass in a careful hand. Maren opens the atlas to the table-set page and waits, pen ready, lantern lit against a keeping of the set table that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one table-set line. What do I write under Tablemere?",
     "“Here be listening — with a place set at the table, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, with a place set at the table.' Felix pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be table, if you sail it right.”",
     "“Table.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the set table from inside it, in sight of Vesperine's duskglass and Cindermere's kiln smoke. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the set table is the later crew's,” Maren says, smiling."],
    "marenTableAtlas","Maren's Set Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Set Spring",gear:"tovaTableSpring",
   start:{x:41.5,y:104.5,label:"Personal XVI: Tova, Kettlemere south terrace"},
   resolve:{x:112.5,y:61.5,label:"Personal XVI: Tova, Tablemere south terrace"}},
   personal16Lines("Tova Renn","South terrace, Kettlemere","South terrace, Tablemere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in porcelain light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the set table.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, and my after here, captain. Now I want the table-set shore: porcelain pool, table rows, no ice anywhere in the story. Tablemere. Will you take me?",
     "“Tablemere's porcelain pool. Warmest keeping of the set table we know.”",
     "“Kept-after-after shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the set table does it with me.” She grins into the steam. “Tablemere, captain. Defrosting in the east water between Vesperine and the Cindermere Coast this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, porcelain light, twelve notes breathing in. “Tablemere next, captain. The porcelain pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, tablefigs on the wall, table rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the set table, entirely.",
     "Ask me properly, captain. Warm water, table-set shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, table-set shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the set table.”",
     "“Staying by choice is different.” She raises a mug Cora left on the stones. “Mira Solace says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with a place set at the table to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, porcelain light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the set table."],
    "tovaTableSpring","Tova's Set Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Set Standard",gear:"brionyTableStandard",
   start:{x:42.5,y:103.5,label:"Personal XVI: Briony, Kettlemere green"},
   resolve:{x:113.5,y:60.5,label:"Personal XVI: Briony, Tablemere green"}},
   personal16Lines("Ser Briony Hart","Steamlight green, Kettlemere","Table green, Tablemere",
    ["Briony is reading the porcelain terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a porcelain ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the seventeenth note itself. Now there is a twenty-sixth shore keeping the keeping of the set table in place-settings, in the east water between Vesperine and the Cindermere Coast, and a herald should announce her crew there too — properly, within sight of Vesperine's duskglass and Cindermere's kiln smoke. Will you take me?",
     "“Tablemere's porcelain green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Duskglass green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, with a place set at the table.” No deliberation at all. “Six berths, twenty shores, one chord. Duskglass green, captain. Let the keeping of the set table hear it.”",
     "Watch the porcelain a while first.",
     "Duskglass, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Tablemere, and an announcement in the east water between Vesperine and the Cindermere Coast.”"],
    ["Table terraces, white saltglass, and the table rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the set table itself. Who are we, for the record — with a place set at the table?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, twenty-six shores, one chord — together, as always!” She ties the porcelain ribbon to your satchel.",
     "“Listeners. Above, below, and with a place set at the table, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Tablemere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, and in the keeping of the set table, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, with a place set at the table!” The banners at home will hear about this. So will the keeping of the set table."],
    "brionyTableStandard","Briony's Set Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Set Berth",gear:"odessaTableBerth",
   start:{x:35.5,y:100.5,label:"Personal XVI: Odessa, Kettlemere dock"},
   resolve:{x:106.5,y:57.5,label:"Personal XVI: Odessa, Tablemere dock"}},
   personal16Lines("Captain Odessa Rusk","Kettlemere dock, the Shore of the Kettle Left On","Tablemere dock, the Shore of the Place Set at the Table",
    ["Odessa Rusk is leaving a chart kept after next with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and with a place set at the table.",
     "A personal matter, Gullwing, which I do not have, officially, sixteenth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a table-set shore in the east water between Vesperine and the Cindermere Coast with a tablewright's bothy, and Felix Marrow will witness a table-set berth properly. Will you take me to Tablemere and watch me claim it?",
     "“Tablemere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Tablemere dock, captain, by the table stones. Ask me there — and mean it. Manners impeccable, keeping of the set table otherwise.”",
     "“What does a captain claim, sixteenth chapter?”",
     "“Her own keeping of the set table, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Tablemere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the porcelain. “Tablemere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Table terraces, porcelain pools, and Captain Odessa Rusk claiming her own table-set berth under her own nameplate, witnessed by Felix Marrow, two crews, and every gull in the east water between Vesperine and the Cindermere Coast. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Felix refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Set Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and with a place set at the table lit.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the set table. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the set table itself. “Captain, crew, rival, ally — with a place set at the table, and mine.” The gulls applaud. Tess definitely taught them that."],
    "odessaTableBerth","Odessa's Set Berth"))
];
function personal16Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal16SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal16Need(q){return q.id==="odessa"?24:30}
function personal16Begun(q){return q.id==="odessa"?25:31}
function personal16DoneStage(q){return q.id==="odessa"?26:32}
PERSONAL16.forEach(function(q){
  clearPoint26(q.start.x,q.start.y);
  clearPoint26(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal16Stage(q);
      if(!crewJoined26(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a sixteenth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a sixteenth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave17_odessa_kettlemere")){
        showDialogue(q.title,["A sixteenth chapter waits here, captain — but Odessa's Kettlemere shore leave comes first. Take the afternoon with her on the steamlight terrace, chapter seventeen of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal16Need(q)){
        showDialogue(q.title,["A sixteenth chapter waits here, captain — but the fifteenth comes first. See "+q.crew.split(" ")[0]+"'s fifteenth personal matter through on Kettlemere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal16DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the set table. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal16Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Tablemere — "+q.resolve.label.replace("Personal XVI: ","")+". The memory builds, like a chart, with a place set at the table."]);
        return;
      }
      personal16SetStage(q,personal16Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal16Stage(q);
      if(!crewJoined26(q.crew)||st<personal16Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the sixteenth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XVI: ","")+"."]);
        return;
      }
      if(st>=personal16DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the set table. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal16SetStage(q,personal16DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests16=PERSONAL16;
L.personal16Stage=function(id){
  var q=PERSONAL16.filter(function(x){return x.id===id})[0];
  return q?personal16Stage(q):0;
};
function personal16Count(){
  return PERSONAL16.filter(function(q){
    return personal16Stage(q)>=personal16DoneStage(q)}).length;
}
L.personal16Count=personal16Count;

/* ---------- two new routes on the return run ---------------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="tablemere"}))
    L.races.push({id:"tablemere",name:"Kettlemere → Tablemere (the Set-Table Crossing)",from:"kettlemere",to:"tablemere",
      buoys:[[54,90],[68,76],[84,64],[96,60]],rival:"Captain Odessa Rusk",speed:10.5,par:78,prize:3600,
      known:function(){return flag("tablemereVisited")},
      gate:"Seventeenth-verse water — stand on Tablemere first, in the east sea."});
  if(!L.races.some(function(r){return r.id==="longtablemere"}))
    L.races.push({id:"longtablemere",name:"Tablemere → Gulvane (the Long Set-Table Run)",from:"tablemere",to:"harbor",
      buoys:[[96,62],[82,62],[70,60]],rival:"Bex, first mate of the Knife",speed:10.6,par:42,prize:3500,
      known:function(){return flag("tablemereVisited")},
      gate:"Seventeenth-verse water — stand on Tablemere first, in the east sea."});
}

/* ---------- the fifteenth rematch season ----------
   The whole roster is beaten thirteen times; now every rival on
   the board wants a fifteenth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH15_LADDER=[
  {id:"pell",name:"Old Pell",route:"windowmere",boost:.44,prize:1200,
   line:"Fifteenth season, allegedly retired. Homemere to Windowmere, captain, and the window-lamps are watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longwindowmere",boost:.39,prize:1375,
   line:"Windowmere to Gulvane, Gullwing, the Long Home Run. Buoys in order. No cutting the window water."},
  {id:"odo",name:"Captain Odo Marr",route:"kettlemere",boost:.34,prize:1550,
   line:"Windowmere to Kettlemere, captain, and a coin left for safe returns. Buoys in order. The copper kettles are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longkettlemere",boost:.29,prize:1700,
   line:"Kettlemere to Gulvane, Gullwing, the Long Warm Run. Buoys in order. Mind the kettle margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"tablemere",boost:.24,prize:1975,
   line:"Kettlemere to Tablemere, charter water, captain. Buoys in order. The court will hear about this either way, and Cora will have a place set."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longtablemere",boost:.18,prize:2475,
   line:"Captain's orders, Gullwing: fifteenth season, race you proper, no quarter, supper after. The long set-table run, home from between Vesperine and the Cindermere Coast. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"tablemere",boost:.12,prize:3200,
   line:"The fifteenth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Kettlemere to Tablemere, the Set-Table Crossing, on table-set water, faster than Corin ran it. Manners impeccable — canvas otherwise."}];
function rematch15Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch15Won(id){return flag("rematch15Win_"+id)}
function rematch15Count(){
  return REMATCH15_LADDER.filter(function(r){return rematch15Won(r.id)}).length;
}
function rematch15Unlocked(i){
  return flag("rematch14LadderDone")&&(i===0||rematch15Won(REMATCH15_LADDER[i-1].id));
}
function restoreRematch14Speed(){
  REMATCH15_LADDER.forEach(function(rung){
    var r=rematch15Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch14(i){
  var rung=REMATCH15_LADDER[i],route=rematch15Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Fifteenth Rematch Season",text:"A race is already on the water, captain. The season keeps a place set — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch15Unlocked(i)){
    scene([{who:"The Fifteenth Rematch Season",text:flag("rematch14LadderDone")?
      "That rung is covered, captain: beat "+REMATCH15_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The fifteenth-season board is chalked but covered, captain: beat the whole rival roster in the fourteenth rematch season first — Pell to Odessa herself — and every rival on the board will want a fifteenth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Fifteenth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch15RaceActive",i+1);
  setNum("#rematch15RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch15RaceActive",0);
    restoreRematch14Speed();
    return false;
  }
  setTimeout(function(){
    toast("FIFTEENTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH15_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch14Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Fifteenth Rematch Season",text:"A race is already on the water, captain. The season keeps a place set — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch14LadderDone")){
    scene([
      {who:"The Fifteenth Rematch Season",text:"The fifteenth-season board is chalked but covered, captain: beat the whole rival roster in the fourteenth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a fifteenth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all fourteen times first, Gullwing. Then we queue up to lose to you properly a fifteenth time, one rung at a time, and I insist on going last, on table-set water. Manners.”"}]);
    return;
  }
  var lines=["The fifteenth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a fifteenth time, pays the Fifteenth Season Pennant. Odessa's final waits on Tablemere — seventeenth-verse water.",
    "Rungs beaten: "+rematch15Count()+" / "+REMATCH15_LADDER.length];
  REMATCH15_LADDER.forEach(function(rung,i){
    var route=rematch15Route(rung);
    lines.push((rematch15Won(rung.id)?"⚓ ":rematch15Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch15Won(rung.id)?" · beaten":
      rematch15Unlocked(i)?" · uncovered":" · beat "+REMATCH15_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH15_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch15Won(rung.id)?" · beaten again for pride":"")+
        (rematch15Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch15Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH15_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch14(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps a place set.”"]}});
  scene([{who:"The Fifteenth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:61.5,r:2.6,label:"The Fifteenth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch14Ladder()}},
  {map:"world",x:49.5,y:104.5,r:2.6,label:"The Fifteenth Rematch Season board — Kettlemere",verb:"READ",
   fn:function(){openRematch14Ladder()}},
  {map:"world",x:118.5,y:61.5,r:2.6,label:"The Fifteenth Rematch Season board — Tablemere",verb:"READ",
   fn:function(){openRematch14Ladder()}},
  {map:"world",x:121.5,y:56.5,r:2.3,label:"The Shore-to-Shore Regatta board — Tablemere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:121.5,y:60.5,r:2.3,label:"The Regatta Season ladder — Tablemere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint26(59.5,61.5);clearPoint26(49.5,104.5);clearPoint26(118.5,61.5);
clearPoint26(121.5,56.5);clearPoint26(121.5,60.5);
L.rematch15Ladder=REMATCH15_LADDER;
L.openRematch14Ladder=openRematch14Ladder;
L.startRematch14=startRematch14;
L.rematch15Count=rematch15Count;
L.rematch15Unlocked=rematch15Unlocked;

/* crumbfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO26=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere","cargoSomedaymere","cargoWelcomemere","cargoReturnmere","cargoHomemere","cargoWindowmere","cargoKettlemere","cargoTablemere"];
var _buyEntry26=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO26.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO26.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry26(e);
};
/* placefin run porcelain off the Tablemere dock */
var _onCatch26=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="tablemere"&&caught!=="placefin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.placefin=(P.inv.placefin||0)+1;
    caught="placefin";
    setTimeout(function(){
      toast("Caught: Placefin!","Always arriving a breath late, porcelain as table-set light. Anselm pays ◆182 — or bake it with tablefig.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch26)_onCatch26(caught,zone);
};

/* ---------- the Still Water: the eighteenth verse ----------
   On the eighteenth listening, with the whole chord heard
   again, the seventeenth verse answered again, and the
   Unseated silenced, the stillness asks for the answer in
   table order — prism, above, gale, tide, the guest before the grace
   words, and the rest left set at the table. Listening, not killing;
   the mystery deepens and holds. */
var stillVerse18=null,stillVerse18Cooldown=0;
function stillVerse18Done(){return num("#stillVerse18Cycle")===ngCycle26()+1}
function stillVerse18Ready(){
  return ngCycle26()>=17&&L.chordWhole&&L.chordWhole()&&flag("stillVerse17Met")&&
    num("#stillVerse17Cycle")===ngCycle26()+1&&flag("tablemereBoss")&&!stillVerse18Done();
}
var NOTE_ANSWER18=[
  {id:"prism",label:"Answer with the prism note first — light on the cloth, the guest seen before the grace.",color:"#e88aa0",freq:784},
  {id:"above",label:"Answer with the above note — first light over the linen, the chair pulled out.",color:"#ffd98a",freq:1046},
  {id:"gale",label:"Answer with the gale note — the door breathing open for whoever comes late.",color:"#7ad8a8",freq:587},
  {id:"tide",label:"Answer with the tide note last — G, low in the cup, poured for the empty place.",color:"#3aa8d8",freq:392}];
function stillVerse18Step(step){
  var want=NOTE_ANSWER18[step];
  var options=NOTE_ANSWER18.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in table order — and the rest it is not asking for. Answer the four the way the table-set shore answers a chart: prism first, captain, the guest before the grace, and leave the rest set. The crew holds its breath in harmony, with a place set at the table.":
    "Note "+(step+1)+" of four, in table order. The stillness leans closer, the way a harbor leans toward a bell it has heard seventeen times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse18Finale()},60);return null}
          setTimeout(function(){scene([stillVerse18Step(step+1)])},60);
          return["True, in table order. The ring under the Gullwing brightens at the edges, like a chart learning what it left with a place set at the table."];
        }
        setTimeout(function(){scene([stillVerse18Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a place-setting rung in the seventeenth listening's order. Maren, quietly: “Prism, above, gale, tide, captain. Table order — the guest first, and the rest left set at the table. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse17(){
  if(stillVerse18||!stillVerse18Ready())return false;
  stillVerse18={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the eighteenth verse is this listening's answer; the earlier
     verses will keep a place set for another listening */
  setNum("#leviathanCycle",ngCycle26()+1);
  setNum("#stillVerse18Visits",num("#stillVerse18Visits")+1);
  [392,587,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still an eighteenth time — not calm, still, the way a room goes still when someone in it starts listening for the eighteenth time. The Gullwing's wake stops braiding, with a place set at the table. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left with a place set at the table around them."},
    {who:"Maren Quill",text:"Captain. I charted this water seventeen times and called the chart finished seventeen times. The eighteenth listening disagrees, in porcelain ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave set at the table, with a place set, for whoever comes next after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in table order. Whatever it is, it listened to the whole chord seventeen times and would like to hear it the way the table-set shore hears a chart. On purpose. From us."}];
  if(flag("tablemereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in table order. Some audiences are not announced to. Some audiences are answered — seventeen times, and left the keeping of the set table of their own."});
  lines.push(stillVerse18Step(0));
  scene(lines);
  return true;
}
function stillVerse18Finale(){
  scene([
    {who:"The Still Water",text:"Prism. Above. Gale. Tide. The four rings under the Gullwing close into one, with a place set at the table, and the rest stay open, with a place set at the table, the way a porcelain stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard seventeen times."},
    {who:"The Listener",text:"...You hear it too, then. Eighteen times. Not waking. Not sleeping. Listening back — and now, keeping a place set for whoever comes next. Little sword-bearer. Little crew. When the chart runs out an eighteenth time, what will you leave with the door unlatched for whoever comes late after you, a place set and the kettle on beside it? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the eighteenth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse18Withdraw()},50);return null}},
      {label:"Leave a place set, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse18Complete("keptset")},50);return null}},
      {label:"“Our names, captain and crew, with a place set at the table.”",
       effect:function(){setTimeout(function(){stillVerse18Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse18Complete("silence")},50);return null}}]}]);
}
function stillVerse18Withdraw(){
  stillVerse18=null;stillVerse18Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, with a place set at the table. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the eighteenth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the set table and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In table-set order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse18Complete(how){
  var first=!flag("stillVerse18Met");
  setFlag("stillVerse18Met");
  setNum("#stillVerse18Cycle",ngCycle26()+1);
  setNum("#stillVerse18Answer",how==="keptset"?1:how==="names"?2:3);
  stillVerse18={t:0,phase:"afterglow"};
  var gold=first?3750:1875;
  gainGold(gold,ship.x,ship.y);gainXp(first?650:325,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff26(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff26("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.eighteenthVerse=true;
    rewardLine=" The Eighteenth Verse is yours — MENU → GEAR.";
  }
  if(how==="keptset")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,1046,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#c86a7a",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptset:[{who:"The Still Water",text:"Four notes go into the keeping of the set table in Maren's careful hand, and the rest stays with a place set at the table, together, with a place set at the table — and under the hull, vast and unhurried, something harmonizes around the gap, the way a porcelain harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-six shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the set table in Maren's careful hand — captain and crew, berth by berth, with a place set at the table — and under the hull, vast and unhurried, something harmonizes, with a place set at the table, the way an eighteenth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-six shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, with a place set at the table, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, twenty-six shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — eighteen times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the set table keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in table order, and it asked us a question back, and nobody can prove a word of it. Cora's table. Bess's kettle. Sera's table. Mira Solace's table. Odile's table. Alba's table. Berta's table. Mabel's table. Hazel's table. Briar's table. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Eighteen times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE EIGHTEENTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse18Ready=stillVerse18Ready;
L.startStillVerse17=startStillVerse17;
L.stillVerse18State=function(){return stillVerse18};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc26=0;
var _updatePlayer26=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the twenty-sixth shore's road, like
     every other shore's: place-settings sleep again, the
     Unseated sleeps again. The keeping of the set table itself —
     stillVerse17Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#tablemereCycleSeen")!==ngCycle26()){
    setNum("#tablemereCycleSeen",ngCycle26());
    ["tablemereVisited","enteredTable","echoesTableDone","tablemereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoTableLo",0);setNum("#echoTableHi",0);
  }
  if(stillVerse18Cooldown>0)stillVerse18Cooldown-=dt;
  if(stillVerse18&&stillVerse18.phase==="afterglow"){
    stillVerse18.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#c86a7a",3,1.2,1.1,.1,-.6);
    if(stillVerse18.t>26)stillVerse18=null;
  }
  /* the eighteenth verse takes this listening's Still Water once
     the seventeenth verse has been answered again */
  if(stillVerse18Ready()&&stillVerse18Cooldown<=0&&!stillVerse18&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse17();
  }
  _updatePlayer26(dt);
  if(!P.started)return;
  tickAcc26+=dt;
  if(tickAcc26>=.5){
    tickAcc26=0;
    /* a fifteenth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch13=Math.round(num("#rematch15RaceActive"));
    if(activeRematch13>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH15_LADDER[activeRematch13-1];
      setNum("#rematch15RaceActive",0);
      restoreRematch14Speed();
      if(rung&&num("#raceWins")>num("#rematch15RaceWins0")){
        var firstWin=!rematch15Won(rung.id);
        if(firstWin){
          setFlag("rematch15Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(64,P.x,P.y);
          aff26("Wren Halloway",1);
          if(rung.id==="odessa")aff26("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Fifteenth Rematch Season",text:"Rung "+activeRematch13+" of "+REMATCH15_LADDER.length+" chalks itself in porcelain and linenstone: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch15Count()+" / "+REMATCH15_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("FIFTEENTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch13+" / "+REMATCH15_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("FIFTEENTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps a place set your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("FIFTEENTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps a place set the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a fifteenth time in order */
    if(rematch15Count()>=REMATCH15_LADDER.length&&!flag("rematch15LadderDone")&&!uiOpen){
      setFlag("rematch15LadderDone");
      P.ownedGear.fifteenthSeasonPennant=true;
      aff26("Odessa Rusk",3);aff26("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Fifteenth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a fifteenth time in order on newer water. The Fifteenth Season Pennant flies, porcelain and linenstone, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the fifteenth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, with a place set at the table.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE FIFTEENTH SEASON","The Fifteenth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter seventeen, complete: six afternoons */
    if(leave17Count()>=6&&!flag("leave17Done")&&!uiOpen){
      setFlag("leave17Done");
      P.ownedGear.seventeenthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter seventeen",text:"A linenlight terrace, a porcelain terrace, a silver terrace, a tomorrow terrace, an east terrace, and a table green — six afternoons, seventeen chapters each, every choice landed kindly on the table-set shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Seventeenth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, with a place set at the table."}],
        function(){updateObjective();
          toast("THE SEVENTEENTH AFTERNOON","All six chapter-sixteen shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal sixteenth chapters, complete: five matters, witnessed */
    if(personal16Count()>=5&&!flag("personal16Done")&&!uiOpen){
      setFlag("personal16Done");
      P.ownedGear.sixteenthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, sixteenth chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, sixteen chapters each, every choice landed kindly on the table-set shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Sixteenth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, with a place set at the table."}],
        function(){updateObjective();
          toast("THE SIXTEENTH CHAPTER","All five sixteenth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse17Met")&&!flag("tablemereVisited")&&
         !flag("tablemereAnnounced")&&P.mode==="sail"){
        setFlag("tablemereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the east sea between Vesperine and the Cindermere Coast, off the mainland's south-east shore, the table current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Tablemere, the Shore of the Place Set at the Table. Twenty-sixth shore. Linenlight terraces, tablefig terraces, and a deep of eighteen place-settings."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave with a place set at the table, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels with a place set at the table. And captain: chapter seventeen of shore leave and our sixteenth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse18Ready()&&num("#stillVerse18AnnouncedCycle")!==ngCycle26()+1&&
               P.mode==="sail"){
        setNum("#stillVerse18AnnouncedCycle",ngCycle26()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still an eighteenth time — warm, if a stillness can be warm. The whole chord is whole an eighteenth time, the seventeenth verse answered again, and something under that stillness is listening for the eighteenth verse, in table order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer with a place set at the table. Together, as always. Quietly. In table-set order."}],
          function(){updateObjective()});
      }else if(flag("rematch14LadderDone")&&!flag("rematch15Announced")&&
               P.mode==="sail"){
        setFlag("rematch15Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten thirteen times, and every rival on the board wants a fifteenth season! The fifteenth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Kettlemere, and Tablemere, Gullwing. I go last, obviously, on table-set water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
