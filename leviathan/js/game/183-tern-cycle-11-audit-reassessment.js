/* =====================================================================
   TERN — CYCLE 11: FRESH-EYES REASSESSMENT OF THE AUDIT BATCH
   Wick parted ways after cycle 10 (did us solid). I re-ran the
   2026-12-22 audit live on mobile instead of trusting comments.
   Verified holding: cutscene HUD stands down, SKIP alone in the
   letterbox, advance reads NEXT, Elowen names the Orb-runner and
   Wren defines the job, signposts carry names, menu sheets hide
   the world HUD, no tap-to-move.
   Still broken on sight, fixed here:
   1) Captain floated at the rug's edge east of the bed while the
      narration said "asleep in his own bed" (module 173 in place:
      he now stands on the floorboards at the bed's foot, 9.7,6.55,
      Wren stops clear of him at 11.9,6.6, narration matches).
   2) Wren still overlapped the captain after SKIP / placeFollowers
      (1.36-tile offset, 2-tile sprites). Wider marks + 1.7
      separation, applied at placement time too.
   3) Interact prompt ran under the CAST/ATTACK buttons on mobile.
      Narrower, wraps to two lines, centred between pad and buttons.
   4) Title subtitle still sat on the plaza fountain. Stronger
      backdrop disc behind the title block.
   5) Guard solids: cycle 10 cleared only the base tile; a
      suppressed prop's solid can sit a tile up. Clear the ring of
      walkable-type tiles too (never water/hill/building).
   6) Objective flags: returnedHome also backfills inside the home
      interior, not only out in Gulvane proper.
   7) Stale sailing sweep extended to toasts and "Sail to <town>"
      objective phrasing. Gullwing flavour (debts, mooring, crew)
      is canon and stays.
   Saves untouched. — Tern
   ===================================================================== */
(function(){
"use strict";
var L=window.LEVIATHAN||{};
var style11=document.createElement("style");
style11.textContent=
"#title{background:radial-gradient(ellipse at center,"+
"rgba(8,34,60,.66) 0%,rgba(8,34,60,.52) 58%,rgba(8,34,60,0) 86%)}"+
"#title .sub{text-shadow:0 2px 10px rgba(6,28,50,.95),"+
"0 1px 3px rgba(6,28,50,.95)}"+
"@media (max-width:900px){#prompt{white-space:normal;"+
"text-align:center;max-width:calc(100vw - 238px);"+
"line-height:1.25}}";
document.head.appendChild(style11);

/* follower marks wide enough for the sprites, separation at rest */
if(typeof placeFollowers==="function"){
  placeFollowers=function(){
    if(P.wrenJoined){wrenNPC.x=P.x-1.65;wrenNPC.y=P.y+.95}
    if(P.marenJoined&&typeof marenNPC!=="undefined"&&marenNPC){
      marenNPC.x=P.x+1.65;marenNPC.y=P.y+.95}
  };
}
function separate11(n,minD){
  if(!n||typeof P==="undefined"||P.map==="home")return;
  if(document.body.classList.contains("scene")||
     document.body.classList.contains("cutscene"))return;
  var dx=n.x-P.x,dy=n.y-P.y,d=Math.hypot(dx,dy);
  if(d>=minD)return;
  if(d<.01){dx=-1;dy=.45;d=Math.hypot(dx,dy)}
  var push=minD-d;
  if(typeof moveEntity==="function")
    moveEntity(n,dx/d*push,dy/d*push,.3,P.map);
  else{n.x+=dx/d*push;n.y+=dy/d*push}
}
if(typeof updateFollower==="function"){
  var _updateFollower11=updateFollower;
  updateFollower=function(dt){
    _updateFollower11(dt);
    if(typeof wrenNPC!=="undefined"&&P.wrenJoined)
      separate11(wrenNPC,2.15);
    if(typeof marenNPC!=="undefined"&&marenNPC&&P.marenJoined)
      separate11(marenNPC,2.15);
  };
}

/* guard suppression clears the prop's whole footprint ring */
function tileAt11(x,y){
  if(typeof worldTiles==="undefined")return null;
  var r=worldTiles[Math.floor(y)];
  return r?r[Math.floor(x)]:null;
}
function isWater11(t){return t===T.SEA||t===T.SHALLOW||t===T.DWATER}
function nearTile11(x,y,wantWater,rad){
  for(var dy=-rad;dy<=rad;dy++)for(var dx=-rad;dx<=rad;dx++){
    var t=tileAt11(x+dx,y+dy);
    if(t==null)continue;
    if(isWater11(t)===wantWater&&Math.hypot(dx,dy)<=rad)return true;
  }
  return false;
}
var WATER_ONLY11={boat:1,buoy:1};
var EXEMPT11={gull:1,lanterns:1};
var cleared11={};
if(typeof window.__purgeProp==="function"){
  var _prop11=window.__purgeProp;
  window.__purgeProp=function(kind,cx,baseY,hTiles,opts){
    var drawn=_prop11(kind,cx,baseY,hTiles,opts);
    if(!drawn&&typeof P!=="undefined"&&P.map==="world"&&
       !EXEMPT11[kind]&&cx>=0&&cx<MW&&baseY>=0&&baseY<MH){
      var t=tileAt11(cx,baseY-.15);
      var suppressed=t!=null&&(
        (WATER_ONLY11[kind]&&!isWater11(t)&&
         !nearTile11(cx,baseY,true,1))||
        (!WATER_ONLY11[kind]&&t===T.SEA&&
         !nearTile11(cx,baseY,false,1.6))||
        (kind==="umbrella"&&t!==T.SAND&&t!==T.ISAND&&
         t!==T.GRASS&&t!==T.IGRASS));
      if(suppressed&&typeof worldSolid!=="undefined"){
        for(var dy=-1;dy<=0;dy++)for(var dx=-1;dx<=1;dx++){
          var bx=Math.floor(cx)+dx,by=Math.floor(baseY-.15)+dy;
          var bt=tileAt11(bx+.5,by+.5);
          var inB=typeof BUILDINGS!=="undefined"&&BUILDINGS.some(
            function(b){return bx>=b.x&&bx<b.x+b.w&&
              by>=b.y&&by<b.y+b.h});
          if(bt!=null&&!isWater11(bt)&&bt!==T.HILL&&!inB&&
             worldSolid[by]&&worldSolid[by][bx]){
            worldSolid[by][bx]=false;
            cleared11[kind+"@"+bx+","+by]=true;
          }
        }
      }
    }
    return drawn;
  };
}

/* objective backfill inside the home interior too */
setInterval(function(){
  if(typeof P==="undefined"||!P.started)return;
  if(P.gotTideOrb&&P.map==="home"&&!P.returnedHome){
    P.returnedHome=true;
    if(typeof gainXp==="function")gainXp(15,P.x,P.y);
    if(typeof updateObjective==="function")updateObjective();
  }
},800);

/* stale sailing phrasing at the toast door as well */
var SWEEP11=[
  [/empty berth/g,"a place kept"],
  [/never sailed/g,"never walked"],
  [/island ruins/g,"the old places under the roads"],
  [/\bSail to (Sothmere|Lantern Rock|Vharune|the Hollow Crown|Frostmere|Cindermere|Galehaven|Vaelmere|Serein|Aurelith)\b/g,
   "Walk to $1"],
  [/\bLand on (Gull's Rest|Sothmere Isle|Lantern Rock|Vharune|the Hollow Crown|Frostmere Reach|the Cindermere Coast)\b/g,
   "Walk to $1"]
];
function sweep11(s){
  if(typeof s!=="string")return s;
  for(var i=0;i<SWEEP11.length;i++)s=s.replace(SWEEP11[i][0],SWEEP11[i][1]);
  return s;
}
if(typeof toast==="function"){
  var _toast11=toast;
  toast=function(title,body,ms){
    return _toast11(sweep11(title),sweep11(body),ms);
  };
}

L.cycle11={
  audit:function(){
    return{
      builder:"Tern (successor to Wick)",
      verifiedLive:[
        "cutscene HUD stands down; SKIP alone; advance reads NEXT",
        "Elowen names the Orb-runner; Wren defines the job",
        "signposts labelled; menu sheets hide world HUD",
        "no tap-to-move; joystick/buttons/keys only"],
      fixedHere:[
        "captain on floorboards at bed foot 9.7,6.55; narration matches",
        "follower marks 1.65 wide + 2.15 separation at rest",
        "mobile prompt wraps clear of action buttons",
        "title backdrop disc strengthened over fountain",
        "guard clears suppressed prop footprint ring",
        "returnedHome backfills in home interior",
        "toast sailing sweep"],
      clearedSolids:Object.keys(cleared11),
      flags:{returnedHome:!!P.returnedHome,
        gotTideOrb:!!P.gotTideOrb,visitedIsland:!!P.visitedIsland}
    };
  }
};
L.version="tern-cycle-11-audit-reassessment";
})();
