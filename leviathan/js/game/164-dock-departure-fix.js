/* =====================================================================
   DOCK DEPARTURE FIX — playtest bug: the Gullwing could not leave
   the dock; she rotated in place, stuck fast.

   Root cause: several moorings sat INSIDE the hull collision circle.
   The fix-cycle "longer dock finger" at Gulvane (dock tiles x=68)
   overlaps the harbor mooring (69.5,60.5) at hull radius .82, the
   Lantern Rock biome repainted sand at (87,65) into her mooring
   (86.2,65.5), Galehaven's dock does the same, and a dozen verse-
   shore moorings collide with dock/land tiles. Axis-separated
   movement rejects every step whose destination still collides, so
   from a colliding start no step is ever legal — she could turn
   (heading is free) but never translate. The stranded-ship rescue
   then kept resetting her to the same colliding mooring.

   The fix, for every landing in the game:
   1. Moorings are audited against the hull circle and moved to the
      nearest clear water (preferring the bow's open-water side).
      Re-audited on an interval, so verse-shores that rise later,
      old saves, and respawns are covered too.
   2. Boarding always puts her in clear water first.
   3. While departing (until clear water, 3.2+ tiles out) dock tiles
      do not collide, so she can back/slide off a finger in any
      direction instead of scraping to a halt.
   4. If she ever starts a frame wedged in land (shore rising under
      her, a gate shove, a damaged save), collision becomes
      penetration-based: moves that do not worsen the wedge are
      legal, so she can always work herself free. No softlock.
   5. Northern/western moorings (Somedaymere, Welcomemere, Homemere)
      sit outside the old sailing clamp; the clamp no longer
      teleports her south/east on the first sailing frame, and save
      loading no longer clamps her away from those docks.
   ===================================================================== */
(function(){
"use strict";
var baseCollides=shipCollides;              /* hull circle, r=.82 */
var departure=null;                         /* {x,y} boarding point */
var escapeActive=false,escapeScore=0;

function tileAt(x,y){
  var tx=Math.floor(x),ty=Math.floor(y);
  if(tx<0||ty<0||tx>=MW||ty>=MH)return null;
  return worldTiles[ty][tx];
}
function dockBlindCollides(x,y){            /* the finger she cast off from
                                               doesn't stop her; the rest
                                               of the pier still does */
  var r=.82,pts=[[-r,0],[r,0],[0,-r],[0,r],[-r*.7,-r*.7],[r*.7,-r*.7],
                 [-r*.7,r*.7],[r*.7,r*.7]];
  for(var i=0;i<pts.length;i++){
    var px=x+pts[i][0],py=y+pts[i][1],t=tileAt(px,py);
    if(t===null)return true;
    if(t===T.SEA||t===T.SHALLOW)continue;
    if(t===T.DOCK&&departure&&
       dist(Math.floor(px)+.5,Math.floor(py)+.5,departure.x,departure.y)<2.6)
      continue;
    return true;
  }
  return false;
}
var PEN_PTS=[[0,0]];
for(var pi=0;pi<16;pi++)PEN_PTS.push([Math.cos(pi*Math.PI/8)*.82,
                                      Math.sin(pi*Math.PI/8)*.82]);
for(pi=0;pi<8;pi++)PEN_PTS.push([Math.cos(pi*Math.PI/4+.39)*.45,
                                 Math.sin(pi*Math.PI/4+.39)*.45]);
function penScore(x,y){                     /* how wedged is the hull? */
  var s=0;
  for(var i=0;i<PEN_PTS.length;i++){
    var px=x+PEN_PTS[i][0],py=y+PEN_PTS[i][1];
    if(!sailingSolid(px,py))continue;
    var fx=px-Math.floor(px),fy=py-Math.floor(py);
    s+=1+Math.min(fx,1-fx,fy,1-fy);         /* deeper in the tile, worse */
  }
  return s;
}
function clearance(x,y){                    /* room to manoeuvre, tiles */
  if(baseCollides(x,y))return -1;
  for(var r=.25;r<=2.5;r+=.25)
    for(var a=0;a<16;a++)
      if(baseCollides(x+Math.cos(a*Math.PI/8)*r,y+Math.sin(a*Math.PI/8)*r))
        return r-.25;
  return 2.5;
}
function headingRun(x,y,heading){           /* open water ahead of the bow */
  for(var r=.25;r<=6;r+=.25)
    if(baseCollides(x+Math.cos(heading)*r,y+Math.sin(heading)*r))return r-.25;
  return 6;
}
function findClearWater(x,y,heading,maxR){
  if(!baseCollides(x,y)&&headingRun(x,y,heading||0)>=1.2)return{x:x,y:y};
  var best=null,bestScore=1e9,stopR=maxR||12;
  for(var r=.25;r<=stopR;r+=.25){
    for(var a=0;a<64;a++){
      var ang=a*Math.PI/32,cx=x+Math.cos(ang)*r,cy=y+Math.sin(ang)*r;
      if(cx<1.1||cx>218.9||cy<1.1||cy>122.9)continue;
      if(baseCollides(cx,cy))continue;
      if(best===null)stopR=Math.min(stopR,r+1.25);
      var align=Math.cos(ang-(heading||0));
      var score=r*1.15-Math.min(clearance(cx,cy),2.2)*.5-align*.45-
                    Math.min(headingRun(cx,cy,heading||0),6)*.35;
      if(score<bestScore){bestScore=score;best={x:+cx.toFixed(2),y:+cy.toFixed(2)}}
    }
  }
  return best;
}
function fixLanding(sp,forceHeading){
  if(!sp||sp.shipX<-100)return false;       /* parked verse-shore */
  var collides=baseCollides(sp.shipX,sp.shipY);
  if(!collides&&!(forceHeading&&headingRun(sp.shipX,sp.shipY,sp.heading)<1.2))
    return false;
  var c=findClearWater(sp.shipX,sp.shipY,sp.heading,12);
  if(!c)return false;
  if(!collides&&headingRun(c.x,c.y,sp.heading)<=
                headingRun(sp.shipX,sp.shipY,sp.heading))return false;
  sp._dockFix={from:[sp.shipX,sp.shipY],to:[c.x,c.y]};
  sp.shipX=c.x;sp.shipY=c.y;
  return true;
}
function syncHomes(){
  LANDINGS.forEach(function(sp){
    if(sp.id==="harbor"&&sp.shipX>-100){SHIP_HOME.x=sp.shipX;SHIP_HOME.y=sp.shipY}
    if(sp.id==="sothmere"&&sp.shipX>-100){SHIP_ISLE.x=sp.shipX;SHIP_ISLE.y=sp.shipY}
  });
}
function fixAllLandings(){
  LANDINGS.forEach(fixLanding);
  syncHomes();
}
function freeShip(){
  if(!baseCollides(ship.x,ship.y))return false;
  var c=findClearWater(ship.x,ship.y,ship.heading,12);
  if(!c)return false;
  ship.x=c.x;ship.y=c.y;
  if(P.mode==="sail"){P.x=ship.x;P.y=ship.y}
  return true;
}

/* collision with departure grace + wedge escape (see header) */
shipCollides=function(x,y){
  if(P.mode==="sail"&&departure&&dist(x,y,departure.x,departure.y)<9)
    return dockBlindCollides(x,y);
  if(P.mode==="sail"&&escapeActive)
    return penScore(x,y)>escapeScore+.02;
  return baseCollides(x,y);
};

/* at the dock edge, E boards — fishing spots and crew chat at the
   same planks no longer outrank the ship herself */
var _currentInteract=currentInteract;
currentInteract=function(){
  var it=_currentInteract();
  if(P.mode==="foot"&&P.map==="world"&&dist(P.x,P.y,ship.x,ship.y)<3.4)
    return{label:"Board the Gullwing — your ship",verb:"BOARD",
           mx:ship.x,my:ship.y-1.6,fn:boardShip};
  return it;
};
var _boardShip=boardShip;
boardShip=function(){
  fixAllLandings();
  var near=null,nearD=6;
  LANDINGS.forEach(function(sp){
    if(sp.shipX<-100)return;
    var d=dist(ship.x,ship.y,sp.shipX,sp.shipY);
    if(d<nearD){nearD=d;near=sp}
  });
  if(near&&fixLanding(near,true)&&dist(ship.x,ship.y,near._dockFix.from[0],
                                       near._dockFix.from[1])<1.5){
    ship.x=near.shipX;ship.y=near.shipY;    /* follow her mooring out */
  }
  freeShip();                               /* clear water before the wheel */
  _boardShip();
  departure={x:ship.x,y:ship.y};
  escapeActive=false;
};
var _landAt=landAt;
landAt=function(sp){
  if(sp)fixLanding(sp,true);                /* moor her in clear water */
  departure=null;escapeActive=false;
  _landAt(sp);
};
if(window.LEVIATHAN&&LEVIATHAN.loadSaveCode){
  var _loadSaveCode=LEVIATHAN.loadSaveCode;
  LEVIATHAN.loadSaveCode=function(code){
    var savedShip=null;
    try{                                    /* read her saved position */
      var parts=String(code||"").trim().split(".");
      if(parts.length===3&&parts[0]==="LEV2"){
        var data=JSON.parse((window.LEVIATHAN&&window.LEVIATHAN.decodeSaveBody||function(s){return decodeURIComponent(escape(atob(s)))})(parts[1]));
        if(data&&data.ship)savedShip={x:Number(data.ship.x),y:Number(data.ship.y)};
      }
    }catch(e){}
    var ok=_loadSaveCode(code);
    if(ok){
      fixAllLandings();
      if(savedShip&&isFinite(savedShip.x)&&isFinite(savedShip.y)){
        /* the old loader clamped northern/western docks away from her */
        ship.x=clamp(savedShip.x,1.1,218.9);
        ship.y=clamp(savedShip.y,1.1,122.9);
      }
      freeShip();
      departure=P.mode==="sail"?{x:ship.x,y:ship.y}:null;
      escapeActive=false;
      if(P.mode==="sail"){P.x=ship.x;P.y=ship.y}
    }
    return ok;
  };
}
var _updateSailing=updateSailing;
updateSailing=function(dt){
  var preX=ship.x,preY=ship.y;
  if(P.mode==="sail"&&!departure&&baseCollides(ship.x,ship.y)){
    escapeActive=true;escapeScore=penScore(ship.x,ship.y);
  }
  _updateSailing(dt);
  if(P.mode!=="sail")return;
  /* the old margin clamp teleported northern/western moorings */
  if(preY<14.5){
    var ny=preY+ship.vy*dt;
    if(departure||escapeActive||!baseCollides(ship.x,ny))ship.y=ny;
  }
  if(preX<3.5){
    var nx=preX+ship.vx*dt;
    if(departure||escapeActive||!baseCollides(nx,ship.y))ship.x=nx;
  }
  ship.x=clamp(ship.x,1.1,218.9);
  ship.y=clamp(ship.y,1.1,122.9);
  P.x=ship.x;P.y=ship.y;
  if(departure&&!baseCollides(ship.x,ship.y)&&
     dist(ship.x,ship.y,departure.x,departure.y)>3.2)departure=null;
  if(escapeActive){
    if(!baseCollides(ship.x,ship.y))escapeActive=false;
    else escapeScore=Math.min(escapeScore,penScore(ship.x,ship.y));
  }
};

/* initial mooring + shores that rise later + old-save respawns */
fixAllLandings();
freeShip();
setInterval(function(){
  fixAllLandings();
  if(P.mode!=="sail")freeShip();
},600);

window.__dockFix={
  version:"dock-departure-1",
  audit:function(){
    return LANDINGS.filter(function(sp){return sp.shipX>-100}).map(function(sp){
      return{id:sp.id,x:sp.shipX,y:sp.shipY,
             collides:baseCollides(sp.shipX,sp.shipY),
             clearance:clearance(sp.shipX,sp.shipY),
             moved:sp._dockFix||null};
    });
  },
  state:function(){
    return{ship:{x:+ship.x.toFixed(2),y:+ship.y.toFixed(2),
                  heading:+ship.heading.toFixed(2),speed:+ship.speed.toFixed(2)},
           mode:P.mode,baseCollides:baseCollides(ship.x,ship.y),
           departure:departure,escapeActive:escapeActive};
  },
  findClearWater:findClearWater,fixAllLandings:fixAllLandings
};
if(window.LEVIATHAN)LEVIATHAN.dockFix=window.__dockFix;
})();
