/* Wick Expansion III, continued — crew, chart, and the cold water gate */
(function(){
"use strict";
function aff2(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function hasOrb2(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function crewCount(){return 1+(P.wrenJoined?1:0)+(P.marenJoined?1:0)+(P.q.tovaJoined?1:0)}
function frostUnlocked(){
  return P.shipTier>=3&&(P.enteredDeep||hasOrb2("umbral")||P.q.finale||P.q.visitedFrost);
}
var tovaNPC=npcs.filter(function(n){return n.name==="Tova Renn"})[0];

/* ---------- the fourth follower ---------- */
var _placeFollowers3=placeFollowers;
placeFollowers=function(){
  _placeFollowers3();
  if(P.q.tovaJoined&&tovaNPC){tovaNPC.x=P.x;tovaNPC.y=P.y+1.6}
};
var tovaShotCd=0;
var _updateFollower3=updateFollower;
updateFollower=function(dt){
  _updateFollower3(dt);
  if(!P.q.tovaJoined||P.mode!=="foot"||!tovaNPC)return;
  var n=tovaNPC;tovaShotCd-=dt;
  var dv=dirVec(P.dir);
  var tx=P.x-dv[0]*3.9-dv[1]*1.1,ty=P.y-dv[1]*3.9+dv[0]*1.1+.25;
  var dx=tx-n.x,dy=ty-n.y,d=Math.sqrt(dx*dx+dy*dy);
  if(d>15){n.x=tx;n.y=ty;d=0}
  n.moving=false;
  if(d>.55){
    var sp=clamp(d*2.2,1.9,5.4);
    moveEntity(n,dx/d*sp*dt,dy/d*sp*dt,.3,P.map);
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.moving=true;n.walkPh+=dt*sp*2.3;
  }
  var target=nearestEnemy(10.5);
  if(target&&tovaShotCd<=0){
    tovaShotCd=3.4;
    spawnProjectile(n.x,n.y-.8,target.x,target.y-.4,"aurora",
      Math.round(rand(8,13)),1,true);
    tone(880,.24,"sine",.04,1320);
  }
};
var _currentInteract3=currentInteract;
currentInteract=function(){
  var it=_currentInteract3();
  if(P.q.tovaJoined&&P.mode==="foot"&&tovaNPC&&dist(P.x,P.y,tovaNPC.x,tovaNPC.y)<2){
    if(!it||it.label.indexOf("Talk to Tova")===0)
      return{label:"Talk to Tova Renn — your crew",verb:"TALK",
        mx:tovaNPC.x,my:tovaNPC.y-1.5,fn:function(){talkTo(tovaNPC)}};
  }
  return it;
};

/* ---------- Frostmere dialogue & crew talk ---------- */
var _talkTo3=talkTo;
talkTo=function(n){
  var name=n.name;
  if(name==="Tova Renn"){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    var count=P.q.talk[name];
    if(!P.q.tovaJoined){
      if(P.q.braziers.length>=3){joinTovaScene();return}
      if(count===1){
        scene([
          {who:"Tova Renn",text:n.lines[0]},
          {who:"Tova Renn",text:n.lines[1],choice:[
            {label:"“Three braziers. Consider the channel open.”",
             effect:function(){aff2(name,2);return["“Dock road, north stones, south cove.” She counts them off on gloved fingers. “Frostclamps nest by the south one. Mind the spray — it's mostly ice, which is rude.”"]}},
            {label:"“What's in the Thawing Vault, Tova?”",
             effect:function(){aff2(name,1);return["“Sky-fire in a stone, and Mira's best blade. Four rune stones guard them: ice, tide, bell, aurora.” She shrugs. “The shore teaches the order to anyone who listens. Or reads the sign.”"]}},
            {label:"Wren: “We sail toward humming things. Interested?”",
             effect:function(){aff2(name,2);aff2("Wren Halloway",1);return["Tova looks at Wren, at Maren's lantern, at you. “A full crew's worth of humming, by the sound of it.” She smiles like weather changing. “Light my braziers, captain, and ask me again.”"]}}]}]);
      }else{
        showDialogue("Tova Renn — Rime-runner · Frostmere Reach",[
          "Braziers, captain: dock, north, south. "+P.q.braziers.length+" of 3 lit, and the channel is "+(P.q.braziers.length?"thinking about it.":"still thinking it over."),
          "Light all three and my skiff floats, the way home opens, and I owe the Gullwing a berth's worth of gratitude."]);
      }
      return;
    }
    var stage=P.q.finale&&P.q.vaultDone?
      ["Full crew, tuned deep, sky on fire politely. Captain, whatever shore is next, I want to be the one who charts the cold way there."]:
      P.q.vaultDone?
      ["Aurora in your sockets and rimeglass at your hip. The deep is going to have opinions about our colors, captain. Let it."]:
      P.map==="vault"?
      ["Ice, tide, bell, aurora. I can hear the stones holding their breath, captain. Sound them true."]:
      ["Rime channel behind us, whole sea ahead. She handles better with four, doesn't she? Ships notice a full crew. So does the weather."];
    if(count%3===0){
      showDialogue("Tova Renn — your crew",stage,function(){
        scene([{who:"Tova Renn",text:"She falls in on your weather side, the way rime-runners do. “Honestly, captain — cold water or dark water, which scares you more?”",choice:[
          {label:"“Dark. Cold at least tells you where it is.”",
           effect:function(){aff2(name,2);return["“Ha. Maren said you'd say that.” She bumps your shoulder. “Between her lantern and my braziers, we'll manage both.”"]}},
          {label:"“Neither, with a full crew.”",
           effect:function(){aff2(name,2);return["“Full crew.” She says it like a toast. “Four berths, four charts' worth of nerve. Alright, captain. Neither.”"]}},
          {label:"“The quiet water. It's listening.”",
           effect:function(){aff2(name,1);return["She goes quiet herself, considering. “...Yeah. The aurora does that too. Watches. Politely.” A pause. “We watch back. That's the arrangement.”"]}}]}]);
      });
    }else showDialogue("Tova Renn — your crew",stage);
    return;
  }
  if(name==="Hallvard Skerry"||name==="Mira Skerry"){
    var dx2=P.x-n.x,dy2=P.y-n.y;
    n.dir=Math.abs(dx2)>Math.abs(dy2)?(dx2>0?"right":"left"):(dy2>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    if(name==="Hallvard Skerry"){
      showDialogue("Hallvard Skerry — Trader · Rimewatch",
        P.q.tovaJoined?["Tova Renn, sailing with the Gullwing. The rime channel will miss her and the aurora will gossip. Trade fair, captain — she's family to half this shore.",
          "Rimeberries, elixirs, the Frostwarden coat. Shells and brass I buy glad."]:
        n.lines,
        function(){openShop("rimewatch")});
    }else{
      showDialogue("Mira Skerry — Smith · Rimewatch",
        P.q.vaultDone?["You sounded them true — ice, tide, bell, aurora. The rimeglass blade rings a half-note colder than the Choirblade, and now it's yours to keep in tune.",
          "Fold sea-ice into bell-metal and the metal complains in a higher key. Apparently so does the deep. Sail well, captain."]:
        n.lines);
    }
    return;
  }
  if(name==="Maren Quill"&&P.q.visitedFrost&&!P.q.finale){
    /* fall through to the proven Maren dialogue, but mark the regard */
    aff2(name,0);
  }
  _talkTo3(n);
};
function joinTovaScene(){
  scene([
    {who:"Tova Renn",text:"Three braziers lit and my skiff floating free. Captain, I owe the Gullwing a berth's worth of gratitude — and I'd rather pay it sailing than standing."},
    {who:"Tova Renn",text:"Fourth berth, if you'll have me. I chart the cold the way Maren charts the dark.",choice:[
      {label:"“Welcome aboard, rime-runner.”",
       effect:function(){aff2("Tova Renn",2);return["“Then Frostmere sails with you.” She shoulders her pack. “Full crew, captain. The sea just got smaller.”"]}},
      {label:"“The Gullwing has been listening for a fourth pair of hands.”",
       effect:function(){aff2("Tova Renn",2);return["“Ships do that.” She grins. “So does weather. Let's go and be listened to.”"]}}]}],
    function(){
      if(P.q.tovaJoined)return;
      P.q.tovaJoined=true;placeFollowers();SFX.level();
      toast("TOVA RENN JOINS THE CREW","Rime-runner of Frostmere. The party is four — a full crew at last.",6000);
      gainXp(18,P.x,P.y);updateObjective();updateHUD();
    });
}

/* ---------- Frostmere combat: kinds, Aurora Lance, sealed reliquary ---------- */
var FROST_KIND={
  frostclamp:{xp:30,gold:[18,34],name:"Frostclamp"},
  rimewraith:{xp:36,gold:[22,40],name:"Rime Wraith"},
  icebrute:{xp:52,gold:[34,58],name:"Iceback Brute"}
};
var _killEnemy3=killEnemy;
killEnemy=function(e){
  if(e.kind&&FROST_KIND[e.kind]){
    var k=FROST_KIND[e.kind];
    e.dead=28;SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#b8f2ff":"#7ab8d8",40,3.4,1,.1,-1.4);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(Math.random()<.45)addPickup(Math.random()<.5?"rimeberry":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+"+k.xp+" XP · the cold takes its own back");
    return;
  }
  _killEnemy3(e);
};
var _castSpell3=castSpell;
castSpell=function(){
  if(currentSpell()!=="aurora"){_castSpell3();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS.aurora;
  if(P.mp<o.mp){toast("Not enough MP for Aurora Lance","Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=.85;P.castAnimT=.45;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,24,1.9,.8,.08,-1.2);
  var target=nearestEnemy(11.5),dv=dirVec(P.dir);
  var tx=target?target.x:P.x+dv[0]*8,ty=target?target.y:P.y+dv[1]*8;
  if(target)P.dir=Math.abs(target.x-P.x)>Math.abs(target.y-P.y)?
    (target.x>P.x?"right":"left"):(target.y>P.y?"down":"up");
  spawnProjectile(P.x,P.y-.6,tx,ty-.4,"aurora",Math.round(rand(16,24))+P.lv,1.2,true);
  tone(1046,.4,"sine",.07,1568);
};
var _updateProjectiles3=updateProjectiles;
updateProjectiles=function(dt){
  var held=[];
  for(var i=projectiles.length-1;i>=0;i--){
    var p=projectiles[i];
    if(p.kind!=="aurora")continue;
    projectiles.splice(i,1);
    p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    spawnBurst(p.x,p.y,Math.random()<.5?"#8af5c8":"#b8a8f2",1,.35,.45,.07,-.4);
    var dead=p.life<=0||tileSolid(p.map,Math.floor(p.x),Math.floor(p.y));
    if(p.fromPlayer)enemies.forEach(function(e){
      if(dead||e.map!==p.map||e.hp<=0)return;
      if(dist(p.x,p.y,e.x,e.y-.4)<.85*e.scale){
        var d=Math.sqrt(p.vx*p.vx+p.vy*p.vy)||1;
        damageEnemy(e,p.dmg,p.vx/d,p.vy/d,p.knock,false);
        e.slowT=2.6;dmgNumber(e.x,e.y-2.2,"slowed","xp");
        if(P.hp<stats().maxHp)healPlayer(3);
        SFX.hit();dead=true;
      }
    });
    if(!dead)held.push(p);
  }
  _updateProjectiles3(dt);
  held.forEach(function(p){projectiles.push(p)});
};
var _openChest3=openChest;
openChest=function(c){
  if(c.loot.orb==="aurora"&&!P.q.vaultDone){
    SFX.deny();
    showDialogue("The Aurora reliquary",["No lock, no keyhole — four stone hollows in the lid, cold, wet, bell-shaped, and green. Ice, tide, bell, aurora. The rune stones are waiting."]);
    return;
  }
  _openChest3(c);
};

/* ---------- the rime current gate & a fuller crew's handling ---------- */
var FROST_GATE={x:126,y:97,r:24,tier:4,name:"Frostmere Reach",
  why:"The rime current sets her back like a hand on the bow. Past the Crown the chart is blank until the Deep has been heard — Maren charts the cold channel only for a crew that has stood in the Listening Deep."};
SEA_GATES.push(FROST_GATE);
var _seaLimits3=seaLimits;
seaLimits=function(){
  return[{minX:10,maxX:104,maxY:97},{minX:7,maxX:112,maxY:102},
         {minX:4.5,maxX:120,maxY:108},{minX:3.5,maxX:218.5,maxY:120.5}][P.shipTier];
};
/* gate radii reach past each landing's interact range, so a locked
   shore cannot be landed on by pushing through the pushback */
SEA_GATES[0].r=17;SEA_GATES[1].r=21;SEA_GATES[2].r=15;
var _updateSailing3=updateSailing;
updateSailing=function(dt){
  var gi=SEA_GATES.indexOf(FROST_GATE);
  if(frostUnlocked()&&gi>=0)SEA_GATES.splice(gi,1);
  if(!frostUnlocked()&&gi<0)SEA_GATES.push(FROST_GATE);
  var preX=ship.x,preY=ship.y;
  _updateSailing3(dt);
  SEA_GATES.forEach(function(g){
    if(P.shipTier>=g.tier)return;
    var dx=ship.x-g.x,dy=ship.y-g.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<g.r){
      var bx=clamp(g.x+dx/(d||1)*g.r,3.5,144.5),by=clamp(g.y+dy/(d||1)*g.r,g.tier>=11?14.5:55.5,120.5); /* margin gate keeps northern water */
      if(!shipCollides(bx,by)){ship.x=bx;ship.y=by}
      else{ship.x=preX;ship.y=preY}
      ship.speed*=.35;P.x=ship.x;P.y=ship.y;
    }
  });
  if(P.q.tovaJoined&&Math.abs(ship.speed)>1){
    /* a rime-runner's hands on the lines: she answers a touch quicker */
    var nx=ship.x+Math.cos(ship.heading)*ship.speed*.12*dt;
    var ny=ship.y+Math.sin(ship.heading)*ship.speed*.12*dt;
    if(!shipCollides(nx,ship.y))ship.x=nx;
    if(!shipCollides(ship.x,ny))ship.y=ny;
    P.x=ship.x;P.y=ship.y;
  }
};
var _landAt3=landAt;
landAt=function(sp){
  _landAt3(sp);
  if(sp.id==="frostmere")setTimeout(function(){
    if(!P.q.visitedFrost){
      P.q.visitedFrost=true;gainXp(16,P.x,P.y);
      toast("FROSTMERE REACH","Rimewatch, the Thawing Vault, and a rime-runner whose skiff is ice-locked.",6000);
      scene([
        {who:"Frostmere Reach",text:"Snow on the pines, smoke from Rimewatch, a frozen lake holding the sky's reflection hostage — and above it all, faint in daylight, the aurora rehearsing."},
        {who:"Maren Quill",text:"East-southeast, past the Crown, exactly where my chart used to go blank. Captain, we are sailing in the margin now."},
        {who:"Wren Halloway",text:"Trading post, smithy, vault under the north stones — and someone down by the dock who looks like she's been waiting for a ship with lanterns. Together, as always."}]);
      updateObjective();
    }
  },750);
};
var _updateObjective3=updateObjective;
updateObjective=function(){
  _updateObjective3();
  var q=P.q;
  if(q.visitedFrost&&!q.tovaJoined)
    setObjective("<b>Frostmere Reach:</b> light the <b>three braziers</b> — dock, north, south — to free Tova Renn's skiff ("+q.braziers.length+" / 3).");
  else if(q.tovaJoined&&!q.vaultDone&&P.map!=="vault")
    setObjective("A <b>full crew</b> at last. The <b>Thawing Vault</b> below Frostmere's north stones keeps the Aurora Orb — ice, tide, bell, aurora.");
  else if(P.map==="vault"&&!q.vaultDone)
    setObjective("The <b>Thawing Vault</b>: sound the four rune stones — <b>ice, tide, bell, aurora</b> ("+q.vault.length+" / 4).");
  else if(q.vaultDone&&q.tovaJoined)
    setObjective("Full crew, full colors: Wren, Maren, Tova, and a chart with no blank left in it. Sail on, captain — press <b>C</b> for the great chart.");
  else if((P.enteredDeep||q.finale)&&!q.visitedFrost&&P.shipTier>=3)
    setObjective("Maren has charted the <b>rime channel</b>: <b>Frostmere Reach</b> lies east-southeast, past the Crown. Press <b>C</b> for the great chart.");
};
var _updatePrompt3=updatePrompt;
updatePrompt=function(){
  _updatePrompt3();
  var label=null;
  if(P.map==="vault")label="The Thawing Vault";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,126,97)<17)
    label=dist(P.x,P.y,124,95)<8?"Rimewatch":"Frostmere Reach";
  else if(P.map==="world"&&P.mode==="sail"&&ship.x>108)label="The Rime Channel";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};

/* ---------- the great chart ---------- */
var DESTS=[
  {id:"gulvane",name:"Gulvane Harbor",x:45,y:30,rx:17,ry:12,color:"#7ac85e",
   known:function(){return true},visited:function(){return true},
   gate:"Home port",desc:"Inn, shops, Steamworks, and the shrine stones. The Gullwing's mooring and the crew's beginning."},
  {id:"whisperwood",name:"The Whisperwood",x:55,y:8,rx:30,ry:3.4,color:"#4e9442",
   known:function(){return true},visited:function(){return P.q.enteredRoot||P.y<11&&P.map==="world"},
   gate:"North road, on foot",desc:"Pinewatch camp, Bram Alder, mossbacks, and the Root Hollow below the old stones."},
  {id:"sothmere",name:"Sothmere Isle",x:26,y:84,rx:17,ry:13,color:"#8ad86a",
   known:function(){return true},visited:function(){return P.visitedIsland},
   gate:"Daylight water — no refit needed",desc:"Standing stones over the Drowned Undercroft. The Tide Orb hums in G below them."},
  {id:"gullrest",name:"Gull's Rest",x:14,y:64,rx:5.6,ry:4.3,color:"#f2d98a",
   known:function(){return P.visitedIsland||P.q.visitedGull},visited:function(){return P.q.visitedGull},
   gate:"West, in daylight water",desc:"One hermit, forty gulls, no bell. Sister Lowtide trades in shells and silence."},
  {id:"lantern",name:"Lantern Rock",x:96,y:66,rx:6,ry:5,color:"#ffe9a8",
   known:function(){return P.shipTier>=1||P.visitedLantern},visited:function(){return P.visitedLantern},
   gate:"Refit I — Storm Lantern Array",desc:"The east light and Maren Quill, who charts the water it can't reach."},
  {id:"vharune",name:"Vharune",x:88,y:88,rx:11.5,ry:9.5,color:"#e8a13a",
   known:function(){return P.shipTier>=2||P.visitedVharune},visited:function(){return P.visitedVharune},
   gate:"Refit II — Long-Range Fuel Tanks",desc:"Bell foundry, Sefra's stores, and the Sunken Choir below the south cliff."},
  {id:"hollow",name:"The Hollow Crown",x:58,y:99.5,rx:6.5,ry:4.6,color:"#9a7ae8",
   known:function(){return P.shipTier>=3||P.visitedHollow},visited:function(){return P.visitedHollow},
   gate:"Refit III — Boiler Mk II Engine",desc:"Seven stones holding a light the sea won't reflect. The portal to the Listening Deep."},
  {id:"frostmere",name:"Frostmere Reach",x:126,y:97,rx:14,ry:10,color:"#b8f2ff",
   known:function(){return frostUnlocked()},visited:function(){return P.q.visitedFrost},
   gate:"The rime channel — charted after the Listening Deep",
   desc:"Rimewatch, the Thawing Vault, and Tova Renn, rime-runner. East-southeast, past the Crown, under a rehearsing sky."}
];
var chartSel=null;
function chartSVG(){
  var W=740,H=620,sx=W/220,sy=H/124;
  function X(v){return (v*sx).toFixed(1)}function Y(v){return (v*sy).toFixed(1)}
  var out='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto;display:block;border-radius:8px" role="img" aria-label="Chart of the known sea">';
  out+='<defs><linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1">'
    +'<stop offset="0" stop-color="#2a7ab8"/><stop offset=".55" stop-color="#1f5e96"/>'
    +'<stop offset="1" stop-color="#173e66"/></linearGradient></defs>';
  out+='<rect width="'+W+'" height="'+H+'" fill="url(#seaG)"/>';
  for(var i=0;i<70;i++){
    var hx=hash2(i,7)*W,hy=hash2(7,i)*H;
    out+='<path d="M'+hx.toFixed(0)+' '+hy.toFixed(0)+' q7 -4 14 0" stroke="rgba(190,230,255,.35)" fill="none" stroke-width="1.6"/>';
  }
  out+='<rect x="'+X(6)+'" y="'+Y(4)+'" width="'+X(100)+'" height="'+Y(48)
    +'" rx="26" fill="#7ac85e" fill-opacity=".35"/>';
  /* the roads */
  var routes=[[[45,50],[42,83]],[[45,50],[15,64]],[[45,50],[55,72]],
    [[55,72],[42,83]],[[64,50],[89,65]],[[94,71],[87,82]],
    [[55,72],[75,90]],[[75,90],[86,88]],[[55,72],[58,94]],
    [[40,92],[55,100]],[[102,68],[108,68]],[[64,99],[64,103]]];
  routes.forEach(function(r){
    out+='<line x1="'+X(r[0][0])+'" y1="'+Y(r[0][1])+'" x2="'+X(r[1][0])+'" y2="'+Y(r[1][1])
      +'" stroke="rgba(255,224,138,.8)" stroke-width="2.6" stroke-linecap="round"/>';
  });
  DESTS.forEach(function(d){
    var known=d.known(),vis=d.visited();
    out+='<ellipse cx="'+X(d.x)+'" cy="'+Y(d.y)+'" rx="'+X(d.rx)+'" ry="'+Y(d.ry)+'" fill="'
      +(known?d.color:"rgba(160,190,215,.28)")+'" fill-opacity="'+(known?.92:.55)
      +'" stroke="'+(vis?"#ffe08a":"rgba(255,248,230,.75)")+'" stroke-width="'+(vis?3:1.6)
      +'" '+(known?"":'stroke-dasharray="5 5"')+'/>';
    var label=known?d.name:"Uncharted water";
    out+='<text x="'+X(d.x)+'" y="'+(Y(d.y-0.4))+'" text-anchor="middle" font-family="Cinzel,serif" '
      +'font-weight="800" font-size="'+(d.id==="whisperwood"?17:20)+'" fill="#12314e" '
      +'stroke="rgba(255,248,230,.85)" stroke-width="3" paint-order="stroke">'
      +(vis?"⚓ ":"")+label+'</text>';
    if(!known){
      var shortGate={gullrest:"west coast road — open",lantern:"Expedition I — lanterns for the dark road",
        vharune:"Expedition II — bridge stores",hollow:"Expedition III — Mk II pumps",
        frostmere:"east causeway washed out"}[d.id]||d.gate;
      out+='<text x="'+X(d.x)+'" y="'+Y(d.y+3.1)+'" text-anchor="middle" font-size="16" '
        +'font-weight="700" fill="#eaf7ff" stroke="rgba(10,40,70,.75)" stroke-width="3" '
        +'paint-order="stroke">'+shortGate+'</text>';
    }
  });
  /* compass */
  out+='<g transform="translate(688,52)"><circle r="30" fill="rgba(16,44,84,.55)" stroke="#f2cd72" stroke-width="2"/>'
    +'<path d="M0 -26 L6 0 L0 26 L-6 0 Z" fill="#ffe08a"/><path d="M-26 0 L0 -6 L26 0 L0 6 Z" fill="rgba(255,224,138,.6)"/>'
    +'<text y="-36" text-anchor="middle" font-family="Cinzel,serif" font-weight="800" font-size="16" fill="#fff3d0">N</text></g>';
  /* the Gullwing at home, and the captain on the roads */
  if(P.map==="world"){
    out+='<g transform="translate('+X(P.x)+','+Y(P.y)+')">'
      +'<circle r="8" fill="#fff3d0" stroke="#12314e" stroke-width="2.4"/>'
      +'<circle r="3" fill="#12314e"/></g>'
      +'<text x="'+X(P.x)+'" y="'+Y(P.y-2.2)+'" text-anchor="middle" font-size="16" '
      +'font-weight="800" fill="#fff3d0" stroke="rgba(10,40,70,.8)" stroke-width="3" paint-order="stroke">YOU</text>';
    out+='<g transform="translate('+X(ship.x)+','+Y(ship.y)+')">'
      +'<circle r="11" fill="none" stroke="#ffe08a" stroke-width="2.4"/>'
      +'<path d="M-7 4 L7 4 L4 9 L-4 9 Z" fill="#7a4a28"/><path d="M0 4 L0 -9 L7 3 Z" fill="#fff6e0"/></g>'
      +'<text x="'+X(ship.x)+'" y="'+Y(ship.y-2.4)+'" text-anchor="middle" font-size="16" '
      +'font-weight="800" fill="#ffe08a" stroke="rgba(10,40,70,.8)" stroke-width="3" paint-order="stroke">GULLWING</text>';
  }
  out+='</svg>';
  return out;
}
function renderChart(body){
  var html='<div class="slotlabel">The great chart — Maren\'s hand, Tova\'s cold margins</div>'
    +chartSVG()
    +'<p class="flavor">⚓ marks a town you have walked into. Solid lines are the roads; dashed shores are charted but their causeways are washed out — the note beneath each is what the crew still needs. The Gullwing\'s mark rests in her harbor bay; yours rides the roads.</p>';
  DESTS.forEach(function(d){
    var known=d.known(),vis=d.visited();
    html+='<div class="row"><div class="icon">'+iconSVG(vis?"ship":"moon",known?d.color:"#7a9ab0")+'</div>'
      +'<div class="grow"><div class="nm">'+(known?d.name:"Uncharted water")
      +' <span style="color:#a8dcf5;font-size:12px">'+(vis?"· visited":known?"· charted":"· "+d.gate)+'</span></div>'
      +'<div class="ds">'+(known?d.desc:"The chart is left blank here, on purpose. "+d.gate+".")+'</div></div>'
      +'<button class="rowbtn" data-chart="'+d.id+'">'+(chartSel===d.id?"READING":"READ")+'</button></div>';
    if(chartSel===d.id)
      html+='<p class="flavor" style="margin:2px 4px 10px"><b style="color:#ffe08a">'
        +(known?d.name:"Uncharted water")+'.</b> '+(known?d.desc:"Blank, for now.")
        +' <b style="color:#ffe08a">Passage:</b> '+d.gate+'.'
        +(vis?" You have stood on this shore.":known?" Charted, but not yet visited.":"")+'</p>';
  });
  html+='<p class="flavor">Crew: '+crewCount()+' / 4 · Expedition fittings '+P.shipTier+' / 3 · '
    +shipLocation()+'.</p>';
  body.innerHTML=html;
  body.querySelectorAll("[data-chart]").forEach(function(b){
    b.addEventListener("click",function(){
      chartSel=chartSel===b.dataset.chart?null:b.dataset.chart;
      SFX.blip();renderMenu();
    });
  });
}
var tabsEl3=document.querySelector(".tabs");
if(tabsEl3){
  var ct=document.createElement("button");
  ct.className="tab";ct.dataset.tab="chart";ct.textContent="CHART";
  tabsEl3.appendChild(ct);
  ct.addEventListener("click",function(){audio();SFX.blip();openMenu("chart")});
}
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if((e.key==="c"||e.key==="C")&&P.started&&!uiOpen){audio();openMenu("chart")}
});
var _renderMenu3=renderMenu;
renderMenu=function(){
  if(menuTab==="chart"){renderChart($("tabBody"));return}
  _renderMenu3();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="status"||menuTab==="journal"){
    body.innerHTML=body.innerHTML.replace(
      new RegExp((1+(P.wrenJoined?1:0)+(P.marenJoined?1:0))+" / 4","g"),
      crewCount()+" / 4");
  }
  if(menuTab==="crew"){
    var rows=body.querySelectorAll(".row");
    for(var i=rows.length-1;i>=0;i--){
      if(rows[i].textContent.indexOf("empty berth")>=0){
        if(P.q.tovaJoined){
          rows[i].innerHTML='<div class="icon">'+iconSVG("moon","#b8f2ff")+'</div>'
            +'<div class="grow"><div class="nm">Tova Renn · Lv '+P.lv+'</div>'
            +'<div class="ds">Rime-runner of Frostmere Reach. Charts the cold, shoots aurora-sparks, and makes the Gullwing answer quicker. A full crew at last.</div></div>';
        }else if(frostUnlocked()){
          rows[i].querySelector(".ds").textContent=
            "A rime-runner on Frostmere Reach, east-southeast past the Crown, is waiting for a ship with lanterns and a crew that has heard the Deep.";
        }
        break;
      }
    }
  }
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(P.q.visitedFrost)extra.push("Made port at <b>Frostmere Reach</b>, under the rehearsing sky.");
    if(P.q.tovaJoined)extra.push("<b>Tova Renn</b>, rime-runner, took the fourth berth. A full crew at last.");
    if(P.q.vaultDone)extra.push("Sounded the <b>four rune stones</b> of the Thawing Vault — ice, tide, bell, aurora.");
    if(hasOrb2("aurora"))extra.push("Claimed the <b>Aurora Orb</b>, sky-fire in a stone.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var aff=P.q.aff["Tova Renn"]||0;
    if(aff){
      var folkLabel=null;
      labels.forEach(function(l){if(l.textContent.indexOf("regard")>=0)folkLabel=l});
      if(folkLabel){
        var row=document.createElement("div");row.className="heartRow";
        var hearts="";for(var h=0;h<5;h++)hearts+=h<Math.min(5,aff)?"♥":"♡";
        row.innerHTML="<span>Tova Renn</span><b>"+hearts+"</b>";
        var next=folkLabel.nextSibling;
        if(next&&next.classList&&next.classList.contains("empty"))
          next.parentNode.replaceChild(row,next);
        else folkLabel.parentNode.insertBefore(row,folkLabel.nextSibling);
      }
    }
  }
};
window.LEVIATHAN.chartDests=DESTS;
window.LEVIATHAN.frostUnlocked=frostUnlocked;
window.LEVIATHAN.version="wick-expansion-3";
})();
