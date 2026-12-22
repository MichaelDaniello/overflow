/* =====================================================================
   WICK — PERF PASS (Mike's phone: 4 FPS)
   Profiled in a stub-canvas harness at phone size (390x844, DPR cap 2):
   JS alone averaged ~17.6ms/frame on a desktop CPU before any raster.
   Culprits, in order:
   1. Fix Cycle II feather strips: ~335 temp-canvas gradient
      composites re-done every frame in town. Now baked into cached
      per-chunk overlays (see GROUND TRANSITIONS above).
   2. updateEnemies ~5.6ms: 118 world enemies AI-updated every frame
      however far away, through 32 layered wrappers. Near-only: 0.06ms.
   3. Sailing water: 581 beginPath/stroke pairs a frame. Now batched.
   4. DPR 2 on phones = 1.32Mpx canvas, every full-screen layer pays.
   5. currentInteract ~1ms, called every frame from render.
   This layer: adaptive resolution, staggered far-entity updates
   (world keeps simulating at 1/10 rate off-screen, full rate near),
   interact cache. No visual or gameplay changes at full rate.
   ===================================================================== */
(function(){
"use strict";
var PERF={version:"perf-1",avgMs:0,fps:0,dpr:0,degraded:false,
  enemyNear:0,enemyFar:0,npcNear:0,npcFar:0};
window.__perf=PERF;
if(window.LEVIATHAN)LEVIATHAN.perf=PERF;

/* ---------- adaptive resolution ----------
   Start at the resize() cap (1.5 on small screens, 2 on desktop).
   If frames stay slow, step the backing store down (1.25, then 1);
   if they get fast again, step back up. __perfDegraded also sheds
   water glints and ctx.filter hue variants on slow devices. */
var dprSteps=[2,1.75,1.5,1.25,1];
function dprCeiling(){
  return Math.min(window.devicePixelRatio||1,
    Math.min(innerWidth,innerHeight)<700?1.5:2);
}
var dprIdx=dprSteps.indexOf(dprCeiling());
if(dprIdx<0)dprIdx=2;
window.__dprCap=dprSteps[dprIdx];
var frameNo=0,slowStreak=0,fastStreak=0,lastT=0,emaMs=16;
function applyDpr(){
  window.__dprCap=dprSteps[dprIdx];
  PERF.dpr=window.__dprCap;
  PERF.degraded=dprIdx>dprSteps.indexOf(dprCeiling());
  window.__perfDegraded=PERF.degraded;
  if(typeof resize==="function")resize();
}
function perfFrame(now){
  requestAnimationFrame(perfFrame);
  if(lastT){
    var dt=now-lastT;
    if(dt>0&&dt<250){
      emaMs=emaMs*.94+dt*.06;
      PERF.avgMs=+emaMs.toFixed(2);
      PERF.fps=Math.round(1000/Math.max(1,emaMs));
      var inGame=typeof P!=="undefined"&&P&&P.started;
      if(inGame){
        frameNo++;
        if(emaMs>24){slowStreak++;fastStreak=0}
        else if(emaMs<11.5){fastStreak++;slowStreak=0}
        else{slowStreak=0;fastStreak=0}
        if(slowStreak>75&&dprIdx<dprSteps.length-1){
          dprIdx++;slowStreak=0;applyDpr();
        }else if(fastStreak>420&&dprSteps[dprIdx-1]<=dprCeiling()){
          dprIdx--;fastStreak=0;applyDpr();
        }
        if(!PERF.degraded&&emaMs>21)window.__perfDegraded=true;
        else if(!PERF.degraded&&emaMs<17)window.__perfDegraded=false;
      }
    }
  }
  lastT=now;
}
requestAnimationFrame(perfFrame);
PERF.dpr=window.__dprCap;
if(typeof resize==="function")resize();

/* ---------- staggered far-entity updates ----------
   Swap the live array down to the near subset (full-rate dt), then
   run one rotating tenth of the far set at dt*10, then restore.
   Nothing splices/pushes these arrays during update (verified), but
   any newcomer appearing mid-update is kept, not dropped. */
function focusNear(x,y,r){
  if(Math.abs(x-P.x)<r&&Math.abs(y-P.y)<r)return true;
  if(typeof ship!=="undefined"&&ship&&
     Math.abs(x-ship.x)<r&&Math.abs(y-ship.y)<r)return true;
  return false;
}
function staggered(arr,prev,dt,isNear){
  var full=arr.slice(),near=[],far=[];
  for(var i=0;i<full.length;i++){
    if(isNear(full[i],i))near.push(full[i]);else far.push(full[i]);
  }
  var sliceNo=frameNo%10,farSlice=[];
  for(i=0;i<far.length;i++)if(i%10===sliceNo)farSlice.push(far[i]);
  var fullSet=new Set(full);
  function run(subset,stepDt){
    arr.length=0;
    for(var j=0;j<subset.length;j++)arr.push(subset[j]);
    prev(stepDt);
    var extra=[];
    for(j=0;j<arr.length;j++)if(!fullSet.has(arr[j]))extra.push(arr[j]);
    return extra;
  }
  var extra=run(near,dt);
  if(farSlice.length)extra=extra.concat(run(farSlice,Math.min(dt*10,.34)));
  arr.length=0;
  for(i=0;i<full.length;i++)arr.push(full[i]);
  for(i=0;i<extra.length;i++)arr.push(extra[i]);
  return{near:near.length,far:far.length};
}
if(typeof updateEnemies==="function"&&typeof enemies!=="undefined"){
  var _updateEnemiesPerf=updateEnemies;
  updateEnemies=function(dt){
    if(!P||P.map!=="world"){ /* small maps: everyone is near */
      _updateEnemiesPerf(dt);return;
    }
    var r=staggered(enemies,_updateEnemiesPerf,dt,function(e){
      return e.map===P.map&&(e.dead>0||e.state==="aggro"||
        e.hp<e.maxHp||focusNear(e.x,e.y,30));
    });
    PERF.enemyNear=r.near;PERF.enemyFar=r.far;
  };
}
if(typeof updateNPCs==="function"&&typeof npcs!=="undefined"){
  var _updateNPCsPerf=updateNPCs;
  updateNPCs=function(dt){
    if(!P||P.map!=="world"){
      _updateNPCsPerf(dt);return;
    }
    var r=staggered(npcs,_updateNPCsPerf,dt,function(n){
      return n===window.wrenNPC||n===window.marenNPC||
        focusNear(n.x,n.y,34);
    });
    PERF.npcNear=r.near;PERF.npcFar=r.far;
  };
}

/* ---------- interact cache ----------
   render() asks currentInteract() every frame; the answer only
   changes when the player moves a step. 80ms TTL is invisible. */
if(typeof currentInteract==="function"){
  var _currentInteractPerf=currentInteract;
  var ciCache=null,ciAt=0,ciKey="";
  currentInteract=function(){
    var now=performance.now();
    var key=P?P.map+"|"+P.mode+"|"+(P.x*4|0)+"|"+(P.y*4|0):"";
    if(ciCache!==undefined&&now-ciAt<80&&key===ciKey)return ciCache;
    ciCache=_currentInteractPerf();
    ciAt=now;ciKey=key;
    return ciCache;
  };
}
})();
