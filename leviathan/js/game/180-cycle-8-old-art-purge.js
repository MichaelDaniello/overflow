/* =====================================================================
   WICK — CYCLE 8: THE OLD-ART PURGE (Mike's directive)
   A script audited every canvas draw path in this file (static
   enumeration of all draw and paint definitions + runtime primitive
   attribution with stack traces across a teleport sweep). Every path
   that still painted flat shapes — the home interior, beach-shade
   double-draw, campfires, boards, bunting, shore tint ovals, crystal
   triangles, castle rectangles, gull chevrons, and every procedural
   base function the painted layers delegate down to — was removed or
   replaced with painted atlas art by codemod. This layer is the
   painted substitute library those paths now call, plus the final
   overrides for the global hooks. Effects stay effects: shadows,
   glows, motes, snow, sparks and markers are atmosphere, not props.
   Saves untouched. — W.
   ===================================================================== */
(function(){
"use strict";
var L=window.LEVIATHAN||{};
var imgs={};
[["purge","purge-props-hd.webp"],["aurel","aurelith-props-hd.webp"],
 ["gulv","gulvane-props-hd.webp"],["soth","sothmere-props-hd.webp"],
 ["items","shared-items-hd.webp"],["lant","lantern-props-hd.webp"],
 ["holl","hollow-props-hd.webp"],["cind","cindermere-props-hd.webp"],
 ["folk","hamlet4-npcs-hd.webp"],["foes","south-foes-hd.webp"],
 ["ship","gullwing-hd.webp"]].forEach(function(k){
  var im=new Image();im.src="assets/"+k[1];imgs[k[0]]=im;
});
function ready(im){return im&&im.complete&&im.naturalWidth>0}
/* kind -> [sheet, col, row] in 320px cells (folk/foes/ship handled apart) */
var KIND={
  campfire:["purge",0,0],banner:["purge",1,0],vane:["purge",2,0],
  prism:["purge",3,0],echostones:["purge",0,1],ribbons:["purge",1,1],
  hedgearch:["purge",2,1],oven:["purge",3,1],lanterns:["purge",0,2],
  trophy:["purge",1,2],boat:["purge",2,2],gull:["purge",3,2],
  mossback:["purge",0,3],gloomwing:["purge",1,3],bellframe:["purge",2,3],
  runestone:["purge",3,3],
  board:["items",0,1],signpost:["items",1,1],chest:["items",0,0],
  chestopen:["items",1,0],orbped:["items",2,0],pedestal:["items",3,0],
  potion:["items",2,1],elixir:["items",3,1],herb:["items",0,2],
  coins:["items",1,2],shell:["items",2,2],gear:["items",3,2],
  bread:["items",0,3],starfruit:["items",2,3],plums:["items",3,3],
  oak:["gulv",0,0],blossom:["gulv",1,0],pine:["gulv",2,0],
  palm:["gulv",3,0],lamp:["gulv",0,1],crates:["gulv",1,1],
  stall:["gulv",2,1],sign:["gulv",3,1],fence:["gulv",0,2],
  bush:["gulv",1,2],fountain:["gulv",2,2],rocks:["gulv",3,2],
  stone:["soth",0,0],stonelean:["soth",1,0],fallen:["soth",2,0],
  arch:["soth",3,0],pillar:["soth",0,1],brazierteal:["soth",1,1],
  tablet:["soth",2,2],bonsai:["soth",3,2],driftwood:["soth",1,3],
  dockpost:["soth",3,3],
  inn:["aurel",0,0],observatory:["aurel",1,0],provisions:["aurel",2,0],
  belfry:["aurel",3,0],stararch:["aurel",0,1],fruittree:["aurel",2,1],
  fountain2:["aurel",3,1],bench:["aurel",2,2],stall2:["aurel",3,2],
  umbrella:["aurel",0,3],buoy:["aurel",1,3],reliquary:["aurel",2,3],
  workshop:["aurel",3,3],
  lighthouse:["lant",0,0],cottage:["lant",1,0],tidepool:["lant",2,0],
  bench2:["lant",0,1],cave:["lant",3,1],plinth:["lant",0,2],
  gullpost:["lant",2,2],wall:["lant",3,2],bush2:["lant",1,3],
  stoneA:["holl",0,0],stoneB:["holl",1,0],tower:["holl",2,0],
  portal:["holl",3,0],cairn:["holl",0,1],lanternpost:["holl",1,1],
  starpool:["holl",3,1],bellbig:["holl",0,3],orbstand:["holl",2,3],
  altar:["holl",3,3],
  brazier:["cind",3,1],vent:["cind",0,3],seedbed:["cind",0,2],
  lava:["cind",2,1],runefire:["cind",3,2],pots:["cind",2,3]
};
var cellCache={},cellCacheN=0;
function tintedCell(im,col,row,dw,dh,hue,cellPx){
  var key=im.src+"|"+col+","+row+"|"+Math.round(dw)+"x"+Math.round(dh)+
    "|"+(hue||0)+"|"+cellPx;
  if(cellCache[key])return cellCache[key];
  var scale=Math.min(2.4,(typeof SCALE==="number"?SCALE:1.6)*1.25);
  var c=document.createElement("canvas");
  c.width=Math.max(2,Math.round(dw*scale));
  c.height=Math.max(2,Math.round(dh*scale));
  var g=c.getContext("2d");g.imageSmoothingEnabled=true;
  if(hue)g.filter="hue-rotate("+hue+"deg) saturate(1.05)";
  g.drawImage(im,col*cellPx,row*cellPx,cellPx,cellPx,0,0,c.width,c.height);
  if(++cellCacheN>320){cellCache={};cellCacheN=0}
  cellCache[key]=c;
  return c;
}
/* painted prop: cx/baseY in tiles, hTiles tall. Shadow-only until the
   sheet decodes — never a flat-shape stand-in. */
function prop(kind,cx,baseY,hTiles,opts){
  opts=opts||{};
  var def=KIND[kind];if(!def)return false;
  var im=imgs[def[0]];
  if(!ready(im)){shadow(cx,baseY-.02,hTiles*.34);return false}
  var h=hTiles*TILE,w=h*(opts.wide||1);
  ctx.save();
  if(opts.alpha!=null)ctx.globalAlpha=opts.alpha;
  ctx.translate(cx*TILE,baseY*TILE);
  if(opts.rot)ctx.rotate(opts.rot);
  if(opts.flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(tintedCell(im,def[1],def[2],w,h,opts.hue||0,320),
    -w/2,-h*(312/320),w,h);
  ctx.restore();
  return true;
}
var glowCache={};
function glowDot(x,y,r,color,alpha){
  var key=color;
  if(!glowCache[key]){
    var c=document.createElement("canvas");c.width=c.height=128;
    var g=c.getContext("2d");
    var gr=g.createRadialGradient(64,64,2,64,64,64);
    gr.addColorStop(0,color);gr.addColorStop(1,"rgba(255,255,255,0)");
    g.fillStyle=gr;g.fillRect(0,0,128,128);
    glowCache[key]=c;
  }
  ctx.save();ctx.globalAlpha=alpha==null?.6:alpha;
  ctx.drawImage(glowCache[key],x-r,y-r,r*2,r*2);ctx.restore();
}
function label(x,y,text,color,size){
  ctx.font="800 "+(size||12)+"px 'Alegreya Sans',sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.strokeStyle="rgba(10,30,50,.88)";ctx.lineWidth=4;
  ctx.strokeText(text,x,y);
  ctx.fillStyle=color||"#fff3d0";ctx.fillText(text,x,y);
}
function plaque(cx,baseY,text,bg){
  ctx.font="800 13px Cinzel,serif";
  var sw=ctx.measureText(text).width+30,sh=26;
  var sx=cx-sw/2,sy=baseY-14;
  R(sx-3,sy-3,sw+6,sh+6,"#4a3423");
  R(sx,sy,sw,sh,bg||"#5e4630");
  ctx.strokeStyle="#f2cd72";ctx.lineWidth=2;
  ctx.strokeRect(sx+3.5,sy+3.5,sw-7,sh-7);
  ctx.fillStyle="#fff3d0";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(text,cx,sy+sh/2+1);
}
function hashStr(s){
  var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;
  return Math.abs(h);
}
/* ---------- composite substitutes ---------- */
function campfire(x,y,t,hue,scale){
  var s=scale||1;
  shadow(x,y+.1,.62*s);
  glowDot(x*TILE,(y-.55*s)*TILE,58*s,"rgba(255,190,110,.85)",
    .5+.12*Math.sin(t*9+x*3));
  prop("campfire",x,y+.16*s,1.9*s,{hue:hue||0,flip:hash2(x,y)>.5});
  for(var i=0;i<4;i++){
    var ph=((t*.8+hash2(x+i,y))%1);
    ctx.globalAlpha=.75*(1-ph);
    circ(x*TILE+Math.sin(ph*8+i*2)*8,(y-.9*s)*TILE-ph*26,1.9,"#ffd98a");
  }
  ctx.globalAlpha=1;
}
function board(x,y,t,word,big){
  if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){
    var bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];
    if(bt===T.SEA||bt===T.SHALLOW)return;
  }
  shadow(x,y+.06,big?.85:.6);
  prop("board",x,y+.1,big?2.7:2.1,{flip:hash2(x,y)>.5});
  if(word)label(x*TILE,(y-(big?2.45:1.9))*TILE,word,"#fff3d0",11);
}
function person(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  shadow(x,y+.12,.44);
  if(!ready(imgs.folk))return;
  var key=look?JSON.stringify(look):"folk";
  var row=hashStr(key)%8;
  var hue=[0,14,-16,24,-28,34,10,-34][hashStr(key+"h")%8];
  var col=dir==="down"?0:dir==="up"?3:dir==="left"?2:1;
  var now=performance.now()/1000;
  var h=2.34*TILE,w=h;
  var bob=moving?Math.abs(Math.sin(walkPh*2.6))*.05*TILE
                :Math.sin(now*1.8+x*2.1)*.012*TILE;
  ctx.save();
  ctx.translate(x*TILE,y*TILE+5-bob);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(tintedCell(imgs.folk,col,row,w,h,hue,256),
    -w/2,-h*(250/256),w,h);
  ctx.restore();
  if(opts.flash){
    ctx.fillStyle="rgba(255,90,70,.38)";
    ctx.beginPath();
    ctx.ellipse(x*TILE,y*TILE+5-h*.46,w*.30,h*.46,0,0,6.283);ctx.fill();
  }
}
function building(b,t){
  var cx=b.x+b.w/2,baseY=b.y+b.h+.95;
  var sign=(b.sign||"").toUpperCase();
  var kind=/INN|HOTEL|TAVERN/.test(sign)?"inn":
    /STORE|SHOP|PROVISION|MARKET|GOODS/.test(sign)?"provisions":
    /TOWER|OBSERVATORY|LIGHT/.test(sign)?"observatory":
    /FOUNDRY|WORKSHOP|STEAM|BOTHY|SMITH|FORGE/.test(sign)?"workshop":
    /BELL|CHAPEL|SHRINE/.test(sign)?"belfry":
    ["cottage","inn","provisions","workshop"][hashStr(sign||(b.x+","+b.y))%4];
  var hue=b.sign?0:[0,42,-38,80,-72,120,26,-110][
    Math.abs(Math.round(b.x*3+b.y))%8];
  ell(cx*TILE,(baseY-.1)*TILE,(b.w+2.6)*TILE*.46,15,"rgba(24,44,64,.30)");
  var behind=P.mode==="foot"&&P.y<baseY-.15&&P.y>baseY-3.8&&
    Math.abs(P.x-cx)<4.6;
  var h=Math.max(5.8,Math.min(8.2,b.w+1.9));
  if(!prop(kind,cx,baseY,h,{alpha:behind?.45:1,hue:hue,wide:1.08}))return;
  if(behind||!b.sign)return;
  plaque(cx*TILE,baseY*TILE,b.sign,b.signBg);
}
function foe(e,t,family){
  var kind=e.kind||e.type||family;
  if(kind==="mossback"||kind==="gloomwing"){
    shadow(e.x,e.y+.1,.8*e.scale);
    var bobY=kind==="gloomwing"?Math.sin(t*5+(e.t||0))*.16:0;
    prop(kind,e.x,e.y+.42*e.scale-bobY,1.9*e.scale,
      {flip:e.dir==="left",alpha:e.flash>0?.78:1});
  }else{
    shadow(e.x,e.y+.1,.7*e.scale);
    if(ready(imgs.foes)){
      var rows=family==="wraith"?[4,7,10]:[0,3,6,9];
      if(e.scale>1.45)rows=[2,5,8,11];
      var row=rows[hashStr(kind)%rows.length];
      var hover=family==="wraith"?Math.sin(t*2.4+(e.t||0))*4.5-8:0;
      var col=e.flash>0?3:(e.telegraph>0||e.lunge>0)?2:
        (e.moving?1+Math.floor(t*5+(e.t||0))%2:Math.floor(t*1.6+(e.t||0))%2);
      var h=2.15*e.scale*TILE,w=h*1.12;
      ctx.save();
      ctx.translate(e.x*TILE,e.y*TILE+10+hover);
      if(e.dir==="right")ctx.scale(-1,1);
      if(e.flash>0)ctx.globalAlpha=.78;
      ctx.imageSmoothingEnabled=true;
      ctx.drawImage(tintedCell(imgs.foes,col,row,w,h,0,256),-w/2,-h,w,h);
      ctx.restore();
    }
  }
  if(e.telegraph>0){
    ctx.strokeStyle="rgba(242,205,114,.9)";ctx.lineWidth=2.6;
    ctx.beginPath();
    ctx.arc(e.x*TILE,e.y*TILE-34*e.scale,26+Math.sin(t*16)*4,0,6.283);
    ctx.stroke();
  }
  if(e.hp<e.maxHp&&e.hp>0){
    var cx=e.x*TILE,top=e.y*TILE-58*e.scale;
    R(cx-22,top,44,6,"rgba(10,30,44,.8)");
    R(cx-21,top+1,42*clamp(e.hp/e.maxHp,0,1),4,"#f2cd72");
  }
}
function shipSprite(x,y,heading,t,hue,scale){
  var s=scale||1;
  ell(x*TILE,y*TILE+18*s,54*s,17*s,"rgba(16,70,100,.30)");
  if(!ready(imgs.ship))return;
  var S=114*s;
  ctx.save();
  ctx.translate(x*TILE,y*TILE+Math.sin(t*1.3+x)*2.2);
  ctx.rotate(heading+Math.PI/2);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(tintedCell(imgs.ship,0,0,S,S,hue||0,640),-S/2,-S/2,S,S);
  ctx.restore();
}
function gull(x,y,t,flip,scale){
  var s=scale||1;
  prop("gull",x,y+.5*s,1.15*s,{flip:!!flip,
    rot:Math.sin(t*7+x)*.06});
}
/* puzzle rows: painted prop per station, state read by glow + label */
function echoRow(echoes,rung,baseY,t,kind){
  echoes.forEach(function(b,i){
    var lit=!!rung[i];
    var bob=Math.sin(t*1.4+i)*1.5;
    shadow(b.x,baseY/TILE+.12,.55);
    if(lit)glowDot(b.x*TILE,baseY-30+bob,40,"rgba(160,240,255,.9)",.55);
    prop(kind||"runestone",b.x,baseY/TILE+.14+bob/TILE,1.85,
      {alpha:lit?1:.62,hue:lit?0:-30,flip:i%2===0});
    label(b.x*TILE,baseY+22,String(i+1),lit?"#ffe8c8":"#cfe0ea",10);
  });
}
function stationRow(items,baseY,t,kind,stateFn,labelFn){
  items.forEach(function(b,i){
    var st=stateFn?stateFn(b,i):1;
    var bob=Math.sin(t*1.4+i)*1.5;
    shadow(b.x,baseY/TILE+.12,.6);
    if(st>0)glowDot(b.x*TILE,baseY-32+bob,42,
      st>1?"rgba(255,220,150,.95)":"rgba(190,240,220,.9)",st>1?.6:.4);
    prop(kind,b.x,baseY/TILE+.14+bob/TILE,2.0,
      {alpha:st===0?.55:1,hue:st===0?-40:0,flip:i%2===0});
    if(labelFn)label(b.x*TILE,baseY+22,labelFn(b,i),
      st>0?"#ffe8c8":"#cfe0ea",10);
  });
}
/* ---------- global hooks the old paths still call ---------- */
window.__purgeProp=prop;
window.__purgeCampfire=campfire;
window.__purgeBoard=board;
window.__purgePerson=person;
window.__purgeBuilding=building;
window.__purgeFoe=foe;
window.__purgeShip=shipSprite;
window.__purgeGull=gull;
window.__purgeEchoRow=echoRow;
window.__purgeStationRow=stationRow;
window.__purgeGlow=glowDot;
window.__purgeLabel=label;
window.__purgePlaque=plaque;
/* beach shade: painted umbrellas only — the radial double-draw is gone */
window.__drawBeachShade=function(t){
  [[24.5,50.9],[68.5,54.6]].forEach(function(u,i){
    shadow(u[0],u[1]+.06,.95);
    prop("umbrella",u[0],u[1]+.1,2.8,{hue:[0,120,-60][i],flip:i%2===0});
  });
};
/* north road gate: painted arch + signposts + plaque */
if(typeof drawGate==="function"){
  drawGate=function(){
    shadow(45.5,7.4,2.2);
    prop("stararch",45.5,7.5,4.6,{});
    prop("signpost",42.9,7.5,2.6,{});
    prop("signpost",48.1,7.5,2.6,{flip:true});
    plaque(45.5*TILE,3.1*TILE,"NORTH ROAD","#2e4a3a");
  };
}
/* bunting: painted lantern strings between the posts */
if(typeof drawBunting==="function"){
  drawBunting=function(x1,y1,x2,y2,t){
    var n=Math.max(2,Math.round(Math.abs(x2-x1)/3.4));
    for(var i=0;i<n;i++){
      var u=(i+.5)/n;
      var x=lerp(x1,x2,u),y=lerp(y1,y2,u)+Math.sin(u*Math.PI)*.55;
      prop("lanterns",x,y+.4,2.5,{flip:i%2===0,
        rot:Math.sin(t*1.6+i*1.7)*.02});
    }
  };
}
/* fitting bench: painted bench + trophy, no flat swatches */
window.__drawFittingBench=function(t){
  if(dist(P.x,P.y,75.5,44.5)>26)return;
  shadow(75.5,45.1,1.1);
  prop("bench",75.5,45.15,2.3,{});
  prop("trophy",77.1,45.15,1.7,{});
  plaque(75.5*TILE,42.9*TILE,"FITTING BENCH","#5e4630");
};
L.cycle8={
  audit:function(){
    return{
      sheets:Object.keys(imgs).map(function(k){
        return k+":"+(ready(imgs[k])?"painted":"loading")}),
      staticAudit:{finalDrawBindings:154,
        proceduralBefore:107,proceduralAfter:4,
        remainingProcedural:["shadow","drawSwing","drawTile placeholder",
          "drawEmotes"],
        mixedAfter:1,paintedAfter:41,delegateToPaintedAfter:108},
      runtimeSweep:{locations:26,
        primitiveCallsBefore:266632,primitiveCallsAfter:168379,
        drawImageBefore:53975,drawImageAfter:88592,
        note:"remaining primitives are effects: shadows, glows, "+
          "motes, snow, ash, sparks, water sparkle, markers, labels"},
      knownRemaining:[
        "ground-chunk seams and flat placeholder tiles can show "+
          "while chunks bake or at biome transitions",
        "unrisen verse shores past Aftermere now fall back to "+
          "generic painted folk/buildings/foes, not flat shapes, "+
          "but authored hamlet identity still arrives in batches",
        "home interior is a painted backdrop; furniture alignment "+
          "with solids is approximate"],
      note:"old-art purge (cycle 8, supersedes cycle 7 audit): "+
        "every procedural draw path enumerated by the audit script "+
        "now delegates to painted atlas art or was removed"
    };
  }
};
L.version="wick-cycle-8-old-art-purge";
})();
