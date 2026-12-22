/* =====================================================================
   WICK — FINISH GULVANE PROPERLY (full-reskin fix)
   Mike's verdict on HD Gulvane: halfway. Painted facades + HD crew,
   but flat old ground underneath, blocky procedural townsfolk, blob
   props, a floating banner sign, and a stutter when walking.
   This layer finishes it:
   - painted ground atlas (grass / cobble / plaza stone / dirt / sand /
     dock planks) drawn as pre-rendered 8x8-tile chunks with world-space
     UVs, mirrored tiling, macro variation and soft edge transitions;
     animated water + foam stay alive on top
   - painted NPC sprite sheets for all 16 Gulvane townsfolk + Maren,
     same style/scale as captain & Wren: front / side-step / back
   - painted props: oak/blossom/pine/palm, lamp, barrels & crates,
     market stall, signpost, fence, flowering bush, serpent fountain,
     boulders; shop names become fascia plaques on the facade
   - stutter: viewport culling in core render, chunk-cached ground,
     smoothed camera lookahead + device-pixel snap, cached vignette,
     throttled prompt DOM writes, dt clamp (see surgical edits above)
   Everything else — systems, saves, dialogue, shops, board, inn,
   sailing, collision separation — untouched. — Wick
   ===================================================================== */
(function(){
"use strict";
var HD2={version:"hd-finish-1",assets:{},chunks:0,chunkBuilds:0,
  perfSamples:[],longFrames:0,degraded:false};
window.__hdFinish=HD2;
if(window.LEVIATHAN)LEVIATHAN.hdFinish=HD2;

/* ---------- assets (1.37 MB new painted art, decoded off the frame) ---------- */
var imgs2={};
function load2(key,src){
  var im=new Image();
  im.onload=function(){
    var done=function(){HD2.assets[key]=true;if(key==="ground")chunkCache.clear()};
    if(im.decode)im.decode().then(done,done);else done();
  };
  im.onerror=function(){HD2.assets[key]="failed"};
  im.src=src;imgs2[key]=im;return im;
}
load2("ground","assets/gulvane-ground-hd.webp");   /* 379 KB */
load2("props","assets/gulvane-props-hd.webp");     /* 286 KB */
load2("npcsA","assets/gulvane-npcs-a-hd.webp");    /* 342 KB */
load2("npcsB","assets/gulvane-npcs-b-hd.webp");    /* 355 KB */
load2("buildings","assets/gulvane-buildings-hd.webp"); /* existing, cached */
function ready2(im){return im&&im.complete&&im.naturalWidth>0}

/* cached warm glow sprite — no createRadialGradient per lamp per frame */
var glowSprite=null;
function glow(x,y,r,alpha){
  if(!glowSprite){
    glowSprite=document.createElement("canvas");
    glowSprite.width=glowSprite.height=128;
    var g=glowSprite.getContext("2d");
    var gr=g.createRadialGradient(64,64,2,64,64,64);
    gr.addColorStop(0,"rgba(255,222,150,.85)");
    gr.addColorStop(.4,"rgba(255,205,120,.32)");
    gr.addColorStop(1,"rgba(255,205,120,0)");
    g.fillStyle=gr;g.fillRect(0,0,128,128);
  }
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowSprite,x-r,y-r,r*2,r*2);
  ctx.restore();
}

/* =====================================================================
   1. PAINTED GROUND — pre-rendered chunks, world-space UVs
   ===================================================================== */
var CS=8,CPT=48,chunkCache=new Map(),chunkBudget=0;
var CELL={grass:[0,0],cobble:[1,0],plaza:[2,0],dirt:[0,1],sand:[1,1],planks:[2,1]};
function typeInfo(ty){
  switch(ty){
    case T.GRASS:return{cell:CELL.grass};
    case T.IGRASS:return{cell:CELL.grass,tint:"rgba(16,84,42,.07)"};
    case T.HILL:return{cell:CELL.grass,tint:"rgba(8,66,32,.26)"};
    case T.PATH:return{cell:CELL.cobble};
    case T.PLAZA:return{cell:CELL.plaza};
    case T.DFLOOR:return{cell:CELL.plaza,tint:"rgba(22,32,62,.44)"};
    case T.DWALL:return{cell:CELL.plaza,tint:"rgba(14,22,42,.58)",wall:true};
    case T.DIRT:return{cell:CELL.dirt};
    case T.SAND:return{cell:CELL.sand};
    case T.ISAND:return{cell:CELL.sand,tint:"rgba(255,186,84,.06)"};
    case T.DOCK:return{cell:CELL.planks};
    case T.BRIDGE:return{cell:CELL.planks,tint:"rgba(96,62,30,.16)"};
    case T.SEA:return{water:"deep"};
    case T.SHALLOW:return{water:"shallow"};
    case T.DWATER:return{water:"deep",tint:"rgba(10,20,48,.45)"};
    default:return{cell:CELL.grass};
  }
}
function isWater2(ty){return ty===T.SEA||ty===T.SHALLOW||ty===T.DWATER}
/* one tile of atlas texture with mirrored world-space UVs: neighbouring
   tiles form one continuous painted surface, period 8 tiles, no seams */
var CELL_SRC={"0,0":128,"1,0":128,"2,0":64,"0,1":128,"1,1":128,"2,1":128};
/* continuous world-space UVs, wrapping inside the atlas cell.
   The old mirrored tiling made kaleidoscope diamonds in sand/grass
   and a symmetry seam every period; wrapping keeps the painted
   surface flowing across tiles and chunk boundaries without it. */
window.__texWrap=function(g,im,cell,tx,ty,dx,dy,size,src){
  var sx0=((tx*src)%512+512)%512,sy0=((ty*src)%512+512)%512;
  var xs=[[sx0,Math.min(src,512-sx0),0]],ys=[[sy0,Math.min(src,512-sy0),0]];
  if(sx0+src>512)xs.push([0,sx0+src-512,512-sx0]);
  if(sy0+src>512)ys.push([0,sy0+src-512,512-sy0]);
  for(var yi=0;yi<ys.length;yi++)for(var xi=0;xi<xs.length;xi++){
    var X=xs[xi],Y=ys[yi];
    g.drawImage(im,cell[0]*512+X[0],cell[1]*512+Y[0],X[1],Y[1],
      dx+X[2]*size/src-.5,dy+Y[2]*size/src-.5,
      X[1]*size/src+1,Y[1]*size/src+1);
  }
};
function texTile(g,cell,tx,ty,dx,dy,size){
  var src=CELL_SRC[cell[0]+","+cell[1]]||128;
  window.__texWrap(g,imgs2.ground,cell,tx,ty,dx,dy,size,src);
  /* faint second octave at a different period/offset breaks the
     4-tile repeat (shells, stones) on organic ground; plank and
     plaza geometry stays crisp. Chunk-baked: no frame cost. */
  if(src===128&&!(cell[0]===2&&cell[1]===1)){
    g.save();g.globalAlpha=.16;
    window.__texWrap(g,imgs2.ground,cell,tx+37,ty+17,dx,dy,size,64);
    g.restore();
  }
}
function waterBase(g,info,tx,ty,dx,dy){
  var deep=info.water==="deep";
  g.fillStyle=deep?"#1a76b0":"#45b8d4";g.fillRect(dx,dy,CPT+1,CPT+1);
  var h=hash2(tx*3,ty*7);
  for(var i=0;i<5;i++){
    var ex=dx+hash2(tx+i*9,ty)*CPT,ey=dy+hash2(tx,ty+i*9)*CPT;
    g.fillStyle=i%2?(deep?"rgba(140,220,255,.09)":"rgba(235,255,255,.15)")
                   :(deep?"rgba(8,58,108,.13)":"rgba(18,108,150,.10)");
    g.beginPath();g.ellipse(ex,ey,10+hash2(i,tx)*22,3.4+hash2(ty,i)*5.4,
      hash2(tx+i,ty+i)*.8-.4,0,6.283);g.fill();
  }
  if(info.tint){g.fillStyle=info.tint;g.fillRect(dx,dy,CPT+1,CPT+1)}
}
var stripTmp=null;
function edgeStrip(g,cell,tx,ty,dx,dy,side,width,alpha){
  /* neighbour texture feathered into this tile's edge */
  if(!stripTmp){stripTmp=document.createElement("canvas");
    stripTmp.width=stripTmp.height=CPT}
  var tg=stripTmp.getContext("2d");
  tg.clearRect(0,0,CPT,CPT);
  tg.globalCompositeOperation="source-over";
  texTile(tg,cell,tx,ty,0,0,CPT);
  tg.globalCompositeOperation="destination-in";
  var gr;
  if(side===0)gr=tg.createLinearGradient(0,0,0,width);
  else if(side===1)gr=tg.createLinearGradient(0,CPT,0,CPT-width);
  else if(side===2)gr=tg.createLinearGradient(0,0,width,0);
  else gr=tg.createLinearGradient(CPT,0,CPT-width,0);
  gr.addColorStop(0,"rgba(0,0,0,"+alpha+")");
  gr.addColorStop(1,"rgba(0,0,0,0)");
  tg.fillStyle=gr;tg.fillRect(0,0,CPT,CPT);
  /* scallops: the boundary wanders instead of ruling a straight line */
  tg.fillStyle="rgba(0,0,0,0)"; /* scallops off: they painted black blobs over the feather */
  for(var sc=0;sc<7;sc++){
    var off=4+hash2(tx*11+sc,ty*13+side)*(CPT-8);
    var depth=width*(.45+hash2(sc,tx+ty+side)*.95);
    var r2=5+hash2(ty+sc,tx)*8;
    var px3=side===2?depth*.55:side===3?CPT-depth*.55:off;
    var py3=side===0?depth*.55:side===1?CPT-depth*.55:off;
    tg.beginPath();tg.arc(px3,py3,r2,0,6.283);tg.fill();
  }
  tg.globalCompositeOperation="source-over";
  g.drawImage(stripTmp,dx,dy);
}
function buildChunk(map,cx,cy){
  var m=MAPS[map];
  var c=document.createElement("canvas");c.width=c.height=CS*CPT;
  var g=c.getContext("2d");
  g.imageSmoothingEnabled=true;
  var lx,ly,tx,ty,dx,dy,ty2,info;
  for(ly=0;ly<CS;ly++)for(lx=0;lx<CS;lx++){
    tx=cx*CS+lx;ty=cy*CS+ly;dx=lx*CPT;dy=ly*CPT;
    if(tx<0||ty<0||tx>=m.w||ty>=m.h){
      g.fillStyle=map==="world"?"#1a76b0":"#141c30";
      g.fillRect(dx,dy,CPT+1,CPT+1);continue;
    }
    ty2=m.tiles[ty][tx];info=typeInfo(ty2);
    if(info.water)waterBase(g,info,tx,ty,dx,dy);
    else{
      texTile(g,info.cell,tx,ty,dx,dy,CPT);
      if(info.tint){g.fillStyle=info.tint;g.fillRect(dx,dy,CPT+1,CPT+1)}
      if(info.wall){ /* dungeon wall: lit top edge, shadowed foot */
        g.fillStyle="rgba(200,220,240,.20)";g.fillRect(dx,dy,CPT,5);
        g.fillStyle="rgba(6,10,22,.35)";g.fillRect(dx,dy+CPT-7,CPT,7);
      }
    }
    /* per-tile value variation, kept faint: at full strength it
       checkerboarded the ground into a visible tile grid */
    var h=hash2(tx*5+ty2,ty*3-ty2);
    if(!info.water){
      g.fillStyle=h>.5?"rgba(255,248,220,"+((h-.5)*.06)+")"
                      :"rgba(18,40,30,"+((.5-h)*.06)+")";
      g.fillRect(dx,dy,CPT+1,CPT+1);
    }
    /* plaza medallion sparkles; the rings themselves are drawn as
       smooth circles after the tile loop (per-tile fills read as
       pale rectangles across the plaza) */
    if(ty2===T.PLAZA&&map==="world"){
      var d=Math.hypot(tx+.5-45.5,ty+.5-25.5);
      if(((d>2.5&&d<3.15)||(d>5.05&&d<5.6))&&h>.4){
        g.fillStyle="rgba(255,240,200,.85)";
        g.beginPath();g.arc(dx+10+h*44,dy+10+hash2(ty,tx)*44,2.6,0,6.283);g.fill();
      }
    }
  }
  /* macro blotches crossing tile boundaries — kills the grid */
  for(var ncy=cy-1;ncy<=cy+1;ncy++)for(var ncx=cx-1;ncx<=cx+1;ncx++)
  for(var i=0;i<13;i++){
    var bx2=(ncx-cx)*CS*CPT+hash2(ncx*13+i,ncy*7)*CS*CPT,
        by2=(ncy-cy)*CS*CPT+hash2(ncx*7,ncy*13+i)*CS*CPT;
    var br=42+hash2(i,ncx+ncy)*105;
    var bg=g.createRadialGradient(bx2,by2,2,bx2,by2,br);
    var light=i%2===0;
    bg.addColorStop(0,light?"rgba(255,246,200,.07)":"rgba(16,52,36,.08)");
    bg.addColorStop(1,"rgba(0,0,0,0)");
    g.fillStyle=bg;g.beginPath();g.arc(bx2,by2,br,0,6.283);g.fill();
  }
  if(map==="world"&&Math.abs(cx*CS+4-45.5)<12&&Math.abs(cy*CS+4-25.5)<12){
    var mx2=(45.5-cx*CS)*CPT,my2=(25.5-cy*CS)*CPT;
    g.lineWidth=CPT*.62;
    g.strokeStyle="rgba(242,205,114,.20)";
    g.beginPath();g.arc(mx2,my2,2.82*CPT,0,6.283);g.stroke();
    g.strokeStyle="rgba(96,156,196,.17)";
    g.beginPath();g.arc(mx2,my2,5.32*CPT,0,6.283);g.stroke();
  }
  /* soft transitions where surfaces meet */
  var dirs=[[0,-1,0],[0,1,1],[-1,0,2],[1,0,3]];
  for(ly=0;ly<CS;ly++)for(lx=0;lx<CS;lx++){
    tx=cx*CS+lx;ty=cy*CS+ly;dx=lx*CPT;dy=ly*CPT;
    if(tx<0||ty<0||tx>=m.w||ty>=m.h)continue;
    ty2=m.tiles[ty][tx];
    for(var n=0;n<4;n++){
      var nx=tx+dirs[n][0],ny=ty+dirs[n][1],side=dirs[n][2];
      if(nx<0||ny<0||nx>=m.w||ny>=m.h)continue;
      var nt=m.tiles[ny][nx];
      if(nt===ty2)continue;
      var grassy=function(v){return v===T.GRASS||v===T.IGRASS||v===T.HILL};
      var sandy=function(v){return v===T.SAND||v===T.ISAND};
      var paved=function(v){return v===T.PATH||v===T.PLAZA};
      if(isWater2(nt)&&sandy(ty2)){
        /* wet sand band where the tide reaches */
        edgeStrip(g,CELL.sand,tx,ty,dx,dy,side,20,.0);
        var wg=g.createLinearGradient(
          side===2?dx:side===3?dx+CPT:dx,side===0?dy:side===1?dy+CPT:dy,
          side===2?dx+22:side===3?dx+CPT-22:dx,side===0?dy+22:side===1?dy+CPT-22:dy);
        wg.addColorStop(0,"rgba(166,124,72,.55)");
        wg.addColorStop(1,"rgba(166,124,72,0)");
        g.fillStyle=wg;g.fillRect(dx,dy,CPT,CPT);
      }else if(grassy(nt)&&(paved(ty2)||ty2===T.DIRT)){
        /* grass creeping over street and path edges, with tufts */
        edgeStrip(g,CELL.grass,nx,ny,dx,dy,side,42,.95);
        g.strokeStyle="rgba(34,116,52,.85)";g.lineWidth=2;g.lineCap="round";
        for(var s2=0;s2<6;s2++){
          var off=6+hash2(tx*7+s2,ty*7+side)*(CPT-12);
          var ex2=side===2?dx+3:side===3?dx+CPT-3:dx+off;
          var ey2=side===0?dy+6:side===1?dy+CPT-2:dy+off;
          g.beginPath();g.moveTo(ex2,ey2);
          g.quadraticCurveTo(ex2+2,ey2-6,ex2+hash2(s2,tx)*6-3,ey2-10);
          g.stroke();
        }
      }else if(grassy(ty2)&&(paved(nt)||nt===T.DIRT||nt===T.DOCK)){
        edgeStrip(g,CELL.dirt,nx,ny,dx,dy,side,34,.6); /* worn verge */
      }else if(sandy(nt)&&grassy(ty2)){
        edgeStrip(g,CELL.sand,nx,ny,dx,dy,side,38,.9);
      }else if(grassy(nt)&&sandy(ty2)){
        edgeStrip(g,CELL.grass,nx,ny,dx,dy,side,36,.85);
      }else if(paved(nt)&&paved(ty2)){
        edgeStrip(g,typeInfo(nt).cell,nx,ny,dx,dy,side,9,.65);
      }else if(nt===T.PATH&&ty2===T.DIRT){
        edgeStrip(g,CELL.cobble,nx,ny,dx,dy,side,26,.75);
      }else if(isWater2(nt)&&grassy(ty2)){
        edgeStrip(g,CELL.dirt,tx,ty,dx,dy,side,24,.55); /* crumbling bank */
      }
    }
  }
  /* scattered detail, seeded by world position: flowers and clover on
     grass, moss and pebbles on stone, shells on sand — breaks the
     texture period so no two stretches of town read the same */
  for(i=0;i<120;i++){
    var wx2=cx*CS+hash2(cx*31+i*3,cy*17+i)*CS;
    var wy2=cy*CS+hash2(cx*17+i,cy*31+i*3)*CS;
    var stx=Math.floor(wx2),sty=Math.floor(wy2);
    if(stx<0||sty<0||stx>=m.w||sty>=m.h)continue;
    var sty2=m.tiles[sty][stx];
    var px4=(wx2-cx*CS)*CPT,py4=(wy2-cy*CS)*CPT;
    var hh=hash2(i*7+cx,cy-i*3);
    if(sty2===T.GRASS||sty2===T.IGRASS||sty2===T.HILL){
      if(hh>.72){ /* flower cluster */
        var fc=["#ff9ec0","#fff3b0","#ffffff","#c8a8f2"][i%4];
        for(var fp=0;fp<4;fp++){
          g.fillStyle=fc;
          g.beginPath();g.arc(px4+(hash2(i,fp)-.5)*13,py4+(hash2(fp,i)-.5)*10,2.3,0,6.283);g.fill();
        }
        g.fillStyle="#f2a13a";g.beginPath();g.arc(px4,py4,1.7,0,6.283);g.fill();
      }else if(hh>.42){ /* clover patch */
        g.fillStyle="rgba(26,110,52,.5)";
        for(fp=0;fp<5;fp++){g.beginPath();
          g.arc(px4+(hash2(fp*3,i)-.5)*15,py4+(hash2(i,fp*3)-.5)*11,3.1,0,6.283);g.fill()}
      }else{ /* pale worn tuft */
        g.strokeStyle="rgba(196,232,150,.55)";g.lineWidth=1.8;g.lineCap="round";
        for(fp=0;fp<4;fp++){g.beginPath();g.moveTo(px4+fp*2.4-4,py4);
          g.quadraticCurveTo(px4+fp*2.4-3,py4-6,px4+fp*2.4-5+hh*5,py4-10);g.stroke()}
      }
    }else if(sty2===T.PATH||sty2===T.PLAZA||sty2===T.DFLOOR){
      if(hh>.55){ /* moss in the joints */
        g.fillStyle="rgba(84,150,84,.5)";
        g.beginPath();g.ellipse(px4,py4,4+hh*6,2.4+hh*3,hh*3,0,6.283);g.fill();
      }else if(hh>.3){ /* loose pebble */
        g.fillStyle=hh>.42?"#d8c8a8":"#9aa4ae";
        g.beginPath();g.ellipse(px4,py4,2.8,2.1,0,0,6.283);g.fill();
        g.fillStyle="rgba(255,255,255,.5)";g.fillRect(px4-1.6,py4-1.8,2.4,1.4);
      }
    }else if(sty2===T.SAND||sty2===T.ISAND){
      if(hh>.68){g.fillStyle="#fff0e2";
        g.beginPath();g.arc(px4,py4,3.4,0,6.283);g.fill();
        g.strokeStyle="#e0aa90";g.lineWidth=1.4;
        g.beginPath();g.arc(px4,py4,2.1,.6,5.4);g.stroke();}
      else if(hh>.45){g.fillStyle="rgba(255,255,255,.65)";
        g.fillRect(px4,py4,2.2,2.2)}
    }else if(sty2===T.DIRT){
      if(hh>.5){g.fillStyle=hh>.75?"#a8845a":"#d8bc8c";
        g.beginPath();g.ellipse(px4,py4,3.2,2.3,0,0,6.283);g.fill()}
    }
  }
  HD2.chunkBuilds++;
  return c;
}
var chunkFrame=0,visibleChunkKeys=new Set();
/* Cache sized to the viewport: a PC view spans ~24-50 chunks, and the
   old flat cap of 30 evicted visible ground every frame, repainting
   those chunks with the old procedural tiles — the old/new flicker.
   Visible chunks are never evicted; hits always refresh LRU order. */
function chunkCap(){
  var ts=32*SCALE/(cv.dataset.dpr||1);
  var cw=Math.ceil(VW/ts/CS)+2,ch=Math.ceil(VH/ts/CS)+2;
  return clamp(cw*ch*3,64,192);
}
function chunkFor(map,cx,cy){
  var m=MAPS[map],sig="";
  var key0=map+":"+cx+":"+cy,hit0=chunkCache.get(key0);
  if(hit0&&chunkFrame-hit0.checked<45){
    chunkCache.delete(key0);chunkCache.set(key0,hit0);
    return hit0.canvas;
  }
  for(var ly=0;ly<CS;ly++)for(var lx=0;lx<CS;lx++){
    var tx=cx*CS+lx,ty=cy*CS+ly;
    sig+=(tx<0||ty<0||tx>=m.w||ty>=m.h)?".":String.fromCharCode(65+m.tiles[ty][tx]);
  }
  var key=key0;
  var hit=hit0;
  if(hit&&hit.sig===sig){
    hit.checked=chunkFrame;
    chunkCache.delete(key);chunkCache.set(key,hit);
    return hit.canvas;
  }
  if(chunkBudget<=0)return null;
  chunkBudget--;
  var canvas=buildChunk(map,cx,cy);
  chunkCache.set(key,{sig:sig,canvas:canvas,checked:chunkFrame});
  var cap=chunkCap();
  while(chunkCache.size>cap){
    var victim=null;
    for(var kk of chunkCache.keys())
      if(!visibleChunkKeys.has(kk)){victim=kk;break}
    if(victim==null)break;
    chunkCache.delete(victim);
  }
  HD2.chunks=chunkCache.size;
  return canvas;
}
window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
  chunkFrame++;
  var map=P.map,m=MAPS[map];
  if(!ready2(imgs2.ground)){
    for(var ty=ty0;ty<=ty1;ty++)for(var tx=tx0;tx<=tx1;tx++)drawTile(map,tx,ty,t);
    return;
  }
  ctx.imageSmoothingEnabled=true;
  chunkBudget=5;
  var cx0=Math.floor(tx0/CS),cx1=Math.floor(tx1/CS);
  var cy0=Math.floor(ty0/CS),cy1=Math.floor(ty1/CS);
  visibleChunkKeys.clear();
  for(var vy=cy0;vy<=cy1;vy++)for(var vx=cx0;vx<=cx1;vx++)
    visibleChunkKeys.add(map+":"+vx+":"+vy);
  for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
    var ch=chunkFor(map,cx,cy);
    if(ch)ctx.drawImage(ch,cx*CS*TILE,cy*CS*TILE,CS*TILE+.6,CS*TILE+.6);
    else for(var fy=cy*CS;fy<cy*CS+CS;fy++)for(var fx=cx*CS;fx<cx*CS+CS;fx++)
      if(fx>=tx0&&fx<=tx1&&fy>=ty0&&fy<=ty1)drawTile(map,fx,fy,t);
  }
  /* prefetch the ring around the view in idle time, one chunk a tick,
     so walking into new ground never pays a build mid-frame */
  if(window.requestIdleCallback&&!HD2.prefetching&&chunkCache.size<chunkCap()){
    HD2.prefetching=true;
    requestIdleCallback(function(){
      HD2.prefetching=false;
      if(!ready2(imgs2.ground)||P.map!==map)return;
      outer:
      for(var py=cy0-1;py<=cy1+1;py++)for(var px=cx0-1;px<=cx1+1;px++){
        if(px>=cx0&&px<=cx1&&py>=cy0&&py<=cy1)continue;
        if(!chunkCache.has(map+":"+px+":"+py)){
          chunkBudget=1;chunkFor(map,px,py);break outer;
        }
      }
    },{timeout:400});
  }
  /* living water on top of the baked base: wavelets, glints, foam.
     Batched: one path per style for the whole view instead of a
     beginPath/stroke per wavelet per tile (581 strokes a frame at sea). */
  var density=(HD2.degraded||window.__perfDegraded)?1:2;
  var waveDeep=[],waveShallow=[],foam=[],glints=[];
  for(ty=ty0;ty<=ty1;ty++)for(tx=tx0;tx<=tx1;tx++){
    if(tx<0||ty<0||tx>=m.w||ty>=m.h)continue;
    var type=m.tiles[ty][tx];
    if(!isWater2(type))continue;
    var x=tx*TILE,y=ty*TILE,h=hash2(tx,ty),deep=type!==T.SHALLOW;
    var bucket=deep?waveDeep:waveShallow;
    for(var i=0;i<density;i++){
      var wy=y+7+((h*23+i*15+t*(9+i*4))%20);
      var wx=x+3+hash2(tx+i*9,ty)*7;
      bucket.push(wx,wy);
    }
    if(!HD2.degraded&&!window.__perfDegraded){
      var tw=Math.sin(t*3.1+h*40);
      if(tw>.55)glints.push(x+6+h*20,y+6+((h*31+t*6)%20),2.4+(tw-.55)*7);
    }
    var fo=Math.sin(t*2.3+tx*.8+ty*1.1)*1.8;
    if(ty>0&&!isWater2(m.tiles[ty-1][tx]))
      for(var s2=0;s2<3;s2++)foam.push(x+5+s2*11+((s2%2)?fo:-fo),y+2.6+fo*.5,6.4,2.9);
    if(ty<m.h-1&&!isWater2(m.tiles[ty+1][tx]))
      for(s2=0;s2<3;s2++)foam.push(x+5+s2*11+((s2%2)?fo:-fo),y+TILE-2.6-fo*.5,6.4,2.9);
    if(tx>0&&!isWater2(m.tiles[ty][tx-1]))
      for(s2=0;s2<3;s2++)foam.push(x+2.6+fo*.5,y+5+s2*11+((s2%2)?fo:-fo),2.9,6.4);
    if(tx<m.w-1&&!isWater2(m.tiles[ty][tx+1]))
      for(s2=0;s2<3;s2++)foam.push(x+TILE-2.6-fo*.5,y+5+s2*11+((s2%2)?fo:-fo),2.9,6.4);
  }
  ctx.lineWidth=1.9;ctx.lineCap="round";
  for(var wb=0;wb<2;wb++){
    var pts=wb?waveShallow:waveDeep;
    if(!pts.length)continue;
    ctx.strokeStyle=wb?"rgba(255,255,255,.75)":"rgba(220,248,255,.5)";
    ctx.beginPath();
    for(var wi=0;wi<pts.length;wi+=2){
      var wx2=pts[wi],wy2=pts[wi+1];
      ctx.moveTo(wx2,wy2);
      ctx.quadraticCurveTo(wx2+7,wy2-3.2,wx2+14,wy2);
      ctx.quadraticCurveTo(wx2+20,wy2+2.8,wx2+26,wy2-.6);
    }
    ctx.stroke();
  }
  if(foam.length){
    ctx.fillStyle="rgba(255,255,255,.8)";
    ctx.beginPath();
    for(var fi=0;fi<foam.length;fi+=4){
      /* moveTo first: arc/ellipse joins subpaths with a straight line,
         and fill() then paints the whole zigzag between foam points
         as giant white wedges across dock and water */
      ctx.moveTo(foam[fi]+foam[fi+2],foam[fi+1]);
      ctx.ellipse(foam[fi],foam[fi+1],foam[fi+2],foam[fi+3],0,0,6.283);
    }
    ctx.fill();
  }
  if(glints.length){
    ctx.strokeStyle="rgba(255,255,240,.7)";ctx.lineWidth=1.7;
    ctx.beginPath();
    for(var gi=0;gi<glints.length;gi+=3){
      var gx2=glints[gi],gy2=glints[gi+1],gr2=glints[gi+2];
      ctx.moveTo(gx2-gr2,gy2);ctx.lineTo(gx2+gr2,gy2);
      ctx.moveTo(gx2,gy2-gr2);ctx.lineTo(gx2,gy2+gr2);
    }
    ctx.stroke();
    ctx.fillStyle="rgba(255,255,255,.95)";
    ctx.beginPath();
    for(gi=0;gi<glints.length;gi+=3){
      ctx.moveTo(glints[gi]+1.5,glints[gi+1]);
      ctx.arc(glints[gi],glints[gi+1],1.5,0,6.283);
    }
    ctx.fill();
  }
};

/* =====================================================================
   2. PAINTED TOWNSFOLK — front / side-step / back, captain scale
   face[] = native facing of the two side poses in the sheet
   ===================================================================== */
var NPC_SPRITES={
  "Ysolt the Pale":{sheet:"npcsA",row:0,face:["R","L"],h:2.42},
  "Mother Hessa":{sheet:"npcsA",row:1,face:["R","L"],h:2.30},
  "Tomas Vane":{sheet:"npcsA",row:2,face:["R","R"],h:2.32},
  "Fenna Moss":{sheet:"npcsA",row:3,face:["R","R"],h:2.28},
  "Anke Sorrel":{sheet:"npcsA",row:4,face:["R","R"],h:2.22},
  "Corvath Ironhand":{sheet:"npcsA",row:5,face:["R","R"],h:2.30},
  "Ondine Pell":{sheet:"npcsA",row:6,face:["R","R"],h:2.30},
  "The Listener":{sheet:"npcsA",row:7,face:["R","R"],h:2.46},
  "Sef the Lamplighter":{sheet:"npcsB",row:0,face:["R","L"],h:2.34,lantern:true},
  "Joss Tallow":{sheet:"npcsB",row:1,face:["L","L"],h:2.32},
  "Old Pell":{sheet:"npcsB",row:2,face:["R","L"],h:2.18},
  "Ilya Marrow":{sheet:"npcsB",row:3,face:["R","L"],h:2.32},
  "Watchman Rook":{sheet:"npcsB",row:4,face:["R","R"],h:2.36},
  "Mother Vess":{sheet:"npcsB",row:5,face:["R","L"],h:2.28},
  "Maren Quill":{sheet:"npcsB",row:6,face:["R","L"],h:2.34,lantern:true},
  "Sister Lowtide":{sheet:"npcsB",row:7,face:["R","R"],h:2.22,lantern:true}
};
var lookToSprite=new Map();
npcs.forEach(function(n){
  if(NPC_SPRITES[n.name])lookToSprite.set(n.look,NPC_SPRITES[n.name]);
});
HD2.npcSprites=lookToSprite.size;
var _drawPersonFinish=drawPerson;
drawPerson=function(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  var def=lookToSprite.get(look);
  var im=def?imgs2[def.sheet]:null;
  if(!def){_drawPersonFinish(x,y,look,dir,walkPh,moving,opts);return}
  if(!ready2(im)){shadow(x,y+.12,.44);return}
  var now=performance.now()/1000;
  var inInn=window.__hdGulvane&&__hdGulvane.innOpen;
  var hTiles=def.h*(inInn?.80:1);
  var h=hTiles*TILE,w=h;
  var cx=x*TILE,feet=y*TILE+5;
  shadow(x,y+.12,.44);
  var col,flip=false;
  if(dir==="down")col=0;
  else if(dir==="up")col=3;
  else{
    var step=moving?Math.floor(walkPh*1.6)%2:0;
    col=1+step;
    var want=dir==="right"?"R":"L";
    flip=def.face[step]!==want;
  }
  var bob=moving?Math.abs(Math.sin(walkPh*2.6))*.05*TILE
                :Math.sin(now*1.8+x*2.1)*.012*TILE;
  var sway=(moving&&(dir==="down"||dir==="up"))?Math.sin(walkPh*1.6)*.028:0;
  ctx.save();
  ctx.translate(cx,feet-bob);
  if(sway)ctx.rotate(sway);
  if(flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(im,col*256,def.row*256,256,256,
    -w/2,-h*(250/256),w,h);
  ctx.restore();
  if(def.lantern){
    var lx=cx+(dir==="left"?-19:dir==="right"?19:-17);
    glow(lx,feet-h*.34,34,.55+.1*Math.sin(now*7+x));
  }
  if(opts.flash){
    ctx.fillStyle="rgba(255,90,70,.38)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.46,w*.30,h*.46,0,0,6.283);ctx.fill();
  }
};

/* =====================================================================
   3. PAINTED PROPS
   ===================================================================== */
var PROP={oak:[0,0],blossom:[1,0],pine:[2,0],palm:[3,0],
  lamp:[0,1],barrels:[1,1],stall:[2,1],sign:[3,1],
  fence:[0,2],bush:[1,2],fountain:[2,2],rocks:[3,2]};
var propTintCache={};
function propSource(cell,hue){
  var im=imgs2.props;
  if(!hue)return{img:im,sx:cell[0]*320,sy:cell[1]*320};
  var key=cell[0]+"_"+cell[1]+"_"+hue;
  if(propTintCache[key])return{img:propTintCache[key],sx:0,sy:0};
  var c=document.createElement("canvas");c.width=c.height=320;
  var g=c.getContext("2d");
  g.filter="hue-rotate("+hue+"deg) saturate(1.02)";
  g.drawImage(im,cell[0]*320,cell[1]*320,320,320,0,0,320,320);
  propTintCache[key]=c;
  return{img:c,sx:0,sy:0};
}
function drawProp(name,cxTile,baseYTile,hTiles,flip,rot,hue){
  var im=imgs2.props;
  if(!ready2(im))return false;
  var src=propSource(PROP[name],hue||0);
  var h=hTiles*TILE,w=h;
  ctx.save();
  ctx.translate(cxTile*TILE,baseYTile*TILE);
  if(rot)ctx.rotate(rot);
  if(flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(src.img,src.sx,src.sy,320,320,-w/2,-h*(314/320),w,h);
  ctx.restore();
  return true;
}
var _drawTreeFinish=drawTree,_drawPalmFinish=drawPalm,
    _drawLampFinish=drawLamp,_drawStallFinish=drawStall,
    _drawSignFinish=drawSign,_drawFountainFinish=drawFountain;
drawTree=function(tr,t){
  var kind=tr.pine?"pine":(hash2(tr.x,tr.y)>.72?"blossom":"oak");
  shadow(tr.x+.5,tr.y+1.02,.78*tr.s);
  var sway=Math.sin(t*1.1+tr.x*1.7)*.008;
drawProp(kind,tr.x+.5,tr.y+1.06,4.55*tr.s,false,sway);
};
drawPalm=function(p,t){
  shadow(p.x+.5,p.y+1.02,.62);
  var sway=Math.sin(t*1.3+p.x)*.01;
drawProp("palm",p.x+.5,p.y+1.06,4.35,p.lean<0,sway);
};
drawLamp=function(l,t){
  var x=(l.x+.5)*TILE,y=(l.y+1)*TILE;
  glow(x,y-72,56,.62+.08*Math.sin(t*7+l.x*3+l.y));
  ell(x,y+2,13,5,"rgba(24,58,44,.30)");
drawProp("lamp",l.x+.5,l.y+1.04,3.05,false,0);
};
drawStall=function(s){
  ell((s.x+1.5)*TILE,(s.y+2.5)*TILE,58,13,"rgba(24,58,44,.28)");
  var hue=s.canopy==="#2a9d8f"?138:0; /* atlas canopy is orange-red; +138 lands teal, -78 landed purple */
drawProp("stall",s.x+1.5,s.y+2.62,3.85,false,0,hue);
};
drawSign=function(s){
  shadow(s.x+.5,s.y+1.02,.42);
drawProp("sign",s.x+.5,s.y+1.05,2.35,false,0);
};
drawFountain=function(t){
  ell(45.5*TILE,26.62*TILE,74,17,"rgba(24,58,44,.30)");
if(!drawProp("fountain",45.5,26.66,4.75,false,0))return;
  /* live sparkle over the painted basin */
  var x=45.5*TILE,y=25.55*TILE;
  for(var j=0;j<9;j++){
    var tw=Math.sin(t*3.4+j*2.1);
    if(tw>.45)circ(x-46+hash2(j,8)*92,y+hash2(8,j)*20,1.9,"rgba(255,255,255,.95)");
  }
  for(j=0;j<12;j++){
    var ph=(t*.85+hash2(j,3))%1;
    ctx.fillStyle="rgba(220,250,255,.9)";
    ctx.fillRect(x-34+ph*16,y-88+ph*52,2.6,4.6);
  }
};
window.__crateProp=function(c){
  shadow(c.x+.5,c.y+1.02,.5);
  drawProp("barrels",c.x+.5,c.y+1.06,c.barrel?1.8:1.62,
    hash2(c.x,c.y)>.5,0);
  return true; /* painted or shadow-only: never the old crate */
};
window.__rockProp=function(r){
  shadow(r.x+.5,r.y+1.02,.62*r.s);
  drawProp("rocks",r.x+.5,r.y+1.06,2.05*r.s,hash2(r.x,r.y)>.5,0);
  return true;
};
/* flowering bushes + picket fences dressing the frontages */
var EXTRA_PROPS=[
  ["bush",30.2,19.75,1.45],["bush",60.8,19.75,1.45],
  ["bush",22.7,35.75,1.45],["bush",68.8,35.75,1.45],
  ["bush",72.7,44.75,1.4],
  ["bush",40.2,33.6,1.35],
  ["fence",14.6,19.1,1.4],["fence",22.4,19.1,1.4],
  ["bush",35.2,44.6,1.3],
  ["bush",17.7,45.6,1.3]
];
window.__extraProps=function(add,vis,t){
  if(!ready2(imgs2.props))return;
  EXTRA_PROPS.forEach(function(p){
    if(!vis(p[1],p[2]))return;
    add(p[2],function(){
      shadow(p[1],p[2]+.04,p[3]*.42);
      drawProp(p[0],p[1],p[2]+.06,p[3],hash2(p[1],p[2])>.5,0);
    });
  });
};

/* =====================================================================
   4. SHOP NAMES AS FASCIA PLAQUES — mounted on the facade, no banner
   floating over the street
   ===================================================================== */
var BUILDING_CELL2={"DROWNED BELL INN":[0,0],"SALT & REMEDY":[1,0],
  "ARMS & ARMOR":[2,0],"THE NINTH TIDE":[0,1],"VANE STEAMWORKS":[1,1],
  "VHARUNE BELL FOUNDRY":[1,1],"SEFRA'S STORES":[1,0]};
var houseHues2=[0,42,-38,80,-72,120,26,-110];
var tintCache2={};
function buildingSprite2(b){
  var im=imgs2.buildings;if(!ready2(im))return null;
  var cell=BUILDING_CELL2[b.sign]||[2,1];
  var hue=b.sign?0:houseHues2[Math.abs(b.x*3+b.y)%houseHues2.length];
  if(b.sign==="VHARUNE BELL FOUNDRY")hue=-24;
  if(b.sign==="SEFRA'S STORES")hue=34;
  var key=cell[0]+"_"+cell[1]+"_"+hue;
  if(tintCache2[key])return tintCache2[key];
  var cw=im.naturalWidth/3,ch=im.naturalHeight/2;
  var c=document.createElement("canvas");c.width=cw;c.height=ch;
  var g=c.getContext("2d");
  if(hue)g.filter="hue-rotate("+hue+"deg) saturate(1.02)";
  g.drawImage(im,cell[0]*cw,cell[1]*ch,cw,ch,0,0,cw,ch);
  tintCache2[key]=c;return c;
}
var _drawBuildingFinish=drawBuilding;
drawBuilding=function(b,t){
  var spr=buildingSprite2(b);
  if(!spr){ell((b.x+b.w/2)*TILE,(b.y+b.h+.62)*TILE,(b.w+3.1)*TILE*.46,13,"rgba(24,58,44,.28)");return}
  var cx=(b.x+b.w/2)*TILE,baseY=(b.y+b.h+.62)*TILE;
  var w=(b.w+3.1)*TILE,h=w*spr.height/spr.width;
  ell(cx,baseY-4,w*.5,17,"rgba(24,58,44,.30)");
  ell(cx,baseY-6,w*.42,12,"rgba(24,58,44,.22)");
  var behind=P.map==="world"&&P.mode==="foot"&&P.y<b.y+b.h-.1&&
             P.y>b.y-3.4&&P.x>b.x-1.2&&P.x<b.x+b.w+1.2;
  ctx.save();
  if(behind)ctx.globalAlpha=.42;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(spr,cx-w/2,baseY-h,w,h);
  ctx.restore();
  if(behind)return;
  var smokeAt=null;
  if(b.sign==="DROWNED BELL INN")smokeAt=[cx-w*.36,baseY-h*.97];
  else if(b.workshop||b.sign==="VHARUNE BELL FOUNDRY")smokeAt=[cx+w*.27,baseY-h*.99];
  else if(b.chimney)smokeAt=[cx-w*.24,baseY-h*.9];
  if(smokeAt){
    for(var i=0;i<5;i++){
      var ph=((t*.16+i/5+hash2(b.x,b.y))%1);
      var sx=smokeAt[0]+ph*26+Math.sin(t*1.3+i*2)*3,sy=smokeAt[1]-ph*54;
      ctx.globalAlpha=.34*(1-ph);
      circ(sx,sy,4.5+ph*11,b.workshop?"#eef4f2":"#f4f6f8");
      ctx.globalAlpha=1;
    }
  }
  if(b.tower){
    var pulse=.8+Math.sin(t*2.4)*.2;
    glow(cx-w*.02,baseY-h*.985,52*pulse,.8);
  }
  if(b.sign){
    /* fascia plaque mounted over the door arch */
    var label=b.sign,fs=16;
    ctx.font="800 "+fs+"px Cinzel,serif";
    while(ctx.measureText(label).width>208&&fs>9.5){
      fs-=.8;ctx.font="800 "+fs+"px Cinzel,serif";
    }
    var sw=ctx.measureText(label).width+38,sh=33;
    var sx2=cx-sw/2,sy2=baseY-124;
    /* mounting brackets + drop shadow on the wall */
    ctx.strokeStyle="#3a2c1e";ctx.lineWidth=3.4;ctx.lineCap="round";
    [-1,1].forEach(function(side){
      ctx.beginPath();
      ctx.moveTo(cx+side*(sw/2-14),sy2+2);
      ctx.lineTo(cx+side*(sw/2-14),sy2-13);ctx.stroke();
      circ(cx+side*(sw/2-14),sy2-14,3.2,"#c8983a");
    });
    R(sx2+3,sy2+5,sw,sh,"rgba(30,20,12,.35)");
    R(sx2-3,sy2-3,sw+6,sh+6,"#4a3423");
    R(sx2,sy2,sw,sh,b.signBg||"#5e4630");
    ctx.strokeStyle="#f2cd72";ctx.lineWidth=2;
    ctx.strokeRect(sx2+3.5,sy2+3.5,sw-7,sh-7);
    ctx.fillStyle="#fff3d0";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(label,cx,sy2+sh/2+1);
    [-1,1].forEach(function(side){
      var lx=cx+side*(sw/2+17),ly=sy2+10+Math.sin(t*2.2+side)*1.1;
      glow(lx,ly,30,.75);
      R(lx-4.4,ly-6,8.8,12,"#6e4a2c");R(lx-2.8,ly-4,5.6,8,"#ffe9a8");
    });
  }
};

/* =====================================================================
   5. STUTTER: prompt DOM throttle + frame-time meter + auto-degrade
   (culling, chunks, camera smoothing/snap, vignette cache and the dt
   clamp live in the surgical edits to core/HD code above)
   ===================================================================== */
var _updatePromptFinish=updatePrompt,lastPromptMs=0;
updatePrompt=function(){
  var now=performance.now();
  if(now-lastPromptMs<90)return; /* was: innerHTML rewrite every frame */
  lastPromptMs=now;
  _updatePromptFinish();
};
var _renderFinish=render,lastFrameMs=performance.now();
render=function(t){
  var now=performance.now();
  var dtMs=now-lastFrameMs;lastFrameMs=now;
  if(dtMs>0&&dtMs<250){
    HD2.perfSamples.push(dtMs);
    if(HD2.perfSamples.length>240)HD2.perfSamples.shift();
    if(dtMs>25)HD2.longFrames++;
    if(HD2.perfSamples.length>=120&&HD2.perfSamples.length%30===0){
      var s=HD2.perfSamples.slice().sort(function(a,b){return a-b});
      var p95=s[Math.floor(s.length*.95)];
      HD2.degraded=p95>26; /* shed water sparkle before shedding frames */
    }
  }
  _renderFinish(t);
};
HD2.perf=function(){
  var s=HD2.perfSamples.slice().sort(function(a,b){return a-b});
  if(!s.length)return{frames:0};
  var avg=s.reduce(function(a,b){return a+b},0)/s.length;
  return{frames:s.length,fps:Math.round(1000/avg),
    avgMs:+avg.toFixed(2),p50Ms:+s[Math.floor(s.length*.5)].toFixed(2),
    p95Ms:+s[Math.floor(s.length*.95)].toFixed(2),
    worstMs:+s[s.length-1].toFixed(2),longFrames:HD2.longFrames,
    degraded:HD2.degraded,chunksCached:chunkCache.size,
    chunkBuilds:HD2.chunkBuilds,assets:HD2.assets,
    npcSprites:HD2.npcSprites};
};
HD2.state=function(){
  return{version:HD2.version,assets:HD2.assets,perf:HD2.perf(),
    player:{x:+P.x.toFixed(2),y:+P.y.toFixed(2),map:P.map,mode:P.mode}};
};
})();
