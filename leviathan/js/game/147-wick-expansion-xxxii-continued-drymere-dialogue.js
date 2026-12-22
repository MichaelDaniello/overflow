/* Wick Expansion XXXII, continued — Drymere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   dry shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb32(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness32(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle32(){return L.ngCycle?L.ngCycle():0}

/* ---------- Drymere & old-shore dialogue ---------- */
var _talkTo32=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Petra Fenn"){
    face();
    showDialogue("Petra Fenn — The Twenty-third Verse",flag("drymereBoss")?
      ["The drying-racks stand lit together and the emberlight terrace sleeps properly for the first time since the keeping of the drying. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the twenty-fourth keeping.",
       "Maud writes that the keeping of the hook approves. Clover writes that the keeping of the mat approves. Odette writes that the keeping of the step approves. Agnes writes that the keeping of the porch approves. Miriam writes that the keeping of the unlatched door approves. Bess writes that the keeping of the kettle-warmth approves. Mira Solace writes that the keeping-after-next approves. Odile writes that the keeping-next approves. Alba writes that the keeping approves. Berta writes that the hearth approves. Mabel writes that the bloom approves. Hazel writes that the remainder approves. Briar writes that the correction approves. Ivo writes that the margin approves. Hollis writes that dusk approves. Selene writes that dawn approves. Iona writes that the listening approves. I wrote back that the keeping of the drying approves of all of them, left drying by the fire, which is the whole arrangement, really."]:
      ["Petra Fenn. I keep the inn, the dock ledger, and the twenty-third verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Odette Lark counts cups, and leave the rack left warm hopeful.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Undried rehearses down there, undried. I tell them it's the drying-racks settling on their treads. Mostly I believe that."],
      function(){openShop("twentythirdVerseInn")});
    return;
  }
  if(name==="Jonas Fenn"){
    face();
    showDialogue("Jonas Fenn — The Drywright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; Tamsin keeps what Alder leaves later, Hester keeps the welcome, Joss keeps the return, Marlow keeps the window-light, Caspar keeps it lit, Amos keeps it warm, Felix keeps it set, Elias keeps it unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat, Otto keeps what Ezra leaves hanging by the door — and I keep what Otto leaves drying by the fire. Tell Maren the ember terrace misses her handwriting — the deep's is kinder, and she'll want to argue about it.",
       "Dry-cloth, captain, and a Drymere charm. Rack left warm, never hurried, and stronger for it."]:
      ["Jonas Fenn. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat, Otto keeps what Ezra leaves hanging by the door — and I keep what Otto leaves drying by the fire. Somebody has to mind what comes in soaked.",
       "The Twenty-fourth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the drying-racks keep."],
      function(){openShop("drywrightsBothy")});
    return;
  }
  if(name==="Clara Ash"){
    face();
    showDialogue("Clara Ash — Provisions & Fisher",[
      "Clara Ash. Provisions, potions, hearthplums from the emberlight terrace, and drying-rack crates for the trade — Ysolt in Gulvane pays ◆716 a crate and pretends she isn't excited. I leave that in the ledger by the warm rack. She is excited.",
      "Dryfin run ember-bright off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("clara")});
    return;
  }
  if(name==="Nico Fenn"){
    face();
    showDialogue("Nico Fenn — Rack-runner",flag("echoesDryDone")?
      ["You lit them together! Six racks back and eight racks on at a time, nearest racks untouched — Petra wrote it in the ledger margin in ember ink, which is basically a proclamation. The Undried stood up, though. I saw the ember-light change. Don't tell Petra I saw that either."]:
      ["I'm Nico. I run rack errands for Petra when the racks are warm, which is always, because the fires here have a schedule and no keeper. Jonas is my father. He says the drying-racks are a lock the dry shore picks.",
       "A knock here is answered six racks back and eight racks on down, captain, and the nearest racks keep their counsel — that's the rule of the house. Light all twenty-four together and the reliquary opens. When it does, something below stands up. Don't tell Petra I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("drymereVisited")&&!flag("tomasDrymere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasDrymere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the drying — same G, dry verse. Machinery notices a thirty-second shore, and this one's the twenty-fourth keeping, in the east water beyond Hookmere, past the second chart's edge.",
      "Woven dry crates in the hold, drying-racks that remember an order, an Undried below the emberlight terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the drying."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb32("dry")&&!flag("ysoltDrymere")){
    face();setFlag("ysoltDrymere");
    showDialogue("Ysolt the Pale — The Twenty-fourth Tide",[
      "You brought it home. The Dry Orb — a twenty-fourth keeping in a stone, humming in G and below G and left drying by the fire all at once. I am not jealous. I am merely... taking notes at speed, in ember ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in dry order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Maud Harrow"&&flag("drymereVisited")&&!flag("maudDrymere")){
    face();setFlag("maudDrymere");
    showDialogue("Maud Harrow — The Twenty-second Verse",[
      "Thirty-two shores, captain, and a door between sea-green and ember on my east stones. Petra writes that the keeping of the drying approves of the keeping of the hook. I wrote back that the keeping of the hook approves of the keeping of the drying, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the twenty-second verse. The good prices, for a crew the deep leaves with the hook left ready."],
      function(){openShop("twentysecondVerseInn")});
    return;
  }
  if(name==="Otto Harrow"&&flag("drymereVisited")&&!flag("ottoDrymere")){
    face();setFlag("ottoDrymere");
    showDialogue("Otto Harrow — The Hookwright's Bothy",[
      "Jonas keeps what I leave drying by the fire now, captain, in ember ink, with opinions. I mind the keeping of the hook, he minds the keeping of the drying, Ezra minds the keeping of the mat, Barnaby minds the keeping of the step, Ambrose minds the keeping of the porch, Elias minds the keeping of the unlatched door, Amos minds the kettle-warmth, Felix minds the set table, Caspar minds the window-light, Marlow minds the threshold, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes twenty-two of us and the deep.",
      "Hook-cloth, captain, and a Hookmere charm. Hook left ready, never hurried. Jonas's dry-cloth dries ready, and I shall deny saying so in writing."],
      function(){openShop("hookwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch21LadderDone")&&!flag("odessaRematch21Talk")){
    face();setFlag("odessaRematch21Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the twenty-first season, Gullwing — Pell to me, herself, every rung in order, twenty-one times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and twenty-one rematch seasons lost by a bootlace — and here we both are, past the end of the chart twenty-two times over.",
      "Shore leave on the Drymere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Rack left warm."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch20LadderDone")&&
     L.rematch21Count&&L.rematch21Count()<7&&!flag("odessaRematch21ReadyTalk")){
    face();setFlag("odessaRematch21ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a twenty-first season, Gullwing, and I go last, obviously, on dry water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Hookmere, and Drymere.",
      "Eat first. House rule travels to twenty-first seasons, too. Then canvas, captain — properly, twenty-one more times."]);
    return;
  }
  _talkTo32(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective32=updateObjective;
updateObjective=function(){
  _updateObjective32();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests22||[]).forEach(function(q){
    var st=L.personal22Stage?L.personal22Stage(q.id):0;
    var begun=q.id==="odessa"?37:43;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="drydeep"&&!flag("echoesDryDone")){
    var prog=L.dryEchoProgress?L.dryEchoProgress():0;
    setObjective("The <b>Dryward Deep</b>: light the <b>twenty-four drying-racks</b> together — a knock here is answered six racks back and eight racks on down, and the nearest racks keep their counsel ("+prog+" / 24 lit). Nobody is lit alone here. The lever by the door re-deals the pattern.");
  }else if(P.map==="drydeep"&&flag("echoesDryDone")&&!flag("drymereBoss"))
    setObjective("The <b>Undried</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the drying.");
  else if(L.stillVerse24Ready&&L.stillVerse24Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>twenty-fourth verse</b> — answer in dry order: tide, above, gale, prism, and the rest left drying by the fire. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — twenty-second chapter: "+activeQ.crew+" is waiting on Drymere, at "+activeQ.resolve.label.replace("Personal XXII: ","")+". Together, as always.");
  else if(flag("stillVerse23Met")&&!flag("drymereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>dry current</b>: <b>Drymere</b>, the thirty-second shore, lies in the east water beyond Hookmere, past the second chart's edge — twenty-third-verse water. Press <b>C</b> for the great chart.");
  else if(flag("drymereVisited")&&!flag("drymereBoss")&&P.map==="world"&&
          dist(P.x,P.y,175,62)<22)
    setObjective("<b>Drymere</b>, the Shore of What Was Left Drying: inn and drywright's bothy north, provisions southwest, and the <b>Dryward Deep</b> below the south stones — twenty-four drying-racks, a knock answered six racks back and eight racks on down.");
};
var _updatePrompt32=updatePrompt;
updatePrompt=function(){
  _updatePrompt32();
  var label=null;
  if(P.map==="drydeep")label="The Dryward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,175,62)<16)
    label=dist(P.x,P.y,175,62.5)<8?"Drymere":"The Emberlight Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,175,62)<16&&(!window.__shoreUp||__shoreUp("drymere")))
    label="The Dry Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"drymere",name:"Drymere",x:175,y:62,rx:8.5,ry:4.6,color:"#7a3a1e",
     known:function(){return flag("stillVerse23Met")||flag("drymereVisited")},
     visited:function(){return flag("drymereVisited")},
     gate:"Twenty-third-verse water",
     desc:"The Shore of What Was Left Drying, thirty-second shore: emberlight terraces, linen rows, Petra's inn, Jonas's drywright's bothy, and the Dryward Deep below. Charted only once the deep has answered twenty-three times; the dry current opens beyond Hookmere."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu32=renderMenu;
renderMenu=function(){
  _renderMenu32();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("drymereVisited"))extra.push("Made port at <b>Drymere</b>, the Shore of What Was Left Drying — thirty-second shore, charted by the twenty-third verse.");
    if(flag("echoesDryDone"))extra.push("Lit the <b>twenty-four drying-racks</b> of the Dryward Deep together, six racks back and eight racks on at a time — the nearest racks untouched, left drying by the fire.");
    if(flag("drymereBoss"))extra.push("Silenced <b>the Undried</b> below Drymere. The chord, heard in the keeping of the drying.");
    if(hasOrb32("dry"))extra.push("Claimed the <b>Dry Orb</b>, a twenty-fourth keeping in a stone.");
    var l9=L.leave23Count?L.leave23Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter twenty-three</b>: "+l9+" / 6 afternoons. Six berths, twenty-three chapters, supper witnessed.");
    var p8=L.personal22Count?L.personal22Count():0;
    if(p8)extra.push("Crew personal quests, <b>twenty-second chapters</b>: "+p8+" / 5 matters. Six berths, twenty-two chapters, supper witnessed.");
    var rc7=L.rematch21Count?L.rematch21Count():0;
    if(flag("rematch21LadderDone"))extra.push("Beat the <b>whole rival roster a twenty-first time</b> in the twenty-first rematch season — the Twenty-first Season Pennant flies.");
    else if(rc7)extra.push("Twenty-first rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch20LadderDone"))extra.push("The <b>twenty-first rematch season</b> is uncovered — every rival on the board wants a twenty-first season, in order.");
    if(flag("stillVerse24Met"))extra.push("Answered <b>Leviathan</b> a twenty-fourth time, in dry order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse23Met")&&!flag("drymereVisited"))
      undertakings.push("Sail the <b>dry current</b> in the east water beyond Hookmere, past the second chart's edge to <b>Drymere</b>, the thirty-second shore — twenty-third-verse water.");
    else if(!flag("stillVerse23Met")&&ngCycle32()>=22)
      undertakings.push("Maren's dry margin in the east water beyond Hookmere, past the second chart's edge is blank, for now. Some shores are charted only once the deep has <b>answered twenty-three times</b>.");
    if(flag("drymereVisited")&&!flag("drymereBoss"))
      undertakings.push("Light the <b>twenty-four drying-racks</b> below Drymere together and face the <b>Undried</b> — eat first. Petra's rule.");
    if(L.shoreLeave23){
      var open9=L.shoreLeave23.filter(function(sl){return !flag("leave23_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter twenty-three</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XXIII: ","")}).join(", ")+".");
      else if(open9.length&&flag("drymereVisited"))
        undertakings.push("Crew shore leave, <b>chapter twenty-three</b>, waits across the shores — Wren and the full crew on Drymere, Maren, Briony and Odessa on Hookmere, Tova on Matmere. Chapter twenty-two first, each of them.");
    }
    if(L.personalQuests22){
      var open8=L.personalQuests22.filter(function(q){
        var st=L.personal22Stage?L.personal22Stage(q.id):0;
        return st<(q.id==="odessa"?36:42)});
      var begun8=L.personalQuests22.filter(function(q){
        var st=L.personal22Stage?L.personal22Stage(q.id):0;
        return st===(q.id==="odessa"?37:43)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>twenty-second chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Drymere"}).join(", ")+".");
      else if(open8.length&&flag("drymereVisited"))
        undertakings.push("Crew personal quests, <b>twenty-second chapters</b>, wait on Hookmere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Drymere. Twenty-first chapters first, each of them.");
    }
    if(flag("rematch20LadderDone")&&!flag("rematch21LadderDone")&&L.rematch21Ladder){
      var nextRung=L.rematch21Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>twenty-first rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Hookmere, and Drymere. Eat first. House rule.");
    }
    if(L.stillVerse24Ready&&L.stillVerse24Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>twenty-fourth verse</b> — answer in dry order — tide, above, gale, prism — rest left drying by the fire. Answer, don't threaten.");
    else if(ngCycle32()>=23&&flag("stillVerse23Met")&&!flag("stillVerse24Met"))
      undertakings.push("The <b>twenty-fourth verse</b> waits on a twenty-fourth listening: whole chord, twenty-third verse answered again, Undried silenced — then the Still Water, in dry order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("drymereBoss"))bits.push("The Undried, silenced.");
    else if(flag("drymereVisited"))bits.push("Drymere, thirty-second shore, charted.");
    if(L.leave23Count&&L.leave23Count()>0)
      bits.push("Shore leave chapter twenty-three: "+L.leave23Count()+" / 6 afternoons.");
    if(L.personal22Count&&L.personal22Count()>0)
      bits.push("Personal twenty-second chapters: "+L.personal22Count()+" / 5 matters.");
    if(flag("rematch21LadderDone"))bits.push("Champion of the twenty-first season, Pell to Odessa herself, twenty-one times over.");
    else if(L.rematch21Count&&L.rematch21Count()>0)
      bits.push("Twenty-first rematch season: "+L.rematch21Count()+" / 7 rungs beaten.");
    if(flag("stillVerse24Met"))bits.push("Leviathan answered twenty-four times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD32=updateHUD;
updateHUD=function(){
  _updateHUD32();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="drydeep"&&!flag("echoesDryDone")&&L.dryEchoProgress){
    extra="Drying-racks "+L.dryEchoProgress()+" / 24 lit";
  }else if(L.stillVerse24Ready&&L.stillVerse24Ready()&&P.mode==="sail")
    extra="The twenty-fourth verse waits";
  else if(flag("rematch20LadderDone")&&L.rematch21Count&&
          L.rematch21Count()<7&&P.mode==="sail")
    extra="Twenty-first season rung "+(L.rematch21Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: emberlight terrace, echoes, boards -------- */
function drawBoard32(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#6e3418");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#7a3a1e";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#e8d8a8";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#6e3418";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire32(x,y,t){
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
function drawEchoes32(t){
  var mask=L.dryEchoMask?L.dryEchoMask():0;
  var rung={};
  for(var k=0;k<24;k++)rung[k]=!!(mask&(1<<k));
  if(flag("echoesDryDone"))for(var m=0;m<24;m++)rung[m]=true;
  var echoes=L.dryEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,11*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* drying-rack on its stand, brighter once lit, ember-light curling */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#7a3a1e":"#4a3a34";ctx.beginPath();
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
    ctx.strokeStyle=lit?"#a85424":"#5e4a42";ctx.lineWidth=1.8;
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
      g.addColorStop(0,"rgba(255,180,90,.55)");
      g.addColorStop(1,"rgba(255,180,90,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-32+bob,36,0,6.283);ctx.fill();
    }
    ctx.font="800 9px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=lit?"#ffe8c8":"#fff3d8";
    ctx.fillText(String(i+1),x,baseY+24);
  });
}
var _render32=render;
render=function(t){
  _render32(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness32();
  if(P.map==="world"){
    if((dist(P.x,P.y,175,62)<38||dist(ship.x,ship.y,175,62)<38)&&(!window.__shoreUp||__shoreUp("drymere"))){
      var tintA=1-dark*.45;
      for(var gy=58;gy<67;gy++)for(var gx=166;gx<183;gx++){
        var ex=(gx+.5-175)/8.5,ey=(gy+.5-62)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,190,110,"+(.3*tintA).toFixed(3)+")");
      }
      ell(181*TILE,64.5*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(181*TILE,64.5*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      ell(167*TILE,66.5*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(167*TILE,66.5*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.drymere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(255,200,130,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fff3d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#c86a2e");
      });
      ROCKS.forEach(function(rk){
        if(!rk.drymere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(90,110,140,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,174.5,65.4);
      drawTerraceFire32(177.5,64.5,t);
      drawPortal(179.5,62.5,t);
      [[179,63],[178,64],[179,64]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#6e3418");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#ffd9a8");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fff3d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(168+bi*4)*TILE,by0=(62.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#fff3d8","#ffd9a8","#e8d8a8","#f7ecd8"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx+7,fy+16);ctx.lineTo(fx-7,fy+16);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard32(172.5,59.5,t,"REGATTA");
      drawBoard32(179.5,64.5,t,"SEASON");
      drawBoard32(178.5,65.5,t,"REMATCH XXI");
    }
    if(dist(P.x,P.y,163.5,62.5)<30)drawPortal(163.5,62.5,t);
    if(dist(P.x,P.y,59.5,62.5)<30){
      0;
      if(flag("rematch20LadderDone")&&L.rematch21Count&&L.rematch21Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch21Label="TWENTY-FIRST SEASON · RUNG "+(L.rematch21Count()+1)+" / 7";
        ctx.strokeText(rematch21Label,64*TILE,59.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch21Label,64*TILE,59.2*TILE);
      }
    }
    if(dist(P.x,P.y,158.5,65.5)<30)drawBoard32(158.5,65.5,t,"REMATCH XXI");
    /* shore leave chapter twenty-three: a warm light where an afternoon waits */
    if(L.shoreLeave23){
      L.shoreLeave23.forEach(function(sl){
        if(flag("leave23_"+sl.id))return;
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
    /* personal twenty-second chapters: a warm light where a choice waits */
    if(L.personalQuests22){
      L.personalQuests22.forEach(function(q){
        var st=L.personal22Stage?L.personal22Stage(q.id):0;
        var begun=q.id==="odessa"?37:43,done=q.id==="odessa"?38:44,need=q.id==="odessa"?36:42;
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
    /* the twenty-fourth verse: four rings and the rest left drying by the fire over still water */
    var verse24=L.stillVerse24State?L.stillVerse24State():null;
    if(L.stillWater&&(verse24||(L.stillVerse24Ready&&L.stillVerse24Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<16;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(255,190,110,"+(0.55-ring*.035)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, left drying by the fire */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse24){
        var noteColors=["#3aa8d8","#7ad8a8","#ffd98a","#a8e0c8"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/16);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="drydeep"){
    drawEchoes32(t);
    var nova=L.nova32State?L.nova32State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(255,190,110,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(255,190,110,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="drydeep"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally32=L.ally32State?L.ally32State():null;
  if(ally32&&P.mode==="foot"){
    drawPerson(ally32.x,ally32.y,ally32.look,ally32.dir,ally32.walkPh,ally32.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally32.x*TILE,(ally32.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally32.x*TILE,(ally32.y-2.1)*TILE);
  }
};
var _drawTideclamp32=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp32(e,t);
  if(e.kind!=="dryclamp"&&e.kind!=="drybrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#c86a2e";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fff3d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith32=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="undried"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith32(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#c86a2e";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fff3d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#c86a2e";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#c86a2e");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith32(e,t);
  if(e.kind!=="drywraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#c86a2e";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-32";
})();
