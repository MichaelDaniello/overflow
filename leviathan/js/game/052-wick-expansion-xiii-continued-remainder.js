/* Wick Expansion XIII, continued — Remainder dialogue, objectives,
   chart, menu & journal, HUD, and drawing the uncorrected shore */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb13(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness13(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle13(){return L.ngCycle?L.ngCycle():0}

/* ---------- Remainder & old-shore dialogue ---------- */
var _talkTo13=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Briar Quinn"){
    face();
    showDialogue("Briar Quinn — The First Draft",flag("remainderBoss")?
      ["The hedges bloom and the terrace sleeps properly for the first time since the remainder. Six cups, captain — seven if Odessa's ashore. The good prices, and broth that holds the first draft.",
       "Ivo writes that the correction approves. Hollis writes that the margin approves. Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the remainder approves of all four, exactly as written, which is the whole arrangement, really."]:
      ["Briar Quinn. I keep the inn, the dock ledger, and the first draft, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Selene counts sunsets, and leave the count exactly as written.",
       "Mind you don't go listening at the Deep door after dark. Some guests swear the Unrevised rehearses down there, growing. I tell them it's the hedges settling. Mostly I believe that."],
      function(){openShop("firstDraft")});
    return;
  }
  if(name==="Agatha Moss"){
    face();
    showDialogue("Agatha Moss — The Unpruned",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Willa minds the margins; Prudence corrects the revision; and I keep everything all three of them crossed out. Tell Maren the wild terrace misses her handwriting — the deep's is greener, and she'll want to argue about it.",
       "Hedge-cloth, captain, and a remainder charm. Never revised, never pruned, and stronger for it."]:
      ["Agatha Moss. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision — and I keep everything all three of them crossed out. Somebody has to mind what grows back.",
       "The Uncorrected Blade is below, in the Deep, and no — I won't sell you a copy. Some things the hedges keep."],
      function(){openShop("unpruned")});
    return;
  }
  if(name==="Rowan Pike"){
    face();
    showDialogue("Rowan Pike — Provisions & Fisher",[
      "Rowan Pike. Provisions, potions, wildberries from the terrace, and wild charts for the trade — Ysolt in Gulvane pays ◆245 a crate and pretends she isn't excited. I leave that in the ledger exactly as written. She is excited.",
      "Wildfin run leaf-green off this dock — striped like hedges, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("rowan")});
    return;
  }
  if(name==="Bramble Quinn"){
    face();
    showDialogue("Bramble Quinn — Wild-runner",flag("hedgesDone")?
      ["You bloomed them all! Sleeping ends, sleeping middle, any order — Briar wrote it in the ledger margin in leaf-green ink, which is basically a proclamation. The Unrevised stood up, though. I saw the light change. Don't tell Briar I saw that either."]:
      ["I'm Bramble. I run wild errands for Briar when the light is right, which is always, because the light here has a schedule and no editor. Agatha is my aunt. She says the hedges are a lock the wild margin picks.",
       "Sleeping, blooming, sleeping, blooming, sleeping — that's how they stand, every listening. Touch the sleeping ends and the sleeping middle, any order, and all five bloom at once. When they do, something below stands up. Don't tell Briar I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("remainderVisited")&&!flag("tomasRemainder")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasRemainder");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the remainder — same G, wild verse. Machinery notices a thirteenth shore, and this one's the first draft.",
      "Wild charts in the hold, hedges that wake their neighbors, an Unrevised below the terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the remainder."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb13("remainder")&&!flag("ysoltRemainder")){
    face();setFlag("ysoltRemainder");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Remainder Orb — a first draft in a stone, humming in G and below G and overgrowth all at once. I am not jealous. I am merely... taking notes at speed, in leaf-green ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in remainder order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Ivo Marr"&&flag("remainderVisited")&&!flag("ivoRemainder")){
    face();setFlag("ivoRemainder");
    showDialogue("Ivo Marr — The Second Draft",[
      "Thirteen shores, captain, and a door between correction and remainder east of my terrace. Briar writes that the remainder approves of the correction. I wrote back that the correction approves of the remainder, revised. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the correction. The good prices, for a crew the deep leaves uncorrected."],
      function(){openShop("secondDraft")});
    return;
  }
  if(name==="Prudence Vale"&&flag("remainderVisited")&&!flag("prudenceRemainder")){
    face();setFlag("prudenceRemainder");
    showDialogue("Prudence Vale — Vale Proofworks",[
      "Agatha keeps what I cross out now, captain, in leaf-green ink, with opinions. I mind the revision, she minds the remainder, Willa minds the edges, Maren minds the dark. Somebody has to mind the whole chart, and apparently it takes four of us and the deep.",
      "Proofed cloth, captain, and an errata charm. Revised four times. Agatha's hedge-cloth is stronger, and I shall deny saying so in writing."],
      function(){openShop("proofworks")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematch2LadderDone")&&!flag("odessaRematch2Talk")){
    face();setFlag("odessaRematch2Talk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the second season, Gullwing — Pell to me, herself, every rung in order, twice over. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final and two rematch seasons lost by a bootlace — and here we both are, past the end of the chart five times over.",
      "Shore leave on the Remainder green, when the light holds still. Supper, argued about twice as much. House rule, both ships. Uncorrected."]);
    return;
  }
  if(name==="Odessa Rusk"&&flag("rematchLadderDone")&&
     L.rematch2Count&&L.rematch2Count()<7&&!flag("odessaRematch2ReadyTalk")){
    face();setFlag("odessaRematch2ReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "The whole roster wants a second season, Gullwing, and I go last, obviously, on uncorrected water. Pell first — retired, allegedly, again. Boards at Gulvane pier, Errata dock, and Remainder.",
      "Eat first. House rule travels to second seasons, too. Then canvas, captain — properly, seven more times."]);
    return;
  }
  _talkTo13(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective13=updateObjective;
updateObjective=function(){
  _updateObjective13();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  if(P.map==="unrevised"&&!flag("hedgesDone")){
    var s=L.hedgeState?L.hedgeState():10;
    var lit=0;for(var k=0;k<5;k++)if(s>>k&1)lit++;
    setObjective("The <b>Unrevised Deep</b>: bloom all <b>five wild hedges</b> at once — touching one wakes it and both its neighbors ("+lit+" / 5 blooming). Bramble swears the sleeping ends and the sleeping middle know the way. The lever by the door resets the first draft.");
  }else if(P.map==="unrevised"&&flag("hedgesDone")&&!flag("remainderBoss"))
    setObjective("The <b>Unrevised</b> is awake. Stand true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the green.");
  else if(L.stillVerse5Ready&&L.stillVerse5Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>fifth verse</b> — answer in remainder order: tide, gale, prism, above, and the fifth left uncorrected. Crew fed, lanterns lit, sword sheathed.");
  else if(flag("stillVerse4Met")&&!flag("remainderVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>uncorrected current</b>: <b>Remainder</b>, the thirteenth shore, lies east of Errata in the wild margin — fourth-verse water. Press <b>C</b> for the great chart.");
  else if(flag("remainderVisited")&&!flag("remainderBoss")&&P.map==="world"&&
          dist(P.x,P.y,138,15.5)<22)
    setObjective("<b>Remainder</b>, the Uncorrected Shore: inn and unpruned north, provisions southeast, and the <b>Unrevised Deep</b> below the south stones — five hedges, touching one wakes its neighbors.");
};
var _updatePrompt13=updatePrompt;
updatePrompt=function(){
  _updatePrompt13();
  var label=null;
  if(P.map==="unrevised")label="The Unrevised Deep";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,138,15.5)<16)
    label=dist(P.x,P.y,138,16.5)<8?"Remainder":"The Wild Terrace";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,138,15.5)<16&&(!window.__shoreUp||__shoreUp("remainder")))
    label="The Uncorrected Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"remainder",name:"Remainder",x:138,y:15.5,rx:8,ry:4.4,color:"#4fae62",
     known:function(){return flag("stillVerse4Met")||flag("remainderVisited")},
     visited:function(){return flag("remainderVisited")},
     gate:"Fourth-verse water",
     desc:"The Uncorrected Shore, thirteenth shore: wild terraces, unpruned hedges, Briar's inn, Agatha's unpruned, and the Unrevised Deep below. Charted only once the deep has answered four times; the uncorrected current opens east of Errata."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu13=renderMenu;
renderMenu=function(){
  _renderMenu13();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("remainderVisited"))extra.push("Made port at <b>Remainder</b>, the Uncorrected Shore — thirteenth shore, charted by the fourth verse.");
    if(flag("hedgesDone"))extra.push("Bloomed the <b>five wild hedges</b> of the Unrevised Deep all at once — west to east, unpruned.");
    if(flag("remainderBoss"))extra.push("Silenced <b>the Unrevised</b> below Remainder. The chord, heard in the remainder.");
    if(hasOrb13("remainder"))extra.push("Claimed the <b>Remainder Orb</b>, a first draft in a stone.");
    var l4=L.leave4Count?L.leave4Count():0;
    if(l4)extra.push("Crew shore leave, <b>chapter four</b>: "+l4+" / 6 afternoons. Six berths, four chapters, supper witnessed.");
    var rc2=L.rematch2Count?L.rematch2Count():0;
    if(flag("rematch2LadderDone"))extra.push("Beat the <b>whole rival roster a second time</b> in the second rematch season — the Second Season Pennant flies.");
    else if(rc2)extra.push("Second rematch season: "+rc2+" / 7 rungs beaten, Pell to Odessa herself, on newer water.");
    else if(flag("rematchLadderDone"))extra.push("The <b>second rematch season</b> is uncovered — every rival on the board wants a second season, in order.");
    if(flag("stillVerse5Met"))extra.push("Answered <b>Leviathan</b> a fifth time, in remainder order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse4Met")&&!flag("remainderVisited"))
      undertakings.push("Sail the <b>uncorrected current</b> east of Errata to <b>Remainder</b>, the thirteenth shore — fourth-verse water.");
    else if(!flag("stillVerse4Met")&&ngCycle13()>=3)
      undertakings.push("Maren's wild margin east of Errata is blank, for now. Some shores are charted only once the deep has <b>answered four times</b>.");
    if(flag("remainderVisited")&&!flag("remainderBoss"))
      undertakings.push("Bloom the <b>five wild hedges</b> below Remainder all at once and face the <b>Unrevised</b> — eat first. Briar's rule.");
    if(L.shoreLeave4){
      var open4=L.shoreLeave4.filter(function(sl){return !flag("leave4_"+sl.id)});
      if(open4.length&&l4>0)
        undertakings.push("Crew shore leave, <b>chapter four</b>, waits: "+
          open4.map(function(sl){return sl.label.replace("Shore leave IV: ","")}).join(", ")+".");
      else if(open4.length&&flag("remainderVisited"))
        undertakings.push("Crew shore leave, <b>chapter four</b>, waits across the shores — Wren and the full crew on Remainder, Maren and Odessa on Errata, Tova on Aurelith, Briony on Marginalia. Chapter three first, each of them.");
    }
    if(flag("rematchLadderDone")&&!flag("rematch2LadderDone")&&L.rematch2Ladder){
      var nextRung=L.rematch2Ladder[rc2];
      if(nextRung)undertakings.push("Race the <b>second rematch season</b> — rung "+(rc2+1)+" / 7, <b>"+nextRung.name+"</b>. Boards at Gulvane pier, Errata dock, and Remainder. Eat first. House rule.");
    }
    if(L.stillVerse5Ready&&L.stillVerse5Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>fifth verse</b> — answer in remainder order, tide first, fifth left uncorrected. Answer, don't threaten.");
    else if(ngCycle13()>=4&&flag("stillVerse4Met")&&!flag("stillVerse5Met"))
      undertakings.push("The <b>fifth verse</b> waits on a fifth listening: whole chord, fourth verse answered again, Unrevised silenced — then the Still Water, in remainder order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("remainderBoss"))bits.push("The Unrevised, silenced.");
    else if(flag("remainderVisited"))bits.push("Remainder, thirteenth shore, charted.");
    if(L.leave4Count&&L.leave4Count()>0)
      bits.push("Shore leave chapter four: "+L.leave4Count()+" / 6 afternoons.");
    if(flag("rematch2LadderDone"))bits.push("Champion of the second season, Pell to Odessa herself, twice over.");
    else if(L.rematch2Count&&L.rematch2Count()>0)
      bits.push("Second rematch season: "+L.rematch2Count()+" / 7 rungs beaten.");
    if(flag("stillVerse5Met"))bits.push("Leviathan answered five times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD13=updateHUD;
updateHUD=function(){
  _updateHUD13();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="unrevised"&&!flag("hedgesDone")&&L.hedgeState){
    var s=L.hedgeState(),lit=0;
    for(var k=0;k<5;k++)if(s>>k&1)lit++;
    extra="Hedges "+lit+" / 5 blooming";
  }else if(L.stillVerse5Ready&&L.stillVerse5Ready()&&P.mode==="sail")
    extra="The fifth verse waits";
  else if(flag("rematchLadderDone")&&L.rematch2Count&&
          L.rematch2Count()<7&&P.mode==="sail")
    extra="Second season rung "+(L.rematch2Count()+1)+" / 7 waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: wild terrace, hedges, boards ------------- */
function drawBoard13(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#234e33");
  R(bx-20,by-54,40,24,"#fff6e8");
  ctx.strokeStyle="#4fae62";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#4fae62";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#234e33";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire13(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,20,6,"rgba(20,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#9aa89a");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#e87a3a";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawHedges13(t){
  var s=L.hedgeState?L.hedgeState():10;
  var hedges=L.hedges||[];
  var baseY=21.2*TILE;
  ell(21.5*TILE,baseY+10,6.4*TILE,.7*TILE,"rgba(10,40,20,.4)");
  hedges.forEach(function(h,i){
    var x=h.x*TILE;
    var blooming=(s>>i&1)===1;
    var sway=Math.sin(t*1.4+i)*2;
    /* unpruned hedge: dark green mass, brighter when blooming */
    ell(x,baseY-6,26,14,blooming?"rgba(79,174,98,.95)":"rgba(35,78,51,.95)");
    ell(x-14,baseY-16+sway*.4,17,12,blooming?"rgba(110,200,130,.95)":"rgba(46,100,66,.95)");
    ell(x+14,baseY-16-sway*.4,17,12,blooming?"rgba(110,200,130,.95)":"rgba(46,100,66,.95)");
    ell(x,baseY-28+sway*.6,19,13,blooming?"rgba(150,225,165,.97)":"rgba(58,120,80,.97)");
    if(blooming){
      for(var f=0;f<7;f++){
        var fa=f/7*Math.PI*2+t*.3;
        circ(x+Math.cos(fa)*16,baseY-20+Math.sin(fa)*10,3.2,h.color);
        circ(x+Math.cos(fa)*16-1,baseY-21+Math.sin(fa)*10,1.3,"#ffffff");
      }
      var g=ctx.createRadialGradient(x,baseY-20,2,x,baseY-20,40);
      g.addColorStop(0,"rgba(184,226,168,.5)");
      g.addColorStop(1,"rgba(184,226,168,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,baseY-20,40,0,6.283);ctx.fill();
    }
    ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.fillStyle=blooming?"#dff5d0":"#9ab89a";
    ctx.fillText(h.name.toUpperCase()+(blooming?" · BLOOMING":" · SLEEPING"),x,baseY+24);
  });
}
var _render13=render;
render=function(t){
  _render13(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness13();
  if(P.map==="world"){
    if((dist(P.x,P.y,138,15.5)<38||dist(ship.x,ship.y,138,15.5)<38)&&(!window.__shoreUp||__shoreUp("remainder"))){
      var tintA=1-dark*.45;
      for(var gy=11;gy<21;gy++)for(var gx=130;gx<147;gx++){
        var ex=(gx+.5-138)/8,ey=(gy+.5-15.5)/4.4;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*4.1,gy*5.7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(79,174,98,"+(.3*tintA).toFixed(3)+")");
      }
      ell(145*TILE,14.8*TILE,1.5*TILE,.7*TILE,"rgba(35,78,51,.75)");
      ell(145*TILE,14.8*TILE,.95*TILE,.45*TILE,"rgba(255,255,255,.9)");
      ell(132*TILE,13.9*TILE,1.3*TILE,.6*TILE,"rgba(35,78,51,.75)");
      ell(132*TILE,13.9*TILE,.85*TILE,.4*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.remainder)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(79,174,98,"+(.4*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#b8e2a8");
      });
      ROCKS.forEach(function(rk){
        if(!rk.remainder)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(79,174,98,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(184,226,168,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,138.5,19.4);
      drawTerraceFire13(136.5,18.5,t);
      drawPortal(145.5,15.5,t);
      [[133,18],[134,19],[133,19]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#234e33");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#9a4a7a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#b8e2a8");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(133+bi*4)*TILE,by0=(15.9+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#4fae62","#f7e08a","#9a4a7a","#7ad8a8"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard13(143.5,15.5,t,"REGATTA");
      drawBoard13(145.5,18.5,t,"SEASON");
      drawBoard13(144.5,17.5,t,"REMATCH II");
    }
    if(dist(P.x,P.y,124.5,13.5)<30)drawPortal(124.5,13.5,t);
    if(dist(P.x,P.y,63.5,59.5)<30){
      0;
      if(flag("rematchLadderDone")&&L.rematch2Count&&L.rematch2Count()<7){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var rematch2Label="SECOND SEASON · RUNG "+(L.rematch2Count()+1)+" / 7";
        ctx.strokeText(rematch2Label,63.5*TILE,57.2*TILE);
        ctx.fillStyle="#d8ffd8";
        ctx.fillText(rematch2Label,63.5*TILE,57.2*TILE);
      }
    }
    if(dist(P.x,P.y,124.5,17.5)<30)drawBoard13(124.5,17.5,t,"REMATCH II");
    /* shore leave chapter four: a warm light where an afternoon waits */
    if(L.shoreLeave4){
      L.shoreLeave4.forEach(function(sl){
        if(flag("leave4_"+sl.id))return;
        if(sl.needs&&!flag(sl.needs))return;
        if(dist(P.x,P.y,sl.x,sl.y)>30)return;
        var lx=sl.x*TILE,ly=sl.y*TILE-18+Math.sin(t*2.4+sl.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(200,255,200,.65)");
        g.addColorStop(1,"rgba(200,255,200,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#fff3d0");
      });
    }
    /* the fifth verse: four rings and one left open over still water */
    var verse5=L.stillVerse5State?L.stillVerse5State():null;
    if(L.stillWater&&(verse5||(L.stillVerse5Ready&&L.stillVerse5Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<5;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(79,174,98,"+(0.55-ring*.09)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();
        if(ring===4)ctx.ellipse(cx,cy,rr,rr*.42,0,.6,5.2); /* the fifth ring stays open */
        else ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);
        ctx.stroke();
      }
      if(verse5){
        var noteColors=["#3aa8d8","#7ad8a8","#b8e8e2","#ffd98a"];
        for(var ni=0;ni<4;ni++){
          var na=t*.5+ni*(Math.PI*2/5);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="unrevised"){
    drawHedges13(t);
    var nova=L.nova13State?L.nova13State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(79,174,98,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(79,174,98,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Deep too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="unrevised"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally13=L.ally13State?L.ally13State():null;
  if(ally13&&P.mode==="foot"){
    drawPerson(ally13.x,ally13.y,ally13.look,ally13.dir,ally13.walkPh,ally13.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally13.x*TILE,(ally13.y-2.1)*TILE);
    ctx.fillStyle="#d8ffd8";ctx.fillText("Odessa Rusk",ally13.x*TILE,(ally13.y-2.1)*TILE);
  }
};
var _drawTideclamp13=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp13(e,t);
  if(e.kind!=="wildclamp"&&e.kind!=="wildbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#4fae62";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#b8e2a8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith13=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="unrevised"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith13(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#4fae62";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#b8e2a8";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#4fae62";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#4fae62");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith13(e,t);
  if(e.kind!=="wildwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#4fae62";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(20,60,30,.45)");
};
L.version="wick-expansion-13";
})();
