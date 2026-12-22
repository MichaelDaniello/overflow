/* =====================================================================
   WICK — CYCLE 9: NO TAP-TO-MOVE + PROPS ON THEIR OWN TERRAIN
   Mike: "boats floating on the grass and stuff and the touch screen
   movement actually triggers accidentally when moving slightly out of
   the mini controller pad — just remove touch movement."
   1) Tap/click-to-move is gone everywhere (world + inn/cottage/
      foundry interiors, handlers removed at source). Movement is
      WASD/arrows, the joystick pad, and the action buttons only.
   2) Prop/terrain audit (runtime capture of every painted-prop call
      over a teleport sweep + static audit of TREES/PALMS/LAMPS/
      SIGNS/CRATES/ROCKS/BUILDINGS/chests/pickups + dress tuples,
      each checked against worldTiles, screenshot-verified):
      - 2 moored rowboats sat on GRASS west of the quay -> moved
        into the water east/south of the dock.
      - beach umbrella stood on the PATH by the steamworks -> sand.
      - cinder cottage dress floated in the SEA -> removed.
      - frost crystal in the SEA -> shore; cinder lava rock in the
        shallows channel -> grass; serein pool in the SEA -> land.
      - remainder-shore crates + 2 rocks floated in deep SEA
        (their island never rose) -> removed.
      Shoreline dressing within a tile of land (signs, palm, lamp,
      rocks in the shallows) was screenshot-checked and stays.
      Sea NPCs/boards are gated off until their shore rises.
   3) The guard below keeps it that way: a water prop on dry land
      and a land prop in deep water simply do not draw.
   Saves untouched. — W.
   ===================================================================== */
(function(){
"use strict";
var L=window.LEVIATHAN||{};
function tileAt9(x,y){
  if(typeof worldTiles==="undefined")return null;
  var r=worldTiles[Math.floor(y)];
  return r?r[Math.floor(x)]:null;
}
function isWater9(t){return t===T.SEA||t===T.SHALLOW||t===T.DWATER}
function nearTile9(x,y,wantWater,rad){
  for(var dy=-rad;dy<=rad;dy++)for(var dx=-rad;dx<=rad;dx++){
    var t=tileAt9(x+dx,y+dy);
    if(t==null)continue;
    if(isWater9(t)===wantWater&&Math.hypot(dx,dy)<=rad)return true;
  }
  return false;
}
var WATER_ONLY={boat:1,buoy:1};
var EXEMPT={gull:1,lanterns:1}; /* flying / strung overhead */
var suppressed={};
if(typeof window.__purgeProp==="function"){
  var _prop9=window.__purgeProp;
  window.__purgeProp=function(kind,cx,baseY,hTiles,opts){
    if(typeof P!=="undefined"&&P.map==="world"&&!EXEMPT[kind]&&
       cx>=0&&cx<MW&&baseY>=0&&baseY<MH){
      var t=tileAt9(cx,baseY-.15);
      if(t!=null){
        if(WATER_ONLY[kind]&&!isWater9(t)&&!nearTile9(cx,baseY,true,1)){
          suppressed[kind+"@"+cx.toFixed(1)+","+baseY.toFixed(1)]=
            "water prop on dry land";
          return false;
        }
        if(!WATER_ONLY[kind]&&t===T.SEA&&!nearTile9(cx,baseY,false,1.6)){
          suppressed[kind+"@"+cx.toFixed(1)+","+baseY.toFixed(1)]=
            "land prop in deep water";
          return false;
        }
        if(kind==="umbrella"&&t!==T.SAND&&t!==T.ISAND&&
           t!==T.GRASS&&t!==T.IGRASS){
          suppressed[kind+"@"+cx.toFixed(1)+","+baseY.toFixed(1)]=
            "umbrella off the beach";
          return false;
        }
      }
    }
    return _prop9(kind,cx,baseY,hTiles,opts);
  };
}
/* belt and braces: no tap anywhere may set a move target */
addEventListener("pointerdown",function(){
  if(typeof clickTarget!=="undefined")clickTarget=null;
},true);
L.cycle9={
  audit:function(){
    function scan(name,arr,fx,fy){
      var inWater=0,n=0,examples=[];
      (arr||[]).forEach(function(o){
        var x=fx(o),y=fy(o);
        if(x<0||x>=MW||y<0||y>=MH)return; /* parked unrisen shores */
        n++;
        var t=tileAt9(x,y);
        if(t===T.SEA&&!nearTile9(x,y,false,1.6)){
          inWater++;
          if(examples.length<5)examples.push(
            name+"@"+x.toFixed(1)+","+y.toFixed(1));
        }
      });
      return{n:n,deepWater:inWater,examples:examples};
    }
    return{
      controls:"WASD/arrows + joystick + buttons; tap-to-move removed",
      arrays:{
        trees:scan("tree",window.TREES,function(o){return o.x+.5},
          function(o){return o.y+1}),
        palms:scan("palm",window.PALMS,function(o){return o.x+.5},
          function(o){return o.y+1}),
        lamps:scan("lamp",window.LAMPS,function(o){return o.x+.5},
          function(o){return o.y+1}),
        signs:scan("sign",window.SIGNS,function(o){return o.x+.5},
          function(o){return o.y+1}),
        crates:scan("crates",window.CRATES,function(o){return o.x+.5},
          function(o){return o.y+1}),
        rocks:scan("rocks",window.ROCKS,function(o){return o.x+.5},
          function(o){return o.y+1})
      },
      guardSuppressed:Object.keys(suppressed),
      fixed:[
        "rowboats 58.6,62.8 + 57.4,66.6 GRASS -> water by the quay",
        "umbrella 70.5,51.2 PATH -> 68.5,54.6 SAND",
        "cinder cottage dress 114.5,62.2 SEA -> removed",
        "frost crystal 134.5,86.2 SEA -> 132.5,90.6 shore",
        "cinder lava 137.5,69.6 SHALLOW channel -> 142.5,70.2 grass",
        "serein pool 76.5,117.4 SEA -> 81.5,116.4 land",
        "remainder crates 146,18 + rocks 146,11 / 147,19 SEA -> removed"
      ]
    };
  }
};
L.version="wick-cycle-9-no-tap-move-props-on-terrain";
})();
