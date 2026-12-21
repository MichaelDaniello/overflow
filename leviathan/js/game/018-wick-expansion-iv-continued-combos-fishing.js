/* Leviathan game script 018 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion IV, continued — combos, fishing, cooking */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff4(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function darkness4(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
function crewNPC(name){return npcs.filter(function(n){return n.name===name})[0]}

/* ---------- meal buffs ride the stats ---------- */
var _stats4=stats;
stats=function(){
  var s=_stats4();
  if(num("#buffT")>0){s.atk+=num("#buffAtk");s.def+=num("#buffDef")}
  return s;
};

/* ---------- crew combo techniques ---------- */
var COMBOS=[
  {id:"crosswind",name:"Crosswind Volley",crew:"Wren Halloway",cost:50,color:"#8ad86a",
   desc:"Wren's sling and your sword in one breath: a volley over every foe close by.",
   unlocked:function(){return P.wrenJoined&&((P.q.aff["Wren Halloway"]||0)>=2||P.gotTideOrb)},
   hint:"Earn Wren's regard — or bring the Tide Orb home together."},
  {id:"lantern",name:"Lantern & Blade",crew:"Maren Quill",cost:50,color:"#a8e2f8",
   desc:"Maren's lantern-light, sharpened: a frost nova that slows the dark and mends you.",
   unlocked:function(){return P.marenJoined&&((P.q.aff["Maren Quill"]||0)>=2||P.visitedVharune)},
   hint:"Maren must join the crew, and regard or Vharune's bells will do the rest."},
  {id:"aurora",name:"Aurora Crossfire",crew:"Tova Renn",cost:50,color:"#8af5c8",
   desc:"Tova calls the sky-fire down in a chain, foe to foe, mending you as it goes.",
   unlocked:function(){return P.q.tovaJoined&&((P.q.aff["Tova Renn"]||0)>=2||P.q.vaultDone)},
   hint:"Tova must take the fourth berth; regard or the thawed Vault unlocks it."},
  {id:"chorus",name:"Fourfold Chorus",crew:"the full crew",cost:100,color:"#ffe08a",
   desc:"Four berths, four notes, one chord: everything close by hears the whole crew at once.",
   unlocked:function(){return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&(P.q.finale||P.q.vaultDone)},
   hint:"A full crew, and either the three notes answered or the Vault thawed."}
];
function comboCharge(){return clamp(P.q.aff["#charge"]||0,0,100)}
function addCharge(n){
  if(suppressCharge)return;
  P.q.aff["#charge"]=clamp(comboCharge()+n,0,100);
  updateHUD();
}
var suppressCharge=false;
function selectedCombo(){
  var idx=clamp(num("#comboSel"),0,COMBOS.length-1);
  if(COMBOS[idx].unlocked())return COMBOS[idx];
  for(var i=0;i<COMBOS.length;i++)if(COMBOS[i].unlocked())return COMBOS[i];
  return null;
}
function cycleCombo(){
  var unlocked=COMBOS.filter(function(c){return c.unlocked()});
  if(unlocked.length<2){
    toast(unlocked.length?"Combo: "+unlocked[0].name:"No combo technique yet",
      unlocked.length?"Press G in a fight when the charge is full enough.":
      "Crew regard and shared story unlock them — see MENU → CREW & SHIP.");
    return;
  }
  var cur=selectedCombo();
  var next=unlocked[(unlocked.indexOf(cur)+1)%unlocked.length];
  setNum("#comboSel",COMBOS.indexOf(next));
  toast("Combo ready: "+next.name,"Cost "+next.cost+" charge · press G in a fight · V cycles.");
  SFX.blip();updateHUD();
}
function foesNear(r){
  return enemies.filter(function(e){
    return e.map===P.map&&e.hp>0&&dist(P.x,P.y,e.x,e.y)<r});
}
function triggerCombo(){
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  var combo=selectedCombo();
  if(!combo){
    toast("No combo technique yet","Crew regard and shared story unlock them — MENU → CREW & SHIP lists the way.");
    SFX.deny();return false;
  }
  if(comboCharge()<combo.cost){
    toast(combo.name+" needs "+combo.cost+" charge","Charge "+Math.floor(comboCharge())+" / 100 — it builds as the crew fights. Land hits, take hits, together.",4200);
    SFX.deny();return false;
  }
  var range=combo.id==="chorus"?10:combo.id==="aurora"?11:combo.id==="lantern"?6.5:9;
  var foes=foesNear(range);
  if(combo.id==="aurora")foes=foes.sort(function(a,b){
    return dist(P.x,P.y,a.x,a.y)-dist(P.x,P.y,b.x,b.y)}).slice(0,5);
  if(!foes.length){
    toast(combo.name+" held","No foe in reach — the crew keeps the chord for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=comboCharge()-combo.cost;
  suppressCharge=true;
  var lv=P.lv;
  spawnBurst(P.x,P.y-.9,combo.color,46,3.6,1,.11,-1.4);
  [523,659,784,1046].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  var wren=crewNPC("Wren Halloway"),maren=crewNPC("Maren Quill"),tova=crewNPC("Tova Renn");
  if(combo.id==="crosswind"){
    foes.forEach(function(e){
      if(wren)spawnProjectile(wren.x,wren.y-.8,e.x,e.y-.4,"pebble",1,.6,true);
      var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
      damageEnemy(e,Math.round(rand(16,22))+lv*2,dx/d,dy/d,2.2,false);
    });
    toast("CROSSWIND VOLLEY","Wren, mid-volley: “Together, as always!”",4200);
  }else if(combo.id==="lantern"){
    foes.forEach(function(e){
      var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
      damageEnemy(e,Math.round(rand(22,30))+lv*2,dx/d,dy/d,1.6,false);
      e.slowT=3.5;dmgNumber(e.x,e.y-2.2,"slowed","xp");
    });
    healPlayer(10);
    toast("LANTERN & BLADE","Maren: “Light first. Then the argument.”",4200);
  }else if(combo.id==="aurora"){
    foes.forEach(function(e,i){
      if(tova)spawnProjectile(tova.x,tova.y-.8,e.x,e.y-.4,"aurora",1,1,true);
      var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
      damageEnemy(e,Math.round(rand(24,32))+lv*2,dx/d,dy/d,1.4,false);
      e.slowT=2.6;
      if(P.hp<stats().maxHp)healPlayer(4);
    });
    toast("AURORA CROSSFIRE","Tova: “Sky-fire, politely delivered.”",4200);
  }else{
    foes.forEach(function(e){
      var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
      damageEnemy(e,Math.round(rand(38,50))+lv*3,dx/d,dy/d,3.4,true);
      e.stunT=Math.max(e.stunT||0,1.6);
    });
    healPlayer(25);restoreMp(10);
    toast("FOURFOLD CHORUS","Four notes. One chord. The deep hears the whole crew.",5200);
  }
  SFX.hit();
  suppressCharge=false;
  updateHUD();
  return true;
}
var _damageEnemy4=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="kilnwarden"&&!flag("ventsDone")){
    if(!P.q.talk["#kilnWarned"]||performance.now()-P.q.talk["#kilnWarned"]>4000){
      P.q.talk["#kilnWarned"]=performance.now();
      toast("It does not stir","The Ember Warden sleeps until the four vents breathe true — ash, ember, flame, heart.",4200);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy4(e,dmg,kx,ky,knock,crit);
  if(!suppressCharge&&e.hp<before)addCharge(4);
  if(e.kind==="kilnwarden"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE WARDEN BREATHES IN":"THE WARDEN CRACKS",
          frac>0.5?"Ashwings answer the breathing!":"One more breath, captain — finish the song!",4600);
        tone(82,1.2,"sine",.18,55);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#f28a4a",48,3.6,1,.11,-1.4);
        if(frac>0.5){
          addEmber4("ashwing","kiln",12,14,1.15);
          addEmber4("ashwing","kiln",27,14,1.15);
        }
      }
    });
  }
};
function addEmber4(kind,map,x,y,scale){
  var e=addEnemy(kind==="ashwing"?"wraith":"tideclamp",map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="ashwing"?74:88)*(scale||1));
  return e;
}
var EMBER_KIND4={
  cinderclamp:{xp:40,gold:[24,44],name:"Cinderclamp"},
  ashwing:{xp:44,gold:[26,46],name:"Ashwing"},
  magmabrute:{xp:64,gold:[40,68],name:"Magmaback Brute"},
  kilnwarden:{xp:220,gold:[260,320],name:"The Ember Warden"}
};
var _killEnemy4=killEnemy;
killEnemy=function(e){
  if(e.kind&&EMBER_KIND4[e.kind]){
    var k=EMBER_KIND4[e.kind];
    e.dead=e.kind==="kilnwarden"?1e9:28;SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#f2a85a":"#e0654f",44,3.6,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();addCharge(10);
    if(Math.random()<.45)addPickup(Math.random()<.5?"emberpepper":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+"+k.xp+" XP · the mountain takes its own back");
    if(e.kind==="kilnwarden"){
      setFlag("kilnBoss");
      setTimeout(function(){scene([
        {who:"The Ember Warden",text:"...THE BREATH... IS... FINISHED... BREATHE... WELL... CAPTAIN..."},
        {who:"The Emberdeep",text:"The great coal of its body cracks along a seam of light, and the heat lets go of the hall all at once — like a held breath, finally let go."},
        {who:"Tova Renn",text:"Cold shore, warm shore, full crew. Captain, the reliquary — and then Juna's kitchen. We eat before the next dungeon. Always before."}],
        function(){updateObjective();toast("THE WARDEN IS SILENT","Take the Cinder Orb and the Emberglass Blade — the fire gives them back.",6500)})},600);
    }
    return;
  }
  _killEnemy4(e);
  addCharge(8);
};
var _hurtPlayer4=hurtPlayer;
hurtPlayer=function(dmg,sx,sy){
  var before=P.hp;
  _hurtPlayer4(dmg,sx,sy);
  if(P.hp<before)addCharge(6);
};
var _castSpell4=castSpell;
castSpell=function(){
  if(currentSpell()!=="cinder"){_castSpell4();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS.cinder;
  if(P.mp<o.mp){toast("Not enough MP for Cinderfall","Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=.9;P.castAnimT=.45;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,36,2.6,.9,.1,-2);
  tone(196,.7,"sine",.13,98);noiseSfx(.5,.1,900);
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<5.6){
      damageEnemy(e,Math.round(rand(20,28))+P.lv,dx/(d||1),dy/(d||1),1.8,false);
      e.burnT=3;dmgNumber(e.x,e.y-2.2,"burning","hurt");
      spawnBurst(e.x,e.y-1.6,"#f28a4a",16,1.6,.8,.09,-2.2);
      hit=true;
    }
  });
  if(hit)SFX.hit();
  else toast("Cinderfall rains on empty stone","No foe close enough for the mountain's opinion.");
};
var _updateEnemies4=updateEnemies;
updateEnemies=function(dt){
  _updateEnemies4(dt);
  enemies.forEach(function(e){
    if(e.hp<=0||e.map!==P.map||!e.burnT||e.burnT<=0)return;
    e.burnT-=dt;e.burnAcc=(e.burnAcc||0)+dt;
    if(Math.random()<dt*6)spawnBurst(e.x,e.y-.8,"#f28a4a",1,.5,.5,.08,-1.6);
    if(e.burnAcc>=1){
      e.burnAcc-=1;e.hp-=4;e.flash=.16;
      dmgNumber(e.x,e.y-1.9,"4","hurt");
      if(e.hp<=0)killEnemy(e);
    }
  });
};
var _openChest4=openChest;
openChest=function(c){
  if(c.loot.orb==="cinder"&&!flag("ventsDone")){
    SFX.deny();
    showDialogue("The Cinder reliquary",["No lock, no keyhole — four vent-shaped hollows in the lid, ashy, warm, flaming, and gold. Ash, ember, flame, heart. The vents are waiting."]);
    return;
  }
  if(c.loot.gear==="emberglass"&&!flag("ventsDone")){
    SFX.deny();
    showDialogue("The Emberglass reliquary",["No lock, no keyhole — four vent-shaped hollows in the lid, and a blade inside, humming warm. Ash, ember, flame, heart. Stoke the vents true."]);
    return;
  }
  _openChest4(c);
};

/* ---------- fishing: cast, wait, strike ---------- */
var FISH_SPOTS=[
  {x:60.5,y:60.5,zone:"harbor",label:"Fish from the Gulvane pier"},
  {x:42.5,y:83.5,zone:"island",label:"Fish from the Sothmere landing"},
  {x:19.5,y:64.5,zone:"island",label:"Fish from Gull's Rest"},
  {x:90.5,y:64.5,zone:"island",label:"Fish from Lantern Rock"},
  {x:85.5,y:79.5,zone:"vharune",label:"Fish from the Vharune landing"},
  {x:114.5,y:94.5,zone:"frostmere",label:"Fish from the Frostmere landing"},
  {x:113.5,y:67.5,zone:"ember",label:"Fish from the Kilnwatch dock"},
  {x:119.5,y:72.2,zone:"spring",label:"Fish the hot spring"},
  {x:112.5,y:115.5,zone:"storm",label:"Fish from the Galehaven dock"}
];
var CATCH_TABLE={
  harbor:[["silverfin",55],["bellperch",30],["shell",10],["gullfish",5]],
  island:[["silverfin",45],["bellperch",35],["shell",14],["gullfish",6]],
  vharune:[["bellperch",50],["silverfin",34],["shell",10],["gullfish",6]],
  frostmere:[["rimeel",55],["silverfin",30],["bellperch",15]],
  ember:[["emberkoi",50],["silverfin",30],["bellperch",20]],
  spring:[["emberkoi",80],["gullfish",20]],
  storm:[["stormfin",52],["silverfin",26],["bellperch",14],["gullfish",8]]
};
var fishing=null;
function rollCatch(zone){
  if(darkness4()>.4&&Math.random()<.25)return"gloomfish";
  var table=CATCH_TABLE[zone]||CATCH_TABLE.harbor,total=0;
  table.forEach(function(r){total+=r[1]});
  var roll=Math.random()*total;
  for(var i=0;i<table.length;i++){
    roll-=table[i][1];
    if(roll<=0)return table[i][0];
  }
  return table[0][0];
}
function startFishing(spot){
  if(fishing)return;
  if(!P.inv.rod){
    showDialogue("The water",["Fish move under the hulls, silver and unbothered. You have no rod — Old Pell on the Gulvane pier keeps a spare for captains, and Ondine and Nils Ash sell them."]);
    return;
  }
  fishing={spot:spot,phase:"waiting",t:rand(1.4,3.6),biteT:0};
  SFX.splash();
  spawnBurst(spot.x,spot.y,"#dff6ff",10,1.2,.7,.08,-.8);
  toast("Cast away","Wait for the splash — strike with E the moment it bites.",3600);
}
function hookFish(){
  if(!fishing||fishing.phase!=="bite")return;
  var zone=fishing.spot.zone;
  fishing=null;
  var caught=rollCatch(zone);
  P.inv[caught]=(P.inv[caught]||0)+1;
  P.q.fish=(P.q.fish||0)+1;
  SFX.pickup();gainXp(3,P.x,P.y);
  spawnBurst(P.x,P.y-.8,"#6fd3f2",24,2.2,.9,.09,-1.6);
  var name=caught==="shell"?"Spiral Shell":ITEMS[caught].name;
  toast("Caught: "+name+"!",
    caught==="gullfish"?"The gulls applaud. Sister Lowtide was right. Nils pays ◆120 for one of these.":
    caught==="gloomfish"?"It glows, a little. The listening water is polite tonight.":
    "Cook it at a fire, or sell it where fish are bought. ("+P.q.fish+" caught on the voyage)",5200);
  addCharge(2);
  updateHUD();
  if(window.LEVIATHAN&&window.LEVIATHAN.onCatch)window.LEVIATHAN.onCatch(caught,zone);
}
function tickFishing(dt){
  if(!fishing)return;
  if(P.mode!=="foot"||P.map!=="world"||dist(P.x,P.y,fishing.spot.x,fishing.spot.y)>3.2){
    fishing=null;
    toast("Line reeled in","The fish keep their counsel. Cast again from the pier.");
    return;
  }
  if(fishing.phase==="waiting"){
    fishing.t-=dt;
    if(Math.random()<dt*1.4)
      spawnBurst(fishing.spot.x+rand(-.4,.4),fishing.spot.y+rand(-.3,.3),"#dff6ff",3,.7,.6,.06,-.5);
    if(fishing.t<=0){
      fishing.phase="bite";fishing.biteT=.95;
      SFX.splash();tone(880,.18,"sine",.1,1320);
      spawnBurst(fishing.spot.x,fishing.spot.y,"#ffffff",22,2,.8,.09,-1.4);
      dmgNumber(fishing.spot.x,fishing.spot.y-1.2,"!","hurt");
      toast("STRIKE!","Something's biting — E, captain, now!",1600);
    }
  }else if(fishing.phase==="bite"){
    fishing.biteT-=dt;
    if(fishing.biteT<=0){
      fishing=null;
      toast("It got away","A silver flash, a polite splash. The water keeps its secrets — cast again.");
      SFX.deny();
    }
  }
}
FISH_SPOTS.forEach(function(spot){
  staticInteract.push({map:"world",x:spot.x,y:spot.y,r:2.3,label:spot.label,verb:"FISH",
    fn:function(){startFishing(spot)}});
});
var _currentInteract4=currentInteract;
currentInteract=function(){
  if(fishing&&P.mode==="foot"){
    if(fishing.phase==="bite")
      return{label:"STRIKE! Something's biting!",verb:"HOOK",
        mx:fishing.spot.x,my:fishing.spot.y-1.2,fn:hookFish};
    return{label:"Waiting for a bite… walk away to reel in",verb:"WAIT",
      mx:fishing.spot.x,my:fishing.spot.y-1.2,
      fn:function(){toast("Patience, captain","Old Pell's rule: the fish decide. You just have to be ready.")}};
  }
  return _currentInteract4();
};

/* ---------- cooking at fires ---------- */
var RECIPES=[
  {meal:"grilledFin",needs:{silverfin:1}},
  {meal:"perchChowder",needs:{bellperch:1,bread:1}},
  {meal:"eelSoup",needs:{rimeel:1,herb:1}},
  {meal:"koiSkewer",needs:{emberkoi:1,emberpepper:1}},
  {meal:"gloomSupper",needs:{gloomfish:1,starfruit:1}},
  {meal:"captainsFeast",needs:{silverfin:1,emberkoi:1,emberpepper:1,starfruit:1}}
];
function recipeLabel(r){
  var parts=Object.keys(r.needs).map(function(id){
    return ITEMS[id].name+" ×"+r.needs[id]+" (have "+(P.inv[id]||0)+")";
  });
  return ITEMS[r.meal].name+" — "+parts.join(" + ");
}
function canCook(r){
  return Object.keys(r.needs).every(function(id){return (P.inv[id]||0)>=r.needs[id]});
}
function cookRecipe(r){
  if(!canCook(r))return null;
  Object.keys(r.needs).forEach(function(id){P.inv[id]-=r.needs[id]});
  P.inv[r.meal]=(P.inv[r.meal]||0)+1;
  setNum("#cooked",num("#cooked")+1);
  if(window.LEVIATHAN&&window.LEVIATHAN.onCook)window.LEVIATHAN.onCook(r.meal);
  SFX.heal();gainXp(4,P.x,P.y);
  spawnBurst(P.x,P.y-.8,"#f2a85a",26,2,.9,.09,-1.6);
  updateHUD();
  return ITEMS[r.meal].name;
}
function openCooking(where){
  var choices=RECIPES.map(function(r){
    return{label:recipeLabel(r),effect:function(){
      var made=cookRecipe(r);
      if(!made)return["The fire considers your satchel and finds it wanting. "+recipeLabel(r)+". Fish from a pier, captain — and eat before the dungeon. Always before."];
      return["The fire does its work and "+made+" goes into the satchel, still steaming. Eat it from MENU → ITEMS when the crew needs feeding — meals carry a buff, not just a heal. (+1 "+made+")"];
    }};
  });
  choices.push({label:"Just warm your hands a while.",effect:function(){
    return["The fire pops. The crew settles. Somewhere, a gull is jealous of nobody in particular."];
  }});
  window.LEVIATHAN.playScene([{who:where,
    text:"A cook-fire, a pan with opinions, and a crew that eats together. What goes in the pan, captain?",
    choice:choices}]);
}
var COOK_FIRES=[
  {x:33.5,y:21.5,name:"The Drowned Bell yard fire"},
  {x:18,y:8.6,name:"Bram's campfire"},
  {x:14.5,y:65.5,name:"Sister Lowtide's fire"},
  {x:90.5,y:94.5,name:"The Vharune shore fire"},
  {x:123.5,y:99.5,name:"The Rimewatch fire"},
  {x:126.5,y:69.5,name:"The Kilnwatch plaza fire"}
];
COOK_FIRES.forEach(function(f){
  staticInteract.push({map:"world",x:f.x,y:f.y,r:2.3,label:"Cook at the fire",verb:"COOK",
    fn:function(){
      if(!flag("cookLearned")){
        setFlag("cookLearned");
        scene([
          {who:"Wren Halloway",text:"Crew rule, captain, learned from Hessa and Juna both: a meal is a buff with a smell. Fish from a pier, ingredients from gardens and shops, fire does the rest."},
          {who:"Wren Halloway",text:"Grilled silverfin for the sword arm, chowder for the ribs. Eat before the dungeon. Always before. Now — what's in the pan?"}],
          function(){openCooking(f.name)});
      }else openCooking(f.name);
    }});
});

/* ---------- HUD: combo button, buff line, keys ---------- */
var style4=document.createElement("style");
style4.textContent=
"#comboBtn{position:absolute;right:18px;bottom:calc(232px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));width:64px;height:64px;border-radius:50%;border:2px solid rgba(255,243,208,.85);background:radial-gradient(circle at 35% 30%,#8a6ac8,#4a3482);color:#fff3d0;font-weight:800;font-size:11px;letter-spacing:.05em;box-shadow:0 6px 16px rgba(10,40,70,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:0;pointer-events:auto}"+
"#comboBtn:active{transform:scale(.94)}"+
"#comboBtn .sub{font-size:9.5px;opacity:.92}"+
"#comboBtn.ready{border-color:#ffe08a;box-shadow:0 0 0 3px rgba(255,224,138,.55),0 6px 16px rgba(10,40,70,.45)}"+
"#buffLabel{flex-basis:100%;color:#a8f5b8;font-size:12px}"+
"#choicePanel{max-height:72dvh;overflow:auto}"+
"@media (max-width:560px){#comboBtn{width:58px;height:58px;bottom:calc(226px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}}";
document.head.appendChild(style4);
var _ensureHUD4=ensureHUD;
ensureHUD=function(){
  _ensureHUD4();
  if(!$("buffLabel")&&$("goldrow")){
    var sp=document.createElement("span");sp.id="buffLabel";
    $("goldrow").appendChild(sp);
  }
  if(!$("comboBtn")&&$("hud")){
    var b=document.createElement("button");
    b.id="comboBtn";b.type="button";
    b.setAttribute("aria-label","Crew combo technique");
    b.innerHTML="<span>COMBO</span><span class=\"sub\" id=\"comboSub\">G · 0%</span>";
    $("hud").appendChild(b);
    b.addEventListener("pointerdown",function(e){
      e.preventDefault();audio();triggerCombo();
    });
  }
  var kh=$("keysHint");
  if(kh&&kh.textContent.indexOf("combo")<0)kh.textContent+=" · G combo · V cycle";
  updateHUD();
};
var _updateHUD4=updateHUD;
updateHUD=function(){
  _updateHUD4();
  var combo=selectedCombo(),charge=Math.floor(comboCharge());
  var sub=$("comboSub"),btn=$("comboBtn");
  if(sub)sub.textContent=combo?("G · "+charge+"/"+combo.cost):"G · —";
  if(btn)btn.classList.toggle("ready",!!combo&&charge>=combo.cost);
  var bl=$("buffLabel");
  if(bl){
    if(num("#buffT")>0){
      var mins=Math.ceil(num("#buffT")/60);
      bl.textContent="Crew-fed:"+(num("#buffAtk")?" ATK +"+num("#buffAtk"):"")+
        (num("#buffDef")?" DEF +"+num("#buffDef"):"")+" · "+mins+"m"+
        (combo?" · "+combo.name+" "+charge+"/"+combo.cost:"");
    }else bl.textContent=combo?(""+combo.name+" · charge "+charge+"/"+combo.cost+" · G"):"";
  }
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat)return;
  var k=e.key.toLowerCase();
  if(k==="g"){audio();triggerCombo()}
  else if(k==="v"){audio();cycleCombo()}
});
window.LEVIATHAN.combos=COMBOS;
window.LEVIATHAN.triggerCombo=triggerCombo;
window.LEVIATHAN.comboCharge=comboCharge;
window.LEVIATHAN.addCharge=addCharge;
window.LEVIATHAN.startFishing=startFishing;
window.LEVIATHAN.hookFish=hookFish;
window.LEVIATHAN.fishingState=function(){return fishing};
window.LEVIATHAN.cookRecipe=function(meal){
  var r=RECIPES.filter(function(x){return x.meal===meal})[0];
  return r?cookRecipe(r):null;
};
window.LEVIATHAN.recipes=RECIPES;
window.LEVIATHAN.openCooking=openCooking;

/* ---------- Captain Odessa Rusk, of the Polite Knife ---------- */
function rivalStage(){
  var s=0;
  for(var i=1;i<=5;i++)if(flag("rival"+i))s=i;
  return s;
}
function rivalMilestone(stage){
  if(stage===1)return P.visitedIsland||P.shipTier>=1;
  if(stage===2)return P.marenJoined||P.visitedVharune;
  if(stage===3)return P.enteredDeep||P.q.finale||P.q.visitedFrost;
  if(stage===4)return P.q.visitedFrost||P.q.vaultDone||P.q.finale;
  if(stage===5)return flag("emberVisited");
  return false;
}
var rivalShip=null,rivalTimer=34;
function spawnRival(){
  var stage=rivalStage()+1;
  if(stage>4||!rivalMilestone(stage))return null;
  var a=ship.heading+rand(-.7,.7);
  var x=clamp(ship.x+Math.cos(a)*21,5,143),y=clamp(ship.y+Math.sin(a)*21,57,119);
  if(sailingSolid(x,y)||sailingSolid((x+ship.x)/2,(y+ship.y)/2)){rivalTimer=10;return null}
  rivalShip={x:x,y:y,heading:Math.atan2(ship.y-y,ship.x-x),speed:4.6,
    triggered:false,leaving:false,leaveA:0,stage:stage};
  toast("A sail with red trim","Wren, from the bow: “The Polite Knife, captain. Odessa Rusk herself. Coming to say hello, one way or another.”",5200);
  tone(587,.5,"sine",.06,880);
  return rivalShip;
}
function resolveRival(){
  if(rivalShip){
    rivalShip.leaving=true;
    rivalShip.leaveA=Math.atan2(rivalShip.y-ship.y,rivalShip.x-ship.x)+rand(-.4,.4);
  }
  rivalTimer=rand(70,110);
}
function rivalScene(stage,dockside){
  setFlag("rival"+stage);
  var done=function(){resolveRival();updateObjective();updateHUD()};
  var crew=1+(P.wrenJoined?1:0)+(P.marenJoined?1:0)+(P.q.tovaJoined?1:0);
  var regard=P.q.aff["Odessa Rusk"]||0;
  if(stage===1){
    scene([
      {who:"Captain Odessa Rusk",text:(dockside?"Kilnwatch dock, and here you are before the sea could introduce us properly. ":"A lean privateer slides out of the swell, lanterns hooded, manners impeccable. ")+"“Gullwing. Captain Odessa Rusk, of the Polite Knife. A toll for these waters — ◆60 — and we shall pretend this was a social call.”",choice:[
        {label:"Pay the toll (◆60)"+(P.gold<60?" — not enough gold":""),
         effect:function(){
           if(P.gold<60){aff4("Odessa Rusk",1);return["“Empty pockets and a full crew.” She studies your lanterns, your crew, your nerve — and bows. “Another time, Gullwing. Sail interestingly.”"];}
           P.gold-=60;updateHUD();
           return["Coins cross in a weighted bag. “A pleasure doing business with a captain who can count.” The Knife sheers away, lanterns unhooding like eyes opening. You have the feeling she'll remember the counting."]}},
        {label:"Fight them off — full crew, full colors.",
         effect:function(){
           var power=stats().atk+crew*4+P.lv*2;
           var dmg=Math.max(2,Math.round(rand(14,26)-power*.28));
           P.hp=Math.max(1,P.hp-dmg);SFX.clamp(1);noiseSfx(.5,.14,600);
           var loot=Math.round(rand(70,130));
           gainGold(loot,P.x,P.y);gainXp(24,P.x,P.y);addCharge(20);updateHUD();
           return["Sling-stones, frost-sparks and a sword that rings in G — the Polite Knife discovers the Gullwing's crew is neither polite nor alone. From her rail, laughing: “Oh, I LIKE this one.” (-"+dmg+" HP, +◆"+loot+" salvage)"]}},
        {label:"“A toll? Captain, the deep itself hasn't billed us yet.”",
         effect:function(){
           aff4("Odessa Rusk",2);gainXp(12,P.x,P.y);
           return["A pause. Then, delighted: “The deep hasn't billed you. Ha! Sail on, Gullwing — tolls are for ships without a story. Yours is getting interesting.” The Knife dips her lanterns, once, like a wink."]}}]}],
      done);
  }else if(stage===2){
    scene([
      {who:"Captain Odessa Rusk",text:"The Polite Knife comes alongside under full canvas, Odessa at the rail with a chart weighted by a knife. “Gullwing! No toll today. A race — to the bell buoy and back. Winner takes ◆100 and the bragging, which is worth more.”",choice:[
        {label:"Race her — "+(P.shipTier>=2||P.q.tovaJoined?"the Gullwing has the legs for this":"a tired boiler against a lean hull"),
         effect:function(){
           if(P.shipTier>=2||P.q.tovaJoined){
             gainGold(100,P.x,P.y);gainXp(20,P.x,P.y);aff4("Odessa Rusk",2);updateHUD();
             return["The Gullwing gathers way like she was insulted personally"+(P.q.tovaJoined?", Tova calling the channel like print":"")+". You take the buoy by a length and the ◆100 by right. Odessa, breathless and grinning: “Again, someday. Bring that crew.”"];}
           var dmg=Math.round(rand(4,9));P.hp=Math.max(1,P.hp-dmg);updateHUD();
           return["She's leaner, and she knows it. The Knife takes the buoy and the bragging, and Odessa tosses you a coil of good rope for the effort. “Refits, captain. Refits — then race me again.” (-"+dmg+" HP)"]}},
        {label:"Take the shortcut through the shallows.",
         effect:function(){
           gainGold(100,P.x,P.y);gainXp(14,P.x,P.y);updateHUD();
           return["You cut the corner where the chart goes pale, and the Gullwing kisses the sand and keeps her dignity. ◆100, and Odessa's eyebrows go up. “Cheek. I respect cheek. I also remember it.”"]}},
        {label:"“Charts, not races. Trade you the rime channel.”",
         effect:function(){
           aff4("Odessa Rusk",2);P.inv.elixir++;gainXp(16,P.x,P.y);updateHUD();
           return["She trades a sealed elixir and a note in a careful hand: currents past Frostmere, warm ones. “For when your chart runs out, Gullwing. It will. They all do.” (+1 Tide Elixir)"]}}]}],
      done);
  }else if(stage===3){
    scene([
      {who:"Captain Odessa Rusk",text:"The Polite Knife, hard over on a reef of black rock, lanterns swinging wild. Odessa's voice carries over the swell, furious and embarrassed: “Gullwing! A tow, a tide, or a miracle — name your price, just name it quickly!”",choice:[
        {label:"Tow her free. No price. Crew rule.",
         effect:function(){
           aff4("Odessa Rusk",3);gainXp(30,P.x,P.y);P.inv.elixir+=1;updateHUD();
           return["Four berths' worth of hands, a towline, and a boiler that hums in G — the Knife slides free with a sound like a held note letting go. Odessa, quiet for once: “No price. Noted, Gullwing. The sea keeps books even when I don't.” (+1 Tide Elixir)"]}},
        {label:"“◆150, captain. The sea keeps books.”",
         effect:function(){
           gainGold(150,P.x,P.y);gainXp(18,P.x,P.y);updateHUD();
           return["She pays without blinking, which is somehow worse. “The sea keeps books,” she agrees, as the Knife slides free. “So do I, Gullwing. So do I.”"]}},
        {label:"Sail on. Tolls are tolls.",
         effect:function(){
           P.q.aff["Odessa Rusk"]=Math.max(0,(P.q.aff["Odessa Rusk"]||0)-2);
           gainXp(8,P.x,P.y);
           return["Wren watches the lanterns shrink astern and says nothing, which says plenty. Somewhere behind you, a captain frees her own ship the hard way, and remembers who watched."]}}]}],
      done);
  }else if(stage===4){
    scene([
      {who:"Captain Odessa Rusk",text:"Night water, hooded lanterns, and the Polite Knife pacing you like a thought you can't shake. “Gullwing. You've heard the Deep, thawed the Vault, fed your crew like royalty. The chart's running out, captain. Warm water past Frostmere — Cindermere. Race you there, duel you there, or sail with you there. Choose.”",choice:[
        {label:"“Sail with us, Odessa. Two ships, one chart.”",
         effect:function(){
           if(regard>=3){
             aff4("Odessa Rusk",2);gainXp(34,P.x,P.y);setFlag("rivalAlly");addCharge(30);
             return["A long silence, then lanterns unhooding like eyes opening. “Two ships, one chart.” She raises a mug across the water. “Kilnwatch dock, Gullwing. I'll keep the kettle on and the Knife polite.”"];}
           aff4("Odessa Rusk",1);gainXp(16,P.x,P.y);
           return["“Sail with you?” She laughs, not unkindly. “Earn it at Kilnwatch, Gullwing. Show me the crew that thawed the Vault, and ask me again on the dock.”"]}},
        {label:"Duel, then. Lanterns hooded, manners impeccable.",
         effect:function(){
           var power=stats().atk+crew*5+P.lv*2+comboCharge()*.2;
           var dmg=Math.max(3,Math.round(rand(20,34)-power*.3));
           P.hp=Math.max(1,P.hp-dmg);SFX.clamp(1);noiseSfx(.6,.16,500);
           var loot=Math.round(rand(140,220));
           gainGold(loot,P.x,P.y);gainXp(36,P.x,P.y);aff4("Odessa Rusk",1);addCharge(30);updateHUD();
           return["The hardest fight the Gullwing has ever had, and the politest. She breaks off trailing canvas and dignity, saluting with a cutlass. “Cindermere, Gullwing. Dockside. We'll settle the bragging.” (-"+dmg+" HP, +◆"+loot+")"]}},
        {label:"“Race you to Cindermere, then. Loser buys Juna's peppers.”",
         effect:function(){
           aff4("Odessa Rusk",2);gainXp(22,P.x,P.y);
           return["“Peppers.” She grins into the dark. “You're on, Gullwing. Kilnwatch dock — and captain, eat before the dungeon. Juna's rule. It's a good rule.”"]}}]}],
      done);
  }else{
    scene([
      {who:"Captain Odessa Rusk",text:"Kilnwatch dock, the Polite Knife moored astern, and Odessa Rusk with two mugs and the whole voyage between you. “Gullwing. Tolls, races, reefs, duels — and here we both are, past the end of the chart. Settle it, captain: rivals, or something the chart has no word for yet?”",choice:[
        {label:"“Allies. The chart gets a new word today.”",
         effect:function(){
           aff4("Odessa Rusk",3);setFlag("rivalAlly");gainXp(40,P.x,P.y);
           P.inv.emberpepper+=3;P.inv.elixir+=1;addCharge(50);updateHUD();
           return["She hands you a mug, solemn as a treaty. “Allies, then. The Knife sails your weather, Gullwing — and when the Ember Warden breathes, it'll hear two crews.” (+3 Emberpeppers, +1 Tide Elixir, combo charge surging)"]}},
        {label:"One last duel. Dockside. For the bragging.",
         effect:function(){
           var power=stats().atk+crew*5+P.lv*2;
           var dmg=Math.max(3,Math.round(rand(16,28)-power*.3));
           P.hp=Math.max(1,P.hp-dmg);SFX.clamp(1);
           gainGold(180,P.x,P.y);gainXp(40,P.x,P.y);aff4("Odessa Rusk",2);addCharge(40);updateHUD();
           return["Steel, sparks, and an audience of gulls. It ends with both of you laughing and neither quite winning, which Odessa declares the only honest result. “◆180 for the show, Gullwing. Rivals, then — the good kind.” (-"+dmg+" HP)"]}},
        {label:"“Rivals. The good kind. Race you to the next shore.”",
         effect:function(){
           aff4("Odessa Rusk",2);gainXp(32,P.x,P.y);addCharge(30);
           return["“The good kind.” She raises her mug to the mountain, the crew, and the blank part of the chart. “Next shore, Gullwing. Bring that crew — and eat first. Juna's rule.”"]}}]}],
      done);
  }
}
function tickRival(dt){
  if(rivalShip){
    var d=dist(rivalShip.x,rivalShip.y,ship.x,ship.y);
    if(rivalShip.leaving){
      rivalShip.heading=rivalShip.leaveA;
      rivalShip.speed=lerp(rivalShip.speed,5.6,dt);
      rivalShip.x+=Math.cos(rivalShip.heading)*rivalShip.speed*dt;
      rivalShip.y+=Math.sin(rivalShip.heading)*rivalShip.speed*dt;
      if(d>38)rivalShip=null;
      return;
    }
    if(d>7){
      var want=Math.atan2(ship.y-rivalShip.y,ship.x-rivalShip.x);
      var diff=((want-rivalShip.heading)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
      rivalShip.heading+=clamp(diff,-dt*1.4,dt*1.4);
      rivalShip.x+=Math.cos(rivalShip.heading)*rivalShip.speed*dt;
      rivalShip.y+=Math.sin(rivalShip.heading)*rivalShip.speed*dt;
    }else{
      rivalShip.speed=lerp(rivalShip.speed,0,dt*1.5);
      rivalShip.x+=Math.cos(rivalShip.heading)*rivalShip.speed*dt;
      rivalShip.y+=Math.sin(rivalShip.heading)*rivalShip.speed*dt;
    }
    if(d<6.8&&!rivalShip.triggered&&P.mode==="sail"&&!uiOpen){
      rivalShip.triggered=true;ship.speed*=.25;
      rivalScene(rivalShip.stage,false);
    }else if(d>38){
      rivalShip=null;rivalTimer=rand(40,70);
      toast("The Knife dwindles astern","Odessa Rusk keeps her own counsel. For now.");
    }
    return;
  }
  if(P.mode!=="sail"||P.map!=="world"||Math.abs(ship.speed)<2.2)return;
  var stage=rivalStage()+1;
  if(stage>4||!rivalMilestone(stage))return;
  var nearLanding=LANDINGS.some(function(sp){
    return dist(ship.x,ship.y,sp.shipX,sp.shipY)<13});
  if(nearLanding)return;
  if(window.LEVIATHAN.encounter&&window.LEVIATHAN.encounter())return;
  rivalTimer-=dt;
  if(rivalTimer<=0)spawnRival();
}
window.LEVIATHAN.rivalStage=rivalStage;
window.LEVIATHAN.spawnRival=spawnRival;
window.LEVIATHAN.rivalScene=rivalScene;

/* ---------- Cindermere dialogue, Pell's rod, the rival dockside ---------- */
var _talkTo4=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Old Pell"&&!P.inv.rod&&!flag("rodGiven")&&!(P.gotTideOrb&&!P.pellOrbSeen)){
    face();
    setFlag("rodGiven");P.inv.rod=1;aff4("Old Pell",2);
    scene([
      {who:"Old Pell",text:"Hush. They're listening under the hulls again. ...Ah, it's you. Sit a spell, captain. Sixty years I've fished this harbor, and a crew that eats together sails together — Hessa's rule, Juna's rule, mine."},
      {who:"Old Pell",text:"Take my spare rod. Fish from any pier or dock: cast, wait for the splash, strike the moment it bites. Silverfin here, bellperch at Vharune, rimeel in the cold, emberkoi in the warm — and gloomfish after dark, if you're patient and polite.",choice:[
        {label:"“I'll bring you the first catch, Pell.”",
         effect:function(){aff4("Old Pell",1);return["“Bring me the story instead. Stories keep better.” He settles back, rod across his knees. “Cook it at a fire, captain. Eat before the dungeon. Always before.”"]}},
        {label:"“What bites after dark, exactly?”",
         effect:function(){return["“Gloomfish. Glows a little. The listening water is polite at night, and so are they.” A pause. “Mostly. Strike quick, whatever the hour.”"]}}]}],
      function(){toast("PELL'S FISHING ROD","Fish from any pier or dock — cast, wait, strike with E.",5600);updateHUD()});
    return;
  }
  if(name==="Sella Brand"||name==="Tamsin Vale"||name==="Juna Emberly"||name==="Nils Ash"){
    var count=face();
    if(name==="Sella Brand"){
      showDialogue("Sella Brand — Forgemaster · Kilnwatch",
        flag("ventsDone")?["You stoked them true — ash, ember, flame, heart. The Emberglass rings a half-note warmer than Mira's rimeglass, and now it's yours to keep in tune.",
          "Fold volcanic glass into bell-metal and the metal complains warmly. Apparently so does the deep. Sail well, captain."]:
        n.lines,function(){openShop("kilnforge")});
    }else if(name==="Tamsin Vale"){
      showDialogue("Tamsin Vale — Innkeeper · The Ashen Rest",n.lines,
        function(){openShop("ashenrest")});
    }else if(name==="Juna Emberly"){
      if(count===1){
        scene([
          {who:"Juna Emberly",text:n.lines[0]},
          {who:"Juna Emberly",text:n.lines[1],choice:[
            {label:"“Teach me the skewer, Juna.”",
             effect:function(){aff4(name,2);P.inv.emberpepper+=2;updateHUD();
               return["“Emberkoi and emberpepper, fire doing the introductions.” She presses two peppers on you. “Fish the spring, captain. The koi are warm and unbothered. (+2 Emberpeppers)"]}},
            {label:"“A crew that eats together sails together.”",
             effect:function(){aff4(name,2);return["“Logistics,” she agrees, delighted. “Four berths, one table. Cook at any fire — mine's the plaza one, and it's always lit for the Gullwing.”"]}},
            {label:"Wren: “She's right. Eat before the dungeon.”",
             effect:function(){aff4(name,1);aff4("Wren Halloway",1);
               return["Juna points a spoon at Wren. “That one gets extra peppers forever. Captain, your crew has sense. Feed it accordingly.”"]}}]}],
          function(){openShop("juna")});
      }else{
        showDialogue("Juna Emberly — Cook · Juna's Kitchen Garden",
          ["Peppers, herbs, and strong opinions. Cook at the plaza fire, captain — meals carry a buff, not just a heal.",
           "Fish from a pier, ingredients from gardens and shops, fire does the rest. Eat before the dungeon. Always before."],
          function(){openShop("juna")});
      }
    }else{
      showDialogue("Nils Ash — Fisher · Kilnwatch dock",
        P.q.fish>0?["Heard the gulls applauding, captain — "+P.q.fish+" caught on the voyage so far. Fair prices for whatever the water gives you, even the glowing ones. Especially those.",
          "Emberkoi in the spring, silverfin off the pier, gloomfish after dark. Strike quick, whatever the hour."]:
        n.lines,function(){openShop("nils")});
    }
    return;
  }
  if(name==="Odessa Rusk"){
    face();
    var stage=rivalStage();
    if(stage>=5){
      showDialogue("Captain Odessa Rusk — the Polite Knife",
        flag("rivalAlly")?
        ["Allies, Gullwing. The Knife sails your weather — and when the Ember Warden breathes, it hears two crews.",
         "Eat before the dungeon, captain. Juna's rule. It's a good rule."]:
        ["Rivals, Gullwing. The good kind. Next shore, bring that crew — and eat first. Juna's rule."]);
      return;
    }
    var next=stage+1;
    if(rivalMilestone(next)||next===5&&flag("emberVisited")){
      rivalScene(next,true);
    }else{
      showDialogue("Captain Odessa Rusk — the Polite Knife",
        ["Gullwing. The sea keeps introducing us — tolls, races, reefs, duels. Sail on, captain; the next meeting is already on the chart somewhere.",
         "And eat before the dungeon. Juna's rule. It's a good rule."]);
    }
    return;
  }
  _talkTo4(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective4=updateObjective;
updateObjective=function(){
  _updateObjective4();
  if(P.map==="kiln"&&!flag("ventsDone"))
    setObjective("The <b>Emberdeep</b>: stoke the four vents — <b>ash, ember, flame, heart</b> ("+(P.q.talk["#vents"]||0)+" / 4).");
  else if(P.map==="kiln"&&flag("ventsDone")&&!flag("kilnBoss"))
    setObjective("The <b>Ember Warden</b> is awake. Breathe with the mountain, captain — together. Combo charge: press <b>G</b>.");
  else if(flag("emberVisited")&&!flag("ventsDone"))
    setObjective("<b>Cindermere Coast:</b> Kilnwatch for gear and grub, then the <b>Emberdeep</b> below Mount Cinder — ash, ember, flame, heart. Eat before the dungeon.");
  else if(flag("kilnBoss"))
    setObjective("The <b>Ember Warden</b> is silent and the fire gives back its treasures. Cold shore, warm shore, full crew — sail on, captain. Press <b>C</b> for the great chart.");
  else if(P.q.vaultDone&&!flag("emberVisited"))
    setObjective("Tova has charted the <b>ember current</b>: the <b>Cindermere Coast</b> lies northeast, past Frostmere. Press <b>C</b> for the great chart.");
};
var _updatePrompt4=updatePrompt;
updatePrompt=function(){
  _updatePrompt4();
  var label=null;
  if(P.map==="kiln")label="The Emberdeep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,128,69)<17)
    label=dist(P.x,P.y,124,68)<9?"Kilnwatch":"Cindermere Coast";
  else if(P.map==="world"&&P.mode==="sail"&&ship.x>104&&ship.y<84)label="The Ember Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(window.LEVIATHAN.chartDests){
  window.LEVIATHAN.chartDests.push(
    {id:"cindermere",name:"Cindermere Coast",x:128,y:69,rx:12.5,ry:9,color:"#f28a4a",
     known:function(){return P.q.vaultDone||!!P.q.scenes.emberVisited},
     visited:function(){return !!P.q.scenes.emberVisited},
     gate:"The ember current — charted after the Thawing Vault",
     desc:"Kilnwatch, Mount Cinder, and the Emberdeep below it. Northeast, past Frostmere, where the mountain breathes in."});
}

/* ---------- menu: combos in CREW, the new voyage in the journal ---------- */
var _renderMenu4=renderMenu;
renderMenu=function(){
  _renderMenu4();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="crew"){
    var div=document.createElement("div");
    var html='<div class="slotlabel">Crew combo techniques — charge '+Math.floor(comboCharge())+' / 100 · G in a fight · V cycles</div>';
    COMBOS.forEach(function(c,i){
      var un=c.unlocked(),sel=selectedCombo()===c;
      html+='<div class="row"><div class="icon">'+iconSVG("orb",un?c.color:"#7a9ab0")+'</div>'
        +'<div class="grow"><div class="nm">'+(un?c.name:"— locked technique —")
        +' <span style="color:#a8dcf5;font-size:12px">'+c.crew+' · cost '+c.cost+'</span></div>'
        +'<div class="ds">'+(un?c.desc:c.hint)+'</div></div>'
        +(un?'<button class="rowbtn'+(sel?" equipped":"")+'" data-combo="'+i+'" '+(sel?"disabled":"")+'>'+(sel?"SELECTED":"SELECT")+'</button>':"")
        +'</div>';
    });
    html+='<p class="flavor">Charge builds as the crew fights — hits landed, hits taken, foes felled. A meal before the dungeon helps too: cook at any fire, fish from any pier.</p>';
    div.innerHTML=html;
    var shipLabel=null;
    body.querySelectorAll(".slotlabel").forEach(function(l){
      if(l.textContent.indexOf("THE GULLWING")>=0)shipLabel=l;
    });
    if(shipLabel)body.insertBefore(div,shipLabel);
    else body.appendChild(div);
    div.querySelectorAll("[data-combo]").forEach(function(b){
      b.addEventListener("click",function(){
        setNum("#comboSel",+b.dataset.combo);SFX.blip();updateHUD();renderMenu();
      });
    });
  }
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("emberVisited"))extra.push("Made port at the <b>Cindermere Coast</b>, under the breathing mountain.");
    if(flag("ventsDone"))extra.push("Stoked the <b>four vents</b> of the Emberdeep — ash, ember, flame, heart.");
    if(flag("kilnBoss"))extra.push("Silenced the <b>Ember Warden</b> in the Emberdeep.");
    if(hasOrb4Safe("cinder"))extra.push("Claimed the <b>Cinder Orb</b>, a coal remembering fire.");
    if(rivalStage()>0)extra.push("Met <b>Captain Odessa Rusk</b> of the Polite Knife — "+rivalStage()+" of 5 meetings"+(flag("rivalAlly")?", and sailed away allies":"")+".");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(!P.inv.rod)undertakings.push("Ask <b>Old Pell</b> on the Gulvane pier about a fishing rod.");
    else undertakings.push("Fish from any pier or dock ("+(P.q.fish||0)+" caught) and cook at any fire ("+num("#cooked")+" meals made). Eat before the dungeon.");
    var unlocked=COMBOS.filter(function(c){return c.unlocked()});
    undertakings.push(unlocked.length?
      "Combo techniques: "+unlocked.map(function(c){return "<b>"+c.name+"</b>"}).join(", ")+" — charge "+Math.floor(comboCharge())+"/100, press <b>G</b> in a fight.":
      "Crew regard and shared story unlock <b>combo techniques</b> — see CREW &amp; SHIP.");
    if(rivalStage()<5)undertakings.push("Captain <b>Odessa Rusk</b> is out there somewhere ("+rivalStage()+" / 5 meetings). The sea keeps introducing you.");
    if(labels.length>1){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
    var aff=P.q.aff["Odessa Rusk"]||0;
    if(aff){
      var folkLabel=null;
      labels.forEach(function(l){if(l.textContent.indexOf("regard")>=0)folkLabel=l});
      if(folkLabel){
        var row=document.createElement("div");row.className="heartRow";
        var hearts="";for(var h=0;h<5;h++)hearts+=h<Math.min(5,aff)?"♥":"♡";
        row.innerHTML="<span>Odessa Rusk</span><b>"+hearts+"</b>";
        folkLabel.parentNode.insertBefore(row,folkLabel.nextSibling);
      }
    }
  }
  if(menuTab==="status"&&(num("#buffT")>0||comboCharge()>0)){
    var sdiv=document.createElement("div");
    sdiv.innerHTML='<p class="flavor">'
      +(num("#buffT")>0?"Crew-fed:"+(num("#buffAtk")?" ATK +"+num("#buffAtk"):"")+(num("#buffDef")?" DEF +"+num("#buffDef"):"")+" for "+Math.ceil(num("#buffT")/60)+" more minutes. ":"")
      +"Combo charge "+Math.floor(comboCharge())+" / 100"+(selectedCombo()?" — "+selectedCombo().name+" ready at "+selectedCombo().cost+", press G.":".")
      +'</p>';
    body.appendChild(sdiv);
  }
};
function hasOrb4Safe(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}

/* ---------- the tick: buffs, fishing, rival, announcements ---------- */
var tickAcc4=0;
var _updatePlayer4=updatePlayer;
updatePlayer=function(dt){
  _updatePlayer4(dt);
  if(!P.started)return;
  tickFishing(dt);
  if(!uiOpen)tickRival(dt);
  tickAcc4+=dt;
  if(tickAcc4>=1){
    var secs=Math.floor(tickAcc4);tickAcc4-=secs;
    if(num("#buffT")>0){
      setNum("#buffT",Math.max(0,num("#buffT")-secs));
      if(num("#buffT")===0)toast("The meal wears off","The crew could eat. Cook at any fire, captain.");
      updateHUD();
    }
    COMBOS.forEach(function(c){
      var key="combo_"+c.id;
      if(c.unlocked()&&!flag(key)){
        setFlag(key);
        toast("COMBO TECHNIQUE: "+c.name.toUpperCase(),
          c.desc+" Charge builds in a fight — press G at "+c.cost+".",6500);
        SFX.level();
      }
    });
    if(P.q.vaultDone&&!flag("emberVisited")&&!flag("emberAnnounced")&&P.map==="world"&&!uiOpen){
      setFlag("emberAnnounced");
      scene([
        {who:P.q.tovaJoined?"Tova Renn":"Wren Halloway",text:P.q.tovaJoined?
          "Captain. Past Frostmere the water changes color — warm current, clear running, all the way northeast. Cindermere Coast: Kilnwatch, a breathing mountain, and a kitchen garden Juna Emberly guards like a treasury. I charted it from the braziers.":"Captain — past Frostmere, northeast, the water changes color. Warm current, clear running. Whatever the Vault did to the chart, there's a shore out there now: the Cindermere Coast."},
        {who:"Wren Halloway",text:"New shore, warm this time, and the great chart has a fresh margin. Press C and look, captain. Then let's go and fill it in — and eat before the dungeon. Juna's rule, apparently."}],
        function(){updateObjective()});
    }
  }
};

/* ---------- drawing: Cindermere, vents, fires, the Knife, the bobber ---------- */
function drawVent(v,t){
  var x=v.x*TILE,y=v.y*TILE;
  var done=flag("ventsDone")||(P.q.talk["#vents"]||0)>["ash","ember","flame","heart"].indexOf(v.id);
  ell(x,y+8,20,6,"rgba(0,0,0,.4)");
  R(x-4,y-16,8,22,"#4a4038");
  ctx.fillStyle="#6e5a4a";ctx.beginPath();
  ctx.moveTo(x-17,y-16);ctx.lineTo(x+17,y-16);ctx.lineTo(x+10,y-4);ctx.lineTo(x-10,y-4);
  ctx.closePath();ctx.fill();
  var fl=Math.sin(t*11+v.x)*3.4;
  var hgt=done?46:30;
  ctx.fillStyle="#e07a3a";ctx.beginPath();
  ctx.moveTo(x-10,y-15);ctx.quadraticCurveTo(x-4,y-hgt+fl,x,y-hgt-10-fl);
  ctx.quadraticCurveTo(x+5,y-hgt+6-fl,x+10,y-15);ctx.closePath();ctx.fill();
  ctx.fillStyle=v.color;ctx.beginPath();
  ctx.moveTo(x-5,y-15);ctx.quadraticCurveTo(x,y-hgt+14-fl,x+5,y-15);ctx.closePath();ctx.fill();
  var g=ctx.createRadialGradient(x,y-24,2,x,y-24,done?64:44);
  g.addColorStop(0,"rgba(242,138,74,"+(done?.55:.35)+")");
  g.addColorStop(1,"rgba(242,138,74,0)");
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-24,done?64:44,0,6.283);ctx.fill();
}
function drawCookFire(f,t){
  var x=f.x*TILE,y=f.y*TILE;
  ell(x,y+4,20,6,"rgba(20,60,40,.3)");
  [-12,0,12].forEach(function(o){circ(x+o,y+2,5,"#9aa4ae")});
  var fl=Math.sin(t*11+f.x)*3;
  ctx.fillStyle="#e07a3a";ctx.beginPath();
  ctx.moveTo(x-9,y+2);ctx.quadraticCurveTo(x-4,y-16+fl,x,y-24-fl);
  ctx.quadraticCurveTo(x+5,y-14-fl,x+9,y+2);ctx.closePath();ctx.fill();
  ctx.fillStyle="#f2cd72";ctx.beginPath();
  ctx.moveTo(x-5,y+2);ctx.quadraticCurveTo(x,y-12-fl,x+5,y+2);ctx.closePath();ctx.fill();
  ell(x,y-13,10,4,"#3a3a44");               /* the pan with opinions */
  R(x+8,y-15,12,3,"#3a3a44");
}
function drawRivalShip(t){
  if(!rivalShip||P.map!=="world")return;
  var x=rivalShip.x*TILE,y=rivalShip.y*TILE+Math.sin(t*1.3+5)*2.2;
  ctx.save();ctx.translate(x,y);ctx.rotate(rivalShip.heading+Math.PI/2);
  ell(0,16,30,10,"rgba(10,50,80,.35)");
  ctx.fillStyle="#2a2a34";ctx.beginPath();
  ctx.moveTo(-17,26);ctx.quadraticCurveTo(-20,-6,0,-40);
  ctx.quadraticCurveTo(20,-6,17,26);ctx.quadraticCurveTo(0,34,-17,26);
  ctx.closePath();ctx.fill();
  ctx.strokeStyle="#e0452f";ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(-16,20);ctx.quadraticCurveTo(0,28,16,20);ctx.stroke();
  ctx.fillStyle="#3a3a4e";ctx.beginPath();
  ctx.moveTo(0,-34);ctx.lineTo(0,8);ctx.lineTo(19,6);ctx.closePath();ctx.fill();
  ctx.fillStyle="#23232e";ctx.beginPath();
  ctx.moveTo(0,-30);ctx.lineTo(0,4);ctx.lineTo(-16,3);ctx.closePath();ctx.fill();
  R(-2,-38,4,58,"#3a2c20");
  circ(0,-40,4.4,"#ffe9a8");
  ctx.restore();
  if(dist(rivalShip.x,rivalShip.y,ship.x,ship.y)<17){
    ctx.font="800 14px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("the Polite Knife",x,y-58);
    ctx.fillStyle="#fff3d0";ctx.fillText("the Polite Knife",x,y-58);
  }
}
var VENTS4=[
  {id:"ash",x:6.5,y:12.5,color:"#c8c0b2"},{id:"ember",x:33.5,y:12.5,color:"#f28a4a"},
  {id:"flame",x:13.5,y:20.5,color:"#e0452f"},{id:"heart",x:26.5,y:20.5,color:"#ffe08a"}];
var _render4=render;
render=function(t){
  _render4(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1);
  if(P.map==="world"){
    if(dist(P.x,P.y,128,69)<42||dist(ship.x,ship.y,128,69)<42){
      var tintA=(1-dark*.65);
      for(var gy=61;gy<78;gy++)for(var gx=116;gx<141;gx++){
        var ex=(gx+.5-128)/12.5,ey=(gy+.5-69)/9;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*3,gy*7)>.4)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(240,190,140,"+(.5*tintA).toFixed(3)+")");
      }
      /* Mount Cinder */
      var mx=134*TILE,my=64.6*TILE;
      ctx.fillStyle="rgba(90,70,64,"+(.95*tintA).toFixed(3)+")";ctx.beginPath();
      ctx.moveTo(mx-4.6*TILE,my);ctx.lineTo(mx-.7*TILE,my-4.4*TILE);
      ctx.lineTo(mx+.7*TILE,my-4.4*TILE);ctx.lineTo(mx+4.6*TILE,my);
      ctx.closePath();ctx.fill();
      ctx.fillStyle="rgba(120,92,80,"+(.95*tintA).toFixed(3)+")";ctx.beginPath();
      ctx.moveTo(mx-.7*TILE,my-4.4*TILE);ctx.lineTo(mx+.7*TILE,my-4.4*TILE);
      ctx.lineTo(mx+1.8*TILE,my-1.6*TILE);ctx.lineTo(mx-.2*TILE,my-1.6*TILE);
      ctx.closePath();ctx.fill();
      ell(mx,my-4.4*TILE,.72*TILE,.2*TILE,"#e0452f");
      ell(mx,my-4.46*TILE,.44*TILE,.12*TILE,"#f28a4a");
      var lg=ctx.createRadialGradient(mx,my-4.4*TILE,2,mx,my-4.4*TILE,90);
      lg.addColorStop(0,"rgba(242,122,58,"+(.5+.18*Math.sin(t*2.2)).toFixed(3)+")");
      lg.addColorStop(1,"rgba(242,122,58,0)");
      ctx.fillStyle=lg;ctx.beginPath();ctx.arc(mx,my-4.4*TILE,90,0,6.283);ctx.fill();
      ctx.strokeStyle="rgba(240,122,58,.85)";ctx.lineWidth=3;ctx.lineCap="round";
      ctx.beginPath();ctx.moveTo(mx-.2*TILE,my-4.3*TILE);
      ctx.quadraticCurveTo(mx-.9*TILE,my-2.6*TILE,mx-1.7*TILE,my-.4*TILE);ctx.stroke();
      /* lava pool & hot spring */
      ell(137*TILE,68.4*TILE,3.2*TILE,2.2*TILE,"rgba(224,69,47,.88)");
      ell(137*TILE,68.4*TILE,2.3*TILE,1.5*TILE,"rgba(242,138,74,.9)");
      ell(136.4*TILE,68*TILE,1.1*TILE,.7*TILE,"rgba(255,224,138,.85)");
      ell(119*TILE,74.4*TILE,2.6*TILE,1.9*TILE,"rgba(140,220,230,.8)");
      ell(119*TILE,74.4*TILE,1.7*TILE,1.2*TILE,"rgba(220,250,252,.85)");
      TREES.forEach(function(tr){
        if(!tr.ember)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-56*tr.s,19*tr.s,8*tr.s,"rgba(240,190,140,"+(.75*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-44*tr.s,3.4,"#e0452f");
        circ(tx-9*tr.s,ty-38*tr.s,3,"#f28a4a");
      });
      ROCKS.forEach(function(r){
        if(!r.ember)return;
        var rx=(r.x+.5)*TILE,ry=(r.y+1)*TILE;
        ctx.fillStyle="#3a3438";ctx.beginPath();
        ctx.moveTo(rx-13*r.s,ry);ctx.lineTo(rx,ry-46*r.s);ctx.lineTo(rx+13*r.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(242,122,58,.9)";ctx.lineWidth=2.2;
        ctx.beginPath();ctx.moveTo(rx,ry-46*r.s);ctx.lineTo(rx+4*r.s,ry-18*r.s);ctx.stroke();
      });
      [[120,63,7],[120,70,7],[129,71,6]].forEach(function(b){
        R(b[0]*TILE,(b[1]+.4)*TILE,b[2]*TILE,6,"rgba(240,190,140,"+(.9*tintA).toFixed(3)+")");
      });
      drawDoorArch(t,132.5,66.4);
      /* drifting ash */
      ctx.fillStyle="rgba(240,220,200,.8)";
      for(var ai=0;ai<40;ai++){
        var ax2=((hash2(ai,5)*28+t*(.9+hash2(5,ai)))%28)+114;
        var ay2=((hash2(ai,11)*20+t*(1.1+hash2(11,ai)))%20)+59;
        circ(ax2*TILE,ay2*TILE,1.9,"rgba(240,220,200,.75)");
      }
      /* pepper garden */
      [[120,76],[121,77],[122,76],[121,76]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,7,"#58a84a");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,2.6,"#e0452f");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,2.6,"#f28a4a");
      });
    }
    COOK_FIRES.forEach(function(f){
      if(f.x===18&&f.y===8.6)return;      /* Bram's already burns */
      if(dist(f.x,f.y,P.x,P.y)<30)drawCookFire(f,t);
    });
    drawRivalShip(t);
    if(fishing){
      var bx=fishing.spot.x*TILE,by=fishing.spot.y*TILE;
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      ctx.beginPath();ctx.moveTo(P.x*TILE,P.y*TILE-26);
      ctx.quadraticCurveTo((P.x*TILE+bx)/2,Math.min(P.y*TILE,by)-44,bx,by-4);
      ctx.stroke();
      var bob=fishing.phase==="bite"?Math.sin(t*26)*3:Math.sin(t*3)*1.6;
      circ(bx,by-4+bob,4.4,"#e0452f");circ(bx,by-6.4+bob,2.4,"#ffffff");
      ctx.strokeStyle="rgba(255,255,255,.6)";ctx.lineWidth=2;
      ctx.beginPath();ctx.ellipse(bx,by+2,10+Math.sin(t*3)*3,4,0,0,6.283);ctx.stroke();
    }
  }else if(P.map==="kiln"){
    VENTS4.forEach(function(v){drawVent(v,t)});
    /* lava channels glow through the dark water */
    var kg=ctx.createRadialGradient(20*TILE,17.5*TILE,10,20*TILE,17.5*TILE,300);
    kg.addColorStop(0,"rgba(242,122,58,.20)");kg.addColorStop(1,"rgba(242,122,58,0)");
    ctx.fillStyle=kg;ctx.fillRect(0,0,40*TILE,30*TILE);
  }
};
/* ember on the foe sprites */
var _drawTideclamp4=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp4(e,t);
  if(e.kind!=="cinderclamp"&&e.kind!=="magmabrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.strokeStyle="rgba(242,122,58,.95)";ctx.lineWidth=2.4*s;ctx.lineCap="round";
  [[-18,-30,-6,-18],[0,-36,4,-20],[16,-30,8,-16]].forEach(function(p){
    ctx.beginPath();ctx.moveTo(x+p[0]*s,y+p[1]*s);
    ctx.lineTo(x+p[2]*s,y+p[3]*s);ctx.stroke();
  });
  ell(x,y-20*s,28*s,11*s,"rgba(90,70,64,.45)");
  circ(x-10*s,y-30*s,3*s,"#f28a4a");circ(x+12*s,y-27*s,2.6*s,"#e0452f");
};
var _drawWraith4=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="kilnwarden"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.8,1.8);ctx.translate(-wx,-wy);
    _drawWraith4(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="rgba(242,138,74,.8)";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,34,0,6.283);ctx.stroke();
    circ(x,y-58,7,"#f28a4a");circ(x,y-58,3.4,"#ffe08a");
    return;
  }
  _drawWraith4(e,t);
  if(e.kind!=="ashwing")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="rgba(240,190,140,.9)";
  [[-14,-34],[0,-42],[14,-34]].forEach(function(p){
    circ(ax+p[0]*s,ay+p[1]*s,3.2*s,"rgba(242,138,74,.95)");
  });
  ell(ax,ay-8*s,16*s,7*s,"rgba(90,70,64,.5)");
};
window.LEVIATHAN.version="wick-expansion-4";
})();
