/* Leviathan game script 029 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion VIII, continued — Belfry combat, crew personal-quest
   second chapters, the Vaelmere trade-charter consequence arc,
   festival rival rematches, hold expansions, the Epilogue Voyage,
   and the announcements */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff8(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed8(name){return npcs.filter(function(n){return n.name===name})[0]}
function clearPoint8(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
var style8=document.createElement("style");
style8.textContent="#choicePanel{max-height:82vh;overflow-y:auto}";
document.head.appendChild(style8);

/* ---------- combat: kinds, the First Listener, Dawn Chorus ---------- */
var KIND8=window.LEVIATHAN.kind8;
function addKind8(kind,map,x,y,scale){
  var base=(kind==="chimewraith"||kind==="firstlistener")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="chimewraith"?126:140)*(scale||1));
  return e;
}
var bossWarnAt8=0;
var _damageEnemy8=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="firstlistener"&&!flag("chimesDone")){
    if(performance.now()-bossWarnAt8>4000){
      bossWarnAt8=performance.now();
      toast("It does not stir",
        "The First Listener sleeps until the five chimes stand true — tide, gale, below G, prism, above.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy8(e,dmg,kx,ky,knock,crit);
  if(e.kind==="firstlistener"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE LISTENER ANNOUNCES THE DAWN":"THE LISTENER CRACKS LIKE A CHIME",
          frac>0.5?"Chime wraiths answer the announcement!":"One more breath, captain — finish the chord!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#ffd98a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind8("chimewraith","belfry",14,10,1.3);
          addKind8("chimewraith","belfry",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy8=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND8[e.kind]){
    var k=KIND8[e.kind];
    e.dead=e.kind==="firstlistener"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#ffd98a":"#f2a8c8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(window.LEVIATHAN.addCharge)window.LEVIATHAN.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"cloudberry":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="firstlistener"&&!flag("aboveBoss")){
      setFlag("aboveBoss");
      aff8("Wren Halloway",3);aff8("Maren Quill",2);aff8("Tova Renn",2);aff8("Ser Briony Hart",2);
      setTimeout(function(){scene([
        {who:"The First Listener",text:"...THE CREW... IS... ANNOUNCED... ABOVE THE NAME... THE CHORD... IS... WHOLE..."},
        {who:"The Unstruck Belfry",text:"The great bright of its body cracks along a seam of dawn, and the inside of the first light lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms and sunrise."},
        {who:"The Listener",text:"...You hear it too, then. Below and above. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Nine shores, five berths, one chord. There is one voyage left, little sword-bearer: visit them all, and let them hear it."},
        {who:"Wren Halloway",text:"Together, as always. Take the Aurel Orb, captain, and the Dawnblade — then Iona's kettle, Odile's sunset, Maud's pies, and every shore's supper. We eat after the final dungeon, too. Especially after. Then we sail the Epilogue."}],
        function(){updateObjective();toast("THE CHORD, ABOVE AND BELOW","Tide, gale, below G, prism, above — and the crew of the Gullwing, announced in the dawn.",7600)})},600);
    }
    return;
  }
  _killEnemy8(e);
};
var _castSpell8=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="aurel"){_castSpell8();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=.95;P.castAnimT=.45;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,56,3.4,1.05,.11,-2.4);
  [392,587,784,1046,1318].forEach(function(f,i){tone(f,.8,"sine",.1,null,i*.09)});
  var foes=enemies.filter(function(e){
    return e.map===P.map&&e.hp>0&&dist(P.x,P.y,e.x,e.y)<10.5;
  }).sort(function(a,b){return dist(P.x,P.y,a.x,a.y)-dist(P.x,P.y,b.x,b.y)}).slice(0,6);
  if(!foes.length){
    restoreMp(4);
    toast("Dawn Chorus rings on empty stone","No foe close enough for the chorus. The mending still counts.");
    return;
  }
  foes.forEach(function(e,i){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(26,34))+P.lv*2+i*7,dx/d,dy/d,2.2,i>=3);
    e.stunT=Math.max(e.stunT||0,.8+i*.15);
    dmgNumber(e.x,e.y-2.2,"voice "+(i+1),"xp");
    spawnBurst(e.x,e.y-1.6,"#ffd98a",16,1.7,.8,.09,-2.2);
  });
  healPlayer(10);restoreMp(5);SFX.hit();
};
/* the Listener sleeps through its puzzle; below two-thirds health
   it announces a ring where the captain stands — telegraphed, fair */
var nova8={phase:"idle",t:3,x:0,y:0};
var _updateEnemies8=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="firstlistener"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("chimesDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="firstlistener"&&e.hp>0&&!flag("chimesDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies8(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova8.phase="idle";nova8.t=3;return}
  nova8.t-=dt;
  if(nova8.phase==="idle"&&nova8.t<=0){
    nova8.phase="warn";nova8.t=1.15;
    nova8.x=P.x;nova8.y=P.y;
    dmgNumber(nova8.x,nova8.y-2,"!","hurt");
    tone(1568,.3,"sine",.06,1174);
  }else if(nova8.phase==="warn"&&nova8.t<=0){
    nova8.phase="idle";nova8.t=rand(3.4,4.8);
    spawnBurst(nova8.x,nova8.y-.4,"#ffd98a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova8.x,nova8.y)<1.9){
      hurtPlayer(rand(19,27),nova8.x,nova8.y);
      toast("The announcement lands!","It has your address, captain — keep moving.");
    }else dmgNumber(nova8.x,nova8.y-1.8,"missed","xp");
  }
};
window.LEVIATHAN.nova8State=function(){return nova8};
var _openChest8=openChest;
openChest=function(c){
  if((c.loot.orb==="aurel"||c.loot.gear==="dawnblade")&&!flag("chimesDone")){
    SFX.deny();
    showDialogue("The dawn reliquary",["No lock, no keyhole — five chime-shaped hollows in the lid, azure, green, violet, bright, and gold. Tide, gale, below G, prism, above. The chimes are waiting."]);
    return;
  }
  _openChest8(c);
};

/* Odessa answers the First Listener too */
var ally8=null,ally8CooldownUntil=0,ally8Summoned=false;
function bossNear8(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="firstlistener"||e.map!==P.map||e.hp<=0||!flag("chimesDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa8=window.LEVIATHAN.summonOdessa;
function summonOdessa8(){
  var boss=bossNear8();
  if(!boss||!flag("rivalAlly"))return _summonOdessa8();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally8){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally8Summoned||performance.now()<ally8CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally8Summoned=true;
  ally8CooldownUntil=performance.now()+90000;
  var odessa=npcNamed8("Odessa Rusk");
  ally8={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally8.x,ally8.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,46+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Listener. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
window.LEVIATHAN.summonOdessa=summonOdessa8;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear8()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa8();
  }
},true);
var _ensureHUD8=ensureHUD;
ensureHUD=function(){
  _ensureHUD8();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden8Hook){
    b.dataset.warden8Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear8()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa8();
      }
    },true);
  }
};
window.LEVIATHAN.ally8State=function(){return ally8};
window.LEVIATHAN.bossNear8=bossNear8;

/* ---------- crew personal quests, second chapters ----------
   Each asks for the first chapter first, begins where that choice
   landed, and resolves on Aurelith, the ninth shore. Stage rides
   the same q.talk counter: 2 = first chapter done, 3 = second
   begun, 4 = second done. */
function crewJoined8(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  return false;
}
var PERSONAL2=[
  {id:"wren",crew:"Wren Halloway",title:"Wren's Letter",gear:"wrenLetter",
   start:{x:31.5,y:79.5,label:"Personal II: Wren, standing stones"},
   resolve:{x:89.5,y:113.5,label:"Personal II: Wren, Aurelith meadow"},
   startLines:function(){return[
     {who:"Standing stones, Sothmere",text:"Wren is turning an unsent letter over in her hands, the way she once turned a compass. The seal is her father's. The handwriting is hers, nine years old and furious about it."},
     {who:"Wren Halloway",text:"I wrote back, captain. The year the letter came. I never sent it because there was no address — just a drawing of an eye and a hum in G. The Above is where the hum comes home to. Will you take me there and let me send it properly?",choice:[
       {label:"“Aurelith, then. Send it properly, together.”",
        effect:function(){aff8("Wren Halloway",2);
          return["“Together.” She tucks the letter inside her jacket like a held note. “West meadow on Aurelith, captain, where the chimes can hear it. Ask me there — and mean it.”"]}},
       {label:"“What did nine-year-old Wren say?”",
        effect:function(){aff8("Wren Halloway",2);
          return["“Mostly 'come home' in bigger and bigger letters.” She grins, wobbly at the edges. “The last page just says 'we're listening.' Aurelith, captain. Together.”"]}},
       {label:"Sit among the stones and watch the tide a while first.",
        effect:function(){aff8("Wren Halloway",1);healPlayer(14);
          return["Gulls, salt, a letter humming faintly in G. Wren leans on your shoulder like a chart weight. “Aurelith, then. When you're ready. I almost am.”"]}}]}]},
   resolveLines:function(){return[
     {who:"West meadow, Aurelith",text:"Dawn meadow, glass chimes, and Wren reading nine-year-old fury aloud to the first light. The chimes answer a fraction late, in G, the way the deep always has — only kinder, up here."},
     {who:"Wren Halloway",text:"...Huh. Sent, I think. Captain — where does the copy live now? The one I made last night, in handwriting that fits.",choice:[
       {label:"“Aboard the Gullwing. Home points at home.”",
        effect:function(){aff8("Wren Halloway",3);P.ownedGear.wrenLetter=true;gainXp(36,P.x,P.y);
          return["She presses it into your hand and closes your fingers over it. “Then you carry the reply, captain. Wren's Letter — wear it. It points at G, at home, and at me, in that order of reliability.” (Wren's Letter added to your gear)"]}},
       {label:"“Here, with the chimes. Let the next crew find it.”",
        effect:function(){aff8("Wren Halloway",3);P.ownedGear.wrenLetter=true;gainXp(36,P.x,P.y);
          return["She sets it in the lee of the tallest chime, and keeps the copy for the ship. “For the next captain who sails toward humming things.” (Wren's Letter added to your gear)"]}},
       {label:"“With you. It was always addressed to you anyway.”",
        effect:function(){aff8("Wren Halloway",3);P.ownedGear.wrenLetter=true;gainXp(36,P.x,P.y);healPlayer(22);
          return["“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the letter agrees. Especially the letter.” (Wren's Letter added to your gear)"]}}]}]}},
  {id:"maren",crew:"Maren Quill",title:"Maren's Margin",gear:"marenMargin",
   start:{x:56.5,y:98.5,label:"Personal II: Maren, Hollow Crown"},
   resolve:{x:101.5,y:111.5,label:"Personal II: Maren, Aurel observatory"},
   startLines:function(){return[
     {who:"The Hollow Crown",text:"Maren is copying the finished last page into a fresh atlas, seven stones and a light that is not reflected. After it, one more page — blank except for a shore drawn from a chime's description."},
     {who:"Maren Quill",text:"I charted the dark for eleven years, captain, and the dawn for none. Cassian Rue keeps an observatory on Aurelith and charts the sky from inside it. I want the margin finished properly — keeper to keeper. Will you take me?",choice:[
       {label:"“Aurelith, then. Finish the margin properly.”",
        effect:function(){aff8("Maren Quill",2);
          return["“Properly.” She rolls the atlas like a treaty. “Observatory steps, captain. Lantern lit, chart open, dawn coming. That's the whole arrangement.”"]}},
       {label:"“Eleven years of dark. Ready for first light?”",
        effect:function(){aff8("Maren Quill",2);
          return["“The rule was a keeper stays.” She looks at the ring light, then at you. “Then a captain asked, twice. Aurelith, captain. Let's finish the margin.”"]}},
       {label:"Leave a coin by the stones together a while first.",
        effect:function(){aff8("Maren Quill",1);healPlayer(14);
          return["Two coins, side by side, for safe returns. The ring light ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the dawn, and the last margin.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Aurel Observatory, Aurelith",text:"Cassian Rue's charts cover the observatory steps, sky-fire and first light in a careful hand. Maren opens the atlas to the last margin and waits, pen ready, lantern lit against a dawn that is listening politely."},
     {who:"Maren Quill",text:"Honestly, captain. Eleven years of dark margins come down to one line of dawn. What do I write under Aurelith?",choice:[
       {label:"“Here be listening — politely, at sunrise.”",
        effect:function(){aff8("Maren Quill",3);P.ownedGear.marenMargin=true;gainXp(36,P.x,P.y);
          return["She writes it word for word, and under it, smaller: 'charted from inside, with crew.' Cassian pretends not to applaud. “For the atlas,” Maren says, and presses the margin on you. (Maren's Margin added to your gear)"]}},
       {label:"“Here be home, if you sail it right.”",
        effect:function(){aff8("Maren Quill",3);P.ownedGear.marenMargin=true;gainXp(36,P.x,P.y);healPlayer(22);
          return["“Home.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart dawn from inside it. Progress, captain.” (Maren's Margin added to your gear)"]}},
       {label:"Let Cassian and Maren argue it out, keeper to keeper.",
        effect:function(){aff8("Maren Quill",3);aff8("Cassian Rue",2);P.ownedGear.marenMargin=true;gainXp(36,P.x,P.y);
          return["They argue for an hour, in margins, and emerge with three lines and a treaty. “Some margins are the keepers',” Maren says, smiling. (Maren's Margin added to your gear)"]}}]}]}},
  {id:"tova",crew:"Tova Renn",title:"Tova's First Thaw",gear:"tovaThaw",
   start:{x:119.5,y:74.5,label:"Personal II: Tova, hot spring"},
   resolve:{x:95.5,y:114.5,label:"Personal II: Tova, Aurelith warm pool"},
   startLines:function(){return[
     {who:"Hot spring, Cindermere",text:"Tova is standing in the shallows with her sleeves rolled, defrosting on purpose, entirely — and watching the steam climb toward a sky she has only ever seen rehearse."},
     {who:"Tova Renn",text:"Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice here, captain. Now I want the opposite shore: first light, warm pool, no ice anywhere in the story. Aurelith. Will you take me?",choice:[
       {label:"“Aurelith's warm pool. Warmest dawn we know.”",
        effect:function(){aff8("Tova Renn",2);
          return["“Dawn shore.” She coils her sleeves down like a decision. “Warm pool by the meadow fire, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”"]}},
       {label:"“Staying by choice still suits you.”",
        effect:function(){aff8("Tova Renn",2);
          return["“It does if the dawn does it with me.” She grins into the steam. “Aurelith, captain. Defrosting at sunrise this time — with crew.”"]}},
       {label:"Share the spring in silence a while first.",
        effect:function(){aff8("Tova Renn",1);healPlayer(14);
          return["Steam, kettle-smoke, a mountain breathing in. “First light next, captain. The Above's pool. I owe the cold a goodbye said at sunrise.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Warm pool, Aurelith",text:"Steam over bright water, cloudberries beyond, glass chimes breathing in so slowly you feel it in your ribs. Tova stands in the shallows with her sleeves rolled, thawing at sunrise, entirely."},
     {who:"Tova Renn",text:"Ask me properly, captain. Warm water, first light, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I sailing toward?",choice:[
       {label:"“Us. You were always sailing toward us.”",
        effect:function(){aff8("Tova Renn",3);P.ownedGear.tovaThaw=true;gainXp(36,P.x,P.y);healPlayer(26);
          return["“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, full crew. Best trade Frostmere ever made.” (Tova's First Thaw added to your gear)"]}},
       {label:"“Staying. By choice, at sunrise.”",
        effect:function(){aff8("Tova Renn",3);P.ownedGear.tovaThaw=true;gainXp(36,P.x,P.y);
          return["“Staying by choice is different.” She raises a mug Iona left on the stones. “Maud says the beds are made whenever. I told her the Gullwing's berths count as beds. She pretended to be scandalized.” (Tova's First Thaw added to your gear)"]}},
       {label:"Share the pool in silence and let the chimes answer.",
        effect:function(){aff8("Tova Renn",3);P.ownedGear.tovaThaw=true;gainXp(36,P.x,P.y);
          return["Steam, first light, five notes breathing in. Some answers are just being warm, together, at sunrise. (Tova's First Thaw added to your gear)"]}}]}]}},
  {id:"briony",crew:"Ser Briony Hart",title:"Briony's Ribbon",gear:"brionyRibbon",
   start:{x:15.5,y:26.5,label:"Personal II: Briony, shrine stones"},
   resolve:{x:93.5,y:111.5,label:"Personal II: Briony, Aurelith chime green"},
   startLines:function(){return[
     {who:"Shrine stones, Gulvane",text:"Briony is reading the shrine grass the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a plum ribbon is tied where the herald's knot should be."},
     {who:"Ser Briony Hart",text:"I announced us here, captain, to the first note itself. Now there is a ninth shore keeping the fifth note in chimes, and a herald should announce her crew there too — properly, at sunrise. Will you take me?",choice:[
       {label:"“Aurelith's chime green. Announce us properly.”",
        effect:function(){aff8("Ser Briony Hart",2);
          return["“Properly.” She stands herald-straight and tries not to grin. “Chime green, captain, below the observatory. Standard furled until the moment. That's the order of things.”"]}},
       {label:"“What will you announce, this time?”",
        effect:function(){aff8("Ser Briony Hart",2);
          return["“Us. All of it.” No deliberation at all. “Five berths, nine shores, one chord. Chime green, captain. Let the fifth note hear it.”"]}},
       {label:"Watch the fountain a while first.",
        effect:function(){aff8("Ser Briony Hart",1);healPlayer(14);
          return["Coins, serpent, slow time below. “Three hundred years of weather,” Briony says. “Now Aurelith, and an announcement at sunrise.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Chime green, Aurelith",text:"Glass chimes, first light, and the meadow keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair."},
     {who:"Ser Briony Hart",text:"Last choice is yours, captain, and then I announce it to the fifth note itself. Who are we, for the record?",choice:[
       {label:"“The crew of the Gullwing. Together, as always.”",
        effect:function(){aff8("Ser Briony Hart",3);P.ownedGear.brionyRibbon=true;gainXp(36,P.x,P.y);
          return["“HEAR YE.” The chimes ripple once, in five notes. “The crew of the Gullwing — five berths, nine shores, one chord — together, as always!” She ties the plum ribbon to your satchel. (Briony's Ribbon added to your gear)"]}},
       {label:"“Listeners. Above and below, politely.”",
        effect:function(){aff8("Ser Briony Hart",3);P.ownedGear.brionyRibbon=true;gainXp(36,P.x,P.y);
          return["“HEAR YE.” Her voice carries to the dock. “Listeners, above and below, who listen back politely!” The chimes glow the color of dawn. (Briony's Ribbon added to your gear)"]}},
       {label:"“Yours to announce, herald. Make it yours.”",
        effect:function(){aff8("Ser Briony Hart",3);P.ownedGear.brionyRibbon=true;gainXp(36,P.x,P.y);healPlayer(22);
          return["She goes quiet, then stands taller than the chimes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, at sunrise!” The banners at home will hear about this. So will the dawn. (Briony's Ribbon added to your gear)"]}}]}]}}
];
function personal2Stage(id){return num("#pq_"+id)}
PERSONAL2.forEach(function(q){
  clearPoint8(q.start.x,q.start.y);
  clearPoint8(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal2Stage(q.id);
      if(!crewJoined8(q.crew)){
        showDialogue(q.title,["A good spot for a second chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(st<2){
        showDialogue(q.title,["A second chapter waits here, captain — but the first comes first. See "+q.title.replace(/'s.*/,"")+"'s first personal matter through, then come back. Together, as always."]);
        return;
      }
      if(st>=4){
        showDialogue(q.title,["Done, and done properly, at sunrise. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===3){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Aurelith — "+q.resolve.label.replace("Personal II: ","")+". The memory builds, like a chart."]);
        return;
      }
      setNum("#pq_"+q.id,3);
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal2Stage(q.id);
      if(!crewJoined8(q.crew)||st<3){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the second chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal II: ","")+"."]);
        return;
      }
      if(st>=4){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, at sunrise. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setNum("#pq_"+q.id,4);
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
window.LEVIATHAN.personalQuests2=PERSONAL2;
window.LEVIATHAN.personal2Stage=personal2Stage;

/* ---------- the Vaelmere trade-charter consequence arc ----------
   The Plum Seal, honored: the Queen issues the charter properly,
   the crew runs it, and the court learns what a seal is for.
   Stage: 0 none, 1 route chosen, 2 delivered, 3 honored. */
function charterStage(){return num("#charter")}
function charterRoute(){return num("#charterRoute")}
function charterCargo(){return charterRoute()===2?"cargoPrism":"cargoVael"}
function charterDest(){return charterRoute()===2?"Corin Ashdown":"Anouk Ferre"}
function charterOffer(){
  scene([
    {who:"Queen Alis Vaelmere",text:"Captain. The Plum Seal, again — properly this time. My heralds have stopped arguing and started drafting. I am issuing the trade charter the page invented: plum seal, best berries, for the crew that pointed the storm true. Only now it carries cargo, and consequences."},
    {who:"Queen Alis Vaelmere",text:"Choose the route, and run three crates under my seal. The Pie Route: vaelberry crates from Iseult's scales to Anouk at Port Serein. The Glass Route: prism sand from Anouk's dock to Corin here at Vaelmere. Deliver, then come back and tell me what a court is for.",choice:[
      {label:"“The Pie Route, Majesty. Vaelberries to Port Serein.”",
       effect:function(){setNum("#charter",1);setNum("#charterRoute",1);aff8("Queen Alis Vaelmere",2);aff8("Nico Fenwick",2);
         return["“The Pie Route.” The Queen stamps the charter herself, plum seal and all. “Three vaelberry crates, Iseult to Anouk. Nico keeps the ledger. Mind the announcement, captain — it lands where you stand.”"]}},
      {label:"“The Glass Route, Majesty. Prism sand to Vaelmere.”",
       effect:function(){setNum("#charter",1);setNum("#charterRoute",2);aff8("Queen Alis Vaelmere",2);aff8("Nico Fenwick",2);
         return["“The Glass Route.” The Queen stamps the charter herself, plum seal and all. “Three prism sand sacks, Anouk to Corin. Nico keeps the ledger. Mind the announcement, captain — it lands where you stand.”"]}},
      {label:"Wren: “We sail toward humming things. And charters, apparently.”",
       effect:function(){setNum("#charter",1);setNum("#charterRoute",1);aff8("Queen Alis Vaelmere",2);aff8("Wren Halloway",1);
         return["The Queen looks at Wren, at Maren's lantern, at Briony's standard, at you. “A full crew's worth of humming, and a court's worth of cargo. The Pie Route, then — vaelberries to Anouk at Port Serein, three crates, under seal.”"]}}]}],
    function(){updateObjective()});
}
function charterDeliver(who){
  var cargo=charterCargo(),have=P.inv[cargo]||0;
  if(have<3){
    showDialogue("The Plum-Seal Charter",[
      who+" checks the charter, then the hold. “Three crates under the Queen's seal, captain — you're carrying "+have+". "+
      (charterRoute()===2?"Prism sand from Anouk at Port Serein, ◆75 a sack.":"Vaelberry crates from Iseult here at Vaelmere, ◆60 a crate.")+
      " The seal waits. So does the court.”"],
      function(){openShop(who==="Anouk Ferre"?"anouk":"corin")});
    return true;
  }
  P.inv[cargo]-=3;
  setNum("#charter",2);
  gainXp(40,P.x,P.y);gainGold(240,P.x,P.y);
  aff8(who,2);aff8("Nico Fenwick",2);
  scene([
    {who:who,text:"Three crates, plum seal unbroken, ledger signed in a page's careful hand. “Delivered under charter, captain. The court fed its guests, the trade fed the court, and nobody had to borrow anything. ◆240, charter fee, paid in full.”"},
    {who:"Ser Briony Hart",text:"Announced properly, captain: the seal, the cargo, the crew. Now back to Queen Alis at Vaelmere, and tell her what a court is for. She is waiting to hear it from you."}],
    function(){updateObjective();updateHUD();
      toast("CHARTER DELIVERED","Return to Queen Alis at Castle Vaelmere, captain.",6000)});
  return true;
}
function charterFinale(){
  scene([
    {who:"Queen Alis Vaelmere",text:"Three crates under seal, a ledger in a page's hand, and two shores fed by one charter. Name it, captain. What is a court for, and whose name goes on the route?"},
    {who:"Nico Fenwick",text:"— Page Nico, keeper of the ledger, Your Majesty. The pies were good. The cargo was better. I only stamped what you told me, this time, and Maud watched the whole thing like a kettle watches water.",choice:[
      {label:"“Nico's Route, Majesty. He invented it. Let him keep it.”",
       effect:function(){aff8("Queen Alis Vaelmere",3);aff8("Nico Fenwick",3);aff8("Maud Fenwick",2);
         gainXp(48,P.x,P.y);gainGold(320,P.x,P.y);P.inv.plumPie=(P.inv.plumPie||0)+2;
         return["“Nico's Route.” The Queen stamps it so. “Keeper of the seal, keeper of the ledger, keeper of the route — under Maud's eye, with the kettle's permission.” Maud, from the southeast, pretends not to applaud. (+◆320, +2 Vaelmere Plum Pies)"]}},
      {label:"“The Gullwing Route, Majesty. Announced in open court.”",
       effect:function(){aff8("Queen Alis Vaelmere",3);aff8("Ser Briony Hart",2);aff8("Nico Fenwick",2);
         gainXp(48,P.x,P.y);gainGold(280,P.x,P.y);P.inv.plumPie=(P.inv.plumPie||0)+2;
         return["Briony announces it properly, standard and all: the seal, the cargo, the route, the crew. The courtyard cheers. Nico is sentenced to carry the basket, forever, proudly. (+◆280, +2 Vaelmere Plum Pies)"]}},
      {label:"“Maud's Route, Majesty. The kettle always knew.”",
       effect:function(){aff8("Queen Alis Vaelmere",2);aff8("Maud Fenwick",3);aff8("Nico Fenwick",2);
         gainXp(48,P.x,P.y);gainGold(300,P.x,P.y);P.inv.plumPie=(P.inv.plumPie||0)+3;
         return["“Maud's Route.” The Queen considers. “The seal may be borrowed for pies, the charter may be run for cargo, and the kettle keeps both honest.” Maud stands castellan-straight and tries not to grin. She fails, heraldically. (+◆300, +3 Vaelmere Plum Pies)"]}}]}],
    function(){
      setNum("#charter",3);setFlag("charterHonored");SFX.level();
      toast("THE CHARTER, HONORED","Cargo sold under the plum seal now earns a 15% charter bonus, on every shore.",7200);
      updateObjective();updateHUD();
    });
}
window.LEVIATHAN.charterStage=charterStage;
window.LEVIATHAN.charterRoute=charterRoute;
window.LEVIATHAN.charterOffer=charterOffer;
window.LEVIATHAN.charterDeliver=charterDeliver;
window.LEVIATHAN.charterFinale=charterFinale;

/* ---------- festival rival rematches ----------
   The finals are fished, and every rival wants a name back:
   three catches, one challenger at a time, at Gulvane pier. */
var REMATCH=[
  {id:"pell",name:"Old Pell",target:85,fee:60,prize:320,
   line:"Sixty years, captain, and the finals still itch. Eighty-five over three catches. Hush — they're listening under the hulls."},
  {id:"bryn",name:"Bryn Hallow",target:95,fee:70,prize:400,
   line:"Stormfin run before the squalls and so do I. Ninety-five, captain. Mind the gulls — they keep score."},
  {id:"rhea",name:"Rhea Salt",target:105,fee:80,prize:500,
   line:"Crownfin off my dock, gold as heralds. A hundred and five, captain. The board doesn't care about your feelings. Neither do I. Much."},
  {id:"lowtide",name:"Sister Lowtide",target:115,fee:90,prize:620,
   line:"One hermit, forty gulls, no bell. A hundred and fifteen, little sword-bearer. The deep appreciates variety — and visitors who fish kindly."},
  {id:"odo",name:"Odo Brine",target:125,fee:100,prize:780,
   line:"Glassfin clear as a held note, captain, and dawnfin warm as sunrise. A hundred and twenty-five over three. Strike quick, whatever the hour."}];
var REMATCH_POINTS={shell:5,silverfin:10,bellperch:15,rimeel:20,emberkoi:20,
  stormfin:25,gloomfish:30,crownfin:35,glassfin:40,dawnfin:45,gullfish:50};
function rematchActive(){return num("#rematchActive")>0}
function rematchChallenger(){return REMATCH[num("#rematchActive")-1]||null}
function rematchWins(id){return num("#rematchWin_"+id)}
function rematchAllBeaten(){return REMATCH.every(function(r){return rematchWins(r.id)>0})}
function rematchRecord(){
  return REMATCH.map(function(r){
    return r.name+" — "+r.target+" pts over 3 catches"+
      (rematchWins(r.id)>0?" · beaten ×"+rematchWins(r.id):" · waiting")+
      (num("#rematchBest_"+r.id)>0?" · your best "+num("#rematchBest_"+r.id):"");
  }).concat(["Finals best: "+num("#festBest")+" points. Finals won: "+num("#festWins")+
    ". The gulls keep score, and they are merciless."]);
}
function startRematch(){
  if(num("#festBest")<=0){
    showDialogue("Festival Rival Rematches",[
      "The rematch board takes Gulvane pier when the Ladder Finals Festival has been fished, captain — five catches against every rival at once, at this very pier.",
      "Fish the finals first. Then Pell, Bryn, Rhea, Sister Lowtide and Odo will each want a name back, three catches at a time."]);
    return;
  }
  if(rematchActive()){
    var r=rematchChallenger();
    showDialogue("Festival Rival Rematch — "+r.name,[
      "You're already fishing the rematch, captain: "+num("#rematchCatches")+" of 3 catches landed, "+
        num("#rematchScore")+" points against "+r.name+"'s "+r.target+".",
      "Rarity scores — shell 5, silverfin 10, bellperch 15, rimeel and emberkoi 20, stormfin 25, gloomfish 30, crownfin 35, glassfin 40, dawnfin 45, golden gullfish 50. Choose your waters wisely; the rematch counts them all."]);
    return;
  }
  var choices=REMATCH.map(function(r,i){
    return{label:"Rematch "+r.name+" — "+r.target+" pts / 3 catches (◆"+r.fee+")"+
        (rematchWins(r.id)>0?" · beaten ×"+rematchWins(r.id):"")+(P.gold<r.fee?" — not enough gold":""),
      effect:function(){
        if(!P.inv.rod)return["You have no rod, captain. Pell on this very pier keeps a spare; Ondine, Nils Ash, Bryn Hallow, Rhea Salt, Odo Brine and Jonah Bright sell them. The rivals will wait. The gulls, less so."];
        if(P.gold<r.fee)return["Entry is ◆"+r.fee+", captain, and your purse says otherwise. Sell cargo, win a season, rob a dungeon politely — "+r.name+" will wait."];
        P.gold-=r.fee;setNum("#rematchActive",i+1);setNum("#rematchCatches",0);setNum("#rematchScore",0);
        setFlag("rematchEntered");SFX.coin();updateHUD();updateObjective();
        return[r.name+": “"+r.line+"” Three catches, captain. Rare water, rare fish, rare bragging."];
      }};
  });
  choices.push({label:"Read the rematch record.",
    effect:function(){return rematchRecord()}});
  choices.push({label:"“Not this tide.”",
    effect:function(){return["The board chalks itself patiently. The rivals will keep the rail warm, captain."];}});
  scene([
    {who:"Festival Rival Rematches",text:"Bunting over Gulvane pier, five mugs from Hessa, and every rival on the rail with a name to win back. Three catches, one challenger at a time. Rematch catches score wherever you fish them — rarity is out there, captain.",choice:choices}],
    function(){updateObjective()});
}
function finishRematch(){
  var r=rematchChallenger(),score=num("#rematchScore");
  setNum("#rematchActive",0);
  if(score>num("#rematchBest_"+r.id))setNum("#rematchBest_"+r.id,score);
  var won=score>=r.target,verdict;
  if(won){
    setNum("#rematchWin_"+r.id,rematchWins(r.id)+1);
    gainGold(r.prize,P.x,P.y);P.inv.elixir+=1;gainXp(36,P.x,P.y);
    aff8(r.name,2);
    verdict=r.name+" chalks your name above theirs in the big letters. “Rematch yours, captain. ◆"+r.prize+", an elixir, and the pier's respect. The gulls applaud. It is wonderful.”";
  }else{
    P.inv.bread+=2;gainXp(18,P.x,P.y);
    aff8(r.name,1);
    verdict=r.name+" keeps the name by "+(r.target-score)+" points and presses Harbor Loaves on the crew. “Close water, captain. Choose rarer water next tide — crownfin, glassfin, dawnfin, golden gullfish. The board isn't going anywhere. Neither am I.”";
  }
  SFX.level();updateHUD();updateObjective();
  var lines=[
    {who:"Festival Rival Rematch — "+r.name,text:"Three catches landed, "+score+" points against "+r.name+"'s "+r.target+". Best against "+r.name+": "+num("#rematchBest_"+r.id)+"."},
    {who:r.name,text:verdict}];
  if(won&&rematchAllBeaten()&&!flag("rematchChampion")){
    setFlag("rematchChampion");
    gainGold(600,P.x,P.y);P.inv.elixir+=2;gainXp(48,P.x,P.y);
    lines.push({who:"Old Pell",text:"Every name on the board, captain. Pell, Bryn, Rhea, Sister Lowtide, Odo — beaten one at a time, three catches each. Champion of the Rail. ◆600, two elixirs, and the gulls' respect. It is wonderful."});
  }
  scene(lines);
}
var _onCatch8=window.LEVIATHAN.onCatch;
window.LEVIATHAN.onCatch=function(caught,zone){
  if(zone==="aurel"&&caught!=="dawnfin"&&Math.random()<.45){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.dawnfin=(P.inv.dawnfin||0)+1;
    caught="dawnfin";
    setTimeout(function(){
      toast("Caught: Dawnfin!","Warm as first light, gold as heralds. Jonah pays ◆62 — or bake it with cloudberry.",5200);
      updateHUD();
    },350);
  }
  var before={};
  Object.keys(REMATCH_POINTS).forEach(function(id){before[id]=P.inv[id]||0});
  if(_onCatch8)_onCatch8(caught,zone);
  var effective=caught;
  Object.keys(REMATCH_POINTS).forEach(function(id){
    if((P.inv[id]||0)>before[id])effective=id;
  });
  if(!rematchActive())return;
  var r=rematchChallenger();
  var pts=REMATCH_POINTS[effective]||10;
  setNum("#rematchCatches",num("#rematchCatches")+1);
  setNum("#rematchScore",num("#rematchScore")+pts);
  var c=num("#rematchCatches"),sc=num("#rematchScore");
  setTimeout(function(){
    if(c>=3)finishRematch();
    else toast("Rematch: +"+pts+" points",
      (ITEMS[effective]?ITEMS[effective].name:effective)+" · catch "+c+" / 3 · "+sc+" / "+r.target+
      " vs "+r.name+". Choose your next water wisely.",4800);
    updateObjective();
  },1600);
};
clearPoint8(60.5,61.5);
staticInteract.push(
  {map:"world",x:60.5,y:61.5,r:2.4,label:"Festival Rival Rematches — Gulvane pier",verb:"CLIMB",
   fn:function(){startRematch()}});
window.LEVIATHAN.startRematch=startRematch;
window.LEVIATHAN.rematchActive=rematchActive;
window.LEVIATHAN.rematchChallenger=rematchChallenger;
window.LEVIATHAN.rematchRecord=rematchRecord;
window.LEVIATHAN.rematchAllBeaten=rematchAllBeaten;

/* ---------- hold expansions at the Steamworks ----------
   Tomas widens the Gullwing: 12 → 18 → 24 → 30 crates. The hold
   capacity itself lives in the cargo layer and reads #holdTier,
   so every trade board, journal line and cap check follows. */
var HOLD_TIERS=[
  {cap:18,price:400,name:"Widened Hold"},
  {cap:24,price:700,name:"Deep Hold"},
  {cap:30,price:1100,name:"Grand Hold"}];
function holdTier(){return clamp(Math.round(num("#holdTier")),0,3)}
function holdCap8(){return window.LEVIATHAN.cargo?window.LEVIATHAN.cargo.cap():12+6*holdTier()}
var holdEntry={kind:"service",id:"holdExpand",price:400,
  name:"Expand the Gullwing's hold",icon:"ship",color:"#e8bc4e",
  desc:"Tomas widens the hold for cargo: 12 → 18 crates. The Gullwing must be moored in Gulvane — he can't widen a hold that isn't here."};
if(SHOPS.workshop&&!SHOPS.workshop.entries.some(function(e){return e.id==="holdExpand"}))
  SHOPS.workshop.entries.push(holdEntry);
function refreshHoldEntry(){
  var tier=holdTier();
  if(tier>=3){
    holdEntry.price=0;
    holdEntry.name="The Gullwing's hold — Grand Hold (30 crates)";
    holdEntry.desc="Thirty crates, captain. Tomas measured it twice and Wren measured Tomas. There is no wider hold this side of a second ship.";
  }else{
    var next=HOLD_TIERS[tier];
    holdEntry.price=next.price;
    holdEntry.name="Expand the hold — "+next.name+" ("+holdCap8()+" → "+next.cap+" crates)";
    holdEntry.desc="Tomas widens the Gullwing's hold for cargo, "+holdCap8()+" → "+next.cap+
      " crates, for ◆"+next.price+". The Gullwing must be moored in Gulvane — he can't widen a hold that isn't here. Cargo now: "+
      (window.LEVIATHAN.cargo?window.LEVIATHAN.cargo.hold():0)+" / "+holdCap8()+".";
  }
}
function expandHold(){
  var tier=holdTier();
  if(tier>=3){
    toast("The Grand Hold","Thirty crates, captain. There is no wider hold this side of a second ship.",5200);
    SFX.deny();return false;
  }
  var next=HOLD_TIERS[tier];
  if(!shipAtHarbor()){
    toast("The Gullwing isn't here","Tomas can't widen a hold that is "+shipLocation().toLowerCase()+". Bring her home to Gulvane, captain.",5600);
    SFX.deny();return false;
  }
  if(P.gold<next.price){
    toast("Not enough gold","The "+next.name+" is ◆"+next.price+", captain. Run cargo, sell where it is wanted, and come back.",5200);
    SFX.deny();return false;
  }
  P.gold-=next.price;
  setNum("#holdTier",tier+1);
  SFX.buy();SFX.level();
  scene([
    {who:"Tomas Vane",text:"There she is. "+next.name+", fitted and singing — "+next.cap+" crates where "+(next.cap-6)+" rode before. Machinery notices a voyage, captain, and so does a hold."},
    {who:"Wren Halloway",text:"Measured twice. I measured Tomas. Buy where it is made, sell where it is wanted, and now carry more of it. The chart is a market, captain — a bigger one."}],
    function(){updateObjective();updateHUD()});
  toast("HOLD EXPANDED — "+next.cap+" CRATES","The "+next.name+" is fitted. Cargo cap: "+next.cap+".",6200);
  updateHUD();updateObjective();
  return true;
}
var _buyEntry8=buyEntry;
buyEntry=function(e){
  if(e.kind==="service"&&e.id==="holdExpand"){
    if(expandHold())renderShop();
    return;
  }
  var cargoGoods=window.LEVIATHAN.cargo?window.LEVIATHAN.cargo.goods:{};
  var before=e.kind==="sell"&&cargoGoods[e.id]?(P.inv[e.id]||0):0;
  _buyEntry8(e);
  if(e.kind==="sell"&&cargoGoods[e.id]&&before>0&&(P.inv[e.id]||0)<before&&flag("charterHonored")){
    var bonus=Math.round(e.price*.15);
    if(bonus>0){
      P.gold+=bonus;SFX.coin();
      toast("Plum-seal charter bonus +◆"+bonus,"The charter route pays its own, captain. ◆ "+P.gold+" gold.",4600);
      updateHUD();renderShop();
    }
  }
};
var _renderShop8=renderShop;
renderShop=function(){
  if(!currentShop||!SHOPS[currentShop])return;
  refreshHoldEntry();
  _renderShop8();
  if(currentShop!=="workshop")return;
  var idx=SHOPS.workshop.entries.indexOf(holdEntry);
  var body=$("shopBody");if(!body||idx<0)return;
  var btn=body.querySelector('[data-buy="'+idx+'"]');
  if(!btn)return;
  if(holdTier()>=3){btn.disabled=true;btn.textContent="FITTED"}
  else if(!shipAtHarbor()){btn.disabled=true;btn.textContent="SHIP AWAY"}
  else btn.textContent="EXPAND";
};
window.LEVIATHAN.holdTier=holdTier;
window.LEVIATHAN.holdCap=holdCap8;
window.LEVIATHAN.expandHold=expandHold;

/* ---------- the Epilogue Voyage ----------
   Every shore, stood upon with the whole chord. Marking is by
   standing on the shore itself, so the voyage is sailed, not
   skimmed. Completion is announced wherever the last shore is. */
var EPILOGUE=[
  {id:"gulvane",name:"Gulvane Harbor",x:45,y:30,r:16},
  {id:"whisperwood",name:"The Whisperwood",x:18,y:7,r:10},
  {id:"sothmere",name:"Sothmere Isle",x:26,y:84,r:17},
  {id:"gullrest",name:"Gull's Rest",x:14,y:64,r:7},
  {id:"lantern",name:"Lantern Rock",x:96,y:66,r:8},
  {id:"vharune",name:"Vharune",x:88,y:88,r:13},
  {id:"hollow",name:"The Hollow Crown",x:58,y:99,r:9},
  {id:"frostmere",name:"Frostmere Reach",x:126,y:97,r:15},
  {id:"cindermere",name:"Cindermere Coast",x:128,y:69,r:14},
  {id:"galehaven",name:"Galehaven",x:124,y:116,r:13},
  {id:"vaelmere",name:"Castle Vaelmere",x:24,y:112,r:14},
  {id:"serein",name:"Port Serein",x:62,y:112,r:12},
  {id:"aurelith",name:"Aurelith",x:94,y:113,r:11}];
function epilogueStage(){return num("#epilogue")}
function epilogueCount(){
  return EPILOGUE.filter(function(s){return flag("epi_"+s.id)}).length;
}
function epilogueRemaining(){
  return EPILOGUE.filter(function(s){return !flag("epi_"+s.id)});
}
function epilogueLines(){
  var lines=["Shores stood upon with the whole chord: "+epilogueCount()+" / "+EPILOGUE.length+"."];
  EPILOGUE.forEach(function(s){
    lines.push((flag("epi_"+s.id)?"⚓ ":"· ")+s.name+(flag("epi_"+s.id)?" — heard":" — waiting"));
  });
  lines.push("Stand on each shore itself, captain — landing, not sailing past. The chord does the rest.");
  return lines;
}
function startEpilogue(){
  if(epilogueStage()>=2){
    showDialogue("The Epilogue Voyage",[
      "Done, captain. Every shore, stood upon with the whole chord, above and below. The chart is a song now, and the Gullwing knows every verse."].concat(epilogueLines()));
    return;
  }
  if(epilogueStage()===1){
    showDialogue("The Epilogue Voyage",epilogueLines());
    return;
  }
  if(!flag("aboveBoss")||!flag("unheardBoss")){
    showDialogue("The Epilogue Voyage",[
      "One voyage is left, captain, but not yet. The Epilogue is every shore visited with the whole chord — and the chord is not whole until the Unheard below the Deep and the First Listener above it are both silent.",
      !flag("unheardBoss")?"Descend below the Listening Deep first: tide, gale, below G, prism.":
      "Southeast past Port Serein, Aurelith keeps the fifth note. Ring tide, gale, below G, prism, above — and silence the First Listener."]);
    return;
  }
  setNum("#epilogue",1);
  EPILOGUE.forEach(function(s){P.q.scenes["epi_"+s.id]=false});
  scene([
    {who:"The Epilogue Voyage",text:"Nine shores, five berths, one whole chord — and one voyage left. Stand on every shore of the chart, from Gulvane's shrine to Aurelith's chime green, and let each of them hear it. Thirteen landings, captain, counting the Whisperwood on foot."},
    {who:"Wren Halloway",text:"Together, as always — all five berths, every shore, one chord. Eat before the epilogue, captain. Always before. Then sail her like a song."},
    {who:"Ser Briony Hart",text:"And I shall announce us at every landing, properly, in five notes. The chart is learning light, captain. Let's teach it the whole verse."}],
    function(){updateObjective();
      toast("THE EPILOGUE VOYAGE","Stand on every shore with the whole chord: 0 / "+EPILOGUE.length+".",6800)});
}
function finishEpilogue(){
  setNum("#epilogue",2);setFlag("epilogueDone");
  P.ownedGear.chordShores=true;
  gainGold(1000,P.x,P.y);P.inv.elixir+=3;gainXp(120,P.x,P.y);
  aff8("Wren Halloway",3);aff8("Maren Quill",3);aff8("Tova Renn",3);aff8("Ser Briony Hart",3);
  SFX.level();
  [98,196,392,587,784,1046].forEach(function(f,i){tone(f,2,"sine",.11,null,i*.22)});
  scene([
    {who:"The Epilogue Voyage",text:"Gulvane, the Whisperwood, Sothmere, Gull's Rest, Lantern Rock, Vharune, the Hollow Crown, Frostmere, Cindermere, Galehaven, Vaelmere, Port Serein, Aurelith. Every shore stood upon, every shore listening back — tide, gale, below G, prism, above, in one whole chord."},
    {who:"The Listener",text:"...You hear it too, then. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. The name was never a creature, little sword-bearer. It was a crew, announced properly, sailing home in five notes."},
    {who:"Wren Halloway",text:"Together, as always. The Chord of Shores is yours, captain — wear it. Then Maud's kettle, Odile's sunset, Iona's sunrise, and every shore's supper. We eat after the epilogue, too. Especially after."},
    {who:"Ser Briony Hart",text:"HEAR YE. The crew of the Gullwing — five berths, nine shores, one chord — together, as always! The banners at home will hear about this. So will the deep. So will the dawn."}],
    function(){updateObjective();updateHUD();
      toast("THE EPILOGUE VOYAGE — COMPLETE","Every shore, one chord. +◆1000, +3 Tide Elixirs, the Chord of Shores.",8200)});
}
clearPoint8(94.5,110.5);clearPoint8(14.5,21.5);
staticInteract.push(
  {map:"world",x:94.5,y:110.5,r:2.4,label:"The Epilogue Voyage — Aurelith chime green",verb:"SAIL",
   fn:function(){startEpilogue()}},
  {map:"world",x:14.5,y:21.5,r:2.4,label:"The Epilogue Voyage — shrine stones",verb:"SAIL",
   fn:function(){startEpilogue()}});
window.LEVIATHAN.epilogue=EPILOGUE;
window.LEVIATHAN.epilogueStage=epilogueStage;
window.LEVIATHAN.epilogueCount=epilogueCount;
window.LEVIATHAN.epilogueRemaining=epilogueRemaining;
window.LEVIATHAN.startEpilogue=startEpilogue;

/* ---------- the tick: Odessa, announcements, the epilogue ---------- */
var tickAcc8=0;
var _updatePlayer8=updatePlayer;
updatePlayer=function(dt){
  _updatePlayer8(dt);
  if(!P.started)return;
  if(ally8){
    ally8.t-=dt;ally8.shotCd-=dt;ally8.walkPh+=dt*4;
    if(ally8.t<=0||P.mode!=="foot"){
      spawnBurst(ally8.x,ally8.y-.8,"#c83a4a",30,2.6,.9,.09,-1.4);
      toast("The Knife dwindles astern","Odessa salutes with a cutlass. “Next Warden, Gullwing.”");
      ally8=null;updateHUD();
    }else{
      var tx=P.x+1.7,ty=P.y+.7;
      var dx=tx-ally8.x,dy=ty-ally8.y,d=Math.sqrt(dx*dx+dy*dy);
      ally8.moving=false;
      if(d>13){ally8.x=tx;ally8.y=ty;d=0}
      if(d>.6){
        var sp=clamp(d*2.6,2.4,8.2);
        moveEntity(ally8,dx/d*sp*dt,dy/d*sp*dt,.3,P.map);
        ally8.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
        ally8.moving=true;ally8.walkPh+=dt*sp*2.3;
      }
      var target=null,bd=11.5;
      enemies.forEach(function(e){
        if(e.map!==P.map||e.hp<=0)return;
        var dd=dist(ally8.x,ally8.y,e.x,e.y);
        if(dd<bd){bd=dd;target=e}
      });
      if(target){
        ally8.dir=Math.abs(target.x-ally8.x)>Math.abs(target.y-ally8.y)?
          (target.x>ally8.x?"right":"left"):(target.y>ally8.y?"down":"up");
        if(ally8.shotCd<=0){
          ally8.shotCd=1.7;
          spawnProjectile(ally8.x,ally8.y-.8,target.x,target.y-.4,"pebble",
            Math.round(rand(16,22))+P.lv,1.2,true);
          noiseSfx(.1,.05,1500);tone(880,.18,"triangle",.045,660);
        }
      }
    }
  }
  tickAcc8+=dt;
  if(tickAcc8>=1){
    tickAcc8=0;
    if(epilogueStage()===1&&P.map==="world"&&P.mode==="foot"&&!uiOpen){
      var marked=null;
      EPILOGUE.forEach(function(s){
        if(!flag("epi_"+s.id)&&dist(P.x,P.y,s.x,s.y)<s.r){
          setFlag("epi_"+s.id);marked=s;
        }
      });
      if(marked){
        gainXp(16,P.x,P.y);
        [392,587,784].forEach(function(f,i){tone(f,.7,"sine",.09,null,i*.12)});
        spawnBurst(P.x,P.y-1,"#ffe08a",36,2.8,1,.1,-1.8);
        if(epilogueCount()>=EPILOGUE.length)finishEpilogue();
        else{
          toast("EPILOGUE — "+marked.name.toUpperCase(),
            "Heard, with the whole chord. "+epilogueCount()+" / "+EPILOGUE.length+
            " shores. Next: "+epilogueRemaining().map(function(s){return s.name}).slice(0,3).join(", ")+
            (epilogueRemaining().length>3?"…":"."),6400);
          updateObjective();
        }
      }
    }
    if(flag("unheardBoss")&&!flag("aboveVisited")&&!flag("aboveAnnounced")&&
       P.map==="world"&&P.mode==="sail"&&!uiOpen){
      setFlag("aboveAnnounced");
      scene([
        {who:"Maren Quill",text:"Captain. Southeast, past Port Serein, the above-current has started arguing a channel open. Aurelith, the Listening Above: an inn holding the sunrise, an observatory, and a belfry below the chimes."},
        {who:"Wren Halloway",text:"Ninth shore, dawn this time, and the great chart has a fresh margin. Press C and look, captain. Then let's go and fill it in — and eat before the dungeon. Every shore's rule travels."}],
        function(){updateObjective()});
    }
    if(flag("aboveBoss")&&epilogueStage()===0&&!flag("epilogueAnnounced")&&
       P.map==="world"&&P.mode==="sail"&&!uiOpen){
      setFlag("epilogueAnnounced");
      scene([
        {who:"Ser Briony Hart",text:"Captain. Nine shores charted, five berths full, one chord whole above and below. One voyage is left, and I intend to announce it properly: the Epilogue. Every shore, stood upon, letting each of them hear it."},
        {who:"Wren Halloway",text:"Begin it at Aurelith's chime green or Gulvane's shrine stones, captain. Thirteen landings, counting the Whisperwood on foot. Together, as always — and eat before the epilogue. Always before."}],
        function(){updateObjective()});
    }
  }
};
})();
