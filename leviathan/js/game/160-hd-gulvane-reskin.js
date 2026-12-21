/* Leviathan game script 160 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* =====================================================================
   HD GULVANE RESKIN — the authored look, integrated into the main game.
   Mike approved the HD pixel plaza and chose: reskin, don't rebuild.
   So this layer keeps the custom engine, every system, save format and
   all 33 shores exactly as they are, and repaints Gulvane (and, where
   the pipeline is shared, the whole coast) at concept density:
   - one large scrolling HD town: plaza, streets, inn, shops,
     steamworks, market, message board, dock, beach, animated harbor
   - painted building facades + pre-rendered HD ground textures
   - captain & Wren directional walk sheets with real stepping legs
     (the captain's old sheet slid; this one strides), sword & sling
   - Phaser-style arcade separation: substepped movement with circle
     push-out, so corners slide instead of sticking or clipping
   - the Drowned Bell Inn is enterable: authored interior, Hessa at
     the bar (same dialogue, same rest shop), hearth, exit door
   - gorgeous animated water everywhere the sea shows
   Bake-off / art-test tabs stay for comparison. — Wick
   ===================================================================== */
(function(){
"use strict";
var HD={version:"hd-gulvane-1",fps:60,frames:0,innOpen:false,assets:{},loadMs:{}};
window.__hdGulvane=HD;
if(window.LEVIATHAN)LEVIATHAN.hd=HD;

/* ---------- lazy assets (612 KB new art; inn backdrop on approach) ---------- */
var imgs={};
function loadImg(key,src){
  if(imgs[key])return imgs[key];
  var im=new Image(),t0=performance.now();
  im.onload=function(){HD.assets[key]=true;HD.loadMs[key]=Math.round(performance.now()-t0)};
  im.onerror=function(){HD.assets[key]="failed"};
  im.src=src;imgs[key]=im;return im;
}
function ready(im){return im&&im.complete&&im.naturalWidth>0}
function loadTownArt(){
  loadImg("buildings","assets/gulvane-buildings-hd.webp");   /* 259 KB */
  loadImg("captain","assets/captain-walk-hd.webp");          /* 188 KB */
  loadImg("wren","assets/wren-walk-hd.webp");                /* 165 KB */
  loadImg("crab","assets/tideclamp-hd.webp");                /* existing */
}
if(window.requestIdleCallback)requestIdleCallback(loadTownArt,{timeout:1200});
else setTimeout(loadTownArt,350);
var _startGameHD=startGame;
startGame=function(){loadTownArt();_startGameHD()};

/* ---------- 1. COLLISION: arcade separation & sliding ----------
   The old mover tested each axis and cancelled the whole step on a
   hit, which clipped corners and stuck on the fountain. This one
   substeps the move and pushes the body circle out of tile solids
   along the shallowest penetration, every substep — diagonal input
   against a wall becomes a slide, corners round off, nothing wedges. */
function penetration(map,x,y,r){
  var best=null,bestDepth=0;
  var x0=Math.floor(x-r),x1=Math.floor(x+r),y0=Math.floor(y-r),y1=Math.floor(y+r);
  for(var ty=y0;ty<=y1;ty++)for(var tx=x0;tx<=x1;tx++){
    if(!tileSolid(map,tx,ty))continue;
    var cx=clamp(x,tx,tx+1),cy=clamp(y,ty,ty+1);
    var dx=x-cx,dy=y-cy,d2=dx*dx+dy*dy;
    if(d2>=r*r)continue;
    var px,py,depth;
    if(d2>1e-9){
      var d=Math.sqrt(d2);depth=r-d;px=dx/d*depth;py=dy/d*depth;
    }else{ /* centre inside the tile: leave by the nearest face */
      var left=x-tx,right=tx+1-x,top=y-ty,bot=ty+1-y;
      var m=Math.min(left,right,top,bot);depth=m+r;
      px=m===left?-depth:m===right?depth:0;
      py=m===top?-depth:m===bot?depth:0;
    }
    if(depth>bestDepth){bestDepth=depth;
      var pm=Math.hypot(px,py)||1;
      best={x:px,y:py,depth:depth,nx:px/pm,ny:py/pm}}
  }
  return best;
}
function separate(e,r,map){
  var last=null;
  for(var i=0;i<5;i++){
    var p=penetration(map,e.x,e.y,r);
    if(!p)break;
    last=p;
    var m=Math.hypot(p.x,p.y),cap=.6;
    if(m>cap){p.x*=cap/m;p.y*=cap/m}
    e.x+=p.x;e.y+=p.y;
  }
  return last;
}
moveEntity=function(e,dx,dy,r,map){
  var dist2=Math.hypot(dx,dy);
  var steps=clamp(Math.ceil(dist2/.07),1,48);
  var sx=dx/steps,sy=dy/steps,stepLen=Math.hypot(sx,sy);
  for(var i=0;i<steps;i++){
    var ox=e.x,oy=e.y;
    e.x+=sx;e.y+=sy;
    var hit=separate(e,r,map);
    /* corner assist: aiming exactly at a convex corner cancels the
       whole step; slide tangentially around it, Phaser-style. A flat
       wall (axis-aligned normal) gets no assist — pushing into a
       wall should just stop. */
    if(hit&&stepLen>0&&Math.abs(hit.nx)>.35&&Math.abs(hit.ny)>.35&&
       Math.hypot(e.x-ox,e.y-oy)<stepLen*.4){
      var tx=-hit.ny,ty=hit.nx;
      if(tx*sx+ty*sy<0){tx=-tx;ty=-ty}
      e.x+=tx*stepLen*.9;e.y+=ty*stepLen*.9;
      separate(e,r,map);
    }
  }
};
circleHitsSolid=function(map,x,y,r){return !!penetration(map,x,y,r)};
HD.collisionTest=function(){
  function scrape(sx,sy,dx,dy,frames){
    var e={x:sx,y:sy},maxPen=0;
    for(var i=0;i<frames;i++){
      moveEntity(e,dx/60,dy/60,.32,"world");
      var p=penetration("world",e.x,e.y,.32);
      if(p)maxPen=Math.max(maxPen,p.depth);
    }
    return{from:[sx,sy],to:[+e.x.toFixed(2),+e.y.toFixed(2)],
      travelled:+dist(sx,sy,e.x,e.y).toFixed(2),maxPenetration:+maxPen.toFixed(4)};
  }
  return{
    fountainDiagonal:scrape(43.4,27.6,3.4,-3.4,90),   /* into the fountain corner */
    fountainScrape:scrape(45.5,27.9,3.4,-1.2,90),     /* along the basin edge */
    stallCorner:scrape(33.4,24.6,3.4,-2.2,90),        /* market stall corner */
    innWall:scrape(33.5,20.6,2.6,-3.4,90)             /* inn frontage slide */
  };
};

/* ---------- 2. HD GROUND: pre-rendered textured tiles ---------- */
var TS=96,tileCache={};
function tileCanvas(key,paint){
  if(tileCache[key])return tileCache[key];
  var c=document.createElement("canvas");c.width=TS;c.height=TS;
  paint(c.getContext("2d"));
  tileCache[key]=c;return c;
}
function rng(seed){var s=seed*2654435761%4294967296;return function(){s=(s*1664525+1013904223)%4294967296;return s/4294967296}}
function paintGrass(g,v,deep){
  var r=rng(v*17+(deep?91:7));
  g.fillStyle=deep?"#52a862":"#5cb86a";g.fillRect(0,0,TS,TS);
  for(var i=0;i<26;i++){
    g.fillStyle=["rgba(255,255,190,.07)","rgba(20,90,40,.09)","rgba(140,230,140,.10)"][i%3];
    g.beginPath();g.ellipse(r()*TS,r()*TS,8+r()*20,5+r()*11,r()*3,0,6.283);g.fill();
  }
  for(i=0;i<95;i++){
    var x=r()*TS,y=r()*TS,h=5+r()*8;
    g.strokeStyle=r()>.5?"rgba(24,110,46,.5)":"rgba(150,235,150,.55)";
    g.lineWidth=1.7;g.beginPath();g.moveTo(x,y);
    g.quadraticCurveTo(x+2,y-h*.6,x+(r()*6-3),y-h);g.stroke();
  }
  if(v%3===0)for(i=0;i<4;i++){ /* clover + tiny blooms */
    var fx=r()*TS,fy=r()*TS;
    g.fillStyle=["#ff9ec0","#fff3b0","#ffffff","#c8a8f2"][i%4];
    for(var p=0;p<5;p++){g.beginPath();
      g.arc(fx+Math.cos(p*1.257)*3.4,fy+Math.sin(p*1.257)*3.4,2.7,0,6.283);g.fill()}
    g.fillStyle="#f2a13a";g.beginPath();g.arc(fx,fy,2.2,0,6.283);g.fill();
  }
}
function paintCobble(g,v,plaza){
  var r=rng(v*31+(plaza?3:53));
  g.fillStyle=plaza?"#77838b":"#b89a6c";g.fillRect(0,0,TS,TS);
  var rows=3;
  for(var j=-1;j<rows+1;j++)for(var i=-1;i<4;i++){
    var w=TS/2.7,h=TS/rows;
    var x=i*w+(j%2?w*.5:0)+(r()*5-2.5),y=j*h+(r()*4-2);
    var tones=plaza?["#9aa7ae","#92a1a9","#a6b2b4","#96a6ab","#a0aba2"]
                   :["#ecd6a6","#e4c893","#f1dfb2","#e0c48c"];
    var sw=w-3.4-r()*3,sh=h-3.4-r()*3,rad=7+r()*5;
    g.fillStyle=tones[Math.floor(r()*tones.length)];
    g.beginPath();
    g.moveTo(x+rad,y);g.lineTo(x+sw-rad,y);g.quadraticCurveTo(x+sw,y,x+sw,y+rad);
    g.lineTo(x+sw,y+sh-rad);g.quadraticCurveTo(x+sw,y+sh,x+sw-rad,y+sh);
    g.lineTo(x+rad,y+sh);g.quadraticCurveTo(x,y+sh,x,y+sh-rad);
    g.lineTo(x,y+rad);g.quadraticCurveTo(x,y,x+rad,y);
    g.closePath();g.fill();
    g.fillStyle="rgba(255,255,255,.20)";g.fillRect(x+rad*.7,y+2,sw-rad*1.4,3);
    g.fillStyle="rgba(40,50,60,.16)";g.fillRect(x+rad*.7,y+sh-5,sw-rad*1.4,3.4);
    for(var sp=0;sp<7;sp++){
      g.fillStyle=r()>.5?"rgba(255,255,255,.16)":"rgba(60,64,58,.15)";
      g.fillRect(x+3+r()*(sw-6),y+3+r()*(sh-6),2.2,2.2);
    }
    if(r()>.86){g.fillStyle="rgba(90,160,90,.45)";
      g.beginPath();g.ellipse(x+sw-4,y+sh-3,5.4,3.2,0,0,6.283);g.fill()}
  }
}
function paintSand(g,v,isle){
  var r=rng(v*41+(isle?13:29));
  g.fillStyle=isle?"#f4da9c":"#f7e0a6";g.fillRect(0,0,TS,TS);
  for(var i=0;i<18;i++){
    g.fillStyle=i%2?"rgba(230,190,120,.35)":"rgba(255,246,210,.5)";
    g.beginPath();g.ellipse(r()*TS,r()*TS,12+r()*22,4+r()*7,r()*.7-.35,0,6.283);g.fill();
  }
  g.strokeStyle="rgba(214,176,110,.55)";g.lineWidth=2;
  for(i=0;i<5;i++){var y=10+i*20+r()*8;g.beginPath();g.moveTo(0,y);
    g.quadraticCurveTo(TS*.3,y-5,TS*.55,y);g.quadraticCurveTo(TS*.8,y+5,TS,y-2);g.stroke()}
  for(i=0;i<90;i++){g.fillStyle=r()>.6?"rgba(255,255,255,.65)":"rgba(200,160,100,.6)";
    g.fillRect(r()*TS,r()*TS,2,2)}
  if(v%4===1){ /* a shell, left by the tide */
    g.fillStyle="#fff0e2";g.beginPath();g.arc(30+r()*36,30+r()*36,7,0,6.283);g.fill();
    g.strokeStyle="#e8b8a0";g.lineWidth=2;
    g.beginPath();g.arc(30,30,4.4,.6,5.4);g.stroke();
  }
  if(v%5===2){ /* starfish */
    var sx=24+r()*48,sy=24+r()*48;g.fillStyle="#f09a6a";
    for(i=0;i<5;i++){g.save();g.translate(sx,sy);g.rotate(i*1.257);
      g.beginPath();g.ellipse(0,-8,3.6,8.4,0,0,6.283);g.fill();g.restore()}
    g.fillStyle="#f7b98a";g.beginPath();g.arc(sx,sy,4,0,6.283);g.fill();
  }
}
function paintDirt(g,v){
  var r=rng(v*19+71);
  g.fillStyle="#c4a06e";g.fillRect(0,0,TS,TS);
  for(var i=0;i<22;i++){
    g.fillStyle=i%2?"rgba(160,120,76,.4)":"rgba(226,196,150,.45)";
    g.beginPath();g.ellipse(r()*TS,r()*TS,8+r()*18,5+r()*9,r()*3,0,6.283);g.fill();
  }
  for(i=0;i<26;i++){var x=r()*TS,y=r()*TS,s=2.4+r()*5;
    g.fillStyle=r()>.5?"#a8845a":"#d8bc8c";
    g.beginPath();g.ellipse(x,y,s,s*.66,0,0,6.283);g.fill();
    g.fillStyle="rgba(255,255,255,.35)";g.fillRect(x-s*.4,y-s*.5,s*.7,1.8)}
  for(i=0;i<36;i++){g.strokeStyle="rgba(90,150,80,.7)";g.lineWidth=1.6;
    var gx=r()*TS,gy=r()*TS;g.beginPath();g.moveTo(gx,gy);g.lineTo(gx+2,gy-6-r()*5);g.stroke()}
}
function paintDock(g,v){
  var r=rng(v*23+37);
  g.fillStyle="#8a5f3a";g.fillRect(0,0,TS,TS);
  for(var j=0;j<3;j++){
    var y=j*32;
    g.fillStyle=["#c08a58","#b57f4e","#c99666"][(j+v)%3];
    g.fillRect(0,y+1.5,TS,29);
    for(var i=0;i<9;i++){ /* grain */
      g.strokeStyle="rgba(120,78,44,.5)";g.lineWidth=1.6;
      var gy=y+5+r()*22;g.beginPath();g.moveTo(0,gy);
      g.quadraticCurveTo(TS*.4,gy+r()*4-2,TS,gy+r()*4-2);g.stroke();
    }
    g.fillStyle="rgba(255,230,190,.28)";g.fillRect(0,y+2,TS,3.4);
    g.fillStyle="#6e4a2c";g.fillRect(0,y+30,TS,2.4);
    g.fillStyle="#5e4a34";
    [[8,y+8],[TS-11,y+8],[8,y+22],[TS-11,y+22]].forEach(function(n){
      g.beginPath();g.arc(n[0],n[1],2.6,0,6.283);g.fill()});
    if(r()>.55){g.strokeStyle="rgba(110,74,44,.8)";g.lineWidth=2;
      g.beginPath();g.ellipse(20+r()*56,y+16,6,3.6,0,0,6.283);g.stroke()}
  }
}
function paintHill(g,v){
  var r=rng(v*43+5);
  g.fillStyle="#2f7d46";g.fillRect(0,0,TS,TS);
  for(var i=0;i<15;i++){
    var x=r()*TS,y=r()*TS,rad=13+r()*20;
    g.fillStyle=["#358a4e","#2c7440","#3f9a58","#2a6e3c"][i%4];
    g.beginPath();g.arc(x,y,rad,0,6.283);g.fill();
    g.fillStyle="rgba(170,240,170,.30)";
    g.beginPath();g.arc(x-rad*.32,y-rad*.36,rad*.44,0,6.283);g.fill();
  }
  for(i=0;i<60;i++){g.fillStyle=r()>.5?"rgba(20,80,36,.8)":"rgba(150,230,150,.65)";
    g.fillRect(r()*TS,r()*TS,2.6,4.4)}
  if(v%3===0)for(i=0;i<4;i++){g.fillStyle="#ff9ec0";
    g.beginPath();g.arc(r()*TS,r()*TS,3,0,6.283);g.fill()}
}
function paintSeaBase(g,v,deep){
  var r=rng(v*53+(deep?97:61));
  var grad=g.createLinearGradient(0,0,TS,TS);
  if(deep){grad.addColorStop(0,"#1d7fb8");grad.addColorStop(.55,"#1a74ae");grad.addColorStop(1,"#16689e")}
  else{grad.addColorStop(0,"#4fc3d8");grad.addColorStop(.55,"#43b6d2");grad.addColorStop(1,"#38a8c8")}
  g.fillStyle=grad;g.fillRect(0,0,TS,TS);
  for(var i=0;i<16;i++){ /* caustic light, baked soft */
    g.fillStyle=deep?"rgba(140,220,255,.13)":"rgba(230,255,255,.20)";
    g.beginPath();g.ellipse(r()*TS,r()*TS,10+r()*24,3.4+r()*6,r()*.8-.4,0,6.283);g.fill();
  }
  for(i=0;i<10;i++){
    g.fillStyle=deep?"rgba(8,60,110,.20)":"rgba(20,110,150,.16)";
    g.beginPath();g.ellipse(r()*TS,r()*TS,12+r()*22,5+r()*8,0,0,6.283);g.fill();
  }
}
function paintStone(g,v,wall){
  var r=rng(v*59+(wall?83:67));
  g.fillStyle=wall?"#4c5766":"#828e9c";g.fillRect(0,0,TS,TS);
  for(var j=0;j<3;j++)for(var i=-1;i<3;i++){
    var w=TS/2.2,h=TS/3,x=i*w+(j%2?w*.5:0),y=j*h;
    g.fillStyle=wall?["#5a6676","#525e6e","#626e7e"][Math.floor(r()*3)]
                    :["#8e9aa6","#8492a0","#98a4ae"][Math.floor(r()*3)];
    g.fillRect(x+2,y+2,w-4,h-4);
    g.fillStyle="rgba(255,255,255,.20)";g.fillRect(x+2,y+2,w-4,4);
    g.fillStyle="rgba(20,30,44,.28)";g.fillRect(x+2,y+h-6,w-4,4);
  }
  for(i=0;i<14;i++){g.fillStyle=r()>.6?"rgba(90,160,130,.5)":"rgba(30,44,60,.35)";
    g.beginPath();g.ellipse(r()*TS,r()*TS,3+r()*7,2+r()*4,0,0,6.283);g.fill()}
}
var TILE_PAINTERS={};
TILE_PAINTERS[T.GRASS]=function(g,v){paintGrass(g,v,false)};
TILE_PAINTERS[T.IGRASS]=function(g,v){paintGrass(g,v,true)};
TILE_PAINTERS[T.PLAZA]=function(g,v){paintCobble(g,v,true)};
TILE_PAINTERS[T.PATH]=function(g,v){paintCobble(g,v,false)};
TILE_PAINTERS[T.SAND]=function(g,v){paintSand(g,v,false)};
TILE_PAINTERS[T.ISAND]=function(g,v){paintSand(g,v,true)};
TILE_PAINTERS[T.DIRT]=paintDirt;
TILE_PAINTERS[T.DOCK]=paintDock;
TILE_PAINTERS[T.HILL]=paintHill;
TILE_PAINTERS[T.SEA]=function(g,v){paintSeaBase(g,v,true)};
TILE_PAINTERS[T.SHALLOW]=function(g,v){paintSeaBase(g,v,false)};
TILE_PAINTERS[T.DFLOOR]=function(g,v){paintStone(g,v,false)};
TILE_PAINTERS[T.DWALL]=function(g,v){paintStone(g,v,true)};
TILE_PAINTERS[T.DWATER]=function(g,v){paintSeaBase(g,v,true)};
TILE_PAINTERS[T.BRIDGE]=paintDock;
var _drawTileHD=drawTile;
function isWaterTy(ty){return ty===T.SEA||ty===T.SHALLOW||ty===T.DWATER}
drawTile=function(map,tx,ty,t){
  var m=MAPS[map];if(!m||!m.tiles[ty])return;
  var type=m.tiles[ty][tx];
  var painter=TILE_PAINTERS[type];
  if(!painter){_drawTileHD(map,tx,ty,t);return}
  var v=Math.floor(hash2(tx*3+type*7,ty*5-type)*6);
  var img=tileCanvas(type+"_"+v,function(g){painter(g,v)});
  var x=tx*TILE,y=ty*TILE;
  ctx.drawImage(img,x,y,TILE+0.6,TILE+0.6);
  var h=hash2(tx,ty);
  if(isWaterTy(type)){
    /* living water: travelling wavelets + sun glints */
    var deep=type!==T.SHALLOW;
    ctx.strokeStyle=deep?"rgba(220,248,255,.5)":"rgba(255,255,255,.75)";
    ctx.lineWidth=1.9;ctx.lineCap="round";
    for(var i=0;i<2;i++){
      var wy=y+7+((h*23+i*15+t*(9+i*4))%20);
      var wx=x+3+hash2(tx+i*9,ty)*7;
      ctx.beginPath();ctx.moveTo(wx,wy);
      ctx.quadraticCurveTo(wx+7,wy-3.2,wx+14,wy);
      ctx.quadraticCurveTo(wx+20,wy+2.8,wx+26,wy-.6);ctx.stroke();
    }
    var tw=Math.sin(t*3.1+h*40);
    if(tw>.55){ /* sparkle cross */
      var sx=x+6+h*20,sy=y+6+((h*31+t*6)%20),sr=2.4+(tw-.55)*7;
      ctx.strokeStyle="rgba(255,255,240,"+(.35+(tw-.55)) +")";ctx.lineWidth=1.7;
      ctx.beginPath();
      ctx.moveTo(sx-sr,sy);ctx.lineTo(sx+sr,sy);
      ctx.moveTo(sx,sy-sr);ctx.lineTo(sx,sy+sr);ctx.stroke();
      circ(sx,sy,1.5,"rgba(255,255,255,.95)");
    }
    /* foam scallops where water meets land */
    ctx.fillStyle="rgba(255,255,255,.85)";
    var fo=Math.sin(t*2.3+tx*.8+ty*1.1)*1.8;
    function foamEdge(nx,ny,side){
      if(nx<0||ny<0||nx>=m.w||ny>=m.h)return;
      if(isWaterTy(m.tiles[ny][nx]))return;
      for(var s2=0;s2<3;s2++){
        var off=5+s2*11+((s2%2)?fo:-fo);
        if(side===0)ell(x+off,y+2.6+fo*.5,6.4,2.9,"rgba(255,255,255,.8)");
        if(side===1)ell(x+off,y+TILE-2.6-fo*.5,6.4,2.9,"rgba(255,255,255,.8)");
        if(side===2)ell(x+2.6+fo*.5,y+off,2.9,6.4,"rgba(255,255,255,.8)");
        if(side===3)ell(x+TILE-2.6-fo*.5,y+off,2.9,6.4,"rgba(255,255,255,.8)");
      }
    }
    foamEdge(tx,ty-1,0);foamEdge(tx,ty+1,1);foamEdge(tx-1,ty,2);foamEdge(tx+1,ty,3);
    return;
  }
  /* soft edge where grass meets path/sand, sand meets water */
  if(type===T.GRASS||type===T.IGRASS||type===T.SAND||type===T.ISAND){
    var nb=[[tx,ty-1,0],[tx,ty+1,1],[tx-1,ty,2],[tx+1,ty,3]];
    for(var n=0;n<4;n++){
      var nx=nb[n][0],ny=nb[n][1];
      if(nx<0||ny<0||nx>=m.w||ny>=m.h)continue;
      var nt=m.tiles[ny][nx];
      var col=null;
      if((type===T.GRASS||type===T.IGRASS)&&(nt===T.PATH||nt===T.PLAZA||nt===T.DIRT))col="rgba(196,164,110,.55)";
      if((type===T.SAND||type===T.ISAND)&&isWaterTy(nt))col="rgba(190,150,96,.6)";
      if(!col)continue;
      ctx.fillStyle=col;
      if(nb[n][2]===0)ctx.fillRect(x,y,TILE,4.4);
      if(nb[n][2]===1)ctx.fillRect(x,y+TILE-4.4,TILE,4.4);
      if(nb[n][2]===2)ctx.fillRect(x,y,4.4,TILE);
      if(nb[n][2]===3)ctx.fillRect(x+TILE-4.4,y,4.4,TILE);
    }
  }
  /* plaza medallion rings around the fountain */
  if(type===T.PLAZA&&map==="world"){
    var d=Math.hypot(tx+.5-45.5,ty+.5-25.5);
    if((d>2.5&&d<3.1)||(d>5.1&&d<5.55)){
      ctx.fillStyle=d<4?"rgba(242,205,114,.17)":"rgba(90,150,190,.15)";
      ctx.fillRect(x,y,TILE,TILE);
      if(h>.45)circ(x+8+h*16,y+8+hash2(ty,tx)*16,2.6,"rgba(255,240,200,.8)");
    }
  }
};

/* ---------- 3. PAINTED BUILDINGS ---------- */
var BUILDING_CELL={ /* col,row in gulvane-buildings-hd.webp */
  "DROWNED BELL INN":[0,0],"SALT & REMEDY":[1,0],"ARMS & ARMOR":[2,0],
  "THE NINTH TIDE":[0,1],"VANE STEAMWORKS":[1,1],
  "VHARUNE BELL FOUNDRY":[1,1],"SEFRA'S STORES":[1,0]
};
var houseHues=[0,42,-38,80,-72,120,26,-110];
var tintCache={};
function buildingSprite(b){
  var im=imgs.buildings;if(!ready(im))return null;
  var cell=BUILDING_CELL[b.sign]||[2,1]; /* cottage for houses */
  var hue=b.sign?0:houseHues[Math.abs(b.x*3+b.y)%houseHues.length];
  if(b.sign==="VHARUNE BELL FOUNDRY")hue=-24;
  if(b.sign==="SEFRA'S STORES")hue=34;
  var key=cell[0]+"_"+cell[1]+"_"+hue;
  if(tintCache[key])return tintCache[key];
  var cw=im.naturalWidth/3,ch=im.naturalHeight/2;
  var c=document.createElement("canvas");c.width=cw;c.height=ch;
  var g=c.getContext("2d");
  if(hue)g.filter="hue-rotate("+hue+"deg) saturate(1.02)";
  g.drawImage(im,cell[0]*cw,cell[1]*ch,cw,ch,0,0,cw,ch);
  tintCache[key]=c;return c;
}
var _drawBuildingHD=drawBuilding;
drawBuilding=function(b,t){
  var spr=buildingSprite(b);
  if(!spr){_drawBuildingHD(b,t);return}
  var cx=(b.x+b.w/2)*TILE,baseY=(b.y+b.h+.62)*TILE;
  var w=(b.w+3.1)*TILE,h=w*spr.height/spr.width;
  ell(cx,baseY-4,w*.5,17,"rgba(24,58,44,.30)");
  ell(cx,baseY-6,w*.42,12,"rgba(24,58,44,.22)");
  /* fade when the captain walks behind the roofline */
  var behind=P.map==="world"&&P.mode==="foot"&&P.y<b.y+b.h-.1&&
             P.y>b.y-3.4&&P.x>b.x-1.2&&P.x<b.x+b.w+1.2;
  ctx.save();
  if(behind)ctx.globalAlpha=.42;
  ctx.drawImage(spr,cx-w/2,baseY-h,w,h);
  ctx.restore();
  if(behind)return;
  /* chimney smoke / steam, alive */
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
  /* magic orb glow */
  if(b.tower){
    var ox=cx-w*.02,oy=baseY-h*.985;
    var pulse=.75+Math.sin(t*2.4)*.25;
    var g2=ctx.createRadialGradient(ox,oy,2,ox,oy,44*pulse);
    g2.addColorStop(0,"rgba(190,160,255,.75)");
    g2.addColorStop(1,"rgba(190,160,255,0)");
    ctx.fillStyle=g2;ctx.beginPath();ctx.arc(ox,oy,44*pulse,0,6.283);ctx.fill();
  }
  /* hanging sign with the shop's name, readable from the street */
  if(b.sign){
    var label=b.sign,fs=15.5;
    ctx.font="800 "+fs+"px Cinzel,serif";
    while(ctx.measureText(label).width>196&&fs>9){fs-=.8;ctx.font="800 "+fs+"px Cinzel,serif"}
    var sw=ctx.measureText(label).width+30,sh=30;
    var sx2=cx-sw/2,sy2=baseY-24;
    R(sx2-3,sy2-3,sw+6,sh+6,"#5e4630");
    R(sx2,sy2,sw,sh,b.signBg||"#5e4630");
    ctx.strokeStyle="#f2cd72";ctx.lineWidth=2;ctx.strokeRect(sx2+3,sy2+3,sw-6,sh-6);
    ctx.fillStyle="#fff3d0";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(label,cx,sy2+sh/2+1);
    /* lanterns flanking the door */
    [-1,1].forEach(function(side){
      var lx=cx+side*(sw/2+16),ly=sy2+8+Math.sin(t*2.2+side)*1.2;
      var lg=ctx.createRadialGradient(lx,ly,1,lx,ly,30);
      lg.addColorStop(0,"rgba(255,214,140,.65)");lg.addColorStop(1,"rgba(255,214,140,0)");
      ctx.fillStyle=lg;ctx.beginPath();ctx.arc(lx,ly,30,0,6.283);ctx.fill();
      R(lx-4.4,ly-6,8.8,12,"#6e4a2c");R(lx-2.8,ly-4,5.6,8,"#ffe9a8");
    });
  }
  /* flower planters along the frontage */
  for(var p2=0;p2<Math.floor(b.w/3);p2++){
    var px2=(b.x+1.2+p2*3)*TILE,py2=baseY+2;
    if(Math.abs(px2-cx)<52)continue;
    R(px2-13,py2-9,26,11,"#a86a48");R(px2-15,py2-12,30,5,"#bc7c52");
    for(var f2=0;f2<5;f2++)
      circ(px2-10+f2*5,py2-14-hash2(b.x+p2,f2)*4,3.6,
        ["#e0657a","#ff9ec0","#f2a13a","#ffffff","#c8a8f2"][(f2+p2)%5]);
    circ(px2-6,py2-12,4.6,"#4e9a54");circ(px2+7,py2-12,4.6,"#58a84a");
  }
};

/* ---------- 4. PEOPLE: HD sprites for the crew, rich townsfolk ---------- */
function drawSheetSprite(im,row,col,x,feetY,heightTiles,flip,alpha){
  var cw=im.naturalWidth/4,ch=im.naturalHeight/4;
  var h=heightTiles*TILE,w=cw*h/ch;
  ctx.save();
  if(alpha!=null)ctx.globalAlpha=alpha;
  ctx.translate(x,feetY);
  if(flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(im,col*cw,row*ch,cw,ch,-w/2,-h,w,h);
  ctx.restore();
}
function crewSprite(kind,x,y,dir,walkPh,moving,opts){
  var im=kind==="captain"?imgs.captain:imgs.wren;
  if(!ready(im))return false;
  var cx=x*TILE,feet=y*TILE+5;
  shadow(x,y+.12,kind==="captain"?.46:.4);
  var row=dir==="down"?1:dir==="up"?2:0;
  var col=moving?Math.floor(walkPh*1.45)%4:1;
  var flip=dir==="left";
  var bob=moving?Math.abs(Math.sin(walkPh*2.9))*.07:Math.sin(walkPh*.6+x)*.02;
  if(kind==="captain"&&opts.swing){
    row=3;col=clamp(Math.floor((1-(P.swingT||0)/.3)*3.4),0,3);
    if(dir==="left")flip=true;else if(dir==="right")flip=false;
    else flip=crewSprite.lastFlip||false;
    bob=0;
  }else if(kind==="captain"&&opts.castArm){
    row=3;col=1;bob=0;
    var gg=ctx.createRadialGradient(cx,feet-58,2,cx,feet-58,34);
    gg.addColorStop(0,"rgba(160,230,255,.8)");gg.addColorStop(1,"rgba(160,230,255,0)");
    ctx.fillStyle=gg;ctx.beginPath();ctx.arc(cx,feet-58,34,0,6.283);ctx.fill();
  }else if(kind==="wren"&&typeof wrenSlingCd!=="undefined"&&wrenSlingCd>2.15&&P.mode==="foot"){
    row=3;col=clamp(Math.floor((2.7-wrenSlingCd)/.55*3.4),0,3);bob=0;
  }
  if(dir==="left")crewSprite.lastFlip=true;
  if(dir==="right")crewSprite.lastFlip=false;
  drawSheetSprite(im,row,col,cx,feet-bob*TILE,kind==="captain"?2.42:2.26,flip);
  if(opts.flash){
    ctx.fillStyle="rgba(255,90,70,.4)";
    ctx.beginPath();ctx.ellipse(cx,feet-38,26,40,0,0,6.283);ctx.fill();
  }
  return true;
}
var _drawPersonHD=drawPerson;
drawPerson=function(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  if(look===PLAYER_LOOK&&crewSprite("captain",x,y,dir,walkPh,moving,opts))return;
  if(typeof wrenNPC!=="undefined"&&wrenNPC&&look===wrenNPC.look&&
     crewSprite("wren",x,y,dir,walkPh,moving,opts))return;
  /* townsfolk & other crew: larger, shaded, real stepping legs */
  var cx=x*TILE,feet=y*TILE+4,u=2.4;
  var bob=moving?Math.abs(Math.sin(walkPh*2.3))*2.2:Math.sin(walkPh*.5+x*2)*.7;
  var top=feet-24.5*u-bob;
  function px(gx,gy,w,h,c){R(cx+gx*u,top+gy*u,w*u,h*u,c)}
  function shade(c,amt){ /* darken a hex colour */
    var n=parseInt(c.slice(1),16);
    var r2=clamp((n>>16)+amt,0,255),g2=clamp(((n>>8)&255)+amt,0,255),b2=clamp((n&255)+amt,0,255);
    return "rgb("+r2+","+g2+","+b2+")";
  }
  shadow(x,y+.1,.44);
  var stride=moving?Math.sin(walkPh*2.3):0;
  var liftL=moving?Math.max(0,Math.sin(walkPh*2.3+1.2))*2.6:0;
  var liftR=moving?Math.max(0,Math.sin(walkPh*2.3+1.2+Math.PI))*2.6:0;
  var armSwing=moving?Math.sin(walkPh*2.3)*2.1:0;
  var skin=look.skin,hair=look.hair,tunic=look.tunic,pants=look.pants||"#5e4a34";
  var tunicD=shade(tunic,-34),tunicL=shade(tunic,26);
  if(dir==="left"||dir==="right"){
    var f=dir==="right"?1:-1;
    if(look.cloak){px(-f*7.4,7.6,5.6,14.6,shade(look.cloak,-18));
      px(-f*7.4,7.6,2.2,14.6,look.cloak)}
    /* stepping legs: swing + lift, boots plant heel-first */
    px(-3+stride*2.6,16.8-liftL*.5,3.1,5.8,pants);
    px(1-stride*2.6,16.8-liftR*.5,3.1,5.8,shade(pants,-22));
    px(-3.6+stride*2.6,22.2-liftL*.5,4.4,1.9,"#4a3423");
    px(.4-stride*2.6,22.2-liftR*.5,4.4,1.9,"#3e2c1e");
    if(look.skirt){var sway=moving?Math.sin(walkPh*2.3)*.9:0;
      px(-5,12.8,10,4.2,look.skirt);
      px(-6+sway*.4,16.2,12,2.8,shade(look.skirt,-16));
      px(-6+sway*.4,18.4,12,.9,"#fff2d8")}
    px(-4.3,8.8,8.6,8.2,tunic);px(-4.3,8.8,3,8.2,tunicL);
    px(-4.3,15,8.6,2,"#6e4a2c");px(-.9,15.2,1.9,1.6,"#f2cd72");
    if(look.apron)px(f>0?.6:-4.1,9.8,3.6,7.2,look.apron);
    if(look.satchel)px(-f*7,12.8,3.6,4.4,"#a8845e");
    var ay=9.8-armSwing*.62;
    px(f*3.2,ay,2.8,5.6,tunicD);px(f*3.2,ay+5.6,2.8,2.3,skin);
    if(opts.sword&&!opts.swing){
      ctx.save();ctx.translate(cx+f*5.2*u,top+15*u);ctx.rotate(f*.7);
      R(-1.5,0,3,14,"#d8e4ea");R(-3.6,-2.6,7.2,2.6,"#c8983a");ctx.restore();
    }
    ell(cx+f*.9*u,top+5*u,4.3*u,4.5*u,skin);
    ell(cx+(f*.9-1.6)*u,top+4.6*u,2.2*u,3.6*u,shade(skin,14));
    if(look.hood){px(-5+f*.4,-.9,10,4.4,look.hood);px(-f*5.8,1.8,3.6,8.6,look.hood)}
    else if(look.hat){px(-6.6,1.2,13.2,2,look.hat);px(-3.8,-2.2,7.6,3.8,look.hat);
      px(-3.8,.6,7.6,1.2,shade(look.hat,-36))}
    else{ell(cx+f*.4*u,top+1.6*u,4.8*u,3.4*u,hair);
      px(-f*5,2.2,3.2,6.2,hair);
      ell(cx+f*.2*u,top+.6*u,4*u,2*u,shade(hair,30));
      if(look.bun)px(-f*6.2,-2,4,3.8,hair);}
    if(look.headband)px(-4.2+f*.6,1.8,8.6,2.2,look.headband);
    if(!look.hood){px(f*2.7,4.5,1.4,2.2,"#2a2118");
      px(f*3.4,6.6,1.8,1.1,"rgba(240,140,120,.7)")}
    if(look.beard)px(f>0?1.2:-4.8,6.3,3.8,4.8,hair);
    if(opts.staff){R(cx+f*7.8*u,top-2.4*u,2.8,28*u,"#6e4a2c");
      circ(cx+f*7.8*u+1.4,top-3.8*u,5,"#b8a8f2");circ(cx+f*7.8*u,top-5*u,1.9,"#ffffff")}
    if(opts.lantern){var lx2=cx+f*6.4*u;
      var lg2=ctx.createRadialGradient(lx2+4,top+16*u,1,lx2+4,top+16*u,26);
      lg2.addColorStop(0,"rgba(255,220,150,.7)");lg2.addColorStop(1,"rgba(255,220,150,0)");
      ctx.fillStyle=lg2;ctx.beginPath();ctx.arc(lx2+4,top+16*u,26,0,6.283);ctx.fill();
      R(lx2,top+13*u,8,10,"#8a6a3a");R(lx2+1.8,top+14.8*u,4.4,6.4,"#ffe9a8")}
    if(opts.carry){R(cx-7.4*u,top+7.6*u,14.8*u,9.6*u,"#c89864");
      ctx.strokeStyle="#8a5f3a";ctx.lineWidth=2.2;
      ctx.strokeRect(cx-7.4*u,top+7.6*u,14.8*u,9.6*u);
      ctx.beginPath();ctx.moveTo(cx-7.4*u,top+12.4*u);ctx.lineTo(cx+7.4*u,top+12.4*u);ctx.stroke()}
  }else{
    var back=dir==="up";
    if(look.cloak){px(-7,7.6,14,14.8,look.cloak);px(-7,7.6,4.4,14.8,shade(look.cloak,20))}
    px(-4.4,16.8-liftL*.55,3.4,6,pants);
    px(1,16.8-liftR*.55,3.4,6,shade(pants,-22));
    px(-4.9,22.3-liftL*.55,4.3,1.9,"#4a3423");
    px(.5,22.3-liftR*.55,4.3,1.9,"#3e2c1e");
    if(look.skirt){px(-5.8,12.8,11.6,4.2,look.skirt);
      px(-6.9,16.2,13.8,2.9,shade(look.skirt,-16));
      px(-6.9,18.5,13.8,.9,"#fff2d8")}
    var aL=opts.carry||opts.rod?-1.5:armSwing*.55,aR=opts.carry?1.5:-armSwing*.55;
    if(opts.castArm)aR=-6.4;
    px(-8,9.4+aL,3,6.2,tunicD);px(-8,15.4+aL,3,2.5,skin);
    px(5,9.4+aR,3,6.2,tunicD);px(5,15.4+aR,3,2.5,skin);
    px(-5.4,8.8,10.8,8.2,tunic);px(-5.4,8.8,3.4,8.2,tunicL);
    px(-5.4,15,10.8,2,"#6e4a2c");px(-1,15.2,2.1,1.6,"#f2cd72");
    if(look.apron&&!back)px(-3.5,9.8,7,7.6,look.apron);
    if(look.satchel)px(back?3.6:-7.2,12.8,3.6,4.4,"#a8845e");
    if(opts.sword&&back){
      ctx.save();ctx.translate(cx,top+11*u);ctx.rotate(.72);
      R(-1.6,-16,3.2,20,"#d8e4ea");R(-3.8,3.2,7.6,2.8,"#c8983a");
      R(-1.4,6,2.8,4.6,"#6e4a2c");ctx.restore();
    }
    ell(cx,top+5*u,4.7*u,4.6*u,skin);
    ell(cx-1.8*u,top+4.6*u,2.4*u,3.8*u,shade(skin,14));
    if(look.hood){
      px(-5.8,-1,11.6,4.6,look.hood);px(-5.8,1.8,2.8,8.6,look.hood);px(3,1.8,2.8,8.6,look.hood);
      if(back)px(-5.8,.8,11.6,9.6,look.hood);
    }else if(look.hat){
      px(-7,1.4,14,2.1,look.hat);px(-4,-2.3,8,4,look.hat);
      px(-4,.7,8,1.3,shade(look.hat,-36));
      if(back)px(-4.5,3.4,9,5.8,hair);
    }else if(look.bald){
      px(-4.5,3.4,2.2,5.2,hair);px(2.3,3.4,2.2,5.2,hair);
      if(back)px(-4.5,.8,9,8.4,hair);
    }else{
      ell(cx,top+1.5*u,5.2*u,3.6*u,hair);
      px(-5,2.4,2.4,5.8,hair);px(2.6,2.4,2.4,5.8,hair);
      ell(cx-1*u,top+.4*u,3.8*u,2*u,shade(hair,30));
      if(look.bun)px(-2.2,-2.8,4.4,3.4,hair);
      if(back)px(-5,.8,10,9.8,hair);
    }
    if(look.headband)px(-4.7,2,9.4,2.2,look.headband);
    if(!back){
      px(-2.9,4.7,1.4,2.3,"#2a2118");px(1.5,4.7,1.4,2.3,"#2a2118");
      px(-4.2,6.6,1.9,1.2,"rgba(240,140,120,.75)");px(2.3,6.6,1.9,1.2,"rgba(240,140,120,.75)");
      if(look.beard){px(-3.7,6.5,7.4,5,hair);px(-1.1,7.1,2.2,1.3,skin)}
      else px(-.9,7.5,1.9,1,"#a85a4a");
    }
    if(opts.staff){R(cx+8.2*u,top-2.4*u,2.8,28*u,"#6e4a2c");
      circ(cx+8.2*u+1.4,top-3.8*u,5,"#b8a8f2");circ(cx+8.2*u,top-5*u,1.9,"#ffffff")}
    if(opts.lantern){var lx3=cx+7*u;
      var lg3=ctx.createRadialGradient(lx3+4,top+16*u,1,lx3+4,top+16*u,26);
      lg3.addColorStop(0,"rgba(255,220,150,.7)");lg3.addColorStop(1,"rgba(255,220,150,0)");
      ctx.fillStyle=lg3;ctx.beginPath();ctx.arc(lx3+4,top+16*u,26,0,6.283);ctx.fill();
      R(lx3,top+13*u,8,10,"#8a6a3a");R(lx3+1.8,top+14.8*u,4.4,6.4,"#ffe9a8")}
    if(opts.carry){R(cx-7.4*u,top+7.6*u,14.8*u,9.6*u,"#c89864");
      ctx.strokeStyle="#8a5f3a";ctx.lineWidth=2.2;
      ctx.strokeRect(cx-7.4*u,top+7.6*u,14.8*u,9.6*u)}
    if(opts.rod){ctx.strokeStyle="#6e4a2c";ctx.lineWidth=2.6;ctx.beginPath();
      ctx.moveTo(cx+5.4*u,top+13*u);ctx.lineTo(cx+16*u,top+.6*u);ctx.stroke();
      ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=1.1;ctx.beginPath();
      ctx.moveTo(cx+16*u,top+.6*u);ctx.lineTo(cx+16*u,top+13.4*u);ctx.stroke();
      circ(cx+16*u,top+13.4*u,2.2,"#e0452f")}
  }
  if(opts.flash){ctx.fillStyle="rgba(255,90,70,.42)";
    ctx.beginPath();ctx.ellipse(cx,top+12.4*u,9.6*u,13.4*u,0,0,6.283);ctx.fill()}
};

/* ---------- Tideclamp HD sprite on the home beaches ---------- */
var _drawTideclampHD=drawTideclamp;
drawTideclamp=function(e,t){
  var im=imgs.crab;
  if(!ready(im)||e.map!=="world"||e.scale>1.32){_drawTideclampHD(e,t);return}
  var cx=e.x*TILE,feet=e.y*TILE+6;
  shadow(e.x,e.y+.14,.62*e.scale);
  var snapping=e.telegraph>0||e.lunge>0||e.clampCd>1.1;
  var row=snapping?1:0;
  var col=snapping?Math.floor(t*7)%3:Math.floor(e.walkPh*1.7+t*2)%4;
  var hop=e.lunge>0?Math.sin(clamp(e.lunge,0,1)*Math.PI)*10:0;
  var cw=im.naturalWidth/4,ch=im.naturalHeight/2;
  var h=1.62*e.scale*TILE,w=cw*h/ch;
  ctx.save();ctx.translate(cx,feet-hop);
  if(e.dir==="left")ctx.scale(-1,1);
  if(e.flash>0)ctx.globalAlpha=.75;
  ctx.drawImage(im,col*cw,row*ch,cw,ch,-w/2,-h,w,h);
  ctx.restore();
  if(e.flash>0){ctx.fillStyle="rgba(255,90,70,.35)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.45,w*.42,h*.42,0,0,6.283);ctx.fill()}
  if(e.telegraph>0){ /* spray telegraph, readable */
    ctx.strokeStyle="rgba(140,230,255,.85)";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(cx,feet-h*.55,20+Math.sin(t*16)*4,0,6.283);ctx.stroke();
  }
};

/* ---------- 5. PROPS: fountain, stalls, trees, lamps, signs ---------- */
drawFountain=function(t){
  var x=45.5*TILE,y=25.5*TILE;
  ell(x,y+40,72,18,"rgba(24,58,44,.30)");
  ell(x,y+24,70,29,"#7d8f9c");ell(x,y+18,70,29,"#aebcc4");
  ell(x,y+18,70,29,"rgba(255,255,255,.14)");
  ell(x,y+16,59,23,"#2787b4");ell(x,y+14,55,21,"#379ec6");
  ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=2.2;
  for(var i=0;i<3;i++){ctx.beginPath();
    ctx.ellipse(x,y+15,16+i*15+Math.sin(t*2.6+i*1.4)*3,7+i*5.6,0,0,6.283);ctx.stroke()}
  /* stone segments */
  ctx.strokeStyle="rgba(70,88,100,.55)";ctx.lineWidth=2.2;
  for(i=0;i<10;i++){var a=i/10*Math.PI;
    ctx.beginPath();ctx.moveTo(x+Math.cos(a)*59,y+16+Math.sin(a)*23);
    ctx.lineTo(x+Math.cos(a)*70,y+18+Math.sin(a)*29);ctx.stroke()}
  R(x-8,y-20,16,38,"#93a6b2");R(x-8,y-20,6,38,"#b6c4cc");
  ell(x,y-22,31,11,"#aebcc4");ell(x,y-25,26,9,"#57c6e8");
  /* verdigris serpent, coiled and listening */
  ctx.strokeStyle="#2e8a7a";ctx.lineWidth=11;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(x,y-24);
  ctx.quadraticCurveTo(x+20,y-46,x+3,y-64);
  ctx.quadraticCurveTo(x-11,y-78,x+8,y-87);ctx.stroke();
  ctx.strokeStyle="#43b39c";ctx.lineWidth=5;
  ctx.beginPath();ctx.moveTo(x-2,y-26);
  ctx.quadraticCurveTo(x+16,y-46,x+1,y-62);ctx.stroke();
  ell(x+13,y-90,14,9,"#35967f");
  circ(x+17,y-94,2.8,"#ffe9a8");circ(x+17.8,y-94.8,1.2,"#2a2118");
  ctx.fillStyle="#2e7a6a";
  ctx.beginPath();ctx.moveTo(x-3,y-76);ctx.lineTo(x-21,y-87);ctx.lineTo(x-5,y-60);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(x+4,y-96);ctx.lineTo(x-6,y-108);ctx.lineTo(x+12,y-102);ctx.closePath();ctx.fill();
  /* falling water: jets from the serpent's mouth + tier spill */
  ctx.strokeStyle="rgba(215,248,255,.9)";ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(x+24,y-86);
  ctx.quadraticCurveTo(x+44,y-70,x+46,y-38);ctx.stroke();
  ctx.fillStyle="rgba(220,250,255,.95)";
  for(var j=0;j<26;j++){
    var ph=(t*.8+hash2(j,3))%1,ang=hash2(3,j)*6.283;
    ctx.fillRect(x+Math.cos(ang)*(8+ph*44),y-24+ph*36,2.8,5);
  }
  for(j=0;j<10;j++){ /* sparkle on the basin */
    var tw=Math.sin(t*3.4+j*2.1);
    if(tw>.4)circ(x-44+hash2(j,8)*88,y+4+hash2(8,j)*22,1.9,"rgba(255,255,255,.95)");
  }
  /* coins glinting under the water */
  for(j=0;j<7;j++)circ(x-36+hash2(j,21)*72,y+8+hash2(21,j)*16,2.3,"rgba(242,205,114,.85)");
};
drawStall=function(s){
  var x=s.x*TILE,y=s.y*TILE,w=3*TILE;
  ell(x+w/2,y+72,w*.58,13,"rgba(24,58,44,.28)");
  R(x+4,y+38,w-8,32,"#9a6c44");
  for(var i=0;i<4;i++)R(x+8+i*22,y+42,3,26,"rgba(110,74,44,.7)");
  R(x-3,y+30,w+6,12,"#c89864");R(x-3,y+30,w+6,4,"#e0b47e");
  /* goods: heaped, glossy, sorted by colour */
  s.goods.forEach(function(c,gi){
    var gx=x+20+gi*30;
    R(gx-14,y+24,28,10,"#a8784e");
    for(var j=0;j<6;j++)
      circ(gx-9+(j%3)*9,y+22-Math.floor(j/3)*7,6.6,c);
    circ(gx-4,y+13,2.4,"rgba(255,255,255,.75)");
  });
  R(x+6,y-2,6,40,"#7a5234");R(x+w-12,y-2,6,40,"#7a5234");
  /* striped canopy with scalloped valance */
  for(i=0;i<8;i++){
    ctx.fillStyle=i%2?s.canopy:"#fff6e0";
    var ax=x-10+i*((w+20)/8);
    ctx.beginPath();
    ctx.moveTo(ax,y+6);ctx.lineTo(ax+(w+20)/8,y+6);
    ctx.lineTo(ax+(w+20)/8+7,y-24);ctx.lineTo(ax+7,y-24);
    ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.arc(ax+(w+20)/16,y+6,(w+20)/16,0,Math.PI);ctx.fill();
  }
  ctx.fillStyle="rgba(120,60,30,.25)";
  ctx.beginPath();ctx.moveTo(x-10,y+6);ctx.lineTo(x+w+10,y+6);
  ctx.lineTo(x+w+17,y-24);ctx.lineTo(x-3,y-24);ctx.closePath();
  ctx.globalAlpha=.35;ctx.fill();ctx.globalAlpha=1;
  /* hanging lantern + crates */
  var lx=x+w-16,ly=y+18+Math.sin(performance.now()/700+x)*1.4;
  R(lx-4,ly-6,8,11,"#6e4a2c");R(lx-2.4,ly-4,4.8,7,"#ffe9a8");
  R(x+2,y+68,28,28,"#c89864");
  ctx.strokeStyle="#8a5f3a";ctx.lineWidth=2.4;ctx.strokeRect(x+2,y+68,28,28);
  ctx.beginPath();ctx.moveTo(x+2,y+68);ctx.lineTo(x+30,y+96);
  ctx.moveTo(x+30,y+68);ctx.lineTo(x+2,y+96);ctx.stroke();
  ell(x+w-16,y+84,13,15,"#bc8a5c");ell(x+w-16,y+70,13,5,"#a8784e");
};
drawTree=function(tr,t){
  var x=(tr.x+.5)*TILE,y=(tr.y+1)*TILE,s=tr.s;
  shadow(tr.x+.5,tr.y+1,.72*s);
  /* trunk with roots and bark */
  ctx.fillStyle="#7a5234";
  ctx.beginPath();
  ctx.moveTo(x-9*s,y);ctx.quadraticCurveTo(x-5*s,y-30*s,x-4*s,y-44*s);
  ctx.lineTo(x+4*s,y-44*s);ctx.quadraticCurveTo(x+5*s,y-30*s,x+10*s,y);
  ctx.closePath();ctx.fill();
  ctx.strokeStyle="rgba(90,58,34,.8)";ctx.lineWidth=2.2;
  ctx.beginPath();ctx.moveTo(x-2*s,y-6*s);ctx.quadraticCurveTo(x,y-24*s,x-1*s,y-40*s);ctx.stroke();
  ell(x-11*s,y-1,9*s,3.6*s,"#6e4a2c");ell(x+12*s,y-1,9*s,3.6*s,"#6e4a2c");
  var sway=Math.sin(t*1.25+tr.x*1.7)*2;
  if(tr.pine){
    [[40,52,"#2c7a48"],[32,76,"#339154"],[23,100,"#3aa55e"],[14,120,"#43b56a"]].forEach(function(lv){
      ctx.fillStyle=lv[2];
      ctx.beginPath();
      ctx.moveTo(x-lv[0]*s+sway*.4,y-16*s);
      ctx.quadraticCurveTo(x-lv[0]*.4*s,y-lv[1]*.62*s,x+sway,y-lv[1]*s);
      ctx.quadraticCurveTo(x+lv[0]*.4*s,y-lv[1]*.62*s,x+lv[0]*s+sway*.4,y-16*s);
      ctx.closePath();ctx.fill();
    });
    for(var i=0;i<8;i++)circ(x+(hash2(tr.x,i)-.5)*52*s,y-(34+hash2(i,tr.y)*70)*s,2.6,"#8ad86a");
  }else{
    var blobs=[[-24,-52,25,"#3e9a52"],[24,-52,25,"#46aa5c"],[0,-76,31,"#52ba68"],
               [-13,-88,19,"#63c977"],[15,-84,17,"#5cc270"],[0,-58,24,"#49b25e"]];
    blobs.forEach(function(b){
      circ(x+b[0]*s+sway,y+b[1]*s,b[2]*s,b[3]);
    });
    /* dappled light + fruit */
    for(i=0;i<16;i++){
      var a2=hash2(tr.x*3,i)*6.283,rr=hash2(i,tr.y*3)*34*s;
      circ(x+Math.cos(a2)*rr+sway,y-66*s+Math.sin(a2)*rr*.72,3.2*s,
        i%4?"rgba(190,245,170,.55)":"rgba(24,100,44,.4)");
    }
    for(i=0;i<5;i++)
      circ(x+(hash2(i*7,tr.x)-.5)*56*s+sway,y-(48+hash2(tr.y,i*7)*44)*s,3.8,"#e0654f");
    /* blossom drift for a few town trees */
    if(hash2(tr.x,tr.y)>.72)for(i=0;i<6;i++)
      circ(x+(hash2(i,tr.x)-.5)*60*s+sway,y-(60+hash2(tr.y,i)*40)*s,3,"#ffb8cc");
  }
};
drawPalm=function(p,t){
  var x=(p.x+.5)*TILE,y=(p.y+1)*TILE;
  shadow(p.x+.5,p.y+1,.62);
  ctx.strokeStyle="#a8845e";ctx.lineWidth=8.5;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(x,y);
  ctx.quadraticCurveTo(x+p.lean*50,y-48,x+p.lean*92,y-84);ctx.stroke();
  ctx.strokeStyle="rgba(130,96,60,.8)";ctx.lineWidth=2.4;
  for(var i=0;i<5;i++){var u2=i/5;
    var px2=x+p.lean*92*u2*u2+ (1-u2)*0,py2=y-84*u2;
    ctx.beginPath();ctx.moveTo(px2-5,py2);ctx.lineTo(px2+5,py2-3);ctx.stroke()}
  var tx2=x+p.lean*92,ty2=y-84;
  for(i=0;i<8;i++){
    var a=-.15-i*.4+Math.sin(t*1.5+p.x+i)*.05;
    ctx.strokeStyle=i%2?"#3e9a52":"#46b25e";ctx.lineWidth=5.4;
    ctx.beginPath();ctx.moveTo(tx2,ty2);
    ctx.quadraticCurveTo(tx2+Math.cos(a)*34,ty2+Math.sin(a)*26-15,
                         tx2+Math.cos(a)*54,ty2+Math.sin(a)*38+12);
    ctx.stroke();
    ctx.strokeStyle="rgba(150,235,150,.65)";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(tx2,ty2-2);
    ctx.quadraticCurveTo(tx2+Math.cos(a)*30,ty2+Math.sin(a)*24-16,
                         tx2+Math.cos(a)*48,ty2+Math.sin(a)*34+8);
    ctx.stroke();
  }
  circ(tx2-7,ty2+7,5.6,"#8a6a44");circ(tx2+7,ty2+8,5.6,"#7a5c3a");
  circ(tx2,ty2+11,5,"#96754c");
};
drawLamp=function(l,t){
  var x=(l.x+.5)*TILE,y=(l.y+1)*TILE;
  var flick=.9+Math.sin(t*7+l.x*3+l.y)*.1;
  var glow=ctx.createRadialGradient(x,y-58,2,x,y-58,54*flick);
  glow.addColorStop(0,"rgba(255,222,150,.55)");glow.addColorStop(1,"rgba(255,222,150,0)");
  ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y-58,54*flick,0,6.283);ctx.fill();
  ell(x,y+1,12,4.6,"#7d8f9c");
  R(x-2.8,y-54,5.6,54,"#33424f");R(x-2.8,y-54,2,54,"#4a5c6c");
  R(x-7,y-30,14,4,"#33424f");
  /* lantern cage */
  R(x-9.5,y-74,19,21,"#2e3c4c");
  R(x-6.4,y-71,12.8,15,"#ffe9a8");
  circ(x,y-63.5,4.4*flick,"#fff6d8");
  ctx.strokeStyle="#2e3c4c";ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(x,y-71);ctx.lineTo(x,y-56);ctx.stroke();
  ctx.fillStyle="#26333f";ctx.beginPath();
  ctx.moveTo(x-13,y-74);ctx.lineTo(x,y-86);ctx.lineTo(x+13,y-74);ctx.closePath();ctx.fill();
  circ(x,y-88,2.8,"#c8983a");
  /* flower basket */
  R(x-11,y-46,22,7,"#a86a48");
  for(var i=0;i<5;i++)circ(x-8+i*4,y-48-hash2(l.x,i)*3,3,
    ["#e0657a","#ff9ec0","#f2a13a","#ffffff","#e0657a"][i]);
};
drawSign=function(s){
  var x=(s.x+.5)*TILE,y=(s.y+1)*TILE;
  shadow(s.x+.5,s.y+1,.4);
  R(x-3,y-46,6,46,"#7a5234");R(x-3,y-46,2.2,46,"#96754c");
  /* two weathered direction boards */
  [[-30,-66,60,23,"← →"],[-24,-40,48,18,"✦"]].forEach(function(bd,bi){
    ctx.save();ctx.translate(x,y);ctx.rotate(bi?-.03:.025);
    R(bd[0],bd[1],bd[2],bd[3],bi?"#bc8a5c":"#a8784e");
    ctx.strokeStyle="#6e4a2c";ctx.lineWidth=2.4;ctx.strokeRect(bd[0],bd[1],bd[2],bd[3]);
    ctx.strokeStyle="rgba(110,74,44,.6)";ctx.lineWidth=1.6;
    ctx.beginPath();ctx.moveTo(bd[0]+3,bd[1]+bd[3]/2);ctx.lineTo(bd[0]+bd[2]-3,bd[1]+bd[3]/2);ctx.stroke();
    ctx.fillStyle="#fff3d0";ctx.font="800 15px 'Alegreya Sans',sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(bd[4],0,bd[1]+bd[3]/2+1);
    ctx.restore();
  });
  circ(x,y-70,3,"#c8983a");
};

/* ---------- 6. HARBOR LIFE: boats, bunting, beach, wake ---------- */
var _drawShipHD=drawShip;
drawShip=function(t){
  var x=ship.x*TILE,y=ship.y*TILE;
  if(P.mode==="sail"&&Math.abs(ship.speed)>.4){
    /* wake: churned foam V astern */
    var back=ship.heading+Math.PI;
    for(var i=0;i<16;i++){
      var d=26+i*13,spread=6+i*3.4;
      var wx=x+Math.cos(back)*d,wy=y+Math.sin(back)*d+8;
      var a=.5*(1-i/16)*clamp(Math.abs(ship.speed)/3,0,1);
      ell(wx+Math.cos(back+1.57)*spread*.6,wy+Math.sin(back+1.57)*spread*.6,
        9+i*1.6,4.4+i*.7,"rgba(255,255,255,"+a+")");
      ell(wx-Math.cos(back+1.57)*spread*.6,wy-Math.sin(back+1.57)*spread*.6,
        9+i*1.6,4.4+i*.7,"rgba(255,255,255,"+a+")");
      if(i<5)ell(wx,wy,13-i*1.6,6-i*.7,"rgba(240,252,255,"+(a+.18)+")");
    }
    /* bow foam */
    var bx=x+Math.cos(ship.heading)*52,by=y+Math.sin(ship.heading)*52+8;
    ell(bx,by,17,7,"rgba(255,255,255,.75)");
    ell(bx+Math.cos(ship.heading+1.57)*14,by+Math.sin(ship.heading+1.57)*14,11,5,"rgba(255,255,255,.55)");
    ell(bx-Math.cos(ship.heading+1.57)*14,by-Math.sin(ship.heading+1.57)*14,11,5,"rgba(255,255,255,.55)");
  }else if(P.map==="world"){
    /* moored ripple rings */
    ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=2.2;
    for(var r2=0;r2<2;r2++){
      var ph=((t*.24+r2*.5)%1);
      ctx.globalAlpha=.55*(1-ph);
      ctx.beginPath();ctx.ellipse(x,y+18,52+ph*36,17+ph*11,0,0,6.283);ctx.stroke();
      ctx.globalAlpha=1;
    }
  }
  _drawShipHD(t);
};
function drawRowboat(x,y,t,flip,hull){
  var bobY=Math.sin(t*1.7+x)*2.4,tilt=Math.sin(t*1.3+x*2)*.045;
  ell(x*TILE,y*TILE+12,44,12,"rgba(16,70,100,.32)");
  ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(x*TILE,y*TILE+13,46+Math.sin(t*2+x)*4,13,0,0,6.283);ctx.stroke();
  ctx.save();ctx.translate(x*TILE,y*TILE+bobY);ctx.rotate(tilt);
  if(flip)ctx.scale(-1,1);
  ctx.fillStyle=hull;
  ctx.beginPath();
  ctx.moveTo(-42,-6);ctx.quadraticCurveTo(-30,12,0,14);
  ctx.quadraticCurveTo(32,12,44,-8);ctx.lineTo(36,-13);
  ctx.quadraticCurveTo(0,-4,-34,-12);ctx.closePath();ctx.fill();
  ctx.fillStyle="#c89864";
  ctx.beginPath();
  ctx.moveTo(-34,-9);ctx.quadraticCurveTo(0,-1,36,-10);
  ctx.quadraticCurveTo(28,6,0,8);ctx.quadraticCurveTo(-26,6,-34,-9);
  ctx.closePath();ctx.fill();
  R(-22,-8,7,13,"#a8784e");R(8,-8,7,13,"#a8784e");
  ctx.strokeStyle="#8a5f3a";ctx.lineWidth=3.4;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(-6,-4);ctx.lineTo(26,-26);ctx.stroke();
  ell(29,-28,8,4,"#a8784e");
  /* coiled rope + lantern */
  ctx.strokeStyle="#d8bc8c";ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(-26,-6,8,4.4,0,0,6.283);ctx.stroke();
  circ(38,-16,4.6,"#ffe9a8");
  ctx.restore();
}
function drawBunting(x1,y1,x2,y2,t){
  var ax=x1*TILE,ay=y1*TILE-58,bx=x2*TILE,by=y2*TILE-58;
  var sag=34+Math.sin(t*1.1+x1)*3;
  ctx.strokeStyle="rgba(90,70,50,.85)";ctx.lineWidth=2.2;
  ctx.beginPath();ctx.moveTo(ax,ay);
  ctx.quadraticCurveTo((ax+bx)/2,(ay+by)/2+sag*2,bx,by);ctx.stroke();
  var cols=["#e0654f","#f2cd72","#2a9d8f","#4a7ab8","#ff9ec0","#7a5ac8"];
  for(var i=1;i<14;i++){
    var u2=i/14;
    var px2=lerp(ax,bx,u2),py2=lerp(ay,by,u2)+Math.sin(u2*Math.PI)*sag;
    var flap=Math.sin(t*3+i*1.7)*3;
    ctx.fillStyle=cols[i%cols.length];
    ctx.beginPath();
    ctx.moveTo(px2-8,py2);ctx.lineTo(px2+8,py2);
    ctx.lineTo(px2+flap,py2+17);ctx.closePath();ctx.fill();
  }
}
function harborExtras(t){
  if(P.map!=="world")return;
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var near=function(x,y){return dist(P.x,P.y,x,y)<42||dist(ship.x,ship.y,x,y)<42};
  /* festival bunting over the plaza */
  if(near(45,25)){
    drawBunting(38.5,19.6,52.5,19.6,t);
    drawBunting(38.5,31.6,52.5,31.6,t+2);
    drawBunting(41.5,38.6,49.5,38.6,t+4);
    /* drifting petals */
    ctx.fillStyle="rgba(255,200,220,.85)";
    for(var i=0;i<16;i++){
      var px2=((i*173+t*(13+(i%4)*4))%560)+28*TILE;
      var py2=(16+((i*97)%260)/10)*TILE+Math.sin(t*1.4+i*2.1)*13;
      ctx.save();ctx.translate(px2,py2);ctx.rotate(t+i);
      ctx.globalAlpha=.4+.3*Math.sin(t*2+i);
      ctx.beginPath();ctx.ellipse(0,0,4,2.4,0,0,6.283);ctx.fill();
      ctx.restore();ctx.globalAlpha=1;
    }
  }
  /* moored rowboats by the quay */
  if(near(64,60)){
    drawRowboat(58.6,62.8,t,false,"#8a5a3e");
    drawRowboat(71.8,63.6,t+2,true,"#7a4a3a");
    drawRowboat(64.5,66.8,t+4,false,"#96684a");
    /* quay posts + rope along the pier */
    ctx.strokeStyle="rgba(216,188,140,.9)";ctx.lineWidth=3;ctx.lineCap="round";
    [61.7,66.3].forEach(function(px3){
      for(var py3=51;py3<62;py3+=2.4){
        var X=px3*TILE,Y=py3*TILE;
        ell(X,Y+4,8,3.4,"rgba(16,70,100,.4)");
        R(X-4.4,Y-17,8.8,21,"#7a5234");R(X-5.4,Y-20,10.8,5,"#96754c");
        if(py3<59.6){
          ctx.beginPath();ctx.moveTo(X,Y-15);
          ctx.quadraticCurveTo(X,Y+16,X,(py3+2.4)*TILE-15);ctx.stroke();
        }
      }
    });
    /* crates, barrels, nets on the platform */
    [[60.8,58.6],[67.4,58.4],[61.2,61.8]].forEach(function(c3,ci){
      var X2=c3[0]*TILE,Y2=c3[1]*TILE;
      ell(X2,Y2+12,20,6,"rgba(24,58,44,.3)");
      if(ci===1){ell(X2,Y2-16,15,7,"#a8784e");R(X2-15,Y2-16,30,26,"#bc8a5c");
        ctx.strokeStyle="#6e6a72";ctx.lineWidth=3.4;
        ctx.beginPath();ctx.moveTo(X2-15,Y2-6);ctx.lineTo(X2+15,Y2-6);ctx.stroke();
        ctx.beginPath();ctx.moveTo(X2-15,Y2+4);ctx.lineTo(X2+15,Y2+4);ctx.stroke();}
      else{R(X2-16,Y2-18,32,30,"#c89864");
        ctx.strokeStyle="#8a5f3a";ctx.lineWidth=2.6;ctx.strokeRect(X2-16,Y2-18,32,30);
        ctx.beginPath();ctx.moveTo(X2-16,Y2-18);ctx.lineTo(X2+16,Y2+12);
        ctx.moveTo(X2+16,Y2-18);ctx.lineTo(X2-16,Y2+12);ctx.stroke()}
    });
  }
  /* beach umbrellas + towels */
  if(near(45,52)){
    [[24.5,50.6,"#e0654f"],[70.5,50.9,"#2a9d8f"],[38.5,53.4,"#f2cd72"]].forEach(function(u3,ui){
      var X3=u3[0]*TILE,Y3=u3[1]*TILE;
      ell(X3,Y3+16,34,9,"rgba(160,120,70,.35)");
      R(X3-14,Y3+8,42,17,ui%2?"#7ac8dc":"#ff9ec0");
      R(X3-14,Y3+13,42,4,"#ffffff");
      ctx.strokeStyle="#8a6a44";ctx.lineWidth=3.6;ctx.lineCap="round";
      ctx.beginPath();ctx.moveTo(X3,Y3+14);ctx.lineTo(X3+7,Y3-34);ctx.stroke();
      for(var s3=0;s3<8;s3++){
        ctx.fillStyle=s3%2?u3[2]:"#fff6e0";
        ctx.beginPath();ctx.moveTo(X3+7,Y3-38);
        ctx.arc(X3+7,Y3-30,40,Math.PI+s3*Math.PI/8,Math.PI+(s3+1)*Math.PI/8);
        ctx.closePath();ctx.fill();
      }
      circ(X3+7,Y3-40,3.6,"#c8983a");
    });
  }
  /* warm sunlight wash + gentle vignette over the home coast */
  if(P.x<112&&P.y<72){
    ctx.setTransform(1,0,0,1,0,0);
    if(!HD.vig||HD.vig.width!==cv.width||HD.vig.height!==cv.height){
      HD.vig=document.createElement("canvas");
      HD.vig.width=cv.width;HD.vig.height=cv.height;
      var vctx=HD.vig.getContext("2d");
      var vg=vctx.createRadialGradient(cv.width/2,cv.height*.42,cv.height*.34,
                                      cv.width/2,cv.height*.55,cv.height*.95);
      vg.addColorStop(0,"rgba(255,236,180,.07)");
      vg.addColorStop(.7,"rgba(255,236,180,0)");
      vg.addColorStop(1,"rgba(20,50,90,.16)");
      vctx.fillStyle=vg;vctx.fillRect(0,0,cv.width,cv.height);
    }
    ctx.drawImage(HD.vig,0,0);
  }
}

/* ---------- 7. THE DROWNED BELL INN, ENTERABLE ---------- */
var INN={
  open:false,transitioning:false,
  cap:{x:480,y:606,dir:"up",phase:0,moving:false,swing:0},
  wre:{x:404,y:618,dir:"right",phase:0,moving:false,sling:0},
  trail:[],click:null,cam:{x:0,y:0,zoom:1},
  colliders:[
    [0,0,960,66],[330,105,435,165],[105,235,165,140],[270,190,85,95],
    [695,285,175,125],[795,395,165,120],[110,390,165,120],[815,515,145,115],
    [0,640,390,80],[570,640,390,80],[545,585,180,75],[35,575,180,90],
    [0,0,40,720],[920,0,40,720]
  ],
  occluders:[
    {x:690,y:300,w:180,h:120,base:420},{x:790,y:400,w:170,h:120,base:520},
    {x:105,y:390,w:170,h:120,base:510},{x:810,y:520,w:150,h:110,base:630}
  ]
};
HD.inn=INN;
function innCollide(x,y,r){
  var best=null,bd=0;
  INN.colliders.forEach(function(b){
    var nx=clamp(x,b[0],b[0]+b[2]),ny=clamp(y,b[1],b[1]+b[3]);
    var dx=x-nx,dy=y-ny,d2=dx*dx+dy*dy;
    if(d2>=r*r)return;
    var px,py,depth;
    if(d2>1e-9){var d=Math.sqrt(d2);depth=r-d;px=dx/d*depth;py=dy/d*depth}
    else{
      var l=x-b[0],rt=b[0]+b[2]-x,tp=y-b[1],bt=b[1]+b[3]-y;
      var m=Math.min(l,rt,tp,bt);depth=m+r;
      px=m===l?-depth:m===rt?depth:0;py=m===tp?-depth:m===bt?depth:0;
    }
    if(depth>bd){bd=depth;best={x:px,y:py}}
  });
  return best;
}
function innMove(e,dx,dy,r){
  var steps=clamp(Math.ceil(Math.hypot(dx,dy)/5),1,32);
  e.x=clamp(e.x,34,926);e.y=clamp(e.y,44,704);
  for(var i=0;i<steps;i++){
    e.x+=dx/steps;e.y+=dy/steps;
    for(var j=0;j<4;j++){
      var p=innCollide(e.x,e.y,r);
      if(!p)break;
      e.x+=p.x;e.y+=p.y;
    }
    e.x=clamp(e.x,34,926);e.y=clamp(e.y,44,704);
  }
}
function fadeTo(fn){
  if(INN.transitioning)return;
  INN.transitioning=true;
  var f=$("fade");f.style.opacity="1";
  setTimeout(function(){
    fn();f.style.opacity="0";
    setTimeout(function(){INN.transitioning=false},380);
  },420);
}
function enterInn(){
  loadImg("inn","assets/gulvane-inn-hd.webp");
  fadeTo(function(){
    INN.open=true;HD.innOpen=true;
    INN.cap.x=480;INN.cap.y=606;INN.cap.dir="up";
    INN.wre.x=404;INN.wre.y=618;INN.wre.dir="right";
    INN.trail=[];INN.click=null;clickTarget=null;
    toast("THE DROWNED BELL INN","Beds, broth, and a roof that only leaks where it means to.");
  });
}
function exitInn(){
  fadeTo(function(){
    INN.open=false;HD.innOpen=false;INN.click=null;clickTarget=null;
    placeFollowers();
  });
}
HD.enterInn=enterInn;HD.exitInn=exitInn;
staticInteract.push({map:"world",x:33.5,y:19.7,r:2.3,
  label:"Enter the Drowned Bell Inn",verb:"ENTER",fn:enterInn});
function innInteract(){
  var c=INN.cap;
  var spots=[
    {x:545,y:306,r:104,label:"Talk to Mother Hessa — beds & broth",verb:"TALK",
     fn:function(){var h=npcs.filter(function(n){return n.name==="Mother Hessa"})[0];
       if(h)talkTo(h)}},
    {x:212,y:338,r:92,label:"Warm your hands at the hearth",verb:"REST",
     fn:function(){showDialogue("The Hearth",[
       "The fire pops, the kettle mutters, and for a moment the whole harbor is just a story other people are having.",
       "Wren steals the green chair, as is her ancient right. Somewhere under the floorboards, very faintly, a bell keeps time with the tide. Hessa pretends not to hear it. Mostly."])}},
    {x:480,y:664,r:86,label:"Step back out to the plaza",verb:"LEAVE",fn:exitInn}
  ];
  var best=null,bd=1e9;
  spots.forEach(function(s){
    var d=Math.hypot(c.x-s.x,c.y-s.y);
    if(d<s.r&&d<bd){bd=d;best=s}
  });
  return best;
}
var _currentInteractHD=currentInteract;
currentInteract=function(){
  if(INN.open)return innInteract();
  return _currentInteractHD();
};
function updateInn(dt){
  if(uiOpen)return;
  var iv=inputVector();
  var mx=iv.x,my=iv.y;
  if(iv.mag>.12)INN.click=null;
  else if(INN.click){
    var dx=INN.click.x-INN.cap.x,dy=INN.click.y-INN.cap.y,d=Math.hypot(dx,dy);
    if(d<12)INN.click=null;
    else{mx=dx/d;my=dy/d;iv.mag=1}
  }
  var run=(keys["shift"]||iv.mag>.94)?1.42:1;
  var speed=198*run;
  INN.cap.moving=iv.mag>.12;
  if(INN.cap.moving){
    if(Math.abs(mx)>Math.abs(my))INN.cap.dir=mx>0?"right":"left";
    else INN.cap.dir=my>0?"down":"up";
    innMove(INN.cap,mx*speed*dt,my*speed*dt,17);
    INN.cap.phase+=dt*speed*.052;
    INN.trail.unshift({x:INN.cap.x,y:INN.cap.y});
    if(INN.trail.length>260)INN.trail.pop();
  }
  var target=null,acc=0;
  for(var i=1;i<INN.trail.length;i++){
    acc+=Math.hypot(INN.trail[i].x-INN.trail[i-1].x,INN.trail[i].y-INN.trail[i-1].y);
    if(acc>86){target=INN.trail[i];break}
  }
  INN.wre.moving=false;
  if(target&&P.wrenJoined){
    var wdx=target.x-INN.wre.x,wdy=target.y-INN.wre.y,wd=Math.hypot(wdx,wdy);
    if(wd>7){
      INN.wre.moving=true;
      INN.wre.dir=Math.abs(wdx)>Math.abs(wdy)?(wdx>0?"right":"left"):(wdy>0?"down":"up");
      var wsp=clamp(wd*3.4,150,310);
      innMove(INN.wre,wdx/wd*wsp*dt,wdy/wd*wsp*dt,15);
      INN.wre.phase+=dt*wsp*.052;
    }
  }
  if(INN.cap.swing>0)INN.cap.swing-=dt;
  if(INN.wre.sling>0)INN.wre.sling-=dt;
}
var _updatePlayerHD=updatePlayer;
updatePlayer=function(dt){
  if(INN.open){updateInn(dt);return}
  _updatePlayerHD(dt);
};
["updateNPCs","updateFollower","updateEnemies","updateProjectiles","updatePickups"]
.forEach(function(name){
  var prev=window[name];
  if(typeof prev!=="function")return;
  window[name]=function(dt){if(!INN.open)prev(dt)};
});
var _playerAttackHD=playerAttack;
playerAttack=function(){
  if(INN.open){if(INN.cap.swing<=0){INN.cap.swing=.42;SFX.swing()}return}
  _playerAttackHD();
};
var _castSpellHD=castSpell;
castSpell=function(){
  if(INN.open){
    if(INN.wre.sling<=0){INN.wre.sling=.6;noiseSfx(.1,.04,1800)}
    return;
  }
  _castSpellHD();
};
if(window.LEVIATHAN&&typeof LEVIATHAN.loadSaveCode==="function"){
  var _loadSaveHD=LEVIATHAN.loadSaveCode;
  LEVIATHAN.loadSaveCode=function(code){
    INN.open=false;HD.innOpen=false;
    return _loadSaveHD(code);
  };
}
cv.addEventListener("pointerdown",function(e){
  if(!INN.open||uiOpen)return;
  e.stopPropagation();e.preventDefault();
  var dpr=cv.dataset.dpr||1;
  INN.click={
    x:INN.cam.x+(e.clientX*dpr)/INN.cam.zoom,
    y:INN.cam.y+(e.clientY*dpr)/INN.cam.zoom
  };
},true);
var _updatePromptHD=updatePrompt;
updatePrompt=function(){
  _updatePromptHD();
  if(INN.open){
    var el=$("location");
    if(el&&el.textContent!=="The Drowned Bell Inn")el.textContent="The Drowned Bell Inn";
    lastLabel="__inn";
  }else if(lastLabel==="__inn")lastLabel="";
};
function renderInn(t){
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle="#1c1410";ctx.fillRect(0,0,cv.width,cv.height);
  var zoom=Math.max(cv.height/720,cv.width/960);
  var viewW=cv.width/zoom,viewH=cv.height/zoom;
  var camX=clamp(INN.cap.x-viewW/2,0,Math.max(0,960-viewW));
  var camY=clamp(INN.cap.y-viewH/2,0,Math.max(0,720-viewH));
  INN.cam={x:camX,y:camY,zoom:zoom};
  ctx.setTransform(zoom,0,0,zoom,-camX*zoom,-camY*zoom);
  ctx.imageSmoothingEnabled=true;
  var bg=imgs.inn;
  if(ready(bg))ctx.drawImage(bg,0,0,960,720);
  else{
    ctx.fillStyle="#3a2a1c";ctx.fillRect(0,0,960,720);
    ctx.fillStyle="#fff3d0";ctx.font="italic 30px Georgia,serif";ctx.textAlign="center";
    ctx.fillText("Lighting the lamps…",480,366);
  }
  /* firelight + lantern glow, flickering */
  [[205,318],[455,58],[735,108],[865,152],[480,452],[660,318]].forEach(function(p,i){
    var fl=.15+.05*Math.sin(t*7+i*2.3);
    var g=ctx.createRadialGradient(p[0],p[1],2,p[0],p[1],86);
    g.addColorStop(0,"rgba(255,196,96,"+fl+")");g.addColorStop(1,"rgba(255,196,96,0)");
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(p[0],p[1],86,0,6.283);ctx.fill();
  });
  /* hearth flames breathe */
  for(var i=0;i<12;i++){
    var ph=((t*.9+i/12)%1);
    ctx.globalAlpha=.75*(1-ph);
    circ(205+Math.sin(i*7+t*5)*16,332-ph*44,5-ph*2.4,i%2?"#f28a3a":"#ffe08a");
    ctx.globalAlpha=1;
  }
  var hessa=npcs.filter(function(n){return n.name==="Mother Hessa"})[0];
  var list=[
    {y:INN.cap.y,k:"cap"},{y:INN.wre.y,k:"wre"},{y:322,k:"hessa"}
  ];
  INN.occluders.forEach(function(o){list.push({y:o.base,occ:o})});
  list.sort(function(a,b){return a.y-b.y});
  list.forEach(function(item){
    if(item.occ){
      if(ready(bg)){
        var o=item.occ,sx=bg.naturalWidth/960,sy=bg.naturalHeight/720;
        ctx.drawImage(bg,o.x*sx,o.y*sy,o.w*sx,o.h*sy,o.x,o.y,o.w,o.h);
      }
      return;
    }
    if(item.k==="hessa"&&hessa){
      ell(545,326,44,11,"rgba(30,18,10,.4)");
      ctx.save();ctx.translate(545,322);ctx.scale(2.15,2.15);ctx.translate(-545,-322);
      drawPerson(545/TILE,322/TILE,hessa.look,"down",t*1.4,false,{});
      ctx.restore();
    }else if(item.k==="cap"){
      ell(INN.cap.x,INN.cap.y+6,46,12,"rgba(30,18,10,.42)");
      var im=imgs.captain;
      if(ready(im)){
        var row=INN.cap.dir==="down"?1:INN.cap.dir==="up"?2:0;
        var col=INN.cap.moving?Math.floor(INN.cap.phase)%4:1;
        if(INN.cap.swing>0){row=3;col=clamp(Math.floor((.42-INN.cap.swing)/.42*3.4),0,3)}
        drawSheetSprite(im,row,col,INN.cap.x,INN.cap.y+4,4.55,INN.cap.dir==="left");
      }
    }else if(item.k==="wre"&&P.wrenJoined){
      ell(INN.wre.x,INN.wre.y+6,40,11,"rgba(30,18,10,.42)");
      var im2=imgs.wren;
      if(ready(im2)){
        var row2=INN.wre.dir==="down"?1:INN.wre.dir==="up"?2:0;
        var col2=INN.wre.moving?Math.floor(INN.wre.phase)%4:1;
        if(INN.wre.sling>0){row2=3;col2=clamp(Math.floor((.6-INN.wre.sling)/.6*3.4),0,3)}
        drawSheetSprite(im2,row2,col2,INN.wre.x,INN.wre.y+4,4.25,INN.wre.dir==="left");
      }
    }
  });
  /* interact marker */
  var it=(!uiOpen)?innInteract():null;
  if(it){
    var my=it.y-118+Math.sin(t*4)*5;
    ctx.fillStyle="#ffe08a";ctx.strokeStyle="rgba(90,60,10,.85)";ctx.lineWidth=2.4;
    ctx.beginPath();ctx.moveTo(it.x-13,my);ctx.lineTo(it.x+13,my);
    ctx.lineTo(it.x,my+18);ctx.closePath();ctx.fill();ctx.stroke();
  }
  var v=ctx.createRadialGradient(480,340,320,480,360,800);
  v.addColorStop(0,"rgba(30,16,8,0)");v.addColorStop(1,"rgba(30,16,8,.30)");
  ctx.fillStyle=v;ctx.fillRect(camX,camY,viewW,viewH);
}

/* ---------- render wrap: camera lookahead, extras, inn, FPS ---------- */
var _renderHD=render,lastRenderMs=performance.now();
render=function(t){
  var now=performance.now(),dt=(now-lastRenderMs)/1000;lastRenderMs=now;
  if(dt>0&&dt<.5){HD.fps=HD.fps*.92+(1/dt)*.08;HD.frames++}
  if(INN.open){
    if(P.map!=="world"||dist(P.x,P.y,33.5,20.5)>7){INN.open=false;HD.innOpen=false}
    else{renderInn(t);return}
  }
  var saveX=cam.x,saveY=cam.y;
  /* lookahead eases in/out instead of jumping 22px on the first step
     and snapping back on stop — that jump read as a stutter glitch */
  var lax=0,lay=0;
  if(P.started&&P.map==="world"){
    if(P.mode==="sail"){
      lax=Math.cos(ship.heading)*34*clamp(Math.abs(ship.speed)/3,0,1);
      lay=Math.sin(ship.heading)*26*clamp(Math.abs(ship.speed)/3,0,1);
    }else if(P.moving){
      var dv=dirVec(P.dir);
      lax=dv[0]*22;lay=dv[1]*16;
    }
  }
  var lk=1-Math.pow(.004,Math.min(dt,.05));
  HD.lookX=(HD.lookX||0)+(lax-(HD.lookX||0))*lk;
  HD.lookY=(HD.lookY||0)+(lay-(HD.lookY||0))*lk;
  cam.x+=HD.lookX;cam.y+=HD.lookY;
  /* snap to the device-pixel grid so painted textures don't shimmer
     between subpixels while scrolling */
  cam.x=Math.round(cam.x*SCALE)/SCALE;
  cam.y=Math.round(cam.y*SCALE)/SCALE;
  _renderHD(t);
  harborExtras(t);
  cam.x=saveX;cam.y=saveY;
};
HD.state=function(){
  return{version:HD.version,fps:Math.round(HD.fps),frames:HD.frames,
    assets:HD.assets,loadMs:HD.loadMs,innOpen:INN.open,
    innCap:{x:Math.round(INN.cap.x),y:Math.round(INN.cap.y)},
    player:{x:+P.x.toFixed(2),y:+P.y.toFixed(2),map:P.map,mode:P.mode,dir:P.dir},
    prompt:(function(){var it=currentInteract();return it?it.label:null})()};
};
})();
