/* Wick Expansion XXIX, continued — Stepmere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   step shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb29(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness29(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle29(){return L.ngCycle?L.ngCycle():0}

/* ---------- Stepmere & old-shore dialogue ---------- */
var _talkTo29=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Odette Lark"){
    face();
    showDialogue("Odette Lark — The Twentieth Verse",flag("stepmereBoss")?
      ["The step-stones stand lit together and the steplight terrace sleeps properly for the first time since the keeping of the step. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the twenty-first keeping.",
       "Agnes writes that the keeping of the porch approves. Miriam writes that the keeping of the unlatched door approves. Bess writes that the keeping of the kettle-warmth approves. Mira Solace writes that the keeping-after-next approves. Odile writes that the keeping-next approves. Alba writes that the keeping approves. Berta writes that the hearth approves. Mabel writes that the bloom approves. Hazel writes that the remainder approves. Briar writes that the correction approves. Ivo writes that the margin approves. Hollis writes that dusk approves. Selene writes that dawn approves. Iona writes that the listening approves. I wrote back that the keeping of the step approves of all sixteen, left on the step, which is the whole arrangement, really."]:
      ["Odette Lark. I keep the inn, the dock ledger, and the twentieth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Agnes Thatch counts cups, and leave the step swept hopeful.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Untrod rehearses down there, untrod. I tell them it's the step-stones settling on their treads. Mostly I believe that."],
      function(){openShop("twentiethVerseInn")});
    return;
  }
  if(name==="Barnaby Thresh"){
    face();
    showDialogue("Barnaby Thresh — The Stepwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; Tamsin keeps what Alder leaves later, Hester keeps the welcome, Joss keeps the return, Marlow keeps the window-light, Caspar keeps it lit, Amos keeps it warm, Felix keeps it set, Elias keeps it unlatched, Ambrose keeps the porch light on — and I keep the step swept. Tell Maren the mossgreen terrace misses her handwriting — the deep's is kinder, and she'll want to argue about it.",
       "Step-cloth, captain, and a Stepmere charm. Step swept, never hurried, and stronger for it."]:
      ["Barnaby Thresh. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch — and I keep what Ambrose leaves on the step. Somebody has to mind what waits out of the rain.",
       "The Twenty-first Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the step-stones keep."],
      function(){openShop("stepwrightsBothy")});
    return;
  }
  if(name==="Alma Reyes"){
    face();
    showDialogue("Alma Reyes — Provisions & Fisher",[
      "Alma Reyes. Provisions, potions, mosspears from the steplight terrace, and bootstone crates for the trade — Ysolt in Gulvane pays ◆596 a crate and pretends she isn't excited. I leave that in the ledger by the step door. She is excited.",
      "Stepfin run mossgreen off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("alma")});
    return;
  }
  if(name==="Nix Thresh"){
    face();
    showDialogue("Nix Thresh — Step-runner",flag("echoesStepDone")?
      ["You lit them together! Three steps down and five steps up at a time, nearest steps untouched — Odette wrote it in the ledger margin in mossgreen ink, which is basically a proclamation. The Untrod stood up, though. I saw the step-light change. Don't tell Odette I saw that either."]:
      ["I'm Nix. I run step errands for Odette when the treads are right, which is always, because the doors here have a schedule and no keeper. Barnaby is my father. He says the step-stones are a lock the step shore picks.",
       "A knock here is answered three steps down and five steps up down, captain, and the nearest steps keep their counsel — that's the rule of the house. Light all twenty-one together and the reliquary opens. When it does, something below stands up. Don't tell Odette I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("stepmereVisited")&&!flag("tomasStepmere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasStepmere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the step — same G, step verse. Machinery notices a twenty-ninth shore, and this one's the twenty-first keeping, in the east water off the mainland's green shoulder, between Errata and Bloomfall.",
      "Bootstone crates in the hold, step-stones that remember an order, an Untrod below the steplight terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the step."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb29("step")&&!flag("ysoltStepmere")){
    face();setFlag("ysoltStepmere");
    showDialogue("Ysolt the Pale — The Twenty-first Tide",[
      "You brought it home. The Step Orb — a twenty-first keeping in a stone, humming in G and below G and left on the step all at once. I am not jealous. I am merely... taking notes at speed, in mossgreen ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in step order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Agnes Thatch"&&flag("stepmereVisited")&&!flag("agnesStepmere")){
    face();setFlag("agnesStepmere");
    showDialogue("Agnes Thatch — The Nineteenth Verse",[
      "Twenty-nine shores, captain, and a door between slateblue and mossgreen on my east stones. Odette writes that the keeping of the step approves of the keeping of the porch. I wrote back that the keeping of the porch approves of the keeping of the step, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the nineteenth verse. The good prices, for a crew the deep leaves with the porch light on."],
      function(){openShop("nineteenthVerseInn")});
    return;
  }
  if(name==="Ambrose Thatch"&&flag("stepmereVisited")&&!flag("ambroseStepmere")){
    face();setFlag("ambroseStepmere");
    showDialogue("Ambrose Thatch — The Porchwright's Bothy",[
      "Barnaby keeps what I leave on the porch now, captain, in mossgreen ink, with opinions. I mind the keeping of the porch, he minds the keeping of the step, Elias minds the keeping of the unlatched door, Amos minds the kettle-warmth, Felix minds the set table, Caspar minds the window-light, Marlow minds the threshold, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes eighteen of us and the deep.",
      "Porch-cloth, captain, and a Porchmere charm. Porch light on, never hurried. Barnaby's step-cloth hangs ready, and I shall deny saying so in writing."],
      function(){openShop("porchwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch18LadderDone")&&!flag("odessaRematch18Talk")){
    face();setFlag("odessaRematch18Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the eighteenth season, Gullwing — Pell to me, herself, every rung in order, eighteen times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and twelve rematch seasons lost by a bootlace — and here we both are, past the end of the chart nineteen times over.",
      "Shore leave on the Stepmere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Step swept."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch17LadderDone")&&
     L.rematch18Count&&L.rematch18Count()<7&&!flag("odessaRematch18ReadyTalk")){
    face();setFlag("odessaRematch18ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants an eighteenth season, Gullwing, and I go last, obviously, on step water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Porchmere, and Stepmere.",
      "Eat first. House rule travels to eighteenth seasons, too. Then canvas, captain — properly, eighteen more times."]);
    return;
  }
  _talkTo29(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective29=updateObjective;
updateObjective=function(){
  _updateObjective29();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests19||[]).forEach(function(q){
    var st=L.personal19Stage?L.personal19Stage(q.id):0;
    var begun=q.id==="odessa"?32:38;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="stepdeep"&&!flag("echoesStepDone")){
    var prog=L.stepEchoProgress?L.stepEchoProgress():0;
    setObjective("The <b>Stepward Deep</b>: light the <b>twenty-one step-stones</b> together — a knock here is answered three steps down and five steps up down, and the nearest steps keep their counsel ("+prog+" / 21 lit). Nobody is lit alone here. The lever by the door re-deals the pattern.");
  }else if(P.map==="stepdeep"&&flag("echoesStepDone")&&!flag("stepmereBoss"))
    setObjective("The <b>Untrod</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the step.");
  else if(L.stillVerse21Ready&&L.stillVerse21Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>twenty-first verse</b> — answer in step order: tide, above, prism, gale, and the rest left on the step. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — nineteenth chapter: "+activeQ.crew+" is waiting on Stepmere, at "+activeQ.resolve.label.replace("Personal XIX: ","")+". Together, as always.");
  else if(flag("stillVerse20Met")&&!flag("stepmereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>step current</b>: <b>Stepmere</b>, the twenty-ninth shore, lies in the east water off the mainland's green shoulder, between Errata and Bloomfall, above Tablemere's set table — twentieth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("stepmereVisited")&&!flag("stepmereBoss")&&P.map==="world"&&
          dist(P.x,P.y,116,38)<22)
    setObjective("<b>Stepmere</b>, the Shore of What Was Left on the Step: inn and stepwright's bothy north, provisions southwest, and the <b>Stepward Deep</b> below the south stones — twenty-one step-stones, a knock answered three steps down and five steps up down.");
};
var _updatePrompt29=updatePrompt;
updatePrompt=function(){
  _updatePrompt29();
  var label=null;
  if(P.map==="stepdeep")label="The Stepward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,116,38)<16)
    label=dist(P.x,P.y,116,38.5)<8?"Stepmere":"The Steplight Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,116,38)<16&&(!window.__shoreUp||__shoreUp("stepmere")))
    label="The Step Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"stepmere",name:"Stepmere",x:116,y:38,rx:8.5,ry:4.6,color:"#4a6e34",
     known:function(){return flag("stillVerse20Met")||flag("stepmereVisited")},
     visited:function(){return flag("stepmereVisited")},
     gate:"Twentieth-verse water",
     desc:"The Shore of What Was Left on the Step, twenty-ninth shore: steplight terraces, bootstone rows, Odette's inn, Barnaby's stepwright's bothy, and the Stepward Deep below. Charted only once the deep has answered twenty times; the step current opens between Errata and Bloomfall."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu29=renderMenu;
renderMenu=function(){
  _renderMenu29();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("stepmereVisited"))extra.push("Made port at <b>Stepmere</b>, the Shore of What Was Left on the Step — twenty-ninth shore, charted by the twentieth verse.");
    if(flag("echoesStepDone"))extra.push("Lit the <b>twenty-one step-stones</b> of the Stepward Deep together, three steps down and five steps up at a time — the nearest steps untouched, left on the step.");
    if(flag("stepmereBoss"))extra.push("Silenced <b>the Untrod</b> below Stepmere. The chord, heard in the keeping of the step.");
    if(hasOrb29("step"))extra.push("Claimed the <b>Step Orb</b>, a twenty-first keeping in a stone.");
    var l9=L.leave20Count?L.leave20Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter twenty</b>: "+l9+" / 6 afternoons. Six berths, twenty chapters, supper witnessed.");
    var p8=L.personal19Count?L.personal19Count():0;
    if(p8)extra.push("Crew personal quests, <b>nineteenth chapters</b>: "+p8+" / 5 matters. Six berths, nineteen chapters, supper witnessed.");
    var rc7=L.rematch18Count?L.rematch18Count():0;
    if(flag("rematch18LadderDone"))extra.push("Beat the <b>whole rival roster an eighteenth time</b> in the eighteenth rematch season — the Eighteenth Season Pennant flies.");
    else if(rc7)extra.push("Eighteenth rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch17LadderDone"))extra.push("The <b>eighteenth rematch season</b> is uncovered — every rival on the board wants an eighteenth season, in order.");
    if(flag("stillVerse21Met"))extra.push("Answered <b>Leviathan</b> a twenty-first time, in step order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse20Met")&&!flag("stepmereVisited"))
      undertakings.push("Sail the <b>step current</b> in the east water off the mainland's green shoulder, between Errata and Bloomfall to <b>Stepmere</b>, the twenty-ninth shore — twentieth-verse water.");
    else if(!flag("stillVerse20Met")&&ngCycle29()>=19)
      undertakings.push("Maren's step margin in the east water off the mainland's green shoulder, between Errata and Bloomfall is blank, for now. Some shores are charted only once the deep has <b>answered twenty times</b>.");
    if(flag("stepmereVisited")&&!flag("stepmereBoss"))
      undertakings.push("Light the <b>twenty-one step-stones</b> below Stepmere together and face the <b>Untrod</b> — eat first. Odette's rule.");
    if(L.shoreLeave20){
      var open9=L.shoreLeave20.filter(function(sl){return !flag("leave20_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter twenty</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XX: ","")}).join(", ")+".");
      else if(open9.length&&flag("stepmereVisited"))
        undertakings.push("Crew shore leave, <b>chapter twenty</b>, waits across the shores — Wren and the full crew on Stepmere, Maren, Briony and Odessa on Porchmere, Tova on Latchmere. Chapter nineteen first, each of them.");
    }
    if(L.personalQuests19){
      var open8=L.personalQuests19.filter(function(q){
        var st=L.personal19Stage?L.personal19Stage(q.id):0;
        return st<(q.id==="odessa"?31:37)});
      var begun8=L.personalQuests19.filter(function(q){
        var st=L.personal19Stage?L.personal19Stage(q.id):0;
        return st===(q.id==="odessa"?32:38)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>nineteenth chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Stepmere"}).join(", ")+".");
      else if(open8.length&&flag("stepmereVisited"))
        undertakings.push("Crew personal quests, <b>nineteenth chapters</b>, wait on Porchmere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Stepmere. Eighteenth chapters first, each of them.");
    }
    if(flag("rematch17LadderDone")&&!flag("rematch18LadderDone")&&L.rematch18Ladder){
      var nextRung=L.rematch18Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>eighteenth rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Porchmere, and Stepmere. Eat first. House rule.");
    }
    if(L.stillVerse21Ready&&L.stillVerse21Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>twenty-first verse</b> — answer in step order — tide, above, prism, gale — rest left on the step. Answer, don't threaten.");
    else if(ngCycle29()>=20&&flag("stillVerse20Met")&&!flag("stillVerse21Met"))
      undertakings.push("The <b>twenty-first verse</b> waits on a twenty-first listening: whole chord, twentieth verse answered again, Untrod silenced — then the Still Water, in step order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("stepmereBoss"))bits.push("The Untrod, silenced.");
    else if(flag("stepmereVisited"))bits.push("Stepmere, twenty-ninth shore, charted.");
    if(L.leave20Count&&L.leave20Count()>0)
      bits.push("Shore leave chapter twenty: "+L.leave20Count()+" / 6 afternoons.");
    if(L.personal19Count&&L.personal19Count()>0)
      bits.push("Personal nineteenth chapters: "+L.personal19Count()+" / 5 matters.");
    if(flag("rematch18LadderDone"))bits.push("Champion of the eighteenth season, Pell to Odessa herself, eighteen times over.");
    else if(L.rematch18Count&&L.rematch18Count()>0)
      bits.push("Eighteenth rematch season: "+L.rematch18Count()+" / 7 rungs beaten.");
    if(flag("stillVerse21Met"))bits.push("Leviathan answered twenty times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD29=updateHUD;
updateHUD=function(){
  _updateHUD29();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="stepdeep"&&!flag("echoesStepDone")&&L.stepEchoProgress){
    extra="Step-lamps "+L.stepEchoProgress()+" / 21 lit";
  }else if(L.stillVerse21Ready&&L.stillVerse21Ready()&&P.mode==="sail")
    extra="The twenty-first verse waits";
  else if(flag("rematch17LadderDone")&&L.rematch18Count&&
          L.rematch18Count()<7&&P.mode==="sail")
    extra="Eighteenth season rung "+(L.rematch18Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: steplight terrace, echoes, boards -------- */
function drawBoard29(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#5e3428");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#4a6e34";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#e8d8a8";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e3428";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire29(x,y,t){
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
function drawEchoes29(t){
  var mask=L.stepEchoMask?L.stepEchoMask():0;
  var rung={};
  for(var k=0;k<21;k++)rung[k]=!!(mask&(1<<k));
  if(flag("echoesStepDone"))for(var m=0;m<21;m++)rung[m]=true;
  var echoes=L.stepEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,10.4*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* step-stone on its stand, brighter once lit, eave-light curling */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#4a6e34":"#4a3a34";ctx.beginPath();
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
var _render29=render;
render=function(t){
  _render29(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness29();
  if(P.map==="world"){
    if((dist(P.x,P.y,116,38)<38||dist(ship.x,ship.y,116,38)<38)&&(!window.__shoreUp||__shoreUp("stepmere"))){
      var tintA=1-dark*.45;
      for(var gy=34;gy<43;gy++)for(var gx=107;gx<124;gx++){
        var ex=(gx+.5-116)/8.5,ey=(gy+.5-38)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,184,74,"+(.3*tintA).toFixed(3)+")");
      }
      ell(122*TILE,40.5*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(122*TILE,40.5*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      ell(108*TILE,42.5*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(108*TILE,42.5*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.stepmere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(255,184,120,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fff3d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#6a9a4a");
      });
      ROCKS.forEach(function(rk){
        if(!rk.stepmere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(90,110,140,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,115.5,41.4);
      drawTerraceFire29(118.5,40.5,t);
      drawPortal(120.5,38.5,t);
      [[120,39],[119,40],[120,40]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#5e3428");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#b8d88a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fff3d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(109+bi*4)*TILE,by0=(38.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#4a6e34","#b8d88a","#ffd98a","#8a5a3a"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard29(113.5,35.5,t,"REGATTA");
      drawBoard29(120.5,40.5,t,"SEASON");
      drawBoard29(119.5,41.5,t,"REMATCH XVIII");
    }
    if(dist(P.x,P.y,84.5,102.5)<30)drawPortal(84.5,102.5,t);
    if(dist(P.x,P.y,59.5,62.5)<30){
      0;
      if(flag("rematch17LadderDone")&&L.rematch18Count&&L.rematch18Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch18Label="EIGHTEENTH SEASON · RUNG "+(L.rematch18Count()+1)+" / 7";
        ctx.strokeText(rematch18Label,64*TILE,59.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch18Label,64*TILE,59.2*TILE);
      }
    }
    if(dist(P.x,P.y,69.5,101.5)<30)drawBoard29(69.5,101.5,t,"REMATCH XVIII");
    /* shore leave chapter twenty: a warm light where an afternoon waits */
    if(L.shoreLeave20){
      L.shoreLeave20.forEach(function(sl){
        if(flag("leave20_"+sl.id))return;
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
    /* personal nineteenth chapters: a warm light where a choice waits */
    if(L.personalQuests19){
      L.personalQuests19.forEach(function(q){
        var st=L.personal19Stage?L.personal19Stage(q.id):0;
        var begun=q.id==="odessa"?32:38,done=q.id==="odessa"?33:39,need=q.id==="odessa"?31:37;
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
    /* the twenty-first verse: four rings and the rest left on the step over still water */
    var verse21=L.stillVerse21State?L.stillVerse21State():null;
    if(L.stillWater&&(verse21||(L.stillVerse21Ready&&L.stillVerse21Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<16;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(255,184,74,"+(0.55-ring*.035)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, left on the step */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse21){
        var noteColors=["#3aa8d8","#7ad8a8","#ffd98a","#b8d88a"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/16);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="stepdeep"){
    drawEchoes29(t);
    var nova=L.nova28State?L.nova28State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(255,184,74,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(255,184,74,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="stepdeep"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally29=L.ally28State?L.ally28State():null;
  if(ally29&&P.mode==="foot"){
    drawPerson(ally29.x,ally29.y,ally29.look,ally29.dir,ally29.walkPh,ally29.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally29.x*TILE,(ally29.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally29.x*TILE,(ally29.y-2.1)*TILE);
  }
};
var _drawTideclamp29=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp29(e,t);
  if(e.kind!=="stepclamp"&&e.kind!=="stepbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#6a9a4a";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fff3d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith29=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="untrod"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith29(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#6a9a4a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fff3d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#6a9a4a";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#6a9a4a");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith29(e,t);
  if(e.kind!=="stepwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#6a9a4a";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-29";
})();
