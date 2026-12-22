/* ---------- world layout (tile units; town, beach, sea, island = one map) ---------- */
var MW=220,MH=124,DW=48,DH=34;
var T={GRASS:0,PATH:1,PLAZA:2,SAND:3,SEA:4,DOCK:5,DIRT:6,HILL:7,IGRASS:8,ISAND:9,DFLOOR:10,DWALL:11,DWATER:12,BRIDGE:13,SHALLOW:14};
var ISLAND={x:26,y:84,rx:17,ry:13};
var BUILDINGS=[
  {x:27,y:11,w:12,h:8,wall:"#fff2d8",roof:"#e0654f",roofD:"#b8482f",sign:"DROWNED BELL INN",signBg:"#7a3a2e",awning:"#e0654f",chimney:true,door:"#7a4a28"},
  {x:52,y:11,w:11,h:8,wall:"#eef7e8",roof:"#2a9d8f",roofD:"#1f7a6e",sign:"SALT & REMEDY",signBg:"#1f6e62",awning:"#2a9d8f",door:"#1f6e62"},
  {x:20,y:27,w:11,h:8,wall:"#f7ecd2",roof:"#4a7ab8",roofD:"#35609a",sign:"ARMS & ARMOR",signBg:"#2e4a72",awning:"#4a7ab8",chimney:true,door:"#4a3826"},
  {x:60,y:27,w:11,h:8,wall:"#f2eaf8",roof:"#7a5ac8",roofD:"#5e42a8",sign:"THE NINTH TIDE",signBg:"#463078",awning:"#7a5ac8",door:"#463078",tower:true},
  {x:70,y:36,w:12,h:8,wall:"#f7e8d2",roof:"#8a6a4a",roofD:"#6e5238",sign:"VANE STEAMWORKS",signBg:"#5e4630",door:"#5e4630",workshop:true},
  {x:14,y:11,w:8,h:7,wall:"#fff6e0",roof:"#e8a13a",roofD:"#c47f24",door:"#7a4a28",chimney:true},
  {x:67,y:11,w:8,h:7,wall:"#e8f5f0",roof:"#3ab8a8",roofD:"#2a9484",door:"#2a6e62"},
  {x:33,y:37,w:9,h:7,wall:"#fdf0dc",roof:"#d85a7a",roofD:"#b0425e",door:"#7a3a4a",chimney:true},
  {x:16,y:38,w:8,h:7,wall:"#f2f7e2",roof:"#6ab85a",roofD:"#4e9442",door:"#4a6e3a"},
  {x:80,y:24,w:8,h:7,wall:"#eaf2fa",roof:"#5a8ad8",roofD:"#4270b8",door:"#3a5a8a"},
  {x:80,y:12,w:8,h:7,wall:"#fff2e2",roof:"#e07a4a",roofD:"#bc5c32",door:"#7a4a28",chimney:true},
  {x:80,y:82,w:9,h:7,wall:"#f7ecd8",roof:"#b85a3a",roofD:"#96462c",sign:"VHARUNE BELL FOUNDRY",signBg:"#6e3a28",chimney:true,door:"#5e3a26"},
  {x:91,y:83,w:8,h:7,wall:"#e8f2e2",roof:"#4a8a6a",roofD:"#386e54",sign:"SEFRA'S STORES",signBg:"#2e5a44",awning:"#4a8a6a",door:"#2e5a44"}
];
var TREES=[[10,8],[18,7],[40,7],[50,7],[64,7],[78,7],[92,8],[98,16],[96,30],[92,42],[12,20],[12,34],[36,20],[56,21],[74,20],[88,34],[28,44],[38,45],[52,45],[14,45],[96,46],[66,46]].map(function(p){return{x:p[0],y:p[1],pine:hash2(p[0],p[1])>.55,s:.95+hash2(p[1],p[0])*.35}});
var PALMS=[[16,51],[30,52],[58,51],[76,52],[90,51],[14,78],[16,92],[34,93],[38,77],[20,74],[98,63],[79,92],[96,94],[54,98],[62,101]].map(function(p){return{x:p[0],y:p[1],lean:hash2(p[0],p[1])>.5?.16:-.14}});
var LAMPS=[[38,19],[52,19],[38,31],[52,31],[41,38],[49,38],[41,46],[49,46],[60,44],[67,44],[60,57],[67,57],[36,81],[30,80],[91,68],[86,81],[90,91],[56,97]].map(function(p){return{x:p[0],y:p[1]}});
var STALLS=[{x:34,y:22,canopy:"#e0654f",goods:["#e8a13a","#d85a5a","#6ab85a"]},{x:54,y:22,canopy:"#2a9d8f",goods:["#8ad8e8","#f2d98a","#b8a8e8"]}];
var SIGNS=[
  {x:48,y:33,name:"Plaza Signpost",lines:["← ARMS & ARMOR · THE NINTH TIDE →","↑ DROWNED BELL INN · SALT & REMEDY","↓ SOUTH BEACH · HARBOR DOCK →","Someone has carved underneath, in a careful hand: 'AND FURTHER, WHEN THE ROADS ARE MENDED.'"]},
  {x:48,y:48,name:"Beach Signpost",lines:["SOUTH BEACH","Tideclamps nest past the signpost. They spray first and clamp second, and they do not apologize for either.","SOUTH ROAD → SOTHMERE · EAST ROAD → LANTERN ROCK (LANTERNS FIRST)"]},
  {x:61,y:47,name:"Harbor Board",lines:["GULVANE HARBOR","Roads now, captain: Sothmere southwest under its standing stones, Lantern Rock east through the pine dark, Vharune southeast over the marsh bridge, the Hollow Crown south over the causeway. Past that, the chart is left blank, on purpose.","— HARBORMASTER'S NOTICE: the Gullwing is home in her bay. The expedition fund at Vane Steamworks mends the roads — lanterns, stores, then the Mk II pumps."]},
  {x:37,y:81,name:"Weathered Sign",lines:["SOTHMERE","The standing stones keep their old watch to the northwest. Below them, the Drowned Undercroft; its door has not shut in living memory.","Low on the post, a newer carving: 'it hums in G.'"]},
  {x:91,y:63,name:"Lantern Rock Board",lines:["LANTERN ROCK","Keepers of the east light since before Gulvane had a harbor board. Travelers who see this light are already half home.","— M. Quill, keeper. Knock if the lamp's lit. It is always lit."]},
  {x:87,y:81,name:"Vharune Signpost",lines:["VHARUNE","Bell foundry west, Sefra's stores east, the Sunken Choir below the south cliff. The bells here are cast to ring under water, and some of them do.","Visitors: the crabs are local. So is the humming."]},
  {x:56,y:97,name:"Crown Stone",lines:["THE HOLLOW CROWN","Seven stones, no door. On still nights the ring holds a light that is not reflected in the marsh.","Travelers leave a coin and do not stay to watch it taken."]},
  {x:69,y:45,name:"Steamworks Plaque",lines:["VANE STEAMWORKS","Hulls mended, boilers coaxed, lanterns kept honest.","Builder's plate, riveted low where only the curious read it: WICK — who built this stretch of coast, and left the hum in."]},
  {x:47,y:6,name:"North Road Gate",lines:["NORTH ROAD","Pine hills, then forest, then country the fog keeps for itself.","The markers past the first rise are gone. The watch does not replace them anymore."]}
];
var CRATES=[[25,20],[64,20],[32,36],[72,35],[61,58],[66,58],[40,83],[94,64],[84,90],[93,91]].map(function(p){return{x:p[0],y:p[1],barrel:hash2(p[0],p[1])>.5}});
var ROCKS=[[18,53,1.2],[72,53,1.4],[88,52,1.1],[13,76,1.5],[15,89,1.3],[36,90,1.2],[54,101,1.4],[63,98,1.2],[99,69,1.1]].map(function(p){return{x:p[0],y:p[1],s:p[2]}});
var STONES=[]; /* island standing stones around the undercroft door */
for(var si=0;si<7;si++){var sang=si/7*Math.PI*2+.35;
  STONES.push({x:ISLAND.x+Math.cos(sang)*3.6,y:79+Math.sin(sang)*3.1,h:1.7+hash2(si,7)*1.1,lean:(hash2(7,si)-.5)*.16});}

function makeGrid(w,h,fill){var g=[];for(var y=0;y<h;y++){var row=[];for(var x=0;x<w;x++)row.push(fill);g.push(row)}return g}
var worldTiles=makeGrid(MW,MH,T.SEA),worldSolid=makeGrid(MW,MH,false);
var dunTiles=makeGrid(DW,DH,T.DWALL),dunSolid=makeGrid(DW,DH,true);
function stamp(tiles,x,y,w,h,v){for(var j=y;j<y+h;j++)for(var i=x;i<x+w;i++)if(tiles[j]&&tiles[j][i]!=null)tiles[j][i]=v}
function stampPath(tiles,x1,y1,x2,y2,r,v){
  var steps=Math.ceil(dist(x1,y1,x2,y2)*2);
  for(var i=0;i<=steps;i++){var x=lerp(x1,x2,i/steps),y=lerp(y1,y2,i/steps);
    for(var j=Math.floor(y-r);j<=y+r;j++)for(var k=Math.floor(x-r);k<=x+r;k++)
      if(tiles[j]&&tiles[j][k]!=null&&dist(k+.5,j+.5,x,y)<=r+.4)tiles[j][k]=v;}
}
(function genWorld(){
  var x,y;
  stamp(worldTiles,6,4,100,52,T.GRASS);                       /* mainland */
  for(x=6;x<106;x++){var shore=50+Math.round(Math.sin(x*.16)*1.2);
    for(y=shore;y<56;y++)worldTiles[y][x]=T.SAND;
    worldTiles[56][x]=T.SHALLOW;}
  stamp(worldTiles,43,0,4,11,T.DIRT);                          /* north road */
  stamp(worldTiles,43,8,4,43,T.PATH);                          /* main street to beach */
  stamp(worldTiles,18,23,56,4,T.PATH);                         /* cross street */
  stamp(worldTiles,45,40,20,3,T.PATH);                         /* lane to dock road */
  stamp(worldTiles,62,40,4,11,T.PATH);                         /* dock road */
  stamp(worldTiles,28,19,36,2,T.PATH);                         /* inn/item frontage */
  stamp(worldTiles,20,35,52,2,T.PATH);                         /* arms/magic frontage */
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){                          /* plaza */
    var dx=(x-45)/8.5,dy=(y-25)/6.2;
    if(dx*dx+dy*dy<1)worldTiles[y][x]=T.PLAZA;
  }
  /* Sothmere Isle — big, grassy, walkable rim to rim */
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ix=(x+.5-ISLAND.x)/ISLAND.rx,iy=(y+.5-ISLAND.y)/ISLAND.ry,d=ix*ix+iy*iy;
    if(d<1)worldTiles[y][x]=T.ISAND;
    if(d<.62)worldTiles[y][x]=T.IGRASS;
    if(d>=1&&d<1.14&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  stampPath(worldTiles,41,84,30,80,1.1,T.DIRT);                /* dock → stones */
  stampPath(worldTiles,30,80,26,77,1.1,T.DIRT);                /* stones → undercroft door */
  stampPath(worldTiles,30,80,21,88,.9,T.DIRT);                 /* branch to old chest */
  /* Lantern Rock (east), Vharune (southeast), the Hollow Crown (south) */
  [[96,66,6,5],[88,88,11.5,9.5],[58,99.5,6.5,4.6]].forEach(function(isle){
    for(y=0;y<MH;y++)for(x=0;x<MW;x++){
      var ex=(x+.5-isle[0])/isle[2],ey=(y+.5-isle[1])/isle[3],ed=ex*ex+ey*ey;
      if(ed<1)worldTiles[y][x]=T.ISAND;
      if(ed<.55)worldTiles[y][x]=T.IGRASS;
      if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
    }});
  stampPath(worldTiles,91,65,95,67,1,T.DIRT);
  stampPath(worldTiles,86,80,87,90,1.1,T.DIRT);
  stampPath(worldTiles,87,90,88,94,1,T.DIRT);
  stampPath(worldTiles,58,96,58,99,1,T.DIRT);
  /* one decorative islet remains, for the chart's mystery */
  [[14,64,3]].forEach(function(isle){
    for(y=0;y<MH;y++)for(x=0;x<MW;x++){
      var d=dist(x+.5,y+.5,isle[0],isle[1]);
      if(d<isle[2])worldTiles[y][x]=d<isle[2]*.55?T.IGRASS:T.ISAND;
      else if(d<isle[2]+1.3&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
    }});
  /* docks */
  stamp(worldTiles,62,50,4,13,T.DOCK);                         /* harbor pier */
  stamp(worldTiles,60,59,8,4,T.DOCK);                          /* pier platform */
  stamp(worldTiles,40,82,6,5,T.DOCK);                          /* Sothmere landing */
  stamp(worldTiles,88,64,4,4,T.DOCK);                          /* Lantern Rock landing */
  stamp(worldTiles,84,76,5,5,T.DOCK);                          /* Vharune landing */
  stamp(worldTiles,56,93,5,4,T.DOCK);                          /* Hollow Crown landing */
  /* hills / forest border */
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    if(worldTiles[y][x]===T.GRASS&&(y<5||x<7||x>104))worldTiles[y][x]=T.HILL;
  }
  stamp(worldTiles,43,0,4,6,T.DIRT);
  /* solids */
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW||t===T.HILL);
  }
  BUILDINGS.forEach(function(b){for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true});
  function solidAt(px,py){if(worldSolid[py]&&worldSolid[py][px]!=null)worldSolid[py][px]=true}
  TREES.forEach(function(t){solidAt(t.x,t.y)});
  PALMS.forEach(function(t){solidAt(t.x,t.y)});
  LAMPS.forEach(function(t){solidAt(t.x,t.y)});
  SIGNS.forEach(function(t){solidAt(t.x,t.y)});
  CRATES.forEach(function(t){solidAt(t.x,t.y)});
  ROCKS.forEach(function(t){solidAt(t.x,t.y)});
  STALLS.forEach(function(s){for(y=s.y;y<s.y+2;y++)for(x=s.x;x<s.x+3;x++)solidAt(x,y)});
  for(y=24;y<27;y++)for(x=44;x<47;x++)solidAt(x,y);            /* fountain */
  STONES.forEach(function(s){solidAt(Math.floor(s.x),Math.floor(s.y))});
  for(var a=0;a<7;a++){var sa=a/7*Math.PI*2;                   /* shrine stones */
    solidAt(Math.round(14+Math.cos(sa)*2.2),Math.round(24+Math.sin(sa)*2));}
  solidAt(14,24);
  solidAt(26,76);                                              /* undercroft door (interact) */
  solidAt(88,95);                                              /* Sunken Choir door (interact) */
  solidAt(92,66);                                              /* lighthouse */
})();
var DUN_ROOMS=[[20,26,8,6],[16,16,16,9],[4,8,10,8],[34,8,10,8],[18,3,12,8],
               [23,23,2,5],[8,14,2,6],[8,18,9,2],[38,14,2,6],[31,18,9,2],[23,9,2,8]];
var DUN_TORCHES=[[22,25],[26,25],[17,17],[30,17],[17,23],[30,23],[5,9],[12,9],[35,9],[42,9],[19,4],[28,4],[23,14],[24,20]];
(function genDungeon(){
  DUN_ROOMS.forEach(function(r){stamp(dunTiles,r[0],r[1],r[2],r[3],T.DFLOOR)});
  stamp(dunTiles,16,20,16,1,T.DWATER);                         /* channel across main hall */
  stamp(dunTiles,23,20,2,1,T.BRIDGE);
  stamp(dunTiles,20,4,8,2,T.DWATER);                           /* sanctum pool */
  stamp(dunTiles,23,4,2,2,T.BRIDGE);
  var x,y;
  for(y=0;y<DH;y++)for(x=0;x<DW;x++)
    dunSolid[y][x]=(dunTiles[y][x]===T.DWALL||dunTiles[y][x]===T.DWATER);
  [[18,18],[29,18],[18,22],[29,22],[6,10],[11,10],[36,10],[41,10],[20,8],[27,8]].forEach(function(p){
    dunSolid[p[1]][p[0]]=true;});
})();
function makeCavern(w,h,rooms,water,pillars){
  var tiles=makeGrid(w,h,T.DWALL),solid=makeGrid(w,h,true);
  rooms.forEach(function(r){stamp(tiles,r[0],r[1],r[2],r[3],T.DFLOOR)});
  (water||[]).forEach(function(r){stamp(tiles,r[0],r[1],r[2],r[3],r[4])});
  for(var y=0;y<h;y++)for(var x=0;x<w;x++)
    solid[y][x]=(tiles[y][x]===T.DWALL||tiles[y][x]===T.DWATER);
  (pillars||[]).forEach(function(pt){solid[pt[1]][pt[0]]=true});
  return{tiles:tiles,solid:solid,w:w,h:h,pillars:pillars||[]};
}
var grottoMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
var deepMap=makeCavern(36,26,
  [[14,19,8,6],[8,8,20,10],[13,2,10,7],[17,16,2,4],[17,7,2,3],[4,10,6,5],[26,10,6,5]],
  [[9,13,18,1,T.DWATER],[17,13,2,1,T.BRIDGE],[14,3,8,2,T.DWATER],[17,3,2,2,T.BRIDGE]],
  [[11,10],[24,10],[11,16],[24,16],[15,6],[20,6]]);
var MAP_TORCHES={
  dungeon:[[22,25],[26,25],[17,17],[30,17],[17,23],[30,23],[5,9],[12,9],[35,9],[42,9],[19,4],[28,4],[23,14],[24,20]],
  grotto:[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]],
  deep:[[15,20],[20,20],[9,9],[26,9],[14,3],[21,3],[5,11],[30,11]]
};
var MAPS={
  world:{tiles:worldTiles,solid:worldSolid,w:MW,h:MH},
  dungeon:{tiles:dunTiles,solid:dunSolid,w:DW,h:DH,
    pillars:[[18,18],[29,18],[18,22],[29,22],[6,10],[11,10],[36,10],[41,10],[20,8],[27,8]]},
  grotto:grottoMap,
  deep:deepMap
};
function tileSolid(map,x,y){
  var m=MAPS[map];
  if(x<0||y<0||x>=m.w||y>=m.h)return true;
  return m.solid[y][x];
}
function circleHitsSolid(map,x,y,r){
  return tileSolid(map,Math.floor(x-r),Math.floor(y-r))||tileSolid(map,Math.floor(x+r),Math.floor(y-r))||
         tileSolid(map,Math.floor(x-r),Math.floor(y+r))||tileSolid(map,Math.floor(x+r),Math.floor(y+r))||
         tileSolid(map,Math.floor(x),Math.floor(y-r))||tileSolid(map,Math.floor(x),Math.floor(y+r))||
         tileSolid(map,Math.floor(x-r),Math.floor(y))||tileSolid(map,Math.floor(x+r),Math.floor(y));
}
function moveEntity(e,dx,dy,r,map){
  if(dx&&!circleHitsSolid(map,e.x+dx,e.y,r))e.x+=dx;
  if(dy&&!circleHitsSolid(map,e.x,e.y+dy,r))e.y+=dy;
}
