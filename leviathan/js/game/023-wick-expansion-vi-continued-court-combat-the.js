/* Leviathan game script 023 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion VI, continued — Court combat, the scripted sea battle
   with Odessa on deck, the seasonal fishing ladder, second-chapter
   shore leave, and the Listening Deep chord */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff6(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed6(name){return npcs.filter(function(n){return n.name===name})[0]}

/* ---------- Court combat: kinds, the Herald, Crownfall ---------- */
var COURT_KIND6={
  courtclamp:{xp:56,gold:[36,58],name:"Courtclamp"},
  bannerwraith:{xp:60,gold:[38,62],name:"Banner Wraith"},
  heraldbrute:{xp:88,gold:[56,88],name:"Heraldback Brute"},
  drownedherald:{xp:340,gold:[380,480],name:"The Drowned Herald"},
  boarder:{xp:64,gold:[40,66],name:"Drowned Boarder"},
  deckcaptain:{xp:300,gold:[300,420],name:"The Drowned Captain"}
};
function addCourt6(kind,map,x,y,scale){
  var base=(kind==="bannerwraith"||kind==="drownedherald"||kind==="boarder"||kind==="deckcaptain")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="bannerwraith"?96:kind==="boarder"?120:110)*(scale||1));
  return e;
}
var courtWarnAt=0;
var _damageEnemy6=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="drownedherald"&&!flag("bannersDone")){
    if(performance.now()-courtWarnAt>4000){
      courtWarnAt=performance.now();
      toast("It does not stir","The Drowned Herald sleeps until the four banners stand true — storm, frost, ember, tide.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy6(e,dmg,kx,ky,knock,crit);
  if(e.kind==="drownedherald"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE HERALD ANNOUNCES THE COURT":"THE HERALD CRACKS LIKE A BELL",
          frac>0.5?"Banner wraiths answer the announcement!":"One more breath, captain — finish the chord!",4800);
        tone(65,1.2,"sine",.18,49);noiseSfx(.6,.14,500);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#f2c85a",52,3.8,1,.11,-1.4);
        if(frac>0.5){
          addCourt6("bannerwraith","court",14,10,1.15);
          addCourt6("bannerwraith","court",29,10,1.15);
        }
      }
    });
  }
  if(e.kind==="deckcaptain"&&e.hp>0&&before>e.maxHp*.5&&e.hp<=e.maxHp*.5){
    toast("THE DROWNED CAPTAIN CALLS THE TIDE","Boarders over the rail, captain — Odessa has the stern!",4800);
    tone(73,1.1,"sine",.16,49);SFX.clamp(1);
    spawnBurst(e.x,e.y-1,"#6fd8e8",48,3.6,1,.11,-1.4);
    wakeDeckEnemy(5,30,6);wakeDeckEnemy(6,30,17);
  }
};
var _killEnemy6=killEnemy;
killEnemy=function(e){
  if(e.kind&&COURT_KIND6[e.kind]){
    var k=COURT_KIND6[e.kind];
    e.dead=(e.kind==="drownedherald"||e.kind==="boarder"||e.kind==="deckcaptain")?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#f2d98a":"#a83a5e",46,3.6,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(window.LEVIATHAN.addCharge)window.LEVIATHAN.addCharge(10);
    if(Math.random()<.45&&e.map!=="deck")addPickup(Math.random()<.5?"vaelberry":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the court takes its own back");
    if(e.kind==="drownedherald"){
      setFlag("heraldBoss");
      setTimeout(function(){scene([
        {who:"The Drowned Herald",text:"...THE CREW... IS... ANNOUNCED... STAND... TRUE... CAPTAIN..."},
        {who:"The Drowned Court",text:"The great gold of its body cracks along a seam of light, and the still air lets go of the hall all at once — like a held breath, finally let go, into a sky full of banners."},
        {who:"Ser Briony Hart",text:"Cold, warm, storm, castle, full crew — five berths. Captain, the reliquary — and then Maud's kettle. We eat before the next dungeon. Always before."}],
        function(){updateObjective();toast("THE HERALD IS SILENT","Take the Crown Orb and the Vaelmere Blade — the court gives them back.",6800)})},600);
    }
    if(e.map==="deck")setTimeout(checkSeaBattlePhase,700);
    return;
  }
  _killEnemy6(e);
};
var _castSpell6=castSpell;
castSpell=function(){
  if(currentSpell()!=="crown"){_castSpell6();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS.crown;
  if(P.mp<o.mp){toast("Not enough MP for Crownfall","Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=.95;P.castAnimT=.45;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,48,3,.9,.1,-2.2);
  tone(784,.6,"sine",.11,392);noiseSfx(.5,.1,1800);
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<6.5){
      damageEnemy(e,Math.round(rand(30,42))+P.lv,dx/(d||1),dy/(d||1),2.2,false);
      e.stunT=Math.max(e.stunT||0,1.1);
      dmgNumber(e.x,e.y-2.2,"announced","xp");
      spawnBurst(e.x,e.y-1.8,"#ffe9a8",18,1.8,.8,.09,-2.4);
      hit=true;
    }
  });
  healPlayer(8);
  if(hit)SFX.hit();
  else toast("Crownfall rings on empty stone","No foe close enough for the announcement. The mending still counts.");
};
/* the Herald sleeps through the puzzle; below two-thirds health it
   announces a ring of gold where the captain stands — telegraphed, fair */
var heraldNova={phase:"idle",t:3,x:0,y:0};
var _updateEnemies6=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){if(e.kind==="drownedherald")boss=e});
  var dormant=boss&&boss.hp>0&&!flag("bannersDone");
  var savedState=null;
  if(dormant){savedState=boss.state;boss.state="idle"}
  _updateEnemies6(dt);
  if(dormant&&boss){boss.state=savedState;boss.moving=false}
  if(P.map!=="court"||P.mode!=="foot"||!boss||boss.hp<=0||!flag("bannersDone")||
     boss.hp>boss.maxHp*.66){
    heraldNova.phase="idle";heraldNova.t=3;
    return;
  }
  heraldNova.t-=dt;
  if(heraldNova.phase==="idle"&&heraldNova.t<=0){
    heraldNova.phase="warn";heraldNova.t=1.15;
    heraldNova.x=P.x;heraldNova.y=P.y;
    dmgNumber(heraldNova.x,heraldNova.y-2,"!","hurt");
    tone(1568,.3,"sine",.06,1174);
  }else if(heraldNova.phase==="warn"&&heraldNova.t<=0){
    heraldNova.phase="idle";heraldNova.t=rand(3.4,4.8);
    spawnBurst(heraldNova.x,heraldNova.y-.4,"#f2c85a",48,3.6,.9,.1,-2.6);
    tone(98,.7,"sine",.16,49);noiseSfx(.5,.16,700);
    if(dist(P.x,P.y,heraldNova.x,heraldNova.y)<1.9){
      hurtPlayer(rand(15,21),heraldNova.x,heraldNova.y);
      toast("The announcement lands!","The Herald's gold has your address, captain — keep moving.");
    }else dmgNumber(heraldNova.x,heraldNova.y-1.8,"missed","xp");
  }
};
window.LEVIATHAN.heraldNovaState=function(){return heraldNova};
var _openChest6=openChest;
openChest=function(c){
  if((c.loot.orb==="crown"||c.loot.gear==="vaelblade")&&!flag("bannersDone")){
    SFX.deny();
    showDialogue("The court reliquary",["No lock, no keyhole — four banner-shaped hollows in the lid, blue, white, ember, and tide-green. Storm, frost, ember, tide. The banners are waiting."]);
    return;
  }
  _openChest6(c);
};

/* ---------- the scripted sea battle: Odessa on deck ----------
   Allies sail each other's weather: once Odessa is an ally and the
   Tempest Warden is silent, the listening dark sends boarders over
   the Gullwing's rail in open water — and the Polite Knife's captain
   comes over the other rail to meet them. Two waves, a cannon, a
   choice between them, and no softlock: fainting washes you home
   and the battle can be sailed into again. */
var deckPool=[];
(function makeDeckPool(){
  var specs=[["boarder",29,6,1.15],["boarder",29,11,1.15],["boarder",29,17,1.15],
             ["deckcaptain",31,11,1.9],["boarder",29,8,1.2],["boarder",29,15,1.2],
             ["boarder",27,11,1.2]];
  specs.forEach(function(s){
    var e=addCourt6(s[0],"deck",s[1],s[2],s[3]);
    e.hp=0;e.dead=1e9;e.state="idle";
    deckPool.push(e);
  });
})();
function wakeDeckEnemy(i,x,y){
  var e=deckPool[i];if(!e)return;
  e.x=e.homeX=x+.5;e.y=e.homeY=y+.5;
  e.hp=e.maxHp;e.dead=0;e.state="aggro";e.telegraph=0;e.lunge=0;e.stunT=0;
  spawnBurst(e.x,e.y-.6,"#6fd8e8",30,2.6,.8,.09,-1.4);
}
function resetDeckPool(){
  deckPool.forEach(function(e){e.hp=0;e.dead=1e9;e.state="idle";e.telegraph=0;e.lunge=0});
}
var seaBattle=null,seaBattleTimer=18,cannonCdUntil=0,seaBattleChoice=null;
function seaBattleReady(){
  return flag("rivalAlly")&&flag("tempestBoss")&&!flag("seaBattleDone");
}
function startSeaBattle(){
  if(seaBattle||flag("seaBattleDone"))return false;
  seaBattle={phase:0,odessa:{x:14.5,y:13.5,t:0,shotCd:.6,dir:"right",walkPh:0,moving:false,
    look:(npcNamed6("Odessa Rusk")||{}).look||{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}}};
  resetDeckPool();
  fadeSwap(function(){
    P.map="deck";P.mode="foot";P.x=11.5;P.y=11.5;P.dir="right";clickTarget=null;
    ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();SFX.clamp(1);noiseSfx(.7,.16,500);
    setMusicLevel(.42);updateObjective();
    scene([
      {who:"Open water",text:"The listening dark comes over the rail all at once — drowned boarders, bell-mouthed and patient — and over the other rail, cutlass first and manners impeccable, comes Captain Odessa Rusk."},
      {who:"Captain Odessa Rusk",text:"Allies, Gullwing! Two crews, one deck, and the dark has made a scheduling error. I have the stern and the cannon. You have the sword and that crew of yours. Manners impeccable — violence otherwise."},
      {who:"Wren Halloway",text:"Together, as always — all six of us, apparently! Captain, the cannon's amidships if the rail gets crowded. E to fire it. Now — boarders!"}],
      function(){
        seaBattle.phase=1;
        wakeDeckEnemy(0,29,6);wakeDeckEnemy(1,29,11);wakeDeckEnemy(2,29,17);
        toast("BOARDERS OVER THE RAIL","Odessa holds the stern. Cannon amidships — E to fire.",6000);
        updateObjective();
      });
  });
  return true;
}
function deckFoesAlive(){
  return deckPool.filter(function(e){return e.hp>0}).length;
}
function checkSeaBattlePhase(){
  if(!seaBattle||P.map!=="deck")return;
  if(deckFoesAlive()>0)return;
  if(seaBattle.phase===1){
    seaBattle.phase=2;
    scene([
      {who:"Captain Odessa Rusk",text:"First wave over the side, Gullwing. Their captain is coming up the stern ladder with a bell for a mouth and a grudge for a crew. Choose our welcome, captain — quickly, but with style.",choice:[
        {label:"“Cannon. Both barrels of manners.”",
         effect:function(){aff6("Odessa Rusk",2);
           setTimeout(function(){spawnBurst(29,11,"#f2a85a",60,4.4,1,.12,-1.8);
             tone(65,.9,"sine",.2,49);noiseSfx(.8,.18,420)},400);
           return["The cannon speaks in G, the stern ladder comes apart in weather, and Odessa salutes the wreckage with her cutlass. “Impeccable,” she says. The Drowned Captain climbs through the smoke anyway."]}},
        {label:"“Lanterns up. Let the dark look at a light first.”",
         effect:function(){aff6("Odessa Rusk",1);aff6("Maren Quill",1);healPlayer(18);restoreMp(10);
           if(window.LEVIATHAN.addCharge)window.LEVIATHAN.addCharge(30);
           return["Bow lanterns, cabin glow, Maren's spare light, Briony's standard — the deck goes bright as a harbor festival and the crew breathes again. The Drowned Captain climbs into the light, and hates it."]}},
        {label:"“Feed the crew. Then we argue.”",
         effect:function(){aff6("Odessa Rusk",1);aff6("Wren Halloway",1);healPlayer(26);
           setNum("#buffAtk",4);setNum("#buffDef",3);setNum("#buffT",300);updateHUD();
           return["Stormfin pie, court broth, and Odessa's own hardtack, eaten standing while the stern ladder creaks. “Juna's rule,” Wren says, mouth full. “Even mid-battle. Especially mid-battle.”"]}}]}],
      function(){
        wakeDeckEnemy(3,31,11);
        toast("THE DROWNED CAPTAIN","Two crews, one deck. Finish the announcement, captain.",6000);
        updateObjective();
      });
  }else if(seaBattle.phase===2){
    seaBattle.phase=3;
    setFlag("seaBattleDone");aff6("Odessa Rusk",3);
    gainXp(64,P.x,P.y);gainGold(240,P.x,P.y);
    P.inv.elixir+=1;updateHUD();
    scene([
      {who:"The Drowned Captain",text:"...TWO CREWS... ONE DECK... THE DEEP... WILL... ANNOUNCE... YOU... KINDLY..."},
      {who:"Open water",text:"The bell-mouth cracks along a seam of lantern-light, and the listening dark lets go of the Gullwing all at once — like a held breath, finally let go, into a sky full of gulls."},
      {who:"Captain Odessa Rusk",text:"Allies, Gullwing. Properly, now, in weather. ◆240 in salvage, an elixir for the crew, and my word: when the next Warden stands up, press H. And eat before the dungeon. Juna's rule. It's a good rule."}],
      function(){
        seaBattle=null;resetDeckPool();
        fadeSwap(function(){
          P.map="world";P.mode="sail";P.x=ship.x;P.y=ship.y;
          ship.speed=0;ship.vx=ship.vy=0;clickTarget=null;
          setMusicLevel(.62);updateObjective();updateHUD();
          toast("THE DECK IS YOURS AGAIN","Odessa dwindles astern, lanterns unhooded. Sail on, captain.",6200);
        });
      });
  }
}
function tickSeaBattle(dt){
  if(seaBattle&&P.map!=="deck"){
    /* fainted home mid-battle: no softlock, sail into it again */
    seaBattle=null;resetDeckPool();seaBattleTimer=40;
    return;
  }
  if(seaBattle&&seaBattle.odessa){
    var o=seaBattle.odessa;o.shotCd-=dt;o.walkPh+=dt*4;
    var tx=P.x+2.4,ty=P.y+1.2;
    var dx=tx-o.x,dy=ty-o.y,d=Math.sqrt(dx*dx+dy*dy);
    o.moving=false;
    if(d>13){o.x=tx;o.y=ty;d=0}
    if(d>.7){
      var sp=clamp(d*2.6,2.4,8.2);
      moveEntity(o,dx/d*sp*dt,dy/d*sp*dt,.3,"deck");
      o.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
      o.moving=true;o.walkPh+=dt*sp*2.3;
    }
    var target=null,bd=12;
    deckPool.forEach(function(e){
      if(e.hp<=0)return;
      var dd=dist(o.x,o.y,e.x,e.y);
      if(dd<bd){bd=dd;target=e}
    });
    if(target){
      o.dir=Math.abs(target.x-o.x)>Math.abs(target.y-o.y)?
        (target.x>o.x?"right":"left"):(target.y>o.y?"down":"up");
      if(o.shotCd<=0){
        o.shotCd=1.6;
        spawnProjectile(o.x,o.y-.8,target.x,target.y-.4,"pebble",
          Math.round(rand(14,20))+P.lv,1.2,true);
        noiseSfx(.1,.05,1500);tone(880,.18,"triangle",.045,660);
      }
    }
    return;
  }
  if(!seaBattleReady()||P.mode!=="sail"||P.map!=="world"||uiOpen)return;
  if(Math.abs(ship.speed)<2.2)return;
  var nearLanding=LANDINGS.some(function(sp){
    return dist(ship.x,ship.y,sp.shipX,sp.shipY)<13});
  if(nearLanding)return;
  if(window.LEVIATHAN.encounter&&window.LEVIATHAN.encounter())return;
  seaBattleTimer-=dt;
  if(seaBattleTimer<=0){
    seaBattleTimer=45;
    scene([
      {who:"Open water",text:"Lanterns unhood astern — the Polite Knife, running alongside — and Wren, from the bow, very quietly: “Captain. The water on the other side is standing up.”",choice:[
        {label:"“Odessa — alongside! Boarders coming!”",
         effect:function(){seaBattleChoice="fight";
           return["“Allies, Gullwing!” The Knife sheers in, grapnels sing, and the listening dark comes over your rail to meet two crews at once."]} },
        {label:"“Not yet. Run for it — we'll choose our weather.”",
         effect:function(){seaBattleChoice="run";aff6("Odessa Rusk",1);
           return["“Choosing weather. How very Gullwing.” The Knife peels away, lanterns hooding like eyes closing. The dark settles back into the swell, patient. It will keep, captain — sail open water when you're ready."]}}]}],
      function(){
        if(seaBattleChoice==="fight"){seaBattleChoice=null;startSeaBattle()}
        else{seaBattleChoice=null;seaBattleTimer=60;updateObjective()}
      });
  }
}
staticInteract.push(
  {map:"deck",x:18.5,y:13.5,r:2.6,label:"Fire the Gullwing's cannon",verb:"FIRE",
   fn:function(){
     if(!seaBattle||seaBattle.phase<1){
       showDialogue("The Gullwing's cannon",["Brass, Tomas-polished, and loaded with manners. In a boarding fight, E fires it down the deck."]);
       return;
     }
     if(performance.now()<cannonCdUntil){
       toast("The cannon is reloading","Odessa, from the stern: “Patience, Gullwing. Powder has a schedule.”");
       return;
     }
     cannonCdUntil=performance.now()+6000;
     tone(65,.9,"sine",.2,49);noiseSfx(.8,.18,420);SFX.clamp(1);
     spawnBurst(24,11,"#f2a85a",56,4.2,1,.12,-1.8);
     var hit=false;
     deckPool.forEach(function(e){
       if(e.hp<=0)return;
       if(Math.abs(e.y-11.5)<4.5&&e.x>16){
         damageEnemy(e,Math.round(rand(34,48))+P.lv,1,0,3,true);
         e.stunT=Math.max(e.stunT||0,1.4);hit=true;
       }
     });
     toast(hit?"THE CANNON SPEAKS IN G":"The cannon speaks to empty deck",
       hit?"Boarders reconsider their scheduling. Six seconds to reload.":"Aim the deck, captain — it fires east, down the rail.");
     updateHUD();
   }},
  {map:"deck",x:11.5,y:11.5,r:2.4,label:"Take the helm — back to sailing",verb:"SAIL",
   fn:function(){
     if(seaBattle&&seaBattle.phase>=1&&deckFoesAlive()>0){
       showDialogue("The helm",["Boarders on deck, captain. The Gullwing isn't sailing anywhere until her deck is hers again — together, as always."]);
       return;
     }
     seaBattle=null;resetDeckPool();
     fadeSwap(function(){
       P.map="world";P.mode="sail";P.x=ship.x;P.y=ship.y;
       ship.speed=0;ship.vx=ship.vy=0;clickTarget=null;
       setMusicLevel(.62);updateObjective();
       toast("Back at the helm","Open water, full crew, and the chart's fresh margin.");
     });
   }});
window.LEVIATHAN.startSeaBattle=startSeaBattle;
window.LEVIATHAN.seaBattleState=function(){return seaBattle};
window.LEVIATHAN.seaBattleReady=seaBattleReady;
window.LEVIATHAN.tickSeaBattle=tickSeaBattle;

/* ---------- the seasonal fishing ladder ----------
   Four seasons, four named rival fishers, five catches a rung.
   Enter at Pell's pier, Bryn's shack, or Rhea's Vaelmere board.
   Ladder catches score by rarity wherever you fish them, and they
   count for the Harbor Tournament too if you're entered in both —
   the gulls keep both boards and they are merciless. */
var LADDER=[
  {season:"Thaw Season",rival:"Old Pell",target:70,fee:40,prize:180,
   line:"Sixty years I've fished this harbor, captain. Beat seventy and the Thaw rung is yours. Hush — they're listening under the hulls."},
  {season:"Ember Season",rival:"Bryn Hallow",target:90,fee:50,prize:260,
   line:"Stormfin run before the squalls and so do I. Ninety points, captain. Enter, and mind the gulls — they keep score."},
  {season:"Tempest Season",rival:"Rhea Salt",target:105,fee:60,prize:360,
   line:"Crownfin off my dock, gold as heralds. A hundred and five, captain. The ladder doesn't care about your feelings. Neither do I. Much."},
  {season:"Crown Season",rival:"Sister Lowtide",target:120,fee:75,prize:520,
   line:"One hermit, forty gulls, no bell. A hundred and twenty, little sword-bearer. The deep appreciates variety — and visitors who fish kindly."}];
var LADDER_POINTS={shell:5,silverfin:10,bellperch:15,rimeel:20,emberkoi:20,
  stormfin:25,gloomfish:30,crownfin:35,glassfin:40,dawnfin:45,gullfish:50};
function ladderRung(){return clamp(Math.round(num("#ladderRung")),0,99)}
function ladderSeason(){
  var r=ladderRung();
  return r<LADDER.length?LADDER[r]:
    {season:"Crown Season, again",rival:"Sister Lowtide",
     target:120+(r-LADDER.length+1)*10,fee:75,prize:520,
     line:"Again, little sword-bearer. The ladder goes up forever. So does the tide. A hundred and twenty, and then some."};
}
function ladderActive(){return num("#ladderActive")>0}
function ladderStandings(){
  var r=ladderRung(),out=[];
  LADDER.forEach(function(s,i){
    out.push(s.season+" — "+s.rival+", "+s.target+" pts"+
      (i<r?" · beaten":i===r?" · your rung":" · waiting"));
  });
  if(r>=LADDER.length)out.push("Crown Season, again — Sister Lowtide, "+
    ladderSeason().target+" pts · your rung, forever");
  return out;
}
function startLadder(where){
  var s=ladderSeason();
  if(ladderActive()){
    showDialogue("Seasonal Fishing Ladder — "+s.season,[
      "You're already climbing, captain: "+num("#ladderCatches")+" of 5 catches landed, "+
        num("#ladderScore")+" points against "+s.rival+"'s "+s.target+".",
      "Rarity scores — shell 5, silverfin 10, bellperch 15, rimeel and emberkoi 20, stormfin 25, gloomfish 30, crownfin 35, golden gullfish 50. Choose your waters wisely."].concat(ladderStandings()));
    return;
  }
  scene([
    {who:"Seasonal Fishing Ladder",text:s.season+". Your rung: "+s.rival+", "+s.target+" points over five catches, entry ◆"+s.fee+", prize ◆"+s.prize+" and the next season. Ladder catches score wherever you fish them — harbor, spring, storm dock, castle dock, dark water.",choice:[
      {label:"Enter the "+s.season+" (◆"+s.fee+")"+(P.gold<s.fee?" — not enough gold":""),
       effect:function(){
         if(!P.inv.rod)return["You have no rod, captain. Pell on the Gulvane pier keeps a spare; Ondine, Nils Ash, Bryn Hallow, and Rhea Salt sell them. The ladder will wait. The gulls, less so."];
         if(P.gold<s.fee)return["Entry is ◆"+s.fee+", captain, and your purse says otherwise. Sell a shell, win a race, rob a dungeon politely — "+s.rival+" will wait."];
         P.gold-=s.fee;setNum("#ladderActive",1);setNum("#ladderCatches",0);setNum("#ladderScore",0);
         setFlag("ladderEntered");SFX.coin();updateHUD();updateObjective();
         return[s.rival+": “"+s.line+"” Five catches, captain. Rare water, rare fish, rare bragging."];
       }},
      {label:"Read the ladder standings.",
       effect:function(){return ladderStandings().concat(
         ["Best ladder score: "+num("#ladderBest")+". Seasons beaten: "+ladderRung()+". The gulls keep score."]);}},
      {label:"“Not this season.”",
       effect:function(){return["The board chalks itself patiently. "+s.rival+" will keep the rung warm, captain."];}}]}],
    function(){updateObjective()});
}
function finishLadder(){
  var s=ladderSeason(),score=num("#ladderScore");
  setNum("#ladderActive",0);
  if(score>num("#ladderBest"))setNum("#ladderBest",score);
  var won=score>=s.target,verdict;
  if(won){
    setNum("#ladderRung",ladderRung()+1);
    gainGold(s.prize,P.x,P.y);P.inv.elixir+=1;
    aff6(s.rival,2);gainXp(24,P.x,P.y);
    verdict=s.rival+" chalks your name above theirs in the big letters. “"+s.season+" is yours, captain. ◆"+s.prize+", an elixir, and the next season — when you're ready. The gulls applaud. It is wonderful.”";
  }else{
    P.inv.bread+=1;aff6(s.rival,1);gainXp(12,P.x,P.y);
    verdict=s.rival+" keeps the rung by "+(s.target-score)+" points and presses a Harbor Loaf on the crew. “Close water, captain. Choose rarer water next season — crownfin, gloomfish, golden gullfish. The ladder isn't going anywhere. Neither am I.”";
  }
  SFX.level();updateHUD();updateObjective();
  scene([
    {who:"Seasonal Fishing Ladder — "+s.season,text:"Five catches landed, "+score+" points against "+s.rival+"'s "+s.target+". Best: "+num("#ladderBest")+". Seasons beaten: "+ladderRung()+"."},
    {who:s.rival,text:verdict}]);
}
var _onCatch6=window.LEVIATHAN.onCatch;
window.LEVIATHAN.onCatch=function(caught,zone){
  if(_onCatch6)_onCatch6(caught,zone);
  if(zone==="castle"&&caught!=="crownfin"&&Math.random()<.38){
    /* Vaelmere water runs gold: some catches are crownfin in disguise */
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.crownfin=(P.inv.crownfin||0)+1;
    caught="crownfin";
    setTimeout(function(){
      toast("Caught: Crownfin!","Gold-finned and striped like a herald's sleeve. Rhea pays ◆48 — or bake it with vaelberry.",5200);
      updateHUD();
    },350);
  }
  if(!ladderActive())return;
  var pts=LADDER_POINTS[caught]||10;
  setNum("#ladderCatches",num("#ladderCatches")+1);
  setNum("#ladderScore",num("#ladderScore")+pts);
  var c=num("#ladderCatches"),sc=num("#ladderScore"),s=ladderSeason();
  setTimeout(function(){
    if(c>=5)finishLadder();
    else toast("Ladder: +"+pts+" points",
      (ITEMS[caught]?ITEMS[caught].name:caught)+" · catch "+c+" / 5 · "+sc+" / "+s.target+
      " vs "+s.rival+". Choose your next water wisely.",4800);
    updateObjective();
  },1400);
};
staticInteract.push(
  {map:"world",x:65.5,y:58.5,r:2.4,label:"Seasonal Fishing Ladder — Pell's rung board",verb:"CLIMB",
   fn:function(){startLadder("pier")}},
  {map:"world",x:116.5,y:113.5,r:2.4,label:"Seasonal Fishing Ladder — Bryn's rung board",verb:"CLIMB",
   fn:function(){startLadder("galehaven")}},
  {map:"world",x:35.5,y:109.5,r:2.4,label:"Seasonal Fishing Ladder — Rhea's rung board",verb:"CLIMB",
   fn:function(){startLadder("vaelmere")}});
window.LEVIATHAN.startLadder=startLadder;
window.LEVIATHAN.ladderActive=ladderActive;
window.LEVIATHAN.ladderSeason=ladderSeason;
window.LEVIATHAN.ladderRung=ladderRung;

/* ---------- second-chapter shore leave ----------
   The crew, ashore again, further along: each scene asks for the
   first chapter first, and pays regard for having come back. */
function crewJoined6(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined");
}
var SHORE_LEAVE2=[
  {id:"wren_castle",x:28.5,y:115.5,crew:"Wren Halloway",needs:"leave_wren_market",
   label:"Shore leave II: Wren, castle garden",
   lines:function(){return[
     {who:"Castle garden, Vaelmere",text:"Wren is haggling with Iseult over vaelberries with the seriousness of a treaty negotiation. Iseult is losing on purpose. Some things travel every shore."},
     {who:"Wren Halloway",text:"Captain. Chapter two rules: still no charts, still no humming, but castles are allowed now. We used to race to a fountain. Look at us. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆35)",
        effect:function(){
          if(P.gold<35)return["Your purse disagrees. Iseult presses two vaelberries on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Vaelberries, somehow)"];
          P.gold-=35;P.inv.vaelberry+=3;aff6("Wren Halloway",2);aff6("Iseult Marr",1);updateHUD();
          return["Iseult wraps the basket like a christening. Wren eats a vaelberry walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter two.” (+3 Vaelberries)"]}},
       {label:"“Race you to the courtyard. Loser carries the berries.”",
        effect:function(){aff6("Wren Halloway",2);gainXp(10,P.x,P.y);
          return["She wins. She always wins; the banners witness it and keep the secret. You carry the berries. The Queen pretends not to applaud."]}},
       {label:"Sit in the garden and watch the castle a while.",
        effect:function(){aff6("Wren Halloway",1);healPlayer(14);
          return["Banners, kettle smoke, a pond holding the sky. Wren leans on your shoulder like a chart weight. “We did alright, captain. Seven shores. So are we.”"]}}]}]}},
  {id:"maren_portal",x:129.5,y:113.5,crew:"Maren Quill",needs:"leave_maren_shrine",
   label:"Shore leave II: Maren, portal ring",
   lines:function(){return[
     {who:"Portal ring, Galehaven",text:"Maren is copying the ring's carvings into her chart margins, lantern lit against the weather, keeper's habit. She does not look up. She knows your step."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart sky, castle, and chord. Progress, captain. What does the deep sound like to you, here, in weather?",choice:[
       {label:"“Like a chord, finally resolving.”",
        effect:function(){aff6("Maren Quill",2);gainXp(10,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. Storm, frost, ember, tide — and us, listening politely. That's the whole arrangement.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff6("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin by the ring stones, together.",
        effect:function(){aff6("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The ring light ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_castle",x:20.5,y:113.5,crew:"Tova Renn",needs:"leave_tova_inn",
   label:"Shore leave II: Tova, courtyard",
   lines:function(){return[
     {who:"Castle courtyard, Vaelmere",text:"Tova is teaching Nico to ignore her, with complete failure — the page is taking notes. She has a mug of something steaming and the posture of a woman defrosting on purpose, again."},
     {who:"Tova Renn",text:"Warm castle, warm kettle, warm page following me. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter two?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff6("Tova Renn",2);aff6("Maud Fenwick",1);
          return["“Full crew or nothing — five berths now.” She raises the mug. “Maud says the beds are made whenever. I told her the Gullwing's berths count as beds. She pretended to be scandalized.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff6("Tova Renn",2);
          return["“Maren's margins say never, and Briony's banners agree.” She grins into the steam. “Good. I didn't light three braziers to retire to a courtyard.”"]}},
       {label:"Share the courtyard sun and say nothing at all.",
        effect:function(){aff6("Tova Renn",1);healPlayer(14);
          return["Banners snap. Kettle sings. Maud refills mugs without asking, which is her whole theology. Some shore leave is just being warm, together."]}}]}]}},
  {id:"briony_shrine",x:15.5,y:27.5,crew:"Ser Briony Hart",needs:null,
   label:"Shore leave II: Briony, shrine stones",
   lines:function(){return[
     {who:"Shrine stones, Gulvane",text:"Briony stands before the seven stones with her standard furled, reading the carvings the way heralds read proclamations — aloud, under her breath, with respect."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff6("Ser Briony Hart",2);gainXp(10,P.x,P.y);
          return["“The arrangement.” She nods at the stones. The fountain ripples once, in G. “Heard. Noted. Announced.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff6("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle — every margin, filled in our hand.”"]}},
       {label:"Leave a coin on the shrine stone, together.",
        effect:function(){aff6("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. Somewhere below the harbor, something tolls back — companionably, now. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"crew_castle",x:24.5,y:112.5,crew:"the full crew",needs:"leave_crew_galehaven",
   label:"Shore leave II: the full crew",
   lines:function(){return[
     {who:"Castle courtyard, Vaelmere",text:"Five mugs from Maud, banners overhead, vaelberries on the wall, and the Drowned Court quiet below the south stones. The full crew — all five berths — ashore, in the weather."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: castle margin and all. Herald: announcing. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff6("Wren Halloway",2);aff6("Maren Quill",1);aff6("Tova Renn",1);aff6("Ser Briony Hart",1);gainXp(16,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares, to the banners. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Five berths, seven shores' worth of nerve.”",
        effect:function(){aff6("Tova Renn",2);aff6("Ser Briony Hart",1);
          return["“Cold, warm, storm, castle, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds.”"]}},
       {label:"Raise a mug to the blank part of the chart.",
        effect:function(){aff6("Maren Quill",2);aff6("Wren Halloway",1);
          return["“To the blank,” Maren says, solemn as a treaty. “Smaller every voyage.” The banners dip. The gulls applaud. Nico definitely taught them that."]}}]}]}}];
SHORE_LEAVE2.forEach(function(sl){
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined6(sl.crew)){
        showDialogue("Shore leave, chapter two",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once the fifth berth is filled. Wren, Maren, Tova, and Briony, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter two",[
          "Chapter two asks for chapter one first, captain — take shore leave with "+
          (sl.crew==="the full crew"?"the full crew at Galehaven":sl.crew+" ashore")+
          ", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave2_"+sl.id)){
        showDialogue("Shore leave, chapter two",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave2_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
window.LEVIATHAN.shoreLeave2=SHORE_LEAVE2;

/* ---------- the Listening Deep chord ----------
   Storm, ember, frost, and the Three Notes, answered in one place:
   return to the Deep with every Warden silent and the banners true,
   and the inside of the name sings the whole voyage back. */
function deepChordReady(){
  return flag("tempestBoss")&&flag("kilnBoss")&&P.q.vaultDone&&
    (P.q.notesDone||P.q.finale)&&flag("heraldBoss")&&!flag("deepChord");
}
function playDeepChord(){
  if(!deepChordReady())return false;
  setFlag("deepChord");gainXp(80,P.x,P.y);gainGold(200,P.x,P.y);
  P.inv.elixir+=1;aff6("Wren Halloway",2);aff6("Maren Quill",1);
  aff6("Tova Renn",1);aff6("Ser Briony Hart",1);updateHUD();
  [98,196,392,587,784].forEach(function(f,i){tone(f,1.6,"sine",.1,null,i*.22)});
  scene([
    {who:"The Listening Deep",text:"The inside of the name is not dark the way it was. Storm-light, ember-light, aurora-light, banner-gold — and under them all, three notes braided: tide, gale, and the note below G, humming in tune at last."},
    {who:"The Listener",text:"...You hear it too, then. Not waking. Not sleeping. Listening back — in harmony, now. Storm, ember, frost, and the three notes. You brought the whole chord home, little sword-bearer."},
    {who:"Maren Quill",text:"Eleven years I charted the dark from a tower. Captain, I'm charting this from inside it, and the margin just says: 'here be listening — politely.'"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, announcing for the record: the crew of the Gullwing, five berths, seven shores, one chord. The deep may keep the minutes."},
    {who:"Wren Halloway",text:"Together, as always. Eat before the next dungeon, captain — wherever the blank part of the chart is keeping it. (+◆200, +1 Tide Elixir, and the deep, in tune)"}],
    function(){updateObjective();toast("THE LISTENING CHORD","Storm, ember, frost, banners, and the Three Notes — in tune.",7000)});
  return true;
}
window.LEVIATHAN.deepChordReady=deepChordReady;
window.LEVIATHAN.playDeepChord=playDeepChord;

/* ---------- the tick: sea battle, announcements, the chord ---------- */
var tickAcc6=0;
var _updatePlayer6=updatePlayer;
updatePlayer=function(dt){
  _updatePlayer6(dt);
  if(!P.started)return;
  tickSeaBattle(dt);
  tickAcc6+=dt;
  if(tickAcc6>=1){
    tickAcc6=0;
    if(P.map==="deep"&&P.mode==="foot"&&!uiOpen&&deepChordReady()){
      playDeepChord();
    }
    if(flag("tempestBoss")&&!flag("castleVisited")&&!flag("castleAnnounced")&&
       P.map==="world"&&P.mode==="sail"&&!uiOpen){
      setFlag("castleAnnounced");
      scene([
        {who:"Tova Renn",text:"Captain. Southwest, past Sothmere, the listening current has started arguing a channel open. Castle Vaelmere: a queen holding audience, a herald watching our lanterns, and a court below the stones."},
        {who:"Wren Halloway",text:"Seventh shore, castle this time, and the great chart has a fresh margin. Press C and look, captain. Then let's go and fill it in — and eat before the dungeon. Every shore's rule travels."}],
        function(){updateObjective()});
    }
  }
};
})();
