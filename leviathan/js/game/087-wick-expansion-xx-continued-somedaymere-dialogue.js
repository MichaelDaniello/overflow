/* Wick Expansion XX, continued — Somedaymere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   kept-after-after-after shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb20(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness20(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle20(){return L.ngCycle?L.ngCycle():0}

/* ---------- Somedaymere & old-shore dialogue ---------- */
var _talkTo20=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Mira Solace"){
    face();
    showDialogue("Mira Solace — The Eleventh Verse",flag("somedaymereBoss")?
      ["The someday-echoes stand rung in order and the starfall terrace sleeps properly for the first time since the keeping-after-after-after. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the twelfth keeping.",
       "Lumen writes that the keeping-after-after approves. Odile writes that the keeping-after-next approves. Alba writes that the keeping-next approves. Berta writes that the keeping approves. Mabel writes that the hearth approves. Hazel writes that the bloom approves. Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the keeping-after-after-after approves of all eleven, kept after after after, which is the whole arrangement, really."]:
      ["Mira Solace. I keep the inn, the dock ledger, and the eleventh verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Lumen counts cups, and leave the count kept after after after.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unsomeday rehearses down there, unsomeday. I tell them it's the someday-echoes settling. Mostly I believe that."],
      function(){openShop("eleventhVerseInn")});
    return;
  }
  if(name==="Tamsin Quire"){
    face();
    showDialogue("Tamsin Quire — The Somedaywright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; and I keep what Alder leaves later. Tell Maren the nacre terrace misses her handwriting — the deep's is warmer, and she'll want to argue about it.",
       "Starfall-cloth, captain, and a somedaymere charm. Kept after after, never hurried, and stronger for it."]:
      ["Tamsin Quire. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Cedar keeps what Alder leaves later — and I keep what Cedar leaves someday. Somebody has to mind what stays someday.",
       "The Twelfth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the someday-echoes keep."],
      function(){openShop("somedaywrightsBothy")});
    return;
  }
  if(name==="Amos Holt"){
    face();
    showDialogue("Amos Holt — Provisions & Fisher",[
      "Amos Holt. Provisions, potions, pearlplums from the starfall terrace, and starfoam seeds for the trade — Ysolt in Gulvane pays ◆385 a crate and pretends she isn't excited. I leave that in the ledger kept after after after. She is excited.",
      "Somedayfin run nacre off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("amos")});
    return;
  }
  if(name==="Lark Fen"){
    face();
    showDialogue("Lark Fen — Echo-runner",flag("echoesSomedayDone")?
      ["You rang them in order! Five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight — Mira wrote it in the ledger margin in nacre ink, which is basically a proclamation. The Unsomeday stood up, though. I saw the light change. Don't tell Mira I saw that either."]:
      ["I'm Lark. I run echo errands for Mira when the light is right, which is always, because the light here has a schedule and no gardener. Tamsin is my aunt. She says the someday-echoes are a lock the kept-after-after-after shore picks.",
       "Five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight — that's the order the shore remembers, every listening. Ring them so, and the reliquary opens. When it does, something below stands up. Don't tell Mira I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("somedaymereVisited")&&!flag("tomasSomedaymere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasSomedaymere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping-after-after-after — same G, kept-after-after-after verse. Machinery notices a twentieth shore, and this one's the twelfth keeping, in the north-east sea.",
      "Starfoam seeds in the hold, someday-echoes that remember an order, an Unsomeday below the starfall terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping-after-after-after."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb20("someday")&&!flag("ysoltSomedaymere")){
    face();setFlag("ysoltSomedaymere");
    showDialogue("Ysolt the Pale — The Twelfth Tide",[
      "You brought it home. The Someday Orb — an twelfth keeping in a stone, humming in G and below G and kept after after after all at once. I am not jealous. I am merely... taking notes at speed, in nacre ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in kept-after-after-after order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Lumen Fen"&&flag("somedaymereVisited")&&!flag("lumenSomedaymere")){
    face();setFlag("lumenSomedaymere");
    showDialogue("Lumen Fen — The Tenth Verse",[
      "Twenty shores, captain, and a door between shell and nacre on my west terrace. Mira writes that the keeping-after-after-after approves of the keeping-after-next. I wrote back that the keeping-after-next approves of the keeping-after-after-after, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the tenth verse. The good prices, for a crew the deep leaves kept after after after."],
      function(){openShop("tenthVerseInn")});
    return;
  }
  if(name==="Cedar Quire"&&flag("somedaymereVisited")&&!flag("cedarSomedaymere")){
    face();setFlag("cedarSomedaymere");
    showDialogue("Cedar Quire — The Laterwright's Bothy",[
      "Tamsin keeps what I leave kept after after after now, captain, in nacre ink, with opinions. I mind the keeping-after-after, she minds the keeping-after-after-after, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes eleven of us and the deep.",
      "Salt-cloth, captain, and a latermere charm. Kept after after, never hurried. Tamsin's starfall-cloth is someday, and I shall deny saying so in writing."],
      function(){openShop("laterwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch9LadderDone")&&!flag("odessaRematch9Talk")){
    face();setFlag("odessaRematch9Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the ninth season, Gullwing — Pell to me, herself, every rung in order, eight times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and nine rematch seasons lost by a bootlace — and here we both are, past the end of the chart eleven times over.",
      "Shore leave on the Somedaymere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Kept after after."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch8LadderDone")&&
     L.rematch9Count&&L.rematch9Count()<7&&!flag("odessaRematch9ReadyTalk")){
    face();setFlag("odessaRematch9ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a ninth season, Gullwing, and I go last, obviously, on kept-after-after-after water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Latermere, and Somedaymere.",
      "Eat first. House rule travels to ninth seasons, too. Then canvas, captain — properly, eight more times."]);
    return;
  }
  _talkTo20(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective20=updateObjective;
updateObjective=function(){
  _updateObjective20();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests10||[]).forEach(function(q){
    var st=L.personal10Stage?L.personal10Stage(q.id):0;
    var begun=q.id==="odessa"?13:19;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="somedayward"&&!flag("echoesSomedayDone")){
    var prog=L.somedayEchoProgress?L.somedayEchoProgress():0;
    setObjective("The <b>Somedayward Deep</b>: ring the <b>twelve someday-echoes</b> in the order the shore remembers — five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight ("+prog+" / 12 rung in order). A wrong note only lets the chord go. The lever by the door lets them go quiet.");
  }else if(P.map==="somedayward"&&flag("echoesSomedayDone")&&!flag("somedaymereBoss"))
    setObjective("The <b>Unsomeday</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping-after-after-after.");
  else if(L.stillVerse12Ready&&L.stillVerse12Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>twelfth verse</b> — answer in kept-after-after-after order: above, prism, gale, tide, and the rest left kept after after after. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — tenth chapter: "+activeQ.crew+" is waiting on Somedaymere, at "+activeQ.resolve.label.replace("Personal X: ","")+". Together, as always.");
  else if(flag("stillVerse11Met")&&!flag("somedaymereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>someday current</b>: <b>Somedaymere</b>, the twentieth shore, lies in the north-east sea north of Errata, east of the mainland hills — eleventh-verse water. Press <b>C</b> for the great chart.");
  else if(flag("somedaymereVisited")&&!flag("somedaymereBoss")&&P.map==="world"&&
          dist(P.x,P.y,115,6)<22)
    setObjective("<b>Somedaymere</b>, the Kept-After-After-After Shore: inn and somedaywright's bothy north, provisions southeast, and the <b>Somedayward Deep</b> below the south stones — twelve someday-echoes, remembering their order.");
};
var _updatePrompt20=updatePrompt;
updatePrompt=function(){
  _updatePrompt20();
  var label=null;
  if(P.map==="somedayward")label="The Somedayward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,115,6)<16)
    label=dist(P.x,P.y,115,6.5)<8?"Somedaymere":"The Starfall Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,115,6)<16&&(!window.__shoreUp||__shoreUp("somedaymere")))
    label="The Someday Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"somedaymere",name:"Somedaymere",x:115,y:6,rx:9,ry:4.6,color:"#f2a8c8",
     known:function(){return flag("stillVerse11Met")||flag("somedaymereVisited")},
     visited:function(){return flag("somedaymereVisited")},
     gate:"Eleventh-verse water",
     desc:"The Kept-After-After-After Shore, twentieth shore: starfall terraces, pearlplum terraces, Mira's inn, Tamsin's somedaywright's bothy, and the Somedayward Deep below. Charted only once the deep has answered eleven times; the someday current opens in the north-east sea."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu20=renderMenu;
renderMenu=function(){
  _renderMenu20();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("somedaymereVisited"))extra.push("Made port at <b>Somedaymere</b>, the Kept-After-After-After Shore — twentieth shore, charted by the eleventh verse.");
    if(flag("echoesSomedayDone"))extra.push("Rang the <b>twelve someday-echoes</b> of the Somedayward Deep in the order the shore remembers — five to eight, kept after after after.");
    if(flag("somedaymereBoss"))extra.push("Silenced <b>the Unsomeday</b> below Somedaymere. The chord, heard in the keeping-after-after-after.");
    if(hasOrb20("someday"))extra.push("Claimed the <b>Someday Orb</b>, an twelfth keeping in a stone.");
    var l9=L.leave11Count?L.leave11Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter eleven</b>: "+l9+" / 6 afternoons. Six berths, eleven chapters, supper witnessed.");
    var p8=L.personal10Count?L.personal10Count():0;
    if(p8)extra.push("Crew personal quests, <b>tenth chapters</b>: "+p8+" / 5 matters. Six berths, ten chapters, supper witnessed.");
    var rc7=L.rematch9Count?L.rematch9Count():0;
    if(flag("rematch9LadderDone"))extra.push("Beat the <b>whole rival roster a ninth time</b> in the ninth rematch season — the Ninth Season Pennant flies.");
    else if(rc7)extra.push("Ninth rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch8LadderDone"))extra.push("The <b>ninth rematch season</b> is uncovered — every rival on the board wants a ninth season, in order.");
    if(flag("stillVerse12Met"))extra.push("Answered <b>Leviathan</b> an twelfth time, in kept-after-after-after order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse11Met")&&!flag("somedaymereVisited"))
      undertakings.push("Sail the <b>someday current</b> in the north-east sea to <b>Somedaymere</b>, the twentieth shore — eleventh-verse water.");
    else if(!flag("stillVerse11Met")&&ngCycle20()>=10)
      undertakings.push("Maren's kept-after-after-after margin in the north-east sea is blank, for now. Some shores are charted only once the deep has <b>answered eleven times</b>.");
    if(flag("somedaymereVisited")&&!flag("somedaymereBoss"))
      undertakings.push("Ring the <b>twelve someday-echoes</b> below Somedaymere in order and face the <b>Unsomeday</b> — eat first. Mira's rule.");
    if(L.shoreLeave11){
      var open9=L.shoreLeave11.filter(function(sl){return !flag("leave11_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter eleven</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XI: ","")}).join(", ")+".");
      else if(open9.length&&flag("somedaymereVisited"))
        undertakings.push("Crew shore leave, <b>chapter eleven</b>, waits across the shores — Wren and the full crew on Somedaymere, Maren and Odessa on Latermere, Tova on Aftermere, Briony on Nextmere. Chapter ten first, each of them.");
    }
    if(L.personalQuests10){
      var open8=L.personalQuests10.filter(function(q){
        var st=L.personal10Stage?L.personal10Stage(q.id):0;
        return st<(q.id==="odessa"?14:20)});
      var begun8=L.personalQuests10.filter(function(q){
        var st=L.personal10Stage?L.personal10Stage(q.id):0;
        return st===(q.id==="odessa"?13:19)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>tenth chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Somedaymere"}).join(", ")+".");
      else if(open8.length&&flag("somedaymereVisited"))
        undertakings.push("Crew personal quests, <b>tenth chapters</b>, wait on Latermere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Somedaymere. Ninth chapters first, each of them.");
    }
    if(flag("rematch8LadderDone")&&!flag("rematch9LadderDone")&&L.rematch9Ladder){
      var nextRung=L.rematch9Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>ninth rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Latermere, and Somedaymere. Eat first. House rule.");
    }
    if(L.stillVerse12Ready&&L.stillVerse12Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>twelfth verse</b> — answer in kept-after-after-after order, above first, rest left kept after after after. Answer, don't threaten.");
    else if(ngCycle20()>=11&&flag("stillVerse11Met")&&!flag("stillVerse12Met"))
      undertakings.push("The <b>twelfth verse</b> waits on an twelfth listening: whole chord, eleventh verse answered again, Unsomeday silenced — then the Still Water, in kept-after-after-after order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("somedaymereBoss"))bits.push("The Unsomeday, silenced.");
    else if(flag("somedaymereVisited"))bits.push("Somedaymere, twentieth shore, charted.");
    if(L.leave11Count&&L.leave11Count()>0)
      bits.push("Shore leave chapter eleven: "+L.leave11Count()+" / 6 afternoons.");
    if(L.personal10Count&&L.personal10Count()>0)
      bits.push("Personal tenth chapters: "+L.personal10Count()+" / 5 matters.");
    if(flag("rematch9LadderDone"))bits.push("Champion of the ninth season, Pell to Odessa herself, eight times over.");
    else if(L.rematch9Count&&L.rematch9Count()>0)
      bits.push("Ninth rematch season: "+L.rematch9Count()+" / 7 rungs beaten.");
    if(flag("stillVerse12Met"))bits.push("Leviathan answered eleven times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD20=updateHUD;
updateHUD=function(){
  _updateHUD20();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="somedayward"&&!flag("echoesSomedayDone")&&L.somedayEchoProgress){
    extra="Later-echoes "+L.somedayEchoProgress()+" / 12 in order";
  }else if(L.stillVerse12Ready&&L.stillVerse12Ready()&&P.mode==="sail")
    extra="The twelfth verse waits";
  else if(flag("rematch8LadderDone")&&L.rematch9Count&&
          L.rematch9Count()<7&&P.mode==="sail")
    extra="Ninth season rung "+(L.rematch9Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: starfall terrace, echoes, boards -------- */
function drawBoard20(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#5e243e");
  R(bx-20,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#f2a8c8";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#8ad8f2";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e243e";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire20(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,20,6,"rgba(20,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9a8a7a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#8ad8f2";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawEchoes20(t){
  var prog=L.somedayEchoProgress?L.somedayEchoProgress():0;
  var order=L.somedayEchoOrder||[];
  var rung={};
  for(var k=0;k<prog;k++)rung[order[k]-1]=true;
  if(flag("echoesSomedayDone"))for(var m=0;m<12;m++)rung[m]=true;
  var echoes=L.somedayEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,10.4*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* someday-echo nacre on its stand, brighter once rung in order */
    ell(x,baseY+4,20,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#8ad8f2":"#5e243e";ctx.beginPath();
    ctx.moveTo(x,baseY-46+bob);
    ctx.quadraticCurveTo(x+14,baseY-42+bob,x+15,baseY-22+bob);
    ctx.lineTo(x-15,baseY-22+bob);
    ctx.quadraticCurveTo(x-14,baseY-42+bob,x,baseY-46+bob);
    ctx.closePath();ctx.fill();
    ctx.fillStyle=lit?"#d8f2e8":"#f2a8c8";ctx.beginPath();
    ctx.moveTo(x,baseY-42+bob);
    ctx.quadraticCurveTo(x+10,baseY-39+bob,x+11,baseY-25+bob);
    ctx.lineTo(x-11,baseY-25+bob);
    ctx.quadraticCurveTo(x-10,baseY-39+bob,x,baseY-42+bob);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle=lit?"#2a7a6e":"#b85a8a";ctx.lineWidth=1.8;
    for(var s2=-1;s2<=1;s2++){
      ctx.beginPath();ctx.moveTo(x+s2*7,baseY-40+bob);
      ctx.quadraticCurveTo(x+s2*9,baseY-32+bob,x+s2*8,baseY-25+bob);ctx.stroke();
    }
    circ(x,baseY-18+bob,4,"rgba(255,248,230,.92)");
    if(lit){
      for(var f=0;f<6;f++){
        var fa=f/6*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*16,baseY-32+bob+Math.sin(fa)*11,2.8,"#8ad8f2");
        circ(x+Math.cos(fa)*16-1,baseY-33+bob+Math.sin(fa)*11,1.1,"#ffffff");
      }
      var g=ctx.createRadialGradient(x,baseY-32+bob,2,x,baseY-32+bob,36);
      g.addColorStop(0,"rgba(216,242,232,.55)");
      g.addColorStop(1,"rgba(216,242,232,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-32+bob,36,0,6.283);ctx.fill();
    }
    ctx.font="800 9px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=lit?"#ffe8c8":"#fdeef4";
    ctx.fillText(String(i+1),x,baseY+24);
  });
}
var _render20=render;
render=function(t){
  _render20(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness20();
  if(P.map==="world"){
    if((dist(P.x,P.y,115,6)<38||dist(ship.x,ship.y,115,6)<38)&&(!window.__shoreUp||__shoreUp("somedaymere"))){
      var tintA=1-dark*.45;
      for(var gy=2;gy<11;gy++)for(var gx=107;gx<125;gx++){
        var ex=(gx+.5-115)/9,ey=(gy+.5-6)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(242,168,200,"+(.3*tintA).toFixed(3)+")");
      }
      ell(122*TILE,4.8*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(122*TILE,4.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(110*TILE,9.2*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(110*TILE,9.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.somedaymere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(138,216,242,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fdeef4");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#8ad8f2");
      });
      ROCKS.forEach(function(rk){
        if(!rk.somedaymere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(184,90,138,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,115.5,9.4);
      drawTerraceFire20(112.5,8.5,t);
      drawPortal(107.5,6.5,t);
      [[110,7],[111,8],[110,8]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#5e243e");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#8ad8f2");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fdeef4");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(110+bi*4)*TILE,by0=(6.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#f2a8c8","#8ad8f2","#ffd98a","#b85a8a"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard20(108.5,4.5,t,"REGATTA");
      drawBoard20(107.5,8.5,t,"SEASON");
      drawBoard20(109.5,9.5,t,"REMATCH IX");
    }
    if(dist(P.x,P.y,2.5,96.5)<30)drawPortal(2.5,96.5,t);
    if(dist(P.x,P.y,59.5,59.5)<30){
      0;
      if(flag("rematch8LadderDone")&&L.rematch9Count&&L.rematch9Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch9Label="NINTH SEASON · RUNG "+(L.rematch9Count()+1)+" / 7";
        ctx.strokeText(rematch9Label,64*TILE,56.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch9Label,64*TILE,56.2*TILE);
      }
    }
    if(dist(P.x,P.y,5.5,101.5)<30)drawBoard20(5.5,101.5,t,"REMATCH IX");
    /* shore leave chapter eleven: a warm light where an afternoon waits */
    if(L.shoreLeave11){
      L.shoreLeave11.forEach(function(sl){
        if(flag("leave11_"+sl.id))return;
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
    /* personal tenth chapters: a warm light where a choice waits */
    if(L.personalQuests10){
      L.personalQuests10.forEach(function(q){
        var st=L.personal10Stage?L.personal10Stage(q.id):0;
        var begun=q.id==="odessa"?13:19,done=q.id==="odessa"?14:20,need=q.id==="odessa"?12:18;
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
    /* the twelfth verse: four rings and the rest left open over still water */
    var verse12=L.stillVerse12State?L.stillVerse12State():null;
    if(L.stillWater&&(verse12||(L.stillVerse12Ready&&L.stillVerse12Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<12;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(242,168,200,"+(0.55-ring*.04)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, kept after after after */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse12){
        var noteColors=["#f2a8c8","#ffd98a","#3aa8d8","#b8e8e2"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/12);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="somedayward"){
    drawEchoes20(t);
    var nova=L.nova20State?L.nova20State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(242,168,200,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(242,168,200,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="somedayward"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally20=L.ally20State?L.ally20State():null;
  if(ally20&&P.mode==="foot"){
    drawPerson(ally20.x,ally20.y,ally20.look,ally20.dir,ally20.walkPh,ally20.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally20.x*TILE,(ally20.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally20.x*TILE,(ally20.y-2.1)*TILE);
  }
};
var _drawTideclamp20=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp20(e,t);
  if(e.kind!=="somedayclamp"&&e.kind!=="somedaybrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#f2a8c8";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fdeef4");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith20=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unsomeday"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith20(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#f2a8c8";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fdeef4";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#f2a8c8";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#f2a8c8");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith20(e,t);
  if(e.kind!=="somedaywraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#f2a8c8";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-20";
})();
