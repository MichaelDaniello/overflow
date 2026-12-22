/* Wick Expansion XXVII, continued — Latchmere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   door-unlatched shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb27(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness27(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle27(){return L.ngCycle?L.ngCycle():0}

/* ---------- Latchmere & old-shore dialogue ---------- */
var _talkTo27=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Miriam Venn"){
    face();
    showDialogue("Miriam Venn — The Eighteenth Verse",flag("latchmereBoss")?
      ["The door-latches stand unlatched together and the latchlight terrace sleeps properly for the first time since the keeping of the unlatched door. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the nineteenth keeping.",
       "Cora writes that the keeping of the unlatched door approves. Bess writes that the keeping of the kettle-warmth approves. Mira Solace writes that the keeping-after-next approves. Odile writes that the keeping-next approves. Alba writes that the keeping approves. Berta writes that the hearth approves. Mabel writes that the bloom approves. Hazel writes that the remainder approves. Briar writes that the correction approves. Ivo writes that the margin approves. Hollis writes that dusk approves. Selene writes that dawn approves. Iona writes that the listening approves. I wrote back that the keeping of the unlatched door approves of all fourteen, with the door left unlatched, which is the whole arrangement, really."]:
      ["Miriam Venn. I keep the inn, the dock ledger, and the eighteenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Cora Bellamy counts cups, and leave the door unlatched hopeful.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unarrived rehearses down there, unarrived. I tell them it's the door-latches settling on their hinges. Mostly I believe that."],
      function(){openShop("eighteenthVerseInn")});
    return;
  }
  if(name==="Elias Venn"){
    face();
    showDialogue("Elias Venn — The Latchwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; Tamsin keeps what Alder leaves later, Hester keeps the welcome, Joss keeps the return, Marlow keeps the window-light, Caspar keeps it lit, Amos keeps it warm, Felix keeps it set — and I keep the door unlatched. Tell Maren the amberglass terrace misses her handwriting — the deep's is kinder, and she'll want to argue about it.",
       "Door-cloth, captain, and a Latchmere charm. Door unlatched, never hurried, and stronger for it."]:
      ["Elias Venn. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table — and I keep what Felix leaves with the door unlatched. Somebody has to mind the empty doorway.",
       "The Nineteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the door-latches keep."],
      function(){openShop("latchwrightsBothy")});
    return;
  }
  if(name==="Ilse Marr"){
    face();
    showDialogue("Ilse Marr — Provisions & Fisher",[
      "Ilse Marr. Provisions, potions, hingefigs from the latchlight terrace, and doorcloth bales for the trade — Ysolt in Gulvane pays ◆532 a crate and pretends she isn't excited. I leave that in the ledger by the unlatched door. She is excited.",
      "Latchfin run amberglass off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("ilse")});
    return;
  }
  if(name==="Rue Venn"){
    face();
    showDialogue("Rue Venn — Latch-runner",flag("echoesLatchDone")?
      ["You unlatched them together! Six doors at a time, nearest five untouched — Miriam wrote it in the ledger margin in amberglass ink, which is basically a proclamation. The Unarrived stood up, though. I saw the latch-light change. Don't tell Miriam I saw that either."]:
      ["I'm Rue. I run latch errands for Miriam when the hinges are right, which is always, because the doors here have a schedule and no keeper. Elias is my father. He says the door-latches are a lock the door-unlatched shore picks.",
       "A latch turned here is felt six doors down, captain, and the nearest five stay as they are — that's the rule of the house. Unlatch all nineteen together and the reliquary opens. When it does, something below stands up. Don't tell Miriam I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("latchmereVisited")&&!flag("tomasLatchmere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasLatchmere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the unlatched door — same G, latch verse. Machinery notices a twenty-seventh shore, and this one's the nineteenth keeping, in the middle water between Keptmere and Tendermere.",
      "Doorcloth bales in the hold, door-latches that remember an order, an Unarrived below the latchlight terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the unlatched door."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb27("latch")&&!flag("ysoltLatchmere")){
    face();setFlag("ysoltLatchmere");
    showDialogue("Ysolt the Pale — The Nineteenth Tide",[
      "You brought it home. The Latch Orb — a nineteenth keeping in a stone, humming in G and below G and with the door left unlatched all at once. I am not jealous. I am merely... taking notes at speed, in amberglass ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in latch order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Cora Bellamy"&&flag("latchmereVisited")&&!flag("coraLatchmere")){
    face();setFlag("coraLatchmere");
    showDialogue("Cora Bellamy — The Seventeenth Verse",[
      "Twenty-seven shores, captain, and a door between porcelain and amberglass on my east stones. Miriam writes that the keeping of the unlatched door approves of the keeping of the set table. I wrote back that the keeping of the set table approves of the keeping of the unlatched door, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the seventeenth verse. The good prices, for a crew the deep leaves set at the table, place set."],
      function(){openShop("seventeenthVerseInn")});
    return;
  }
  if(name==="Felix Marrow"&&flag("latchmereVisited")&&!flag("felixLatchmere")){
    face();setFlag("felixLatchmere");
    showDialogue("Felix Marrow — The Tablewright's Bothy",[
      "Elias keeps what I leave set now, captain, in amberglass ink, with opinions. I mind the keeping of the set table, he minds the keeping of the unlatched door, Amos minds the kettle-warmth, Caspar minds the window-light, Marlow minds the threshold, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes sixteen of us and the deep.",
      "Table-cloth, captain, and a Tablemere charm. Place set, never hurried. Elias's door-cloth hangs unlatched, and I shall deny saying so in writing."],
      function(){openShop("tablewrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch16LadderDone")&&!flag("odessaRematch16Talk")){
    face();setFlag("odessaRematch16Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the sixteenth season, Gullwing — Pell to me, herself, every rung in order, sixteen times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and ten rematch seasons lost by a bootlace — and here we both are, past the end of the chart seventeen times over.",
      "Shore leave on the Latchmere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Door unlatched."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch15LadderDone")&&
     L.rematch16Count&&L.rematch16Count()<7&&!flag("odessaRematch16ReadyTalk")){
    face();setFlag("odessaRematch16ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a sixteenth season, Gullwing, and I go last, obviously, on door-unlatched water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Tablemere, and Latchmere.",
      "Eat first. House rule travels to sixteenth seasons, too. Then canvas, captain — properly, sixteen more times."]);
    return;
  }
  _talkTo27(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective27=updateObjective;
updateObjective=function(){
  _updateObjective27();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests17||[]).forEach(function(q){
    var st=L.personal17Stage?L.personal17Stage(q.id):0;
    var begun=q.id==="odessa"?27:33;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="latchdeep"&&!flag("echoesLatchDone")){
    var prog=L.latchEchoProgress?L.latchEchoProgress():0;
    setObjective("The <b>Latchward Deep</b>: unlatch the <b>nineteen door-latches</b> together — a latch turned here is felt six doors down, and the nearest five stay as they are ("+prog+" / 19 unlatched). Nobody is unlatched alone here. The lever by the door re-deals the pattern.");
  }else if(P.map==="latchdeep"&&flag("echoesLatchDone")&&!flag("latchmereBoss"))
    setObjective("The <b>Unarrived</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the unlatched door.");
  else if(L.stillVerse19Ready&&L.stillVerse19Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>nineteenth verse</b> — answer in latch order: gale, prism, tide, above, and the rest left unlatched. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — seventeenth chapter: "+activeQ.crew+" is waiting on Latchmere, at "+activeQ.resolve.label.replace("Personal XVII: ","")+". Together, as always.");
  else if(flag("stillVerse18Met")&&!flag("latchmereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>latch current</b>: <b>Latchmere</b>, the twenty-seventh shore, lies in the middle sea south of Gull's Rest, between Keptmere and Tendermere, off Sothmere's north-east water — eighteenth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("latchmereVisited")&&!flag("latchmereBoss")&&P.map==="world"&&
          dist(P.x,P.y,47,72)<22)
    setObjective("<b>Latchmere</b>, the Shore of the Door Left Unlatched: inn and latchwright's bothy north, provisions southwest, and the <b>Latchward Deep</b> below the south stones — nineteen door-latches, a latch felt six doors down.");
};
var _updatePrompt27=updatePrompt;
updatePrompt=function(){
  _updatePrompt27();
  var label=null;
  if(P.map==="latchdeep")label="The Latchward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,47,72)<16)
    label=dist(P.x,P.y,47,72.5)<8?"Latchmere":"The Latchlight Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,47,72)<16&&(!window.__shoreUp||__shoreUp("latchmere")))
    label="The Latch Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"latchmere",name:"Latchmere",x:47,y:72,rx:8.5,ry:4.6,color:"#1e6e5e",
     known:function(){return flag("stillVerse18Met")||flag("latchmereVisited")},
     visited:function(){return flag("latchmereVisited")},
     gate:"Eighteenth-verse water",
     desc:"The Shore of the Door Left Unlatched, twenty-seventh shore: latchlight terraces, doorcloth rows, Miriam's inn, Elias's latchwright's bothy, and the Latchward Deep below. Charted only once the deep has answered eighteen times; the latch current opens between Keptmere and Tendermere."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu27=renderMenu;
renderMenu=function(){
  _renderMenu27();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("latchmereVisited"))extra.push("Made port at <b>Latchmere</b>, the Shore of the Door Left Unlatched — twenty-seventh shore, charted by the eighteenth verse.");
    if(flag("echoesLatchDone"))extra.push("Unlatched the <b>nineteen door-latches</b> of the Latchward Deep together, six doors at a time — the nearest five untouched, with the door left unlatched.");
    if(flag("latchmereBoss"))extra.push("Silenced <b>the Unarrived</b> below Latchmere. The chord, heard in the keeping of the unlatched door.");
    if(hasOrb27("latch"))extra.push("Claimed the <b>Latch Orb</b>, a nineteenth keeping in a stone.");
    var l9=L.leave18Count?L.leave18Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter eighteen</b>: "+l9+" / 6 afternoons. Six berths, eighteen chapters, supper witnessed.");
    var p8=L.personal17Count?L.personal17Count():0;
    if(p8)extra.push("Crew personal quests, <b>seventeenth chapters</b>: "+p8+" / 5 matters. Six berths, seventeen chapters, supper witnessed.");
    var rc7=L.rematch16Count?L.rematch16Count():0;
    if(flag("rematch16LadderDone"))extra.push("Beat the <b>whole rival roster a sixteenth time</b> in the sixteenth rematch season — the Sixteenth Season Pennant flies.");
    else if(rc7)extra.push("Sixteenth rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch15LadderDone"))extra.push("The <b>sixteenth rematch season</b> is uncovered — every rival on the board wants a sixteenth season, in order.");
    if(flag("stillVerse19Met"))extra.push("Answered <b>Leviathan</b> a nineteenth time, in latch order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse18Met")&&!flag("latchmereVisited"))
      undertakings.push("Sail the <b>latch current</b> in the middle water between Keptmere and Tendermere to <b>Latchmere</b>, the twenty-seventh shore — eighteenth-verse water.");
    else if(!flag("stillVerse18Met")&&ngCycle27()>=17)
      undertakings.push("Maren's door-unlatched margin in the middle water between Keptmere and Tendermere is blank, for now. Some shores are charted only once the deep has <b>answered eighteen times</b>.");
    if(flag("latchmereVisited")&&!flag("latchmereBoss"))
      undertakings.push("Unlatch the <b>nineteen door-latches</b> below Latchmere together and face the <b>Unarrived</b> — eat first. Miriam's rule.");
    if(L.shoreLeave18){
      var open9=L.shoreLeave18.filter(function(sl){return !flag("leave18_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter eighteen</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XVIII: ","")}).join(", ")+".");
      else if(open9.length&&flag("latchmereVisited"))
        undertakings.push("Crew shore leave, <b>chapter eighteen</b>, waits across the shores — Wren and the full crew on Latchmere, Maren, Briony and Odessa on Tablemere, Tova on Kettlemere. Chapter seventeen first, each of them.");
    }
    if(L.personalQuests17){
      var open8=L.personalQuests17.filter(function(q){
        var st=L.personal17Stage?L.personal17Stage(q.id):0;
        return st<(q.id==="odessa"?26:32)});
      var begun8=L.personalQuests17.filter(function(q){
        var st=L.personal17Stage?L.personal17Stage(q.id):0;
        return st===(q.id==="odessa"?27:33)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>seventeenth chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Latchmere"}).join(", ")+".");
      else if(open8.length&&flag("latchmereVisited"))
        undertakings.push("Crew personal quests, <b>seventeenth chapters</b>, wait on Tablemere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Latchmere. Sixteenth chapters first, each of them.");
    }
    if(flag("rematch15LadderDone")&&!flag("rematch16LadderDone")&&L.rematch16Ladder){
      var nextRung=L.rematch16Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>sixteenth rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Tablemere, and Latchmere. Eat first. House rule.");
    }
    if(L.stillVerse19Ready&&L.stillVerse19Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>nineteenth verse</b> — answer in latch order — gale, prism, tide, above — rest left unlatched. Answer, don't threaten.");
    else if(ngCycle27()>=18&&flag("stillVerse18Met")&&!flag("stillVerse19Met"))
      undertakings.push("The <b>nineteenth verse</b> waits on a nineteenth listening: whole chord, eighteenth verse answered again, Unarrived silenced — then the Still Water, in latch order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("latchmereBoss"))bits.push("The Unarrived, silenced.");
    else if(flag("latchmereVisited"))bits.push("Latchmere, twenty-seventh shore, charted.");
    if(L.leave18Count&&L.leave18Count()>0)
      bits.push("Shore leave chapter eighteen: "+L.leave18Count()+" / 6 afternoons.");
    if(L.personal17Count&&L.personal17Count()>0)
      bits.push("Personal seventeenth chapters: "+L.personal17Count()+" / 5 matters.");
    if(flag("rematch16LadderDone"))bits.push("Champion of the sixteenth season, Pell to Odessa herself, sixteen times over.");
    else if(L.rematch16Count&&L.rematch16Count()>0)
      bits.push("Sixteenth rematch season: "+L.rematch16Count()+" / 7 rungs beaten.");
    if(flag("stillVerse19Met"))bits.push("Leviathan answered nineteen times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD27=updateHUD;
updateHUD=function(){
  _updateHUD27();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="latchdeep"&&!flag("echoesLatchDone")&&L.latchEchoProgress){
    extra="Door-latches "+L.latchEchoProgress()+" / 19 unlatched";
  }else if(L.stillVerse19Ready&&L.stillVerse19Ready()&&P.mode==="sail")
    extra="The nineteenth verse waits";
  else if(flag("rematch15LadderDone")&&L.rematch16Count&&
          L.rematch16Count()<7&&P.mode==="sail")
    extra="Sixteenth season rung "+(L.rematch16Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: latchlight terrace, echoes, boards -------- */
function drawBoard27(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#5e3428");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#1e6e5e";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#e8d8a8";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e3428";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire27(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,21,6,"rgba(21,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9a8a7a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#e8d8a8";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawEchoes27(t){
  var mask=L.latchEchoMask?L.latchEchoMask():0;
  var rung={};
  for(var k=0;k<19;k++)rung[k]=!!(mask&(1<<k));
  if(flag("echoesLatchDone"))for(var m=0;m<19;m++)rung[m]=true;
  var echoes=L.latchEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,10.4*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* door-latch on its stand, brighter once unlatched, hinge-light curling */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#1e6e5e":"#4a3a34";ctx.beginPath();
    ctx.moveTo(x,baseY-46+bob);
    ctx.quadraticCurveTo(x+14,baseY-42+bob,x+15,baseY-22+bob);
    ctx.lineTo(x-15,baseY-22+bob);
    ctx.quadraticCurveTo(x-14,baseY-42+bob,x,baseY-46+bob);
    ctx.closePath();ctx.fill();
    ctx.fillStyle=lit?"#fff3d8":"#8a6a5a";ctx.beginPath();
    ctx.moveTo(x,baseY-42+bob);
    ctx.quadraticCurveTo(x+10,baseY-39+bob,x+11,baseY-25+bob);
    ctx.lineTo(x-11,baseY-25+bob);
    ctx.quadraticCurveTo(x-10,baseY-39+bob,x,baseY-42+bob);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle=lit?"#8a4a2a":"#5e4a42";ctx.lineWidth=1.8;
    for(var s2=-1;s2<=1;s2++){
      ctx.beginPath();ctx.moveTo(x+s2*7,baseY-40+bob);
      ctx.quadraticCurveTo(x+s2*9,baseY-32+bob,x+s2*8,baseY-25+bob);ctx.stroke();
    }
    circ(x,baseY-18+bob,4,"rgba(255,248,230,.92)");
    if(lit){
      for(var f=0;f<6;f++){
        var fa=f/6*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*16,baseY-32+bob+Math.sin(fa)*11,2.8,"#ffffff");
        circ(x+Math.cos(fa)*16-1,baseY-33+bob+Math.sin(fa)*11,1.1,"#ffffff");
      }
      var g=ctx.createRadialGradient(x,baseY-32+bob,2,x,baseY-32+bob,36);
      g.addColorStop(0,"rgba(255,154,74,.55)");
      g.addColorStop(1,"rgba(255,154,74,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-32+bob,36,0,6.283);ctx.fill();
    }
    ctx.font="800 9px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=lit?"#ffe8c8":"#fff3d8";
    ctx.fillText(String(i+1),x,baseY+24);
  });
}
var _render27=render;
render=function(t){
  _render27(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness27();
  if(P.map==="world"){
    if((dist(P.x,P.y,47,72)<38||dist(ship.x,ship.y,47,72)<38)&&(!window.__shoreUp||__shoreUp("latchmere"))){
      var tintA=1-dark*.45;
      for(var gy=68;gy<77;gy++)for(var gx=38;gx<56;gx++){
        var ex=(gx+.5-47)/8.5,ey=(gy+.5-72)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,184,74,"+(.3*tintA).toFixed(3)+")");
      }
      ell(40*TILE,70.8*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(40*TILE,70.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(52*TILE,75.2*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(52*TILE,75.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.latchmere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(255,184,120,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fff3d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#2e8a7a");
      });
      ROCKS.forEach(function(rk){
        if(!rk.latchmere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(184,106,74,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,46.5,75.4);
      drawTerraceFire27(49.5,74.5,t);
      drawPortal(54.5,72.5,t);
      [[51,73],[50,74],[51,74]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#5e3428");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#7ad8c8");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fff3d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(41+bi*4)*TILE,by0=(72.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#1e6e5e","#7ad8c8","#ffd98a","#2a7a6e"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard27(53.5,70.5,t,"REGATTA");
      drawBoard27(53.5,74.5,t,"SEASON");
      drawBoard27(50.5,75.5,t,"REMATCH XVI");
    }
    if(dist(P.x,P.y,119.5,59.5)<30)drawPortal(119.5,59.5,t);
    if(dist(P.x,P.y,58.5,61.5)<30){
      0;
      if(flag("rematch15LadderDone")&&L.rematch16Count&&L.rematch16Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch16Label="SIXTEENTH SEASON · RUNG "+(L.rematch16Count()+1)+" / 7";
        ctx.strokeText(rematch16Label,58.5*TILE,58.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch16Label,58.5*TILE,58.2*TILE);
      }
    }
    if(dist(P.x,P.y,117.5,61.5)<30)drawBoard27(117.5,61.5,t,"REMATCH XVI");
    /* shore leave chapter eighteen: a warm light where an afternoon waits */
    if(L.shoreLeave18){
      L.shoreLeave18.forEach(function(sl){
        if(flag("leave18_"+sl.id))return;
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
    /* personal seventeenth chapters: a warm light where a choice waits */
    if(L.personalQuests17){
      L.personalQuests17.forEach(function(q){
        var st=L.personal17Stage?L.personal17Stage(q.id):0;
        var begun=q.id==="odessa"?27:33,done=q.id==="odessa"?28:34,need=q.id==="odessa"?26:32;
        var pt=st===begun?q.resolve:(st>=need&&st<done?q.start:null);
        if(!pt||dist(P.x,P.y,pt.x,pt.y)>30)return;
        var lx=pt.x*TILE,ly=pt.y*TILE-18+Math.sin(t*2.4+pt.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(253,238,244,.65)");
        g.addColorStop(1,"rgba(253,238,244,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#fff3d0");
      });
    }
    /* the nineteenth verse: four rings and the rest left open over still water */
    var verse12=L.stillVerse19State?L.stillVerse19State():null;
    if(L.stillWater&&(verse12||(L.stillVerse19Ready&&L.stillVerse19Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<16;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(255,184,74,"+(0.55-ring*.035)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, with the door left unlatched */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse12){
        var noteColors=["#3aa8d8","#7ad8a8","#ffd98a","#7ad8c8"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/16);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="latchdeep"){
    drawEchoes27(t);
    var nova=L.nova27State?L.nova27State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(255,184,74,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(255,184,74,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="latchdeep"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally27=L.ally27State?L.ally27State():null;
  if(ally27&&P.mode==="foot"){
    drawPerson(ally27.x,ally27.y,ally27.look,ally27.dir,ally27.walkPh,ally27.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally27.x*TILE,(ally27.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally27.x*TILE,(ally27.y-2.1)*TILE);
  }
};
var _drawTideclamp27=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp27(e,t);
  if(e.kind!=="latchclamp"&&e.kind!=="latchbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#2e8a7a";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fff3d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith27=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unarrived"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith27(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#2e8a7a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fff3d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#2e8a7a";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#2e8a7a");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith27(e,t);
  if(e.kind!=="latchwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#2e8a7a";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-27";
})();
