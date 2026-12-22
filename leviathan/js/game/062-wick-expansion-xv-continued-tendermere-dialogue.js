/* Wick Expansion XV, continued — Tendermere dialogue, objectives,
   chart, menu & journal, HUD, and drawing the tended shore */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb15(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness15(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle15(){return L.ngCycle?L.ngCycle():0}

/* ---------- Tendermere & old-shore dialogue ---------- */
var _talkTo15=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Mabel Thorne"){
    face();
    showDialogue("Mabel Thorne — The Sixth Verse",flag("tendermereBoss")?
      ["The hearths blaze and the terrace sleeps properly for the first time since the warmth. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the seventh hearth.",
       "Hazel writes that the bloom approves. Briar writes that the remainder approves. Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the hearth approves of all six, tended, which is the whole arrangement, really."]:
      ["Mabel Thorne. I keep the inn, the dock ledger, and the sixth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Hazel counts cups, and leave the count tended.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Hearthkeeper rehearses down there, tending. I tell them it's the hearths settling. Mostly I believe that."],
      function(){openShop("sixthVerseInn")});
    return;
  }
  if(name==="Tobin Ash"){
    face();
    showDialogue("Tobin Ash — The Hearthwright's Bothy",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; Agatha keeps the remainder; Juniper keeps the bloom; and I keep everything all five of them left tended. Tell Maren the hearth terrace misses her handwriting — the deep's is warmer, and she'll want to argue about it.",
       "Orchard-cloth, captain, and a tendermere charm. Tended, never hurried, and stronger for it."]:
      ["Tobin Ash. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom — and I keep everything all five of them left tended. Somebody has to mind what warms.",
       "The Seventh Hearth Blade is below, in the Deep, and no — I won't sell you a copy. Some things the hearths keep."],
      function(){openShop("hearthwrightsBothy")});
    return;
  }
  if(name==="Nessa Cole"){
    face();
    showDialogue("Nessa Cole — Provisions & Fisher",[
      "Nessa Cole. Provisions, potions, hearthapples from the orchard, and tended charts for the trade — Ysolt in Gulvane pays ◆285 a crate and pretends she isn't excited. I leave that in the ledger tended. She is excited.",
      "Hearthfin run copper-red off this dock — warm to the touch, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("nessa")});
    return;
  }
  if(name==="Ember Thorne"){
    face();
    showDialogue("Ember Thorne — Hearth-runner",flag("hearthsDone")?
      ["You blazed them all! Once, leave, twice, once, leave, twice, once — Mabel wrote it in the ledger margin in copper ink, which is basically a proclamation. The Hearthkeeper stood up, though. I saw the light change. Don't tell Mabel I saw that either."]:
      ["I'm Ember. I run hearth errands for Mabel when the light is right, which is always, because the light here has a schedule and no gardener. Tobin is my uncle. He says the hearths are a lock the tended shore picks.",
       "Ember, blazing, ember, cold, blazing, ember, cold — that's how they stand, every listening. Touch west once, leave west-middle, middle twice, center once, leave east-middle, east-near twice, east once, any order, and all seven blaze at once. When they do, something below stands up. Don't tell Mabel I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("tendermereVisited")&&!flag("tomasTendermere")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasTendermere");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the warmth — same G, tended verse. Machinery notices a fifteenth shore, and this one's the seventh hearth, in home waters.",
      "Tended charts in the hold, hearths that cool their neighbors, a Hearthkeeper below the terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the warmth."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb15("hearth")&&!flag("ysoltTendermere")){
    face();setFlag("ysoltTendermere");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Hearth Orb — a seventh hearth in a stone, humming in G and below G and tended all at once. I am not jealous. I am merely... taking notes at speed, in copper ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in tended order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Hazel Lowen"&&flag("tendermereVisited")&&!flag("hazelTendermere")){
    face();setFlag("hazelTendermere");
    showDialogue("Hazel Lowen — The Fifth Verse",[
      "Fifteen shores, captain, and a door between bloom and hearth on my south terrace. Mabel writes that the hearth approves of the bloom. I wrote back that the bloom approves of the hearth, exactly as it grows. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the fifth verse. The good prices, for a crew the deep leaves tended."],
      function(){openShop("fifthVerseInn")});
    return;
  }
  if(name==="Juniper Solace"&&flag("tendermereVisited")&&!flag("juniperTendermere")){
    face();setFlag("juniperTendermere");
    showDialogue("Juniper Solace — The Tender's Loft",[
      "Tobin keeps what I leave tended now, captain, in copper ink, with opinions. I mind the bloom, he minds the hearth, Agatha minds the remainder, Prudence minds the revision, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes six of us and the deep.",
      "Blossom-cloth, captain, and a bloomfall charm. Tended, never pruned. Tobin's orchard-cloth is warmer, and I shall deny saying so in writing."],
      function(){openShop("tendersLoft")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch4LadderDone")&&!flag("odessaRematch4Talk")){
    face();setFlag("odessaRematch4Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the fourth season, Gullwing — Pell to me, herself, every rung in order, four times over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and four rematch seasons lost by a bootlace — and here we both are, past the end of the chart seven times over.",
      "Shore leave on the Tendermere green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Tended."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch3LadderDone")&&
     L.rematch4Count&&L.rematch4Count()<7&&!flag("odessaRematch4ReadyTalk")){
    face();setFlag("odessaRematch4ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a fourth season, Gullwing, and I go last, obviously, on tended water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Bloomfall dock, and Tendermere.",
      "Eat first. House rule travels to fourth seasons, too. Then canvas, captain — properly, seven more times."]);
    return;
  }
  _talkTo15(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective15=updateObjective;
updateObjective=function(){
  _updateObjective15();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests5||[]).forEach(function(q){
    var st=L.personal5Stage?L.personal5Stage(q.id):0;
    var begun=q.id==="odessa"?3:9;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="hearthward"&&!flag("hearthsDone")){
    var stages=L.hearthStages?L.hearthStages():[1,2,1,0,2,1,0];
    var lit=stages.filter(function(s){return s===2}).length;
    setObjective("The <b>Hearthward Deep</b>: blaze all <b>seven hearths</b> at once — touching one warms it and cools both its neighbors ("+lit+" / 7 blazing). Ember swears once, leave, twice, once, leave, twice, once. The lever by the door resets the seventh hearth.");
  }else if(P.map==="hearthward"&&flag("hearthsDone")&&!flag("tendermereBoss"))
    setObjective("The <b>Hearthkeeper</b> is awake. Stand true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the warmth.");
  else if(L.stillVerse7Ready&&L.stillVerse7Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>seventh verse</b> — answer in tended order: above, prism, gale, tide, and the rest left tended. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — fifth chapter: "+activeQ.crew+" is waiting on Tendermere, at "+activeQ.resolve.label.replace("Personal V: ","")+". Together, as always.");
  else if(flag("stillVerse6Met")&&!flag("tendermereVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>tended current</b>: <b>Tendermere</b>, the fifteenth shore, lies in the middle sea south of Gulvane between home and the east light — sixth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("tendermereVisited")&&!flag("tendermereBoss")&&P.map==="world"&&
          dist(P.x,P.y,72,72)<22)
    setObjective("<b>Tendermere</b>, the Tended Shore: inn and hearthwright's bothy north, provisions southeast, and the <b>Hearthward Deep</b> below the south stones — seven hearths, touching one cools its neighbors.");
};
var _updatePrompt15=updatePrompt;
updatePrompt=function(){
  _updatePrompt15();
  var label=null;
  if(P.map==="hearthward")label="The Hearthward Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,72,72)<16)
    label=dist(P.x,P.y,72,72.5)<8?"Tendermere":"The Hearth Terrace";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,72,72)<16&&(!window.__shoreUp||__shoreUp("tendermere")))
    label="The Tended Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"tendermere",name:"Tendermere",x:72,y:72,rx:9,ry:4.6,color:"#e87a3a",
     known:function(){return flag("stillVerse6Met")||flag("tendermereVisited")},
     visited:function(){return flag("tendermereVisited")},
     gate:"Sixth-verse water",
     desc:"The Tended Shore, fifteenth shore: hearth terraces, orchard rows, Mabel's inn, Tobin's hearthwright's bothy, and the Hearthward Deep below. Charted only once the deep has answered six times; the tended current opens in the middle sea."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu15=renderMenu;
renderMenu=function(){
  _renderMenu15();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("tendermereVisited"))extra.push("Made port at <b>Tendermere</b>, the Tended Shore — fifteenth shore, charted by the sixth verse.");
    if(flag("hearthsDone"))extra.push("Blazed the <b>seven hearths</b> of the Hearthward Deep all at once — west to east, tended.");
    if(flag("tendermereBoss"))extra.push("Silenced <b>the Hearthkeeper</b> below Tendermere. The chord, heard in the warmth.");
    if(hasOrb15("hearth"))extra.push("Claimed the <b>Hearth Orb</b>, a seventh hearth in a stone.");
    var l6=L.leave6Count?L.leave6Count():0;
    if(l6)extra.push("Crew shore leave, <b>chapter six</b>: "+l6+" / 6 afternoons. Six berths, six chapters, supper witnessed.");
    var p5=L.personal5Count?L.personal5Count():0;
    if(p5)extra.push("Crew personal quests, <b>fifth chapters</b>: "+p5+" / 5 matters. Six berths, five chapters, supper witnessed.");
    var rc4=L.rematch4Count?L.rematch4Count():0;
    if(flag("rematch4LadderDone"))extra.push("Beat the <b>whole rival roster a fourth time</b> in the fourth rematch season — the Fourth Season Pennant flies.");
    else if(rc4)extra.push("Fourth rematch season: "+rc4+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematch3LadderDone"))extra.push("The <b>fourth rematch season</b> is uncovered — every rival on the board wants a fourth season, in order.");
    if(flag("stillVerse7Met"))extra.push("Answered <b>Leviathan</b> a seventh time, in tended order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse6Met")&&!flag("tendermereVisited"))
      undertakings.push("Sail the <b>tended current</b> in the middle sea to <b>Tendermere</b>, the fifteenth shore — sixth-verse water.");
    else if(!flag("stillVerse6Met")&&ngCycle15()>=5)
      undertakings.push("Maren's tended margin in the middle sea is blank, for now. Some shores are charted only once the deep has <b>answered six times</b>.");
    if(flag("tendermereVisited")&&!flag("tendermereBoss"))
      undertakings.push("Blaze the <b>seven hearths</b> below Tendermere all at once and face the <b>Hearthkeeper</b> — eat first. Mabel's rule.");
    if(L.shoreLeave6){
      var open6=L.shoreLeave6.filter(function(sl){return !flag("leave6_"+sl.id)});
      if(open6.length&&l6>0)
        undertakings.push("Crew shore leave, <b>chapter six</b>, waits: "+
          open6.map(function(sl){return sl.label.replace("Shore leave VI: ","")}).join(", ")+".");
      else if(open6.length&&flag("tendermereVisited"))
        undertakings.push("Crew shore leave, <b>chapter six</b>, waits across the shores — Wren and the full crew on Tendermere, Maren and Odessa on Bloomfall, Tova on Remainder, Briony on Errata. Chapter five first, each of them.");
    }
    if(L.personalQuests5){
      var open5=L.personalQuests5.filter(function(q){
        var st=L.personal5Stage?L.personal5Stage(q.id):0;
        return st<(q.id==="odessa"?4:10)});
      var begun5=L.personalQuests5.filter(function(q){
        var st=L.personal5Stage?L.personal5Stage(q.id):0;
        return st===(q.id==="odessa"?3:9)});
      if(begun5.length)
        undertakings.push("Crew personal quests, <b>fifth chapters</b>, begun: "+
          begun5.map(function(q){return q.title+" — resolving on Tendermere"}).join(", ")+".");
      else if(open5.length&&flag("tendermereVisited"))
        undertakings.push("Crew personal quests, <b>fifth chapters</b>, wait on Bloomfall — Wren, Maren, Tova, Briony, and Odessa, each resolving on Tendermere. Fourth chapters first, each of them.");
    }
    if(flag("rematch3LadderDone")&&!flag("rematch4LadderDone")&&L.rematch4Ladder){
      var nextRung=L.rematch4Ladder[rc4];
      if(nextRung)undertakings.push("Race the <b>fourth rematch season</b> — rung "+(rc4+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Bloomfall dock, and Tendermere. Eat first. House rule.");
    }
    if(L.stillVerse7Ready&&L.stillVerse7Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>seventh verse</b> — answer in tended order, above first, rest left tended. Answer, don't threaten.");
    else if(ngCycle15()>=6&&flag("stillVerse6Met")&&!flag("stillVerse7Met"))
      undertakings.push("The <b>seventh verse</b> waits on a seventh listening: whole chord, sixth verse answered again, Hearthkeeper silenced — then the Still Water, in tended order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("tendermereBoss"))bits.push("The Hearthkeeper, silenced.");
    else if(flag("tendermereVisited"))bits.push("Tendermere, fifteenth shore, charted.");
    if(L.leave6Count&&L.leave6Count()>0)
      bits.push("Shore leave chapter six: "+L.leave6Count()+" / 6 afternoons.");
    if(L.personal5Count&&L.personal5Count()>0)
      bits.push("Personal fifth chapters: "+L.personal5Count()+" / 5 matters.");
    if(flag("rematch4LadderDone"))bits.push("Champion of the fourth season, Pell to Odessa herself, four times over.");
    else if(L.rematch4Count&&L.rematch4Count()>0)
      bits.push("Fourth rematch season: "+L.rematch4Count()+" / 7 rungs beaten.");
    if(flag("stillVerse7Met"))bits.push("Leviathan answered seven times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD15=updateHUD;
updateHUD=function(){
  _updateHUD15();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="hearthward"&&!flag("hearthsDone")&&L.hearthStages){
    var stages=L.hearthStages();
    var lit=stages.filter(function(s){return s===2}).length;
    extra="Hearths "+lit+" / 7 blazing";
  }else if(L.stillVerse7Ready&&L.stillVerse7Ready()&&P.mode==="sail")
    extra="The seventh verse waits";
  else if(flag("rematch3LadderDone")&&L.rematch4Count&&
          L.rematch4Count()<7&&P.mode==="sail")
    extra="Fourth season rung "+(L.rematch4Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: hearth terrace, hearths, boards --------- */
function drawBoard15(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#6e2e14");
  R(bx-20,by-54,40,24,"#fff6e8");
  ctx.strokeStyle="#e87a3a";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#e87a3a";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#6e2e14";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire15(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,20,6,"rgba(20,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9a8a7a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#d84a3a";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawHearths15(t){
  var stages=L.hearthStages?L.hearthStages():[1,2,1,0,2,1,0];
  var hearths=L.hearths||[];
  var baseY=21.2*TILE;
  ell(21*TILE,baseY+10,8.6*TILE,.7*TILE,"rgba(40,16,8,.4)");
  hearths.forEach(function(h,i){
    var x=h.x*TILE;
    var stage=stages[i];
    var sway=Math.sin(t*1.4+i)*2;
    /* tended hearth: stone ring, warmer as it wakes */
    ell(x,baseY+2,26,10,"rgba(90,74,64,.95)");
    ell(x,baseY-2,22,8,stage===2?"rgba(232,122,58,.95)":stage===1?"rgba(184,90,46,.95)":"rgba(110,94,84,.95)");
    if(stage>=1){
      var fh=stage===2?34:18;
      ctx.fillStyle=stage===2?"#e87a3a":"#d86a3a";ctx.beginPath();
      ctx.moveTo(x-11,baseY-4);
      ctx.quadraticCurveTo(x-5,baseY-fh+sway,x,baseY-fh-10+sway);
      ctx.quadraticCurveTo(x+6,baseY-fh-sway,x+11,baseY-4);
      ctx.closePath();ctx.fill();
      ctx.fillStyle="#ffd98a";ctx.beginPath();
      ctx.moveTo(x-5.5,baseY-4);
      ctx.quadraticCurveTo(x,baseY-fh*.62+sway,x+5.5,baseY-4);
      ctx.closePath();ctx.fill();
    }else{
      circ(x-8,baseY-6,3,"#8a7a6a");circ(x+2,baseY-8,3,"#6e5e4e");circ(x+10,baseY-5,3,"#8a7a6a");
    }
    if(stage===2){
      for(var f=0;f<7;f++){
        var fa=f/7*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*16,baseY-18+Math.sin(fa)*10,3.4,h.color);
        circ(x+Math.cos(fa)*16-1,baseY-19+Math.sin(fa)*10,1.3,"#ffffff");
      }
      var g=ctx.createRadialGradient(x,baseY-18,2,x,baseY-18,42);
      g.addColorStop(0,"rgba(247,201,138,.55)");
      g.addColorStop(1,"rgba(247,201,138,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-18,42,0,6.283);ctx.fill();
    }
    ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=stage===2?"#ffe8c8":stage===1?"#f7c98a":"#c8b8a8";
    ctx.fillText(h.name.toUpperCase()+" · "+["COLD","EMBER","BLAZING"][stage],x,baseY+24);
  });
}
var _render15=render;
render=function(t){
  _render15(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness15();
  if(P.map==="world"){
    if((dist(P.x,P.y,72,72)<38||dist(ship.x,ship.y,72,72)<38)&&(!window.__shoreUp||__shoreUp("tendermere"))){
      var tintA=1-dark*.45;
      for(var gy=68;gy<77;gy++)for(var gx=64;gx<82;gx++){
        var ex=(gx+.5-72)/9,ey=(gy+.5-72)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(232,122,58,"+(.3*tintA).toFixed(3)+")");
      }
      ell(79*TILE,70.8*TILE,1.5*TILE,.7*TILE,"rgba(110,46,20,.75)");
      ell(79*TILE,70.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(67*TILE,75.2*TILE,1.3*TILE,.6*TILE,"rgba(110,46,20,.75)");
      ell(67*TILE,75.2*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.tendermere)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(216,74,58,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#f7c98a");
        circ(tx-7*tr.s,ty-48*tr.s,2.6,"#d84a3a");
      });
      ROCKS.forEach(function(rk){
        if(!rk.tendermere)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(184,90,46,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(247,201,138,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,72.5,75.4);
      drawTerraceFire15(69.5,74.5,t);
      drawPortal(80.5,72.5,t);
      [[67,73],[68,74],[67,74]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#6e2e14");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#d84a3a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#f7c98a");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(67+bi*4)*TILE,by0=(72.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#e87a3a","#f2b84a","#d84a3a","#2a9d8f"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard15(65.5,70.5,t,"REGATTA");
      drawBoard15(64.5,74.5,t,"SEASON");
      drawBoard15(66.5,75.5,t,"REMATCH IV");
    }
    if(dist(P.x,P.y,137.5,44.5)<30)drawPortal(137.5,44.5,t);
    if(dist(P.x,P.y,61.5,59.5)<30){
      0;
      if(flag("rematch3LadderDone")&&L.rematch4Count&&L.rematch4Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch4Label="FOURTH SEASON · RUNG "+(L.rematch4Count()+1)+" / 7";
        ctx.strokeText(rematch4Label,64*TILE,56.2*TILE);
        ctx.fillStyle="#ffe8c8";
        ctx.fillText(rematch4Label,64*TILE,56.2*TILE);
      }
    }
    if(dist(P.x,P.y,135.5,44.5)<30)drawBoard15(135.5,44.5,t,"REMATCH IV");
    /* shore leave chapter six: a warm light where an afternoon waits */
    if(L.shoreLeave6){
      L.shoreLeave6.forEach(function(sl){
        if(flag("leave6_"+sl.id))return;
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
    /* personal fifth chapters: a warm light where a choice waits */
    if(L.personalQuests5){
      L.personalQuests5.forEach(function(q){
        var st=L.personal5Stage?L.personal5Stage(q.id):0;
        var begun=q.id==="odessa"?3:9,done=q.id==="odessa"?4:10,need=q.id==="odessa"?2:8;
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
    /* the seventh verse: four rings and the rest left open over still water */
    var verse7=L.stillVerse7State?L.stillVerse7State():null;
    if(L.stillWater&&(verse7||(L.stillVerse7Ready&&L.stillVerse7Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<7;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(232,122,58,"+(0.55-ring*.06)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring>=4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the rest stays open, tended */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse7){
        var noteColors=["#ffd98a","#b8e8e2","#7ad8a8","#3aa8d8"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/7);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="hearthward"){
    drawHearths15(t);
    var nova=L.nova15State?L.nova15State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(232,122,58,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(232,122,58,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="hearthward"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally15=L.ally15State?L.ally15State():null;
  if(ally15&&P.mode==="foot"){
    drawPerson(ally15.x,ally15.y,ally15.look,ally15.dir,ally15.walkPh,ally15.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally15.x*TILE,(ally15.y-2.1)*TILE);
    ctx.fillStyle="#ffe8c8";ctx.fillText("Odessa Rusk",ally15.x*TILE,(ally15.y-2.1)*TILE);
  }
};
var _drawTideclamp15=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp15(e,t);
  if(e.kind!=="hearthclamp"&&e.kind!=="hearthbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#e87a3a";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#f7c98a");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith15=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="hearthkeeper"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith15(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#e87a3a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#f7c98a";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#e87a3a";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#e87a3a");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith15(e,t);
  if(e.kind!=="hearthwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#e87a3a";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(60,26,10,.45)");
};
L.version="wick-expansion-15";
})();
