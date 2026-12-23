/* =====================================================================
   TERN — CYCLE 14: LEVIATHAN RPG AUDIT FIXES
   In-repo findings from the post-cycle-13 audit, minus missing Muse
   exports (174 music + 14 HD art files stay 404 until re-exported).
   1) Story gates: marsh-bridge + east-causeways are solid until
      ship tier 2; pathTest reasserts before BFS.
   2) Cutscene queue: drain + dedupe on biome/map change; letterbox
      and SKIP tear down when a scene ends or a menu/overlay opens.
   3) Followers no longer stack on the same tile.
   4) Mobile HUD: talk prompt and action buttons / menu toasts stay
      clear of each other.
   Saves: codec, transients, and schema live in module 011; this
   layer only reasserts gates and UI. — Tern
   ===================================================================== */
(function(){
"use strict";
var L=window.LEVIATHAN||{};

function tileAt186(x,y){
  if(typeof worldTiles==="undefined")return null;
  var r=worldTiles[Math.floor(y)];
  return r?r[Math.floor(x)]:null;
}
function isWater186(t){return t===T.SEA||t===T.SHALLOW||t===T.DWATER}

/* ---------- 1: reassert story gates after later layers ---------- */
function sealGateTiles(tiles,open){
  if(!tiles)return;
  tiles.forEach(function(t){
    var x=t[0],y=t[1];
    if(!worldTiles[y]||worldTiles[y][x]==null)return;
    var tt=worldTiles[y][x];
    if(!open)worldSolid[y][x]=true;
    else if(!isWater186(tt))worldSolid[y][x]=false;
  });
}
function assertStoryGates186(){
  if(typeof worldSolid==="undefined")return;
  var tier=(typeof P!=="undefined"&&P.shipTier)||0;
  if(L.roads&&typeof L.roads.assert==="function")L.roads.assert();
  if(L.east&&L.east.gates){
    L.east.gates.forEach(function(g){
      sealGateTiles(g.tiles,tier>=(g.tier||2));
    });
  }
}
assertStoryGates186();

if(L.roads&&typeof L.roads.pathTest==="function"){
  var _pathTest186=L.roads.pathTest;
  L.roads.pathTest=function(){
    assertStoryGates186();
    return _pathTest186.apply(this,arguments);
  };
}

/* ---------- 2: cutscene queue drain + SKIP / letterbox teardown ---------- */
function overlayOpen186(){
  var ids=["menuOverlay","shopOverlay","saveOverlay","boardOverlay"];
  for(var i=0;i<ids.length;i++){
    var el=document.getElementById(ids[i]);
    if(el&&el.classList.contains("show"))return true;
  }
  return false;
}
function teardownLetterbox186(){
  var skip=document.getElementById("skipCutscene");
  if(skip){skip.style.display="none";skip.setAttribute("aria-hidden","true")}
  document.body.classList.remove("scene","cutscene");
}
function drainQueued186(){
  if(typeof L.drainScenes==="function")L.drainScenes(true);
}
function stopCutscene186(){
  if(L.cutscenes&&L.cutscenes.state&&L.cutscenes.state().active&&L.cutscenes.skip)
    L.cutscenes.skip();
  drainQueued186();
  teardownLetterbox186();
  if(typeof uiOpen!=="undefined")uiOpen=false;
}

var lastBiome186=null;
function biomeKey186(){
  if(typeof P==="undefined"||!P.started)return null;
  if(P.map!=="world")return "map:"+P.map;
  var towns=[
    {id:"sothmere",x:26,y:84,r:17},
    {id:"lantern",x:96,y:66,r:11},
    {id:"vharune",x:88,y:88,r:14},
    {id:"hollow",x:58,y:99.5,r:11},
    {id:"gullrest",x:14,y:64,r:8},
    {id:"frostmere",x:126,y:97,r:15},
    {id:"cindermere",x:128,y:69,r:15}
  ];
  for(var i=0;i<towns.length;i++){
    var t=towns[i];
    if(Math.hypot(P.x-t.x,P.y-t.y)<t.r)return t.id;
  }
  return "roads";
}
function onBiomeChange186(){
  var key=biomeKey186();
  if(key==null)return;
  if(lastBiome186==null){lastBiome186=key;return}
  if(key===lastBiome186)return;
  lastBiome186=key;
  /* drop stale scout/arrival reports queued for a previous biome;
     do not abort an in-flight staged cutscene (opening, etc.) */
  drainQueued186();
  var skip=document.getElementById("skipCutscene");
  var live=L.cutscenes&&L.cutscenes.state&&L.cutscenes.state().active;
  if(!live&&skip&&skip.style.display==="block")teardownLetterbox186();
}

if(L.playScene){
  var _playScene186=L.playScene;
  L.playScene=function(lines,onDone){
    if(overlayOpen186()){if(onDone)onDone();return}
    return _playScene186(lines,onDone);
  };
}
if(L.cutscenes&&L.cutscenes.play){
  var _playCut186=L.cutscenes.play;
  L.cutscenes.play=function(id,steps,onDone,skipTo){
    if(overlayOpen186()){if(onDone)onDone(true);return false}
    return _playCut186(id,steps,onDone,skipTo);
  };
}

if(window.MutationObserver){
  var mo186=new MutationObserver(function(){
    if(overlayOpen186()){
      drainQueued186();
      teardownLetterbox186();
      document.body.classList.add("menu-open");
    }
  });
  ["menuOverlay","shopOverlay","saveOverlay","boardOverlay"].forEach(function(id){
    var el=document.getElementById(id);
    if(el)mo186.observe(el,{attributes:true,attributeFilter:["class"]});
  });
}

var style186=document.createElement("style");
style186.textContent=
"body.menu-open #skipCutscene,.overlay.show ~ #skipCutscene,"+
"#saveOverlay.show ~ #skipCutscene{display:none!important}"+
"body.menu-open .barTop,body.menu-open .barBot{height:0!important}"+
/* mobile: prompt sits above the action cluster, never under CAST/TALK;
   toast sits below the status chip so it cannot cover the menu sheet */
"@media (max-width:640px),(max-height:520px){"+
"#prompt{bottom:calc(168px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))!important;"+
"max-width:calc(100vw - 168px)!important;left:50%;transform:translateX(-50%);"+
"white-space:normal;text-align:center;line-height:1.25;z-index:6}"+
"#toast{top:calc(92px + env(safe-area-inset-top,0px))!important;"+
"max-width:min(92vw,420px);z-index:8}"+
"body.menu-open #toast{display:none!important}"+
"#actions{z-index:7}}";
document.head.appendChild(style186);

/* ---------- 3: follower pairwise unstack ---------- */
function followerList186(){
  var out=[];
  if(typeof wrenNPC!=="undefined"&&wrenNPC&&P.wrenJoined)out.push(wrenNPC);
  if(typeof marenNPC!=="undefined"&&marenNPC&&P.marenJoined)out.push(marenNPC);
  if(typeof npcs!=="undefined"){
    npcs.forEach(function(n){
      if(!n||n.x<-100)return;
      if(n===wrenNPC||n===marenNPC)return;
      if(n.name==="Tova Renn"&&P.q&&P.q.tovaJoined)out.push(n);
      if(n.name==="Ser Briony Hart"&&P.q&&P.q.scenes&&P.q.scenes.brionyJoined)out.push(n);
    });
  }
  return out;
}
function unstackFollowers186(){
  if(typeof P==="undefined"||P.map==="home")return;
  if(document.body.classList.contains("scene")||
     document.body.classList.contains("cutscene"))return;
  var list=followerList186();
  var minD=1.45;
  for(var i=0;i<list.length;i++)for(var j=i+1;j<list.length;j++){
    var a=list[i],b=list[j];
    var dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
    if(d>=minD)continue;
    if(d<.01){dx=1;dy=.4;d=Math.hypot(dx,dy)}
    var push=(minD-d)/2;
    if(typeof moveEntity==="function"){
      moveEntity(a,-dx/d*push,-dy/d*push,.3,P.map);
      moveEntity(b,dx/d*push,dy/d*push,.3,P.map);
    }else{
      a.x-=dx/d*push;a.y-=dy/d*push;
      b.x+=dx/d*push;b.y+=dy/d*push;
    }
  }
}
if(typeof placeFollowers==="function"){
  var _place186=placeFollowers;
  placeFollowers=function(){
    _place186();
    var list=followerList186();
    var marks=[[-1.65,.95],[1.65,.95],[0,1.7],[-1.9,1.5],[1.9,1.5]];
    list.forEach(function(n,i){
      var m=marks[i%marks.length];
      var nx=P.x+m[0],ny=P.y+m[1];
      if(typeof tileSolid==="function"&&tileSolid(P.map,Math.floor(nx),Math.floor(ny))){
        n.x=P.x+m[0]*1.2;n.y=P.y+m[1];
      }else{n.x=nx;n.y=ny}
    });
  };
}
if(typeof updateFollower==="function"){
  var _updFol186=updateFollower;
  updateFollower=function(dt){
    _updFol186(dt);
    unstackFollowers186();
  };
}

/* ---------- 4: clamp leftover HP renders; gear copy sweep ---------- */
if(typeof damageEnemy==="function"){
  var _dmg186=damageEnemy;
  damageEnemy=function(e,dmg,kx,ky,knock,crit){
    _dmg186(e,dmg,kx,ky,knock,crit);
    if(e&&typeof e.hp==="number")e.hp=Math.max(0,e.hp);
  };
}
if(typeof renderMenu==="function"){
  var _rm186=renderMenu;
  renderMenu=function(){
    _rm186();
    var body=document.getElementById("tabBody");
    if(!body)return;
    body.innerHTML=body.innerHTML
      .replace(/island ruins/gi,"the old places under the roads")
      .replace(/islands beyond the fog/gi,"roads between bright towns");
  };
}

setInterval(function(){
  if(typeof P==="undefined"||!P.started)return;
  assertStoryGates186();
  onBiomeChange186();
  if(overlayOpen186()){
    var skip=document.getElementById("skipCutscene");
    if(skip&&skip.style.display==="block")teardownLetterbox186();
  }
},400);

L.cycle14={
  assertGates:assertStoryGates186,
  drainQueued:drainQueued186,
  stopCutscene:stopCutscene186,
  teardown:teardownLetterbox186,
  biome:biomeKey186,
  audit:function(){
    var skip=document.getElementById("skipCutscene");
    return{
      biome:biomeKey186(),
      skipVisible:!!(skip&&skip.style.display==="block"),
      overlay:overlayOpen186(),
      scene:document.body.classList.contains("scene"),
      cutscene:document.body.classList.contains("cutscene"),
      path:L.roads&&L.roads.pathTest?L.roads.pathTest():null
    };
  }
};
L.version="tern-cycle-14-audit-fixes";
})();
