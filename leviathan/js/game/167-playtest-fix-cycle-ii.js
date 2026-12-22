/* =====================================================================
   WICK — PLAYTEST FIX CYCLE II (Mike's collect-then-send batch)
   No new shore. Early route first: Gulvane, Sothmere, Lantern Rock,
   Vharune, and the water between them.
   - SPACING: camera pulled back, Lantern Rock and Sothmere rims grown
     into open water, Gulvane dressing thinned, paths kept clear
   - WHAT YOU SEE IS WHAT COLLIDES: building facades narrowed to their
     footprints (Salt & Remedy included), north road ends at a real
     overlook, boards/chests never stand in water, verse-shore caches
     stay below with their shore until it rises
   - OLD ART SWEEP: every regatta/ladder/trade board painted, fitting
     bench, quay railings and beach shade repainted, Gullwing drawn
     over the quay clutter while underway
   - TOWN LIFE: gloomwings back to the high pines, crabs to the shore
   - MOVEMENT: run roughly halved, followers matched
   - GATING: dark water warns before it pushes — gradient, current
     streaks, Wren's voice, and a turn-back choice; no hard wall
   - DUNGEONS: Undercroft / Tide Caves / Sunken Choir / Root Hollow
     get their own palette, floor grammar, foe variants and ambience
   Saves, gates, docks and chest indices untouched. — Wick
   ===================================================================== */
(function(){
"use strict";
var PF={version:"playtest-fix-2",assets:{}};
window.__playtestFix=PF;
if(window.LEVIATHAN)LEVIATHAN.playtestFix=PF;

function loadImg(key,src){
  var im=new Image();
  im.onload=function(){PF.assets[key]=true};
  im.onerror=function(){PF.assets[key]="failed"};
  im.src=src;return im;
}
var imgBuildings=loadImg("buildings","assets/gulvane-buildings-hd.webp");
var imgProps=loadImg("props","assets/gulvane-props-hd.webp");
var imgLantern=loadImg("lantern","assets/lantern-props-hd.webp");
var imgItems=loadImg("items","assets/shared-items-hd.webp");
var imgSoth=loadImg("sothmere","assets/sothmere-props-hd.webp");
function ready(im){return im&&im.complete&&im.naturalWidth>0}
function tileAt(x,y){
  var tx=Math.floor(x),ty=Math.floor(y);
  if(tx<0||ty<0||tx>=MW||ty>=MH)return null;
  return worldTiles[ty][tx];
}
function isWater(x,y){var t=tileAt(x,y);return t===T.SEA||t===T.SHALLOW||t===null}

/* ================= SPACING: grow the early isles into open water ==== */
(function growEarlyIsles(){
  function grow(cx,cy,rx,ry,x0,x1,y0,y1){
    for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){
      if(!worldTiles[y]||worldTiles[y][x]==null)continue;
      var ex=(x+.5-cx)/rx,ey=(y+.5-cy)/ry,ed=ex*ex+ey*ey;
      var t=worldTiles[y][x];
      if(ed<1&&(t===T.SEA||t===T.SHALLOW)){
        worldTiles[y][x]=ed<.82?T.IGRASS:T.ISAND;
        worldSolid[y][x]=false;
      }else if(ed>=1&&ed<1.16&&t===T.SEA){
        worldTiles[y][x]=T.SHALLOW;worldSolid[y][x]=true;
      }
    }
  }
  grow(96,67.5,10.6,8.4,84,108,57,78);
  grow(25,85,18.6,14.6,5,44,69,101);
  for(var y=65;y<=77;y++){worldTiles[y][22]=T.SHALLOW;worldSolid[y][22]=true}
  for(var x=10;x<=23;x++){worldTiles[75][x]=T.SHALLOW;worldSolid[75][x]=true}
  LANDINGS.forEach(function(sp){
    if(sp.x<-100||sp.x>112||sp.y>104)return;
    var tx=Math.floor(sp.x),ty=Math.floor(sp.y);
    if(worldTiles[ty]&&worldTiles[ty][tx]!=null&&
       worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW)
      worldSolid[ty][tx]=false;
  });
})();

/* ================= BUILDINGS: facade = footprint =================== */
var BUILDING_CELL={"DROWNED BELL INN":[0,0],"SALT & REMEDY":[1,0],
  "ARMS & ARMOR":[2,0],"THE NINTH TIDE":[0,1],"VANE STEAMWORKS":[1,1],
  "VHARUNE BELL FOUNDRY":[1,1],"SEFRA'S STORES":[1,0]};
var houseHues=[0,42,-38,80,-72,120,26,-110];
var tintCache={};
function buildingSprite(b){
  if(!ready(imgBuildings))return null;
  var cell=BUILDING_CELL[b.sign]||[2,1];
  var hue=b.sign?0:houseHues[Math.abs(b.x*3+b.y)%houseHues.length];
  if(b.sign==="VHARUNE BELL FOUNDRY")hue=-24;
  if(b.sign==="SEFRA'S STORES")hue=34;
  var key=cell[0]+"_"+cell[1]+"_"+hue;
  if(tintCache[key])return tintCache[key];
  var cw=imgBuildings.naturalWidth/3,ch=imgBuildings.naturalHeight/2;
  var c=document.createElement("canvas");c.width=cw;c.height=ch;
  var g=c.getContext("2d");
  if(hue)g.filter="hue-rotate("+hue+"deg) saturate(1.02)";
  g.drawImage(imgBuildings,cell[0]*cw,cell[1]*ch,cw,ch,0,0,cw,ch);
  tintCache[key]=c;return c;
}
var _drawBuildingPrev=drawBuilding;
drawBuilding=function(b,t){
  var spr=buildingSprite(b);
  if(!spr){_drawBuildingPrev(b,t);return}
  var cx=(b.x+b.w/2)*TILE,baseY=(b.y+b.h+.34)*TILE;
  var w=(b.w+1.1)*TILE,h=w*spr.height/spr.width;
  ell(cx,baseY-3,w*.46,13,"rgba(24,58,44,.28)");
  var behind=P.map==="world"&&P.mode==="foot"&&P.y<b.y+b.h-.1&&
             P.y>b.y-3.2&&P.x>b.x-1&&P.x<b.x+b.w+1;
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
  if(smokeAt)for(var i=0;i<5;i++){
    var ph=((t*.16+i/5+hash2(b.x,b.y))%1);
    ctx.globalAlpha=.32*(1-ph);
    circ(smokeAt[0]+ph*24+Math.sin(t*1.3+i*2)*3,smokeAt[1]-ph*50,
         4+ph*10,b.workshop?"#eef4f2":"#f4f6f8");
    ctx.globalAlpha=1;
  }
  if(b.tower){
    var gr=ctx.createRadialGradient(cx-w*.02,baseY-h*.985,2,cx-w*.02,baseY-h*.985,46);
    gr.addColorStop(0,"rgba(200,180,255,.75)");gr.addColorStop(1,"rgba(200,180,255,0)");
    ctx.fillStyle=gr;ctx.beginPath();
    ctx.arc(cx-w*.02,baseY-h*.985,46,0,6.283);ctx.fill();
  }
  if(b.sign){
    var label=b.sign,fs=14.5;
    ctx.font="800 "+fs+"px Cinzel,serif";
    while(ctx.measureText(label).width>Math.min(196,w*.72)&&fs>9){
      fs-=.8;ctx.font="800 "+fs+"px Cinzel,serif";
    }
    var sw=ctx.measureText(label).width+34,sh=29;
    var sx=cx-sw/2,sy=baseY-104;
    ctx.strokeStyle="#3a2c1e";ctx.lineWidth=3.2;ctx.lineCap="round";
    [-1,1].forEach(function(side){
      ctx.beginPath();
      ctx.moveTo(cx+side*(sw/2-13),sy+2);
      ctx.lineTo(cx+side*(sw/2-13),sy-11);ctx.stroke();
      circ(cx+side*(sw/2-13),sy-12,3,"#c8983a");
    });
    R(sx+3,sy+4,sw,sh,"rgba(30,20,12,.32)");
    R(sx-3,sy-3,sw+6,sh+6,"#4a3423");
    R(sx,sy,sw,sh,b.signBg||"#5e4630");
    ctx.strokeStyle="#f2cd72";ctx.lineWidth=2;
    ctx.strokeRect(sx+3.5,sy+3.5,sw-7,sh-7);
    ctx.fillStyle="#fff3d0";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(label,cx,sy+sh/2+1);
  }
};

/* ================= NORTH ROAD: a real overlook ===================== */
(function northOverlook(){
  var x,y;
  for(y=2;y<=5;y++)for(x=40;x<=50;x++){
    var d=Math.hypot(x-45,y-4.6);
    if(d<5.4&&worldTiles[y]&&worldTiles[y][x]!=null){
      worldTiles[y][x]=(x>=43&&x<=46)?T.DIRT:T.PLAZA;
      worldSolid[y][x]=false;
    }
  }
  for(x=40;x<=50;x++){worldTiles[1][x]=T.HILL;worldSolid[1][x]=true}
  worldSolid[2][44]=worldSolid[2][45]=worldSolid[2][46]=true;
  [40,41,42,48,49,50].forEach(function(fx){worldSolid[3][fx]=true});
  [40,50].forEach(function(fx){worldSolid[4][fx]=true;worldSolid[5][fx]=true});
  var sign=SIGNS.filter(function(s){return s.name==="North Road Gate"})[0];
  if(sign)sign.lines=[
    "NORTH ROAD — WHISPERWOOD WEST AND EAST, THE OVERLOOK ABOVE",
    "Pinewatch camp and the Root Hollow lie west along the tree line; the Eastwood markers east. Straight on, the road climbs to the harbor overlook and the old listening cave — sealed, mostly, and humming in G on still mornings.",
    "— The watch. Mind the gloomwings in the high pines; they keep to the trees if you keep to the road."];
  staticInteract.push({map:"world",x:45.5,y:3.6,r:2.3,
    label:"Look out over Gulvane Harbor",verb:"LOOK",fn:function(){
      var first=!(P.q&&P.q.scenes&&P.q.scenes.overlook);
      if(first&&P.q&&P.q.scenes){P.q.scenes.overlook=true;gainXp(8,P.x,P.y)}
      showDialogue("The Harbor Overlook",[
        "The whole town in one frame: inn roof, market bunting, the Steamworks chimney, and beyond the pier the Gullwing riding at her mooring, patient as a held breath. Southwest, Sothmere's stones. East, the Lantern Rock light, turning even by day.",
        "Behind you, the listening cave breathes cool air through its sealed mouth — and under the birdsong, very faint, the note the whole coast keeps. G.",
        "Wren leans on the fence. \"North road goes somewhere after all, captain. It goes up.\""]);
    }});
  staticInteract.push({map:"world",x:45.5,y:2.6,r:1.9,
    label:"Listen at the sealed cave mouth",verb:"LISTEN",fn:function(){
      showDialogue("The Listening Cave",[
        "Stone, moss, and a seam of darkness where the hill was closed up a long time ago. Cool air sighs out of it, smelling of rain that fell before the town had a name.",
        "Pressed close, you can hear it: one low note, patient as tide. Whatever the deep is, it was listening here first."]);
    }});
})();
drawGate=function(){
  var x=45*TILE,y=6.4*TILE;
  [-2.4,2.4].forEach(function(off){
    ell(x+off*TILE,y+4,17,5,"rgba(20,60,40,.3)");
    R(x+off*TILE-13,y-54,26,58,"#9aa6ae");R(x+off*TILE-13,y-54,9,58,"#bcc6ce");
    R(x+off*TILE-17,y-64,34,12,"#7e8a94");R(x+off*TILE-17,y-64,34,4,"#a8b4bc");
    circ(x+off*TILE,y-40,4.6,"#ffe9a8");
    ctx.strokeStyle="#6e7a84";ctx.lineWidth=2;
    ctx.strokeRect(x+off*TILE-13,y-54,26,58);
  });
  R(x-2.4*TILE,y-80,4.8*TILE,15,"#6e4a2c");
  R(x-2.4*TILE,y-80,4.8*TILE,4,"#8a6238");
  var label="NORTH ROAD";
  ctx.font="800 13px Cinzel,serif";
  var sw=ctx.measureText(label).width+30;
  R(x-sw/2-3,y-102,sw+6,27,"#4a3423");
  R(x-sw/2,y-99,sw,21,"#2e4a3a");
  ctx.strokeStyle="#f2cd72";ctx.lineWidth=1.8;
  ctx.strokeRect(x-sw/2+3,y-96,sw-6,15);
  ctx.fillStyle="#fff3d0";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(label,x,y-88);
  ctx.strokeStyle="#3a2c1e";ctx.lineWidth=3;ctx.lineCap="round";
  [-1,1].forEach(function(side){
    ctx.beginPath();
    ctx.moveTo(x+side*(sw/2-10),y-75);ctx.lineTo(x+side*(sw/2-10),y-65);ctx.stroke();
  });
};

/* ================= TOWN LIFE: bats to pines, crabs to shore ======= */
(function townLife(){
  enemies.forEach(function(e){
    if(e.map!=="world"||e.x<-100)return;
    if(e.kind==="gloomwing"&&e.homeY<10){
      var spots=[[92,4],[100,5],[72,4]];
      var s=spots[Math.abs(Math.round(e.homeX))%spots.length];
      e.x=e.homeX=s[0]+.5;e.y=e.homeY=s[1]+.5;
    }
    if(e.type==="tideclamp"&&!e.kind){
      if(Math.abs(e.homeX-35.5)<1&&Math.abs(e.homeY-85.5)<1){
        e.x=e.homeX=36.5;e.y=e.homeY=93.5;
      }
      if(Math.abs(e.homeX-17.5)<1&&Math.abs(e.homeY-81.5)<1){
        e.x=e.homeX=13.5;e.y=e.homeY=87.5;
      }
    }
  });
})();

/* ================= BOARDS: painted, land only ===================== */
function drawPaintedBoard(x,y,t,word){
  if(P.map!=="world")return;
  if(isWater(x,y))return;
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+7,21,6,"rgba(20,50,40,.3)");
  if(ready(imgItems)){
    ctx.save();ctx.imageSmoothingEnabled=true;
    ctx.drawImage(imgItems,0,320,320,320,bx-36,by-72,72,72);
    ctx.restore();
  }else{
    R(bx-3,by-30,6,36,"#6e4a2c");R(bx-24,by-58,48,32,"#7a5a3a");
    R(bx-20,by-54,40,24,"#f2e4c8");
  }
  if(word){
    ctx.font="800 10.5px 'Alegreya Sans',sans-serif";
    var w=ctx.measureText(word).width+16;
    R(bx-w/2,by-16,w,15,"#4a3423");
    R(bx-w/2+2,by-14,w-4,11,"#2e5a6e");
    ctx.fillStyle="#fff3d0";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(word,bx,by-8);
  }
}
["drawTournBoard","drawLadderBoard","drawTradeBoard7"].forEach(function(n){
  if(typeof window[n]==="function")
    window[n]=function(x,y,t){drawPaintedBoard(x,y,t,
      n==="drawTournBoard"?"TOURNAMENT":n==="drawLadderBoard"?"LADDER":"TRADE")};
});
for(var bi=8;bi<=40;bi++)(function(n){
  if(typeof window[n]==="function")
    window[n]=function(x,y,t,word){drawPaintedBoard(x,y,t,word)};
})("drawBoard"+bi);

/* ============ CHESTS / PICKUPS / SIGNS: never in the water ======== */
var VERSE_CACHE=/^(Home|Terrace|Orchard|Lagoon|Mirror|Starfall|Return|Kettle|Table|Latch|Porch|Step|Mat|Hook|Dry|Chair|Cup|Rimewatch|Kilnwatch|Galehaven|Vaelmere|Saltglass|Meadow) cache$/;
function nearestShore(x,y){
  var best=null,bd=1e9;
  (window.__SHORES||[]).forEach(function(sh){
    var d=dist(x,y,sh.x,sh.y);
    if(d<bd){bd=d;best=sh}
  });
  return bd<16?best:null;
}
function auditFloating(){
  var hidden=0;
  chests.forEach(function(c){
    if(c.map!=="world")return;
    if(c._pfX==null&&c.x>-100){c._pfX=c.x;c._pfY=c.y}
    if(c._pfX==null)return;
    var shore=VERSE_CACHE.test(c.label||"")?nearestShore(c._pfX,c._pfY):null;
    var below=shore&&window.__shoreUp&&!__shoreUp(shore.id);
    var wet=isWater(c._pfX,c._pfY);
    if(below||wet){
      if(c.x>-100){c.x-=1000;c.y-=1000}
      hidden++;
    }else if(c.x<-100){c.x=c._pfX;c.y=c._pfY}
  });
  pickups.forEach(function(p){
    if(p.map!=="world")return;
    if(p._pfX==null&&p.x>-100){p._pfX=p.x;p._pfY=p.y}
    if(p._pfX==null)return;
    if(isWater(p._pfX,p._pfY)){
      if(p.x>-100){p.x-=1000;p.y-=1000}
      hidden++;
    }else if(p.x<-100){p.x=p._pfX;p.y=p._pfY}
  });
  SIGNS.forEach(function(s){
    if(s._pfX==null&&s.x>-100){s._pfX=s.x;s._pfY=s.y}
    if(s._pfX==null)return;
    if(isWater(s._pfX+.5,s._pfY+.5)){
      if(s.x>-100){s.x-=1000;s.y-=1000}
      hidden++;
    }else if(s.x<-100){s.x=s._pfX;s.y=s._pfY}
  });
  PF.hiddenFloating=hidden;
  return hidden;
}
auditFloating();
setInterval(auditFloating,900);
(function homeCache(){
  chests.forEach(function(c){
    if(c.label==="Home cache")c.label="Threshold cache";
  });
  var exists=SIGNS.some(function(s){return s.name==="Sunset Strait Marker"});
  if(!exists){
    SIGNS.push({x:23,y:76,name:"Sunset Strait Marker",lines:[
      "THE SUNSET STRAIT",
      "West across the shallows lies Homemere, the welcomed-home shore — inn, thresholdwright, and a cache kept for crews the deep has answered many times. The strait is shallow, the current is not: no walking it, whatever the tide pretends.",
      "Sail west when your chart says so. Until then, the cache keeps."]});
    worldSolid[76][23]=true;
  }
})();

/* ================= PAINTED BENCH / QUAY / BEACH ==================== */
function drawCellFrom(im,cell,cx,baseY,hTiles,flip){
  if(!ready(im))return false;
  var h=hTiles*TILE;
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.translate(cx*TILE,baseY*TILE);
  if(flip)ctx.scale(-1,1);
  ctx.drawImage(im,cell[0]*320,cell[1]*320,320,320,-h/2,-h,h,h);
  ctx.restore();return true;
}
window.__drawFittingBench=function(t){
  if(dist(P.x,P.y,75.5,44.5)>26)return;
  var bx=75.5*TILE,by=44.5*TILE;
  ell(bx,by+10,36,8,"rgba(20,50,40,.3)");
  if(!drawCellFrom(imgLantern,[0,1],75.5,45.1,2.1,false)){
    R(bx-30,by-10,60,9,"#8a6a4a");R(bx-25,by-1,7,13,"#6e5238");
    R(bx+18,by-1,7,13,"#6e5238");
  }
  [["#c83a4a",-20],["#5a7aa8",-7],["#8af5c8",6],["#f2cd72",19]].forEach(function(s,i){
    var sx=bx+s[1],sy=by-26+Math.sin(t*2+i)*1.2;
    R(sx-6,sy-7,12,14,s[0]);
    R(sx-6,sy-7,12,3,"rgba(255,255,255,.45)");
    ctx.strokeStyle="rgba(60,40,20,.7)";ctx.lineWidth=1.4;
    ctx.strokeRect(sx-6,sy-7,12,14);
  });
  if(ready(imgItems)){
    ctx.save();ctx.imageSmoothingEnabled=true;
    ctx.drawImage(imgItems,960,640,320,320,bx+22,by-38,34,34);
    ctx.restore();
  }
  ctx.font="800 10.5px 'Alegreya Sans',sans-serif";
  var label="FITTING BENCH",w=ctx.measureText(label).width+18;
  R(bx-w/2,by-58,w,16,"#4a3423");R(bx-w/2+2,by-56,w-4,12,"#5e4630");
  ctx.fillStyle="#fff3d0";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(label,bx,by-49.5);
};
window.__drawQuayRail=function(t){
  /* ropes first, posts over them: a straight pale line through the
     post centres read as a seam splitting the dock. Darker rope,
     bowed outward between posts, occluded by the posts themselves. */
  [61.7,66.3].forEach(function(px){
    var bow=px<64?-5:5;
    ctx.strokeStyle="rgba(122,90,58,.95)";ctx.lineWidth=2.2;
    ctx.lineCap="round";
    for(var py=51;py<59.6;py+=2.4){
      ctx.beginPath();
      ctx.moveTo(px*TILE,(py-.35)*TILE);
      ctx.quadraticCurveTo(px*TILE+bow,(py+.85)*TILE,px*TILE,(py+2.05)*TILE);
      ctx.stroke();
    }
    for(py=51;py<62;py+=2.4){
      if(!drawCellFrom(imgLantern,[3,0],px,py+.7,1.55,false)){
        var X=px*TILE,Y=py*TILE;
        R(X-4.4,Y-17,8.8,21,"#7a5234");R(X-5.4,Y-20,10.8,5,"#96754c");
      }
    }
  });
};
window.__drawBeachShade=function(t){
  [[24.5,50.6,"#e0654f"],[70.5,50.9,"#2a9d8f"],[38.5,53.4,"#f2cd72"]]
  .forEach(function(u,ui){
    var X=u[0]*TILE,Y=u[1]*TILE,sway=Math.sin(t*1.4+ui*2)*2;
    ell(X+8,Y+17,36,9,"rgba(160,120,70,.32)");
    ctx.save();ctx.translate(X-2,Y+13);ctx.rotate(ui%2?.16:-.12);
    for(var i=0;i<5;i++)R(-21+i*9,-8,9,16,i%2?"#fff6e0":(ui%2?"#7ac8dc":"#ff9ec0"));
    ctx.strokeStyle="rgba(140,100,60,.55)";ctx.lineWidth=1.4;
    ctx.strokeRect(-21,-8,45,16);ctx.restore();
    ctx.strokeStyle="#8a6a44";ctx.lineWidth=3.6;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(X,Y+14);ctx.lineTo(X+7+sway,Y-32);ctx.stroke();
    for(var s2=0;s2<8;s2++){
      var a0=Math.PI+s2*Math.PI/8,a1=Math.PI+(s2+1)*Math.PI/8;
      var gr=ctx.createRadialGradient(X+7+sway,Y-36,4,X+7+sway,Y-28,42);
      gr.addColorStop(0,s2%2?u[2]:"#fff6e0");
      gr.addColorStop(1,s2%2?"rgba(90,40,30,.55)":"rgba(190,160,110,.55)");
      ctx.fillStyle=gr;ctx.beginPath();
      ctx.moveTo(X+7+sway,Y-36);
      ctx.arc(X+7+sway,Y-28,40,a0,a1);
      ctx.quadraticCurveTo(
        X+7+sway+Math.cos((a0+a1)/2)*34,Y-28+Math.sin((a0+a1)/2)*34+5,
        X+7+sway+Math.cos(a1)*40,Y-28+Math.sin(a1)*40);
      ctx.closePath();ctx.fill();
    }
    circ(X+7+sway,Y-38,3.6,"#c8983a");
  });
};

/* ================= OVERLOOK DRESSING (y-sorted) ==================== */
var _extraPropsPrev=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraPropsPrev)_extraPropsPrev(add,vis,t);
  if(P.map!=="world")return;
  if(vis(45,4)){
    add(3.4,function(){
      if(!drawCellFrom(imgSoth,[3,0],45.5,3.35,3.4,false)){
        ell(45.5*TILE,2.6*TILE,42,30,"#5e6878");
        ell(45.5*TILE,2.75*TILE,26,20,"#14202c");
      }
    });
    [40.5,41.5,42.5,48.5,49.5,50.5].forEach(function(fx){
      add(3.6,function(){drawCellFrom(imgProps,[0,2],fx,3.65,1.35,false)});
    });
    add(4.6,function(){
      var X=47.6*TILE,Y=4.55*TILE;
      ell(X,Y+4,15,4.4,"rgba(20,50,40,.3)");
      ctx.strokeStyle="#5e4630";ctx.lineWidth=3;ctx.lineCap="round";
      [[-9,12],[0,13],[9,12]].forEach(function(o){
        ctx.beginPath();ctx.moveTo(X,Y-12);ctx.lineTo(X+o[0],Y+o[1]);ctx.stroke();
      });
      ctx.save();ctx.translate(X,Y-16);ctx.rotate(.5);
      R(-4,-26,8,30,"#8a6238");R(-5,-30,10,7,"#c8983a");R(-3,2,6,6,"#3a4a5e");
      ctx.restore();
    });
  }
};

/* ================= DUNGEON DIFFERENTIATION ========================= */
(function dungeonVariants(){
  var variant={
    tidecave:{crab:"poolclamp",wraith:"lampwraith"},
    grotto:{crab:"bellclamp",wraith:"choirwraith"},
    root:{crab:"rootclamp",wraith:"gloomwing"}
  };
  enemies.forEach(function(e){
    var v=variant[e.map];
    if(v&&!e.kind)e.kind=e.type==="wraith"?v.wraith:v.crab;
    if(e.map==="dungeon"&&!e.kind)e.kind=e.type==="wraith"?"brinewraith":"underclamp";
  });
  function stampMap(map,x,y,w,h,v,solid){
    var m=MAPS[map];if(!m)return;
    for(var j=y;j<y+h;j++)for(var i=x;i<x+w;i++)
      if(m.tiles[j]&&m.tiles[j][i]!=null){
        m.tiles[j][i]=v;if(solid!=null)m.solid[j][i]=solid;
      }
  }
  stampMap("tidecave",13,21,6,1,T.DWATER,true);
  stampMap("tidecave",21,21,6,1,T.DWATER,true);
  stampMap("tidecave",19,21,2,1,T.BRIDGE,false);
  stampMap("grotto",16,16,1,1,T.DFLOOR,true);
  stampMap("grotto",27,16,1,1,T.DFLOOR,true);
  if(MAPS.grotto&&MAPS.grotto.pillars)MAPS.grotto.pillars.push([16,16],[27,16]);
  stampMap("root",5,12,3,1,T.DWATER,true);
  stampMap("root",36,12,3,1,T.DWATER,true);
  stampMap("dungeon",5,14,3,1,T.DWATER,true);
  stampMap("dungeon",40,14,3,1,T.DWATER,true);
})();
var VARIANT_HUE={poolclamp:38,lampwraith:52,bellclamp:-32,choirwraith:-58,
  rootclamp:74,underclamp:0,brinewraith:0};
var _drawTideclampPrev=drawTideclamp,_drawWraithPrev=drawWraith;
drawTideclamp=function(e,t){
  var hue=VARIANT_HUE[e.kind]||0;
  if(hue&&!window.__perfDegraded){ctx.save();ctx.filter="hue-rotate("+hue+"deg) saturate(1.12)"}
  _drawTideclampPrev(e,t);
  if(hue&&!window.__perfDegraded)ctx.restore();
};
drawWraith=function(e,t){
  var hue=VARIANT_HUE[e.kind]||0;
  if(hue&&!window.__perfDegraded){ctx.save();ctx.filter="hue-rotate("+hue+"deg) saturate(1.15)"}
  _drawWraithPrev(e,t);
  if(hue&&!window.__perfDegraded)ctx.restore();
};
var _updateEnemiesPrev=updateEnemies;
updateEnemies=function(dt){
  var before=enemies.map(function(e){return{x:e.x,y:e.y}});
  _updateEnemiesPrev(dt);
  enemies.forEach(function(e,i){
    if(e.map!==P.map||e.dead>0)return;
    var mul={poolclamp:1.38,bellclamp:.78,choirwraith:1.3,
             lampwraith:.85,rootclamp:1.15}[e.kind];
    if(!mul)return;
    var nx=before[i].x+(e.x-before[i].x)*mul;
    var ny=before[i].y+(e.y-before[i].y)*mul;
    if(!tileSolid(e.map,Math.floor(nx),Math.floor(e.y)))e.x=nx;
    if(!tileSolid(e.map,Math.floor(e.x),Math.floor(ny)))e.y=ny;
  });
};

/* ================= GATING: warn, push, offer the turn ============= */
var gateState={warnedAt:0,choiceAt:0,line:0};
var WREN_GATE_LINES=[
  "Wren, at the rail: \"Water's going dark ahead, captain. She's not ready for that yet — lanterns first. Tomas, Steamworks.\"",
  "Wren: \"Feel that set against the hull? Current's arguing with us. It wins arguments out here.\"",
  "Maren's chart has this water blank on purpose, captain. Blank means turn, for now."];
function gatePressure(){
  if(P.mode!=="sail"||P.map!=="world")return null;
  var lim=seaLimits(),best=null;
  SEA_GATES.forEach(function(g){
    if(P.shipTier>=g.tier)return;
    var gd=dist(ship.x,ship.y,g.x,g.y),d=gd-g.r;
    if(!best||d<best.d)best={d:d,gate:g,
      ax:(ship.x-g.x)/(gd||1),ay:(ship.y-g.y)/(gd||1)};
  });
  var edge=Math.min(ship.x-lim.minX,lim.maxX-ship.x,lim.maxY-ship.y);
  if(edge<7&&(!best||edge-3<best.d)){
    var ax=ship.x-lim.minX<lim.maxX-ship.x?1:-1,ay=0;
    if(lim.maxY-ship.y<Math.min(ship.x-lim.minX,lim.maxX-ship.x)){ax=0;ay=-1}
    best={d:edge-3,gate:null,ax:ax,ay:ay};
  }
  return best&&best.d<7?best:null;
}
var _updateSailingPrev=updateSailing;
updateSailing=function(dt){
  var gp=gatePressure();
  _updateSailingPrev(dt);
  if(P.mode!=="sail"||!gp)return;
  var now=performance.now();
  var strength=clamp((4-gp.d)/7,0,1);
  if(strength>0){
    ship.x+=gp.ax*strength*1.15*dt;
    ship.y+=gp.ay*strength*1.15*dt;
    ship.speed*=Math.pow(.55,dt*strength);
    P.x=ship.x;P.y=ship.y;
    if(Math.random()<dt*7)
      spawnBurst(ship.x-gp.ax*1.6,ship.y-gp.ay*1.6+.3,"#dff6ff",3,.7,.7,.09,0);
  }
  if(gp.d<4.5&&now-gateState.warnedAt>26000&&!uiOpen){
    gateState.warnedAt=now;
    toast(gp.gate?"Dark water — "+gp.gate.name:"The deep is pushing back",
      WREN_GATE_LINES[gateState.line++%WREN_GATE_LINES.length],5600);
  }
  if(gp.d<-1.2&&now-gateState.choiceAt>90000&&!uiOpen&&
     window.LEVIATHAN&&LEVIATHAN.playScene){
    gateState.choiceAt=now;
    var gate=gp.gate,ax=gp.ax,ay=gp.ay;
    LEVIATHAN.playScene([{who:"Wren Halloway",
      text:(gate?gate.why:"Too dark, too far, and the current sets against us like a hand on the bow.")+
        " We can turn her back while turning is easy — or push on a little and let the deep make the decision for us.",
      choice:[
        {label:"Turn her back — refit first",
         effect:function(){
           ship.heading=Math.atan2(ay,ax);
           ship.speed=Math.max(ship.speed,2.4);
           return["\"Good call, captain.\" Wren spins the wheel with you, and the Gullwing comes about, lanterns swinging. \"Tomas first. Then we argue with the dark properly equipped.\""];
         }},
        {label:"Push on a little — feel it out",
         effect:function(){
           return["\"A little, then.\" Wren keeps one hand on the rail and the other on the chart. The water darkens, the current firms up against the hull, and the deep — politely, for now — declines. \"That's our answer, captain.\""];
         }}
      ]}]);
  }
};

/* ================= RENDER OVERLAYS ================================= */
var DUNGEON_TINT={dungeon:"rgba(16,90,110,.13)",tidecave:"rgba(30,60,140,.16)",
  grotto:"rgba(90,50,140,.15)",root:"rgba(30,110,50,.15)",
  deep:"rgba(40,30,110,.18)"};
var _renderPrev=render;
render=function(t){
  _renderPrev(t);
  var dpr=cv.dataset.dpr||1;
  if(DUNGEON_TINT[P.map]&&P.mode==="foot"){
    ctx.setTransform(1,0,0,1,0,0);
    ctx.fillStyle=DUNGEON_TINT[P.map];
    ctx.fillRect(0,0,cv.width,cv.height);
    ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
    var moteCol={dungeon:"#8af2ff",tidecave:"#a8c8ff",grotto:"#d8b8ff",
                 root:"#a8f0b8",deep:"#b8a8f2"}[P.map];
    for(var i=0;i<26;i++){
      var mx=P.x-11+((hash2(i,7)*22+t*(.24+hash2(i,3)*.3))%22);
      var my=P.y-8+((hash2(i,11)*16+t*.12)%16);
      ctx.globalAlpha=.16+.22*Math.abs(Math.sin(t*1.6+i*2.4));
      circ(mx*TILE,my*TILE,2.1,moteCol);
    }
    ctx.globalAlpha=1;
    if(P.map==="tidecave"){
      ctx.strokeStyle="rgba(140,220,255,.35)";ctx.lineWidth=2.4;
      [[16,17],[24,17],[8,10],[32,10]].forEach(function(c){
        for(var r=1;r<=3;r++){
          ctx.beginPath();
          ctx.ellipse(c[0]*TILE,c[1]*TILE,r*13+Math.sin(t*2+c[0])*2,
                      r*5.4,0,0,6.283);ctx.stroke();
        }
      });
    }else if(P.map==="grotto"){
      ctx.strokeStyle="rgba(216,184,255,.4)";ctx.lineWidth=2.4;
      [[16.5,16.5],[27.5,16.5]].forEach(function(c){
        for(var r=1;r<=3;r++){
          ctx.beginPath();
          ctx.arc(c[0]*TILE,(c[1]-1.6)*TILE,r*11+Math.sin(t*2.4+r)*2,
                  .4,Math.PI-.4);ctx.stroke();
        }
      });
    }else if(P.map==="root"){
      ctx.strokeStyle="rgba(70,140,70,.55)";ctx.lineWidth=3.4;ctx.lineCap="round";
      for(var v=0;v<7;v++){
        var vx=(6+v*5.4)*TILE;
        ctx.beginPath();ctx.moveTo(vx,13.6*TILE);
        ctx.quadraticCurveTo(vx+Math.sin(t+v)*8,16*TILE,vx-14,18.4*TILE);
        ctx.stroke();
      }
    }
  }
  if(P.mode==="sail"&&P.map==="world"){
    var gp=gatePressure();
    if(gp){
      var closeness=clamp((7-gp.d)/10,0,1);
      ctx.setTransform(1,0,0,1,0,0);
      var sp=worldToScreen(ship.x,ship.y);
      var dg=ctx.createRadialGradient(sp.x*dpr,sp.y*dpr,90*dpr,
                                      sp.x*dpr,sp.y*dpr,Math.max(VW,VH)*.74*dpr);
      dg.addColorStop(0,"rgba(6,14,34,"+(closeness*.10)+")");
      dg.addColorStop(1,"rgba(6,14,34,"+(closeness*.66)+")");
      ctx.fillStyle=dg;ctx.fillRect(0,0,cv.width,cv.height);
      ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
      ctx.strokeStyle="rgba(220,246,255,"+(.25+closeness*.45)+")";
      ctx.lineWidth=2.6;ctx.lineCap="round";
      for(var s3=0;s3<14;s3++){
        var off=(s3-6.5)*1.15,phase=((t*(1.1+closeness)+hash2(s3,5)*3)%3);
        var cx3=ship.x-gp.ay*off+gp.ax*(phase-1.5)*1.6;
        var cy3=ship.y+gp.ax*off+gp.ay*(phase-1.5)*1.6;
        ctx.beginPath();
        ctx.moveTo(cx3*TILE,cy3*TILE);
        ctx.lineTo((cx3+gp.ax*.85)*TILE,(cy3+gp.ay*.85)*TILE);
        ctx.stroke();
      }
    }
    ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
    drawShip(t);
  }
};

/* ============ GROUND TRANSITIONS RESTORED ==========================
   The painted-ground layer's soft edge transitions live in its
   closure and never reach the world chunks the later layers draw —
   hence rigid block grass/plaza/sand edges. Draw the feathered
   strips here, over the baked ground, in world space.
   PERF: strips are baked once per 8x8-tile chunk into a cached
   overlay canvas. The first version re-composited ~335 temp-canvas
   gradient strips (clearRect + atlas draw + destination-in fill +
   drawImage) EVERY frame in town — the single biggest frame cost
   on phones. Now: ~12 overlay drawImages a frame, identical look. */
(function(){
  var groundImg=new Image();groundImg.src="assets/gulvane-ground-hd.webp";
  var CELLG={grass:[0,0],cobble:[1,0],plaza:[2,0],dirt:[0,1],sand:[1,1]};
  var stripTmp=null;
  function stripInto(g,tx,ty,side,cell,width,alpha,ox,oy){
    if(!stripTmp){stripTmp=document.createElement("canvas");
      stripTmp.width=stripTmp.height=48}
    var tg=stripTmp.getContext("2d");
    tg.clearRect(0,0,48,48);
    tg.globalCompositeOperation="source-over";
    window.__texWrap(tg,groundImg,cell,tx,ty,0,0,48,128);
    tg.save();tg.globalAlpha=.16;
    window.__texWrap(tg,groundImg,cell,tx+37,ty+17,0,0,48,64);
    tg.restore();
    tg.globalCompositeOperation="destination-in";
    var gr;
    if(side===0)gr=tg.createLinearGradient(0,0,0,width);
    else if(side===1)gr=tg.createLinearGradient(0,48,0,48-width);
    else if(side===2)gr=tg.createLinearGradient(0,0,width,0);
    else gr=tg.createLinearGradient(48,0,48-width,0);
    gr.addColorStop(0,"rgba(0,0,0,"+alpha+")");
    gr.addColorStop(.55,"rgba(0,0,0,"+(alpha*.22)+")");
    gr.addColorStop(1,"rgba(0,0,0,0)");
    tg.fillStyle=gr;tg.fillRect(0,0,48,48);
    tg.globalCompositeOperation="source-over";
    g.drawImage(stripTmp,ox,oy,48,48);
  }
  var CS2=8,overlayCache=new Map(),overlayFrame=0,overlayBuilds=0;
  window.__featherStats=function(){
    return{cached:overlayCache.size,builds:overlayBuilds};};
  function buildOverlay(m,cx,cy){
    var c=document.createElement("canvas");
    c.width=c.height=CS2*48;
    var g=c.getContext("2d");
    var dirs=[[0,-1,0],[0,1,1],[-1,0,2],[1,0,3]];
    var grassy=function(v){return v===T.GRASS||v===T.IGRASS||v===T.HILL};
    var sandy=function(v){return v===T.SAND||v===T.ISAND};
    var paved=function(v){return v===T.PATH||v===T.PLAZA};
    var water=function(v){return v===T.SEA||v===T.SHALLOW};
    for(var ly=0;ly<CS2;ly++)for(var lx=0;lx<CS2;lx++){
      var tx=cx*CS2+lx,ty=cy*CS2+ly;
      if(tx<0||ty<0||tx>=m.w||ty>=m.h)continue;
      var ty2=m.tiles[ty][tx];
      for(var n=0;n<4;n++){
        var nx=tx+dirs[n][0],ny=ty+dirs[n][1],side=dirs[n][2];
        if(nx<0||ny<0||nx>=m.w||ny>=m.h)continue;
        var nt=m.tiles[ny][nx];
        if(nt===ty2)continue;
        var ox=lx*48,oy=ly*48;
        if(grassy(nt)&&(paved(ty2)||ty2===T.DIRT))
          stripInto(g,tx,ty,side,CELLG.grass,30,.92,ox,oy);
        else if(grassy(ty2)&&(paved(nt)||nt===T.DIRT||nt===T.DOCK))
          stripInto(g,tx,ty,side,CELLG.dirt,24,.32,ox,oy);
        else if(sandy(nt)&&grassy(ty2))
          stripInto(g,tx,ty,side,CELLG.sand,28,.88,ox,oy);
        else if(grassy(nt)&&sandy(ty2))
          stripInto(g,tx,ty,side,CELLG.grass,26,.85,ox,oy);
        else if(paved(nt)&&paved(ty2))
          stripInto(g,tx,ty,side,nt===T.PLAZA?CELLG.plaza:CELLG.cobble,16,.6,ox,oy);
        else if(nt===T.PATH&&ty2===T.DIRT)
          stripInto(g,tx,ty,side,CELLG.cobble,24,.7,ox,oy);
        else if(water(nt)&&grassy(ty2))
          stripInto(g,tx,ty,side,CELLG.dirt,22,.5,ox,oy);
      }
    }
    overlayBuilds++;
    return c;
  }
  function overlayFor(m,cx,cy,budget){
    var key=cx+":"+cy;
    var hit=overlayCache.get(key);
    if(hit&&overlayFrame-hit.checked<90){
      overlayCache.delete(key);overlayCache.set(key,hit);
      return hit.canvas;
    }
    /* sig over the chunk plus its 1-tile border (strips read neighbours) */
    var sig="";
    for(var ly=-1;ly<=CS2;ly++)for(var lx=-1;lx<=CS2;lx++){
      var tx=cx*CS2+lx,ty=cy*CS2+ly;
      sig+=(tx<0||ty<0||tx>=m.w||ty>=m.h)?".":String.fromCharCode(65+m.tiles[ty][tx]);
    }
    if(hit&&hit.sig===sig){
      hit.checked=overlayFrame;
      overlayCache.delete(key);overlayCache.set(key,hit);
      return hit.canvas;
    }
    if(budget.left<=0)return hit?hit.canvas:null;
    budget.left--;
    var canvas=buildOverlay(m,cx,cy);
    overlayCache.set(key,{sig:sig,canvas:canvas,checked:overlayFrame});
    while(overlayCache.size>40){
      var first=overlayCache.keys().next().value;
      if(first===key)break;
      overlayCache.delete(first);
    }
    return canvas;
  }
  var _gc=window.__groundChunks;
  if(!_gc)return;
  window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
    _gc(t,tx0,tx1,ty0,ty1);
    if(P.map!=="world")return;
    if(!groundImg.complete||!groundImg.naturalWidth)return;
    overlayFrame++;
    var m=MAPS.world;
    var budget={left:3};
    var cx0=Math.floor(tx0/CS2),cx1=Math.floor(tx1/CS2);
    var cy0=Math.floor(ty0/CS2),cy1=Math.floor(ty1/CS2);
    for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
      var ov=overlayFor(m,cx,cy,budget);
      if(ov)ctx.drawImage(ov,cx*CS2*TILE,cy*CS2*TILE,CS2*TILE+.6,CS2*TILE+.6);
    }
  };
})();

/* ================= AUDIT HARNESS =================================== */
PF.audit=function(){
  var wetChests=chests.filter(function(c){
    return c.map==="world"&&c.x>-100&&isWater(c.x,c.y)}).length;
  var wetSigns=SIGNS.filter(function(s){
    return s.x>-100&&isWater(s.x+.5,s.y+.5)}).length;
  var townBats=enemies.filter(function(e){
    return e.kind==="gloomwing"&&e.map==="world"&&e.x>-100&&
      e.x>12&&e.x<90&&e.y>10&&e.y<48}).length;
  var salt=BUILDINGS.filter(function(b){return b.sign==="SALT & REMEDY"})[0];
  return{version:PF.version,assets:PF.assets,
    player:{x:+P.x.toFixed(2),y:+P.y.toFixed(2),map:P.map,mode:P.mode,speed:+P.speed.toFixed(2)},
    ship:{x:+ship.x.toFixed(2),y:+ship.y.toFixed(2),tier:P.shipTier},
    wetChests:wetChests,wetSigns:wetSigns,townBats:townBats,
    hiddenFloating:PF.hiddenFloating||0,
    saltAndRemedy:salt?{x:salt.x,y:salt.y,w:salt.w,h:salt.h}:null,
    gatePressure:(function(){var g=gatePressure();
      return g?{d:+g.d.toFixed(2),gate:g.gate?g.gate.name:null}:null})()};
};
})();
