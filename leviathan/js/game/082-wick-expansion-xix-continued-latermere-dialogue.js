/* Wick Expansion XIX, continued — Latermere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   kept-after-after shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb19(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness19(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle19(){return L.ngCycle?L.ngCycle():0}

/* ---------- Latermere & old-shore dialogue ---------- */
var _talkTo19=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Lumen Fen"){
    face();
    showDialogue("Lumen Fen — The Tenth Verse",flag("latermereBoss")?
      ["The later-echoes stand rung in order and the salt terrace sleeps properly for the first time since the keeping-after-after. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the eleventh keeping.",
       "Odile writes that the keeping-after-next approves. Alba writes that the keeping-next approves. Berta writes that the keeping approves. Mabel writes that the hearth approves. Hazel writes that the bloom approves. Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the keeping-after-after approves of all ten, kept after after, which is the whole arrangement, really."]:
      ["Lumen Fen. I keep the inn, the dock ledger, and the tenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Odile counts cups, and leave the count kept after after.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unlatered rehearses down there, unlatered. I tell them it's the later-echoes settling. Mostly I believe that."],
      function(){openShop("tenthVerseInn")});
    return;
  }
  if(name==="Cedar Quire"){
    face();
    showDialogue("Cedar Quire — The Laterwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; and I keep what Alder leaves later. Tell Maren the opal terrace misses her handwriting — the deep's is warmer, and she'll want to argue about it.",
       "Salt-cloth, captain, and a latermere charm. Kept after after, never hurried, and stronger for it."]:
      ["Cedar Quire. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after — and I keep what Alder leaves later. Somebody has to mind what stays later.",
       "The Eleventh Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the later-echoes keep."],
      function(){openShop("laterwrightsBothy")});
    return;
  }
  if(name==="Noel Holt"){
    face();
    showDialogue("Noel Holt — Provisions & Fisher",[
      "Noel Holt. Provisions, potions, opalplums from the salt terrace, and mirrorfoam seeds for the trade — Ysolt in Gulvane pays ◆365 a crate and pretends she isn't excited. I leave that in the ledger kept after after. She is excited.",
      "Laterfin run opal off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("noel")});
    return;
  }
  if(name==="Petal Fen"){
    face();
    showDialogue("Petal Fen — Echo-runner",flag("echoesLaterDone")?
      ["You rang them in order! Four, nine, two, eleven, six, one, eight, three, ten, five, seven — Lumen wrote it in the ledger margin in opal ink, which is basically a proclamation. The Unlatered stood up, though. I saw the light change. Don't tell Lumen I saw that either."]:
      ["I'm Petal. I run echo errands for Lumen when the light is right, which is always, because the light here has a schedule and no gardener. Cedar is my uncle. He says the later-echoes are a lock the kept-after-after shore picks.",
       "Four, nine, two, eleven, six, one, eight, three, ten, five, seven — that's the order the shore remembers, every listening. Ring them so, and the reliquary opens. When it does, something below stands up. Don't tell Lumen I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("latermereVisited")&&!flag("tomasLatermere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasLatermere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping-after-after — same G, kept-after-after verse. Machinery notices a nineteenth shore, and this one's the eleventh keeping, in the west sea.",
      "Mirrorfoam seeds in the hold, later-echoes that remember an order, an Unlatered below the salt terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping-after-after."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb19("later")&&!flag("ysoltLatermere")){
    face();setFlag("ysoltLatermere");
    showDialogue("Ysolt the Pale — The Eleventh Tide",[
      "You brought it home. The Later Orb — an eleventh keeping in a stone, humming in G and below G and kept after after all at once. I am not jealous. I am merely... taking notes at speed, in opal ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in kept-after-after order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Odile Fen"&&flag("latermereVisited")&&!flag("odileLatermere")){
    face();setFlag("odileLatermere");
    showDialogue("Odile Fen — The Ninth Verse",[
      "Nineteen shores, captain, and a door between shell and mirror on my west terrace. Lumen writes that the keeping-after-after approves of the keeping-after-next. I wrote back that the keeping-after-next approves of the keeping-after-after, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the ninth verse. The good prices, for a crew the deep leaves kept after after."],
      function(){openShop("ninthVerseInn")});
    return;
  }
  if(name==="Alder Quire"&&flag("latermereVisited")&&!flag("alderLatermere")){
    face();setFlag("alderLatermere");
    showDialogue("Alder Quire — The Afterwright's Bothy",[
      "Cedar keeps what I leave kept after after now, captain, in opal ink, with opinions. I mind the keeping-after-next, he minds the keeping-after-after, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes ten of us and the deep.",
      "Reed-cloth, captain, and an aftermere charm. Kept after next, never hurried. Cedar's salt-cloth is later, and I shall deny saying so in writing."],
      function(){openShop("afterwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch8LadderDone")&&!flag("odessaRematch8Talk")){
    face();setFlag("odessaRematch8Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the eighth season, Gullwing — Pell to me, herself, every rung in order, eight times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and eight rematch seasons lost by a bootlace — and here we both are, past the end of the chart eleven times over.",
      "Shore leave on the Latermere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Kept after after."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch7LadderDone")&&
     L.rematch8Count&&L.rematch8Count()<7&&!flag("odessaRematch8ReadyTalk")){
    face();setFlag("odessaRematch8ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants an eighth season, Gullwing, and I go last, obviously, on kept-after-after water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Aftermere, and Latermere.",
      "Eat first. House rule travels to eighth seasons, too. Then canvas, captain — properly, eight more times."]);
    return;
  }
  _talkTo19(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective19=updateObjective;
updateObjective=function(){
  _updateObjective19();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests9||[]).forEach(function(q){
    var st=L.personal9Stage?L.personal9Stage(q.id):0;
    var begun=q.id==="odessa"?11:17;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="laterward"&&!flag("echoesLaterDone")){
    var prog=L.laterEchoProgress?L.laterEchoProgress():0;
    setObjective("The <b>Laterward Deep</b>: ring the <b>eleven later-echoes</b> in the order the shore remembers — four, nine, two, eleven, six, one, eight, three, ten, five, seven ("+prog+" / 11 rung in order). A wrong note only lets the chord go. The lever by the door lets them go quiet.");
  }else if(P.map==="laterward"&&flag("echoesLaterDone")&&!flag("latermereBoss"))
    setObjective("The <b>Unlatered</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping-after-after.");
  else if(L.stillVerse11Ready&&L.stillVerse11Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>eleventh verse</b> — answer in kept-after-after order: above, prism, gale, tide, and the rest left kept after after. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — ninth chapter: "+activeQ.crew+" is waiting on Latermere, at "+activeQ.resolve.label.replace("Personal IX: ","")+". Together, as always.");
  else if(flag("stillVerse10Met")&&!flag("latermereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>later current</b>: <b>Latermere</b>, the nineteenth shore, lies in the west sea west of Sothmere, north of Vaelmere — tenth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("latermereVisited")&&!flag("latermereBoss")&&P.map==="world"&&
          dist(P.x,P.y,10,98)<22)
    setObjective("<b>Latermere</b>, the Kept-After-After Shore: inn and laterwright's bothy north, provisions southeast, and the <b>Laterward Deep</b> below the south stones — eleven later-echoes, remembering their order.");
};
var _updatePrompt19=updatePrompt;
updatePrompt=function(){
  _updatePrompt19();
  var label=null;
  if(P.map==="laterward")label="The Laterward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,10,98)<16)
    label=dist(P.x,P.y,10,98.5)<8?"Latermere":"The Opal Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,10,98)<16&&(!window.__shoreUp||__shoreUp("latermere")))
    label="The Later Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"latermere",name:"Latermere",x:10,y:98,rx:9,ry:4.6,color:"#d8a8e8",
     known:function(){return flag("stillVerse10Met")||flag("latermereVisited")},
     visited:function(){return flag("latermereVisited")},
     gate:"Tenth-verse water",
     desc:"The Kept-After-After Shore, nineteenth shore: opal salt terraces, opalplum terraces, Lumen's inn, Cedar's laterwright's bothy, and the Laterward Deep below. Charted only once the deep has answered ten times; the later current opens in the west sea."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu19=renderMenu;
renderMenu=function(){
  _renderMenu19();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("latermereVisited"))extra.push("Made port at <b>Latermere</b>, the Kept-After-After Shore — nineteenth shore, charted by the tenth verse.");
    if(flag("echoesLaterDone"))extra.push("Rang the <b>eleven later-echoes</b> of the Laterward Deep in the order the shore remembers — four to seven, kept after after.");
    if(flag("latermereBoss"))extra.push("Silenced <b>the Unlatered</b> below Latermere. The chord, heard in the keeping-after-after.");
    if(hasOrb19("later"))extra.push("Claimed the <b>Later Orb</b>, an eleventh keeping in a stone.");
    var l9=L.leave10Count?L.leave10Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter ten</b>: "+l9+" / 6 afternoons. Six berths, ten chapters, supper witnessed.");
    var p8=L.personal9Count?L.personal9Count():0;
    if(p8)extra.push("Crew personal quests, <b>ninth chapters</b>: "+p8+" / 5 matters. Six berths, nine chapters, supper witnessed.");
    var rc7=L.rematch8Count?L.rematch8Count():0;
    if(flag("rematch8LadderDone"))extra.push("Beat the <b>whole rival roster an eighth time</b> in the eighth rematch season — the Eighth Season Pennant flies.");
    else if(rc7)extra.push("Eighth rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch7LadderDone"))extra.push("The <b>eighth rematch season</b> is uncovered — every rival on the board wants an eighth season, in order.");
    if(flag("stillVerse11Met"))extra.push("Answered <b>Leviathan</b> an eleventh time, in kept-after-after order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse10Met")&&!flag("latermereVisited"))
      undertakings.push("Sail the <b>later current</b> in the west sea to <b>Latermere</b>, the nineteenth shore — tenth-verse water.");
    else if(!flag("stillVerse10Met")&&ngCycle19()>=9)
      undertakings.push("Maren's kept-after-after margin in the west sea is blank, for now. Some shores are charted only once the deep has <b>answered ten times</b>.");
    if(flag("latermereVisited")&&!flag("latermereBoss"))
      undertakings.push("Ring the <b>eleven later-echoes</b> below Latermere in order and face the <b>Unlatered</b> — eat first. Lumen's rule.");
    if(L.shoreLeave10){
      var open9=L.shoreLeave10.filter(function(sl){return !flag("leave10_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter ten</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave X: ","")}).join(", ")+".");
      else if(open9.length&&flag("latermereVisited"))
        undertakings.push("Crew shore leave, <b>chapter ten</b>, waits across the shores — Wren and the full crew on Latermere, Maren and Odessa on Aftermere, Tova on Nextmere, Briony on Keptmere. Chapter nine first, each of them.");
    }
    if(L.personalQuests9){
      var open8=L.personalQuests9.filter(function(q){
        var st=L.personal9Stage?L.personal9Stage(q.id):0;
        return st<(q.id==="odessa"?12:18)});
      var begun8=L.personalQuests9.filter(function(q){
        var st=L.personal9Stage?L.personal9Stage(q.id):0;
        return st===(q.id==="odessa"?11:17)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>ninth chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Latermere"}).join(", ")+".");
      else if(open8.length&&flag("latermereVisited"))
        undertakings.push("Crew personal quests, <b>ninth chapters</b>, wait on Aftermere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Latermere. Eighth chapters first, each of them.");
    }
    if(flag("rematch7LadderDone")&&!flag("rematch8LadderDone")&&L.rematch8Ladder){
      var nextRung=L.rematch8Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>eighth rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Aftermere, and Latermere. Eat first. House rule.");
    }
    if(L.stillVerse11Ready&&L.stillVerse11Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>eleventh verse</b> — answer in kept-after-after order, above first, rest left kept after after. Answer, don't threaten.");
    else if(ngCycle19()>=10&&flag("stillVerse10Met")&&!flag("stillVerse11Met"))
      undertakings.push("The <b>eleventh verse</b> waits on an eleventh listening: whole chord, tenth verse answered again, Unlatered silenced — then the Still Water, in kept-after-after order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("latermereBoss"))bits.push("The Unlatered, silenced.");
    else if(flag("latermereVisited"))bits.push("Latermere, nineteenth shore, charted.");
    if(L.leave10Count&&L.leave10Count()>0)
      bits.push("Shore leave chapter ten: "+L.leave10Count()+" / 6 afternoons.");
    if(L.personal9Count&&L.personal9Count()>0)
      bits.push("Personal ninth chapters: "+L.personal9Count()+" / 5 matters.");
    if(flag("rematch8LadderDone"))bits.push("Champion of the eighth season, Pell to Odessa herself, eight times over.");
    else if(L.rematch8Count&&L.rematch8Count()>0)
      bits.push("Eighth rematch season: "+L.rematch8Count()+" / 7 rungs beaten.");
    if(flag("stillVerse11Met"))bits.push("Leviathan answered eleven times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD19=updateHUD;
updateHUD=function(){
  _updateHUD19();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="laterward"&&!flag("echoesLaterDone")&&L.laterEchoProgress){
    extra="Later-echoes "+L.laterEchoProgress()+" / 11 in order";
  }else if(L.stillVerse11Ready&&L.stillVerse11Ready()&&P.mode==="sail")
    extra="The eleventh verse waits";
  else if(flag("rematch7LadderDone")&&L.rematch8Count&&
          L.rematch8Count()<7&&P.mode==="sail")
    extra="Eighth season rung "+(L.rematch8Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: opal salt terrace, echoes, boards -------- */
function drawBoard19(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#4a2e66");
  R(bx-20,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#d8a8e8";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#7ad8c8";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#4a2e66";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire19(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,20,6,"rgba(20,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9a8a7a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#7ad8c8";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawEchoes19(t){
  var prog=L.laterEchoProgress?L.laterEchoProgress():0;
  var order=L.laterEchoOrder||[];
  var rung={};
  for(var k=0;k<prog;k++)rung[order[k]-1]=true;
  if(flag("echoesLaterDone"))for(var m=0;m<11;m++)rung[m]=true;
  var echoes=L.laterEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,10.4*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* later-echo mirror on its stand, brighter once rung in order */
    ell(x,baseY+4,20,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#7ad8c8":"#4a2e66";ctx.beginPath();
    ctx.moveTo(x,baseY-46+bob);
    ctx.quadraticCurveTo(x+14,baseY-42+bob,x+15,baseY-22+bob);
    ctx.lineTo(x-15,baseY-22+bob);
    ctx.quadraticCurveTo(x-14,baseY-42+bob,x,baseY-46+bob);
    ctx.closePath();ctx.fill();
    ctx.fillStyle=lit?"#d8f2e8":"#d8a8e8";ctx.beginPath();
    ctx.moveTo(x,baseY-42+bob);
    ctx.quadraticCurveTo(x+10,baseY-39+bob,x+11,baseY-25+bob);
    ctx.lineTo(x-11,baseY-25+bob);
    ctx.quadraticCurveTo(x-10,baseY-39+bob,x,baseY-42+bob);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle=lit?"#2a7a6e":"#8a5aa8";ctx.lineWidth=1.8;
    for(var s2=-1;s2<=1;s2++){
      ctx.beginPath();ctx.moveTo(x+s2*7,baseY-40+bob);
      ctx.quadraticCurveTo(x+s2*9,baseY-32+bob,x+s2*8,baseY-25+bob);ctx.stroke();
    }
    circ(x,baseY-18+bob,4,"rgba(255,248,230,.92)");
    if(lit){
      for(var f=0;f<6;f++){
        var fa=f/6*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*16,baseY-32+bob+Math.sin(fa)*11,2.8,"#7ad8c8");
        circ(x+Math.cos(fa)*16-1,baseY-33+bob+Math.sin(fa)*11,1.1,"#ffffff");
      }
      var g=ctx.createRadialGradient(x,baseY-32+bob,2,x,baseY-32+bob,36);
      g.addColorStop(0,"rgba(216,242,232,.55)");
      g.addColorStop(1,"rgba(216,242,232,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-32+bob,36,0,6.283);ctx.fill();
    }
    ctx.font="800 9px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=lit?"#ffe8c8":"#f0dcf8";
    ctx.fillText(String(i+1),x,baseY+24);
  });
}
var _render19=render;
render=function(t){
  _render19(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness19();
  if(P.map==="world"){
    if((dist(P.x,P.y,10,98)<38||dist(ship.x,ship.y,10,98)<38)&&(!window.__shoreUp||__shoreUp("latermere"))){
      var tintA=1-dark*.45;
      for(var gy=94;gy<103;gy++)for(var gx=2;gx<20;gx++){
        var ex=(gx+.5-10)/9,ey=(gy+.5-98)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(216,168,232,"+(.3*tintA).toFixed(3)+")");
      }
      ell(17*TILE,96.8*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(17*TILE,96.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(5*TILE,101.2*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(5*TILE,101.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.latermere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(122,216,200,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#f0dcf8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#7ad8c8");
      });
      ROCKS.forEach(function(rk){
        if(!rk.latermere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(138,90,168,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(240,220,248,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,10.5,101.4);
      drawTerraceFire19(7.5,100.5,t);
      drawPortal(2.5,98.5,t);
      [[5,99],[6,100],[5,100]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#4a2e66");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#7ad8c8");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#f0dcf8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(5+bi*4)*TILE,by0=(98.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#d8a8e8","#7ad8c8","#ffd98a","#b85a8a"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard19(3.5,96.5,t,"REGATTA");
      drawBoard19(2.5,100.5,t,"SEASON");
      drawBoard19(4.5,101.5,t,"REMATCH VIII");
    }
    if(dist(P.x,P.y,103.5,76.5)<30)drawPortal(103.5,76.5,t);
    if(dist(P.x,P.y,60.5,59.5)<30){
      0;
      if(flag("rematch7LadderDone")&&L.rematch8Count&&L.rematch8Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch8Label="EIGHTH SEASON · RUNG "+(L.rematch8Count()+1)+" / 7";
        ctx.strokeText(rematch8Label,64*TILE,56.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch8Label,64*TILE,56.2*TILE);
      }
    }
    if(dist(P.x,P.y,103.5,82.5)<30)drawBoard19(103.5,82.5,t,"REMATCH VIII");
    /* shore leave chapter ten: a warm light where an afternoon waits */
    if(L.shoreLeave10){
      L.shoreLeave10.forEach(function(sl){
        if(flag("leave10_"+sl.id))return;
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
    /* personal ninth chapters: a warm light where a choice waits */
    if(L.personalQuests9){
      L.personalQuests9.forEach(function(q){
        var st=L.personal9Stage?L.personal9Stage(q.id):0;
        var begun=q.id==="odessa"?11:17,done=q.id==="odessa"?12:18,need=q.id==="odessa"?10:16;
        var pt=st===begun?q.resolve:(st>=need&&st<done?q.start:null);
        if(!pt||dist(P.x,P.y,pt.x,pt.y)>30)return;
        var lx=pt.x*TILE,ly=pt.y*TILE-18+Math.sin(t*2.4+pt.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(240,220,248,.65)");
        g.addColorStop(1,"rgba(240,220,248,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#fff3d0");
      });
    }
    /* the eleventh verse: four rings and the rest left open over still water */
    var verse11=L.stillVerse11State?L.stillVerse11State():null;
    if(L.stillWater&&(verse11||(L.stillVerse11Ready&&L.stillVerse11Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<11;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(216,168,232,"+(0.55-ring*.045)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, kept after after */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse11){
        var noteColors=["#d8a8e8","#ffd98a","#3aa8d8","#b8e8e2"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/11);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="laterward"){
    drawEchoes19(t);
    var nova=L.nova19State?L.nova19State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(216,168,232,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(216,168,232,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="laterward"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally19=L.ally19State?L.ally19State():null;
  if(ally19&&P.mode==="foot"){
    drawPerson(ally19.x,ally19.y,ally19.look,ally19.dir,ally19.walkPh,ally19.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally19.x*TILE,(ally19.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally19.x*TILE,(ally19.y-2.1)*TILE);
  }
};
var _drawTideclamp19=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp19(e,t);
  if(e.kind!=="laterclamp"&&e.kind!=="laterbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#d8a8e8";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#f0dcf8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith19=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unlatered"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith19(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#d8a8e8";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#f0dcf8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#d8a8e8";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#d8a8e8");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith19(e,t);
  if(e.kind!=="laterwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#d8a8e8";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-19";
})();
