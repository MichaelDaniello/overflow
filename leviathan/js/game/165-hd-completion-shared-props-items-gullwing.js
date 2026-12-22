/* =====================================================================
   WICK — HD COMPLETION: SHARED PROPS, ITEMS & THE GULLWING
   Mike's playtest list, finished as one layer:
   - chests/reliquaries: ONE painted sprite per chest, everywhere,
     open/closed state, orb hue per Orb; no old sprite floating over
     the new one, no derelict chest waiting on a lazy biome sheet
   - message boards are painted notice boards (every *Board sign +
     every trade board), signposts are painted signposts
   - pickups painted for every kind — berries/elixir/starfruit were
     drawing nothing at all; menu item icons use the same sheet
   - the Gullwing is a painted top-down sprite (hull variants for
     Ironwood/Swift Keel), rotating dynamically with wake, sail
     re-tint, lantern glass and refit fittings drawn over her;
     rowboats painted too
   - Sothmere/Lantern/Vharune art loads up front (idle) so painted
     pillars/torches/lighthouse never pop in over procedural ones
   - compact collapsible HUD on phones, both orientations
   Saves/systems untouched. — Wick
   ===================================================================== */
(function(){
"use strict";
var items=new Image();items.src="assets/shared-items-hd.webp";
var shipImg=new Image();shipImg.src="assets/gullwing-hd.webp";
function ready(im){return im&&im.complete&&im.naturalWidth>0}
var CELL={chest:[0,0],chestOpen:[1,0],reliquary:[2,0],reliquaryEmpty:[3,0],
  board:[0,1],sign:[1,1],potion:[2,1],tonic:[3,1],
  herb:[0,2],gold:[1,2],shell:[2,2],gear:[3,2],
  bread:[0,3],elixir:[1,3],starfruit:[2,3],fruit:[3,3]};
function drawCell(name,cx,baseY,hTiles,opts){
  opts=opts||{};
  if(!ready(items))return false;
  var cell=CELL[name];if(!cell)return false;
  var h=hTiles*TILE,w=h;
  ctx.save();
  if(opts.alpha!=null)ctx.globalAlpha=opts.alpha;
  if(opts.hue)ctx.filter="hue-rotate("+opts.hue+"deg) saturate(1.05)";
  ctx.translate(cx*TILE,baseY*TILE);
  if(opts.rot)ctx.rotate(opts.rot);
  if(opts.flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(items,cell[0]*320,cell[1]*320,320,320,-w/2,-h,w,h);
  ctx.restore();
  return true;
}
function glowDot(x,y,r,rgba){
  var g=ctx.createRadialGradient(x,y,1,x,y,r);
  g.addColorStop(0,rgba);g.addColorStop(1,"rgba(255,255,255,0)");
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill();
}

/* ---------- chests & reliquaries: exactly one painted sprite ---------- */
var _drawChestOld=drawChest;
var ORB_HUE={tide:0,frost:18,gale:-62,umbral:72,verdant:-95,aurora:45,
  cinder:-140,tempest:-30,crown:35,prism:90,aurel:25,vesper:60};
drawChest=function(c,t){
  if(!ready(items)){ell(c.x*TILE,c.y*TILE+15,30,8,"rgba(10,30,34,.40)");return}
  var x=c.x*TILE,y=c.y*TILE;
  ell(x,y+15,30,8,"rgba(10,30,34,.40)");
  var pop=c.opened?1+Math.sin(Math.min(1,c.lidT||0)*Math.PI)*.07:1;
  if(c.loot&&c.loot.orb){
    var hue=ORB_HUE[c.loot.orb]||0;
    if(!c.opened){
      glowDot(x,y-52,58,"rgba(140,220,255,"+(.42+.14*Math.sin(t*2.6+c.x))+")");
      drawCell("reliquary",c.x,c.y+.82,2.7*pop,{hue:hue});
      for(var i=0;i<6;i++){
        if(Math.sin(t*3.2+i*2.1+c.x)>.4)
          circ(x-24+hash2(i,c.x)*48,y-92+hash2(c.x,i)*36,1.9,"rgba(255,255,255,.95)");
      }
    }else{
      glowDot(x,y-40,38,"rgba(140,220,255,.16)");
      drawCell("reliquaryEmpty",c.x,c.y+.82,2.7,{hue:hue});
    }
    return;
  }
  if(c.loot&&c.loot.heart&&!c.opened)
    glowDot(x,y-30,46,"rgba(255,205,120,"+(.34+.1*Math.sin(t*2.4))+")");
  if(c.opened)glowDot(x,y-34,44,"rgba(255,220,140,.30)");
  else if(Math.sin(t*3+c.x)>.72)circ(x+18,y-52,2.6,"#ffffff");
  drawCell(c.opened?"chestOpen":"chest",c.x,c.y+.78,2.05*pop,
    {flip:hash2(c.x,c.y)>.5,hue:(c.loot&&c.loot.heart)?14:0});
  if(c.loot&&c.loot.heart&&c.opened&&(c.lidT||0)<1){
    var lt=c.lidT||0;
    glowDot(x,y-52-lt*36,50,"rgba(255,215,140,"+(.6*(1-lt))+")");
    drawCell("gear",c.x,c.y-.5-lt*1.1,1.15,{alpha:1-lt*.85,hue:8});
  }
};

/* ---------- pickups: every kind painted, none invisible ---------- */
var _drawPickupOld=drawPickup;
var FRUIT_HUE={rimeberry:150,emberpepper:-150,stormplum:40,vaelberry:70,
  sungrape:-40,cloudberry:110,vesperberry:55,inkberry:95,proofberry:20,
  wildberry:-95,goldberry:-160,hearthapple:-170,amberplum:-130,
  dawnpear:-110,silverplum:130,opalplum:80,pearlplum:160,guestplum:-70,
  homeplum:-120,duskplum:65,lamppear:-100,warmpear:-140,tablefig:30,
  hingefig:15,eaveplum:45,mosspear:-80,rushplum:-55,brineplum:100,
  hearthplum:-145,restplum:85,sipplum:-25};
drawPickup=function(p,t){
  if(!ready(items)){ell(p.x*TILE,p.y*TILE+12,15,4.6,"rgba(20,60,40,.28)");return}
  var bob=Math.sin(t*2.8+p.ph)*.11;
  ell(p.x*TILE,p.y*TILE+12,15,4.6,"rgba(20,60,40,.28)");
  glowDot(p.x*TILE,p.y*TILE-8+bob*TILE,30,
    "rgba(255,238,190,"+(.26+.1*Math.sin(t*3+p.ph))+")");
  var name=CELL[p.kind]?p.kind:(p.kind==="starfruit"?"starfruit":"fruit");
  var h=p.kind==="gear"?1.05:p.kind==="shell"?1.15:1.3;
  drawCell(name,p.x,p.y+.52+bob,h,
    {hue:FRUIT_HUE[p.kind]||0,rot:p.kind==="gear"?Math.sin(t*1.6+p.ph)*.22:0});
};

/* ---------- boards & signposts ---------- */
var _drawSignOld=drawSign;
drawSign=function(s){
  if(!ready(items)){shadow(s.x+.5,s.y+1.02,.5);return}
  var isBoard=/board/i.test(s.name||"");
  shadow(s.x+.5,s.y+1.02,.5);
  drawCell(isBoard?"board":"sign",s.x+.5,s.y+1.06,isBoard?2.5:2.35,
    {flip:hash2(s.x,s.y)>.5&&!isBoard});
};
/* trade boards: interact points that had no board prop at all */
var TRADE_BOARDS=[[64.5,60.5],[53.5,110.5],[86.5,111.5],[126.5,55.5],
  [120.5,27.5],[110.5,15.5],[132.5,14.5],[128.5,40.5],[68.5,71.5],
  [32.5,61.5],[58.5,82.5],[104.5,78.5],[6.5,97.5]];
var _extraPropsOld=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraPropsOld)_extraPropsOld(add,vis,t);
  if(P.map!=="world"||!ready(items))return;
  TRADE_BOARDS.forEach(function(b){
    if(!vis(b[0],b[1]))return;
    var bt=worldTiles[Math.floor(b[1])]&&worldTiles[Math.floor(b[1])][Math.floor(b[0])];
    var bl=worldTiles[Math.floor(b[1])]&&worldTiles[Math.floor(b[1])][Math.floor(b[0]-1)];
    var br2=worldTiles[Math.floor(b[1])]&&worldTiles[Math.floor(b[1])][Math.floor(b[0]+1)];
    if(bt===T.SEA||bt===T.SHALLOW||bl===T.SEA||bl===T.SHALLOW||
       br2===T.SEA||br2===T.SHALLOW)return; /* boards stand on land, never in water */
    if(window.__boardHidden&&__boardHidden(b[0],b[1]))return; /* nor for unrisen shores */
    add(b[1]+.4,function(){
      shadow(b[0],b[1]+.42,.52);
      drawCell("board",b[0],b[1]+.46,2.5,{});
    });
  });
};

/* ---------- menu item icons from the same painted sheet ---------- */
var _iconSVGOld=iconSVG;
iconSVG=function(kind,color){
  var cell=CELL[kind];
  if(!cell)return _iconSVGOld(kind,color);
  return '<span class="paintIcon" aria-hidden="true" style="background-position:'+
    (cell[0]*33.333)+'% '+(cell[1]*33.333)+'%"></span>';
};

/* ---------- the Gullwing, painted & dynamic ---------- */
function customIdx(cat){
  try{return (window.LEVIATHAN&&LEVIATHAN.customSel)?LEVIATHAN.customSel(cat):0}
  catch(e){return 0}
}
var _drawShipOld=drawShip;
drawShip=function(t){
  if(!ready(shipImg)){
    ell(ship.x*TILE,ship.y*TILE+18,54,17,"rgba(16,70,100,.30)");return;
  }
  var x=ship.x*TILE,y=ship.y*TILE;
  /* wake / moored ripples */
  if(P.mode==="sail"&&Math.abs(ship.speed)>.4){
    var back=ship.heading+Math.PI;
    for(var i=0;i<16;i++){
      var d=30+i*13,spread=7+i*3.6;
      var wx=x+Math.cos(back)*d,wy=y+Math.sin(back)*d+8;
      var a=.5*(1-i/16)*clamp(Math.abs(ship.speed)/3,0,1);
      ell(wx+Math.cos(back+1.57)*spread*.6,wy+Math.sin(back+1.57)*spread*.6,
        9+i*1.6,4.4+i*.7,"rgba(255,255,255,"+a+")");
      ell(wx-Math.cos(back+1.57)*spread*.6,wy-Math.sin(back+1.57)*spread*.6,
        9+i*1.6,4.4+i*.7,"rgba(255,255,255,"+a+")");
      if(i<5)ell(wx,wy,13-i*1.6,6-i*.7,"rgba(240,252,255,"+(a+.18)+")");
    }
    var bx=x+Math.cos(ship.heading)*56,by=y+Math.sin(ship.heading)*56+8;
    ell(bx,by,18,7,"rgba(255,255,255,.75)");
    ell(bx+Math.cos(ship.heading+1.57)*15,by+Math.sin(ship.heading+1.57)*15,11,5,"rgba(255,255,255,.55)");
    ell(bx-Math.cos(ship.heading+1.57)*15,by-Math.sin(ship.heading+1.57)*15,11,5,"rgba(255,255,255,.55)");
  }else if(P.map==="world"){
    ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=2.2;
    for(var r2=0;r2<2;r2++){
      var ph=((t*.24+r2*.5)%1);
      ctx.globalAlpha=.5*(1-ph);
      ctx.beginPath();ctx.ellipse(x,y+20,54+ph*36,18+ph*11,0,0,6.283);ctx.stroke();
      ctx.globalAlpha=1;
    }
  }
  ell(x,y+18,54,17,"rgba(16,70,100,.30)");
  var hull=customIdx("hull"),sail=customIdx("sail"),lantern=customIdx("lantern");
  var cellX=hull===1?1:0,cellY=hull===2?1:0;
  var S=114,bobY=Math.sin(t*1.4)*2.2,roll=Math.sin(t*1.1)*.012;
  ctx.save();ctx.translate(x,y+bobY);ctx.rotate(ship.heading+Math.PI/2+roll);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(shipImg,cellX*640,cellY*640,640,640,-S/2,-S/2,S,S);
  ctx.scale(.88,.88); /* fittings match the painted hull */
  /* sail re-cut: tint the painted sail panel */
  if(sail===1||sail===2){
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-6,-42);ctx.lineTo(40,-46);ctx.quadraticCurveTo(44,-28,42,-14);
    ctx.lineTo(-4,-16);ctx.closePath();ctx.clip();
    ctx.globalCompositeOperation="multiply";
    ctx.fillStyle=sail===1?"#8aa8cc":"#d86a76";
    ctx.fillRect(-8,-50,56,40);
    ctx.globalCompositeOperation="source-over";
    ctx.globalAlpha=.35;
    ctx.fillStyle=sail===1?"#5a7aa8":"#c83a4a";
    ctx.fillRect(-8,-50,56,40);
    ctx.restore();
    if(sail===2){circ(17,-29,4.4,"#fff3d0");circ(17,-29,2.2,"#c83a4a")}
  }
  /* refit fittings over the painted hull */
  if(P.shipTier>=1){ /* storm lantern array */
    [-21,21].forEach(function(lx){
      glowDot(lx,-44,26,"rgba(255,233,168,.55)");
      R(lx-3,-50,6,9,"#6e5326");circ(lx,-45.5,3.4,"#fff3c8");
    });
  }
  if(P.shipTier>=2){ /* long-range fuel tanks */
    [-1,1].forEach(function(side){
      var gr=ctx.createLinearGradient(side*16,0,side*30,0);
      gr.addColorStop(0,"#8a5a2e");gr.addColorStop(.5,"#d89a58");gr.addColorStop(1,"#7a4a24");
      ctx.fillStyle=gr;
      ctx.beginPath();ctx.ellipse(side*23,36,7,15,0,0,6.283);ctx.fill();
      ctx.strokeStyle="#5e3a1c";ctx.lineWidth=1.8;ctx.stroke();
      ell(side*23,24,7,4,"#e8b878");
    });
  }
  if(P.shipTier>=3){ /* Mk II brass boiler ring round the stack */
    ctx.strokeStyle="#c8983a";ctx.lineWidth=4.5;
    ctx.beginPath();ctx.arc(-1,14,10.5,0,6.283);ctx.stroke();
    ctx.strokeStyle="#ffe9a8";ctx.lineWidth=1.6;
    ctx.beginPath();ctx.arc(-1,14,13,0,6.283);ctx.stroke();
    R(-14,0,28,4.5,"#c8983a");
  }
  /* lantern glass colour */
  var lc=lantern===1?"138,245,200":lantern===2?"242,138,74":"255,233,168";
  [[0,-70],[-21,-45],[21,-45]].forEach(function(p,idx){
    if(idx>0&&P.shipTier<1&&!lantern)return;
    glowDot(p[0],p[1],lantern?34:24,"rgba("+lc+","+(lantern?.65:.4)+")");
    circ(p[0],p[1],3.6,lantern===1?"#c8ffe8":lantern===2?"#ffd8a8":"#fff3c8");
  });
  ctx.restore();
};
/* painted rowboats at the quay */
window.__paintedRowboat=function(x,y,t,flip,hull){
  if(!ready(shipImg))return false;
  var bobY=Math.sin(t*1.7+x)*2.4,tilt=Math.sin(t*1.3+x*2)*.045;
  ell(x*TILE,y*TILE+13,46,12,"rgba(16,70,100,.32)");
  ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(x*TILE,y*TILE+14,48+Math.sin(t*2+x)*4,13,0,0,6.283);ctx.stroke();
  ctx.save();ctx.translate(x*TILE,y*TILE+bobY);ctx.rotate(tilt);
  if(flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  var W=98;
  ctx.drawImage(shipImg,640,640,640,640,-W/2,-W/2,W,W);
  ctx.restore();
  return true;
};

/* ---------- biome art up front: no procedural pop-in ---------- */
function loadBiomeArt(){
  if(window.__hdSothmere&&__hdSothmere.load)__hdSothmere.load();
  if(window.__lanternBiome&&__lanternBiome.load)__lanternBiome.load();
  if(window.__vharuneBiome&&__vharuneBiome.load)__vharuneBiome.load();
  if(window.__hollowBiome&&__hollowBiome.load)__hollowBiome.load();
}
if(window.requestIdleCallback)requestIdleCallback(loadBiomeArt,{timeout:2500});
else setTimeout(loadBiomeArt,600);

/* ---------- collapsible status on phones ---------- */
setInterval(function(){
  var st=document.getElementById("status");
  if(st&&!st.__hudToggle){
    st.__hudToggle=true;
    st.title="Tap to collapse";
    st.addEventListener("click",function(){st.classList.toggle("hudMin")});
  }
},800);

window.__hdShared={version:"hd-shared-1",
  state:function(){return{items:ready(items),ship:ready(shipImg),
    hull:customIdx("hull"),sail:customIdx("sail"),lantern:customIdx("lantern"),
    tier:P.shipTier}}};
if(window.LEVIATHAN)LEVIATHAN.hdShared=window.__hdShared;
})();
