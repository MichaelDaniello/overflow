/* Wick Expansion XX, continued — Welcomemere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   kept-welcome shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb21(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness21(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle21(){return L.ngCycle?L.ngCycle():0}

/* ---------- Welcomemere & old-shore dialogue ---------- */
var _talkTo21=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Sella Corvin"){
    face();
    showDialogue("Sella Corvin — The Twelfth Verse",flag("welcomemereBoss")?
      ["The welcome-bells stand rung in order and the lantern terrace sleeps properly for the first time since the keeping of the welcome. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the thirteenth keeping.",
       "Mira Solace writes that the keeping of the welcome approves. Odile writes that the keeping-after-next approves. Alba writes that the keeping-next approves. Berta writes that the keeping approves. Mabel writes that the hearth approves. Hazel writes that the bloom approves. Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the keeping of the welcome approves of all eleven, kept for whoever comes next, which is the whole arrangement, really."]:
      ["Sella Corvin. I keep the inn, the dock ledger, and the twelfth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mira Solace counts cups, and leave the count kept for whoever comes next.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unwelcomed rehearses down there, unwelcomed. I tell them it's the welcome-bells settling. Mostly I believe that."],
      function(){openShop("twelfthVerseInn")});
    return;
  }
  if(name==="Hester Loom"){
    face();
    showDialogue("Hester Loom — The Lanternwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; and I keep what Alder leaves later. Tell Maren the amberglass terrace misses her handwriting — the deep's is warmer, and she'll want to argue about it.",
       "Lantern-cloth, captain, and a welcomemere charm. Kept after after, never hurried, and stronger for it."]:
      ["Hester Loom. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later — and I keep what Tamsin Quire leaves welcome. Somebody has to mind what stays welcome.",
       "The Thirteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the welcome-bells keep."],
      function(){openShop("lanternwrightsBothy")});
    return;
  }
  if(name==="Bram Tiller"){
    face();
    showDialogue("Bram Tiller — Provisions & Fisher",[
      "Bram Tiller. Provisions, potions, guestplums from the lantern terrace, and lanternfoam seeds for the trade — Ysolt in Gulvane pays ◆405 a crate and pretends she isn't excited. I leave that in the ledger kept for whoever comes next. She is excited.",
      "Welcomefin run amberglass off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("bram")});
    return;
  }
  if(name==="Pippa Sorrel"){
    face();
    showDialogue("Pippa Sorrel — Bell-runner",flag("echoesWelcomeDone")?
      ["You rang them in order! Six, twelve, three, thirteen, eight, two, ten, five, eleven, seven, one, nine, four — Sella wrote it in the ledger margin in amberglass ink, which is basically a proclamation. The Unwelcomed stood up, though. I saw the light change. Don't tell Sella I saw that either."]:
      ["I'm Pippa. I run bell errands for Sella when the light is right, which is always, because the light here has a schedule and no gardener. Hester is my aunt. She says the welcome-bells are a lock the kept-welcome shore picks.",
       "Six, twelve, three, thirteen, eight, two, ten, five, eleven, seven, one, nine, four — that's the order the shore remembers, every listening. Ring them so, and the reliquary opens. When it does, something below stands up. Don't tell Sella I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("welcomemereVisited")&&!flag("tomasWelcomemere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasWelcomemere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the welcome — same G, kept-welcome verse. Machinery notices a twenty-first shore, and this one's the thirteenth keeping, at the north-east edge of the chart.",
      "Lanternfoam seeds in the hold, welcome-bells that remember an order, an Unwelcomed below the lantern terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the welcome."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb21("welcome")&&!flag("ysoltWelcomemere")){
    face();setFlag("ysoltWelcomemere");
    showDialogue("Ysolt the Pale — The Thirteenth Tide",[
      "You brought it home. The Welcome Orb — a thirteenth keeping in a stone, humming in G and below G and kept for whoever comes next all at once. I am not jealous. I am merely... taking notes at speed, in amberglass ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in kept-welcome order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Mira Solace"&&flag("welcomemereVisited")&&!flag("lumenWelcomemere")){
    face();setFlag("lumenWelcomemere");
    showDialogue("Mira Solace — The Eleventh Verse",[
      "Twenty-one shores, captain, and a door between shell and amberglass on my west terrace. Sella writes that the keeping of the welcome approves of the keeping-after-next. I wrote back that the keeping-after-next approves of the keeping of the welcome, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the eleventh verse. The good prices, for a crew the deep leaves kept for whoever comes next."],
      function(){openShop("eleventhVerseInn")});
    return;
  }
  if(name==="Tamsin Quire"&&flag("welcomemereVisited")&&!flag("cedarWelcomemere")){
    face();setFlag("cedarWelcomemere");
    showDialogue("Tamsin Quire — The Lanternwright's Bothy",[
      "Hester keeps what I leave kept for whoever comes next now, captain, in amberglass ink, with opinions. I mind the keeping of the welcome, she minds the keeping of the welcome, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes eleven of us and the deep.",
      "Salt-cloth, captain, and a latermere charm. Kept after after, never hurried. Hester's lantern-cloth is welcome, and I shall deny saying so in writing."],
      function(){openShop("lanternwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch10LadderDone")&&!flag("odessaRematch9Talk")){
    face();setFlag("odessaRematch9Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the tenth season, Gullwing — Pell to me, herself, every rung in order, eight times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and nine rematch seasons lost by a bootlace — and here we both are, past the end of the chart twelve times over.",
      "Shore leave on the Welcomemere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Kept after after."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch9LadderDone")&&
     L.rematch10Count&&L.rematch10Count()<7&&!flag("odessaRematch9ReadyTalk")){
    face();setFlag("odessaRematch9ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a tenth season, Gullwing, and I go last, obviously, on kept-welcome water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Somedaymere, and Welcomemere.",
      "Eat first. House rule travels to tenth seasons, too. Then canvas, captain — properly, eight more times."]);
    return;
  }
  _talkTo21(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective21=updateObjective;
updateObjective=function(){
  _updateObjective21();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests11||[]).forEach(function(q){
    var st=L.personal11Stage?L.personal11Stage(q.id):0;
    var begun=q.id==="odessa"?15:21;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="guestward"&&!flag("echoesWelcomeDone")){
    var prog=L.welcomeEchoProgress?L.welcomeEchoProgress():0;
    setObjective("The <b>Guestward Deep</b>: ring the <b>thirteen welcome-bells</b> in the order the shore remembers — six, twelve, three, thirteen, eight, two, ten, five, eleven, seven, one, nine, four ("+prog+" / 12 rung in order). A wrong note steps you back one bell — the welcome holds your place. The lever by the door lets them go quiet.");
  }else if(P.map==="guestward"&&flag("echoesWelcomeDone")&&!flag("welcomemereBoss"))
    setObjective("The <b>Unwelcomed</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the welcome.");
  else if(L.stillVerse13Ready&&L.stillVerse13Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>thirteenth verse</b> — answer in kept-welcome order: tide, gale, prism, above, and the rest left kept for whoever comes next. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — eleventh chapter: "+activeQ.crew+" is waiting on Welcomemere, at "+activeQ.resolve.label.replace("Personal XI: ","")+". Together, as always.");
  else if(flag("stillVerse12Met")&&!flag("welcomemereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>welcome current</b>: <b>Welcomemere</b>, the twenty-first shore, lies in the far north-east sea beyond Welcomemere, past the end of the chart — twelfth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("welcomemereVisited")&&!flag("welcomemereBoss")&&P.map==="world"&&
          dist(P.x,P.y,137,6)<22)
    setObjective("<b>Welcomemere</b>, the Shore of the Kept Welcome: inn and lanternwright's bothy north, provisions southwest, and the <b>Guestward Deep</b> below the south stones — thirteen welcome-bells, remembering their order.");
};
var _updatePrompt21=updatePrompt;
updatePrompt=function(){
  _updatePrompt21();
  var label=null;
  if(P.map==="guestward")label="The Guestward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,137,6)<16)
    label=dist(P.x,P.y,137,6.5)<8?"Welcomemere":"The Lantern Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,137,6)<16&&(!window.__shoreUp||__shoreUp("welcomemere")))
    label="The Welcome Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"welcomemere",name:"Welcomemere",x:137,y:6,rx:8.5,ry:4.6,color:"#ffb84a",
     known:function(){return flag("stillVerse12Met")||flag("welcomemereVisited")},
     visited:function(){return flag("welcomemereVisited")},
     gate:"Twelfth-verse water",
     desc:"The Shore of the Kept Welcome, twenty-first shore: lantern terraces, guestplum terraces, Sella's inn, Hester's lanternwright's bothy, and the Guestward Deep below. Charted only once the deep has answered twelve times; the welcome current opens at the north-east edge of the chart."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu21=renderMenu;
renderMenu=function(){
  _renderMenu21();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("welcomemereVisited"))extra.push("Made port at <b>Welcomemere</b>, the Shore of the Kept Welcome — twenty-first shore, charted by the twelfth verse.");
    if(flag("echoesWelcomeDone"))extra.push("Rang the <b>thirteen welcome-bells</b> of the Guestward Deep in the order the shore remembers — six to four, kept for whoever comes next.");
    if(flag("welcomemereBoss"))extra.push("Silenced <b>the Unwelcomed</b> below Welcomemere. The chord, heard in the keeping of the welcome.");
    if(hasOrb21("welcome"))extra.push("Claimed the <b>Welcome Orb</b>, a thirteenth keeping in a stone.");
    var l9=L.leave12Count?L.leave12Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter twelve</b>: "+l9+" / 6 afternoons. Six berths, twelve chapters, supper witnessed.");
    var p8=L.personal11Count?L.personal11Count():0;
    if(p8)extra.push("Crew personal quests, <b>eleventh chapters</b>: "+p8+" / 5 matters. Six berths, eleven chapters, supper witnessed.");
    var rc7=L.rematch10Count?L.rematch10Count():0;
    if(flag("rematch10LadderDone"))extra.push("Beat the <b>whole rival roster a tenth time</b> in the tenth rematch season — the Tenth Season Pennant flies.");
    else if(rc7)extra.push("Tenth rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch9LadderDone"))extra.push("The <b>tenth rematch season</b> is uncovered — every rival on the board wants a tenth season, in order.");
    if(flag("stillVerse13Met"))extra.push("Answered <b>Leviathan</b> a thirteenth time, in kept-welcome order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse12Met")&&!flag("welcomemereVisited"))
      undertakings.push("Sail the <b>welcome current</b> at the north-east edge of the chart to <b>Welcomemere</b>, the twenty-first shore — twelfth-verse water.");
    else if(!flag("stillVerse12Met")&&ngCycle21()>=11)
      undertakings.push("Maren's kept-welcome margin at the north-east edge of the chart is blank, for now. Some shores are charted only once the deep has <b>answered twelve times</b>.");
    if(flag("welcomemereVisited")&&!flag("welcomemereBoss"))
      undertakings.push("Ring the <b>thirteen welcome-bells</b> below Welcomemere in order and face the <b>Unwelcomed</b> — eat first. Sella's rule.");
    if(L.shoreLeave12){
      var open9=L.shoreLeave12.filter(function(sl){return !flag("leave12_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter twelve</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XII: ","")}).join(", ")+".");
      else if(open9.length&&flag("welcomemereVisited"))
        undertakings.push("Crew shore leave, <b>chapter twelve</b>, waits across the shores — Wren and the full crew on Welcomemere, Maren and Odessa on Somedaymere, Tova on Latermere, Briony on Aftermere. Chapter eleven first, each of them.");
    }
    if(L.personalQuests11){
      var open8=L.personalQuests11.filter(function(q){
        var st=L.personal11Stage?L.personal11Stage(q.id):0;
        return st<(q.id==="odessa"?16:22)});
      var begun8=L.personalQuests11.filter(function(q){
        var st=L.personal11Stage?L.personal11Stage(q.id):0;
        return st===(q.id==="odessa"?15:21)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>eleventh chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Welcomemere"}).join(", ")+".");
      else if(open8.length&&flag("welcomemereVisited"))
        undertakings.push("Crew personal quests, <b>eleventh chapters</b>, wait on Somedaymere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Welcomemere. Tenth chapters first, each of them.");
    }
    if(flag("rematch9LadderDone")&&!flag("rematch10LadderDone")&&L.rematch10Ladder){
      var nextRung=L.rematch10Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>tenth rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Somedaymere, and Welcomemere. Eat first. House rule.");
    }
    if(L.stillVerse13Ready&&L.stillVerse13Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>thirteenth verse</b> — answer in welcome order — tide, gale, prism, above — rest left kept for whoever comes next. Answer, don't threaten.");
    else if(ngCycle21()>=12&&flag("stillVerse12Met")&&!flag("stillVerse13Met"))
      undertakings.push("The <b>thirteenth verse</b> waits on a thirteenth listening: whole chord, twelfth verse answered again, Unwelcomed silenced — then the Still Water, in kept-welcome order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("welcomemereBoss"))bits.push("The Unwelcomed, silenced.");
    else if(flag("welcomemereVisited"))bits.push("Welcomemere, twenty-first shore, charted.");
    if(L.leave12Count&&L.leave12Count()>0)
      bits.push("Shore leave chapter twelve: "+L.leave12Count()+" / 6 afternoons.");
    if(L.personal11Count&&L.personal11Count()>0)
      bits.push("Personal eleventh chapters: "+L.personal11Count()+" / 5 matters.");
    if(flag("rematch10LadderDone"))bits.push("Champion of the tenth season, Pell to Odessa herself, eight times over.");
    else if(L.rematch10Count&&L.rematch10Count()>0)
      bits.push("Tenth rematch season: "+L.rematch10Count()+" / 7 rungs beaten.");
    if(flag("stillVerse13Met"))bits.push("Leviathan answered twelve times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD21=updateHUD;
updateHUD=function(){
  _updateHUD21();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="guestward"&&!flag("echoesWelcomeDone")&&L.welcomeEchoProgress){
    extra="Welcome-bells "+L.welcomeEchoProgress()+" / 13 in order";
  }else if(L.stillVerse13Ready&&L.stillVerse13Ready()&&P.mode==="sail")
    extra="The thirteenth verse waits";
  else if(flag("rematch9LadderDone")&&L.rematch10Count&&
          L.rematch10Count()<7&&P.mode==="sail")
    extra="Tenth season rung "+(L.rematch10Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: lantern terrace, echoes, boards -------- */
function drawBoard21(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#274a5e");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#ffb84a";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#7ad8b8";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#274a5e";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire21(x,y,t){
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
function drawEchoes21(t){
  var prog=L.welcomeEchoProgress?L.welcomeEchoProgress():0;
  var order=L.welcomeEchoOrder||[];
  var rung={};
  for(var k=0;k<prog;k++)rung[order[k]-1]=true;
  if(flag("echoesWelcomeDone"))for(var m=0;m<13;m++)rung[m]=true;
  var echoes=L.welcomeEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,10.4*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* welcome-bell amberglass on its stand, brighter once rung in order */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#7ad8b8":"#274a5e";ctx.beginPath();
    ctx.moveTo(x,baseY-46+bob);
    ctx.quadraticCurveTo(x+14,baseY-42+bob,x+15,baseY-22+bob);
    ctx.lineTo(x-15,baseY-22+bob);
    ctx.quadraticCurveTo(x-14,baseY-42+bob,x,baseY-46+bob);
    ctx.closePath();ctx.fill();
    ctx.fillStyle=lit?"#d8f2e8":"#ffb84a";ctx.beginPath();
    ctx.moveTo(x,baseY-42+bob);
    ctx.quadraticCurveTo(x+10,baseY-39+bob,x+11,baseY-25+bob);
    ctx.lineTo(x-11,baseY-25+bob);
    ctx.quadraticCurveTo(x-10,baseY-39+bob,x,baseY-42+bob);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle=lit?"#2a7a6e":"#c86a3a";ctx.lineWidth=1.8;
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
var _render21=render;
render=function(t){
  _render21(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness21();
  if(P.map==="world"){
    if((dist(P.x,P.y,137,6)<38||dist(ship.x,ship.y,137,6)<38)&&(!window.__shoreUp||__shoreUp("welcomemere"))){
      var tintA=1-dark*.45;
      for(var gy=2;gy<11;gy++)for(var gx=128;gx<146;gx++){
        var ex=(gx+.5-137)/8.5,ey=(gy+.5-6)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,184,74,"+(.3*tintA).toFixed(3)+")");
      }
      ell(130*TILE,4.8*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(130*TILE,4.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(142*TILE,9.2*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(142*TILE,9.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.welcomemere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(138,216,242,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fff3d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#7ad8b8");
      });
      ROCKS.forEach(function(rk){
        if(!rk.welcomemere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(184,90,138,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,136.5,9.4);
      drawTerraceFire21(139.5,8.5,t);
      drawPortal(144.5,6.5,t);
      [[141,7],[140,8],[141,8]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#274a5e");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#7ad8b8");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fff3d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(131+bi*4)*TILE,by0=(6.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#ffb84a","#7ad8b8","#ffd98a","#c86a3a"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard21(143.5,4.5,t,"REGATTA");
      drawBoard21(144.5,8.5,t,"SEASON");
      drawBoard21(142.5,9.5,t,"REMATCH X");
    }
    if(dist(P.x,P.y,124.5,9.5)<30)drawPortal(124.5,9.5,t);
    if(dist(P.x,P.y,59.5,59.5)<30){
      0;
      if(flag("rematch9LadderDone")&&L.rematch10Count&&L.rematch10Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch10Label="TENTH SEASON · RUNG "+(L.rematch10Count()+1)+" / 7";
        ctx.strokeText(rematch10Label,64*TILE,56.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch10Label,64*TILE,56.2*TILE);
      }
    }
    if(dist(P.x,P.y,109.5,9.5)<30)drawBoard21(109.5,9.5,t,"REMATCH X");
    /* shore leave chapter twelve: a warm light where an afternoon waits */
    if(L.shoreLeave12){
      L.shoreLeave12.forEach(function(sl){
        if(flag("leave12_"+sl.id))return;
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
    /* personal eleventh chapters: a warm light where a choice waits */
    if(L.personalQuests11){
      L.personalQuests11.forEach(function(q){
        var st=L.personal11Stage?L.personal11Stage(q.id):0;
        var begun=q.id==="odessa"?15:21,done=q.id==="odessa"?16:22,need=q.id==="odessa"?14:20;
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
    /* the thirteenth verse: four rings and the rest left open over still water */
    var verse12=L.stillVerse13State?L.stillVerse13State():null;
    if(L.stillWater&&(verse12||(L.stillVerse13Ready&&L.stillVerse13Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<13;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(255,184,74,"+(0.55-ring*.04)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, kept for whoever comes next */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse12){
        var noteColors=["#ffb84a","#ffd98a","#3aa8d8","#b8e8e2"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/13);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="guestward"){
    drawEchoes21(t);
    var nova=L.nova21State?L.nova21State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(255,184,74,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(255,184,74,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="guestward"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally21=L.ally21State?L.ally21State():null;
  if(ally21&&P.mode==="foot"){
    drawPerson(ally21.x,ally21.y,ally21.look,ally21.dir,ally21.walkPh,ally21.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally21.x*TILE,(ally21.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally21.x*TILE,(ally21.y-2.1)*TILE);
  }
};
var _drawTideclamp21=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp21(e,t);
  if(e.kind!=="welcomeclamp"&&e.kind!=="welcomebrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#ffb84a";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fff3d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith21=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unwelcomed"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith21(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#ffb84a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fff3d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#ffb84a";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#ffb84a");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith21(e,t);
  if(e.kind!=="welcomewraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#ffb84a";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-21";
})();
