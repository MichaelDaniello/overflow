/* Wick Expansion XVII, continued — Nextmere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   kept-next shore */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb17(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness17(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle17(){return L.ngCycle?L.ngCycle():0}

/* ---------- Nextmere & old-shore dialogue ---------- */
var _talkTo17=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Alba Fen"){
    face();
    showDialogue("Alba Fen — The Eighth Verse",flag("nextmereBoss")?
      ["The tomorrow-bells stand at dawn and the terrace sleeps properly for the first time since the keeping-next. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the ninth keeping.",
       "Berta writes that the keeping approves. Mabel writes that the hearth approves. Hazel writes that the bloom approves. Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the keeping-next approves of all eight, kept next, which is the whole arrangement, really."]:
      ["Alba Fen. I keep the inn, the dock ledger, and the eighth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Berta counts cups, and leave the count kept next.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unkept rehearses down there, unkept. I tell them it's the tomorrow-bells settling. Mostly I believe that."],
      function(){openShop("eighthVerseInn")});
    return;
  }
  if(name==="Wyn Quire"){
    face();
    showDialogue("Wyn Quire — The Nextwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; and I keep what Silas leaves next. Tell Maren the tomorrow terrace misses her handwriting — the deep's is warmer, and she'll want to argue about it.",
       "Meadow-cloth, captain, and a nextmere charm. Kept next, never hurried, and stronger for it."]:
      ["Wyn Quire. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept — and I keep what Silas leaves next. Somebody has to mind what stays next.",
       "The Ninth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the tomorrow-bells keep."],
      function(){openShop("nextwrightsBothy")});
    return;
  }
  if(name==="Dario Holt"){
    face();
    showDialogue("Dario Holt — Provisions & Fisher",[
      "Dario Holt. Provisions, potions, dawnpears from the terrace, and tomorrow seeds for the trade — Ysolt in Gulvane pays ◆325 a crate and pretends she isn't excited. I leave that in the ledger kept next. She is excited.",
      "Nextfin run mint-bright off this dock — always arriving a breath early, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("dario")});
    return;
  }
  if(name==="Wisp Fen"){
    face();
    showDialogue("Wisp Fen — Bell-runner",flag("bellsNextDone")?
      ["You set them all to dawn! Every bell once except five and nine — Alba wrote it in the ledger margin in mint ink, which is basically a proclamation. The Unkept stood up, though. I saw the light change. Don't tell Alba I saw that either."]:
      ["I'm Wisp. I run bell errands for Alba when the light is right, which is always, because the light here has a schedule and no gardener. Wyn is my aunt. She says the tomorrow-bells are a lock the kept-next shore picks.",
       "Dusk, noon, noon, dusk, dusk, dusk, noon, dusk, night — that's how they stand, every listening. Five and nine are already tomorrow. Ring every other bell once, and all nine stand at dawn at once. When they do, something below stands up. Don't tell Alba I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("nextmereVisited")&&!flag("tomasNextmere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasNextmere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping-next — same G, kept-next verse. Machinery notices a seventeenth shore, and this one's the ninth keeping, in the middle sea.",
      "Tomorrow seeds in the hold, tomorrow-bells that borrow the hour, an Unkept below the terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping-next."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb17("next")&&!flag("ysoltNextmere")){
    face();setFlag("ysoltNextmere");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Next Orb — a ninth keeping in a stone, humming in G and below G and kept next all at once. I am not jealous. I am merely... taking notes at speed, in mint ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in kept-next order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Berta Loom"&&flag("nextmereVisited")&&!flag("bertaNextmere")){
    face();setFlag("bertaNextmere");
    showDialogue("Berta Loom — The Seventh Verse",[
      "Seventeen shores, captain, and a door between lantern and bell on my north terrace. Alba writes that the keeping-next approves of the keeping. I wrote back that the keeping approves of the keeping-next, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the seventh verse. The good prices, for a crew the deep leaves kept next."],
      function(){openShop("seventhVerseInn")});
    return;
  }
  if(name==="Silas Quire"&&flag("nextmereVisited")&&!flag("silasNextmere")){
    face();setFlag("silasNextmere");
    showDialogue("Silas Quire — The Keepwright's Bothy",[
      "Wyn keeps what I leave kept next now, captain, in mint ink, with opinions. I mind the keeping, she minds the keeping-next, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes eight of us and the deep.",
      "Amber-cloth, captain, and a keptmere charm. Kept, never hurried. Wyn's meadow-cloth is earlier, and I shall deny saying so in writing."],
      function(){openShop("keepwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch6LadderDone")&&!flag("odessaRematch6Talk")){
    face();setFlag("odessaRematch6Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the sixth season, Gullwing — Pell to me, herself, every rung in order, six times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and six rematch seasons lost by a bootlace — and here we both are, past the end of the chart nine times over.",
      "Shore leave on the Nextmere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Kept next."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch5LadderDone")&&
     L.rematch6Count&&L.rematch6Count()<7&&!flag("odessaRematch6ReadyTalk")){
    face();setFlag("odessaRematch6ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a sixth season, Gullwing, and I go last, obviously, on kept-next water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Keptmere, and Nextmere.",
      "Eat first. House rule travels to sixth seasons, too. Then canvas, captain — properly, seven more times."]);
    return;
  }
  _talkTo17(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective17=updateObjective;
updateObjective=function(){
  _updateObjective17();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests7||[]).forEach(function(q){
    var st=L.personal7Stage?L.personal7Stage(q.id):0;
    var begun=q.id==="odessa"?7:13;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="nextward"&&!flag("bellsNextDone")){
    var phases=L.bellPhases?L.bellPhases():[];
    var lit=L.bellDawnCount?L.bellDawnCount(phases):0;
    setObjective("The <b>Nextward Deep</b>: set all <b>nine tomorrow-bells</b> to dawn — ring one, and it and its neighbors borrow the next hour ("+lit+" / 9 standing at dawn). Wisp swears five and nine are already tomorrow: ring every other bell once. The lever by the door resets the ninth keeping.");
  }else if(P.map==="nextward"&&flag("bellsNextDone")&&!flag("nextmereBoss"))
    setObjective("The <b>Unkept</b> is awake. Stand at dawn, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping-next.");
  else if(L.stillVerse9Ready&&L.stillVerse9Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>ninth verse</b> — answer in kept-next order: prism, tide, above, gale, and the rest left kept next. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — seventh chapter: "+activeQ.crew+" is waiting on Nextmere, at "+activeQ.resolve.label.replace("Personal VII: ","")+". Together, as always.");
  else if(flag("stillVerse8Met")&&!flag("nextmereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>next current</b>: <b>Nextmere</b>, the seventeenth shore, lies in the middle sea south of Tendermere, north of the Hollow Crown — eighth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("nextmereVisited")&&!flag("nextmereBoss")&&P.map==="world"&&
          dist(P.x,P.y,62,83)<22)
    setObjective("<b>Nextmere</b>, the Kept-Next Shore: inn and nextwright's bothy north, provisions southeast, and the <b>Nextward Deep</b> below the south stones — nine tomorrow-bells, borrowing the hour to dawn.");
};
var _updatePrompt17=updatePrompt;
updatePrompt=function(){
  _updatePrompt17();
  var label=null;
  if(P.map==="nextward")label="The Nextward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,62,83)<16)
    label=dist(P.x,P.y,62,83.5)<8?"Nextmere":"The Tomorrow Meadow";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,62,83)<16&&(!window.__shoreUp||__shoreUp("nextmere")))
    label="The Next Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"nextmere",name:"Nextmere",x:62,y:83,rx:9,ry:4.6,color:"#7ad8a8",
     known:function(){return flag("stillVerse8Met")||flag("nextmereVisited")},
     visited:function(){return flag("nextmereVisited")},
     gate:"Eighth-verse water",
     desc:"The Kept-Next Shore, seventeenth shore: tomorrow meadows, dawnpear terraces, Alba's inn, Wyn's nextwright's bothy, and the Nextward Deep below. Charted only once the deep has answered eight times; the next current opens in the middle sea."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu17=renderMenu;
renderMenu=function(){
  _renderMenu17();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("nextmereVisited"))extra.push("Made port at <b>Nextmere</b>, the Kept-Next Shore — seventeenth shore, charted by the eighth verse.");
    if(flag("bellsNextDone"))extra.push("Set the <b>nine tomorrow-bells</b> of the Nextward Deep to dawn all at once — dusk to dawn, kept next.");
    if(flag("nextmereBoss"))extra.push("Silenced <b>the Unkept</b> below Nextmere. The chord, heard in the keeping-next.");
    if(hasOrb17("next"))extra.push("Claimed the <b>Next Orb</b>, a ninth keeping in a stone.");
    var l8=L.leave8Count?L.leave8Count():0;
    if(l8)extra.push("Crew shore leave, <b>chapter eight</b>: "+l8+" / 6 afternoons. Six berths, eight chapters, supper witnessed.");
    var p7=L.personal7Count?L.personal7Count():0;
    if(p7)extra.push("Crew personal quests, <b>seventh chapters</b>: "+p7+" / 5 matters. Six berths, seven chapters, supper witnessed.");
    var rc6=L.rematch6Count?L.rematch6Count():0;
    if(flag("rematch6LadderDone"))extra.push("Beat the <b>whole rival roster a sixth time</b> in the sixth rematch season — the Sixth Season Pennant flies.");
    else if(rc6)extra.push("Sixth rematch season: "+rc6+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch5LadderDone"))extra.push("The <b>sixth rematch season</b> is uncovered — every rival on the board wants a sixth season, in order.");
    if(flag("stillVerse9Met"))extra.push("Answered <b>Leviathan</b> a ninth time, in kept-next order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse8Met")&&!flag("nextmereVisited"))
      undertakings.push("Sail the <b>next current</b> in the middle sea to <b>Nextmere</b>, the seventeenth shore — eighth-verse water.");
    else if(!flag("stillVerse8Met")&&ngCycle17()>=7)
      undertakings.push("Maren's kept-next margin in the middle sea is blank, for now. Some shores are charted only once the deep has <b>answered eight times</b>.");
    if(flag("nextmereVisited")&&!flag("nextmereBoss"))
      undertakings.push("Set the <b>nine tomorrow-bells</b> below Nextmere to dawn all at once and face the <b>Unkept</b> — eat first. Alba's rule.");
    if(L.shoreLeave8){
      var open8=L.shoreLeave8.filter(function(sl){return !flag("leave8_"+sl.id)});
      if(open8.length&&l8>0)
        undertakings.push("Crew shore leave, <b>chapter eight</b>, waits: "+
          open8.map(function(sl){return sl.label.replace("Shore leave VIII: ","")}).join(", ")+".");
      else if(open8.length&&flag("nextmereVisited"))
        undertakings.push("Crew shore leave, <b>chapter eight</b>, waits across the shores — Wren and the full crew on Nextmere, Maren and Odessa on Keptmere, Tova on Tendermere, Briony on Bloomfall. Chapter seven first, each of them.");
    }
    if(L.personalQuests7){
      var open7=L.personalQuests7.filter(function(q){
        var st=L.personal7Stage?L.personal7Stage(q.id):0;
        return st<(q.id==="odessa"?8:14)});
      var begun7=L.personalQuests7.filter(function(q){
        var st=L.personal7Stage?L.personal7Stage(q.id):0;
        return st===(q.id==="odessa"?7:13)});
      if(begun7.length)
        undertakings.push("Crew personal quests, <b>seventh chapters</b>, begun: "+
          begun7.map(function(q){return q.title+" — resolving on Nextmere"}).join(", ")+".");
      else if(open7.length&&flag("nextmereVisited"))
        undertakings.push("Crew personal quests, <b>seventh chapters</b>, wait on Keptmere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Nextmere. Sixth chapters first, each of them.");
    }
    if(flag("rematch5LadderDone")&&!flag("rematch6LadderDone")&&L.rematch6Ladder){
      var nextRung=L.rematch6Ladder[rc6];
      if(nextRung)undertakings.push("Race the <b>sixth rematch season</b> — rung "+(rc6+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Keptmere, and Nextmere. Eat first. House rule.");
    }
    if(L.stillVerse9Ready&&L.stillVerse9Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>ninth verse</b> — answer in kept-next order, prism first, rest left kept next. Answer, don't threaten.");
    else if(ngCycle17()>=8&&flag("stillVerse8Met")&&!flag("stillVerse9Met"))
      undertakings.push("The <b>ninth verse</b> waits on a ninth listening: whole chord, eighth verse answered again, Unkept silenced — then the Still Water, in kept-next order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("nextmereBoss"))bits.push("The Unkept, silenced.");
    else if(flag("nextmereVisited"))bits.push("Nextmere, seventeenth shore, charted.");
    if(L.leave8Count&&L.leave8Count()>0)
      bits.push("Shore leave chapter eight: "+L.leave8Count()+" / 6 afternoons.");
    if(L.personal7Count&&L.personal7Count()>0)
      bits.push("Personal seventh chapters: "+L.personal7Count()+" / 5 matters.");
    if(flag("rematch6LadderDone"))bits.push("Champion of the sixth season, Pell to Odessa herself, six times over.");
    else if(L.rematch6Count&&L.rematch6Count()>0)
      bits.push("Sixth rematch season: "+L.rematch6Count()+" / 7 rungs beaten.");
    if(flag("stillVerse9Met"))bits.push("Leviathan answered nine times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD17=updateHUD;
updateHUD=function(){
  _updateHUD17();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="nextward"&&!flag("bellsNextDone")&&L.bellPhases){
    var phases=L.bellPhases();
    var lit=L.bellDawnCount?L.bellDawnCount(phases):0;
    extra="Tomorrow-bells "+lit+" / 9 at dawn";
  }else if(L.stillVerse9Ready&&L.stillVerse9Ready()&&P.mode==="sail")
    extra="The ninth verse waits";
  else if(flag("rematch5LadderDone")&&L.rematch6Count&&
          L.rematch6Count()<7&&P.mode==="sail")
    extra="Sixth season rung "+(L.rematch6Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: tomorrow meadow, bells, boards ------ */
function drawBoard17(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#1f4e46");
  R(bx-20,by-54,40,24,"#fff6e8");
  ctx.strokeStyle="#7ad8a8";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#ff8a6a";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#1f4e46";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire17(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,20,6,"rgba(20,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9a8a7a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#ff8a6a";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
var BELL_DRAW=[
  {name:"DAWN",color:"#ff8a6a"},
  {name:"NOON",color:"#ffd98a"},
  {name:"DUSK",color:"#b88ae8"},
  {name:"NIGHT",color:"#6a5ae8"}];
function drawBells17(t){
  var phases=L.bellPhases?L.bellPhases():[];
  var bells=L.tomorrowBells||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,9.4*TILE,.7*TILE,"rgba(10,40,30,.4)");
  bells.forEach(function(b,i){
    var x=b.x*TILE;
    var phase=BELL_DRAW[phases[i]]||BELL_DRAW[0];
    var atDawn=phases[i]===0;
    var bob=Math.sin(t*1.4+i)*1.5;
    /* tomorrow-bell on its stand, brighter standing at dawn */
    ell(x,baseY+4,22,8,"rgba(90,74,64,.95)");
    R(x-3,baseY-16,6,20,"#6e4a2c");
    ctx.fillStyle=atDawn?"#ff8a6a":"#1f4e46";ctx.beginPath();
    ctx.moveTo(x,baseY-48+bob);
    ctx.quadraticCurveTo(x+15,baseY-44+bob,x+16,baseY-24+bob);
    ctx.lineTo(x-16,baseY-24+bob);
    ctx.quadraticCurveTo(x-15,baseY-44+bob,x,baseY-48+bob);
    ctx.closePath();ctx.fill();
    ctx.fillStyle=phase.color;ctx.beginPath();
    ctx.moveTo(x,baseY-44+bob);
    ctx.quadraticCurveTo(x+11,baseY-41+bob,x+12,baseY-27+bob);
    ctx.lineTo(x-12,baseY-27+bob);
    ctx.quadraticCurveTo(x-11,baseY-41+bob,x,baseY-44+bob);
    ctx.closePath();ctx.fill();
    circ(x,baseY-20+bob,4.4,"rgba(255,248,230,.92)");
    if(atDawn){
      for(var f=0;f<6;f++){
        var fa=f/6*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*17,baseY-34+bob+Math.sin(fa)*12,3,phase.color);
        circ(x+Math.cos(fa)*17-1,baseY-35+bob+Math.sin(fa)*12,1.2,"#ffffff");
      }
      var g=ctx.createRadialGradient(x,baseY-34+bob,2,x,baseY-34+bob,38);
      g.addColorStop(0,"rgba(255,217,184,.55)");
      g.addColorStop(1,"rgba(255,217,184,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-34+bob,38,0,6.283);ctx.fill();
    }
    ctx.font="800 9px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=atDawn?"#ffe8c8":"#d8e8dc";
    ctx.fillText((i+1)+" · "+phase.name,x,baseY+24);
  });
}
var _render17=render;
render=function(t){
  _render17(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness17();
  if(P.map==="world"){
    if((dist(P.x,P.y,62,83)<38||dist(ship.x,ship.y,62,83)<38)&&(!window.__shoreUp||__shoreUp("nextmere"))){
      var tintA=1-dark*.45;
      for(var gy=79;gy<88;gy++)for(var gx=54;gx<72;gx++){
        var ex=(gx+.5-62)/9,ey=(gy+.5-83)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(122,216,168,"+(.3*tintA).toFixed(3)+")");
      }
      ell(69*TILE,81.8*TILE,1.5*TILE,.7*TILE,"rgba(31,78,70,.75)");
      ell(69*TILE,81.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(57*TILE,86.2*TILE,1.3*TILE,.6*TILE,"rgba(31,78,70,.75)");
      ell(57*TILE,86.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.nextmere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(255,138,106,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#b8f2d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#ff8a6a");
      });
      ROCKS.forEach(function(rk){
        if(!rk.nextmere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(42,157,143,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(184,242,216,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,62.5,86.4);
      drawTerraceFire17(59.5,85.5,t);
      drawPortal(54.5,83.5,t);
      [[57,84],[58,85],[57,85]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#1f4e46");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#ff8a6a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#b8f2d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(57+bi*4)*TILE,by0=(83.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#7ad8a8","#ff8a6a","#ffd98a","#8a6ae8"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard17(55.5,81.5,t,"REGATTA");
      drawBoard17(54.5,85.5,t,"SEASON");
      drawBoard17(56.5,86.5,t,"REMATCH VI");
    }
    if(dist(P.x,P.y,36.5,58.5)<30)drawPortal(36.5,58.5,t);
    if(dist(P.x,P.y,59.5,59.5)<30){
      0;
      if(flag("rematch5LadderDone")&&L.rematch6Count&&L.rematch6Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch6Label="SIXTH SEASON · RUNG "+(L.rematch6Count()+1)+" / 7";
        ctx.strokeText(rematch6Label,64*TILE,56.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch6Label,64*TILE,56.2*TILE);
      }
    }
    if(dist(P.x,P.y,31.5,65.5)<30)drawBoard17(31.5,65.5,t,"REMATCH VI");
    /* shore leave chapter eight: a warm light where an afternoon waits */
    if(L.shoreLeave8){
      L.shoreLeave8.forEach(function(sl){
        if(flag("leave8_"+sl.id))return;
        if(sl.needs&&!flag(sl.needs))return;
        if(dist(P.x,P.y,sl.x,sl.y)>30)return;
        var lx=sl.x*TILE,ly=sl.y*TILE-18+Math.sin(t*2.4+sl.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(255,232,200,.65)");
        g.addColorStop(1,"rgba(255,232,200,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#fff3d0");
      });
    }
    /* personal seventh chapters: a warm light where a choice waits */
    if(L.personalQuests7){
      L.personalQuests7.forEach(function(q){
        var st=L.personal7Stage?L.personal7Stage(q.id):0;
        var begun=q.id==="odessa"?7:13,done=q.id==="odessa"?8:14,need=q.id==="odessa"?6:12;
        var pt=st===begun?q.resolve:(st>=need&&st<done?q.start:null);
        if(!pt||dist(P.x,P.y,pt.x,pt.y)>30)return;
        var lx=pt.x*TILE,ly=pt.y*TILE-18+Math.sin(t*2.4+pt.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(184,242,216,.65)");
        g.addColorStop(1,"rgba(184,242,216,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#fff3d0");
      });
    }
    /* the ninth verse: four rings and the rest left open over still water */
    var verse9=L.stillVerse9State?L.stillVerse9State():null;
    if(L.stillWater&&(verse9||(L.stillVerse9Ready&&L.stillVerse9Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<9;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(122,216,168,"+(0.55-ring*.05)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, kept next */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse9){
        var noteColors=["#b8e8e2","#3aa8d8","#ffd98a","#7ad8a8"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/9);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="nextward"){
    drawBells17(t);
    var nova=L.nova17State?L.nova17State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(122,216,168,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(122,216,168,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="nextward"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally17=L.ally17State?L.ally17State():null;
  if(ally17&&P.mode==="foot"){
    drawPerson(ally17.x,ally17.y,ally17.look,ally17.dir,ally17.walkPh,ally17.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally17.x*TILE,(ally17.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally17.x*TILE,(ally17.y-2.1)*TILE);
  }
};
var _drawTideclamp17=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp17(e,t);
  if(e.kind!=="nextclamp"&&e.kind!=="nextbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#7ad8a8";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#b8f2d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith17=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unkept"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith17(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#7ad8a8";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#b8f2d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#7ad8a8";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#7ad8a8");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith17(e,t);
  if(e.kind!=="nextwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#7ad8a8";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(10,60,40,.45)");
};
L.version="wick-expansion-17";
})();
