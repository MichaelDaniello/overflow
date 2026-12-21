/* =====================================================================
   WICK — SOTHMERE HD INTEGRATION (second shore, finished standard)
   Mike PC-playtested the merged overflow build: clean. Sothmere gets
   the same treatment that finished Gulvane — not halfway:
   - painted props atlas (273 KB): spiral standing stones, flooded
     undercroft arch, carved pillars, teal braziers, chests, the Tide
     Orb reliquary with and without its Orb, tablet, windswept pines,
     Brass Heart, driftwood, tidepool rocks, dock lantern posts
   - Brine Wraith painted sheet (137 KB): hover-drift + attack rows,
     spiral motif, dissolving cloak; Tideclamp HD now also below ground
   - undercroft ground atlas (260 KB): flooded flagstone, carved wall
     stone, mossy branch floors, dungeon water, wet bridge planks,
     sanctum spiral medallion — chunk-cached like Gulvane's ground
   - state sprites, never baked state: Orb vanishes from its plinth,
     Brass Heart rises from its chest and is gone, chests open; the
     Gullwing stays a dynamic ship sprite with her refits showing
   - island dressing + atmosphere: stone-circle hum rings, tidepools,
     gulls, mooring rope, sanctum light shaft, motes, drips
   - lazy-loaded on approach/sailing/landing (670 KB total); every
     system, save, dialogue, gate and shore untouched. — Wick
   ===================================================================== */
(function(){
"use strict";
var HS={version:"hd-sothmere-1",assets:{},loadMs:{},loaded:false,chunks:0,chunkBuilds:0};
window.__hdSothmere=HS;
if(window.LEVIATHAN)LEVIATHAN.hdSothmere=HS;

/* ---------- lazy assets: nothing fetched until Sothmere is near ---------- */
var imgs={};
function loadImg(key,src){
  if(imgs[key])return imgs[key];
  var im=new Image(),t0=performance.now();
  im.onload=function(){
    var done=function(){HS.assets[key]=true;HS.loadMs[key]=Math.round(performance.now()-t0);chunkCache.clear()};
    if(im.decode)im.decode().then(done,done);else done();
  };
  im.onerror=function(){HS.assets[key]="failed"};
  im.src=src;imgs[key]=im;return im;
}
function ready(im){return im&&im.complete&&im.naturalWidth>0}
function loadSothmereArt(){
  if(HS.loaded)return;HS.loaded=true;
  loadImg("props","assets/sothmere-props-hd.webp");       /* 273 KB */
  loadImg("wraith","assets/brine-wraith-hd.webp");        /* 137 KB */
  loadImg("ground","assets/undercroft-ground-hd.webp");   /* 260 KB */
  loadImg("crab","assets/tideclamp-hd.webp");             /* existing, cached */
}
HS.load=loadSothmereArt;
var _landAtS=landAt;
landAt=function(sp){if(sp.id==="sothmere")loadSothmereArt();_landAtS(sp)};
var _enterDungeonS=enterDungeon;
enterDungeon=function(){loadSothmereArt();_enterDungeonS()};
if(typeof enterGrotto==="function"){
  var _enterGrottoS=enterGrotto;
  enterGrotto=function(){loadSothmereArt();_enterGrottoS()};
}
function nearSothmere(){
  if(P.map==="dungeon"||P.map==="grotto")return true;
  if(P.map!=="world")return false;
  return dist(P.x,P.y,26,84)<58||dist(ship.x,ship.y,26,84)<58;
}

/* ---------- cached glow sprites (no per-frame gradients) ---------- */
var glowCache={};
function glowSprite(kind){
  if(glowCache[kind])return glowCache[kind];
  var c=document.createElement("canvas");c.width=c.height=128;
  var g=c.getContext("2d");
  var stops={teal:["rgba(120,240,230,.85)","rgba(70,200,210,.32)","rgba(70,200,210,0)"],
             warm:["rgba(255,222,150,.85)","rgba(255,205,120,.32)","rgba(255,205,120,0)"],
             orb:["rgba(150,220,255,.9)","rgba(80,170,255,.35)","rgba(80,170,255,0)"],
             violet:["rgba(200,170,255,.9)","rgba(150,110,240,.35)","rgba(150,110,240,0)"],
             green:["rgba(170,255,210,.9)","rgba(90,220,160,.35)","rgba(90,220,160,0)"]}[kind]||["rgba(255,255,255,.8)","rgba(255,255,255,.3)","rgba(255,255,255,0)"];
  var gr=g.createRadialGradient(64,64,2,64,64,64);
  gr.addColorStop(0,stops[0]);gr.addColorStop(.4,stops[1]);gr.addColorStop(1,stops[2]);
  g.fillStyle=gr;g.fillRect(0,0,128,128);
  glowCache[kind]=c;return c;
}
function glow(kind,x,y,r,alpha){
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowSprite(kind),x-r,y-r,r*2,r*2);
  ctx.restore();
}

/* ---------- painted props ---------- */
var PROP={stone:[0,0],stoneLean:[1,0],fallen:[2,0],arch:[3,0],
  pillar:[0,1],brazier:[1,1],chest:[2,1],chestOpen:[3,1],
  reliquary:[0,2],reliquaryEmpty:[1,2],tablet:[2,2],pine:[3,2],
  heart:[0,3],driftwood:[1,3],tidepool:[2,3],dockpost:[3,3]};
var tintCache={};
function propSource(cell,hue){
  var im=imgs.props;
  if(!hue)return{img:im,sx:cell[0]*320,sy:cell[1]*320};
  var key=cell[0]+"_"+cell[1]+"_"+hue;
  if(tintCache[key])return{img:tintCache[key],sx:0,sy:0};
  var c=document.createElement("canvas");c.width=c.height=320;
  var g=c.getContext("2d");
  g.filter="hue-rotate("+hue+"deg) saturate(1.05)";
  g.drawImage(im,cell[0]*320,cell[1]*320,320,320,0,0,320,320);
  tintCache[key]=c;
  return{img:c,sx:0,sy:0};
}
/* cxTile/baseYTile in tile units; hTiles tall (square cell) */
function drawProp(name,cxTile,baseYTile,hTiles,opts){
  opts=opts||{};
  if(!ready(imgs.props))return false;
  var src=propSource(PROP[name],opts.hue||0);
  var h=hTiles*TILE,w=h;
  ctx.save();
  if(opts.alpha!=null)ctx.globalAlpha=opts.alpha;
  ctx.translate(cxTile*TILE,baseYTile*TILE);
  if(opts.rot)ctx.rotate(opts.rot);
  if(opts.flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(src.img,src.sx,src.sy,320,320,-w/2,-h*(308/320),w,h);
  ctx.restore();
  return true;
}
function behindFade(x,y,halfW){
  return (P.map==="world"||P.map==="dungeon"||P.map==="grotto")&&P.mode==="foot"&&
    P.y<y-.15&&P.y>y-3.2&&Math.abs(P.x-x)<halfW;
}

/* standing stones: spiral-carved, mossy, hum at the base */
var _drawStoneS=drawStone;
drawStone=function(s){
  var lean=hash2(s.x,s.y)>.5;
  var h=Math.min(3.45,s.h*1.38);
  shadow(s.x,s.y+.68,.72);
  var alpha=behindFade(s.x,s.y+.6,1.15)?.5:1;
  if(!drawProp(lean?"stoneLean":"stone",s.x,s.y+.72,h,
      {flip:hash2(s.y,s.x)>.5,rot:s.lean*.55,alpha:alpha})){
    _drawStoneS(s);return;
  }
};

/* the flooded arch: teal water in the doorway, dripping, listening */
var _drawDoorArchS=drawDoorArch;
drawDoorArch=function(t,ax,ay){
  var cx=ax==null?26.5:ax,cy=ay==null?77:ay;
  ell(cx*TILE,(cy+.95)*TILE,58,13,"rgba(20,60,40,.30)");
  var alpha=behindFade(cx,cy+.9,1.9)?.5:1;
  if(!drawProp("arch",cx,cy+1.02,4.85,{alpha:alpha})){
    _drawDoorArchS(t,ax,ay);return;
  }
  if(alpha<1)return;
  var x=cx*TILE,y=cy*TILE;
  var pulse=.62+.16*Math.sin(t*2.2);
  glow("teal",x,y-52,74,pulse);
  /* threshold shimmer where the flooded steps meet the light */
  ctx.strokeStyle="rgba(190,250,245,.8)";ctx.lineWidth=2;ctx.lineCap="round";
  for(var i=0;i<3;i++){
    var wy=y-16+i*11+Math.sin(t*2.6+i*2)*2;
    var ww=26-i*5;
    ctx.globalAlpha=.55-i*.13;
    ctx.beginPath();ctx.moveTo(x-ww,wy);
    ctx.quadraticCurveTo(x,wy-4,x+ww,wy);ctx.stroke();
  }
  ctx.globalAlpha=1;
  /* drips from the lintel */
  ctx.fillStyle="rgba(190,250,245,.9)";
  for(i=0;i<4;i++){
    var ph=((t*.5+hash2(i,cx))%1);
    ctx.globalAlpha=.75*(1-ph);
    ctx.fillRect(x-30+i*20+hash2(cx,i)*8,y-108+ph*66,2.2,4.6);
  }
  ctx.globalAlpha=1;
};

/* dungeon pillars + braziers */
var _drawPillarS=drawPillar;
drawPillar=function(px,py){
  ell((px+.5)*TILE,(py+1.04)*TILE,26,7,"rgba(0,0,0,.4)");
  var alpha=behindFade(px+.5,py+1,1)?.48:1;
  if(!drawProp("pillar",px+.5,py+1.08,3.25,{alpha:alpha,flip:hash2(px,py)>.5}))
    _drawPillarS(px,py);
};
var _drawTorchS=drawTorch;
drawTorch=function(tx,ty,t){
  if(!ready(imgs.props)){_drawTorchS(tx,ty,t);return}
  var x=(tx+.5)*TILE,y=(ty+1.12)*TILE;
  glow("teal",x,y-58,50,.3+.07*Math.sin(t*7+tx*3+ty));
  ell(x,y+2,17,5,"rgba(0,0,0,.4)");
  drawProp("brazier",tx+.5,ty+1.14,2.15,{});
  /* living teal flame over the painted one */
  var fl=Math.sin(t*11+tx*3+ty)*2.2;
  ell(x+fl*.4,y-64,5.4,9+fl,"rgba(90,230,220,.42)");
  ell(x+fl*.3,y-61,3.8,6.6,"rgba(220,255,250,.85)");
  for(var i=0;i<3;i++){
    var ph=((t*.9+hash2(tx+i,ty))%1);
    ctx.globalAlpha=.7*(1-ph);
    circ(x+Math.sin(ph*9+i*2)*7,y-70-ph*30,1.8,"#a8f2e8");
  }
  ctx.globalAlpha=1;
};

/* chests & reliquaries: state sprites, never baked state */
var _drawChestS=drawChest;
drawChest=function(c,t){
  if(!ready(imgs.props)){_drawChestS(c,t);return}
  var x=c.x*TILE,y=c.y*TILE;
  ell(x,y+14,30,8,"rgba(10,30,34,.42)");
  if(c.loot&&c.loot.orb){
    var hue=c.loot.orb==="gale"?-62:c.loot.orb==="umbral"?72:0;
    var gk=c.loot.orb==="gale"?"green":c.loot.orb==="umbral"?"violet":"orb";
    if(!c.opened){
      var pulse=.72+.2*Math.sin(t*2.6+c.x);
      glow(gk,x,y-58,64,pulse);
      drawProp("reliquary",c.x,c.y+.78,2.65,{hue:hue});
      for(var i=0;i<7;i++){
        var tw=Math.sin(t*3.2+i*2.1+c.x);
        if(tw>.35)circ(x-24+hash2(i,c.x)*48,y-88+hash2(c.x,i)*34,1.9,"rgba(255,255,255,.95)");
      }
    }else{
      glow(gk,x,y-44,40,.22);
      drawProp("reliquaryEmpty",c.x,c.y+.78,2.65,{hue:hue});
    }
    return;
  }
  if(c.loot&&c.loot.heart){
    if(!c.opened){
      glow("warm",x,y-30,46,.4+.12*Math.sin(t*2.4));
      drawProp("chest",c.x,c.y+.72,1.95,{hue:14});
    }else{
      drawProp("chestOpen",c.x,c.y+.72,1.95,{hue:14});
      /* the Brass Heart rises, ticks once in the light, and is taken */
      var lt=c.lidT||0;
      if(lt<1){
        glow("warm",x,y-44-lt*38,52,.75*(1-lt*.8));
        drawProp("heart",c.x,c.y-.55-lt*1.15,1.55,{alpha:1-lt*.85});
      }
    }
    return;
  }
  if(!c.opened&&Math.sin(t*3+c.x)>.72)circ(x+16,y-40,2.6,"#ffffff");
  drawProp(c.opened?"chestOpen":"chest",c.x,c.y+.72,1.95,
    {flip:hash2(c.x,c.y)>.5});
};

/* Brine Wraith painted sheet (plain wraiths; kind variants keep theirs) */
var _drawWraithS=drawWraith;
drawWraith=function(e,t){
  if(e.kind||!ready(imgs.wraith)){_drawWraithS(e,t);return}
  var cx=e.x*TILE;
  var hover=Math.sin(t*2.4+e.t)*4.5;
  var feet=e.y*TILE+8+hover;
  ell(cx,e.y*TILE+12,24*e.scale,7*e.scale,"rgba(8,34,44,.4)");
  glow("teal",cx,feet-52*e.scale,58*e.scale,.34+.08*Math.sin(t*3+e.t));
  var attacking=e.telegraph>0||e.lunge>0;
  var row=attacking?1:0;
  var col=attacking?Math.floor(t*6.5+e.t)%4
                   :Math.floor(t*2.3+e.t*1.7)%4;
  var h=2.62*e.scale*TILE,w=h;
  ctx.save();
  ctx.translate(cx,feet);
  if(e.dir==="left")ctx.scale(-1,1);
  if(e.flash>0)ctx.globalAlpha=.72;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(imgs.wraith,col*256,row*256,256,256,-w/2,-h,w,h);
  ctx.restore();
  if(e.flash>0){
    ctx.fillStyle="rgba(160,240,255,.2)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.5,w*.26,h*.4,0,0,6.283);ctx.fill();
  }
  if(e.telegraph>0){
    ctx.strokeStyle="rgba(140,240,255,.9)";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(cx,feet-h*.62,24+Math.sin(t*16)*4,0,6.283);ctx.stroke();
  }
  if(e.hp<e.maxHp&&e.hp>0){
    R(cx-22,feet-h-12,44,6,"rgba(10,30,44,.8)");
    R(cx-21,feet-h-11,42*clamp(e.hp/e.maxHp,0,1),4,"#6fd3f2");
  }
};

/* Tideclamp HD below ground too (world already handled by Gulvane layer) */
var _drawTideclampS=drawTideclamp;
drawTideclamp=function(e,t){
  if(e.kind||e.map==="world"||!ready(imgs.crab)||e.scale>1.45){
    _drawTideclampS(e,t);return;
  }
  var cx=e.x*TILE,feet=e.y*TILE+6;
  ell(cx,e.y*TILE+11,26*e.scale,7*e.scale,"rgba(8,34,44,.42)");
  var snapping=e.telegraph>0||e.lunge>0||e.clampCd>1.1;
  var row=snapping?1:0;
  var col=snapping?Math.floor(t*7)%3:Math.floor(e.walkPh*1.7+t*2)%4;
  var hop=e.lunge>0?Math.sin(clamp(e.lunge,0,1)*Math.PI)*10:0;
  var cw=imgs.crab.naturalWidth/4,ch=imgs.crab.naturalHeight/2;
  var h=1.62*e.scale*TILE,w=cw*h/ch;
  ctx.save();ctx.translate(cx,feet-hop);
  if(e.dir==="left")ctx.scale(-1,1);
  if(e.flash>0)ctx.globalAlpha=.75;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(imgs.crab,col*cw,row*ch,cw,ch,-w/2,-h,w,h);
  ctx.restore();
  if(e.flash>0){
    ctx.fillStyle="rgba(255,90,70,.35)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.45,w*.42,h*.42,0,0,6.283);ctx.fill();
  }
  if(e.telegraph>0){
    ctx.strokeStyle="rgba(140,230,255,.85)";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(cx,feet-h*.55,20+Math.sin(t*16)*4,0,6.283);ctx.stroke();
  }
  if(e.hp<e.maxHp&&e.hp>0){
    R(cx-22,feet-h-10,44,6,"rgba(10,30,44,.8)");
    R(cx-21,feet-h-9,42*clamp(e.hp/e.maxHp,0,1),4,"#f28a5a");
  }
};

/* pickups catch the light instead of sitting flat */
var _drawPickupS=drawPickup;
drawPickup=function(p,t){
  if(p.map==="dungeon"||p.map==="grotto"||(p.map==="world"&&dist(p.x,p.y,26,84)<24)){
    var bobY=Math.sin(t*2.8+p.ph)*3.4;
    glow("warm",p.x*TILE,p.y*TILE-6+bobY,30,.34+.1*Math.sin(t*3+p.ph));
    ctx.strokeStyle="rgba(255,240,200,"+(.3+.18*Math.sin(t*3+p.ph))+")";
    ctx.lineWidth=1.8;
    ctx.beginPath();
    ctx.ellipse(p.x*TILE,p.y*TILE+11,14+Math.sin(t*3+p.ph)*2.4,4.6,0,0,6.283);
    ctx.stroke();
  }
  _drawPickupS(p,t);
};

/* =====================================================================
   UNDERCROFT GROUND — flooded flagstone chunks, sanctum medallion
   ===================================================================== */
var CS=8,CPT=48,chunkCache=new Map(),chunkBudget=0;
var CELL={floor:[0,0],wall:[1,0],mosaic:[2,0],moss:[0,1],water:[1,1],planks:[2,1]};
function texTile(g,cell,tx,ty,dx,dy,size,span){
  /* continuous world-space UVs: one painted cell spans several tiles,
     mirrored at the period edge, so flagstones flow across tile and
     chunk boundaries instead of patchworking per tile */
  var per=span||6,src=512/per;
  var bx=Math.floor(tx/per),by=Math.floor(ty/per);
  var fx=((tx%per)+per)%per,fy=((ty%per)+per)%per;
  if(bx%2!==0)fx=per-1-fx;
  if(by%2!==0)fy=per-1-fy;
  var sx=cell[0]*512+fx*src,sy=cell[1]*512+fy*src;
  g.save();
  g.translate(dx+size/2,dy+size/2);
  g.scale(bx%2!==0?-1:1,by%2!==0?-1:1);
  g.drawImage(imgs.ground,sx+.5,sy+.5,src-1,src-1,-size/2-.5,-size/2-.5,size+1,size+1);
  g.restore();
}
function cellFor(map,tx,ty,type){
  if(type===T.DWALL)return CELL.wall;
  if(type===T.DWATER)return CELL.water;
  if(type===T.BRIDGE)return CELL.planks;
  if(type===T.DFLOOR)return CELL.floor;
  return CELL.floor;
}
function buildChunk(map,cx,cy){
  var m=MAPS[map];
  var c=document.createElement("canvas");c.width=c.height=CS*CPT;
  var g=c.getContext("2d");
  g.imageSmoothingEnabled=true;
  for(var ly=0;ly<CS;ly++)for(var lx=0;lx<CS;lx++){
    var tx=cx*CS+lx,ty=cy*CS+ly,dx=lx*CPT,dy=ly*CPT;
    if(tx<0||ty<0||tx>=m.w||ty>=m.h){
      g.fillStyle="#0d1626";g.fillRect(dx,dy,CPT+1,CPT+1);continue;
    }
    var type=m.tiles[ty][tx];
    var span=type===T.DWATER?5:type===T.BRIDGE?3:6;
    texTile(g,cellFor(map,tx,ty,type),tx,ty,dx,dy,CPT,span);
    var h=hash2(tx*5+type,ty*3-type);
    g.fillStyle=h>.5?"rgba(190,240,235,"+((h-.5)*.05)+")"
                    :"rgba(6,18,34,"+((.5-h)*.08)+")";
    g.fillRect(dx,dy,CPT+1,CPT+1);
    if(type===T.DWALL){
      var below=(ty+1<m.h)?m.tiles[ty+1][tx]:T.DWALL;
      var above=(ty-1>=0)?m.tiles[ty-1][tx]:T.DWALL;
      if(below!==T.DWALL){ /* south face: lit lip, shadowed foot */
        g.fillStyle="rgba(200,240,235,.22)";g.fillRect(dx,dy,CPT,5);
        var wg=g.createLinearGradient(0,dy+CPT-16,0,dy+CPT);
        wg.addColorStop(0,"rgba(4,12,24,0)");wg.addColorStop(1,"rgba(4,12,24,.5)");
        g.fillStyle=wg;g.fillRect(dx,dy+CPT-16,CPT,16);
      }
      if(above!==T.DWALL){
        g.fillStyle="rgba(4,12,24,.35)";g.fillRect(dx,dy,CPT,7);
      }
      if(below===T.DWALL&&above===T.DWALL)
        {g.fillStyle="rgba(4,12,24,.28)";g.fillRect(dx,dy,CPT+1,CPT+1)}
    }
    if(type===T.DFLOOR){
      /* wet band where floor meets dungeon water */
      var dirs=[[0,-1,0],[0,1,1],[-1,0,2],[1,0,3]];
      for(var n=0;n<4;n++){
        var nx=tx+dirs[n][0],ny=ty+dirs[n][1];
        if(nx<0||ny<0||nx>=m.w||ny>=m.h)continue;
        if(m.tiles[ny][nx]!==T.DWATER)continue;
        var side=dirs[n][2];
        var eg=g.createLinearGradient(
          side===2?dx:side===3?dx+CPT:dx,side===0?dy:side===1?dy+CPT:dy,
          side===2?dx+15:side===3?dx+CPT-15:dx,side===0?dy+15:side===1?dy+CPT-15:dy);
        eg.addColorStop(0,"rgba(20,90,110,.55)");eg.addColorStop(1,"rgba(20,90,110,0)");
        g.fillStyle=eg;g.fillRect(dx,dy,CPT,CPT);
      }
    }
  }
  /* macro blotches crossing tile boundaries — kills the grid */
  for(var bi=0;bi<11;bi++){
    var bx2=hash2(cx*13+bi,cy*7)*CS*CPT,by2=hash2(cx*7,cy*13+bi)*CS*CPT;
    var br=42+hash2(bi,cx+cy)*105;
    var bg=g.createRadialGradient(bx2,by2,2,bx2,by2,br);
    bg.addColorStop(0,bi%2?"rgba(150,240,230,.06)":"rgba(6,20,38,.09)");
    bg.addColorStop(1,"rgba(0,0,0,0)");
    g.fillStyle=bg;g.beginPath();g.arc(bx2,by2,br,0,6.283);g.fill();
  }
  /* scattered detail: moss, pebbles, shell flecks, glow seams */
  for(var i=0;i<110;i++){
    var wx=cx*CS+hash2(cx*31+i*3,cy*17+i)*CS;
    var wy=cy*CS+hash2(cx*17+i,cy*31+i*3)*CS;
    var stx=Math.floor(wx),sty=Math.floor(wy);
    if(stx<0||sty<0||stx>=m.w||sty>=m.h)continue;
    var st=m.tiles[sty][stx];
    var px=(wx-cx*CS)*CPT,py=(wy-cy*CS)*CPT;
    var hh=hash2(i*7+cx,cy-i*3);
    if(st===T.DFLOOR){
      if(hh>.8){g.fillStyle="rgba(120,240,225,.5)";
        g.beginPath();g.arc(px,py,1.8,0,6.283);g.fill()}
      else if(hh>.55){g.fillStyle="rgba(70,150,110,.45)";
        g.beginPath();g.ellipse(px,py,4+hh*6,2.4+hh*3,hh*3,0,6.283);g.fill()}
      else if(hh>.35){g.fillStyle="#8aa4ae";
        g.beginPath();g.ellipse(px,py,2.6,1.9,0,0,6.283);g.fill()}
    }else if(st===T.DWALL&&hh>.86){
      g.strokeStyle="rgba(110,235,220,.4)";g.lineWidth=1.8;
      g.beginPath();g.arc(px,py,5+hh*5,hh*4,hh*4+3.4);g.stroke();
    }
  }
  HS.chunkBuilds++;
  return c;
}
function chunkFor(map,cx,cy){
  var m=MAPS[map],sig="";
  for(var ly=0;ly<CS;ly++)for(var lx=0;lx<CS;lx++){
    var tx=cx*CS+lx,ty=cy*CS+ly;
    sig+=(tx<0||ty<0||tx>=m.w||ty>=m.h)?".":String.fromCharCode(65+m.tiles[ty][tx]);
  }
  var key=map+":"+cx+":"+cy;
  var hit=chunkCache.get(key);
  if(hit&&hit.sig===sig){
    chunkCache.delete(key);chunkCache.set(key,hit);
    return hit.canvas;
  }
  if(chunkBudget<=0)return null;
  chunkBudget--;
  var canvas=buildChunk(map,cx,cy);
  chunkCache.set(key,{sig:sig,canvas:canvas});
  while(chunkCache.size>24){
    var first=chunkCache.keys().next().value;
    chunkCache.delete(first);
  }
  HS.chunks=chunkCache.size;
  return canvas;
}
function drawMedallion(cxTile,cyTile,rTiles,t){
  if(!ready(imgs.ground))return;
  var x=cxTile*TILE,y=cyTile*TILE,r=rTiles*TILE;
  ctx.save();
  ctx.globalAlpha=.92;
  ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.clip();
  ctx.drawImage(imgs.ground,CELL.mosaic[0]*512,CELL.mosaic[1]*512,512,512,
    x-r,y-r,r*2,r*2);
  ctx.restore();
  ctx.strokeStyle="rgba(140,240,230,"+(.35+.18*Math.sin(t*2.2))+")";
  ctx.lineWidth=2.4;
  ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.stroke();
  glow("teal",x,y,r*1.15,.16+.05*Math.sin(t*2.2));
}
function dungeonGround(t,tx0,tx1,ty0,ty1){
  var map=P.map,m=MAPS[map];
  ctx.imageSmoothingEnabled=true;
  chunkBudget=1;
  var cx0=Math.floor(tx0/CS),cx1=Math.floor(tx1/CS);
  var cy0=Math.floor(ty0/CS),cy1=Math.floor(ty1/CS);
  for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
    var ch=chunkFor(map,cx,cy);
    if(ch)ctx.drawImage(ch,cx*CS*TILE,cy*CS*TILE,CS*TILE+.6,CS*TILE+.6);
    else for(var fy=cy*CS;fy<cy*CS+CS;fy++)for(var fx=cx*CS;fx<cx*CS+CS;fx++)
      if(fx>=tx0&&fx<=tx1&&fy>=ty0&&fy<=ty1)drawTile(map,fx,fy,t);
  }
  if(window.requestIdleCallback&&!HS.prefetching){
    HS.prefetching=true;
    requestIdleCallback(function(){
      HS.prefetching=false;
      if(!ready(imgs.ground)||P.map!==map)return;
      outer:
      for(var py=cy0-1;py<=cy1+1;py++)for(var px=cx0-1;px<=cx1+1;px++){
        if(px>=cx0&&px<=cx1&&py>=cy0&&py<=cy1)continue;
        if(!chunkCache.has(map+":"+px+":"+py)){
          chunkBudget=1;chunkFor(map,px,py);break outer;
        }
      }
    },{timeout:400});
  }
  if(map==="dungeon")drawMedallion(23.5,7.1,2.45,t);
  if(map==="grotto")drawMedallion(21.5,6.1,2.3,t);
  /* living dungeon water: wavelets, glints, foam against stone */
  for(var ty=ty0;ty<=ty1;ty++)for(var tx=tx0;tx<=tx1;tx++){
    if(tx<0||ty<0||tx>=m.w||ty>=m.h)continue;
    if(m.tiles[ty][tx]!==T.DWATER)continue;
    var x=tx*TILE,y=ty*TILE,h=hash2(tx,ty);
    ctx.strokeStyle="rgba(190,250,245,.38)";ctx.lineWidth=1.7;ctx.lineCap="round";
    for(var i=0;i<2;i++){
      var wy=y+7+((h*23+i*15+t*(8+i*4))%20);
      var wx=x+3+hash2(tx+i*9,ty)*7;
      ctx.beginPath();ctx.moveTo(wx,wy);
      ctx.quadraticCurveTo(wx+7,wy-3,wx+14,wy);
      ctx.quadraticCurveTo(wx+20,wy+2.6,wx+26,wy-.6);ctx.stroke();
    }
    var tw=Math.sin(t*3+h*40);
    if(tw>.55){
      var sx=x+6+h*20,sy=y+6+((h*31+t*6)%20),sr=2.2+(tw-.55)*6;
      ctx.strokeStyle="rgba(230,255,250,"+(.35+(tw-.55))+")";ctx.lineWidth=1.6;
      ctx.beginPath();
      ctx.moveTo(sx-sr,sy);ctx.lineTo(sx+sr,sy);
      ctx.moveTo(sx,sy-sr);ctx.lineTo(sx,sy+sr);ctx.stroke();
    }
    var nb=[[tx,ty-1,0],[tx,ty+1,1],[tx-1,ty,2],[tx+1,ty,3]];
    for(var n=0;n<4;n++){
      var nx=nb[n][0],ny=nb[n][1];
      if(nx<0||ny<0||nx>=m.w||ny>=m.h)continue;
      if(m.tiles[ny][nx]===T.DWATER||m.tiles[ny][nx]===T.DWALL)continue;
      for(var s2=0;s2<3;s2++){
        var off=5+s2*11+Math.sin(t*2.2+tx+ty+s2)*1.6;
        if(nb[n][2]===0)ell(x+off,y+2.6,5,2.1,"rgba(230,255,250,.34)");
        if(nb[n][2]===1)ell(x+off,y+TILE-2.6,5,2.1,"rgba(230,255,250,.34)");
        if(nb[n][2]===2)ell(x+2.6,y+off,2.1,5,"rgba(230,255,250,.34)");
        if(nb[n][2]===3)ell(x+TILE-2.6,y+off,2.1,5,"rgba(230,255,250,.34)");
      }
    }
  }
}
/* Sothmere exterior decals over the painted ground */
function sothmereDecals(t,tx0,tx1,ty0,ty1){
  if(tx1<6||tx0>48||ty1<66||ty0>102)return;
  /* worn listening circle around the stones */
  var cx=26.5*TILE,cy=79.4*TILE;
  [4.7,5.55].forEach(function(rTiles,ri){
    ctx.strokeStyle=ri?"rgba(120,90,54,.28)":"rgba(90,140,110,.3)";
    ctx.lineWidth=ri?5:7;ctx.lineCap="round";
    for(var a=0;a<26;a++){
      if(hash2(a,ri)>.82)continue;
      var a0=a/26*6.283,a1=a0+.17;
      ctx.beginPath();
      ctx.arc(cx,cy,rTiles*TILE,a0,a1);
      ctx.stroke();
    }
  });
  glow("teal",26.5*TILE,77.6*TILE,86,.14+.05*Math.sin(t*2.2));
  /* tidepools that catch the sky */
  [[39.2,88.6,1.5],[17.2,90.6,1.25],[35.6,76.4,1.05],[13.8,82.8,.95]].forEach(function(p,i){
    var x=p[0]*TILE,y=p[1]*TILE;
    ell(x,y,p[2]*TILE,p[2]*TILE*.46,"rgba(52,150,190,.5)");
    ell(x-p[2]*7,y-3,p[2]*TILE*.62,p[2]*TILE*.26,"rgba(150,225,245,.55)");
    var tw=Math.sin(t*3+i*2.2);
    if(tw>.3)circ(x+Math.sin(t+i)*12,y-2,2.1,"rgba(255,255,255,.95)");
  });
  /* wet sheen on the landing boards */
  ell(42.8*TILE,84.6*TILE,74,26,"rgba(190,240,250,.13)");
}
var _groundChunksS=window.__groundChunks;
window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
  if((P.map==="dungeon"||P.map==="grotto")&&ready(imgs.ground)){
    dungeonGround(t,tx0,tx1,ty0,ty1);return;
  }
  if(_groundChunksS)_groundChunksS(t,tx0,tx1,ty0,ty1);
  else for(var ty=ty0;ty<=ty1;ty++)for(var tx=tx0;tx<=tx1;tx++)
    drawTile(P.map,tx,ty,t);
  if(P.map==="world")sothmereDecals(t,tx0,tx1,ty0,ty1);
};

/* ---------- island dressing, y-sorted with everything else ---------- */
var DRESSING=[
  ["pine",18.5,74.6,4.7],["pine",33.6,75.4,4.5],["pine",12.4,85.6,4.6],
  ["pine",24.2,95.6,4.4],["pine",38.6,90.6,4.3],
  ["fallen",32.1,87.9,2.15],["fallen",20.1,76.9,1.95],
  ["driftwood",39.6,93.5,1.95],["driftwood",15.4,95.9,1.8],
  ["tidepool",41.9,79.9,2.15],["tidepool",11.1,89.5,2.0],
  ["dockpost",40.35,83.1,2.05],["dockpost",40.35,87.3,2.05],
  ["dockpost",45.55,83.1,2.05],
  ["tidepool",22.6,73.5,2.25],["tidepool",30.6,93.5,2.1]
];
var _extraPropsS=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraPropsS)_extraPropsS(add,vis,t);
  if(!ready(imgs.props))return;
  DRESSING.forEach(function(p){
    if(!vis(p[1],p[2]))return;
    add(p[2],function(){
      shadow(p[1],p[2]+.04,p[3]*.4);
      var sway=p[0]==="pine"?Math.sin(t*1.15+p[1]*1.7)*.009:0;
      drawProp(p[0],p[1],p[2]+.06,p[3],
        {flip:hash2(p[1],p[2])>.5,rot:sway});
      if(p[0]==="dockpost")
        glow("warm",(p[1]-.42)*TILE,(p[2]-1.28)*TILE,36,
          .55+.1*Math.sin(t*7+p[1]*3));
    });
  });
};

/* =====================================================================
   ATMOSPHERE OVERLAY — hum rings, gulls, shaft, motes, tablet
   ===================================================================== */
var frameNo=0;
function overlay(t){
  var dpr=cv.dataset.dpr||1;
  var hd=window.__hdGulvane||{};
  var camX=cam.x+(hd.lookX||0),camY=cam.y+(hd.lookY||0);
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-camX*SCALE,VH*dpr/2-camY*SCALE);
  if(P.map==="world"&&nearSothmere()){
    /* the stones hum in G: slow rings out of the flooded door */
    for(var i=0;i<3;i++){
      var ph=((t*.16+i/3)%1);
      ctx.strokeStyle="rgba(120,240,225,"+(.34*(1-ph))+")";
      ctx.lineWidth=2.6;
      ctx.beginPath();
      ctx.ellipse(26.5*TILE,78.6*TILE,ph*190+14,(ph*190+14)*.42,0,0,6.283);
      ctx.stroke();
    }
    /* spores / petals drifting through the ring */
    for(i=0;i<18;i++){
      var px=(20+((i*173+t*(9+(i%4)*3))%420)/32)*TILE;
      var py=(73+((i*97)%300)/32)*TILE+Math.sin(t*1.3+i*2.1)*12;
      ctx.globalAlpha=.32+.26*Math.sin(t*2+i);
      circ(px,py,2.1,i%3?"rgba(190,250,230,.9)":"rgba(255,220,240,.9)");
    }
    ctx.globalAlpha=1;
    /* island gulls, circling the stones */
    ctx.strokeStyle="rgba(255,255,255,.92)";ctx.lineWidth=2.8;ctx.lineCap="round";
    for(i=0;i<3;i++){
      var a=t*(.14+i*.035)+i*2.2;
      var gx=(26.5+Math.cos(a)*(7+i*2.4))*TILE;
      var gy=(79+Math.sin(a)*(3.4+i))*TILE-58-i*16;
      var flap=Math.sin(t*7+i*2)*6.5;
      ctx.beginPath();
      ctx.moveTo(gx-12,gy-flap);ctx.quadraticCurveTo(gx-4,gy+2,gx,gy);
      ctx.quadraticCurveTo(gx+4,gy+2,gx+12,gy-flap);ctx.stroke();
      circ(gx,gy+1,2.8,"#ffffff");
    }
    /* mooring rope: Gullwing to the landing post, refits and all */
    if(P.mode==="foot"&&dist(ship.x,ship.y,48,84)<3){
      var sx=ship.x*TILE-38,sy=ship.y*TILE-6;
      var tx2=45.55*TILE,ty2=82.1*TILE;
      ctx.strokeStyle="rgba(216,188,140,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.moveTo(sx,sy);
      ctx.quadraticCurveTo((sx+tx2)/2,(sy+ty2)/2+26,tx2,ty2);ctx.stroke();
      glow("warm",sx+30,sy-40,44,.4+.08*Math.sin(t*6));
      /* lantern reflection on the harbor water */
      ell(ship.x*TILE-16,ship.y*TILE+34+Math.sin(t*2.4)*3,30,6,
        "rgba(255,222,150,.22)");
    }
  }
  if(P.map==="dungeon"||P.map==="grotto"){
    /* painted tablet over the carved one, fading when you stand behind */
    var tabletAt=P.map==="dungeon"?[26.5,7]:[22.5,7];
    if(ready(imgs.props)){
      ell(tabletAt[0]*TILE,(tabletAt[1]+.72)*TILE,28,7,"rgba(0,0,0,.42)");
      drawProp("tablet",tabletAt[0],tabletAt[1]+.78,2.35,
        {alpha:behindFade(tabletAt[0],tabletAt[1]+.7,1.1)?.45:1});
      glow("teal",tabletAt[0]*TILE,(tabletAt[1]-.7)*TILE,44,
        .3+.08*Math.sin(t*2.4));
    }
    /* sanctum light shaft + motes (awe, not murk) */
    var sanctum=P.map==="dungeon"?[23.5,5.5]:[21.5,4.5];
    if(dist(P.x,P.y,sanctum[0],sanctum[1])<17){
      var x=sanctum[0]*TILE,y=sanctum[1]*TILE;
      var grad=ctx.createLinearGradient(x,y-300,x,y+40);
      grad.addColorStop(0,"rgba(190,245,255,.20)");
      grad.addColorStop(1,"rgba(190,245,255,.02)");
      ctx.fillStyle=grad;
      ctx.beginPath();
      ctx.moveTo(x-34,y-300);ctx.lineTo(x+52,y-300);
      ctx.lineTo(x+104,y+44);ctx.lineTo(x-88,y+44);
      ctx.closePath();ctx.fill();
      for(var i2=0;i2<22;i2++){
        var mx=x-70+hash2(i2,7)*150+Math.sin(t*.7+i2*2.3)*9;
        var my=y-270+((hash2(7,i2)*320+t*(7+i2%5))%320);
        ctx.globalAlpha=.35+.4*Math.sin(t*2.4+i2*1.7);
        circ(mx,my,1.7,"#dffaff");
      }
      ctx.globalAlpha=1;
    }
    /* drips in the dark, deterministic and cheap */
    ctx.fillStyle="rgba(190,250,245,.85)";
    for(var d=0;d<10;d++){
      var dx=(P.map==="dungeon"?16:12)+hash2(d,3)*(P.map==="dungeon"?16:20);
      var dy=4+hash2(3,d)*22;
      if(dist(P.x,P.y,dx,dy)>15)continue;
      var ph2=((t*.55+hash2(d,9))%1);
      ctx.globalAlpha=.65*(1-ph2);
      ctx.fillRect(dx*TILE,dy*TILE+ph2*46,2,4.4);
    }
    ctx.globalAlpha=1;
  }
}
var _renderS=render;
render=function(t){
  frameNo++;
  if(!HS.loaded&&frameNo%24===0&&P.started&&nearSothmere())loadSothmereArt();
  _renderS(t);
  if(P.started&&(HS.loaded||nearSothmere()))overlay(t);
};

/* ---------- verification harness: paths, scrapes, state ---------- */
function walkPath(map,points,speed){
  var e={x:points[0][0],y:points[0][1]};
  var maxPen=0,steps=0;
  for(var i=1;i<points.length;i++){
    var guard=0;
    while(dist(e.x,e.y,points[i][0],points[i][1])>.22&&guard++<1400){
      var dx=points[i][0]-e.x,dy=points[i][1]-e.y;
      var d=Math.hypot(dx,dy)||1;
      moveEntity(e,dx/d*speed/60,dy/d*speed/60,.32,map);
      steps++;
      if(circleHitsSolid(map,e.x,e.y,.30))maxPen++;
    }
    if(guard>=1400)return{ok:false,at:[+e.x.toFixed(2),+e.y.toFixed(2)],
      target:points[i],steps:steps};
  }
  return{ok:true,end:[+e.x.toFixed(2),+e.y.toFixed(2)],steps:steps,
    solidFrames:maxPen};
}
HS.pathTest=function(){
  return{
    dockToDoor:walkPath("world",
      [[43.5,84.5],[38.5,82.6],[33,80.8],[29.2,78.9],[26.5,78.1]],3.6),
    doorToDock:walkPath("world",
      [[26.5,78.1],[29.2,78.9],[33,80.8],[38.5,82.6],[43.5,84.5]],3.6),
    dockToChest:walkPath("world",
      [[43.5,84.5],[36,84.8],[28,86.6],[21.6,88.4]],3.6),
    undercroftToSanctum:walkPath("dungeon",
      [[23.5,29.5],[23.5,24.5],[23.5,20.5],[23.5,16.5],[23.5,10.5],[23.5,7.2]],3.6),
    undercroftWestBranch:walkPath("dungeon",
      [[23.5,18.5],[14,18.5],[8.5,18.5],[8.5,12.6]],3.6),
    undercroftEastBranch:walkPath("dungeon",
      [[23.5,18.5],[33,18.5],[38.5,18.5],[38.5,12.6]],3.6),
    sanctumToExit:walkPath("dungeon",
      [[23.5,7.2],[23.5,10.5],[23.5,16.5],[23.5,20.5],[23.5,24.5],[23.5,30.2]],3.6)
  };
};
HS.collisionTest=function(){
  function scrape(sx,sy,dx,dy,frames,map){
    var e={x:sx,y:sy},solid=0;
    for(var i=0;i<frames;i++){
      moveEntity(e,dx/60,dy/60,.32,map);
      if(circleHitsSolid(map,e.x,e.y,.30))solid++;
    }
    return{from:[sx,sy],to:[+e.x.toFixed(2),+e.y.toFixed(2)],
      travelled:+dist(sx,sy,e.x,e.y).toFixed(2),solidFrames:solid};
  }
  var s0=STONES[0];
  return{
    stoneDiagonal:scrape(s0.x-1.6,s0.y+1.6,3.2,-3.2,90,"world"),
    doorArchScrape:scrape(24.6,77.9,3.4,-2.4,90,"world"),
    dockPostScrape:scrape(39.2,84.5,3.6,.8,90,"world"),
    pillarDiagonal:scrape(17.1,19.9,3.2,-3.2,90,"dungeon"),
    reliquaryScrape:scrape(22.1,7.3,3.2,-2.6,90,"dungeon"),
    bridgeRail:scrape(20.5,20.5,3.6,.4,90,"dungeon")
  };
};
HS.state=function(){
  var tide=chests.filter(function(c){return c.loot&&c.loot.orb==="tide"})[0];
  var heart=chests.filter(function(c){return c.loot&&c.loot.heart})[0];
  return{version:HS.version,loaded:HS.loaded,assets:HS.assets,loadMs:HS.loadMs,
    chunksCached:chunkCache.size,chunkBuilds:HS.chunkBuilds,
    player:{x:+P.x.toFixed(2),y:+P.y.toFixed(2),map:P.map,mode:P.mode,dir:P.dir},
    ship:{x:+ship.x.toFixed(2),y:+ship.y.toFixed(2),tier:P.shipTier},
    tideOrb:{got:P.gotTideOrb,reliquaryOpened:tide?!!tide.opened:null},
    brassHeart:{has:P.hasHeart,delivered:P.heartDelivered,
      chestOpened:heart?!!heart.opened:null},
    prompt:(function(){var it=currentInteract();return it?it.label:null})(),
    perf:(window.__hdFinish&&__hdFinish.perf)?__hdFinish.perf():null};
};

/* Latchmere's label radius (47,72 r16) overlaps the Sothmere landing;
   on Sothmere ground the island keeps its own name. */
var _updatePromptS=updatePrompt;
updatePrompt=function(){
  _updatePromptS();
  if(P.map!=="world")return;
  var onIsle=P.mode==="foot"&&
    (dist(P.x,P.y,26,84)<19||(P.x>38&&P.x<47&&P.y>79&&P.y<89));
  var offDock=P.mode==="sail"&&dist(ship.x,ship.y,46,84)<9;
  var label=onIsle?"Sothmere Isle":offDock?"Sothmere Landing":null;
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};
})();
