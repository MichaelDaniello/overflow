/* Wick Expansion XIV, continued — Bloomfall dialogue, objectives,
   chart, menu & journal, HUD, and drawing the growing shore */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb14(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness14(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle14(){return L.ngCycle?L.ngCycle():0}

/* ---------- Bloomfall & old-shore dialogue ---------- */
var _talkTo14=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Hazel Lowen"){
    face();
    showDialogue("Hazel Lowen — The Fifth Verse",flag("bloomfallBoss")?
      ["The seedbeds bloom and the terrace sleeps properly for the first time since the bloom. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the first bloom.",
       "Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the bloom approves of all five, growing, which is the whole arrangement, really."]:
      ["Hazel Lowen. I keep the inn, the dock ledger, and the fifth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Briar counts cups, and leave the count growing.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Tender rehearses down there, growing. I tell them it's the seedbeds settling. Mostly I believe that."],
      function(){openShop("fifthVerseInn")});
    return;
  }
  if(name==="Juniper Solace"){
    face();
    showDialogue("Juniper Solace — The Tender's Loft",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; and I keep everything all four of them left growing. Tell Maren the blossom terrace misses her handwriting — the deep's is greener, and she'll want to argue about it.",
       "Blossom-cloth, captain, and a bloomfall charm. Tended, never pruned, and stronger for it."]:
      ["Juniper Solace. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder — and I keep everything all four of them left growing. Somebody has to mind what blooms.",
       "The First Bloom Blade is below, in the Deep, and no — I won't sell you a copy. Some things the seedbeds keep."],
      function(){openShop("tendersLoft")});
    return;
  }
  if(name==="Fennel Marsh"){
    face();
    showDialogue("Fennel Marsh — Provisions & Fisher",[
      "Fennel Marsh. Provisions, potions, goldberries from the terrace, and seed charts for the trade — Ysolt in Gulvane pays ◆265 a crate and pretends she isn't excited. I leave that in the ledger growing. She is excited.",
      "Seedfin run gold-green off this dock — speckled like seed, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("fennel")});
    return;
  }
  if(name==="Petal Lowen"){
    face();
    showDialogue("Petal Lowen — Seed-runner",flag("seedbedsDone")?
      ["You bloomed them all! Once, once, twice, twice, twice, and leave the east bed be — Hazel wrote it in the ledger margin in gold-green ink, which is basically a proclamation. The Tender stood up, though. I saw the light change. Don't tell Hazel I saw that either."]:
      ["I'm Petal. I run seed errands for Hazel when the light is right, which is always, because the light here has a schedule and no gardener. Juniper is my aunt. She says the seedbeds are a lock the growing shore picks.",
       "Seed, sprout, seed, bloom, sprout, seed — that's how they stand, every listening. Touch west once, west-middle once, middle twice, east-middle twice, east-near twice, and leave the east bed be, any order, and all six bloom at once. When they do, something below stands up. Don't tell Hazel I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("bloomfallVisited")&&!flag("tomasBloomfall")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasBloomfall");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the bloom — same G, growing verse. Machinery notices a fourteenth shore, and this one's the first bloom.",
      "Seed charts in the hold, seedbeds that grow their neighbors, a Tender below the terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the bloom."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb14("bloom")&&!flag("ysoltBloomfall")){
    face();setFlag("ysoltBloomfall");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Bloom Orb — a first bloom in a stone, humming in G and below G and growing all at once. I am not jealous. I am merely... taking notes at speed, in gold-green ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in growing order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Briar Quinn"&&flag("bloomfallVisited")&&!flag("briarBloomfall")){
    face();setFlag("briarBloomfall");
    showDialogue("Briar Quinn — The First Draft",[
      "Fourteen shores, captain, and a door between remainder and bloom south of my terrace. Hazel writes that the bloom approves of the remainder. I wrote back that the remainder approves of the bloom, exactly as written. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the first draft. The good prices, for a crew the deep leaves growing."],
      function(){openShop("firstDraft")});
    return;
  }
  if(name==="Agatha Moss"&&flag("bloomfallVisited")&&!flag("agathaBloomfall")){
    face();setFlag("agathaBloomfall");
    showDialogue("Agatha Moss — The Unpruned",[
      "Juniper keeps what I leave growing now, captain, in gold-green ink, with opinions. I mind the remainder, she minds the bloom, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes five of us and the deep.",
      "Hedge-cloth, captain, and a remainder charm. Never revised, never pruned. Juniper's blossom-cloth is stronger, and I shall deny saying so in writing."],
      function(){openShop("unpruned")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch3LadderDone")&&!flag("odessaRematch3Talk")){
    face();setFlag("odessaRematch3Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the third season, Gullwing — Pell to me, herself, every rung in order, three times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and three rematch seasons lost by a bootlace — and here we both are, past the end of the chart six times over.",
      "Shore leave on the Bloomfall green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Growing."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch2LadderDone")&&
     L.rematch3Count&&L.rematch3Count()<7&&!flag("odessaRematch3ReadyTalk")){
    face();setFlag("odessaRematch3ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a third season, Gullwing, and I go last, obviously, on growing water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Remainder dock, and Bloomfall.",
      "Eat first. House rule travels to third seasons, too. Then canvas, captain — properly, seven more times."]);
    return;
  }
  _talkTo14(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective14=updateObjective;
updateObjective=function(){
  _updateObjective14();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests4||[]).forEach(function(q){
    var st=L.personal4Stage?L.personal4Stage(q.id):0;
    var begun=q.id==="odessa"?1:7;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="rootward"&&!flag("seedbedsDone")){
    var stages=L.seedbedStages?L.seedbedStages():[0,1,0,2,1,0];
    var lit=stages.filter(function(s){return s===2}).length;
    setObjective("The <b>Rootward Deep</b>: bloom all <b>six seedbeds</b> at once — touching one grows it and both its neighbors ("+lit+" / 6 blooming). Petal swears once, once, twice, twice, twice, and leave the east bed be. The lever by the door resets the first bloom.");
  }else if(P.map==="rootward"&&flag("seedbedsDone")&&!flag("bloomfallBoss"))
    setObjective("The <b>Tender</b> is awake. Stand true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the green.");
  else if(L.stillVerse6Ready&&L.stillVerse6Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>sixth verse</b> — answer in growing order: gale, tide, above, prism, and the rest left growing. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — fourth chapter: "+activeQ.crew+" is waiting on Bloomfall, at "+activeQ.resolve.label.replace("Personal IV: ","")+". Together, as always.");
  else if(flag("stillVerse5Met")&&!flag("bloomfallVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>growing current</b>: <b>Bloomfall</b>, the fourteenth shore, lies south of Remainder between the margin and the dusk — fifth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("bloomfallVisited")&&!flag("bloomfallBoss")&&P.map==="world"&&
          dist(P.x,P.y,132,41)<22)
    setObjective("<b>Bloomfall</b>, the Growing Shore: inn and tender's loft north, provisions southeast, and the <b>Rootward Deep</b> below the south stones — six seedbeds, touching one grows its neighbors.");
};
var _updatePrompt14=updatePrompt;
updatePrompt=function(){
  _updatePrompt14();
  var label=null;
  if(P.map==="rootward")label="The Rootward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,132,41)<16)
    label=dist(P.x,P.y,132,41.5)<8?"Bloomfall":"The Blossom Terrace";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,132,41)<16&&(!window.__shoreUp||__shoreUp("bloomfall")))
    label="The Growing Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"bloomfall",name:"Bloomfall",x:132,y:41,rx:9,ry:4.6,color:"#86c232",
     known:function(){return flag("stillVerse5Met")||flag("bloomfallVisited")},
     visited:function(){return flag("bloomfallVisited")},
     gate:"Fifth-verse water",
     desc:"The Growing Shore, fourteenth shore: blossom terraces, seed gardens, Hazel's inn, Juniper's tender's loft, and the Rootward Deep below. Charted only once the deep has answered five times; the growing current opens south of Remainder."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu14=renderMenu;
renderMenu=function(){
  _renderMenu14();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("bloomfallVisited"))extra.push("Made port at <b>Bloomfall</b>, the Growing Shore — fourteenth shore, charted by the fifth verse.");
    if(flag("seedbedsDone"))extra.push("Bloomed the <b>six seedbeds</b> of the Rootward Deep all at once — west to east, growing.");
    if(flag("bloomfallBoss"))extra.push("Silenced <b>the Tender</b> below Bloomfall. The chord, heard in the bloom.");
    if(hasOrb14("bloom"))extra.push("Claimed the <b>Bloom Orb</b>, a first bloom in a stone.");
    var l5=L.leave5Count?L.leave5Count():0;
    if(l5)extra.push("Crew shore leave, <b>chapter five</b>: "+l5+" / 6 afternoons. Six berths, five chapters, supper witnessed.");
    var p4=L.personal4Count?L.personal4Count():0;
    if(p4)extra.push("Crew personal quests, <b>fourth chapters</b>: "+p4+" / 5 matters. Six berths, four chapters, supper witnessed.");
    var rc3=L.rematch3Count?L.rematch3Count():0;
    if(flag("rematch3LadderDone"))extra.push("Beat the <b>whole rival roster a third time</b> in the third rematch season — the Third Season Pennant flies.");
    else if(rc3)extra.push("Third rematch season: "+rc3+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch2LadderDone"))extra.push("The <b>third rematch season</b> is uncovered — every rival on the board wants a third season, in order.");
    if(flag("stillVerse6Met"))extra.push("Answered <b>Leviathan</b> a sixth time, in growing order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse5Met")&&!flag("bloomfallVisited"))
      undertakings.push("Sail the <b>growing current</b> south of Remainder to <b>Bloomfall</b>, the fourteenth shore — fifth-verse water.");
    else if(!flag("stillVerse5Met")&&ngCycle14()>=4)
      undertakings.push("Maren's growing margin south of Remainder is blank, for now. Some shores are charted only once the deep has <b>answered five times</b>.");
    if(flag("bloomfallVisited")&&!flag("bloomfallBoss"))
      undertakings.push("Bloom the <b>six seedbeds</b> below Bloomfall all at once and face the <b>Tender</b> — eat first. Hazel's rule.");
    if(L.shoreLeave5){
      var open5=L.shoreLeave5.filter(function(sl){return !flag("leave5_"+sl.id)});
      if(open5.length&&l5>0)
        undertakings.push("Crew shore leave, <b>chapter five</b>, waits: "+
          open5.map(function(sl){return sl.label.replace("Shore leave V: ","")}).join(", ")+".");
      else if(open5.length&&flag("bloomfallVisited"))
        undertakings.push("Crew shore leave, <b>chapter five</b>, waits across the shores — Wren and the full crew on Bloomfall, Maren and Odessa on Remainder, Tova on Errata, Briony on Aurelith. Chapter four first, each of them.");
    }
    if(L.personalQuests4){
      var open4=L.personalQuests4.filter(function(q){
        var st=L.personal4Stage?L.personal4Stage(q.id):0;
        return st<(q.id==="odessa"?2:8)});
      var begun4=L.personalQuests4.filter(function(q){
        var st=L.personal4Stage?L.personal4Stage(q.id):0;
        return st===(q.id==="odessa"?1:7)});
      if(begun4.length)
        undertakings.push("Crew personal quests, <b>fourth chapters</b>, begun: "+
          begun4.map(function(q){return q.title+" — resolving on Bloomfall"}).join(", ")+".");
      else if(open4.length&&flag("bloomfallVisited"))
        undertakings.push("Crew personal quests, <b>fourth chapters</b>, wait on Remainder — Wren, Maren, Tova, Briony, and Odessa, each resolving on Bloomfall. Third chapters first, each of them.");
    }
    if(flag("rematch2LadderDone")&&!flag("rematch3LadderDone")&&L.rematch3Ladder){
      var nextRung=L.rematch3Ladder[rc3];
      if(nextRung)undertakings.push("Race the <b>third rematch season</b> — rung "+(rc3+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Remainder dock, and Bloomfall. Eat first. House rule.");
    }
    if(L.stillVerse6Ready&&L.stillVerse6Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>sixth verse</b> — answer in growing order, gale first, rest left growing. Answer, don't threaten.");
    else if(ngCycle14()>=5&&flag("stillVerse5Met")&&!flag("stillVerse6Met"))
      undertakings.push("The <b>sixth verse</b> waits on a sixth listening: whole chord, fifth verse answered again, Tender silenced — then the Still Water, in growing order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("bloomfallBoss"))bits.push("The Tender, silenced.");
    else if(flag("bloomfallVisited"))bits.push("Bloomfall, fourteenth shore, charted.");
    if(L.leave5Count&&L.leave5Count()>0)
      bits.push("Shore leave chapter five: "+L.leave5Count()+" / 6 afternoons.");
    if(L.personal4Count&&L.personal4Count()>0)
      bits.push("Personal fourth chapters: "+L.personal4Count()+" / 5 matters.");
    if(flag("rematch3LadderDone"))bits.push("Champion of the third season, Pell to Odessa herself, three times over.");
    else if(L.rematch3Count&&L.rematch3Count()>0)
      bits.push("Third rematch season: "+L.rematch3Count()+" / 7 rungs beaten.");
    if(flag("stillVerse6Met"))bits.push("Leviathan answered six times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD14=updateHUD;
updateHUD=function(){
  _updateHUD14();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="rootward"&&!flag("seedbedsDone")&&L.seedbedStages){
    var stages=L.seedbedStages();
    var lit=stages.filter(function(s){return s===2}).length;
    extra="Seedbeds "+lit+" / 6 blooming";
  }else if(L.stillVerse6Ready&&L.stillVerse6Ready()&&P.mode==="sail")
    extra="The sixth verse waits";
  else if(flag("rematch2LadderDone")&&L.rematch3Count&&
          L.rematch3Count()<7&&P.mode==="sail")
    extra="Third season rung "+(L.rematch3Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: blossom terrace, seedbeds, boards -------- */
function drawBoard14(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#2e5a1e");
  R(bx-20,by-54,40,24,"#fff6e8");
  ctx.strokeStyle="#86c232";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#86c232";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#2e5a1e";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire14(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,20,6,"rgba(20,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9aa89a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#e87a3a";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawSeedbeds14(t){
  var stages=L.seedbedStages?L.seedbedStages():[0,1,0,2,1,0];
  var beds=L.seedbeds||[];
  var baseY=21.2*TILE;
  ell(21*TILE,baseY+10,7.6*TILE,.7*TILE,"rgba(10,40,20,.4)");
  beds.forEach(function(h,i){
    var x=h.x*TILE;
    var stage=stages[i];
    var sway=Math.sin(t*1.4+i)*2;
    /* tended seedbed: turned earth, greener as it grows */
    ell(x,baseY+2,26,10,"rgba(90,64,40,.95)");
    ell(x,baseY-2,22,8,stage===2?"rgba(134,194,50,.95)":stage===1?"rgba(90,154,58,.95)":"rgba(110,84,54,.95)");
    if(stage>=1){
      ell(x-10,baseY-14+sway*.4,13,9,"rgba(134,194,50,.95)");
      ell(x+10,baseY-14-sway*.4,13,9,"rgba(160,214,90,.95)");
      ell(x,baseY-22+sway*.6,14,10,"rgba(190,232,140,.97)");
    }else{
      circ(x-8,baseY-6,3,"#d8f2a8");circ(x+2,baseY-8,3,"#f2b84a");circ(x+10,baseY-5,3,"#d8f2a8");
    }
    if(stage===2){
      for(var f=0;f<7;f++){
        var fa=f/7*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*16,baseY-18+Math.sin(fa)*10,3.4,h.color);
        circ(x+Math.cos(fa)*16-1,baseY-19+Math.sin(fa)*10,1.3,"#ffffff");
      }
      var g=ctx.createRadialGradient(x,baseY-18,2,x,baseY-18,40);
      g.addColorStop(0,"rgba(216,242,168,.5)");
      g.addColorStop(1,"rgba(216,242,168,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-18,40,0,6.283);ctx.fill();
    }
    ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=stage===2?"#eafbd0":stage===1?"#c8e8a8":"#c8b89a";
    ctx.fillText(h.name.toUpperCase()+" · "+["SEED","SPROUT","BLOOMING"][stage],x,baseY+24);
  });
}
var _render14=render;
render=function(t){
  _render14(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness14();
  if(P.map==="world"){
    if((dist(P.x,P.y,132,41)<38||dist(ship.x,ship.y,132,41)<38)&&(!window.__shoreUp||__shoreUp("bloomfall"))){
      var tintA=1-dark*.45;
      for(var gy=37;gy<46;gy++)for(var gx=124;gx<142;gx++){
        var ex=(gx+.5-132)/9,ey=(gy+.5-41)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(134,194,50,"+(.3*tintA).toFixed(3)+")");
      }
      ell(139*TILE,39.8*TILE,1.5*TILE,.7*TILE,"rgba(46,90,30,.75)");
      ell(139*TILE,39.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(126*TILE,38.9*TILE,1.3*TILE,.6*TILE,"rgba(46,90,30,.75)");
      ell(126*TILE,38.9*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.bloomfall)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(242,184,74,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#f7d98a");
      });
      ROCKS.forEach(function(rk){
        if(!rk.bloomfall)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(134,194,50,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(216,242,168,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,132.5,44.4);
      drawTerraceFire14(129.5,43.5,t);
      drawPortal(140.5,41.5,t);
      [[127,42],[128,43],[127,43]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#2e5a1e");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#f2b84a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#d8f2a8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(127+bi*4)*TILE,by0=(41.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#86c232","#f2b84a","#d86aa8","#7ad8a8"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard14(125.5,39.5,t,"REGATTA");
      drawBoard14(125.5,43.5,t,"SEASON");
      drawBoard14(127.5,44.5,t,"REMATCH III");
    }
    if(dist(P.x,P.y,130.5,20.5)<30)drawPortal(130.5,20.5,t);
    if(dist(P.x,P.y,62.5,59.5)<30){
      0;
      if(flag("rematch2LadderDone")&&L.rematch3Count&&L.rematch3Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch3Label="THIRD SEASON · RUNG "+(L.rematch3Count()+1)+" / 7";
        ctx.strokeText(rematch3Label,62.5*TILE,56.2*TILE);
        ctx.fillStyle="#eafbd0";
        ctx.fillText(rematch3Label,62.5*TILE,56.2*TILE);
      }
    }
    if(dist(P.x,P.y,144.5,19.5)<30)drawBoard14(144.5,19.5,t,"REMATCH III");
    /* shore leave chapter five: a warm light where an afternoon waits */
    if(L.shoreLeave5){
      L.shoreLeave5.forEach(function(sl){
        if(flag("leave5_"+sl.id))return;
        if(sl.needs&&!flag(sl.needs))return;
        if(dist(P.x,P.y,sl.x,sl.y)>30)return;
        var lx=sl.x*TILE,ly=sl.y*TILE-18+Math.sin(t*2.4+sl.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(234,251,208,.65)");
        g.addColorStop(1,"rgba(234,251,208,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#fff3d0");
      });
    }
    /* personal fourth chapters: a warm light where a choice waits */
    if(L.personalQuests4){
      L.personalQuests4.forEach(function(q){
        var st=L.personal4Stage?q.id==="odessa"?L.personal4Stage(q.id):L.personal4Stage(q.id):0;
        var begun=q.id==="odessa"?1:7,done=q.id==="odessa"?2:8,need=q.id==="odessa"?0:6;
        var pt=st===begun?q.resolve:(st>=need&&st<done?q.start:null);
        if(!pt||dist(P.x,P.y,pt.x,pt.y)>30)return;
        var lx=pt.x*TILE,ly=pt.y*TILE-18+Math.sin(t*2.4+pt.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(247,224,138,.65)");
        g.addColorStop(1,"rgba(247,224,138,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#fff3d0");
      });
    }
    /* the sixth verse: four rings and the rest left open over still water */
    var verse6=L.stillVerse6State?L.stillVerse6State():null;
    if(L.stillWater&&(verse6||(L.stillVerse6Ready&&L.stillVerse6Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<6;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(134,194,50,"+(0.55-ring*.07)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, growing */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse6){
        var noteColors=["#7ad8a8","#3aa8d8","#ffd98a","#b8e8e2"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/6);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="rootward"){
    drawSeedbeds14(t);
    var nova=L.nova14State?L.nova14State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(134,194,50,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(134,194,50,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="rootward"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally14=L.ally14State?L.ally14State():null;
  if(ally14&&P.mode==="foot"){
    drawPerson(ally14.x,ally14.y,ally14.look,ally14.dir,ally14.walkPh,ally14.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally14.x*TILE,(ally14.y-2.1)*TILE);
    ctx.fillStyle="#eafbd0";ctx.fillText("Odessa Rusk",ally14.x*TILE,(ally14.y-2.1)*TILE);
  }
};
var _drawTideclamp14=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp14(e,t);
  if(e.kind!=="seedclamp"&&e.kind!=="bloombrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#86c232";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#d8f2a8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith14=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="tender"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith14(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#86c232";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#d8f2a8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#86c232";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#86c232");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith14(e,t);
  if(e.kind!=="bloomwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#86c232";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(20,60,30,.45)");
};
L.version="wick-expansion-14";
})();
