/* Wick Expansion XI, continued — Marginalia dialogue, objectives,
   chart, menu & journal, HUD, and drawing the annotated shore */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function hasOrb11(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness11(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle11(){return L.ngCycle?L.ngCycle():0}

/* ---------- Marginalia & old-shore dialogue ---------- */
var _talkTo11=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Hollis Fen"){
    face();
    showDialogue("Hollis Fen — The Postscript",flag("marginBoss")?
      ["The rings stand true north and the terrace sleeps properly for the first time since the annotation. Six cups, captain — the good prices, and broth that holds the margin.",
       "Selene writes that dusk approves. Iona writes that dawn approves. I wrote back that the margin approves of both, which is the whole arrangement, really."]:
      ["Hollis Fen. I keep the inn, the dock ledger, and the annotation, in that order of difficulty. Six cups, captain — I count crews the way Selene counts sunsets, and write it in the margin.",
       "Mind you don't go listening at the Vault door after dark. Some guests swear the Redactor rehearses down there, erasing. I tell them it's the rings settling. Mostly I believe that."],
      function(){openShop("postscript")});
    return;
  }
  if(name==="Willa Sorn"){
    face();
    showDialogue("Willa Sorn — Willa's Charts",P.marenJoined?
      ["Maren sails with you, then. She charts the water her light can't reach; Noor lamps the dusk; I mind the margins. Tell her the annotation terraces miss her handwriting — the deep's is neater, and she'll want to argue about it.",
       "Palimpsest, captain, and a marginalia charm. Written over three times and stronger for it."]:
      ["Willa Sorn. Maren charts the water her light can't reach, Noor makes the lamps that argue with the dark, and I mind the margins — the part of the chart where the next shore is already penciled in.",
       "The Annotation Blade is below, in the Vault, and no — I won't sell you a copy. Some things the rings keep."],
      function(){openShop("willa")});
    return;
  }
  if(name==="Bram Tallow"){
    face();
    showDialogue("Bram Tallow — Provisions & Fisher",[
      "Bram Tallow. Provisions, potions, inkberries from the terrace, and annotated charts for the trade — Ysolt in Gulvane pays ◆215 a crate and pretends she isn't excited. I write that down too.",
      "Marginfin run teal off this dock — striped like handwriting, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("bram")});
    return;
  }
  if(name==="Rue Fen"){
    face();
    showDialogue("Rue Fen — Annotation-runner",flag("ringsDone")?
      ["You turned them true north! Outer, middle, inner — Hollis wrote it in the ledger margin in teal ink, which is basically a proclamation. The Redactor stood up, though. I saw the light change. Don't tell Hollis I saw that either."]:
      ["I'm Rue. I run annotations for Hollis when the light is right, which is always, because the light here has a schedule and opinions. Willa's my aunt. She says the rings are a lock the margin picks.",
       "Outer southeast, middle northeast, inner southwest — that's how the Vault rings start, every listening. Each lever turns two rings. When all three point true north, something below stands up. Don't tell Hollis I said that."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("marginVisited")&&!flag("tomasMargin")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasMargin");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key at the edges — same G, margin verse. Machinery notices an eleventh shore, and this one's the annotation.",
      "Annotated charts in the hold, rings that turn in pairs, a Redactor below the terrace. Eat before the dungeon. Juna's rule travels between listenings, and now into the margin."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb11("margin")&&!flag("ysoltMargin")){
    face();setFlag("ysoltMargin");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Margin Orb — an annotation in a stone, humming in G and below G and footnote all at once. I am not jealous. I am merely... taking notes at speed, in teal ink, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — in margin order — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("raceWin_seasonfinal")&&!flag("odessaFinalTalk")){
    face();setFlag("odessaFinalTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Champion of the season, Gullwing — over me, herself, on the long margin run. Tolls, races, reefs, duels, a nameplate, a berth argued over, a final lost by a bootlace — and here we both are, past the end of the chart three times over.",
      "Shore leave on the Marginalia dock, when the light holds still. Supper, argued about twice as much. House rule, both ships. Annotated."]);
    return;
  }
  if(name==="Odessa Rusk"&&L.finalReady&&L.finalReady()&&!flag("odessaFinalReadyTalk")){
    face();setFlag("odessaFinalReadyTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "One hundred points, Gullwing. The final board uncovers itself, and I race you myself — berth or no berth, I borrow the Knife back for one tide. Gulvane to Marginalia, buoys in order.",
      "Boards at Gulvane pier and Marginalia dock. Eat first. House rule travels to finals, too. Then canvas, captain — properly."]);
    return;
  }
  if(name==="Selene Marr"&&flag("marginVisited")&&!flag("seleneMargin")){
    face();setFlag("seleneMargin");
    showDialogue("Selene Marr — The Last Light",[
      "Eleven shores, captain, and a door between dusk and margin east of my terrace. Hollis writes that the annotation approves of the sunset. I wrote back that the sunset approves of the annotation. The whole arrangement, really.",
      "Six cups, as always — and broth that holds the dusk. The good prices, for a crew the deep annotates."],
      function(){openShop("lastLight")});
    return;
  }
  _talkTo11(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective11=updateObjective;
updateObjective=function(){
  _updateObjective11();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  if(P.map==="marginvault"&&!flag("ringsDone")){
    var r=L.ringState?L.ringState():[3,1,6];
    setObjective("The <b>Unwritten Vault</b>: point all <b>three annotation rings</b> true north — each lever turns its ring and one neighbour ("+(L.ringLine?L.ringLine(r):"")+"). The lever by the door resets the annotation.");
  }else if(P.map==="marginvault"&&flag("ringsDone")&&!flag("marginBoss"))
    setObjective("The <b>Redactor</b> is awake. Point true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the ink.");
  else if(L.stillVerse3Ready&&L.stillVerse3Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>third verse</b> — answer in margin order: below, above, tide, prism, gale. Crew fed, lanterns lit, sword sheathed.");
  else if(flag("stillVerse2Met")&&!flag("marginVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>ink-current</b>: <b>Marginalia</b>, the eleventh shore, lies east-northeast of everything, north past Vesperine — second-verse water. Press <b>C</b> for the great chart.");
  else if(flag("marginVisited")&&!flag("marginBoss")&&P.map==="world"&&
          dist(P.x,P.y,129,27)<22)
    setObjective("<b>Marginalia</b>, the Annotated Shore: inn and chartwright north, provisions southeast, and the <b>Unwritten Vault</b> below the south stones — three rings, each lever turning two.");
  else if(L.finalReady&&L.finalReady()&&P.map==="world")
    setObjective("The <b>Regatta Season final</b> is uncovered: Gulvane to Marginalia against <b>Odessa Rusk herself</b>. Final boards at Gulvane pier and Marginalia dock. Eat first. House rule.");
};
var _updatePrompt11=updatePrompt;
updatePrompt=function(){
  _updatePrompt11();
  var label=null;
  if(P.map==="marginvault")label="The Unwritten Vault";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,129,27)<16)
    label=dist(P.x,P.y,129,28)<8?"Marginalia":"The Annotation Terrace";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,129,27)<16&&(!window.__shoreUp||__shoreUp("marginalia")))
    label="The Ink-Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"marginalia",name:"Marginalia",x:129,y:27,rx:10.5,ry:5.2,color:"#2a9d8f",
     known:function(){return flag("stillVerse2Met")||flag("marginVisited")},
     visited:function(){return flag("marginVisited")},
     gate:"Second-verse water",
     desc:"The Annotated Shore, eleventh shore: annotation terraces, ink pools, Hollis's inn, Willa's charts, and the Unwritten Vault below. Charted only once the deep has answered twice; the ink-current opens north past Vesperine."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu11=renderMenu;
renderMenu=function(){
  _renderMenu11();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("marginVisited"))extra.push("Made port at <b>Marginalia</b>, the Annotated Shore — eleventh shore, charted by the second verse.");
    if(flag("ringsDone"))extra.push("Turned the <b>three annotation rings</b> of the Unwritten Vault true north — outer, middle, inner.");
    if(flag("marginBoss"))extra.push("Silenced <b>the Redactor</b> below Marginalia. The chord, heard in the margin.");
    if(hasOrb11("margin"))extra.push("Claimed the <b>Margin Orb</b>, an annotation in a stone.");
    var leave3=L.leave3Count?L.leave3Count():0;
    if(leave3)extra.push("Shore leave, <b>chapter three</b>: "+leave3+" / 6 afternoons. Six crew, three chapters, supper witnessed.");
    if(flag("raceWin_seasonfinal"))extra.push("Won the <b>Regatta Season final</b> against <b>Odessa Rusk herself</b> — the Final Pennant flies.");
    else if(L.finalReady&&L.finalReady())extra.push("The <b>Regatta Season final</b> is uncovered — Odessa herself, Gulvane to Marginalia.");
    if(flag("stillVerse3Met"))extra.push("Answered <b>Leviathan</b> a third time, in margin order — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("stillVerse2Met")&&!flag("marginVisited"))
      undertakings.push("Sail the <b>ink-current</b> east-northeast past Vesperine to <b>Marginalia</b>, the eleventh shore — second-verse water.");
    else if(!flag("stillVerse2Met")&&ngCycle11()>=1)
      undertakings.push("Maren's margin east-northeast of everything is blank, for now. Some shores are charted only once the deep has <b>answered twice</b>.");
    if(flag("marginVisited")&&!flag("marginBoss"))
      undertakings.push("Turn the <b>three annotation rings</b> below Marginalia true north and face the <b>Redactor</b> — eat first. Hollis's rule.");
    if(L.shoreLeave3){
      var open3=L.shoreLeave3.filter(function(sl){return !flag("leave3_"+sl.id)});
      if(open3.length&&leave3>0)undertakings.push("Shore leave, <b>chapter three</b>, waits: "+
        open3.map(function(sl){return sl.label.replace("Shore leave III: ","")}).join(", ")+".");
      else if(open3.length&&flag("leave2_crew_castle"))
        undertakings.push("Shore leave, <b>chapter three</b>, waits across the shores — Wren, Maren, Tova, Briony, Odessa, and the full crew. Chapter two first, each of them.");
    }
    if(L.finalReady&&L.finalReady())
      undertakings.push("Race the <b>Regatta Season final</b> — Odessa herself, Gulvane to Marginalia. Final boards at Gulvane pier and Marginalia dock.");
    else if(L.seasonPoints&&L.seasonPoints()>0&&L.seasonPoints()<100&&flag("marginVisited"))
      undertakings.push("Argue the <b>Regatta Season</b> to 100 points ("+L.seasonPoints()+" so far) and the final against Odessa herself uncovers.");
    if(L.stillVerse3Ready&&L.stillVerse3Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>third verse</b> — answer in margin order, below first. Answer, don't threaten.");
    else if(ngCycle11()>=2&&flag("stillVerse2Met")&&!flag("stillVerse3Met"))
      undertakings.push("The <b>third verse</b> waits on a third listening: whole chord, second verse answered again, Redactor silenced — then the Still Water, in margin order.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("marginBoss"))bits.push("The Redactor, silenced.");
    else if(flag("marginVisited"))bits.push("Marginalia, eleventh shore, charted.");
    if(L.leave3Count&&L.leave3Count()>0)
      bits.push("Shore leave chapter three: "+L.leave3Count()+" / 6 afternoons.");
    if(flag("raceWin_seasonfinal"))bits.push("Champion of the season, over Odessa herself.");
    if(flag("stillVerse3Met"))bits.push("Leviathan answered three times. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD11=updateHUD;
updateHUD=function(){
  _updateHUD11();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="marginvault"&&!flag("ringsDone")&&L.ringState){
    var r=L.ringState();
    var pts=["N","NE","E","SE","S","SW","W","NW"];
    extra="Rings "+pts[r[0]]+" · "+pts[r[1]]+" · "+pts[r[2]];
  }else if(L.stillVerse3Ready&&L.stillVerse3Ready()&&P.mode==="sail")
    extra="The third verse waits";
  else if(L.finalReady&&L.finalReady()&&P.mode==="sail")
    extra="The season final waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: annotation terrace, rings, boards ---------- */
function drawBoard11(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#1f4a44");
  R(bx-20,by-54,40,24,"#fdf6e2");
  ctx.strokeStyle="#2a9d8f";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#c83a4a";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#2c3a6e";ctx.fillText(word,bx,by-30);
}
function drawTerraceFire11(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,20,6,"rgba(20,50,80,.3)");
  for(var i=0;i<5;i++){
    var a=i/5*Math.PI*2;
    circ(bx+Math.cos(a)*13,by+4+Math.sin(a)*4,4.4,"#8a8a96");
  }
  var fl=Math.sin(t*9+x)*2.4;
  ctx.fillStyle="#e87a3a";ctx.beginPath();
  ctx.moveTo(bx-8,by+4);ctx.quadraticCurveTo(bx-3,by-16+fl,bx,by-24+fl);
  ctx.quadraticCurveTo(bx+4,by-14-fl,bx+8,by+4);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-4.5,by+4);ctx.quadraticCurveTo(bx,by-12+fl,bx+4.5,by+4);
  ctx.closePath();ctx.fill();
}
function drawRings11(t){
  var cx=22.5*TILE,cy=20.2*TILE;
  var r=L.ringState?L.ringState():[3,1,6];
  var colors=["#e8bc4e","#2a9d8f","#7a8ae8"];
  var radii=[2.6*TILE,1.9*TILE,1.2*TILE];
  ell(cx,cy+10,3*TILE,.7*TILE,"rgba(10,20,50,.4)");
  for(var i=0;i<3;i++){
    ctx.strokeStyle=colors[i];ctx.lineWidth=4;
    ctx.beginPath();ctx.ellipse(cx,cy,radii[i],radii[i]*.62,0,0,6.283);ctx.stroke();
    var a=-Math.PI/2+r[i]*(Math.PI/4)+Math.sin(t*1.2+i)*.02;
    var gx=cx+Math.cos(a)*radii[i],gy=cy+Math.sin(a)*radii[i]*.62;
    ctx.fillStyle=colors[i];ctx.beginPath();
    ctx.moveTo(gx,gy-13);ctx.lineTo(gx+9,gy);ctx.lineTo(gx,gy+13);ctx.lineTo(gx-9,gy);
    ctx.closePath();ctx.fill();
    circ(gx,gy,3.4,"#ffffff");
  }
  /* true north marker */
  ctx.fillStyle="#fff3d0";ctx.beginPath();
  ctx.moveTo(cx,cy-2.6*TILE*.62-20);ctx.lineTo(cx+7,cy-2.6*TILE*.62-6);
  ctx.lineTo(cx-7,cy-2.6*TILE*.62-6);ctx.closePath();ctx.fill();
}
var _render11=render;
render=function(t){
  _render11(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness11();
  if(P.map==="world"){
    if((dist(P.x,P.y,129,27)<38||dist(ship.x,ship.y,129,27)<38)&&(!window.__shoreUp||__shoreUp("marginalia"))){
      var tintA=1-dark*.45;
      for(var gy=21;gy<33;gy++)for(var gx=118;gx<141;gx++){
        var ex=(gx+.5-129)/10.5,ey=(gy+.5-27)/5.2;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*3.9,gy*6.1)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(42,157,143,"+(.34*tintA).toFixed(3)+")");
      }
      ell(124*TILE,30.3*TILE,1.8*TILE,.8*TILE,"rgba(44,58,110,.8)");
      ell(124*TILE,30.3*TILE,1.1*TILE,.5*TILE,"rgba(255,255,255,.85)");
      ell(137*TILE,25.6*TILE,1.6*TILE,.7*TILE,"rgba(44,58,110,.8)");
      ell(137*TILE,25.6*TILE,1*TILE,.45*TILE,"rgba(255,255,255,.85)");
      TREES.forEach(function(tr){
        if(!tr.margin)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(42,157,143,"+(.42*tintA).toFixed(3)+")");
        circ(tx+8*tr.s,ty-56*tr.s,3,"#e8bc4e");
      });
      ROCKS.forEach(function(rk){
        if(!rk.margin)return;
        var rx=(rk.x+.5)*TILE,ry=(rk.y+1)*TILE;
        ctx.fillStyle="rgba(42,157,143,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*rk.s,ry);ctx.lineTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+12*rk.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(232,188,78,.95)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*rk.s,ry-46*rk.s);ctx.lineTo(rx+4*rk.s,ry-14*rk.s);ctx.stroke();
        circ(rx+2*rk.s,ry-48*rk.s,3.4,"#ffffff");
      });
      drawDoorArch(t,129.5,31.4);
      drawTerraceFire11(127.5,30.5,t);
      drawPortal(120.5,24.5,t);
      [[123,30],[124,31],[123,31]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#1f4a44");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#2a9d8f");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#e8bc4e");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(124+bi*4)*TILE,by0=(27.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#e8bc4e","#2a9d8f","#c83a4a","#2c3a6e"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard11(123.5,26.5,t,"REGATTA");
      drawBoard11(134.5,26.5,t,"SEASON");
      drawBoard11(117.5,30.5,t,"FINAL");
    }
    if(dist(P.x,P.y,142.5,56.5)<30)drawPortal(142.5,56.5,t);
    if(dist(P.x,P.y,62.5,57.5)<30){
      0;
      if(L.finalReady&&L.finalReady()){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var finalLabel="SEASON FINAL · ODESSA HERSELF";
        ctx.strokeText(finalLabel,62.5*TILE,55.2*TILE);
        ctx.fillStyle="#ffd8de";
        ctx.fillText(finalLabel,62.5*TILE,55.2*TILE);
      }
    }
    /* shore-leave lanterns, chapter three: a warm light where the
       crew can rest a third time */
    if(L.shoreLeave3){
      L.shoreLeave3.forEach(function(sl){
        if(flag("leave3_"+sl.id))return;
        if(sl.needs&&!flag(sl.needs))return;
        if(dist(P.x,P.y,sl.x,sl.y)>30)return;
        var lx=sl.x*TILE,ly=sl.y*TILE-18+Math.sin(t*2.4+sl.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(255,220,160,.65)");
        g.addColorStop(1,"rgba(255,220,160,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#fff3d0");
      });
    }
    /* the third verse: rings turning in margin order over still water */
    var verse3=L.stillVerse3State?L.stillVerse3State():null;
    if(L.stillWater&&(verse3||(L.stillVerse3Ready&&L.stillVerse3Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<4;ring++){
        var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(42,157,143,"+(0.55-ring*.1)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);ctx.stroke();
      }
      if(verse3){
        var noteColors=["#9a7ae8","#ffd98a","#3aa8d8","#b8e8e2","#7ad8a8"];
        for(var ni=0;ni<5;ni++){
          var na=t*.5+ni*(Math.PI*2/5);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="marginvault"){
    drawRings11(t);
    var nova=L.nova11State?L.nova11State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(42,157,143,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(42,157,143,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Vault too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="marginvault"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally11=L.ally11State?L.ally11State():null;
  if(ally11&&P.mode==="foot"){
    drawPerson(ally11.x,ally11.y,ally11.look,ally11.dir,ally11.walkPh,ally11.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally11.x*TILE,(ally11.y-2.1)*TILE);
    ctx.fillStyle="#ffd8de";ctx.fillText("Odessa Rusk",ally11.x*TILE,(ally11.y-2.1)*TILE);
  }
};
var _drawTideclamp11=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp11(e,t);
  if(e.kind!=="marginclamp"&&e.kind!=="palimpsestbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#2a9d8f";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#e8bc4e");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith11=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="redactor"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith11(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#2a9d8f";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.strokeStyle="#e8bc4e";
    ctx.beginPath();ctx.ellipse(x,y-26,52,32,0,0,6.283);ctx.stroke();
    ctx.fillStyle="#2a9d8f";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#2a9d8f");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith11(e,t);
  if(e.kind!=="inkwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#2a9d8f";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(20,60,60,.45)");
};
L.version="wick-expansion-11";
})();
