/* Wick Expansion XXX, continued — Matmere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   mat shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb30(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness30(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle30(){return L.ngCycle?L.ngCycle():0}

/* ---------- Matmere & old-shore dialogue ---------- */
var _talkTo30=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Clover Ash"){
    face();
    showDialogue("Clover Ash — The Twenty-first Verse",flag("matmereBoss")?
      ["The mat-knots stand lit together and the wovenlight terrace sleeps properly for the first time since the keeping of the mat. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the twenty-second keeping.",
       "Odette writes that the keeping of the step approves. Agnes writes that the keeping of the porch approves. Miriam writes that the keeping of the unlatched door approves. Bess writes that the keeping of the kettle-warmth approves. Mira Solace writes that the keeping-after-next approves. Odile writes that the keeping-next approves. Alba writes that the keeping approves. Berta writes that the hearth approves. Mabel writes that the bloom approves. Hazel writes that the remainder approves. Briar writes that the correction approves. Ivo writes that the margin approves. Hollis writes that dusk approves. Selene writes that dawn approves. Iona writes that the listening approves. I wrote back that the keeping of the mat approves of all seventeen, left on the mat, which is the whole arrangement, really."]:
      ["Clover Ash. I keep the inn, the dock ledger, and the twenty-first verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Odette Lark counts cups, and leave the mat left out hopeful.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unwiped rehearses down there, unwiped. I tell them it's the mat-knots settling on their treads. Mostly I believe that."],
      function(){openShop("twentyfirstVerseInn")});
    return;
  }
  if(name==="Ezra Weft"){
    face();
    showDialogue("Ezra Weft — The Matwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; Tamsin keeps what Alder leaves later, Hester keeps the welcome, Joss keeps the return, Marlow keeps the window-light, Caspar keeps it lit, Amos keeps it warm, Felix keeps it set, Elias keeps it unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step — and I keep what Barnaby leaves on the mat. Tell Maren the russet terrace misses her handwriting — the deep's is kinder, and she'll want to argue about it.",
       "Mat-cloth, captain, and a Matmere charm. Mat left out, never hurried, and stronger for it."]:
      ["Ezra Weft. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step — and I keep what Barnaby leaves on the mat. Somebody has to mind what waits out of the rain.",
       "The Twenty-second Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the mat-knots keep."],
      function(){openShop("matwrightsBothy")});
    return;
  }
  if(name==="Ruth Fenner"){
    face();
    showDialogue("Ruth Fenner — Provisions & Fisher",[
      "Ruth Fenner. Provisions, potions, rushplums from the wovenlight terrace, and woven mat crates for the trade — Ysolt in Gulvane pays ◆628 a crate and pretends she isn't excited. I leave that in the ledger by the mat door. She is excited.",
      "Matfin run russet off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("ruth")});
    return;
  }
  if(name==="Pip Weft"){
    face();
    showDialogue("Pip Weft — Mat-runner",flag("echoesMatDone")?
      ["You lit them together! Four knots back and six knots on at a time, nearest knots untouched — Clover wrote it in the ledger margin in russet ink, which is basically a proclamation. The Unwiped stood up, though. I saw the mat-light change. Don't tell Clover I saw that either."]:
      ["I'm Pip. I run mat errands for Clover when the treads are right, which is always, because the doors here have a schedule and no keeper. Ezra is my father. He says the mat-knots are a lock the mat shore picks.",
       "A knock here is answered four knots back and six knots on down, captain, and the nearest knots keep their counsel — that's the rule of the house. Light all twenty-two together and the reliquary opens. When it does, something below stands up. Don't tell Clover I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("matmereVisited")&&!flag("tomasMatmere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasMatmere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the mat — same G, mat verse. Machinery notices a thirtieth shore, and this one's the twenty-second keeping, in the south water between Nextmere and Porchmere, below Vharune's bell water.",
      "Woven mat crates in the hold, mat-knots that remember an order, an Unwiped below the wovenlight terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the mat."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb30("mat")&&!flag("ysoltMatmere")){
    face();setFlag("ysoltMatmere");
    showDialogue("Ysolt the Pale — The Twenty-second Tide",[
      "You brought it home. The Mat Orb — a twenty-second keeping in a stone, humming in G and below G and left on the mat all at once. I am not jealous. I am merely... taking notes at speed, in russet ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in mat order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Odette Lark"&&flag("matmereVisited")&&!flag("odetteMatmere")){
    face();setFlag("odetteMatmere");
    showDialogue("Odette Lark — The Twentieth Verse",[
      "Thirty shores, captain, and a door between mossgreen and russet on my east stones. Clover writes that the keeping of the mat approves of the keeping of the step. I wrote back that the keeping of the step approves of the keeping of the mat, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the twentieth verse. The good prices, for a crew the deep leaves with the step swept."],
      function(){openShop("twentiethVerseInn")});
    return;
  }
  if(name==="Barnaby Thresh"&&flag("matmereVisited")&&!flag("barnabyMatmere")){
    face();setFlag("barnabyMatmere");
    showDialogue("Barnaby Thresh — The Stepwright's Bothy",[
      "Ezra keeps what I leave on the mat now, captain, in russet ink, with opinions. I mind the keeping of the step, he minds the keeping of the mat, Ambrose minds the keeping of the porch, Elias minds the keeping of the unlatched door, Amos minds the kettle-warmth, Felix minds the set table, Caspar minds the window-light, Marlow minds the threshold, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes nineteen of us and the deep.",
      "Step-cloth, captain, and a Stepmere charm. Step swept, never hurried. Ezra's mat-cloth hangs ready, and I shall deny saying so in writing."],
      function(){openShop("stepwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch19LadderDone")&&!flag("odessaRematch19Talk")){
    face();setFlag("odessaRematch19Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the nineteenth season, Gullwing — Pell to me, herself, every rung in order, nineteen times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and twelve rematch seasons lost by a bootlace — and here we both are, past the end of the chart twenty times over.",
      "Shore leave on the Matmere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Mat left out."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch18LadderDone")&&
     L.rematch19Count&&L.rematch19Count()<7&&!flag("odessaRematch19ReadyTalk")){
    face();setFlag("odessaRematch19ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a nineteenth season, Gullwing, and I go last, obviously, on mat water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Stepmere, and Matmere.",
      "Eat first. House rule travels to nineteenth seasons, too. Then canvas, captain — properly, nineteen more times."]);
    return;
  }
  _talkTo30(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective30=updateObjective;
updateObjective=function(){
  _updateObjective30();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests20||[]).forEach(function(q){
    var st=L.personal20Stage?L.personal20Stage(q.id):0;
    var begun=q.id==="odessa"?33:39;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="matdeep"&&!flag("echoesMatDone")){
    var prog=L.matEchoProgress?L.matEchoProgress():0;
    setObjective("The <b>Matward Deep</b>: light the <b>twenty-two mat-knots</b> together — a knock here is answered four knots back and six knots on down, and the nearest knots keep their counsel ("+prog+" / 22 lit). Nobody is lit alone here. The lever by the door re-deals the pattern.");
  }else if(P.map==="matdeep"&&flag("echoesMatDone")&&!flag("matmereBoss"))
    setObjective("The <b>Unwiped</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the mat.");
  else if(L.stillVerse22Ready&&L.stillVerse22Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>twenty-second verse</b> — answer in mat order: prism, gale, tide, above, and the rest left on the mat. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — twentieth chapter: "+activeQ.crew+" is waiting on Matmere, at "+activeQ.resolve.label.replace("Personal XX: ","")+". Together, as always.");
  else if(flag("stillVerse21Met")&&!flag("matmereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>mat current</b>: <b>Matmere</b>, the thirtieth shore, lies in the south water between Nextmere and Porchmere, above Saltmere's pans — twenty-first-verse water. Press <b>C</b> for the great chart.");
  else if(flag("matmereVisited")&&!flag("matmereBoss")&&P.map==="world"&&
          dist(P.x,P.y,72,94)<22)
    setObjective("<b>Matmere</b>, the Shore of the Mat Left Out: inn and matwright's bothy north, provisions southwest, and the <b>Matward Deep</b> below the south stones — twenty-two mat-knots, a knock answered four knots back and six knots on down.");
};
var _updatePrompt30=updatePrompt;
updatePrompt=function(){
  _updatePrompt30();
  var label=null;
  if(P.map==="matdeep")label="The Matward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,72,94)<16)
    label=dist(P.x,P.y,72,94.5)<8?"Matmere":"The Wovenlight Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,72,94)<16&&(!window.__shoreUp||__shoreUp("matmere")))
    label="The Mat Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"matmere",name:"Matmere",x:72,y:94,rx:8.5,ry:4.6,color:"#7a4520",
     known:function(){return flag("stillVerse21Met")||flag("matmereVisited")},
     visited:function(){return flag("matmereVisited")},
     gate:"Twenty-first-verse water",
     desc:"The Shore of the Mat Left Out, thirtieth shore: wovenlight terraces, woven-mat rows, Clover's inn, Ezra's matwright's bothy, and the Matward Deep below. Charted only once the deep has answered twenty-one times; the mat current opens between Nextmere and Porchmere."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu30=renderMenu;
renderMenu=function(){
  _renderMenu30();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("matmereVisited"))extra.push("Made port at <b>Matmere</b>, the Shore of the Mat Left Out — thirtieth shore, charted by the twenty-first verse.");
    if(flag("echoesMatDone"))extra.push("Lit the <b>twenty-two mat-knots</b> of the Matward Deep together, four knots back and six knots on at a time — the nearest knots untouched, left on the mat.");
    if(flag("matmereBoss"))extra.push("Silenced <b>the Unwiped</b> below Matmere. The chord, heard in the keeping of the mat.");
    if(hasOrb30("mat"))extra.push("Claimed the <b>Mat Orb</b>, a twenty-second keeping in a stone.");
    var l9=L.leave21Count?L.leave21Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter twenty-one</b>: "+l9+" / 6 afternoons. Six berths, twenty-one chapters, supper witnessed.");
    var p8=L.personal20Count?L.personal20Count():0;
    if(p8)extra.push("Crew personal quests, <b>twentieth chapters</b>: "+p8+" / 5 matters. Six berths, twenty chapters, supper witnessed.");
    var rc7=L.rematch19Count?L.rematch19Count():0;
    if(flag("rematch19LadderDone"))extra.push("Beat the <b>whole rival roster a nineteenth time</b> in the nineteenth rematch season — the Nineteenth Season Pennant flies.");
    else if(rc7)extra.push("Nineteenth rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch18LadderDone"))extra.push("The <b>nineteenth rematch season</b> is uncovered — every rival on the board wants a nineteenth season, in order.");
    if(flag("stillVerse22Met"))extra.push("Answered <b>Leviathan</b> a twenty-second time, in mat order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse21Met")&&!flag("matmereVisited"))
      undertakings.push("Sail the <b>mat current</b> in the south water between Nextmere and Porchmere, below Vharune's bell water to <b>Matmere</b>, the thirtieth shore — twenty-first-verse water.");
    else if(!flag("stillVerse21Met")&&ngCycle30()>=20)
      undertakings.push("Maren's mat margin in the south water between Nextmere and Porchmere, below Vharune's bell water is blank, for now. Some shores are charted only once the deep has <b>answered twenty-one times</b>.");
    if(flag("matmereVisited")&&!flag("matmereBoss"))
      undertakings.push("Light the <b>twenty-two mat-knots</b> below Matmere together and face the <b>Unwiped</b> — eat first. Clover's rule.");
    if(L.shoreLeave21){
      var open9=L.shoreLeave21.filter(function(sl){return !flag("leave21_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter twenty-one</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XXI: ","")}).join(", ")+".");
      else if(open9.length&&flag("matmereVisited"))
        undertakings.push("Crew shore leave, <b>chapter twenty-one</b>, waits across the shores — Wren and the full crew on Matmere, Maren, Briony and Odessa on Stepmere, Tova on Latchmere. Chapter twenty first, each of them.");
    }
    if(L.personalQuests20){
      var open8=L.personalQuests20.filter(function(q){
        var st=L.personal20Stage?L.personal20Stage(q.id):0;
        return st<(q.id==="odessa"?32:38)});
      var begun8=L.personalQuests20.filter(function(q){
        var st=L.personal20Stage?L.personal20Stage(q.id):0;
        return st===(q.id==="odessa"?33:39)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>twentieth chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Matmere"}).join(", ")+".");
      else if(open8.length&&flag("matmereVisited"))
        undertakings.push("Crew personal quests, <b>twentieth chapters</b>, wait on Stepmere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Matmere. Nineteenth chapters first, each of them.");
    }
    if(flag("rematch18LadderDone")&&!flag("rematch19LadderDone")&&L.rematch19Ladder){
      var nextRung=L.rematch19Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>nineteenth rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Stepmere, and Matmere. Eat first. House rule.");
    }
    if(L.stillVerse22Ready&&L.stillVerse22Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>twenty-second verse</b> — answer in mat order — prism, gale, tide, above — rest left on the mat. Answer, don't threaten.");
    else if(ngCycle30()>=21&&flag("stillVerse21Met")&&!flag("stillVerse22Met"))
      undertakings.push("The <b>twenty-second verse</b> waits on a twenty-second listening: whole chord, twenty-first verse answered again, Unwiped silenced — then the Still Water, in mat order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("matmereBoss"))bits.push("The Unwiped, silenced.");
    else if(flag("matmereVisited"))bits.push("Matmere, thirtieth shore, charted.");
    if(L.leave21Count&&L.leave21Count()>0)
      bits.push("Shore leave chapter twenty-one: "+L.leave21Count()+" / 6 afternoons.");
    if(L.personal20Count&&L.personal20Count()>0)
      bits.push("Personal twentieth chapters: "+L.personal20Count()+" / 5 matters.");
    if(flag("rematch19LadderDone"))bits.push("Champion of the nineteenth season, Pell to Odessa herself, eighteen times over.");
    else if(L.rematch19Count&&L.rematch19Count()>0)
      bits.push("Nineteenth rematch season: "+L.rematch19Count()+" / 7 rungs beaten.");
    if(flag("stillVerse22Met"))bits.push("Leviathan answered twenty-one times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD30=updateHUD;
updateHUD=function(){
  _updateHUD30();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="matdeep"&&!flag("echoesMatDone")&&L.matEchoProgress){
    extra="Mat-lamps "+L.matEchoProgress()+" / 22 lit";
  }else if(L.stillVerse22Ready&&L.stillVerse22Ready()&&P.mode==="sail")
    extra="The twenty-second verse waits";
  else if(flag("rematch18LadderDone")&&L.rematch19Count&&
          L.rematch19Count()<7&&P.mode==="sail")
    extra="Nineteenth season rung "+(L.rematch19Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: wovenlight terrace, echoes, boards -------- */
function drawBoard30(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#5e3428");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#7a4520";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#e8d8a8";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e3428";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire30(x,y,t){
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
function drawEchoes30(t){
  var mask=L.matEchoMask?L.matEchoMask():0;
  var rung={};
  for(var k=0;k<22;k++)rung[k]=!!(mask&(1<<k));
  if(flag("echoesMatDone"))for(var m=0;m<22;m++)rung[m]=true;
  var echoes=L.matEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,11*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* mat-knot on its stand, brighter once lit, eave-light curling */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#7a4520":"#4a3a34";ctx.beginPath();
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
var _render30=render;
render=function(t){
  _render30(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness30();
  if(P.map==="world"){
    if((dist(P.x,P.y,72,94)<38||dist(ship.x,ship.y,72,94)<38)&&(!window.__shoreUp||__shoreUp("matmere"))){
      var tintA=1-dark*.45;
      for(var gy=90;gy<99;gy++)for(var gx=63;gx<80;gx++){
        var ex=(gx+.5-72)/8.5,ey=(gy+.5-94)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,184,74,"+(.3*tintA).toFixed(3)+")");
      }
      ell(78*TILE,96.5*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(78*TILE,96.5*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      ell(64*TILE,98.5*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(64*TILE,98.5*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.matmere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(255,184,120,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fff3d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#b06a2e");
      });
      ROCKS.forEach(function(rk){
        if(!rk.matmere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(90,110,140,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,71.5,97.4);
      drawTerraceFire30(74.5,96.5,t);
      drawPortal(76.5,94.5,t);
      [[76,95],[75,96],[76,96]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#5e3428");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#e8b878");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fff3d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(65+bi*4)*TILE,by0=(94.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#7a4520","#e8b878","#ffd98a","#8a5a3a"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard30(69.5,91.5,t,"REGATTA");
      drawBoard30(76.5,96.5,t,"SEASON");
      drawBoard30(75.5,97.5,t,"REMATCH XIX");
    }
    if(dist(P.x,P.y,121.5,35.5)<30)drawPortal(121.5,35.5,t);
    if(dist(P.x,P.y,59.5,62.5)<30){
      0;
      if(flag("rematch18LadderDone")&&L.rematch19Count&&L.rematch19Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch19Label="NINETEENTH SEASON · RUNG "+(L.rematch19Count()+1)+" / 7";
        ctx.strokeText(rematch19Label,64*TILE,59.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch19Label,64*TILE,59.2*TILE);
      }
    }
    if(dist(P.x,P.y,119.5,41.5)<30)drawBoard30(119.5,41.5,t,"REMATCH XIX");
    /* shore leave chapter twenty-one: a warm light where an afternoon waits */
    if(L.shoreLeave21){
      L.shoreLeave21.forEach(function(sl){
        if(flag("leave21_"+sl.id))return;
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
    /* personal twentieth chapters: a warm light where a choice waits */
    if(L.personalQuests20){
      L.personalQuests20.forEach(function(q){
        var st=L.personal20Stage?L.personal20Stage(q.id):0;
        var begun=q.id==="odessa"?33:39,done=q.id==="odessa"?34:40,need=q.id==="odessa"?32:38;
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
    /* the twenty-second verse: four rings and the rest left on the mat over still water */
    var verse22=L.stillVerse22State?L.stillVerse22State():null;
    if(L.stillWater&&(verse22||(L.stillVerse22Ready&&L.stillVerse22Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<16;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(255,184,74,"+(0.55-ring*.035)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, left on the mat */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse22){
        var noteColors=["#3aa8d8","#7ad8a8","#ffd98a","#e8b878"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/16);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="matdeep"){
    drawEchoes30(t);
    var nova=L.nova30State?L.nova30State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(255,184,74,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(255,184,74,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="matdeep"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally30=L.ally30State?L.ally30State():null;
  if(ally30&&P.mode==="foot"){
    drawPerson(ally30.x,ally30.y,ally30.look,ally30.dir,ally30.walkPh,ally30.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally30.x*TILE,(ally30.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally30.x*TILE,(ally30.y-2.1)*TILE);
  }
};
var _drawTideclamp30=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp30(e,t);
  if(e.kind!=="matclamp"&&e.kind!=="matbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#b06a2e";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fff3d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith30=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unwiped"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith30(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#b06a2e";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fff3d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#b06a2e";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#b06a2e");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith30(e,t);
  if(e.kind!=="matwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#b06a2e";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-30";
})();
