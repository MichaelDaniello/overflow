/* Wick Expansion XXXI, continued — Hookmere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   hook shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb31(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness31(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle31(){return L.ngCycle?L.ngCycle():0}

/* ---------- Hookmere & old-shore dialogue ---------- */
var _talkTo31=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Maud Harrow"){
    face();
    showDialogue("Maud Harrow — The Twenty-second Verse",flag("hookmereBoss")?
      ["The door-hooks stand lit together and the hooklight terrace sleeps properly for the first time since the keeping of the hook. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the twenty-third keeping.",
       "Clover writes that the keeping of the mat approves. Odette writes that the keeping of the step approves. Agnes writes that the keeping of the porch approves. Miriam writes that the keeping of the unlatched door approves. Bess writes that the keeping of the kettle-warmth approves. Mira Solace writes that the keeping-after-next approves. Odile writes that the keeping-next approves. Alba writes that the keeping approves. Berta writes that the hearth approves. Mabel writes that the bloom approves. Hazel writes that the remainder approves. Briar writes that the correction approves. Ivo writes that the margin approves. Hollis writes that dusk approves. Selene writes that dawn approves. Iona writes that the listening approves. I wrote back that the keeping of the hook approves of all of them, left hanging by the door, which is the whole arrangement, really."]:
      ["Maud Harrow. I keep the inn, the dock ledger, and the twenty-second verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Odette Lark counts cups, and leave the hook left ready hopeful.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unhung rehearses down there, unhung. I tell them it's the door-hooks settling on their treads. Mostly I believe that."],
      function(){openShop("twentysecondVerseInn")});
    return;
  }
  if(name==="Otto Harrow"){
    face();
    showDialogue("Otto Harrow — The Hookwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; Tamsin keeps what Alder leaves later, Hester keeps the welcome, Joss keeps the return, Marlow keeps the window-light, Caspar keeps it lit, Amos keeps it warm, Felix keeps it set, Elias keeps it unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat — and I keep what Ezra leaves hanging by the door. Tell Maren the sea-green terrace misses her handwriting — the deep's is kinder, and she'll want to argue about it.",
       "Hook-cloth, captain, and a Hookmere charm. Hook left ready, never hurried, and stronger for it."]:
      ["Otto Harrow. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat — and I keep what Ezra leaves hanging by the door. Somebody has to mind what waits out of the rain.",
       "The Twenty-third Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the door-hooks keep."],
      function(){openShop("hookwrightsBothy")});
    return;
  }
  if(name==="Greta Vale"){
    face();
    showDialogue("Greta Vale — Provisions & Fisher",[
      "Greta Vale. Provisions, potions, brineplums from the hooklight terrace, and brass hook crates for the trade — Ysolt in Gulvane pays ◆672 a crate and pretends she isn't excited. I leave that in the ledger by the hook door. She is excited.",
      "Hookfin run sea-green off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("greta")});
    return;
  }
  if(name==="Ned Harrow"){
    face();
    showDialogue("Ned Harrow — Hook-runner",flag("echoesHookDone")?
      ["You lit them together! Four hooks back and seven hooks on at a time, nearest hooks untouched — Maud wrote it in the ledger margin in sea-green ink, which is basically a proclamation. The Unhung stood up, though. I saw the hook-light change. Don't tell Maud I saw that either."]:
      ["I'm Ned. I run hook errands for Maud when the treads are right, which is always, because the doors here have a schedule and no keeper. Otto is my father. He says the door-hooks are a lock the hook shore picks.",
       "A knock here is answered five hooks back and seven hooks on down, captain, and the nearest hooks keep their counsel — that's the rule of the house. Light all twenty-three together and the reliquary opens. When it does, something below stands up. Don't tell Maud I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("hookmereVisited")&&!flag("tomasHookmere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasHookmere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the hook — same G, hook verse. Machinery notices a thirty-first shore, and this one's the twenty-third keeping, in the east water beyond Vesperine and Tablemere, past the old chart's edge.",
      "Woven hook crates in the hold, door-hooks that remember an order, an Unhung below the hooklight terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the hook."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb31("hook")&&!flag("ysoltHookmere")){
    face();setFlag("ysoltHookmere");
    showDialogue("Ysolt the Pale — The Twenty-third Tide",[
      "You brought it home. The Hook Orb — a twenty-third keeping in a stone, humming in G and below G and left hanging by the door all at once. I am not jealous. I am merely... taking notes at speed, in sea-green ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in hook order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Clover Ash"&&flag("hookmereVisited")&&!flag("cloverHookmere")){
    face();setFlag("cloverHookmere");
    showDialogue("Clover Ash — The Twenty-first Verse",[
      "Thirty-one shores, captain, and a door between russet and sea-green on my east stones. Maud writes that the keeping of the hook approves of the keeping of the mat. I wrote back that the keeping of the mat approves of the keeping of the hook, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the twenty-first verse. The good prices, for a crew the deep leaves with the mat left out."],
      function(){openShop("twentyfirstVerseInn")});
    return;
  }
  if(name==="Ezra Weft"&&flag("hookmereVisited")&&!flag("ezraHookmere")){
    face();setFlag("ezraHookmere");
    showDialogue("Ezra Weft — The Matwright's Bothy",[
      "Otto keeps what I leave hanging by the door now, captain, in sea-green ink, with opinions. I mind the keeping of the mat, he minds the keeping of the hook, Barnaby minds the keeping of the step, Ambrose minds the keeping of the porch, Elias minds the keeping of the unlatched door, Amos minds the kettle-warmth, Felix minds the set table, Caspar minds the window-light, Marlow minds the threshold, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes twenty-one of us and the deep.",
      "Step-cloth, captain, and a Stepmere charm. Step swept, never hurried. Otto's hook-cloth hangs ready, and I shall deny saying so in writing."],
      function(){openShop("matwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch20LadderDone")&&!flag("odessaRematch19Talk")){
    face();setFlag("odessaRematch19Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the twentieth season, Gullwing — Pell to me, herself, every rung in order, twenty times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and twenty rematch seasons lost by a bootlace — and here we both are, past the end of the chart twenty-one times over.",
      "Shore leave on the Hookmere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Hook left ready."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch19LadderDone")&&
     L.rematch20Count&&L.rematch20Count()<7&&!flag("odessaRematch19ReadyTalk")){
    face();setFlag("odessaRematch19ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a twentieth season, Gullwing, and I go last, obviously, on hook water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Matmere, and Hookmere.",
      "Eat first. House rule travels to twentieth seasons, too. Then canvas, captain — properly, twenty more times."]);
    return;
  }
  _talkTo31(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective31=updateObjective;
updateObjective=function(){
  _updateObjective31();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests21||[]).forEach(function(q){
    var st=L.personal21Stage?L.personal21Stage(q.id):0;
    var begun=q.id==="odessa"?35:41;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="hookdeep"&&!flag("echoesHookDone")){
    var prog=L.hookEchoProgress?L.hookEchoProgress():0;
    setObjective("The <b>Hookward Deep</b>: light the <b>twenty-three door-hooks</b> together — a knock here is answered five hooks back and seven hooks on down, and the nearest hooks keep their counsel ("+prog+" / 23 lit). Nobody is lit alone here. The lever by the door re-deals the pattern.");
  }else if(P.map==="hookdeep"&&flag("echoesHookDone")&&!flag("hookmereBoss"))
    setObjective("The <b>Unhung</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the hook.");
  else if(L.stillVerse23Ready&&L.stillVerse23Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>twenty-third verse</b> — answer in hook order: above, prism, gale, tide, and the rest left hanging by the door. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — twenty-first chapter: "+activeQ.crew+" is waiting on Hookmere, at "+activeQ.resolve.label.replace("Personal XXI: ","")+". Together, as always.");
  else if(flag("stillVerse22Met")&&!flag("hookmereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>hook current</b>: <b>Hookmere</b>, the thirty-first shore, lies in the east water beyond Vesperine and Tablemere, past the old chart's edge — twenty-second-verse water. Press <b>C</b> for the great chart.");
  else if(flag("hookmereVisited")&&!flag("hookmereBoss")&&P.map==="world"&&
          dist(P.x,P.y,157,62)<22)
    setObjective("<b>Hookmere</b>, the Shore of What Was Left Hanging: inn and hookwright's bothy north, provisions southwest, and the <b>Hookward Deep</b> below the south stones — twenty-three door-hooks, a knock answered five hooks back and seven hooks on down.");
};
var _updatePrompt31=updatePrompt;
updatePrompt=function(){
  _updatePrompt31();
  var label=null;
  if(P.map==="hookdeep")label="The Hookward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,157,62)<16)
    label=dist(P.x,P.y,157,62.5)<8?"Hookmere":"The Hooklight Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,157,62)<16&&(!window.__shoreUp||__shoreUp("hookmere")))
    label="The Hook Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"hookmere",name:"Hookmere",x:157,y:62,rx:8.5,ry:4.6,color:"#1f5e52",
     known:function(){return flag("stillVerse22Met")||flag("hookmereVisited")},
     visited:function(){return flag("hookmereVisited")},
     gate:"Twenty-second-verse water",
     desc:"The Shore of What Was Left Hanging, thirty-first shore: hooklight terraces, oilskin rows, Maud's inn, Otto's hookwright's bothy, and the Hookward Deep below. Charted only once the deep has answered twenty-two times; the hook current opens beyond Vesperine and Tablemere."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu31=renderMenu;
renderMenu=function(){
  _renderMenu31();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("hookmereVisited"))extra.push("Made port at <b>Hookmere</b>, the Shore of What Was Left Hanging — thirty-first shore, charted by the twenty-second verse.");
    if(flag("echoesHookDone"))extra.push("Lit the <b>twenty-three door-hooks</b> of the Hookward Deep together, five hooks back and seven hooks on at a time — the nearest hooks untouched, left hanging by the door.");
    if(flag("hookmereBoss"))extra.push("Silenced <b>the Unhung</b> below Hookmere. The chord, heard in the keeping of the hook.");
    if(hasOrb31("hook"))extra.push("Claimed the <b>Hook Orb</b>, a twenty-third keeping in a stone.");
    var l9=L.leave22Count?L.leave22Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter twenty-two</b>: "+l9+" / 6 afternoons. Six berths, twenty-two chapters, supper witnessed.");
    var p8=L.personal21Count?L.personal21Count():0;
    if(p8)extra.push("Crew personal quests, <b>twenty-first chapters</b>: "+p8+" / 5 matters. Six berths, twenty-one chapters, supper witnessed.");
    var rc7=L.rematch20Count?L.rematch20Count():0;
    if(flag("rematch20LadderDone"))extra.push("Beat the <b>whole rival roster a twentieth time</b> in the twentieth rematch season — the Twentieth Season Pennant flies.");
    else if(rc7)extra.push("Twentieth rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch19LadderDone"))extra.push("The <b>twentieth rematch season</b> is uncovered — every rival on the board wants a twentieth season, in order.");
    if(flag("stillVerse23Met"))extra.push("Answered <b>Leviathan</b> a twenty-third time, in hook order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse22Met")&&!flag("hookmereVisited"))
      undertakings.push("Sail the <b>hook current</b> in the east water beyond Vesperine and Tablemere, past the old chart's edge to <b>Hookmere</b>, the thirty-first shore — twenty-second-verse water.");
    else if(!flag("stillVerse22Met")&&ngCycle31()>=21)
      undertakings.push("Maren's hook margin in the east water beyond Vesperine and Tablemere, past the old chart's edge is blank, for now. Some shores are charted only once the deep has <b>answered twenty-two times</b>.");
    if(flag("hookmereVisited")&&!flag("hookmereBoss"))
      undertakings.push("Light the <b>twenty-three door-hooks</b> below Hookmere together and face the <b>Unhung</b> — eat first. Maud's rule.");
    if(L.shoreLeave22){
      var open9=L.shoreLeave22.filter(function(sl){return !flag("leave22_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter twenty-two</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XXII: ","")}).join(", ")+".");
      else if(open9.length&&flag("hookmereVisited"))
        undertakings.push("Crew shore leave, <b>chapter twenty-two</b>, waits across the shores — Wren and the full crew on Hookmere, Maren, Briony and Odessa on Matmere, Tova on Stepmere. Chapter twenty-one first, each of them.");
    }
    if(L.personalQuests21){
      var open8=L.personalQuests21.filter(function(q){
        var st=L.personal21Stage?L.personal21Stage(q.id):0;
        return st<(q.id==="odessa"?34:40)});
      var begun8=L.personalQuests21.filter(function(q){
        var st=L.personal21Stage?L.personal21Stage(q.id):0;
        return st===(q.id==="odessa"?35:41)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>twenty-first chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Hookmere"}).join(", ")+".");
      else if(open8.length&&flag("hookmereVisited"))
        undertakings.push("Crew personal quests, <b>twenty-first chapters</b>, wait on Matmere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Hookmere. Twentieth chapters first, each of them.");
    }
    if(flag("rematch19LadderDone")&&!flag("rematch20LadderDone")&&L.rematch20Ladder){
      var nextRung=L.rematch20Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>twentieth rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Matmere, and Hookmere. Eat first. House rule.");
    }
    if(L.stillVerse23Ready&&L.stillVerse23Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>twenty-third verse</b> — answer in hook order — above, prism, gale, tide — rest left hanging by the door. Answer, don't threaten.");
    else if(ngCycle31()>=22&&flag("stillVerse22Met")&&!flag("stillVerse23Met"))
      undertakings.push("The <b>twenty-third verse</b> waits on a twenty-third listening: whole chord, twenty-second verse answered again, Unhung silenced — then the Still Water, in hook order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("hookmereBoss"))bits.push("The Unhung, silenced.");
    else if(flag("hookmereVisited"))bits.push("Hookmere, thirty-first shore, charted.");
    if(L.leave22Count&&L.leave22Count()>0)
      bits.push("Shore leave chapter twenty-two: "+L.leave22Count()+" / 6 afternoons.");
    if(L.personal21Count&&L.personal21Count()>0)
      bits.push("Personal twenty-first chapters: "+L.personal21Count()+" / 5 matters.");
    if(flag("rematch20LadderDone"))bits.push("Champion of the twentieth season, Pell to Odessa herself, twenty times over.");
    else if(L.rematch20Count&&L.rematch20Count()>0)
      bits.push("Twentieth rematch season: "+L.rematch20Count()+" / 7 rungs beaten.");
    if(flag("stillVerse23Met"))bits.push("Leviathan answered twenty-three times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD31=updateHUD;
updateHUD=function(){
  _updateHUD31();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="hookdeep"&&!flag("echoesHookDone")&&L.hookEchoProgress){
    extra="Hook-lamps "+L.hookEchoProgress()+" / 23 lit";
  }else if(L.stillVerse23Ready&&L.stillVerse23Ready()&&P.mode==="sail")
    extra="The twenty-third verse waits";
  else if(flag("rematch19LadderDone")&&L.rematch20Count&&
          L.rematch20Count()<7&&P.mode==="sail")
    extra="Twentieth season rung "+(L.rematch20Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: hooklight terrace, echoes, boards -------- */
function drawBoard31(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#234a42");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#1f5e52";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#e8d8a8";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#234a42";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire31(x,y,t){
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
function drawEchoes31(t){
  var mask=L.hookEchoMask?L.hookEchoMask():0;
  var rung={};
  for(var k=0;k<23;k++)rung[k]=!!(mask&(1<<k));
  if(flag("echoesHookDone"))for(var m=0;m<23;m++)rung[m]=true;
  var echoes=L.hookEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,11*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* door-hook on its stand, brighter once lit, eave-light curling */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#1f5e52":"#4a3a34";ctx.beginPath();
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
    ctx.strokeStyle=lit?"#2a6e5e":"#5e4a42";ctx.lineWidth=1.8;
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
      g.addColorStop(0,"rgba(120,220,190,.55)");
      g.addColorStop(1,"rgba(120,220,190,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-32+bob,36,0,6.283);ctx.fill();
    }
    ctx.font="800 9px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=lit?"#ffe8c8":"#fff3d8";
    ctx.fillText(String(i+1),x,baseY+24);
  });
}
var _render31=render;
render=function(t){
  _render31(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness31();
  if(P.map==="world"){
    if((dist(P.x,P.y,157,62)<38||dist(ship.x,ship.y,157,62)<38)&&(!window.__shoreUp||__shoreUp("hookmere"))){
      var tintA=1-dark*.45;
      for(var gy=58;gy<67;gy++)for(var gx=148;gx<165;gx++){
        var ex=(gx+.5-157)/8.5,ey=(gy+.5-62)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(140,225,195,"+(.3*tintA).toFixed(3)+")");
      }
      ell(163*TILE,64.5*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(163*TILE,64.5*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      ell(149*TILE,66.5*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(149*TILE,66.5*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.hookmere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(150,230,200,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fff3d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#2f8a76");
      });
      ROCKS.forEach(function(rk){
        if(!rk.hookmere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(90,110,140,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,156.5,65.4);
      drawTerraceFire31(159.5,64.5,t);
      drawPortal(161.5,62.5,t);
      [[161,63],[160,64],[161,64]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#234a42");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#a8e0c8");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fff3d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(150+bi*4)*TILE,by0=(62.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#1f5e52","#a8e0c8","#ffd98a","#8a5a3a"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard31(154.5,59.5,t,"REGATTA");
      drawBoard31(161.5,64.5,t,"SEASON");
      drawBoard31(160.5,65.5,t,"REMATCH XX");
    }
    if(dist(P.x,P.y,77.5,93.5)<30)drawPortal(77.5,93.5,t);
    if(dist(P.x,P.y,59.5,62.5)<30){
      0;
      if(flag("rematch19LadderDone")&&L.rematch20Count&&L.rematch20Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch20Label="TWENTIETH SEASON · RUNG "+(L.rematch20Count()+1)+" / 7";
        ctx.strokeText(rematch20Label,64*TILE,59.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch20Label,64*TILE,59.2*TILE);
      }
    }
    if(dist(P.x,P.y,75.5,97.5)<30)drawBoard31(75.5,97.5,t,"REMATCH XX");
    /* shore leave chapter twenty-two: a warm light where an afternoon waits */
    if(L.shoreLeave22){
      L.shoreLeave22.forEach(function(sl){
        if(flag("leave22_"+sl.id))return;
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
    /* personal twenty-first chapters: a warm light where a choice waits */
    if(L.personalQuests21){
      L.personalQuests21.forEach(function(q){
        var st=L.personal21Stage?L.personal21Stage(q.id):0;
        var begun=q.id==="odessa"?35:41,done=q.id==="odessa"?36:42,need=q.id==="odessa"?34:40;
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
    /* the twenty-third verse: four rings and the rest left hanging by the door over still water */
    var verse23=L.stillVerse23State?L.stillVerse23State():null;
    if(L.stillWater&&(verse23||(L.stillVerse23Ready&&L.stillVerse23Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<16;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(140,225,195,"+(0.55-ring*.035)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, left hanging by the door */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse23){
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
  }else if(P.map==="hookdeep"){
    drawEchoes31(t);
    var nova=L.nova30State?L.nova30State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(140,225,195,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(140,225,195,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="hookdeep"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally31=L.ally30State?L.ally30State():null;
  if(ally31&&P.mode==="foot"){
    drawPerson(ally31.x,ally31.y,ally31.look,ally31.dir,ally31.walkPh,ally31.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally31.x*TILE,(ally31.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally31.x*TILE,(ally31.y-2.1)*TILE);
  }
};
var _drawTideclamp31=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp31(e,t);
  if(e.kind!=="hookclamp"&&e.kind!=="hookbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#2f8a76";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fff3d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith31=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unhung"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith31(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#2f8a76";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fff3d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#2f8a76";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#2f8a76");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith31(e,t);
  if(e.kind!=="hookwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#2f8a76";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-31";
})();
