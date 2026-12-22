/* Wick Expansion IX, continued — Odessa dialogue, objectives, chart,
   menu & journal, HUD, and drawing the regatta and the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff9(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function hasOrb9(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness9(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}
var L=window.LEVIATHAN;

/* ---------- Odessa & Lowtide dialogue ---------- */
var _talkTo9=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Odessa Rusk"){
    if(L.odessaBerth()){
      var c=face();
      var lines=[
        ["Sixth berth, Gullwing. Bex writes that the Knife tolls nobody with manners and races everybody without. I taught her well.",
         "In a fight: the Polite Knife combo, G when the charge is ready. Ashore: supper, argued about twice as much. House rules."],
        ["Two captains, one weather. Wren says the Gullwing sails straighter with me aboard. Wren is biased and also correct.",
         "Eat before the dungeon, captain. Juna's rule. It's a good rule — I enforce it now."],
        ["The nameplate is in my sea-chest, wrapped in oilcloth. Identity, kept. The berth is mine, the crew is mine, the chord is ours.",
         "Manners impeccable, Gullwing. Violence otherwise. Sail on."]];
      showDialogue("Odessa Rusk — sixth berth · your crew",lines[c%lines.length]);
      return;
    }
    if(L.odessaCaptain()){
      face();
      showDialogue("Captain Odessa Rusk — the Polite Knife",[
        "Her captain, Gullwing, nameplate home and colors flying. I answer every Warden with H, my crew takes salvage shares off every boss you silence, and at every regatta the Knife races you herself.",
        "Eat before the dungeon, captain. Juna's rule. It's a good rule — both ships enforce it now."]);
      return;
    }
    if(L.odessaStage()===2&&(P.inv.nameplate||0)>0){
      face();L.odessaDecision();return;
    }
    if(L.odessaStage()===1){
      face();
      showDialogue("Captain Odessa Rusk — the Polite Knife",[
        "Gull's Rest, Gullwing. Sister Lowtide holds the Knife's nameplate, and the gulls guard it like a secret. ◆150, three spiral shells, or sit in her quiet — she accepts all three currencies.",
        "Bring her name home, and we talk about what the Knife owes this crew. Properly."]);
      return;
    }
    if(L.odessaQuestReady()&&L.odessaStage()===0){
      face();L.odessaQuestOffer();return;
    }
  }
  if(name==="Sister Lowtide"&&L.odessaStage()===1){
    face();L.odessaNameplate();return;
  }
  if(name==="Tomas Vane"&&L.ngCycle()>0&&!flag("tomasSecond")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasSecond");
    showDialogue("Tomas Vane — Steamwright",[
      "Captain. The boiler changed key in the night — same G, second verse. Machinery notices a listening, and this one's the "+(L.ngCycle()===1?"Second":"next")+".",
      "Crew, ship, fittings, hold — all carried over, all humming. The Wardens will fight in verses now, mind. Eat before the dungeon. Juna's rule travels between listenings."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb9("chord")&&!flag("ysoltChord")){
    face();setFlag("ysoltChord");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Chord Orb — five notes in one stone, humming in G and below G and first light all at once. I am not jealous. I am merely... taking notes at speed, in five colors, with both hands.",
      "Slot it and listen to what it dreams. If the dreams ever answer back, come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  _talkTo9(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective9=updateObjective;
updateObjective=function(){
  _updateObjective9();
  var race=L.raceState?L.raceState():null;
  if(race){
    var r=race.route;
    if(race.phase==="toStart")
      setObjective("<b>Regatta — "+r.name+":</b> board the Gullwing and sail to the start. Rival: <b>"+
        (r.rival==="Captain Odessa Rusk"&&L.odessaBerth()?"Bex, first mate of the Knife":r.rival)+
        "</b> · par "+L.fmtTime(r.par)+" · purse ◆"+r.prize+".");
    else if(race.phase==="countdown")
      setObjective("<b>Regatta — on the line.</b> Hold her steady, captain. Buoys in order, then the finish.");
    else
      setObjective("<b>Regatta — "+r.name+":</b> "+L.fmtTime(race.t)+" gone, par "+L.fmtTime(r.par)+
        (race.buoy<r.buoys.length?" · buoy <b>"+(race.buoy+1)+" / "+r.buoys.length+"</b> marked in teal.":
         " · <b>the finish</b> — sail her home, captain!"));
    return;
  }
  if(L.odessaStage()===1)
    setObjective("<b>Odessa's Name:</b> Sister Lowtide on <b>Gull's Rest</b> holds the Knife's nameplate — ◆150, three spiral shells, or sit in her quiet.");
  else if(L.odessaStage()===2)
    setObjective("<b>Odessa's Name:</b> bring the nameplate to <b>Odessa Rusk</b> at Kilnwatch dock — a choice between captains waits.");
  else if(L.odessaQuestReady()&&L.odessaStage()===0)
    setObjective("<b>Captain Odessa Rusk</b> has a personal matter, officially nonexistent. Find her at <b>Kilnwatch dock</b> on the Cindermere Coast.");
  else if(L.leviathanReady()&&P.map==="world")
    setObjective("The <b>Still Water</b> waits south of the Hollow Crown. Sail into the stillness with the whole chord — crew fed, lanterns lit, sword sheathed. Answer, don't threaten.");
  else if(flag("leviathanMet")&&L.ngUnlocked()&&P.map==="world"&&
          !(flag("aboveBoss")&&L.ngCycle()>0))
    setObjective("Leviathan has been <b>answered</b>, and the mystery holds. The <b>Second Listening</b> waits at Gulvane's shrine stones or Aurelith's chime green — begin again with crew, ship and gear, Wardens remixed.");
  else if(L.ngCycle()>0&&P.map==="world"&&!flag("aboveBoss"))
    setObjective("<b>Listening "+(L.ngCycle()+1)+":</b> the road re-set, the crew carried over, the Wardens remixed. Sail the chart whole again, captain — together, as always.");
};
var _updatePrompt9=updatePrompt;
updatePrompt=function(){
  _updatePrompt9();
  var label=null;
  if(P.map==="world"&&P.mode==="sail"&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<9)
    label="The Still Water";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(L.chartDests){
  L.chartDests.push(
    {id:"stillwater",name:"The Still Water",x:L.stillWater.x,y:L.stillWater.y,rx:6,ry:4,color:"#6a5ae8",
     known:function(){return L.chordWhole()||flag("leviathanMet")},
     visited:function(){return flag("leviathanMet")},
     gate:"The whole chord — above and below",
     desc:"South of the Hollow Crown the sea goes still, and something vast keeps time with the boiler's hum. Sail in with the whole chord, crew fed and sword sheathed, and answer."});
}

/* ---------- menu: sixth berth, journal, status ---------- */
function crewCount9(){
  return 1+(P.wrenJoined?1:0)+(P.marenJoined?1:0)+(P.q.tovaJoined?1:0)+
    (flag("brionyJoined")?1:0)+(L.odessaBerth()?1:0);
}
var _renderMenu9=renderMenu;
renderMenu=function(){
  _renderMenu9();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="crew"||menuTab==="status"||menuTab==="journal"){
    /* crew counts learn about the sixth berth */
    var walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);
    var node;
    while(node=walker.nextNode()){
      if(/Crew: \d+ \/ \d+/.test(node.nodeValue))
        node.nodeValue=node.nodeValue.replace(/Crew: \d+ \/ \d+/,"Crew: "+crewCount9()+" / 6");
      else if(/^\d+ \/ [45]$/.test(node.nodeValue.trim()))
        node.nodeValue=crewCount9()+" / 6";
    }
  }
  if(menuTab==="crew"){
    var div=document.createElement("div");
    var ds;
    if(L.odessaBerth())
      ds="Sixth berth, taken properly. Cutlass volley at your shoulder; combo: <b>The Polite Knife</b> (G). Two captains, one weather. Party ATK +1, DEF +1.";
    else if(L.odessaCaptain())
      ds="Captain of the Polite Knife, sailing your weather forever. Answers Wardens with <b>H</b>, takes salvage shares off silenced bosses, races every regatta herself.";
    else if(L.odessaStage()===2)
      ds="The nameplate is home. A choice between captains waits at Kilnwatch dock: the sixth berth, or two ships forever.";
    else if(L.odessaStage()===1)
      ds="A personal matter, officially nonexistent: her nameplate, salvaged by Sister Lowtide on Gull's Rest. Fetch it home.";
    else if(L.odessaQuestReady())
      ds="A personal matter, officially nonexistent. Find her at Kilnwatch dock — the sixth berth is being decided.";
    else
      ds="— sixth berth — Captain Odessa Rusk of the Polite Knife. Allies first, a deck battle second, then a personal matter.";
    div.innerHTML='<div class="row"><div class="icon">'+iconSVG("sword",
      L.odessaBerth()||L.odessaCaptain()?"#c83a4a":"#7a9ab0")+'</div>'+
      '<div class="grow"><div class="nm">Odessa Rusk'+(L.odessaBerth()?" · Lv "+P.lv:"")+'</div>'+
      '<div class="ds">'+ds+'</div></div></div>';
    body.appendChild(div);
  }
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(L.ngCycle()>0)extra.push("Began the <b>"+(L.ngCycle()===1?"Second":L.ngCycle()===2?"Third":"next")+
      " Listening</b> — crew, ship and gear carried over, the road re-set, the Wardens remixed.");
    Object.keys(L.remixBosses).forEach(function(kind){
      if(flag("remix_"+kind))
        extra.push("Silenced <b>"+L.remixBosses[kind].name+"</b> remixed, in verses — the "+
          GEAR[L.remixBosses[kind].gear].name+" is yours.");
    });
    if(L.odessaBerth())extra.push("<b>Odessa Rusk</b> took the sixth berth. Two captains, one weather, supper argued about twice as much.");
    else if(L.odessaCaptain())extra.push("<b>Odessa Rusk</b> stayed captain of the Polite Knife — two ships, one weather, forever.");
    else if(L.odessaStage()>=1)extra.push("Fetching <b>the Knife's nameplate</b> home for Odessa Rusk. A personal matter, officially nonexistent.");
    if(flag("raceChampion"))extra.push("Became <b>Champion of the Shore-to-Shore Regatta</b> — every route, every rival, the Pennant flying.");
    else if(L.raceWinsCount()>0)extra.push("Regatta routes won: <b>"+L.raceWinsCount()+" / "+L.races.length+"</b>. The board chalks itself patiently.");
    if(flag("leviathanMet"))extra.push("Answered <b>Leviathan</b> in the Still Water — not waking, not sleeping, listening back. The mystery holds, and holds you kindly.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(L.odessaStage()===1)undertakings.push("<b>Odessa's Name:</b> Sister Lowtide on Gull's Rest holds the nameplate — ◆150, three shells, or sit in her quiet.");
    else if(L.odessaStage()===2)undertakings.push("<b>Odessa's Name:</b> bring the nameplate to Odessa at Kilnwatch dock and choose — sixth berth, or two ships forever.");
    else if(L.odessaQuestReady()&&L.odessaStage()===0)undertakings.push("Find <b>Odessa Rusk</b> at Kilnwatch dock — a personal matter, officially nonexistent.");
    if(L.leviathanReady())undertakings.push("Sail into the <b>Still Water</b> south of the Hollow Crown with the whole chord — answer, don't threaten.");
    if(L.ngUnlocked())undertakings.push("Begin the <b>"+(L.ngCycle()===0?"Second":L.ngCycle()===1?"Third":"next")+
      " Listening</b> at Gulvane's shrine stones or Aurelith's chime green — crew, ship and gear carry over; Wardens remix.");
    if(!flag("raceChampion")){
      var open=L.races.filter(function(r){return r.known()&&!flag("raceWin_"+r.id)});
      if(open.length)undertakings.push("Race the <b>Shore-to-Shore Regatta</b> — boards at Gulvane, Kilnwatch, Galehaven, Vaelmere, Serein and Aurelith. Unwon charted routes: "+
        open.map(function(r){return r.name}).join(", ")+".");
    }
    if(labels.length>1&&undertakings.length){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
    /* the Second Listening, offered where the save code lives */
    var ngDiv=document.createElement("div");
    if(L.ngUnlocked()){
      ngDiv.innerHTML='<div class="slotlabel">The '+(L.ngCycle()===0?"Second":L.ngCycle()===1?"Third":"next")+' Listening — New Game+</div>'+
        '<p class="flavor" style="margin:0 0 8px">Begin the voyage again with level, gold, gear, Orbs, ship, crew and regard carried over. Bosses, puzzles and first landings re-set; foes stand longer and hit harder; each Warden fights remixed, in verses, for new charms. Your save code carries the cycle.</p>'+
        '<div class="saveRow"><button class="rowbtn" id="ngPlusBtn">BEGIN THE '+(L.ngCycle()===0?"SECOND":L.ngCycle()===1?"THIRD":"NEXT")+' LISTENING</button></div>';
    }else{
      ngDiv.innerHTML='<div class="slotlabel">The Second Listening — New Game+</div>'+
        '<p class="flavor" style="margin:0 0 8px">Locked until the whole chord is heard — the Unheard silenced below, the First Listener silenced above. Then the voyage can begin again, harder and remixed, with everything it taught you.</p>';
    }
    body.appendChild(ngDiv);
    var ngBtn=document.getElementById("ngPlusBtn");
    if(ngBtn)ngBtn.addEventListener("click",function(){
      closeOverlays();L.startSecondListening();
    });
  }
  if(menuTab==="status"){
    var bits=[];
    if(L.ngCycle()>0)bits.push("Listening "+(L.ngCycle()+1)+" — Wardens remixed.");
    if(L.odessaBerth())bits.push("Odessa Rusk holds the sixth berth.");
    else if(L.odessaCaptain())bits.push("Odessa Rusk sails your weather as captain of the Knife.");
    if(flag("raceChampion"))bits.push("Champion of the Regatta.");
    else if(L.raceWinsCount()>0)bits.push("Regatta routes won: "+L.raceWinsCount()+" / "+L.races.length+".");
    if(flag("leviathanMet"))bits.push("Leviathan, answered. The mystery holds.");
    if(bits.length){
      var sdiv=document.createElement("div");
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD9=updateHUD;
updateHUD=function(){
  _updateHUD9();
  var sub=$("allySub");
  if(sub&&L.odessaBerth())sub.textContent="crew!";
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  var race=L.raceState?L.raceState():null;
  if(race){
    extra=race.phase==="toStart"?"Regatta: sail to the start":
      race.phase==="countdown"?"Regatta: on the line…":
      "Regatta "+L.fmtTime(race.t)+" / par "+L.fmtTime(race.route.par)+
      (race.buoy<race.route.buoys.length?" · buoy "+(race.buoy+1)+"/"+race.route.buoys.length:" · FINISH");
  }else if(L.ngCycle()>0)extra="Listening "+(L.ngCycle()+1);
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: boards, buoys, rival, still water, remix aura ---------- */
function drawBoard9(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#1f4a44");
  R(bx-20,by-54,40,24,"#f2e4c8");
  ctx.strokeStyle="#2a9d8f";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  ctx.fillStyle="#c83a4a";ctx.beginPath();
  ctx.moveTo(bx+12,by-58);ctx.lineTo(bx+26,by-52);ctx.lineTo(bx+12,by-46);
  ctx.closePath();ctx.fill();
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e4630";ctx.fillText(word,bx,by-30);
}
function drawRival9(rv,t,name){
  var x=rv.x*TILE,y=rv.y*TILE+Math.sin(t*1.3+5)*2.2;
  ctx.save();ctx.translate(x,y);ctx.rotate(rv.heading+Math.PI/2);
  ell(0,16,30,10,"rgba(10,50,80,.35)");
  ctx.fillStyle="#2a2a34";ctx.beginPath();
  ctx.moveTo(-17,26);ctx.quadraticCurveTo(-20,-6,0,-40);
  ctx.quadraticCurveTo(20,-6,17,26);ctx.quadraticCurveTo(0,34,-17,26);
  ctx.closePath();ctx.fill();
  ctx.strokeStyle="#e0452f";ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(-16,20);ctx.quadraticCurveTo(0,28,16,20);ctx.stroke();
  ctx.fillStyle="#c83a4a";ctx.beginPath();
  ctx.moveTo(0,-34);ctx.lineTo(0,8);ctx.lineTo(19,6);ctx.closePath();ctx.fill();
  ctx.fillStyle="#3a3a4e";ctx.beginPath();
  ctx.moveTo(0,-30);ctx.lineTo(0,4);ctx.lineTo(-16,3);ctx.closePath();ctx.fill();
  R(-2,-38,4,58,"#3a2c20");
  circ(0,-40,4.4,"#ffe9a8");
  ctx.restore();
  if(dist(rv.x,rv.y,ship.x,ship.y)<19){
    ctx.font="800 14px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText(name,x,y-58);
    ctx.fillStyle="#fff3d0";ctx.fillText(name,x,y-58);
  }
}
var BOARDS9=[[113.5,68.5],[116.5,113.5],[54.5,109.5],[37.5,109.5],[87.5,111.5]];
var _render9=render;
render=function(t){
  _render9(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  if(P.map==="world"){
    BOARDS9.forEach(function(b){
      if(dist(P.x,P.y,b[0],b[1])<30)drawBoard9(b[0],b[1],t,"REGATTA");
    });
    /* the Still Water: rings, and — during the encounter — the vastness */
    var st=L.stillWater;
    if(dist(ship.x,ship.y,st.x,st.y)<34||dist(P.x,P.y,st.x,st.y)<34){
      var lev=L.leviathanState?L.leviathanState():null;
      var cx=st.x*TILE,cy=st.y*TILE;
      if(lev||L.leviathanReady()){
        for(var ring=0;ring<4;ring++){
          var rr=(3.2+ring*2.6+Math.sin(t*.7+ring)*.35)*TILE;
          ctx.strokeStyle="rgba(154,122,232,"+(0.5-ring*.1)+")";
          ctx.lineWidth=2.4;
          ctx.beginPath();ctx.ellipse(cx,cy,rr,rr*.42,0,0,6.283);ctx.stroke();
        }
      }
      if(lev){
        /* a silhouette the size of a weather system, under the water */
        var breathe=Math.sin(t*.45)*10;
        ctx.fillStyle="rgba(16,24,52,.62)";
        ctx.beginPath();
        ctx.ellipse(cx,cy+26+breathe,15*TILE,3.6*TILE,-.06,0,6.283);ctx.fill();
        ctx.fillStyle="rgba(10,16,40,.55)";
        ctx.beginPath();
        ctx.ellipse(cx-4*TILE,cy+18+breathe,9*TILE,2.6*TILE,-.1,0,6.283);ctx.fill();
        /* a spine of dim lights, like lanterns on a far shore */
        for(var li=0;li<9;li++){
          var lx=cx+(li-4)*3.1*TILE;
          var ly=cy+8+breathe+Math.sin(li*1.3+t*.6)*7;
          var lg=ctx.createRadialGradient(lx,ly,1,lx,ly,30);
          lg.addColorStop(0,"rgba(255,233,168,.9)");
          lg.addColorStop(1,"rgba(255,233,168,0)");
          ctx.fillStyle=lg;ctx.beginPath();ctx.arc(lx,ly,30,0,6.283);ctx.fill();
          circ(lx,ly,3.2,"#fff3c8");
        }
        /* the regard: an eye, or a lantern, or a star where none should be */
        var ex=cx-9.5*TILE,ey=cy+14+breathe;
        var eg=ctx.createRadialGradient(ex,ey,2,ex,ey,64);
        eg.addColorStop(0,"rgba(255,248,220,.95)");
        eg.addColorStop(.35,"rgba(154,122,232,.55)");
        eg.addColorStop(1,"rgba(154,122,232,0)");
        ctx.fillStyle=eg;ctx.beginPath();ctx.arc(ex,ey,64,0,6.283);ctx.fill();
        ell(ex,ey,17,10,"#fff8dc");
        ell(ex,ey,6,9,"#1a1440");
        /* five note-lights around the Gullwing */
        var noteColors=["#3aa8d8","#7ad8a8","#9a7ae8","#b8e8e2","#ffd98a"];
        for(var ni=0;ni<5;ni++){
          var na=t*.5+ni*(Math.PI*2/5);
          var nx=ship.x*TILE+Math.cos(na)*2.6*TILE;
          var ny=ship.y*TILE+Math.sin(na)*1.5*TILE-14;
          circ(nx,ny,5,noteColors[ni]);
          circ(nx-1.6,ny-1.6,1.8,"#ffffff");
        }
      }
    }
    /* regatta: buoys, finish ring, rival */
    var race=L.raceState?L.raceState():null;
    if(race&&P.mode==="sail"){
      var r=race.route;
      r.buoys.forEach(function(b,i){
        var bx=b[0]*TILE,by=b[1]*TILE+Math.sin(t*2+i)*3;
        var next=i===race.buoy&&race.phase==="racing";
        var done=i<race.buoy;
        ell(bx,by+10,20,6,"rgba(10,50,80,.35)");
        ctx.fillStyle=done?"#8ad86a":next?"#2a9d8f":"#c8d4de";
        ctx.beginPath();
        ctx.moveTo(bx-13,by+8);ctx.lineTo(bx,by-22);ctx.lineTo(bx+13,by+8);
        ctx.closePath();ctx.fill();
        R(bx-13,by+2,26,5,"#fff3d0");
        circ(bx,by-26,4.6,next?"#ffe08a":"#fff3d0");
        if(next){
          ctx.strokeStyle="rgba(42,157,143,.85)";ctx.lineWidth=3;
          ctx.beginPath();ctx.ellipse(bx,by+8,6*TILE,2.5*TILE,0,0,6.283);ctx.stroke();
          var beam=ctx.createRadialGradient(bx,by-26,2,bx,by-26,90);
          beam.addColorStop(0,"rgba(255,224,138,.75)");
          beam.addColorStop(1,"rgba(255,224,138,0)");
          ctx.fillStyle=beam;ctx.beginPath();ctx.arc(bx,by-26,90,0,6.283);ctx.fill();
        }
        ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
        var bl="buoy "+(i+1)+(done?" ✓":next?" — round her!":"");
        ctx.strokeText(bl,bx,by-40);ctx.fillStyle="#fff3d0";ctx.fillText(bl,bx,by-40);
      });
      var to=LANDINGS.filter(function(sp){return sp.id===r.to})[0];
      if(to&&race.buoy>=r.buoys.length&&race.phase==="racing"){
        var fx=to.shipX*TILE,fy=to.shipY*TILE;
        ctx.strokeStyle="rgba(255,224,138,.9)";ctx.lineWidth=3.4;
        ctx.beginPath();ctx.ellipse(fx,fy,7.5*TILE,3.1*TILE,0,0,6.283);ctx.stroke();
        ctx.font="800 15px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
        ctx.strokeText("FINISH",fx,fy-3.6*TILE);
        ctx.fillStyle="#ffe08a";ctx.fillText("FINISH",fx,fy-3.6*TILE);
      }
      if(race.phase!=="toStart"||dist(race.rival.x,race.rival.y,ship.x,ship.y)<24)
        drawRival9(race.rival,t,
          r.rival==="Captain Odessa Rusk"&&L.odessaBerth()?"the Polite Knife (Bex)":
          r.rival==="Captain Odessa Rusk"?"the Polite Knife":r.rival);
    }
    /* quest & listening markers, gentle gold */
    var markers=[];
    if(L.odessaStage()===1)markers.push({x:13.5,y:63.5});
    if(L.odessaStage()===2)markers.push({x:115.5,y:70.5});
    if(L.odessaQuestReady()&&L.odessaStage()===0)markers.push({x:115.5,y:70.5});
    if(L.ngUnlocked()){markers.push({x:11.5,y:24.5});markers.push({x:92.5,y:110.5})}
    markers.forEach(function(mk){
      if(dist(mk.x,mk.y,P.x,P.y)>26)return;
      var lx=mk.x*TILE,ly=mk.y*TILE-18+Math.sin(t*2.4+mk.x)*2;
      var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
      g.addColorStop(0,"rgba(255,217,138,.65)");g.addColorStop(1,"rgba(255,217,138,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
      circ(lx,ly,3.6,"#fff3d0");
    });
  }
  /* remix nova telegraph */
  var nova=L.nova9State?L.nova9State():null;
  if(nova&&P.map!=="world"){
    var nx2=nova.x*TILE,ny2=nova.y*TILE;
    ctx.strokeStyle=nova.color;ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(nx2,ny2,2.3*TILE,0,6.283);ctx.stroke();
    ctx.globalAlpha=.26;ctx.fillStyle=nova.color;
    ctx.beginPath();ctx.arc(nx2,ny2,2.3*TILE,0,6.283);ctx.fill();ctx.globalAlpha=1;
  }
  /* remixed Warden aura */
  if(L.ngCycle()>0){
    enemies.forEach(function(e){
      if(!L.remixBosses[e.kind]||e.map!==P.map||e.hp<=0)return;
      var bx=e.x*TILE,by=e.y*TILE+Math.sin(t*2.4+e.t)*4;
      ctx.strokeStyle=L.remixBosses[e.kind].color;ctx.lineWidth=2.6;
      ctx.beginPath();ctx.arc(bx,by-30,52+Math.sin(t*3)*5,0,6.283);ctx.stroke();
      ctx.beginPath();ctx.arc(bx,by-30,64+Math.sin(t*3+1)*5,0,6.283);ctx.stroke();
      if(dist(e.x,e.y,P.x,P.y)<13){
        ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
        var label=L.remixBosses[e.kind].name+" — remixed";
        ctx.strokeText(label,bx,by-104);
        ctx.fillStyle="#fff3d0";ctx.fillText(label,bx,by-104);
      }
    });
  }
  /* Odessa, sixth berth, in the deep places too */
  if(L.odessaBerth()&&P.mode==="foot"&&P.map!=="world"){
    var on=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
    if(on)drawPerson(on.x,on.y,on.look,on.dir,on.walkPh,on.moving,
      {lantern:true,satchel:true});
  }
};
window.LEVIATHAN.version="wick-expansion-9";
})();
