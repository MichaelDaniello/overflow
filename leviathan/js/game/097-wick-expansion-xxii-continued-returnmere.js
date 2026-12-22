/* Wick Expansion XXII, continued — Returnmere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   kept-return shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb22(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness22(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle22(){return L.ngCycle?L.ngCycle():0}

/* ---------- Returnmere & old-shore dialogue ---------- */
var _talkTo22=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Ines Marrow"){
    face();
    showDialogue("Ines Marrow — The Thirteenth Verse",flag("returnmereBoss")?
      ["The return-lanterns stand rung in order and the return terrace sleeps properly for the first time since the keeping of the return. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the fourteenth keeping.",
       "Mira Solace writes that the keeping of the return approves. Odile writes that the keeping-after-next approves. Alba writes that the keeping-next approves. Berta writes that the keeping approves. Mabel writes that the hearth approves. Hazel writes that the bloom approves. Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the keeping of the return approves of all twelve, welcomed home, which is the whole arrangement, really."]:
      ["Ines Marrow. I keep the inn, the dock ledger, and the thirteenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mira Solace counts cups, and leave the count welcomed home.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unreturned rehearses down there, unreturned. I tell them it's the return-lanterns settling. Mostly I believe that."],
      function(){openShop("thirteenthVerseInn")});
    return;
  }
  if(name==="Joss Marlin"){
    face();
    showDialogue("Joss Marlin — The Returnwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; and I keep what Alder leaves later. Tell Maren the tideglass terrace misses her handwriting — the deep's is warmer, and she'll want to argue about it.",
       "Lantern-cloth, captain, and a returnmere charm. Kept after after, never hurried, and stronger for it."]:
      ["Joss Marlin. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome — and I keep what Hester leaves returned. Somebody has to mind what stays returned.",
       "The Fourteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the return-lanterns keep."],
      function(){openShop("returnwrightsBothy")});
    return;
  }
  if(name==="Petra Quinn"){
    face();
    showDialogue("Petra Quinn — Provisions & Fisher",[
      "Petra Quinn. Provisions, potions, homeplums from the return terrace, and returnfoam seeds for the trade — Ysolt in Gulvane pays ◆405 a crate and pretends she isn't excited. I leave that in the ledger welcomed home. She is excited.",
      "Returnfin run tideglass off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("petra")});
    return;
  }
  if(name==="Noor Ellis"){
    face();
    showDialogue("Noor Ellis — Lantern-runner",flag("echoesReturnDone")?
      ["You rang them in order! Seven, thirteen, four, fourteen, nine, two, eleven, six, twelve, eight, one, ten, five, three — Ines wrote it in the ledger margin in tideglass ink, which is basically a proclamation. The Unreturned stood up, though. I saw the light change. Don't tell Ines I saw that either."]:
      ["I'm Noor. I run lantern errands for Ines when the light is right, which is always, because the light here has a schedule and no gardener. Joss is my aunt. She says the return-lanterns are a lock the kept-return shore picks.",
       "Seven, thirteen, four, fourteen, nine, two, eleven, six, twelve, eight, one, ten, five, three — that's the order the shore remembers, every listening. Ring them so, and the reliquary opens. When it does, something below stands up. Don't tell Ines I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("returnmereVisited")&&!flag("tomasReturnmere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasReturnmere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the return — same G, kept-return verse. Machinery notices a twenty-second shore, and this one's the fourteenth keeping, at the south-east edge of the chart.",
      "Returnfoam seeds in the hold, return-lanterns that remember an order, an Unreturned below the return terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the return."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb22("return")&&!flag("ysoltReturnmere")){
    face();setFlag("ysoltReturnmere");
    showDialogue("Ysolt the Pale — The Thirteenth Tide",[
      "You brought it home. The Return Orb — a fourteenth keeping in a stone, humming in G and below G and welcomed home all at once. I am not jealous. I am merely... taking notes at speed, in tideglass ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in kept-return order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Mira Solace"&&flag("returnmereVisited")&&!flag("lumenReturnmere")){
    face();setFlag("lumenReturnmere");
    showDialogue("Mira Solace — The Eleventh Verse",[
      "Twenty-two shores, captain, and a door between shell and tideglass on my west terrace. Ines writes that the keeping of the return approves of the keeping-after-next. I wrote back that the keeping-after-next approves of the keeping of the return, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the thirteenth verse. The good prices, for a crew the deep leaves welcomed home."],
      function(){openShop("eleventhVerseInn")});
    return;
  }
  if(name==="Tamsin Quire"&&flag("returnmereVisited")&&!flag("tamsinReturnmere")){
    face();setFlag("tamsinReturnmere");
    showDialogue("Tamsin Quire — The Returnwright's Bothy",[
      "Joss keeps what I leave welcomed home now, captain, in tideglass ink, with opinions. I mind the keeping of the return, she minds the keeping of the return, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes eleven of us and the deep.",
      "Salt-cloth, captain, and a latermere charm. Kept after after, never hurried. Joss's return-cloth is return, and I shall deny saying so in writing."],
      function(){openShop("returnwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch11LadderDone")&&!flag("odessaRematch11Talk")){
    face();setFlag("odessaRematch11Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the eleventh season, Gullwing — Pell to me, herself, every rung in order, eight times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and nine rematch seasons lost by a bootlace — and here we both are, past the end of the chart thirteen times over.",
      "Shore leave on the Returnmere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Kept after after."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch10LadderDone")&&
     L.rematch11Count&&L.rematch11Count()<7&&!flag("odessaRematch11ReadyTalk")){
    face();setFlag("odessaRematch11ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants an eleventh season, Gullwing, and I go last, obviously, on kept-return water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Welcomemere, and Returnmere.",
      "Eat first. House rule travels to eleventh seasons, too. Then canvas, captain — properly, eight more times."]);
    return;
  }
  _talkTo22(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective22=updateObjective;
updateObjective=function(){
  _updateObjective22();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests12||[]).forEach(function(q){
    var st=L.personal12Stage?L.personal12Stage(q.id):0;
    var begun=q.id==="odessa"?17:23;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="homeward"&&!flag("echoesReturnDone")){
    var prog=L.returnEchoProgress?L.returnEchoProgress():0;
    setObjective("The <b>Homeward Deep</b>: ring the <b>fourteen return-lanterns</b> in the order the shore remembers — seven, thirteen, four, fourteen, nine, two, eleven, six, twelve, eight, one, ten, five, three ("+prog+" / 14 rung in order). A wrong note steps you back two lanterns — the return tide takes two, and holds the rest. The lever by the door lets them go quiet.");
  }else if(P.map==="homeward"&&flag("echoesReturnDone")&&!flag("returnmereBoss"))
    setObjective("The <b>Unreturned</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the return.");
  else if(L.stillVerse14Ready&&L.stillVerse14Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>fourteenth verse</b> — answer in kept-return order: tide, gale, prism, above, and the rest left welcomed home. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — twelfth chapter: "+activeQ.crew+" is waiting on Returnmere, at "+activeQ.resolve.label.replace("Personal XII: ","")+". Together, as always.");
  else if(flag("stillVerse13Met")&&!flag("returnmereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>return current</b>: <b>Returnmere</b>, the twenty-second shore, lies in the far south-east sea east of Frostmere Reach, past the ember water — thirteenth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("returnmereVisited")&&!flag("returnmereBoss")&&P.map==="world"&&
          dist(P.x,P.y,137,84)<22)
    setObjective("<b>Returnmere</b>, the Shore of the Kept Return: inn and returnwright's bothy north, provisions southwest, and the <b>Homeward Deep</b> below the south stones — fourteen return-lanterns, remembering their order.");
};
var _updatePrompt22=updatePrompt;
updatePrompt=function(){
  _updatePrompt22();
  var label=null;
  if(P.map==="homeward")label="The Homeward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,137,84)<16)
    label=dist(P.x,P.y,137,84.5)<8?"Returnmere":"The Return Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,137,84)<16&&(!window.__shoreUp||__shoreUp("returnmere")))
    label="The Return Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"returnmere",name:"Returnmere",x:137,y:84,rx:8.5,ry:4.6,color:"#f28ab2",
     known:function(){return flag("stillVerse13Met")||flag("returnmereVisited")},
     visited:function(){return flag("returnmereVisited")},
     gate:"Thirteenth-verse water",
     desc:"The Shore of the Kept Return, twenty-second shore: return terraces, homeplum terraces, Ines's inn, Joss's returnwright's bothy, and the Homeward Deep below. Charted only once the deep has answered thirteen times; the return current opens at the south-east edge of the chart."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu22=renderMenu;
renderMenu=function(){
  _renderMenu22();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("returnmereVisited"))extra.push("Made port at <b>Returnmere</b>, the Shore of the Kept Return — twenty-second shore, charted by the thirteenth verse.");
    if(flag("echoesReturnDone"))extra.push("Rang the <b>fourteen return-lanterns</b> of the Homeward Deep in the order the shore remembers — seven to three, welcomed home.");
    if(flag("returnmereBoss"))extra.push("Silenced <b>the Unreturned</b> below Returnmere. The chord, heard in the keeping of the return.");
    if(hasOrb22("return"))extra.push("Claimed the <b>Return Orb</b>, a fourteenth keeping in a stone.");
    var l9=L.leave13Count?L.leave13Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter thirteen</b>: "+l9+" / 6 afternoons. Six berths, thirteen chapters, supper witnessed.");
    var p8=L.personal12Count?L.personal12Count():0;
    if(p8)extra.push("Crew personal quests, <b>twelfth chapters</b>: "+p8+" / 5 matters. Six berths, twelve chapters, supper witnessed.");
    var rc7=L.rematch11Count?L.rematch11Count():0;
    if(flag("rematch11LadderDone"))extra.push("Beat the <b>whole rival roster an eleventh time</b> in the eleventh rematch season — the Eleventh Season Pennant flies.");
    else if(rc7)extra.push("Eleventh rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch10LadderDone"))extra.push("The <b>eleventh rematch season</b> is uncovered — every rival on the board wants an eleventh season, in order.");
    if(flag("stillVerse14Met"))extra.push("Answered <b>Leviathan</b> a fourteenth time, in kept-return order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse13Met")&&!flag("returnmereVisited"))
      undertakings.push("Sail the <b>return current</b> at the south-east edge of the chart to <b>Returnmere</b>, the twenty-second shore — thirteenth-verse water.");
    else if(!flag("stillVerse13Met")&&ngCycle22()>=12)
      undertakings.push("Maren's kept-return margin at the south-east edge of the chart is blank, for now. Some shores are charted only once the deep has <b>answered thirteen times</b>.");
    if(flag("returnmereVisited")&&!flag("returnmereBoss"))
      undertakings.push("Ring the <b>fourteen return-lanterns</b> below Returnmere in order and face the <b>Unreturned</b> — eat first. Ines's rule.");
    if(L.shoreLeave13){
      var open9=L.shoreLeave13.filter(function(sl){return !flag("leave13_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter thirteen</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XIII: ","")}).join(", ")+".");
      else if(open9.length&&flag("returnmereVisited"))
        undertakings.push("Crew shore leave, <b>chapter thirteen</b>, waits across the shores — Wren and the full crew on Returnmere, Maren and Odessa on Welcomemere, Tova on Latermere, Briony on Aftermere. Chapter twelve first, each of them.");
    }
    if(L.personalQuests12){
      var open8=L.personalQuests12.filter(function(q){
        var st=L.personal12Stage?L.personal12Stage(q.id):0;
        return st<(q.id==="odessa"?16:22)});
      var begun8=L.personalQuests12.filter(function(q){
        var st=L.personal12Stage?L.personal12Stage(q.id):0;
        return st===(q.id==="odessa"?17:23)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>twelfth chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Returnmere"}).join(", ")+".");
      else if(open8.length&&flag("returnmereVisited"))
        undertakings.push("Crew personal quests, <b>twelfth chapters</b>, wait on Welcomemere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Returnmere. Eleventh chapters first, each of them.");
    }
    if(flag("rematch10LadderDone")&&!flag("rematch11LadderDone")&&L.rematch11Ladder){
      var nextRung=L.rematch11Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>eleventh rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Welcomemere, and Returnmere. Eat first. House rule.");
    }
    if(L.stillVerse14Ready&&L.stillVerse14Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>fourteenth verse</b> — answer in return order — tide, gale, prism, above — rest left welcomed home. Answer, don't threaten.");
    else if(ngCycle22()>=13&&flag("stillVerse13Met")&&!flag("stillVerse14Met"))
      undertakings.push("The <b>fourteenth verse</b> waits on a fourteenth listening: whole chord, thirteenth verse answered again, Unreturned silenced — then the Still Water, in kept-return order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("returnmereBoss"))bits.push("The Unreturned, silenced.");
    else if(flag("returnmereVisited"))bits.push("Returnmere, twenty-second shore, charted.");
    if(L.leave13Count&&L.leave13Count()>0)
      bits.push("Shore leave chapter thirteen: "+L.leave13Count()+" / 6 afternoons.");
    if(L.personal12Count&&L.personal12Count()>0)
      bits.push("Personal twelfth chapters: "+L.personal12Count()+" / 5 matters.");
    if(flag("rematch11LadderDone"))bits.push("Champion of the eleventh season, Pell to Odessa herself, eleven times over.");
    else if(L.rematch11Count&&L.rematch11Count()>0)
      bits.push("Eleventh rematch season: "+L.rematch11Count()+" / 7 rungs beaten.");
    if(flag("stillVerse14Met"))bits.push("Leviathan answered fourteen times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD22=updateHUD;
updateHUD=function(){
  _updateHUD22();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="homeward"&&!flag("echoesReturnDone")&&L.returnEchoProgress){
    extra="Return-lanterns "+L.returnEchoProgress()+" / 14 in order";
  }else if(L.stillVerse14Ready&&L.stillVerse14Ready()&&P.mode==="sail")
    extra="The fourteenth verse waits";
  else if(flag("rematch10LadderDone")&&L.rematch11Count&&
          L.rematch11Count()<7&&P.mode==="sail")
    extra="Eleventh season rung "+(L.rematch11Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: return terrace, echoes, boards -------- */
function drawBoard22(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#274a5e");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#f28ab2";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#7ad8b8";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#274a5e";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire22(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,21,6,"rgba(21,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9a8a7a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#7ad8b8";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawEchoes22(t){
  var prog=L.returnEchoProgress?L.returnEchoProgress():0;
  var order=L.returnEchoOrder||[];
  var rung={};
  for(var k=0;k<prog;k++)rung[order[k]-1]=true;
  if(flag("echoesReturnDone"))for(var m=0;m<14;m++)rung[m]=true;
  var echoes=L.returnEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,10.4*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* return-lantern tideglass on its stand, brighter once rung in order */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#7ad8b8":"#274a5e";ctx.beginPath();
    ctx.moveTo(x,baseY-46+bob);
    ctx.quadraticCurveTo(x+14,baseY-42+bob,x+15,baseY-22+bob);
    ctx.lineTo(x-15,baseY-22+bob);
    ctx.quadraticCurveTo(x-14,baseY-42+bob,x,baseY-46+bob);
    ctx.closePath();ctx.fill();
    ctx.fillStyle=lit?"#d8f2e8":"#f28ab2";ctx.beginPath();
    ctx.moveTo(x,baseY-42+bob);
    ctx.quadraticCurveTo(x+10,baseY-39+bob,x+11,baseY-25+bob);
    ctx.lineTo(x-11,baseY-25+bob);
    ctx.quadraticCurveTo(x-10,baseY-39+bob,x,baseY-42+bob);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle=lit?"#2a7a6e":"#8a4a7a";ctx.lineWidth=1.8;
    for(var s2=-1;s2<=1;s2++){
      ctx.beginPath();ctx.moveTo(x+s2*7,baseY-40+bob);
      ctx.quadraticCurveTo(x+s2*9,baseY-32+bob,x+s2*8,baseY-25+bob);ctx.stroke();
    }
    circ(x,baseY-18+bob,4,"rgba(255,248,230,.92)");
    if(lit){
      for(var f=0;f<6;f++){
        var fa=f/6*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*16,baseY-32+bob+Math.sin(fa)*11,2.8,"#7ad8b8");
        circ(x+Math.cos(fa)*16-1,baseY-33+bob+Math.sin(fa)*11,1.1,"#ffffff");
      }
      var g=ctx.createRadialGradient(x,baseY-32+bob,2,x,baseY-32+bob,36);
      g.addColorStop(0,"rgba(216,242,232,.55)");
      g.addColorStop(1,"rgba(216,242,232,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-32+bob,36,0,6.283);ctx.fill();
    }
    ctx.font="800 9px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=lit?"#ffe8c8":"#fff3d8";
    ctx.fillText(String(i+1),x,baseY+24);
  });
}
var _render22=render;
render=function(t){
  _render22(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness22();
  if(P.map==="world"){
    if((dist(P.x,P.y,137,84)<38||dist(ship.x,ship.y,137,84)<38)&&(!window.__shoreUp||__shoreUp("returnmere"))){
      var tintA=1-dark*.45;
      for(var gy=80;gy<89;gy++)for(var gx=128;gx<146;gx++){
        var ex=(gx+.5-137)/8.5,ey=(gy+.5-84)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,184,74,"+(.3*tintA).toFixed(3)+")");
      }
      ell(130*TILE,82.8*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(130*TILE,82.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(142*TILE,87.2*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(142*TILE,87.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.returnmere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(138,216,242,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fff3d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#7ad8b8");
      });
      ROCKS.forEach(function(rk){
        if(!rk.returnmere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(184,90,138,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,136.5,87.4);
      drawTerraceFire22(139.5,86.5,t);
      drawPortal(144.5,84.5,t);
      [[141,85],[140,86],[141,86]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#274a5e");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#7ad8b8");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fff3d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(131+bi*4)*TILE,by0=(84.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#f28ab2","#7ad8b8","#ffd98a","#8a4a7a"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard22(143.5,82.5,t,"REGATTA");
      drawBoard22(144.5,86.5,t,"SEASON");
      drawBoard22(142.5,87.5,t,"REMATCH XI");
    }
    if(dist(P.x,P.y,145.5,5.5)<30)drawPortal(145.5,5.5,t);
    if(dist(P.x,P.y,59.5,59.5)<30){
      0;
      if(flag("rematch10LadderDone")&&L.rematch11Count&&L.rematch11Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch11Label="ELEVENTH SEASON · RUNG "+(L.rematch11Count()+1)+" / 7";
        ctx.strokeText(rematch11Label,64*TILE,56.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch11Label,64*TILE,56.2*TILE);
      }
    }
    if(dist(P.x,P.y,142.5,9.5)<30)drawBoard22(142.5,9.5,t,"REMATCH XI");
    /* shore leave chapter thirteen: a warm light where an afternoon waits */
    if(L.shoreLeave13){
      L.shoreLeave13.forEach(function(sl){
        if(flag("leave13_"+sl.id))return;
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
    /* personal twelfth chapters: a warm light where a choice waits */
    if(L.personalQuests12){
      L.personalQuests12.forEach(function(q){
        var st=L.personal12Stage?L.personal12Stage(q.id):0;
        var begun=q.id==="odessa"?17:23,done=q.id==="odessa"?18:24,need=q.id==="odessa"?16:22;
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
    /* the fourteenth verse: four rings and the rest left open over still water */
    var verse12=L.stillVerse14State?L.stillVerse14State():null;
    if(L.stillWater&&(verse12||(L.stillVerse14Ready&&L.stillVerse14Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<14;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(255,184,74,"+(0.55-ring*.035)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, welcomed home */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse12){
        var noteColors=["#f28ab2","#ffd98a","#3aa8d8","#b8e8e2"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/14);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="homeward"){
    drawEchoes22(t);
    var nova=L.nova22State?L.nova22State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(255,184,74,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(255,184,74,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="homeward"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally22=L.ally22State?L.ally22State():null;
  if(ally22&&P.mode==="foot"){
    drawPerson(ally22.x,ally22.y,ally22.look,ally22.dir,ally22.walkPh,ally22.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally22.x*TILE,(ally22.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally22.x*TILE,(ally22.y-2.1)*TILE);
  }
};
var _drawTideclamp22=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp22(e,t);
  if(e.kind!=="returnclamp"&&e.kind!=="returnbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#f28ab2";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fff3d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith22=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unreturned"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith22(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#f28ab2";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fff3d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#f28ab2";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#f28ab2");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith22(e,t);
  if(e.kind!=="returnwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#f28ab2";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-22";
})();
