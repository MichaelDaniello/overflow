/* Leviathan game script 156 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXXIV, continued — Deep combat, crew shore
   leave chapter twenty-five, crew personal quests twenty-fourth chapters,
   the twenty-third rematch season against the whole rival
   roster, and the twenty-sixth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff34(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed34(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle34(){return L.ngCycle?L.ngCycle():0}
function odessaSettled34(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint34(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined34(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled34();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled34();
}

/* ---------- combat: kinds, the Unpoured, Twenty-sixth Keeping -- */
var KIND34=L.kind34;
function addKind34(kind,map,x,y,scale){
  var base=(kind==="cupwraith"||kind==="unpoured")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="cupwraith"?405:425)*(scale||1));
  return e;
}
var bossWarnAt34=0;
var _damageEnemy34=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unpoured"&&!flag("echoesCupDone")){
    if(performance.now()-bossWarnAt34>4000){
      bossWarnAt34=performance.now();
      toast("It does not stir",
        "The Unpoured sleeps until the twenty-six cups stand lit together — four cups toward the door and nine cups toward the hearth, nearest cups untouched.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy34(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unpoured"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNPOURED OPENS THE TWENTY-SIXTH KEEPING":"THE UNPOURED CRACKS LIKE GLAZE",
          frac>0.5?"Cup wraiths answer the twenty-sixth keeping!":"One more breath, captain — finish the twenty-sixth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#2e7a8a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind34("cupwraith","cupdeep",14,10,1.3);
          addKind34("cupwraith","cupdeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy34=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND34[e.kind]){
    var k=KIND34[e.kind];
    e.dead=e.kind==="unpoured"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#2e7a8a":"#fdf6ec",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"sipplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unpoured"&&!flag("cupmereBoss")){
      setFlag("cupmereBoss");
      aff34("Wren Halloway",3);aff34("Maren Quill",3);aff34("Tova Renn",2);aff34("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff34("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unpoured",text:"...THE CUP... IS... WARM... IN THE CUP SHORE... THE TWENTY-SIXTH KEEPING... IS... WHOLE..."},
        {who:"The Cupward Deep",text:"The great glaze of its body cracks along a seam of teakwood, and the inside of the keeping of the cup lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, porcelain light, and one new shore left filled within reach in glaze ink, in sight of Chairmere's honey."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next, in what was left with the door unlatched, in what was left with the porch light on, in what was left on the step, in what was left on the mat, in what was left hanging by the door, in what was left drying by the fire, in what was left pulled up by the fire — and in what was left filled within reach. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Thirty-four shores, six berths, one chord, heard twenty-five times. There is one verse left, little sword-bearer: the Still Water is listening for it, in cup order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Cup Orb, captain, and the Twenty-sixth Keeping Blade — then Ines's door, Marta's door, Petra's door, Maud's door, Miriam's table, Bess's kettle, Mira Solace's table, Odile's table, Alba's table, Berta's table, Mabel's table, Hazel's table, Briar's table, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the thirty-first dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, LEFT FILLED","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the step, keeping of the mat, keeping of the hook, keeping of the drying, keeping of the chair — and the keeping of the cup around them, announced in glaze ink.",7600)})},600);
    }
    return;
  }
  _killEnemy34(e);
};
var _castSpell34=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="cup"){_castSpell34();return}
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
      damageEnemy(e,Math.round(rand(122,136))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#2e7a8a",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(54);restoreMp(26);
  if(L.addCharge)L.addCharge(12);
  toast("THE TWENTY-SIXTH KEEPING","Everything left filled within reach shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unpoured sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova34={phase:"idle",t:3,x:0,y:0};
var _updateEnemies34=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unpoured"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesCupDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unpoured"&&e.hp>0&&!flag("echoesCupDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies34(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova34.phase="idle";nova34.t=3;return}
  nova34.t-=dt;
  if(nova34.phase==="idle"&&nova34.t<=0){
    nova34.phase="warn";nova34.t=1.15;
    nova34.x=P.x;nova34.y=P.y;
    dmgNumber(nova34.x,nova34.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova34.phase==="warn"&&nova34.t<=0){
    nova34.phase="idle";nova34.t=rand(3.4,4.8);
    spawnBurst(nova34.x,nova34.y-.4,"#2e7a8a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova34.x,nova34.y)<1.9){
      hurtPlayer(rand(80,94),nova34.x,nova34.y);
      toast("The twenty-sixth keeping lands!","It has your address, captain — and the cup is still warm. Keep moving.");
    }else dmgNumber(nova34.x,nova34.y-1.8,"missed","xp");
  }
};
L.nova33State=function(){return nova34};
var _openChest34=openChest;
openChest=function(c){
  if((c.loot.orb==="cup"||c.loot.gear==="twentysixthKeepingBlade")&&!flag("echoesCupDone")){
    SFX.deny();
    showDialogue("The cup reliquary",["No lock, no keyhole — twenty-six cup-shaped hollows in the lid, glaze and teakwood. The cups are waiting to be lit together, four cups toward the door and nine cups toward the hearth at a time."]);
    return;
  }
  _openChest34(c);
};

/* Odessa answers the Unpoured too */
var ally34=null,ally33CooldownUntil=0,ally33Summoned=false;
function bossNear34(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unpoured"||e.map!==P.map||e.hp<=0||!flag("echoesCupDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa34=L.summonOdessa;
function summonOdessa34(){
  var boss=bossNear34();
  if(!boss||!flag("rivalAlly"))return _summonOdessa34();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally34){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally33Summoned||performance.now()<ally33CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally33Summoned=true;
  ally33CooldownUntil=performance.now()+90000;
  var odessa=npcNamed34("Odessa Rusk");
  ally34={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a28",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally34.x,ally34.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,132+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(14);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unpoured. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa34;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear34()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa34();
  }
},true);
var _ensureHUD34=ensureHUD;
ensureHUD=function(){
  _ensureHUD34();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden33Chair){
    b.dataset.warden33Chair="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear34()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa34();
      }
    },true);
  }
};
L.ally33State=function(){return ally34};
L.bossNear34=bossNear34;

/* the full crew, left filled within reach: the Twenty-sixth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="twentysixthkeeping"}))
  L.combos.push({id:"twentysixthkeeping",name:"The Twenty-sixth Keeping",crew:"the full crew",cost:90,color:"#2e7a8a",
    desc:"Six berths, one keeping of the cup shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("cupmereBoss")&&odessaSettled34()},
    hint:"Silence the Unpoured below Cupmere, with Odessa settled one way or the other."});
function twentysixthKeepingSelected34(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="twentysixthkeeping"&&sel.unlocked());
}
function triggerTwentysixthKeeping34(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="twentysixthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the twenty-sixth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(120,132))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(36);
  toast("THE TWENTY-SIXTH KEEPING","Six berths, one keeping of the cup: “The cup left filled — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo34=L.triggerCombo;
L.triggerCombo=function(){
  if(twentysixthKeepingSelected34())return triggerTwentysixthKeeping34();
  return _triggerCombo34();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&twentysixthKeepingSelected34()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentysixthKeeping34();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&twentysixthKeepingSelected34()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentysixthKeeping34();
  }
},true);

/* ---------- crew shore leave, chapter twenty-five ----------
   The crew, ashore a twenty-fifth time, further along still: each
   scene asks for chapter twenty-four first, and pays regard for
   having come back twenty-three times. */
var SHORE_LEAVE25=[
  {id:"wren_cupmere",x:215.5,y:63.5,crew:"Wren Halloway",needs:"leave24_wren_chairmere",
   needsWhere:"Wren on the Chairmere honeylight terrace",
   label:"Shore leave XXV: Wren, porcelainlight terrace",
   lines:function(){return[
     {who:"Porcelainlight terrace, Cupmere",text:"Wren is haggling with Fern over sipplums with the seriousness of a treaty negotiation. Fern is losing on purpose. Some things travel every shore, and chapter twenty-five is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter twenty-five rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — thirty-four shores, and this one is in sight of Chairmere's honey. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆70)",
        effect:function(){
          if(P.gold<70)return["Your purse disagrees. Fern presses two sipplums on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Sipplums, somehow)"];
          P.gold-=70;if(P.inv.sipplum!=null)P.inv.sipplum+=3;aff34("Wren Halloway",2);updateHUD();
          return["Fern wraps the basket like a christening. Wren eats a sipplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter twenty-four.” (+3 Sipplums)"]}},
       {label:"“Race you to the cups. Loser carries the plums.”",
        effect:function(){aff34("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The cup shore applauds nobody in particular."]}},
       {label:"Sit by the porcelainlight terrace and watch the light keep the cup left filled a while.",
        effect:function(){aff34("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, glazefoam, a pool holding dusk at noon, and Cupmere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Thirty-four shores. So are we.”"]}}]}]}},
  {id:"maren_chairmere",x:188.5,y:61.5,crew:"Maren Quill",needs:"leave24_maren_drymere",
   needsWhere:"Maren on the Drymere emberlight terrace",
   label:"Shore leave XXV: Maren, Chairmere terrace",
   lines:function(){return[
     {who:"Honeylight terrace, Chairmere",text:"Maren is copying the honey rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, twenty-four chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the east water beyond Chairmere, past the fourth chart's edge that nobody charted at all, because it was left filled within reach. Progress, captain. What does the deep sound like to you, here, in the honey?",choice:[
       {label:"“Like a question, finally answered back. Twenty-five times.”",
        effect:function(){aff34("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in cup order. That's the whole arrangement, left filled within reach.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff34("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, twenty-two mat-knots, twenty-three door-hooks, twenty-four drying-racks, twenty-five chairs, twenty-six cups. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff34("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The brineglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_drymere",x:172.5,y:65.5,crew:"Tova Renn",needs:"leave24_tova_hookmere",
   needsWhere:"Tova on the Hookmere south terrace",
   label:"Shore leave XXV: Tova, Drymere south terrace",
   lines:function(){return[
     {who:"Drylight terrace, Drymere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a twenty-fifth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter twenty-five?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff34("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Bess says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the kettle on.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff34("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, the amberglass keeps set, the mossgreen keeps swept, the russet keeps left out, the ember keeps hanging, the honey keeps pulled up, and now the porcelain keeps filled.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff34("Tova Renn",1);healPlayer(28);
          return["Steamlight turns. Kettle sings. Some shore leave is just being warm, together, in the steam."]}}]}]}},
  {id:"briony_chairmere",x:194.5,y:63.5,crew:"Ser Briony Hart",needs:"leave24_briony_drymere",
   needsWhere:"Briony on the Drymere green",
   label:"Shore leave XXV: Briony, Chairmere green",
   lines:function(){return[
     {who:"Honeylight terrace, Chairmere",text:"Briony stands below the drying-racks with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter twenty-five."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the amberglass kept it set, the ember kept it hanging, the honey kept it pulled up, and the porcelain keeps it filled. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff34("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the dry rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept warm. Kept set. Kept hanging. Kept drying. Kept pulled up. Kept filled.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff34("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, mossgreen, russet, ember, honey, porcelain, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff34("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The dry rows pretend not to witness it, and fail, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_chairmere",x:191.5,y:61.5,crew:"Odessa Rusk",needs:"leave24_odessa_drymere",
   needsWhere:"Odessa on the Drymere terrace",
   label:"Shore leave XXV: Odessa, Chairmere terrace",
   lines:function(){return[
     {who:"Honeylight terrace, Chairmere",text:"Odessa Rusk is leaving a chart with the chair left pulled up with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, twenty-four chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter twenty-five: no tolls, no duels, no charting anything that hums — except this shore, which the deep left with the chair left pulled up for us, and the one in the east water beyond Chairmere, past the fourth chart's edge, which it left filled within reach. Marta's kitchen is arguing with the porcelainlight terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Miriam's rules.”",
        effect:function(){aff34("Odessa Rusk",2);healPlayer(30);
          return["Perchfin, restplum, two crews arguing about whose captain eats first until Marta settles it with a spoon and leaves the count with the chair left pulled up. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept set.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff34("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tess taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the honey.",
        effect:function(){aff34("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the honey of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_cupmere",x:211.5,y:63.5,crew:"the full crew",needs:"leave24_crew_chairmere",
   needsWhere:"the full crew on the Chairmere chair green",
   label:"Shore leave XXV: the full crew, porcelainlight green",
   lines:function(){return[
     {who:"Cup green, Cupmere",text:"Six mugs from Ines, cupglass pools holding dusk at noon, sipplums on the terrace wall, and the Cupward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the cup, with Chairmere's honey on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, with the door unlatched, with the step swept, with the mat left out, with the chair left pulled up, and the cup left filled within reach. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff34("Wren Halloway",2);aff34("Maren Quill",1);aff34("Tova Renn",1);aff34("Ser Briony Hart",1);aff34("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Cup warm,” Odessa adds, and raises her mug to the cup shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, thirty-four shores' worth of nerve.”",
        effect:function(){aff34("Tova Renn",2);aff34("Ser Briony Hart",1);aff34("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, mossgreen, russet, ember, honey, porcelain, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the cup part of the chart.",
        effect:function(){aff34("Maren Quill",2);aff34("Wren Halloway",1);aff34("Odessa Rusk",1);
          return["“To the keeping of the cup,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Pip definitely taught them that."]}}]}]}}
];
SHORE_LEAVE25.forEach(function(sl){
  clearPoint34(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined34(sl.crew)){
        showDialogue("Shore leave, chapter twenty-five",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter twenty-five",[
          "Chapter twenty-four asks for chapter twenty-four first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave25_"+sl.id)){
        showDialogue("Shore leave, chapter twenty-five",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave25_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave25=SHORE_LEAVE25;
function leave25Count(){
  return SHORE_LEAVE25.filter(function(sl){return flag("leave25_"+sl.id)}).length;
}
L.leave25Count=leave25Count;

/* ---------- crew personal quests, twenty-fourth chapters ----------
   Each asks for the twenty-third chapter first, begins where that
   choice landed on Chairmere, and resolves on Cupmere, the
   thirty-fourth shore. Stage rides the same q.talk counter:
   46 = twenty-third chapter done, 47 = twenty-fourth begun, 48 =
   twenty-fourth done. Odessa's twenty-fourth chapter asks for her
   Chairmere shore leave and rides its own counter (40/41/42),
   so her twenty-third chapter is never un-written. */
function personal24Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff34(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff34(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff34(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff34(crew,3);P.ownedGear[gearId]=true;gainXp(96,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff34(crew,3);P.ownedGear[gearId]=true;gainXp(96,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff34(crew,3);P.ownedGear[gearId]=true;gainXp(96,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL24=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Cup Welcome",gear:"wrenCup",
   start:{x:185.5,y:63.5,label:"Personal XXIV: Wren, Chairmere dock"},
   resolve:{x:203.5,y:63.5,label:"Personal XXIV: Wren, Cupmere dock"}},
   personal24Lines("Wren Halloway","Chairmere dock, the Shore of What Was Left Drying","Cupmere dock, the Shore of the Cup Left Filled",
    ["Wren is turning an porcelain bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, a later, and a door unlatched. The handwriting is hers, left filled within reach. The token is lit, on purpose, which is new again.",
     "I left the hook ready, captain. Now there's a shore in the east water beyond Chairmere, past the fourth chart's edge that exists because the deep asked what we would leave filled within reach of the chair, and Ines keeps the cup left filled for sailors coming home late. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes late after. Will you take me to Cupmere?",
     "“Cupmere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Cupmere dock, captain, by the cup stones. Ask me there — and mean it.”",
     "“What door does a scout leave?”",
     "“A swept one, finally.” She grins, wobbly at the edges. “Cupmere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the porcelain a while first.",
     "Gulls, porcelain light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Cupmere, then. When you're ready. I almost am.”"],
    ["Porcelainlight terraces, cupglass pools, and Wren reading an porcelain bell-token aloud to the south water. The cup rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Cupmere watching.",
     "...Huh. Left properly, I think. Captain — what does it say, for the record? I wrote it three ways and Ines refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Cup Welcome — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Cupmere, for whoever sails home late.”",
     "She sets it by Ines's door, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenCup","Wren's Cup Welcome")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Cup Atlas",gear:"marenCupAtlas",
   start:{x:189.5,y:61.5,label:"Personal XXIV: Maren, Chairmere terrace"},
   resolve:{x:207.5,y:61.5,label:"Personal XXIV: Maren, Cupmere terrace"}},
   personal24Lines("Maren Quill","Honeylight terrace, Chairmere","Porcelainlight terrace, Cupmere",
    ["Maren is copying the finished keeping of the unlatched door into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next, keeping-after-next and keeping of the cup in a careful hand. After it, one more page — left filled within reach in glaze ink that is not hers, with a shore in the east water beyond Chairmere, past the fourth chart's edge.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, the keeping-after-next for one after that, and the unlatched door for one after that. Now the deep has left my atlas left filled within reach. Noor Vale keeps the cupwright's bothy on Cupmere. I want the atlas finished properly — lanternwright to cupwright. Will you take me?",
     "“Cupmere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Porcelainlight terrace, captain. Lantern lit, chart open, keeping of the cup coming. That's the whole arrangement.”",
     "“Ready to be left filled within reach by the deep?”",
     "“The rule was a keeper stays.” She looks at the glaze ink, then at you. “Then a captain asked, twelve times. Cupmere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The porcelain ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the cup, and the last margin.”"],
    ["Noor Vale's porcelain-cloth covers the terrace stones, glaze ink and white saltglass in a careful hand. Maren opens the atlas to the cup page and waits, pen ready, lantern lit against a keeping of the cup that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one cup line. What do I write under Cupmere?",
     "“Here be listening — left filled within reach, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, left filled within reach.' Noor pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be rested, if you sail it right.”",
     "“Dry.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the cup from inside it, in sight of Chairmere's honey. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the cup is the later crew's,” Maren says, smiling."],
    "marenCupAtlas","Maren's Cup Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Cup Spring",gear:"tovaCupSpring",
   start:{x:190.5,y:65.5,label:"Personal XXIV: Tova, Chairmere south terrace"},
   resolve:{x:208.5,y:65.5,label:"Personal XXIV: Tova, Cupmere south terrace"}},
   personal24Lines("Tova Renn","South terrace, Chairmere","South terrace, Cupmere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in porcelain light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the cup.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, my after at Aftermere, my place set at Tablemere, my door unlatched at Latchmere, and my mat left out at Hookmere, my hook left ready at Hookmere, my rack left warm at Drymere, and my chair left pulled up at Chairmere, captain. Now I want the cup shore: cupglass pool, cup rows, no ice anywhere in the story. Cupmere. Will you take me?",
     "“Cupmere's cupglass pool. Warmest keeping of the cup we know.”",
     "“Cup shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the cup does it with me.” She grins into the steam. “Cupmere, captain. Defrosting in the east water beyond Chairmere, past the fourth chart's edge this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, porcelain light, twelve notes breathing in. “Cupmere next, captain. The cupglass pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, sipplums on the wall, cup rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the cup, entirely.",
     "Ask me properly, captain. Warm water, cup shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore, step shore, mat shore, hook shore, dry shore, chair shore, cup shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the cup.”",
     "“Staying by choice is different.” She raises a mug Ines left on the stones. “Ines says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the cup left filled to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, porcelain light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the cup."],
    "tovaCupSpring","Tova's Cup Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Cup Standard",gear:"brionyCupStandard",
   start:{x:191.5,y:64.5,label:"Personal XXIV: Briony, Chairmere green"},
   resolve:{x:209.5,y:64.5,label:"Personal XXIV: Briony, Cupmere green"}},
   personal24Lines("Ser Briony Hart","Chair green, Chairmere","Cup green, Cupmere",
    ["Briony is reading the porcelain terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a glaze ribbon is tied where the herald's hook should be.",
     "I announced us here, captain, to the twenty-fifth note itself. Now there is a thirty-fourth shore keeping the keeping of the cup in cups, in the east water beyond Chairmere, past the fourth chart's edge, and a herald should announce her crew there too — properly, within sight of Chairmere's honey. Will you take me?",
     "“Cupmere's porcelain green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Cup green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, left filled within reach.” No deliberation at all. “Six berths, thirty-four shores, one chord. Cup green, captain. Let the keeping of the cup hear it.”",
     "Watch the porcelain a while first.",
     "Porcelain, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Cupmere, and an announcement in the east water beyond Chairmere, past the fourth chart's edge.”"],
    ["Porcelainlight terraces, white saltglass, and the cup rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the cup itself. Who are we, for the record — left filled within reach?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, thirty-four shores, one chord — together, as always!” She ties the glaze ribbon to your satchel.",
     "“Listeners. Above, below, and left filled within reach, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Cupmere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, in the keeping of the unlatched door, in the keeping of the step, in the keeping of the mat, in the keeping of the cup, and in the keeping of the cup, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, left filled within reach!” The banners at home will hear about this. So will the keeping of the cup."],
    "brionyCupStandard","Briony's Cup Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Cup Berth",gear:"odessaCupBerth",
   start:{x:184.5,y:61.5,label:"Personal XXIV: Odessa, Chairmere dock"},
   resolve:{x:202.5,y:61.5,label:"Personal XXIV: Odessa, Cupmere dock"}},
   personal24Lines("Captain Odessa Rusk","Chairmere dock, the Shore of What Was Left Drying","Cupmere dock, the Shore of the Cup Left Filled",
    ["Odessa Rusk is leaving a chart with the chair left pulled up with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and left filled within reach.",
     "A personal matter, Gullwing, which I do not have, officially, twenty-fourth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a cup shore in the east water beyond Chairmere, past the fourth chart's edge with a cupwright's bothy, and Noor Vale will witness a cup berth properly. Will you take me to Cupmere and watch me claim it?",
     "“Cupmere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Cupmere dock, captain, by the cup stones. Ask me there — and mean it. Manners impeccable, keeping of the cup otherwise.”",
     "“What does a captain claim, twenty-fourth chapter?”",
     "“Her own keeping of the cup, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Cupmere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the porcelain. “Cupmere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Porcelainlight terraces, cupglass pools, and Captain Odessa Rusk claiming her own cup berth under her own nameplate, witnessed by Noor Vale, two crews, and every gull in the east water beyond Chairmere, past the fourth chart's edge. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Noor refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Cup Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and left filled within reach.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the cup. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the cup itself. “Captain, crew, rival, ally — left filled within reach, and mine.” The gulls applaud. Pip definitely taught them that."],
    "odessaCupBerth","Odessa's Cup Berth"))
];
function personal24Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal24SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal24Need(q){return q.id==="odessa"?40:46}
function personal24Begun(q){return q.id==="odessa"?41:47}
function personal24DoneStage(q){return q.id==="odessa"?42:48}
PERSONAL24.forEach(function(q){
  clearPoint34(q.start.x,q.start.y);
  clearPoint34(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal24Stage(q);
      if(!crewJoined34(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a twenty-fourth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a twenty-fourth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave25_odessa_chairmere")){
        showDialogue(q.title,["A twenty-fourth chapter waits here, captain — but Odessa's Chairmere shore leave comes first. Take the afternoon with her on the porcelainlight terrace, chapter twenty-five of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal24Need(q)){
        showDialogue(q.title,["A twenty-fourth chapter waits here, captain — but the twenty-third comes first. See "+q.crew.split(" ")[0]+"'s twenty-third personal matter through on Chairmere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal24DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the cup. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal24Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Cupmere — "+q.resolve.label.replace("Personal XXIV: ","")+". The memory builds, like a chart, left filled within reach."]);
        return;
      }
      personal24SetStage(q,personal24Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal24Stage(q);
      if(!crewJoined34(q.crew)||st<personal24Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the twenty-fourth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XXIV: ","")+"."]);
        return;
      }
      if(st>=personal24DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the cup. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal24SetStage(q,personal24DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests24=PERSONAL24;
L.personal24Stage=function(id){
  var q=PERSONAL24.filter(function(x){return x.id===id})[0];
  return q?personal24Stage(q):0;
};
function personal24Count(){
  return PERSONAL24.filter(function(q){
    return personal24Stage(q)>=personal24DoneStage(q)}).length;
}
L.personal24Count=personal24Count;

/* ---------- two new routes ----------
   Cupmere stands past the fourth chart's edge, east of
   Chairmere, in water the cup current keeps until the
   twenty-fifth verse. */
if(L.races){
  var rebuoy={vesperine:[[120,48],[136,50],[146,54]]};
  L.races.forEach(function(r){if(rebuoy[r.id])r.buoys=rebuoy[r.id]});
  if(!L.races.some(function(r){return r.id==="cupmere"}))
    L.races.push({id:"cupmere",name:"Chairmere \u2192 Cupmere (the Cup Crossing)",from:"chairmere",to:"cupmere",
      buoys:[[202,50],[208,52]],rival:"Captain Odessa Rusk",speed:11.9,par:38,prize:6400,
      known:function(){return flag("cupmereVisited")},
      gate:"Twenty-fifth-verse water — stand on Cupmere first, in the east water."});
  if(!L.races.some(function(r){return r.id==="longcupmere"}))
    L.races.push({id:"longcupmere",name:"Cupmere \u2192 Gulvane (the Long Cup Run)",from:"cupmere",to:"harbor",
      buoys:[[194,48],[138,50],[92,58]],rival:"Bex, first mate of the Knife",speed:12.0,par:112,prize:6300,
      known:function(){return flag("cupmereVisited")},
      gate:"Twenty-fifth-verse water — stand on Cupmere first, in the east water."});
}

/* ---------- the twenty-third rematch season ----------
   The whole roster is beaten twenty-two times; now every rival on
   the board wants a twenty-third season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH23_LADDER=[
  {id:"pell",name:"Old Pell",route:"drymere",boost:.50,prize:2050,
   line:"Twenty-third season, allegedly retired. Hookmere to Drymere, captain, and the drying-racks are watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longdrymere",boost:.45,prize:2260,
   line:"Drymere to Gulvane, Gullwing, the Long Dry Run. Buoys in order. No cutting the dry water."},
  {id:"odo",name:"Captain Odo Marr",route:"chairmere",boost:.40,prize:2520,
   line:"Drymere to Chairmere, captain, and a coin left for safe returns. Buoys in order. The chairs are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longchairmere",boost:.35,prize:2730,
   line:"Chairmere to Gulvane, Gullwing, the Long Chair Run. Buoys in order. Mind the honey margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"cupmere",boost:.30,prize:3100,
   line:"Chairmere to Cupmere, charter water, captain. Buoys in order. The court will hear about this either way, and Ines will have the cup left filled."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longcupmere",boost:.24,prize:3780,
   line:"Captain's orders, Gullwing: twenty-third season, race you proper, no quarter, supper after. The long cup run, home from beyond Chairmere. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"cupmere",boost:.18,prize:4830,
   line:"The twenty-third season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Chairmere to Cupmere, the Cup Crossing, on cup water, faster than Corin ran it. Manners impeccable — canvas otherwise."}];
function rematch23Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch23Won(id){return flag("rematch23Win_"+id)}
function rematch23Count(){
  return REMATCH23_LADDER.filter(function(r){return rematch23Won(r.id)}).length;
}
function rematch23Unlocked(i){
  return flag("rematch22LadderDone")&&(i===0||rematch23Won(REMATCH23_LADDER[i-1].id));
}
function restoreRematch22Speed(){
  REMATCH23_LADDER.forEach(function(rung){
    var r=rematch23Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch22(i){
  var rung=REMATCH23_LADDER[i],route=rematch23Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Twenty-third Rematch Season",text:"A race is already on the water, captain. The season keeps the cup left filled — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch23Unlocked(i)){
    scene([{who:"The Twenty-third Rematch Season",text:flag("rematch22LadderDone")?
      "That rung is covered, captain: beat "+REMATCH23_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The twenty-second-season board is chalked but covered, captain: beat the whole rival roster in the twenty-second rematch season first — Pell to Odessa herself — and every rival on the board will want a twenty-third season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Twenty-third Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch23RaceActive",i+1);
  setNum("#rematch23RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch23RaceActive",0);
    restoreRematch22Speed();
    return false;
  }
  setTimeout(function(){
    toast("TWENTY-THIRD SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH23_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch22Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Twenty-third Rematch Season",text:"A race is already on the water, captain. The season keeps the cup left filled — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch22LadderDone")){
    scene([
      {who:"The Twenty-third Rematch Season",text:"The twenty-second-season board is chalked but covered, captain: beat the whole rival roster in the twenty-second rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a twenty-third season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all twenty-two times first, Gullwing. Then we queue up to lose to you properly a twenty-third time, one rung at a time, and I insist on going last, on cup water. Manners.”"}]);
    return;
  }
  var lines=["The twenty-third rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a twenty-third time, pays the Twenty-third Season Pennant. Odessa's final waits on Cupmere — twenty-fifth-verse water.",
    "Rungs beaten: "+rematch23Count()+" / "+REMATCH23_LADDER.length];
  REMATCH23_LADDER.forEach(function(rung,i){
    var route=rematch23Route(rung);
    lines.push((rematch23Won(rung.id)?"⚓ ":rematch23Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch23Won(rung.id)?" · beaten":
      rematch23Unlocked(i)?" · uncovered":" · beat "+REMATCH23_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH23_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch23Won(rung.id)?" · beaten again for pride":"")+
        (rematch23Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch23Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH23_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch22(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps the cup left filled.”"]}});
  scene([{who:"The Twenty-third Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:62.5,r:2.6,label:"The Twenty-third Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch22Ladder()}},
  {map:"world",x:194.5,y:65.5,r:2.6,label:"The Twenty-third Rematch Season board — Chairmere",verb:"READ",
   fn:function(){openRematch22Ladder()}},
  {map:"world",x:214.5,y:65.5,r:2.6,label:"The Twenty-third Rematch Season board — Cupmere",verb:"READ",
   fn:function(){openRematch22Ladder()}},
  {map:"world",x:208.5,y:59.5,r:2.3,label:"The Shore-to-Shore Regatta board — Cupmere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:215.5,y:64.5,r:2.3,label:"The Regatta Season ladder — Cupmere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint34(59.5,62.5);clearPoint34(194.5,65.5);clearPoint34(214.5,65.5);
clearPoint34(208.5,59.5);clearPoint34(215.5,64.5);
L.rematch23Ladder=REMATCH23_LADDER;
L.openRematch22Ladder=openRematch22Ladder;
L.startRematch22=startRematch22;
L.rematch23Count=rematch23Count;
L.rematch23Unlocked=rematch23Unlocked;

/* glazefoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO34=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere","cargoSomedaymere","cargoWelcomemere","cargoReturnmere","cargoHomemere","cargoWindowmere","cargoKettlemere","cargoTablemere","cargoLatchmere","cargoStepmere","cargoMatmere","cargoHookmere","cargoDrymere","cargoChairmere","cargoCupmere"];
var _buyEntry34=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO34.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO34.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry34(e);
};
/* teafin run porcelain off the Cupmere dock */
var _onCatch34=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="cupmere"&&caught!=="teafin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.teafin=(P.inv.teafin||0)+1;
    caught="teafin";
    setTimeout(function(){
      toast("Caught: Teafin!","Always slipping in a breath late, porcelain as porcelain-light. Fern pays ◆304 — or bake it with sipplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch34)_onCatch34(caught,zone);
};

/* ---------- the Still Water: the twenty-sixth verse ----------
   On the twenty-sixth listening, with the whole chord heard
   again, the twenty-fifth verse answered again, and the
   Unpoured silenced, the stillness asks for the answer in
   cup order — prism, tide, gale, above, the filled cup within reach
   before the fire, and the rest left filled within reach. Listening,
   not killing; the mystery deepens and holds. */
var stillVerse26=null,stillVerse26Cooldown=0;
function stillVerse26Done(){return num("#stillVerse26Cycle")===ngCycle34()+1}
function stillVerse26Ready(){
  return ngCycle34()>=25&&L.chordWhole&&L.chordWhole()&&flag("stillVerse25Met")&&
    num("#stillVerse25Cycle")===ngCycle34()+1&&flag("cupmereBoss")&&!stillVerse26Done();
}
var NOTE_ANSWER26=[
  {id:"prism",label:"Answer with the prism note first — light through cupglass, the guest seen whole, cup in hand.",color:"#a8e0c8",freq:784},
  {id:"tide",label:"Answer with the tide note — G, low in the hall, the sea settling out of the boots.",color:"#3aa8d8",freq:392},
  {id:"gale",label:"Answer with the gale note — wind through the cup rows, shaking the road-dust loose.",color:"#7ad8a8",freq:587},
  {id:"above",label:"Answer with the above note last — steam rising above the cup's rim, the guest warmed before the greeting.",color:"#ffd98a",freq:1046}];
function stillVerse26Cup(cup){
  var want=NOTE_ANSWER26[cup];
  var options=NOTE_ANSWER26.filter(function(n,i){return i!==cup}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(cup+34))%7)-((b.freq*(cup+34))%7)});
  return{who:"The Still Water",text:cup===0?
    "The water is listening in four notes, in cup order — and the rest it is not asking for. Answer the four the way the cup shore answers a chart: prism first, captain, the filled cup within reach, and leave the rest filled within reach. The crew holds its breath in harmony, left filled within reach.":
    "Note "+(cup+1)+" of four, in cup order. The stillness leans closer, the way a harbor leans toward a bell it has heard twenty-five times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(cup>=3){setTimeout(function(){stillVerse26Finale()},60);return null}
          setTimeout(function(){scene([stillVerse26Cup(cup+1)])},60);
          return["True, in cup order. The ring under the Gullwing brightens at the edges, like a chart learning what it left filled within reach."];
        }
        setTimeout(function(){scene([stillVerse26Cup(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a cup rung in the twenty-fifth listening's order. Maren, quietly: “Gale, prism, above, tide, captain. Chair order — the weary step first, and the rest left filled within reach. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse25(){
  if(stillVerse26||!stillVerse26Ready())return false;
  stillVerse26={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the twenty-sixth verse is this listening's answer; the earlier
     verses will keep the cup left filled for another listening */
  setNum("#leviathanCycle",ngCycle34()+1);
  setNum("#stillVerse26Visits",num("#stillVerse26Visits")+1);
  [392,587,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a twenty-sixth time — not calm, still, the way a room goes still when someone in it starts listening for the twenty-sixth time. The Gullwing's wake stops braiding, left filled within reach. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left filled within reach around them."},
    {who:"Maren Quill",text:"Captain. I charted this water twenty-five times and called the chart finished twenty-five times. The twenty-sixth listening disagrees, in glaze ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave filled within reach of the chair, for whoever sits down tired after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in cup order. Whatever it is, it listened to the whole chord twenty-five times and would like to hear it the way the cup shore hears a chart. On purpose. From us."}];
  if(flag("cupmereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in cup order. Some audiences are not announced to. Some audiences are answered — twenty-five times, and left the keeping of the cup of their own."});
  lines.push(stillVerse26Cup(0));
  scene(lines);
  return true;
}
function stillVerse26Finale(){
  scene([
    {who:"The Still Water",text:"Prism. Tide. Gale. Above. The four rings under the Gullwing close into one, left filled within reach, and the rest stay open, left filled within reach, the way a cup stays warm after the guest has sat down. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard twenty-five times."},
    {who:"The Listener",text:"...You hear it too, then. Twenty-five times. Not waking. Not sleeping. Listening back — and now, keeping the cup filled for whoever sits down tired. Little sword-bearer. Little crew. When the chart runs out a twenty-sixth time, what will you leave steeping beside the cup for whoever comes in cold after you, the cup left filled and the chair left pulled up beside it? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the twenty-sixth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse26Withdraw()},50);return null}},
      {label:"Leave it filled, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse26Complete("leftfilled")},50);return null}},
      {label:"“Our names, captain and crew, left filled within reach.”",
       effect:function(){setTimeout(function(){stillVerse26Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse26Complete("silence")},50);return null}}]}]);
}
function stillVerse26Withdraw(){
  stillVerse26=null;stillVerse26Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, left filled within reach. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the twenty-sixth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the cup and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In cup order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse26Complete(how){
  var first=!flag("stillVerse26Met");
  setFlag("stillVerse26Met");
  setNum("#stillVerse26Cycle",ngCycle34()+1);
  setNum("#stillVerse26Answer",how==="leftfilled"?1:how==="names"?2:3);
  stillVerse26={t:0,phase:"afterglow"};
  var gold=first?5600:2800;
  gainGold(gold,ship.x,ship.y);gainXp(first?940:470,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff34(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff34("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.twentysixthVerse=true;
    rewardLine=" The Twenty-sixth Verse is yours — MENU → GEAR.";
  }
  if(how==="leftfilled")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [784,392,587,1046].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#2e7a8a",90,4.2,1.4,.12,-1.6);
  var howLines={
    leftfilled:[{who:"The Still Water",text:"Four notes go into the keeping of the cup in Maren's careful hand, and the rest stays lit, together, left filled within reach — and under the hull, vast and unhurried, something harmonizes around the gap, the way a porcelain cup-row harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirty-four shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the cup in Maren's careful hand — captain and crew, berth by berth, left filled within reach — and under the hull, vast and unhurried, something harmonizes, left filled within reach, the way a twenty-sixth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirty-four shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, left filled within reach, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, thirty-four shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — twenty-six times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the cup keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in cup order, and it asked us a question back, and nobody can prove a word of it. Ines's door. Marta's door. Petra's door. Maud's door. Clover's door. Odette's door. Miriam's table. Bess's kettle. Sera's table. Mira Solace's table. Odile's table. Alba's table. Berta's table. Mabel's table. Hazel's table. Briar's table. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Twenty-six times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE TWENTY-FIFTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse26Ready=stillVerse26Ready;
L.startStillVerse25=startStillVerse25;
L.stillVerse26State=function(){return stillVerse26};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc34=0;
var _updatePlayer34=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the thirty-fourth shore's road, like
     every other shore's: cups sleep again, the
     Unpoured sleeps again. The keeping of the cup itself —
     stillVerse25Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#cupmereCycleSeen")!==ngCycle34()){
    setNum("#cupmereCycleSeen",ngCycle34());
    ["cupmereVisited","enteredCup","echoesCupDone","cupmereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoCupLo",0);setNum("#echoCupMid",0);setNum("#echoCupHi",0);
  }
  if(stillVerse26Cooldown>0)stillVerse26Cooldown-=dt;
  if(stillVerse26&&stillVerse26.phase==="afterglow"){
    stillVerse26.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#2e7a8a",3,1.2,1.1,.1,-.6);
    if(stillVerse26.t>26)stillVerse26=null;
  }
  /* the twenty-sixth verse takes this listening's Still Water once
     the twenty-fifth verse has been answered again */
  if(stillVerse26Ready()&&stillVerse26Cooldown<=0&&!stillVerse26&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse25();
  }
  if(ally34&&P.mode==="foot"&&P.started&&!uiOpen){
    ally34.t-=dt;ally34.shotCd-=dt;ally34.walkPh+=dt*4;
    var ab=bossNear34();
    var ax=(ab?ab.x:P.x)+1.8,ay=(ab?ab.y:P.y)+1.2;
    var adx=ax-ally34.x,ady=ay-ally34.y,ad=Math.sqrt(adx*adx+ady*ady)||1;
    ally34.moving=ad>1.2;
    if(ally34.moving){ally34.x+=adx/ad*Math.min(ad,4.6*dt);ally34.y+=ady/ad*Math.min(ad,4.6*dt);
      ally34.dir=Math.abs(adx)>Math.abs(ady)?(adx>0?"right":"left"):(ady>0?"down":"up");}
    if(ab&&ally34.shotCd<=0){
      ally34.shotCd=1.7;
      var bdx=ab.x-ally34.x,bdy=ab.y-ally34.y,bd=Math.sqrt(bdx*bdx+bdy*bdy)||1;
      damageEnemy(ab,28+P.lv,bdx/bd,bdy/bd,1.2,false);
      spawnBurst(ab.x,ab.y-1,"#c83a4a",10,2,.7,.08,-1.2);
    }
    if(ally34.t<=0){spawnBurst(ally34.x,ally34.y-.8,"#c83a4a",24,2.6,.9,.09,-1.2);ally34=null;}
  }
  _updatePlayer34(dt);
  if(!P.started)return;
  tickAcc34+=dt;
  if(tickAcc34>=.5){
    tickAcc34=0;
    /* a twenty-second-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch22=Math.round(num("#rematch23RaceActive"));
    if(activeRematch22>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH23_LADDER[activeRematch22-1];
      setNum("#rematch23RaceActive",0);
      restoreRematch22Speed();
      if(rung&&num("#raceWins")>num("#rematch23RaceWins0")){
        var firstWin=!rematch23Won(rung.id);
        if(firstWin){
          setFlag("rematch23Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(66,P.x,P.y);
          aff34("Wren Halloway",1);
          if(rung.id==="odessa")aff34("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Twenty-third Rematch Season",text:"Rung "+activeRematch22+" of "+REMATCH23_LADDER.length+" chalks itself in glaze and teakwood: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch23Count()+" / "+REMATCH23_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("TWENTY-THIRD SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch22+" / "+REMATCH23_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("TWENTY-THIRD SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best, cup left filled.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("TWENTY-THIRD SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now, cup left filled. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a twenty-third time in order */
    if(rematch23Count()>=REMATCH23_LADDER.length&&!flag("rematch23LadderDone")&&!uiOpen){
      setFlag("rematch23LadderDone");
      P.ownedGear.twentythirdSeasonPennant=true;
      aff34("Odessa Rusk",3);aff34("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Twenty-third Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a twenty-third time in order on newer water. The Twenty-third Season Pennant flies, glaze and teakwood, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the twenty-third season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, left filled within reach.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE TWENTY-THIRD SEASON","The Twenty-third Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter twenty-five, complete: six afternoons */
    if(leave25Count()>=6&&!flag("leave25Done")&&!uiOpen){
      setFlag("leave25Done");
      P.ownedGear.twentyfifthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter twenty-five",text:"A porcelainlight terrace, a honeylight terrace, an emberlight terrace, a honeylight terrace, a honeylight terrace, and a cup green — six afternoons, twenty-five chapters each, every choice landed kindly on the cup shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twenty-fifth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left filled within reach."}],
        function(){updateObjective();
          toast("THE TWENTY-FOURTH AFTERNOON","All six chapter-twenty-five shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal twenty-fourth chapters, complete: five matters, witnessed */
    if(personal24Count()>=5&&!flag("personal24Done")&&!uiOpen){
      setFlag("personal24Done");
      P.ownedGear.twentyfourthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, twenty-fourth chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, twenty-four chapters each, every choice landed kindly on the cup shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twenty-fourth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left filled within reach."}],
        function(){updateObjective();
          toast("THE TWENTY-THIRD CHAPTER","All five twenty-fourth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse25Met")&&!flag("cupmereVisited")&&
         !flag("cupmereAnnounced")&&P.mode==="sail"){
        setFlag("cupmereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the east water beyond Chairmere, past the fourth chart's edge, the cup current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Cupmere, the Shore of the Cup Left Filled. Thirty-fourth shore. Porcelainlight terraces, sipplum rows, and a deep of twenty-six cups."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave filled within reach of the chair, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels with the cup left filled. And captain: chapter twenty-five of shore leave and our twenty-fourth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse26Ready()&&num("#stillVerse26AnnouncedCycle")!==ngCycle34()+1&&
               P.mode==="sail"){
        setNum("#stillVerse26AnnouncedCycle",ngCycle34()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a twenty-sixth time — warm, if a stillness can be warm. The whole chord is whole a twenty-sixth time, the twenty-fifth verse answered again, and something under that stillness is listening for the twenty-sixth verse, in cup order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer left filled within reach. Together, as always. Quietly. In cup order."}],
          function(){updateObjective()});
      }else if(flag("rematch22LadderDone")&&!flag("rematch23Announced")&&
               P.mode==="sail"){
        setFlag("rematch23Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten twenty-two times, and every rival on the board wants a twenty-third season! The twenty-third rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Chairmere, and Cupmere, Gullwing. I go last, obviously, on cup water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
