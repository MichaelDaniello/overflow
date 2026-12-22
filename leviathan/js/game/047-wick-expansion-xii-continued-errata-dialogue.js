/* Wick Expansion XII, continued — Errata dialogue, objectives,
   chart, menu & journal, HUD, and drawing the corrected shore */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb12(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness12(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle12(){return L.ngCycle?L.ngCycle():0}

/* ---------- Errata & old-shore dialogue ---------- */
var _talkTo12=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Ivo Marr"){
    face();
    showDialogue("Ivo Marr — The Second Draft",flag("errataBoss")?
      ["The ribbons hang true and the terrace sleeps properly for the first time since the correction. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the revision.",
       "Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the correction approves of all three, which is the whole arrangement, really."]:
      ["Ivo Marr. I keep the inn, the dock ledger, and the correction, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Selene counts sunsets, and revise the count when the margin does.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Proofreader rehearses down there, revising. I tell them it's the ribbons settling. Mostly I believe that."],
      function(){openShop("secondDraft")});
    return;
  }
  if(name==="Prudence Vale"){
    face();
    showDialogue("Prudence Vale — Vale Proofworks",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; I correct what both of them were too polite to fix. Tell Maren the proof terrace misses her handwriting — the deep's is neater, and she'll want to argue about it.",
       "Proofed cloth, captain, and an errata charm. Revised four times and stronger for every revision."]:
      ["Prudence Vale. Maren charts the water her light can't reach, Willa minds the margins, and I correct what both of them were too polite to fix. Somebody has to mind the revision.",
       "The Corrected Blade is below, in the Deep, and no — I won't sell you a copy. Some things the ribbons keep."],
      function(){openShop("proofworks")});
    return;
  }
  if(name==="Oren Tallow"){
    face();
    showDialogue("Oren Tallow — Provisions & Fisher",[
      "Oren Tallow. Provisions, potions, proofberries from the terrace, and corrected charts for the trade — Ysolt in Gulvane pays ◆235 a crate and pretends she isn't excited. I correct that down in the ledger. She is excited.",
      "Erratafin run coral off this dock — striped like ribbons, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("oren")});
    return;
  }
  if(name==="Kit Sorn"){
    face();
    showDialogue("Kit Sorn — Correction-runner",flag("ribbonsDone")?
      ["You hung them true! Gold, violet, scarlet, teal — Ivo wrote it in the ledger margin in coral ink, which is basically a proclamation. The Proofreader stood up, though. I saw the light change. Don't tell Ivo I saw that either."]:
      ["I'm Kit. I run corrections for Ivo when the light is right, which is always, because the light here has a schedule and opinions. Prudence is my aunt. She says the ribbons are a lock the revision picks.",
       "Scarlet second-highest, gold lowest, teal highest, violet second-lowest — that's how they hang true, every listening. When all four stand at their heights, something below stands up. Don't tell Ivo I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("errataVisited")&&!flag("tomasErrata")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasErrata");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the correction — same G, errata verse. Machinery notices a twelfth shore, and this one's the revision.",
      "Corrected charts in the hold, ribbons that hang in order, a Proofreader below the terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the correction."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb12("errata")&&!flag("ysoltErrata")){
    face();setFlag("ysoltErrata");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Errata Orb — a correction in a stone, humming in G and below G and revision all at once. I am not jealous. I am merely... taking notes at speed, in coral ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in errata order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Hollis Fen"&&flag("errataVisited")&&!flag("hollisErrata")){
    face();setFlag("hollisErrata");
    showDialogue("Hollis Fen — The Postscript",[
      "Twelve shores, captain, and a door between margin and correction east of my terrace. Ivo writes that the correction approves of the annotation. I wrote back that the annotation approves of the correction. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the margin. The good prices, for a crew the deep corrects."],
      function(){openShop("postscript")});
    return;
  }
  if(name==="Willa Sorn"&&flag("errataVisited")&&!flag("willaErrata")){
    face();setFlag("willaErrata");
    showDialogue("Willa Sorn — Willa's Charts",[
      "Prudence corrects my margins now, captain, in coral ink, with opinions. I mind the edges, she minds the revision, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes three of us and the deep.",
      "Palimpsest, captain, and a marginalia charm. Written over three times. Corrected a fourth, if Prudence has her way."],
      function(){openShop("willa")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematchLadderDone")&&!flag("odessaRematchTalk")){
    face();setFlag("odessaRematchTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the whole roster, Gullwing — Pell to me, herself, every rung in order. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and a rematch lost by a bootlace — and here we both are, past the end of the chart four times over.",
      "Shore leave on the Errata dock, when the light holds still. Supper, argued about twice as much. House rule, both ships. Corrected."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("raceWin_seasonfinal")&&
     L.rematchCount&&L.rematchCount()<7&&!flag("odessaRematchReadyTalk")){
    face();setFlag("odessaRematchReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a name back, Gullwing, and I go last, obviously. Pell first — retired, allegedly. Boards at Gulvane pier, Marginalia dock, and Errata.",
      "Eat first. House rule travels to rematches, too. Then canvas, captain — properly, seven times."]);
    return;
  }
  _talkTo12(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective12=updateObjective;
updateObjective=function(){
  _updateObjective12();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  var activeQ=null;
  (L.personalQuests3||[]).forEach(function(q){
    var st=L.personal3Stage?L.personal3Stage(q.id):0;
    var begun=q.id==="odessa"?1:5;
    if(!activeQ&&st===begun)activeQ=q;
  });
  if(P.map==="erratadeep"&&!flag("ribbonsDone")){
    var r=L.ribbonState?L.ribbonState():[1,3,0,2];
    setObjective("The <b>Corrected Deep</b>: hang all <b>four proof ribbons</b> true — gold lowest, violet above gold and below scarlet, teal highest, no two sharing a notch ("+(L.ribbonLine?L.ribbonLine(r):"")+"). The lever by the door resets the draft.");
  }else if(P.map==="erratadeep"&&flag("ribbonsDone")&&!flag("errataBoss"))
    setObjective("The <b>Proofreader</b> is awake. Stand true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the coral.");
  else if(L.stillVerse4Ready&&L.stillVerse4Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>fourth verse</b> — answer in errata order: below, gale, above, prism, tide. Crew fed, lanterns lit, sword sheathed.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+"</b> — third chapter: "+activeQ.crew+" is waiting on Errata, at "+activeQ.resolve.label.replace("Personal III: ","")+". Together, as always.");
  else if(flag("stillVerse3Met")&&!flag("errataVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>correction-current</b>: <b>Errata</b>, the twelfth shore, lies northwest of Marginalia in the upper margin — third-verse water. Press <b>C</b> for the great chart.");
  else if(flag("errataVisited")&&!flag("errataBoss")&&P.map==="world"&&
          dist(P.x,P.y,116,16)<22)
    setObjective("<b>Errata</b>, the Shore of Corrections: inn and proofworks north, provisions southeast, and the <b>Corrected Deep</b> below the south stones — four ribbons, gold lowest, teal highest.");
};
var _updatePrompt12=updatePrompt;
updatePrompt=function(){
  _updatePrompt12();
  var label=null;
  if(P.map==="erratadeep")label="The Corrected Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,116,16)<16)
    label=dist(P.x,P.y,116,17)<8?"Errata":"The Correction Terrace";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,116,16)<16&&(!window.__shoreUp||__shoreUp("errata")))
    label="The Correction-Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"errata",name:"Errata",x:116,y:16,rx:9,ry:4.6,color:"#e86a8a",
     known:function(){return flag("stillVerse3Met")||flag("errataVisited")},
     visited:function(){return flag("errataVisited")},
     gate:"Third-verse water",
     desc:"The Shore of Corrections, twelfth shore: saltglass terraces, coral ribbons, Ivo's inn, Prudence's proofworks, and the Corrected Deep below. Charted only once the deep has answered three times; the correction-current opens northwest of Marginalia."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu12=renderMenu;
renderMenu=function(){
  _renderMenu12();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("errataVisited"))extra.push("Made port at <b>Errata</b>, the Shore of Corrections — twelfth shore, charted by the third verse.");
    if(flag("ribbonsDone"))extra.push("Hung the <b>four proof ribbons</b> of the Corrected Deep true — gold, violet, scarlet, teal.");
    if(flag("errataBoss"))extra.push("Silenced <b>the Proofreader</b> below Errata. The chord, heard in the correction.");
    if(hasOrb12("errata"))extra.push("Claimed the <b>Errata Orb</b>, a correction in a stone.");
    var p3=L.personal3Count?L.personal3Count():0;
    if(p3)extra.push("Crew personal quests, <b>third chapters</b>: "+p3+" / 5 matters. Six berths, three chapters, supper witnessed.");
    var rc=L.rematchCount?L.rematchCount():0;
    if(flag("rematchLadderDone"))extra.push("Beat the <b>whole rival roster</b> in the season-final rematch ladder — the Whole Roster Pennant flies.");
    else if(rc)extra.push("Season-final <b>rematch ladder</b>: "+rc+" / 7 rungs beaten, Pell to Odessa herself.");
    else if(flag("raceWin_seasonfinal"))extra.push("The <b>rematch ladder</b> is uncovered — every rival on the board wants a name back, in order.");
    if(flag("stillVerse4Met"))extra.push("Answered <b>Leviathan</b> a fourth time, in errata order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse3Met")&&!flag("errataVisited"))
      undertakings.push("Sail the <b>correction-current</b> northwest of Marginalia to <b>Errata</b>, the twelfth shore — third-verse water.");
    else if(!flag("stillVerse3Met")&&ngCycle12()>=2)
      undertakings.push("Maren's upper margin northwest of Marginalia is blank, for now. Some shores are charted only once the deep has <b>answered three times</b>.");
    if(flag("errataVisited")&&!flag("errataBoss"))
      undertakings.push("Hang the <b>four proof ribbons</b> below Errata true and face the <b>Proofreader</b> — eat first. Ivo's rule.");
    if(L.personalQuests3){
      var open3=L.personalQuests3.filter(function(q){
        var st=L.personal3Stage?q.id==="odessa"?L.personal3Stage(q.id):L.personal3Stage(q.id):0;
        var done=q.id==="odessa"?2:6;
        return st<done;
      });
      var begun3=L.personalQuests3.filter(function(q){
        var st=L.personal3Stage?L.personal3Stage(q.id):0;
        return st===(q.id==="odessa"?1:5);
      });
      if(begun3.length)undertakings.push("Third chapter begun: "+
        begun3.map(function(q){return "<b>"+q.title+"</b> — "+q.crew+" waits at "+
          q.resolve.label.replace("Personal III: ","")}).join("; ")+".");
      else if(open3.length&&flag("errataVisited")&&p3>0)
        undertakings.push("Crew personal quests, <b>third chapters</b>, wait: "+
          open3.map(function(q){return q.title+" ("+q.start.label.replace("Personal III: ","")+")"}).join(", ")+".");
      else if(open3.length&&flag("errataVisited"))
        undertakings.push("Crew personal quests, <b>third chapters</b>, wait across the shores — Wren, Maren, Tova, Briony on Aurelith, Odessa on the Marginalia dock, each resolving on Errata. Second chapters first, each of them.");
    }
    if(flag("raceWin_seasonfinal")&&!flag("rematchLadderDone")&&L.rematchLadder){
      var nextRung=L.rematchLadder[rc];
      if(nextRung)undertakings.push("Race the <b>rematch ladder</b> — rung "+(rc+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Marginalia dock, and Errata. Eat first. House rule.");
    }
    if(L.stillVerse4Ready&&L.stillVerse4Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>fourth verse</b> — answer in errata order, below first. Answer, don't threaten.");
    else if(ngCycle12()>=3&&flag("stillVerse3Met")&&!flag("stillVerse4Met"))
      undertakings.push("The <b>fourth verse</b> waits on a fourth listening: whole chord, third verse answered again, Proofreader silenced — then the Still Water, in errata order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("errataBoss"))bits.push("The Proofreader, silenced.");
    else if(flag("errataVisited"))bits.push("Errata, twelfth shore, charted.");
    if(L.personal3Count&&L.personal3Count()>0)
      bits.push("Personal third chapters: "+L.personal3Count()+" / 5 matters.");
    if(flag("rematchLadderDone"))bits.push("Champion of the whole roster, Pell to Odessa herself.");
    else if(L.rematchCount&&L.rematchCount()>0)
      bits.push("Rematch ladder: "+L.rematchCount()+" / 7 rungs beaten.");
    if(flag("stillVerse4Met"))bits.push("Leviathan answered four times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD12=updateHUD;
updateHUD=function(){
  _updateHUD12();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="erratadeep"&&!flag("ribbonsDone")&&L.ribbonState){
    var r=L.ribbonState();
    var pts=["low","2nd-low","2nd-high","high"];
    extra="Ribbons "+pts[r[0]]+" · "+pts[r[1]]+" · "+pts[r[2]]+" · "+pts[r[3]];
  }else if(L.stillVerse4Ready&&L.stillVerse4Ready()&&P.mode==="sail")
    extra="The fourth verse waits";
  else if(flag("raceWin_seasonfinal")&&L.rematchCount&&
          L.rematchCount()<7&&P.mode==="sail")
    extra="Rematch rung "+(L.rematchCount()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: correction terrace, ribbons, boards ------ */
function drawBoard12(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#6e2438");
  R(bx-20,by-54,40,24,"#fff6e8");
  ctx.strokeStyle="#e86a8a";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#e86a8a";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#6e2438";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire12(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,20,6,"rgba(20,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#a89aa2");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#e87a3a";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawRibbons12(t){
  var r=L.ribbonState?L.ribbonState():[1,3,0,2];
  var ribbons=L.ribbons||[];
  var baseY=21.2*TILE;
  ell(21*TILE,baseY+10,5.4*TILE,.7*TILE,"rgba(40,10,30,.4)");
  ribbons.forEach(function(rb,i){
    var x=rb.x*TILE;
    var topY=(18.2-r[i]*.9)*TILE+Math.sin(t*1.4+i)*2;
    ctx.strokeStyle="rgba(255,246,232,.85)";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(x,15.4*TILE);ctx.lineTo(x,topY);ctx.stroke();
    ctx.fillStyle=rb.color;ctx.beginPath();
    ctx.moveTo(x-11,topY);
    ctx.quadraticCurveTo(x+Math.sin(t*2+i)*4,topY+22,x-8,topY+48);
    ctx.lineTo(x,topY+38);ctx.lineTo(x+8,topY+48);
    ctx.quadraticCurveTo(x+Math.sin(t*2+i+1)*4,topY+22,x+11,topY);
    ctx.closePath();ctx.fill();
    circ(x,topY,4,"#ffffff");
    ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle="#fff6e8";
    ctx.fillText(rb.name.toUpperCase(),x,baseY+24);
  });
  /* true-height guide */
  ctx.strokeStyle="rgba(255,243,208,.55)";ctx.lineWidth=1.6;
  ctx.setLineDash([5,5]);
  [0,1,2,3].forEach(function(h){
    var gy=(18.2-h*.9)*TILE;
    ctx.beginPath();ctx.moveTo(15.2*TILE,gy);ctx.lineTo(26.8*TILE,gy);ctx.stroke();
  });
  ctx.setLineDash([]);
}
var _render12=render;
render=function(t){
  _render12(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness12();
  if(P.map==="world"){
    if((dist(P.x,P.y,116,16)<38||dist(ship.x,ship.y,116,16)<38)&&(!window.__shoreUp||__shoreUp("errata"))){
      var tintA=1-dark*.45;
      for(var gy=11;gy<22;gy++)for(var gx=107;gx<126;gx++){
        var ex=(gx+.5-116)/9,ey=(gy+.5-16)/4.6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(232,106,138,"+(.3*tintA).toFixed(3)+")");
      }
      ell(123*TILE,20.4*TILE,1.7*TILE,.75*TILE,"rgba(110,36,56,.75)");
      ell(123*TILE,20.4*TILE,1.05*TILE,.48*TILE,"rgba(255,255,255,.9)");
      ell(110*TILE,14.4*TILE,1.4*TILE,.65*TILE,"rgba(110,36,56,.75)");
      ell(110*TILE,14.4*TILE,.9*TILE,.42*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.errata)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(232,106,138,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#f2b8c8");
      });
      ROCKS.forEach(function(rk){
        if(!rk.errata)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(232,106,138,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(242,184,200,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,116.5,20.4);
      drawTerraceFire12(114.5,18.5,t);
      drawPortal(124.5,15.5,t);
      [[111,19],[112,20],[111,20]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#6e2438");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#e86a8a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#f2b8c8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(111+bi*4)*TILE,by0=(16.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#e0455e","#e8bc4e","#2a9d8f","#9a7ae8"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard12(122.5,15.5,t,"REGATTA");
      drawBoard12(124.5,18.5,t,"SEASON");
      drawBoard12(123.5,16.5,t,"REMATCH");
    }
    if(dist(P.x,P.y,140.5,26.5)<30)drawPortal(140.5,26.5,t);
    if(dist(P.x,P.y,64.5,59.5)<30){
      0;
      if(flag("raceWin_seasonfinal")&&L.rematchCount&&L.rematchCount()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematchLabel="REMATCH LADDER · RUNG "+(L.rematchCount()+1)+" / 7";
        ctx.strokeText(rematchLabel,64.5*TILE,57.2*TILE);
        ctx.fillStyle="#ffd8de";
        ctx.fillText(rematchLabel,64.5*TILE,57.2*TILE);
      }
    }
    if(dist(P.x,P.y,119.5,30.5)<30)drawBoard12(119.5,30.5,t,"REMATCH");
    /* personal third chapters: a warm light where a choice waits */
    if(L.personalQuests3){
      L.personalQuests3.forEach(function(q){
        var st=L.personal3Stage?L.personal3Stage(q.id):0;
        var begun=q.id==="odessa"?1:5;
        if(st!==begun)return;
        if(dist(P.x,P.y,q.resolve.x,q.resolve.y)>30)return;
        var lx=q.resolve.x*TILE,ly=q.resolve.y*TILE-18+Math.sin(t*2.4+q.resolve.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(255,200,215,.65)");
        g.addColorStop(1,"rgba(255,200,215,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#fff3d0");
      });
    }
    /* the fourth verse: rings turning in errata order over still water */
    var verse4=L.stillVerse4State?L.stillVerse4State():null;
    if(L.stillWater&&(verse4||(L.stillVerse4Ready&&L.stillVerse4Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<4;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(232,106,138,"+(0.55-ring*.1)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);ctx.stroke();
      }
      if(verse4){
        var noteColors=["#9a7ae8","#7ad8a8","#ffd98a","#b8e8e2","#3aa8d8"];
        for(var ni=0;ni<5;ni++){
          var na=t*.5+ni*(Math.PI*2/5);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="erratadeep"){
    drawRibbons12(t);
    var nova=L.nova12State?L.nova12State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(232,106,138,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(232,106,138,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="erratadeep"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally12=L.ally12State?L.ally12State():null;
  if(ally12&&P.mode==="foot"){
    drawPerson(ally12.x,ally12.y,ally12.look,ally12.dir,ally12.walkPh,ally12.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally12.x*TILE,(ally12.y-2.1)*TILE);
    ctx.fillStyle="#ffd8de";ctx.fillText("Odessa Rusk",ally12.x*TILE,(ally12.y-2.1)*TILE);
  }
};
var _drawTideclamp12=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp12(e,t);
  if(e.kind!=="errataclamp"&&e.kind!=="erratabrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#e86a8a";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#f2b8c8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith12=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="proofreader"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith12(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#e86a8a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#f2b8c8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#e86a8a";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#e86a8a");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith12(e,t);
  if(e.kind!=="proofwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#e86a8a";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(80,20,40,.45)");
};
L.version="wick-expansion-12";
})();
