/* Wick Expansion XVIII, continued — Aftermere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   kept-after-next shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb18(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness18(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle18(){return L.ngCycle?L.ngCycle():0}

/* ---------- Aftermere & old-shore dialogue ---------- */
var _talkTo18=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Odile Fen"){
    face();
    showDialogue("Odile Fen — The Ninth Verse",flag("aftermereBoss")?
      ["The after-echoes stand rung in order and the lagoon sleeps properly for the first time since the keeping-after-next. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the tenth keeping.",
       "Alba writes that the keeping-next approves. Berta writes that the keeping approves. Mabel writes that the hearth approves. Hazel writes that the bloom approves. Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the keeping-after-next approves of all nine, kept after next, which is the whole arrangement, really."]:
      ["Odile Fen. I keep the inn, the dock ledger, and the ninth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Alba counts cups, and leave the count kept after next.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unaftered rehearses down there, unaftered. I tell them it's the after-echoes settling. Mostly I believe that."],
      function(){openShop("ninthVerseInn")});
    return;
  }
  if(name==="Alder Quire"){
    face();
    showDialogue("Alder Quire — The Afterwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; and I keep what Wyn leaves after. Tell Maren the silver terrace misses her handwriting — the deep's is warmer, and she'll want to argue about it.",
       "Reed-cloth, captain, and an aftermere charm. Kept after next, never hurried, and stronger for it."]:
      ["Alder Quire. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next — and I keep what Wyn leaves after. Somebody has to mind what stays after.",
       "The Tenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the after-echoes keep."],
      function(){openShop("afterwrightsBothy")});
    return;
  }
  if(name==="Jory Holt"){
    face();
    showDialogue("Jory Holt — Provisions & Fisher",[
      "Jory Holt. Provisions, potions, silverplums from the lagoon, and wakefoam seeds for the trade — Ysolt in Gulvane pays ◆345 a crate and pretends she isn't excited. I leave that in the ledger kept after next. She is excited.",
      "Afterfin run silver off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("jory")});
    return;
  }
  if(name==="Tansy Fen"){
    face();
    showDialogue("Tansy Fen — Echo-runner",flag("echoesAfterDone")?
      ["You rang them in order! Three, seven, one, nine, five, ten, two, eight, four, six — Odile wrote it in the ledger margin in silver ink, which is basically a proclamation. The Unaftered stood up, though. I saw the light change. Don't tell Odile I saw that either."]:
      ["I'm Tansy. I run echo errands for Odile when the light is right, which is always, because the light here has a schedule and no gardener. Alder is my uncle. He says the after-echoes are a lock the kept-after-next shore picks.",
       "Three, seven, one, nine, five, ten, two, eight, four, six — that's the order the shore remembers, every listening. Ring them so, and the reliquary opens. When it does, something below stands up. Don't tell Odile I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("aftermereVisited")&&!flag("tomasAftermere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasAftermere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping-after-next — same G, kept-after-next verse. Machinery notices an eighteenth shore, and this one's the tenth keeping, in the east sea.",
      "Wakefoam seeds in the hold, after-echoes that remember an order, an Unaftered below the lagoon. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping-after-next."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb18("after")&&!flag("ysoltAftermere")){
    face();setFlag("ysoltAftermere");
    showDialogue("Ysolt the Pale — The Tenth Tide",[
      "You brought it home. The After Orb — a tenth keeping in a stone, humming in G and below G and kept after next all at once. I am not jealous. I am merely... taking notes at speed, in silver ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in kept-after-next order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Alba Fen"&&flag("aftermereVisited")&&!flag("albaAftermere")){
    face();setFlag("albaAftermere");
    showDialogue("Alba Fen — The Eighth Verse",[
      "Eighteen shores, captain, and a door between bell and shell on my west terrace. Odile writes that the keeping-after-next approves of the keeping-next. I wrote back that the keeping-next approves of the keeping-after-next, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the eighth verse. The good prices, for a crew the deep leaves kept after next."],
      function(){openShop("eighthVerseInn")});
    return;
  }
  if(name==="Wyn Quire"&&flag("aftermereVisited")&&!flag("wynAftermere")){
    face();setFlag("wynAftermere");
    showDialogue("Wyn Quire — The Nextwright's Bothy",[
      "Alder keeps what I leave kept after next now, captain, in silver ink, with opinions. I mind the keeping-next, he minds the keeping-after-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes nine of us and the deep.",
      "Meadow-cloth, captain, and a nextmere charm. Kept next, never hurried. Alder's reed-cloth is later, and I shall deny saying so in writing."],
      function(){openShop("nextwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch7LadderDone")&&!flag("odessaRematch7Talk")){
    face();setFlag("odessaRematch7Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the seventh season, Gullwing — Pell to me, herself, every rung in order, seven times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and seven rematch seasons lost by a bootlace — and here we both are, past the end of the chart ten times over.",
      "Shore leave on the Aftermere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Kept after next."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch6LadderDone")&&
     L.rematch7Count&&L.rematch7Count()<7&&!flag("odessaRematch7ReadyTalk")){
    face();setFlag("odessaRematch7ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a seventh season, Gullwing, and I go last, obviously, on kept-after-next water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Nextmere, and Aftermere.",
      "Eat first. House rule travels to seventh seasons, too. Then canvas, captain — properly, seven more times."]);
    return;
  }
  _talkTo18(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective18=updateObjective;
updateObjective=function(){
  _updateObjective18();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests8||[]).forEach(function(q){
    var st=L.personal8Stage?L.personal8Stage(q.id):0;
    var begun=q.id==="odessa"?9:15;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="afterward"&&!flag("echoesAfterDone")){
    var prog=L.echoProgress?L.echoProgress():0;
    setObjective("The <b>Afterward Deep</b>: ring the <b>ten after-echoes</b> in the order the shore remembers — three, seven, one, nine, five, ten, two, eight, four, six ("+prog+" / 10 rung in order). A wrong note only lets the chord go. The lever by the door lets them go quiet.");
  }else if(P.map==="afterward"&&flag("echoesAfterDone")&&!flag("aftermereBoss"))
    setObjective("The <b>Unaftered</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping-after-next.");
  else if(L.stillVerse10Ready&&L.stillVerse10Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>tenth verse</b> — answer in kept-after-next order: gale, above, tide, prism, and the rest left kept after next. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — eighth chapter: "+activeQ.crew+" is waiting on Aftermere, at "+activeQ.resolve.label.replace("Personal VIII: ","")+". Together, as always.");
  else if(flag("stillVerse9Met")&&!flag("aftermereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>after current</b>: <b>Aftermere</b>, the eighteenth shore, lies in the east sea beyond Vharune, south of the Cindermere Coast — ninth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("aftermereVisited")&&!flag("aftermereBoss")&&P.map==="world"&&
          dist(P.x,P.y,108,79)<22)
    setObjective("<b>Aftermere</b>, the Kept-After-Next Shore: inn and afterwright's bothy north, provisions southeast, and the <b>Afterward Deep</b> below the south stones — ten after-echoes, remembering their order.");
};
var _updatePrompt18=updatePrompt;
updatePrompt=function(){
  _updatePrompt18();
  var label=null;
  if(P.map==="afterward")label="The Afterward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,108,79)<16)
    label=dist(P.x,P.y,108,79.5)<8?"Aftermere":"The Silver Lagoon";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,108,79)<16&&(!window.__shoreUp||__shoreUp("aftermere")))
    label="The After Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"aftermere",name:"Aftermere",x:108,y:79,rx:9,ry:4.6,color:"#c8d8f2",
     known:function(){return flag("stillVerse9Met")||flag("aftermereVisited")},
     visited:function(){return flag("aftermereVisited")},
     gate:"Ninth-verse water",
     desc:"The Kept-After-Next Shore, eighteenth shore: silver-reed lagoons, silverplum terraces, Odile's inn, Alder's afterwright's bothy, and the Afterward Deep below. Charted only once the deep has answered nine times; the after current opens in the east sea."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu18=renderMenu;
renderMenu=function(){
  _renderMenu18();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("aftermereVisited"))extra.push("Made port at <b>Aftermere</b>, the Kept-After-Next Shore — eighteenth shore, charted by the ninth verse.");
    if(flag("echoesAfterDone"))extra.push("Rang the <b>ten after-echoes</b> of the Afterward Deep in the order the shore remembers — three to six, kept after next.");
    if(flag("aftermereBoss"))extra.push("Silenced <b>the Unaftered</b> below Aftermere. The chord, heard in the keeping-after-next.");
    if(hasOrb18("after"))extra.push("Claimed the <b>After Orb</b>, a tenth keeping in a stone.");
    var l9=L.leave9Count?L.leave9Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter nine</b>: "+l9+" / 6 afternoons. Six berths, nine chapters, supper witnessed.");
    var p8=L.personal8Count?L.personal8Count():0;
    if(p8)extra.push("Crew personal quests, <b>eighth chapters</b>: "+p8+" / 5 matters. Six berths, eight chapters, supper witnessed.");
    var rc7=L.rematch7Count?L.rematch7Count():0;
    if(flag("rematch7LadderDone"))extra.push("Beat the <b>whole rival roster a seventh time</b> in the seventh rematch season — the Seventh Season Pennant flies.");
    else if(rc7)extra.push("Seventh rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch6LadderDone"))extra.push("The <b>seventh rematch season</b> is uncovered — every rival on the board wants a seventh season, in order.");
    if(flag("stillVerse10Met"))extra.push("Answered <b>Leviathan</b> a tenth time, in kept-after-next order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse9Met")&&!flag("aftermereVisited"))
      undertakings.push("Sail the <b>after current</b> in the east sea to <b>Aftermere</b>, the eighteenth shore — ninth-verse water.");
    else if(!flag("stillVerse9Met")&&ngCycle18()>=8)
      undertakings.push("Maren's kept-after-next margin in the east sea is blank, for now. Some shores are charted only once the deep has <b>answered nine times</b>.");
    if(flag("aftermereVisited")&&!flag("aftermereBoss"))
      undertakings.push("Ring the <b>ten after-echoes</b> below Aftermere in order and face the <b>Unaftered</b> — eat first. Odile's rule.");
    if(L.shoreLeave9){
      var open9=L.shoreLeave9.filter(function(sl){return !flag("leave9_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter nine</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave IX: ","")}).join(", ")+".");
      else if(open9.length&&flag("aftermereVisited"))
        undertakings.push("Crew shore leave, <b>chapter nine</b>, waits across the shores — Wren and the full crew on Aftermere, Maren and Odessa on Nextmere, Tova on Keptmere, Briony on Tendermere. Chapter eight first, each of them.");
    }
    if(L.personalQuests8){
      var open8=L.personalQuests8.filter(function(q){
        var st=L.personal8Stage?L.personal8Stage(q.id):0;
        return st<(q.id==="odessa"?10:16)});
      var begun8=L.personalQuests8.filter(function(q){
        var st=L.personal8Stage?L.personal8Stage(q.id):0;
        return st===(q.id==="odessa"?9:15)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>eighth chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Aftermere"}).join(", ")+".");
      else if(open8.length&&flag("aftermereVisited"))
        undertakings.push("Crew personal quests, <b>eighth chapters</b>, wait on Nextmere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Aftermere. Seventh chapters first, each of them.");
    }
    if(flag("rematch6LadderDone")&&!flag("rematch7LadderDone")&&L.rematch7Ladder){
      var nextRung=L.rematch7Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>seventh rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Nextmere, and Aftermere. Eat first. House rule.");
    }
    if(L.stillVerse10Ready&&L.stillVerse10Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>tenth verse</b> — answer in kept-after-next order, gale first, rest left kept after next. Answer, don't threaten.");
    else if(ngCycle18()>=9&&flag("stillVerse9Met")&&!flag("stillVerse10Met"))
      undertakings.push("The <b>tenth verse</b> waits on a tenth listening: whole chord, ninth verse answered again, Unaftered silenced — then the Still Water, in kept-after-next order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("aftermereBoss"))bits.push("The Unaftered, silenced.");
    else if(flag("aftermereVisited"))bits.push("Aftermere, eighteenth shore, charted.");
    if(L.leave9Count&&L.leave9Count()>0)
      bits.push("Shore leave chapter nine: "+L.leave9Count()+" / 6 afternoons.");
    if(L.personal8Count&&L.personal8Count()>0)
      bits.push("Personal eighth chapters: "+L.personal8Count()+" / 5 matters.");
    if(flag("rematch7LadderDone"))bits.push("Champion of the seventh season, Pell to Odessa herself, seven times over.");
    else if(L.rematch7Count&&L.rematch7Count()>0)
      bits.push("Seventh rematch season: "+L.rematch7Count()+" / 7 rungs beaten.");
    if(flag("stillVerse10Met"))bits.push("Leviathan answered ten times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD18=updateHUD;
updateHUD=function(){
  _updateHUD18();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="afterward"&&!flag("echoesAfterDone")&&L.echoProgress){
    extra="After-echoes "+L.echoProgress()+" / 10 in order";
  }else if(L.stillVerse10Ready&&L.stillVerse10Ready()&&P.mode==="sail")
    extra="The tenth verse waits";
  else if(flag("rematch6LadderDone")&&L.rematch7Count&&
          L.rematch7Count()<7&&P.mode==="sail")
    extra="Seventh season rung "+(L.rematch7Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: silver lagoon, echoes, boards -------- */
function drawBoard18(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#2e3866");
  R(bx-20,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#c8d8f2";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#ffb88a";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#2e3866";ctx.fillText(word,bx,by-30);
}
function drawLagoonFire18(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,20,6,"rgba(20,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9a8a7a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#ffb88a";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawEchoes18(t){
  var prog=L.echoProgress?L.echoProgress():0;
  var order=L.echoOrder||[];
  var rung={};
  for(var k=0;k<prog;k++)rung[order[k]-1]=true;
  if(flag("echoesAfterDone"))for(var m=0;m<10;m++)rung[m]=true;
  var echoes=L.afterEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,9.4*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* after-echo shell on its stand, brighter once rung in order */
    ell(x,baseY+4,20,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#ffb88a":"#2e3866";ctx.beginPath();
    ctx.moveTo(x,baseY-46+bob);
    ctx.quadraticCurveTo(x+14,baseY-42+bob,x+15,baseY-22+bob);
    ctx.lineTo(x-15,baseY-22+bob);
    ctx.quadraticCurveTo(x-14,baseY-42+bob,x,baseY-46+bob);
    ctx.closePath();ctx.fill();
    ctx.fillStyle=lit?"#ffe0c8":"#c8d8f2";ctx.beginPath();
    ctx.moveTo(x,baseY-42+bob);
    ctx.quadraticCurveTo(x+10,baseY-39+bob,x+11,baseY-25+bob);
    ctx.lineTo(x-11,baseY-25+bob);
    ctx.quadraticCurveTo(x-10,baseY-39+bob,x,baseY-42+bob);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle=lit?"#c46a3f":"#5a6ab8";ctx.lineWidth=1.8;
    for(var s2=-1;s2<=1;s2++){
      ctx.beginPath();ctx.moveTo(x+s2*7,baseY-40+bob);
      ctx.quadraticCurveTo(x+s2*9,baseY-32+bob,x+s2*8,baseY-25+bob);ctx.stroke();
    }
    circ(x,baseY-18+bob,4,"rgba(255,248,230,.92)");
    if(lit){
      for(var f=0;f<6;f++){
        var fa=f/6*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*16,baseY-32+bob+Math.sin(fa)*11,2.8,"#ffb88a");
        circ(x+Math.cos(fa)*16-1,baseY-33+bob+Math.sin(fa)*11,1.1,"#ffffff");
      }
      var g=ctx.createRadialGradient(x,baseY-32+bob,2,x,baseY-32+bob,36);
      g.addColorStop(0,"rgba(255,224,200,.55)");
      g.addColorStop(1,"rgba(255,224,200,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-32+bob,36,0,6.283);ctx.fill();
    }
    ctx.font="800 9px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=lit?"#ffe8c8":"#d8e4f8";
    ctx.fillText(String(i+1),x,baseY+24);
  });
}
var _render18=render;
render=function(t){
  _render18(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness18();
  if(P.map==="world"){
    if((dist(P.x,P.y,108,79)<38||dist(ship.x,ship.y,108,79)<38)&&(!window.__shoreUp||__shoreUp("aftermere"))){
      var tintA=1-dark*.45;
      for(var gy=75;gy<84;gy++)for(var gx=100;gx<118;gx++){
        var ex=(gx+.5-108)/9,ey=(gy+.5-79)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(200,216,242,"+(.3*tintA).toFixed(3)+")");
      }
      ell(115*TILE,77.8*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(115*TILE,77.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(103*TILE,82.2*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(103*TILE,82.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.aftermere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(255,184,138,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#d8e4f8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#ffb88a");
      });
      ROCKS.forEach(function(rk){
        if(!rk.aftermere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(90,106,184,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(216,228,248,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,108.5,82.4);
      drawLagoonFire18(105.5,81.5,t);
      drawPortal(100.5,79.5,t);
      [[103,80],[104,81],[103,81]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#2e3866");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#ffb88a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#d8e4f8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(103+bi*4)*TILE,by0=(79.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#c8d8f2","#ffb88a","#ffd98a","#7a5aa8"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard18(101.5,77.5,t,"REGATTA");
      drawBoard18(100.5,81.5,t,"SEASON");
      drawBoard18(102.5,82.5,t,"REMATCH VII");
    }
    if(dist(P.x,P.y,53.5,82.5)<30)drawPortal(53.5,82.5,t);
    if(dist(P.x,P.y,60.5,59.5)<30){
      0;
      if(flag("rematch6LadderDone")&&L.rematch7Count&&L.rematch7Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch7Label="SEVENTH SEASON · RUNG "+(L.rematch7Count()+1)+" / 7";
        ctx.strokeText(rematch7Label,64*TILE,56.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch7Label,64*TILE,56.2*TILE);
      }
    }
    if(dist(P.x,P.y,56.5,87.5)<30)drawBoard18(56.5,87.5,t,"REMATCH VII");
    /* shore leave chapter nine: a warm light where an afternoon waits */
    if(L.shoreLeave9){
      L.shoreLeave9.forEach(function(sl){
        if(flag("leave9_"+sl.id))return;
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
    /* personal eighth chapters: a warm light where a choice waits */
    if(L.personalQuests8){
      L.personalQuests8.forEach(function(q){
        var st=L.personal8Stage?L.personal8Stage(q.id):0;
        var begun=q.id==="odessa"?9:15,done=q.id==="odessa"?10:16,need=q.id==="odessa"?8:14;
        var pt=st===begun?q.resolve:(st>=need&&st<done?q.start:null);
        if(!pt||dist(P.x,P.y,pt.x,pt.y)>30)return;
        var lx=pt.x*TILE,ly=pt.y*TILE-18+Math.sin(t*2.4+pt.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(216,228,248,.65)");
        g.addColorStop(1,"rgba(216,228,248,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#fff3d0");
      });
    }
    /* the tenth verse: four rings and the rest left open over still water */
    var verse10=L.stillVerse10State?L.stillVerse10State():null;
    if(L.stillWater&&(verse10||(L.stillVerse10Ready&&L.stillVerse10Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<10;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(200,216,242,"+(0.55-ring*.045)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, kept after next */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse10){
        var noteColors=["#c8d8f2","#ffd98a","#3aa8d8","#b8e8e2"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/10);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="afterward"){
    drawEchoes18(t);
    var nova=L.nova18State?L.nova18State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(200,216,242,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(200,216,242,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="afterward"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally18=L.ally18State?L.ally18State():null;
  if(ally18&&P.mode==="foot"){
    drawPerson(ally18.x,ally18.y,ally18.look,ally18.dir,ally18.walkPh,ally18.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally18.x*TILE,(ally18.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally18.x*TILE,(ally18.y-2.1)*TILE);
  }
};
var _drawTideclamp18=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp18(e,t);
  if(e.kind!=="afterclamp"&&e.kind!=="afterbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#c8d8f2";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#d8e4f8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith18=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unaftered"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith18(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#c8d8f2";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#d8e4f8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#c8d8f2";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#c8d8f2");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith18(e,t);
  if(e.kind!=="afterwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#c8d8f2";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-18";
})();
