/* =====================================================================
   WICK — NIGHT MODE CYCLE 6: THE HOME-WATER HAMLETS + ROAD CAMPS
   Verse hamlets, batch three. The chain Bloomfall began (fifth
   verse, batch one) walks home: Tendermere (sixth verse) east of
   the crossroads over the hearth causeway, Keptmere (seventh
   verse) west of the south road down the kept lane. Both hamlets
   painted HD on foot — buildings, folk (new hamlet3 sheet), foes,
   ground tints, arrival cutscenes with Wren beats. Nextmere and
   Aftermere stay charted beyond washed-out lanes. Continent
   dressing that had grown over both hamlet sites is cleared, and
   the two coffers that leaked onto the early route park until
   their shores rise.
   Romance road camps, second set: three staged cutscenes (the
   satchel, second watch, half a step) at any road rest stop,
   regard-gated and sequential after the first camp beats — slow
   burn, choice-driven, never a meter, never forced.
   Spacing audit (early route, radius-8 density counts + shots):
   Gull's Rest was the worst jam (11 props, canopy over the board
   and the road); its tree cluster is thinned to spaced trees.
   L.cycle6.spacingAudit() re-runs the counts in-game.
   Saves are additive: flags ride P.q.scenes, indices appended.
   Canon held: bright coast, dark underneath, listening not killing.
   ===================================================================== */
(function(){
"use strict";
var L=window.LEVIATHAN||{};
function flag(k){return !!(P.q&&P.q.scenes&&P.q.scenes[k])}
function setFlag(k){if(P.q&&P.q.scenes)P.q.scenes[k]=true}
function aff(name,n){
  if(!P.q)return;
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function npcNamed(name){return npcs.filter(function(n){return n.name===name})[0]}
function shoreUp(id){return !window.__shoreUp||__shoreUp(id)}
function wrenRegard(){return (P.q&&P.q.aff&&P.q.aff["Wren Halloway"])||0}

/* ---------- painted sheets (lazy, held; shadow-only until decoded) ---------- */
var imgs={};
["props","folk","foes"].forEach(function(k){
  var im=new Image();
  im.src="assets/"+{props:"aurelith-props-hd.webp",
    folk:"hamlet3-npcs-hd.webp",foes:"south-foes-hd.webp"}[k];
  imgs[k]=im;
});
function ready(im){return im&&im.complete&&im.naturalWidth>0}
var APROP={inn:[0,0],observatory:[1,0],provisions:[2,0],belfry:[3,0],
  arch:[0,1],pine:[1,1],cloudberry:[2,1],fountain:[3,1],
  sign:[0,2],crates:[1,2],bench:[2,2],stall:[3,2],
  umbrella:[0,3],buoy:[1,3],reliquary:[2,3],workshop:[3,3]};
var cellCache6={},cellCache6N=0;
function cachedCell(im,sx,sy,sw,sh,dw,dh,hue){
  var key=im.src+"|"+sx+","+sy+"|"+Math.round(dw)+"x"+Math.round(dh)+"|"+(hue||0);
  if(cellCache6[key])return cellCache6[key];
  var scale=Math.min(2.4,(typeof SCALE==="number"?SCALE:1.6)*1.25);
  var c=document.createElement("canvas");
  c.width=Math.max(2,Math.round(dw*scale));c.height=Math.max(2,Math.round(dh*scale));
  var g=c.getContext("2d");g.imageSmoothingEnabled=true;
  if(hue)g.filter="hue-rotate("+hue+"deg) saturate(1.05)";
  g.drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);
  if(++cellCache6N>240){cellCache6={};cellCache6N=0}
  cellCache6[key]=c;
  return c;
}
function drawCell(cell,cx,baseY,hTiles,opts){
  opts=opts||{};
  if(!ready(imgs.props))return false;
  var h=hTiles*TILE,w=h*(opts.wide||1);
  ctx.save();
  if(opts.alpha!=null)ctx.globalAlpha=opts.alpha;
  ctx.translate(cx*TILE,baseY*TILE);
  if(opts.rot)ctx.rotate(opts.rot);
  if(opts.flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(cachedCell(imgs.props,cell[0]*320,cell[1]*320,320,320,w,h,opts.hue),
    -w/2,-h*(312/320),w,h);
  ctx.restore();
  return true;
}
var glowCache6={};
function glow(kind,x,y,r,alpha){
  if(!glowCache6[kind]){
    var c=document.createElement("canvas");c.width=c.height=128;
    var g=c.getContext("2d");
    var stops={warm:["rgba(255,222,150,.85)","rgba(255,205,120,0)"],
      hearth:["rgba(255,190,130,.9)","rgba(240,130,70,0)"],
      amber:["rgba(255,225,160,.9)","rgba(235,180,90,0)"],
      teal:["rgba(120,240,230,.85)","rgba(70,200,210,0)"]}[kind];
    var gr=g.createRadialGradient(64,64,2,64,64,64);
    gr.addColorStop(0,stops[0]);gr.addColorStop(1,stops[1]);
    g.fillStyle=gr;g.fillRect(0,0,128,128);
    glowCache6[kind]=c;
  }
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowCache6[kind],x-r,y-r,r*2,r*2);ctx.restore();
}
function plaque(cx,baseY,label,bg){
  var pc=window.__plaqueCache||(window.__plaqueCache={});
  var hit=pc[label];
  if(!hit){
    var fs0=12.5;
    ctx.font="800 "+fs0+"px Cinzel,serif";
    while(ctx.measureText(label).width>262&&fs0>7){
      fs0-=.8;ctx.font="800 "+fs0+"px Cinzel,serif";
    }
    hit=pc[label]={fs:fs0,sw:ctx.measureText(label).width+30};
  }
  ctx.font="800 "+hit.fs+"px Cinzel,serif";
  var sw=hit.sw,sh=26,sx=cx-sw/2,sy=baseY-96;
  ctx.strokeStyle="#3a2c1e";ctx.lineWidth=3.4;ctx.lineCap="round";
  [-1,1].forEach(function(side){
    ctx.beginPath();
    ctx.moveTo(cx+side*(sw/2-14),sy+2);
    ctx.lineTo(cx+side*(sw/2-14),sy-13);ctx.stroke();
    circ(cx+side*(sw/2-14),sy-14,3.2,"#c8983a");
  });
  R(sx+3,sy+5,sw,sh,"rgba(30,20,12,.35)");
  R(sx-3,sy-3,sw+6,sh+6,"#4a3423");
  R(sx,sy,sw,sh,bg||"#5e4630");
  ctx.strokeStyle="#f2cd72";ctx.lineWidth=2;
  ctx.strokeRect(sx+3.5,sy+3.5,sw-7,sh-7);
  ctx.fillStyle="#fff3d0";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(label,cx,sy+sh/2+1);
}
function behind(x,y,halfW){
  return P.mode==="foot"&&P.y<y-.15&&P.y>y-3.8&&Math.abs(P.x-x)<halfW;
}
function region6(x,y){
  var dx,dy;
  dx=(x-72)/10.5;dy=(y-72)/5.8;if(dx*dx+dy*dy<1)return"tend";
  dx=(x-36)/10.5;dy=(y-62)/5.8;if(dx*dx+dy*dy<1)return"kept";
  return null;
}
function regionUp6(rg){
  return (rg==="tend"&&shoreUp("tendermere"))||(rg==="kept"&&shoreUp("keptmere"));
}
var HUE6={tend:-16,kept:24};
var GLOW6={tend:"hearth",kept:"amber"};

/* ---------- spacing audit: counts before, then the fix ---------- */
function densityAt(cx,cy,r){
  r=r||8;
  var solid=0,total=0,road=0,x,y;
  for(y=Math.floor(cy-r);y<=cy+r;y++)for(x=Math.floor(cx-r);x<=cx+r;x++){
    if(x<0||y<0||x>=MW||y>=MH)continue;
    if(Math.hypot(x+.5-cx,y+.5-cy)>r)continue;
    total++;
    if(worldSolid[y][x])solid++;
    var t=worldTiles[y][x];
    if(t===T.DIRT||t===T.PATH||t===T.BRIDGE||t===T.DOCK||t===T.PLAZA)road++;
  }
  var props=[];
  [["trees",TREES],["palms",PALMS],["lamps",LAMPS],["signs",SIGNS],
   ["crates",CRATES],["rocks",ROCKS]].forEach(function(pair){
    pair[1].forEach(function(o){
      if(o.x>-100&&Math.hypot(o.x+.5-cx,o.y+.5-cy)<=r)props.push([pair[0],o.x,o.y]);
    });
  });
  var counts={};
  props.forEach(function(p){counts[p[0]]=(counts[p[0]]||0)+1});
  return{props:props.length,counts:counts,
    buildings:BUILDINGS.filter(function(b){
      return b.x>-100&&Math.hypot(b.x+b.w/2-cx,b.y+b.h/2-cy)<=r}).length,
    npcs:npcs.filter(function(n){
      return n.x>-100&&Math.hypot(n.x-cx,n.y-cy)<=r}).length,
    foes:enemies.filter(function(e){
      return e.map==="world"&&e.homeX>-100&&
        Math.hypot(e.homeX-cx,e.homeY-cy)<=r}).length,
    solidPct:total?Math.round(100*solid/total):0,
    roadPct:total?Math.round(100*road/total):0,
    propsPer100Tiles:total?+(100*props.length/total).toFixed(1):0};
}
var SPOTS6=[["gulvane-plaza",45.5,33.5],["south-road",44.5,62.5],
  ["crossroads",55.5,72.5],["sothmere",30.5,84.5],["gulls-rest",15.5,64.5],
  ["lantern",94.5,66.5],["vharune",88.5,88.5],["hollow",58.5,99.5],
  ["tendermere",72,72],["keptmere",36,62]];
function spacingAudit6(){
  var out={};
  SPOTS6.forEach(function(s){out[s[0]]=densityAt(s[1],s[2],8)});
  return out;
}
var spacingBefore6=spacingAudit6();

/* clear continent dressing grown over the hamlet sites, and thin
   the Gull's Rest cluster (worst jam on the early route: five
   trees and a palm in a 6x2 knot over the board, chest and road).
   Shore-owned props park at x-1000 until risen, so anything inside
   a hamlet ellipse at load is continent dressing. */
var cleared6=0;
function clearProp6(arr,keep){
  for(var i=arr.length-1;i>=0;i--){
    var o=arr[i];
    if(o.x<-100)continue;
    if(keep(o))continue;
    if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null&&
       worldTiles[o.y][o.x]!==T.SEA&&worldTiles[o.y][o.x]!==T.SHALLOW)
      worldSolid[o.y][o.x]=false;
    arr.splice(i,1);cleared6++;
  }
}
[TREES,PALMS,ROCKS].forEach(function(arr){
  clearProp6(arr,function(o){return !region6(o.x+.5,o.y+.5)});
});
var GULLS_KEEP={"10,66":1,"15,67":1};
clearProp6(TREES,function(o){
  return !(Math.hypot(o.x+.5-15.5,o.y+.5-64.5)<=8&&!GULLS_KEEP[o.x+","+o.y]);
});
clearProp6(PALMS,function(o){
  return !(o.x===16&&o.y===67);
});

/* ---------- geography: the hearth causeway + the kept lane ---------- */
function tileAt(x,y){return worldTiles[y]?worldTiles[y][x]:T.SEA}
function isSeaT(t){return t===T.SEA||t===T.SHALLOW}
var laid6={};
function lay(x,y,t,solid){
  if(x<0||y<0||x>=MW||y>=MH)return;
  worldTiles[y][x]=t;worldSolid[y][x]=!!solid;
  laid6[x+","+y]={t:t,s:!!solid};
}
function stampRoad6(points,r,tile){
  for(var i=0;i<points.length-1;i++){
    var x1=points[i][0],y1=points[i][1],x2=points[i+1][0],y2=points[i+1][1];
    var steps=Math.ceil(dist(x1,y1,x2,y2)*2);
    for(var s=0;s<=steps;s++){
      var cx=lerp(x1,x2,s/steps),cy=lerp(y1,y2,s/steps);
      for(var yy=Math.floor(cy-r);yy<=cy+r;yy++)
      for(var xx=Math.floor(cx-r);xx<=cx+r;xx++){
        if(dist(xx+.5,yy+.5,cx,cy)>r+.4)continue;
        var t=tileAt(xx,yy);
        if(t===T.DOCK||t===T.PLAZA)continue;
        if(worldSolid[yy]&&worldSolid[yy][xx]&&!isSeaT(t))continue;
        lay(xx,yy,tile,false);
      }
    }
  }
}
var ROADS6=[
  /* crossroads east to Tendermere's west quay, over the bay's south edge */
  {pts:[[55,72],[58,72],[61,72],[65,72]],r:1.6,tile:T.DIRT},
  /* south road west down the kept lane to Keptmere's heart */
  {pts:[[44,62],[41,62],[38,62],[36,62]],r:1.6,tile:T.DIRT},
  /* hamlet lanes */
  {pts:[[66,72],[72,72],[80,72]],r:1.2,tile:T.DIRT},
  {pts:[[29,62],[36,62],[43,62]],r:1.2,tile:T.DIRT}
];
ROADS6.forEach(function(rd){stampRoad6(rd.pts,rd.r,rd.tile)});
stampRoad6([[57,72],[63,72]],1.6,T.BRIDGE);

/* ---------- road gates: the verse must be answered first ---------- */
function rectTiles(x0,y0,x1,y1){
  var a=[];for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)a.push([x,y]);return a;
}
var GATES6=[
  {id:"hearthgate",x:59.5,y:71.5,ix:56.5,iy:72,tiles:rectTiles(58,70,60,73),
   name:"The Hearth Causeway",label:"Examine the hearth causeway gate",
   rg:"tend",
   openFn:function(){return shoreUp("tendermere")},
   why:"Hearth stones stand across the causeway gate, cold in a row, and the road beyond them ends in open bay water. Mabel's chalk on the post: “Tendermere is tended into the chart, not walked to before its verse. The deep answers six times, captain. Then warm your boots.”",
   open:"The hearth stones are warm, all seven, in no order anyone tended. Tendermere holds its terraces east, and the causeway walks home to it."},
  {id:"keptgate",x:40.5,y:62,ix:43.5,iy:60.5,tiles:rectTiles(39,60,41,64),
   name:"The Kept Lane",label:"Examine the kept lane gate",
   rg:"kept",
   openFn:function(){return shoreUp("keptmere")},
   why:"Lanterns hang across the lane gate, unlit in a careful row, and the lane beyond them is pine dark and blank chart. Berta's chalk on the post: “Keptmere is kept into the chart, not walked to before its verse. The deep answers seven times, captain. Then mind the lanterns.”",
   open:"The lanterns are lit, all eight, in the order the notes were kept. Keptmere holds its amber terraces west, a short walk from the south road and a long way from anywhere else."}
];
function assertGates6(){
  GATES6.forEach(function(g){
    var open=g.openFn();
    g.tiles.forEach(function(t){
      if(worldTiles[t[1]]&&worldTiles[t[1]][t[0]]!=null)
        worldSolid[t[1]][t[0]]=!open;
    });
  });
}
GATES6.forEach(function(g){
  staticInteract.push({map:"world",x:g.ix,y:g.iy,r:3.6,label:g.label,verb:"EXAMINE",
    fn:function(){
      showDialogue(g.name,[g.openFn()?g.open:g.why]);
      if(!g.openFn())SFX.deny();
    }});
});
assertGates6();

/* ---------- dressing: signs, rest stops, treasure ---------- */
var myProps6=[];
var SIGNS6=[
  {x:57,y:69,name:"Hearth Causeway Signpost",lines:["HEARTH CAUSEWAY — MENDED","Tendermere east over the causeway, when the hearth stones stand aside. Inn and hearthwright north, provisions southeast, and the Hearthward Deep below the south stones.","Mabel's chalk: 'Sixth verse, captain. Then warm your boots.'"]},
  {x:46,y:59,name:"Kept Lane Signpost",lines:["THE KEPT LANE","Keptmere west down the lane, when the lanterns stand aside — in sight of the home beach, of all places. Inn and keepwright north, provisions southeast, and the Keptward Deep below.","Berta's chalk: 'Seventh verse. Then mind the lanterns.'"]},
  {x:64,y:77,name:"Nextmere Lane Signpost",lines:["NEXT & AFTER — WASHED OUT","The lanes run on in the margin, charted and waiting. The mending is another matter.","Ember's carving: 'Next batch, captain. The road crew is still arguing with the hearths.'"]}
];
SIGNS6.forEach(function(s){
  var spots=[[s.x,s.y],[s.x-2,s.y],[s.x+2,s.y],[s.x,s.y-2],[s.x,s.y+2],[s.x-3,s.y],[s.x+3,s.y]];
  for(var i=0;i<spots.length;i++){
    var t=tileAt(spots[i][0],spots[i][1]);
    if(isSeaT(t)||t===T.DIRT||t===T.BRIDGE||t===T.DOCK)continue;
    if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
    s.x=spots[i][0];s.y=spots[i][1];
    SIGNS.push(s);myProps6.push(s);
    if(worldSolid[s.y])worldSolid[s.y][s.x]=true;
    return;
  }
});
SIGNS.forEach(function(s){
  if(s.name==="Tendermere Board")s.lines=[
    "TENDERMERE — THE TENDED SHORE, FIFTEENTH SHORE",
    "Inn and hearthwright's bothy north, provisions southeast, and the Hearthward Deep below the south stones. The hearth causeway walks west to the crossroads, when the verse lets it. Mind the hearths: touching one warms it and cools both its neighbors.",
    "— M. Thorne, innkeeper. Visitors who walked the hearth causeway get the good prices."];
  if(s.name==="Keptmere Board")s.lines=[
    "KEPTMERE — THE KEPT SHORE, SIXTEENTH SHORE",
    "Inn and keepwright's bothy north, provisions southeast, and the Keptward Deep below the south stones. The kept lane walks east to the south road, when the verse lets it. Mind the nameplates: lift one, touch another, and they trade stands.",
    "— B. Loom, innkeeper. Visitors who walked the kept lane get the good prices, kept."];
  if(s.name==="Crossroads Signpost")s.lines=[
    "THE CROSSROADS","North: Gulvane Harbor. Southwest: Sothmere. East: the hearth causeway to Tendermere, when its verse is answered, and the marsh bridge to Vharune. South: the Crown causeway, when the pumps run.",
    "A kettle mark is carved in the post. Rest stops earn it."];
  if(s.name==="South Road Signpost")s.lines=[
    "SOUTH ROAD","Sothmere and its standing stones, southwest. The crossroads east, Gull's Rest west along the coast, and the kept lane west to Keptmere, when its verse is answered.",
    "Underneath, Wren's hand: 'Crabs have the right of way. They know it, too.'"];
});
function restStop6(x,y,name,line){
  staticInteract.push({map:"world",x:x,y:y,r:2.6,label:"Rest at "+name,verb:"REST",
    fn:function(){campRest6(name,line)}});
}
restStop6(56.5,74.5,"the hearth causeway kettle",
  "A roadside kettle at the foot of the hearth causeway, kept by whoever passed last. West the crossroads, east the tended shore, and the kettle exactly between, warming both arguments.");
restStop6(43.5,65.5,"the kept lane bench",
  "A listening bench where the kept lane leaves the south road, facing the pines. Someone has carved eight small lanterns in the armrest, in order.");
addChest("world",56,75,{gold:460},"Hearth lane cache");
addChest("world",46,59,{item:"elixir",amount:1},"Kept lane cache");
addPickup("hearthapple","world",57,70,2);
addPickup("amberplum","world",43,58,2);

/* the two hamlet coffers park until their shores rise (they had
   leaked onto the early route, lootable before their verses) */
var COFFERS6=[
  {label:"Tendermere coffer",shore:"tendermere",x:null,y:null},
  {label:"Keptmere coffer",shore:"keptmere",x:null,y:null}
];
function parkCoffers6(){
  COFFERS6.forEach(function(rec){
    var c=null;
    chests.forEach(function(o){if(o.label===rec.label)c=o});
    if(!c)return;
    if(rec.x==null&&c.x>-100){rec.x=c.x;rec.y=c.y}
    if(rec.x==null)return;
    if(shoreUp(rec.shore)){c.x=rec.x;c.y=rec.y}
    else{c.x=rec.x-1000;c.y=rec.y-1000}
  });
}
parkCoffers6();

/* ---------- HD drawing: buildings, trees, lamps, signs, crates ---------- */
var BUILDING_CELL6={
  "THE SIXTH VERSE":["inn","SIXTH VERSE","#6e2e14",7.6,-16],
  "THE HEARTHWRIGHT'S BOTHY":["workshop","HEARTHWRIGHT","#1f4e46",7.2,-16],
  "NESSA'S PROVISIONS":["provisions","NESSA'S PROVISIONS","#7a241c",7.0,-16],
  "THE SEVENTH VERSE":["inn","SEVENTH VERSE","#5e3a14",7.6,24],
  "THE KEEPWRIGHT'S BOTHY":["workshop","KEEPWRIGHT","#1f4e46",7.2,24],
  "TAMSIN'S PROVISIONS":["provisions","TAMSIN'S PROVISIONS","#6e3414",7.0,24]
};
var _drawBuilding6=drawBuilding;
drawBuilding=function(b,t){
  var def=BUILDING_CELL6[b.sign];
  if(!def){_drawBuilding6(b,t);return}
  var rg=region6(b.x+b.w/2,b.y+b.h);
  if(rg&&!regionUp6(rg))return;
  var cx=b.x+b.w/2,baseY=b.y+b.h+.95;
  ell(cx*TILE,(baseY-.1)*TILE,(b.w+2.6)*TILE*.46,15,"rgba(24,44,64,.30)");
  var alpha=behind(cx,baseY,4.6)?.45:1;
  if(!drawCell(APROP[def[0]],cx,baseY,def[3],{alpha:alpha,hue:def[4]}))return;
  if(alpha<1)return;
  glow(def[4]<0?"hearth":"amber",
    (cx+1.6)*TILE,(baseY-2.4)*TILE,64,.42+.12*Math.sin(t*8+cx));
  plaque(cx*TILE,baseY*TILE,def[1],def[2]);
};
var _drawTree6=drawTree;
drawTree=function(tr,t){
  var rg=region6(tr.x,tr.y);
  if(!rg||!regionUp6(rg)){_drawTree6(tr,t);return}
  shadow(tr.x+.5,tr.y+1.02,.78*tr.s);
  var sway=Math.sin(t*1.6+tr.x*1.7)*.01;
  drawCell(hash2(tr.x,tr.y)>.45?APROP.cloudberry:APROP.pine,
    tr.x+.5,tr.y+1.06,3.15*tr.s,
    {rot:sway,flip:hash2(tr.x,tr.y)>.5,hue:HUE6[rg]});
};
var _drawPalm6=drawPalm;
drawPalm=function(p,t){
  var rg=region6(p.x,p.y);
  if(!rg||!regionUp6(rg)){_drawPalm6(p,t);return}
  shadow(p.x+.5,p.y+1.02,.7);
  drawCell(APROP.cloudberry,p.x+.5,p.y+1.06,3.0,{hue:HUE6[rg]});
};
var _drawLamp6=drawLamp;
drawLamp=function(l,t){
  var rg=region6(l.x,l.y);
  if(!rg||!regionUp6(rg)){_drawLamp6(l,t);return}
  var x=(l.x+.5)*TILE,y=(l.y+1)*TILE;
  glow(GLOW6[rg],x,y-72,56,.6+.08*Math.sin(t*7+l.x*3+l.y));
  ell(x,y+2,13,5,"rgba(24,44,64,.30)");
  drawCell(APROP.sign,l.x+.5,l.y+1.04,2.4,{flip:hash2(l.x,l.y)>.5,hue:HUE6[rg]});
  circ(x,y-74,5,"#ffe9a8");
};
var _drawSign6=drawSign;
drawSign=function(s){
  var rg=region6(s.x,s.y);
  if(!rg||!regionUp6(rg)||/board/i.test(s.name||"")){_drawSign6(s);return}
  shadow(s.x+.5,s.y+1.02,.42);
  drawCell(APROP.sign,s.x+.5,s.y+1.05,2.2,{flip:hash2(s.x,s.y)>.5,hue:HUE6[rg]});
};
var _crateProp6=window.__crateProp,_rockProp6=window.__rockProp;
window.__crateProp=function(c){
  var rg=region6(c.x,c.y);
  if(rg&&regionUp6(rg)){
    shadow(c.x+.5,c.y+1.02,.5);
    drawCell(APROP.crates,c.x+.5,c.y+1.06,1.9,{flip:hash2(c.x,c.y)>.5,hue:HUE6[rg]});
    return true;
  }
  return _crateProp6?_crateProp6(c):false;
};
window.__rockProp=function(r){
  var rg=region6(r.x,r.y);
  if(rg&&regionUp6(rg)){
    shadow(r.x+.5,r.y+1.02,.62*r.s);
    drawCell(APROP.pine,r.x+.5,r.y+1.06,1.7*r.s,
      {flip:hash2(r.x,r.y)>.5,alpha:.96,hue:HUE6[rg]});
    return true;
  }
  return _rockProp6?_rockProp6(r):false;
};
var DRESS6=[
  ["arch",64.5,73.4,4.4,"tend"],
  ["bench",68.5,73.4,2.6,"tend"],
  ["fountain",76.5,70.4,3.2,"tend"],
  ["stall",79.5,73.4,3.2,"tend"],
  ["umbrella",65.5,70.4,2.8,"tend"],
  ["arch",42.5,63.4,4.4,"kept"],
  ["bench",32.5,63.4,2.6,"kept"],
  ["fountain",40.5,60.4,3.2,"kept"],
  ["stall",28.5,63.4,3.2,"kept"],
  ["umbrella",29.5,60.4,2.8,"kept"]
];
var _extraProps6=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraProps6)_extraProps6(add,vis,t);
  if(P.map!=="world")return;
  DRESS6.forEach(function(p){
    if(!regionUp6(p[4]))return;
    if(!vis(p[1],p[2]))return;
    add(p[2],function(){
      shadow(p[1],p[2]+.04,p[3]*.36);
      drawCell(APROP[p[0]],p[1],p[2]+.05,p[3],
        {hue:HUE6[p[4]],flip:hash2(p[1],p[2])>.5&&p[0]!=="arch"});
      if(p[0]==="arch")
        glow(GLOW6[p[4]],p[1]*TILE,(p[2]-2.2)*TILE,66,
          .5+.16*Math.sin(t*2.4+p[1]));
      if(p[0]==="fountain")
        glow("teal",p[1]*TILE,(p[2]-1.4)*TILE,48,.4+.12*Math.sin(t*3+p[1]));
    });
  });
  GATES6.forEach(function(g){
    if(!vis(g.x,g.y))return;
    add(g.y+1.2,function(){
      var open=g.openFn();
      shadow(g.x,g.y+1.24,1.4);
      drawCell(APROP.sign,g.x-1.8,g.y+1.3,3.0,{hue:HUE6[g.rg]});
      drawCell(APROP.sign,g.x+1.8,g.y+1.3,3.0,{flip:true,hue:HUE6[g.rg]});
      if(!open){
        drawCell(APROP.arch,g.x,g.y+1.3,3.8,{alpha:.97,hue:HUE6[g.rg]});
        glow(GLOW6[g.rg],g.x*TILE,(g.y-.8)*TILE,66,.55+.14*Math.sin(t*2.4));
      }else glow(GLOW6[g.rg],g.x*TILE,(g.y-.4)*TILE,54,.5+.1*Math.sin(t*7));
    });
  });
};

/* hamlet ground tints, baked per chunk over the painted ground */
var tintCache6={};
function tintChunk6(cx,cy){
  var key=cx+":"+cy+":"+(shoreUp("tendermere")?1:0)+(shoreUp("keptmere")?1:0);
  if(tintCache6[key]!==undefined)return tintCache6[key];
  var c=document.createElement("canvas");c.width=c.height=8*48;
  var g=c.getContext("2d"),any=false;
  for(var ly=0;ly<8;ly++)for(var lx=0;lx<8;lx++){
    var tx=cx*8+lx,ty=cy*8+ly;
    var rg=region6(tx,ty);if(!rg||!regionUp6(rg))continue;
    var t=tileAt(tx,ty);
    if(isSeaT(t)||t===T.DOCK||t===T.PLAZA||t===T.PATH)continue;
    var col=rg==="tend"
      ?(t===T.DIRT||t===T.BRIDGE?"rgba(245,205,170,.3)":
        t===T.ISAND?"rgba(252,232,200,.3)":"rgba(215,165,120,.2)")
      :(t===T.DIRT||t===T.BRIDGE?"rgba(240,215,170,.3)":
        t===T.ISAND?"rgba(250,238,205,.3)":"rgba(205,180,115,.2)");
    g.fillStyle=col;
    g.beginPath();g.ellipse(lx*48+24,ly*48+24,37,37,0,0,6.283);g.fill();
    g.fillStyle="rgba(255,255,255,.04)";
    g.beginPath();
    g.ellipse(lx*48+24,ly*48+26,34,24,hash2(tx,ty)*.6,0,6.283);
    g.fill();
    for(var i=0;i<7;i++){
      var hx=lx*48+hash2(tx*7+i,ty)*44+2,hy=ly*48+hash2(tx,ty*7+i)*44+2;
      g.fillStyle=rg==="tend"?(i%3?"rgba(200,120,70,.5)":"rgba(255,205,160,.6)")
                             :(i%3?"rgba(190,150,80,.5)":"rgba(255,230,170,.6)");
      g.beginPath();g.ellipse(hx,hy,6,2.6,0,0,6.283);g.fill();
    }
    any=true;
  }
  tintCache6[key]=any?c:null;
  return tintCache6[key];
}
var _groundChunks6=window.__groundChunks;
if(_groundChunks6){
  window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
    _groundChunks6(t,tx0,tx1,ty0,ty1);
    if(P.map!=="world")return;
    var cx0=Math.max(0,Math.floor(tx0/8)),cx1=Math.min(27,Math.floor(tx1/8));
    var cy0=Math.max(0,Math.floor(ty0/8)),cy1=Math.min(15,Math.floor(ty1/8));
    for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
      if(cy<6||cy>10||cx<2||cx>11)continue;  /* home-water hamlets only */
      var ov=tintChunk6(cx,cy);
      if(ov)ctx.drawImage(ov,cx*8*TILE,cy*8*TILE,8*TILE+.6,8*TILE+.6);
    }
  };
}

/* ---------- painted folk (hamlet3 sheet, rows in hamlet order) ---------- */
var folkLook6=new Map();
function mapFolk(name,row){
  var n=npcs.filter(function(o){
    return o.name===name})[0]; /* name-only: verse folk park at x-1000 until risen */
  if(n)folkLook6.set(n.look,row);
}
mapFolk("Mabel Thorne",0);
mapFolk("Tobin Ash",1);
mapFolk("Nessa Cole",2);
mapFolk("Ember Thorne",3);
mapFolk("Berta Loom",4);
mapFolk("Silas Quire",5);
mapFolk("Tamsin Reed",6);
mapFolk("Moth Loom",7);
var _drawPerson6=drawPerson;
drawPerson=function(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  var row=folkLook6.get(look);
  if(row==null){_drawPerson6(x,y,look,dir,walkPh,moving,opts);return}
  if(!ready(imgs.folk)){shadow(x,y+.12,.44);return}
  var now=performance.now()/1000;
  var h=2.34*TILE,w=h,cx=x*TILE,feet=y*TILE+5;
  shadow(x,y+.12,.44);
  var col=dir==="down"?0:dir==="up"?3:dir==="left"?2:1;
  var bob=moving?Math.abs(Math.sin(walkPh*2.6))*.05*TILE
                :Math.sin(now*1.8+x*2.1)*.012*TILE;
  ctx.save();
  ctx.translate(cx,feet-bob);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(cachedCell(imgs.folk,col*256,row*256,256,256,w,h),-w/2,-h*(250/256),w,h);
  ctx.restore();
  if(opts.flash){
    ctx.fillStyle="rgba(255,90,70,.38)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.46,w*.30,h*.46,0,0,6.283);ctx.fill();
  }
};

/* ---------- painted hearth + kept foes ---------- */
var FOE6={hearthclamp:[9,-18],hearthwraith:[10,-18],hearthbrute:[11,-18],
  hearthkeeper:[10,-18],keptclamp:[9,28],keptwraith:[10,28],
  keptbrute:[11,28],keeper:[10,28]};
var foeTintCache6={};
function tintedFoeRow6(row,hue){
  var key=row+":"+hue;
  if(foeTintCache6[key])return foeTintCache6[key];
  if(!ready(imgs.foes))return null;
  var c=document.createElement("canvas");c.width=1024;c.height=256;
  var g=c.getContext("2d");
  g.filter="hue-rotate("+hue+"deg) saturate(1.12)";
  g.drawImage(imgs.foes,0,row*256,1024,256,0,0,1024,256);
  foeTintCache6[key]=c;
  return c;
}
function drawFoe6(e,t){
  var def=FOE6[e.kind];
  if(!def)return false;
  var sheet=tintedFoeRow6(def[0],def[1]);
  if(!sheet||!ready(imgs.foes)){
    ell(e.x*TILE,e.y*TILE+12,24*e.scale,7*e.scale,"rgba(8,34,44,.4)");
    return true;
  }
  var boss=/hearthkeeper|keeper/.test(e.kind)&&e.scale>1.8;
  var big=boss?1.55:1;
  var cx=e.x*TILE;
  var hover=/wraith|keeper/.test(e.kind)?
    Math.sin(t*2.4+e.t)*4.5-8:0;
  var feet=e.y*TILE+10+hover;
  ell(cx,e.y*TILE+12,26*e.scale*big,7*e.scale,"rgba(8,34,44,.4)");
  glow(def[1]<0?"hearth":"amber",cx,feet-50*e.scale*big,56*e.scale*big,.32);
  var col=e.flash>0?3:(e.telegraph>0||e.lunge>0)?2:
    (e.moving?1+Math.floor(t*5+e.t)%2:Math.floor(t*1.6+e.t)%2);
  var h=2.15*e.scale*big*TILE,w=h*1.12;
  ctx.save();
  ctx.translate(cx,feet);
  if(e.dir==="right")ctx.scale(-1,1);
  if(e.flash>0)ctx.globalAlpha=.78;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(cachedCell(sheet,col*256,0,256,256,w,h),-w/2,-h,w,h);
  ctx.restore();
  if(e.telegraph>0){
    ctx.strokeStyle="rgba(242,205,114,.9)";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(cx,feet-h*.55,26+Math.sin(t*16)*4,0,6.283);ctx.stroke();
  }
  if(e.hp<e.maxHp&&e.hp>0){
    R(cx-22,feet-h-12,44,6,"rgba(10,30,44,.8)");
    R(cx-21,feet-h-11,42*clamp(e.hp/e.maxHp,0,1),4,"#f2cd72");
  }
  return true;
}
var _drawTideclamp6=drawTideclamp,_drawWraith6=drawWraith;
drawTideclamp=function(e,t){if(drawFoe6(e,t))return;_drawTideclamp6(e,t)};
drawWraith=function(e,t){if(drawFoe6(e,t))return;_drawWraith6(e,t)};

/* ---------- sailing-dialogue sweep (hearth + kept roads) ---------- */
var SWEEP6=[
  [/tended current/g,"hearth causeway"],
  [/Tended current/g,"Hearth causeway"],
  [/kept current/g,"kept lane"],
  [/Kept current/g,"Kept lane"],
  [/Tendermere dock/g,"Tendermere quay"],
  [/Keptmere dock/g,"Keptmere quay"]
];
function sweepText6(s){
  if(typeof s!=="string")return s;
  for(var i=0;i<SWEEP6.length;i++)s=s.replace(SWEEP6[i][0],SWEEP6[i][1]);
  return s;
}
npcs.forEach(function(n){
  if(!region6(n.x,n.y))return;
  if(n.lines)n.lines=n.lines.map(sweepText6);
  if(n.role)n.role=sweepText6(n.role);
});
var _showDialogue6=showDialogue;
showDialogue=function(name,lines,onDone){
  _showDialogue6(sweepText6(name),(lines||[]).map(sweepText6),onDone);
};

/* ---------- chart, objective, labels ---------- */
if(L.chartDests){
  L.chartDests.forEach(function(d){
    if(d.id==="tendermere"){
      d.gate="Hearth causeway east from the crossroads — when its verse is answered";
      d.desc="Tendermere, the Tended Shore: hearth terraces, orchard rows, Mabel's inn, Tobin's hearthwright's bothy, and the Hearthward Deep below. A road hamlet now, east of the crossroads.";
    }
    if(d.id==="keptmere"){
      d.gate="Kept lane west from the south road — when its verse is answered";
      d.desc="Keptmere, the Kept Shore: amber terraces, lantern rows, Berta's inn, Silas's keepwright's bothy, and the Keptward Deep below. A road hamlet now, in sight of the home beach.";
    }
    if(d.id==="bloomfall")
      d.desc="Bloomfall, the growing shore: Hazel's inn, the Tender's Loft, seedbeds, and the Rootward Deep below. A road hamlet; Tendermere and Keptmere walk home from it, when their verses let them.";
  });
}
var _updateObjective6=updateObjective;
updateObjective=function(){
  _updateObjective6();
  if(flag("bloomfallVisited")&&shoreUp("tendermere")&&!flag("tendermereVisited")&&P.map==="world")
    setObjective("The hearth stones have charted the <b>hearth causeway</b>: <b>Tendermere, the Tended Shore</b> lies east of the crossroads. Press <b>C</b> for the great chart.");
  else if(flag("tendermereVisited")&&shoreUp("keptmere")&&!flag("keptmereVisited")&&P.map==="world")
    setObjective("The lanterns have lit the <b>kept lane</b>: <b>Keptmere, the Kept Shore</b> waits west of the south road, in sight of home. Press <b>C</b> for the great chart.");
};
var _updatePrompt6=updatePrompt;
updatePrompt=function(){
  _updatePrompt6();
  if(P.map!=="world"||P.mode!=="foot"||!P.started)return;
  var label=null;
  if(dist(P.x,P.y,72,72)<13&&shoreUp("tendermere"))
    label=dist(P.x,P.y,72,72)<8?"Tendermere":"The Hearth Causeway";
  else if(dist(P.x,P.y,36,62)<13&&shoreUp("keptmere"))
    label=dist(P.x,P.y,36,62)<8?"Keptmere":"The Kept Lane";
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};

/* ---------- cutscene beats: hamlet arrivals, batch three ---------- */
function play6(id,steps,onDone){
  if(L.cutscenes&&L.cutscenes.play)
    return L.cutscenes.play(id,steps,onDone||function(){placeFollowers();updateObjective()},
      function(){placeFollowers()});
  return false;
}
function hamletArrival6(id,visited,xp,toastTitle,toastSub,innkeeper,lines){
  var arrivalFlag=id+"Arrival6";
  if(flag(arrivalFlag))return;
  setFlag(arrivalFlag);
  if(!flag(visited)){setFlag(visited);gainXp(xp,P.x,P.y)}
  toast(toastTitle,toastSub,6200);
  var px=P.x,py=P.y;
  play6(id+"-arrival",[
    {cam:[px+2,py-2],wait:.9},
    {fn:function(){
      var n=npcNamed(innkeeper);
      if(n){n.x=px+4.5;n.y=py-1;n.dir="down"}
      wrenNPC.x=px+1.6;wrenNPC.y=py+.4;wrenNPC.dir="down";
    },emote:["wren","note"]},
    {move:[innkeeper,[[px+4.5,py+.5],[px+2.6,py+.8]]],speed:2.7},
    {face:[innkeeper,"left"],emote:[innkeeper,"heart"]},
    {say:{who:innkeeper,text:lines[0]}},
    {say:{who:"Wren Halloway",text:lines[1]}},
    {say:{who:"You",text:lines[2],choice:[
      {label:lines[3],effect:function(){aff("Wren Halloway",1);return[lines[4]]}},
      {label:"“Together, as always.”",effect:function(){aff("Wren Halloway",2);
        return["Wren bumps your shoulder with hers, hard enough to count as punctuation. “Together,” she agrees. “Even home. Especially home — someone has to keep the kettle honest, and it was never going to be you.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
function triggerCheck6(){
  if(!P.started||P.mode!=="foot"||uiOpen)return;
  if(L.cutscenes&&L.cutscenes.state().active)return;
  if(P.map!=="world")return;
  if(!flag("tendermereArrival6")&&shoreUp("tendermere")&&
     P.x>62&&dist(P.x,P.y,72,72)<10){
    hamletArrival6("tendermere","tendermereVisited",34,
      "TENDERMERE — THE TENDED SHORE","Hearth terraces, orchard rows, and the Hearthward Deep below.",
      "Mabel Thorne",[
      "Mabel Thorne. I keep the inn, the road ledger, and the sixth verse, in that order of difficulty. You walked the hearth causeway, captain — stones and all. The shore rose for your verse; the road just kept the appointment, tended.",
      "Scout's report: hearth terraces, orchard rows, and below us the Hearthward Deep, where the Hearthkeeper keeps the seventh hearth. Together, as always. Eat before the dungeon — tending is hungry work.",
      "Hearthapples glow in the orchard rows like small kept suns, and every hearth in Tendermere is banked exactly the way somebody's grandmother insisted.",
      "“Warm one, cool its neighbors.”",
      "“That's the rule below,” Mabel agrees, raising her cup to the hearths. “Wake all seven blazing and the Deep stands up. Eat first, captain.”"]);
    return;
  }
  if(!flag("keptmereArrival6")&&shoreUp("keptmere")&&
     P.x<41.5&&dist(P.x,P.y,36,62)<8){
    hamletArrival6("keptmere","keptmereVisited",36,
      "KEPTMERE — THE KEPT SHORE","Amber terraces, lantern rows, and the Keptward Deep below.",
      "Berta Loom",[
      "Berta Loom. I keep the inn, the road ledger, and the seventh verse, in that order of difficulty. You walked the kept lane, captain, in sight of your own beach. Seven verses to find a shore you could see from home. The deep has a sense of humor, kept.",
      "Scout's report: amber terraces, lanterns in a careful row, and below the south stones the Keptward Deep. Together, as always — and mind the nameplates. Lift one, and its neighbor notices.",
      "Amberplums lean over the lane like slow weather, and the lanterns here burn in the order the notes were kept, which nobody will explain twice.",
      "“Tide, gale, below, prism, above, dusk, margin, kept.”",
      "“That's the way below,” Berta says, pleased. “Moth swears by it. Eat first, captain — keeping is hungry work, and Nextmere can wait in the margin a while longer.”"]);
    return;
  }
}

/* ---------- romance road camps, second set (regard-gated) ---------- */
var CAMP6=[
  {id:"camp4",regard:10,title:"The road camp — the satchel",
   steps:function(px,py){return[
    {cam:[px+1,py-1],wait:.8},
    {fn:function(){wrenNPC.x=px+3.4;wrenNPC.y=py-1.2;wrenNPC.dir="down"},
     emote:["wren","note"]},
    {move:["wren",[[px+2.2,py+.2],[px+1.3,py+.7]]],speed:2.4},
    {face:["wren","left"],face2:null},
    {say:{who:"The road camp",text:"Kettle on, boots off, the road going quiet. Wren sits close enough that her shoulder nearly touches yours, mending the strap of her Orb satchel by firelight, tongue between her teeth. The satchel has carried other people's Orbs between every town on the chart. It has never once been mended sitting still."}},
    {say:{who:"Wren Halloway",text:"Hold the lantern, captain. No — steady. Like you mean it. ...There. Orb-runner's rule: a strap you mend in the dark holds longer, because you were paying attention. I re-routed a run last spring, did I tell you? Lantern Rock to Gulvane, the long way, past your door. Twice. The short road was washed out. It wasn't, but the long way had better light."}},
    {say:{who:"You",text:"She says it to the strap, not to you, which is how Wren says the true things. The lantern is warm in your hand. Her hair smells of woodsmoke and plum.",choice:[
      {label:"Hold the light steady, and say nothing",effect:function(){aff("Wren Halloway",2);
        return["You hold the light steady. She mends in silence a while, then, very quietly: “Good hands, captain.” The strap holds. So does the quiet. Maren, charting by her own lantern, draws a small heart in the margin and turns it into a compass rose out of habit."]}},
      {label:"“Better light. Past my door.”",effect:function(){aff("Wren Halloway",2);
        return["“Don't,” she says, but she's smiling into the fire so you won't see, and failing, the way she fails at exactly one thing. “A scout checks the road. Your door is on a road. Eat your supper.” She passes you the first cup without looking, the way she has since you were both nine."]}},
      {label:"“Next run, I'll walk it with you.”",effect:function(){aff("Wren Halloway",1);
        return["“You'd slow me down,” she says. Then, after a moment, honestly: “You'd keep up. You always keep up. That's the problem with you, captain — you're the only one who does.” She ties off the strap and bumps your shoulder with hers, hard enough to count as punctuation."]}}
    ]}},
    {emote:["wren","heart"],wait:.7},
    {camFollow:true,fn:function(){placeFollowers()}}
   ]}},
  {id:"camp5",regard:16,title:"The road camp — second watch",
   steps:function(px,py){return[
    {cam:[px+1,py-1],wait:.8},
    {fn:function(){wrenNPC.x=px+3.2;wrenNPC.y=py+.8;wrenNPC.dir="down"},
     emote:["captain","zzz"]},
    {move:["wren",[[px+1.6,py+.6]]],speed:2.2},
    {face:["wren","left"],emote:["wren","bang"]},
    {say:{who:"The road camp",text:"Second watch, properly: a boot, a kettle, and no mercy whatsoever — exactly as promised, a road ago. But Wren doesn't go back to her bedroll. She sits down beside you instead, close, and pours two cups like this was always the arrangement."}},
    {say:{who:"Wren Halloway",text:"Your mother asked me again. At the market. 'Is that your... friend... eating properly?' She does the pause on purpose now. She's enjoying herself. — I told her the friend eats like a captain, which is to say when reminded. She sent jam. For the friend. I ate some. Scout's tax."}},
    {say:{who:"You",text:"The fire ticks. Somewhere under the road, very far down, something old is listening, and for once it can listen to this: two people who have known each other since knee-high, not saying the thing, warm as the fire.",choice:[
      {label:"“She knows, Wren.”",effect:function(){aff("Wren Halloway",2);
        return["“She's known since we were nine and I hid in your sail locker,” Wren says. “Everyone knows, captain. The gulls know. You're the last chart with a blank in it.” She says it lightly, and stays sitting exactly where she is, shoulder against yours, which is not light at all."]}},
      {label:"“Friend, scout, Orb-runner. In that order.”",effect:function(){aff("Wren Halloway",2);
        return["“On weekdays,” she corrects, and something in her voice has years in it. “Weekends the order's under review.” She drinks her tea. Neither of you moves. The stars do their slow arithmetic, and for once the sum comes out in your favor."]}},
      {label:"Pass her the jam, scout's tax and all",effect:function(){aff("Wren Halloway",1);
        return["She takes it, and your hand, briefly, by accident that neither of you corrects. “Good jam,” she says, to the fire. “Your mother made it for the friend. The friend appreciates it. The friend appreciates—” She stops. “Eat, captain.”"]}}
    ]}},
    {emote:["wren","heart"],wait:.7},
    {camFollow:true,fn:function(){placeFollowers()}}
   ]}},
  {id:"camp6",regard:22,title:"The road camp — half a step",
   steps:function(px,py){return[
    {cam:[px+2,py-2],wait:.8},
    {fn:function(){wrenNPC.x=px+4.2;wrenNPC.y=py-2.4;wrenNPC.dir="down"},
     emote:["wren","note"]},
    {move:["wren",[[px+2.6,py-.6],[px+1.4,py+.4]]],speed:2.6},
    {face:["wren","left"]},
    {say:{who:"The road camp",text:"Dawn coming up the color of weak tea, the crew packing in a row like punctuation. Wren does her scout's circuit — road clear, kettle cold, crabs with the right of way — and then, instead of taking her place half a step ahead where she can see trouble first, she stops beside you. Deliberately beside you."}},
    {say:{who:"Wren Halloway",text:"Scout's report, captain, and I want it noted I said this calmly: I've walked half a step ahead of you since we were nine, so trouble hits me first. That's the arrangement. That's always been the arrangement. — I'm changing it. Beside you. Trouble can queue like everyone else. If that's... if the captain has no objection."}},
    {say:{who:"You",text:"She is looking at the road, not at you, which is how Wren says the true things. Her hand hangs loose at her side, close enough to yours that the distance is a decision.",choice:[
      {label:"Match her pace, shoulder to shoulder",effect:function(){aff("Wren Halloway",2);
        return["You match her pace. She lets out a breath she would deny holding. “Together, then,” she says. “As always. Only... beside, now.” The road unrolls ahead, and for the first time since you were nine, you see exactly what she sees, at exactly the same moment. It looks like morning."]}},
      {label:"“Together, as always.”",effect:function(){aff("Wren Halloway",2);
        return["“Together,” she agrees, and bumps your shoulder with hers, hard enough to count as punctuation — and then, instead of moving ahead, she stays. “As always,” she says quietly. “Only more so.” Maren, behind you, closes her chart with great care and says nothing at all, loudly."]}},
      {label:"Say nothing. Walk beside her.",effect:function(){aff("Wren Halloway",1);
        return["You say nothing, and walk beside her, and after a hundred paces her hand brushes yours, once, like a note being passed. Neither of you corrects it. The deep, very far down, listens to two people walking in step, and keeps its opinions to itself, for once."]}}
    ]}},
    {emote:["wren","heart"],wait:.8},
    {camFollow:true,fn:function(){placeFollowers()}}
   ]}}
];
function nextCamp6(){
  if(!flag("camp3"))return null;
  for(var i=0;i<CAMP6.length;i++)
    if(!flag(CAMP6[i].id))return CAMP6[i];
  return null;
}
function campEligible6(){
  var beat=nextCamp6();
  return beat&&P.wrenJoined&&wrenRegard()>=beat.regard?beat:null;
}
function playCamp6(beat){
  setFlag(beat.id);
  var px=P.x,py=P.y;
  play6(beat.id,beat.steps(px,py));
}
function campRest6(name,line){
  var st=stats();
  var healed=healPlayer(Math.ceil(st.maxHp*.5));
  var mp=restoreMp(Math.ceil(st.maxMp*.5));
  SFX.heal();updateHUD();
  var restLine=(healed||mp)?
    "The crew eats, mends, and watches the road go by. (+HP/MP)":
    "The crew is already hale. The kettle, however, is non-negotiable.";
  var beat=campEligible6();
  if(beat&&L.cutscenes&&L.cutscenes.play){
    showDialogue(name,[line+" "+restLine],function(){playCamp6(beat)});
    return;
  }
  var lines=[line,restLine];
  var next=nextCamp6();
  if(next&&P.wrenJoined)
    lines.push("Wren takes first watch without being asked, the way she takes most things: early, and personally. Some evenings on the road are still ahead of you both — she'll know the right one when it comes.");
  showDialogue(name,lines);
}
/* every road rest stop can host the second set of camp beats */
staticInteract.forEach(function(it){
  if(it.map!=="world"||!/^Rest at /.test(it.label||""))return;
  if(it.__camp6)return;
  it.__camp6=true;
  var orig=it.fn;
  it.fn=function(){
    var beat=campEligible6();
    if(beat&&L.cutscenes&&L.cutscenes.play){
      var st=stats();
      healPlayer(Math.ceil(st.maxHp*.5));
      restoreMp(Math.ceil(st.maxMp*.5));
      SFX.heal();updateHUD();
      playCamp6(beat);
      return;
    }
    orig();
  };
});

/* ---------- save migration + re-assert ---------- */
function reassert6(){
  var gen=window.__shoreSyncGen||0;
  reassert6._n=(reassert6._n||0)+1;
  if(reassert6._gen===gen&&reassert6._n%12!==0){assertGates6();return}
  reassert6._gen=gen;
  for(var k in laid6){
    var p=k.split(","),x=+p[0],y=+p[1],rec=laid6[k];
    var cur=tileAt(x,y);
    if(!isSeaT(rec.t)&&isSeaT(cur)){
      worldTiles[y][x]=rec.t;worldSolid[y][x]=rec.s;
    }
  }
  myProps6.forEach(function(o){
    if(o.x<-100)return;
    if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null)worldSolid[o.y][o.x]=true;
  });
  parkCoffers6();
  assertGates6();
}
if(typeof L.loadSaveCode==="function"){
  var _loadSave6=L.loadSaveCode;
  L.loadSaveCode=function(code){
    var want=null;
    try{
      var parts=String(code||"").trim().split(".");
      if(parts.length===3&&parts[0]==="LEV2"){
        var data=JSON.parse((L.decodeSaveBody||function(s){return decodeURIComponent(escape(atob(s)))})(parts[1]));
        if(data&&data.P)want={x:Number(data.P.x),y:Number(data.P.y),map:data.P.map};
      }
    }catch(e){}
    var ok=_loadSave6(code);
    if(!ok)return ok;
    reassert6._gen=-1;reassert6();
    if(want&&want.map==="world"&&region6(want.x,want.y)&&
       !isSeaT(tileAt(Math.floor(want.x),Math.floor(want.y)))&&
       !worldSolid[Math.floor(want.y)][Math.floor(want.x)]){
      P.map="world";P.mode="foot";P.x=want.x;P.y=want.y;
      placeFollowers();cam.x=P.x*TILE;cam.y=P.y*TILE;
    }
    return ok;
  };
}
if(window.__shoreDiffs){
  Object.keys(window.__shoreDiffs).forEach(function(id){
    window.__shoreDiffs[id]=window.__shoreDiffs[id].filter(function(d){
      return !laid6[d[0]+","+d[1]];
    });
  });
}
setInterval(function(){
  reassert6();
  triggerCheck6();
},700);

/* ---------- verification harness ---------- */
function bfs6(from,to){
  var seen={},q=[[Math.floor(from[0]),Math.floor(from[1])]];
  seen[q[0][0]+","+q[0][1]]=1;
  var tx=Math.floor(to[0]),ty=Math.floor(to[1]);
  while(q.length){
    var cur=q.shift(),x=cur[0],y=cur[1];
    if(x===tx&&y===ty)return true;
    var dirs=[[1,0],[-1,0],[0,1],[0,-1]];
    for(var i=0;i<4;i++){
      var nx=x+dirs[i][0],ny=y+dirs[i][1],k=nx+","+ny;
      if(seen[k]||nx<0||ny<0||nx>=MW||ny>=MH)continue;
      if(worldSolid[ny][nx])continue;
      seen[k]=1;q.push([nx,ny]);
    }
  }
  return false;
}
var fpsSample6=null;
L.cycle6={
  gates:GATES6,
  pathTest:function(){
    var plaza=[45.5,33.5];
    var dests={crossroads:[55,72],hearthGateWest:[56,72],
      tendermere:[72,72],tendermereInn:[69,71],southRoad:[44,62],
      keptmere:[36,62],keptmereInn:[33,61],sothmere:[26,84],
      gullsRest:[15,64]};
    var out={tendermereUp:shoreUp("tendermere"),
      keptmereUp:shoreUp("keptmere")};
    Object.keys(dests).forEach(function(k){out[k]=bfs6(plaza,dests[k])});
    return out;
  },
  spacingAudit:function(){
    return{before:spacingBefore6,after:spacingAudit6(),cleared:cleared6};
  },
  campState:function(){
    var next=nextCamp6();
    return{regard:wrenRegard(),camp3:flag("camp3"),
      next:next?next.id:null,nextRegard:next?next.regard:null,
      eligible:!!campEligible6(),
      done:CAMP6.map(function(b){return flag(b.id)})};
  },
  state:function(){
    return{tendermereUp:shoreUp("tendermere"),
      keptmereUp:shoreUp("keptmere"),
      tendermereVisited:flag("tendermereVisited"),
      keptmereVisited:flag("keptmereVisited"),
      sheets:{props:ready(imgs.props),folk:ready(imgs.folk),
        foes:ready(imgs.foes)},
      map:P.map,x:+P.x.toFixed(2),y:+P.y.toFixed(2)};
  },
  perf:function(){
    if(fpsSample6)return fpsSample6;
    fpsSample6={measuring:true};
    var frames=0,start=performance.now();
    function tick(){
      frames++;
      if(performance.now()-start<2000)requestAnimationFrame(tick);
      else fpsSample6={fps:Math.round(frames*1000/(performance.now()-start)),
        frames:frames,map:P.map,x:+P.x.toFixed(1),y:+P.y.toFixed(1)};
    }
    requestAnimationFrame(tick);
    return fpsSample6;
  }
};
if(L.cutscenes&&L.cutscenes.replay){
  var _replay6=L.cutscenes.replay;
  L.cutscenes.replay=function(id){
    if(id==="tendermere"){delete P.q.scenes.tendermereArrival6;triggerCheck6()}
    else if(id==="keptmere"){delete P.q.scenes.keptmereArrival6;triggerCheck6()}
    else if(id==="camp4"||id==="camp5"||id==="camp6"){
      var beat=null;
      CAMP6.forEach(function(b){if(b.id===id)beat=b});
      if(beat)play6(beat.id,beat.steps(P.x,P.y));
    }
    else _replay6(id);
  };
}
L.version="wick-night-6-home-water-hamlets-road-camps";
})();
