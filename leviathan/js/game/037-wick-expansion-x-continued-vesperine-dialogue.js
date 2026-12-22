/* Wick Expansion X, continued — Vesperine dialogue, objectives,
   chart, menu & journal, HUD, and drawing the dusk shore */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff10(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function hasOrb10(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness10(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;
function ngCycle10(){return L.ngCycle?L.ngCycle():0}

/* ---------- Vesperine & old-shore dialogue ---------- */
var _talkTo10=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Selene Marr"){
    face();
    showDialogue("Selene Marr — The Last Light",flag("vesperBoss")?
      ["The lamps stand true and the terrace sleeps properly for the first time in three hundred years. Six cups, captain — the good prices, and broth that holds the dusk.",
       "Iona writes that dawn approves. I wrote back that dusk approves of dawn, which is the whole arrangement, really."]:
      ["Selene Marr. I keep the inn, the dock ledger, and the sunset, in that order of difficulty. Six cups, captain — I count crews the way Iona counts sunrises.",
       "Mind you don't go listening at the Vespers door after dark. Some guests swear the Between Listener rehearses down there, in six lamps. I tell them it's the terrace lights arguing. Mostly I believe that."],
      function(){openShop("lastLight")});
    return;
  }
  if(name==="Noor Quill"){
    face();
    showDialogue("Noor Quill — Noor's Lamps",P.marenJoined?
      ["Cousin Maren sails with you, then. She charts the water her light can't reach; I make the lights that argue with the dark. Tell her the terrace lamps miss her margins.",
       "Duskweave, captain, and a vesper charm. It has stood in the Between for three hundred years and looks like it meant to."]:
      ["Noor Quill. Maren's cousin — she charts the water her light can't reach, I make the lights that argue with the dark. Sisters in trade, rivals in everything else.",
       "The Vesperblade is below, in the Vespers, and no — I won't sell you a copy. Some things the lamps keep."],
      function(){openShop("noorLamps")});
    return;
  }
  if(name==="Tam Rook"){
    face();
    showDialogue("Tam Rook — Provisions & Fisher",[
      "Tam Rook. Provisions, potions, vesperberries from the terrace, and vesperglass for the trade — Ysolt in Gulvane pays ◆195 a crate and pretends she isn't excited.",
      "Vesperfin run violet off this dock — cool as last light, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."],
      function(){openShop("tam")});
    return;
  }
  if(name==="Corin Ashdown"){
    face();
    var st=L.seasonStanding?L.seasonStanding():{pts:0,rank:6};
    showDialogue("Captain Corin Ashdown — the Ashdown Gull",[
      "Captain Corin Ashdown, of the Ashdown Gull. Regatta rival, season ladder nuisance, and regular at Selene's table. You're standing "+st.rank+" on the season ladder with "+st.pts+" points, Gullwing — Odessa leads it, naturally, and I am arguing with both of you.",
      "The Long Dusk Run is mine to lose: Vesperine to Gulvane, buoys past Lantern Rock. Race it from the board, captain, or read the ladder and do the arithmetic of envy."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("vesperVisited")&&!flag("tomasVesper")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasVesper");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key at sunset — same G, dusk verse. Machinery notices a tenth shore, and this one's the Between.",
      "Vesperglass in the hold, lamps that argue, a Listener below the terrace. Eat before the dungeon. Juna's rule travels between listenings, and now between dawn and dusk."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb10("vesper")&&!flag("ysoltVesper")){
    face();setFlag("ysoltVesper");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Vesper Orb — last light in a stone, humming in G and below G and sunset all at once. I am not jealous. I am merely... taking notes at speed, in six colours, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back — backwards — come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Odessa Rusk"&&flag("vesperBoss")&&!flag("odessaVesperTalk")&&
     L.odessaSettled&&L.odessaSettled()){
    face();setFlag("odessaVesperTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Ten shores, Gullwing, and a Listener between dawn and dusk silenced in six lamps. Tolls, races, reefs, duels — and here we both are, past the end of the chart twice over.",
      "Shore leave on the Vesperine terrace, when the light holds still. Supper, argued about twice as much. House rule, both ships."]);
    return;
  }
  _talkTo10(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective10=updateObjective;
updateObjective=function(){
  _updateObjective10();
  var race=L.raceState?L.raceState():null;
  if(race)return;
  if(P.map==="vespers"&&!flag("lampsDone")){
    var lit=0,s=L.lampState?L.lampState():42;
    for(var k=0;k<6;k++)if(s&(1<<k))lit++;
    setObjective("The <b>Unrung Vespers</b>: light all <b>six lamps</b> true — each lamp toggles itself and the two beside it ("+lit+" / 6 lit). The lever by the door resets the argument.");
  }else if(P.map==="vespers"&&flag("lampsDone")&&!flag("vesperBoss"))
    setObjective("The <b>Between Listener</b> is awake. Point true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the last light.");
  else if(L.stillVerse2Ready&&L.stillVerse2Ready()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown for the <b>second verse</b> — answer backwards: above, prism, below G, gale, tide. Crew fed, lanterns lit, sword sheathed.");
  else if(ngCycle10()>=1&&flag("emberVisited")&&!flag("vesperVisited")&&P.map==="world")
    setObjective("Maren has charted the <b>dusk current</b>: <b>Vesperine</b>, the tenth shore, lies east-northeast past Cindermere — Second Listening water. Press <b>C</b> for the great chart.");
  else if(flag("vesperVisited")&&!flag("vesperBoss")&&P.map==="world"&&
          dist(P.x,P.y,134,54.9)<22)
    setObjective("<b>Vesperine</b>, the Listening Between: inn and lampwright north, provisions southeast, and the <b>Unrung Vespers</b> below the south lamps — six lamps, each arguing with its neighbours.");
};
var _updatePrompt10=updatePrompt;
updatePrompt=function(){
  _updatePrompt10();
  var label=null;
  if(P.map==="vespers")label="The Unrung Vespers";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,134,54.9)<16)
    label=dist(P.x,P.y,134,56)<8?"Vesperine":"The Dusk Terrace";
  else if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,134,54.9)<16&&(!window.__shoreUp||__shoreUp("vesperine")))
    label="The Dusk Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"vesperine",name:"Vesperine",x:134,y:54.9,rx:10,ry:3.9,color:"#b88ae8",
     known:function(){return ngCycle10()>=1||flag("vesperVisited")},
     visited:function(){return flag("vesperVisited")},
     gate:"Second Listening water",
     desc:"The Listening Between, tenth shore: lamp terraces, mirror pools, Selene's inn, Noor's lamps, and the Unrung Vespers below. Charted only once the voyage has begun again; the dusk current opens past Cindermere."});
}

/* ---------- menu: journal & status ---------- */
var _renderMenu10=renderMenu;
renderMenu=function(){
  _renderMenu10();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("vesperVisited"))extra.push("Made port at <b>Vesperine</b>, the Listening Between — tenth shore, charted on the second listening.");
    if(flag("lampsDone"))extra.push("Lit the <b>six arguing lamps</b> of the Unrung Vespers true — gold, rose, violet, indigo, silver, dusk.");
    if(flag("vesperBoss"))extra.push("Silenced <b>the Between Listener</b> below Vesperine. The chord, heard between dawn and dusk.");
    if(hasOrb10("vesper"))extra.push("Claimed the <b>Vesper Orb</b>, last light in a stone.");
    var leaveDone=(L.odessaLeave||[]).filter(function(sl){return flag("leave_"+sl.id)}).length;
    if(leaveDone)extra.push("Shore leave with <b>Odessa Rusk</b>: "+leaveDone+" / 3 afternoons. Rivals, allies, and supper.");
    if(L.seasonStanding){
      var st=L.seasonStanding();
      if(st.pts>0)extra.push("Regatta Season: <b>"+st.pts+" points</b>, standing "+st.rank+" of 6 on the ladder. Odessa leads it, naturally.");
    }
    if(flag("stillVerse2Met"))extra.push("Answered <b>Leviathan</b> a second time, backwards — and it asked a question back. The mystery deepens, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(ngCycle10()>=1&&flag("emberVisited")&&!flag("vesperVisited"))
      undertakings.push("Sail the <b>dusk current</b> east-northeast past Cindermere to <b>Vesperine</b>, the tenth shore — Second Listening water.");
    else if(ngCycle10()<1)
      undertakings.push("Maren's margin east-northeast of Cindermere is blank, on purpose. Some shores are charted only on a <b>second listening</b>.");
    if(flag("vesperVisited")&&!flag("vesperBoss"))
      undertakings.push("Light the <b>six arguing lamps</b> below Vesperine and face the <b>Between Listener</b> — eat first. Selene's rule.");
    if(L.odessaSettled&&L.odessaSettled()){
      var openLeave=(L.odessaLeave||[]).filter(function(sl){return !flag("leave_"+sl.id)});
      if(openLeave.length)undertakings.push("Shore leave with <b>Odessa Rusk</b> waits: "+
        openLeave.map(function(sl){return sl.label.replace("Shore leave with Odessa ","")}).join(", ")+".");
    }
    if(L.seasonStanding&&L.seasonStanding().pts<120)
      undertakings.push("Climb the <b>Regatta Season ladder</b> — boards at Gulvane pier and Vesperine. A win is ten points, beating par five more.");
    if(L.stillVerse2Ready&&L.stillVerse2Ready())
      undertakings.push("Sail into the <b>Still Water</b> for the <b>second verse</b> — answer backwards, above first. Answer, don't threaten.");
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
  }
  if(menuTab==="status"){
    var bits=[];
    if(flag("vesperBoss"))bits.push("The Between Listener, silenced.");
    else if(flag("vesperVisited"))bits.push("Vesperine, tenth shore, charted.");
    if(L.seasonStanding&&L.seasonStanding().pts>0)
      bits.push("Regatta Season: "+L.seasonStanding().pts+" pts, standing "+L.seasonStanding().rank+" of 6.");
    if(flag("stillVerse2Met"))bits.push("Leviathan answered twice. The mystery deepens.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD10=updateHUD;
updateHUD=function(){
  _updateHUD10();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(P.map==="vespers"&&!flag("lampsDone")&&L.lampState){
    var lit=0,s=L.lampState();
    for(var k=0;k<6;k++)if(s&(1<<k))lit++;
    extra="Lamps "+lit+" / 6";
  }else if(L.stillVerse2Ready&&L.stillVerse2Ready()&&P.mode==="sail")
    extra="The second verse waits";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: dusk terrace, lamps, boards, markers ---------- */
function drawBoard10(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#3a2c5e");
  R(bx-20,by-54,40,24,"#f2e4c8");
  ctx.strokeStyle="#b88ae8";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#c83a4a";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e4630";ctx.fillText(word,bx,by-30);
}
function drawLamp10(lamp,i,t){
  var bx=lamp.x*TILE,by=lamp.y*TILE;
  var lit=L.lampLit?L.lampLit(i):false;
  ell(bx,by+8,17,5,"rgba(10,20,50,.4)");
  R(bx-2.5,by-34,5,42,"#4a3a5e");
  if(lit){
    var g=ctx.createRadialGradient(bx,by-44,2,bx,by-44,58);
    g.addColorStop(0,"rgba(255,240,200,.85)");
    g.addColorStop(1,"rgba(255,240,200,0)");
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(bx,by-44,58,0,6.283);ctx.fill();
  }
  ctx.fillStyle=lit?lamp.color:"#3a3450";ctx.beginPath();
  ctx.moveTo(bx,by-62);ctx.lineTo(bx+13,by-44);ctx.lineTo(bx,by-32);ctx.lineTo(bx-13,by-44);
  ctx.closePath();ctx.fill();
  circ(bx,by-44,lit?5:3,lit?"#fff8dc":"#6a6488");
  if(lit)circ(bx-1.6,by-45.6,1.8,"#ffffff");
}
function drawTerraceFire10(x,y,t){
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
var _render10=render;
render=function(t){
  _render10(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness10();
  if(P.map==="world"){
    if((dist(P.x,P.y,134,54.9)<38||dist(ship.x,ship.y,134,54.9)<38)&&(!window.__shoreUp||__shoreUp("vesperine"))){
      var tintA=1-dark*.45;
      for(var gy=51;gy<61;gy++)for(var gx=124;gx<145;gx++){
        var ex=(gx+.5-134)/10,ey=(gy+.5-54.9)/3.9;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*3.7,gy*6.3)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(184,138,232,"+(.42*tintA).toFixed(3)+")");
      }
      ell(130*TILE,58.3*TILE,1.8*TILE,.8*TILE,"rgba(184,138,232,.75)");
      ell(130*TILE,58.3*TILE,1.1*TILE,.5*TILE,"rgba(255,255,255,.85)");
      ell(139*TILE,53.6*TILE,1.6*TILE,.7*TILE,"rgba(184,138,232,.75)");
      ell(139*TILE,53.6*TILE,1*TILE,.45*TILE,"rgba(255,255,255,.85)");
      TREES.forEach(function(tr){
        if(!tr.vesper)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(138,106,200,"+(.45*tintA).toFixed(3)+")");
      });
      ROCKS.forEach(function(r){
        if(!r.vesper)return;
        var rx=(r.x+.5)*TILE,ry=(r.y+1)*TILE;
        ctx.fillStyle="rgba(184,138,232,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*r.s,ry);ctx.lineTo(rx+2*r.s,ry-46*r.s);ctx.lineTo(rx+12*r.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(232,122,154,.9)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*r.s,ry-46*r.s);ctx.lineTo(rx+4*r.s,ry-14*r.s);ctx.stroke();
        circ(rx+2*r.s,ry-48*r.s,3.4,"#ffffff");
      });
      drawDoorArch(t,134.5,59.4);
      drawTerraceFire10(132.5,58.5,t);
      drawPortal(131.5,53.5,t);
      [[128,58],[129,59],[128,59]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#5a4a7a");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#b88ae8");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#e87a9a");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(129+bi*4)*TILE,by0=(55.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#e8a13a","#e87a9a","#b88ae8","#6a7ae8"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
      drawBoard10(127.5,55.5,t,"REGATTA");
      drawBoard10(128.5,57.5,t,"SEASON");
    }
    if(dist(P.x,P.y,89.5,114.5)<30)drawPortal(89.5,114.5,t);
    if(dist(P.x,P.y,66.5,57.5)<30){
      0;
      if(L.seasonStanding&&L.seasonStanding().pts>0){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        var seasonLabel="SEASON · "+L.seasonStanding().pts+" PTS · "+L.seasonStanding().rank+" OF 6";
        ctx.strokeText(seasonLabel,66.5*TILE,55.2*TILE);
        ctx.fillStyle="#fff3d0";
        ctx.fillText(seasonLabel,66.5*TILE,55.2*TILE);
      }
    }
    /* shore-leave lanterns: a warm light where Odessa can rest */
    if(L.odessaSettled&&L.odessaSettled()&&L.odessaLeave){
      L.odessaLeave.forEach(function(sl){
        if(flag("leave_"+sl.id))return;
        if(dist(P.x,P.y,sl.x,sl.y)>30)return;
        var lx=sl.x*TILE,ly=sl.y*TILE-18+Math.sin(t*2.4+sl.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(255,190,200,.65)");
        g.addColorStop(1,"rgba(255,190,200,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#ffd8de");
      });
    }
    /* the second verse: rings turning backwards over still water */
    var verse2=L.stillVerse2State?L.stillVerse2State():null;
    if(L.stillWater&&(verse2||(L.stillVerse2Ready&&L.stillVerse2Ready()))&&
       (dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<34||
        dist(P.x,P.y,L.stillWater.x,L.stillWater.y)<34)){
      var cx=L.stillWater.x*TILE,cy=L.stillWater.y*TILE;
      for(var ring=0;ring<4;ring++){
        var rr=(3.2+ring*2.6+Math.sin(-t*.7+ring)*.35)*TILE;
        ctx.strokeStyle="rgba(184,138,232,"+(0.55-ring*.1)+")";
        ctx.lineWidth=2.4;
        ctx.beginPath();ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);ctx.stroke();
      }
      if(verse2){
        var noteColors=["#ffd98a","#b8e8e2","#9a7ae8","#7ad8a8","#3aa8d8"];
        for(var ni=0;ni<5;ni++){
          var na=-t*.5+ni*(Math.PI*2/5);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
  }else if(P.map==="vespers"){
    if(L.vesperLamps)
      L.vesperLamps.forEach(function(lamp,i){drawLamp10(lamp,i,t)});
    var nova=L.nova10State?L.nova10State():null;
    if(nova&&nova.phase==="warn"){
      var nx2=nova.x*TILE,ny2=nova.y*TILE;
      ctx.strokeStyle="rgba(184,138,232,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(184,138,232,.26)";
      ctx.beginPath();ctx.arc(nx2,ny2,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Odessa, sixth berth, in the Vespers too */
  if(L.odessaBerth&&L.odessaBerth()&&P.mode==="foot"&&P.map==="vespers"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
  var ally10=L.ally10State?L.ally10State():null;
  if(ally10&&P.mode==="foot"){
    drawPerson(ally10.x,ally10.y,ally10.look,ally10.dir,ally10.walkPh,ally10.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally10.x*TILE,(ally10.y-2.1)*TILE);
    ctx.fillStyle="#ffd8de";ctx.fillText("Odessa Rusk",ally10.x*TILE,(ally10.y-2.1)*TILE);
  }
};
var _drawTideclamp10=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp10(e,t);
  if(e.kind!=="duskclamp"&&e.kind!=="mirrorbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#b88ae8";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#e87a9a");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith10=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="betweenlistener"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith10(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#b88ae8";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.fillStyle="#b88ae8";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#b88ae8");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith10(e,t);
  if(e.kind!=="vesperwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#b88ae8";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(60,40,90,.45)");
};
L.version="wick-expansion-10";
})();
