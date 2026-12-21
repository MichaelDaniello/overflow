/* Leviathan game script 014 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion III, continued — day & night, ships at sea, deck banter */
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
function frostUnlocked(){
  return P.shipTier>=3&&(P.enteredDeep||hasOrb2("umbral")||P.q.finale||P.q.visitedFrost);
}
var tovaNPC=npcs.filter(function(n){return n.name==="Tova Renn"})[0];

var hudStyle3=document.createElement("style");
hudStyle3.textContent="#goldrow{flex-wrap:wrap}#clockLabel{flex-basis:100%}"+
  "#objective{top:calc(152px + env(safe-area-inset-top,0px))}"+
  "@media (max-width:560px){#chartBtn{padding:8px 10px}#chartBtn span{display:none}}";
document.head.appendChild(hudStyle3);
/* ---------- day & night ---------- */
function sunElev(){return Math.sin((P.q.dayT-.25)*Math.PI*2)}
function darkness(){return clamp(-sunElev(),0,1)}
function phaseName(){
  var t=P.q.dayT;
  if(t<.21||t>=.83)return"Night";
  if(t<.30)return"Dawn";
  if(t<.44)return"Morning";
  if(t<.58)return"Midday";
  if(t<.72)return"Afternoon";
  return"Dusk";
}
function clockText(){
  var mins=Math.floor(P.q.dayT*24*60),h=Math.floor(mins/60),m=mins%60;
  var hh=h%12;if(hh===0)hh=12;
  return (darkness()>.35?"☾ ":"☀ ")+phaseName()+" · "+hh+":"+(m<10?"0":"")+m+(h<12?" am":" pm");
}
var _ensureHUD3=ensureHUD;
ensureHUD=function(){
  _ensureHUD3();
  if(!$("clockLabel")&&$("goldrow")){
    var sp=document.createElement("span");sp.id="clockLabel";
    sp.style.color="#aee6ff";$("goldrow").appendChild(sp);
  }
  if(!$("chartBtn")&&$("topbtns")){
    var b=document.createElement("button");
    b.className="hudbtn";b.id="chartBtn";b.type="button";
    b.setAttribute("aria-label","Open the great chart");
    b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.5 5.5L13 13l-5.5 2.5L10 10z"/></svg><span>CHART</span>';
    $("topbtns").insertBefore(b,$("menuBtn"));
    b.addEventListener("click",function(){audio();if(P.started)openMenu("chart")});
  }
  var kh=$("keysHint");
  if(kh&&kh.textContent.indexOf("chart")<0)kh.textContent+=" · C chart";
  updateHUD();
};
var _updateHUD3=updateHUD;
updateHUD=function(){
  _updateHUD3();
  var c=$("clockLabel");if(c)c.textContent=clockText();
};
var startCard3=$("startCard");
if(startCard3){
  var ctl=startCard3.querySelector(".controls");
  if(ctl&&ctl.textContent.indexOf("chart")<0)
    ctl.innerHTML+=" &nbsp;·&nbsp; C great chart";
}
var _fadeRest3=fadeRest;
fadeRest=function(){_fadeRest3();P.q.dayT=.31;updateHUD()};
var _faintPlayer3=faintPlayer;
faintPlayer=function(){P.q.dayT=.32;_faintPlayer3()};

/* ---------- ships at sea ---------- */
var ENC_TYPES=[
  {id:"merchant",name:"the Brine Ledger",sail:"#f2d98a",hull:"#6e5238",weight:3},
  {id:"fisher",name:"the Little Bell",sail:"#a8d8e8",hull:"#4a6e7e",weight:3},
  {id:"mail",name:"the Gull Post",sail:"#ffffff",hull:"#8a4a3a",weight:2},
  {id:"privateer",name:"the Polite Knife",sail:"#3a3a4e",hull:"#2a2a34",weight:2}
];
var enc=null,encTimer=42,banterTimer=58,unlockAnnounced=false;
function spawnEncounter(forceId){
  var type=null;
  if(forceId)type=ENC_TYPES.filter(function(t){return t.id===forceId})[0];
  if(!type){
    var bag=[];ENC_TYPES.forEach(function(t){for(var i=0;i<t.weight;i++)bag.push(t)});
    type=bag[Math.floor(Math.random()*bag.length)];
  }
  var a=ship.heading+rand(-.75,.75);
  var x=clamp(ship.x+Math.cos(a)*21,5,143),y=clamp(ship.y+Math.sin(a)*21,57,119);
  if(sailingSolid(x,y)||sailingSolid((x+ship.x)/2,(y+ship.y)/2)){encTimer=9;return null}
  enc={type:type,x:x,y:y,heading:Math.atan2(ship.y-y,ship.x-x),
       speed:4.4,triggered:false,leaving:false,leaveA:0};
  toast("A sail on the water","Wren, from the bow: “"+type.name+", captain. Coming to say hello, one way or another.”",4600);
  tone(660,.5,"sine",.06,880);
  return enc;
}
function resolveEncounter(){
  if(!enc)return;
  enc.leaving=true;
  enc.leaveA=Math.atan2(enc.y-ship.y,enc.x-ship.x)+rand(-.4,.4);
  encTimer=rand(80,130);
}
function encounterScene(){
  var t=enc.type;P.q.encounters++;
  var done=function(){resolveEncounter();updateObjective();updateHUD()};
  if(t.id==="merchant"){
    var shells=P.inv.shell;
    scene([
      {who:"The Brine Ledger",text:"A broad-beamed trader heaves to alongside, lanterns lit whatever the hour. Her captain leans on the rail with a ledger already open. “Gullwing! Trade, captain? Brass gears, elixirs — and I buy spiral shells at a collector's price.”",choice:[
        {label:"Buy a Brass Gear (◆30)"+(P.gold<30?" — not enough gold":""),
         effect:function(){
           if(P.gold<30)return["“No gold, no gear, no hard feelings.” She closes the ledger an inch. “The sea provides, eventually.”"];
           P.gold-=30;P.inv.gear++;SFX.coin();updateHUD();
           return["“Pleasure.” The gear comes across on a rope, still warm from her boiler room. Tomas will fit it for ◆20 of refit work, or Ondine will buy it — your call, captain.”"]}},
        {label:"Buy a Tide Elixir (◆70)"+(P.gold<70?" — not enough gold":""),
         effect:function(){
           if(P.gold<70)return["“Elixirs are dear and so am I.” A shrug, not unkind. “Come back flush, captain.”"];
           P.gold-=70;P.inv.elixir++;SFX.coin();updateHUD();
           return["The elixir crosses in a padded sling, corked with a prayer. “Bottled at high tide. Mind it doesn't dream too loud in your satchel.”"]}},
        {label:shells?"Sell "+shells+" spiral shell"+(shells>1?"s":"")+" (◆"+(shells*32)+")":"“No shells today. Fair winds.”",
         effect:function(){
           if(!shells)return["“Fair winds, Gullwing.” The Ledger's sails fill, and her lanterns dwindle astern like a small, polite town.”"];
           var pay=shells*32;P.inv.shell=0;gainGold(pay,P.x,P.y);SFX.coin();updateHUD();
           return["She lines the shells up by size, then by mood, exactly as Ondine does. “Collectors in the far biomes pay silly money for a perfect spiral. ◆"+pay+", captain, and my thanks.”"]}}]}],
      done);
  }else if(t.id==="fisher"){
    scene([
      {who:"The Little Bell",text:"A Vharune fishing boat, bell at her mast ringing soft over the swell. Her crew waves a net, a kettle, and what might be a starfruit. “Gullwing! Kettle's on. News for news, captain?”",choice:[
        {label:"Trade news of the shore for news of the sea.",
         effect:function(){
           P.inv.starfruit++;aff2("Wren Halloway",1);updateHUD();
           return["You tell them of bells rung true and lights that don't reflect; they tell you the rime channel runs cold past the Crown, that lamps lit at dusk keep the listening dark polite, and press a starfruit on you for the telling. “For the crew,” they insist. (+1 Starfruit)"]}},
        {label:"Share a Harbor Loaf ("+P.inv.bread+" in satchel).",
         effect:function(){
           if(P.inv.bread<1)return["Your satchel is loaf-less. They share their kettle anyway, because fisherfolk are better than most of us. The tea tastes of salt and kindness."];
           P.inv.bread--;P.inv.rimeberry+=2;updateHUD();
           return["Fenna's loaf for a handful of Frostmere rimeberries, still cold from their ice-box. “Picked frozen, eaten thawing,” the youngest says. “Sweet, then cold, then sweet again. Like the sea.” (+2 Rimeberries)"]}},
        {label:"“Fair winds — we're for the far shore.”",
         effect:function(){return["“Far shore, far luck!” The Little Bell's bell rings you off, once, above water. Wren waves until they're a sail, then a speck, then a story.”"]}}]}],
      done);
  }else if(t.id==="mail"){
    scene([
      {who:"The Gull Post",text:"The mail packet comes alongside in a flurry of gulls and canvas, and a post-runner swings a sealed packet across on a line. “Gullwing! Letters from Gulvane, captain — the town writes to its own.”",choice:[
        {label:"Open the packet on deck, crew gathered.",
         effect:function(){
           P.inv.tonic++;aff2("Mother Hessa",1);aff2("Tomas Vane",1);updateHUD();
           return["Hessa's hand: 'Eat something. Beds are made. The bell under the water rang in tune last Tuesday and I am choosing to find that comforting.' Tomas's, grease-penciled: 'Boiler sings in G. Crew of four soon, eh? Machinery notices.' A tonic, wrapped in both letters like a bookmark. (+1 Tonic)"]}},
        {label:"Save it for a quiet anchorage.",
         effect:function(){aff2("Maren Quill",1);
           return["Maren tucks the packet into the chart drawer, unopened, like a held note. “For the first quiet night,” she says. “Some letters are provisions.”"]}}]}],
      done);
  }else{
    var crew=1+(P.wrenJoined?1:0)+(P.marenJoined?1:0)+(P.q.tovaJoined?1:0);
    scene([
      {who:"The Polite Knife",text:"A lean privateer slides out of the swell with her lanterns hooded and her manners impeccable. “Gullwing. A toll for these waters, captain — ◆60, and we shall pretend this was a social call.”",choice:[
        {label:"Pay the toll (◆60)"+(P.gold<60?" — not enough gold":""),
         effect:function(){
           if(P.gold<60)return["“Empty pockets and a full crew.” Her captain studies your lanterns, your crew, your nerve — and bows. “Another time, Gullwing. Sail interestingly.”"];
           P.gold-=60;updateHUD();
           return["Coins cross in a weighted bag. “A pleasure doing business with a captain who can count.” The Knife sheers away, lanterns unhooding like eyes opening.”"]}},
        {label:"Fight them off — full crew, full colors.",
         effect:function(){
           var power=stats().atk+crew*4+P.lv*2;
           var dmg=Math.max(2,Math.round(rand(14,26)-power*.28));
           P.hp=Math.max(1,P.hp-dmg);SFX.clamp(1);noiseSfx(.5,.14,600);
           var loot=Math.round(rand(70,130));
           gainGold(loot,P.x,P.y);gainXp(22,P.x,P.y);updateHUD();
           return["Sling-stones, frost-sparks"+(P.q.tovaJoined?", aurora-light":"")+" and a sword that rings in G — the Polite Knife discovers the Gullwing's crew is neither polite nor alone. She breaks off trailing canvas and dignity. (-"+dmg+" HP, +◆"+loot+" in salvage and strongboxes)"]}},
        {label:"Run for it — "+(P.shipTier>=2?"her tanks and boiler will tell":"a tired boiler against a lean hull"),
         effect:function(){
           if(P.shipTier>=2||P.q.tovaJoined){
             gainXp(10,P.x,P.y);
             return["The Gullwing gathers way like she was insulted personally. "+(P.q.tovaJoined?"Tova calls the channel like she's reading print. ":"")+"The Knife's hooded lanterns shrink astern. Wren, breathless: “We are SO telling Tomas about that.”"]};
           var dmg2=Math.round(rand(6,12));
           P.hp=Math.max(1,P.hp-dmg2);updateHUD();SFX.hurt();
           return["She's faster, and her parting shot is a grapnel through the rail and a boarding scuffle Wren ends with a sling-stone and strong language. The Knife takes nothing but paint — and leaves you the lesson. (-"+dmg2+" HP) Refits, captain. Refits."]}}]}],
      done);
  }
}
function tickEncounter(dt){
  if(enc){
    var d=dist(enc.x,enc.y,ship.x,ship.y);
    if(enc.leaving){
      enc.heading=enc.leaveA;enc.speed=lerp(enc.speed,5.4,dt);
      enc.x+=Math.cos(enc.heading)*enc.speed*dt;
      enc.y+=Math.sin(enc.heading)*enc.speed*dt;
      if(d>36)enc=null;
      return;
    }
    if(d>7){
      var want=Math.atan2(ship.y-enc.y,ship.x-enc.x);
      var diff=((want-enc.heading)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
      enc.heading+=clamp(diff,-dt*1.4,dt*1.4);
      enc.x+=Math.cos(enc.heading)*enc.speed*dt;
      enc.y+=Math.sin(enc.heading)*enc.speed*dt;
    }else{
      enc.speed=lerp(enc.speed,0,dt*1.5);
      enc.x+=Math.cos(enc.heading)*enc.speed*dt;
      enc.y+=Math.sin(enc.heading)*enc.speed*dt;
    }
    if(d<6.8&&!enc.triggered&&P.mode==="sail"&&!uiOpen){
      enc.triggered=true;ship.speed*=.25;
      encounterScene();
    }else if(d>36){
      enc=null;encTimer=rand(45,80);
      toast("The sail dwindles astern","Whatever they wanted, the sea keeps it.");
    }
    return;
  }
  if(P.mode!=="sail"||P.map!=="world"||Math.abs(ship.speed)<2.2)return;
  var nearLanding=LANDINGS.some(function(sp){
    return dist(ship.x,ship.y,sp.shipX,sp.shipY)<13});
  if(nearLanding)return;
  encTimer-=dt;
  if(encTimer<=0)spawnEncounter();
}

/* ---------- deck banter ---------- */
function banterScene(){
  var q=P.q,idx=q.banter%9;q.banter++;
  var maren=P.marenJoined,tova=q.tovaJoined,night=darkness()>.35;
  var lines=null;
  if(night&&!q.scenes.nightsea){
    q.scenes.nightsea=true;
    lines=[
      {who:"Night at sea",text:"The lamps come up one by one — bow lanterns, cabin glow, Maren's spare light at the rail — and the dark water turns polite around the hull."},
      {who:"Wren Halloway",text:"Sef the Lamplighter would approve. A lit ship is the crew saying: we hear you, deep, and we're awake."},
      {who:maren?"Maren Quill":"Wren Halloway",text:maren?
        "Eleven years I kept a light for other people's ships. Sailing inside the light is better. Chart that, captain.":
        "Somewhere east there's a keeper charting this exact dark from a tower. Wonder if she's written us in yet."}];
  }else if(idx===0){
    lines=[
      {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: dry. Captain: alive. By Gullwing standards we're thriving."},
      {who:maren?"Maren Quill":"Wren Halloway",text:maren?
        "Weather: fair, with opinions later. Water: dark in the honest places, darker in the interesting ones.":
        "Weather: fair, with opinions later. Sothmere first, then whatever the dark is keeping."}];
  }else if(idx===1){
    lines=[
      {who:maren?"Maren Quill":"Wren Halloway",text:maren?
        "I drew this stretch of water from the tower for eleven years. From the deck it has... texture. Gulls with agendas. A current that hums.":
        "Your predecessor circled Sothmere and wrote 'don't go alone.' Best advice anyone ever left in a chart drawer."},
      {who:"Wren Halloway",text:"Together, as always. It's not just a saying, captain. It's the whole navigation system."}];
  }else if(idx===2){
    lines=[
      {who:"The Gullwing",text:"The boiler hums in G under the deck, steady as a church bell, and the wake braids itself astern like it's keeping time."},
      {who:"Wren Halloway",text:"Tomas hears that in his sleep, I swear. Machinery notices a crew, he says. She's noticed us."}];
  }else if(idx===3&&tova){
    lines=[
      {who:"Tova Renn",text:"Rime channel taught me one thing, captain: cold water and dark water are the same water, just dressed for different weather."},
      {who:"Maren Quill",text:"And a full crew dresses for both. Lanterns, braziers, and Wren's sling. The sea doesn't stand a chance of surprising us politely."},
      {who:"Wren Halloway",text:"Four berths, four charts' worth of nerve. Say it with me, captain: together, as always."}];
  }else if(idx===4){
    lines=[
      {who:"Wren Halloway",text:"Honest question, captain. When the chart runs out — and it will, Maren's margins are getting ambitious — what do we write in the blank?",choice:[
        {label:"“Whatever we find. Together.”",
         effect:function(){aff2("Wren Halloway",2);if(maren)aff2("Maren Quill",1);
           return["Wren grins into the wind. “Together. It's already written, then. The rest is just geography.”"]}},
        {label:"“'Here be listening.'”",
         effect:function(){aff2("Wren Halloway",1);
           return["“The old chartmakers wrote 'here be monsters.'” She considers the water. “Ours is more accurate. And ruder.”"]}},
        {label:"“Leave it blank a little longer.”",
         effect:function(){if(maren)aff2("Maren Quill",2);aff2("Wren Halloway",1);
           return[maren?"Maren, from the chart table: “A captain after my own heart. Blank, then. For now.”":
             "“Blank, then. For now.” Wren watches the horizon like it owes her a secret."]}}]}];
  }else if(idx===5){
    lines=[
      {who:maren?"Maren Quill":"Wren Halloway",text:maren?
        "Sothmere hums in G, Vharune rings under water, the Crown holds a light the sea won't reflect"+(tova?", and Frostmere's sky catches fire politely":"")+". I charted all of it and sailed none of it. Past tense, captain. Past tense.":
        "Beach crabs, standing stones, a ship with debts. Remember when that was the whole voyage? Simpler times. Worse boiler."},
      {who:"Wren Halloway",text:"And we're just getting started. Other shores, other charts. The deep is listening back now — let's give it something worth hearing."}];
  }else if(idx===6&&tova){
    lines=[
      {who:"Tova Renn",text:"Hallvard counts fingers before gold. Mira folds ice into bell-metal. Sister Lowtide keeps the quiet. We collect shore-keepers, captain."},
      {who:"Wren Halloway",text:"And every one of them sends us back out better than we came in. That's not a crew, that's a conspiracy of kindness."}];
  }else if(idx===7){
    lines=[
      {who:"Wren Halloway",text:"Gulls astern, kettle on, "+(night?"lamps lit":"sun doing its best")+". If Leviathan is listening, captain, it can listen to this: we're fed, we're afloat, and we're coming to see."},
      {who:maren?"Maren Quill":"Wren Halloway",text:maren?
        "Politely, though. We listen back politely. That's the whole arrangement with the deep.":
        "Politely, though. That's the arrangement. We listen back politely."}];
  }else{
    lines=[
      {who:"The chart table",text:"Coastlines in Maren's careful hand"+(tova?", cold margins in Tova's":"")+", and past them, honest blank — smaller every voyage."},
      {who:"Wren Halloway",text:"Press C and look at it sometime, captain. The great chart. We're filling in the world one shore at a time."}];
  }
  scene(lines);
}
function tickBanter(dt){
  if(P.mode!=="sail"||P.map!=="world"||Math.abs(ship.speed)<1.5)return;
  if(enc&&dist(enc.x,enc.y,ship.x,ship.y)<15)return;
  banterTimer-=dt;
  if(banterTimer<=0){
    banterTimer=rand(75,115);
    banterScene();
  }
}

/* ---------- the tick: time, encounters, banter, the rime channel ---------- */
var clockAcc=0;
var _updatePlayer3=updatePlayer;
updatePlayer=function(dt){
  _updatePlayer3(dt);
  if(!P.started)return;
  P.q.dayT=(P.q.dayT+dt/420)%1;             /* a full day in seven minutes */
  clockAcc+=dt;
  if(clockAcc>1){clockAcc=0;updateHUD()}
  tickEncounter(dt);
  if(!uiOpen)tickBanter(dt);
  if(!unlockAnnounced&&frostUnlocked()&&!P.q.visitedFrost&&P.map==="world"&&!uiOpen){
    unlockAnnounced=true;
    if(!P.q.scenes.rimechannel){
      P.q.scenes.rimechannel=true;
      scene([
        {who:P.marenJoined?"Maren Quill":"Wren Halloway",text:P.marenJoined?
          "Captain. The rime current past the Crown — I've been watching it since we stood in the Deep. It runs cold, but it runs true now. East-southeast: Frostmere Reach. Rimewatch, a thawing vault, and a sky that catches fire politely.":
          "Captain — past the Crown, east-southeast, the water changes color. Cold channel, clear running. Whatever the Deep did to the chart, there's a shore out there now: Frostmere Reach."},
        {who:"Wren Halloway",text:"New shore, new crew berth still empty, and the great chart has a fresh margin. Press C and look, captain. Then let's go and fill it in."}],
        function(){updateObjective()});
    }
  }
  /* fireflies and owls, after dark */
  if(darkness()>.4&&P.map==="world"&&P.mode==="foot"&&Math.random()<dt*2.2){
    spawnBurst(P.x+rand(-5,5),P.y+rand(-3.5,3.5),"#f2e29a",1,.3,1.4,.05,-.25);
  }
  if(darkness()>.5&&Math.random()<dt*.02)tone(392,.6,"sine",.025,330);
};

/* ---------- drawing: Frostmere, braziers, runes, the other ship, night ---------- */
function drawBrazier(b,t){
  var x=b.x*TILE,y=b.y*TILE,lit=P.q.braziers.indexOf(b.id)>=0;
  ell(x,y+8,20,6,"rgba(20,50,70,.35)");
  R(x-4,y-16,8,22,"#4a5468");
  ctx.fillStyle="#6e7a88";ctx.beginPath();
  ctx.moveTo(x-17,y-16);ctx.lineTo(x+17,y-16);ctx.lineTo(x+10,y-4);ctx.lineTo(x-10,y-4);
  ctx.closePath();ctx.fill();
  if(lit){
    var fl=Math.sin(t*11+b.x)*3.4;
    ctx.fillStyle="#e07a3a";ctx.beginPath();
    ctx.moveTo(x-10,y-15);ctx.quadraticCurveTo(x-4,y-34+fl,x,y-44-fl);
    ctx.quadraticCurveTo(x+5,y-32-fl,x+10,y-15);ctx.closePath();ctx.fill();
    ctx.fillStyle="#8af5c8";ctx.beginPath();
    ctx.moveTo(x-5,y-15);ctx.quadraticCurveTo(x,y-28-fl,x+5,y-15);ctx.closePath();ctx.fill();
    var g=ctx.createRadialGradient(x,y-24,2,x,y-24,52);
    g.addColorStop(0,"rgba(242,168,90,.5)");g.addColorStop(1,"rgba(242,168,90,0)");
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-24,52,0,6.283);ctx.fill();
  }else{
    R(x-9,y-19,18,4,"#5e4630");R(x-7,y-22,14,4,"#7a5a3a");
  }
}
function drawRuneStone(r,t){
  var x=r.x*TILE,y=r.y*TILE;
  var done=P.q.vaultDone||P.q.vault.indexOf(r.id)>=0;
  ell(x,y+6,20,6,"rgba(0,0,0,.4)");
  R(x-13,y-52,26,56,"#54687e");R(x-13,y-52,9,56,"#6e86a0");
  R(x-13,y-56,26,7,"#eef7ff");
  var pulse=done?.9:.5+Math.sin(t*2.4+r.x)*.25;
  var g=ctx.createRadialGradient(x,y-36,2,x,y-36,42*pulse);
  g.addColorStop(0,r.color);g.addColorStop(1,"rgba(255,255,255,0)");
  ctx.globalAlpha=done?.65:.4;ctx.fillStyle=g;
  ctx.beginPath();ctx.arc(x,y-36,42*pulse,0,6.283);ctx.fill();ctx.globalAlpha=1;
  circ(x,y-36,7,r.color);circ(x-2,y-38,2.4,"#ffffff");
}
function drawEncShip(t){
  if(!enc||P.map!=="world")return;
  var x=enc.x*TILE,y=enc.y*TILE+Math.sin(t*1.3+2)*2.2;
  ctx.save();ctx.translate(x,y);ctx.rotate(enc.heading+Math.PI/2);
  ell(0,16,30,10,"rgba(10,50,80,.35)");
  ctx.fillStyle=enc.type.hull;ctx.beginPath();
  ctx.moveTo(-17,26);ctx.quadraticCurveTo(-20,-6,0,-40);
  ctx.quadraticCurveTo(20,-6,17,26);ctx.quadraticCurveTo(0,34,-17,26);
  ctx.closePath();ctx.fill();
  ctx.fillStyle="rgba(255,246,224,.92)";ctx.beginPath();
  ctx.moveTo(0,-34);ctx.lineTo(0,8);ctx.lineTo(19,6);ctx.closePath();ctx.fill();
  ctx.fillStyle=enc.type.sail;ctx.beginPath();
  ctx.moveTo(0,-30);ctx.lineTo(0,4);ctx.lineTo(-16,3);ctx.closePath();ctx.fill();
  R(-2,-38,4,58,"#5e4630");
  circ(0,-40,4.4,"#ffe9a8");
  ctx.restore();
  if(dist(enc.x,enc.y,ship.x,ship.y)<17){
    ctx.font="800 14px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText(enc.type.name,x,y-58);
    ctx.fillStyle="#fff3d0";ctx.fillText(enc.type.name,x,y-58);
  }
}
var BRAZIERS3=[
  {id:"dock",x:116.5,y:93.5},{id:"north",x:124.5,y:89.5},{id:"south",x:124.5,y:102.5}];
var RUNES3=[
  {id:"ice",x:6.5,y:12.5,color:"#b8f2ff"},{id:"tide",x:33.5,y:12.5,color:"#3aa8d8"},
  {id:"bell",x:13.5,y:20.5,color:"#f2cd72"},{id:"aurora",x:26.5,y:20.5,color:"#8af5c8"}];
var _render3=render;
render=function(t){
  _render3(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  if(P.map==="world"){
    /* Frostmere snow, ice and spires */
    if(dist(P.x,P.y,126,97)<42||dist(ship.x,ship.y,126,97)<42){
      for(var gy=88;gy<107;gy++)for(var gx=113;gx<140;gx++){
        var ex=(gx+.5-126)/14,ey=(gy+.5-97)/10;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*3,gy*7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(244,250,255,.55)");
      }
      ell(131*TILE,103.4*TILE,4.6*TILE,2.9*TILE,"rgba(200,238,255,.75)");
      ctx.strokeStyle="rgba(110,170,210,.8)";ctx.lineWidth=2;
      [[-3,-1,1.5,.6],[-1,1,3,-.4],[-3.4,.8,.5,-1.2]].forEach(function(c){
        ctx.beginPath();
        ctx.moveTo((131+c[0])*TILE,(103.4+c[1])*TILE);
        ctx.lineTo((131+c[2])*TILE,(103.4+c[3])*TILE);ctx.stroke();
      });
      TREES.forEach(function(tr){
        if(!tr.frost)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-58*tr.s,20*tr.s,9*tr.s,"rgba(244,250,255,.9)");
        ell(tx,ty-40*tr.s,25*tr.s,10*tr.s,"rgba(244,250,255,.55)");
      });
      ROCKS.forEach(function(r){
        if(!r.frost)return;
        var rx=(r.x+.5)*TILE,ry=(r.y+1)*TILE;
        ctx.fillStyle="rgba(200,238,255,.92)";ctx.beginPath();
        ctx.moveTo(rx-13*r.s,ry);ctx.lineTo(rx,ry-52*r.s);ctx.lineTo(rx+13*r.s,ry);
        ctx.closePath();ctx.fill();
        ctx.fillStyle="rgba(255,255,255,.95)";ctx.beginPath();
        ctx.moveTo(rx,ry-52*r.s);ctx.lineTo(rx+13*r.s,ry);ctx.lineTo(rx+3*r.s,ry);
        ctx.closePath();ctx.fill();
      });
      [[118,91,8],[128,91,7]].forEach(function(b){
        R(b[0]*TILE,(b[1]+.4)*TILE,b[2]*TILE,7,"rgba(244,250,255,.95)");
      });
      drawDoorArch(t,126.5,89.4);
      BRAZIERS3.forEach(function(b){drawBrazier(b,t)});
      /* falling snow over the Reach */
      ctx.fillStyle="rgba(255,255,255,.85)";
      for(var si=0;si<46;si++){
        var sx2=((hash2(si,3)*30+t*(.7+hash2(3,si)) )%30)+111;
        var sy2=((hash2(si,9)*22+t*(1.6+hash2(9,si)))%22)+86;
        circ(sx2*TILE,sy2*TILE,2.1,"rgba(255,255,255,.85)");
      }
    }
    drawEncShip(t);
  }else if(P.map==="vault"){
    RUNES3.forEach(function(r){drawRuneStone(r,t)});
    if(P.q.tovaJoined&&P.mode==="foot"&&tovaNPC)
      drawPerson(tovaNPC.x,tovaNPC.y,tovaNPC.look,tovaNPC.dir,
        tovaNPC.walkPh,tovaNPC.moving,{lantern:true,satchel:true});
  }else if(P.map!=="world"&&P.q.tovaJoined&&P.mode==="foot"&&tovaNPC){
    drawPerson(tovaNPC.x,tovaNPC.y,tovaNPC.look,tovaNPC.dir,
      tovaNPC.walkPh,tovaNPC.moving,{lantern:true,satchel:true});
  }
  /* ----- day & night over the open world ----- */
  if(P.map!=="world")return;
  var dark=darkness(),elev=sunElev();
  ctx.setTransform(1,0,0,1,0,0);
  if(Math.abs(elev)<.3){
    var duskA=.20*(1-Math.abs(elev)/.3);
    ctx.fillStyle="rgba(240,130,70,"+duskA.toFixed(3)+")";
    ctx.fillRect(0,0,cv.width,cv.height);
  }
  if(dark>.02){
    var ps=worldToScreen(P.mode==="sail"?ship.x:P.x,(P.mode==="sail"?ship.y:P.y)-.6);
    var grad=ctx.createRadialGradient(ps.x*dpr,ps.y*dpr,70*dpr,
      ps.x*dpr,ps.y*dpr,Math.max(VW,VH)*.78*dpr);
    grad.addColorStop(0,"rgba(8,16,44,"+(dark*.30).toFixed(3)+")");
    grad.addColorStop(.55,"rgba(8,16,44,"+(dark*.62).toFixed(3)+")");
    grad.addColorStop(1,"rgba(5,10,34,"+(dark*.86).toFixed(3)+")");
    ctx.fillStyle=grad;ctx.fillRect(0,0,cv.width,cv.height);
    /* stars */
    ctx.fillStyle="#ffffff";
    for(var sti=0;sti<90;sti++){
      var stx=hash2(sti,17)*cv.width,sty=hash2(17,sti)*cv.height*.62;
      var tw=.45+.55*Math.abs(Math.sin(t*1.7+sti));
      ctx.globalAlpha=dark*tw*.9;
      ctx.fillRect(stx,sty,2*dpr,2*dpr);
    }
    ctx.globalAlpha=1;
    /* moon */
    var mx=cv.width-92*dpr,my=76*dpr;
    ctx.globalAlpha=Math.min(1,dark*1.6);
    circ(mx,my,21*dpr,"#f4f0dc");
    circ(mx-8*dpr,my-5*dpr,17*dpr,"rgba(10,20,50,.88)");
    ctx.globalAlpha=1;
    /* aurora, strongest over Frostmere */
    var auroraK=dark*clamp((P.x-78)/34,0,1);
    if(auroraK>.04){
      for(var band=0;band<3;band++){
        ctx.beginPath();
        for(var ax=0;ax<=cv.width;ax+=26*dpr){
          var ay=(52+band*34)*dpr+Math.sin(ax/(150*dpr)+t*.55+band*1.7)*22*dpr;
          if(ax===0)ctx.moveTo(ax,ay);else ctx.lineTo(ax,ay);
        }
        ctx.strokeStyle=band===1?"rgba(184,168,242,"+(auroraK*.4).toFixed(3)+")":
          "rgba(110,245,190,"+(auroraK*(band?.34:.5)).toFixed(3)+")";
        ctx.lineWidth=(band===1?15:21)*dpr;ctx.lineCap="round";ctx.stroke();
      }
    }
    /* lamp-lit nights: every lamp, brazier and lantern answers */
    ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
    LAMPS.forEach(function(l){
      if(dist(l.x,l.y,P.x,P.y)>30)return;
      var lx=(l.x+.5)*TILE,ly=(l.y+1)*TILE-52;
      var g=ctx.createRadialGradient(lx,ly,2,lx,ly,62);
      g.addColorStop(0,"rgba(255,214,130,"+(dark*.75).toFixed(3)+")");
      g.addColorStop(1,"rgba(255,214,130,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,62,0,6.283);ctx.fill();
      circ(lx,ly,4.6,"#ffe9a8");
    });
    BRAZIERS3.forEach(function(b){
      if(P.q.braziers.indexOf(b.id)<0)return;
      var bx=b.x*TILE,by=b.y*TILE-24;
      var g2=ctx.createRadialGradient(bx,by,2,bx,by,86);
      g2.addColorStop(0,"rgba(242,168,90,"+(dark*.7).toFixed(3)+")");
      g2.addColorStop(1,"rgba(242,168,90,0)");
      ctx.fillStyle=g2;ctx.beginPath();ctx.arc(bx,by,86,0,6.283);ctx.fill();
    });
    BUILDINGS.forEach(function(b){
      if(dist(b.x+b.w/2,b.y+b.h/2,P.x,P.y)>34)return;
      for(var wi=0;wi<b.w-1;wi+=2){
        var wx=(b.x+wi+.7)*TILE,wy=(b.y+b.h-.9)*TILE;
        R(wx,wy,13,17,"rgba(255,206,110,"+(dark*.95).toFixed(3)+")");
      }
    });
    var px=(P.mode==="sail"?ship.x:P.x)*TILE,py=(P.mode==="sail"?ship.y:P.y)*TILE-18;
    var pg=ctx.createRadialGradient(px,py,2,px,py,P.mode==="sail"?120:74);
    pg.addColorStop(0,"rgba(255,224,150,"+(dark*.55).toFixed(3)+")");
    pg.addColorStop(1,"rgba(255,224,150,0)");
    ctx.fillStyle=pg;ctx.beginPath();
    ctx.arc(px,py,P.mode==="sail"?120:74,0,6.283);ctx.fill();
  }
};
window.LEVIATHAN.spawnEncounter=spawnEncounter;
window.LEVIATHAN.banterNow=banterScene;
window.LEVIATHAN.setDay=function(v){P.q.dayT=clamp(v,0,.999);updateHUD()};
window.LEVIATHAN.encounter=function(){return enc};
})();
