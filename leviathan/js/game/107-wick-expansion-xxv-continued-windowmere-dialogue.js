/* Wick Expansion XXV, continued — Windowmere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   window-lit shore */
(function(){
"use strict";
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb24(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness24(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle24(){return L.ngCycle?L.ngCycle():0}

/* ---------- Windowmere & old-shore dialogue ---------- */
var _talkTo24=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Sera Lindqvist"){
    face();
    showDialogue("Sera Lindqvist — The Fifteenth Verse",flag("windowmereBoss")?
      ["The window-lamps stand lit together and the windowlight terrace sleeps properly for the first time since the keeping of the window-light. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the sixteenth keeping.",
       "Mira Solace writes that the keeping of the window-light approves. Odile writes that the keeping-after-next approves. Alba writes that the keeping-next approves. Berta writes that the keeping approves. Mabel writes that the hearth approves. Hazel writes that the bloom approves. Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the keeping of the window-light approves of all twelve, with a light in the window, which is the whole arrangement, really."]:
      ["Sera Lindqvist. I keep the inn, the dock ledger, and the fifteenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mira Solace counts cups, and leave the count one cup hopeful.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unlit rehearses down there, unlit. I tell them it's the window-lamps settling. Mostly I believe that."],
      function(){openShop("fifteenthVerseInn")});
    return;
  }
  if(name==="Caspar Hale"){
    face();
    showDialogue("Caspar Hale — The Windowwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; Silas keeps everything all six of them left kept; Wyn keeps what Silas leaves next; Alder keeps what Wyn leaves after; and I keep what Alder leaves later. Tell Maren the windowglass terrace misses her handwriting — the deep's is warmer, and she'll want to argue about it.",
       "Window-cloth, captain, and a windowmere charm. Kept after after, never hurried, and stronger for it."]:
      ["Caspar Hale. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — and I keep what Marlow leaves with a light in the window. Somebody has to mind what stays with a light in the window.",
       "The Sixteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the window-lamps keep."],
      function(){openShop("windowwrightsBothy")});
    return;
  }
  if(name==="Noa Bellamy"){
    face();
    showDialogue("Noa Bellamy — Provisions & Fisher",[
      "Noa Bellamy. Provisions, potions, lamppears from the windowlight terrace, and mothfoam seeds for the trade — Ysolt in Gulvane pays ◆452 a crate and pretends she isn't excited. I leave that in the ledger with a light in the window. She is excited.",
      "Windowfin run windowglass off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("noa")});
    return;
  }
  if(name==="Fern Hale"){
    face();
    showDialogue("Fern Hale — Lamp-runner",flag("echoesWindowDone")?
      ["You lit them together! Window to window, two at a time, nearest dark — Sera wrote it in the ledger margin in windowglass ink, which is basically a proclamation. The Unlit stood up, though. I saw the light change. Don't tell Sera I saw that either."]:
      ["I'm Fern. I run lamp errands for Sera when the light is right, which is always, because the light here has a schedule and no gardener. Caspar is my uncle. She says the window-lamps are a lock the window-lit shore picks.",
       "A lamp lights two windows down, captain, and the nearest window stays dark — every light lands two windows down, that's the rule of the house. Light all sixteen together and the reliquary opens. When it does, something below stands up. Don't tell Sera I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("windowmereVisited")&&!flag("tomasWindowmere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasWindowmere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping of the window-light — same G, window verse. Machinery notices a twenty-fourth shore, and this one's the sixteenth keeping, in the south-east water between Vharune and Aurelith.",
      "Mothfoam seeds in the hold, window-lamps that remember an order, an Unlit below the windowlight terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping of the window-light."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb24("window")&&!flag("ysoltWindowmere")){
    face();setFlag("ysoltWindowmere");
    showDialogue("Ysolt the Pale — The Fifteenth Tide",[
      "You brought it home. The Window Orb — a sixteenth keeping in a stone, humming in G and below G and with a light in the window all at once. I am not jealous. I am merely... taking notes at speed, in windowglass ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in window order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="June Marigold"&&flag("windowmereVisited")&&!flag("juneWindowmere")){
    face();setFlag("juneWindowmere");
    showDialogue("June Marigold — The Fourteenth Verse",[
      "Twenty-four shores, captain, and a door between threshold and windowglass on my east terrace. Sera writes that the keeping of the window-light approves of the keeping-after-next. I wrote back that the keeping-after-next approves of the keeping of the window-light, exactly as it keeps. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the fourteenth verse. The good prices, for a crew the deep leaves with a light in the window."],
      function(){openShop("fourteenthVerseInn")});
    return;
  }
  if(name==="Marlow Fenwick"&&flag("windowmereVisited")&&!flag("marlowWindowmere")){
    face();setFlag("marlowWindowmere");
    showDialogue("Marlow Fenwick — The Thresholdwright's Bothy",[
      "Caspar keeps what I leave with a light in the window now, captain, in windowglass ink, with opinions. I mind the keeping of the window-light, she minds the keeping of the window-light, Alder minds the keeping-after-next, Wyn minds the keeping-next, Silas minds the keeping, Tobin minds the hearth, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes thirteen of us and the deep.",
      "Salt-cloth, captain, and a latermere charm. Kept after after, never hurried. Caspar's window-cloth is return, and I shall deny saying so in writing."],
      function(){openShop("windowwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch13LadderDone")&&!flag("odessaRematch12Talk")){
    face();setFlag("odessaRematch12Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the thirteenth season, Gullwing — Pell to me, herself, every rung in order, thirteen times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and nine rematch seasons lost by a bootlace — and here we both are, past the end of the chart fourteen times over.",
      "Shore leave on the Windowmere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Kept after after."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch12LadderDone")&&
     L.rematch13Count&&L.rematch13Count()<7&&!flag("odessaRematch12ReadyTalk")){
    face();setFlag("odessaRematch12ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a thirteenth season, Gullwing, and I go last, obviously, on window-lit water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Homemere, and Windowmere.",
      "Eat first. House rule travels to thirteenth seasons, too. Then canvas, captain — properly, thirteen more times."]);
    return;
  }
  _talkTo24(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective24=updateObjective;
updateObjective=function(){
  _updateObjective24();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests14||[]).forEach(function(q){
    var st=L.personal14Stage?L.personal14Stage(q.id):0;
    var begun=q.id==="odessa"?21:27;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="windowdeep"&&!flag("echoesWindowDone")){
    var prog=L.windowEchoProgress?L.windowEchoProgress():0;
    setObjective("The <b>Windowward Deep</b>: light the <b>sixteen window-lamps</b> together — a lamp's light lands two windows down, and the nearest window stays dark ("+prog+" / 16 lit). Nobody is lit alone here. The lever by the door re-deals the pattern.");
  }else if(P.map==="windowdeep"&&flag("echoesWindowDone")&&!flag("windowmereBoss"))
    setObjective("The <b>Unlit</b> is awake. Stand in order, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping of the window-light.");
  else if(L.stillVerse16Ready&&L.stillVerse16Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>sixteenth verse</b> — answer in window order: above, tide, prism, gale, and the rest left with a light in the window. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — fourteenth chapter: "+activeQ.crew+" is waiting on Windowmere, at "+activeQ.resolve.label.replace("Personal XIV: ","")+". Together, as always.");
  else if(flag("stillVerse15Met")&&!flag("windowmereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>window current</b>: <b>Windowmere</b>, the twenty-fourth shore, lies in the south-east sea between Vharune and Aurelith, past the bell water — fifteenth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("windowmereVisited")&&!flag("windowmereBoss")&&P.map==="world"&&
          dist(P.x,P.y,97,101)<22)
    setObjective("<b>Windowmere</b>, the Shore of the Light in the Window: inn and windowwright's bothy north, provisions southwest, and the <b>Windowward Deep</b> below the south stones — sixteen window-lamps, each lighting two windows down.");
};
var _updatePrompt24=updatePrompt;
updatePrompt=function(){
  _updatePrompt24();
  var label=null;
  if(P.map==="windowdeep")label="The Windowward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,97,101)<16)
    label=dist(P.x,P.y,97,101.5)<8?"Windowmere":"The Windowlight Terraces";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,97,101)<16&&(!window.__shoreUp||__shoreUp("windowmere")))
    label="The Window Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"windowmere",name:"Windowmere",x:97,y:101,rx:8.5,ry:4.6,color:"#e8a13a",
     known:function(){return flag("stillVerse15Met")||flag("windowmereVisited")},
     visited:function(){return flag("windowmereVisited")},
     gate:"Fifteenth-verse water",
     desc:"The Shore of the Light in the Window, twenty-fourth shore: windowlight terraces, curtain-reed rows, Sera's inn, Caspar's windowwright's bothy, and the Windowward Deep below. Charted only once the deep has answered fifteen times; the window current opens between Vharune and Aurelith."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu24=renderMenu;
renderMenu=function(){
  _renderMenu24();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("windowmereVisited"))extra.push("Made port at <b>Windowmere</b>, the Shore of the Light in the Window — twenty-fourth shore, charted by the fifteenth verse.");
    if(flag("echoesWindowDone"))extra.push("Lit the <b>sixteen window-lamps</b> of the Windowward Deep together, window to window, two at a time — every light lands two windows down, with a light in the window.");
    if(flag("windowmereBoss"))extra.push("Silenced <b>the Unlit</b> below Windowmere. The chord, heard in the keeping of the window-light.");
    if(hasOrb24("window"))extra.push("Claimed the <b>Window Orb</b>, a sixteenth keeping in a stone.");
    var l9=L.leave15Count?L.leave15Count():0;
    if(l9)extra.push("Crew shore leave, <b>chapter fifteen</b>: "+l9+" / 6 afternoons. Six berths, fifteen chapters, supper witnessed.");
    var p8=L.personal14Count?L.personal14Count():0;
    if(p8)extra.push("Crew personal quests, <b>fourteenth chapters</b>: "+p8+" / 5 matters. Six berths, thirteen chapters, supper witnessed.");
    var rc7=L.rematch13Count?L.rematch13Count():0;
    if(flag("rematch13LadderDone"))extra.push("Beat the <b>whole rival roster a thirteenth time</b> in the thirteenth rematch season — the Thirteenth Season Pennant flies.");
    else if(rc7)extra.push("Thirteenth rematch season: "+rc7+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch12LadderDone"))extra.push("The <b>thirteenth rematch season</b> is uncovered — every rival on the board wants a thirteenth season, in order.");
    if(flag("stillVerse16Met"))extra.push("Answered <b>Leviathan</b> a sixteenth time, in window order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse15Met")&&!flag("windowmereVisited"))
      undertakings.push("Sail the <b>window current</b> in the south-east water between Vharune and Aurelith to <b>Windowmere</b>, the twenty-fourth shore — fifteenth-verse water.");
    else if(!flag("stillVerse15Met")&&ngCycle24()>=13)
      undertakings.push("Maren's window-lit margin in the south-east water between Vharune and Aurelith is blank, for now. Some shores are charted only once the deep has <b>answered fourteen times</b>.");
    if(flag("windowmereVisited")&&!flag("windowmereBoss"))
      undertakings.push("Light the <b>sixteen window-lamps</b> below Windowmere together and face the <b>Unlit</b> — eat first. Sera's rule.");
    if(L.shoreLeave15){
      var open9=L.shoreLeave15.filter(function(sl){return !flag("leave15_"+sl.id)});
      if(open9.length&&l9>0)
        undertakings.push("Crew shore leave, <b>chapter fifteen</b>, waits: "+
          open9.map(function(sl){return sl.label.replace("Shore leave XV: ","")}).join(", ")+".");
      else if(open9.length&&flag("windowmereVisited"))
        undertakings.push("Crew shore leave, <b>chapter fifteen</b>, waits across the shores — Wren and the full crew on Windowmere, Maren and Odessa on Homemere, Tova on Latermere, Briony on Welcomemere. Chapter thirteen first, each of them.");
    }
    if(L.personalQuests14){
      var open8=L.personalQuests14.filter(function(q){
        var st=L.personal14Stage?L.personal14Stage(q.id):0;
        return st<(q.id==="odessa"?20:26)});
      var begun8=L.personalQuests14.filter(function(q){
        var st=L.personal14Stage?L.personal14Stage(q.id):0;
        return st===(q.id==="odessa"?21:27)});
      if(begun8.length)
        undertakings.push("Crew personal quests, <b>fourteenth chapters</b>, begun: "+
          begun8.map(function(q){return q.title+" — resolving on Windowmere"}).join(", ")+".");
      else if(open8.length&&flag("windowmereVisited"))
        undertakings.push("Crew personal quests, <b>fourteenth chapters</b>, wait on Homemere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Windowmere. Thirteenth chapters first, each of them.");
    }
    if(flag("rematch12LadderDone")&&!flag("rematch13LadderDone")&&L.rematch13Ladder){
      var nextRung=L.rematch13Ladder[rc7];
      if(nextRung)undertakings.push("Race the <b>thirteenth rematch season</b> — rung "+(rc7+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Homemere, and Windowmere. Eat first. House rule.");
    }
    if(L.stillVerse16Ready&&L.stillVerse16Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>sixteenth verse</b> — answer in window order — above, tide, prism, gale — rest left with a light in the window. Answer, don't threaten.");
    else if(ngCycle24()>=15&&flag("stillVerse15Met")&&!flag("stillVerse16Met"))
      undertakings.push("The <b>sixteenth verse</b> waits on a sixteenth listening: whole chord, fifteenth verse answered again, Unlit silenced — then the Still Water, in window order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("windowmereBoss"))bits.push("The Unlit, silenced.");
    else if(flag("windowmereVisited"))bits.push("Windowmere, twenty-fourth shore, charted.");
    if(L.leave15Count&&L.leave15Count()>0)
      bits.push("Shore leave chapter fifteen: "+L.leave15Count()+" / 6 afternoons.");
    if(L.personal14Count&&L.personal14Count()>0)
      bits.push("Personal fourteenth chapters: "+L.personal14Count()+" / 5 matters.");
    if(flag("rematch13LadderDone"))bits.push("Champion of the thirteenth season, Pell to Odessa herself, eleven times over.");
    else if(L.rematch13Count&&L.rematch13Count()>0)
      bits.push("Thirteenth rematch season: "+L.rematch13Count()+" / 7 rungs beaten.");
    if(flag("stillVerse16Met"))bits.push("Leviathan answered sixteen times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD24=updateHUD;
updateHUD=function(){
  _updateHUD24();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="windowdeep"&&!flag("echoesWindowDone")&&L.windowEchoProgress){
    extra="Window-lanterns "+L.windowEchoProgress()+" / 15 lit";
  }else if(L.stillVerse16Ready&&L.stillVerse16Ready()&&P.mode==="sail")
    extra="The sixteenth verse waits";
  else if(flag("rematch12LadderDone")&&L.rematch13Count&&
          L.rematch13Count()<7&&P.mode==="sail")
    extra="Thirteenth season rung "+(L.rematch13Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: windowlight terrace, echoes, boards -------- */
function drawBoard24(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(21,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#274a5e");
  R(bx-21,by-54,40,24,"#f4f6fc");
  ctx.strokeStyle="#e8a13a";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#f2b84a";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#274a5e";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire24(x,y,t){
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
function drawEchoes24(t){
  var mask=L.windowEchoMask?L.windowEchoMask():0;
  var rung={};
  for(var k=0;k<16;k++)rung[k]=!!(mask&(1<<k));
  if(flag("echoesWindowDone"))for(var m=0;m<16;m++)rung[m]=true;
  var echoes=L.windowEchoes||[];
  var baseY=20.7*TILE;
  ell(21*TILE,baseY+10,10.4*TILE,.7*TILE,"rgba(16,24,54,.4)");
  echoes.forEach(function(b,i){
    var x=b.x*TILE;
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    /* window-lamp windowglass on its stand, brighter once lit two windows down */
    ell(x,baseY+4,21,7,"rgba(90,84,104,.95)");
    R(x-3,baseY-14,6,18,"#6e4a2c");
    ctx.fillStyle=lit?"#f2b84a":"#274a5e";ctx.beginPath();
    ctx.moveTo(x,baseY-46+bob);
    ctx.quadraticCurveTo(x+14,baseY-42+bob,x+15,baseY-22+bob);
    ctx.lineTo(x-15,baseY-22+bob);
    ctx.quadraticCurveTo(x-14,baseY-42+bob,x,baseY-46+bob);
    ctx.closePath();ctx.fill();
    ctx.fillStyle=lit?"#d8f2e8":"#e8a13a";ctx.beginPath();
    ctx.moveTo(x,baseY-42+bob);
    ctx.quadraticCurveTo(x+10,baseY-39+bob,x+11,baseY-25+bob);
    ctx.lineTo(x-11,baseY-25+bob);
    ctx.quadraticCurveTo(x-10,baseY-39+bob,x,baseY-42+bob);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle=lit?"#2a7a6e":"#2a5e6e";ctx.lineWidth=1.8;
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
var _render24=render;
render=function(t){
  _render24(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness24();
  if(P.map==="world"){
    if((dist(P.x,P.y,97,101)<38||dist(ship.x,ship.y,97,101)<38)&&(!window.__shoreUp||__shoreUp("windowmere"))){
      var tintA=1-dark*.45;
      for(var gy=97;gy<106;gy++)for(var gx=88;gx<106;gx++){
        var ex=(gx+.5-14)/8.5,ey=(gy+.5-70)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,184,74,"+(.3*tintA).toFixed(3)+")");
      }
      ell(90*TILE,99.8*TILE,1.5*TILE,.7*TILE,"rgba(46,56,102,.8)");
      ell(90*TILE,99.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(102*TILE,104.2*TILE,1.3*TILE,.6*TILE,"rgba(46,56,102,.8)");
      ell(102*TILE,104.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.windowmere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(138,216,242,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#fff3d8");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#f2b84a");
      });
      ROCKS.forEach(function(rk){
        if(!rk.windowmere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(184,90,138,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(253,238,244,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,96.5,104.4);
      drawTerraceFire24(99.5,103.5,t);
      drawPortal(104.5,101.5,t);
      [[101,102],[100,103],[101,103]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#274a5e");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#f2b84a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#fff3d8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(91+bi*4)*TILE,by0=(101.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#e8a13a","#f2b84a","#ffd98a","#2a5e6e"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard24(103.5,99.5,t,"REGATTA");
      drawBoard24(104.5,103.5,t,"SEASON");
      drawBoard24(102.5,104.5,t,"REMATCH XIII");
    }
    if(dist(P.x,P.y,19.5,70.5)<30)drawPortal(19.5,70.5,t);
    if(dist(P.x,P.y,59.5,59.5)<30){
      0;
      if(flag("rematch12LadderDone")&&L.rematch13Count&&L.rematch13Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch13Label="TWELFTH SEASON · RUNG "+(L.rematch13Count()+1)+" / 7";
        ctx.strokeText(rematch13Label,64*TILE,56.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch13Label,64*TILE,56.2*TILE);
      }
    }
    if(dist(P.x,P.y,19.5,73.5)<30)drawBoard24(19.5,73.5,t,"REMATCH XIII");
    /* shore leave chapter fifteen: a warm light where an afternoon waits */
    if(L.shoreLeave15){
      L.shoreLeave15.forEach(function(sl){
        if(flag("leave15_"+sl.id))return;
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
    /* personal fourteenth chapters: a warm light where a choice waits */
    if(L.personalQuests14){
      L.personalQuests14.forEach(function(q){
        var st=L.personal14Stage?L.personal14Stage(q.id):0;
        var begun=q.id==="odessa"?21:27,done=q.id==="odessa"?22:28,need=q.id==="odessa"?20:26;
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
    /* the sixteenth verse: four rings and the rest left open over still water */
    var verse12=L.stillVerse16State?L.stillVerse16State():null;
    if(L.stillWater&&(verse12||(L.stillVerse16Ready&&L.stillVerse16Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<15;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(255,184,74,"+(0.55-ring*.035)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, with a light in the window */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse12){
        var noteColors=["#ffd98a","#3aa8d8","#b8e8e2","#e8a13a"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/15);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="windowdeep"){
    drawEchoes24(t);
    var nova=L.nova24State?L.nova24State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(255,184,74,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(255,184,74,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="windowdeep"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally24=L.ally24State?L.ally24State():null;
  if(ally24&&P.mode==="foot"){
    drawPerson(ally24.x,ally24.y,ally24.look,ally24.dir,ally24.walkPh,ally24.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally24.x*TILE,(ally24.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally24.x*TILE,(ally24.y-2.1)*TILE);
  }
};
var _drawTideclamp24=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp24(e,t);
  if(e.kind!=="windowclamp"&&e.kind!=="windowbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#e8a13a";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-21*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#fff3d8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith24=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unlit"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith24(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#e8a13a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#fff3d8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#e8a13a";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#e8a13a");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith24(e,t);
  if(e.kind!=="windowwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#e8a13a";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(16,24,54,.45)");
};
L.version="wick-expansion-24";
})();
