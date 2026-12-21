/* Leviathan game script 026 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion VII, continued — Saltglass & Below combat, crew
   personal quests, Vaelmere court intrigue, the Ladder Finals
   Festival, and the announcements */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff7(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed7(name){return npcs.filter(function(n){return n.name===name})[0]}
function clearPoint7(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- combat: kinds, the Wardens, Prism Lance, the Answer ---------- */
var KIND7=window.LEVIATHAN.kind7;
function addKind7(kind,map,x,y,scale){
  var base=(kind==="miragewraith"||kind==="miragewarden"||
            kind==="belowwraith"||kind==="unheard")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="miragewraith"?112:kind==="belowwraith"?128:124)*(scale||1));
  return e;
}
var bossWarnAt7=0;
var _damageEnemy7=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if((e.kind==="miragewarden"&&!flag("prismsDone"))||
     (e.kind==="unheard"&&!flag("notes7Done"))){
    if(performance.now()-bossWarnAt7>4000){
      bossWarnAt7=performance.now();
      toast("It does not stir",e.kind==="miragewarden"?
        "The Mirage Warden sleeps until the four prisms stand true — dawn, noon, sea, dusk.":
        "The Unheard sleeps until the four notes sound true — tide, gale, below G, prism.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy7(e,dmg,kx,ky,knock,crit);
  if((e.kind==="miragewarden"||e.kind==="unheard")&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        var mirage=e.kind==="miragewarden";
        toast(frac>0.5?(mirage?"THE WARDEN ANNOUNCES THE LIGHT":"THE UNHEARD ANNOUNCES THE CHORD")
                      :(mirage?"THE WARDEN CRACKS LIKE GLASS":"THE UNHEARD CRACKS LIKE A BELL"),
          frac>0.5?(mirage?"Mirage wraiths answer the announcement!":"Below wraiths answer the announcement!")
                  :"One more breath, captain — finish the chord!",4800);
        tone(73,1.2,"sine",.18,49);noiseSfx(.6,.14,500);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,mirage?"#b8e8e2":"#9a7ae8",52,3.8,1,.11,-1.4);
        if(frac>0.5){
          if(mirage){addKind7("miragewraith","conservatory",14,10,1.2);
                     addKind7("miragewraith","conservatory",29,10,1.2)}
          else{addKind7("belowwraith","below",13,9,1.25);
               addKind7("belowwraith","below",27,9,1.25)}
        }
      }
    });
  }
};
var _killEnemy7=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND7[e.kind]){
    var k=KIND7[e.kind];
    e.dead=(e.kind==="miragewarden"||e.kind==="unheard")?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#b8e8e2":"#f2b85a",46,3.6,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(window.LEVIATHAN.addCharge)window.LEVIATHAN.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"sungrape":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="miragewarden"&&!flag("prismBoss")){
      setFlag("prismBoss");
      setTimeout(function(){scene([
        {who:"The Mirage Warden",text:"...THE CREW... IS... ANNOUNCED... IN FOUR COLORS... STAND... TRUE... CAPTAIN..."},
        {who:"The Sunken Conservatory",text:"The great bright of its body cracks along a seam of dawn, and the still air lets go of the hall all at once — like a held breath, finally let go, into a sky full of prisms."},
        {who:"Ser Briony Hart",text:"Cold, warm, storm, castle, bright, full crew — five berths, eight shores. Captain, the reliquary — and then Odile's kettle. We eat before the next dungeon. Always before. And below the Deep, something just started listening in color."}],
        function(){updateObjective();toast("THE MIRAGE WARDEN IS SILENT","Take the Prism Orb and the Saltglass Blade — the light gives them back.",6800)})},600);
    }
    if(e.kind==="unheard"&&!flag("unheardBoss")){
      setFlag("unheardBoss");
      aff7("Wren Halloway",3);aff7("Maren Quill",2);aff7("Tova Renn",2);aff7("Ser Briony Hart",2);
      setTimeout(function(){scene([
        {who:"The Unheard",text:"...THE CREW... IS... ANNOUNCED... BELOW THE NAME... THE CHORD... IS... WHOLE..."},
        {who:"The Listening Below",text:"The great dark of its body cracks along a seam of prism light, and the underside of the name lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora and dawn."},
        {who:"The Listener",text:"...You hear it too, then. Not waking. Not sleeping. Listening back — in harmony, now, above and below. Eight shores, five berths, one chord. You brought the whole voyage home, little sword-bearer."},
        {who:"Wren Halloway",text:"Together, as always. Take the Leviathan Orb, captain, and the Listener's Heart — then Maud's kettle, Odile's sunset, and every shore's supper. We eat after the final dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD IS WHOLE","Tide, gale, below G, prism — and the crew of the Gullwing, announced below the name.",7600)})},600);
    }
    return;
  }
  _killEnemy7(e);
};
var _castSpell7=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="prism"&&spell!=="leviathan"){_castSpell7();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=.95;P.castAnimT=.45;SFX.cast();updateHUD();
  if(spell==="prism"){
    var dv=dirVec(P.dir),hit=false;
    spawnBurst(P.x+dv[0]*2,P.y-.9+dv[1]*2,o.color,40,3,.9,.1,-2.2);
    [659,784,988].forEach(function(f,i){tone(f,.5,"sine",.09,null,i*.06)});
    enemies.forEach(function(e){
      if(e.map!==P.map||e.hp<=0)return;
      var dx=e.x-P.x,dy=e.y-P.y;
      var along=dx*dv[0]+dy*dv[1],side=Math.abs(dx*dv[1]-dy*dv[0]);
      if(along>0&&along<9.5&&side<1.7){
        damageEnemy(e,Math.round(rand(34,46))+P.lv,dv[0],dv[1],2.4,false);
        e.stunT=Math.max(e.stunT||0,.9);
        dmgNumber(e.x,e.y-2.2,"split light","xp");
        spawnBurst(e.x,e.y-1.8,"#ffe9a8",18,1.8,.8,.09,-2.4);
        hit=true;
      }
    });
    if(hit)SFX.hit();
    else toast("Prism Lance rings on empty stone","No foe in the line of light, captain. Face the argument first.");
    return;
  }
  spawnBurst(P.x,P.y-.9,o.color,64,3.6,1.1,.11,-2.4);
  [98,196,392,587,784].forEach(function(f,i){tone(f,1.2,"sine",.11,null,i*.1)});
  var hit2=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7.5){
      damageEnemy(e,Math.round(rand(44,58))+P.lv*2,dx/(d||1),dy/(d||1),2.8,true);
      e.stunT=Math.max(e.stunT||0,1.4);
      dmgNumber(e.x,e.y-2.2,"announced","xp");
      hit2=true;
    }
  });
  healPlayer(16);restoreMp(6);
  if(hit2)SFX.hit();
  else toast("Leviathan's Answer rings on empty stone","No foe close enough for the whole chord. The mending still counts.");
};
/* the Wardens sleep through their puzzles; below two-thirds health
   each announces a ring where the captain stands — telegraphed, fair */
var nova7={phase:"idle",t:3,x:0,y:0,kind:null};
var _updateEnemies7=updateEnemies;
updateEnemies=function(dt){
  var bosses=enemies.filter(function(e){
    return e.kind==="miragewarden"||e.kind==="unheard"});
  var dormant=bosses.filter(function(e){
    return e.hp>0&&((e.kind==="miragewarden"&&!flag("prismsDone"))||
                    (e.kind==="unheard"&&!flag("notes7Done")))});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies7(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  var boss=null;
  bosses.forEach(function(e){
    if(e.map===P.map&&e.hp>0&&e.hp<=e.maxHp*.66&&
       ((e.kind==="miragewarden"&&flag("prismsDone"))||
        (e.kind==="unheard"&&flag("notes7Done"))))boss=e;
  });
  if(P.mode!=="foot"||!boss){nova7.phase="idle";nova7.t=3;nova7.kind=null;return}
  nova7.kind=boss.kind;
  nova7.t-=dt;
  if(nova7.phase==="idle"&&nova7.t<=0){
    nova7.phase="warn";nova7.t=1.15;
    nova7.x=P.x;nova7.y=P.y;
    dmgNumber(nova7.x,nova7.y-2,"!","hurt");
    tone(1568,.3,"sine",.06,1174);
  }else if(nova7.phase==="warn"&&nova7.t<=0){
    nova7.phase="idle";nova7.t=rand(3.4,4.8);
    spawnBurst(nova7.x,nova7.y-.4,boss.kind==="unheard"?"#9a7ae8":"#b8e8e2",48,3.6,.9,.1,-2.6);
    tone(82,.7,"sine",.16,49);noiseSfx(.5,.16,700);
    if(dist(P.x,P.y,nova7.x,nova7.y)<1.9){
      hurtPlayer(rand(17,24),nova7.x,nova7.y);
      toast("The announcement lands!","It has your address, captain — keep moving.");
    }else dmgNumber(nova7.x,nova7.y-1.8,"missed","xp");
  }
};
window.LEVIATHAN.nova7State=function(){return nova7};
var _openChest7=openChest;
openChest=function(c){
  if((c.loot.orb==="prism"||c.loot.gear==="saltblade")&&!flag("prismsDone")){
    SFX.deny();
    showDialogue("The prism reliquary",["No lock, no keyhole — four prism-shaped hollows in the lid, rose, gold, azure, and violet. Dawn, noon, sea, dusk. The prisms are waiting."]);
    return;
  }
  if((c.loot.orb==="leviathan"||c.loot.gear==="chordCharm")&&!flag("notes7Done")){
    SFX.deny();
    showDialogue("The Leviathan reliquary",["No lock, no keyhole — four note-shaped hollows in the lid, tide-green, gale-pale, umbral, and prism-bright. Tide, gale, below G, prism. The notes are waiting."]);
    return;
  }
  _openChest7(c);
};

/* Odessa answers the new Wardens too */
var ally7=null,ally7CooldownUntil=0,ally7SummonedFor={};
function bossNear7(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if((e.kind!=="miragewarden"&&e.kind!=="unheard")||e.map!==P.map||e.hp<=0)return;
    if(e.kind==="miragewarden"&&!flag("prismsDone"))return;
    if(e.kind==="unheard"&&!flag("notes7Done"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa7=window.LEVIATHAN.summonOdessa;
function summonOdessa7(){
  var boss=bossNear7();
  if(!boss||!flag("rivalAlly"))return _summonOdessa7();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally7){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally7SummonedFor[boss.kind]||performance.now()<ally7CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally7SummonedFor[boss.kind]=true;
  ally7CooldownUntil=performance.now()+90000;
  var odessa=npcNamed7("Odessa Rusk");
  ally7={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally7.x,ally7.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,42+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Warden. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
window.LEVIATHAN.summonOdessa=summonOdessa7;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear7()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa7();
  }
},true);
var _ensureHUD7=ensureHUD;
ensureHUD=function(){
  _ensureHUD7();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden7Hook){
    b.dataset.warden7Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear7()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa7();
      }
    },true);
  }
};
window.LEVIATHAN.ally7State=function(){return ally7};
window.LEVIATHAN.bossNear7=bossNear7;

/* ---------- crew personal quests ----------
   One per crew member: a place that matters to them, a choice that
   is theirs, and a second place where the choice lands. Stage lives
   in q.talk (#pq_*), the choice in q.scenes, regard in q.aff. */
function crewJoined7(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  return false;
}
var PERSONAL=[
  {id:"wren",crew:"Wren Halloway",title:"Wren's Compass",
   start:{x:50.5,y:52.5,label:"Personal: Wren, south beach"},
   resolve:{x:29.5,y:79.5,label:"Personal: Wren, standing stones"},
   startLines:function(){return[
     {who:"South beach, Gulvane",text:"Wren is turning a brass compass over in her hands, the way she has since she was nine. The needle does not point north. It never has. It points, very faintly, in G."},
     {who:"Wren Halloway",text:"My father's, captain. He sailed the far biomes and sent back one letter and this. It points at Sothmere when the tide's right. I've never taken it to the stones. Crew rule: some things you only do together. Will you?",choice:[
       {label:"“Together, as always. The stones, when you're ready.”",
        effect:function(){aff7("Wren Halloway",2);
          return["“Together.” She closes her hand around it like a held note. “Sothmere's standing stones, captain. When we next stand there, ask me again — and mean it.”"]}},
       {label:"“What are you hoping it points at?”",
        effect:function(){aff7("Wren Halloway",2);
          return["“Home, maybe. Or him. Or the deep, politely.” She grins, wobbly at the edges. “Stones will tell. Sothmere, captain. Together.”"]}},
       {label:"Sit in the sand and watch the tide a while first.",
        effect:function(){aff7("Wren Halloway",1);healPlayer(12);
          return["Gulls, salt, a compass humming faintly in G. Wren leans on your shoulder like a chart weight. “Stones, then. When you're ready. I almost am.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Standing stones, Sothmere",text:"Seven stones keep their old watch, and Wren's compass needle swings — past north, past the undercroft door — and settles, steady as a heartbeat, on the Gullwing's crew. On you. On her. On home, wherever it is standing."},
     {who:"Wren Halloway",text:"...Huh. All these years I thought it was broken, or haunted, or his. It's just honest. Captain — where does it live now?",choice:[
       {label:"“Aboard the Gullwing. Home points at home.”",
        effect:function(){aff7("Wren Halloway",3);P.ownedGear.wrenCompass=true;gainXp(30,P.x,P.y);
          return["She presses it into your hand and closes your fingers over it. “Then you carry home, captain. Wren's Compass — wear it. It points at G, at home, and at me, in that order of reliability.” (Wren's Compass added to your gear)"]}},
       {label:"“Here, with the stones. Let the next crew find it.”",
        effect:function(){aff7("Wren Halloway",3);gainXp(30,P.x,P.y);P.inv.shell+=2;updateHUD();
          return["She sets it in the lee of the tallest stone, needle steady, and the hum in the grass braids around it companionably. “For the next captain who sails toward humming things.” The tide leaves two perfect shells. (+2 Spiral Shells)"]}},
       {label:"“With you. It always pointed at you anyway.”",
        effect:function(){aff7("Wren Halloway",3);gainXp(30,P.x,P.y);healPlayer(20);
          return["“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the compass agrees. Especially the compass.”"]}}]}]}},
  {id:"maren",crew:"Maren Quill",title:"Maren's Last Chart",
   start:{x:93.5,y:69.5,label:"Personal: Maren, Lantern Rock"},
   resolve:{x:54.5,y:98.5,label:"Personal: Maren, Hollow Crown"},
   startLines:function(){return[
     {who:"Lantern Rock",text:"Maren is copying her tower charts into the ship's atlas, eleven years of dark water in a careful hand. The last page is blank except for a ring of seven stones, drawn from memory, and a light that is not reflected."},
     {who:"Maren Quill",text:"I charted the Hollow Crown from this tower for eleven years, captain, and never stood in it as a keeper — only as crew, running. I want to finish the page properly. Stand in the ring with me, and tell me what the light is for.",choice:[
       {label:"“The Crown, then. Finish the page properly.”",
        effect:function(){aff7("Maren Quill",2);
          return["“Properly.” She rolls the atlas like a treaty. “Hollow Crown, captain. Lantern lit, chart open. That's the whole arrangement.”"]}},
       {label:"“Eleven years. What kept you in the tower?”",
        effect:function(){aff7("Maren Quill",2);
          return["“The rule. A keeper stays.” She looks at the light, then at you. “Then a captain asked, and the rule turned out to be a habit. Crown, captain. Let's finish the page.”"]}},
       {label:"Trim the great lamp together a while first.",
        effect:function(){aff7("Maren Quill",1);healPlayer(12);
          return["Oil, wick, glass, and the east light turning steady as a heartbeat. “Keeper's work,” Maren says, content. “Now the Crown, and the last page.”"]}}]}]},
   resolveLines:function(){return[
     {who:"The Hollow Crown",text:"Seven stones, no door, and a light standing in the ring that the sea does not reflect. Maren opens the atlas to the last page and waits, pen ready, lantern lit against a dark that is listening politely."},
     {who:"Maren Quill",text:"Honestly, captain. Eleven years of margins come down to one line. What do I write under the Crown?",choice:[
       {label:"“Here be listening — politely.”",
        effect:function(){aff7("Maren Quill",3);gainXp(30,P.x,P.y);P.inv.elixir+=1;updateHUD();
          return["She writes it word for word, and under it, smaller: 'charted from inside, with crew.' The ring light ripples once, a fraction late. “For the atlas,” she says, and presses an elixir on you. (+1 Tide Elixir)"]}},
       {label:"“Here be home, if you sail it right.”",
        effect:function(){aff7("Maren Quill",3);gainXp(30,P.x,P.y);healPlayer(20);
          return["“Home.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart home from inside it. Progress, captain.”"]}},
       {label:"Leave a coin by the stones, together, and let her choose.",
        effect:function(){aff7("Maren Quill",3);gainXp(30,P.x,P.y);P.inv.shell+=2;updateHUD();
          return["Two coins, side by side, for safe returns. Maren writes for a long time and does not show you. “Some margins are the keeper's,” she says, smiling. (+2 Spiral Shells, washed up obligingly)"]}}]}]}},
  {id:"tova",crew:"Tova Renn",title:"Tova's Thaw",
   start:{x:124.5,y:101.5,label:"Personal: Tova, frozen lake"},
   resolve:{x:121.5,y:76.5,label:"Personal: Tova, hot spring"},
   startLines:function(){return[
     {who:"Frozen lake, Frostmere",text:"Tova is standing on the shore ice with her skiff's old mooring rope in her hands, watching the lake hold the sky's reflection hostage. The aurora is rehearsing, faint in daylight."},
     {who:"Tova Renn",text:"I was ice-locked here, captain, running a channel that froze shut behind me. You lit three braziers and the whole cold shore let go. I never said what I was running from. It was just... staying. Will you take me somewhere warm and ask me properly?",choice:[
       {label:"“Cindermere's hot spring. Warmest water we know.”",
        effect:function(){aff7("Tova Renn",2);
          return["“Warm shore.” She coils the rope like a decision. “Hot spring, captain, past Kilnwatch. Ask me properly, and I'll answer properly. Frostmere rules.”"]}},
       {label:"“Staying isn't running, Tova.”",
        effect:function(){aff7("Tova Renn",2);
          return["“It is if the ice does it for you.” She grins into the cold. “Hot spring, captain. Defrosting on purpose this time — with crew.”"]}},
       {label:"Skate the lake edge together a while first.",
        effect:function(){aff7("Tova Renn",1);healPlayer(12);
          return["Ice, aurora, and Tova laughing surprised out of herself. “Warm water next, captain. The mountain's spring. I owe the cold a goodbye said properly.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Hot spring, Cindermere",text:"Steam over bright water, pepper gardens beyond, Mount Cinder breathing in so slowly you feel it in your ribs. Tova stands in the shallows with her sleeves rolled, defrosting on purpose, entirely."},
     {who:"Tova Renn",text:"Ask me properly, captain. Warm water, full crew somewhere near, and the cold a whole chart away. What was I running from?",choice:[
       {label:"“Nothing. You were sailing toward us.”",
        effect:function(){aff7("Tova Renn",3);gainXp(30,P.x,P.y);healPlayer(24);
          return["“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, full crew. I lit three braziers' worth of gratitude and it turned into a berth. Best trade Frostmere ever made.”"]}},
       {label:"“Staying. And you don't have to anymore.”",
        effect:function(){aff7("Tova Renn",3);gainXp(30,P.x,P.y);P.inv.elixir+=1;updateHUD();
          return["“Staying by choice is different.” She raises a mug Juna left on the stones. “Maud says the beds are made whenever. I told her the Gullwing's berths count as beds. She pretended to be scandalized.” (+1 Tide Elixir)"]}},
       {label:"Share the spring in silence and let the mountain answer.",
        effect:function(){aff7("Tova Renn",3);gainXp(30,P.x,P.y);P.inv.emberpepper=(P.inv.emberpepper||0)+2;updateHUD();
          return["Steam, kettle-smoke, a mountain breathing in. Some answers are just being warm, together. Juna leaves two emberpeppers on the stones. (+2 Emberpeppers)"]}}]}]}},
  {id:"briony",crew:"Ser Briony Hart",title:"Briony's Announcement",
   start:{x:21.5,y:115.5,label:"Personal: Briony, Vaelmere courtyard"},
   resolve:{x:17.5,y:24.5,label:"Personal: Briony, shrine stones"},
   startLines:function(){return[
     {who:"Castle courtyard, Vaelmere",text:"Briony is reading the courtyard banners the way heralds read proclamations — aloud, under her breath, with respect. Storm, frost, ember, tide. Her standard is furled, for once."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. I announced ships, audiences, weather. I never announced anything that was mine. Take me to where your town keeps its first note, and let me announce us there — properly.",choice:[
       {label:"“Gulvane's shrine stones. Announce us properly.”",
        effect:function(){aff7("Ser Briony Hart",2);
          return["“Properly.” She stands herald-straight and tries not to grin. “Shrine stones, captain, above the harbor. Standard furled until the moment. That's the order of things.”"]}},
       {label:"“What would you announce, if it were yours?”",
        effect:function(){aff7("Ser Briony Hart",2);
          return["“Us.” No deliberation at all. “Five berths, every shore, one chord. Shrine stones, captain. Let the first note hear it.”"]}},
       {label:"Watch the banners a while first.",
        effect:function(){aff7("Ser Briony Hart",1);healPlayer(12);
          return["Plum banners, kettle smoke, vaelberries on the wall. “Three hundred years of weather,” Briony says. “Now Gulvane, and an announcement of my own.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Shrine stones, Gulvane",text:"Seven stones, older than the town, and the fountain keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair."},
     {who:"Ser Briony Hart",text:"Last choice is yours, captain, and then I announce it to the first note itself. Who are we, for the record?",choice:[
       {label:"“The crew of the Gullwing. Together, as always.”",
        effect:function(){aff7("Ser Briony Hart",3);gainXp(30,P.x,P.y);
          return["“HEAR YE.” The fountain ripples once, in G. “The crew of the Gullwing — five berths, every shore, one chord — together, as always!” Somewhere below the harbor, something tolls back, companionably."]}},
       {label:"“Listeners. We listen back politely.”",
        effect:function(){aff7("Ser Briony Hart",3);gainXp(30,P.x,P.y);P.inv.elixir+=1;updateHUD();
          return["“HEAR YE.” Her voice carries to the harbor wall. “Listeners, who listen back politely!” The shrine orb glows the color of deep water. (+1 Tide Elixir, left by somebody's grandmother, probably)"]}},
       {label:"“Yours to announce, herald. Make it yours.”",
        effect:function(){aff7("Ser Briony Hart",3);gainXp(30,P.x,P.y);healPlayer(20);
          return["She goes quiet, then stands taller than the stones. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them!” The banners at home will hear about this. So will the deep."]}}]}]}}
];
function personalStage(id){return num("#pq_"+id)}
PERSONAL.forEach(function(q){
  clearPoint7(q.start.x,q.start.y);
  clearPoint7(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      if(!crewJoined7(q.crew)){
        showDialogue(q.title,["A good spot for a personal matter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(personalStage(q.id)>=2){
        showDialogue(q.title,["Done, and done properly. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(personalStage(q.id)===1){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on the second place — "+q.resolve.label.replace("Personal: ","")+". The memory builds, like a chart."]);
        return;
      }
      setNum("#pq_"+q.id,1);
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      if(!crewJoined7(q.crew)||personalStage(q.id)===0){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the matter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal: ","")+"."]);
        return;
      }
      if(personalStage(q.id)>=2){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setNum("#pq_"+q.id,2);
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
window.LEVIATHAN.personalQuests=PERSONAL;
window.LEVIATHAN.personalStage=personalStage;

/* ---------- court intrigue at Castle Vaelmere ----------
   The Plum Seal: somebody stamped the Queen's seal on a trade
   charter ordering vaelberry pies for a crew that had not arrived.
   Three clues, one page, and a choice about what a court is for. */
function intrigueStage(){return num("#intrigue")}
function intrigueClues(){
  return (flag("clueLedger")?1:0)+(flag("clueRack")?1:0)+(flag("clueScales")?1:0);
}
var CLUES=[
  {id:"clueLedger",x:27.5,y:115.5,label:"Examine the kettle ledger",
   lines:["Maud's ledger, in a hand like a fence: 'Vaelberry pies, five, for the Gullwing's crew — seal received, paid in full, no questions.' The date is three days before you made port.",
     "Underneath, smaller: 'Whoever you are, page, the crew ate well. Come and confess to the kettle.'"]},
  {id:"clueRack",x:17.5,y:116.5,label:"Examine the armory rack",
   lines:["Corin's rack: herald's coats, castle steel, and one plum seal-ribbon tied in a page's knot — the kind Nico ties, the kind that comes undone when looked at.",
     "A vaelberry stain, thumb-sized, on the ribbon's end. The evidence is not subtle. The evidence is a page."]},
  {id:"clueScales",x:16.5,y:110.5,label:"Examine the provision scales",
   lines:["Iseult's scales, balanced against a brass crown, and beside them a charter copy: 'By the Queen's seal, five pies, best berries, for the crew that pointed the storm true.'",
     "The handwriting is careful, young, and trying very hard to look three hundred years old. It almost manages."]}];
CLUES.forEach(function(c){
  clearPoint7(c.x,c.y);
  staticInteract.push({map:"world",x:c.x,y:c.y,r:2.3,label:c.label,verb:"EXAMINE",
    fn:function(){
      if(intrigueStage()===0){
        showDialogue("Castle Vaelmere",["Court business, quietly kept. If the Queen has a matter for the Gullwing, she will hold audience about it — courtyard, captain."]);
        return;
      }
      if(intrigueStage()>=2){
        showDialogue("The Plum Seal",["The matter is settled, and the court keeps its own counsel about how. The banners gossip. The kettle does not."]);
        return;
      }
      if(flag(c.id)){
        showDialogue("The Plum Seal",["Already examined, captain. Clues in hand: "+intrigueClues()+" / 3. The Queen waits in the courtyard when you are ready to name it."]);
        return;
      }
      setFlag(c.id);gainXp(10,P.x,P.y);SFX.pickup();
      showDialogue("The Plum Seal — clue "+intrigueClues()+" / 3",c.lines,function(){
        if(intrigueClues()>=3)
          toast("THREE CLUES IN HAND","A page, a seal, five pies. Queen Alis waits in the courtyard, captain.",6200);
        updateObjective();
      });
    }});
});
function intrigueStart(){
  setNum("#intrigue",1);
  scene([
    {who:"Queen Alis Vaelmere",text:"Captain. A matter of court, quietly. Somebody stamped my plum seal on a trade charter — five vaelberry pies, best berries, 'for the crew that pointed the storm true.' Three days before you made port. My heralds are arguing. I would rather know."},
    {who:"Queen Alis Vaelmere",text:"Three places keep the truth: Maud's kettle ledger southeast, Corin's armory rack southwest, Iseult's provision scales northwest. Examine them, then come back and name it. What a court does with the truth is the interesting part.",choice:[
      {label:"“Consider it examined, Your Majesty.”",
       effect:function(){aff7("Queen Alis Vaelmere",2);
         return["“Weather, cold, hearth, home — and now pies.” The Queen counts them off on ringed fingers. “Mind the announcement, captain. It lands where you stand.”"]}},
      {label:"“Five pies. For us. Before we arrived.”",
       effect:function(){aff7("Queen Alis Vaelmere",1);aff7("Wren Halloway",1);
         return["“For you.” She shrugs like weather changing. “The banners spelled your lanterns out, captain. Perhaps somebody simply believed them.”"]}},
      {label:"Wren: “We sail toward humming things. And pies, apparently.”",
       effect:function(){aff7("Queen Alis Vaelmere",2);aff7("Wren Halloway",1);
         return["The Queen looks at Wren, at Maren's lantern, at Briony's standard, at you. “A full crew's worth of humming, and a court's worth of pies. Examine, captain.”"]}}]}],
    function(){updateObjective()});
}
function intrigueFinale(){
  scene([
    {who:"Queen Alis Vaelmere",text:"Three clues, captain, and a court holding its breath in heraldry. Name it. Who stamped my seal, and what should a court do about five pies?"},
    {who:"Nico Fenwick",text:"— It was me. Page Nico, Your Majesty. The banners spelled their lanterns out and Maud said a crew that pointed the storm true deserved pies and I only borrowed the seal a little —",choice:[
      {label:"“Mercy, Majesty. The court fed its guests. That's the story.”",
       effect:function(){aff7("Queen Alis Vaelmere",3);aff7("Nico Fenwick",3);aff7("Maud Fenwick",2);
         gainXp(44,P.x,P.y);gainGold(220,P.x,P.y);
         return["The Queen looks at the page, at the crew, at the banners. “Mercy, then, and a new rule: the seal may be borrowed for pies, with the kettle's permission.” Maud, from the southeast, pretends not to applaud. (+◆220, court gratitude)"]}},
      {label:"“Truth, Majesty, in open court. Then pies for everyone.”",
       effect:function(){aff7("Queen Alis Vaelmere",3);aff7("Ser Briony Hart",2);aff7("Nico Fenwick",2);
         gainXp(44,P.x,P.y);P.inv.vaelberry+=3;updateHUD();
         return["Briony announces it properly, standard and all: the page, the seal, the pies, the pardon. The courtyard cheers. Nico is sentenced to carry the basket. (+3 Vaelberries, announced)"]}},
      {label:"“Make him keeper of the seal, Majesty. He clearly respects it.”",
       effect:function(){aff7("Queen Alis Vaelmere",2);aff7("Nico Fenwick",3);aff7("Ser Briony Hart",1);
         gainXp(44,P.x,P.y);gainGold(160,P.x,P.y);
         return["“Keeper of the seal.” The Queen considers. “Under Maud's eye, with the kettle's permission, for pies and proclamations alike.” Nico stands page-straight and tries not to grin. He fails, heraldically. (+◆160)"]}}]}],
    function(){
      setNum("#intrigue",2);SFX.level();
      toast("THE PLUM SEAL — SETTLED","A page, a seal, five pies, and a court that knows what it is for.",6400);
      updateObjective();updateHUD();
    });
}
window.LEVIATHAN.intrigueStage=intrigueStage;
window.LEVIATHAN.intrigueClues=intrigueClues;
window.LEVIATHAN.intrigueStart=intrigueStart;
window.LEVIATHAN.intrigueFinale=intrigueFinale;

/* ---------- the Ladder Finals Festival ----------
   All four seasons beaten, and the ladder becomes a festival:
   five catches at Gulvane pier against every rival at once. */
var FEST_POINTS={shell:5,silverfin:10,bellperch:15,rimeel:20,emberkoi:20,
  stormfin:25,gloomfish:30,crownfin:35,glassfin:40,dawnfin:45,gullfish:50};
function festivalActive(){return num("#festActive")>0}
function festivalTarget(){return 150+num("#festWins")*15}
function startFestival(){
  var rung=window.LEVIATHAN.ladderRung?window.LEVIATHAN.ladderRung():0;
  if(rung<4){
    showDialogue("Ladder Finals Festival",[
      "The finals festival takes Gulvane pier when all four seasons are beaten, captain — Thaw, Ember, Tempest, Crown. Seasons beaten so far: "+rung+" / 4.",
      "Climb the ladder at Pell's pier, Bryn's shack, or Rhea's dock. Then come back, and the whole harbor will keep score. The gulls already do."]);
    return;
  }
  if(festivalActive()){
    showDialogue("Ladder Finals Festival",[
      "You're already fishing the finals, captain: "+num("#festCatches")+" of 5 catches landed, "+
        num("#festScore")+" points against the rivals' "+festivalTarget()+".",
      "Rarity scores — shell 5, silverfin 10, bellperch 15, rimeel and emberkoi 20, stormfin 25, gloomfish 30, crownfin 35, glassfin 40, golden gullfish 50. Choose your waters wisely; the festival counts them all."]);
    return;
  }
  var fee=100;
  scene([
    {who:"Ladder Finals Festival",text:"Bunting over Gulvane pier, five mugs from Hessa, and every rival on the rail: Old Pell, Bryn Hallow, Rhea Salt, and Sister Lowtide with forty gulls. Five catches, "+festivalTarget()+" points to beat them all at once, entry ◆"+fee+". Festival catches score wherever you fish them.",choice:[
      {label:"Enter the Finals Festival (◆"+fee+")"+(P.gold<fee?" — not enough gold":""),
       effect:function(){
         if(!P.inv.rod)return["You have no rod, captain. Pell on this very pier keeps a spare; Ondine, Nils Ash, Bryn Hallow, Rhea Salt, and Odo Brine sell them. The festival will wait. The gulls, less so."];
         if(P.gold<fee)return["Entry is ◆"+fee+", captain, and your purse says otherwise. Sell cargo, win a season, rob a dungeon politely — the rivals will wait."];
         P.gold-=fee;setNum("#festActive",1);setNum("#festCatches",0);setNum("#festScore",0);
         setFlag("festEntered");SFX.coin();updateHUD();updateObjective();
         return["Old Pell: “Sixty years, captain, and it comes to this. Five catches.” Bryn: “Mind the gulls.” Rhea: “Rarity, captain.” Sister Lowtide: “Fish kindly, little sword-bearer.”"];
       }},
      {label:"Read the festival record.",
       effect:function(){return["Finals won: "+num("#festWins")+". Best finals score: "+num("#festBest")+
         ". Today's target: "+festivalTarget()+" points over five catches. The gulls keep score, and they are merciless."]}},
      {label:"“Not this festival.”",
       effect:function(){return["The bunting chalks itself patiently. The rivals will keep the rail warm, captain."];}}]}],
    function(){updateObjective()});
}
function finishFestival(){
  var score=num("#festScore"),target=festivalTarget();
  setNum("#festActive",0);
  if(score>num("#festBest"))setNum("#festBest",score);
  var won=score>=target,verdict;
  if(won){
    setNum("#festWins",num("#festWins")+1);
    gainGold(800,P.x,P.y);P.inv.elixir+=2;gainXp(48,P.x,P.y);
    aff7("Old Pell",2);aff7("Bryn Hallow",2);aff7("Rhea Salt",2);aff7("Sister Lowtide",2);
    verdict="Pell chalks your name above every rival in the big letters. “Finals champion, captain. ◆800, two elixirs, and the pier's respect. The gulls applaud. It is wonderful.”";
  }else{
    P.inv.bread+=2;gainXp(20,P.x,P.y);
    aff7("Old Pell",1);aff7("Rhea Salt",1);
    verdict="The rivals keep the pier by "+(target-score)+" points and press Harbor Loaves on the crew. “Close water, captain. Choose rarer water next festival — crownfin, glassfin, golden gullfish. The bunting isn't going anywhere. Neither are we.”";
  }
  SFX.level();updateHUD();updateObjective();
  scene([
    {who:"Ladder Finals Festival",text:"Five catches landed, "+score+" points against the rivals' "+target+". Best: "+num("#festBest")+". Finals won: "+num("#festWins")+"."},
    {who:"Old Pell",text:verdict}]);
}
var _onCatch7=window.LEVIATHAN.onCatch;
window.LEVIATHAN.onCatch=function(caught,zone){
  if(_onCatch7)_onCatch7(caught,zone);
  if(zone==="saltglass"&&caught!=="glassfin"&&Math.random()<.4){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.glassfin=(P.inv.glassfin||0)+1;
    caught="glassfin";
    setTimeout(function(){
      toast("Caught: Glassfin!","Clear as a held note, striped with light. Odo pays ◆56 — or bake it with sungrape.",5200);
      updateHUD();
    },350);
  }
  if(!festivalActive())return;
  var pts=FEST_POINTS[caught]||10;
  setNum("#festCatches",num("#festCatches")+1);
  setNum("#festScore",num("#festScore")+pts);
  var c=num("#festCatches"),sc=num("#festScore");
  setTimeout(function(){
    if(c>=5)finishFestival();
    else toast("Festival: +"+pts+" points",
      (ITEMS[caught]?ITEMS[caught].name:caught)+" · catch "+c+" / 5 · "+sc+" / "+festivalTarget()+
      " vs every rival at once. Choose your next water wisely.",4800);
    updateObjective();
  },1500);
};
clearPoint7(63.5,57.5);
staticInteract.push(
  {map:"world",x:63.5,y:57.5,r:2.4,label:"Ladder Finals Festival — Gulvane pier",verb:"CLIMB",
   fn:function(){startFestival()}});
window.LEVIATHAN.startFestival=startFestival;
window.LEVIATHAN.festivalActive=festivalActive;
window.LEVIATHAN.festivalTarget=festivalTarget;

/* ---------- the tick: Odessa, announcements ---------- */
var tickAcc7=0;
var _updatePlayer7=updatePlayer;
updatePlayer=function(dt){
  _updatePlayer7(dt);
  if(!P.started)return;
  if(ally7){
    ally7.t-=dt;ally7.shotCd-=dt;ally7.walkPh+=dt*4;
    if(ally7.t<=0||P.mode!=="foot"){
      spawnBurst(ally7.x,ally7.y-.8,"#c83a4a",30,2.6,.9,.09,-1.4);
      toast("The Knife dwindles astern","Odessa salutes with a cutlass. “Next Warden, Gullwing.”");
      ally7=null;updateHUD();
    }else{
      var tx=P.x+1.7,ty=P.y+.7;
      var dx=tx-ally7.x,dy=ty-ally7.y,d=Math.sqrt(dx*dx+dy*dy);
      ally7.moving=false;
      if(d>13){ally7.x=tx;ally7.y=ty;d=0}
      if(d>.6){
        var sp=clamp(d*2.6,2.4,8.2);
        moveEntity(ally7,dx/d*sp*dt,dy/d*sp*dt,.3,P.map);
        ally7.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
        ally7.moving=true;ally7.walkPh+=dt*sp*2.3;
      }
      var target=null,bd=11.5;
      enemies.forEach(function(e){
        if(e.map!==P.map||e.hp<=0)return;
        var dd=dist(ally7.x,ally7.y,e.x,e.y);
        if(dd<bd){bd=dd;target=e}
      });
      if(target){
        ally7.dir=Math.abs(target.x-ally7.x)>Math.abs(target.y-ally7.y)?
          (target.x>ally7.x?"right":"left"):(target.y>ally7.y?"down":"up");
        if(ally7.shotCd<=0){
          ally7.shotCd=1.7;
          spawnProjectile(ally7.x,ally7.y-.8,target.x,target.y-.4,"pebble",
            Math.round(rand(15,21))+P.lv,1.2,true);
          noiseSfx(.1,.05,1500);tone(880,.18,"triangle",.045,660);
        }
      }
    }
  }
  tickAcc7+=dt;
  if(tickAcc7>=1){
    tickAcc7=0;
    if(flag("heraldBoss")&&!flag("saltVisited")&&!flag("saltAnnounced")&&
       P.map==="world"&&P.mode==="sail"&&!uiOpen){
      setFlag("saltAnnounced");
      scene([
        {who:"Ser Briony Hart",text:"Captain. South, past the Hollow Crown, the prism current has started arguing a channel open. Port Serein: an inn holding the sunset, a glassworks, and a conservatory below the spires."},
        {who:"Wren Halloway",text:"Eighth shore, bright this time, and the great chart has a fresh margin. Press C and look, captain. Then let's go and fill it in — and eat before the dungeon. Every shore's rule travels."}],
        function(){updateObjective()});
    }
    if(flag("deepChord")&&flag("prismBoss")&&!flag("unheardBoss")&&
       !flag("descentAnnounced")&&P.map==="world"&&P.mode==="sail"&&!uiOpen){
      setFlag("descentAnnounced");
      scene([
        {who:"Maren Quill",text:"Captain. The chord is whole and the light has answered it. Below the Listening Deep, the underside of the name is... open. My chart margin just says: 'here be listening — politely, from underneath.'"},
        {who:"Wren Halloway",text:"Second descent, then. Through the Hollow Crown, down through the Deep, and below it. Together, as always — all five berths. Eat before the final dungeon, captain. Always before."}],
        function(){updateObjective()});
    }
  }
};
})();
