/* Leviathan game script 020 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion V, continued — storm combat, Gullwing customization,
   the Harbor Fishing Tournament, recipe mastery, crew shore leave,
   and Captain Odessa Rusk as a summonable ally */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff5(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed5(name){return npcs.filter(function(n){return n.name===name})[0]}

/* ---------- storm combat: kinds, the Warden, Stormfall ---------- */
var STORM_KIND5={
  stormclamp:{xp:48,gold:[30,52],name:"Stormclamp"},
  galewing:{xp:52,gold:[32,54],name:"Galewing"},
  thunderbrute:{xp:76,gold:[48,78],name:"Thunderback Brute"},
  tempestwarden:{xp:280,gold:[320,400],name:"The Tempest Warden"}
};
function addStorm5(kind,map,x,y,scale){
  var e=addEnemy(kind==="galewing"?"wraith":"tideclamp",map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="galewing"?82:96)*(scale||1));
  return e;
}
var stormWarnAt=0;
var _damageEnemy5=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="tempestwarden"&&!flag("vanesDone")){
    if(performance.now()-stormWarnAt>4000){
      stormWarnAt=performance.now();
      toast("It does not stir","The Tempest Warden sleeps until the four vanes point true — dawn east, aurora north, deep south, hearth west.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy5(e,dmg,kx,ky,knock,crit);
  if(e.kind==="tempestwarden"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE WARDEN CALLS THE GALE":"THE WARDEN CRACKS LIKE THUNDER",
          frac>0.5?"Galewings answer the weather!":"One more breath, captain — finish the storm!",4800);
        tone(73,1.2,"sine",.18,49);noiseSfx(.6,.14,500);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#6ab8f2",52,3.8,1,.11,-1.4);
        if(frac>0.5){
          addStorm5("galewing","sky",14,10,1.15);
          addStorm5("galewing","sky",30,10,1.15);
        }
      }
    });
  }
};
var _killEnemy5=killEnemy;
killEnemy=function(e){
  if(e.kind&&STORM_KIND5[e.kind]){
    var k=STORM_KIND5[e.kind];
    e.dead=e.kind==="tempestwarden"?1e9:28;SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#a8d8f2":"#5a8ab8",46,3.6,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(window.LEVIATHAN.addCharge)window.LEVIATHAN.addCharge(10);
    if(Math.random()<.45)addPickup(Math.random()<.5?"stormplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+"+k.xp+" XP · the storm takes its own back");
    if(e.kind==="tempestwarden"){
      setFlag("tempestBoss");
      setTimeout(function(){scene([
        {who:"The Tempest Warden",text:"...THE WIND... POINTS... TRUE... SAIL... WELL... CAPTAIN..."},
        {who:"The Stormspire Isles",text:"The great glass of its body cracks along a seam of lightning, and the weather lets go of the island all at once — like a held breath, finally let go, into a sky full of kites."},
        {who:"Tova Renn",text:"Cold shore, warm shore, storm shore, full crew. Captain, the reliquary — and then Petter's kettle. We eat before the next dungeon. Always before."}],
        function(){updateObjective();toast("THE WARDEN IS SILENT","Take the Tempest Orb and the Stormglass Blade — the storm gives them back.",6800)})},600);
    }
    return;
  }
  _killEnemy5(e);
};
var _castSpell5=castSpell;
castSpell=function(){
  if(currentSpell()!=="tempest"){_castSpell5();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS.tempest;
  if(P.mp<o.mp){toast("Not enough MP for Stormfall","Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=.95;P.castAnimT=.45;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,42,2.8,.9,.1,-2.2);
  tone(1568,.5,"sine",.1,392);noiseSfx(.55,.12,2600);
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<6){
      damageEnemy(e,Math.round(rand(26,36))+P.lv,dx/(d||1),dy/(d||1),2,false);
      e.stunT=Math.max(e.stunT||0,1.2);e.slowT=2;
      dmgNumber(e.x,e.y-2.2,"stunned","xp");
      spawnBurst(e.x,e.y-1.8,"#c8e8ff",18,1.8,.8,.09,-2.4);
      hit=true;
    }
  });
  if(hit)SFX.hit();
  else toast("Stormfall rains on empty grass","No foe close enough for the sky's opinion.");
};
/* the Warden sleeps through the puzzle; below two-thirds health it
   calls lightning onto where the captain stands — telegraphed, fair */
var lightning={phase:"idle",t:3,x:0,y:0};
var _updateEnemies5=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){if(e.kind==="tempestwarden")boss=e});
  var dormant=boss&&boss.hp>0&&!flag("vanesDone");
  var savedState=null;
  if(dormant){savedState=boss.state;boss.state="idle"}
  _updateEnemies5(dt);
  if(dormant&&boss){boss.state=savedState;boss.moving=false}
  if(P.map!=="sky"||P.mode!=="foot"||!boss||boss.hp<=0||!flag("vanesDone")||
     boss.hp>boss.maxHp*.66){
    lightning.phase="idle";lightning.t=3;
    return;
  }
  lightning.t-=dt;
  if(lightning.phase==="idle"&&lightning.t<=0){
    lightning.phase="warn";lightning.t=1.15;
    lightning.x=P.x;lightning.y=P.y;
    dmgNumber(lightning.x,lightning.y-2,"!","hurt");
    tone(2093,.3,"sine",.06,1568);
  }else if(lightning.phase==="warn"&&lightning.t<=0){
    lightning.phase="idle";lightning.t=rand(3.2,4.6);
    spawnBurst(lightning.x,lightning.y-.4,"#c8e8ff",44,3.4,.9,.1,-2.6);
    tone(98,.7,"sine",.16,49);noiseSfx(.5,.16,700);
    if(dist(P.x,P.y,lightning.x,lightning.y)<1.7){
      hurtPlayer(rand(13,19),lightning.x,lightning.y);
      toast("Lightning!","The Warden's weather has your address, captain — keep moving.");
    }else dmgNumber(lightning.x,lightning.y-1.8,"missed","xp");
  }
};
window.LEVIATHAN.lightningState=function(){return lightning};
var _openChest5=openChest;
openChest=function(c){
  if((c.loot.orb==="tempest"||c.loot.gear==="stormglass")&&!flag("vanesDone")){
    SFX.deny();
    showDialogue("The storm reliquary",["No lock, no keyhole — four vane-shaped hollows in the lid, gold, green, blue, and ember. Dawn east, aurora north, deep south, hearth west. The vanes are waiting."]);
    return;
  }
  _openChest5(c);
};

/* ---------- Gullwing customization: hull, sail, lantern ----------
   Fitted at Vane Steamworks with the Gullwing moored in Gulvane.
   Every option is a tradeoff the crew can feel: party stats, sailing
   speed, and the color of her light at night. Owned forever once
   bought; swapping at the fitting bench is free. */
var CUSTOM={
  hull:{label:"Hull",options:[
    {name:"Gullwing Standard",price:0,color:"#c89864",
     desc:"Sound hull, honest lines. No bonus, no penalty — the ship Tomas inherited opinions about."},
    {name:"Ironwood Plating",price:220,def:3,sail:-.10,color:"#4a3a2e",
     desc:"Dark ironwood bands over her strakes. Party DEF +3, but she sails 10% slower. She looks like she means it."},
    {name:"Swift Keel",price:220,def:-1,sail:.14,color:"#2a9d8f",
     desc:"A brass-shod keel Tomas swears by and at. She sails 14% faster, party DEF −1. The wake braids tighter."}]},
  sail:{label:"Sail",options:[
    {name:"Harbor Canvas",price:0,color:"#fff6e0",
     desc:"White canvas, red band, gull-approved. No bonus, no penalty."},
    {name:"Stormweave Sails",price:180,atk:-1,sail:.08,color:"#5a7aa8",
     desc:"Sanna Vey's slate-blue stormweave. She sails 8% faster, party ATK −1 — canvas this good makes a crew cautious."},
    {name:"Polite-Knife Crimson",price:180,atk:2,sail:-.06,color:"#c83a4a",
     desc:"Crimson cut, gold trim, Odessa's compliments. Party ATK +2, she sails 6% slower under the weight of the bragging."}]},
  lantern:{label:"Lantern",options:[
    {name:"Brass Lanterns",price:0,color:"#ffe9a8",
     desc:"Tomas's storm lanterns, burning steady in any weather. No bonus, no penalty."},
    {name:"Aurora Glass",price:160,atk:-1,maxMp:8,color:"#8af5c8",
     desc:"Sky-fire green glass from Rimewatch. Party Max MP +8 and a wider light at night, ATK −1. Maren approves."},
    {name:"Ember Glass",price:160,maxHp:-6,atk:2,color:"#f28a4a",
     desc:"Coal-warm glass from Kilnwatch. Party ATK +2, Max HP −6, and her light burns like a held coal. Sella approves."}]}
};
function customSel(cat){
  return clamp(Math.round(num("#custom_"+cat)),0,CUSTOM[cat].options.length-1);
}
function customOwned(cat,idx){
  return idx===0||flag("own_"+cat+"_"+idx);
}
function customTotals(){
  var t={atk:0,def:0,maxHp:0,maxMp:0,sail:0};
  Object.keys(CUSTOM).forEach(function(cat){
    var o=CUSTOM[cat].options[customSel(cat)];
    t.atk+=o.atk||0;t.def+=o.def||0;t.maxHp+=o.maxHp||0;
    t.maxMp+=o.maxMp||0;t.sail+=o.sail||0;
  });
  return t;
}
function customSummary(){
  return Object.keys(CUSTOM).map(function(cat){
    return CUSTOM[cat].options[customSel(cat)].name;
  }).join(" · ");
}
var _stats5=stats;
stats=function(){
  var s=_stats5(),t=customTotals();
  s.atk+=t.atk;s.def=Math.max(0,s.def+t.def);
  s.maxHp=Math.max(10,s.maxHp+t.maxHp);s.maxMp=Math.max(4,s.maxMp+t.maxMp);
  return s;
};
var _updateSailingCustom=updateSailing;
updateSailing=function(dt){
  _updateSailingCustom(dt);
  var f=customTotals().sail;
  if(!f||Math.abs(ship.speed)<.4||P.mode!=="sail")return;
  var nx=ship.x+Math.cos(ship.heading)*ship.speed*f*dt;
  var ny=ship.y+Math.sin(ship.heading)*ship.speed*f*dt;
  if(!shipCollides(nx,ship.y))ship.x=nx;
  if(!shipCollides(ship.x,ny))ship.y=ny;
  ship.x=clamp(ship.x,3.5,218.5);ship.y=clamp(ship.y,(ship.x>106.5||ship.y<55.5)?14.5:55.5,120.5); /* margin water, east-northeast */
  P.x=ship.x;P.y=ship.y;
};
function fitCustom(cat,idx){
  var o=CUSTOM[cat]&&CUSTOM[cat].options[idx];
  if(!o)return false;
  if(!shipAtHarbor()){
    SFX.deny();
    toast("Tomas needs the ship herself",
      "The Gullwing is "+shipLocation().toLowerCase()+". Fitting happens at Vane Steamworks, with her moored in Gulvane Harbor.",5600);
    return false;
  }
  if(customSel(cat)===idx){toast(o.name+" is already fitted");return true}
  if(!customOwned(cat,idx)){
    if(P.gold<o.price){
      SFX.deny();
      toast("Not enough gold for "+o.name,"◆"+o.price+" at the fitting bench, captain. The sea provides, eventually.");
      return false;
    }
    P.gold-=o.price;setFlag("own_"+cat+"_"+idx);setFlag("customAny");
  }
  setNum("#custom_"+cat,idx);
  SFX.buy();
  spawnBurst(ship.x,ship.y-1,o.color,36,2.8,1,.1,-1.6);
  toast("FITTED: "+o.name.toUpperCase(),
    o.desc+" Take her out and feel it, captain.",6000);
  updateHUD();
  return true;
}
staticInteract.push({map:"world",x:75.5,y:44.5,r:2.4,
  label:"Customize the Gullwing at the fitting bench",verb:"FIT",
  fn:function(){
    if(!shipAtHarbor()){
      showDialogue("Vane Steamworks — fitting bench",[
        "Hull, sail, and lantern options hang on the bench in Tomas's careful order, each with a price and an opinion.",
        "But the Gullwing is "+shipLocation().toLowerCase()+". Bring her home to Gulvane Harbor and Tomas will fit whatever the crew can afford — and you'll see it on her, and feel it at sea."]);
      return;
    }
    openMenu("crew");
    toast("THE FITTING BENCH","Hull, sail, and lantern options are in CREW & SHIP, below the refit. Tomas is pretending not to hover.",5600);
  }});
/* visible on the ship herself */
var _drawShip5=drawShip;
drawShip=function(t){
  _drawShip5(t);
  var hull=customSel("hull"),sail=customSel("sail"),lantern=customSel("lantern");
  if(!hull&&!sail&&!lantern)return;
  var x=ship.x*TILE,y=ship.y*TILE+Math.sin(t*1.4)*2.2;
  ctx.save();ctx.translate(x,y);ctx.rotate(ship.heading+Math.PI/2);
  if(hull===1){                                  /* ironwood bands + rivets */
    ctx.fillStyle="#4a3a2e";
    [-30,-12,6,24,40].forEach(function(yy){R(-24,yy,48,6,"#4a3a2e")});
    ctx.fillStyle="#c8a86a";
    [-27,-9,9,27].forEach(function(yy){
      [-18,0,18].forEach(function(xx){circ(xx,yy,2,"#c8a86a")});
    });
  }else if(hull===2){                            /* swift keel fin + teal stripe */
    ctx.fillStyle="#2a9d8f";ctx.beginPath();
    ctx.moveTo(0,-66);ctx.lineTo(7,-44);ctx.lineTo(-7,-44);ctx.closePath();ctx.fill();
    R(-26,-6,52,9,"#2a9d8f");
    circ(0,-58,4.4,"#ffe9a8");
  }
  if(sail===1||sail===2){                        /* the sail panel, re-cut */
    var col=sail===1?"#5a7aa8":"#c83a4a";
    ctx.fillStyle=col;ctx.beginPath();
    ctx.moveTo(3,-42);ctx.quadraticCurveTo(24,-26,20,-8);ctx.lineTo(3,-10);
    ctx.closePath();ctx.fill();
    ctx.fillStyle=sail===1?"rgba(255,255,255,.85)":"#f2cd72";
    ctx.beginPath();
    ctx.moveTo(3,-30);ctx.quadraticCurveTo(17,-24,19,-15);ctx.lineTo(3,-16);
    ctx.closePath();ctx.fill();
    if(sail===2){circ(11,-26,4,"#fff3d0");circ(11,-26,2,"#c83a4a")}
  }
  if(lantern===1||lantern===2){                  /* colored lantern light */
    var lc=lantern===1?"138,245,200":"242,138,74";
    [[0,-54],[-17,-38],[17,-38]].forEach(function(p){
      var g=ctx.createRadialGradient(p[0],p[1],1,p[0],p[1],34);
      g.addColorStop(0,"rgba("+lc+",.8)");
      g.addColorStop(1,"rgba("+lc+",0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(p[0],p[1],34,0,6.283);ctx.fill();
      circ(p[0],p[1],4.2,lantern===1?"#c8ffe8":"#ffd8a8");
    });
  }
  ctx.restore();
};
window.LEVIATHAN.custom=CUSTOM;
window.LEVIATHAN.customSel=customSel;
window.LEVIATHAN.customTotals=customTotals;
window.LEVIATHAN.fitCustom=fitCustom;

/* ---------- the Harbor Fishing Tournament ----------
   Enter at Pell's pier board or Bryn's Galehaven board: ◆50, your next
   five catches score by rarity, wherever you choose to fish them. */
var TOURN_POINTS={shell:5,silverfin:10,bellperch:15,rimeel:20,emberkoi:20,
  stormfin:25,gloomfish:30,crownfin:35,glassfin:40,dawnfin:45,gullfish:50};
function tournActive(){return num("#tournActive")>0}
function startTournament(where){
  if(tournActive()){
    showDialogue("Harbor Fishing Tournament",[
      "You're already entered, captain: "+num("#tournCatches")+" of 5 catches landed, "+num("#tournScore")+" points on the board.",
      "Rarity scores — shell 5, silverfin 10, bellperch 15, rimeel and emberkoi 20, stormfin 25, gloomfish 30, golden gullfish 50. Choose your waters wisely. The gulls keep score."]);
    return;
  }
  if(!P.inv.rod){
    showDialogue("Harbor Fishing Tournament",[
      "The board is chalked in Old Pell's hand: five catches, points for rarity, prizes for nerve. Entry ◆50.",
      "You have no rod, captain. Pell on this pier keeps a spare for captains; Ondine, Nils Ash, and Bryn Hallow sell them."]);
    return;
  }
  if(P.gold<50){
    showDialogue("Harbor Fishing Tournament",[
      "Entry is ◆50, captain, and your purse says otherwise. Sell a shell, win a race, rob a dungeon politely — the board will wait. The gulls, less so."]);
    return;
  }
  P.gold-=50;setNum("#tournActive",1);setNum("#tournCatches",0);setNum("#tournScore",0);
  setFlag("tournEntered");SFX.coin();updateHUD();updateObjective();
  scene([
    {who:"Harbor Fishing Tournament",text:"Entry paid, name chalked under Pell's and Bryn's and three generations of harbor champions. Your next five catches score by rarity, wherever you fish them — harbor, spring, storm dock, dark water."},
    {who:"Wren Halloway",text:"Five catches, captain. Rare water, rare fish, rare bragging. I'll keep the gulls honest. Mostly. Strike quick, whatever the hour."}],
    function(){toast("TOURNAMENT ENTERED","Next 5 catches score by rarity. Fish from any pier or dock.",5600)});
}
function finishTournament(){
  var score=num("#tournScore");
  setNum("#tournActive",0);
  if(score>num("#tournBest"))setNum("#tournBest",score);
  var prize,verdict;
  if(score>=110){
    prize=300;setNum("#tournWins",num("#tournWins")+1);
    P.inv.elixir+=1;aff5("Old Pell",2);aff5("Bryn Hallow",2);
    verdict="CHAMPION. The gulls applaud, Pell chalks your name in the big letters, and Bryn demands a rematch before the chalk dries. ◆300 and a Tide Elixir, captain — the harbor knows its own.";
  }else if(score>=80){
    prize=160;P.inv.tonic+=1;aff5("Old Pell",1);aff5("Bryn Hallow",1);
    verdict="A podium catch, captain. ◆160 and a tonic, and your name goes on the board in letters only slightly smaller than Pell's. The gulls are furious. It is wonderful.";
  }else if(score>=50){
    prize=80;aff5("Old Pell",1);
    verdict="Respectable water, respectable fish. ◆80 back on your ◆50, and Pell nods the nod he saves for captains who strike quick.";
  }else{
    prize=0;P.inv.bread+=1;
    verdict="The fish keep their counsel and the gulls keep the bragging. No prize but a Harbor Loaf for the crew and a lesson in choosing waters. Enter again, captain — rarity is out there.";
  }
  if(prize)gainGold(prize,P.x,P.y);
  gainXp(16,P.x,P.y);SFX.level();updateHUD();updateObjective();
  scene([
    {who:"Harbor Fishing Tournament",text:"Five catches landed, "+score+" points on the board. Best: "+num("#tournBest")+". Titles: "+num("#tournWins")+"."},
    {who:"Old Pell",text:verdict}]);
}
window.LEVIATHAN.onCatch=function(caught,zone){
  if(!tournActive())return;
  var pts=TOURN_POINTS[caught]||10;
  setNum("#tournCatches",num("#tournCatches")+1);
  setNum("#tournScore",num("#tournScore")+pts);
  var c=num("#tournCatches"),s=num("#tournScore");
  setTimeout(function(){
    if(c>=5)finishTournament();
    else toast("Tournament: +"+pts+" points",
      (ITEMS[caught]?ITEMS[caught].name:caught)+" · catch "+c+" / 5 · "+s+" points. Choose your next water wisely.",4800);
    updateObjective();
  },650);
};
staticInteract.push(
  {map:"world",x:66.5,y:60.5,r:2.4,label:"Enter the Harbor Fishing Tournament (◆50)",verb:"ENTER",
   fn:function(){startTournament("pier")}},
  {map:"world",x:114.5,y:113.5,r:2.4,label:"Enter the Harbor Fishing Tournament (◆50)",verb:"ENTER",
   fn:function(){startTournament("galehaven")}}
);
window.LEVIATHAN.startTournament=startTournament;
window.LEVIATHAN.tournActive=tournActive;

/* ---------- recipe mastery ----------
   Cook a dish 3 / 6 / 10 times to make it Familiar / Mastered /
   Signature: stronger buffs when eaten, and extra portions from the
   pan. Stars ride the dish's name, so the cook-fire menu shows them. */
var MEAL_BASE={
  grilledFin:"Grilled Silverfin",perchChowder:"Bellperch Chowder",
  eelSoup:"Rimeel Soup",koiSkewer:"Emberkoi Skewer",
  gloomSupper:"Gloomfish Supper",captainsFeast:"Captain's Feast",
  stormPie:"Stormfin Pie"};
function cookCount(meal){return num("#cook_"+meal)}
function masteryTier(meal){
  var c=cookCount(meal);
  return c>=10?3:c>=6?2:c>=3?1:0;
}
function masteryName(tier){
  return ["","Familiar","Mastered","Signature"][tier]||"";
}
function updateMealNames(){
  Object.keys(MEAL_BASE).forEach(function(meal){
    if(!ITEMS[meal])return;
    var tier=masteryTier(meal),stars="";
    for(var i=0;i<tier;i++)stars+="★";
    ITEMS[meal].name=MEAL_BASE[meal]+(stars?" "+stars:"");
  });
}
window.LEVIATHAN.onCook=function(meal){
  if(!MEAL_BASE[meal])return;
  var before=masteryTier(meal);
  setNum("#cook_"+meal,cookCount(meal)+1);
  var tier=masteryTier(meal);
  updateMealNames();
  if(tier>before){
    gainXp(14,P.x,P.y);SFX.level();aff5("Juna Emberly",1);
    toast("RECIPE "+masteryName(tier).toUpperCase()+": "+MEAL_BASE[meal].toUpperCase(),
      tier===1?"Three times cooked. Eating it now carries +1 more buff, a minute longer.":
      tier===2?"Six times cooked. +2 buff, two minutes longer, and the pan sometimes gives an extra portion.":
      "Ten times cooked. +3 buff, three minutes longer, and the pan always gives an extra portion. Juna is taking notes.",
      6400);
  }
  var extra=tier>=3||(tier>=2&&Math.random()<.25);
  if(extra){
    P.inv[meal]=(P.inv[meal]||0)+1;
    setTimeout(function(){
      toast("An extra portion","Mastery in the pan: +1 "+MEAL_BASE[meal]+" for the crew.",4200);
    },500);
  }
};
Object.keys(MEAL_BASE).forEach(function(meal){
  if(!ITEMS[meal]||!ITEMS[meal].use)return;
  var origUse=ITEMS[meal].use;
  ITEMS[meal].use=function(){
    var ok=origUse();
    if(!ok)return ok;
    var tier=masteryTier(meal);
    if(tier>0&&num("#buffT")>0){
      if(num("#buffAtk")>0)setNum("#buffAtk",num("#buffAtk")+tier);
      if(num("#buffDef")>0)setNum("#buffDef",num("#buffDef")+tier);
      setNum("#buffT",num("#buffT")+tier*60);
      setTimeout(function(){
        toast(masteryName(tier)+" "+MEAL_BASE[meal],
          "Mastery rides the meal: +"+tier+" buff, "+tier+" minute"+(tier>1?"s":"")+" longer.",4200);
      },450);
      updateHUD();
    }
    return ok;
  };
});
if(window.LEVIATHAN.recipes&&!window.LEVIATHAN.recipes.some(function(r){return r.meal==="stormPie"}))
  window.LEVIATHAN.recipes.push({meal:"stormPie",needs:{stormfin:1,stormplum:1}});
staticInteract.push({map:"world",x:123.5,y:116.5,r:2.3,label:"Cook at the fire",verb:"COOK",
  fn:function(){
    if(window.LEVIATHAN.openCooking)window.LEVIATHAN.openCooking("The Galehaven plaza fire");
  }});
updateMealNames();
window.LEVIATHAN.masteryTier=masteryTier;
window.LEVIATHAN.cookCount=cookCount;
window.LEVIATHAN.updateMealNames=updateMealNames;

/* ---------- crew shore leave ----------
   In every town, a place where a crew member is simply themselves.
   Choice-driven, regard-earning, once each — the voyage between
   dungeons is the point, too. */
function crewJoined(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined;
}
var SHORE_LEAVE=[
  {id:"wren_market",x:36.5,y:24.5,crew:"Wren Halloway",label:"Shore leave with Wren at Fenna's stall",
   lines:function(){return[
     {who:"Fenna's stall, Gulvane",text:"Wren is haggling over apples with the seriousness of a treaty negotiation. Fenna is losing on purpose and enjoying it enormously."},
     {who:"Wren Halloway",text:"Captain. Shore leave rules: no charts, no humming, no crabs with opinions. Just apples and a town that raised us. Pick, then.",choice:[
       {label:"Buy the whole crate. Crew rule: fed is fed. (◆30)",
        effect:function(){
          if(P.gold<30)return["Your purse disagrees. Fenna, merciless and kind, presses two apples on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Harbor Loaves, somehow)"];
          P.gold-=30;P.inv.bread+=3;aff5("Wren Halloway",2);aff5("Fenna Moss",1);updateHUD();
          return["Fenna wraps the crate like a christening. Wren eats an apple walking, the way she has since she was nine. “Best shore leave ever, captain. Don't tell the deep.” (+3 Harbor Loaves)"]}},
       {label:"“Race you to the fountain. Loser carries the apples.”",
        effect:function(){aff5("Wren Halloway",2);gainXp(8,P.x,P.y);
          return["She wins. She always wins; the fountain has witnessed this since childhood and keeps the secret. You carry the apples. The town applauds nobody in particular."]}},
       {label:"Sit on the stall steps and watch the plaza a while.",
        effect:function(){aff5("Wren Halloway",1);healPlayer(10);
          return["Gulls, lamplighters, Hessa's broth-smell on the wind. Wren leans on your shoulder like a chart weight. “We did alright, captain. The town's still standing. So are we.”"]}}]}]}},
  {id:"maren_shrine",x:17.5,y:27.5,crew:"Maren Quill",label:"Shore leave with Maren at the shrine stones",
   lines:function(){return[
     {who:"Shrine stones, Gulvane",text:"Maren is copying the shrine carvings into her chart margins, lantern unlit in daylight, keeper's habit. She does not look up. She knows your step."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart shrines I can walk to. Progress, captain. What does the deep sound like to you, here, in tune?",choice:[
       {label:"“Like a held breath, finally let go.”",
        effect:function(){aff5("Maren Quill",2);gainXp(8,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, listening politely. That's the whole arrangement.”"]}},
       {label:"“Like G. Everything sounds like G now.”",
        effect:function(){aff5("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the shrine stone, together.",
        effect:function(){aff5("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The fountain ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_inn",x:29.5,y:21.5,crew:"Tova Renn",label:"Shore leave with Tova at the Drowned Bell yard",
   lines:function(){return[
     {who:"Drowned Bell yard, Gulvane",text:"Tova is teaching Hessa's yard cat to ignore her, with complete success. She has a mug of something steaming and the posture of a woman defrosting on purpose."},
     {who:"Tova Renn",text:"Warm town, warm inn, warm cat ignoring me. Frostmere would call this a heatwave and a scandal. Honestly, captain — could you live ashore again?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff5("Tova Renn",2);aff5("Mother Hessa",1);
          return["“Full crew or nothing.” She raises the mug. “Hessa says the beds are made whenever. I told her the Gullwing's berths count as beds. She pretended to be scandalized.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff5("Tova Renn",2);
          return["“Maren's margins say never.” She grins into the steam. “Good. I didn't light three braziers to retire to a yard cat.”"]}},
       {label:"Share the yard fire and say nothing at all.",
        effect:function(){aff5("Tova Renn",1);healPlayer(12);
          return["Fire pops. Cat ignores. Hessa refills mugs without asking, which is her whole theology. Some shore leave is just being warm, together."]}}]}]}},
  {id:"maren_foundry",x:82.5,y:90.5,crew:"Maren Quill",label:"Shore leave with Maren at the bell foundry",
   lines:function(){return[
     {who:"Bell foundry, Vharune",text:"Maren stands in the foundry doorway with her lantern lit against the forge-glow, listening to a cooling bell the way other people read letters."},
     {who:"Maren Quill",text:"It rings under water, captain. Anselm casts them to. Eleven years of dark water and I never once thought to answer it with music. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff5("Maren Quill",2);gainXp(8,P.x,P.y);
          return["“The arrangement.” She nods at the bell. It tolls once, very faintly, under the cliff. “Heard. Noted. Charted.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff5("Maren Quill",2);
          return["“Ambitious.” Her smile is all keeper. “Then we sail, captain. Cold, warm, storm — every margin, filled in our hand.”"]}},
       {label:"Ring the foundry's smallest bell, once, together.",
        effect:function(){aff5("Maren Quill",1);tone(587,1.6,"sine",.14);tone(587*2.76,1.1,"sine",.04,null,.02);
          return["One clear note over Vharune, and somewhere below the cliff, something tolls back — companionably, now. Anselm pretends he didn't hear. Pip definitely did."]}}]}]}},
  {id:"wren_stores",x:95.5,y:92.5,crew:"Wren Halloway",label:"Shore leave with Wren at Sefra's stores",
   lines:function(){return[
     {who:"Sefra's stores, Vharune",text:"Wren and Sefra are conducting an auction of gossip at a volume that suggests the whole village is bidding. Ilya's name comes up. Twice. Fondly."},
     {who:"Wren Halloway",text:"Captain, Sefra says Vharune remembers its own and the Gullwing counts now. Shore leave verdict: we're locals in two ports. What do we do with that kind of power?",choice:[
       {label:"“Buy rope, oil, and salt pork. Like locals.” (◆25)",
        effect:function(){
          if(P.gold<25)return["Sefra waves the purse away and loads you with provisions anyway. “Locals run a tab, captain.” Wren is insufferable about this for an hour. (+2 Potions)"];
          P.gold-=25;P.inv.potion+=2;aff5("Wren Halloway",2);aff5("Sefra Marrow",1);updateHUD();
          return["Sefra counts your gold before you've spent it, then counts it again slower, which is Vharune for affection. “Locals,” she declares. (+2 Potions)"]}},
       {label:"“Tell Sefra how Ilya's doing. Properly.”",
        effect:function(){aff5("Wren Halloway",1);aff5("Sefra Marrow",2);
          return["An hour of news crosses the counter both ways — Gulvane for Vharune, nephew for aunt, tide for tide. Sefra presses a starfruit on Wren. “For the crew,” she insists."]}},
       {label:"Sit on the stores steps and watch the bells' village.",
        effect:function(){aff5("Wren Halloway",1);healPlayer(10);
          return["Foundry smoke, gull noise, a bell tolling somewhere under the water. Wren bumps your shoulder. “Two ports, captain. We're getting respectable. Don't tell Odessa.”"]}}]}]}},
  {id:"tova_rimewatch",x:119.5,y:100.5,crew:"Tova Renn",label:"Shore leave with Tova at Rimewatch",
   lines:function(){return[
     {who:"Rimewatch, Frostmere Reach",text:"Tova walks the dock road like she owns the weather on it, which, locally, she does. Hallvard counts her fingers from the doorway. All ten. He nods, satisfied."},
     {who:"Tova Renn",text:"Home shore, captain. Skiff floating, braziers lit, aurora rehearsing. You ever miss a place while you're standing in it? Because the Gullwing does that to a person.",choice:[
       {label:"“That's not missing. That's crew.”",
        effect:function(){aff5("Tova Renn",2);gainXp(8,P.x,P.y);
          return["“Crew.” She says it like a toast, to the dock, the lake, the sky. “Frostmere sails with us, captain. I checked. It fits in the fourth berth.”"]}},
       {label:"“Show me your shore properly, rime-runner.”",
        effect:function(){aff5("Tova Renn",2);P.inv.rimeberry+=2;updateHUD();
          return["Frozen lake, smithy smoke, the exact stone where she decided to leave. She picks rimeberries frozen and eats them thawing. “Sweet, then cold, then sweet again. Like the sea.” (+2 Rimeberries)"]}},
       {label:"Light a fourth fire, just because you can.",
        effect:function(){aff5("Tova Renn",1);healPlayer(12);
          return["Dock, north, south — and one small fire for nobody's channel at all. Hallvard pretends it's regulation. The aurora approves in green."]}}]}]}},
  {id:"wren_kilnwatch",x:128.5,y:74.5,crew:"Wren Halloway",label:"Shore leave with Wren at Juna's kitchen",
   lines:function(){return[
     {who:"Juna's kitchen garden, Kilnwatch",text:"Wren has been adopted by the pepper garden and possibly by Juna. There is a spoon involved. There is always a spoon involved."},
     {who:"Wren Halloway",text:"Captain. Juna says a crew that eats together sails together and I am legally a pepper now. Shore leave rules still apply: no dungeons until after lunch. What's the verdict?",choice:[
       {label:"“Lunch. Then the mountain can argue.”",
        effect:function(){aff5("Wren Halloway",2);aff5("Juna Emberly",1);healPlayer(16);
          return["Emberkoi, emberpepper, fire doing the introductions. The mountain breathes in, slowly, and waits its turn. Logistics, captain. Pure logistics."]}},
       {label:"Help in the garden. Peppers, herbs, strong opinions.",
        effect:function(){aff5("Wren Halloway",1);P.inv.emberpepper+=3;updateHUD();
          return["Juna supervises like a general with a spoon. Wren waters the wrong row with total confidence. You leave with peppers and a reputation. (+3 Emberpeppers)"]}},
       {label:"“Teach me the skewer properly this time.”",
        effect:function(){aff5("Wren Halloway",2);gainXp(8,P.x,P.y);
          return["“Fish, pepper, fire, patience.” Wren counts it off like a chart. “Eat before the dungeon. Always before. It's not a saying, captain. It's logistics.”"]}}]}]}},
  {id:"tova_spring",x:122.5,y:75.5,crew:"Tova Renn",label:"Shore leave with Tova at the hot spring",
   lines:function(){return[
     {who:"Hot spring, Cindermere Coast",text:"Tova sits at the spring's edge with her boots off and her lantern lit, steam braiding up around a rime-runner defrosting at geological speed."},
     {who:"Tova Renn",text:"Cold shore taught me patience, captain. Warm shore is teaching me... this. Emberkoi in the spring, mountain breathing, crew fed. What does the storm shore teach, do you think?",choice:[
       {label:"“Weather. And how to point true in it.”",
        effect:function(){aff5("Tova Renn",2);gainXp(8,P.x,P.y);
          return["“Dawn east, aurora north, deep south, hearth west.” She counts it off on warm fingers. “Alright, captain. Let's go and be taught.”"]}},
       {label:"“That every shore sends us back out better.”",
        effect:function(){aff5("Tova Renn",2);
          return["“Shore-keepers' conspiracy.” She grins through the steam. “Hallvard, Mira, Sella, Juna... and whoever's waiting in the weather. We collect them, captain.”"]}},
       {label:"Soak your feet and watch the ash drift.",
        effect:function(){aff5("Tova Renn",1);healPlayer(14);
          return["Ash on the pines, steam on the water, a mountain breathing in so slowly you feel it in your ribs. Some shore leave is just being warm, together."]}}]}]}},
  {id:"crew_galehaven",x:123.5,y:114.5,crew:"the full crew",label:"Shore leave with the full crew at Galehaven",
   lines:function(){return[
     {who:"Galehaven plaza, Tempest Reach",text:"Four mugs from Petter, kite strings humming overhead, Sanna's sail loft smelling of rain, and the portal ring holding its piece of sky east of town. The full crew, ashore, in the weather."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: sky margin and all. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff5("Wren Halloway",2);aff5("Maren Quill",1);aff5("Tova Renn",1);gainXp(12,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts, to the wind. Somewhere past the breakwater the deep hums in G, and the weather hums back in harmony."]}},
       {label:"“Four berths, four shores' worth of nerve.”",
        effect:function(){aff5("Tova Renn",2);aff5("Wren Halloway",1);
          return["“Cold, warm, storm, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. Especially weather.”"]}},
       {label:"Raise a mug to the blank part of the chart.",
        effect:function(){aff5("Maren Quill",2);aff5("Wren Halloway",1);
          return["“To the blank,” Maren says, solemn as a treaty. “Smaller every voyage.” The kites dip. The gulls applaud. Lio definitely taught them that."]}}]}]}}
];
SHORE_LEAVE.forEach(function(sl){
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined(sl.crew)){
        showDialogue("Shore leave",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once the fourth berth is filled. Wren, Maren, and Tova, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(flag("leave_"+sl.id)){
        showDialogue("Shore leave",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
window.LEVIATHAN.shoreLeave=SHORE_LEAVE;

/* ---------- Captain Odessa Rusk, summonable ally ----------
   Allies sail each other's weather: in a boss fight, press H (or the
   KNIFE button) and the Polite Knife's captain comes over the rail —
   a cutlass volley, a held position at your shoulder, twenty seconds
   of impeccable manners and violence. Once per boss, then she needs
   her own weather back for a while. */
var BOSS_KINDS={warden:"The Drowned Bell Warden",kilnwarden:"The Ember Warden",
  tempestwarden:"The Tempest Warden"};
function bossAwake(e){
  if(e.kind==="warden")return !!P.q.bossAwake;
  if(e.kind==="kilnwarden")return flag("ventsDone");
  if(e.kind==="tempestwarden")return flag("vanesDone");
  return false;
}
function bossNear(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(!BOSS_KINDS[e.kind]||e.map!==P.map||e.hp<=0||!bossAwake(e))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var ally=null,allyCooldownUntil=0,allySummonedFor={};
function odessaAllyReady(){
  return flag("rivalAlly");
}
function summonOdessa(){
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(!odessaAllyReady()){
    toast("Odessa Rusk is not your ally — yet",
      "Meet her at Kilnwatch dock and settle it: allies, captain. Then she sails your weather, even into boss fights.",5600);
    SFX.deny();return false;
  }
  var boss=bossNear();
  if(!boss){
    toast("The Knife keeps her distance",
      "Odessa answers in boss fights — a Warden awake and close. Press H when the dark stands up.",5200);
    return false;
  }
  if(ally){
    toast("Odessa is already here","“Manners, Gullwing. I'm working.”");
    return false;
  }
  var key=boss.kind+"@"+P.map;
  if(allySummonedFor[key]||performance.now()<allyCooldownUntil){
    toast("The Knife needs her weather back",
      "Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  allySummonedFor[key]=true;
  allyCooldownUntil=performance.now()+90000;
  var odessa=npcNamed5("Odessa Rusk");
  ally={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally.x,ally.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,34+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  if(!flag("odessaSummoned")){
    setFlag("odessaSummoned");aff5("Odessa Rusk",2);gainXp(20,P.x,P.y);
  }
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Warden. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
function tickAlly(dt){
  if(!ally)return;
  ally.t-=dt;ally.shotCd-=dt;ally.walkPh+=dt*4;
  if(ally.t<=0||P.mode!=="foot"){
    spawnBurst(ally.x,ally.y-.8,"#c83a4a",30,2.6,.9,.09,-1.4);
    toast("The Knife dwindles astern","Odessa salutes with a cutlass. “Next Warden, Gullwing.”");
    ally=null;updateHUD();
    return;
  }
  var tx=P.x+1.7,ty=P.y+.7;
  var dx=tx-ally.x,dy=ty-ally.y,d=Math.sqrt(dx*dx+dy*dy);
  ally.moving=false;
  if(d>13){ally.x=tx;ally.y=ty;d=0}
  if(d>.6){
    var sp=clamp(d*2.6,2.4,8.2);
    moveEntity(ally,dx/d*sp*dt,dy/d*sp*dt,.3,P.map);
    ally.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    ally.moving=true;ally.walkPh+=dt*sp*2.3;
  }
  var target=null,bd=11.5;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dd=dist(ally.x,ally.y,e.x,e.y);
    if(dd<bd){bd=dd;target=e}
  });
  if(target){
    ally.dir=Math.abs(target.x-ally.x)>Math.abs(target.y-ally.y)?
      (target.x>ally.x?"right":"left"):(target.y>ally.y?"down":"up");
    if(ally.shotCd<=0){
      ally.shotCd=1.7;
      spawnProjectile(ally.x,ally.y-.8,target.x,target.y-.4,"pebble",
        Math.round(rand(13,19))+P.lv,1.2,true);
      noiseSfx(.1,.05,1500);tone(880,.18,"triangle",.045,660);
    }
  }
}
var style5=document.createElement("style");
style5.textContent=
"#allyBtn{position:absolute;right:18px;bottom:calc(306px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));width:64px;height:64px;border-radius:50%;border:2px solid rgba(255,243,208,.85);background:radial-gradient(circle at 35% 30%,#8a3a4e,#4a1f2e);color:#fff3d0;font-weight:800;font-size:11px;letter-spacing:.05em;box-shadow:0 6px 16px rgba(10,40,70,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:0;pointer-events:auto}"+
"#allyBtn:active{transform:scale(.94)}"+
"#allyBtn .sub{font-size:9.5px;opacity:.92}"+
"#allyBtn.ready{border-color:#ffe08a;box-shadow:0 0 0 3px rgba(255,224,138,.55),0 6px 16px rgba(10,40,70,.45)}"+
"#allyBtn.dim{opacity:.55}"+
"@media (max-width:560px){#allyBtn{width:58px;height:58px;bottom:calc(294px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}}";
document.head.appendChild(style5);
var _ensureHUD5=ensureHUD;
ensureHUD=function(){
  _ensureHUD5();
  if(!$("allyBtn")&&$("hud")){
    var b=document.createElement("button");
    b.id="allyBtn";b.type="button";
    b.setAttribute("aria-label","Summon Captain Odessa Rusk in a boss fight");
    b.innerHTML="<span>KNIFE</span><span class=\"sub\" id=\"allySub\">H · ally</span>";
    $("hud").appendChild(b);
    b.addEventListener("pointerdown",function(e){
      e.preventDefault();audio();summonOdessa();
    });
  }
  var kh=$("keysHint");
  if(kh&&kh.textContent.indexOf("Odessa")<0)kh.textContent+=" · H Odessa (boss fights)";
  updateHUD();
};
var _updateHUD5=updateHUD;
updateHUD=function(){
  _updateHUD5();
  var btn=$("allyBtn"),sub=$("allySub");
  if(btn){
    var boss=odessaAllyReady()?bossNear():null;
    var ready=!!boss&&!ally&&performance.now()>=allyCooldownUntil;
    btn.classList.toggle("ready",ready);
    btn.classList.toggle("dim",!ready);
    if(sub)sub.textContent=ally?"H · here!":ready?"H · CALL":
      odessaAllyReady()?"H · boss":"H · earn";
  }
  var bl=$("buffLabel");
  if(bl&&tournActive())
    bl.textContent=(bl.textContent?bl.textContent+" · ":"")+
      "Tournament "+num("#tournCatches")+"/5 · "+num("#tournScore")+" pts";
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat)return;
  if(e.key.toLowerCase()==="h"){audio();summonOdessa()}
});
window.LEVIATHAN.summonOdessa=summonOdessa;
window.LEVIATHAN.bossNear=bossNear;
window.LEVIATHAN.allyState=function(){return ally};
window.LEVIATHAN.tickAlly=tickAlly;
})();
