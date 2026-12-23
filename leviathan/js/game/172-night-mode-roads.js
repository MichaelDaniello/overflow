/* =====================================================================
   WICK — NIGHT MODE CYCLE 1: THE ROADS (town to town on foot)
   Mike's call: ditch the island-and-boat structure. The early sea is
   now a walkable continent — Gulvane, Gull's Rest, Sothmere, Lantern
   Rock, Vharune and the Hollow Crown joined by real roads with fields,
   woods, lakes, rest stops and foes between them. The Gullwing stays
   moored in her harbor bay as home; the refit fund becomes the
   expedition fund and its three fittings now open roads instead of
   water: storm lanterns for the dark road east, long-range stores for
   the washed bridges, the Mk II engine for the Crown causeway pumps.
   Later shores stay charted beyond washed-out causeways (cycle 2
   mends those roads). Ocean clutter is gone: no cone buoys, no stone
   portals floating in the sea, no lamps standing in the water.
   Saves migrate: a sailing save wakes at the nearest town gate.
   Canon held: bright coast, dark underneath, listening not killing.
   ===================================================================== */
(function(){
"use strict";
var L=window.LEVIATHAN||{};

/* ---------- tile helpers ---------- */
function tileAt(x,y){return worldTiles[y]?worldTiles[y][x]:T.SEA}
function isSeaT(t){return t===T.SEA||t===T.SHALLOW}
var laidTiles={};            /* "x,y" -> {t,s} every tile this layer lays */
function lay(x,y,t,solid){
  if(x<0||y<0||x>=MW||y>=MH)return;
  worldTiles[y][x]=t;worldSolid[y][x]=!!solid;
  laidTiles[x+","+y]={t:t,s:!!solid};
}
function layIfSea(x,y,t){
  if(isSeaT(tileAt(x,y)))lay(x,y,t,false);
}

/* ---------- where land must never stamp (channels & open sea) ---------- */
var MASKS=[
  {rect:[80,56,112,61]},                 /* north channel: mainland | Lantern */
  {rect:[80,62,86,63]},                  /* its deeper west end */
  {rect:[83,73,108,76]},                 /* Lantern south channel */
  {rect:[74,70,84,78]},                  /* Lantern southwest sea */
  {rect:[4,102,44,103]},                 /* Vaelmere channel */
  {rect:[44,103,80,105]},                /* Serein channel */
  {rect:[80,103,108,106]},               /* Aurelith channel */
  {rect:[68,82,81,96]},                  /* Vharune west marsh — wide enough the pathfinder cannot walk around the bridge */
  {rect:[109,36,219,123]},               /* east sea: Cindermere, Frostmere */
  {rect:[0,104,219,123]},                /* south sea: Vaelmere, Serein, Aurelith */
  {rect:[0,0,2,123]},                    /* west sea */
  {ellipse:[72,64,9.5,8]},               /* the harbor bay — the Gullwing's home */
  {ellipse:[38,67,4.2,2.8]},             /* west lake */
  {ellipse:[68,80,3.6,2.5]}              /* crossroads pond */
];
function masked(x,y){
  for(var i=0;i<MASKS.length;i++){
    var m=MASKS[i];
    if(m.rect){if(x>=m.rect[0]&&x<=m.rect[2]&&y>=m.rect[1]&&y<=m.rect[3])return true}
    else{var e=m.ellipse,dx=(x+.5-e[0])/e[2],dy=(y+.5-e[1])/e[3];
      if(dx*dx+dy*dy<1)return true}
  }
  /* the Crown marsh ring: a drowned ring around the stone circle */
  var cx=(x+.5-58)/12.5,cy=(y+.5-99.5)/8.5,cd=cx*cx+cy*cy;
  if(cd<1.05&&cd>.5)return true;
  return false;
}

/* ---------- the continent ---------- */
var LOBES=[
  [30,80,27,25],     /* west: Sothmere hinterland */
  [56,79,30,25],     /* center fields */
  [90,82,22,23],     /* east: Lantern + Vharune */
  [58,97,27,12],     /* south: the Crown approach */
  [55,57,52,6]       /* north apron under the beach */
];
(function stampContinent(){
  var x,y,i;
  for(y=48;y<108;y++)for(x=0;x<114;x++){
    if(!isSeaT(tileAt(x,y))||masked(x,y))continue;
    var dBest=1e9;
    for(i=0;i<LOBES.length;i++){
      var b=LOBES[i],dx=(x+.5-b[0])/b[2],dy=(y+.5-b[1])/b[3];
      var d=dx*dx+dy*dy;if(d<dBest)dBest=d;
    }
    if(dBest>=1)continue;
    if(dBest>.8&&hash2(x*1.71,y*1.33)<(dBest-.8)*3.4)continue;  /* ragged coast */
    lay(x,y,T.GRASS,false);
  }
  /* biome tint: island grass west + Crown south + east patches */
  for(y=48;y<108;y++)for(x=0;x<114;x++){
    if(tileAt(x,y)!==T.GRASS||!laidTiles[x+","+y])continue;
    if(x<44||(y>90&&x>42&&x<74)||(x>84&&hash2(x*.7,y*.9)>.45))
      lay(x,y,T.IGRASS,false);
    else if(hash2(x*2.3,y*1.9)>.93)lay(x,y,T.DIRT,false);       /* worn patches */
  }
  /* coast: sand rim on new land, shallow rim in the water */
  var rim=[];
  for(y=48;y<108;y++)for(x=0;x<114;x++){
    if(!laidTiles[x+","+y])continue;
    var t=tileAt(x,y);
    if(t!==T.GRASS&&t!==T.IGRASS)continue;
    if(isSeaT(tileAt(x+1,y))||isSeaT(tileAt(x-1,y))||
       isSeaT(tileAt(x,y+1))||isSeaT(tileAt(x,y-1)))rim.push([x,y]);
  }
  rim.forEach(function(p){lay(p[0],p[1],p[0]<44?T.ISAND:T.SAND,false)});
  for(y=48;y<108;y++)for(x=0;x<114;x++){
    if(tileAt(x,y)!==T.SEA)continue;
    var nearLand=false;
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
      var nt=tileAt(x+d[0],y+d[1]);
      if(nt!==T.SEA&&nt!==T.SHALLOW)nearLand=true;
    });
    if(nearLand)lay(x,y,T.SHALLOW,true);
  }
  /* lakes get shallow rims and a deep heart */
  [[38,67,4.2,2.8],[68,80,3.6,2.5]].forEach(function(lk){
    for(y=Math.floor(lk[1]-lk[3]-1);y<=lk[1]+lk[3]+1;y++)
    for(x=Math.floor(lk[0]-lk[2]-1);x<=lk[0]+lk[2]+1;x++){
      var dx=(x+.5-lk[0])/lk[2],dy=(y+.5-lk[1])/lk[3],d=dx*dx+dy*dy;
      if(d<.45)lay(x,y,T.SEA,true);
      else if(d<1)lay(x,y,T.SHALLOW,true);
    }
  });
  /* sever the Lantern east dock from Cindermere: washed out, charted */
  for(y=64;y<=72;y++)for(x=110;x<=113;x++)
    if(tileAt(x,y)===T.DOCK)lay(x,y,T.SEA,true);
})();

/* ---------- roads ---------- */
function stampRoad(points,r,tile,overSeaOnly){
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
        if(overSeaOnly&&!isSeaT(t))continue;
        if(isSeaT(t)&&masked(xx,yy)&&tile!==T.BRIDGE)continue; /* channels stay water */
        if(!overSeaOnly&&(t===T.PATH&&tile===T.DIRT))continue;
        if(worldSolid[yy]&&worldSolid[yy][xx]&&!isSeaT(t))continue; /* buildings/props */
        lay(xx,yy,tile,false);
      }
    }
  }
}
var ROADS=[
  /* south road: Gulvane beach to Sothmere's east path */
  {pts:[[45,53],[44,60],[44,67],[42,75],[42,83]],r:1.7,tile:T.DIRT},
  {pts:[[45,50],[45,54]],r:1.9,tile:T.PATH},
  /* west coast road via Gull's Rest */
  {pts:[[20,53],[17,58],[15,63]],r:1.6,tile:T.DIRT},
  {pts:[[15,66],[17,72],[21,78],[25,81]],r:1.6,tile:T.DIRT},
  /* center road to the crossroads */
  {pts:[[56,54],[54,62],[55,72]],r:1.7,tile:T.DIRT},
  {pts:[[55,72],[47,78],[42,83]],r:1.6,tile:T.DIRT},
  /* east road: the dark road to Lantern Rock */
  {pts:[[64,50],[72,52],[79,55]],r:1.7,tile:T.PATH},
  {pts:[[79,55],[83,59],[86,62],[89,65]],r:1.7,tile:T.DIRT},
  /* Lantern to Vharune over the washed bridge */
  {pts:[[94,71],[93,75],[90,79],[87,82]],r:1.6,tile:T.DIRT},
  /* crossroads to Vharune over the marsh bridge */
  {pts:[[55,72],[63,79],[68,85],[72,88],[75,90],[80,90],[84,89]],r:1.6,tile:T.DIRT},
  /* crossroads to the Crown causeway */
  {pts:[[55,72],[56,81],[58,89],[58,94]],r:1.6,tile:T.DIRT},
  /* Sothmere to the Crown's west causeway */
  {pts:[[40,92],[46,97],[52,99],[55,100]],r:1.6,tile:T.DIRT},
  /* Vharune to the Crown, joining the north causeway */
  {pts:[[80,93],[77,91],[71,89],[63,88],[58,89]],r:1.6,tile:T.DIRT},
  /* stubs to charted-later shores, ending washed out */
  {pts:[[102,68],[107,68]],r:1.5,tile:T.DIRT},
  {pts:[[99,92],[104,93]],r:1.5,tile:T.DIRT},
  {pts:[[64,99],[64,102]],r:1.5,tile:T.DIRT},
  {pts:[[26,99],[26,102]],r:1.5,tile:T.DIRT}
];
ROADS.forEach(function(rd){stampRoad(rd.pts,rd.r,rd.tile,false)});

/* bridges & causeways over the gate channels */
var BRIDGES=[
  [[79,55],[86,62]],      /* dark road bridge */
  [[93,73],[93,77]],      /* washed bridge, Lantern side */
  [[72,90],[78,90]],      /* marsh bridge, Vharune west */
  [[58,90],[58,95]],      /* Crown north causeway */
  [[46,98],[53,99]]       /* Crown west causeway */
];
BRIDGES.forEach(function(b){stampRoad(b,1.7,T.BRIDGE,true)});

/* ---------- road gates: story/gear/light, in-world ---------- */
function rectTiles(x0,y0,x1,y1){var a=[];for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)a.push([x,y]);return a}
var GATES=[
  {id:"darkroad",tier:1,x:82.5,y:58.5,ix:81.5,iy:57,tiles:rectTiles(78,50,86,72),
   name:"The Dark Road",label:"Examine the dark-road gate",
   why:"The east road runs through pine dark so thick the noon goes out of it. Wren shakes her head: “Not without proper storm lanterns, captain. Tomas Vane, at the Steamworks — the expedition fund covers them.”",
   open:"Storm lanterns burn steady along the dark road now, and the pines keep a respectful distance."},
  {id:"bridgeN",tier:2,x:93.5,y:74.5,ix:93.5,iy:73,tiles:rectTiles(88,71,98,79),
   name:"The Washed Bridge",label:"Examine the washed bridge",
   why:"The bridge south from Lantern Rock went out with the spring tide — planks, rails, and half the road. Maren's note is nailed to the post: “Mending wants stores, timber, and Tomas's bridge crew. Expedition fund, captain.”",
   open:"New planks, new rails, and Tomas's chalk mark on every beam. The washed bridge holds."},
  {id:"bridgeW",tier:2,x:75.5,y:90.5,ix:72.5,iy:90.5,tiles:rectTiles(68,87,82,94).concat(rectTiles(76,70,88,86)),
   name:"The Marsh Bridge",label:"Examine the marsh bridge",
   why:"The marsh took the Vharune road bridge plank by plank. A hand-painted sign: “BRIDGE CREW WANTED — stores and timber first. See Tomas Vane, Gulvane.”",
   open:"Tomas's bridge crew left the marsh bridge stronger than they found it, and a kettle mark carved in the rail."},
  {id:"crownN",tier:3,x:58.5,y:91.5,ix:58.5,iy:90.5,tiles:rectTiles(55,91,61,92),
   name:"The Crown Causeway",label:"Examine the drowned causeway",
   why:"Black water stands over the Crown causeway, still as glass and twice as deep as it looks. The pump-house is cold. “Mk II engine drives those pumps, captain,” Wren says. “Tomas. Expedition fund. Then we walk to the Crown dry-shod.”",
   open:"The Mk II pumps keep the causeway drained and humming in G. The Crown is a walk away."},
  {id:"crownW",tier:3,x:47.5,y:99,ix:45.5,iy:99,tiles:rectTiles(45,95,51,101),
   name:"The Crown Causeway",label:"Examine the drowned causeway",
   why:"The west causeway to the Crown drowned years ago and the marsh kept it. The pumps want a Mk II engine behind them — Tomas Vane, and the expedition fund.",
   open:"Pumped dry and stone-sound. The west causeway walks to the Crown."}
];
function gateOpen(g){return P.shipTier>=g.tier}
function assertGates(){
  GATES.forEach(function(g){
    var open=gateOpen(g);
    g.tiles.forEach(function(t){
      if(!worldTiles[t[1]]||worldTiles[t[1]][t[0]]==null)return;
      var tt=worldTiles[t[1]][t[0]];
      if(!open)worldSolid[t[1]][t[0]]=true;
      else if(tt!==T.SEA&&tt!==T.SHALLOW&&tt!==T.DWATER)worldSolid[t[1]][t[0]]=false;
    });
  });
}
GATES.forEach(function(g){
  staticInteract.push({map:"world",x:g.ix||g.x,y:g.iy||g.y,r:3.6,label:g.label,verb:"EXAMINE",
    fn:function(){
      showDialogue(g.name,[gateOpen(g)?g.open:g.why]);
      if(!gateOpen(g))SFX.deny();
    }});
});
assertGates();

/* ---------- dressing: woods, coast, lamps, signposts ---------- */
var myProps=[];
function addProp(arr,obj){
  arr.push(obj);myProps.push(obj);
  if(worldSolid[obj.y]&&worldSolid[obj.y][obj.x]!=null)worldSolid[obj.y][obj.x]=true;
}
function nearRoadTile(x,y){
  for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++){
    var t=tileAt(x+dx,y+dy);
    if(t===T.DIRT||t===T.PATH||t===T.BRIDGE||t===T.DOCK||t===T.PLAZA)return true;
  }
  return false;
}
(function dressContinent(){
  var x,y,h;
  for(y=50;y<106;y++)for(x=3;x<112;x++){
    var t=tileAt(x,y);
    if(!laidTiles[x+","+y])continue;
    h=hash2(x*3.1,y*2.7);
    var darkRoad=(x>72&&x<92&&y>50&&y<66);
    var crownWood=(y>88&&x>42&&x<74);
    if((t===T.GRASS||t===T.IGRASS)&&!nearRoadTile(x,y)){
      var treeP=darkRoad?.16:(crownWood?.10:.055);
      if(h<treeP)addProp(TREES,{x:x,y:y,pine:darkRoad||crownWood||hash2(y,x)>.5,
        s:.95+hash2(x,y*3)*.4});
      else if(h>.965)addProp(ROCKS,{x:x,y:y,s:1+hash2(y*7,x)*.5});
    }else if((t===T.SAND||t===T.ISAND)&&!nearRoadTile(x,y)){
      if(h<.035)addProp(PALMS,{x:x,y:y,lean:hash2(x,y)>.5?.16:-.14});
      else if(h>.97)addProp(ROCKS,{x:x,y:y,s:.9+hash2(x*5,y)*.4});
    }
  }
  /* road lamps at gates, crossroads and town throats */
  [[45,57],[42,66],[40,78],[54,66],[53,71],[57,73],[76,53],[80,56],[85,61],
   [92,72],[94,77],[70,84],[72,88],[78,88],[56,86],[56,90],[50,96],[17,60],
   [63,100],[103,67]].forEach(function(p){
    var spots=[p,[p[0]-2,p[1]],[p[0]+2,p[1]],[p[0],p[1]-2],[p[0],p[1]+2],
               [p[0]-2,p[1]-1],[p[0]+2,p[1]+1]];
    for(var i=0;i<spots.length;i++){
      var t=tileAt(spots[i][0],spots[i][1]);
      if(isSeaT(t)||t===T.DIRT||t===T.PATH||t===T.BRIDGE||t===T.DOCK)continue;
      if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
      addProp(LAMPS,{x:spots[i][0],y:spots[i][1]});return;
    }
  });
  /* crates & barrels at rest stops */
  [[58,75],[57,75],[18,70],[75,54],[44,84]].forEach(function(p,i){
    if(isSeaT(tileAt(p[0],p[1])))return;
    addProp(CRATES,{x:p[0],y:p[1],barrel:i%2===0});
  });
})();

var ROAD_SIGNS=[
  {x:44,y:56,name:"South Road Signpost",lines:["SOUTH ROAD","Sothmere and its standing stones, southwest. The crossroads east, Gull's Rest west along the coast.","Underneath, Wren's hand: 'Crabs have the right of way. They know it, too.'"]},
  {x:52,y:70,name:"Crossroads Signpost",lines:["THE CROSSROADS","North: Gulvane Harbor. Southwest: Sothmere. East: the marsh bridge to Vharune, when it's mended. South: the Crown causeway, when the pumps run.","A kettle mark is carved in the post. Rest stops earn it."]},
  {x:77,y:52,name:"East Road Signpost",lines:["EAST ROAD","Lantern Rock and the east light, through the pine dark. Storm lanterns or no road — the dark here is the listening kind.","— M. Quill, keeper. Knock if the lamp's lit. It is always lit."]},
  {x:17,y:59,name:"West Coast Signpost",lines:["WEST COAST ROAD","Gull's Rest and Sister Lowtide north-west; Sothmere's stones south along the shore. Gulls have opinions. So does the hermit."]},
  {x:71,y:87,name:"Marsh Bridge Signpost",lines:["VHARUNE ROAD","Bell foundry and Sefra's stores east over the marsh bridge — when the bridge crew has stores and timber. The bells here are cast to ring under water, and some of them do."]},
  {x:54,y:87,name:"Crown Causeway Signpost",lines:["THE HOLLOW CROWN","Seven stones, no door, south over the causeway. On still nights the ring holds a light that is not reflected in the marsh.","Travelers leave a coin and do not stay to watch it taken."]},
  {x:106,y:67,name:"East Causeway Signpost",lines:["EAST CAUSEWAY — WASHED OUT","Cindermere Coast and Frostmere Reach lie east, charted and waiting. The causeway went out with the tide and the road crew hasn't mended it yet.","Maren's margin: 'Blank on the chart means not yet, captain. Not never.'"]},
  {x:103,y:92,name:"Frostmere Road Signpost",lines:["EAST ROAD — WASHED OUT","Frostmere Reach, east-southeast under a rehearsing sky. The road is charted; the mending is not done. Rimewatch keeps the kettle on regardless."]},
  {x:63,y:101,name:"South Causeway Signpost",lines:["SOUTH CAUSEWAY — WASHED OUT","Port Serein on the Saltglass Flats, and Aurelith beyond. Charted, both of them. The causeway is another matter."]},
  {x:25,y:101,name:"Vaelmere Road Signpost",lines:["SOUTHWEST ROAD — WASHED OUT","Castle Vaelmere across the channel, banners and all. The road crew has it on the list, under 'when the tide apologizes.'"]}
];
ROAD_SIGNS.forEach(function(s){
  var spots=[[s.x,s.y],[s.x-2,s.y],[s.x+2,s.y],[s.x,s.y-2],[s.x,s.y+2],
             [s.x-2,s.y-1],[s.x+2,s.y-1],[s.x-3,s.y],[s.x+3,s.y]];
  for(var i=0;i<spots.length;i++){
    var t=tileAt(spots[i][0],spots[i][1]);
    if(isSeaT(t)||t===T.DIRT||t===T.PATH||t===T.BRIDGE||t===T.DOCK)continue;
    if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
    s.x=spots[i][0];s.y=spots[i][1];
    SIGNS.push(s);myProps.push(s);
    if(worldSolid[s.y])worldSolid[s.y][s.x]=true;
    return;
  }
});

/* rest stops + lake fishing */
function restStop(x,y,name,line){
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
restStop(55.5,73.5,"the crossroads kettle",
  "A roadside kettle on a stone hearth, kept by whoever passed last. Wren reads the tally carved in the post and adds your mark.");
restStop(17.5,70.5,"the west coast rest",
  "Driftwood benches, a rain barrel, and gulls supervising. Sister Lowtide's handwriting on the lid: 'Take. Leave. Don't thank the gulls.'");
restStop(76.5,53.5,"the east road rest",
  "The last sunny clearing before the pine dark. Someone has chalked on the hearthstone: 'Lanterns lit, captain. Then the road.'");
staticInteract.push({map:"world",x:38.5,y:70.5,r:2.6,label:"Fish the west lake",verb:"FISH",
  fn:function(){if(L.startFishing)L.startFishing({x:38.5,y:68,zone:"gulvane",label:"Fish the west lake"})}});
staticInteract.push({map:"world",x:68.5,y:83.5,r:2.6,label:"Fish the crossroads pond",verb:"FISH",
  fn:function(){if(L.startFishing)L.startFishing({x:68.5,y:81,zone:"gulvane",label:"Fish the crossroads pond"})}});

/* relocate dock fishing spots the continent landlocked */
staticInteract.forEach(function(it){
  if(it.map!=="world")return;
  if(it.label==="Fish from the Sothmere landing"){it.x=11.5;it.y=85.5;it.label="Fish from Sothmere's west shore"}
  if(it.label==="Fish from Gull's Rest"){it.x=9.5;it.y=64.5}
  if(it.label==="Fish from Lantern Rock"){it.x=94.5;it.y=72.5;it.label="Fish from Lantern Rock's south shore"}
});

/* ---------- foes on the roads (cloned kinds, homes beside the road) ---------- */
function cloneFoe(kind,x,y,scale){
  var tpl=null;
  for(var i=0;i<enemies.length;i++){
    var e=enemies[i];
    if((e.kind||e.type)===kind&&e.map==="world"&&e.homeX>-100){tpl=e;break}
  }
  if(!tpl)return;
  var c=Object.assign({},tpl);
  c.x=c.homeX=x+.5;c.y=c.homeY=y+.5;
  if(scale){c.scale=scale;c.maxHp=Math.round(tpl.maxHp*scale/(tpl.scale||1));}
  c.hp=c.maxHp;c.dead=0;c.state="idle";c.telegraph=0;c.lunge=0;c.flash=0;c.slowT=0;
  enemies.push(c);
}
[["tideclamp",37,63,1],["tideclamp",43,72,1.05],["mossback",36,80,1],
 ["mossback",48,74,1.05],["tideclamp",14,70,1],["gloomwing",19,75,.95],
 ["mossback",60,68,1.1],["shellbrute",62,76,1.05],["gloomwing",82,53,1],
 ["gloomwing",88,63,1.05],["mossback",84,64,1],["tideclamp",90,77,1.15],
 ["wraith",96,78,1],["shellbrute",68,88,1.1],["tideclamp",66,84,1.1],
 ["wraith",52,86,1.05],["tideclamp",61,87,1.2],["wraith",44,94,1.1],
 ["tideclamp",50,90,1.15],["mossback",58,76,1]].forEach(function(f){
  cloneFoe(f[0],f[1],f[2],f[3]);
});

/* road treasure (appended indices; old saves keep theirs) */
addChest("world",57,70,{gold:55},"Crossroads cache");
addChest("world",88,57,{item:"tonic",amount:1},"Dark-road cache");
addPickup("herb","world",41,64,2);
addPickup("potion","world",54,68,1);
addPickup("shell","world",16,74,1);
addPickup("herb","world",66,82,2);
addPickup("potion","world",72,92,1);

/* ---------- clutter sweep: nothing floats in the ocean ---------- */
/* the two pier lamps that stood in the harbor water */
LAMPS.forEach(function(l){
  if(l.x===60&&l.y===57){l.x=60;l.y=62}
  if(l.x===67&&l.y===57){l.x=67;l.y=59}
});
[LAMPS,SIGNS,CRATES,TREES,PALMS].forEach(function(arr){
  arr.forEach(function(o){
    if(o.x<-100)return;
    if(o.x>=0&&o.x<112&&o.y>=48&&o.y<106&&isSeaT(tileAt(o.x,o.y))){
      o.x-=1000;o.y-=1000;              /* retired: it stood in the water */
    }
  });
});
function insideDownShore(x,y){
  var shores=window.__SHORES||[];
  for(var i=0;i<shores.length;i++){
    var sh=shores[i];
    var dx=(x-sh.x)/(sh.rx+2),dy=(y-sh.y)/(sh.ry+2);
    if(dx*dx+dy*dy<1&&window.__shoreUp&&!__shoreUp(sh.id))return true;
  }
  return false;
}
window.__boardHidden=function(x,y){
  return insideDownShore(x,y)||isSeaT(tileAt(Math.floor(x),Math.floor(y)));
};
/* stone portals belong on land, in places that exist */
var _drawPortal=drawPortal;
drawPortal=function(cx,cy,t){
  if(P.map==="world"&&(isSeaT(tileAt(Math.floor(cx),Math.floor(cy)))||
     insideDownShore(cx,cy)))return;
  _drawPortal(cx,cy,t);
};
var parkedPortals=[];
function sweepPortals(){
  staticInteract.forEach(function(it){
    if(it.map!=="world"||!/step through/i.test(it.label||""))return;
    if(it.x<-100)return;                       /* shore system parked it */
    if(isSeaT(tileAt(Math.floor(it.x),Math.floor(it.y)))||insideDownShore(it.x,it.y)){
      parkedPortals.push({it:it,x:it.x,y:it.y});
      it.x-=1000;it.y-=1000;
    }
  });
  for(var i=parkedPortals.length-1;i>=0;i--){
    var p=parkedPortals[i];
    if(!insideDownShore(p.x,p.y)&&!isSeaT(tileAt(Math.floor(p.x),Math.floor(p.y)))){
      p.it.x=p.x;p.it.y=p.y;parkedPortals.splice(i,1);
    }
  }
}
sweepPortals();

/* ---------- sailing retired: the Gullwing is home ---------- */
ship.x=69.85;ship.y=60.85;ship.heading=Math.PI/2;ship.speed=0;ship.vx=ship.vy=0;
function gullwingHome(){
  var lines=[
    {who:"The Gullwing",text:"She rides easy in her harbor bay, lanterns lit, kettle on, debts being paid down one road at a time. Home, these days — the roads do the traveling now.",
     choice:[
       {label:"Rest aboard until morning",
        effect:function(){
          var st=stats();healPlayer(st.maxHp);restoreMp(st.maxMp);
          if(P.q)P.q.dayT=.3;
          updateHUD();
          return["Bunks, blankets, and Wren's terrible harbor songs. The crew wakes with the gulls, hale and hungry."];
        }},
       {label:"Check the expedition fund",
        effect:function(){
          if(P.shipTier>=3)return["Fully fitted: storm lanterns, long-range stores, and the Mk II engine driving the Crown pumps. Every early road is open, captain."];
          var st=SHIP_STAGES[P.shipTier];
          return["Expedition fund: ◆"+P.shipFund+" of ◆"+P.shipGoal+". Next fitting: "+st.name+" at ◆"+st.at+" — Tomas Vane, at the Steamworks, takes gold and brass gears both."];
        }},
       {label:"Just sit with her a while",
        effect:function(){
          return["You sit on the rail and watch the harbor do its evening arithmetic. Somewhere under it all, something old is listening. It can wait until morning."];
        }}
     ]}];
  if(L.playScene)L.playScene(lines);
  else showDialogue("The Gullwing",["Home, these days — the roads do the traveling now."]);
}
boardShip=function(){gullwingHome()};
var _landAtRoads=landAt;
landAt=function(sp){
  /* no more landings: anyone asking is set down at the town gate */
  P.mode="foot";P.map="world";
  if(sp&&sp.x>-100){P.x=sp.x;P.y=sp.y;P.dir=sp.dir||"down"}
  ship.x=69.85;ship.y=60.85;ship.speed=0;ship.vx=ship.vy=0;
  clickTarget=null;placeFollowers();updateObjective();
};
var _updateSailingRoads=updateSailing;
updateSailing=function(dt){
  /* safety net: a sailing state can no longer exist */
  migrateToTown("The tide sets you down");
};
var _currentInteractRoads=currentInteract;
currentInteract=function(){
  var it=_currentInteractRoads();
  if(it&&/^Board the Gullwing/.test(it.label||"")){
    return{label:"The Gullwing — home",verb:"VISIT",mx:it.mx,my:it.my,fn:gullwingHome};
  }
  return it;
};
/* the regatta is ashore this season */
Object.keys(L).forEach(function(k){
  if(/^(openRegatta|startRace|openSeason|openRematch)/.test(k)&&typeof L[k]==="function"){
    L[k]=function(){
      var lines=[{who:"The Regatta Board",text:"Chalked fresh, in Odessa's impeccable hand: “The Shore-to-Shore Regatta is ashore this season, captains. The roads have the racing now — bring boots. Rematches when the causeways mend. — O.R.”"}];
      if(L.playScene)L.playScene(lines);
      else showDialogue("The Regatta Board",[lines[0].text]);
      return false;
    };
  }
});

/* ---------- towns on foot: first arrivals, music, labels ---------- */
var REGIONS=[
  {id:"sothmere",x:26,y:84,r:17,music:.72,flag:function(){return P.visitedIsland},
   set:function(){P.visitedIsland=true},
   toast:["SOTHMERE","Standing stones northwest, an open door beneath them — and Tideclamps on the grass."]},
  {id:"lantern",x:96,y:66,r:11,music:.66,flag:function(){return P.visitedLantern},
   set:function(){P.visitedLantern=true},
   toast:["LANTERN ROCK","The east light, and its keeper. Maren Quill charts roads nobody else will."]},
  {id:"vharune",x:88,y:88,r:14,music:.7,flag:function(){return P.visitedVharune},
   set:function(){P.visitedVharune=true},
   toast:["VHARUNE","A bell foundry, a stores, and the Sunken Choir below the south cliff."]},
  {id:"hollow",x:58,y:99.5,r:11,music:.45,flag:function(){return P.visitedHollow},
   set:function(){P.visitedHollow=true},
   toast:["THE HOLLOW CROWN","Seven stones, no door — and a light standing in the ring."]},
  {id:"gullrest",x:14,y:64,r:8,music:.68,flag:function(){return P.q&&P.q.visitedGull},
   set:function(){if(P.q)P.q.visitedGull=true},
   toast:["GULL'S REST","One hermit, forty gulls, no bell. Sister Lowtide trades in shells and silence."]}
];
var lastMusic=null;
function regionTick(){
  if(!P.started||P.map!=="world"||P.mode!=="foot")return;
  var music=.78;                                   /* the roads */
  if(P.y<57&&P.x>4&&P.x<108)music=.9;              /* Gulvane */
  REGIONS.forEach(function(rg){
    if(dist(P.x,P.y,rg.x,rg.y)<rg.r){
      music=rg.music;
      if(!rg.flag()){
        rg.set();gainXp(12,P.x,P.y);
        toast(rg.toast[0],rg.toast[1],5200);
        updateObjective();
      }
    }
  });
  if(P.gotTideOrb&&!P.returnedHome&&dist(P.x,P.y,64,56)<13){
    P.returnedHome=true;gainXp(15,P.x,P.y);updateObjective();
  }
  if(music!==lastMusic){lastMusic=music;setMusicLevel(music)}
}
var _updatePromptRoads=updatePrompt;
updatePrompt=function(){
  _updatePromptRoads();
  if(P.map!=="world"||P.mode!=="foot"||!P.started)return;
  var label=null;
  if(dist(P.x,P.y,55,72)<7)label="The Crossroads";
  else if(P.x>74&&P.x<92&&P.y>50&&P.y<64)label="The Dark Road";
  else if(dist(P.x,P.y,93,75)<6)label="The Washed Bridge";
  else if(dist(P.x,P.y,75,90)<6)label="The Marsh Bridge";
  else if(dist(P.x,P.y,58,92)<6||dist(P.x,P.y,47,99)<6)label="The Crown Causeway";
  else if(P.x<24&&P.y>56&&P.y<80)label="West Coast Road";
  else if(P.y>=57&&P.y<104&&P.x>=3&&P.x<112&&
          !(P.x>56&&P.x<74&&P.y<66)&&
          dist(P.x,P.y,26,84)>=17&&dist(P.x,P.y,96,66)>=11&&
          dist(P.x,P.y,88,88)>=14&&dist(P.x,P.y,58,99.5)>=11&&
          dist(P.x,P.y,14,64)>=8)
    label=(P.x<50&&P.y<88)?"South Road":"The Roads";
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};

/* ---------- save migration: sailing saves wake at a town gate ---------- */
var TOWN_GATES=[
  {name:"Gulvane Harbor",x:45.5,y:47.5},
  {name:"Sothmere",x:42.5,y:84.5},
  {name:"Lantern Rock",x:89.5,y:65.5},
  {name:"Vharune",x:86.5,y:81.5},
  {name:"the Hollow Crown",x:58.5,y:96.5},
  {name:"Gull's Rest",x:15.5,y:64.5}
];
function nearestGate(x,y){
  var best=TOWN_GATES[0],bd=1e9;
  TOWN_GATES.forEach(function(g){
    var d=dist(x,y,g.x,g.y);if(d<bd){bd=d;best=g}
  });
  return best;
}
function inConnected(x,y){
  if(x<-2||x>112||y<-2||y>106)return false;
  if(x>=8&&x<=44&&y>=103)return false;      /* Vaelmere */
  if(y>104&&!(x>=48&&x<=68))return false;   /* Serein / Aurelith */
  return true;
}
var LATER_MAPS={vault:1,kiln:1,sky:1,court:1,deck:1,conservatory:1,below:1,
  belfry:1,vespers:1,marginvault:1,erratadeep:1,unrevised:1,rootward:1,
  hearthward:1,keptward:1,nextward:1,afterward:1,laterward:1,somedayward:1,
  guestward:1,homeward:1,threshold:1,windowdeep:1,kettledeep:1,tabledeep:1,
  latchdeep:1,porchdeep:1,stepdeep:1,matdeep:1,hookdeep:1,drydeep:1,
  chairdeep:1,cupdeep:1};
function migrateToTown(title){
  var g=nearestGate(P.x,P.y);
  P.mode="foot";P.map="world";P.x=g.x;P.y=g.y;P.dir="down";
  ship.x=69.85;ship.y=60.85;ship.heading=Math.PI/2;ship.speed=0;ship.vx=ship.vy=0;
  clickTarget=null;placeFollowers();
  cam.x=P.x*TILE;cam.y=P.y*TILE;
  toast(title||"The roads take it from here",
    "The Gullwing is home in Gulvane's bay, and the crew walks town to town now. You wake at "+g.name+".",6000);
  updateHUD();updateObjective();
}
if(typeof L.loadSaveCode==="function"){
  var _loadSaveRoads=L.loadSaveCode;
  L.loadSaveCode=function(code){
    var ok=_loadSaveRoads(code);
    if(!ok)return ok;
    ship.x=69.85;ship.y=60.85;ship.heading=Math.PI/2;ship.speed=0;ship.vx=ship.vy=0;
    var stranded=LATER_MAPS[P.map]||
      (P.map==="world"&&!inConnected(P.x,P.y))||
      (P.map==="world"&&isSeaT(tileAt(Math.floor(P.x),Math.floor(P.y))));
    if(P.mode==="sail"||stranded){
      migrateToTown(P.mode==="sail"?"Ashore, captain":"The roads take it from here");
    }
    assertGates();reassertRoads();
    return ok;
  };
}

/* ---------- re-assert: verse shores rising/sinking never hole a road ---------- */
function reassertRoads(){
  for(var k in laidTiles){
    var p=k.split(","),x=+p[0],y=+p[1],rec=laidTiles[k];
    var cur=tileAt(x,y);
    if(!isSeaT(rec.t)&&isSeaT(cur)){           /* land reverted to sea: relay */
      worldTiles[y][x]=rec.t;worldSolid[y][x]=rec.s;
    }
  }
  myProps.forEach(function(o){
    if(o.x<-100)return;
    if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null)worldSolid[o.y][o.x]=true;
  });
  assertGates();
}
setInterval(function(){
  reassertRoads();
  sweepPortals();
  regionTick();
},700);

/* ---------- gate drawing: timber posts, rope, lanterns (pre-rendered) ---------- */
function gateSprite(open){
  var c=document.createElement("canvas");c.width=160;c.height=120;
  var g=c.getContext("2d");
  function post(px){
    g.fillStyle="#5e4630";g.fillRect(px,26,12,88);
    g.fillStyle="#7a5a3c";g.fillRect(px,26,4,88);
    g.fillStyle="#4a3826";g.fillRect(px-3,18,18,12);
  }
  post(18);post(130);
  g.strokeStyle=open?"rgba(122,90,60,.9)":"#8a6a44";
  g.lineWidth=5;g.beginPath();
  g.moveTo(24,38);g.quadraticCurveTo(80,open?30:58,136,38);g.stroke();
  if(!open){
    g.fillStyle="#6e5238";g.fillRect(30,62,100,10);
    g.fillStyle="#8a6a44";g.fillRect(30,62,100,3);
    g.save();g.translate(80,86);g.rotate(-.04);
    g.fillStyle="#f2e4c8";g.fillRect(-34,-13,68,26);
    g.strokeStyle="#8a6a44";g.lineWidth=2;g.strokeRect(-34,-13,68,26);
    g.fillStyle="#5e4630";g.font="800 13px 'Alegreya Sans',sans-serif";
    g.textAlign="center";g.fillText("ROAD CLOSED",0,5);
    g.restore();
  }
  [24,136].forEach(function(px){
    var gr=g.createRadialGradient(px,20,2,px,20,26);
    gr.addColorStop(0,"rgba(255,232,168,.85)");
    gr.addColorStop(1,"rgba(255,232,168,0)");
    g.fillStyle=gr;g.beginPath();g.arc(px,20,26,0,6.283);g.fill();
    g.fillStyle="#3a3a44";g.fillRect(px-5,10,10,16);
    g.fillStyle="#ffe9a8";g.fillRect(px-3,13,6,10);
  });
  return c;
}
var gateClosedImg=null,gateOpenImg=null;
var _renderRoads=render;
render=function(t){
  _renderRoads(t);
  if(P.map!=="world"||!P.started)return;
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  if(!gateClosedImg){gateClosedImg=gateSprite(false);gateOpenImg=gateSprite(true)}
  GATES.forEach(function(g){
    if(dist(P.x,P.y,g.x,g.y)>26)return;
    var img=gateOpen(g)?gateOpenImg:gateClosedImg;
    var w=4.6*TILE,h=w*120/160;
    ctx.drawImage(img,g.x*TILE-w/2,(g.y+1.1)*TILE-h,w,h);
  });
};

/* ---------- chart: roads, not routes ---------- */
if(L.chartDests){
  var gateText={
    sothmere:["South road from Gulvane — open","Standing stones over the Drowned Undercroft. The Tide Orb hums in G below them."],
    gullrest:["West coast road — open","One hermit, forty gulls, no bell. Sister Lowtide trades in shells and silence."],
    lantern:["East road — storm lanterns (Expedition I)","The east light and Maren Quill, who charts the roads it can't reach."],
    vharune:["Marsh bridge — long-range stores (Expedition II)","Bell foundry, Sefra's stores, and the Sunken Choir below the south cliff."],
    hollow:["Crown causeway — Mk II pumps (Expedition III)","Seven stones holding a light the marsh won't reflect. The portal to the Listening Deep."],
    frostmere:["East causeway washed out — charted, not yet mended","Rimewatch, the Thawing Vault, and Tova Renn, rime-runner. East past Vharune, under a rehearsing sky."],
    cindermere:["East causeway washed out — charted, not yet mended",null],
    galehaven:["South-east roads washed out — charted, not yet mended",null],
    vaelmere:["Southwest road washed out — charted, not yet mended",null],
    serein:["South causeway washed out — charted, not yet mended",null],
    aurelith:["South causeway washed out — charted, not yet mended",null],
    stillwater:["South, beyond the washed causeways",null]
  };
  L.chartDests.forEach(function(d){
    var gt=gateText[d.id];
    if(gt){d.gate=gt[0];if(gt[1])d.desc=gt[1]}
  });
}

/* ---------- verification harness ---------- */
function bfs(from,to){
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
L.roads={
  gates:GATES,
  assert:assertGates,
  pathTest:function(){
    assertGates();
    var plaza=[45.5,33.5];
    var dests={sothmere:[30,80],gullrest:[15,64],lantern:[94,65],
      vharune:[88,88],hollow:[58,100],cindermere:[122,68],
      frostmere:[124,95],vaelmere:[26,111],serein:[60,111],aurelith:[92,112]};
    var out={tier:P.shipTier};
    Object.keys(dests).forEach(function(k){out[k]=bfs(plaza,dests[k])});
    return out;
  },
  audit:function(){
    var wet={lamps:0,signs:0,trees:0,palms:0,crates:0,portals:0};
    LAMPS.forEach(function(o){if(o.x>-100&&o.x<112&&o.y>=48&&o.y<106&&isSeaT(tileAt(o.x,o.y)))wet.lamps++});
    SIGNS.forEach(function(o){if(o.x>-100&&o.x<112&&o.y>=48&&o.y<106&&isSeaT(tileAt(o.x,o.y)))wet.signs++});
    TREES.forEach(function(o){if(o.x>-100&&o.x<112&&o.y>=48&&o.y<106&&isSeaT(tileAt(o.x,o.y)))wet.trees++});
    PALMS.forEach(function(o){if(o.x>-100&&o.x<112&&o.y>=48&&o.y<106&&isSeaT(tileAt(o.x,o.y)))wet.palms++});
    CRATES.forEach(function(o){if(o.x>-100&&o.x<112&&o.y>=48&&o.y<106&&isSeaT(tileAt(o.x,o.y)))wet.crates++});
    staticInteract.forEach(function(it){
      if(it.map==="world"&&it.x>-100&&/step through/i.test(it.label||"")&&
         (isSeaT(tileAt(Math.floor(it.x),Math.floor(it.y)))||insideDownShore(it.x,it.y)))
        wet.portals++;
    });
    return wet;
  }
};
L.version="wick-night-1-roads";
})();
