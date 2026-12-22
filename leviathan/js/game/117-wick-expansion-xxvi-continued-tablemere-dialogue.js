/* Wick Expansion XXVI, continued — Tablemere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   table-set shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb26(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness26(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle26(){return L.ngCycle?L.ngCycle():0}

/* ---------- Tablemere & old-shore dialogue ---------- */
var _talkTo26=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Cora Bellamy"){
    face();
    showDialogue("Cora Bellamy — The Seventeenth Verse",flag("tablemereBoss")?
      ["The place-settings stand set together and the linenlight terrace sleeps properly for the first time since the keeping of the set table. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the eighteenth keeping.",
       "Mira Solace writes that the keeping of the set table approves. Odile writes that the keeping-after-next approves. Alba writes that the keeping-next approves. Berta writes that the keeping approves. Mabel writes that the hearth approves. Hazel writes that the bloom approves. Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the keeping of the set table approves of all thirteen, with a place set at the table, which is the whole arrangement, really."]:
      ["Cora Bellamy. I keep the inn, the dock ledger, and the seventeenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mira Solace counts cups, and leave one place set hopeful.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unseated rehearses down there, unseated. I tell them it's the place-settings settling. Mostly I believe that."],
      function(){openShop("seventeenthVerseInn")});
    return;
  }
  if(name==="Felix Marrow"){
    face();
    showDialogue("Felix Marrow — The Tablewright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; Tamsin keeps what Alder leaves later, Hester keeps the welcome, Joss keeps the return, Marlow keeps the window-light, Caspar keeps it lit, Amos keeps it warm — and I keep the place set. Tell Maren the porcelain terrace misses her handwriting — the deep's is kinder, and she'll want to argue about it.",
       "Table-cloth, captain, and a Tablemere charm. A place set, never hurried, and stronger for it."]:
      ["Felix Marrow. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on — and I keep what Amos leaves set at the table. Somebody has to mind the empty place.",
       "The Eighteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the place-settings keep."],
      function(){openShop("tablewrightsBothy")});
    return;
  }
  if(name==="Anselm Pyke"){
    face();
    showDialogue("Anselm Pyke — Provisions & Fisher",[
      "Anselm Pyke. Provisions, potions, tablefigs from the linenlight terrace, and tablelinen bales for the trade — Ysolt in Gulvane pays ◆505 a crate and pretends she isn't excited. I leave that in the ledger with a place set at the table. She is excited.",
      "Placefin run porcelain off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("anselmPyke")});
    return;
  }
  if(name==="Tess Marrow"){
    face();
    showDialogue("Tess Marrow — Table-runner",flag("echoesTableDone")?
      ["You set them together! Five seats at a time, nearest four untouched — Cora wrote it in the ledger margin in porcelain ink, which is basically a proclamation. The Unseated stood up, though. I saw the linen-light change. Don't tell Cora I saw that either."]:
      ["I'm Tess. I run table errands for Cora when the linen is right, which is always, because the linen here has a schedule and no gardener. Felix is my uncle. He says the place-settings are a lock the table-set shore picks.",
       "A setting laid here is felt five seats down, captain, and the nearest four stay as they are — that's the rule of the house. Set all eighteen together and the reliquary opens. When it does, something below stands up. Don't tell Cora I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("tablemereVisited")&&!flag("tomasTablemere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasTablemere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the set table — same G, table verse. Machinery notices a twenty-sixth shore, and this one's the eighteenth keeping, in the east water between Vesperine and the Cindermere Coast.",
      "Tablelinen bales in the hold, place-settings that remember an order, an Unseated below the linenlight terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the set table."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb26("table")&&!flag("ysoltTablemere")){
    face();setFlag("ysoltTablemere");
    showDialogue("Ysolt the Pale — The Eighteenth Tide",[
      "You brought it home. The Table Orb — an eighteenth keeping in a stone, humming in G and below G and with a place set at the table all at once. I am not jealous. I am merely... taking notes at speed, in porcelain ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in table order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Bess Armitage"&&flag("tablemereVisited")&&!flag("bessTablemere")){
    face();setFlag("bessTablemere");
    showDialogue("Bess Armitage — The Sixteenth Verse",[
      "Twenty-six shores, captain, and a door between copperglass and porcelain on my east stones. Cora writes that the keeping of the set table approves of the keeping of the kettle-warmth. I wrote back that the keeping of the kettle-warmth approves of the keeping of the set table, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the sixteenth verse. The good prices, for a crew the deep leaves warm, with the kettle on."],
      function(){openShop("sixteenthVerseInn")});
    return;
  }
  if(name==="Amos Reed"&&flag("tablemereVisited")&&!flag("amosTablemere")){
    face();setFlag("amosTablemere");
    showDialogue("Amos Reed — The Kettlewright's Bothy",[
      "Felix keeps what I leave warm now, captain, in porcelain ink, with opinions. I mind the keeping of the kettle-warmth, he minds the keeping of the set table, Caspar minds the window-light, Marlow minds the threshold, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes fifteen of us and the deep.",
      "Kettle-cloth, captain, and a Kettlemere charm. Kept lit, never hurried. Felix's table-cloth is set straight, and I shall deny saying so in writing."],
      function(){openShop("kettlewrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch15LadderDone")&&!flag("odessaRematch15Talk")){
    face();setFlag("odessaRematch15Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the fifteenth season, Gullwing — Pell to me, herself, every rung in order, fifteen times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and nine rematch seasons lost by a bootlace — and here we both are, past the end of the chart sixteen times over.",
      "Shore leave on the Tablemere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. A place set."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch14LadderDone")&&
     L.rematch15Count&&L.rematch15Count()<7&&!flag("odessaRematch15ReadyTalk")){
    face();setFlag("odessaRematch15ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a fifteenth season, Gullwing, and I go last, obviously, on table-set water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Kettlemere, and Tablemere.",
      "Eat first. House rule travels to fifteenth seasons, too. Then canvas, captain — properly, fifteen more times."]);
    return;
  }
  _talkTo26(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective26=updateObjective;
updateObjective=function(){
  _updateObjective26();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests16||[]).forEach(function(q){
    var st=L.personal16Stage?L.personal16Stage(q.id):0;
    var begun=q.id==="odessa"?25:31;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="tabledeep"&&!flag("echoesTableDone")){
    var prog=L.tableEchoProgress?L.tableEchoProgress():0;
    setObjective("The <b>Tableward Deep</b>: set the <b>eighteen place-settings</b> together — a setting laid here is felt five seats down, and the nearest four stay as they are ("+prog+" / 18 set). Nobody is seated alone here. The lever by the door re-deals the pattern.");
  }else if(P.map==="tabledeep"&&flag("echoesTableDone")&&!flag("tablemereBoss"))
    setObjective("The <b>Unseated</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the set table.");
  else if(L.stillVerse18Ready&&L.stillVerse18Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>eighteenth verse</b> — answer in table order: prism, above, gale, tide, and the rest left set at the table. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — sixteenth chapter: "+activeQ.crew+" is waiting on Tablemere, at "+activeQ.resolve.label.replace("Personal XVI: ","")+". Together, as always.");
  else if(flag("stillVerse17Met")&&!flag("tablemereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>table current</b>: <b>Tablemere</b>, the twenty-sixth shore, lies in the east sea between Vesperine and the Cindermere Coast, off the mainland's south-east shore — seventeenth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("tablemereVisited")&&!flag("tablemereBoss")&&P.map==="world"&&
          dist(P.x,P.y,115,58)<22)
    setObjective("<b>Tablemere</b>, the Shore of the Place Set at the Table: inn and tablewright's bothy north, provisions southwest, and the <b>Tableward Deep</b> below the south stones — eighteen place-settings, a setting felt five seats down.");
};
var _updatePrompt26=updatePrompt;
updatePrompt=function(){
  _updatePrompt26();
  var label=null;
  if(P.map==="tabledeep")label="The Tableward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,115,58)<16)
    label=dist(P.x,P.y,115,58.5)<8?"Tablemere":"The Linenlight Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,115,58)<16&&(!window.__shoreUp||__shoreUp("tablemere")))
    label="The Table Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"tablemere",name:"Tablemere",x:115,y:58,rx:8.5,ry:4.6,color:"#b85a6a",
     known:function(){return flag("stillVerse17Met")||flag("tablemereVisited")},
     visited:function(){return flag("tablemereVisited")},
     gate:"Seventeenth-verse water",
     desc:"The Shore of the Place Set at the Table, twenty-sixth shore: linenlight terraces, linen rows, Cora's inn, Felix's tablewright's bothy, and the Tableward Deep below. Charted only once the deep has answered seventeen times; the table current opens between Vesperine and the Cindermere Coast."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu26=renderMenu;
renderMenu=function(){
  _renderMenu26();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("tablemereVisited"))extra.push("Made port at <b>Tablemere</b>, the Shore of the Place Set at the Table — twenty-sixth shore, charted by the seventeenth verse.");
    if(flag("echoesTableDone"))extra.push("Set the <b>eighteen place-settings</b> of the Tableward Deep together, five seats at a time — the nearest four untouched, with a place set at the table.");
    if(flag("tablemereBoss"))extra.push("Silenced <b>the Unseated</b> below Tablemere. The chord, heard in the keeping of the set table.");
    if(hasOrb26("table"))extra.push("Claimed the <b>Table Orb</b>, an eighteenth keeping in a stone.");
    var l9=L.leave17Count?L.leave17Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter seventeen</b>: "+l9+" / 6 afternoons. Six berths, seventeen chapters, supper witnessed.");
    var p8=L.personal16Count?L.personal16Count():0;
    if(p8)extra.push("Crew personal quests, <b>sixteenth chapters</b>: "+p8+" / 5 matters. Six berths, sixteen chapters, supper witnessed.");
    var rc7=L.rematch15Count?L.rematch15Count():0;
    if(flag("rematch15LadderDone"))extra.push("Beat the <b>whole rival roster a fifteenth time</b> in the fifteenth rematch season — the Fifteenth Season Pennant flies.");
    else if(rc7)extra.push("Fifteenth rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch14LadderDone"))extra.push("The <b>fifteenth rematch season</b> is uncovered — every rival on the board wants a fifteenth season, in order.");
    if(flag("stillVerse18Met"))extra.push("Answered <b>Leviathan</b> an eighteenth time, in table order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse17Met")&&!flag("tablemereVisited"))
      undertakings.push("Sail the <b>table current</b> in the east water between Vesperine and the Cindermere Coast to <b>Tablemere</b>, the twenty-sixth shore — seventeenth-verse water.");
    else if(!flag("stillVerse17Met")&&ngCycle26()>=16)
      undertakings.push("Maren's table-set margin in the east water between Vesperine and the Cindermere Coast is blank, for now. Some shores are charted only once the deep has <b>answered seventeen times</b>.");
    if(flag("tablemereVisited")&&!flag("tablemereBoss"))
      undertakings.push("Set the <b>eighteen place-settings</b> below Tablemere together and face the <b>Unseated</b> — eat first. Cora's rule.");
    if(L.shoreLeave17){
      var open9=L.shoreLeave17.filter(function(sl){return !flag("leave17_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter seventeen</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XVII: ","")}).join(", ")+".");
      else if(open9.length&&flag("tablemereVisited"))
        undertakings.push("Crew shore leave, <b>chapter seventeen</b>, waits across the shores — Wren and the full crew on Tablemere, Maren, Briony and Odessa on Kettlemere, Tova on Windowmere. Chapter sixteen first, each of them.");
    }
    if(L.personalQuests16){
      var open8=L.personalQuests16.filter(function(q){
        var st=L.personal16Stage?L.personal16Stage(q.id):0;
        return st<(q.id==="odessa"?24:30)});
      var begun8=L.personalQuests16.filter(function(q){
        var st=L.personal16Stage?L.personal16Stage(q.id):0;
        return st===(q.id==="odessa"?25:31)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>sixteenth chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Tablemere"}).join(", ")+".");
      else if(open8.length&&flag("tablemereVisited"))
        undertakings.push("Crew personal quests, <b>sixteenth chapters</b>, wait on Kettlemere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Tablemere. Fifteenth chapters first, each of them.");
    }
    if(flag("rematch14LadderDone")&&!flag("rematch15LadderDone")&&L.rematch15Ladder){
      var nextRung=L.rematch15Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>fifteenth rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Kettlemere, and Tablemere. Eat first. House rule.");
    }
    if(L.stillVerse18Ready&&L.stillVerse18Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>eighteenth verse</b> — answer in table order — prism, above, gale, tide — rest left set at the table. Answer, don't threaten.");
    else if(ngCycle26()>=17&&flag("stillVerse17Met")&&!flag("stillVerse18Met"))
      undertakings.push("The <b>eighteenth verse</b> waits on an eighteenth listening: whole chord, seventeenth verse answered again, Unseated silenced — then the Still Water, in table order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("tablemereBoss"))bits.push("The Unseated, silenced.");
    else if(flag("tablemereVisited"))bits.push("Tablemere, twenty-sixth shore, charted.");
    if(L.leave17Count&&L.leave17Count()>0)
      bits.push("Shore leave chapter seventeen: "+L.leave17Count()+" / 6 afternoons.");
    if(L.personal16Count&&L.personal16Count()>0)
      bits.push("Personal sixteenth chapters: "+L.personal16Count()+" / 5 matters.");
    if(flag("rematch15LadderDone"))bits.push("Champion of the fifteenth season, Pell to Odessa herself, fifteen times over.");
    else if(L.rematch15Count&&L.rematch15Count()>0)
      bits.push("Fifteenth rematch season: "+L.rematch15Count()+" / 7 rungs beaten.");
    if(flag("stillVerse18Met"))bits.push("Leviathan answered eighteen times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD26=updateHUD;
updateHUD=function(){
  _updateHUD26();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="tabledeep"&&!flag("echoesTableDone")&&L.tableEchoProgress){
    extra="Place-settings "+L.tableEchoProgress()+" / 18 set";
  }else if(L.stillVerse18Ready&&L.stillVerse18Ready()&&P.mode==="sail")
    extra="The eighteenth verse waits";
  else if(flag("rematch14LadderDone")&&L.rematch15Count&&
          L.rematch15Count()<7&&P.mode==="sail")
    extra="Fifteenth season rung "+(L.rematch15Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: linenlight terrace, echoes, boards -------- */
function drawBoard26(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#5e3428");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#b85a6a";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#e8d8a8";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e3428";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire26(x,y,t){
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
function drawEchoes26(t){
  var mask=L.tableEchoMask?L.tableEchoMask():0;
  var rung={};
  for(var k=0;k<18;k++)rung[k]=!!(mask&(1<<k));
  if(flag("echoesTableDone"))for(var m=0;m<18;m++)rung[m]=true;
  var echoes=L.tableEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,10.4*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* place-setting on its stand, brighter once warm, steam curling */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#b85a6a":"#4a3a34";ctx.beginPath();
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
var _render26=render;
render=function(t){
  _render26(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness26();
  if(P.map==="world"){
    if((dist(P.x,P.y,115,58)<38||dist(ship.x,ship.y,115,58)<38)&&(!window.__shoreUp||__shoreUp("tablemere"))){
      var tintA=1-dark*.45;
      for(var gy=54;gy<63;gy++)for(var gx=106;gx<124;gx++){
        var ex=(gx+.5-115)/8.5,ey=(gy+.5-58)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,184,74,"+(.3*tintA).toFixed(3)+")");
      }
      ell(108*TILE,56.8*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(108*TILE,56.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(120*TILE,61.2*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(120*TILE,61.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.tablemere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(255,184,120,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fff3d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#b85a6a");
      });
      ROCKS.forEach(function(rk){
        if(!rk.tablemere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(184,106,74,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,114.5,61.4);
      drawTerraceFire26(117.5,60.5,t);
      drawPortal(122.5,58.5,t);
      [[119,59],[118,60],[119,60]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#5e3428");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#e88aa0");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fff3d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(109+bi*4)*TILE,by0=(58.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#b85a6a","#e88aa0","#ffd98a","#2a7a6e"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard26(121.5,56.5,t,"REGATTA");
      drawBoard26(121.5,60.5,t,"SEASON");
      drawBoard26(118.5,61.5,t,"REMATCH XV");
    }
    if(dist(P.x,P.y,52.5,101.5)<30)drawPortal(52.5,101.5,t);
    if(dist(P.x,P.y,59.5,61.5)<30){
      0;
      if(flag("rematch14LadderDone")&&L.rematch15Count&&L.rematch15Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch15Label="FIFTEENTH SEASON · RUNG "+(L.rematch15Count()+1)+" / 7";
        ctx.strokeText(rematch15Label,59.5*TILE,58.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch15Label,59.5*TILE,58.2*TILE);
      }
    }
    if(dist(P.x,P.y,49.5,104.5)<30)drawBoard26(49.5,104.5,t,"REMATCH XV");
    /* shore leave chapter seventeen: a warm light where an afternoon waits */
    if(L.shoreLeave17){
      L.shoreLeave17.forEach(function(sl){
        if(flag("leave17_"+sl.id))return;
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
    /* personal sixteenth chapters: a warm light where a choice waits */
    if(L.personalQuests16){
      L.personalQuests16.forEach(function(q){
        var st=L.personal16Stage?L.personal16Stage(q.id):0;
        var begun=q.id==="odessa"?25:31,done=q.id==="odessa"?26:32,need=q.id==="odessa"?24:30;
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
    /* the eighteenth verse: four rings and the rest left open over still water */
    var verse12=L.stillVerse18State?L.stillVerse18State():null;
    if(L.stillWater&&(verse12||(L.stillVerse18Ready&&L.stillVerse18Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<16;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(255,184,74,"+(0.55-ring*.035)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, with a place set at the table */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse12){
        var noteColors=["#3aa8d8","#7ad8a8","#ffd98a","#e88aa0"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/16);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="tabledeep"){
    drawEchoes26(t);
    var nova=L.nova26State?L.nova26State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(255,184,74,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(255,184,74,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="tabledeep"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally26=L.ally26State?L.ally26State():null;
  if(ally26&&P.mode==="foot"){
    drawPerson(ally26.x,ally26.y,ally26.look,ally26.dir,ally26.walkPh,ally26.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally26.x*TILE,(ally26.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally26.x*TILE,(ally26.y-2.1)*TILE);
  }
};
var _drawTideclamp26=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp26(e,t);
  if(e.kind!=="tableclamp"&&e.kind!=="tablebrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#c86a7a";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fff3d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith26=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unseated"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith26(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#c86a7a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fff3d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#c86a7a";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#c86a7a");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith26(e,t);
  if(e.kind!=="tablewraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#c86a7a";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-26";
})();
