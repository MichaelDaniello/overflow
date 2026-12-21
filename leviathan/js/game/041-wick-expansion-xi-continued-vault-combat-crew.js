/* Leviathan game script 041 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XI, continued — Vault combat, crew shore leave
   chapter three (Odessa included), the Regatta Season final
   against Odessa herself, and the third verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff11(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed11(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle11(){return L.ngCycle?L.ngCycle():0}
function odessaSettled11(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}

/* ---------- combat: kinds, the Redactor, Postscript ---------- */
var KIND11=L.kind11;
function addKind11(kind,map,x,y,scale){
  var base=(kind==="inkwraith"||kind==="redactor")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="inkwraith"?156:165)*(scale||1));
  return e;
}
var bossWarnAt11=0;
var _damageEnemy11=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="redactor"&&!flag("ringsDone")){
    if(performance.now()-bossWarnAt11>4000){
      bossWarnAt11=performance.now();
      toast("It does not stir",
        "The Redactor sleeps until the three rings point true north — each lever turns two rings.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy11(e,dmg,kx,ky,knock,crit);
  if(e.kind==="redactor"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE REDACTOR ERASES THE MARGIN":"THE REDACTOR CRACKS LIKE INK-GLASS",
          frac>0.5?"Ink wraiths answer the erasure!":"One more breath, captain — finish the annotation!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#2a9d8f",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind11("inkwraith","marginvault",14,10,1.3);
          addKind11("inkwraith","marginvault",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy11=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND11[e.kind]){
    var k=KIND11[e.kind];
    e.dead=e.kind==="redactor"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#2a9d8f":"#e8bc4e",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"inkberry":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="redactor"&&!flag("marginBoss")){
      setFlag("marginBoss");
      aff11("Wren Halloway",3);aff11("Maren Quill",3);aff11("Tova Renn",2);aff11("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff11("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Redactor",text:"...THE CREW... IS... WRITTEN... IN THE MARGIN... THE ANNOTATION... IS... WHOLE..."},
        {who:"The Unwritten Vault",text:"The great teal of its body cracks along a seam of gold, and the inside of the margin lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, and one new shore written in teal ink."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between — and in the margin. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Eleven shores, six berths, one chord, heard twice. There is one verse left, little sword-bearer: the Still Water is listening for it, in margin order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Margin Orb, captain, and the Annotation Blade — then Hollis's kettle, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the eleventh dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, ANNOTATED","Tide, gale, below G, prism, above, dusk — and the margin around them, announced in teal ink.",7600)})},600);
    }
    return;
  }
  _killEnemy11(e);
};
var _castSpell11=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="margin"){_castSpell11();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=1;P.castAnimT=.5;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,64,3.8,1.1,.11,-1.8);
  [392,587,784,1046].forEach(function(f,i){tone(f,.9,"sine",.1,null,i*.09)});
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7.5){
      damageEnemy(e,Math.round(rand(34,46))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,2.6);e.stunT=Math.max(e.stunT||0,.8);hit=true;
      spawnBurst(e.x,e.y-1.4,"#2a9d8f",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(16);restoreMp(6);
  if(L.addCharge)L.addCharge(12);
  toast("POSTSCRIPT","An annotation lands after the argument — every foe close by is written down, and the crew mends in the margin.",4600);
  if(hit)SFX.hit();
};
/* the Redactor sleeps through its puzzle; below two-thirds health
   it erases a ring where the captain stands — telegraphed, fair */
var nova11={phase:"idle",t:3,x:0,y:0};
var _updateEnemies11=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="redactor"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("ringsDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="redactor"&&e.hp>0&&!flag("ringsDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies11(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova11.phase="idle";nova11.t=3;return}
  nova11.t-=dt;
  if(nova11.phase==="idle"&&nova11.t<=0){
    nova11.phase="warn";nova11.t=1.15;
    nova11.x=P.x;nova11.y=P.y;
    dmgNumber(nova11.x,nova11.y-2,"!","hurt");
    tone(1568,.3,"sine",.06,1174);
  }else if(nova11.phase==="warn"&&nova11.t<=0){
    nova11.phase="idle";nova11.t=rand(3.4,4.8);
    spawnBurst(nova11.x,nova11.y-.4,"#2a9d8f",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova11.x,nova11.y)<1.9){
      hurtPlayer(rand(23,32),nova11.x,nova11.y);
      toast("The erasure lands!","It has your address, captain — keep moving.");
    }else dmgNumber(nova11.x,nova11.y-1.8,"missed","xp");
  }
};
L.nova11State=function(){return nova11};
var _openChest11=openChest;
openChest=function(c){
  if((c.loot.orb==="margin"||c.loot.gear==="annotationBlade")&&!flag("ringsDone")){
    SFX.deny();
    showDialogue("The annotation reliquary",["No lock, no keyhole — three ring-shaped hollows in the lid, gold, teal, and ink. The rings are waiting, and each lever turns two of them."]);
    return;
  }
  _openChest11(c);
};

/* Odessa answers the Redactor too */
var ally11=null,ally11CooldownUntil=0,ally11Summoned=false;
function bossNear11(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="redactor"||e.map!==P.map||e.hp<=0||!flag("ringsDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa11=L.summonOdessa;
function summonOdessa11(){
  var boss=bossNear11();
  if(!boss||!flag("rivalAlly"))return _summonOdessa11();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally11){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally11Summoned||performance.now()<ally11CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally11Summoned=true;
  ally11CooldownUntil=performance.now()+90000;
  var odessa=npcNamed11("Odessa Rusk");
  ally11={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally11.x,ally11.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,54+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Redactor. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa11;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear11()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa11();
  }
},true);
var _ensureHUD11=ensureHUD;
ensureHUD=function(){
  _ensureHUD11();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden11Hook){
    b.dataset.warden11Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear11()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa11();
      }
    },true);
  }
};
L.ally11State=function(){return ally11};
L.bossNear11=bossNear11;

/* her combo, annotated: the Postscript volley, full crew */
if(L.combos&&!L.combos.some(function(c){return c.id==="postscript"}))
  L.combos.push({id:"postscript",name:"The Postscript",crew:"the full crew",cost:70,color:"#2a9d8f",
    desc:"Six berths, one annotation after the argument: every foe close by is written down firmly, and the crew is mended in the margin.",
    unlocked:function(){return flag("marginBoss")&&odessaSettled11()},
    hint:"Silence the Redactor below Marginalia, with Odessa settled one way or the other."});
function postscriptSelected11(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="postscript"&&sel.unlocked());
}
function triggerPostscript11(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="postscript"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the annotation for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,587,784,1046,1568].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(38,50))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.5);e.slowT=Math.max(e.slowT||0,2.2);
  });
  healPlayer(14);
  toast("THE POSTSCRIPT","Six berths, one annotation: “P.S. — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo11=L.triggerCombo;
L.triggerCombo=function(){
  if(postscriptSelected11())return triggerPostscript11();
  return _triggerCombo11();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&postscriptSelected11()){
    e.preventDefault();e.stopPropagation();audio();triggerPostscript11();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&postscriptSelected11()){
    e.preventDefault();e.stopPropagation();audio();triggerPostscript11();
  }
},true);

/* ---------- crew shore leave, chapter three ----------
   The crew, ashore a third time, further along still: each scene
   asks for chapter two first — Odessa's asks for her Vesperine
   afternoon — and pays regard for having come back twice. */
function crewJoined11(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled11();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled11();
}
var SHORE_LEAVE3=[
  {id:"wren_aurelith",x:92.5,y:114.5,crew:"Wren Halloway",needs:"leave2_wren_castle",
   label:"Shore leave III: Wren, chime green",
   lines:function(){return[
     {who:"Chime green, Aurelith",text:"Wren is haggling with Perrin over cloudberries with the seriousness of a treaty negotiation. Perrin is losing on purpose. Some things travel every shore, and chapter three is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter three rules: charts allowed, humming allowed, castles and dawns and margins all allowed. We used to race to a fountain. Look at us now. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆40)",
        effect:function(){
          if(P.gold<40)return["Your purse disagrees. Perrin presses two cloudberries on you anyway. “For the crew,” he says. “Pay me in stories.” (+2 Cloudberries, somehow)"];
          P.gold-=40;if(P.inv.cloudberry!=null)P.inv.cloudberry+=3;aff11("Wren Halloway",2);updateHUD();
          return["Perrin wraps the basket like a christening. Wren eats a cloudberry walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter three.” (+3 Cloudberries)"]}},
       {label:"“Race you to the observatory. Loser carries the berries.”",
        effect:function(){aff11("Wren Halloway",2);gainXp(12,P.x,P.y);
          return["She wins. She always wins; the chimes witness it and keep the secret, in five notes. You carry the berries. The dawn applauds nobody in particular."]}},
       {label:"Sit on the green and watch the first light a while.",
        effect:function(){aff11("Wren Halloway",1);healPlayer(16);
          return["Chimes, kettle smoke, a meadow holding the sky. Wren leans on your shoulder like a chart weight. “We did alright, captain. Eleven shores. So are we.”"]}}]}]}},
  {id:"maren_vesperine",x:136.5,y:56.5,crew:"Maren Quill",needs:"leave2_maren_portal",
   label:"Shore leave III: Maren, lamp terrace",
   lines:function(){return[
     {who:"Lamp terrace, Vesperine",text:"Maren is copying the terrace lamps into her chart margins, lantern lit against the dusk, keeper's habit. She does not look up. She knows your step, three chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, and the margin between them. Progress, captain. What does the deep sound like to you, here, at last light?",choice:[
       {label:"“Like a question, finally answered back.”",
        effect:function(){aff11("Maren Quill",2);gainXp(12,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely. That's the whole arrangement, annotated.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff11("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff11("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The mirror pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_serein",x:62.5,y:111.5,crew:"Tova Renn",needs:"leave2_tova_castle",
   label:"Shore leave III: Tova, glass spires",
   lines:function(){return[
     {who:"Glass spires, Port Serein",text:"Tova is teaching Pippa to ignore her, with complete failure — the kite-runner is taking notes. She has a mug of something steaming and the posture of a woman defrosting on purpose, a third time."},
     {who:"Tova Renn",text:"Warm port, warm glass, warm kite-runner following me. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter three?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff11("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Odile says the beds are made whenever. I told her the Gullwing's berths count as beds. She pretended to be scandalized.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff11("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, and now the deep annotates.” She grins into the steam. “Good. I didn't light three braziers to retire to a glass spire.”"]}},
       {label:"Share the spire shade and say nothing at all.",
        effect:function(){aff11("Tova Renn",1);healPlayer(16);
          return["Prisms turn. Kettle sings. Odile refills mugs without asking, which is her whole theology. Some shore leave is just being warm, together."]}}]}]}},
  {id:"briony_vaelmere",x:27.5,y:114.5,crew:"Ser Briony Hart",needs:"leave2_briony_shrine",
   label:"Shore leave III: Briony, courtyard",
   lines:function(){return[
     {who:"Castle courtyard, Vaelmere",text:"Briony stands below the banners with her standard furled, reading the courtyard stones the way heralds read proclamations — aloud, under her breath, with respect, chapter three."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff11("Ser Briony Hart",2);gainXp(12,P.x,P.y);
          return["“The arrangement.” She nods at the banners. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff11("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the courtyard stone, together.",
        effect:function(){aff11("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. Nico pretends not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_marginalia",x:117.5,y:28.5,crew:"Odessa Rusk",needs:"leave_odessa_vesperine",
   label:"Shore leave III: Odessa, Marginalia dock",
   lines:function(){return[
     {who:"Marginalia dock, the Annotated Shore",text:"Odessa Rusk is annotating a chart with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, three chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter three: no tolls, no duels, no charting anything that hums — except this shore, which the deep charted for us. Hollis's kitchen is arguing with the inkberry terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Hollis's rules.”",
        effect:function(){aff11("Odessa Rusk",2);healPlayer(18);
          return["Marginfin, inkberry, two crews arguing about whose captain eats first until Hollis settles it with a spoon and writes it in the margin. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Annotated.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff11("Odessa Rusk",2);gainXp(12,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Rue taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the dock and watch both ships ride the margin.",
        effect:function(){aff11("Odessa Rusk",1);healPlayer(14);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the margin of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_marginalia",x:129.5,y:28.5,crew:"the full crew",needs:"leave2_crew_castle",
   label:"Shore leave III: the full crew, annotation green",
   lines:function(){return[
     {who:"Annotation green, Marginalia",text:"Six mugs from Hollis, ink pools holding the sky, inkberries on the terrace wall, and the Unwritten Vault quiet below the south stones. The full crew — all six berths — ashore, in the margin."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: annotated, in a hand that isn't Maren's. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff11("Wren Halloway",2);aff11("Maren Quill",1);aff11("Tova Renn",1);aff11("Ser Briony Hart",1);aff11("Odessa Rusk",1);gainXp(20,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Annotated,” Odessa adds, and raises her mug to the margin itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, eleven shores' worth of nerve.”",
        effect:function(){aff11("Tova Renn",2);aff11("Ser Briony Hart",1);aff11("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the annotated part of the chart.",
        effect:function(){aff11("Maren Quill",2);aff11("Wren Halloway",1);aff11("Odessa Rusk",1);
          return["“To the annotation,” Maren says, solemn as a treaty. “Smaller every voyage — and now it writes back.” The ink pools dip. The gulls applaud. Rue definitely taught them that."]}}]}]}}
];
SHORE_LEAVE3.forEach(function(sl){
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined11(sl.crew)){
        showDialogue("Shore leave, chapter three",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter three",[
          "Chapter three asks for chapter two first, captain — take the earlier shore leave with "+
          (sl.crew==="the full crew"?"the full crew at Castle Vaelmere":
           sl.crew==="Odessa Rusk"?"Odessa on the Vesperine terrace":sl.crew+" ashore")+
          ", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave3_"+sl.id)){
        showDialogue("Shore leave, chapter three",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave3_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave3=SHORE_LEAVE3;
function leave3Count(){
  return SHORE_LEAVE3.filter(function(sl){return flag("leave3_"+sl.id)}).length;
}
L.leave3Count=leave3Count;

/* ---------- the Regatta Season final ----------
   Two new routes on the margin run, and the final itself: when
   the season argues to a hundred points, Odessa Rusk races the
   Gullwing herself — berth or no berth, she borrows the Knife
   back for one tide — Gulvane to Marginalia, buoys in order. */
function seasonPts11(){return L.seasonPoints?L.seasonPoints():0}
function finalReady11(){
  return flag("marginVisited")&&odessaSettled11()&&seasonPts11()>=100&&
    !flag("raceWin_seasonfinal");
}
if(L.races){
  if(!L.races.some(function(r){return r.id==="marginalia"}))
    L.races.push({id:"marginalia",name:"Vesperine → Marginalia",from:"vesperine",to:"marginalia",
      buoys:[[111,45],[108.5,35]],rival:"Captain Corin Ashdown",speed:7.9,par:30,prize:1100,
      known:function(){return flag("marginVisited")},
      gate:"Second-verse water — stand on Marginalia first, north past Vesperine."});
  if(!L.races.some(function(r){return r.id==="longmargin"}))
    L.races.push({id:"longmargin",name:"Marginalia → Gulvane (the Long Margin Run)",from:"marginalia",to:"harbor",
      buoys:[[108,44],[90,59]],rival:"Bex, first mate of the Knife",speed:7.9,par:34,prize:1200,
      known:function(){return flag("marginVisited")},
      gate:"Second-verse water — stand on Marginalia first, north past Vesperine."});
  if(!L.races.some(function(r){return r.id==="seasonfinal"}))
    L.races.push({id:"seasonfinal",name:"THE SEASON FINAL — Gulvane → Marginalia",from:"harbor",to:"marginalia",
      buoys:[[92,59],[108,44]],rival:"Captain Odessa Rusk, herself",speed:8.1,par:30,prize:1500,
      known:function(){return finalReady11()||flag("raceWin_seasonfinal")},
      gate:"The final opens at 100 season points, with Marginalia charted and Odessa settled — then she races you herself."});
}
function openSeasonFinal(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Regatta Season final",text:"A race is already on the water, captain. The final keeps — Odessa is patient, in the way of weather with opinions."}]);
    return;
  }
  if(flag("raceWin_seasonfinal")){
    scene([
      {who:"The Regatta Season final",text:"The board chalks it in crimson and gold: the Gullwing, over Odessa Rusk herself, on the long margin run. The Final Pennant flies. The gulls have opinions, and for once they are all admiring."},
      {who:"Captain Odessa Rusk",text:"“Beaten fair, Gullwing, in the final, by a bootlace and a better crew. I shall tell it in every port with only slight improvements. Again, someday. Bring that crew — and supper.”"}]);
    return;
  }
  if(!finalReady11()){
    var why=[];
    if(!flag("marginVisited"))why.push("Marginalia is not charted yet — answer the second verse, then sail the ink-current east-northeast past Vesperine");
    if(!odessaSettled11())why.push("the sixth-berth decision is not settled — Odessa races the final as an ally, one way or the other");
    if(seasonPts11()<100)why.push("the season argues to "+seasonPts11()+" points, and the final opens at 100 — a win is ten, beating par five more");
    scene([
      {who:"The Regatta Season final",text:"The final board is chalked but covered, captain: "+why.join("; ")+"."},
      {who:"Captain Odessa Rusk",text:"“When the board uncovers, Gullwing, I race you myself — berth or no berth, I borrow the Knife back for one tide. Gulvane to Marginalia, buoys in order, no quarter. Manners impeccable — canvas otherwise.”"}]);
    return;
  }
  scene([
    {who:"The Regatta Season final",text:"One hundred points argued, eleven shores charted, and the board uncovers itself: THE SEASON FINAL — Gulvane to Marginalia, buoys past Lantern Rock and up the ink-current, against Captain Odessa Rusk herself."},
    {who:"Captain Odessa Rusk",text:"“Here is the final, Gullwing, and it is yours as much as mine. Berth or no berth, I borrow the Knife back for one tide — Bex has my standing orders and a grin I shall hear about. Buoys in order, winner takes the purse, the Final Pennant, and the bragging in every port. Choose.”",choice:[
      {label:"“Race you to the margin, Odessa. Properly.”",
       effect:function(){setTimeout(function(){if(L.startRace)L.startRace("seasonfinal")},50);return null}},
      {label:"“Not yet. The crew eats first. House rule.”",
       effect:function(){return["“House rule,” she agrees, solemn as a treaty. “Eat, then race. Juna's rule travels to finals, too. The board keeps, Gullwing — and so do I.”"]}}]}]);
}
staticInteract.push(
  {map:"world",x:62.5,y:57.5,r:2.6,label:"The Regatta Season final board — Gulvane pier",verb:"READ",
   fn:function(){openSeasonFinal()}},
  {map:"world",x:117.5,y:30.5,r:2.6,label:"The Regatta Season final board — Marginalia",verb:"READ",
   fn:function(){openSeasonFinal()}},
  {map:"world",x:123.5,y:26.5,r:2.6,label:"The Shore-to-Shore Regatta board — Marginalia",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:134.5,y:26.5,r:2.6,label:"The Regatta Season ladder — Marginalia",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
L.openSeasonFinal=openSeasonFinal;
L.finalReady=finalReady11;

/* annotated charts ride the hold like any cargo */
var CARGO11=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin"];
var _buyEntry11=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&e.id==="cargoMargin"){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO11.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry11(e);
};
/* marginfin run teal off the Marginalia dock */
var _onCatch11=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="margin"&&caught!=="marginfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.marginfin=(P.inv.marginfin||0)+1;
    caught="marginfin";
    setTimeout(function(){
      toast("Caught: Marginfin!","Striped like handwriting, teal as annotations. Bram pays ◆72 — or bake it with inkberry.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch11)_onCatch11(caught,zone);
};

/* ---------- the Still Water: the third verse ----------
   On the third listening, with the whole chord heard again, the
   second verse answered again, and the Redactor silenced, the
   stillness asks for the answer in margin order — below, above,
   tide, prism, gale — the way an annotation answers a chart.
   Listening, not killing; the mystery deepens and holds. */
var stillVerse3=null,stillVerse3Cooldown=0;
function stillVerse3Done(){return num("#stillVerse3Cycle")===ngCycle11()+1}
function stillVerse3Ready(){
  return ngCycle11()>=2&&L.chordWhole&&L.chordWhole()&&flag("stillVerse2Met")&&
    num("#stillVerse2Cycle")===ngCycle11()+1&&flag("marginBoss")&&!stillVerse3Done();
}
var NOTE_ANSWER3=[
  {id:"umbral",label:"Answer with the note below G first — the one G is only the edge of.",color:"#9a7ae8",freq:98},
  {id:"above",label:"Answer with the above note — first light, announced properly.",color:"#ffd98a",freq:1046},
  {id:"tide",label:"Answer with the tide note — G, warm as a held hand.",color:"#3aa8d8",freq:392},
  {id:"prism",label:"Answer with the prism note — light, folded true.",color:"#b8e8e2",freq:784},
  {id:"gale",label:"Answer with the bell note last — the gale, rung under water.",color:"#7ad8a8",freq:587}];
function stillVerse3Step(step){
  var want=NOTE_ANSWER3[step];
  var options=NOTE_ANSWER3.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+7))%7)-((b.freq*(step+7))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in five notes, in margin order. Answer them the way an annotation answers a chart — below first, captain. The crew holds its breath in harmony, at the edges.":
    "Note "+(step+1)+" of five, in margin order. The stillness leans closer, the way a harbor leans toward a bell it has heard twice.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=4){setTimeout(function(){stillVerse3Finale()},60);return null}
          setTimeout(function(){scene([stillVerse3Step(step+1)])},60);
          return["True, in margin order. The ring under the Gullwing brightens at the edges, like a chart learning its own annotation."];
        }
        setTimeout(function(){scene([stillVerse3Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong margin, like a bell rung in the second listening's order. Maren, quietly: “Below, above, tide, prism, gale, captain. Margin order. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse3(){
  if(stillVerse3||!stillVerse3Ready())return false;
  stillVerse3={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the third verse is this listening's answer; the earlier
     verses will keep for another listening */
  setNum("#leviathanCycle",ngCycle11()+1);
  setNum("#stillVerse3Visits",num("#stillVerse3Visits")+1);
  [98,392,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a third time — not calm, still, the way a room goes still when someone in it starts listening for the third time. The Gullwing's wake stops braiding, at the edges. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in the margin around them."},
    {who:"Maren Quill",text:"Captain. I charted this water twice and called the chart finished twice. The third listening disagrees, in teal ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us a question in the margin."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in margin order. Whatever it is, it listened to the whole chord twice and would like to hear it the way an annotation hears a chart. On purpose. From us."}];
  if(flag("marginBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in five notes, in margin order. Some audiences are not announced to. Some audiences are answered — three times."});
  lines.push(stillVerse3Step(0));
  scene(lines);
  return true;
}
function stillVerse3Finale(){
  scene([
    {who:"The Still Water",text:"Below. Above. Tide. Prism. Gale. The five rings under the Gullwing close into one, at the edges, and the vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard three times."},
    {who:"The Listener",text:"...You hear it too, then. Three times. Not waking. Not sleeping. Listening back — and now, annotating. Little sword-bearer. Little crew. When the chart runs out a third time, what will you write in the margin? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the third time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse3Withdraw()},50);return null}},
      {label:"“Our names, captain and crew, in the margin.”",
       effect:function(){setTimeout(function(){stillVerse3Complete("names")},50);return null}},
      {label:"Leave the margin blank, together, for whoever sails next.",
       effect:function(){setTimeout(function(){stillVerse3Complete("blank")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse3Complete("silence")},50);return null}}]}]);
}
function stillVerse3Withdraw(){
  stillVerse3=null;stillVerse3Cooldown=45;
  gainXp(28,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, at the edges. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the third time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the margin and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In margin order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse3Complete(how){
  var first=!flag("stillVerse3Met");
  setFlag("stillVerse3Met");
  setNum("#stillVerse3Cycle",ngCycle11()+1);
  stillVerse3={t:0,phase:"afterglow"};
  var gold=first?1200:600;
  gainGold(gold,ship.x,ship.y);gainXp(first?220:110,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff11(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff11("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.thirdVerse=true;
    rewardLine=" The Third Verse is yours — MENU → GEAR.";
  }
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="blank")gainXp(60,ship.x,ship.y);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [98,1046,392,784,587].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#2a9d8f",90,4.2,1.4,.12,-1.6);
  var howLines={
    names:[{who:"The Still Water",text:"Six names go into the margin in Maren's careful hand — captain and crew, berth by berth — and under the hull, vast and unhurried, something harmonizes, at the edges, the way an annotation harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, eleven shores away, will have opinions about this for years."}],
    blank:[{who:"The Still Water",text:"The margin stays blank, together, for whoever sails next — and the stillness deepens into something almost like approval, the way a held breath approves of being let go. Willa Sorn, eleven shores away, sharpens a pencil for nobody, and smiles at the gulls."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, at the edges, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, eleven shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — three times. When you begin again — and you will — I will be listening for the next verse, in whatever order the margin keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in margin order, and it asked us a question back, and nobody can prove a word of it. Hollis's kettle. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Three times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE THIRD VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse3Ready=stillVerse3Ready;
L.startStillVerse3=startStillVerse3;
L.stillVerse3State=function(){return stillVerse3};

/* ---------- the tick: cycle resets, verse, announcements ---------- */
var tickAcc11=0;
var _updatePlayer11=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the eleventh shore's road, like every
     other shore's: rings annotate again, the Redactor sleeps again.
     The annotation itself — stillVerse2Met — is never un-written. */
  if(num("#marginCycleSeen")!==ngCycle11()){
    setNum("#marginCycleSeen",ngCycle11());
    ["marginVisited","enteredMarginVault","ringsDone","marginBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#marginRings",395);
  }
  if(stillVerse3Cooldown>0)stillVerse3Cooldown-=dt;
  if(stillVerse3&&stillVerse3.phase==="afterglow"){
    stillVerse3.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#2a9d8f",3,1.2,1.1,.1,-.6);
    if(stillVerse3.t>26)stillVerse3=null;
  }
  /* the third verse takes this listening's Still Water once the
     second verse has been answered again */
  if(stillVerse3Ready()&&stillVerse3Cooldown<=0&&!stillVerse3&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse3();
  }
  _updatePlayer11(dt);
  if(!P.started)return;
  tickAcc11+=dt;
  if(tickAcc11>=.5){
    tickAcc11=0;
    /* the season final pays its due the moment the board chalks it */
    if(flag("raceWin_seasonfinal")&&!flag("seasonFinalReward")){
      setFlag("seasonFinalReward");
      P.ownedGear.finalPennant=true;
      aff11("Odessa Rusk",3);aff11("Wren Halloway",1);
      SFX.level();updateHUD();
      scene([
        {who:"The Regatta Season final",text:"Crimson and gold, argued over by two captains and every gull in the archipelago: the Final Pennant is yours, captain — won over Odessa Rusk herself, on the long margin run."},
        {who:"Captain Odessa Rusk",text:"“Champion of the season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with both of us. House rule.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE SEASON","The Final Pennant is yours — MENU → GEAR. Odessa has a rematch planned.",7600)});
    }
    /* chapter three, complete: six afternoons, witnessed */
    if(leave3Count()>=6&&!flag("leave3Done")){
      setFlag("leave3Done");
      P.ownedGear.thirdAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Shore leave, chapter three",text:"Six crew, three chapters of afternoons, every shore accounted for — markets, shrines, foundries, springs, castles, spires, terraces, and one annotation green in the margin of the chart."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Third Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships."}],
        function(){updateObjective();
          toast("THE THIRD AFTERNOON","Chapter three complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse2Met")&&!flag("marginVisited")&&
         !flag("marginAnnounced")&&P.mode==="sail"){
        setFlag("marginAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. East-northeast of everything, north past Vesperine, the ink-current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Marginalia, the Annotated Shore. Eleventh shore. Annotation terraces, ink pools, and a vault of three rings."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep wrote in our margin. Together, as always — eat before the dungeon. This one's rule travels with footnotes."}],
          function(){updateObjective()});
      }else if(stillVerse3Ready()&&num("#stillVerse3AnnouncedCycle")!==ngCycle11()+1&&
               P.mode==="sail"){
        setNum("#stillVerse3AnnouncedCycle",ngCycle11()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a third time — at the edges, if a stillness can have edges. The whole chord is whole a third time, the second verse answered again, and something under that stillness is listening for the third verse, in margin order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer annotated. Together, as always. Quietly. In margin order."}],
          function(){updateObjective()});
      }else if(finalReady11()&&!flag("finalAnnounced")){
        setFlag("finalAnnounced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — one hundred season points argued, eleven shores charted, and the final board uncovers itself! The Regatta Season final, captain: Gulvane to Marginalia, against Captain Odessa Rusk herself!" },
          {who:"Captain Odessa Rusk",text:"“Berth or no berth, Gullwing, I borrow the Knife back for one tide. Boards at Gulvane pier and Marginalia dock. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
