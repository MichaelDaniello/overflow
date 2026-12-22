/* Wick Expansion XVI, continued — Keptmere dialogue,
   objectives, chart, menu & journal, HUD, and drawing the
   kept shore */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb16(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness16(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle16(){return L.ngCycle?L.ngCycle():0}

/* ---------- Keptmere & old-shore dialogue ---------- */
var _talkTo16=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Berta Loom"){
    face();
    showDialogue("Berta Loom — The Seventh Verse",flag("keptmereBoss")?
      ["The nameplates stand true and the terrace sleeps properly for the first time since the keeping. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the eighth keeping.",
       "Mabel writes that the hearth approves. Hazel writes that the bloom approves. Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the keeping approves of all seven, kept, which is the whole arrangement, really."]:
      ["Berta Loom. I keep the inn, the dock ledger, and the seventh verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mabel counts cups, and leave the count kept.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Keeper rehearses down there, keeping. I tell them it's the nameplates settling. Mostly I believe that."],
      function(){openShop("seventhVerseInn")});
    return;
  }
  if(name==="Silas Quire"){
    face();
    showDialogue("Silas Quire — The Keepwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; Tobin keeps the hearth; and I keep everything all six of them left kept. Tell Maren the amber terrace misses her handwriting — the deep's is warmer, and she'll want to argue about it.",
       "Amber-cloth, captain, and a keptmere charm. Kept, never hurried, and stronger for it."]:
      ["Silas Quire. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth — and I keep everything all six of them left kept. Somebody has to mind what stays.",
       "The Eighth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the nameplates keep."],
      function(){openShop("keepwrightsBothy")});
    return;
  }
  if(name==="Tamsin Reed"){
    face();
    showDialogue("Tamsin Reed — Provisions & Fisher",[
      "Tamsin Reed. Provisions, potions, amberplums from the terrace, and kept charts for the trade — Ysolt in Gulvane pays ◆305 a crate and pretends she isn't excited. I leave that in the ledger kept. She is excited.",
      "Keptfin run amber off this dock — patient as lanterns, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("tamsin")});
    return;
  }
  if(name==="Moth Loom"){
    face();
    showDialogue("Moth Loom — Lantern-runner",flag("keepsakesDone")?
      ["You set them all true! One-two, two-four, three-six, four-eight, six-seven, seven-eight — Berta wrote it in the ledger margin in amber ink, which is basically a proclamation. The Keeper stood up, though. I saw the light change. Don't tell Berta I saw that either."]:
      ["I'm Moth. I run lantern errands for Berta when the light is right, which is always, because the light here has a schedule and no gardener. Silas is my uncle. He says the nameplates are a lock the kept shore picks.",
       "Margin, tide, kept, gale, above, below, dusk, prism — that's how they stand, every listening. Trade one-two, two-four, three-six, four-eight, six-seven, seven-eight, and all eight stand true at once. When they do, something below stands up. Don't tell Berta I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("keptmereVisited")&&!flag("tomasKeptmere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasKeptmere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the keeping — same G, kept verse. Machinery notices a sixteenth shore, and this one's the eighth keeping, in home waters.",
      "Kept charts in the hold, nameplates that trade stands, a Keeper below the terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the keeping."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb16("kept")&&!flag("ysoltKeptmere")){
    face();setFlag("ysoltKeptmere");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Kept Orb — an eighth keeping in a stone, humming in G and below G and kept all at once. I am not jealous. I am merely... taking notes at speed, in amber ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in kept order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Mabel Thorne"&&flag("keptmereVisited")&&!flag("mabelKeptmere")){
    face();setFlag("mabelKeptmere");
    showDialogue("Mabel Thorne — The Sixth Verse",[
      "Sixteen shores, captain, and a door between hearth and lantern on my east terrace. Berta writes that the keeping approves of the hearth. I wrote back that the hearth approves of the keeping, exactly as it warms. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the sixth verse. The good prices, for a crew the deep leaves kept."],
      function(){openShop("sixthVerseInn")});
    return;
  }
  if(name==="Tobin Ash"&&flag("keptmereVisited")&&!flag("tobinKeptmere")){
    face();setFlag("tobinKeptmere");
    showDialogue("Tobin Ash — The Hearthwright's Bothy",[
      "Silas keeps what I leave kept now, captain, in amber ink, with opinions. I mind the hearth, he minds the keeping, Juniper minds the bloom, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes seven of us and the deep.",
      "Orchard-cloth, captain, and a tendermere charm. Kept, never hurried. Silas's amber-cloth is warmer, and I shall deny saying so in writing."],
      function(){openShop("hearthwrightsBothy")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch5LadderDone")&&!flag("odessaRematch5Talk")){
    face();setFlag("odessaRematch5Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the fifth season, Gullwing — Pell to me, herself, every rung in order, five times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and five rematch seasons lost by a bootlace — and here we both are, past the end of the chart eight times over.",
      "Shore leave on the Keptmere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Kept."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch4LadderDone")&&
     L.rematch5Count&&L.rematch5Count()<7&&!flag("odessaRematch5ReadyTalk")){
    face();setFlag("odessaRematch5ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a fifth season, Gullwing, and I go last, obviously, on kept water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Tendermere dock, and Keptmere.",
      "Eat first. House rule travels to fifth seasons, too. Then canvas, captain — properly, seven more times."]);
    return;
  }
  _talkTo16(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective16=updateObjective;
updateObjective=function(){
  _updateObjective16();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests6||[]).forEach(function(q){
    var st=L.personal6Stage?L.personal6Stage(q.id):0;
    var begun=q.id==="odessa"?5:11;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="keptward"&&!flag("keepsakesDone")){
    var order=L.keepsakeOrder?L.keepsakeOrder():[];
    var lit=L.keepsakeTrueCount?L.keepsakeTrueCount(order):0;
    setObjective("The <b>Keptward Deep</b>: set all <b>eight nameplates</b> true — lift one, touch another stand, and they trade places ("+lit+" / 8 standing true). Moth swears one-two, two-four, three-six, four-eight, six-seven, seven-eight. The lever by the door resets the eighth keeping.");
  }else if(P.map==="keptward"&&flag("keepsakesDone")&&!flag("keptmereBoss"))
    setObjective("The <b>Keeper</b> is awake. Stand true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the keeping.");
  else if(L.stillVerse8Ready&&L.stillVerse8Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>eighth verse</b> — answer in kept order: tide, gale, prism, above, and the rest left kept. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — sixth chapter: "+activeQ.crew+" is waiting on Keptmere, at "+activeQ.resolve.label.replace("Personal VI: ","")+". Together, as always.");
  else if(flag("stillVerse7Met")&&!flag("keptmereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>kept current</b>: <b>Keptmere</b>, the sixteenth shore, lies in home waters between Gull's Rest and Sothmere under the south beach — seventh-verse water. Press <b>C</b> for the great chart.");
  else if(flag("keptmereVisited")&&!flag("keptmereBoss")&&P.map==="world"&&
          dist(P.x,P.y,36,62)<22)
    setObjective("<b>Keptmere</b>, the Kept Shore: inn and keepwright's bothy north, provisions southeast, and the <b>Keptward Deep</b> below the south stones — eight nameplates, trading stands true.");
};
var _updatePrompt16=updatePrompt;
updatePrompt=function(){
  _updatePrompt16();
  var label=null;
  if(P.map==="keptward")label="The Keptward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,36,62)<16)
    label=dist(P.x,P.y,36,62.5)<8?"Keptmere":"The Amber Terrace";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,36,62)<16&&(!window.__shoreUp||__shoreUp("keptmere")))
    label="The Kept Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"keptmere",name:"Keptmere",x:36,y:62,rx:9,ry:4.6,color:"#d8a03a",
     known:function(){return flag("stillVerse7Met")||flag("keptmereVisited")},
     visited:function(){return flag("keptmereVisited")},
     gate:"Seventh-verse water",
     desc:"The Kept Shore, sixteenth shore: amber terraces, lantern rows, Berta's inn, Silas's keepwright's bothy, and the Keptward Deep below. Charted only once the deep has answered seven times; the kept current opens in home waters."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu16=renderMenu;
renderMenu=function(){
  _renderMenu16();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("keptmereVisited"))extra.push("Made port at <b>Keptmere</b>, the Kept Shore — sixteenth shore, charted by the seventh verse.");
    if(flag("keepsakesDone"))extra.push("Set the <b>eight nameplates</b> of the Keptward Deep true all at once — tide to kept, kept.");
    if(flag("keptmereBoss"))extra.push("Silenced <b>the Keeper</b> below Keptmere. The chord, heard in the keeping.");
    if(hasOrb16("kept"))extra.push("Claimed the <b>Kept Orb</b>, an eighth keeping in a stone.");
    var l7=L.leave7Count?L.leave7Count():0;
    if(l7)extra.push("Crew shore leave, <b>chapter seven</b>: "+l7+" / 6 afternoons. Six berths, seven chapters, supper witnessed.");
    var p6=L.personal6Count?L.personal6Count():0;
    if(p6)extra.push("Crew personal quests, <b>sixth chapters</b>: "+p6+" / 5 matters. Six berths, six chapters, supper witnessed.");
    var rc5=L.rematch5Count?L.rematch5Count():0;
    if(flag("rematch5LadderDone"))extra.push("Beat the <b>whole rival roster a fifth time</b> in the fifth rematch season — the Fifth Season Pennant flies.");
    else if(rc5)extra.push("Fifth rematch season: "+rc5+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch4LadderDone"))extra.push("The <b>fifth rematch season</b> is uncovered — every rival on the board wants a fifth season, in order.");
    if(flag("stillVerse8Met"))extra.push("Answered <b>Leviathan</b> an eighth time, in kept order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse7Met")&&!flag("keptmereVisited"))
      undertakings.push("Sail the <b>kept current</b> in home waters to <b>Keptmere</b>, the sixteenth shore — seventh-verse water.");
    else if(!flag("stillVerse7Met")&&ngCycle16()>=6)
      undertakings.push("Maren's kept margin in home waters is blank, for now. Some shores are charted only once the deep has <b>answered seven times</b>.");
    if(flag("keptmereVisited")&&!flag("keptmereBoss"))
      undertakings.push("Set the <b>eight nameplates</b> below Keptmere true all at once and face the <b>Keeper</b> — eat first. Berta's rule.");
    if(L.shoreLeave7){
      var open7=L.shoreLeave7.filter(function(sl){return !flag("leave7_"+sl.id)});
      if(open7.length&&l7>0)
        undertakings.push("Crew shore leave, <b>chapter seven</b>, waits: "+
          open7.map(function(sl){return sl.label.replace("Shore leave VII: ","")}).join(", ")+".");
      else if(open7.length&&flag("keptmereVisited"))
        undertakings.push("Crew shore leave, <b>chapter seven</b>, waits across the shores — Wren and the full crew on Keptmere, Maren and Odessa on Tendermere, Tova on Bloomfall, Briony on Remainder. Chapter six first, each of them.");
    }
    if(L.personalQuests6){
      var open6=L.personalQuests6.filter(function(q){
        var st=L.personal6Stage?L.personal6Stage(q.id):0;
        return st<(q.id==="odessa"?6:12)});
      var begun6=L.personalQuests6.filter(function(q){
        var st=L.personal6Stage?L.personal6Stage(q.id):0;
        return st===(q.id==="odessa"?5:11)});
      if(begun6.length)
        undertakings.push("Crew personal quests, <b>sixth chapters</b>, begun: "+
          begun6.map(function(q){return q.title+" — resolving on Keptmere"}).join(", ")+".");
      else if(open6.length&&flag("keptmereVisited"))
        undertakings.push("Crew personal quests, <b>sixth chapters</b>, wait on Tendermere — Wren, Maren, Tova, Briony, and Odessa, each resolving on Keptmere. Fifth chapters first, each of them.");
    }
    if(flag("rematch4LadderDone")&&!flag("rematch5LadderDone")&&L.rematch5Ladder){
      var nextRung=L.rematch5Ladder[rc5];
      if(nextRung)undertakings.push("Race the <b>fifth rematch season</b> — rung "+(rc5+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Tendermere dock, and Keptmere. Eat first. House rule.");
    }
    if(L.stillVerse8Ready&&L.stillVerse8Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>eighth verse</b> — answer in kept order, tide first, rest left kept. Answer, don't threaten.");
    else if(ngCycle16()>=7&&flag("stillVerse7Met")&&!flag("stillVerse8Met"))
      undertakings.push("The <b>eighth verse</b> waits on an eighth listening: whole chord, seventh verse answered again, Keeper silenced — then the Still Water, in kept order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("keptmereBoss"))bits.push("The Keeper, silenced.");
    else if(flag("keptmereVisited"))bits.push("Keptmere, sixteenth shore, charted.");
    if(L.leave7Count&&L.leave7Count()>0)
      bits.push("Shore leave chapter seven: "+L.leave7Count()+" / 6 afternoons.");
    if(L.personal6Count&&L.personal6Count()>0)
      bits.push("Personal sixth chapters: "+L.personal6Count()+" / 5 matters.");
    if(flag("rematch5LadderDone"))bits.push("Champion of the fifth season, Pell to Odessa herself, five times over.");
    else if(L.rematch5Count&&L.rematch5Count()>0)
      bits.push("Fifth rematch season: "+L.rematch5Count()+" / 7 rungs beaten.");
    if(flag("stillVerse8Met"))bits.push("Leviathan answered eight times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD16=updateHUD;
updateHUD=function(){
  _updateHUD16();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="keptward"&&!flag("keepsakesDone")&&L.keepsakeOrder){
    var order=L.keepsakeOrder();
    var lit=L.keepsakeTrueCount?L.keepsakeTrueCount(order):0;
    extra="Nameplates "+lit+" / 8 standing true";
  }else if(L.stillVerse8Ready&&L.stillVerse8Ready()&&P.mode==="sail")
    extra="The eighth verse waits";
  else if(flag("rematch4LadderDone")&&L.rematch5Count&&
          L.rematch5Count()<7&&P.mode==="sail")
    extra="Fifth season rung "+(L.rematch5Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: amber terrace, nameplates, boards ------ */
function drawBoard16(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#5e3a14");
  R(bx-20,by-54,40,24,"#fff6e8");
  ctx.strokeStyle="#d8a03a";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#d8a03a";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e3a14";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire16(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,20,6,"rgba(20,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9a8a7a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#c86a2a";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawKeepsakes16(t){
  var order=L.keepsakeOrder?L.keepsakeOrder():[];
  var keepsakes=L.keepsakes||[];
  var lift=Math.round(num("#keptLift"));
  var baseY=20.7*TILE;
  ell(21.5*TILE,baseY+10,9.4*TILE,.7*TILE,"rgba(40,26,8,.4)");
  keepsakes.forEach(function(k,i){
    var x=k.x*TILE;
    var plate=keepsakes.filter(function(p){return p.id===order[i]})[0]||k;
    var trueHere=order[i]===k.id;
    var lifted=lift===i+1;
    var bob=lifted?Math.sin(t*3+i)*3-10:Math.sin(t*1.4+i)*1.5;
    /* kept nameplate on its stand, brighter standing true */
    ell(x,baseY+4,24,9,"rgba(90,74,64,.95)");
    R(x-3,baseY-16,6,20,"#6e4a2c");
    R(x-19,baseY-44+bob,38,30,trueHere?"#d8a03a":"#5e3a14");
    R(x-16,baseY-41+bob,32,24,plate.color);
    circ(x,baseY-32+bob,6,"rgba(255,248,230,.92)");
    circ(x-2,baseY-34+bob,2,"#ffffff");
    if(trueHere||lifted){
      for(var f=0;f<6;f++){
        var fa=f/6*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*18,baseY-30+bob+Math.sin(fa)*12,3,plate.color);
        circ(x+Math.cos(fa)*18-1,baseY-31+bob+Math.sin(fa)*12,1.2,"#ffffff");
      }
      var g=ctx.createRadialGradient(x,baseY-30+bob,2,x,baseY-30+bob,40);
      g.addColorStop(0,lifted?"rgba(255,232,200,.6)":"rgba(242,217,138,.5)");
      g.addColorStop(1,"rgba(242,217,138,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-30+bob,40,0,6.283);ctx.fill();
    }
    ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=trueHere?"#ffe8c8":"#e8d8b8";
    ctx.fillText((i+1)+" · "+plate.name.toUpperCase(),x,baseY+24);
  });
}
var _render16=render;
render=function(t){
  _render16(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness16();
  if(P.map==="world"){
    if((dist(P.x,P.y,36,62)<38||dist(ship.x,ship.y,36,62)<38)&&(!window.__shoreUp||__shoreUp("keptmere"))){
      var tintA=1-dark*.45;
      for(var gy=58;gy<67;gy++)for(var gx=28;gx<46;gx++){
        var ex=(gx+.5-36)/9,ey=(gy+.5-62)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(216,160,58,"+(.3*tintA).toFixed(3)+")");
      }
      ell(43*TILE,60.8*TILE,1.5*TILE,.7*TILE,"rgba(94,58,20,.75)");
      ell(43*TILE,60.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(31*TILE,65.2*TILE,1.3*TILE,.6*TILE,"rgba(94,58,20,.75)");
      ell(31*TILE,65.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.keptmere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(200,106,42,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#f2d98a");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#c86a2a");
      });
      ROCKS.forEach(function(rk){
        if(!rk.keptmere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(168,106,42,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(242,217,138,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,36.5,65.4);
      drawTerraceFire16(33.5,64.5,t);
      drawPortal(28.5,62.5,t);
      [[31,63],[32,64],[31,64]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#5e3a14");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#c86a2a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#f2d98a");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(31+bi*4)*TILE,by0=(62.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#d8a03a","#f2b84a","#c86a2a","#2a6e62"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard16(29.5,60.5,t,"REGATTA");
      drawBoard16(28.5,64.5,t,"SEASON");
      drawBoard16(30.5,65.5,t,"REMATCH V");
    }
    if(dist(P.x,P.y,81.5,74.5)<30)drawPortal(81.5,74.5,t);
    if(dist(P.x,P.y,60.5,59.5)<30){
      0;
      if(flag("rematch4LadderDone")&&L.rematch5Count&&L.rematch5Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch5Label="FIFTH SEASON · RUNG "+(L.rematch5Count()+1)+" / 7";
        ctx.strokeText(rematch5Label,64*TILE,56.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch5Label,64*TILE,56.2*TILE);
      }
    }
    if(dist(P.x,P.y,65.5,75.5)<30)drawBoard16(65.5,75.5,t,"REMATCH V");
    /* shore leave chapter seven: a warm light where an afternoon waits */
    if(L.shoreLeave7){
      L.shoreLeave7.forEach(function(sl){
        if(flag("leave7_"+sl.id))return;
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
    /* personal sixth chapters: a warm light where a choice waits */
    if(L.personalQuests6){
      L.personalQuests6.forEach(function(q){
        var st=L.personal6Stage?L.personal6Stage(q.id):0;
        var begun=q.id==="odessa"?5:11,done=q.id==="odessa"?6:12,need=q.id==="odessa"?4:10;
        var pt=st===begun?q.resolve:(st>=need&&st<done?q.start:null);
        if(!pt||dist(P.x,P.y,pt.x,pt.y)>30)return;
        var lx=pt.x*TILE,ly=pt.y*TILE-18+Math.sin(t*2.4+pt.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(247,217,138,.65)");
        g.addColorStop(1,"rgba(247,217,138,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#fff3d0");
      });
    }
    /* the eighth verse: four rings and the rest left open over still water */
    var verse8=L.stillVerse8State?L.stillVerse8State():null;
    if(L.stillWater&&(verse8||(L.stillVerse8Ready&&L.stillVerse8Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<8;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(216,160,58,"+(0.55-ring*.05)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, kept */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse8){
        var noteColors=["#3aa8d8","#7ad8a8","#b8e8e2","#ffd98a"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/8);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="keptward"){
    drawKeepsakes16(t);
    var nova=L.nova16State?L.nova16State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(216,160,58,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(216,160,58,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="keptward"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally16=L.ally16State?L.ally16State():null;
  if(ally16&&P.mode==="foot"){
    drawPerson(ally16.x,ally16.y,ally16.look,ally16.dir,ally16.walkPh,ally16.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally16.x*TILE,(ally16.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally16.x*TILE,(ally16.y-2.1)*TILE);
  }
};
var _drawTideclamp16=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp16(e,t);
  if(e.kind!=="keptclamp"&&e.kind!=="keptbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#d8a03a";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#f2d98a");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith16=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="keeper"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith16(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#d8a03a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#f2d98a";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#d8a03a";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#d8a03a");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith16(e,t);
  if(e.kind!=="keptwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#d8a03a";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(60,40,10,.45)");
};
L.version="wick-expansion-16";
})();
