/* =====================================================================
   TERN — CYCLE 13: THE ALIVE OVERHAUL (Mike's redirect, priority)
   "Clunky UI, clunky invisible walls, walking over assets
   disconnected, boundaries/edges missing, everything too cramped."
   One layer, five passes, early route first:
   1) FOOTPRINTS match the painting: building bases block where the
      painted walls stand (roads stay walkable — visible reason),
      chests/stalls/fountains/benches are solid, followers never
      place onto a solid, people cannot be walked through.
   2) INVISIBLE WALLS removed: isolated solids on road tiles and
      props encroaching on streets are cleared — if it blocks you,
      you can see why.
   3) DEPTH: buildings and tree canopies fade when the captain walks
      behind them, so behind/in-front reads at a glance.
   4) EDGES: land-type boundaries get a soft baked blend instead of
      hard tile rectangles; dungeon non-walkable falls to black
      void, the lit floor path reads warm against it.
   5) SPACING + DUNGEONS: early-route prop density cut, NPCs spread,
      streets cleared; cavern corridors/rooms widened by dilation
      (all DFLOOR/DWALL maps, pillars kept), bridges widened.
   6) UI: touch controls stand down on desktop pointers, prompt
      clears the action buttons, stale sailing toast swept.
   Saves untouched. — Tern
   ===================================================================== */
(function(){
"use strict";
var L=window.LEVIATHAN||{};
function tileAt13(x,y){
  if(typeof worldTiles==="undefined")return null;
  var r=worldTiles[Math.floor(y)];
  return r?r[Math.floor(x)]:null;
}
function isRoad13(t){
  return t===T.DIRT||t===T.PATH||t===T.PLAZA||t===T.BRIDGE||t===T.DOCK;
}
function isWater13(t){return t===T.SEA||t===T.SHALLOW||t===T.DWATER}
var report13={buildingBaseSolids:0,chestSolids:0,roadPropsCleared:0,
  isolatedRoadSolidsCleared:0,propsThinned:0,npcsSpread:0,
  dungeonTilesWidened:0,bridgesWidened:0};

/* ---------- 5a: dungeon widening (before anything reads solids) ---------- */
function widenCavern13(mapId){
  var m=MAPS[mapId];
  if(!m||!m.tiles||!m.tiles.length)return;
  var hasFloor=false;
  for(var y=0;y<m.h&&!hasFloor;y++)for(var x=0;x<m.w;x++)
    if(m.tiles[y][x]===T.DFLOOR){hasFloor=true;break}
  if(!hasFloor)return;
  var pillars={};
  (m.pillars||[]).forEach(function(p){pillars[p[0]+","+p[1]]=true});
  for(var pass=0;pass<2;pass++){
    var grow=[];
    for(var yy=1;yy<m.h-1;yy++)for(var xx=1;xx<m.w-1;xx++){
      if(m.tiles[yy][xx]!==T.DWALL)continue;
      if(pillars[xx+","+yy])continue;
      var orth=0,diag=0;
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
        if(m.tiles[yy+d[1]][xx+d[0]]===T.DFLOOR)orth++;
      });
      [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(d){
        if(m.tiles[yy+d[1]][xx+d[0]]===T.DFLOOR)diag++;
      });
      /* corridor walls (floor on two sides) and pinched corners
         open up; deep rock stays rock */
      if(orth>=2||(orth>=1&&diag>=3))grow.push([xx,yy]);
    }
    grow.forEach(function(p){
      m.tiles[p[1]][p[0]]=T.DFLOOR;
      m.solid[p[1]][p[0]]=false;
      report13.dungeonTilesWidened++;
    });
    if(!grow.length)break;
  }
  /* bridges: a third plank where the crossing pinches */
  var planks=[];
  for(var by=1;by<m.h-1;by++)for(var bx=1;bx<m.w-1;bx++){
    if(m.tiles[by][bx]!==T.DWATER)continue;
    var nb=0,nf=0;
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
      var t=m.tiles[by+d[1]][bx+d[0]];
      if(t===T.BRIDGE)nb++;
      if(t===T.DFLOOR)nf++;
    });
    if(nb>=1&&nb+nf>=3)planks.push([bx,by]);
  }
  planks.forEach(function(p){
    m.tiles[p[1]][p[0]]=T.BRIDGE;
    m.solid[p[1]][p[0]]=false;
    report13.bridgesWidened++;
  });
}
Object.keys(MAPS).forEach(function(id){
  if(id==="world"||id==="home"||id==="sky"||id==="deck")return;
  widenCavern13(id);
});

/* ---------- 2+5b: streets cleared, density cut (early route) ---------- */
/* early route bbox: Gulvane, south/east roads, Sothmere, Lantern,
   Serein/Dawn, and the hamlet chain */
function earlyRoute13(x,y){
  return (x>8&&x<112&&y>4&&y<122);
}
function clearPropSolid13(o){
  if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null&&
     !isWater13(worldTiles[o.y][o.x]))
    worldSolid[o.y][o.x]=false;
}
/* props standing in the street: the street wins */
[TREES,PALMS,ROCKS,CRATES].forEach(function(arr){
  for(var i=arr.length-1;i>=0;i--){
    var o=arr[i];
    if(o.x<-100||!earlyRoute13(o.x,o.y))continue;
    var t=tileAt13(o.x+.5,o.y+.5);
    if(isRoad13(t)){
      clearPropSolid13(o);
      arr.splice(i,1);
      report13.roadPropsCleared++;
    }
  }
});
/* density cut: thin continent dressing in town cores so streets
   and plazas breathe. Shore-owned props park at x-1000 and are
   untouched; hamlet dressing props are draw-only, not in arrays. */
var TOWN13=[[45,30,15],[30,84,12],[94,66,9],[62,112,11],[81,113,10],
  [72,72,9],[36,62,9],[62,83,9],[108,79,9],[10,98,9],[115,6,9]];
function inTown13(x,y){
  for(var i=0;i<TOWN13.length;i++){
    var z=TOWN13[i];
    if(Math.hypot(x-z[0],y-z[1])<z[2])return true;
  }
  return false;
}
[[TREES,.34],[PALMS,.3],[ROCKS,.4],[CRATES,.3]].forEach(function(pair){
  var arr=pair[0],cut=pair[1];
  for(var i=arr.length-1;i>=0;i--){
    var o=arr[i];
    if(o.x<-100||!inTown13(o.x,o.y))continue;
    if(hash2(o.x*3.7+arr.length,o.y*5.1)<cut){
      clearPropSolid13(o);
      arr.splice(i,1);
      report13.propsThinned++;
    }
  }
});
/* isolated solids on road tiles: no visible reason, no wall.
   Clusters (gates, buildings) keep theirs. */
for(var ry=1;ry<MH-1;ry++)for(var rx=1;rx<MW-1;rx++){
  if(!earlyRoute13(rx,ry))continue;
  if(!worldSolid[ry][rx])continue;
  if(!isRoad13(worldTiles[ry][rx]))continue;
  var nSolid=0;
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
    if(worldSolid[ry+d[1]][rx+d[0]])nSolid++;
  });
  if(nSolid===0){
    worldSolid[ry][rx]=false;
    report13.isolatedRoadSolidsCleared++;
  }
}

/* ---------- 1: footprints match the painting ---------- */
/* building bases: painted walls are wider than the old footprint.
   Block the base row across the painted width — except road tiles,
   which stay walkable so lanes and doorsteps never seal. */
function assertBuildingBases13(){
  if(typeof BUILDINGS==="undefined")return;
  BUILDINGS.forEach(function(b){
    if(b.x<-100)return;
    var cx=b.x+b.w/2,baseY=Math.floor(b.y+b.h);
    var half=Math.max(b.w/2,3.1);
    for(var x=Math.floor(cx-half);x<=Math.floor(cx+half);x++){
      for(var y=baseY-1;y<=baseY;y++){
        if(x<0||y<0||x>=MW||y>=MH)continue;
        var t=worldTiles[y][x];
        if(isRoad13(t)||isWater13(t))continue;
        if(!worldSolid[y][x]){
          worldSolid[y][x]=true;
          report13.buildingBaseSolids++;
        }
      }
    }
  });
}
assertBuildingBases13();
/* chests are furniture, not floor decals */
function assertChestSolids13(){
  if(typeof chests==="undefined")return;
  chests.forEach(function(c){
    if(c.x<-100)return;
    var m=MAPS[c.map];
    if(!m||!m.solid)return;
    var x=Math.floor(c.x),y=Math.floor(c.y);
    if(x<0||y<0||x>=m.w||y>=m.h)return;
    var t=m.tiles[y][x];
    if(c.map==="world"&&(isRoad13(t)||isWater13(t)))return;
    if(!m.solid[y][x]){m.solid[y][x]=true;report13.chestSolids++}
  });
}
assertChestSolids13();
/* followers place on floor, not on furniture */
if(typeof placeFollowers==="function"){
  var _placeFollowers13=placeFollowers;
  placeFollowers=function(){
    _placeFollowers13();
    [typeof wrenNPC!=="undefined"?wrenNPC:null,
     typeof marenNPC!=="undefined"?marenNPC:null].forEach(function(n){
      if(!n)return;
      var m=MAPS[P.map];
      if(!m||!m.solid)return;
      if(!tileSolid(P.map,Math.floor(n.x),Math.floor(n.y)))return;
      var spots=[[0,1.2],[-1.2,.6],[1.2,.6],[0,-1.2],[-1.8,1.2],[1.8,1.2]];
      for(var i=0;i<spots.length;i++){
        var nx=P.x+spots[i][0],ny=P.y+spots[i][1];
        if(!tileSolid(P.map,Math.floor(nx),Math.floor(ny))){
          n.x=nx;n.y=ny;return;
        }
      }
    });
  };
}
/* people are solid-ish: a soft shoulder, not a wall */
setInterval(function(){
  if(typeof P==="undefined"||!P.started||P.mode!=="foot")return;
  if(document.body.classList.contains("scene")||
     document.body.classList.contains("cutscene"))return;
  if(typeof npcs==="undefined")return;
  npcs.forEach(function(n){
    if(n.x<-100)return;
    if(n===wrenNPC||(typeof marenNPC!=="undefined"&&n===marenNPC))return;
    var dx=P.x-n.x,dy=P.y-n.y,d=Math.hypot(dx,dy);
    if(d<.55&&d>.01){
      var push=(.55-d)*.6;
      if(typeof moveEntity==="function")
        moveEntity(P,dx/d*push,dy/d*push,.3,P.map);
    }
  });
},120);
/* NPCs spread out in town cores (load-time, deterministic) */
(function spreadNPCs13(){
  if(typeof npcs==="undefined")return;
  var town=npcs.filter(function(n){
    return n.x>-100&&inTown13(n.x,n.y)&&
      n!==wrenNPC&&(typeof marenNPC==="undefined"||n!==marenNPC);
  });
  for(var i=0;i<town.length;i++)for(var j=i+1;j<town.length;j++){
    var a=town[i],b=town[j];
    var dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
    if(d>=2.3||d<.01)continue;
    var push=(2.3-d)/2;
    var bx=b.x+dx/d*push,by=b.y+dy/d*push;
    if(!tileSolid("world",Math.floor(bx),Math.floor(by))&&
       !isWater13(tileAt13(bx,by))){
      b.x=bx;b.y=by;report13.npcsSpread++;
    }
  }
})();

/* ---------- 3: depth — fade what you walk behind ---------- */
if(typeof drawBuilding==="function"){
  var _drawBuilding13=drawBuilding;
  drawBuilding=function(b,t){
    var cx=b.x+b.w/2,baseY=b.y+b.h+.95;
    var behind13=P.map==="world"&&P.mode==="foot"&&
      P.y<baseY-.15&&P.y>baseY-4.2&&Math.abs(P.x-cx)<b.w/2+1.2;
    if(behind13){
      ctx.save();ctx.globalAlpha=.48;
      _drawBuilding13(b,t);
      ctx.restore();
    }else _drawBuilding13(b,t);
  };
}
if(typeof drawTree==="function"){
  var _drawTree13=drawTree;
  drawTree=function(tr,t){
    var behind13=P.map==="world"&&P.mode==="foot"&&
      P.y<tr.y+1&&P.y>tr.y-2.4&&Math.abs(P.x-(tr.x+.5))<1.35;
    if(behind13){
      ctx.save();ctx.globalAlpha=.55;
      _drawTree13(tr,t);
      ctx.restore();
    }else _drawTree13(tr,t);
  };
}
if(typeof drawPalm==="function"){
  var _drawPalm13=drawPalm;
  drawPalm=function(p,t){
    var behind13=P.map==="world"&&P.mode==="foot"&&
      P.y<p.y+1&&P.y>p.y-2.4&&Math.abs(P.x-(p.x+.5))<1.35;
    if(behind13){
      ctx.save();ctx.globalAlpha=.55;
      _drawPalm13(p,t);
      ctx.restore();
    }else _drawPalm13(p,t);
  };
}

/* ---------- 4: edges — soft land blends + dungeon void ---------- */
var FAMILY13={};
FAMILY13[T.GRASS]="grass";FAMILY13[T.IGRASS]="grass";
FAMILY13[T.SAND]="sand";FAMILY13[T.ISAND]="sand";
FAMILY13[T.DIRT]="dirt";FAMILY13[T.PATH]="dirt";
FAMILY13[T.PLAZA]="plaza";
var FAMCOL13={grass:"rgba(86,160,84,",sand:"rgba(232,214,170,",
  dirt:"rgba(196,164,116,",plaza:"rgba(168,172,178,"};
var edgeCache13={};
function edgeChunk13(cx,cy){
  var key=cx+":"+cy;
  if(edgeCache13[key]!==undefined)return edgeCache13[key];
  var c=document.createElement("canvas");c.width=c.height=8*48;
  var g=c.getContext("2d"),any=false;
  for(var ly=0;ly<8;ly++)for(var lx=0;lx<8;lx++){
    var tx=cx*8+lx,ty=cy*8+ly;
    if(tx<0||ty<0||tx>=MW||ty>=MH)continue;
    var fam=FAMILY13[worldTiles[ty][tx]];
    if(!fam)continue;
    /* blend toward each unlike land neighbor */
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
      var nx=tx+d[0],ny=ty+d[1];
      if(nx<0||ny<0||nx>=MW||ny>=MH)return;
      var nf=FAMILY13[worldTiles[ny][nx]];
      if(!nf||nf===fam)return;
      var col=FAMCOL13[nf];
      var ex=lx*48+24+d[0]*26,ey=ly*48+24+d[1]*26;
      var gr=g.createRadialGradient(ex,ey,2,ex,ey,34);
      gr.addColorStop(0,col+".34)");
      gr.addColorStop(1,col+"0)");
      g.fillStyle=gr;
      g.beginPath();g.ellipse(ex,ey,36,36,0,0,6.283);g.fill();
      any=true;
    });
  }
  edgeCache13[key]=any?c:null;
  return edgeCache13[key];
}
/* dungeon void: rock far from floor is black; the wall face beside
   the path stays readable; the floor itself warms a touch */
var voidCache13={};
function voidChunk13(mapId,cx,cy){
  var key=mapId+":"+cx+":"+cy;
  if(voidCache13[key]!==undefined)return voidCache13[key];
  var m=MAPS[mapId];
  var c=document.createElement("canvas");c.width=c.height=8*48;
  var g=c.getContext("2d"),any=false;
  function nearFloor(tx,ty,rad){
    for(var dy=-rad;dy<=rad;dy++)for(var dx=-rad;dx<=rad;dx++){
      var nx=tx+dx,ny=ty+dy;
      if(nx<0||ny<0||nx>=m.w||ny>=m.h)continue;
      var t=m.tiles[ny][nx];
      if(t===T.DFLOOR||t===T.BRIDGE||t===T.DWATER)return true;
    }
    return false;
  }
  for(var ly=0;ly<8;ly++)for(var lx=0;lx<8;lx++){
    var tx=cx*8+lx,ty=cy*8+ly,dx=lx*48,dy=ly*48;
    if(tx<0||ty<0||tx>=m.w||ty>=m.h){
      g.fillStyle="rgba(2,4,10,.96)";g.fillRect(dx,dy,49,49);any=true;
      continue;
    }
    var t=m.tiles[ty][tx];
    if(t===T.DWALL){
      if(!nearFloor(tx,ty,1)){
        g.fillStyle="rgba(2,4,10,.94)";g.fillRect(dx,dy,49,49);
      }else{
        /* wall face: darken, keep the carved texture readable */
        var gr=g.createLinearGradient(dx,dy,dx,dy+48);
        gr.addColorStop(0,"rgba(4,8,18,.62)");
        gr.addColorStop(1,"rgba(4,8,18,.38)");
        g.fillStyle=gr;g.fillRect(dx,dy,49,49);
      }
      any=true;
    }else if(t===T.DFLOOR){
      g.fillStyle="rgba(255,214,150,.07)";g.fillRect(dx,dy,49,49);
      any=true;
    }
  }
  voidCache13[key]=any?c:null;
  return voidCache13[key];
}
var _groundChunks13=window.__groundChunks;
if(_groundChunks13){
  window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
    _groundChunks13(t,tx0,tx1,ty0,ty1);
    var cx0=Math.max(0,Math.floor(tx0/8)),cx1=Math.floor(tx1/8);
    var cy0=Math.max(0,Math.floor(ty0/8)),cy1=Math.floor(ty1/8);
    if(P.map==="world"){
      for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
        if(cx>27||cy>15)continue;
        var ov=edgeChunk13(cx,cy);
        if(ov)ctx.drawImage(ov,cx*8*TILE,cy*8*TILE,8*TILE+.6,8*TILE+.6);
      }
    }else if(P.map!=="home"&&MAPS[P.map]){
      for(var cy2=cy0;cy2<=cy1;cy2++)for(var cx2=cx0;cx2<=cx1;cx2++){
        var vv=voidChunk13(P.map,cx2,cy2);
        if(vv)ctx.drawImage(vv,cx2*8*TILE,cy2*8*TILE,8*TILE+.6,8*TILE+.6);
      }
    }
  };
}

/* ---------- 6: UI refinement ---------- */
var style13=document.createElement("style");
style13.textContent=
/* desktop pointers: touch pad/buttons stand down, keys hint stays */
"@media (hover:hover) and (pointer:fine){"+
"#joy,#actions,#comboBtn,#allyBtn{display:none!important}}"+
/* prompt clears the action stack on phones */
"@media (max-width:900px){#prompt{max-width:calc(100vw - 300px);"+
"left:calc(50% - 34px)}}"+
/* objective/toast: narrower, calmer on desktop */
"@media (min-width:901px){#objective{max-width:340px}"+
"#toast{max-width:440px}}"+
/* dialogue + sheets: a touch more air */
"#dialogue{line-height:1.45}"+
".sheet .row{padding-top:10px;padding-bottom:10px}"+
"body.menu-open #toast{display:none!important}";
document.head.appendChild(style13);
/* stale sailing + double-article sweep at the toast/prompt doors */
var SWEEP13=[
  [/Sail and see, captain/g,"Walk and see, captain"],
  [/has risen where the chart was blank/g,"has risen where the chart was blank"],
  [/\bOpen the the\b/g,"Open the"],
  [/\bExamine the the\b/g,"Examine the"]
];
function sweep13(s){
  if(typeof s!=="string")return s;
  for(var i=0;i<SWEEP13.length;i++)s=s.replace(SWEEP13[i][0],SWEEP13[i][1]);
  return s;
}
if(typeof toast==="function"){
  var _toast13=toast;
  toast=function(title,body,ms){
    return _toast13(sweep13(title),sweep13(body),ms);
  };
}

/* keep footprints asserted as shores rise / saves load */
setInterval(function(){
  assertBuildingBases13();
  assertChestSolids13();
},1500);

L.cycle13={
  report:function(){return JSON.parse(JSON.stringify(report13))},
  audit:function(){
    /* solids on road tiles with no prop/building explanation,
       early route — the invisible-wall census */
    var unexplained=0,roadSolids=0;
    var explained={};
    [TREES,PALMS,ROCKS,CRATES,LAMPS,SIGNS,STALLS,STONES].forEach(
      function(arr){arr.forEach(function(o){
        if(o.x>-100)explained[o.x+","+o.y]=true})});
    BUILDINGS.forEach(function(b){
      for(var y=b.y;y<=b.y+b.h;y++)for(var x=b.x-1;x<=b.x+b.w;x++)
        explained[x+","+y]=true;
    });
    for(var y=1;y<MH-1;y++)for(var x=1;x<MW-1;x++){
      if(!earlyRoute13(x,y)||!worldSolid[y][x])continue;
      if(!isRoad13(worldTiles[y][x]))continue;
      roadSolids++;
      if(!explained[x+","+y])unexplained++;
    }
    var dun={};
    ["dungeon","grotto","deep"].forEach(function(id){
      var m=MAPS[id],floor=0,wall=0;
      for(var yy=0;yy<m.h;yy++)for(var xx=0;xx<m.w;xx++){
        if(m.tiles[yy][xx]===T.DFLOOR)floor++;
        if(m.tiles[yy][xx]===T.DWALL)wall++;
      }
      dun[id]={floor:floor,wall:wall};
    });
    return{report:JSON.parse(JSON.stringify(report13)),
      roadSolidsEarlyRoute:roadSolids,
      unexplainedRoadSolids:unexplained,
      dungeons:dun,
      map:P.map,x:+P.x.toFixed(2),y:+P.y.toFixed(2)};
  }
};
L.version="tern-cycle-13-alive-overhaul";
})();
