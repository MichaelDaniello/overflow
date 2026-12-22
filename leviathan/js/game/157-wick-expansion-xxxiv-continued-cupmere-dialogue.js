/* Wick Expansion XXXIV, continued — Cupmere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   cup shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb34(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness34(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle34(){return L.ngCycle?L.ngCycle():0}

/* ---------- Cupmere & old-shore dialogue ---------- */
var _talkTo34=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Ines Vale"){
    face();
    showDialogue("Ines Vale — The Twenty-fifth Verse",flag("cupmereBoss")?
      ["The cups stand lit together and the porcelainlight terrace sleeps properly for the first time since the keeping of the cup. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the twenty-sixth keeping.",
       "Marta writes that the keeping of the chair approves. Petra writes that the keeping of the drying approves. Maud writes that the keeping of the hook approves. Clover writes that the keeping of the mat approves. Odette writes that the keeping of the step approves. Agnes writes that the keeping of the porch approves. Miriam writes that the keeping of the unlatched door approves. Bess writes that the keeping of the kettle-warmth approves. Mira Solace writes that the keeping-after-next approves. Odile writes that the keeping-next approves. Alba writes that the keeping approves. Berta writes that the hearth approves. Mabel writes that the bloom approves. Hazel writes that the remainder approves. Briar writes that the correction approves. Ivo writes that the margin approves. Hollis writes that dusk approves. Selene writes that dawn approves. Iona writes that the listening approves. I wrote back that the keeping of the cup approves of all of them, left filled within reach, which is the whole arrangement, really."]:
      ["Ines Vale. I keep the inn, the dock ledger, and the twenty-fifth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Odette Lark counts cups, and leave the cup left filled hopeful.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unpoured rehearses down there, unpoured. I tell them it's the cups settling on their treads. Mostly I believe that."],
      function(){openShop("twentyfifthVerseInn")});
    return;
  }
  if(name==="Noor Vale"){
    face();
    showDialogue("Noor Vale — The Cupwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; Tamsin keeps what Alder leaves later, Hester keeps the welcome, Joss keeps the return, Marlow keeps the window-light, Caspar keeps it lit, Amos keeps it warm, Felix keeps it set, Elias keeps it unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat, Otto keeps what Ezra leaves hanging by the door, Jonas keeps what Otto leaves drying by the fire, Emrys keeps what Jonas leaves pulled up by the fire — and I keep what Emrys leaves filled within reach. Tell Maren the porcelain terrace misses her handwriting — the deep's is kinder, and she'll want to argue about it.",
       "Porcelain-cloth, captain, and a Cupmere charm. Cup left filled, never hurried, and stronger for it."]:
      ["Noor Vale. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat, Otto keeps what Ezra leaves hanging by the door, Jonas keeps what Otto leaves drying by the fire, Emrys keeps what Jonas leaves pulled up by the fire — and I keep what Emrys leaves filled within reach. Somebody has to mind what comes in weary.",
       "The Twenty-sixth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the cups keep."],
      function(){openShop("cupwrightsBothy")});
    return;
  }
  if(name==="Fern Vale"){
    face();
    showDialogue("Fern Vale — Provisions & Fisher",[
      "Fern Vale. Provisions, potions, sipplums from the porcelainlight terrace, and filled cup crates for the trade — Ysolt in Gulvane pays ◆796 a crate and pretends she isn't excited. I leave that in the ledger by the filled cup. She is excited.",
      "Teafin run glaze-bright off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("fern")});
    return;
  }
  if(name==="Pip Vale"){
    face();
    showDialogue("Pip Vale — Cup-runner",flag("echoesCupDone")?
      ["You lit them together! Four cups toward the door and nine cups toward the hearth at a time, nearest cups untouched — Ines wrote it in the ledger margin in glaze ink, which is basically a proclamation. The Unpoured stood up, though. I saw the porcelain-light change. Don't tell Ines I saw that either."]:
      ["I'm Pip. I run cup errands for Ines when the cups are warm, which is always, because the fires here have a schedule and no keeper. Noor is my mother. She says the cups are a lock the cup shore picks.",
       "A pour here is shared four cups toward the door and nine cups toward the hearth, captain, and the nearest cups keep their counsel — that's the rule of the house. Light all twenty-six together and the reliquary opens. When it does, something below stands up. Don't tell Ines I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("cupmereVisited")&&!flag("tomasCupmere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasCupmere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the cup — same G, cup verse. Machinery notices a thirty-fourth shore, and this one's the twenty-sixth keeping, in the east water beyond Chairmere, past the fourth chart's edge.",
      "Woven cup crates in the hold, cups that remember a pour, an Unpoured below the porcelainlight terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the cup."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb34("cup")&&!flag("ysoltCupmere")){
    face();setFlag("ysoltCupmere");
    showDialogue("Ysolt the Pale — The Twenty-fifth Tide",[
      "You brought it home. The Cup Orb — a twenty-sixth keeping in a stone, humming in G and below G and left filled within reach all at once. I am not jealous. I am merely... taking notes at speed, in glaze ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in cup order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Marta Hallis"&&flag("cupmereVisited")&&!flag("martaCupmere")){
    face();setFlag("martaCupmere");
    showDialogue("Marta Hallis — The Twenty-fourth Verse",[
      "Thirty-four shores, captain, and a door between honey and porcelain on my east stones. Ines writes that the keeping of the cup approves of the keeping of the chair. I wrote back that the keeping of the chair approves of the keeping of the cup, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the twenty-fourth verse. The good prices, for a crew the deep leaves with the chair left pulled up."],
      function(){openShop("twentyfourthVerseInn")});
    return;
  }
  if(name==="Emrys Hallis"&&flag("cupmereVisited")&&!flag("emrysCupmere")){
    face();setFlag("emrysCupmere");
    showDialogue("Emrys Hallis — The Chairwright's Bothy",[
      "Noor keeps what I leave pulled up by the fire now, captain, in glaze ink, with opinions. I mind the keeping of the chair, she minds the keeping of the cup, Jonas minds the keeping of the drying, Otto minds the keeping of the hook, Ezra minds the keeping of the mat, Barnaby minds the keeping of the step, Ambrose minds the keeping of the porch, Elias minds the keeping of the unlatched door, Amos minds the kettle-warmth, Felix minds the set table, Caspar minds the window-light, Marlow minds the threshold, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes twenty-four of us and the deep.",
      "Chair-cloth, captain, and a Chairmere charm. Chair left pulled up, never hurried. Noor's porcelain-cloth sits ready, and I shall deny saying so in writing."],
      function(){openShop("chairwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch23LadderDone")&&!flag("odessaRematch22Talk")){
    face();setFlag("odessaRematch22Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the twenty-third season, Gullwing — Pell to me, herself, every rung in order, twenty-three times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and twenty-three rematch seasons lost by a bootlace — and here we both are, past the end of the chart twenty-five times over.",
      "Shore leave on the Cupmere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Cup left filled."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch22LadderDone")&&
     L.rematch23Count&&L.rematch23Count()<7&&!flag("odessaRematch22ReadyTalk")){
    face();setFlag("odessaRematch22ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a twenty-third season, Gullwing, and I go last, obviously, on cup water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Chairmere, and Cupmere.",
      "Eat first. House rule travels to twenty-third seasons, too. Then canvas, captain — properly, twenty-two more times."]);
    return;
  }
  _talkTo34(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective34=updateObjective;
updateObjective=function(){
  _updateObjective34();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests24||[]).forEach(function(q){
    var st=L.personal24Stage?L.personal24Stage(q.id):0;
    var begun=q.id==="odessa"?41:47;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="cupdeep"&&!flag("echoesCupDone")){
    var prog=L.cupEchoProgress?L.cupEchoProgress():0;
    setObjective("The <b>Cupward Deep</b>: light the <b>twenty-six cups</b> together — a pour here is shared four cups toward the door and nine cups toward the hearth, and the nearest cups keep their counsel ("+prog+" / 26 lit). Nobody is lit alone here. The lever by the door re-deals the pattern.");
  }else if(P.map==="cupdeep"&&flag("echoesCupDone")&&!flag("cupmereBoss"))
    setObjective("The <b>Unpoured</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the cup.");
  else if(L.stillVerse26Ready&&L.stillVerse26Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>twenty-sixth verse</b> — answer in cup order: prism, tide, gale, above, and the rest left filled within reach. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — twenty-fourth chapter: "+activeQ.crew+" is waiting on Cupmere, at "+activeQ.resolve.label.replace("Personal XXIV: ","")+". Together, as always.");
  else if(flag("stillVerse25Met")&&!flag("cupmereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>cup current</b>: <b>Cupmere</b>, the thirty-fourth shore, lies in the east water beyond Chairmere, past the fourth chart's edge — twenty-fifth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("cupmereVisited")&&!flag("cupmereBoss")&&P.map==="world"&&
          dist(P.x,P.y,211,62)<22)
    setObjective("<b>Cupmere</b>, the Shore of the Cup Left Filled: inn and cupwright's bothy north, provisions southwest, and the <b>Cupward Deep</b> below the south stones — twenty-six cups, a pour shared four cups toward the door and nine cups toward the hearth.");
};
var _updatePrompt34=updatePrompt;
updatePrompt=function(){
  _updatePrompt34();
  var label=null;
  if(P.map==="cupdeep")label="The Cupward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,211,62)<16)
    label=dist(P.x,P.y,211,62.5)<8?"Cupmere":"The Porcelainlight Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,211,62)<16&&(!window.__shoreUp||__shoreUp("cupmere")))
    label="The Cup Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"cupmere",name:"Cupmere",x:211,y:62,rx:8.5,ry:4.6,color:"#1e5a68",
     known:function(){return flag("stillVerse25Met")||flag("cupmereVisited")},
     visited:function(){return flag("cupmereVisited")},
     gate:"Twenty-fifth-verse water",
     desc:"The Shore of the Cup Left Filled, thirty-fourth shore: porcelainlight terraces, cup rows, Ines's inn, Noor's cupwright's bothy, and the Cupward Deep below. Charted only once the deep has answered twenty-five times; the cup current opens beyond Chairmere."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu34=renderMenu;
renderMenu=function(){
  _renderMenu34();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("cupmereVisited"))extra.push("Made port at <b>Cupmere</b>, the Shore of the Cup Left Filled — thirty-fourth shore, charted by the twenty-fifth verse.");
    if(flag("echoesCupDone"))extra.push("Lit the <b>twenty-six cups</b> of the Cupward Deep together, four cups toward the door and nine cups toward the hearth at a time — the nearest cups untouched, left filled within reach.");
    if(flag("cupmereBoss"))extra.push("Silenced <b>the Unpoured</b> below Cupmere. The chord, heard in the keeping of the cup.");
    if(hasOrb34("cup"))extra.push("Claimed the <b>Cup Orb</b>, a twenty-sixth keeping in a stone.");
    var l10=L.leave25Count?L.leave25Count():0;
    if(l10)extra.push("Crew shore leave, <b>chapter twenty-five</b>: "+l10+" / 6 afternoons. Six berths, twenty-five chapters, supper witnessed.");
    var p9=L.personal24Count?L.personal24Count():0;
    if(p9)extra.push("Crew personal quests, <b>twenty-fourth chapters</b>: "+p9+" / 5 matters. Six berths, twenty-four chapters, supper witnessed.");
    var rc8=L.rematch23Count?L.rematch23Count():0;
    if(flag("rematch23LadderDone"))extra.push("Beat the <b>whole rival roster a twenty-third time</b> in the twenty-third rematch season — the Twenty-third Season Pennant flies.");
    else if(rc8)extra.push("Twenty-third rematch season: "+rc8+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch22LadderDone"))extra.push("The <b>twenty-third rematch season</b> is uncovered — every rival on the board wants a twenty-third season, in order.");
    if(flag("stillVerse26Met"))extra.push("Answered <b>Leviathan</b> a twenty-sixth time, in cup order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse25Met")&&!flag("cupmereVisited"))
      undertakings.push("Sail the <b>cup current</b> in the east water beyond Chairmere, past the fourth chart's edge to <b>Cupmere</b>, the thirty-fourth shore — twenty-fifth-verse water.");
    else if(!flag("stillVerse25Met")&&ngCycle34()>=24)
      undertakings.push("Maren's cup margin in the east water beyond Chairmere, past the fourth chart's edge is blank, for now. Some shores are charted only once the deep has <b>answered twenty-five times</b>.");
    if(flag("cupmereVisited")&&!flag("cupmereBoss"))
      undertakings.push("Light the <b>twenty-six cups</b> below Cupmere together and face the <b>Unpoured</b> — eat first. Ines's rule.");
    if(L.shoreLeave25){
      var open10=L.shoreLeave25.filter(function(sl){return !flag("leave25_"+sl.id)});
      if(open10.length&&l10>0)
        undertakings.push("Crew shore leave, <b>chapter twenty-five</b>, waits: "+
          open10.map(function(sl){return sl.label.replace("Shore leave XXV: ","")}).join(", ")+".");
      else if(open10.length&&flag("cupmereVisited"))
        undertakings.push("Crew shore leave, <b>chapter twenty-five</b>, waits across the shores — Wren and the full crew on Cupmere, Maren, Briony and Odessa on Chairmere, Tova on Drymere. Chapter twenty-four first, each of them.");
    }
    if(L.personalQuests24){
      var open9=L.personalQuests24.filter(function(q){
        var st=L.personal24Stage?L.personal24Stage(q.id):0;
        return st<(q.id==="odessa"?40:46)});
      var begun9=L.personalQuests24.filter(function(q){
        var st=L.personal24Stage?L.personal24Stage(q.id):0;
        return st===(q.id==="odessa"?41:47)});
      if(begun9.length)
        undertakings.push("Crew personal quests, <b>twenty-fourth chapters</b>, begun: "+
          begun9.map(function(q){return q.title+" — resolving on Cupmere"}).join(", ")+".");
      else if(open9.length&&flag("cupmereVisited"))
        undertakings.push("Crew personal quests, <b>twenty-fourth chapters</b>, wait on Chairmere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Cupmere. Twenty-third chapters first, each of them.");
    }
    if(flag("rematch22LadderDone")&&!flag("rematch23LadderDone")&&L.rematch23Ladder){
      var nextRung=L.rematch23Ladder[rc8];
      if(nextRung)undertakings.push("Race the <b>twenty-third rematch season</b> — rung "+(rc8+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Chairmere, and Cupmere. Eat first. House rule.");
    }
    if(L.stillVerse26Ready&&L.stillVerse26Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>twenty-sixth verse</b> — answer in cup order — prism, tide, gale, above — rest left filled within reach. Answer, don't threaten.");
    else if(ngCycle34()>=25&&flag("stillVerse25Met")&&!flag("stillVerse26Met"))
      undertakings.push("The <b>twenty-sixth verse</b> waits on a twenty-sixth listening: whole chord, twenty-fifth verse answered again, Unpoured silenced — then the Still Water, in cup order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("cupmereBoss"))bits.push("The Unpoured, silenced.");
    else if(flag("cupmereVisited"))bits.push("Cupmere, thirty-fourth shore, charted.");
    if(L.leave25Count&&L.leave25Count()>0)
      bits.push("Shore leave chapter twenty-five: "+L.leave25Count()+" / 6 afternoons.");
    if(L.personal24Count&&L.personal24Count()>0)
      bits.push("Personal twenty-fourth chapters: "+L.personal24Count()+" / 5 matters.");
    if(flag("rematch23LadderDone"))bits.push("Champion of the twenty-third season, Pell to Odessa herself, twenty-three times over.");
    else if(L.rematch23Count&&L.rematch23Count()>0)
      bits.push("Twenty-third rematch season: "+L.rematch23Count()+" / 7 rungs beaten.");
    if(flag("stillVerse26Met"))bits.push("Leviathan answered twenty-six times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD34=updateHUD;
updateHUD=function(){
  _updateHUD34();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="cupdeep"&&!flag("echoesCupDone")&&L.cupEchoProgress){
    extra="Cups "+L.cupEchoProgress()+" / 26 lit";
  }else if(L.stillVerse26Ready&&L.stillVerse26Ready()&&P.mode==="sail")
    extra="The twenty-sixth verse waits";
  else if(flag("rematch22LadderDone")&&L.rematch23Count&&
          L.rematch23Count()<7&&P.mode==="sail")
    extra="Twenty-third season rung "+(L.rematch23Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: porcelainlight terrace, echoes, boards -------- */
function drawBoard34(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#5e4218");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#1e5a68";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#f4ead8";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e4218";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire34(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,21,6,"rgba(21,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9a8a7a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#f4ead8";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawEchoes34(t){
  var mask=L.cupEchoMask?L.cupEchoMask():0;
  var rung={};
  for(var k=0;k<26;k++)rung[k]=!!(mask&(1<<k));
  if(flag("echoesCupDone"))for(var m=0;m<26;m++)rung[m]=true;
  var echoes=L.cupEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,11*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* porcelain cup on its saucer, brighter once lit, steam curling */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ell(x,baseY-16+bob,17,4.5,lit?"#fdf6ec":"#8a6a5a");
    ctx.fillStyle=lit?"#fdf6ec":"#6a5548";ctx.beginPath();
    ctx.moveTo(x-15,baseY-40+bob);ctx.lineTo(x+15,baseY-40+bob);
    ctx.quadraticCurveTo(x+13,baseY-20+bob,x+6,baseY-17+bob);
    ctx.lineTo(x-6,baseY-17+bob);
    ctx.quadraticCurveTo(x-13,baseY-20+bob,x-15,baseY-40+bob);
    ctx.closePath();ctx.fill();
    ell(x,baseY-40+bob,15,4,lit?"#d88a3a":"#4a3a34");
    ctx.strokeStyle=lit?"#2e7a8a":"#5e4a42";ctx.lineWidth=2.4;
    ctx.beginPath();ctx.arc(x+17,baseY-30+bob,6,-1.2,1.2);ctx.stroke();
    ctx.strokeStyle=lit?"rgba(255,255,255,.9)":"rgba(200,200,210,.35)";ctx.lineWidth=1.8;
    for(var s2=-1;s2<=1;s2++){
      ctx.beginPath();ctx.moveTo(x+s2*7,baseY-46+bob);
      ctx.quadraticCurveTo(x+s2*9,baseY-54+bob,x+s2*6,baseY-60+bob);ctx.stroke();
    }
    if(lit){
      for(var f=0;f<6;f++){
        var fa=f/6*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*16,baseY-32+bob+Math.sin(fa)*11,2.8,"#ffffff");
        circ(x+Math.cos(fa)*16-1,baseY-33+bob+Math.sin(fa)*11,1.1,"#ffffff");
      }
      var g=ctx.createRadialGradient(x,baseY-32+bob,2,x,baseY-32+bob,36);
      g.addColorStop(0,"rgba(120,210,225,.55)");
      g.addColorStop(1,"rgba(120,210,225,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-32+bob,36,0,6.283);ctx.fill();
    }
    ctx.font="800 9px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=lit?"#ffe8c8":"#fdf6ec";
    ctx.fillText(String(i+1),x,baseY+24);
  });
}
var _render34=render;
render=function(t){
  _render34(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness34();
  if(P.map==="world"){
    if((dist(P.x,P.y,211,62)<38||dist(ship.x,ship.y,211,62)<38)&&(!window.__shoreUp||__shoreUp("cupmere"))){
      var tintA=1-dark*.45;
      for(var gy=58;gy<67;gy++)for(var gx=202;gx<219;gx++){
        var ex=(gx+.5-211)/8.5,ey=(gy+.5-62)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(140,220,230,"+(.3*tintA).toFixed(3)+")");
      }
      ell(217*TILE,64.5*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(217*TILE,64.5*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      ell(203*TILE,66.5*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(203*TILE,66.5*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.cupmere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(120,210,225,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fdf6ec");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#2e7a8a");
      });
      ROCKS.forEach(function(rk){
        if(!rk.cupmere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(90,110,140,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,210.5,65.4);
      drawTerraceFire34(213.5,64.5,t);
      drawPortal(215.5,62.5,t);
      [[215,63],[214,64],[215,64]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#5e4218");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#f2c98a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fdf6ec");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(204+bi*4)*TILE,by0=(62.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#fdf6ec","#f2c98a","#f4ead8","#f7ecd8"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx+7,fy+16);ctx.lineTo(fx-7,fy+16);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard34(208.5,59.5,t,"REGATTA");
      drawBoard34(215.5,64.5,t,"SEASON");
      drawBoard34(214.5,65.5,t,"REMATCH XXIII");
    }
    if(dist(P.x,P.y,199.5,62.5)<30)drawPortal(199.5,62.5,t);
    if(dist(P.x,P.y,59.5,62.5)<30){
      0;
      if(flag("rematch22LadderDone")&&L.rematch23Count&&L.rematch23Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch23Label="TWENTY-THIRD SEASON · RUNG "+(L.rematch23Count()+1)+" / 7";
        ctx.strokeText(rematch23Label,64*TILE,59.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch23Label,64*TILE,59.2*TILE);
      }
    }
    if(dist(P.x,P.y,194.5,65.5)<30)drawBoard34(194.5,65.5,t,"REMATCH XXIII");
    /* shore leave chapter twenty-five: a warm light where an afternoon waits */
    if(L.shoreLeave25){
      L.shoreLeave25.forEach(function(sl){
        if(flag("leave25_"+sl.id))return;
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
    /* personal twenty-fourth chapters: a warm light where a choice waits */
    if(L.personalQuests24){
      L.personalQuests24.forEach(function(q){
        var st=L.personal24Stage?L.personal24Stage(q.id):0;
        var begun=q.id==="odessa"?41:47,done=q.id==="odessa"?42:48,need=q.id==="odessa"?40:46;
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
    /* the twenty-sixth verse: four rings and the rest left filled within reach over still water */
    var verse26=L.stillVerse26State?L.stillVerse26State():null;
    if(L.stillWater&&(verse26||(L.stillVerse26Ready&&L.stillVerse26Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<16;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(140,220,230,"+(0.55-ring*.035)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, left filled within reach */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse26){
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
  }else if(P.map==="cupdeep"){
    drawEchoes34(t);
    var nova=L.nova33State?L.nova33State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(140,220,230,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(140,220,230,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="cupdeep"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally34=L.ally33State?L.ally33State():null;
  if(ally34&&P.mode==="foot"){
    drawPerson(ally34.x,ally34.y,ally34.look,ally34.dir,ally34.walkPh,ally34.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally34.x*TILE,(ally34.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally34.x*TILE,(ally34.y-2.1)*TILE);
  }
};
var _drawTideclamp34=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp34(e,t);
  if(e.kind!=="cupclamp"&&e.kind!=="cupbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#2e7a8a";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fdf6ec");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith34=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unpoured"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith34(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#2e7a8a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fdf6ec";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#2e7a8a";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#2e7a8a");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith34(e,t);
  if(e.kind!=="cupwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#2e7a8a";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-34";
})();
