/* =====================================================================
   WICK — CYCLE 10: PLAYTEST AUDIT FIX BATCH (2026-12-22 audit)
   Ranked findings, fixed in order:
   1) Cutscene HUD overlap (mobile): during a scene the letterbox is
      the frame — status/topright/objective/FPS/joystick/action
      buttons hide, SKIP sits alone in the top bar, dialogue lifts
      above the bottom bar, and the advance button reads NEXT (it
      advances the scene; CLOSE was a lie). Touch buttons also hide
      whenever dialogue/choices are up, scene or not.
   2) Opening placement + Elowen (in-place in module 173): captain
      wakes standing clear of bed and desk facing camera, Wren stops
      east of him; downstairs marks are south of the chairs with
      feet on the floorboards; Elowen names the Orb-runner herself.
   3) Serein/Dawn: ground-tint checkerboard softened at bake time
      (soft discs, not hard tile rects — modules 172-179 tints);
      chests/pickups on water relocated to nearest land and guarded
      thereafter; enemies leashed out of town safe zones; prompts
      no longer fire across open water.
   4) Gulvane: follower separation (no more sharing the captain's
      tile), toast moved clear of the objective, signposts carry a
      name label when near (blank boards no more), lantern strings
      raised off the ground, title subtitle readable over fountain.
   5) Menu layering: world HUD hides behind sheets; gear rows wrap.
   6) Stale sailing text swept (berth/sailed/island ruins/landings).
   7) Hypotheses closed: cycle-9 guard suppression now clears the
      prop's solid (no invisible walls); objective flags backfill
      on foot (returnedHome anywhere in Gulvane, orb implications),
      so the Tomas lantern step cannot stall; chests/pickups are
      inside the terrain guard like every other prop.
   Saves untouched. — W.
   ===================================================================== */
(function(){
"use strict";
var L=window.LEVIATHAN||{};
function tileAt10(x,y){
  if(typeof worldTiles==="undefined")return null;
  var r=worldTiles[Math.floor(y)];
  return r?r[Math.floor(x)]:null;
}
function isWater10(t){return t===T.SEA||t===T.SHALLOW||t===T.DWATER}
function nearTile10(x,y,wantWater,rad){
  for(var dy=-rad;dy<=rad;dy++)for(var dx=-rad;dx<=rad;dx++){
    var t=tileAt10(x+dx,y+dy);
    if(t==null)continue;
    if(isWater10(t)===wantWater&&Math.hypot(dx,dy)<=rad)return true;
  }
  return false;
}

/* ---------- 1+4+5: HUD layering CSS ---------- */
var style10=document.createElement("style");
style10.textContent=
/* cutscene: letterbox is the frame, gameplay HUD stands down */
"body.scene #status,body.scene #topright,body.scene #objective,"+
"body.scene #tracked,body.scene #fpsMeter,body.scene #joy,"+
"body.scene #actions,body.scene #comboBtn,body.scene #allyBtn,"+
"body.scene #keysHint,body.scene #prompt,body.scene #toast,"+
"body.scene #volPanel,"+
"body.cutscene #status,body.cutscene #topright,body.cutscene #objective,"+
"body.cutscene #tracked,body.cutscene #fpsMeter,body.cutscene #joy,"+
"body.cutscene #actions,body.cutscene #comboBtn,body.cutscene #allyBtn,"+
"body.cutscene #keysHint,body.cutscene #prompt,body.cutscene #toast,"+
"body.cutscene #volPanel{display:none!important}"+
"body.cutscene .barTop,body.cutscene .barBot{height:7vh}"+
"body.scene #dialogue,body.scene #choicePanel,"+
"body.cutscene #dialogue,body.cutscene #choicePanel{"+
"bottom:calc(7vh + 12px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}"+
"#dialogue{z-index:21}#choicePanel{z-index:22}"+
"#skipCutscene{top:calc(7vh + 10px)!important;right:14px!important}"+
/* dialogue/choices up: touch buttons stand down (they sat over the box) */
"body.dlg-open #actions,body.dlg-open #joy,body.dlg-open #comboBtn,"+
"body.dlg-open #allyBtn,body.dlg-open #prompt{display:none!important}"+
/* menu/shop/save sheets: world HUD hides behind them */
"body.menu-open #hud,body.menu-open #fpsMeter{visibility:hidden!important}"+
".overlay{background:rgba(10,32,56,.72)}"+
/* toast clear of the objective (was top:15% center, over its text) */
"#toast{top:calc(52px + env(safe-area-inset-top,0px));"+
"max-width:min(520px,calc(100vw - 620px))}"+
"@media (max-width:900px){#toast{top:calc(198px + env(safe-area-inset-top,0px));max-width:92vw}}"+
"@media (max-width:560px){#toast{top:calc(134px + env(safe-area-inset-top,0px))}}"+
/* title readable over the plaza fountain */
"#title{padding:16px 30px 10px;border-radius:26px;"+
"background:radial-gradient(ellipse at center,rgba(10,40,70,.46),rgba(10,40,70,0) 74%)}"+
/* gear/menu rows wrap instead of squeezing */
".row .nm,.row .ds{overflow-wrap:anywhere}"+
".rowbtn{flex:0 0 auto}.row .price{flex:0 0 auto}";
document.head.appendChild(style10);

/* body classes from live UI state + NEXT label inside scenes */
function syncBody10(){
  var dlg=document.getElementById("dialogue");
  var cp=document.getElementById("choicePanel");
  var open=(dlg&&dlg.classList.contains("show"))||
           (cp&&cp.classList.contains("show"));
  document.body.classList.toggle("dlg-open",!!open);
  var menu=false;
  ["menuOverlay","shopOverlay","saveOverlay","boardOverlay"].forEach(function(id){
    var el=document.getElementById(id);
    if(el&&el.classList.contains("show"))menu=true;
  });
  document.body.classList.toggle("menu-open",menu);
  /* playScene drops body.scene after a choice, mid-cutscene: the
     SKIP button is the truth for "a cutscene is running" */
  var skip=document.getElementById("skipCutscene");
  var inCut=!!(skip&&skip.style.display==="block");
  document.body.classList.toggle("cutscene",inCut);
  var next=document.getElementById("dlgNext");
  if(next&&(document.body.classList.contains("scene")||inCut)&&
     /^CLOSE/.test(next.textContent))next.textContent="NEXT ▸";
}
if(window.MutationObserver){
  var mo10=new MutationObserver(syncBody10);
  ["dialogue","choicePanel","menuOverlay","shopOverlay","saveOverlay",
   "boardOverlay"].forEach(function(id){
    var el=document.getElementById(id);
    if(el)mo10.observe(el,{attributes:true,attributeFilter:["class"]});
  });
  mo10.observe(document.body,{attributes:true,attributeFilter:["class"]});
  var nextEl=document.getElementById("dlgNext");
  if(nextEl)mo10.observe(nextEl,{childList:true,characterData:true,subtree:true});
  var skipEl=document.getElementById("skipCutscene");
  if(skipEl)mo10.observe(skipEl,{attributes:true,attributeFilter:["style"]});
}
syncBody10();

/* stale sailing phrases, swept at the dialogue door */
var SWEEP10=[
  [/— empty berth —/g,"— a place kept —"],
  [/charts shores she has never sailed/g,"charts roads she has never walked"],
  [/stranger things wait in island ruins/g,
   "stranger things wait in the old places under the roads"],
  [/\bLand on (Gull's Rest|Sothmere Isle|Lantern Rock|Vharune|the Hollow Crown|Frostmere Reach|the Cindermere Coast)\b/g,
   "Walk to $1"]
];
function sweep10(s){
  if(typeof s!=="string")return s;
  for(var i=0;i<SWEEP10.length;i++)s=s.replace(SWEEP10[i][0],SWEEP10[i][1]);
  return s;
}
if(typeof showDialogue==="function"){
  var _showDialogue10=showDialogue;
  showDialogue=function(name,lines,onDone){
    _showDialogue10(name,(lines||[]).map(sweep10),onDone);
    syncBody10();
  };
}

/* ---------- 4: follower separation ---------- */
function separate10(n,minD){
  if(!n||typeof P==="undefined"||P.map==="home")return;
  if(document.body.classList.contains("scene")||
     document.body.classList.contains("cutscene"))return;
  var dx=n.x-P.x,dy=n.y-P.y,d=Math.hypot(dx,dy);
  if(d>=minD)return;
  if(d<.01){dx=-1;dy=.4;d=Math.hypot(dx,dy)}
  var push=minD-d;
  if(typeof moveEntity==="function")
    moveEntity(n,dx/d*push,dy/d*push,.3,P.map);
  else{n.x+=dx/d*push;n.y+=dy/d*push}
}
if(typeof updateFollower==="function"){
  var _updateFollower10=updateFollower;
  updateFollower=function(dt){
    _updateFollower10(dt);
    if(typeof wrenNPC!=="undefined"&&P.wrenJoined)separate10(wrenNPC,1.3);
    if(typeof marenNPC!=="undefined"&&marenNPC&&P.marenJoined)
      separate10(marenNPC,1.3);
  };
}

/* ---------- 4: signposts carry their name; lanterns overhead ---------- */
if(typeof drawSign==="function"){
  var _drawSign10=drawSign;
  drawSign=function(s){
    _drawSign10(s);
    if(typeof P==="undefined"||P.map!=="world")return;
    if(Math.hypot(P.x-(s.x+.5),P.y-(s.y+.5))>10)return;
    var name=(s.name||"").replace(/\s*(Signpost|Board|Marker|Plaque)$/i,"");
    if(name&&window.__purgeLabel)
      __purgeLabel((s.x+.5)*TILE,(s.y-1.62)*TILE,name.toUpperCase(),
        "#fff3d0",11);
  };
}
if(typeof drawBunting==="function"){
  var _drawBunting10=drawBunting;
  drawBunting=function(x1,y1,x2,y2,t){
    _drawBunting10(x1,y1-1.7,x2,y2-1.7,t);
  };
}

/* ---------- 7: guard suppression clears the solid ---------- */
var WATER_ONLY10={boat:1,buoy:1};
var EXEMPT10={gull:1,lanterns:1};
var clearedSolids10={};
function inBuilding10(x,y){
  if(typeof BUILDINGS==="undefined")return false;
  return BUILDINGS.some(function(b){
    return x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h});
}
if(typeof window.__purgeProp==="function"){
  var _prop10=window.__purgeProp;
  window.__purgeProp=function(kind,cx,baseY,hTiles,opts){
    var drawn=_prop10(kind,cx,baseY,hTiles,opts);
    if(!drawn&&typeof P!=="undefined"&&P.map==="world"&&
       !EXEMPT10[kind]&&cx>=0&&cx<MW&&baseY>=0&&baseY<MH){
      var t=tileAt10(cx,baseY-.15);
      var suppressed=t!=null&&(
        (WATER_ONLY10[kind]&&!isWater10(t)&&!nearTile10(cx,baseY,true,1))||
        (!WATER_ONLY10[kind]&&t===T.SEA&&!nearTile10(cx,baseY,false,1.6))||
        (kind==="umbrella"&&t!==T.SAND&&t!==T.ISAND&&
         t!==T.GRASS&&t!==T.IGRASS));
      if(suppressed){
        /* the prop does not draw, so it must not block either —
           unless the tile is water/hill/building, which blocks
           for its own reasons */
        var bx=Math.floor(cx),by=Math.floor(baseY-.15);
        var bt=tileAt10(bx+.5,by+.5);
        if(bt!==T.SEA&&bt!==T.SHALLOW&&bt!==T.HILL&&
           !inBuilding10(bx,by)&&worldSolid[by]&&worldSolid[by][bx]){
          worldSolid[by][bx]=false;
          clearedSolids10[kind+"@"+bx+","+by]=true;
        }
      }
    }
    return drawn;
  };
}

/* ---------- 3+7: chests/pickups inside the terrain guard ---------- */
var relocated10=[];
function nearestLand10(x,y){
  for(var r=1;r<=6;r++)
    for(var dy=-r;dy<=r;dy++)for(var dx=-r;dx<=r;dx++){
      if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;
      var nx=Math.floor(x)+dx,ny=Math.floor(y)+dy;
      var t=tileAt10(nx+.5,ny+.5);
      if(t!=null&&!isWater10(t)&&t!==T.HILL&&
         !(worldSolid[ny]&&worldSolid[ny][nx]))
        return[nx+.5,ny+.5];
    }
  return null;
}
function guardLoot10(){
  if(typeof chests!=="undefined")chests.forEach(function(c){
    if(c.map!=="world")return;
    var t=tileAt10(c.x,c.y);
    if(t===T.SEA||t===T.SHALLOW){
      var land=nearestLand10(c.x,c.y);
      if(land){
        relocated10.push((c.label||"chest")+" "+c.x+","+c.y+
          " -> "+land[0]+","+land[1]);
        c.x=land[0];c.y=land[1];
        if(worldSolid[Math.floor(c.y)])
          worldSolid[Math.floor(c.y)][Math.floor(c.x)]=true;
      }
    }
  });
  if(typeof pickups!=="undefined")pickups.forEach(function(p){
    if(p.map!=="world"||p.taken)return;
    var t=tileAt10(p.x,p.y);
    if(t===T.SEA||t===T.SHALLOW){
      var land=nearestLand10(p.x,p.y);
      if(land){
        relocated10.push(p.kind+" pickup "+p.x+","+p.y+
          " -> "+land[0]+","+land[1]);
        p.x=land[0];p.y=land[1];
      }
    }
  });
}
guardLoot10();

/* prompts do not fire across open water */
if(typeof currentInteract==="function"){
  var _currentInteract10=currentInteract;
  currentInteract=function(){
    var it=_currentInteract10();
    if(!it||typeof P==="undefined"||P.map!=="world")return it;
    if(/Gullwing|Fish/i.test(it.label||""))return it;
    var tx=it.mx,ty=(it.my==null?P.y:it.my+1.4);
    var steps=Math.max(2,Math.ceil(Math.hypot(tx-P.x,ty-P.y)*3));
    for(var i=1;i<steps;i++){
      var x=P.x+(tx-P.x)*i/steps,y=P.y+(ty-P.y)*i/steps;
      if(tileAt10(x,y)===T.SEA)return null;
    }
    return it;
  };
}

/* ---------- 3: town safe zones leash enemies out ---------- */
var SAFE10=[
  [45,30,11,"Gulvane"],[30,84,9,"Sothmere"],[94,66,7,"Lantern Rock"],
  [88,90,9,"Vharune"],[58,99.5,7,"Hollow Crown"],[62,112,9,"Port Serein"],
  [81,113,9,"Dawn Causeway"],[72,72,8,"Tendermere"],[62,83,8,"Nextmere"],
  [108,79,8,"Aftermere"]
];
function safeZone10(x,y){
  for(var i=0;i<SAFE10.length;i++){
    var z=SAFE10[i];
    if(Math.hypot(x-z[0],y-z[1])<z[2])return z;
  }
  return null;
}
function leashTowns10(){
  if(typeof enemies==="undefined"||typeof P==="undefined")return;
  if(P.map!=="world"||!P.started)return;
  var pz=safeZone10(P.x,P.y);
  if(!pz)return;
  enemies.forEach(function(e){
    if(e.map!=="world"||e.dead>0||e.hp<=0)return;
    if(Math.hypot(e.x-pz[0],e.y-pz[1])>=pz[2]+1.5)return;
    e.state="idle";e.telegraph=0;e.lunge=0;
    var hx=(e.homeX==null?e.x:e.homeX),hy=(e.homeY==null?e.y:e.homeY);
    if(Math.hypot(hx-pz[0],hy-pz[1])>=pz[2]){
      e.x=hx;e.y=hy;e.moving=false;
    }else{
      /* home itself is in town: walk it to the zone edge */
      var dx=e.x-pz[0],dy=e.y-pz[1],d=Math.hypot(dx,dy)||1;
      e.x=pz[0]+dx/d*(pz[2]+2);e.y=pz[1]+dy/d*(pz[2]+2);
      e.homeX=e.x;e.homeY=e.y;e.moving=false;
    }
  });
}

/* ---------- 7: objective flags on foot, Tomas cannot stall ---------- */
function backfillFlags10(){
  if(typeof P==="undefined"||!P.started||P.map!=="world")return;
  var changed=false;
  if(P.gotTideOrb){
    if(!P.visitedIsland){P.visitedIsland=true;changed=true}
    if(!P.enteredDungeon){P.enteredDungeon=true;changed=true}
    /* home is Gulvane whole, not just the harbor corner: the old
       radius missed the plaza and the Steamworks lane */
    if(!P.returnedHome&&P.x>14&&P.x<84&&P.y>8&&P.y<57){
      P.returnedHome=true;changed=true;
      if(typeof gainXp==="function")gainXp(15,P.x,P.y);
    }
  }
  if(P.enteredDungeon&&!P.visitedIsland){
    P.visitedIsland=true;changed=true;
  }
  if(changed&&typeof updateObjective==="function")updateObjective();
}
setInterval(function(){
  leashTowns10();
  backfillFlags10();
  syncBody10();
},600);

L.cycle10={
  audit:function(){
    function wet(arr,mapKey){
      return (arr||[]).filter(function(o){
        if(o[mapKey]!=="world")return false;
        var t=tileAt10(o.x,o.y);
        return t===T.SEA||t===T.SHALLOW;
      }).length;
    }
    return{
      hud:"scene hides gameplay HUD; dialogue hides touch buttons; "+
        "advance reads NEXT in scenes; sheets hide world HUD",
      opening:"captain 10.8,7.0 facing camera; downstairs marks "+
        "10.3/12.4,14.55 south of chairs; Elowen names Orb-runner",
      lootRelocated:relocated10.slice(),
      chestsInWater:wet(typeof chests!=="undefined"?chests:[],"map"),
      pickupsInWater:wet(typeof pickups!=="undefined"?pickups:[],"map"),
      clearedSolids:Object.keys(clearedSolids10),
      safeZones:SAFE10.map(function(z){return z[3]}),
      flags:{returnedHome:!!P.returnedHome,gotTideOrb:!!P.gotTideOrb,
        visitedIsland:!!P.visitedIsland}
    };
  }
};
L.version="wick-cycle-10-playtest-audit-batch";
})();
