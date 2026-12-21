/* Leviathan game script 159 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build except standalone path/text tweaks noted in README.md. */
/* =====================================================================
   ENGINE BAKE-OFF — playable HD Gulvane, built twice.
   Mike approved the HD pixel sample ("THIS is it!") and asked whether
   our custom engine really beats Phaser. Empirical answer: the same
   authored plaza, sprite sheets, collision spec, interactables and
   shell UI, implemented once on the custom canvas engine and once on
   Phaser 3 (bundled, lazy-loaded only when its tab is opened).
   The main game, saves and 33 shores are untouched.
   ===================================================================== */
(function(){
"use strict";
/* BAKEOFF-SHARED-START */
var SPEC={
  world:{w:960,h:720},
  spawn:{cap:{x:285,y:592},wren:{x:202,y:602},crab:{x:688,y:614}},
  plazaColliders:[
    [0,0,960,42],[0,0,92,252],[58,70,372,262],[58,252,150,108],
    [790,0,170,205],[455,48,300,58],[845,232,115,52],
    [548,178,232,138],[758,248,58,70],[392,278,58,58],
    [222,338,58,30],[104,438,52,58],[14,440,100,72],[42,352,20,58],
    [640,502,92,66],[742,296,54,38],
    [812,318,148,190],[884,492,76,228],[742,590,218,34],
    [806,622,154,40],[648,662,312,58],[0,702,648,18]
  ],
  plazaEllipse:{x:548,y:388,rx:98,ry:60},
  plazaOccluders:[
    {x:452,y:392,w:192,h:78,base:462},{x:548,y:238,w:232,h:78,base:316},
    {x:14,y:438,w:100,h:74,base:512},{x:640,y:500,w:92,h:68,base:568},
    {x:218,y:330,w:70,h:42,base:372}
  ],
  innColliders:[
    [0,0,960,66],[330,105,435,165],[105,235,165,140],[270,190,85,95],
    [695,285,175,125],[795,395,165,120],[110,390,165,120],[815,515,145,115],
    [0,640,390,80],[570,640,390,80],[545,585,180,75],[35,575,180,90],
    [0,0,40,720],[920,0,40,720]
  ],
  innOccluders:[
    {x:690,y:300,w:180,h:120,base:420},{x:790,y:400,w:170,h:120,base:520},
    {x:105,y:390,w:170,h:120,base:510},{x:810,y:520,w:150,h:110,base:630}
  ],
  innSpawn:{cap:{x:480,y:602},wren:{x:408,y:612}},
  plazaInteracts:[
    {id:"vendor",x:650,y:350,r:105,label:"Talk to Fenna Moss"},
    {id:"board",x:130,y:512,r:74,label:"Read the message board"},
    {id:"innDoor",x:302,y:358,r:62,label:"Enter the Drowned Bell Inn"}
  ],
  innInteracts:[
    {id:"hessa",x:545,y:296,r:82,label:"Talk to Mother Hessa"},
    {id:"exitDoor",x:480,y:656,r:70,label:"Step back outside"}
  ],
  crabPoints:[[620,614],[728,602],[668,642],[598,640],[700,618]]
};
var DIALOGUES={
  vendor:[["Fenna Moss","Captain! Mind the Tideclamp by the crates — it has been eyeing my plums all morning, and frankly, it has taste."],
          ["Wren Halloway","It snapped at me twice. Twice, Fenna. The second time felt personal."],
          ["Fenna Moss","Then take a plum for the road and tell Hessa the broth needs salt. She will pretend not to hear you. It is their whole relationship."]],
  board:[["Gulvane message board","WATCH BOUNTY — four beach Tideclamps, ◆90 on report. Spray first, clamp second."],
         ["Gulvane message board","REFIT FUND — lanterns, tanks, engine, in that order. Tomas Vane fits each stage at the Steamworks."],
         ["Gulvane message board","CHART NOTICE — Sothmere Isle, southwest. The stones hum in G. Start there. Don't go alone."]],
  hessa:[["Mother Hessa","Beds, broth, and no questions about the bell. Sit down before Wren starts climbing the furniture again."],
         ["Wren Halloway","That was one time, and the view from the rafters was worth it."],
         ["Mother Hessa","Eat something, both of you. Whatever is listening past the breakwater can wait until after supper."]]
};
var BAKE={
  open:false,mode:"custom",paused:false,dialogue:null,dlgIdx:0,
  input:{x:0,y:0},keys:{},promptId:null,clickTarget:null,phaserLoadMs:null,phaserReadyMs:null,
  engines:{}
};
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
var bakeStyle=el("style");
bakeStyle.textContent=
"#bakeOverlay{position:fixed;inset:0;z-index:34;display:none;align-items:center;justify-content:center;padding:10px;background:rgba(8,30,56,.68)}"+
"#bakeOverlay.show{display:flex}"+
"#bakeSheet{width:min(1060px,98vw);max-height:calc(100dvh - 20px);overflow:auto;padding:14px 16px 16px}"+
"#bakeSheet h2{font-family:Cinzel,serif;margin:0;font-size:21px;letter-spacing:.1em;color:#fff3d0}"+
".bakeHead{display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid rgba(242,205,114,.55);padding-bottom:10px;margin-bottom:10px}"+
".bakeTabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}"+
".bakeTab{min-height:46px;padding:9px 16px;border-radius:8px;border:2px solid rgba(242,205,114,.65);background:rgba(255,255,255,.06);color:#eaf7ff;font-weight:800;letter-spacing:.05em;font-size:13.5px}"+
".bakeTab.on{background:linear-gradient(180deg,#ffe9a8,#f2cd72);color:#4a3208;border-color:#9a7420}"+
"#bakeStage{position:relative;width:100%;height:min(66dvh,calc(min(1028px,96vw)*.75));min-height:340px;border:2px solid rgba(242,205,114,.75);border-radius:8px;overflow:hidden;background:#16324f;touch-action:none}"+
"@media (max-width:640px){#bakeStage{height:68dvh;min-height:430px}#bakeSheet{padding:10px}}"+
"#bakeCustom,#bakeCurrent{position:absolute;inset:0;width:100%;height:100%;display:block}"+
"#bakePhaser{position:absolute;inset:0;display:none}#bakePhaser canvas{display:block}"+
"#bakeCurrent{display:none;background:#7ec8e8;object-fit:contain}"+
"#bakeScore{position:absolute;inset:0;display:none;overflow:auto;padding:16px 18px;background:linear-gradient(160deg,rgba(24,64,110,.98),rgba(16,44,84,.98));color:#eaf7ff;font-size:14.5px;line-height:1.5}"+
"#bakeScore h3{font-family:Cinzel,serif;color:#ffe08a;letter-spacing:.08em;margin:14px 0 6px;font-size:16px}"+
"#bakeScore h3:first-child{margin-top:0}"+
"#bakeScore table{width:100%;border-collapse:collapse;margin:6px 0 10px;table-layout:fixed}"+
"#bakeScore th:first-child,#bakeScore td:first-child{width:17%}"+
"#bakeScore th,#bakeScore td{border-bottom:1px solid rgba(242,205,114,.3);padding:7px 8px;text-align:left;vertical-align:top}"+
"#bakeScore th{color:#ffe08a;font-size:12.5px;letter-spacing:.08em}"+
"#bakeHud{position:absolute;top:10px;left:10px;z-index:6;padding:7px 12px;border-radius:7px;background:rgba(14,44,84,.86);border:1.5px solid rgba(242,205,114,.7);color:#fff3d0;font-weight:800;font-size:12.5px;letter-spacing:.06em;pointer-events:none}"+
"#bakePrompt{position:absolute;left:50%;bottom:calc(118px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));transform:translateX(-50%);z-index:6;padding:8px 16px;border-radius:7px;background:rgba(14,44,84,.92);border:1.5px solid #f2cd72;color:#fff8e6;font-weight:800;font-size:14px;display:none;white-space:nowrap;max-width:94%}"+
"#bakePrompt .key{display:inline-block;background:#ffe08a;color:#274b5e;border-radius:4px;padding:1px 8px;margin-right:8px;font-size:12.5px}"+
"#bakeDlg{position:absolute;left:50%;bottom:calc(14px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));transform:translateX(-50%);width:min(620px,94%);z-index:9;padding:14px 18px 12px;display:none}"+
"#bakeDlg.show{display:block}"+
"#bakeDlgName{font-family:Cinzel,serif;font-weight:800;letter-spacing:.1em;color:#ffe08a;font-size:14px;margin-bottom:4px}"+
"#bakeDlgText{font-family:Alegreya,serif;font-size:17px;line-height:1.45;color:#fdf6e0;min-height:48px}"+
"#bakeDlgNext{float:right;margin-top:4px;min-height:40px;padding:7px 18px;border-radius:7px;border:2px solid #f2cd72;background:rgba(242,205,114,.18);color:#fff3d0;font-weight:800}"+
"#bakeJoy{position:absolute;left:16px;bottom:calc(18px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));width:112px;height:112px;border-radius:50%;border:2px solid rgba(255,243,208,.75);background:radial-gradient(circle,rgba(24,64,110,.25),rgba(24,64,110,.55));z-index:7;touch-action:none}"+
"#bakeJoyKnob{position:absolute;left:50%;top:50%;width:50px;height:50px;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle at 35% 30%,#fff3d0,#f2cd72 70%);border:2px solid rgba(90,60,10,.6)}"+
"#bakeBtns{position:absolute;right:14px;bottom:calc(16px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));display:grid;grid-template-columns:62px 62px;gap:9px;z-index:7}"+
".bakeBtn{width:62px;height:62px;border-radius:50%;border:2px solid rgba(255,243,208,.9);background:radial-gradient(circle at 35% 30%,rgba(48,120,180,.96),rgba(20,64,110,.96));color:#fff3d0;font-weight:800;font-size:11px;letter-spacing:.04em;padding:0}"+
".bakeBtn:active{transform:scale(.94)}#bakeAtk{background:radial-gradient(circle at 35% 30%,#e07a4a,#a8481f)}"+
"#bakeFade{position:absolute;inset:0;background:#0a1e38;opacity:0;pointer-events:none;transition:opacity .28s;z-index:8}"+
"#bakeStatus{position:absolute;inset:0;z-index:5;display:none;align-items:center;justify-content:center;text-align:center;padding:24px;color:#fff3d0;font-family:Alegreya,serif;font-size:18px;line-height:1.5;background:rgba(10,36,66,.72)}"+
".bakeNote{font-family:Alegreya,serif;font-style:italic;color:#c8e8f5;line-height:1.5;font-size:15px;margin:10px 2px 0}";
document.head.appendChild(bakeStyle);

var overlay=el("div");overlay.id="bakeOverlay";
overlay.innerHTML=
'<div class="sheet panel" id="bakeSheet">'+
'<div class="bakeHead"><h2>ENGINE BAKE-OFF · HD GULVANE</h2>'+
'<button class="closeBtn" id="bakeClose" type="button">EXIT ✕</button></div>'+
'<div class="bakeTabs" role="tablist">'+
'<button class="bakeTab on" data-bake-mode="custom" type="button">CUSTOM HD SLICE</button>'+
'<button class="bakeTab" data-bake-mode="phaser" type="button">PHASER HD SLICE</button>'+
'<button class="bakeTab" data-bake-mode="current" type="button">CURRENT ART</button>'+
'<button class="bakeTab" data-bake-mode="score" type="button">SCORECARD</button>'+
'<button class="bakeTab" id="bakePause" type="button">PAUSE</button></div>'+
'<div id="bakeStage">'+
'<canvas id="bakeCustom" role="application" tabindex="0" aria-label="Playable HD Gulvane plaza on the custom engine. Click or tap to walk."></canvas>'+
'<div id="bakePhaser" role="application" tabindex="0" aria-label="Playable HD Gulvane plaza on Phaser 3. Click or tap to walk."></div>'+
'<canvas id="bakeCurrent" width="960" height="540" aria-label="Current flat art for comparison"></canvas>'+
'<div id="bakeScore"></div>'+
'<div id="bakeHud">CUSTOM ENGINE · — FPS</div>'+
'<div id="bakePrompt"></div>'+
'<div id="bakeStatus"></div>'+
'<div id="bakeFade"></div>'+
'<div id="bakeJoy"><div id="bakeJoyKnob"></div></div>'+
'<div id="bakeBtns"><button class="bakeBtn" id="bakeSling" type="button">SLING<br>R</button>'+
'<button class="bakeBtn" id="bakeAtk" type="button">SWORD<br>F</button>'+
'<button class="bakeBtn" id="bakeTalk" type="button" style="grid-column:2">TALK<br>E</button></div>'+
'<div id="bakeDlg" class="panel"><div id="bakeDlgName"></div><div id="bakeDlgText"></div>'+
'<button id="bakeDlgNext" type="button">NEXT ▸</button></div>'+
'</div>'+
'<p class="bakeNote" id="bakeCaption">Same authored plaza, same sprite sheets, same collision spec — built twice. '+
'Walk with WASD / arrows, the joystick, or click / tap to walk. F swings the sword, R looses Wren\'s sling, E talks, reads the board, '+
'and opens the inn door. Try the fountain, the stall counter, the quay, and the Tideclamp by the crates in both.</p>'+
'</div>';
document.body.appendChild(overlay);
var stage=overlay.querySelector("#bakeStage"),
    hud=overlay.querySelector("#bakeHud"),
    promptEl=overlay.querySelector("#bakePrompt"),
    statusEl=overlay.querySelector("#bakeStatus"),
    fadeEl=overlay.querySelector("#bakeFade"),
    dlgEl=overlay.querySelector("#bakeDlg");

function setHud(text){hud.textContent=text}
function setPrompt(interact){
  BAKE.promptId=interact?interact.id:null;
  if(interact&&!BAKE.dialogue){
    promptEl.innerHTML='<span class="key">E</span>'+interact.label;
    promptEl.style.display="block";
  }else promptEl.style.display="none";
}
function showDialogue(lines){
  BAKE.dialogue=lines;BAKE.dlgIdx=0;setPrompt(null);
  dlgEl.classList.add("show");renderDlg();
}
function renderDlg(){
  var line=BAKE.dialogue[BAKE.dlgIdx];
  overlay.querySelector("#bakeDlgName").textContent=line[0];
  overlay.querySelector("#bakeDlgText").textContent=line[1];
  overlay.querySelector("#bakeDlgNext").textContent=
    BAKE.dlgIdx>=BAKE.dialogue.length-1?"DONE ▸":"NEXT ▸";
}
function advanceDlg(){
  if(!BAKE.dialogue)return;
  BAKE.dlgIdx++;
  if(BAKE.dlgIdx>=BAKE.dialogue.length){BAKE.dialogue=null;dlgEl.classList.remove("show")}
  else renderDlg();
}
overlay.querySelector("#bakeDlgNext").addEventListener("click",advanceDlg);
function activeEngine(){return BAKE.engines[BAKE.mode]}
function doAction(action){
  if(BAKE.dialogue){if(action==="interact")advanceDlg();return}
  var eng=activeEngine();
  if(eng&&eng.action)eng.action(action);
}
function handleInteract(id,eng){
  if(id==="vendor")showDialogue(DIALOGUES.vendor);
  else if(id==="board")showDialogue(DIALOGUES.board);
  else if(id==="hessa")showDialogue(DIALOGUES.hessa);
  else if(id==="innDoor")transition(eng,true);
  else if(id==="exitDoor")transition(eng,false);
}
function transition(eng,toInn){
  if(BAKE.transitioning)return;BAKE.transitioning=true;setPrompt(null);
  fadeEl.style.opacity="1";
  setTimeout(function(){
    eng.setInterior(toInn);
    fadeEl.style.opacity="0";BAKE.transitioning=false;
  },300);
}
function nearestInteract(x,y,interior){
  var list=interior?SPEC.innInteracts:SPEC.plazaInteracts,best=null,bd=1e9;
  list.forEach(function(it){
    var d=Math.hypot(x-it.x,y-it.y);
    if(d<it.r&&d<bd){bd=d;best=it}
  });
  return best;
}
function inputVector(){
  var x=BAKE.input.x,y=BAKE.input.y,k=BAKE.keys;
  if(k.left)x-=1;if(k.right)x+=1;if(k.up)y-=1;if(k.down)y+=1;
  var m=Math.hypot(x,y);
  if(m>1){x/=m;y/=m}
  return{x:x,y:y,run:!!k.run};
}
/* joystick + buttons (shared shell input; each engine consumes it) */
(function bindControls(){
  var joy=overlay.querySelector("#bakeJoy"),knob=overlay.querySelector("#bakeJoyKnob"),pid=null;
  function setKnob(dx,dy){knob.style.transform="translate(calc(-50% + "+dx+"px),calc(-50% + "+dy+"px))"}
  joy.addEventListener("pointerdown",function(e){pid=e.pointerId;joy.setPointerCapture(pid);move(e);e.preventDefault()});
  joy.addEventListener("pointermove",function(e){if(e.pointerId===pid)move(e)});
  function end(e){if(e.pointerId!==pid)return;pid=null;BAKE.input.x=BAKE.input.y=0;setKnob(0,0)}
  joy.addEventListener("pointerup",end);joy.addEventListener("pointercancel",end);
  function move(e){
    var r=joy.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
    var m=Math.hypot(dx,dy),max=r.width/2-8;
    if(m>max){dx*=max/m;dy*=max/m}
    BAKE.input.x=dx/max;BAKE.input.y=dy/max;setKnob(dx,dy);
  }
  [["#bakeAtk","attack"],["#bakeSling","sling"],["#bakeTalk","interact"]].forEach(function(pair){
    overlay.querySelector(pair[0]).addEventListener("pointerdown",function(e){
      e.preventDefault();doAction(pair[1]);
    });
  });
})();
stage.addEventListener("pointerdown",function(e){
  if(BAKE.mode!=="custom"&&BAKE.mode!=="phaser")return;
  if(e.target.closest("#bakeJoy,#bakeBtns,#bakeDlg"))return;
  var eng=activeEngine();
  if(eng&&eng.screenToWorld){
    var p=eng.screenToWorld(e.clientX,e.clientY);
    if(p)BAKE.clickTarget=p;
  }
});
document.addEventListener("keydown",function(e){
  if(!BAKE.open)return;
  var key=e.key.toLowerCase();
  var map={a:"left",arrowleft:"left",d:"right",arrowright:"right",
           w:"up",arrowup:"up",s:"down",arrowdown:"down",shift:"run"};
  if(map[key]){BAKE.keys[map[key]]=true;e.preventDefault();e.stopPropagation();return}
  if(key==="e"||key==="enter"||key===" "){doAction("interact");e.preventDefault();e.stopPropagation()}
  else if(key==="f"||key==="j"){doAction("attack");e.preventDefault();e.stopPropagation()}
  else if(key==="r"||key==="k"){doAction("sling");e.preventDefault();e.stopPropagation()}
  else if(key==="p"){togglePause();e.preventDefault();e.stopPropagation()}
  else if(key==="escape"){if(BAKE.dialogue)advanceDlg();else closeBake();e.preventDefault();e.stopPropagation()}
},true);
document.addEventListener("keyup",function(e){
  if(!BAKE.open)return;
  var map={a:"left",arrowleft:"left",d:"right",arrowright:"right",
           w:"up",arrowup:"up",s:"down",arrowdown:"down",shift:"run"};
  var key=e.key.toLowerCase();
  if(map[key]){BAKE.keys[map[key]]=false;e.preventDefault();e.stopPropagation()}
},true);
function togglePause(){
  BAKE.paused=!BAKE.paused;
  overlay.querySelector("#bakePause").textContent=BAKE.paused?"RESUME":"PAUSE";
  var eng=activeEngine();if(eng&&eng.setPaused)eng.setPaused(BAKE.paused);
}
overlay.querySelector("#bakePause").addEventListener("click",togglePause);
/* BAKEOFF-SHARED-END */

/* BAKEOFF-CUSTOM-START */
/* ---- A) CUSTOM: hand-rolled canvas loop, AABB+ellipse collision,
        breadcrumb follower, depth-sorted occluder crops, camera crop ---- */
var custom=(function(){
  var cv=overlay.querySelector("#bakeCustom"),c=cv.getContext("2d");
  var imgs={},raf=null,last=0,fps=60,interior=false,started=false;
  ["bg:assets/gulvane-plaza-hd.webp","inn:assets/gulvane-inn-hd.webp",
   "cap:assets/captain-hd.webp","wren:assets/wren-hd.webp","crab:assets/tideclamp-hd.webp"]
  .forEach(function(s){var p=s.split(":");var im=new Image();im.src=p[1];imgs[p[0]]=im});
  var cap={x:SPEC.spawn.cap.x,y:SPEC.spawn.cap.y,face:1,phase:0,moving:false,swing:0},
      wre={x:SPEC.spawn.wren.x,y:SPEC.spawn.wren.y,face:1,phase:0,moving:false,sling:0},
      crab={x:SPEC.spawn.crab.x,y:SPEC.spawn.crab.y,tx:620,ty:614,wait:0,snap:0,hop:0,face:-1},
      trail=[],stone=null,prompt=null,lastCam={x:0,y:0,zoom:1,rect:null};
  function ready(im){return im&&im.complete&&im.naturalWidth>0}
  function collide(x,y,r){
    var rects=interior?SPEC.innColliders:SPEC.plazaColliders;
    for(var i=0;i<rects.length;i++){
      var b=rects[i],nx=Math.max(b[0],Math.min(x,b[0]+b[2])),ny=Math.max(b[1],Math.min(y,b[1]+b[3]));
      if((x-nx)*(x-nx)+(y-ny)*(y-ny)<r*r)return true;
    }
    if(!interior){
      var e=SPEC.plazaEllipse,dx=(x-e.x)/(e.rx+r*.6),dy=(y-e.y)/(e.ry+r*.6);
      if(dx*dx+dy*dy<1)return true;
    }
    return false;
  }
  function move(ent,dx,dy,r){
    if(!collide(ent.x+dx,ent.y,r))ent.x+=dx;
    if(!collide(ent.x,ent.y+dy,r))ent.y+=dy;
  }
  function update(dt,t){
    var v=inputVector(),speed=v.run?262:188;
    if(Math.hypot(v.x,v.y)>.08)BAKE.clickTarget=null;
    else if(BAKE.clickTarget&&!BAKE.dialogue){
      var cdx=BAKE.clickTarget.x-cap.x,cdy=BAKE.clickTarget.y-cap.y,cd=Math.hypot(cdx,cdy);
      if(cd<12)BAKE.clickTarget=null;
      else{v.x=cdx/cd;v.y=cdy/cd}
    }
    cap.moving=Math.hypot(v.x,v.y)>.08&&!BAKE.dialogue;
    if(cap.moving){
      if(Math.abs(v.x)>.12)cap.face=v.x>0?1:-1;
      move(cap,v.x*speed*dt,v.y*speed*dt,15);
      cap.phase+=dt*9;
      trail.unshift({x:cap.x,y:cap.y});
      if(trail.length>240)trail.pop();
    }
    /* Wren follows the breadcrumb trail ~78px behind */
    var target=null,acc=0;
    for(var i=1;i<trail.length;i++){
      acc+=Math.hypot(trail[i].x-trail[i-1].x,trail[i].y-trail[i-1].y);
      if(acc>78){target=trail[i];break}
    }
    wre.moving=false;
    if(target){
      var dx=target.x-wre.x,dy=target.y-wre.y,d=Math.hypot(dx,dy);
      if(d>6){
        wre.moving=true;if(Math.abs(dx)>4)wre.face=dx>0?1:-1;
        var sp=Math.min(300,Math.max(150,d*3.2));
        move(wre,dx/d*sp*dt,dy/d*sp*dt,13);
        wre.phase+=dt*9;
      }
    }
    if(cap.swing>0)cap.swing-=dt;
    if(wre.sling>0){
      var before=wre.sling;wre.sling-=dt;
      if(before>.28&&wre.sling<=.28&&!interior)
        stone={x:wre.x+30*wre.face,y:wre.y-92,t:0,tx:crab.x,ty:crab.y-42};
    }
    if(stone){
      stone.t+=dt*2.6;
      if(stone.t>=1){stone=null;crab.snap=.7;crab.hop=.45}
    }
    if(!interior){
      crab.wait-=dt;
      var cdx=crab.tx-crab.x,cdy=crab.ty-crab.y,cd=Math.hypot(cdx,cdy);
      if(cd<8){
        if(crab.wait<=0){
          var p=SPEC.crabPoints[Math.floor(Math.random()*SPEC.crabPoints.length)];
          crab.tx=p[0];crab.ty=p[1];crab.wait=1.2+Math.random()*1.6;
        }
      }else if(crab.wait<=0){
        crab.face=cdx>0?1:-1;
        crab.x+=cdx/cd*42*dt;crab.y+=cdy/cd*42*dt;
      }
      if(Math.hypot(cap.x-crab.x,cap.y-crab.y)<96&&Math.sin(t*1.7)>.86)crab.snap=Math.max(crab.snap,.5);
      if(crab.snap>0)crab.snap-=dt;
      if(crab.hop>0)crab.hop-=dt;
    }
    prompt=nearestInteract(cap.x,cap.y,interior);
    setPrompt(prompt);
  }
  function sprite(im,row,col,x,baseY,h,face){
    if(!ready(im))return;
    var cw=im.naturalWidth/4,ch=im.naturalHeight/2,w=cw*h/ch;
    c.save();c.translate(x,baseY);if(face<0)c.scale(-1,1);
    c.drawImage(im,col*cw,row*ch,cw,ch,-w/2,-h,w,h);c.restore();
  }
  function shadow(x,y,w){c.save();c.globalAlpha=.27;c.fillStyle="#1c2a44";
    c.beginPath();c.ellipse(x,y,w,w*.2,0,0,6.283);c.fill();c.restore()}
  function sparkles(t,x0,y0,x1,y1,n,seed){
    c.save();
    for(var i=0;i<n;i++){
      var fx=((i*73+seed*131)%97)/97,fy=((i*41+seed*57)%89)/89;
      var tw=Math.sin(t*2.6+i*1.7+seed);if(tw<.3)continue;
      c.globalAlpha=(tw-.3)*.95;c.fillStyle="#eaf7ff";
      var x=x0+fx*(x1-x0),y=y0+fy*(y1-y0),r=1.5+((i*7)%3);
      c.fillRect(x-r,y-.7,r*2,1.4);c.fillRect(x-.7,y-r,1.4,r*2);
    }
    c.restore();
  }
  function glow(t,points){
    points.forEach(function(p,i){
      var fl=.15+.05*Math.sin(t*7+i*2.3);
      var g=c.createRadialGradient(p[0],p[1],2,p[0],p[1],54);
      g.addColorStop(0,"rgba(255,196,96,"+fl+")");g.addColorStop(1,"rgba(255,196,96,0)");
      c.fillStyle=g;c.beginPath();c.arc(p[0],p[1],54,0,6.283);c.fill();
    });
  }
  function drawBoard(){
    var x=104,y=438;
    shadow(x+26,500,34);
    c.fillStyle="#6e4a2c";c.fillRect(x+5,y+18,7,44);c.fillRect(x+40,y+18,7,44);
    c.fillStyle="#7a4a28";c.fillRect(x-4,y,60,11);
    c.fillStyle="#5e3a14";c.fillRect(x,y+9,52,42);
    c.fillStyle="#8a6a44";c.fillRect(x+4,y+13,44,34);
    for(var i=0;i<6;i++){
      var px=x+7+(i%3)*15,py=y+16+Math.floor(i/3)*17;
      c.save();c.translate(px+6,py+6);c.rotate(Math.sin(i*2.7)*.07);
      c.fillStyle=i%2?"#fff6e8":"#f2e4c8";c.fillRect(-6,-6,12,12);
      c.strokeStyle="rgba(90,70,50,.6)";c.lineWidth=1;
      for(var l=0;l<3;l++){c.beginPath();c.moveTo(-4,-2+l*3);c.lineTo(4,-2+l*3);c.stroke()}
      c.fillStyle=i===0?"#d84a3a":"#2a6e8a";c.beginPath();c.arc(0,-5,2,0,6.283);c.fill();
      c.restore();
    }
    var bob=Math.sin(performance.now()/280)*2;
    c.fillStyle="#d84a3a";c.beginPath();c.arc(x+52,y-4+bob,9,0,6.283);c.fill();
    c.fillStyle="#fff";c.font="800 13px sans-serif";c.textAlign="center";
    c.fillText("!",x+52,y+1+bob);
  }
  function drawEntity(kind,t){
    if(kind==="cap"){
      var row=0,col=Math.floor(cap.phase)%4;
      if(cap.swing>0){row=1;col=Math.min(3,Math.floor((.45-cap.swing)/.13))}
      else if(!cap.moving){row=1;col=3}
      var bob=cap.moving?Math.abs(Math.sin(cap.phase*2.2))*3:Math.sin(t*2.2)*1.2;
      shadow(cap.x,cap.y+4,40);
      sprite(imgs.cap,row,col,cap.x,cap.y-bob,150,cap.face);
    }else if(kind==="wren"){
      var r2=0,c2=Math.floor(wre.phase)%4;
      if(wre.sling>0){r2=1;c2=Math.min(3,Math.floor((.6-wre.sling)/.17))}
      else if(!wre.moving){r2=1;c2=3}
      var wb=wre.moving?Math.abs(Math.sin(wre.phase*2.2+1))*3:Math.sin(t*2.2+1)*1.2;
      shadow(wre.x,wre.y+4,34);
      sprite(imgs.wren,r2,c2,wre.x,wre.y-wb,140,wre.face);
    }else if(kind==="crab"&&!interior){
      var hop=crab.hop>0?Math.sin((.45-crab.hop)/.45*Math.PI)*30:0;
      var cr=crab.snap>0?1:0,cc=crab.snap>0?Math.floor(t*7)%3:Math.floor(t*6)%4;
      shadow(crab.x,crab.y+4,48);
      sprite(imgs.crab,cr,cc,crab.x,crab.y-hop,96,crab.face);
    }else if(kind==="board"&&!interior)drawBoard();
  }
  function render(t){
    var rect=stage.getBoundingClientRect();
    var dpr=Math.min(2,window.devicePixelRatio||1);
    var bw=Math.max(320,Math.round(rect.width*dpr)),bh=Math.max(320,Math.round(rect.height*dpr));
    if(cv.width!==bw||cv.height!==bh){cv.width=bw;cv.height=bh}
    var zoom=Math.max(rect.height/720,rect.width/960)*dpr;
    var viewW=bw/zoom,viewH=bh/zoom;
    var camX=Math.max(0,Math.min(960-viewW,cap.x-viewW/2));
    var camY=Math.max(0,Math.min(720-viewH,cap.y-viewH/2));
    lastCam={x:camX,y:camY,zoom:zoom/dpr,rect:rect};
    c.setTransform(zoom,0,0,zoom,-camX*zoom,-camY*zoom);
    c.imageSmoothingEnabled=true;
    var bg=interior?imgs.inn:imgs.bg;
    if(ready(bg))c.drawImage(bg,0,0,960,720);
    else{c.fillStyle="#16324f";c.fillRect(0,0,960,720);
      c.fillStyle="#fff3d0";c.font="italic 26px Georgia,serif";c.textAlign="center";
      c.fillText("Painting Gulvane…",480,366)}
    if(!interior){
      glow(t,[[58,392],[267,277],[545,166],[859,202]]);
      sparkles(t,470,330,625,455,40,3);sparkles(t,640,560,955,715,36,9);
      c.save();c.fillStyle="rgba(255,255,255,.8)";
      for(var d=0;d<24;d++){
        var ph=(t*.55+d/24)%1,ang=d*2.399;
        c.globalAlpha=.75*(1-ph);
        c.fillRect(548+Math.cos(ang)*(6+ph*34),338-ph*46+ph*ph*52,2.2,3.2);
      }
      c.restore();
    }else{
      glow(t,[[205,300],[455,55],[735,105],[865,150],[480,430]]);
      sparkles(t,150,250,265,345,16,5);
    }
    /* depth sort: entities, board and occluder crops by base Y */
    var list=[
      {y:cap.y,k:"cap"},{y:wre.y,k:"wren"},{y:crab.y,k:"crab"},{y:500,k:"board"}
    ];
    var occ=interior?SPEC.innOccluders:SPEC.plazaOccluders;
    occ.forEach(function(o){list.push({y:o.base,occ:o})});
    list.sort(function(a,b){return a.y-b.y});
    list.forEach(function(item){
      if(item.occ){
        var o=item.occ;
        if(ready(bg))c.drawImage(bg,o.x*1.5,o.y*1.5,o.w*1.5,o.h*1.5,o.x,o.y,o.w,o.h);
      }else drawEntity(item.k,t);
    });
    if(stone){
      var u=stone.t,sx=stone.x+(stone.tx-stone.x)*u,
          sy=stone.y+(stone.ty-stone.y)*u-Math.sin(u*Math.PI)*64;
      c.save();c.strokeStyle="rgba(255,243,208,.55)";c.lineWidth=2;
      c.beginPath();c.moveTo(sx-24,sy+7);c.lineTo(sx,sy);c.stroke();
      c.fillStyle="#8a6a4a";c.beginPath();c.arc(sx,sy,5,0,6.283);c.fill();c.restore();
    }
    if(!interior){
      c.save();c.fillStyle="rgba(255,214,224,.85)";
      for(var p=0;p<14;p++){
        var px=((p*173+t*(14+(p%4)*4))%1010)-25;
        var py=90+((p*97)%430)+Math.sin(t*1.4+p*2.1)*12;
        c.globalAlpha=.35+.3*Math.sin(t*2+p);
        c.beginPath();c.ellipse(px,py,3.4,2,Math.sin(t+p),0,6.283);c.fill();
      }
      c.restore();
    }
    var v=c.createRadialGradient(480,350,330,480,360,780);
    v.addColorStop(0,"rgba(16,32,58,0)");v.addColorStop(1,"rgba(16,32,58,.18)");
    c.fillStyle=v;c.fillRect(camX,camY,viewW,viewH);
  }
  function loop(now){
    if(!started)return;
    raf=requestAnimationFrame(loop);
    var dt=Math.min(.05,(now-last)/1000||.016);last=now;
    if(dt>0)fps=fps*.92+(1/dt)*.08;
    if(!BAKE.paused)update(dt,now/1000);
    render(now/1000);
    if(BAKE.mode==="custom")setHud("CUSTOM ENGINE · "+Math.round(fps)+" FPS"+(interior?" · DROWNED BELL INN":" · GULVANE PLAZA"));
  }
  return{
    start:function(){started=true;cv.style.display="block";last=performance.now();
      if(!raf)raf=requestAnimationFrame(loop)},
    stop:function(){started=false;cv.style.display="none";
      if(raf)cancelAnimationFrame(raf);raf=null},
    setPaused:function(){},
    screenToWorld:function(clientX,clientY){
      if(!lastCam.rect)return null;
      return{x:lastCam.x+(clientX-lastCam.rect.left)/lastCam.zoom,
             y:lastCam.y+(clientY-lastCam.rect.top)/lastCam.zoom};
    },
    setInterior:function(toInn){
      interior=toInn;trail=[];stone=null;BAKE.clickTarget=null;
      var s=toInn?SPEC.innSpawn:SPEC.spawn;
      cap.x=s.cap.x;cap.y=s.cap.y;wre.x=s.wren.x;wre.y=s.wren.y;
      if(!toInn){cap.x=302;cap.y=392;wre.x=238;wre.y=402}
    },
    action:function(a){
      if(a==="attack"&&cap.swing<=0){
        cap.swing=.45;
        if(!interior&&Math.hypot(cap.x-crab.x,cap.y-crab.y)<118){
          crab.snap=.8;crab.hop=.45;
          crab.tx=Math.max(596,Math.min(736,crab.x+cap.face*86));crab.ty=crab.y+18;crab.wait=0;
        }
      }else if(a==="sling"&&wre.sling<=0)wre.sling=.6;
      else if(a==="interact"&&prompt)handleInteract(prompt.id,this);
    },
    state:function(){return{x:cap.x,y:cap.y,wrenX:wre.x,wrenY:wre.y,interior:interior,
      prompt:prompt?prompt.id:null,fps:fps,crabX:crab.x,crabY:crab.y}}
  };
})();
BAKE.engines.custom=custom;
/* BAKEOFF-CUSTOM-END */

/* BAKEOFF-PHASER-START */
/* ---- B) PHASER 3: Arcade Physics bodies, Animation Manager,
        camera follow/zoom, particle emitters, depth = Y ---- */
var phaserEngine=(function(){
  var host=overlay.querySelector("#bakePhaser"),game=null,scene=null,sceneState=null,
      loading=false,failed=false,interior=false,prompt=null,active=false;
  function loadPhaser(done){
    if(window.Phaser){done();return}
    if(loading)return;loading=true;
    statusEl.style.display="flex";
    statusEl.innerHTML="Summoning Phaser 3.80.1 (bundled with the game)…<br><small>1.18 MB minified, loaded only for this tab.</small>";
    var t0=performance.now(),s=document.createElement("script");
    s.src="js/vendor/phaser-3.80.1.min.js";
    s.onload=function(){
      BAKE.phaserLoadMs=Math.round(performance.now()-t0);loading=false;done();
    };
    s.onerror=function(){
      loading=false;failed=true;
      statusEl.innerHTML="Phaser could not load from the artifact bundle.<br>"+
        "<small>The custom slice and the main game are unaffected.</small>";
    };
    document.head.appendChild(s);
    setTimeout(function(){
      if(loading&&!window.Phaser){
        statusEl.innerHTML="Phaser is taking a while to load…";
      }
    },12000);
  }
  function makeScene(){
    var S={cap:null,wre:null,crab:null,trail:[],swing:0,sling:0,stone:null,
           crabWait:0,crabTarget:{x:620,y:614},plazaObjs:[],innObjs:[],
           plazaBodies:[],innBodies:[],occluders:[]};
    function cropTexture(sc,key,srcKey,o){
      if(sc.textures.exists(key))return key;
      var src=sc.textures.get(srcKey).getSourceImage();
      var ct=sc.textures.createCanvas(key,o.w,o.h),ctx=ct.getContext();
      ctx.drawImage(src,o.x*1.5,o.y*1.5,o.w*1.5,o.h*1.5,0,0,o.w,o.h);
      ct.refresh();return key;
    }
    function staticRect(sc,rect,list){
      var img=sc.physics.add.staticImage(rect[0]+rect[2]/2,rect[1]+rect[3]/2,"bakeDot");
      img.setDisplaySize(rect[2],rect[3]).setVisible(false).refreshBody();
      list.push(img);return img;
    }
    function actor(sc,key,x,y,frameH,displayH,bodyW){
      var sp=sc.physics.add.sprite(x,y,key,7);
      sp.setOrigin(.5,1);sp.setScale(displayH/frameH);
      sp.setCollideWorldBounds(true);
      sp.body.setSize(bodyW,42);
      sp.body.setOffset((sp.frame.width-bodyW)/2,sp.frame.height-46);
      return sp;
    }
    return{
      key:"bakeoff",
      preload:function(){
        this.load.image("bakeBg","assets/gulvane-plaza-hd.webp");
        this.load.image("bakeInn","assets/gulvane-inn-hd.webp");
        this.load.spritesheet("bakeCap","assets/captain-hd.webp",{frameWidth:220,frameHeight:255});
        this.load.spritesheet("bakeWren","assets/wren-hd.webp",{frameWidth:195,frameHeight:268});
        this.load.spritesheet("bakeCrab","assets/tideclamp-hd.webp",{frameWidth:215,frameHeight:188});
      },
      create:function(){
        var sc=this;scene=sc;sceneState=S;S.scene=sc;
        var g=sc.make.graphics({x:0,y:0},false);
        g.fillStyle(0xffffff,1);g.fillCircle(6,6,6);g.generateTexture("bakeDot",12,12);g.destroy();
        var bg=sc.add.image(0,0,"bakeBg").setOrigin(0,0).setDisplaySize(960,720).setDepth(0);
        var inn=sc.add.image(0,0,"bakeInn").setOrigin(0,0).setDisplaySize(960,720).setDepth(0).setVisible(false);
        S.plazaObjs.push(bg);S.innObjs.push(inn);
        /* colliders from the shared spec */
        SPEC.plazaColliders.forEach(function(r){staticRect(sc,r,S.plazaBodies)});
        var e=SPEC.plazaEllipse;
        [[e.x-e.rx,e.y-18,e.rx*2,36],[e.x-e.rx*.72,e.y-e.ry,e.rx*1.44,30],
         [e.x-e.rx*.72,e.y+e.ry-30,e.rx*1.44,30]]
          .forEach(function(r){staticRect(sc,r,S.plazaBodies)});
        SPEC.innColliders.forEach(function(r){staticRect(sc,r,S.innBodies)});
        /* occluder crops, depth = base Y */
        SPEC.plazaOccluders.forEach(function(o,i){
          var img=sc.add.image(o.x,o.y,cropTexture(sc,"bakeOccP"+i,"bakeBg",o))
            .setOrigin(0,0).setDepth(o.base);
          S.plazaObjs.push(img);
        });
        SPEC.innOccluders.forEach(function(o,i){
          var img=sc.add.image(o.x,o.y,cropTexture(sc,"bakeOccI"+i,"bakeInn",o))
            .setOrigin(0,0).setDepth(o.base).setVisible(false);
          S.innObjs.push(img);
        });
        /* message board prop */
        var board=sc.add.graphics().setDepth(500);
        board.fillStyle(0x1c2a44,.27);board.fillEllipse(130,500,68,14);
        board.fillStyle(0x6e4a2c,1);board.fillRect(109,456,7,44);board.fillRect(144,456,7,44);
        board.fillStyle(0x7a4a28,1);board.fillRect(100,438,60,11);
        board.fillStyle(0x5e3a14,1);board.fillRect(104,447,52,42);
        board.fillStyle(0x8a6a44,1);board.fillRect(108,451,44,34);
        for(var i=0;i<6;i++){
          board.fillStyle(i%2?0xfff6e8:0xf2e4c8,1);
          board.fillRect(111+(i%3)*15,454+Math.floor(i/3)*17,12,12);
          board.fillStyle(i===0?0xd84a3a:0x2a6e8a,1);
          board.fillCircle(117+(i%3)*15,455+Math.floor(i/3)*17,2);
        }
        S.plazaObjs.push(board);
        /* animations */
        function anim(key,sheet,frames,rate,repeat){
          sc.anims.create({key:key,frames:frames.map(function(f){return{key:sheet,frame:f}}),
            frameRate:rate,repeat:repeat});
        }
        anim("capWalk","bakeCap",[0,1,2,3],9,-1);anim("capIdle","bakeCap",[7],1,0);
        anim("capSwing","bakeCap",[4,5,6,7],11,0);
        anim("wrenWalk","bakeWren",[0,1,2,3],9,-1);anim("wrenIdle","bakeWren",[7],1,0);
        anim("wrenSling","bakeWren",[4,5,6,7],10,0);
        anim("crabWalk","bakeCrab",[0,1,2,3],7,-1);anim("crabSnap","bakeCrab",[4,5,6],8,0);
        /* actors */
        S.cap=actor(sc,"bakeCap",SPEC.spawn.cap.x,SPEC.spawn.cap.y,255,150,58);
        S.wre=actor(sc,"bakeWren",SPEC.spawn.wren.x,SPEC.spawn.wren.y,268,140,52);
        S.crab=actor(sc,"bakeCrab",SPEC.spawn.crab.x,SPEC.spawn.crab.y,188,96,120);
        S.crab.body.setSize(120,40);S.crab.body.setOffset(48,142);
        sc.physics.add.collider(S.cap,S.plazaBodies);
        sc.physics.add.collider(S.wre,S.plazaBodies);
        sc.physics.add.collider(S.crab,S.plazaBodies);
        sc.physics.add.collider(S.cap,S.innBodies);
        sc.physics.add.collider(S.wre,S.innBodies);
        S.innBodies.forEach(function(b){b.body.enable=false});
        /* ambient particles */
        function emitter(x,y,opts,depth){
          var em=sc.add.particles(x,y,"bakeDot",opts);em.setDepth(depth);return em;
        }
        var fountain=emitter(548,338,{speed:{min:18,max:58},angle:{min:235,max:305},
          lifespan:900,gravityY:190,quantity:2,frequency:60,scale:{start:.32,end:.05},
          alpha:{start:.85,end:0},tint:0xcfefff,blendMode:"ADD"},840);
        var water=emitter(800,625,{emitZone:{source:new Phaser.Geom.Rectangle(-150,-55,300,90)},
          lifespan:1400,speed:4,quantity:1,frequency:130,scale:{start:.3,end:.05},
          alpha:{start:.8,end:0},tint:0xeaf7ff,blendMode:"ADD"},6);
        var petals=emitter(0,80,{emitZone:{source:new Phaser.Geom.Rectangle(0,0,960,420)},
          lifespan:6500,speedX:{min:14,max:34},speedY:{min:4,max:14},quantity:1,frequency:420,
          scale:{start:.34,end:.2},alpha:{start:.75,end:.15},tint:0xffd6e0,rotate:{min:0,max:360}},860);
        S.plazaObjs.push(fountain,water,petals);
        [[58,392],[267,277],[545,166],[859,202]].forEach(function(p){
          var glow=sc.add.circle(p[0],p[1],52,0xffc460,.13).setDepth(830).setBlendMode("ADD");
          sc.tweens.add({targets:glow,alpha:.07,duration:900,yoyo:true,repeat:-1,
            ease:"Sine.easeInOut",delay:Math.random()*600});
          S.plazaObjs.push(glow);
        });
        /* camera */
        sc.cameras.main.setBounds(0,0,960,720);
        sc.cameras.main.startFollow(S.cap,true,.12,.12);
        sc.physics.world.setBounds(0,0,960,720);
        fitCamera();
        sc.scale.on("resize",fitCamera);
        BAKE.phaserReadyMs=BAKE.phaserLoadMs;
        statusEl.style.display="none";
        if(BAKE.paused)sc.scene.pause();
      },
      update:function(time,delta){
        var sc=this,dt=Math.min(.05,delta/1000);
        if(!S.cap)return;
        var v=inputVector(),speed=v.run?262:188;
        if(Math.hypot(v.x,v.y)>.08)BAKE.clickTarget=null;
        else if(BAKE.clickTarget&&!BAKE.dialogue){
          var cdx=BAKE.clickTarget.x-S.cap.x,cdy=BAKE.clickTarget.y-S.cap.y,cd=Math.hypot(cdx,cdy);
          if(cd<12)BAKE.clickTarget=null;
          else{v.x=cdx/cd;v.y=cdy/cd}
        }
        var moving=Math.hypot(v.x,v.y)>.08&&!BAKE.dialogue;
        if(moving){
          S.cap.setVelocity(v.x*speed,v.y*speed);
          if(Math.abs(v.x)>.12)S.cap.setFlipX(v.x<0);
          if(S.swing<=0)S.cap.anims.play("capWalk",true);
          S.trail.unshift({x:S.cap.x,y:S.cap.y});
          if(S.trail.length>240)S.trail.pop();
        }else{
          S.cap.setVelocity(0,0);
          if(S.swing<=0)S.cap.anims.play("capIdle",true);
        }
        var target=null,acc=0;
        for(var i=1;i<S.trail.length;i++){
          acc+=Math.hypot(S.trail[i].x-S.trail[i-1].x,S.trail[i].y-S.trail[i-1].y);
          if(acc>78){target=S.trail[i];break}
        }
        if(target&&Math.hypot(target.x-S.wre.x,target.y-S.wre.y)>6){
          var d=Math.hypot(target.x-S.wre.x,target.y-S.wre.y);
          var sp=Math.min(300,Math.max(150,d*3.2));
          S.wre.setVelocity((target.x-S.wre.x)/d*sp,(target.y-S.wre.y)/d*sp);
          if(Math.abs(target.x-S.wre.x)>4)S.wre.setFlipX(target.x<S.wre.x);
          if(S.sling<=0)S.wre.anims.play("wrenWalk",true);
        }else{
          S.wre.setVelocity(0,0);
          if(S.sling<=0)S.wre.anims.play("wrenIdle",true);
        }
        if(S.swing>0)S.swing-=dt;
        if(S.sling>0){
          var before=S.sling;S.sling-=dt;
          if(before>.28&&S.sling<=.28&&!interior&&!S.stone){
            S.stone=sc.add.circle(S.wre.x+(S.wre.flipX?-30:30),S.wre.y-92,5,0x8a6a4a).setDepth(880);
            sc.tweens.add({targets:S.stone,x:S.crab.x,duration:360,ease:"Linear",
              onUpdate:function(tw){
                var u=tw.progress;
                S.stone.y=(S.wre.y-92)+(S.crab.y-42-(S.wre.y-92))*u-Math.sin(u*Math.PI)*64;
              },
              onComplete:function(){
                if(S.stone)S.stone.destroy();S.stone=null;
                S.crab.anims.play("crabSnap",true);
                sc.tweens.add({targets:S.crab,scaleX:S.crab.scaleX*1.08,scaleY:S.crab.scaleY*.92,
                  duration:110,yoyo:true});
              }});
          }
        }
        if(!interior){
          S.crabWait-=dt;
          var cd=Math.hypot(S.crabTarget.x-S.crab.x,S.crabTarget.y-S.crab.y);
          if(cd<10){
            S.crab.setVelocity(0,0);
            if(S.crabWait<=0){
              var p=SPEC.crabPoints[Math.floor(Math.random()*SPEC.crabPoints.length)];
              S.crabTarget={x:p[0],y:p[1]};S.crabWait=1.2+Math.random()*1.6;
            }
          }else if(S.crabWait<=0){
            S.crab.setVelocity((S.crabTarget.x-S.crab.x)/cd*42,(S.crabTarget.y-S.crab.y)/cd*42);
            S.crab.setFlipX(S.crabTarget.x<S.crab.x);
            S.crab.anims.play("crabWalk",true);
          }
          if(Math.hypot(S.cap.x-S.crab.x,S.cap.y-S.crab.y)<96&&Math.sin(time/570)>.86)
            S.crab.anims.play("crabSnap",true);
        }
        S.cap.setDepth(S.cap.y);S.wre.setDepth(S.wre.y);S.crab.setDepth(S.crab.y);
        prompt=nearestInteract(S.cap.x,S.cap.y,interior);
        if(active)setPrompt(prompt);
        if(active&&game)setHud("PHASER 3.80.1 · "+Math.round(game.loop.actualFps)+" FPS"+
          (interior?" · DROWNED BELL INN":" · GULVANE PLAZA"));
      }
    };
  }
  function fitCamera(){
    if(!scene||!game)return;
    var w=host.clientWidth||960,h=host.clientHeight||720;
    scene.cameras.main.setZoom(Math.max(h/720,w/960));
  }
  function ensureGame(){
    if(game||failed)return;
    loadPhaser(function(){
      if(game)return;
      var t0=performance.now();
      game=new Phaser.Game({
        type:Phaser.CANVAS,parent:host,backgroundColor:"#16324f",
        scale:{mode:Phaser.Scale.RESIZE,width:"100%",height:"100%"},
        physics:{default:"arcade",arcade:{gravity:{y:0},debug:false}},
        render:{antialias:true,pixelArt:false},
        scene:makeScene()
      });
      game.events.once("ready",function(){
        BAKE.phaserReadyMs=(BAKE.phaserLoadMs||0)+Math.round(performance.now()-t0);
      });
    });
  }
  return{
    start:function(){
      active=true;host.style.display="block";ensureGame();
      if(scene&&!BAKE.paused)scene.scene.resume();
      setTimeout(fitCamera,60);
      if(!game&&!failed)setHud("PHASER 3.80.1 · LOADING…");
    },
    stop:function(){
      active=false;host.style.display="none";statusEl.style.display="none";
      if(scene)scene.scene.pause();
    },
    setPaused:function(p){if(scene){if(p)scene.scene.pause();else if(active)scene.scene.resume()}},
    screenToWorld:function(clientX,clientY){
      if(!scene)return null;
      var r=host.getBoundingClientRect();
      var p=scene.cameras.main.getWorldPoint(clientX-r.left,clientY-r.top);
      return{x:p.x,y:p.y};
    },
    setInterior:function(toInn){
      interior=toInn;BAKE.clickTarget=null;
      if(!scene)return;
      var st=sceneState;if(!st)return;
      st.plazaObjs.forEach(function(o){o.setVisible(!toInn)});
      st.innObjs.forEach(function(o){o.setVisible(toInn)});
      st.plazaBodies.forEach(function(b){b.body.enable=!toInn});
      st.innBodies.forEach(function(b){b.body.enable=toInn});
      st.crab.setVisible(!toInn);st.crab.body.enable=!toInn;
      st.trail=[];if(st.stone){st.stone.destroy();st.stone=null}
      var s=toInn?SPEC.innSpawn:SPEC.spawn;
      st.cap.setPosition(s.cap.x,s.cap.y);st.wre.setPosition(s.wren.x,s.wren.y);
      if(!toInn){st.cap.setPosition(302,392);st.wre.setPosition(238,402)}
      st.cap.setVelocity(0,0);st.wre.setVelocity(0,0);
      scene.cameras.main.centerOn(st.cap.x,st.cap.y);
    },
    action:function(a){
      if(!scene||!sceneState)return;
      var S=sceneState;
      if(a==="attack"&&S.swing<=0){
        S.swing=.45;S.cap.anims.play("capSwing",true);
        if(!interior&&Math.hypot(S.cap.x-S.crab.x,S.cap.y-S.crab.y)<118){
          S.crab.anims.play("crabSnap",true);
          S.crabTarget={x:Math.max(596,Math.min(736,S.crab.x+(S.cap.flipX?-86:86))),y:S.crab.y+18};
          S.crabWait=0;
        }
      }else if(a==="sling"&&S.sling<=0){
        S.sling=.6;S.wre.anims.play("wrenSling",true);
      }else if(a==="interact"&&prompt)handleInteract(prompt.id,this);
    },
    state:function(){
      var S=sceneState;
      return{ready:!!S,failed:failed,loadMs:BAKE.phaserLoadMs,readyMs:BAKE.phaserReadyMs,
        x:S?S.cap.x:null,y:S?S.cap.y:null,interior:interior,
        prompt:prompt?prompt.id:null,
        fps:game?game.loop.actualFps:null};
    }
  };
})();
BAKE.engines.phaser=phaserEngine;
/* BAKEOFF-PHASER-END */

/* ---- scorecard, tabs, open/close ---- */
function scoreHTML(){
  var load=BAKE.phaserLoadMs?("loaded in "+BAKE.phaserLoadMs+" ms on this device"):"not loaded yet — open the Phaser tab";
  return "<h3>The honest scorecard</h3>"+
  "<p>Both slices share the shell, dialogue, joystick, scene spec (colliders, occluders, interactables) and assets. "+
  "The numbers below compare only the engine layer each one needed on top of that shared foundation.</p>"+
  "<table><tr><th></th><th>Custom canvas</th><th>Phaser 3.80.1</th></tr>"+
  "<tr><td><b>Engine-layer code</b></td><td>~10.8 KB of hand-rolled loop, collision, follower, camera, particles, depth sort</td>"+
  "<td>~14.2 KB using Arcade Physics, Animation Manager, camera follow, particle emitters</td></tr>"+
  "<tr><td><b>Extra download</b></td><td>None. Runs on the page as-is.</td>"+
  "<td>1.18 MB minified (~312 KB gzipped), bundled into the artifact and lazy-loaded on first Phaser tab ("+load+"). "+
  "Loading from a CDN instead would keep the artifact lighter but add a network dependency and a failure mode.</td></tr>"+
  "<tr><td><b>Offline / failure</b></td><td>Works wherever the page works, no extra weight.</td>"+
  "<td>Bundled, so it works wherever the page works — but every visitor carries the 1.18 MB library whether they open this tab or not.</td></tr>"+
  "<tr><td><b>Performance</b></td><td>~36–56 FPS in the software-rendered audit browser; live meter in the slice.</td>"+
  "<td>~29–45 FPS in the same browser (Canvas renderer; WebGL was far slower under software rendering). "+
  "On a real GPU both should hold 60 — one backdrop and a handful of sprites is not where either engine breaks a sweat.</td></tr>"+
  "<tr><td><b>Animation</b></td><td>Frame math by hand; trivial here, tedious across dozens of creatures.</td>"+
  "<td>Named animations, frame rates and repeats declared once. Genuinely nicer as the roster grows.</td></tr>"+
  "<tr><td><b>Collision &amp; camera</b></td><td>AABB + one ellipse, axis-separated sliding, manual camera crop. Full control, all ours to debug.</td>"+
  "<td>Arcade bodies and camera follow/zoom out of the box; ellipse fountain approximated with three rects.</td></tr>"+
  "<tr><td><b>Asset pipeline</b></td><td>Backdrop + occluder crops + collision spec already data-driven; an editor would be ours to build.</td>"+
  "<td>Atlases, Tiled tilemaps and Aseprite exports plug straight in — the strongest Phaser argument if authored towns multiply.</td></tr>"+
  "<tr><td><b>Integration with Leviathan</b></td><td>Native: same globals, saves, dialogue, quests, sailing and combat. This slice already sits inside the game.</td>"+
  "<td>A second runtime in its own canvas. Quests, saves, party state and combat would need a bridge, or a full migration of ~71k lines.</td></tr>"+
  "<tr><td><b>Scaling to many towns</b></td><td>Per-town cost is art + spec data either way (~1.0 MB of backdrops per town at this density).</td>"+
  "<td>Same art cost; better authoring tools once there are dozens of scenes to maintain.</td></tr></table>"+
  "<h3>Recommendation</h3>"+
  "<p><b>Stay custom for Leviathan, adopt the authored-scene pipeline this bake-off proved</b> — backdrop, occluder crops, "+
  "collision spec, sprite sheets — town by town, with the top-down chart for sea and wilds. Phaser is the better engine in the abstract, "+
  "and it won on animation/camera/particles ergonomics here; but the hard part of the new design is producing authored scenes, "+
  "and Phaser does not draw those. Migrating 33 shores of working systems to gain tooling we mostly do not need yet is the risky trade.</p>"+
  "<p><b>Revisit Phaser if</b> authored towns become the whole game and we adopt a Tiled/Aseprite workflow — then either a phased migration "+
  "(town scenes first, systems bridged, sea/combat last) or a hybrid where Phaser renders towns inside the custom shell. "+
  "The hybrid is possible — this very page runs both — but two engines means two input, save and state stories to keep in sync forever.</p>"+
  "<p>Either way, Mike: the look is settled. This plaza is Leviathan now; the only question was whose hands build the rest of it.</p>";
}
var currentRAF=null;
function setMode(mode){
  BAKE.mode=mode;BAKE.keys={};BAKE.input.x=BAKE.input.y=0;BAKE.clickTarget=null;setPrompt(null);
  overlay.querySelectorAll("[data-bake-mode]").forEach(function(b){
    b.classList.toggle("on",b.dataset.bakeMode===mode)});
  var playable=(mode==="custom"||mode==="phaser");
  overlay.querySelector("#bakeJoy").style.display=playable?"block":"none";
  overlay.querySelector("#bakeBtns").style.display=playable?"grid":"none";
  hud.style.display=playable?"block":"none";
  overlay.querySelector("#bakeCurrent").style.display=mode==="current"?"block":"none";
  overlay.querySelector("#bakeScore").style.display=mode==="score"?"block":"none";
  if(mode!=="custom")custom.stop();
  if(mode!=="phaser")phaserEngine.stop();
  if(currentRAF){cancelAnimationFrame(currentRAF);currentRAF=null}
  if(mode==="custom")custom.start();
  else if(mode==="phaser")phaserEngine.start();
  else if(mode==="current"){
    setHud("");
    var cv=overlay.querySelector("#bakeCurrent");
    var draw=function(now){
      if(BAKE.mode!=="current"||!BAKE.open){currentRAF=null;return}
      if(window.LEVIATHAN&&LEVIATHAN.fixCycle){
        LEVIATHAN.fixCycle.setArtMode("current");
        LEVIATHAN.fixCycle.drawArtFrame(cv,now/1000);
        LEVIATHAN.fixCycle.setArtMode("hd");
      }
      currentRAF=requestAnimationFrame(draw);
    };
    currentRAF=requestAnimationFrame(draw);
  }
  else if(mode==="score")overlay.querySelector("#bakeScore").innerHTML=scoreHTML();
  overlay.querySelector("#bakeCaption").textContent=
    mode==="custom"?"CUSTOM: hand-rolled canvas loop, AABB + ellipse collision, breadcrumb follower, depth-sorted occluder crops. Zero extra download.":
    mode==="phaser"?"PHASER 3.80.1 (Canvas renderer): Arcade Physics bodies, Animation Manager, camera follow, particle emitters. Library bundled with the artifact, lazy-loaded for this tab only.":
    mode==="current"?"CURRENT ART: the flat-shape look the HD sample replaced, kept for honest comparison.":
    "SCORECARD: effort, weight, risk, integration — and the recommendation.";
}
overlay.querySelectorAll("[data-bake-mode]").forEach(function(b){
  b.addEventListener("click",function(){setMode(b.dataset.bakeMode)});
});
function openBake(){
  BAKE.open=true;overlay.classList.add("show");
  uiOpen=true;
  setMode(BAKE.mode==="score"||BAKE.mode==="current"?"custom":BAKE.mode);
}
function closeBake(){
  BAKE.open=false;overlay.classList.remove("show");
  custom.stop();phaserEngine.stop();
  if(currentRAF)cancelAnimationFrame(currentRAF);
  BAKE.dialogue=null;dlgEl.classList.remove("show");setPrompt(null);
  var menu=document.getElementById("menuOverlay");
  if(!(menu&&menu.classList.contains("show")))uiOpen=false;
}
overlay.querySelector("#bakeClose").addEventListener("click",closeBake);
overlay.addEventListener("pointerdown",function(e){if(e.target===overlay)closeBake()});
window.addEventListener("resize",function(){
  if(BAKE.open&&BAKE.mode==="phaser"&&phaserEngine.state().ready){
    /* Phaser Scale.RESIZE handles the canvas; camera zoom refits on its resize event */
  }
});
/* title + menu entry points replace the old art-test doors */
(function entryPoints(){
  var btn=document.getElementById("artTestBtn");
  if(btn){
    btn.textContent="ENGINE BAKE-OFF · HD GULVANE";
    btn.addEventListener("click",function(e){
      e.preventDefault();e.stopImmediatePropagation();openBake();
    },true);
  }
  document.querySelectorAll('.tab[data-tab="art"]').forEach(function(t){
    t.textContent="BAKE-OFF";
    t.addEventListener("click",function(e){
      e.preventDefault();e.stopImmediatePropagation();openBake();
    },true);
  });
})();
/* pause the main scene's rendering while the bake-off owns the screen,
   so each slice's FPS meter measures the slice, not two games at once */
var _renderBake=render;
render=function(t){if(!BAKE.open)_renderBake(t)};
window.__bakeoff={open:openBake,close:closeBake,setMode:setMode,
  state:function(){return{open:BAKE.open,mode:BAKE.mode,paused:BAKE.paused,
    dialogue:!!BAKE.dialogue,custom:custom.state(),phaser:phaserEngine.state()}},
  action:doAction,version:"bakeoff-1-custom-vs-phaser"};
if(window.LEVIATHAN)LEVIATHAN.bakeoff=window.__bakeoff;
})();
