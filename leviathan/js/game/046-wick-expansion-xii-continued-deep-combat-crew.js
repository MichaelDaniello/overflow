/* Leviathan game script 046 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XII, continued — Deep combat, crew personal
   quests third chapters, the season-final rematch ladder against
   the whole rival roster, and the fourth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff12(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed12(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle12(){return L.ngCycle?L.ngCycle():0}
function odessaSettled12(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint12(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- combat: kinds, the Proofreader, Emendation -------- */
var KIND12=L.kind12;
function addKind12(kind,map,x,y,scale){
  var base=(kind==="proofwraith"||kind==="proofreader")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="proofwraith"?170:180)*(scale||1));
  return e;
}
var bossWarnAt12=0;
var _damageEnemy12=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="proofreader"&&!flag("ribbonsDone")){
    if(performance.now()-bossWarnAt12>4000){
      bossWarnAt12=performance.now();
      toast("It does not stir",
        "The Proofreader sleeps until the four ribbons hang true — gold lowest, violet below scarlet, teal highest.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy12(e,dmg,kx,ky,knock,crit);
  if(e.kind==="proofreader"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE PROOFREADER REVISES THE DRAFT":"THE PROOFREADER CRACKS LIKE CORAL GLASS",
          frac>0.5?"Proof wraiths answer the revision!":"One more breath, captain — finish the correction!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#e86a8a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind12("proofwraith","erratadeep",14,10,1.3);
          addKind12("proofwraith","erratadeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy12=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND12[e.kind]){
    var k=KIND12[e.kind];
    e.dead=e.kind==="proofreader"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#e86a8a":"#f2b8c8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"proofberry":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="proofreader"&&!flag("errataBoss")){
      setFlag("errataBoss");
      aff12("Wren Halloway",3);aff12("Maren Quill",3);aff12("Tova Renn",2);aff12("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff12("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Proofreader",text:"...THE CREW... IS... CORRECTED... IN THE MARGIN... THE REVISION... IS... WHOLE..."},
        {who:"The Corrected Deep",text:"The great coral of its body cracks along a seam of gold, and the inside of the correction lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, and one new shore revised in coral ink."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin — and in the correction. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Twelve shores, six berths, one chord, heard three times. There is one verse left, little sword-bearer: the Still Water is listening for it, in errata order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Errata Orb, captain, and the Corrected Blade — then Ivo's kettle, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twelfth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, CORRECTED","Tide, gale, below G, prism, above, dusk, margin — and the correction around them, announced in coral ink.",7600)})},600);
    }
    return;
  }
  _killEnemy12(e);
};
var _castSpell12=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="errata"){_castSpell12();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=1;P.castAnimT=.5;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,64,3.8,1.1,.11,-1.8);
  [98,587,1046,784,392].forEach(function(f,i){tone(f,.9,"sine",.1,null,i*.09)});
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7.5){
      damageEnemy(e,Math.round(rand(38,50))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,2.8);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#e86a8a",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(18);restoreMp(7);
  if(L.addCharge)L.addCharge(12);
  toast("EMENDATION","A correction lands after the argument — every foe close by is revised, and the crew mends in the revision.",4600);
  if(hit)SFX.hit();
};
/* the Proofreader sleeps through its puzzle; below two-thirds
   health it revises a ring where the captain stands — fair */
var nova12={phase:"idle",t:3,x:0,y:0};
var _updateEnemies12=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="proofreader"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("ribbonsDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="proofreader"&&e.hp>0&&!flag("ribbonsDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies12(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova12.phase="idle";nova12.t=3;return}
  nova12.t-=dt;
  if(nova12.phase==="idle"&&nova12.t<=0){
    nova12.phase="warn";nova12.t=1.15;
    nova12.x=P.x;nova12.y=P.y;
    dmgNumber(nova12.x,nova12.y-2,"!","hurt");
    tone(1760,.3,"sine",.06,1318);
  }else if(nova12.phase==="warn"&&nova12.t<=0){
    nova12.phase="idle";nova12.t=rand(3.4,4.8);
    spawnBurst(nova12.x,nova12.y-.4,"#e86a8a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova12.x,nova12.y)<1.9){
      hurtPlayer(rand(25,34),nova12.x,nova12.y);
      toast("The revision lands!","It has your address, captain — corrected. Keep moving.");
    }else dmgNumber(nova12.x,nova12.y-1.8,"missed","xp");
  }
};
L.nova12State=function(){return nova12};
var _openChest12=openChest;
openChest=function(c){
  if((c.loot.orb==="errata"||c.loot.gear==="correctedBlade")&&!flag("ribbonsDone")){
    SFX.deny();
    showDialogue("The correction reliquary",["No lock, no keyhole — four ribbon-shaped hollows in the lid, scarlet, gold, teal, and violet. The ribbons are waiting, and each lever raises one notch."]);
    return;
  }
  _openChest12(c);
};

/* Odessa answers the Proofreader too */
var ally12=null,ally12CooldownUntil=0,ally12Summoned=false;
function bossNear12(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="proofreader"||e.map!==P.map||e.hp<=0||!flag("ribbonsDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa12=L.summonOdessa;
function summonOdessa12(){
  var boss=bossNear12();
  if(!boss||!flag("rivalAlly"))return _summonOdessa12();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally12){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally12Summoned||performance.now()<ally12CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally12Summoned=true;
  ally12CooldownUntil=performance.now()+90000;
  var odessa=npcNamed12("Odessa Rusk");
  ally12={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally12.x,ally12.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,58+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Proofreader. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa12;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear12()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa12();
  }
},true);
var _ensureHUD12=ensureHUD;
ensureHUD=function(){
  _ensureHUD12();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden12Hook){
    b.dataset.warden12Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear12()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa12();
      }
    },true);
  }
};
L.ally12State=function(){return ally12};
L.bossNear12=bossNear12;

/* the full crew, corrected: the Emendation volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="emendation"}))
  L.combos.push({id:"emendation",name:"The Emendation",crew:"the full crew",cost:75,color:"#e86a8a",
    desc:"Six berths, one correction after the argument: every foe close by is revised firmly, and the crew is mended in the revision.",
    unlocked:function(){return flag("errataBoss")&&odessaSettled12()},
    hint:"Silence the Proofreader below Errata, with Odessa settled one way or the other."});
function emendationSelected12(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="emendation"&&sel.unlocked());
}
function triggerEmendation12(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="emendation"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the correction for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [98,587,1046,784,392,1568].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(42,54))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.4);
  });
  healPlayer(16);
  toast("THE EMENDATION","Six berths, one correction: “Revised — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo12=L.triggerCombo;
L.triggerCombo=function(){
  if(emendationSelected12())return triggerEmendation12();
  return _triggerCombo12();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&emendationSelected12()){
    e.preventDefault();e.stopPropagation();audio();triggerEmendation12();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&emendationSelected12()){
    e.preventDefault();e.stopPropagation();audio();triggerEmendation12();
  }
},true);

/* ---------- crew personal quests, third chapters ----------
   Each asks for the second chapter first, begins where that choice
   landed on Aurelith, and resolves on Errata, the twelfth shore.
   Stage rides the same q.talk counter: 4 = second chapter done,
   5 = third begun, 6 = third done. Odessa's third chapter asks
   for her Marginalia shore leave and the sixth-berth decision. */
function crewJoined12(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled12();
  return false;
}
var PERSONAL3=[
  {id:"wren",crew:"Wren Halloway",title:"Wren's Address",gear:"wrenAddress",
   start:{x:90.5,y:113.5,label:"Personal III: Wren, Aurelith meadow"},
   resolve:{x:110.5,y:18.5,label:"Personal III: Wren, Errata dock"},
   startLines:function(){return[
     {who:"West meadow, Aurelith",text:"Wren is turning a corrected address over in her hands, the way she once turned a compass and then a letter. The handwriting is hers, grown. The address is blank, on purpose, which is new."},
     {who:"Wren Halloway",text:"I sent the letter, captain. Now there's a shore that exists because the deep corrected the margin, and Ivo keeps a post box for sailors with no address. I want to leave one properly — not to him, not from me. For whoever sails next. Will you take me to Errata?",choice:[
       {label:"“Errata, then. Leave it properly, together.”",
        effect:function(){aff12("Wren Halloway",2);
          return["“Together.” She tucks the address inside her jacket like a held note. “Errata dock, captain, by the correction stones. Ask me there — and mean it.”"]}},
       {label:"“What address does a scout leave?”",
        effect:function(){aff12("Wren Halloway",2);
          return["“A true one, finally.” She grins, wobbly at the edges. “Errata, captain. Together. The compass already agrees.”"]}},
       {label:"Sit in the meadow and watch the chimes a while first.",
        effect:function(){aff12("Wren Halloway",1);healPlayer(16);
          return["Gulls, dawn, an address humming faintly in G. Wren leans on your shoulder like a chart weight. “Errata, then. When you're ready. I almost am.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Errata dock, the Shore of Corrections",text:"Coral ribbons, mirror pools, and Wren reading a corrected address aloud to the upper margin. The proof pines answer a fraction late, in G, the way the deep always has — only kinder, up here."},
     {who:"Wren Halloway",text:"...Huh. Addressed, I think. Captain — what does it say, for the record? I wrote it three ways and Ivo refuses to choose for me.",choice:[
       {label:"“The Gullwing, wherever she is standing.”",
        effect:function(){aff12("Wren Halloway",3);P.ownedGear.wrenAddress=true;gainXp(44,P.x,P.y);
          return["She presses the copy into your hand and closes your fingers over it. “Then you carry the address, captain. Wren's Address — wear it. It points at G, at home, and at me, in that order of reliability.” (Wren's Address added to your gear)"]}},
       {label:"“Errata, for whoever sails next.”",
        effect:function(){aff12("Wren Halloway",3);P.ownedGear.wrenAddress=true;gainXp(44,P.x,P.y);
          return["She sets it in Ivo's post box, and keeps the copy for the ship. “For the next captain who sails toward humming things.” (Wren's Address added to your gear)"]}},
       {label:"“With you. It was always addressed to you anyway.”",
        effect:function(){aff12("Wren Halloway",3);P.ownedGear.wrenAddress=true;gainXp(44,P.x,P.y);healPlayer(24);
          return["“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the address agrees. Especially the address.” (Wren's Address added to your gear)"]}}]}]}},
  {id:"maren",crew:"Maren Quill",title:"Maren's Correction",gear:"marenCorrection",
   start:{x:100.5,y:110.5,label:"Personal III: Maren, Aurel observatory"},
   resolve:{x:115.5,y:15.5,label:"Personal III: Maren, Errata proof terrace"},
   startLines:function(){return[
     {who:"Aurel Observatory, Aurelith",text:"Maren is copying the finished margin into a fresh atlas, dawn and dusk and annotation in a careful hand. After it, one more page — corrected in coral ink that is not hers, with a shore northwest of Marginalia."},
     {who:"Maren Quill",text:"I charted the dark for eleven years, captain, the dawn for one, and the margin for one more. Now the deep has corrected my atlas. Prudence Vale keeps the proof terrace on Errata. I want the correction finished properly — keeper to proofwright. Will you take me?",choice:[
       {label:"“Errata, then. Finish the correction properly.”",
        effect:function(){aff12("Maren Quill",2);
          return["“Properly.” She rolls the atlas like a treaty. “Proof terrace, captain. Lantern lit, chart open, correction coming. That's the whole arrangement.”"]}},
       {label:"“Ready to be corrected by the deep?”",
        effect:function(){aff12("Maren Quill",2);
          return["“The rule was a keeper stays.” She looks at the coral ink, then at you. “Then a captain asked, three times. Errata, captain. Let's finish the correction.”"]}},
       {label:"Leave a coin by the observatory steps together first.",
        effect:function(){aff12("Maren Quill",1);healPlayer(16);
          return["Two coins, side by side, for safe returns. The chimes ripple once, a fraction late. “Keeper's work,” Maren says, content. “Now the correction, and the last margin.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Proof terrace, Errata",text:"Prudence Vale's corrections cover the terrace stones, coral ink and white saltglass in a careful hand. Maren opens the atlas to the corrected page and waits, pen ready, lantern lit against a revision that is listening politely."},
     {who:"Maren Quill",text:"Honestly, captain. Eleven years of dark margins come down to one corrected line. What do I write under Errata?",choice:[
       {label:"“Here be listening — revised, politely.”",
        effect:function(){aff12("Maren Quill",3);P.ownedGear.marenCorrection=true;gainXp(44,P.x,P.y);
          return["She writes it word for word, and under it, smaller: 'charted from inside, with crew, corrected.' Prudence pretends not to applaud. “For the atlas,” Maren says, and presses the correction on you. (Maren's Correction added to your gear)"]}},
       {label:"“Here be home, if you sail it right.”",
        effect:function(){aff12("Maren Quill",3);P.ownedGear.marenCorrection=true;gainXp(44,P.x,P.y);healPlayer(24);
          return["“Home.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the correction from inside it. Progress, captain.” (Maren's Correction added to your gear)"]}},
       {label:"Leave the last line blank, together, for whoever sails next.",
        effect:function(){aff12("Maren Quill",3);aff12("Prudence Vale",2);P.ownedGear.marenCorrection=true;gainXp(44,P.x,P.y);
          return["They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some corrections are the next crew's,” Maren says, smiling. (Maren's Correction added to your gear)"]}}]}]}},
  {id:"tova",crew:"Tova Renn",title:"Tova's Hearth",gear:"tovaHearth",
   start:{x:96.5,y:113.5,label:"Personal III: Tova, Aurelith warm pool"},
   resolve:{x:123.5,y:20.5,label:"Personal III: Tova, Errata mirror pool"},
   startLines:function(){return[
     {who:"Warm pool, Aurelith",text:"Tova is standing in the shallows with her sleeves rolled, thawing at sunrise, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a correction."},
     {who:"Tova Renn",text:"Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere and my hello to the dawn here, captain. Now I want the corrected shore: mirror pool, coral ribbons, no ice anywhere in the story. Errata. Will you take me?",choice:[
       {label:"“Errata's mirror pool. Warmest correction we know.”",
        effect:function(){aff12("Tova Renn",2);
          return["“Corrected shore.” She coils her sleeves down like a decision. “Mirror pool southeast of the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”"]}},
       {label:"“Staying by choice still suits you.”",
        effect:function(){aff12("Tova Renn",2);
          return["“It does if the correction does it with me.” She grins into the steam. “Errata, captain. Defrosting in the upper margin this time — with crew.”"]}},
       {label:"Share the pool in silence a while first.",
        effect:function(){aff12("Tova Renn",1);healPlayer(16);
          return["Steam, first light, five notes breathing in. “Errata next, captain. The corrected pool. I owe the cold a goodbye said in coral.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Mirror pool, Errata",text:"Steam over bright water, proofberries beyond, coral ribbons breathing in so slowly you feel it in your ribs. Tova stands in the shallows with her sleeves rolled, thawing in the correction, entirely."},
     {who:"Tova Renn",text:"Ask me properly, captain. Warm water, corrected shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",choice:[
       {label:"“Warmth. For Frostmere, and for us.”",
        effect:function(){aff12("Tova Renn",3);P.ownedGear.tovaHearth=true;gainXp(44,P.x,P.y);healPlayer(28);
          return["“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, full crew. Best trade Frostmere ever made.” (Tova's Hearth added to your gear)"]}},
       {label:"“Staying. By choice, in the correction.”",
        effect:function(){aff12("Tova Renn",3);P.ownedGear.tovaHearth=true;gainXp(44,P.x,P.y);
          return["“Staying by choice is different.” She raises a mug Ivo left on the stones. “Ivo says the beds are made whenever. I told him the Gullwing's berths count as beds. He corrected the count to seven.” (Tova's Hearth added to your gear)"]}},
       {label:"Share the pool in silence and let the ribbons answer.",
        effect:function(){aff12("Tova Renn",3);P.ownedGear.tovaHearth=true;gainXp(44,P.x,P.y);
          return["Steam, coral light, five notes breathing in. Some answers are just being warm, together, in the correction. (Tova's Hearth added to your gear)"]}}]}]}},
  {id:"briony",crew:"Ser Briony Hart",title:"Briony's Proclamation",gear:"brionyProclamation",
   start:{x:94.5,y:110.5,label:"Personal III: Briony, Aurelith chime green"},
   resolve:{x:116.5,y:16.5,label:"Personal III: Briony, Errata proclamation green"},
   startLines:function(){return[
     {who:"Chime green, Aurelith",text:"Briony is reading the chime grass the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a coral ribbon is tied where the herald's knot should be."},
     {who:"Ser Briony Hart",text:"I announced us here, captain, to the fifth note itself. Now there is a twelfth shore keeping the correction in ribbons, and a herald should announce her crew there too — properly, in the upper margin. Will you take me?",choice:[
       {label:"“Errata's proclamation green. Announce us properly.”",
        effect:function(){aff12("Ser Briony Hart",2);
          return["“Properly.” She stands herald-straight and tries not to grin. “Proclamation green, captain, below the proof terrace. Standard furled until the moment. That's the order of things.”"]}},
       {label:"“What will you announce, this time?”",
        effect:function(){aff12("Ser Briony Hart",2);
          return["“Us. All of it, corrected.” No deliberation at all. “Six berths, twelve shores, one chord. Proclamation green, captain. Let the correction hear it.”"]}},
       {label:"Watch the chimes a while first.",
        effect:function(){aff12("Ser Briony Hart",1);healPlayer(16);
          return["Chimes, dawn, slow time below. “Three hundred years of weather,” Briony says. “Now Errata, and an announcement in the upper margin.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Proclamation green, Errata",text:"Coral ribbons, white saltglass, and the terrace keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair."},
     {who:"Ser Briony Hart",text:"Last choice is yours, captain, and then I announce it to the correction itself. Who are we, for the record — revised?",choice:[
       {label:"“The crew of the Gullwing. Together, as always.”",
        effect:function(){aff12("Ser Briony Hart",3);P.ownedGear.brionyProclamation=true;gainXp(44,P.x,P.y);
          return["“HEAR YE.” The ribbons ripple once, in five notes. “The crew of the Gullwing — six berths, twelve shores, one chord — together, as always!” She ties the coral ribbon to your satchel. (Briony's Proclamation added to your gear)"]}},
       {label:"“Listeners. Above, below, and corrected, politely.”",
        effect:function(){aff12("Ser Briony Hart",3);P.ownedGear.brionyProclamation=true;gainXp(44,P.x,P.y);
          return["“HEAR YE.” Her voice carries to the dock. “Listeners, above, below, between, in the margin, and in the correction, who listen back politely!” The ribbons glow the color of dawn. (Briony's Proclamation added to your gear)"]}},
       {label:"“Yours to announce, herald. Make it yours.”",
        effect:function(){aff12("Ser Briony Hart",3);P.ownedGear.brionyProclamation=true;gainXp(44,P.x,P.y);healPlayer(24);
          return["She goes quiet, then stands taller than the ribbons. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, corrected!” The banners at home will hear about this. So will the correction. (Briony's Proclamation added to your gear)"]}}]}]}},
  {id:"odessa",crew:"Odessa Rusk",title:"Odessa's Signature",gear:"odessaSignature",
   start:{x:118.5,y:29.5,label:"Personal III: Odessa, Marginalia dock"},
   resolve:{x:111.5,y:20.5,label:"Personal III: Odessa, Errata dock"},
   startLines:function(){return[
     {who:"Marginalia dock, the Annotated Shore",text:"Odessa Rusk is annotating a chart with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — unsigned."},
     {who:"Captain Odessa Rusk",text:"A personal matter, Gullwing, which I do not have, officially, third chapter. You brought my nameplate home and argued my berth with me. Now there is a corrected shore with a proof terrace, and Prudence Vale will witness a signature properly. Will you take me to Errata and watch me sign my own name?",choice:[
       {label:"“Errata, then. Sign it properly, together.”",
        effect:function(){aff12("Odessa Rusk",2);
          return["“Together.” She folds the name fair-copy like a treaty. “Errata dock, captain, by the correction stones. Ask me there — and mean it. Manners impeccable, ink otherwise.”"]}},
       {label:"“What does a captain sign, third chapter?”",
        effect:function(){aff12("Odessa Rusk",2);
          return["“Her own name, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Errata, Gullwing. Together. The Knife already agrees.”"]}},
       {label:"Sit on the dock and watch both ships a while first.",
        effect:function(){aff12("Odessa Rusk",1);healPlayer(16);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the margin. “Errata, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Errata dock, the Shore of Corrections",text:"Coral ribbons, mirror pools, and Captain Odessa Rusk signing her own name under her own nameplate, witnessed by Prudence Vale, two crews, and every gull in the upper margin. The ribbons answer a fraction late, in G."},
     {who:"Captain Odessa Rusk",text:"...Signed, I think. Captain — what does it say, for the record? I wrote it three ways and Prudence refuses to choose for me. Manners impeccable, Gullwing. Choose.",choice:[
       {label:"“Odessa Rusk, captain of the Polite Knife.”",
        effect:function(){aff12("Odessa Rusk",3);P.ownedGear.odessaSignature=true;gainXp(44,P.x,P.y);
          return["She presses the copy into your hand and closes your fingers over it. “Then you carry the signature, Gullwing. Odessa's Signature — wear it. It points at G, at the Knife, and at me, in that order of reliability.” (Odessa's Signature added to your gear)"]}},
       {label:"“Odessa Rusk, sixth berth of the Gullwing.”",
        effect:function(){aff12("Odessa Rusk",3);P.ownedGear.odessaSignature=true;gainXp(44,P.x,P.y);healPlayer(24);
          return["“Sixth berth, signed.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one signature. Together, as always — just with more lanterns.” (Odessa's Signature added to your gear)"]}},
       {label:"“Yours to sign, captain. Make it yours.”",
        effect:function(){aff12("Odessa Rusk",3);P.ownedGear.odessaSignature=true;gainXp(44,P.x,P.y);
          return["She goes quiet, then signs taller than the ribbons. “Odessa Rusk,” she announces, to the correction itself. “Captain, crew, rival, ally — corrected, and mine.” The gulls applaud. Kit definitely taught them that. (Odessa's Signature added to your gear)"]}}]}]}}
];
function personal3Stage(q){
  return q.id==="odessa"?num("#pq_odessa3"):num("#pq_"+q.id);
}
function personal3SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa3",v);else setNum("#pq_"+q.id,v);
}
function personal3Need(q){return q.id==="odessa"?0:4}
function personal3Begun(q){return q.id==="odessa"?1:5}
function personal3DoneStage(q){return q.id==="odessa"?2:6}
PERSONAL3.forEach(function(q){
  clearPoint12(q.start.x,q.start.y);
  clearPoint12(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal3Stage(q);
      if(!crewJoined12(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a third chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a third chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave3_odessa_marginalia")){
        showDialogue(q.title,["A third chapter waits here, captain — but Odessa's Marginalia shore leave comes first. Take the afternoon with her on this dock, chapter three of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal3Need(q)){
        showDialogue(q.title,["A third chapter waits here, captain — but the second comes first. See "+q.crew.split(" ")[0]+"'s second personal matter through on Aurelith, then come back. Together, as always."]);
        return;
      }
      if(st>=personal3DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the correction. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal3Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Errata — "+q.resolve.label.replace("Personal III: ","")+". The memory builds, like a chart, corrected."]);
        return;
      }
      personal3SetStage(q,personal3Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal3Stage(q);
      if(!crewJoined12(q.crew)||st<personal3Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the third chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal III: ","")+"."]);
        return;
      }
      if(st>=personal3DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the correction. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal3SetStage(q,personal3DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests3=PERSONAL3;
L.personal3Stage=function(id){
  var q=PERSONAL3.filter(function(x){return x.id===id})[0];
  return q?personal3Stage(q):0;
};
function personal3Count(){
  return PERSONAL3.filter(function(q){
    return personal3Stage(q)>=personal3DoneStage(q)}).length;
}
L.personal3Count=personal3Count;

/* ---------- two new routes on the correction run ---------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="errata"}))
    L.races.push({id:"errata",name:"Marginalia → Errata",from:"marginalia",to:"errata",
      buoys:[[111,24],[107,22]],rival:"Captain Rhea Voss",speed:8.0,par:24,prize:1300,
      known:function(){return flag("errataVisited")},
      gate:"Third-verse water — stand on Errata first, northwest of Marginalia."});
  if(!L.races.some(function(r){return r.id==="longerrata"}))
    L.races.push({id:"longerrata",name:"Errata → Gulvane (the Long Correction Run)",from:"errata",to:"harbor",
      buoys:[[108,34],[92,59]],rival:"Bex, first mate of the Knife",speed:8.1,par:36,prize:1400,
      known:function(){return flag("errataVisited")},
      gate:"Third-verse water — stand on Errata first, northwest of Marginalia."});
}

/* ---------- the season-final rematch ladder ----------
   The final is won; now every rival on the board wants a name
   back. Seven rungs, in order, each on that rival's own route
   with a faster rival alongside. Wins ride in q.scenes, the
   active rung in q.talk, so the ladder survives save codes and
   a mid-race load simply chalks the rung down as weather. */
var REMATCH_LADDER=[
  {id:"pell",name:"Old Pell",route:"gullrest",boost:.7,prize:250,
   line:"Retired, allegedly. The board says otherwise, captain. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"sothmere",boost:.7,prize:350,
   line:"Sothmere water, Gullwing, and I know every stone's opinion of it. Buoys in order. No cutting the pale water."},
  {id:"odo",name:"Captain Odo Marr",route:"hollow",boost:.7,prize:450,
   line:"The Crown's current, captain, and a coin left for safe returns. Buoys in order. The ring light is watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"cindermere",boost:.7,prize:550,
   line:"Frost to ember, Gullwing, the way the season taught us. Buoys in order. Mind the mountain's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"serein",boost:.7,prize:650,
   line:"Castle to bright port, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longmargin",boost:.45,prize:800,
   line:"Captain's orders, Gullwing: race you proper, no quarter, supper after. The long margin run. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"seasonfinal",boost:.35,prize:1000,
   line:"The final, again, Gullwing — berth or no berth, I borrow the Knife back for one tide. Gulvane to Marginalia. Manners impeccable — canvas otherwise."}];
function rematchRoute(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematchWon(id){return flag("rematchWin_"+id)}
function rematchCount(){
  return REMATCH_LADDER.filter(function(r){return rematchWon(r.id)}).length;
}
function rematchUnlocked(i){
  return flag("raceWin_seasonfinal")&&(i===0||rematchWon(REMATCH_LADDER[i-1].id));
}
function restoreRematchSpeed(){
  REMATCH_LADDER.forEach(function(rung){
    var r=rematchRoute(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch(i){
  var rung=REMATCH_LADDER[i],route=rematchRoute(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Rematch Ladder",text:"A race is already on the water, captain. The ladder keeps — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematchUnlocked(i)){
    scene([{who:"The Rematch Ladder",text:flag("raceWin_seasonfinal")?
      "That rung is covered, captain: beat "+REMATCH_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The rematch board is chalked but covered, captain: win the Regatta Season final against Odessa herself first — one hundred season points, Marginalia charted, Odessa settled — and every rival on the board will want a name back."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Rematch Ladder",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematchRaceActive",i+1);
  setNum("#rematchRaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematchRaceActive",0);
    restoreRematchSpeed();
    return false;
  }
  setTimeout(function(){
    toast("REMATCH — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematchLadder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Rematch Ladder",text:"A race is already on the water, captain. The ladder keeps — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("raceWin_seasonfinal")){
    scene([
      {who:"The Rematch Ladder",text:"The rematch board is chalked but covered, captain: win the Regatta Season final against Odessa herself first — one hundred season points, Marginalia charted, Odessa settled — and every rival on the board will want a name back, in order: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself."},
      {who:"Captain Odessa Rusk",text:"“Win the final first, Gullwing. Then the whole roster queues up to lose to you properly, one rung at a time. I insist on going last. Manners.”"}]);
    return;
  }
  var lines=["The season-final rematch ladder: every rival on the board, in order, each on their own route with a faster rival alongside. First win on a rung pays its purse; the whole roster pays the Whole Roster Pennant.",
    "Rungs beaten: "+rematchCount()+" / "+REMATCH_LADDER.length];
  REMATCH_LADDER.forEach(function(rung,i){
    var route=rematchRoute(rung);
    lines.push((rematchWon(rung.id)?"⚓ ":rematchUnlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematchWon(rung.id)?" · beaten":
      rematchUnlocked(i)?" · uncovered":" · beat "+REMATCH_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematchWon(rung.id)?" · beaten again for pride":"")+
        (rematchUnlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematchUnlocked(i))
          return["That rung is covered, captain: beat "+REMATCH_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps.”"]}});
  scene([{who:"The Rematch Ladder",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:64.5,y:59.5,r:2.6,label:"The Rematch Ladder board — Gulvane pier",verb:"READ",
   fn:function(){openRematchLadder()}},
  {map:"world",x:119.5,y:30.5,r:2.6,label:"The Rematch Ladder board — Marginalia",verb:"READ",
   fn:function(){openRematchLadder()}},
  {map:"world",x:123.5,y:16.5,r:2.6,label:"The Rematch Ladder board — Errata",verb:"READ",
   fn:function(){openRematchLadder()}},
  {map:"world",x:122.5,y:15.5,r:2.3,label:"The Shore-to-Shore Regatta board — Errata",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:124.5,y:18.5,r:2.3,label:"The Regatta Season ladder — Errata",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint12(64.5,59.5);clearPoint12(119.5,30.5);clearPoint12(123.5,16.5);
clearPoint12(122.5,15.5);clearPoint12(124.5,18.5);
L.rematchLadder=REMATCH_LADDER;
L.openRematchLadder=openRematchLadder;
L.startRematch=startRematch;
L.rematchCount=rematchCount;
L.rematchUnlocked=rematchUnlocked;

/* corrected charts ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO12=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata"];
var _buyEntry12=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO12.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO12.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry12(e);
};
/* erratafin run coral off the Errata dock */
var _onCatch12=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="errata"&&caught!=="erratafin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.erratafin=(P.inv.erratafin||0)+1;
    caught="erratafin";
    setTimeout(function(){
      toast("Caught: Erratafin!","Striped like correction ribbons, coral as revisions. Oren pays ◆80 — or bake it with proofberry.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch12)_onCatch12(caught,zone);
};

/* ---------- the Still Water: the fourth verse ----------
   On the fourth listening, with the whole chord heard again, the
   third verse answered again, and the Proofreader silenced, the
   stillness asks for the answer in errata order — below, gale,
   above, prism, tide — margin order read from both edges inward,
   the way a correction answers a chart. Listening, not killing;
   the mystery deepens and holds. */
var stillVerse4=null,stillVerse4Cooldown=0;
function stillVerse4Done(){return num("#stillVerse4Cycle")===ngCycle12()+1}
function stillVerse4Ready(){
  return ngCycle12()>=3&&L.chordWhole&&L.chordWhole()&&flag("stillVerse3Met")&&
    num("#stillVerse3Cycle")===ngCycle12()+1&&flag("errataBoss")&&!stillVerse4Done();
}
var NOTE_ANSWER4=[
  {id:"umbral",label:"Answer with the note below G first — the one G is only the edge of.",color:"#9a7ae8",freq:98},
  {id:"gale",label:"Answer with the bell note — the gale, rung under water.",color:"#7ad8a8",freq:587},
  {id:"above",label:"Answer with the above note — first light, announced properly.",color:"#ffd98a",freq:1046},
  {id:"prism",label:"Answer with the prism note — light, folded true.",color:"#b8e8e2",freq:784},
  {id:"tide",label:"Answer with the tide note last — G, warm as a held hand.",color:"#3aa8d8",freq:392}];
function stillVerse4Step(step){
  var want=NOTE_ANSWER4[step];
  var options=NOTE_ANSWER4.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+11))%7)-((b.freq*(step+11))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in five notes, in errata order. Answer them the way a correction answers a chart — below first, captain, then read the margin from both edges inward. The crew holds its breath in harmony, corrected.":
    "Note "+(step+1)+" of five, in errata order. The stillness leans closer, the way a harbor leans toward a bell it has heard three times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=4){setTimeout(function(){stillVerse4Finale()},60);return null}
          setTimeout(function(){scene([stillVerse4Step(step+1)])},60);
          return["True, in errata order. The ring under the Gullwing brightens at the edges, like a chart learning its own correction."];
        }
        setTimeout(function(){scene([stillVerse4Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong draft, like a bell rung in the third listening's order. Maren, quietly: “Below, gale, above, prism, tide, captain. Errata order — both edges inward. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse4(){
  if(stillVerse4||!stillVerse4Ready())return false;
  stillVerse4={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the fourth verse is this listening's answer; the earlier
     verses will keep for another listening */
  setNum("#leviathanCycle",ngCycle12()+1);
  setNum("#stillVerse4Visits",num("#stillVerse4Visits")+1);
  [98,587,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a fourth time — not calm, still, the way a room goes still when someone in it starts listening for the fourth time. The Gullwing's wake stops braiding, corrected. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in the correction around them."},
    {who:"Maren Quill",text:"Captain. I charted this water three times and called the chart finished three times. The fourth listening disagrees, in coral ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave uncorrected."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in errata order. Whatever it is, it listened to the whole chord three times and would like to hear it the way a correction hears a chart. On purpose. From us."}];
  if(flag("errataBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in five notes, in errata order. Some audiences are not announced to. Some audiences are answered — four times."});
  lines.push(stillVerse4Step(0));
  scene(lines);
  return true;
}
function stillVerse4Finale(){
  scene([
    {who:"The Still Water",text:"Below. Gale. Above. Prism. Tide. The five rings under the Gullwing close into one, corrected, and the vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard four times."},
    {who:"The Listener",text:"...You hear it too, then. Four times. Not waking. Not sleeping. Listening back — and now, correcting. Little sword-bearer. Little crew. When the chart runs out a fourth time, what will you leave uncorrected? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the fourth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse4Withdraw()},50);return null}},
      {label:"“Our names, captain and crew, uncorrected.”",
       effect:function(){setTimeout(function(){stillVerse4Complete("names")},50);return null}},
      {label:"Leave the correction blank, together, for whoever sails next.",
       effect:function(){setTimeout(function(){stillVerse4Complete("blank")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse4Complete("silence")},50);return null}}]}]);
}
function stillVerse4Withdraw(){
  stillVerse4=null;stillVerse4Cooldown=45;
  gainXp(32,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, corrected. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the fourth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the correction and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In errata order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse4Complete(how){
  var first=!flag("stillVerse4Met");
  setFlag("stillVerse4Met");
  setNum("#stillVerse4Cycle",ngCycle12()+1);
  setNum("#stillVerse4Answer",how==="names"?1:how==="blank"?2:3);
  stillVerse4={t:0,phase:"afterglow"};
  var gold=first?1400:700;
  gainGold(gold,ship.x,ship.y);gainXp(first?260:130,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff12(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff12("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.fourthVerse=true;
    rewardLine=" The Fourth Verse is yours — MENU → GEAR.";
  }
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="blank")gainXp(70,ship.x,ship.y);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [98,587,1046,784,392].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#e86a8a",90,4.2,1.4,.12,-1.6);
  var howLines={
    names:[{who:"The Still Water",text:"Six names go into the correction in Maren's careful hand — captain and crew, berth by berth, uncorrected — and under the hull, vast and unhurried, something harmonizes, corrected, the way a revision harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twelve shores away, will have opinions about this for years."}],
    blank:[{who:"The Still Water",text:"The correction stays blank, together, for whoever sails next — and the stillness deepens into something almost like approval, the way a held breath approves of being let go. Prudence Vale, twelve shores away, sharpens a pencil for nobody, and smiles at the gulls."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, corrected, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, twelve shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — four times. When you begin again — and you will — I will be listening for the next verse, in whatever order the correction keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in errata order, and it asked us a question back, and nobody can prove a word of it. Ivo's kettle. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Four times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE FOURTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse4Ready=stillVerse4Ready;
L.startStillVerse4=startStillVerse4;
L.stillVerse4State=function(){return stillVerse4};

/* ---------- the tick: cycle resets, rematches, verse, news ----- */
var tickAcc12=0;
var _updatePlayer12=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the twelfth shore's road, like every
     other shore's: ribbons correct again, the Proofreader sleeps
     again. The correction itself — stillVerse3Met — is never
     un-written, and personal chapters and rematch wins are kept. */
  if(num("#errataCycleSeen")!==ngCycle12()){
    setNum("#errataCycleSeen",ngCycle12());
    ["errataVisited","enteredErrataDeep","ribbonsDone","errataBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#errataRibbons",141);
  }
  if(stillVerse4Cooldown>0)stillVerse4Cooldown-=dt;
  if(stillVerse4&&stillVerse4.phase==="afterglow"){
    stillVerse4.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#e86a8a",3,1.2,1.1,.1,-.6);
    if(stillVerse4.t>26)stillVerse4=null;
  }
  /* the fourth verse takes this listening's Still Water once the
     third verse has been answered again */
  if(stillVerse4Ready()&&stillVerse4Cooldown<=0&&!stillVerse4&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse4();
  }
  _updatePlayer12(dt);
  if(!P.started)return;
  tickAcc12+=dt;
  if(tickAcc12>=.5){
    tickAcc12=0;
    /* a rematch rung pays its due once the finish scene clears;
       a loss or a struck race simply chalks down as weather */
    var activeRematch=Math.round(num("#rematchRaceActive"));
    if(activeRematch>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH_LADDER[activeRematch-1];
      setNum("#rematchRaceActive",0);
      restoreRematchSpeed();
      if(rung&&num("#raceWins")>num("#rematchRaceWins0")){
        var firstWin=!rematchWon(rung.id);
        if(firstWin){
          setFlag("rematchWin_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(40,P.x,P.y);
          aff12("Wren Halloway",1);
          if(rung.id==="odessa")aff12("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Rematch Ladder",text:"Rung "+activeRematch+" of "+REMATCH_LADDER.length+" chalks itself in coral and gold: the Gullwing, over "+rung.name+", on their own route with a faster rival alongside. Purse ◆"+rung.prize+". "+rematchCount()+" / "+REMATCH_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("REMATCH WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch+" / "+REMATCH_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("REMATCH WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The ladder keeps your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("REMATCH CHALKED AS WEATHER",
          rung.name+" keeps the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten in order */
    if(rematchCount()>=REMATCH_LADDER.length&&!flag("rematchLadderDone")&&!uiOpen){
      setFlag("rematchLadderDone");
      P.ownedGear.wholeRosterPennant=true;
      aff12("Odessa Rusk",3);aff12("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Rematch Ladder",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten in order on their own routes. The Whole Roster Pennant flies, coral and gold, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the whole roster, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE WHOLE ROSTER","The Whole Roster Pennant is yours — MENU → GEAR.",7600)});
    }
    /* third chapters, complete: five matters, witnessed */
    if(personal3Count()>=5&&!flag("personal3Done")&&!uiOpen){
      setFlag("personal3Done");
      P.ownedGear.thirdChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, third chapters",text:"An address, a correction, a hearth, a proclamation, and a signature — five personal matters, three chapters each, every choice landed kindly on the corrected shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Third Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, corrected."}],
        function(){updateObjective();
          toast("THE THIRD CHAPTER","All five third chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse3Met")&&!flag("errataVisited")&&
         !flag("errataAnnounced")&&P.mode==="sail"){
        setFlag("errataAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. Northwest of Marginalia, in the upper margin, the correction-current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Errata, the Shore of Corrections. Twelfth shore. Saltglass terraces, coral ribbons, and a deep of four proof ribbons."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us a question and waited for the answer to become a place. Together, as always — eat before the dungeon. This one's rule travels with revisions. And captain: our third chapters wait there, all five of us."}],
          function(){updateObjective()});
      }else if(stillVerse4Ready()&&num("#stillVerse4AnnouncedCycle")!==ngCycle12()+1&&
               P.mode==="sail"){
        setNum("#stillVerse4AnnouncedCycle",ngCycle12()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a fourth time — corrected, if a stillness can be corrected. The whole chord is whole a fourth time, the third verse answered again, and something under that stillness is listening for the fourth verse, in errata order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer corrected. Together, as always. Quietly. In errata order."}],
          function(){updateObjective()});
      }else if(flag("raceWin_seasonfinal")&&!flag("rematchAnnounced")&&
               P.mode==="sail"){
        setFlag("rematchAnnounced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the season final is won, and every rival on the board wants a name back! The rematch ladder uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on their own route!" },
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Marginalia dock, and Errata, Gullwing. I go last, obviously. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
