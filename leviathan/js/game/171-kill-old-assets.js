/* =====================================================================
   WICK — KILL THE OLD ASSETS (Mike's PC flicker)
   Root cause, measured at 1920x1080: a PC view spans ~24 ground
   chunks (50+ ultrawide) but the painted-ground cache capped at 30
   with no LRU refresh on throttled hits, so prefetching the ring
   around the view evicted VISIBLE chunks; the 2-builds/frame budget
   then repainted the evicted chunks with the old procedural tiles
   until they rebaked — old and new ground alternating frame to
   frame, chunk by chunk. The phone view fits the old cap, which is
   why it only showed on PC.
   The kill, across the layers above (surgical edits):
   - ground cache sized to the viewport (64-192), visible chunks
     never evicted, LRU refreshed every hit, 5 builds/frame,
     prefetch only while the cache has room; feather-overlay cache
     40 -> 128, dungeon/cave/tower chunk caches capped at 96
   - the old procedural tile painters are DELETED; a chunk still
     baking shows one flat tone in the painted palette, never the
     old ground
   - every HD draw that used to fall back to its procedural ancestor
     while its atlas loaded (buildings, trees, palms, lamps, stalls,
     signs, fountain, crates, rocks, stones, arches, pillars,
     torches, chests, pickups, boards, bench, quay posts, rowboats,
     the Gullwing, lighthouse, portal, townsfolk with sheets,
     Vharune villagers, all crab/wraith kinds incl. bosses) now
     draws shadow/glow only until the painted sheet lands — and the
     sheets are preloaded below, so that window is the title screen
   - double-draws removed: Gullwing drawn once (was y-sorted + again
     in the sailing overlay, wake twice), crate/rock single shadow
   - teal market stall hue corrected (+138; -78 landed purple),
     bunting pennants shaded as cloth, shrine ring painted below
   Still procedural, honestly: unpainted NPCs beyond the early route
   (the rich shaded townsfolk renderer), verse-shore dressing/boards
   past Hollow Crown, channel buoys, beach umbrellas, gate/plaque/
   bunting cloth, item icons without a painted cell. None of those
   draw underneath or alternate with an HD version.
   Saves/systems untouched. — Wick
   ===================================================================== */
(function(){
"use strict";
var KA={version:"kill-old-assets-1",assets:{},preloaded:0};
window.__killOldAssets=KA;
if(window.LEVIATHAN)LEVIATHAN.killOldAssets=KA;

/* ---------- preload every early-route sheet, sequentially in idle
   time, references held so decoded art is never evicted ---------- */
var SHEETS=[
  "gulvane-ground-hd.webp","gulvane-props-hd.webp",
  "gulvane-buildings-hd.webp","gulvane-npcs-a-hd.webp",
  "gulvane-npcs-b-hd.webp","captain-walk-hd.webp","wren-walk-hd.webp",
  "tideclamp-hd.webp","shared-items-hd.webp","gullwing-hd.webp",
  "sothmere-props-hd.webp","brine-wraith-hd.webp",
  "undercroft-ground-hd.webp","lantern-props-hd.webp",
  "vharune-props-hd.webp","vharune-npcs-hd.webp",
  "bell-wraith-hd.webp","vharune-foundry-hd.webp",
  "hollow-props-hd.webp","warden-hd.webp",
  "gulvane-inn-hd.webp","lantern-chartroom-hd.webp"
];
var held=[];
function preloadNext(i){
  if(i>=SHEETS.length)return;
  var im=new Image();
  im.onload=function(){
    var done=function(){
      KA.assets[SHEETS[i]]=true;KA.preloaded++;
      preloadNext(i+1);
    };
    if(im.decode)im.decode().then(done,done);else done();
  };
  im.onerror=function(){KA.assets[SHEETS[i]]="failed";preloadNext(i+1)};
  im.src="assets/"+SHEETS[i];
  held.push(im);
}
function startPreload(){
  preloadNext(0);
  /* biome layers fetch their own sheets through their loaders too,
     now at idle instead of on approach */
  ["__hdSothmere","__lanternBiome","__vharuneBiome","__hollowBiome"]
  .forEach(function(k){
    if(window[k]&&window[k].load)window[k].load();
  });
}
if(window.requestIdleCallback)
  requestIdleCallback(startPreload,{timeout:900});
else setTimeout(startPreload,300);

/* ---------- the Whisperwood shrine ring, painted ----------
   Was the last core procedural prop on the early route: flat grey
   rectangles in a ring. Same ring, painted standing stones. */
var shrineImg=new Image();
shrineImg.src="assets/sothmere-props-hd.webp";
held.push(shrineImg);
function shrineReady(){return shrineImg.complete&&shrineImg.naturalWidth>0}
var glowSpr=null;
function shrineGlow(x,y,r,alpha){
  if(!glowSpr){
    glowSpr=document.createElement("canvas");
    glowSpr.width=glowSpr.height=128;
    var g=glowSpr.getContext("2d");
    var gr=g.createRadialGradient(64,64,2,64,64,64);
    gr.addColorStop(0,"rgba(140,240,220,.8)");
    gr.addColorStop(.45,"rgba(90,210,200,.3)");
    gr.addColorStop(1,"rgba(90,210,200,0)");
    g.fillStyle=gr;g.fillRect(0,0,128,128);
  }
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowSpr,x-r,y-r,r*2,r*2);
  ctx.restore();
}
drawShrine=function(t){
  var cx=14.5,cy=24.5;
  /* back stones first, then the orb, then front stones */
  var stones=[];
  for(var a=0;a<7;a++){
    var sa=a/7*Math.PI*2;
    stones.push({x:cx+Math.cos(sa)*2.2,y:cy+Math.sin(sa)*2,
      h:2.1+hash2(a,9)*.9,lean:a%2===0});
  }
  stones.sort(function(p,q){return p.y-q.y});
  function stone(st){
    ell(st.x*TILE,(st.y+.55)*TILE,20,6,"rgba(20,60,40,.3)");
    if(!shrineReady())return;
    var cell=st.lean?[1,0]:[0,0]; /* sothmere stone / stoneLean */
    var h=st.h*TILE;
    ctx.save();
    ctx.translate(st.x*TILE,(st.y+.6)*TILE);
    if(hash2(st.x,st.y)>.5)ctx.scale(-1,1);
    ctx.imageSmoothingEnabled=true;
    ctx.drawImage(shrineImg,cell[0]*320,cell[1]*320,320,320,
      -h/2,-h*(308/320),h,h);
    ctx.restore();
  }
  stones.forEach(function(st){if(st.y<cy)stone(st)});
  ell(cx*TILE,(cy+.3)*TILE,22,8,"rgba(20,60,40,.3)");
  shrineGlow(cx*TILE,(cy-.5)*TILE,52,.75+.15*Math.sin(t*2.2));
  circ(cx*TILE,(cy-.5)*TILE+Math.sin(t*1.8)*3,9,"#6fd8c8");
  circ(cx*TILE-3,(cy-.5)*TILE-3+Math.sin(t*1.8)*3,3,"#ffffff");
  stones.forEach(function(st){if(st.y>=cy)stone(st)});
};

KA.state=function(){
  return{version:KA.version,preloaded:KA.preloaded,
    sheets:SHEETS.length,assets:KA.assets,
    ground:window.__hdFinish?__hdFinish.perf():null,
    feather:window.__featherStats?__featherStats():null,
    player:{x:+P.x.toFixed(2),y:+P.y.toFixed(2),map:P.map,mode:P.mode}};
};
})();
