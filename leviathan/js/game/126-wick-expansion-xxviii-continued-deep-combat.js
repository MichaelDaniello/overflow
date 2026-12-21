/* Leviathan game script 126 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXVIII, continued — Deep combat, crew shore
   leave chapter nineteen, crew personal quests eighteenth chapters,
   the seventeenth rematch season against the whole rival
   roster, and the twentieth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff28(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed28(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle28(){return L.ngCycle?L.ngCycle():0}
function odessaSettled28(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint28(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined28(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled28();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled28();
}

/* ---------- combat: kinds, the Unsheltered, Twentieth Keeping -- */
var KIND28=L.kind28;
function addKind28(kind,map,x,y,scale){
  var base=(kind==="porchwraith"||kind==="unsheltered")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="porchwraith"?360:380)*(scale||1));
  return e;
}
var bossWarnAt28=0;
var _damageEnemy28=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unsheltered"&&!flag("echoesPorchDone")){
    if(performance.now()-bossWarnAt28>4000){
      bossWarnAt28=performance.now();
      toast("It does not stir",
        "The Unsheltered sleeps until the twenty porch-lamps stand lit together — seven porches down, nearest six untouched.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy28(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unsheltered"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNSHELTERED OPENS THE TWENTIETH KEEPING":"THE UNSHELTERED CRACKS LIKE SLATEBLUE",
          frac>0.5?"Porch wraiths answer the twentieth keeping!":"One more breath, captain — finish the twentieth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#4a7ab8",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind28("porchwraith","porchdeep",14,10,1.3);
          addKind28("porchwraith","porchdeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy28=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND28[e.kind]){
    var k=KIND28[e.kind];
    e.dead=e.kind==="unsheltered"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#4a7ab8":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"eaveplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unsheltered"&&!flag("porchmereBoss")){
      setFlag("porchmereBoss");
      aff28("Wren Halloway",3);aff28("Maren Quill",3);aff28("Tova Renn",2);aff28("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff28("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unsheltered",text:"...THE DOOR... IS... UNLATCHED... IN THE DOOR-UNLATCHED SHORE... THE TWENTIETH KEEPING... IS... WHOLE..."},
        {who:"The Porchward Deep",text:"The great slateblue of its body cracks along a seam of slatestone, and the inside of the keeping of the porch lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, slateblue light, and one new shore left on the porch in slateblue ink, in sight of Windowmere's lit windows and Port Serein's saltglass."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next, in what was left with the door unlatched — and in what was left with the porch light on. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Twenty-eight shores, six berths, one chord, heard nineteen times. There is one verse left, little sword-bearer: the Still Water is listening for it, in porch order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Porch Orb, captain, and the Twentieth Keeping Blade — then Agnes's door, Miriam's table, Bess's kettle, Mira Solace's table, Odile's table, Alba's table, Berta's table, Mabel's table, Hazel's table, Briar's table, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-seventh dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, DOOR UNLATCHED","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door — and the keeping of the porch around them, announced in slateblue ink.",7600)})},600);
    }
    return;
  }
  _killEnemy28(e);
};
var _castSpell28=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="porch"){_castSpell28();return}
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
      damageEnemy(e,Math.round(rand(90,104))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#4a7ab8",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(40);restoreMp(19);
  if(L.addCharge)L.addCharge(12);
  toast("THE TWENTIETH KEEPING","Everything left on the porch shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unsheltered sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova28={phase:"idle",t:3,x:0,y:0};
var _updateEnemies28=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unsheltered"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesPorchDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unsheltered"&&e.hp>0&&!flag("echoesPorchDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies28(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova28.phase="idle";nova28.t=3;return}
  nova28.t-=dt;
  if(nova28.phase==="idle"&&nova28.t<=0){
    nova28.phase="warn";nova28.t=1.15;
    nova28.x=P.x;nova28.y=P.y;
    dmgNumber(nova28.x,nova28.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova28.phase==="warn"&&nova28.t<=0){
    nova28.phase="idle";nova28.t=rand(3.4,4.8);
    spawnBurst(nova28.x,nova28.y-.4,"#4a7ab8",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova28.x,nova28.y)<1.9){
      hurtPlayer(rand(58,70),nova28.x,nova28.y);
      toast("The twentieth keeping lands!","It has your address, captain — and the porch light is on. Keep moving.");
    }else dmgNumber(nova28.x,nova28.y-1.8,"missed","xp");
  }
};
L.nova27State=function(){return nova28};
var _openChest28=openChest;
openChest=function(c){
  if((c.loot.orb==="porch"||c.loot.gear==="twentiethKeepingBlade")&&!flag("echoesPorchDone")){
    SFX.deny();
    showDialogue("The porch reliquary",["No lock, no keyhole — twenty porch-lamp-shaped hollows in the lid, slateblue and slatestone. The porch-lamps are waiting to be lit together, seven porches at a time."]);
    return;
  }
  _openChest28(c);
};

/* Odessa answers the Unsheltered too */
var ally28=null,ally27CooldownUntil=0,ally27Summoned=false;
function bossNear28(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unsheltered"||e.map!==P.map||e.hp<=0||!flag("echoesPorchDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa28=L.summonOdessa;
function summonOdessa28(){
  var boss=bossNear28();
  if(!boss||!flag("rivalAlly"))return _summonOdessa28();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally28){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally27Summoned||performance.now()<ally27CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally27Summoned=true;
  ally27CooldownUntil=performance.now()+90000;
  var odessa=npcNamed28("Odessa Rusk");
  ally28={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a28",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally28.x,ally28.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,104+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unsheltered. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa28;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear28()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa28();
  }
},true);
var _ensureHUD28=ensureHUD;
ensureHUD=function(){
  _ensureHUD28();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden27Hook){
    b.dataset.warden27Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear28()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa28();
      }
    },true);
  }
};
L.ally27State=function(){return ally28};
L.bossNear28=bossNear28;

/* the full crew, left on the porch: the Twentieth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="twentiethkeeping"}))
  L.combos.push({id:"twentiethkeeping",name:"The Twentieth Keeping",crew:"the full crew",cost:90,color:"#4a7ab8",
    desc:"Six berths, one keeping of the porch shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("porchmereBoss")&&odessaSettled28()},
    hint:"Silence the Unsheltered below Porchmere, with Odessa settled one way or the other."});
function twentiethKeepingSelected28(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="twentiethkeeping"&&sel.unlocked());
}
function triggerTwentiethKeeping28(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="twentiethkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the twentieth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(88,100))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(30);
  toast("THE TWENTIETH KEEPING","Six berths, one keeping of the porch: “The porch light on — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo28=L.triggerCombo;
L.triggerCombo=function(){
  if(twentiethKeepingSelected28())return triggerTwentiethKeeping28();
  return _triggerCombo28();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&twentiethKeepingSelected28()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentiethKeeping28();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&twentiethKeepingSelected28()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentiethKeeping28();
  }
},true);

/* ---------- crew shore leave, chapter nineteen ----------
   The crew, ashore a nineteenth time, further along still: each
   scene asks for chapter eighteen first, and pays regard for
   having come back eighteen times. */
var SHORE_LEAVE19=[
  {id:"wren_porchmere",x:83.5,y:105.5,crew:"Wren Halloway",needs:"leave18_wren_latchmere",
   needsWhere:"Wren on the Latchmere latchlight terrace",
   label:"Shore leave XIX: Wren, porchlight terrace",
   lines:function(){return[
     {who:"Porch terrace, Porchmere",text:"Wren is haggling with Selma over eaveplums with the seriousness of a treaty negotiation. Selma is losing on purpose. Some things travel every shore, and chapter nineteen is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter nineteen rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — twenty-eight shores, and this one is in sight of Windowmere's lit windows and Port Serein's saltglass. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆70)",
        effect:function(){
          if(P.gold<70)return["Your purse disagrees. Selma presses two eaveplums on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Eaveplums, somehow)"];
          P.gold-=70;if(P.inv.eaveplum!=null)P.inv.eaveplum+=3;aff28("Wren Halloway",2);updateHUD();
          return["Selma wraps the basket like a christening. Wren eats a eaveplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter nineteen.” (+3 Eaveplums)"]}},
       {label:"“Race you to the porch-lamps. Loser carries the plums.”",
        effect:function(){aff28("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The porch shore applauds nobody in particular."]}},
       {label:"Sit by the porchlight terrace and watch the light keep the porch light on a while.",
        effect:function(){aff28("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, rainfoam, a pool holding dusk at noon, and Porchmere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Twenty-eight shores. So are we.”"]}}]}]}},
  {id:"maren_latchmere",x:52.5,y:71.5,crew:"Maren Quill",needs:"leave18_maren_tablemere",
   needsWhere:"Maren ashore in chapter eighteen",
   label:"Shore leave XIX: Maren, Latchmere terrace",
   lines:function(){return[
     {who:"Latchlight terrace, Latchmere",text:"Maren is copying the amberglass rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, eighteen chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the south water between Port Serein and Windowmere that nobody charted at all, because it was left on the porch. Progress, captain. What does the deep sound like to you, here, in the slateblue?",choice:[
       {label:"“Like a question, finally answered back. Nineteen times.”",
        effect:function(){aff28("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in porch order. That's the whole arrangement, left on the porch.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff28("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, nineteen place-settings, twenty porch-lamps. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff28("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The amberglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_tablemere",x:113.5,y:61.5,crew:"Tova Renn",needs:"leave18_tova_kettlemere",
   needsWhere:"Tova ashore in chapter eighteen",
   label:"Shore leave XIX: Tova, Tablemere south terrace",
   lines:function(){return[
     {who:"Linenlight terrace, Tablemere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a nineteenth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter nineteen?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff28("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Bess says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the kettle on.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff28("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, the amberglass keeps set, and now the slateblue keeps lit.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff28("Tova Renn",1);healPlayer(28);
          return["Steamlight turns. Kettle sings. Some shore leave is just being warm, together, in the steam."]}}]}]}},
  {id:"briony_latchmere",x:43.5,y:72.5,crew:"Ser Briony Hart",needs:"leave18_briony_tablemere",
   needsWhere:"Briony ashore in chapter eighteen",
   label:"Shore leave XIX: Briony, Latchmere green",
   lines:function(){return[
     {who:"Latchlight terrace, Latchmere",text:"Briony stands below the door-latches with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter nineteen."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the amberglass kept it set, and the slateblue keeps it lit. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff28("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the porch rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept warm. Kept set.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff28("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, slateblue, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff28("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The porch rows pretend not to witness it, and fail, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_latchmere",x:40.5,y:72.5,crew:"Odessa Rusk",needs:"leave18_odessa_tablemere",
   needsWhere:"Odessa ashore in chapter eighteen",
   label:"Shore leave XIX: Odessa, Latchmere terrace",
   lines:function(){return[
     {who:"Latchlight terrace, Latchmere",text:"Odessa Rusk is leaving a chart with a door unlatched with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, eighteen chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter nineteen: no tolls, no duels, no charting anything that hums — except this shore, which the deep left with the door unlatched for us, and the one in the south water between Port Serein and Windowmere, which it left with the porch light on. Miriam's kitchen is arguing with the latchlight terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Miriam's rules.”",
        effect:function(){aff28("Odessa Rusk",2);healPlayer(30);
          return["Latchfin, eaveplum, two crews arguing about whose captain eats first until Miriam settles it with a spoon and leaves the count with a door unlatched. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept set.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff28("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tess taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the amberglass.",
        effect:function(){aff28("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the amberglass of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_porchmere",x:79.5,y:105.5,crew:"the full crew",needs:"leave18_crew_latchmere",
   needsWhere:"the full crew on the Latchmere latch green",
   label:"Shore leave XIX: the full crew, porchlight green",
   lines:function(){return[
     {who:"Porch green, Porchmere",text:"Six mugs from Agnes, slateblue pools holding dusk at noon, eaveplums on the terrace wall, and the Porchward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the porch, with Windowmere's lit windows on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, with the door unlatched, and left on the porch. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff28("Wren Halloway",2);aff28("Maren Quill",1);aff28("Tova Renn",1);aff28("Ser Briony Hart",1);aff28("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Door lit,” Odessa adds, and raises her mug to the porch shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, twenty-eight shores' worth of nerve.”",
        effect:function(){aff28("Tova Renn",2);aff28("Ser Briony Hart",1);aff28("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, slateblue, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the porch part of the chart.",
        effect:function(){aff28("Maren Quill",2);aff28("Wren Halloway",1);aff28("Odessa Rusk",1);
          return["“To the keeping of the porch,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Nell definitely taught them that."]}}]}]}}
];
SHORE_LEAVE19.forEach(function(sl){
  clearPoint28(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined28(sl.crew)){
        showDialogue("Shore leave, chapter nineteen",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter nineteen",[
          "Chapter nineteen asks for chapter eighteen first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave19_"+sl.id)){
        showDialogue("Shore leave, chapter nineteen",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave19_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave19=SHORE_LEAVE19;
function leave19Count(){
  return SHORE_LEAVE19.filter(function(sl){return flag("leave19_"+sl.id)}).length;
}
L.leave19Count=leave19Count;

/* ---------- crew personal quests, eighteenth chapters ----------
   Each asks for the seventeenth chapter first, begins where that
   choice landed on Latchmere, and resolves on Porchmere, the
   twenty-eighth shore. Stage rides the same q.talk counter:
   32 = seventeenth chapter done, 33 = eighteenth begun, 34 =
   eighteenth done. Odessa's eighteenth chapter asks for her
   Latchmere shore leave and rides its own counter (29/30/31),
   so her seventeenth chapter is never un-written. */
function personal18Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff28(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff28(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff28(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff28(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff28(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff28(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL18=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Porch Welcome",gear:"wrenPorch",
   start:{x:39.5,y:73.5,label:"Personal XVIII: Wren, Latchmere dock"},
   resolve:{x:71.5,y:105.5,label:"Personal XVIII: Wren, Porchmere dock"}},
   personal18Lines("Wren Halloway","Latchmere dock, the Shore of the Door Left Unlatched","Porchmere dock, the Shore of What Was Left on the Porch",
    ["Wren is turning a slateblue bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, a later, and a door unlatched. The handwriting is hers, left on the porch. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore in the south water between Port Serein and Windowmere that exists because the deep asked what we would leave with the porch light on, and Agnes keeps the porch light on for sailors coming home late. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes late after. Will you take me to Porchmere?",
     "“Porchmere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Porchmere dock, captain, by the porch stones. Ask me there — and mean it.”",
     "“What door does a scout leave?”",
     "“An lit one, finally.” She grins, wobbly at the edges. “Porchmere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the slateblue a while first.",
     "Gulls, slateblue light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Porchmere, then. When you're ready. I almost am.”"],
    ["Porch terraces, slateblue pools, and Wren reading a slateblue bell-token aloud to the middle sea. The porch rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Porchmere watching.",
     "...Huh. Left properly, I think. Captain — what does it say, for the record? I wrote it three ways and Agnes refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Porch Welcome — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Porchmere, for whoever sails home late.”",
     "She sets it by Agnes's door, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenPorch","Wren's Porch Welcome")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Porch Atlas",gear:"marenPorchAtlas",
   start:{x:43.5,y:71.5,label:"Personal XVIII: Maren, Latchmere terrace"},
   resolve:{x:75.5,y:103.5,label:"Personal XVIII: Maren, Porchmere terrace"}},
   personal18Lines("Maren Quill","Latchlight terrace, Latchmere","Porchlight terrace, Porchmere",
    ["Maren is copying the finished keeping of the unlatched door into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next and keeping-after-next in a careful hand. After it, one more page — left on the porch in slateblue ink that is not hers, with a shore in the south water between Port Serein and Windowmere.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, the keeping-after-next for one after that, and the unlatched door for one after that. Now the deep has left my atlas left on the porch. Ambrose Thatch keeps the porchwright's bothy on Porchmere. I want the atlas finished properly — lanternwright to porchwright. Will you take me?",
     "“Porchmere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Porchlight terrace, captain. Lantern lit, chart open, keeping of the porch coming. That's the whole arrangement.”",
     "“Ready to be left on the porch by the deep?”",
     "“The rule was a keeper stays.” She looks at the slateblue ink, then at you. “Then a captain asked, ten times. Porchmere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The slateblue ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the porch, and the last margin.”"],
    ["Ambrose Thatch's porch-cloth covers the terrace stones, slateblue ink and white saltglass in a careful hand. Maren opens the atlas to the porch page and waits, pen ready, lantern lit against a keeping of the porch that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one porch line. What do I write under Porchmere?",
     "“Here be listening — left on the porch, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, left on the porch.' Ambrose pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be latch, if you sail it right.”",
     "“Latch.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the porch from inside it, in sight of Windowmere's lit windows and Port Serein's saltglass. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the porch is the later crew's,” Maren says, smiling."],
    "marenPorchAtlas","Maren's Porch Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Porch Spring",gear:"tovaPorchSpring",
   start:{x:44.5,y:75.5,label:"Personal XVIII: Tova, Latchmere south terrace"},
   resolve:{x:76.5,y:107.5,label:"Personal XVIII: Tova, Porchmere south terrace"}},
   personal18Lines("Tova Renn","South terrace, Latchmere","South terrace, Porchmere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in slateblue light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the porch.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, my after at Aftermere, my place set at Tablemere, and my door unlatched here, captain. Now I want the porch shore: slateblue pool, porch rows, no ice anywhere in the story. Porchmere. Will you take me?",
     "“Porchmere's slateblue pool. Warmest keeping of the porch we know.”",
     "“Porch shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the porch does it with me.” She grins into the steam. “Porchmere, captain. Defrosting in the south water between Port Serein and Windowmere this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, slateblue light, twelve notes breathing in. “Porchmere next, captain. The slateblue pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, eaveplums on the wall, porch rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the porch, entirely.",
     "Ask me properly, captain. Warm water, porch shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the porch.”",
     "“Staying by choice is different.” She raises a mug Agnes left on the stones. “Agnes says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the porch light on to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, slateblue light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the porch."],
    "tovaPorchSpring","Tova's Porch Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Porch Standard",gear:"brionyPorchStandard",
   start:{x:45.5,y:74.5,label:"Personal XVIII: Briony, Latchmere green"},
   resolve:{x:77.5,y:106.5,label:"Personal XVIII: Briony, Porchmere green"}},
   personal18Lines("Ser Briony Hart","Latch green, Latchmere","Porch green, Porchmere",
    ["Briony is reading the slateblue terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a slateblue ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the nineteenth note itself. Now there is a twenty-eighth shore keeping the keeping of the porch in porch-lamps, in the south water between Port Serein and Windowmere, and a herald should announce her crew there too — properly, within sight of Windowmere's lit windows and Port Serein's saltglass. Will you take me?",
     "“Porchmere's slateblue green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Porch green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, left on the porch.” No deliberation at all. “Six berths, twenty-eight shores, one chord. Porch green, captain. Let the keeping of the porch hear it.”",
     "Watch the slateblue a while first.",
     "Slateblue, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Porchmere, and an announcement in the south water between Port Serein and Windowmere.”"],
    ["Porch terraces, white saltglass, and the porch rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the porch itself. Who are we, for the record — left on the porch?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, twenty-eight shores, one chord — together, as always!” She ties the slateblue ribbon to your satchel.",
     "“Listeners. Above, below, and left on the porch, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Porchmere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, in the keeping of the unlatched door, and in the keeping of the porch, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, left on the porch!” The banners at home will hear about this. So will the keeping of the porch."],
    "brionyPorchStandard","Briony's Porch Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Porch Berth",gear:"odessaPorchBerth",
   start:{x:38.5,y:71.5,label:"Personal XVIII: Odessa, Latchmere dock"},
   resolve:{x:70.5,y:103.5,label:"Personal XVIII: Odessa, Porchmere dock"}},
   personal18Lines("Captain Odessa Rusk","Latchmere dock, the Shore of the Door Left Unlatched","Porchmere dock, the Shore of What Was Left on the Porch",
    ["Odessa Rusk is leaving a chart with a door unlatched with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and left on the porch.",
     "A personal matter, Gullwing, which I do not have, officially, eighteenth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a porch shore in the south water between Port Serein and Windowmere with a porchwright's bothy, and Ambrose Thatch will witness a porch berth properly. Will you take me to Porchmere and watch me claim it?",
     "“Porchmere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Porchmere dock, captain, by the porch stones. Ask me there — and mean it. Manners impeccable, keeping of the porch otherwise.”",
     "“What does a captain claim, eighteenth chapter?”",
     "“Her own keeping of the porch, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Porchmere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the slateblue. “Porchmere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Porch terraces, slateblue pools, and Captain Odessa Rusk claiming her own porch berth under her own nameplate, witnessed by Ambrose Thatch, two crews, and every gull in the south water between Port Serein and Windowmere. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Ambrose refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Porch Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and left on the porch.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the porch. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the porch itself. “Captain, crew, rival, ally — left on the porch, and mine.” The gulls applaud. Nell definitely taught them that."],
    "odessaPorchBerth","Odessa's Porch Berth"))
];
function personal18Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal18SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal18Need(q){return q.id==="odessa"?29:35}
function personal18Begun(q){return q.id==="odessa"?30:36}
function personal18DoneStage(q){return q.id==="odessa"?31:37}
PERSONAL18.forEach(function(q){
  clearPoint28(q.start.x,q.start.y);
  clearPoint28(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal18Stage(q);
      if(!crewJoined28(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for an eighteenth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for an eighteenth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave19_odessa_latchmere")){
        showDialogue(q.title,["A eighteenth chapter waits here, captain — but Odessa's Latchmere shore leave comes first. Take the afternoon with her on the porchlight terrace, chapter nineteen of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal18Need(q)){
        showDialogue(q.title,["A eighteenth chapter waits here, captain — but the seventeenth comes first. See "+q.crew.split(" ")[0]+"'s seventeenth personal matter through on Latchmere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal18DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the porch. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal18Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Porchmere — "+q.resolve.label.replace("Personal XVIII: ","")+". The memory builds, like a chart, left on the porch."]);
        return;
      }
      personal18SetStage(q,personal18Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal18Stage(q);
      if(!crewJoined28(q.crew)||st<personal18Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the eighteenth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XVIII: ","")+"."]);
        return;
      }
      if(st>=personal18DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the porch. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal18SetStage(q,personal18DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests18=PERSONAL18;
L.personal18Stage=function(id){
  var q=PERSONAL18.filter(function(x){return x.id===id})[0];
  return q?personal18Stage(q):0;
};
function personal18Count(){
  return PERSONAL18.filter(function(q){
    return personal18Stage(q)>=personal18DoneStage(q)}).length;
}
L.personal18Count=personal18Count;

/* ---------- two new routes, and the bay re-buoyed ----------
   Porchmere stands in water older routes sailed through, so
   those buoys move to open water in this layer — same route
   ids, same pars, no rival left rounding a terrace. */
if(L.races){
  var rebuoy={latermere:[[104,104],[76,111],[44,104]],
    longreturnmere:[[142,102],[112,108],[82,98],[64,58]],
    homemere:[[142,102],[112,108],[82,98],[44,94],[18,80]],
    windowmere:[[142,102],[112,108],[82,98],[44,94],[18,80]]};
  L.races.forEach(function(r){if(rebuoy[r.id])r.buoys=rebuoy[r.id]});
  if(!L.races.some(function(r){return r.id==="porchmere"}))
    L.races.push({id:"porchmere",name:"Latchmere → Porchmere (the Porch Crossing)",from:"latchmere",to:"porchmere",
      buoys:[[52,88],[56,94],[64,100]],rival:"Captain Odessa Rusk",speed:10.8,par:42,prize:3900,
      known:function(){return flag("porchmereVisited")},
      gate:"Nineteenth-verse water — stand on Porchmere first, in the south sea."});
  if(!L.races.some(function(r){return r.id==="longporchmere"}))
    L.races.push({id:"longporchmere",name:"Porchmere → Gulvane (the Long Porch Run)",from:"porchmere",to:"harbor",
      buoys:[[64,100],[56,88],[60,64]],rival:"Bex, first mate of the Knife",speed:10.9,par:38,prize:3800,
      known:function(){return flag("porchmereVisited")},
      gate:"Nineteenth-verse water — stand on Porchmere first, in the south sea."});
}

/* ---------- the seventeenth rematch season ----------
   The whole roster is beaten sixteen times; now every rival on
   the board wants a seventeenth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH17_LADDER=[
  {id:"pell",name:"Old Pell",route:"tablemere",boost:.46,prize:1400,
   line:"Seventeenth season, allegedly retired. Kettlemere to Tablemere, captain, and the place-settings are watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longtablemere",boost:.41,prize:1600,
   line:"Tablemere to Gulvane, Gullwing, the Long Set-Table Run. Buoys in order. No cutting the table water."},
  {id:"odo",name:"Captain Odo Marr",route:"latchmere",boost:.36,prize:1800,
   line:"Tablemere to Latchmere, captain, and a coin left for safe returns. Buoys in order. The door-latches are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longlatchmere",boost:.31,prize:1950,
   line:"Latchmere to Gulvane, Gullwing, the Long Unlatched-Door Run. Buoys in order. Mind the latch margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"porchmere",boost:.26,prize:2250,
   line:"Latchmere to Porchmere, charter water, captain. Buoys in order. The court will hear about this either way, and Agnes will have the porch light on."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longporchmere",boost:.20,prize:2850,
   line:"Captain's orders, Gullwing: seventeenth season, race you proper, no quarter, supper after. The long porch run, home from between Port Serein and Windowmere. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"porchmere",boost:.14,prize:3700,
   line:"The seventeenth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Latchmere to Porchmere, the Porch Crossing, on porch water, faster than Corin ran it. Manners impeccable — canvas otherwise."}];
function rematch17Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch17Won(id){return flag("rematch17Win_"+id)}
function rematch17Count(){
  return REMATCH17_LADDER.filter(function(r){return rematch17Won(r.id)}).length;
}
function rematch17Unlocked(i){
  return flag("rematch16LadderDone")&&(i===0||rematch17Won(REMATCH17_LADDER[i-1].id));
}
function restoreRematch16Speed(){
  REMATCH17_LADDER.forEach(function(rung){
    var r=rematch17Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch16(i){
  var rung=REMATCH17_LADDER[i],route=rematch17Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Seventeenth Rematch Season",text:"A race is already on the water, captain. The season keeps the porch light on — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch17Unlocked(i)){
    scene([{who:"The Seventeenth Rematch Season",text:flag("rematch16LadderDone")?
      "That rung is covered, captain: beat "+REMATCH17_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The sixteenth-season board is chalked but covered, captain: beat the whole rival roster in the sixteenth rematch season first — Pell to Odessa herself — and every rival on the board will want a seventeenth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Seventeenth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch17RaceActive",i+1);
  setNum("#rematch17RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch17RaceActive",0);
    restoreRematch16Speed();
    return false;
  }
  setTimeout(function(){
    toast("SEVENTEENTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH17_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch16Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Seventeenth Rematch Season",text:"A race is already on the water, captain. The season keeps the porch light on — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch16LadderDone")){
    scene([
      {who:"The Seventeenth Rematch Season",text:"The sixteenth-season board is chalked but covered, captain: beat the whole rival roster in the sixteenth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a seventeenth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all sixteen times first, Gullwing. Then we queue up to lose to you properly a seventeenth time, one rung at a time, and I insist on going last, on porch water. Manners.”"}]);
    return;
  }
  var lines=["The seventeenth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a seventeenth time, pays the Seventeenth Season Pennant. Odessa's final waits on Porchmere — nineteenth-verse water.",
    "Rungs beaten: "+rematch17Count()+" / "+REMATCH17_LADDER.length];
  REMATCH17_LADDER.forEach(function(rung,i){
    var route=rematch17Route(rung);
    lines.push((rematch17Won(rung.id)?"⚓ ":rematch17Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch17Won(rung.id)?" · beaten":
      rematch17Unlocked(i)?" · uncovered":" · beat "+REMATCH17_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH17_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch17Won(rung.id)?" · beaten again for pride":"")+
        (rematch17Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch17Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH17_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch16(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps the porch light on.”"]}});
  scene([{who:"The Seventeenth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:62.5,r:2.6,label:"The Seventeenth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch16Ladder()}},
  {map:"world",x:51.5,y:75.5,r:2.6,label:"The Seventeenth Rematch Season board — Latchmere",verb:"READ",
   fn:function(){openRematch16Ladder()}},
  {map:"world",x:82.5,y:107.5,r:2.6,label:"The Seventeenth Rematch Season board — Porchmere",verb:"READ",
   fn:function(){openRematch16Ladder()}},
  {map:"world",x:76.5,y:101.5,r:2.3,label:"The Shore-to-Shore Regatta board — Porchmere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:83.5,y:106.5,r:2.3,label:"The Regatta Season ladder — Porchmere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint28(59.5,62.5);clearPoint28(51.5,75.5);clearPoint28(82.5,107.5);
clearPoint28(76.5,101.5);clearPoint28(83.5,106.5);
L.rematch17Ladder=REMATCH17_LADDER;
L.openRematch16Ladder=openRematch16Ladder;
L.startRematch16=startRematch16;
L.rematch17Count=rematch17Count;
L.rematch17Unlocked=rematch17Unlocked;

/* rainfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO28=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere","cargoSomedaymere","cargoWelcomemere","cargoReturnmere","cargoHomemere","cargoWindowmere","cargoTablemere","cargoPorchmere","cargoPorchmere"];
var _buyEntry28=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO28.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO28.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry28(e);
};
/* porchfin run slateblue off the Porchmere dock */
var _onCatch28=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="porchmere"&&caught!=="porchfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.porchfin=(P.inv.porchfin||0)+1;
    caught="porchfin";
    setTimeout(function(){
      toast("Caught: Porchfin!","Always slipping in a breath late, slateblue as porch light. Selma pays ◆206 — or bake it with eaveplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch28)_onCatch28(caught,zone);
};

/* ---------- the Still Water: the twentieth verse ----------
   On the twentieth listening, with the whole chord heard
   again, the nineteenth verse answered again, and the
   Unsheltered silenced, the stillness asks for the answer in
   porch order — above, tide, gale, prism, the porch light
   left on before the knock, and the rest left on the porch. Listening,
   not killing; the mystery deepens and holds. */
var stillVerse20=null,stillVerse20Cooldown=0;
function stillVerse20Done(){return num("#stillVerse20Cycle")===ngCycle28()+1}
function stillVerse20Ready(){
  return ngCycle28()>=19&&L.chordWhole&&L.chordWhole()&&flag("stillVerse19Met")&&
    num("#stillVerse19Cycle")===ngCycle28()+1&&flag("porchmereBoss")&&!stillVerse20Done();
}
var NOTE_ANSWER20=[
  {id:"above",label:"Answer with the above note first — the porch light left on, first light over the steps for whoever comes in out of the rain.",color:"#ffd98a",freq:1046},
  {id:"tide",label:"Answer with the tide note — G, low in the hall, boots by the door and the kettle on.",color:"#3aa8d8",freq:392},
  {id:"gale",label:"Answer with the gale note — the rain shaking the eaves, the swing still moving for the latecomer.",color:"#7ad8a8",freq:587},
  {id:"prism",label:"Answer with the prism note last — light through wet slateblue, the guest seen before the greeting.",color:"#8ab8e8",freq:784}];
function stillVerse20Step(step){
  var want=NOTE_ANSWER20[step];
  var options=NOTE_ANSWER20.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in porch order — and the rest it is not asking for. Answer the four the way the porch shore answers a chart: above first, captain, the porch light left on before the knock, and leave the rest on the porch. The crew holds its breath in harmony, left on the porch.":
    "Note "+(step+1)+" of four, in porch order. The stillness leans closer, the way a harbor leans toward a bell it has heard nineteen times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse20Finale()},60);return null}
          setTimeout(function(){scene([stillVerse20Step(step+1)])},60);
          return["True, in porch order. The ring under the Gullwing brightens at the edges, like a chart learning what it left on the porch."];
        }
        setTimeout(function(){scene([stillVerse20Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a porch-lamp rung in the nineteenth listening's order. Maren, quietly: “Above, tide, gale, prism, captain. Porch order — the light first, and the rest left on the porch. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse19(){
  if(stillVerse20||!stillVerse20Ready())return false;
  stillVerse20={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the twentieth verse is this listening's answer; the earlier
     verses will keep the porch light on for another listening */
  setNum("#leviathanCycle",ngCycle28()+1);
  setNum("#stillVerse20Visits",num("#stillVerse20Visits")+1);
  [392,587,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a twentieth time — not calm, still, the way a room goes still when someone in it starts listening for the twentieth time. The Gullwing's wake stops braiding, left on the porch. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left on the porch around them."},
    {who:"Maren Quill",text:"Captain. I charted this water nineteen times and called the chart finished nineteen times. The twentieth listening disagrees, in slateblue ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave on the porch, for whoever comes in out of the rain after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in porch order. Whatever it is, it listened to the whole chord nineteen times and would like to hear it the way the porch shore hears a chart. On purpose. From us."}];
  if(flag("porchmereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in porch order. Some audiences are not announced to. Some audiences are answered — nineteen times, and left the keeping of the porch of their own."});
  lines.push(stillVerse20Step(0));
  scene(lines);
  return true;
}
function stillVerse20Finale(){
  scene([
    {who:"The Still Water",text:"Above. Tide. Gale. Prism. The four rings under the Gullwing close into one, left on the porch, and the rest stay open, left on the porch, the way a slateblue porch swing stays moving after the guest has come in. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard nineteen times."},
    {who:"The Listener",text:"...You hear it too, then. Twenty times. Not waking. Not sleeping. Listening back — and now, keeping the porch ready for whoever comes in out of the rain. Little sword-bearer. Little crew. When the chart runs out a twentieth time, what will you leave on the step for whoever comes up it after you, the porch light on and the door unlatched beside it? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the twentieth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse20Withdraw()},50);return null}},
      {label:"Leave it on the porch, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse20Complete("keptonporch")},50);return null}},
      {label:"“Our names, captain and crew, left on the porch.”",
       effect:function(){setTimeout(function(){stillVerse20Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse20Complete("silence")},50);return null}}]}]);
}
function stillVerse20Withdraw(){
  stillVerse20=null;stillVerse20Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, left on the porch. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the twentieth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the porch and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In porch order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse20Complete(how){
  var first=!flag("stillVerse20Met");
  setFlag("stillVerse20Met");
  setNum("#stillVerse20Cycle",ngCycle28()+1);
  setNum("#stillVerse20Answer",how==="keptonporch"?1:how==="names"?2:3);
  stillVerse20={t:0,phase:"afterglow"};
  var gold=first?4200:2100;
  gainGold(gold,ship.x,ship.y);gainXp(first?720:360,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff28(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff28("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.twentiethVerse=true;
    rewardLine=" The Twentieth Verse is yours — MENU → GEAR.";
  }
  if(how==="keptonporch")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,1046,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#4a7ab8",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptonporch:[{who:"The Still Water",text:"Four notes go into the keeping of the porch in Maren's careful hand, and the rest stays lit, together, left on the porch — and under the hull, vast and unhurried, something harmonizes around the gap, the way a slateblue porch swing harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-eight shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the porch in Maren's careful hand — captain and crew, berth by berth, left on the porch — and under the hull, vast and unhurried, something harmonizes, left on the porch, the way a twentieth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-eight shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, left on the porch, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, twenty-eight shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — twenty times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the porch keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in porch order, and it asked us a question back, and nobody can prove a word of it. Agnes's door. Miriam's table. Bess's kettle. Sera's table. Mira Solace's table. Odile's table. Alba's table. Berta's table. Mabel's table. Hazel's table. Briar's table. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Twenty times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE TWENTIETH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse20Ready=stillVerse20Ready;
L.startStillVerse19=startStillVerse19;
L.stillVerse20State=function(){return stillVerse20};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc28=0;
var _updatePlayer28=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the twenty-eighth shore's road, like
     every other shore's: porch-lamps sleep again, the
     Unsheltered sleeps again. The keeping of the porch itself —
     stillVerse19Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#porchmereCycleSeen")!==ngCycle28()){
    setNum("#porchmereCycleSeen",ngCycle28());
    ["porchmereVisited","enteredPorch","echoesPorchDone","porchmereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoPorchLo",0);setNum("#echoPorchMid",0);setNum("#echoPorchHi",0);
  }
  if(stillVerse20Cooldown>0)stillVerse20Cooldown-=dt;
  if(stillVerse20&&stillVerse20.phase==="afterglow"){
    stillVerse20.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#4a7ab8",3,1.2,1.1,.1,-.6);
    if(stillVerse20.t>26)stillVerse20=null;
  }
  /* the twentieth verse takes this listening's Still Water once
     the nineteenth verse has been answered again */
  if(stillVerse20Ready()&&stillVerse20Cooldown<=0&&!stillVerse20&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse19();
  }
  _updatePlayer28(dt);
  if(!P.started)return;
  tickAcc28+=dt;
  if(tickAcc28>=.5){
    tickAcc28=0;
    /* a seventeenth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch15=Math.round(num("#rematch17RaceActive"));
    if(activeRematch15>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH17_LADDER[activeRematch15-1];
      setNum("#rematch17RaceActive",0);
      restoreRematch16Speed();
      if(rung&&num("#raceWins")>num("#rematch17RaceWins0")){
        var firstWin=!rematch17Won(rung.id);
        if(firstWin){
          setFlag("rematch17Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(66,P.x,P.y);
          aff28("Wren Halloway",1);
          if(rung.id==="odessa")aff28("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Seventeenth Rematch Season",text:"Rung "+activeRematch15+" of "+REMATCH17_LADDER.length+" chalks itself in slateblue and slatestone: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch17Count()+" / "+REMATCH17_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("SEVENTEENTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch15+" / "+REMATCH17_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("SEVENTEENTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best, porch light on.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("SEVENTEENTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now, porch light on. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a seventeenth time in order */
    if(rematch17Count()>=REMATCH17_LADDER.length&&!flag("rematch17LadderDone")&&!uiOpen){
      setFlag("rematch17LadderDone");
      P.ownedGear.seventeenthSeasonPennant=true;
      aff28("Odessa Rusk",3);aff28("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Seventeenth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a seventeenth time in order on newer water. The Seventeenth Season Pennant flies, slateblue and slatestone, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the seventeenth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, left on the porch.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE SEVENTEENTH SEASON","The Seventeenth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter nineteen, complete: six afternoons */
    if(leave19Count()>=6&&!flag("leave19Done")&&!uiOpen){
      setFlag("leave19Done");
      P.ownedGear.nineteenthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter nineteen",text:"A porchlight terrace, a latchlight terrace, a linenlight terrace, a latch green, a latchlight terrace, and a porch green — six afternoons, nineteen chapters each, every choice landed kindly on the porch shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Nineteenth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left on the porch."}],
        function(){updateObjective();
          toast("THE NINETEENTH AFTERNOON","All six chapter-nineteen shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal eighteenth chapters, complete: five matters, witnessed */
    if(personal18Count()>=5&&!flag("personal18Done")&&!uiOpen){
      setFlag("personal18Done");
      P.ownedGear.eighteenthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, eighteenth chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, eighteen chapters each, every choice landed kindly on the porch shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Eighteenth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left on the porch."}],
        function(){updateObjective();
          toast("THE EIGHTEENTH CHAPTER","All five eighteenth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse19Met")&&!flag("porchmereVisited")&&
         !flag("porchmereAnnounced")&&P.mode==="sail"){
        setFlag("porchmereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the south sea between Port Serein and Windowmere, below Vharune, the porch current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Porchmere, the Shore of What Was Left on the Porch. Twenty-eightth shore. Porchlight terraces, eaveplum rows, and a deep of twenty porch-lamps."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave on the porch, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels with the porch light on. And captain: chapter nineteen of shore leave and our eighteenth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse20Ready()&&num("#stillVerse20AnnouncedCycle")!==ngCycle28()+1&&
               P.mode==="sail"){
        setNum("#stillVerse20AnnouncedCycle",ngCycle28()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a twentieth time — warm, if a stillness can be warm. The whole chord is whole a twentieth time, the nineteenth verse answered again, and something under that stillness is listening for the twentieth verse, in porch order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer left on the porch. Together, as always. Quietly. In porch order."}],
          function(){updateObjective()});
      }else if(flag("rematch16LadderDone")&&!flag("rematch17Announced")&&
               P.mode==="sail"){
        setFlag("rematch17Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten sixteen times, and every rival on the board wants a seventeenth season! The seventeenth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Latchmere, and Porchmere, Gullwing. I go last, obviously, on porch water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
