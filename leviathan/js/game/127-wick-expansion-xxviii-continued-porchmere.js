/* Wick Expansion XXVIII, continued — Porchmere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   porch shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb28(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness28(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle28(){return L.ngCycle?L.ngCycle():0}

/* ---------- Porchmere & old-shore dialogue ---------- */
var _talkTo28=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Agnes Thatch"){
    face();
    showDialogue("Agnes Thatch — The Nineteenth Verse",flag("porchmereBoss")?
      ["The porch-lamps stand lit together and the porchlight terrace sleeps properly for the first time since the keeping of the porch. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the twentieth keeping.",
       "Miriam writes that the keeping of the porch approves. Bess writes that the keeping of the kettle-warmth approves. Mira Solace writes that the keeping-after-next approves. Odile writes that the keeping-next approves. Alba writes that the keeping approves. Berta writes that the hearth approves. Mabel writes that the bloom approves. Hazel writes that the remainder approves. Briar writes that the correction approves. Ivo writes that the margin approves. Hollis writes that dusk approves. Selene writes that dawn approves. Iona writes that the listening approves. I wrote back that the keeping of the porch approves of all fifteen, left on the porch, which is the whole arrangement, really."]:
      ["Agnes Thatch. I keep the inn, the dock ledger, and the nineteenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Miriam Venn counts cups, and leave the porch light on hopeful.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unsheltered rehearses down there, unsheltered. I tell them it's the porch-lamps settling on their eaves. Mostly I believe that."],
      function(){openShop("nineteenthVerseInn")});
    return;
  }
  if(name==="Ambrose Thatch"){
    face();
    showDialogue("Ambrose Thatch — The Porchwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; Tamsin keeps what Alder leaves later, Hester keeps the welcome, Joss keeps the return, Marlow keeps the window-light, Caspar keeps it lit, Amos keeps it warm, Felix keeps it set, Elias keeps it unlatched — and I keep the porch light on. Tell Maren the slateblue terrace misses her handwriting — the deep's is kinder, and she'll want to argue about it.",
       "Porch-cloth, captain, and a Porchmere charm. Porch light on, never hurried, and stronger for it."]:
      ["Ambrose Thatch. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched — and I keep what Elias leaves on the porch. Somebody has to mind what waits out of the rain.",
       "The Twentieth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the porch-lamps keep."],
      function(){openShop("porchwrightsBothy")});
    return;
  }
  if(name==="Selma Calloway"){
    face();
    showDialogue("Selma Calloway — Provisions & Fisher",[
      "Selma Calloway. Provisions, potions, eaveplums from the porchlight terrace, and rainchain crates for the trade — Ysolt in Gulvane pays ◆564 a crate and pretends she isn't excited. I leave that in the ledger by the porch door. She is excited.",
      "Porchfin run slateblue off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("selma")});
    return;
  }
  if(name==="Nell Thatch"){
    face();
    showDialogue("Nell Thatch — Porch-runner",flag("echoesPorchDone")?
      ["You lit them together! Seven porches at a time, nearest six untouched — Agnes wrote it in the ledger margin in slateblue ink, which is basically a proclamation. The Unsheltered stood up, though. I saw the porch-light change. Don't tell Agnes I saw that either."]:
      ["I'm Nell. I run porch errands for Agnes when the eaves are right, which is always, because the doors here have a schedule and no keeper. Ambrose is my father. He says the porch-lamps are a lock the porch shore picks.",
       "A knock here is answered seven porches down, captain, and the nearest six keep their counsel — that's the rule of the house. Light all twenty together and the reliquary opens. When it does, something below stands up. Don't tell Agnes I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("porchmereVisited")&&!flag("tomasPorchmere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasPorchmere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the porch — same G, porch verse. Machinery notices a twenty-eighth shore, and this one's the twentieth keeping, in the south water between Port Serein and Windowmere.",
      "Rainchain crates in the hold, porch-lamps that remember an order, an Unsheltered below the porchlight terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the porch."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb28("porch")&&!flag("ysoltPorchmere")){
    face();setFlag("ysoltPorchmere");
    showDialogue("Ysolt the Pale — The Twentieth Tide",[
      "You brought it home. The Porch Orb — a twentieth keeping in a stone, humming in G and below G and left on the porch all at once. I am not jealous. I am merely... taking notes at speed, in slateblue ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in porch order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Miriam Venn"&&flag("porchmereVisited")&&!flag("miriamPorchmere")){
    face();setFlag("miriamPorchmere");
    showDialogue("Miriam Venn — The Eighteenth Verse",[
      "Twenty-eight shores, captain, and a door between amberglass and slateblue on my south stones. Agnes writes that the keeping of the porch approves of the keeping of the unlatched door. I wrote back that the keeping of the unlatched door approves of the keeping of the porch, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the eighteenth verse. The good prices, for a crew the deep leaves with the door unlatched."],
      function(){openShop("eighteenthVerseInn")});
    return;
  }
  if(name==="Elias Venn"&&flag("porchmereVisited")&&!flag("eliasPorchmere")){
    face();setFlag("eliasPorchmere");
    showDialogue("Elias Venn — The Latchwright's Bothy",[
      "Ambrose keeps what I leave unlatched now, captain, in slateblue ink, with opinions. I mind the keeping of the unlatched door, he minds the keeping of the porch, Amos minds the kettle-warmth, Felix minds the set table, Caspar minds the window-light, Marlow minds the threshold, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes seventeen of us and the deep.",
      "Door-cloth, captain, and a Latchmere charm. Door unlatched, never hurried. Ambrose's porch-cloth hangs ready, and I shall deny saying so in writing."],
      function(){openShop("latchwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch17LadderDone")&&!flag("odessaRematch17Talk")){
    face();setFlag("odessaRematch17Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the seventeenth season, Gullwing — Pell to me, herself, every rung in order, seventeen times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and eleven rematch seasons lost by a bootlace — and here we both are, past the end of the chart eighteen times over.",
      "Shore leave on the Porchmere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Porch light on."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch16LadderDone")&&
     L.rematch17Count&&L.rematch17Count()<7&&!flag("odessaRematch17ReadyTalk")){
    face();setFlag("odessaRematch17ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a seventeenth season, Gullwing, and I go last, obviously, on porch water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Latchmere, and Porchmere.",
      "Eat first. House rule travels to seventeenth seasons, too. Then canvas, captain — properly, seventeen more times."]);
    return;
  }
  _talkTo28(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective28=updateObjective;
updateObjective=function(){
  _updateObjective28();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests18||[]).forEach(function(q){
    var st=L.personal18Stage?L.personal18Stage(q.id):0;
    var begun=q.id==="odessa"?30:36;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="porchdeep"&&!flag("echoesPorchDone")){
    var prog=L.porchEchoProgress?L.porchEchoProgress():0;
    setObjective("The <b>Porchward Deep</b>: light the <b>twenty porch-lamps</b> together — a knock here is answered seven porches down, and the nearest six keep their counsel ("+prog+" / 20 lit). Nobody is lit alone here. The lever by the door re-deals the pattern.");
  }else if(P.map==="porchdeep"&&flag("echoesPorchDone")&&!flag("porchmereBoss"))
    setObjective("The <b>Unsheltered</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the porch.");
  else if(L.stillVerse20Ready&&L.stillVerse20Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>twentieth verse</b> — answer in porch order: above, tide, gale, prism, and the rest left on the porch. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — eighteenth chapter: "+activeQ.crew+" is waiting on Porchmere, at "+activeQ.resolve.label.replace("Personal XVIII: ","")+". Together, as always.");
  else if(flag("stillVerse19Met")&&!flag("porchmereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>porch current</b>: <b>Porchmere</b>, the twenty-eighth shore, lies in the south sea between Port Serein and Windowmere, below Vharune's bell water — nineteenth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("porchmereVisited")&&!flag("porchmereBoss")&&P.map==="world"&&
          dist(P.x,P.y,79,104)<22)
    setObjective("<b>Porchmere</b>, the Shore of What Was Left on the Porch: inn and porchwright's bothy north, provisions southwest, and the <b>Porchward Deep</b> below the south stones — twenty porch-lamps, a knock answered seven porches down.");
};
var _updatePrompt28=updatePrompt;
updatePrompt=function(){
  _updatePrompt28();
  var label=null;
  if(P.map==="porchdeep")label="The Porchward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,79,104)<16)
    label=dist(P.x,P.y,79,104.5)<8?"Porchmere":"The Porchlight Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,79,104)<16&&(!window.__shoreUp||__shoreUp("porchmere")))
    label="The Porch Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"porchmere",name:"Porchmere",x:79,y:104,rx:8.5,ry:4.6,color:"#2a4a7a",
     known:function(){return flag("stillVerse19Met")||flag("porchmereVisited")},
     visited:function(){return flag("porchmereVisited")},
     gate:"Nineteenth-verse water",
     desc:"The Shore of What Was Left on the Porch, twenty-eighth shore: porchlight terraces, rainchain rows, Agnes's inn, Ambrose's porchwright's bothy, and the Porchward Deep below. Charted only once the deep has answered nineteen times; the porch current opens between Port Serein and Windowmere."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu28=renderMenu;
renderMenu=function(){
  _renderMenu28();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("porchmereVisited"))extra.push("Made port at <b>Porchmere</b>, the Shore of What Was Left on the Porch — twenty-eighth shore, charted by the nineteenth verse.");
    if(flag("echoesPorchDone"))extra.push("Lit the <b>twenty porch-lamps</b> of the Porchward Deep together, seven porches at a time — the nearest six untouched, left on the porch.");
    if(flag("porchmereBoss"))extra.push("Silenced <b>the Unsheltered</b> below Porchmere. The chord, heard in the keeping of the porch.");
    if(hasOrb28("porch"))extra.push("Claimed the <b>Porch Orb</b>, a twentieth keeping in a stone.");
    var l9=L.leave19Count?L.leave19Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter nineteen</b>: "+l9+" / 6 afternoons. Six berths, nineteen chapters, supper witnessed.");
    var p8=L.personal18Count?L.personal18Count():0;
    if(p8)extra.push("Crew personal quests, <b>eighteenth chapters</b>: "+p8+" / 5 matters. Six berths, eighteen chapters, supper witnessed.");
    var rc7=L.rematch17Count?L.rematch17Count():0;
    if(flag("rematch17LadderDone"))extra.push("Beat the <b>whole rival roster a seventeenth time</b> in the seventeenth rematch season — the Seventeenth Season Pennant flies.");
    else if(rc7)extra.push("Seventeenth rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch16LadderDone"))extra.push("The <b>seventeenth rematch season</b> is uncovered — every rival on the board wants a seventeenth season, in order.");
    if(flag("stillVerse20Met"))extra.push("Answered <b>Leviathan</b> a twentieth time, in porch order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse19Met")&&!flag("porchmereVisited"))
      undertakings.push("Sail the <b>porch current</b> in the south water between Port Serein and Windowmere to <b>Porchmere</b>, the twenty-eighth shore — nineteenth-verse water.");
    else if(!flag("stillVerse19Met")&&ngCycle28()>=18)
      undertakings.push("Maren's porch margin in the south water between Port Serein and Windowmere is blank, for now. Some shores are charted only once the deep has <b>answered nineteen times</b>.");
    if(flag("porchmereVisited")&&!flag("porchmereBoss"))
      undertakings.push("Light the <b>twenty porch-lamps</b> below Porchmere together and face the <b>Unsheltered</b> — eat first. Agnes's rule.");
    if(L.shoreLeave19){
      var open9=L.shoreLeave19.filter(function(sl){return !flag("leave19_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter nineteen</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XIX: ","")}).join(", ")+".");
      else if(open9.length&&flag("porchmereVisited"))
        undertakings.push("Crew shore leave, <b>chapter nineteen</b>, waits across the shores — Wren and the full crew on Porchmere, Maren, Briony and Odessa on Latchmere, Tova on Tablemere. Chapter eighteen first, each of them.");
    }
    if(L.personalQuests18){
      var open8=L.personalQuests18.filter(function(q){
        var st=L.personal18Stage?L.personal18Stage(q.id):0;
        return st<(q.id==="odessa"?29:35)});
      var begun8=L.personalQuests18.filter(function(q){
        var st=L.personal18Stage?L.personal18Stage(q.id):0;
        return st===(q.id==="odessa"?30:36)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>eighteenth chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Porchmere"}).join(", ")+".");
      else if(open8.length&&flag("porchmereVisited"))
        undertakings.push("Crew personal quests, <b>eighteenth chapters</b>, wait on Latchmere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Porchmere. Seventeenth chapters first, each of them.");
    }
    if(flag("rematch16LadderDone")&&!flag("rematch17LadderDone")&&L.rematch17Ladder){
      var nextRung=L.rematch17Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>seventeenth rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Latchmere, and Porchmere. Eat first. House rule.");
    }
    if(L.stillVerse20Ready&&L.stillVerse20Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>twentieth verse</b> — answer in porch order — above, tide, gale, prism — rest left on the porch. Answer, don't threaten.");
    else if(ngCycle28()>=19&&flag("stillVerse19Met")&&!flag("stillVerse20Met"))
      undertakings.push("The <b>twentieth verse</b> waits on a twentieth listening: whole chord, nineteenth verse answered again, Unsheltered silenced — then the Still Water, in porch order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("porchmereBoss"))bits.push("The Unsheltered, silenced.");
    else if(flag("porchmereVisited"))bits.push("Porchmere, twenty-eighth shore, charted.");
    if(L.leave19Count&&L.leave19Count()>0)
      bits.push("Shore leave chapter nineteen: "+L.leave19Count()+" / 6 afternoons.");
    if(L.personal18Count&&L.personal18Count()>0)
      bits.push("Personal eighteenth chapters: "+L.personal18Count()+" / 5 matters.");
    if(flag("rematch17LadderDone"))bits.push("Champion of the seventeenth season, Pell to Odessa herself, seventeen times over.");
    else if(L.rematch17Count&&L.rematch17Count()>0)
      bits.push("Seventeenth rematch season: "+L.rematch17Count()+" / 7 rungs beaten.");
    if(flag("stillVerse20Met"))bits.push("Leviathan answered twenty times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD28=updateHUD;
updateHUD=function(){
  _updateHUD28();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="porchdeep"&&!flag("echoesPorchDone")&&L.porchEchoProgress){
    extra="Porch-lamps "+L.porchEchoProgress()+" / 20 lit";
  }else if(L.stillVerse20Ready&&L.stillVerse20Ready()&&P.mode==="sail")
    extra="The twentieth verse waits";
  else if(flag("rematch16LadderDone")&&L.rematch17Count&&
          L.rematch17Count()<7&&P.mode==="sail")
    extra="Seventeenth season rung "+(L.rematch17Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: porchlight terrace, echoes, boards -------- */
function drawBoard28(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#5e3428");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#2a4a7a";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#e8d8a8";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e3428";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire28(x,y,t){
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
function drawEchoes28(t){
  var mask=L.porchEchoMask?L.porchEchoMask():0;
  var rung={};
  for(var k=0;k<20;k++)rung[k]=!!(mask&(1<<k));
  if(flag("echoesPorchDone"))for(var m=0;m<20;m++)rung[m]=true;
  var echoes=L.porchEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,10.4*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* porch-lamp on its stand, brighter once lit, eave-light curling */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#2a4a7a":"#4a3a34";ctx.beginPath();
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
var _render28=render;
render=function(t){
  _render28(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness28();
  if(P.map==="world"){
    if((dist(P.x,P.y,79,104)<38||dist(ship.x,ship.y,79,104)<38)&&(!window.__shoreUp||__shoreUp("porchmere"))){
      var tintA=1-dark*.45;
      for(var gy=100;gy<109;gy++)for(var gx=70;gx<86;gx++){
        var ex=(gx+.5-79)/8.5,ey=(gy+.5-104)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,184,74,"+(.3*tintA).toFixed(3)+")");
      }
      ell(72*TILE,102.8*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(72*TILE,102.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(82*TILE,107.2*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(82*TILE,107.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.porchmere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(255,184,120,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fff3d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#4a7ab8");
      });
      ROCKS.forEach(function(rk){
        if(!rk.porchmere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(90,110,140,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,78.5,107.4);
      drawTerraceFire28(81.5,106.5,t);
      drawPortal(83.5,104.5,t);
      [[83,105],[82,106],[83,106]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#5e3428");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#8ab8e8");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fff3d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(72+bi*4)*TILE,by0=(104.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#2a4a7a","#8ab8e8","#ffd98a","#8a5a3a"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard28(76.5,101.5,t,"REGATTA");
      drawBoard28(83.5,106.5,t,"SEASON");
      drawBoard28(82.5,107.5,t,"REMATCH XVII");
    }
    if(dist(P.x,P.y,44.5,73.5)<30)drawPortal(44.5,73.5,t);
    if(dist(P.x,P.y,59.5,62.5)<30){
      0;
      if(flag("rematch16LadderDone")&&L.rematch17Count&&L.rematch17Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch17Label="SEVENTEENTH SEASON · RUNG "+(L.rematch17Count()+1)+" / 7";
        ctx.strokeText(rematch17Label,64*TILE,59.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch17Label,64*TILE,59.2*TILE);
      }
    }
    if(dist(P.x,P.y,51.5,75.5)<30)drawBoard28(51.5,75.5,t,"REMATCH XVII");
    /* shore leave chapter nineteen: a warm light where an afternoon waits */
    if(L.shoreLeave19){
      L.shoreLeave19.forEach(function(sl){
        if(flag("leave19_"+sl.id))return;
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
    /* personal eighteenth chapters: a warm light where a choice waits */
    if(L.personalQuests18){
      L.personalQuests18.forEach(function(q){
        var st=L.personal18Stage?L.personal18Stage(q.id):0;
        var begun=q.id==="odessa"?30:36,done=q.id==="odessa"?31:37,need=q.id==="odessa"?29:35;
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
    /* the twentieth verse: four rings and the rest left on the porch over still water */
    var verse20=L.stillVerse20State?L.stillVerse20State():null;
    if(L.stillWater&&(verse20||(L.stillVerse20Ready&&L.stillVerse20Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<16;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(255,184,74,"+(0.55-ring*.035)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, left on the porch */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse20){
        var noteColors=["#3aa8d8","#7ad8a8","#ffd98a","#8ab8e8"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/16);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="porchdeep"){
    drawEchoes28(t);
    var nova=L.nova27State?L.nova27State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(255,184,74,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(255,184,74,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="porchdeep"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally28=L.ally27State?L.ally27State():null;
  if(ally28&&P.mode==="foot"){
    drawPerson(ally28.x,ally28.y,ally28.look,ally28.dir,ally28.walkPh,ally28.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally28.x*TILE,(ally28.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally28.x*TILE,(ally28.y-2.1)*TILE);
  }
};
var _drawTideclamp28=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp28(e,t);
  if(e.kind!=="porchclamp"&&e.kind!=="porchbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#4a7ab8";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fff3d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith28=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unsheltered"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith28(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#4a7ab8";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fff3d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#4a7ab8";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#4a7ab8");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith28(e,t);
  if(e.kind!=="porchwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#4a7ab8";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-28";
})();
