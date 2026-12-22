/* Wick Expansion XXIV, continued — Homemere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   welcomed-home shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb23(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness23(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle23(){return L.ngCycle?L.ngCycle():0}

/* ---------- Homemere & old-shore dialogue ---------- */
var _talkTo23=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="June Marigold"){
    face();
    showDialogue("June Marigold — The Fourteenth Verse",flag("homemereBoss")?
      ["The threshold-lanterns stand lit together and the threshold terrace sleeps properly for the first time since the keeping of the homecoming. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the fifteenth keeping.",
       "Mira Solace writes that the keeping of the homecoming approves. Odile writes that the keeping-after-next approves. Alba writes that the keeping-next approves. Berta writes that the keeping approves. Mabel writes that the hearth approves. Hazel writes that the bloom approves. Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the keeping of the homecoming approves of all twelve, welcomed home, which is the whole arrangement, really."]:
      ["June Marigold. I keep the inn, the dock ledger, and the fourteenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mira Solace counts cups, and leave the count welcomed home.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unhomed rehearses down there, unhomed. I tell them it's the threshold-lanterns settling. Mostly I believe that."],
      function(){openShop("fourteenthVerseInn")});
    return;
  }
  if(name==="Marlow Fenwick"){
    face();
    showDialogue("Marlow Fenwick — The Thresholdwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; and I keep what Alder leaves later. Tell Maren the duskglass terrace misses her handwriting — the deep's is warmer, and she'll want to argue about it.",
       "Lantern-cloth, captain, and a homemere charm. Kept after after, never hurried, and stronger for it."]:
      ["Marlow Fenwick. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — and I keep what Joss leaves welcomed home. Somebody has to mind what stays welcomed home.",
       "The Fifteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the threshold-lanterns keep."],
      function(){openShop("thresholdwrightsBothy")});
    return;
  }
  if(name==="Iris Callan"){
    face();
    showDialogue("Iris Callan — Provisions & Fisher",[
      "Iris Callan. Provisions, potions, duskplums from the threshold terrace, and duskfoam seeds for the trade — Ysolt in Gulvane pays ◆425 a crate and pretends she isn't excited. I leave that in the ledger welcomed home. She is excited.",
      "Thresholdfin run duskglass off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("iris")});
    return;
  }
  if(name==="Tilly Ash"){
    face();
    showDialogue("Tilly Ash — Lantern-runner",flag("echoesHomeDone")?
      ["You lit them together! Mirror to mirror, nobody alone — June wrote it in the ledger margin in duskglass ink, which is basically a proclamation. The Unhomed stood up, though. I saw the light change. Don't tell June I saw that either."]:
      ["I'm Tilly. I run lantern errands for June when the light is right, which is always, because the light here has a schedule and no gardener. Marlow is my aunt. She says the threshold-lanterns are a lock the welcomed-home shore picks.",
       "A lantern answers its mirror, captain, and their neighbors borrow the light — nobody lit alone, that's the rule of the house. Light all fifteen together and the reliquary opens. When it does, something below stands up. Don't tell June I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("homemereVisited")&&!flag("tomasHomemere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasHomemere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the homecoming — same G, kept-home verse. Machinery notices a twenty-third shore, and this one's the fifteenth keeping, at the western edge of the chart.",
      "Duskfoam seeds in the hold, threshold-lanterns that remember an order, an Unhomed below the threshold terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the homecoming."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb23("home")&&!flag("ysoltHomemere")){
    face();setFlag("ysoltHomemere");
    showDialogue("Ysolt the Pale — The Fourteenth Tide",[
      "You brought it home. The Home Orb — a fifteenth keeping in a stone, humming in G and below G and welcomed home all at once. I am not jealous. I am merely... taking notes at speed, in duskglass ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in welcomed-home order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Ines Marrow"&&flag("homemereVisited")&&!flag("inesHomemere")){
    face();setFlag("inesHomemere");
    showDialogue("Ines Marrow — The Fourteenth Verse",[
      "Twenty-three shores, captain, and a door between shell and duskglass on my west terrace. June writes that the keeping of the homecoming approves of the keeping-after-next. I wrote back that the keeping-after-next approves of the keeping of the homecoming, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the fourteenth verse. The good prices, for a crew the deep leaves welcomed home."],
      function(){openShop("fourteenthVerseInn")});
    return;
  }
  if(name==="Joss Marlin"&&flag("homemereVisited")&&!flag("jossHomemere")){
    face();setFlag("jossHomemere");
    showDialogue("Joss Marlin — The Returnwright's Bothy",[
      "Marlow keeps what I leave welcomed home now, captain, in duskglass ink, with opinions. I mind the keeping of the homecoming, she minds the keeping of the homecoming, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes eleven of us and the deep.",
      "Salt-cloth, captain, and a latermere charm. Kept after after, never hurried. Marlow's threshold-cloth is return, and I shall deny saying so in writing."],
      function(){openShop("returnwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch12LadderDone")&&!flag("odessaRematch11Talk")){
    face();setFlag("odessaRematch11Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the twelfth season, Gullwing — Pell to me, herself, every rung in order, eight times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and nine rematch seasons lost by a bootlace — and here we both are, past the end of the chart fourteen times over.",
      "Shore leave on the Homemere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Kept after after."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch11LadderDone")&&
     L.rematch12Count&&L.rematch12Count()<7&&!flag("odessaRematch11ReadyTalk")){
    face();setFlag("odessaRematch11ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a twelfth season, Gullwing, and I go last, obviously, on welcomed-home water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Returnmere, and Homemere.",
      "Eat first. House rule travels to twelfth seasons, too. Then canvas, captain — properly, eight more times."]);
    return;
  }
  _talkTo23(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective23=updateObjective;
updateObjective=function(){
  _updateObjective23();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests13||[]).forEach(function(q){
    var st=L.personal13Stage?L.personal13Stage(q.id):0;
    var begun=q.id==="odessa"?19:25;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="threshold"&&!flag("echoesHomeDone")){
    var prog=L.homeEchoProgress?L.homeEchoProgress():0;
    setObjective("The <b>Threshold Deep</b>: light the <b>fifteen threshold-lanterns</b> together — a lantern answers its mirror across the threshold, and their neighbors borrow the light ("+prog+" / 15 lit). Nobody is lit alone here. The lever by the door re-deals the pattern.");
  }else if(P.map==="threshold"&&flag("echoesHomeDone")&&!flag("homemereBoss"))
    setObjective("The <b>Unhomed</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the homecoming.");
  else if(L.stillVerse15Ready&&L.stillVerse15Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>fifteenth verse</b> — answer in welcomed-home order: gale, tide, above, prism, and the rest left welcomed home. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — thirteenth chapter: "+activeQ.crew+" is waiting on Homemere, at "+activeQ.resolve.label.replace("Personal XIII: ","")+". Together, as always.");
  else if(flag("stillVerse14Met")&&!flag("homemereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>home current</b>: <b>Homemere</b>, the twenty-third shore, lies in the far west sea west of Sothmere Isle, past the sunset water — fourteenth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("homemereVisited")&&!flag("homemereBoss")&&P.map==="world"&&
          dist(P.x,P.y,14,70)<22)
    setObjective("<b>Homemere</b>, the Shore of the Kept Return: inn and thresholdwright's bothy north, provisions southwest, and the <b>Threshold Deep</b> below the south stones — fifteen threshold-lanterns, answering their mirrors.");
};
var _updatePrompt23=updatePrompt;
updatePrompt=function(){
  _updatePrompt23();
  var label=null;
  if(P.map==="threshold")label="The Threshold Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,14,70)<16)
    label=dist(P.x,P.y,14,70.5)<8?"Homemere":"The Return Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,14,70)<16&&(!window.__shoreUp||__shoreUp("homemere")))
    label="The Return Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"homemere",name:"Homemere",x:14,y:70,rx:8.5,ry:4.6,color:"#e8734a",
     known:function(){return flag("stillVerse14Met")||flag("homemereVisited")},
     visited:function(){return flag("homemereVisited")},
     gate:"Fourteenth-verse water",
     desc:"The Shore of the Kept Return, twenty-third shore: threshold terraces, duskplum terraces, June's inn, Marlow's thresholdwright's bothy, and the Threshold Deep below. Charted only once the deep has answered fourteen times; the home current opens at the western edge of the chart."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu23=renderMenu;
renderMenu=function(){
  _renderMenu23();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("homemereVisited"))extra.push("Made port at <b>Homemere</b>, the Shore of the Kept Return — twenty-third shore, charted by the fourteenth verse.");
    if(flag("echoesHomeDone"))extra.push("Lit the <b>fifteen threshold-lanterns</b> of the Threshold Deep together, mirror to mirror — nobody lit alone, welcomed home.");
    if(flag("homemereBoss"))extra.push("Silenced <b>the Unhomed</b> below Homemere. The chord, heard in the keeping of the homecoming.");
    if(hasOrb23("home"))extra.push("Claimed the <b>Home Orb</b>, a fifteenth keeping in a stone.");
    var l9=L.leave14Count?L.leave14Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter fourteen</b>: "+l9+" / 6 afternoons. Six berths, fourteen chapters, supper witnessed.");
    var p8=L.personal13Count?L.personal13Count():0;
    if(p8)extra.push("Crew personal quests, <b>thirteenth chapters</b>: "+p8+" / 5 matters. Six berths, thirteen chapters, supper witnessed.");
    var rc7=L.rematch12Count?L.rematch12Count():0;
    if(flag("rematch12LadderDone"))extra.push("Beat the <b>whole rival roster a twelfth time</b> in the twelfth rematch season — the Twelfth Season Pennant flies.");
    else if(rc7)extra.push("Twelfth rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch11LadderDone"))extra.push("The <b>twelfth rematch season</b> is uncovered — every rival on the board wants a twelfth season, in order.");
    if(flag("stillVerse15Met"))extra.push("Answered <b>Leviathan</b> a fifteenth time, in welcomed-home order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse14Met")&&!flag("homemereVisited"))
      undertakings.push("Sail the <b>home current</b> at the western edge of the chart to <b>Homemere</b>, the twenty-third shore — fourteenth-verse water.");
    else if(!flag("stillVerse14Met")&&ngCycle23()>=13)
      undertakings.push("Maren's welcomed-home margin at the western edge of the chart is blank, for now. Some shores are charted only once the deep has <b>answered fourteen times</b>.");
    if(flag("homemereVisited")&&!flag("homemereBoss"))
      undertakings.push("Light the <b>fifteen threshold-lanterns</b> below Homemere together and face the <b>Unhomed</b> — eat first. June's rule.");
    if(L.shoreLeave14){
      var open9=L.shoreLeave14.filter(function(sl){return !flag("leave14_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter fourteen</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XIV: ","")}).join(", ")+".");
      else if(open9.length&&flag("homemereVisited"))
        undertakings.push("Crew shore leave, <b>chapter fourteen</b>, waits across the shores — Wren and the full crew on Homemere, Maren and Odessa on Returnmere, Tova on Latermere, Briony on Welcomemere. Chapter thirteen first, each of them.");
    }
    if(L.personalQuests13){
      var open8=L.personalQuests13.filter(function(q){
        var st=L.personal13Stage?L.personal13Stage(q.id):0;
        return st<(q.id==="odessa"?18:24)});
      var begun8=L.personalQuests13.filter(function(q){
        var st=L.personal13Stage?L.personal13Stage(q.id):0;
        return st===(q.id==="odessa"?19:25)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>thirteenth chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Homemere"}).join(", ")+".");
      else if(open8.length&&flag("homemereVisited"))
        undertakings.push("Crew personal quests, <b>thirteenth chapters</b>, wait on Returnmere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Homemere. Twelfth chapters first, each of them.");
    }
    if(flag("rematch11LadderDone")&&!flag("rematch12LadderDone")&&L.rematch12Ladder){
      var nextRung=L.rematch12Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>twelfth rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Returnmere, and Homemere. Eat first. House rule.");
    }
    if(L.stillVerse15Ready&&L.stillVerse15Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>fifteenth verse</b> — answer in welcomed-home order — gale, tide, above, prism — rest left welcomed home. Answer, don't threaten.");
    else if(ngCycle23()>=14&&flag("stillVerse14Met")&&!flag("stillVerse15Met"))
      undertakings.push("The <b>fifteenth verse</b> waits on a fifteenth listening: whole chord, fourteenth verse answered again, Unhomed silenced — then the Still Water, in welcomed-home order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("homemereBoss"))bits.push("The Unhomed, silenced.");
    else if(flag("homemereVisited"))bits.push("Homemere, twenty-third shore, charted.");
    if(L.leave14Count&&L.leave14Count()>0)
      bits.push("Shore leave chapter fourteen: "+L.leave14Count()+" / 6 afternoons.");
    if(L.personal13Count&&L.personal13Count()>0)
      bits.push("Personal thirteenth chapters: "+L.personal13Count()+" / 5 matters.");
    if(flag("rematch12LadderDone"))bits.push("Champion of the twelfth season, Pell to Odessa herself, eleven times over.");
    else if(L.rematch12Count&&L.rematch12Count()>0)
      bits.push("Twelfth rematch season: "+L.rematch12Count()+" / 7 rungs beaten.");
    if(flag("stillVerse15Met"))bits.push("Leviathan answered fourteen times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD23=updateHUD;
updateHUD=function(){
  _updateHUD23();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="threshold"&&!flag("echoesHomeDone")&&L.homeEchoProgress){
    extra="Threshold-lanterns "+L.homeEchoProgress()+" / 15 lit";
  }else if(L.stillVerse15Ready&&L.stillVerse15Ready()&&P.mode==="sail")
    extra="The fifteenth verse waits";
  else if(flag("rematch11LadderDone")&&L.rematch12Count&&
          L.rematch12Count()<7&&P.mode==="sail")
    extra="Twelfth season rung "+(L.rematch12Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: threshold terrace, echoes, boards -------- */
function drawBoard23(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#274a5e");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#e8734a";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#f2b84a";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#274a5e";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire23(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,21,6,"rgba(21,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9a8a7a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#f2b84a";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawEchoes23(t){
  var mask=L.homeEchoMask?L.homeEchoMask():0;
  var rung={};
  for(var k=0;k<15;k++)rung[k]=!!(mask&(1<<k));
  if(flag("echoesHomeDone"))for(var m=0;m<15;m++)rung[m]=true;
  var echoes=L.homeEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,10.4*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* threshold-lantern duskglass on its stand, brighter once lit with its mirror */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#f2b84a":"#274a5e";ctx.beginPath();
    ctx.moveTo(x,baseY-46+bob);
    ctx.quadraticCurveTo(x+14,baseY-42+bob,x+15,baseY-22+bob);
    ctx.lineTo(x-15,baseY-22+bob);
    ctx.quadraticCurveTo(x-14,baseY-42+bob,x,baseY-46+bob);
    ctx.closePath();ctx.fill();
    ctx.fillStyle=lit?"#d8f2e8":"#e8734a";ctx.beginPath();
    ctx.moveTo(x,baseY-42+bob);
    ctx.quadraticCurveTo(x+10,baseY-39+bob,x+11,baseY-25+bob);
    ctx.lineTo(x-11,baseY-25+bob);
    ctx.quadraticCurveTo(x-10,baseY-39+bob,x,baseY-42+bob);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle=lit?"#2a7a6e":"#6e3a5e";ctx.lineWidth=1.8;
    for(var s2=-1;s2<=1;s2++){
      ctx.beginPath();ctx.moveTo(x+s2*7,baseY-40+bob);
      ctx.quadraticCurveTo(x+s2*9,baseY-32+bob,x+s2*8,baseY-25+bob);ctx.stroke();
    }
    circ(x,baseY-18+bob,4,"rgba(255,248,230,.92)");
    if(lit){
      for(var f=0;f<6;f++){
        var fa=f/6*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*16,baseY-32+bob+Math.sin(fa)*11,2.8,"#f2b84a");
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
var _render23=render;
render=function(t){
  _render23(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness23();
  if(P.map==="world"){
    if((dist(P.x,P.y,14,70)<38||dist(ship.x,ship.y,14,70)<38)&&(!window.__shoreUp||__shoreUp("homemere"))){
      var tintA=1-dark*.45;
      for(var gy=66;gy<75;gy++)for(var gx=5;gx<23;gx++){
        var ex=(gx+.5-14)/8.5,ey=(gy+.5-70)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,184,74,"+(.3*tintA).toFixed(3)+")");
      }
      ell(7*TILE,68.8*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(7*TILE,68.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(19*TILE,73.2*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(19*TILE,73.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.homemere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(138,216,242,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fff3d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#f2b84a");
      });
      ROCKS.forEach(function(rk){
        if(!rk.homemere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(184,90,138,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,13.5,73.4);
      drawTerraceFire23(16.5,72.5,t);
      drawPortal(21.5,70.5,t);
      [[18,71],[17,72],[18,72]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#274a5e");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#f2b84a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fff3d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(8+bi*4)*TILE,by0=(70.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#e8734a","#f2b84a","#ffd98a","#6e3a5e"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard23(20.5,68.5,t,"REGATTA");
      drawBoard23(21.5,72.5,t,"SEASON");
      drawBoard23(19.5,73.5,t,"REMATCH XII");
    }
    if(dist(P.x,P.y,22.5,69.5)<30)drawPortal(22.5,69.5,t);
    if(dist(P.x,P.y,59.5,59.5)<30){
      0;
      if(flag("rematch11LadderDone")&&L.rematch12Count&&L.rematch12Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch12Label="TWELFTH SEASON · RUNG "+(L.rematch12Count()+1)+" / 7";
        ctx.strokeText(rematch12Label,64*TILE,56.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch12Label,64*TILE,56.2*TILE);
      }
    }
    if(dist(P.x,P.y,19.5,73.5)<30)drawBoard23(19.5,73.5,t,"REMATCH XII");
    /* shore leave chapter thirteen: a warm light where an afternoon waits */
    if(L.shoreLeave14){
      L.shoreLeave14.forEach(function(sl){
        if(flag("leave14_"+sl.id))return;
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
    /* personal thirteenth chapters: a warm light where a choice waits */
    if(L.personalQuests13){
      L.personalQuests13.forEach(function(q){
        var st=L.personal13Stage?L.personal13Stage(q.id):0;
        var begun=q.id==="odessa"?19:25,done=q.id==="odessa"?20:26,need=q.id==="odessa"?18:24;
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
    /* the fifteenth verse: four rings and the rest left open over still water */
    var verse12=L.stillVerse15State?L.stillVerse15State():null;
    if(L.stillWater&&(verse12||(L.stillVerse15Ready&&L.stillVerse15Ready()))&&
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
        var noteColors=["#e8734a","#ffd98a","#3aa8d8","#b8e8e2"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/14);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="threshold"){
    drawEchoes23(t);
    var nova=L.nova23State?L.nova23State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(255,184,74,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(255,184,74,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="threshold"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally23=L.ally23State?L.ally23State():null;
  if(ally23&&P.mode==="foot"){
    drawPerson(ally23.x,ally23.y,ally23.look,ally23.dir,ally23.walkPh,ally23.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally23.x*TILE,(ally23.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally23.x*TILE,(ally23.y-2.1)*TILE);
  }
};
var _drawTideclamp23=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp23(e,t);
  if(e.kind!=="homeclamp"&&e.kind!=="homebrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#e8734a";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fff3d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith23=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unhomed"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith23(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#e8734a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fff3d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#e8734a";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#e8734a");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith23(e,t);
  if(e.kind!=="homewraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#e8734a";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-23";
})();
