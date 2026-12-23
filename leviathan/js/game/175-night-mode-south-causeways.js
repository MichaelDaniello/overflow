/* =====================================================================
   WICK — NIGHT MODE CYCLE 3: THE SOUTH CAUSEWAYS
   The washed-out south/southwest causeways are mended: Galehaven
   south from Frostmere (Ember Warden silenced), Castle Vaelmere
   southwest past Sothmere (Tempest Warden silenced, Briony),
   Port Serein south past the Crown and east along the south-coast
   road from Vaelmere (Drowned Herald silenced). Full biomes on
   foot, spread wide, painted HD (south + serein atlases, two folk
   sheets — no procedural fallback in the three towns), dark towers
   on all three shores, road gates in place of currents, arrivals
   as real cutscenes, plus Tova / Thawing Vault / Emberdeep beats.
   Aurelith stays charted beyond its washed-out causeway.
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
function galeOpen(){return flag("kilnBoss")||flag("stormVisited")}
function vaelOpen(){return flag("tempestBoss")||flag("castleVisited")}
function sereinOpen(){return flag("heraldBoss")||flag("saltVisited")}

/* ---------- painted sheets (lazy, held; shadow-only until decoded) ---------- */
var imgs={};
["south","serein","folkA","folkB","foes"].forEach(function(k){
  var im=new Image();
  im.src="assets/"+{south:"south-props-hd.webp",serein:"serein-props-hd.webp",
    folkA:"south-npcs-a-hd.webp",folkB:"south-npcs-b-hd.webp",
    foes:"east-foes-hd.webp"}[k];
  imgs[k]=im;
});
function ready(im){return im&&im.complete&&im.naturalWidth>0}
var SPROP={sailloft:[0,0],squall:[1,0],fishshack:[2,0],castle:[3,0],
  provisions:[0,1],armory:[1,1],crownkettle:[2,1],stormtower:[3,1],
  watchtower:[0,2],portal:[1,2],windpine:[2,2],plum:[3,2],
  sign:[0,3],crates:[1,3],kite:[2,3],reliquary:[3,3]};
var GPROP={mug:[0,0],glassworks:[1,0],anouk:[2,0],spire:[3,0],
  conservatory:[0,1],saltpine:[1,1],prism:[2,1],kite:[3,1],
  saltrock:[0,2],sign:[1,2],crates:[2,2],pergola:[3,2],
  lantern:[0,3],cottage:[1,3],pool:[2,3],reliquary:[3,3]};
var cellCache3={};
function cachedCell(im,sx,sy,sw,sh,dw,dh){
  var key=im.src+"|"+sx+","+sy+"|"+Math.round(dw)+"x"+Math.round(dh);
  if(cellCache3[key])return cellCache3[key];
  var scale=Math.min(2.4,(typeof SCALE==="number"?SCALE:1.6)*1.25);
  var c=document.createElement("canvas");
  c.width=Math.max(2,Math.round(dw*scale));c.height=Math.max(2,Math.round(dh*scale));
  var g=c.getContext("2d");g.imageSmoothingEnabled=true;
  g.drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);
  if(Object.keys(cellCache3).length>220)cellCache3={};
  cellCache3[key]=c;
  return c;
}
function drawCell(im,cell,cx,baseY,hTiles,opts){
  opts=opts||{};
  if(!ready(im))return false;
  var h=hTiles*TILE,w=h*(opts.wide||1);
  ctx.save();
  if(opts.alpha!=null)ctx.globalAlpha=opts.alpha;
  ctx.translate(cx*TILE,baseY*TILE);
  if(opts.rot)ctx.rotate(opts.rot);
  if(opts.flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(cachedCell(im,cell[0]*320,cell[1]*320,320,320,w,h),
    -w/2,-h*(312/320),w,h);
  ctx.restore();
  return true;
}
var glowCache={};
function glow(kind,x,y,r,alpha){
  if(!glowCache[kind]){
    var c=document.createElement("canvas");c.width=c.height=128;
    var g=c.getContext("2d");
    var stops={warm:["rgba(255,222,150,.85)","rgba(255,205,120,0)"],
      teal:["rgba(120,240,230,.85)","rgba(70,200,210,0)"],
      plum:["rgba(255,190,225,.85)","rgba(200,110,170,0)"],
      prism:["rgba(190,240,255,.9)","rgba(150,140,255,0)"],
      gold:["rgba(255,230,160,.9)","rgba(242,205,114,0)"]}[kind];
    var gr=g.createRadialGradient(64,64,2,64,64,64);
    gr.addColorStop(0,stops[0]);gr.addColorStop(1,stops[1]);
    g.fillStyle=gr;g.fillRect(0,0,128,128);
    glowCache[kind]=c;
  }
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowCache[kind],x-r,y-r,r*2,r*2);ctx.restore();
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
  var fs=hit.fs;
  ctx.font="800 "+fs+"px Cinzel,serif";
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
function region3(x,y){
  if(y>=102&&x>=104)return"gale";
  if(y>=100&&x<44)return"vael";
  if(y>=102&&x>=44&&x<82)return"serein";
  return null;
}

/* ---------- geography: the south continent, spread ---------- */
function tileAt(x,y){return worldTiles[y]?worldTiles[y][x]:T.SEA}
function isSeaT(t){return t===T.SEA||t===T.SHALLOW}
var laid={};
function lay(x,y,t,solid){
  if(x<0||y<0||x>=MW||y>=MH)return;
  worldTiles[y][x]=t;worldSolid[y][x]=!!solid;
  laid[x+","+y]={t:t,s:!!solid};
}
/* Aurelith keeps its channel; verse shores keep their water */
function maskedSouth(x,y){
  if(x>=80&&x<=108&&y>=104)return true;        /* Aurelith + its channels */
  if(y>=122)return true;                       /* south sea rim */
  var shores=window.__SHORES||[];
  for(var i=0;i<shores.length;i++){
    var sh=shores[i];
    if(sh.y<90||sh.x>130)continue;
    var dx=(x+.5-sh.x)/(sh.rx+1.6),dy=(y+.5-sh.y)/(sh.ry+1.6);
    if(dx*dx+dy*dy<1)return true;
  }
  return false;
}
var LOBES3=[
  [124,115,17,8.2],     /* Galehaven, spread */
  [24,112,17.5,9.5],    /* Vaelmere, spread */
  [62,112,15.5,8.5],    /* Serein, spread */
  [45,113,8,6]          /* south-coast country Vaelmere<->Serein */
];
(function stampSouth(){
  var x,y,i;
  for(y=96;y<124;y++)for(x=0;x<148;x++){
    if(!isSeaT(tileAt(x,y))||maskedSouth(x,y))continue;
    var dBest=1e9;
    for(i=0;i<LOBES3.length;i++){
      var b=LOBES3[i],dx=(x+.5-b[0])/b[2],dy=(y+.5-b[1])/b[3];
      var d=dx*dx+dy*dy;if(d<dBest)dBest=d;
    }
    if(dBest>=1)continue;
    if(dBest>.8&&hash2(x*1.83,y*1.41)<(dBest-.8)*3.2)continue;
    lay(x,y,T.IGRASS,false);
  }
  var rim=[];
  for(y=96;y<124;y++)for(x=0;x<148;x++){
    if(!laid[x+","+y]||tileAt(x,y)!==T.IGRASS)continue;
    if(isSeaT(tileAt(x+1,y))||isSeaT(tileAt(x-1,y))||
       isSeaT(tileAt(x,y+1))||isSeaT(tileAt(x,y-1)))rim.push([x,y]);
  }
  rim.forEach(function(p){lay(p[0],p[1],T.ISAND,false)});
  for(y=96;y<124;y++)for(x=0;x<148;x++){
    if(tileAt(x,y)!==T.SEA||maskedSouth(x,y))continue;
    var near=false;
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
      var nt=tileAt(x+d[0],y+d[1]);
      if(nt!==T.SEA&&nt!==T.SHALLOW)near=true;
    });
    if(near)lay(x,y,T.SHALLOW,true);
  }
})();
function stampRoad3(points,r,tile){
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
        if(isSeaT(t)&&maskedSouth(xx,yy)&&tile!==T.BRIDGE)continue;
        if(worldSolid[yy]&&worldSolid[yy][xx]&&!isSeaT(t))continue;
        lay(xx,yy,tile,false);
      }
    }
  }
}
var ROADS3=[
  {pts:[[122,98],[121,103],[121,108],[119,113],[116,115]],r:1.8,tile:T.DIRT}, /* Frostmere->Galehaven */
  {pts:[[132,115],[136,114],[138,114]],r:1.4,tile:T.DIRT},                    /* Galehaven->storm tower */
  {pts:[[124,119],[128,120],[132,120]],r:1.4,tile:T.DIRT},                    /* plum garden loop */
  {pts:[[26,94],[29,99],[31,104],[32,108],[33,111]],r:1.8,tile:T.DIRT},       /* Sothmere->Vaelmere */
  {pts:[[14,111],[10,112],[8,114]],r:1.4,tile:T.DIRT},                        /* orchard west */
  {pts:[[34,111],[37,112],[39,113]],r:1.4,tile:T.DIRT},                       /* Vaelmere->watchtower */
  {pts:[[64,100],[64,104],[63,108],[62,111]],r:1.8,tile:T.DIRT},              /* Crown->Serein */
  {pts:[[34,111],[40,112],[46,112],[52,111]],r:1.7,tile:T.DIRT},              /* south-coast road */
  {pts:[[70,112],[74,113],[76,113]],r:1.4,tile:T.DIRT},                       /* Serein->spire */
  {pts:[[58,117],[54,118],[51,117]],r:1.3,tile:T.DIRT}                        /* salt flats west */
];
ROADS3.forEach(function(rd){stampRoad3(rd.pts,rd.r,rd.tile)});
/* causeway bridges where the roads cross open water */
stampRoad3([[121,103],[120,112]],1.8,T.BRIDGE);
stampRoad3([[29,99],[32,108]],1.8,T.BRIDGE);
stampRoad3([[64,101],[63,108]],1.8,T.BRIDGE);
stampRoad3([[38,112],[50,111.4]],1.7,T.BRIDGE);

/* ---------- road gates in place of currents ---------- */
function rectTiles(x0,y0,x1,y1){
  var a=[];for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)a.push([x,y]);return a;
}
var GATES3=[
  {id:"stormgate",x:120.5,y:107.5,ix:120.5,iy:105.5,tiles:rectTiles(118,107,123,109),
   name:"The Storm Causeway",label:"Examine the storm causeway gate",
   openFn:galeOpen,
   why:"Storm wrack banks the causeway gate to the crossbar — sailcloth, spar-wood, and a kite string humming in a key nobody tuned. Sanna's mark is carved under the latch: “The weather lets go for a crew that silenced the Ember Warden first. Mountain, captain. Then Galehaven.”",
   open:"The wrack has been hauled clear and stacked for firewood. Galehaven's kites argue overhead, and the road south walks dry."},
  {id:"listengate",x:31.5,y:103.5,ix:30.5,iy:101.5,tiles:rectTiles(29,103,34,105),
   name:"The Listening Causeway",label:"Examine the listening causeway gate",
   openFn:vaelOpen,
   why:"Plum banners hang across the causeway gate, still as held breath, and the gate bell does not swing though the wind is up. A herald's chalk: “Vaelmere receives crews the storm has pointed true. Tempest Warden first, captain. Then audience.”",
   open:"The banners snap once, politely, and stand aside. Castle Vaelmere holds audience southwest, and the road walks to it."},
  {id:"prismgate",x:63.5,y:104.5,ix:63.5,iy:102.5,tiles:rectTiles(61,104,66,106),
   name:"The Prism Causeway",label:"Examine the prism causeway gate",
   openFn:sereinOpen,
   why:"Light stands across the causeway in four colors, solid as glass and twice as patient. Odile's chalk on the post: “Serein lets go for a crew that raised the banners true and silenced the Herald. Court first, captain. Then brightness.”",
   open:"The light has stepped aside into the spires where it belongs. Port Serein shines south, and the road walks into it."},
  {id:"prismgateW",x:46.5,y:112,ix:43.5,iy:112,tiles:rectTiles(45,106,47,119),
   name:"The Saltglass Gate",label:"Examine the saltglass gate",
   openFn:sereinOpen,
   why:"A wall of saltglass prisms bars the south-coast road, refracting the whole shore into four patient colors. Pippa's kite string is tied to the latch with a note: “Herald first. Then Serein. Don't lick the gate. — P.”",
   open:"The prisms have folded back into the flats like a hand unclenching. The south-coast road walks east to Port Serein."}
];
function assertGates3(){
  GATES3.forEach(function(g){
    var open=g.openFn();
    g.tiles.forEach(function(t){
      if(worldTiles[t[1]]&&worldTiles[t[1]][t[0]]!=null)
        worldSolid[t[1]][t[0]]=!open;
    });
  });
}
GATES3.forEach(function(g){
  staticInteract.push({map:"world",x:g.ix,y:g.iy,r:3.6,label:g.label,verb:"EXAMINE",
    fn:function(){
      showDialogue(g.name,[g.openFn()?g.open:g.why]);
      if(!g.openFn())SFX.deny();
    }});
});
assertGates3();

/* ---------- dressing: painted props, spread out ---------- */
var myProps3=[];
function addProp3(arr,obj){
  arr.push(obj);myProps3.push(obj);
  if(worldSolid[obj.y]&&worldSolid[obj.y][obj.x]!=null)worldSolid[obj.y][obj.x]=true;
}
function nearRoad3(x,y){
  for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++){
    var t=tileAt(x+dx,y+dy);
    if(t===T.DIRT||t===T.BRIDGE||t===T.DOCK||t===T.PLAZA)return true;
  }
  return false;
}
(function dressSouth(){
  var x,y,h;
  for(y=100;y<123;y++)for(x=2;x<146;x++){
    if(!laid[x+","+y])continue;
    var t=tileAt(x,y);
    if(t!==T.IGRASS||nearRoad3(x,y)||worldSolid[y][x])continue;
    var rg=region3(x,y);if(!rg)continue;
    if(dist(x,y,124,116)<10||dist(x,y,24,112)<10||dist(x,y,62,112)<10)continue;
    h=hash2(x*3.9,y*2.7);
    if(h<.04)addProp3(TREES,{x:x,y:y,pine:rg!=="vael",s:.9+hash2(x,y*3)*.35,south3:rg});
    else if(h>.972)addProp3(ROCKS,{x:x,y:y,s:1+hash2(y*7,x)*.5,south3:rg});
  }
  [[120,105],[118,111],[135,112],[30,101],[33,107],[10,110],[37,110],
   [65,102],[60,109],[43,110],[49,114],[73,111],[55,116],[127,118]
  ].forEach(function(p){
    var spots=[p,[p[0]-2,p[1]],[p[0]+2,p[1]],[p[0],p[1]-2],[p[0],p[1]+2]];
    for(var i=0;i<spots.length;i++){
      var t=tileAt(spots[i][0],spots[i][1]);
      if(isSeaT(t)||t===T.DIRT||t===T.BRIDGE||t===T.DOCK)continue;
      if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
      addProp3(LAMPS,{x:spots[i][0],y:spots[i][1],south3:region3(spots[i][0],spots[i][1])});
      return;
    }
  });
})();
var SIGNS3=[
  {x:118,y:104,name:"Storm Causeway Signpost",lines:["STORM CAUSEWAY — MENDED","Galehaven south over the causeway, when the weather lets go. Sail loft, inn, fish shack, and the portal ring east — dawn east, aurora north, deep south, hearth west.","Sanna's mark: 'Ember Warden first. The weather keeps its own order.'"]},
  {x:28,y:100,name:"Listening Causeway Signpost",lines:["LISTENING CAUSEWAY — MENDED","Castle Vaelmere southwest, when the banners stand aside. Queen Alis holds audience; Ser Briony Hart announces. Storm, frost, ember, tide.","A herald's chalk: 'Tempest first, captain. Then audience.'"]},
  {x:66,y:102,name:"Prism Causeway Signpost",lines:["PRISM CAUSEWAY — MENDED","Port Serein south over the causeway, when the light lets go. Inn, glassworks, provisions, and the Sunken Conservatory below — dawn, noon, sea, dusk.","Odile's chalk: 'Herald first. Then brightness.'"]},
  {x:42,y:110,name:"South-Coast Road Signpost",lines:["THE SOUTH-COAST ROAD","West: Castle Vaelmere. East: Port Serein, when the saltglass gate folds. The kettle at the midpoint is kept by whoever passed last, and the prisms keep the light.","Someone has carved a small banner, and under it, a smaller prism."]},
  {x:137,y:112,name:"Storm Tower Signpost",lines:["THE STORM TOWER","Galehaven's dark tower. The vanes turn during squalls. Nobody turns them. Sanna says that's the weather clearing its throat."]},
  {x:38,y:110,name:"Vaelmere Watchtower Signpost",lines:["THE WATCHTOWER","Vaelmere's dark tower, plum banner and all. The bell rings during banner weather. Nobody rings it. Briony announces it anyway."]},
  {x:75,y:111,name:"Serein Spire Signpost",lines:["THE SEREIN SPIRE","Dark glass over the flats. It hums at noon in a key the glassworks can't name. Cressida says that's the light clearing its throat."]},
  {x:78,y:115,name:"Aurelith Causeway Signpost",lines:["AURELITH CAUSEWAY — WASHED OUT","Aurelith east across the channel, charted and waiting. The causeway went out with the tide and the road crew hasn't mended it yet.","Maren's margin: 'Blank on the chart means not yet, captain. Not never.'"]}
];
SIGNS3.forEach(function(s){
  var spots=[[s.x,s.y],[s.x-2,s.y],[s.x+2,s.y],[s.x,s.y-2],[s.x,s.y+2],[s.x-3,s.y],[s.x+3,s.y]];
  for(var i=0;i<spots.length;i++){
    var t=tileAt(spots[i][0],spots[i][1]);
    if(isSeaT(t)||t===T.DIRT||t===T.BRIDGE||t===T.DOCK)continue;
    if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
    s.x=spots[i][0];s.y=spots[i][1];s.south3=region3(s.x,s.y)||"serein";
    SIGNS.push(s);myProps3.push(s);
    if(worldSolid[s.y])worldSolid[s.y][s.x]=true;
    return;
  }
});
/* old washed-out signs learn the mended roads */
SIGNS.forEach(function(s){
  if(s.name==="South Causeway Signpost")s.lines=[
    "SOUTH CAUSEWAY — MENDED","Port Serein on the Saltglass Flats, south over the prism causeway when the light lets go. Aurelith beyond, charted, its causeway still washed out."];
  if(s.name==="Vaelmere Road Signpost")s.lines=[
    "SOUTHWEST ROAD — MENDED","Castle Vaelmere southwest over the listening causeway, when the banners stand aside. The tide apologized, eventually."];
  if(s.name==="Galehaven Board")s.lines=[
    "GALEHAVEN — TEMPEST REACH","Sail loft and inn north, Bryn's fish shack south, the portal ring east, the storm tower beyond. Mind the vanes above: dawn east, aurora north, deep south, hearth west.",
    "— S. Vey, storm-warden. Visitors who can stand the weather get the good prices."];
  if(s.name==="Vaelmere Board")s.lines=[
    "CASTLE VAELMERE — SEVENTH SHORE","Queen Alis holds audience in the courtyard. Provisions northwest, armory southwest, the Crown & Kettle southeast, the watchtower east, and the Drowned Court below the south stones.",
    "— M. Fenwick, castellan. Visitors who can stand the weather get the good prices. Visitors who can't get broth."];
  if(s.name==="Serein Board")s.lines=[
    "PORT SEREIN — SALTGLASS FLATS, EIGHTH SHORE","Inn and glassworks north, provisions south, the Serein Spire east over the flats, and the Sunken Conservatory below the south spires. Mind the prisms: dawn, noon, sea, dusk.",
    "— O. Serein, innkeeper. Visitors who can stand the brightness get the good prices. Visitors who can't get broth."];
});

/* rest stops, tower climbs, fishing */
function restStop3(x,y,name,line){
  staticInteract.push({map:"world",x:x,y:y,r:2.6,label:"Rest at "+name,verb:"REST",
    fn:function(){
      var st=stats();
      var healed=healPlayer(Math.ceil(st.maxHp*.5));
      var mp=restoreMp(Math.ceil(st.maxMp*.5));
      showDialogue(name,[line,
        (healed||mp)?"The crew eats, mends, and watches the road go by. (+HP/MP)":
                     "The crew is already hale. The kettle, however, is non-negotiable."]);
      SFX.heal();updateHUD();
    }});
}
restStop3(45.5,114.5,"the south-coast kettle",
  "A roadside kettle at the midpoint of the south-coast road, kept by whoever passed last. West the banners, east the prisms, and the kettle exactly between, unimpressed by both.");
restStop3(119.5,110.5,"the storm causeway rest",
  "Driftwood benches lashed against the weather, a rain barrel, and kite strings humming overhead in a key nobody tuned.");
restStop3(9.5,114.5,"the orchard rest",
  "Benches under the plum trees west of the castle, vaelberries within arm's reach, and the banners audible when the wind is right.");
staticInteract.push({map:"world",x:76.5,y:115.5,r:2.6,label:"Fish the mirror pool",verb:"FISH",
  fn:function(){if(L.startFishing)L.startFishing({x:76.5,y:117,zone:"serein",label:"Fish the mirror pool"})}});
function towerClimb3(id,name,x,y,lines,gold){
  staticInteract.push({map:"world",x:x,y:y,r:3.2,
    label:"Climb "+name,verb:"CLIMB",
    fn:function(){
      if(flag("tower_"+id)){showDialogue(name,[lines[2]]);return}
      setFlag("tower_"+id);
      gainXp(26,P.x,P.y);gainGold(gold,P.x,P.y);
      if(L.playScene)L.playScene([
        {who:name,text:lines[0]},
        {who:"Wren Halloway",text:lines[1]},
        {who:name,text:"In the bell chamber, under a drift of "+lines[3]+", an offering bowl: ◆"+gold+" in old coin, left for whoever climbs and listens instead of ringing. (+26 XP)"}
      ]);
    }});
}
towerClimb3("storm","The Storm Tower",138.5,115.5,[
  "The stair winds up through stone that hums in a crosswind. At the top, brass vanes turn over the whole Reach: Galehaven roofs, kite strings, the portal ring holding its piece of sky, the causeway running north like a sentence home.",
  "Squall coming, by the smell of it. If the vanes point true on their own, captain, I'm not arguing with them. I'm just going to stand here and be politely weathered.",
  "The storm tower keeps its view and its vanes. The wind rehearses overhead, and the stair remembers your boots.",
  "sailcloth"],180);
towerClimb3("watch","The Vaelmere Watchtower",39.5,114.5,[
  "The stair winds up through white stone and plum shadow. At the top, the bell hangs gold with age, and the whole shore lies below: castle banners, orchard terraces, the south-coast road running east like a sentence onward.",
  "Banner weather tonight, by the look of that sky. If the bell rings itself, Briony will announce it, the Queen will win the argument about it, and I'll be politely haunted in good company.",
  "The watchtower keeps its view and its bell. The banners snap overhead, and the stair remembers your boots.",
  "vaelberry leaves"],190);
towerClimb3("spire","The Serein Spire",76.5,114.5,[
  "The stair winds up through dark glass that sings under your boots. At the top, the prism lantern hangs unlit and somehow bright, and the whole flats lie below: white pans, mirror shallows, Serein's roofs, the causeway running north like a sentence home.",
  "Noon hum, by the feel of it. If the spire answers in four colors, captain, I'm humming back in one. Scout's honor. Orb-runner's rule.",
  "The spire keeps its view and its hum. Light drifts past the fins, warm as breath.",
  "prism sand"],200);

/* road foes + treasure in the spread (appended indices) */
function cloneFoe3(kind,x,y,scale){
  var tpl=null;
  for(var i=0;i<enemies.length;i++){
    var e=enemies[i];
    if(e.kind===kind&&e.map==="world"&&e.homeX>-100){tpl=e;break}
  }
  if(!tpl)return;
  var c=Object.assign({},tpl);
  c.x=c.homeX=x+.5;c.y=c.homeY=y+.5;
  if(scale){c.scale=scale;c.maxHp=Math.round(tpl.maxHp*scale/(tpl.scale||1))}
  c.hp=c.maxHp;c.dead=0;c.state="idle";c.telegraph=0;c.lunge=0;c.flash=0;c.slowT=0;
  enemies.push(c);
}
[["stormclamp",114,110,1.1],["galewing",136,118,1.15],["thunderbrute",141,112,1.3],
 ["courtclamp",8,117,1.15],["bannerwraith",40,117,1.15],["heraldbrute",12,120,1.3],
 ["glassclamp",50,117,1.2],["miragewraith",74,118,1.2],["spirebrute",77,109,1.35],
 ["stormclamp",117,104,1.05],["courtclamp",36,105,1.1],["glassclamp",67,105,1.15]
].forEach(function(f){cloneFoe3(f[0],f[1],f[2],f[3])});
addChest("world",140,110,{item:"elixir",amount:1},"Storm tower cache");
addChest("world",7,119,{gold:240},"Orchard cache");
addChest("world",78,117,{gold:260},"Spire cache");
addChest("world",45,117,{gold:120},"South-coast kettle cache");
addPickup("stormplum","world",130,121,2);
addPickup("vaelberry","world",9,111,2);
addPickup("sungrape","world",73,116,2);
addPickup("potion","world",46,110,1);

/* ---------- HD drawing: buildings, trees, lamps, signs, crates ---------- */
var BUILDING_CELL3={
  "SANNA'S SAIL LOFT":["south","sailloft","SANNA'S SAIL LOFT","#2e4466",8.2],
  "SQUALL & KETTLE":["south","squall","SQUALL & KETTLE","#3a5a7a",7.8],
  "BRYN'S FISH SHACK":["south","fishshack","BRYN'S FISH SHACK","#264e5a",6.4],
  "CASTLE VAELMERE":["south","castle","CASTLE VAELMERE","#4a2440",9.6],
  "ISEULT'S PROVISIONS":["south","provisions","ISEULT'S PROVISIONS","#2e5a44",6.6],
  "CORIN'S ARMORY":["south","armory","CORIN'S ARMORY","#3a2c52",6.8],
  "CROWN & KETTLE":["south","crownkettle","CROWN & KETTLE","#6e3a28",7.4],
  "MIRAGE & MUG":["serein","mug","MIRAGE & MUG","#7a4a1e",7.2],
  "LUME GLASSWORKS":["serein","glassworks","LUME GLASSWORKS","#1f6e62",7.4],
  "ANOUK'S PROVISIONS":["serein","anouk","ANOUK'S PROVISIONS","#7a2c44",6.8]
};
var _drawBuilding3=drawBuilding;
drawBuilding=function(b,t){
  var def=BUILDING_CELL3[b.sign];
  if(!def){_drawBuilding3(b,t);return}
  var cx=b.x+b.w/2,baseY=b.y+b.h+.95;
  ell(cx*TILE,(baseY-.1)*TILE,(b.w+2.6)*TILE*.46,15,"rgba(24,44,64,.30)");
  var alpha=behind(cx,baseY,4.6)?.45:1;
  var atlas=def[0]==="south"?imgs.south:imgs.serein;
  var cell=(def[0]==="south"?SPROP:GPROP)[def[1]];
  if(!drawCell(atlas,cell,cx,baseY,def[4],{alpha:alpha}))return;
  if(alpha<1)return;
  glow(def[0]==="south"?"warm":"prism",(cx+1.6)*TILE,(baseY-2.4)*TILE,64,
    .42+.12*Math.sin(t*8+cx));
  plaque(cx*TILE,baseY*TILE,def[2],def[3]);
};
var _drawTree3=drawTree;
drawTree=function(tr,t){
  var rg=region3(tr.x,tr.y);
  if(!rg){_drawTree3(tr,t);return}
  shadow(tr.x+.5,tr.y+1.02,.78*tr.s);
  var sway=Math.sin(t*1.6+tr.x*1.7)*(rg==="gale"?.02:.008);
  if(rg==="serein")
    drawCell(imgs.serein,GPROP.saltpine,tr.x+.5,tr.y+1.06,3.15*tr.s,
      {rot:sway,flip:hash2(tr.x,tr.y)>.5});
  else
    drawCell(imgs.south,rg==="vael"&&hash2(tr.x,tr.y)>.45?SPROP.plum:SPROP.windpine,
      tr.x+.5,tr.y+1.06,3.15*tr.s,{rot:sway,flip:hash2(tr.x,tr.y)>.5});
};
var _drawPalm3=drawPalm;
drawPalm=function(p,t){
  var rg=region3(p.x,p.y);
  if(!rg){_drawPalm3(p,t);return}
  shadow(p.x+.5,p.y+1.02,.7);
  if(rg==="serein")drawCell(imgs.serein,GPROP.saltpine,p.x+.5,p.y+1.06,3.0,{});
  else drawCell(imgs.south,SPROP.plum,p.x+.5,p.y+1.06,3.0,{});
};
var _drawLamp3=drawLamp;
drawLamp=function(l,t){
  var rg=region3(l.x,l.y);
  if(!rg){_drawLamp3(l,t);return}
  var x=(l.x+.5)*TILE,y=(l.y+1)*TILE;
  glow(rg==="serein"?"prism":"warm",x,y-72,56,.6+.08*Math.sin(t*7+l.x*3+l.y));
  ell(x,y+2,13,5,"rgba(24,44,64,.30)");
  if(rg==="serein")drawCell(imgs.serein,GPROP.lantern,l.x+.5,l.y+1.04,2.5,{});
  else drawCell(imgs.south,SPROP.sign,l.x+.5,l.y+1.04,2.25,{flip:hash2(l.x,l.y)>.5});
  circ(x,y-74,5,"#ffe9a8");
};
var _drawSign3=drawSign;
drawSign=function(s){
  var rg=region3(s.x,s.y);
  if(!rg){_drawSign3(s);return}
  shadow(s.x+.5,s.y+1.02,.42);
  if(rg==="serein")drawCell(imgs.serein,GPROP.sign,s.x+.5,s.y+1.05,2.2,{flip:hash2(s.x,s.y)>.5});
  else drawCell(imgs.south,SPROP.sign,s.x+.5,s.y+1.05,2.0,{flip:hash2(s.x,s.y)>.5});
};
var _crateProp3=window.__crateProp,_rockProp3=window.__rockProp;
window.__crateProp=function(c){
  var rg=region3(c.x,c.y);
  if(rg){
    shadow(c.x+.5,c.y+1.02,.5);
    if(rg==="serein")drawCell(imgs.serein,GPROP.crates,c.x+.5,c.y+1.06,1.9,{flip:hash2(c.x,c.y)>.5});
    else drawCell(imgs.south,SPROP.crates,c.x+.5,c.y+1.06,1.9,{flip:hash2(c.x,c.y)>.5});
    return true;
  }
  return _crateProp3?_crateProp3(c):false;
};
window.__rockProp=function(r){
  var rg=region3(r.x,r.y);
  if(rg){
    shadow(r.x+.5,r.y+1.02,.62*r.s);
    if(rg==="serein")
      drawCell(imgs.serein,hash2(r.x,r.y)>.5?GPROP.prism:GPROP.saltrock,
        r.x+.5,r.y+1.06,2.2*r.s,{flip:hash2(r.x,r.y)>.5});
    else
      drawCell(imgs.south,SPROP.windpine,r.x+.5,r.y+1.06,1.6*r.s,
        {flip:hash2(r.x,r.y)>.5,alpha:.96});
    return true;
  }
  return _rockProp3?_rockProp3(r):false;
};
/* spread: thin the inherited south forest so towns can breathe */
TREES.forEach(function(tr){
  if(!region3(tr.x,tr.y)||tr.south3)return;
  var inTown=dist(tr.x,tr.y,124,116)<9.5||dist(tr.x,tr.y,24,112)<9.5||
             dist(tr.x,tr.y,62,112)<9.5;
  if(inTown||hash2(tr.x*1.37,tr.y*2.71)<.42){
    if(worldSolid[tr.y])worldSolid[tr.y][tr.x]=false;
    tr.x-=1000;tr.y-=1000;
  }
});
[LAMPS,SIGNS,CRATES,TREES,PALMS,ROCKS].forEach(function(arr){
  arr.forEach(function(o){
    if(o.x<-100||!region3(o.x,o.y))return;
    if(isSeaT(tileAt(o.x,o.y))){o.x-=1000;o.y-=1000}
  });
});
TREES.forEach(function(tr){if(region3(tr.x,tr.y)){delete tr.storm;delete tr.castle;delete tr.salt}});
ROCKS.forEach(function(r){if(region3(r.x,r.y)){delete r.storm;delete r.castle;delete r.salt}});

/* dressing list: towers, portal, arches, gardens, kites, pools */
var DRESS3=[
  ["south","stormtower",138.5,114.2,9.0],
  ["south","watchtower",39.5,113.2,8.6],
  ["south","kite",127.5,117.2,3.0],
  ["south","plum",120.5,120.2,3.2],["south","plum",133.5,120.2,3.0],
  ["south","plum",11.5,109.2,3.2],["south","plum",36.5,116.2,3.0],
  ["south","reliquary",115.5,111.2,2.0],
  ["serein","spire",76.5,113.2,9.2],
  ["serein","conservatory",62.5,118.4,4.8],
  ["serein","pergola",66.5,115.2,3.2],
  ["serein","kite",59.5,115.2,3.0],
  ["serein","prism",72.5,109.2,2.8],["serein","prism",53.5,116.2,2.4],
  ["serein","pool",81.5,116.4,3.2],
  ["serein","cottage",50.5,114.2,5.2],
  ["serein","reliquary",70.5,113.2,2.0]
];
var _extraProps3=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraProps3)_extraProps3(add,vis,t);
  if(P.map!=="world")return;
  DRESS3.forEach(function(p){
    if(!vis(p[2],p[3]))return;
    add(p[3],function(){
      shadow(p[2],p[3]+.04,p[4]*.36);
      var south=p[0]==="south";
      var isTower=p[1]==="stormtower"||p[1]==="watchtower"||p[1]==="spire";
      var alpha=(isTower&&behind(p[2],p[3],3.6))?.45:1;
      drawCell(south?imgs.south:imgs.serein,(south?SPROP:GPROP)[p[1]],
        p[2],p[3]+.05,p[4],{alpha:alpha,flip:hash2(p[2],p[3])>.5&&!isTower});
      if(isTower&&alpha===1)
        glow(p[1]==="spire"?"prism":p[1]==="watchtower"?"plum":"teal",
          p[2]*TILE,(p[3]-5.6)*TILE,58,.5+.2*Math.sin(t*2.2+p[2]));
      if(p[1]==="portal")
        glow("teal",p[2]*TILE,(p[3]-2.2)*TILE,72,.55+.16*Math.sin(t*2.4));
      if(p[1]==="conservatory")
        glow("prism",p[2]*TILE,(p[3]-2.4)*TILE,72,.5+.14*Math.sin(t*2.2));
      if(p[1]==="prism")
        glow("prism",p[2]*TILE,(p[3]-1.4)*TILE,54,.55+.16*Math.sin(t*2.6+p[2]));
      if(p[1]==="kite")
        glow("gold",p[2]*TILE,(p[3]-2.4)*TILE,44,.35+.1*Math.sin(t*3+p[2]));
    });
  });
  /* gate posts + the wall itself, painted */
  GATES3.forEach(function(g){
    if(!vis(g.x,g.y))return;
    add(g.y+1.2,function(){
      var open=g.openFn();
      var serein=g.id.indexOf("prism")===0;
      shadow(g.x,g.y+1.24,1.4);
      if(serein){
        drawCell(imgs.serein,GPROP.sign,g.x-1.8,g.y+1.3,3.0,{});
        drawCell(imgs.serein,GPROP.sign,g.x+1.8,g.y+1.3,3.0,{flip:true});
        if(!open){
          drawCell(imgs.serein,GPROP.prism,g.x,g.y+1.3,3.6,{alpha:.97});
          glow("prism",g.x*TILE,(g.y-.8)*TILE,72,.6+.14*Math.sin(t*2.4));
        }else glow("prism",g.x*TILE,(g.y-.4)*TILE,54,.5+.1*Math.sin(t*7));
      }else{
        drawCell(imgs.south,SPROP.sign,g.x-1.8,g.y+1.3,3.0,{});
        drawCell(imgs.south,SPROP.sign,g.x+1.8,g.y+1.3,3.0,{flip:true});
        if(!open){
          drawCell(imgs.south,g.id==="stormgate"?SPROP.kite:SPROP.plum,
            g.x,g.y+1.3,3.4,{alpha:.97});
          glow(g.id==="stormgate"?"teal":"plum",g.x*TILE,(g.y-.6)*TILE,60,
            .45+.12*Math.sin(t*2.4));
        }else glow("warm",g.x*TILE,(g.y-.4)*TILE,54,.5+.1*Math.sin(t*7));
      }
    });
  });
};

/* south ground tints, baked per chunk over the painted ground */
var tintCache3={};
function tintChunk3(cx,cy){
  var key=cx+":"+cy;
  if(tintCache3[key])return tintCache3[key];
  var c=document.createElement("canvas");c.width=c.height=8*48;
  var g=c.getContext("2d"),any=false;
  for(var ly=0;ly<8;ly++)for(var lx=0;lx<8;lx++){
    var tx=cx*8+lx,ty=cy*8+ly;
    var rg=region3(tx,ty);if(!rg)continue;
    var t=tileAt(tx,ty);
    if(isSeaT(t)||t===T.DOCK||t===T.PLAZA||t===T.PATH)continue;
    var col=null;
    if(rg==="gale")col=t===T.DIRT||t===T.BRIDGE?"rgba(148,150,158,.55)":
      t===T.ISAND?"rgba(196,200,196,.45)":"rgba(110,148,128,.38)";
    else if(rg==="vael")col=t===T.DIRT||t===T.BRIDGE?"rgba(196,168,140,.45)":
      t===T.ISAND?"rgba(238,220,190,.4)":"rgba(128,170,110,.3)";
    else col=t===T.DIRT||t===T.BRIDGE?"rgba(232,214,188,.6)":
      t===T.ISAND?"rgba(250,244,228,.65)":"rgba(238,240,226,.58)";
    g.fillStyle=col;
    g.beginPath();g.ellipse(lx*48+24,ly*48+24,37,37,0,0,6.283);g.fill();
    g.fillStyle=rg==="serein"?"rgba(255,255,255,.06)":"rgba(255,255,255,.03)";
    g.beginPath();
    g.ellipse(lx*48+24,ly*48+26,34,24,hash2(tx,ty)*.6,0,6.283);
    g.fill();
    for(var i=0;i<7;i++){
      var hx=lx*48+hash2(tx*7+i,ty)*44+2,hy=ly*48+hash2(tx,ty*7+i)*44+2;
      g.fillStyle=rg==="gale"?(i%3?"rgba(90,110,110,.5)":"rgba(190,220,230,.6)"):
        rg==="vael"?(i%3?"rgba(90,130,80,.45)":"rgba(220,150,190,.55)"):
        (i%3?"rgba(255,255,255,.8)":"rgba(170,230,240,.65)");
      g.beginPath();g.ellipse(hx,hy,6,2.6,0,0,6.283);g.fill();
    }
    any=true;
  }
  tintCache3[key]=any?c:null;
  return tintCache3[key];
}
var _groundChunks3=window.__groundChunks;
if(_groundChunks3){
  window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
    _groundChunks3(t,tx0,tx1,ty0,ty1);
    if(P.map!=="world"||ty1<100)return;
    var cx0=Math.max(0,Math.floor(tx0/8)),cx1=Math.min(18,Math.floor(tx1/8));
    var cy0=Math.max(12,Math.floor(ty0/8)),cy1=Math.min(15,Math.floor(ty1/8));
    for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
      var ov=tintChunk3(cx,cy);
      if(ov)ctx.drawImage(ov,cx*8*TILE,cy*8*TILE,8*TILE+.6,8*TILE+.6);
    }
  };
}

/* ---------- painted folk + foes ---------- */
var FOLK_A={"Sanna Vey":0,"Petter Lund":1,"Bryn Hallow":2,"Lio Vey":3,
  "Queen Alis Vaelmere":4,"Ser Briony Hart":5,"Maud Fenwick":6,"Corin Ashdown":7};
var FOLK_B={"Iseult Marr":0,"Nico Fenwick":1,"Rhea Salt":2,"Odile Serein":3,
  "Cressida Lume":4,"Anouk Ferre":5,"Odo Brine":6,"Pippa Lume":7};
var folkLook3=new Map();
npcs.forEach(function(n){
  if(FOLK_A[n.name]!=null)folkLook3.set(n.look,["folkA",FOLK_A[n.name]]);
  if(FOLK_B[n.name]!=null)folkLook3.set(n.look,["folkB",FOLK_B[n.name]]);
});
var _drawPerson3=drawPerson;
drawPerson=function(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  var def=folkLook3.get(look);
  if(!def){_drawPerson3(x,y,look,dir,walkPh,moving,opts);return}
  var im=imgs[def[0]];
  if(!ready(im)){shadow(x,y+.12,.44);return}
  var now=performance.now()/1000;
  var h=2.34*TILE,w=h,cx=x*TILE,feet=y*TILE+5;
  shadow(x,y+.12,.44);
  var col,flip=false;
  if(dir==="down")col=0;
  else if(dir==="up")col=3;
  else{col=moving?(Math.floor(walkPh*1.6)%2?2:1):1;flip=dir==="left"}
  var bob=moving?Math.abs(Math.sin(walkPh*2.6))*.05*TILE
                :Math.sin(now*1.8+x*2.1)*.012*TILE;
  ctx.save();
  ctx.translate(cx,feet-bob);
  if(flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(cachedCell(im,col*256,def[1]*256,256,256,w,h),-w/2,-h*(250/256),w,h);
  ctx.restore();
  if(opts.flash){
    ctx.fillStyle="rgba(255,90,70,.38)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.46,w*.30,h*.46,0,0,6.283);ctx.fill();
  }
};
/* south foes: east painted rows, recolored per shore (baked once) */
var FOE3={stormclamp:[3,150],galewing:[4,140],thunderbrute:[5,150],
  tempestwarden:[5,140],courtclamp:[0,60],bannerwraith:[1,70],
  heraldbrute:[2,60],drownedherald:[1,80],glassclamp:[0,-40],
  miragewraith:[1,-50],spirebrute:[2,-40],miragewarden:[5,-60]};
var foeTintCache={};
function tintedFoeRow(row,hue){
  var key=row+":"+hue;
  if(foeTintCache[key])return foeTintCache[key];
  if(!ready(imgs.foes))return null;
  var c=document.createElement("canvas");c.width=1024;c.height=256;
  var g=c.getContext("2d");
  g.filter="hue-rotate("+hue+"deg) saturate(1.15)";
  g.drawImage(imgs.foes,0,row*256,1024,256,0,0,1024,256);
  foeTintCache[key]=c;
  return c;
}
function drawFoe3(e,t){
  var def=FOE3[e.kind];
  if(!def)return false;
  var sheet=tintedFoeRow(def[0],def[1]);
  if(!sheet){
    ell(e.x*TILE,e.y*TILE+12,24*e.scale,7*e.scale,"rgba(8,34,44,.4)");
    return true;
  }
  var boss=/warden|herald/.test(e.kind)&&e.scale>1.8;
  var big=boss?1.55:1;
  var cx=e.x*TILE;
  var hover=/wing|wraith|warden|herald/.test(e.kind)?Math.sin(t*2.4+e.t)*4.5-8:0;
  var feet=e.y*TILE+10+hover;
  ell(cx,e.y*TILE+12,26*e.scale*big,7*e.scale,"rgba(8,34,44,.4)");
  glow(e.kind.indexOf("glass")===0||e.kind.indexOf("mirage")===0||e.kind.indexOf("spire")===0?
       "prism":e.kind.indexOf("court")===0||e.kind.indexOf("banner")===0||
       e.kind.indexOf("herald")===0?"plum":"teal",
       cx,feet-50*e.scale*big,56*e.scale*big,.32);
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
var _drawTideclamp3=drawTideclamp,_drawWraith3=drawWraith;
drawTideclamp=function(e,t){if(drawFoe3(e,t))return;_drawTideclamp3(e,t)};
drawWraith=function(e,t){if(drawFoe3(e,t))return;_drawWraith3(e,t)};

/* ---------- sailing-dialogue sweep (south route) ---------- */
var SWEEP3=[
  [/listening current/g,"listening causeway"],
  [/Listening current/g,"Listening causeway"],
  [/prism current/g,"prism causeway"],
  [/Prism current/g,"Prism causeway"],
  [/storm current/g,"storm causeway"],
  [/Storm current/g,"Storm causeway"],
  [/currents argue a channel open/g,"causeway argues a road open"],
  [/current opens/g,"causeway opens"],
  [/channel open/g,"road open"],
  [/south-southeast, past Frostmere/g,"south, past Frostmere"],
  [/southwest past Sothmere/g,"southwest past Sothmere, over the listening causeway"],
  [/south past the Hollow Crown/g,"south past the Hollow Crown, over the prism causeway"],
  [/Made port at <b>Galehaven<\/b>/g,"Walked into <b>Galehaven</b>"],
  [/Made port at <b>Castle Vaelmere<\/b>/g,"Walked into <b>Castle Vaelmere</b>"],
  [/Made port at <b>Port Serein<\/b>/g,"Walked into <b>Port Serein</b>"],
  [/sail on, captain/gi,"walk on, captain"],
  [/Sail well/g,"Walk well"],
  [/five berths/g,"five places in the crew"],
  [/Five berths/g,"Five places in the crew"],
  [/all five berths/g,"all five of the crew"],
  [/Galehaven dock/g,"Galehaven quay"],
  [/Vaelmere dock/g,"Vaelmere quay"],
  [/Serein dock/g,"Serein quay"],
  [/Port Serein dock/g,"Port Serein quay"]
];
function sweepText3(s){
  if(typeof s!=="string")return s;
  for(var i=0;i<SWEEP3.length;i++)s=s.replace(SWEEP3[i][0],SWEEP3[i][1]);
  return s;
}
npcs.forEach(function(n){
  if(!region3(n.x,n.y))return;
  if(n.lines)n.lines=n.lines.map(sweepText3);
  if(n.role)n.role=sweepText3(n.role);
});
SIGNS.forEach(function(s){if(s.lines)s.lines=s.lines.map(sweepText3)});
var _showDialogue3=showDialogue;
showDialogue=function(name,lines,onDone){
  _showDialogue3(sweepText3(name),(lines||[]).map(sweepText3),onDone);
};
if(L.playScene){
  var _playScene3=L.playScene;
  L.playScene=function(lines,onDone){
    var mapped=(lines||[]).map(function(l){
      var c=Object.assign({},l);
      if(c.text)c.text=sweepText3(c.text);
      if(c.choice)c.choice=c.choice.map(function(ch){
        var cc=Object.assign({},ch);
        if(cc.label)cc.label=sweepText3(cc.label);
        if(cc.reply)cc.reply=cc.reply.map(sweepText3);
        if(cc.effect){
          var eff=cc.effect;
          cc.effect=function(){
            var r=eff();
            return r&&r.length?r.map(sweepText3):r;
          };
        }
        return cc;
      });
      return c;
    });
    _playScene3(mapped,onDone);
  };
}

/* ---------- chart, objective, labels ---------- */
if(L.chartDests){
  L.chartDests.forEach(function(d){
    if(d.id==="galehaven"){
      d.gate="Storm causeway south from Frostmere — mended, weather permitting";
      d.desc="Galehaven on the Tempest Reach: sail loft, inn, fish shack, storm tower, and a portal ring to the sky-island Stormspire.";
      d.rx=17;d.ry=8.2;
    }
    if(d.id==="vaelmere"){
      d.gate="Listening causeway southwest past Sothmere — mended, banners permitting";
      d.desc="Castle Vaelmere: Queen Alis, Ser Briony Hart, orchard terraces, the watchtower, and the Drowned Court below.";
      d.rx=17.5;d.ry=9.5;
    }
    if(d.id==="serein"){
      d.gate="Prism causeway south past the Crown — mended, light permitting";
      d.desc="Port Serein on the Saltglass Flats: inn, glassworks, provisions, the Serein Spire, and the Sunken Conservatory below.";
      d.rx=15.5;d.ry=8.5;
    }
    if(d.id==="aurelith"){
      d.gate="East causeway washed out — charted, not yet mended";
    }
  });
}
var _updateObjective3=updateObjective;
updateObjective=function(){
  _updateObjective3();
  if(P.map==="conservatory"&&!flag("prismsDone"))
    setObjective("The <b>Sunken Conservatory</b>: raise the four prisms — <b>dawn, noon, sea, dusk</b> ("+(P.q.talk["#prisms"]||0)+" / 4).");
  else if(flag("saltVisited")&&!flag("prismsDone")&&P.map!=="conservatory")
    setObjective("<b>Port Serein:</b> inn, glassworks, and provisions for gear and grub, then the <b>Sunken Conservatory</b> below the south spires — dawn, noon, sea, dusk. Eat before the dungeon.");
  else if(flag("heraldBoss")&&!flag("saltVisited"))
    setObjective("Briony has charted the <b>prism causeway</b>: <b>Port Serein</b> lies south past the Hollow Crown, and east along the south-coast road from Vaelmere. Press <b>C</b> for the great chart.");
  else if(P.map==="court"&&!flag("bannersDone"))
    setObjective("The <b>Drowned Court</b>: raise the four banners — <b>storm, frost, ember, tide</b> ("+(P.q.talk["#banners"]||0)+" / 4).");
  else if(flag("castleVisited")&&!flag("bannersDone")&&P.map!=="court")
    setObjective("<b>Castle Vaelmere:</b> audience with Queen Alis, gear and grub in town, then the <b>Drowned Court</b> below the south stones — storm, frost, ember, tide. Eat before the dungeon.");
  else if(flag("tempestBoss")&&!flag("castleVisited"))
    setObjective("Sanna has charted the <b>listening causeway</b>: <b>Castle Vaelmere</b> lies southwest past Sothmere. Press <b>C</b> for the great chart.");
  else if(flag("kilnBoss")&&!flag("stormVisited"))
    setObjective("Tova has charted the <b>storm causeway</b>: <b>Galehaven</b> lies south past Frostmere. Press <b>C</b> for the great chart.");
};
var _updatePrompt3=updatePrompt;
updatePrompt=function(){
  _updatePrompt3();
  if(P.map!=="world"||P.mode!=="foot"||!P.started)return;
  var label=null;
  if(dist(P.x,P.y,124,116)<17)
    label=dist(P.x,P.y,123,115)<9?"Galehaven":
      dist(P.x,P.y,138,114)<7?"The Storm Tower":
      dist(P.x,P.y,120,107)<6?"The Storm Causeway":"Tempest Reach";
  else if(dist(P.x,P.y,24,112)<17)
    label=dist(P.x,P.y,24,112)<9?"Castle Vaelmere":
      dist(P.x,P.y,39,113)<7?"The Watchtower":
      dist(P.x,P.y,31,104)<6?"The Listening Causeway":"Vaelmere Shore";
  else if(dist(P.x,P.y,62,112)<16)
    label=dist(P.x,P.y,62,112)<9?"Port Serein":
      dist(P.x,P.y,76,113)<7?"The Serein Spire":
      dist(P.x,P.y,63,105)<6?"The Prism Causeway":"Saltglass Flats";
  else if(P.x>36&&P.x<54&&P.y>104&&P.y<120)label="The South-Coast Road";
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};

/* ---------- cutscene beats: arrivals, Tova, Vault, Emberdeep ---------- */
function play3(id,steps,onDone){
  if(L.cutscenes&&L.cutscenes.play)
    return L.cutscenes.play(id,steps,onDone||function(){placeFollowers();updateObjective()},
      function(){placeFollowers()});
  return false;
}
function wrenBeside(px,py){
  return{fn:function(){wrenNPC.x=px+1.6;wrenNPC.y=py+.4;wrenNPC.dir="down"},
    emote:["wren","note"]};
}
function galeArrival(){
  if(flag("stormVisited"))return;
  setFlag("stormVisited");gainXp(20,P.x,P.y);
  toast("GALEHAVEN — TEMPEST REACH","Sail loft, inn, fish shack, and a portal ring holding a piece of sky.",6200);
  var px=P.x,py=P.y;
  play3("galehaven-arrival",[
    {cam:[124,115],wait:.9},
    {fn:function(){
      var s=npcNamed("Sanna Vey");if(s){s.x=121;s.y=114;s.dir="down"}
      wrenNPC.x=px+1.6;wrenNPC.y=py+.4;wrenNPC.dir="down";
    },emote:["wren","bang"]},
    {move:["Sanna Vey",[[121,115.5],[px+2.6,py+.8]]],speed:2.8},
    {face:["Sanna Vey","left"],emote:["Sanna Vey","note"]},
    {say:{who:"Sanna Vey",text:"Sanna Vey. I keep Galehaven's weather the way Maren Quill keeps her light — by arguing with it daily. You're the Gullwing's captain, walked south over my causeway. The wind spelled your lanterns out last night. It does that. Nobody knows why."}},
    {say:{who:"Wren Halloway",text:"Sailmaker, innkeeper, fisher, kite-runner — and a portal to a sky-island, because of course there is. Scout's report: the vanes above it want dawn east, aurora north, deep south, hearth west. Together, as always. And eat before the dungeon. Juna's rule travels."}},
    {say:{who:"You",text:"Kite strings hum over the roofs, a rain pool holds the sky's reflection hostage, and east of town a ring of stones holds a light the sea does not reflect — because the sea is not what it's reflecting.",choice:[
      {label:"“Point us true, Sanna.”",effect:function(){aff("Wren Halloway",1);
        return["“Point true yourselves,” Sanna says, pleased. “I'll keep the weather arguing. East of town, captain. Mind you don't go listening at the ring after dark.”"]}},
      {label:"“Together, as always.”",effect:function(){aff("Wren Halloway",2);
        return["Wren bumps your shoulder with hers, hard enough to count as punctuation. “Together,” she agrees. “Even into the sky. Especially into the sky.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
function vaelArrival(){
  if(flag("castleVisited"))return;
  setFlag("castleVisited");gainXp(24,P.x,P.y);
  toast("CASTLE VAELMERE — SEVENTH SHORE","A queen, a herald, shops, and the Drowned Court below.",6200);
  var px=P.x,py=P.y;
  play3("vaelmere-arrival",[
    {cam:[24,111],wait:.9},
    {fn:function(){
      var b=npcNamed("Ser Briony Hart");if(b){b.x=25;b.y=110;b.dir="down"}
      wrenNPC.x=px+1.6;wrenNPC.y=py+.4;wrenNPC.dir="down";
    },emote:["Ser Briony Hart","bang"]},
    {move:["Ser Briony Hart",[[25,111.5],[px+2.6,py+.8]]],speed:3.0},
    {face:["Ser Briony Hart","left"],emote:["Ser Briony Hart","note"]},
    {say:{who:"Ser Briony Hart",text:"Ser Briony Hart, tide-knight and herald of Vaelmere — announcing, for the record, the crew that pointed the storm true, thawed the cold, and breathed with the mountain. The banners spelled your lanterns out last night. They do that. Nobody knows why."}},
    {say:{who:"Wren Halloway",text:"A herald, captain. An actual herald, with a standard and everything. Scout's report: Queen Alis holds audience in the courtyard, and below the south stones there's a court the tide keeps knocking on. Together, as always — but let her announce us. She's clearly been rehearsing."}},
    {say:{who:"You",text:"Plum banners over a bright courtyard, kettle smoke, vaelberries on the castle wall — and a herald watching you the way Wren watches a road she's about to run.",choice:[
      {label:"“Announce us, Ser Briony.”",effect:function(){aff("Ser Briony Hart",2);aff("Wren Halloway",1);
        return["Briony plants her standard and rings the courtyard like a bell: “The Gullwing's crew, seven shores, one chord!” Somewhere above, a banner snaps approval. Wren is grinning into her collar."]}},
      {label:"“We walk quiet, mostly.”",effect:function(){aff("Ser Briony Hart",1);aff("Wren Halloway",2);
        return["“Quiet,” Briony repeats, in the tone of a woman filing this under 'captain, being modest.' “Then I'll announce you softly. The Queen first, captain — that's the order of things.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
function sereinArrival(){
  if(flag("saltVisited"))return;
  setFlag("saltVisited");gainXp(28,P.x,P.y);
  toast("PORT SEREIN — EIGHTH SHORE","An inn, a glassworks, provisions, and the Sunken Conservatory below.",6200);
  var px=P.x,py=P.y;
  play3("serein-arrival",[
    {cam:[62,112],wait:.9},
    {fn:function(){
      var o=npcNamed("Odile Serein");if(o){o.x=59;o.y=109;o.dir="down"}
      var b=npcNamed("Ser Briony Hart");
      if(b&&flag("brionyJoined")){b.x=px-1.6;b.y=py+.6;b.dir="right"}
      wrenNPC.x=px+1.6;wrenNPC.y=py+.4;wrenNPC.dir="down";
    },emote:["wren","note"]},
    {move:["Odile Serein",[[59,110.5],[px+2.6,py+.8]]],speed:2.6},
    {face:["Odile Serein","left"],emote:["Odile Serein","heart"]},
    {say:{who:"Odile Serein",text:"Odile Serein. I keep the inn, the road ledger, and the sunset, in that order of difficulty. Five glasses, captain — I count crews the way Hallvard counts fingers. You walked the prism causeway. The light let you. It doesn't let everyone."}},
    {say:{who:"Wren Halloway",text:"Eight shores. Eight. White sand, glass spires holding the light in four colors, and below the south spires a conservatory the brightness keeps knocking on. Together, as always. And eat before the dungeon — every shore's rule travels. This one just travels brighter."}},
    {say:{who:"You",text:"Sungrapes on the garden wall, prism lanterns refracting small rainbows across the plaza, and the Serein Spire humming east over the flats in a key the glassworks can't name.",choice:[
      {label:"“Dawn, noon, sea, dusk.”",effect:function(){aff("Wren Halloway",1);
        return["“Rose, gold, azure, violet,” Odile finishes, raising her glass to the spires. “Pippa sings it to the gulls. When all four stand true, something below stands up. Eat first, captain.”"]}},
      {label:"“Together, as always.”",effect:function(){aff("Wren Halloway",2);
        return["Wren shades her eyes against the brightness and bumps your shoulder with hers. “Together,” she says. “Even into the light. Especially into the light.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
function tovaMeeting(){
  if(flag("tovaMeeting")||P.q.tovaJoined)return;
  setFlag("tovaMeeting");
  var px=P.x,py=P.y;
  play3("tova-meeting",[
    {fn:function(){
      var t=npcNamed("Tova Renn");if(t){t.dir="down"}
      wrenNPC.x=px+1.6;wrenNPC.y=py+.4;wrenNPC.dir="down";
    },cam:[px+2,py+2],emote:["tova","bang"]},
    {move:["tova",[[px+2.6,py+.8]]],speed:2.9},
    {face:["tova","left"],emote:["tova","note"]},
    {say:{who:"Tova Renn",text:"Tova Renn. I run the rime causeway when it lets me, and mend nets when it doesn't. You're the Gullwing's captain — the aurora spelled your lanterns out last night. It does that. Nobody knows why. My sled's ice-locked by the gate, and the braziers that would free it are cold."}},
    {say:{who:"Wren Halloway",text:"A rime-runner, captain. Orb-runners and rime-runners — same guild, colder meetings. Scout's report: three braziers, causeway, north, south, and she'll walk with us. Together, as always. Even in the snow. Especially in the snow."}},
    {say:{who:"You",text:"Tova watches you the way she watches weather: professionally, and with one eyebrow already raised at whatever you're about to say.",choice:[
      {label:"“Light the braziers. Then walk with us.”",effect:function(){aff("Tova Renn",2);aff("Wren Halloway",1);
        return["“Causeway, north, south,” Tova says, and something in her shoulders unclenches. “Free my sled, captain, and Frostmere walks with you. All of it. Me included.”"]}},
      {label:"“Together, as always.”",effect:function(){aff("Tova Renn",1);aff("Wren Halloway",2);
        return["Wren bumps your shoulder with hers, hard enough to count as punctuation. Tova looks between you, once, and files it under weather. “Braziers first,” she says. “Then together.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
function vaultBeat(){
  if(flag("vaultScene"))return;
  setFlag("vaultScene");
  var px=P.x,py=P.y;
  play3("vault-arrival",[
    {cam:[px,py-6],wait:.9},
    {fn:function(){wrenNPC.x=px+1.6;wrenNPC.y=py+.4;wrenNPC.dir="up"},
     emote:["wren","bang"]},
    {say:{who:"The Thawing Vault",text:"Ice, tide, bell, aurora — four rune stones in the cold dark, and somewhere below them the Aurora Orb, dreaming in sky-fire. The vault breathes out, slowly, and the breath is warm."}},
    {say:{who:"Tova Renn",text:"The order the sky taught the shore, captain. Ice first. I chart the cold the way Maren charts the dark — and this cold has been waiting for a crew with lanterns and a full heart."}},
    {say:{who:"Wren Halloway",text:"Scout's report, and I want it noted I said this calmly: the stones are listening. Orb-runners have a rule about that, and the rule is 'let the captain go first.' Together, as always — half a step behind you, where I can see trouble first."}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
function emberBeat(){
  if(flag("emberScene"))return;
  setFlag("emberScene");
  var px=P.x,py=P.y;
  play3("emberdeep-arrival",[
    {cam:[px,py-6],wait:.9},
    {fn:function(){wrenNPC.x=px+1.6;wrenNPC.y=py+.4;wrenNPC.dir="up"},
     emote:["wren","bang"]},
    {say:{who:"The Emberdeep",text:"Ash, ember, flame, heart — four vents in the warm dark, and somewhere below them the Ember Warden, breathing in so slowly you feel it in your ribs. The mountain breathes in, and so should you."}},
    {say:{who:"Tova Renn",text:"Cold shore, warm shore, captain. The vault thawed for us; the mountain keeps its own order. Stoke them true and the storm causeway south of Frostmere lets go — Galehaven's weather is already arguing about you."}},
    {say:{who:"Wren Halloway",text:"Scout's report: it's warm, it's listening, and Juna's rule about eating before the dungeon has never mattered more. Together, as always. Half a step ahead, where I can see trouble first and you can see me."}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
var triggerTick3=0;
function triggerCheck3(){
  if(!P.started||P.mode!=="foot"||uiOpen)return;
  if(L.cutscenes&&L.cutscenes.state().active)return;
  if(P.map==="vault"&&!flag("vaultScene")){vaultBeat();return}
  if(P.map==="kiln"&&!flag("emberScene")){emberBeat();return}
  if(P.map!=="world")return;
  if(!flag("stormVisited")&&galeOpen()&&dist(P.x,P.y,124,116)<14){galeArrival();return}
  if(!flag("castleVisited")&&vaelOpen()&&dist(P.x,P.y,24,112)<14){vaelArrival();return}
  if(!flag("saltVisited")&&sereinOpen()&&dist(P.x,P.y,62,112)<13){sereinArrival();return}
  if(!flag("tovaMeeting")&&!P.q.tovaJoined&&P.q.visitedFrost){
    var t=npcNamed("Tova Renn");
    if(t&&dist(P.x,P.y,t.x,t.y)<7.5){tovaMeeting();return}
  }
}

/* ---------- save migration + re-assert ---------- */
function reassertSouth(){
  var gen=window.__shoreSyncGen||0;
  reassertSouth._n=(reassertSouth._n||0)+1;
  if(reassertSouth._gen===gen&&reassertSouth._n%12!==0){assertGates3();return}
  reassertSouth._gen=gen;
  for(var k in laid){
    var p=k.split(","),x=+p[0],y=+p[1],rec=laid[k];
    var cur=tileAt(x,y);
    if(!isSeaT(rec.t)&&isSeaT(cur)){
      worldTiles[y][x]=rec.t;worldSolid[y][x]=rec.s;
    }
  }
  myProps3.forEach(function(o){
    if(o.x<-100)return;
    if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null)worldSolid[o.y][o.x]=true;
  });
  assertGates3();
}
if(typeof L.loadSaveCode==="function"){
  var _loadSave3=L.loadSaveCode;
  L.loadSaveCode=function(code){
    var want=null;
    try{
      var parts=String(code||"").trim().split(".");
      if(parts.length===3&&parts[0]==="LEV2"){
        var data=JSON.parse((L.decodeSaveBody||function(s){return decodeURIComponent(escape(atob(s)))})(parts[1]));
        if(data&&data.P)want={x:Number(data.P.x),y:Number(data.P.y),map:data.P.map};
      }
    }catch(e){}
    var ok=_loadSave3(code);
    if(!ok)return ok;
    reassertSouth();
    if(want&&want.map==="world"&&region3(want.x,want.y)&&
       !isSeaT(tileAt(Math.floor(want.x),Math.floor(want.y)))&&
       !worldSolid[Math.floor(want.y)][Math.floor(want.x)]){
      /* south saves wake where they slept, not at a northern gate */
      P.map="world";P.mode="foot";P.x=want.x;P.y=want.y;
      placeFollowers();cam.x=P.x*TILE;cam.y=P.y*TILE;
    }
    if(P.map==="world"&&P.y>=100&&isSeaT(tileAt(Math.floor(P.x),Math.floor(P.y)))){
      var gates=[[116.5,115.5],[33.5,111.5],[52.5,111.5],[45.5,33.5]];
      var best=gates[0],bd=1e9;
      gates.forEach(function(g){
        var d=dist(P.x,P.y,g[0],g[1]);if(d<bd){bd=d;best=g}
      });
      P.x=best[0];P.y=best[1];P.mode="foot";placeFollowers();
      cam.x=P.x*TILE;cam.y=P.y*TILE;
    }
    return ok;
  };
}
setInterval(function(){
  reassertSouth();
  triggerCheck3();
},700);

/* ---------- verification harness ---------- */
function bfs3(from,to){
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
L.south={
  gates:GATES3,
  pathTest:function(){
    var plaza=[45.5,33.5];
    var dests={galehaven:[123,115],stormTower:[138,115],portal:[131,115],
      vaelmere:[24,111],watchtower:[39,114],courtDoor:[24,117],
      serein:[62,111],spire:[76,114],conservatory:[62,117],
      southCoastKettle:[45,114],aurelith:[94,113]};
    var out={galeOpen:galeOpen(),vaelOpen:vaelOpen(),sereinOpen:sereinOpen()};
    Object.keys(dests).forEach(function(k){out[k]=bfs3(plaza,dests[k])});
    return out;
  },
  audit:function(){
    var wet={lamps:0,signs:0,trees:0,palms:0,crates:0,rocks:0};
    function chk(arr,key){
      arr.forEach(function(o){
        if(region3(o.x,o.y)&&isSeaT(tileAt(o.x,o.y)))wet[key]++;
      });
    }
    chk(LAMPS,"lamps");chk(SIGNS,"signs");chk(TREES,"trees");
    chk(PALMS,"palms");chk(CRATES,"crates");chk(ROCKS,"rocks");
    return wet;
  }
};
if(L.cutscenes&&L.cutscenes.replay){
  var _replay3=L.cutscenes.replay;
  L.cutscenes.replay=function(id){
    if(id==="galehaven"){delete P.q.scenes.stormVisited;galeArrival()}
    else if(id==="vaelmere"){delete P.q.scenes.castleVisited;vaelArrival()}
    else if(id==="serein"){delete P.q.scenes.saltVisited;sereinArrival()}
    else if(id==="tova"){delete P.q.scenes.tovaMeeting;tovaMeeting()}
    else if(id==="vault"){delete P.q.scenes.vaultScene;vaultBeat()}
    else if(id==="emberdeep"){delete P.q.scenes.emberScene;emberBeat()}
    else _replay3(id);
  };
}
L.version="wick-night-3-south-causeways-music";
})();
