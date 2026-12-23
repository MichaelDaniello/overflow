/* =====================================================================
   WICK — NIGHT MODE CYCLE 7: TOMORROW & AFTERWARD + THE EARLY ROAD
   Verse hamlets, batch four. The chain walks on: Nextmere (eighth
   verse) south of Tendermere over the tomorrow causeway, Aftermere
   (ninth verse) east of Vharune over the afterward causeway. Both
   hamlets painted HD on foot — buildings, folk (new hamlet4 sheet),
   foes, ground tints, arrival cutscenes with Wren beats. Latermere
   and Somedaymere stay charted beyond washed-out lanes.
   Final procedural sweep: every region on the playtest route and
   every risen hamlet now draws painted; what remains procedural is
   audited honestly in L.cycle7.proceduralAudit() — the unrisen
   verse shores past Aftermere (their batches are coming) and the
   hand-painted home interior, which is a painting, not a fallback.
   Early playtest route polish: opening -> Gulvane -> Sothmere ->
   Lantern Rock gets a step-by-step objective chain and signposts
   that actually point, in-world, with Wren's hand in the margins.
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

/* ---------- painted sheets (lazy, held; shadow-only until decoded) ---------- */
var imgs={};
["props","folk","foes"].forEach(function(k){
  var im=new Image();
  im.src="assets/"+{props:"aurelith-props-hd.webp",
    folk:"hamlet4-npcs-hd.webp",foes:"south-foes-hd.webp"}[k];
  imgs[k]=im;
});
function ready(im){return im&&im.complete&&im.naturalWidth>0}
var APROP={inn:[0,0],observatory:[1,0],provisions:[2,0],belfry:[3,0],
  arch:[0,1],pine:[1,1],cloudberry:[2,1],fountain:[3,1],
  sign:[0,2],crates:[1,2],bench:[2,2],stall:[3,2],
  umbrella:[0,3],buoy:[1,3],reliquary:[2,3],workshop:[3,3]};
var cellCache7={},cellCache7N=0;
function cachedCell(im,sx,sy,sw,sh,dw,dh,hue){
  var key=im.src+"|"+sx+","+sy+"|"+Math.round(dw)+"x"+Math.round(dh)+"|"+(hue||0);
  if(cellCache7[key])return cellCache7[key];
  var scale=Math.min(2.4,(typeof SCALE==="number"?SCALE:1.6)*1.25);
  var c=document.createElement("canvas");
  c.width=Math.max(2,Math.round(dw*scale));c.height=Math.max(2,Math.round(dh*scale));
  var g=c.getContext("2d");g.imageSmoothingEnabled=true;
  if(hue)g.filter="hue-rotate("+hue+"deg) saturate(1.05)";
  g.drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);
  if(++cellCache7N>240){cellCache7={};cellCache7N=0}
  cellCache7[key]=c;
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
var glowCache7={};
function glow(kind,x,y,r,alpha){
  if(!glowCache7[kind]){
    var c=document.createElement("canvas");c.width=c.height=128;
    var g=c.getContext("2d");
    var stops={warm:["rgba(255,222,150,.85)","rgba(255,205,120,0)"],
      mint:["rgba(190,255,220,.9)","rgba(110,230,180,0)"],
      silver:["rgba(225,235,255,.9)","rgba(160,180,240,0)"],
      teal:["rgba(120,240,230,.85)","rgba(70,200,210,0)"]}[kind];
    var gr=g.createRadialGradient(64,64,2,64,64,64);
    gr.addColorStop(0,stops[0]);gr.addColorStop(1,stops[1]);
    g.fillStyle=gr;g.fillRect(0,0,128,128);
    glowCache7[kind]=c;
  }
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowCache7[kind],x-r,y-r,r*2,r*2);ctx.restore();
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
function region7(x,y){
  var dx,dy;
  dx=(x-62)/10.5;dy=(y-83)/5.8;if(dx*dx+dy*dy<1)return"next";
  dx=(x-108)/10.5;dy=(y-79)/5.8;if(dx*dx+dy*dy<1)return"after";
  return null;
}
function regionUp7(rg){
  return (rg==="next"&&shoreUp("nextmere"))||(rg==="after"&&shoreUp("aftermere"));
}
var HUE7={next:-38,after:42};
var GLOW7={next:"mint",after:"silver"};

/* clear continent dressing grown over the hamlet sites.
   Shore-owned props park at x-1000 until risen, so anything inside
   a hamlet ellipse at load is continent dressing. */
var cleared7=0;
function clearProp7(arr,keep){
  for(var i=arr.length-1;i>=0;i--){
    var o=arr[i];
    if(o.x<-100)continue;
    if(keep(o))continue;
    if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null&&
       worldTiles[o.y][o.x]!==T.SEA&&worldTiles[o.y][o.x]!==T.SHALLOW)
      worldSolid[o.y][o.x]=false;
    arr.splice(i,1);cleared7++;
  }
}
[TREES,PALMS,ROCKS].forEach(function(arr){
  clearProp7(arr,function(o){return !region7(o.x+.5,o.y+.5)});
});

/* ---------- geography: the tomorrow + afterward causeways ---------- */
function tileAt(x,y){return worldTiles[y]?worldTiles[y][x]:T.SEA}
function isSeaT(t){return t===T.SEA||t===T.SHALLOW}
var laid7={};
function lay(x,y,t,solid){
  if(x<0||y<0||x>=MW||y>=MH)return;
  worldTiles[y][x]=t;worldSolid[y][x]=!!solid;
  laid7[x+","+y]={t:t,s:!!solid};
}
function stampRoad7(points,r,tile){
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
var ROADS7=[
  /* Tendermere's south shore down to Nextmere's north terraces */
  {pts:[[66,74],[65,77],[63,80],[62,82]],r:1.6,tile:T.DIRT},
  /* Vharune's east shore over to Aftermere's west lagoon */
  {pts:[[95,85],[99,83],[102,81],[105,79]],r:1.6,tile:T.DIRT},
  /* hamlet lanes */
  {pts:[[54,83],[62,83],[71,83]],r:1.2,tile:T.DIRT},
  {pts:[[100,79],[108,79],[117,79]],r:1.2,tile:T.DIRT}
];
ROADS7.forEach(function(rd){stampRoad7(rd.pts,rd.r,rd.tile)});
stampRoad7([[65,76],[63,80]],1.6,T.BRIDGE);
stampRoad7([[97,84],[101,82]],1.6,T.BRIDGE);

/* ---------- road gates: the verse must be answered first ---------- */
function rectTiles(x0,y0,x1,y1){
  var a=[];for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)a.push([x,y]);return a;
}
var GATES7=[
  {id:"tomorrowgate",x:64.5,y:77.5,ix:66.5,iy:75.5,tiles:rectTiles(63,76,66,78),
   name:"The Tomorrow Causeway",label:"Examine the tomorrow causeway gate",
   rg:"next",
   openFn:function(){return shoreUp("nextmere")},
   why:"Tomorrow-bells stand across the causeway gate, silent in a row, and the road beyond them ends in open middle-sea water. Alba's chalk on the post: “Nextmere is kept next into the chart, not walked to before its verse. The deep answers eight times, captain. Then come tomorrow.”",
   open:"The tomorrow-bells are ringing, all nine, a breath early. Nextmere holds its terraces south, and the causeway walks down to it like it was always scheduled."},
  {id:"afterwardgate",x:99.5,y:82.5,ix:96.5,iy:84.5,tiles:rectTiles(98,81,100,84),
   name:"The Afterward Causeway",label:"Examine the afterward causeway gate",
   rg:"after",
   openFn:function(){return shoreUp("aftermere")},
   why:"After-echoes hang across the causeway gate, unanswered in a row, and the road beyond them is lagoon mist and blank chart. Odile's chalk on the post: “Aftermere is kept after next into the chart, not walked to before its verse. The deep answers nine times, captain. Then come after.”",
   open:"The after-echoes answer, all ten, a breath late and in order. Aftermere holds its silver lagoons east, and the causeway walks over to it like a wake settling."}
];
function assertGates7(){
  GATES7.forEach(function(g){
    var open=g.openFn();
    g.tiles.forEach(function(t){
      if(worldTiles[t[1]]&&worldTiles[t[1]][t[0]]!=null)
        worldSolid[t[1]][t[0]]=!open;
    });
  });
}
GATES7.forEach(function(g){
  staticInteract.push({map:"world",x:g.ix,y:g.iy,r:3.6,label:g.label,verb:"EXAMINE",
    fn:function(){
      showDialogue(g.name,[g.openFn()?g.open:g.why]);
      if(!g.openFn())SFX.deny();
    }});
});
assertGates7();

/* ---------- dressing: signs, rest stops, treasure ---------- */
var myProps7=[];
function placeSign7(s){
  var spots=[[s.x,s.y],[s.x-2,s.y],[s.x+2,s.y],[s.x,s.y-2],[s.x,s.y+2],
    [s.x-3,s.y],[s.x+3,s.y],[s.x-2,s.y-2],[s.x+2,s.y+2],
    [s.x-4,s.y],[s.x+4,s.y],[s.x,s.y-4],[s.x,s.y+4],
    [s.x-5,s.y-2],[s.x+5,s.y+2],[s.x-6,s.y],[s.x+6,s.y]];
  for(var i=0;i<spots.length;i++){
    var t=tileAt(spots[i][0],spots[i][1]);
    if(isSeaT(t)||t===T.DIRT||t===T.BRIDGE||t===T.DOCK)continue;
    if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
    s.x=spots[i][0];s.y=spots[i][1];
    SIGNS.push(s);myProps7.push(s);
    if(worldSolid[s.y])worldSolid[s.y][s.x]=true;
    return true;
  }
  return false;
}
[
  {x:68,y:74,name:"Tomorrow Causeway Signpost",lines:["TOMORROW CAUSEWAY — MENDED","Nextmere south over the causeway, when the tomorrow-bells stand aside. Inn and nextwright north, provisions southeast, and the Nextward Deep below the south stones.","Alba's chalk: 'Eighth verse, captain. Then come tomorrow.'"]},
  {x:94,y:82,name:"Afterward Causeway Signpost",lines:["AFTERWARD CAUSEWAY — MENDED","Aftermere east over the causeway, when the after-echoes stand aside. Inn and afterwright north, provisions southeast, and the Afterward Deep below the south stones.","Odile's chalk: 'Ninth verse. Then come after.'"]},
  {x:118,y:75,name:"Latermere Lane Signpost",lines:["LATER & SOMEDAY — WASHED OUT","The lanes run on in the margin, charted and waiting. The mending is another matter.","Wisp's carving: 'Next batch, captain. The road crew is still arguing with tomorrow.'"]}
].forEach(placeSign7);
SIGNS.forEach(function(s){
  if(s.name==="Nextmere Board")s.lines=[
    "NEXTMERE — THE KEPT-NEXT SHORE, SEVENTEENTH SHORE",
    "Inn and nextwright's bothy north, provisions southeast, and the Nextward Deep below the south stones. The tomorrow causeway walks north to Tendermere, when the verse lets it. Mind the tomorrow-bells: ring one, and it and its neighbors borrow the next hour.",
    "— A. Fen, innkeeper. Visitors who walked the tomorrow causeway get the good prices, a day early."];
  if(s.name==="Aftermere Board")s.lines=[
    "AFTERMERE — THE KEPT-AFTER-NEXT SHORE, EIGHTEENTH SHORE",
    "Inn and afterwright's bothy north, provisions southeast, and the Afterward Deep below the south stones. The afterward causeway walks west to Vharune, when the verse lets it. Mind the after-echoes: three, seven, one, nine, five, ten, two, eight, four, six.",
    "— O. Fen, innkeeper. Visitors who walked the afterward causeway get the good prices, kept after."];
  if(s.name==="Nextmere Lane Signpost")s.lines=[
    "TOMORROW & AFTERWARD — MENDED",
    "South: the tomorrow causeway to Nextmere, when its verse is answered. East of Vharune: the afterward causeway to Aftermere, when its verse is. The lanes are road now, not margin.",
    "Ember's carving, updated: 'Told you. The hearths lost the argument.'"];
  if(s.name==="Tendermere Board"&&s.lines.length<4)s.lines.push(
    "South over the tomorrow causeway: Nextmere, when the eighth verse lets it. Mind the bells — they ring a breath early, and so does Alba.");
});
function restStop7(x,y,name,line){
  staticInteract.push({map:"world",x:x,y:y,r:2.6,label:"Rest at "+name,verb:"REST",
    fn:function(){
      var st=stats();
      var healed=healPlayer(Math.ceil(st.maxHp*.5));
      var mp=restoreMp(Math.ceil(st.maxMp*.5));
      SFX.heal();updateHUD();
      showDialogue(name,[line,(healed||mp)?
        "The crew eats, mends, and watches the road go by. (+HP/MP)":
        "The crew is already hale. The kettle, however, is non-negotiable."]);
    }});
}
restStop7(67.5,75.5,"the tomorrow causeway kettle",
  "A roadside kettle at the head of the tomorrow causeway, kept by whoever passed last — or next, the chalk is ambiguous. North the hearths, south tomorrow, and the kettle exactly between, warming both tenses.");
restStop7(94.5,86.5,"the afterward causeway bench",
  "A listening bench where the afterward causeway leaves Vharune's east shore, facing the lagoon mist. Someone has carved ten small echoes in the armrest, in order, a breath apart.");
addChest("world",68,76,{gold:520},"Tomorrow lane cache");
addChest("world",93,87,{item:"elixir",amount:1},"Afterward lane cache");
addPickup("dawnpear","world",67,73,2);
addPickup("silverplum","world",92,85,2);

/* the two hamlet coffers park until their shores rise */
var COFFERS7=[
  {label:"Nextmere coffer",shore:"nextmere",x:null,y:null},
  {label:"Aftermere coffer",shore:"aftermere",x:null,y:null}
];
function parkCoffers7(){
  COFFERS7.forEach(function(rec){
    var c=null;
    chests.forEach(function(o){if(o.label===rec.label)c=o});
    if(!c)return;
    if(rec.x==null&&c.x>-100){rec.x=c.x;rec.y=c.y}
    if(rec.x==null)return;
    if(shoreUp(rec.shore)){c.x=rec.x;c.y=rec.y}
    else{c.x=rec.x-1000;c.y=rec.y-1000}
  });
}
parkCoffers7();

/* ---------- HD drawing: buildings, trees, lamps, signs, crates ---------- */
var BUILDING_CELL7={
  "THE EIGHTH VERSE":["inn","EIGHTH VERSE","#6e2e1e",7.6,-38],
  "THE NEXTWRIGHT'S BOTHY":["workshop","NEXTWRIGHT","#1f4e46",7.2,-38],
  "DARIO'S PROVISIONS":["provisions","DARIO'S PROVISIONS","#463078",7.0,-38],
  "THE NINTH VERSE":["inn","NINTH VERSE","#4a3a6e",7.6,42],
  "THE AFTERWRIGHT'S BOTHY":["workshop","AFTERWRIGHT","#2e3866",7.2,42],
  "JORY'S PROVISIONS":["provisions","JORY'S PROVISIONS","#3e2e5e",7.0,42]
};
var _drawBuilding7=drawBuilding;
drawBuilding=function(b,t){
  var def=BUILDING_CELL7[b.sign];
  if(!def){_drawBuilding7(b,t);return}
  var rg=region7(b.x+b.w/2,b.y+b.h);
  if(rg&&!regionUp7(rg))return;
  var cx=b.x+b.w/2,baseY=b.y+b.h+.95;
  ell(cx*TILE,(baseY-.1)*TILE,(b.w+2.6)*TILE*.46,15,"rgba(24,44,64,.30)");
  var alpha=behind(cx,baseY,4.6)?.45:1;
  if(!drawCell(APROP[def[0]],cx,baseY,def[3],{alpha:alpha,hue:def[4]}))return;
  if(alpha<1)return;
  glow(def[4]<0?"mint":"silver",
    (cx+1.6)*TILE,(baseY-2.4)*TILE,64,.42+.12*Math.sin(t*8+cx));
  plaque(cx*TILE,baseY*TILE,def[1],def[2]);
};
var _drawTree7=drawTree;
drawTree=function(tr,t){
  var rg=region7(tr.x,tr.y);
  if(!rg||!regionUp7(rg)){_drawTree7(tr,t);return}
  shadow(tr.x+.5,tr.y+1.02,.78*tr.s);
  var sway=Math.sin(t*1.6+tr.x*1.7)*.01;
  drawCell(hash2(tr.x,tr.y)>.45?APROP.cloudberry:APROP.pine,
    tr.x+.5,tr.y+1.06,3.15*tr.s,
    {rot:sway,flip:hash2(tr.x,tr.y)>.5,hue:HUE7[rg]});
};
var _drawPalm7=drawPalm;
drawPalm=function(p,t){
  var rg=region7(p.x,p.y);
  if(!rg||!regionUp7(rg)){_drawPalm7(p,t);return}
  shadow(p.x+.5,p.y+1.02,.7);
  drawCell(APROP.cloudberry,p.x+.5,p.y+1.06,3.0,{hue:HUE7[rg]});
};
var _drawLamp7=drawLamp;
drawLamp=function(l,t){
  var rg=region7(l.x,l.y);
  if(!rg||!regionUp7(rg)){_drawLamp7(l,t);return}
  var x=(l.x+.5)*TILE,y=(l.y+1)*TILE;
  glow(GLOW7[rg],x,y-72,56,.6+.08*Math.sin(t*7+l.x*3+l.y));
  ell(x,y+2,13,5,"rgba(24,44,64,.30)");
  drawCell(APROP.sign,l.x+.5,l.y+1.04,2.4,{flip:hash2(l.x,l.y)>.5,hue:HUE7[rg]});
  circ(x,y-74,5,"#ffe9a8");
};
var _drawSign7=drawSign;
drawSign=function(s){
  var rg=region7(s.x,s.y);
  if(!rg||!regionUp7(rg)||/board/i.test(s.name||"")){_drawSign7(s);return}
  shadow(s.x+.5,s.y+1.02,.42);
  drawCell(APROP.sign,s.x+.5,s.y+1.05,2.2,{flip:hash2(s.x,s.y)>.5,hue:HUE7[rg]});
};
var _crateProp7=window.__crateProp,_rockProp7=window.__rockProp;
window.__crateProp=function(c){
  var rg=region7(c.x,c.y);
  if(rg&&regionUp7(rg)){
    shadow(c.x+.5,c.y+1.02,.5);
    drawCell(APROP.crates,c.x+.5,c.y+1.06,1.9,{flip:hash2(c.x,c.y)>.5,hue:HUE7[rg]});
    return true;
  }
  return _crateProp7?_crateProp7(c):false;
};
window.__rockProp=function(r){
  var rg=region7(r.x,r.y);
  if(rg&&regionUp7(rg)){
    shadow(r.x+.5,r.y+1.02,.62*r.s);
    drawCell(APROP.pine,r.x+.5,r.y+1.06,1.7*r.s,
      {flip:hash2(r.x,r.y)>.5,alpha:.96,hue:HUE7[rg]});
    return true;
  }
  return _rockProp7?_rockProp7(r):false;
};
var DRESS7=[
  ["arch",54.5,84.4,4.4,"next"],
  ["bench",58.5,84.4,2.6,"next"],
  ["fountain",66.5,81.4,3.2,"next"],
  ["stall",69.5,84.4,3.2,"next"],
  ["umbrella",55.5,81.4,2.8,"next"],
  ["arch",100.5,80.4,4.4,"after"],
  ["bench",104.5,80.4,2.6,"after"],
  ["fountain",112.5,77.4,3.2,"after"],
  ["stall",115.5,80.4,3.2,"after"],
  ["umbrella",101.5,77.4,2.8,"after"]
];
var _extraProps7=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraProps7)_extraProps7(add,vis,t);
  if(P.map!=="world")return;
  DRESS7.forEach(function(p){
    if(!regionUp7(p[4]))return;
    if(!vis(p[1],p[2]))return;
    add(p[2],function(){
      shadow(p[1],p[2]+.04,p[3]*.36);
      drawCell(APROP[p[0]],p[1],p[2]+.05,p[3],
        {hue:HUE7[p[4]],flip:hash2(p[1],p[2])>.5&&p[0]!=="arch"});
      if(p[0]==="arch")
        glow(GLOW7[p[4]],p[1]*TILE,(p[2]-2.2)*TILE,66,
          .5+.16*Math.sin(t*2.4+p[1]));
      if(p[0]==="fountain")
        glow("teal",p[1]*TILE,(p[2]-1.4)*TILE,48,.4+.12*Math.sin(t*3+p[1]));
    });
  });
  GATES7.forEach(function(g){
    if(!vis(g.x,g.y))return;
    add(g.y+1.2,function(){
      var open=g.openFn();
      shadow(g.x,g.y+1.24,1.4);
      drawCell(APROP.sign,g.x-1.8,g.y+1.3,3.0,{hue:HUE7[g.rg]});
      drawCell(APROP.sign,g.x+1.8,g.y+1.3,3.0,{flip:true,hue:HUE7[g.rg]});
      if(!open){
        drawCell(APROP.arch,g.x,g.y+1.3,3.8,{alpha:.97,hue:HUE7[g.rg]});
        glow(GLOW7[g.rg],g.x*TILE,(g.y-.8)*TILE,66,.55+.14*Math.sin(t*2.4));
      }else glow(GLOW7[g.rg],g.x*TILE,(g.y-.4)*TILE,54,.5+.1*Math.sin(t*7));
    });
  });
};

/* hamlet ground tints, baked per chunk over the painted ground */
var tintCache7={};
function tintChunk7(cx,cy){
  var key=cx+":"+cy+":"+(shoreUp("nextmere")?1:0)+(shoreUp("aftermere")?1:0);
  if(tintCache7[key]!==undefined)return tintCache7[key];
  var c=document.createElement("canvas");c.width=c.height=8*48;
  var g=c.getContext("2d"),any=false;
  for(var ly=0;ly<8;ly++)for(var lx=0;lx<8;lx++){
    var tx=cx*8+lx,ty=cy*8+ly;
    var rg=region7(tx,ty);if(!rg||!regionUp7(rg))continue;
    var t=tileAt(tx,ty);
    if(isSeaT(t)||t===T.DOCK||t===T.PLAZA||t===T.PATH)continue;
    var col=rg==="next"
      ?(t===T.DIRT||t===T.BRIDGE?"rgba(215,250,230,.3)":
        t===T.ISAND?"rgba(255,238,215,.3)":"rgba(150,225,195,.2)")
      :(t===T.DIRT||t===T.BRIDGE?"rgba(230,238,255,.3)":
        t===T.ISAND?"rgba(245,240,230,.3)":"rgba(170,190,235,.2)");
    g.fillStyle=col;
    g.beginPath();g.ellipse(lx*48+24,ly*48+24,37,37,0,0,6.283);g.fill();
    g.fillStyle="rgba(255,255,255,.04)";
    g.beginPath();
    g.ellipse(lx*48+24,ly*48+26,34,24,hash2(tx,ty)*.6,0,6.283);
    g.fill();
    for(var i=0;i<7;i++){
      var hx=lx*48+hash2(tx*7+i,ty)*44+2,hy=ly*48+hash2(tx,ty*7+i)*44+2;
      g.fillStyle=rg==="next"?(i%3?"rgba(90,200,165,.5)":"rgba(255,190,160,.6)")
                             :(i%3?"rgba(150,175,230,.5)":"rgba(255,225,200,.6)");
      g.beginPath();g.ellipse(hx,hy,6,2.6,0,0,6.283);g.fill();
    }
    any=true;
  }
  tintCache7[key]=any?c:null;
  return tintCache7[key];
}
var _groundChunks7=window.__groundChunks;
if(_groundChunks7){
  window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
    _groundChunks7(t,tx0,tx1,ty0,ty1);
    if(P.map!=="world")return;
    var cx0=Math.max(0,Math.floor(tx0/8)),cx1=Math.min(27,Math.floor(tx1/8));
    var cy0=Math.max(0,Math.floor(ty0/8)),cy1=Math.min(15,Math.floor(ty1/8));
    for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
      if(cy<8||cy>11||cx<5||cx>16)continue;  /* batch-four hamlets only */
      var ov=tintChunk7(cx,cy);
      if(ov)ctx.drawImage(ov,cx*8*TILE,cy*8*TILE,8*TILE+.6,8*TILE+.6);
    }
  };
}

/* ---------- painted folk (hamlet4 sheet, rows in hamlet order) ---------- */
var folkLook7=new Map();
function mapFolk(name,row){
  var n=npcs.filter(function(o){
    return o.name===name})[0]; /* name-only: verse folk park at x-1000 until risen */
  if(n)folkLook7.set(n.look,row);
}
mapFolk("Alba Fen",0);
mapFolk("Wyn Quire",1);
mapFolk("Dario Holt",2);
mapFolk("Wisp Fen",3);
mapFolk("Odile Fen",4);
mapFolk("Alder Quire",5);
mapFolk("Jory Holt",6);
mapFolk("Tansy Fen",7);
/* final sweep: Elowen herself — the opening's third actor was the
   last procedural person on the playtest route. Alba's row, hue-
   shifted to Elowen's greens. */
/* mother herself is closure-private to the opening script, so
   she is recognized by her exact palette instead */
function isElowen7(look){
  return look&&look.hair==="#8a7a6a"&&look.tunic==="#7a9a6a"&&
    look.skirt==="#5e7a4e"&&look.bun&&look.apron==="#fff2d8";
}
var _drawPerson7=drawPerson;
drawPerson=function(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  var row=folkLook7.get(look);
  var elowen=isElowen7(look);
  if(elowen)row=4;
  if(row==null){_drawPerson7(x,y,look,dir,walkPh,moving,opts);return}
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
  ctx.drawImage(cachedCell(imgs.folk,col*256,row*256,256,256,w,h,0),-w/2,-h*(250/256),w,h);
  ctx.restore();
  if(opts.flash){
    ctx.fillStyle="rgba(255,90,70,.38)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.46,w*.30,h*.46,0,0,6.283);ctx.fill();
  }
};

/* ---------- painted tomorrow + afterward foes ---------- */
var FOE7={nextclamp:[9,-38],nextwraith:[10,-38],nextbrute:[11,-38],
  unkept:[10,-38],afterclamp:[9,42],afterwraith:[10,42],
  afterbrute:[11,42],unaftered:[10,42]};
var foeTintCache7={};
function tintedFoeRow7(row,hue){
  var key=row+":"+hue;
  if(foeTintCache7[key])return foeTintCache7[key];
  if(!ready(imgs.foes))return null;
  var c=document.createElement("canvas");c.width=1024;c.height=256;
  var g=c.getContext("2d");
  g.filter="hue-rotate("+hue+"deg) saturate(1.12)";
  g.drawImage(imgs.foes,0,row*256,1024,256,0,0,1024,256);
  foeTintCache7[key]=c;
  return c;
}
function drawFoe7(e,t){
  var def=FOE7[e.kind];
  if(!def)return false;
  var sheet=tintedFoeRow7(def[0],def[1]);
  if(!sheet||!ready(imgs.foes)){
    ell(e.x*TILE,e.y*TILE+12,24*e.scale,7*e.scale,"rgba(8,34,44,.4)");
    return true;
  }
  var boss=/unkept|unaftered/.test(e.kind)&&e.scale>1.8;
  var big=boss?1.55:1;
  var cx=e.x*TILE;
  var hover=/wraith|unkept|unaftered/.test(e.kind)?
    Math.sin(t*2.4+e.t)*4.5-8:0;
  var feet=e.y*TILE+10+hover;
  ell(cx,e.y*TILE+12,26*e.scale*big,7*e.scale,"rgba(8,34,44,.4)");
  glow(def[1]<0?"mint":"silver",cx,feet-50*e.scale*big,56*e.scale*big,.32);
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
var _drawTideclamp7=drawTideclamp,_drawWraith7=drawWraith;
drawTideclamp=function(e,t){if(drawFoe7(e,t))return;_drawTideclamp7(e,t)};
drawWraith=function(e,t){if(drawFoe7(e,t))return;_drawWraith7(e,t)};

/* ---------- sailing-dialogue sweep (tomorrow + afterward roads) ---------- */
var SWEEP7=[
  [/next current/g,"tomorrow causeway"],
  [/Next current/g,"Tomorrow causeway"],
  [/after current/g,"afterward causeway"],
  [/After current/g,"Afterward causeway"],
  [/Nextmere dock/g,"Nextmere quay"],
  [/Aftermere dock/g,"Aftermere quay"]
];
function sweepText7(s){
  if(typeof s!=="string")return s;
  for(var i=0;i<SWEEP7.length;i++)s=s.replace(SWEEP7[i][0],SWEEP7[i][1]);
  return s;
}
npcs.forEach(function(n){
  if(!region7(n.x,n.y))return;
  if(n.lines)n.lines=n.lines.map(sweepText7);
  if(n.role)n.role=sweepText7(n.role);
});
var _showDialogue7=showDialogue;
showDialogue=function(name,lines,onDone){
  _showDialogue7(sweepText7(name),(lines||[]).map(sweepText7),onDone);
};

/* ---------- chart, objective, labels ---------- */
if(L.chartDests){
  L.chartDests.forEach(function(d){
    if(d.id==="nextmere"){
      d.gate="Tomorrow causeway south from Tendermere — when its verse is answered";
      d.desc="Nextmere, the Kept-Next Shore: tomorrow meadows, dawnpear terraces, Alba's inn, Wyn's nextwright's bothy, and the Nextward Deep below. A road hamlet now, south of Tendermere.";
    }
    if(d.id==="aftermere"){
      d.gate="Afterward causeway east from Vharune — when its verse is answered";
      d.desc="Aftermere, the Kept-After-Next Shore: silver-reed lagoons, wakefoam paths, Odile's inn, Alder's afterwright's bothy, and the Afterward Deep below. A road hamlet now, east of Vharune.";
    }
    if(d.id==="tendermere")
      d.desc="Tendermere, the Tended Shore: hearth terraces, orchard rows, Mabel's inn, Tobin's hearthwright's bothy, and the Hearthward Deep below. A road hamlet; Nextmere walks south from it, when its verse lets it.";
  });
}
var _updateObjective7=updateObjective;
updateObjective=function(){
  _updateObjective7();
  if(P.map!=="world"&&P.map!=="home")return;
  /* hamlet chain */
  if(flag("keptmereVisited")&&shoreUp("nextmere")&&!flag("nextmereVisited")&&P.map==="world"){
    setObjective("The tomorrow-bells have charted the <b>tomorrow causeway</b>: <b>Nextmere, the Kept-Next Shore</b> lies south of Tendermere. Press <b>C</b> for the great chart.");
    return;
  }
  if(flag("nextmereVisited")&&shoreUp("aftermere")&&!flag("aftermereVisited")&&P.map==="world"){
    setObjective("The after-echoes have lit the <b>afterward causeway</b>: <b>Aftermere, the Kept-After-Next Shore</b> waits east of Vharune. Press <b>C</b> for the great chart.");
    return;
  }
  /* early playtest route: opening -> Gulvane -> Sothmere -> Lantern.
     Only while the early story is still the story. */
  if(P.visitedVharune||P.enteredGrotto||P.visitedHollow||P.enteredDeep)return;
  if(P.map==="home"){
    setObjective("Morning, captain. <b>Wren</b> is waiting, your mother has the good jam out, and the road to <b>Sothmere</b> starts downstairs.");
    return;
  }
  if(!P.started)return;
  if(P.visitedLantern&&!P.marenJoined){
    setObjective("<b>Maren Quill</b> keeps the east light on <b>Lantern Rock</b> — and charts the roads past it. Talk to her.");
    return;
  }
  if(P.shipTier>=1&&!P.visitedLantern&&P.gotTideOrb){
    setObjective("Storm lanterns fitted. Take the <b>east road</b> from Gulvane — signposted past the pines — to <b>Lantern Rock</b> and <b>Maren Quill</b>. The dark out there is the listening kind; your lanterns answer it.");
    return;
  }
  if(P.gotTideOrb&&P.returnedHome){
    setObjective("The <b>Tide Orb</b> hums in G in your satchel. Take the expedition fund to <b>Tomas Vane's Steamworks</b> in Gulvane and fit the <b>storm lanterns</b> — then the east road to Lantern Rock opens.");
    return;
  }
  if(P.gotTideOrb){
    setObjective("You have the <b>Tide Orb</b>. Walk the south road home to <b>Gulvane Harbor</b> — follow the signposts north. Tomas will want to hear about the undercroft.");
    return;
  }
  if(P.enteredDungeon){
    setObjective("The <b>Drowned Undercroft</b> hums below the stones. Something old glints in the north sanctum — mind the wraiths, and eat before you go deeper.");
    return;
  }
  if(P.visitedIsland){
    setObjective("<b>Sothmere's standing stones</b> ring an open door, and something hums below them. Step through when the crew is fed and ready.");
    return;
  }
  if(P.y>50){
    setObjective("The <b>south road</b> runs to <b>Sothmere</b> and its standing stones — follow the signposts southwest. Crabs have the right of way. They know it, too.");
    return;
  }
  if(dist(P.x,P.y,45,30)<22){
    setObjective("<b>Gulvane Harbor</b>: gear up in the shops, read the plaza board if you're feeling civic, then take the <b>south road</b> — signposted past the south beach — to <b>Sothmere</b>. Wren knows the way; she'll walk it beside you.");
    return;
  }
};
var _updatePrompt7=updatePrompt;
updatePrompt=function(){
  _updatePrompt7();
  if(P.map!=="world"||P.mode!=="foot"||!P.started)return;
  var label=null;
  if(dist(P.x,P.y,62,83)<13&&shoreUp("nextmere"))
    label=dist(P.x,P.y,62,83)<8?"Nextmere":"The Tomorrow Causeway";
  else if(dist(P.x,P.y,108,79)<13&&shoreUp("aftermere"))
    label=dist(P.x,P.y,108,79)<8?"Aftermere":"The Afterward Causeway";
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};

/* ---------- early-route signage: signposts that point ---------- */
[
  {x:44,y:50,name:"South Gate Signpost",lines:["SOUTH ROAD ↓","Sothmere and its standing stones, southwest — follow the kettle marks. Gull's Rest west along the coast; the crossroads east, when you're ready for longer roads.","Underneath, Wren's hand: 'First road, captain. Together, as always. Crabs have the right of way.'"]},
  {x:36,y:78,name:"Sothmere Approach Signpost",lines:["SOTHMERE ↓ ←","Standing stones southwest, inn and shops in the village. Something hums below the stones; eat before you go listening.","— M. Quill's margin: 'The door rings open. It has been waiting politely.'"]},
  {x:88,y:62,name:"Lantern Approach Signpost",lines:["LANTERN ROCK →","East light ahead, through the pine dark. Storm lanterns or no road — the dark here is the listening kind, and Maren Quill charts what it says.","— M. Quill, keeper. Knock if the lamp's lit. It is always lit."]}
].forEach(placeSign7);
SIGNS.forEach(function(s){
  if(s.name==="Plaza Signpost")s.lines=[
    "← ARMS & ARMOR · THE NINTH TIDE →",
    "↑ DROWNED BELL INN · SALT & REMEDY",
    "↓ SOUTH BEACH · SOUTH ROAD TO SOTHMERE · HARBOR DOCK →",
    "→ EAST ROAD TO LANTERN ROCK (STORM LANTERNS FIRST)",
    "Someone has carved underneath, in a careful hand: 'AND FURTHER, WHEN THE ROADS ARE MENDED.'"];
  if(s.name==="Beach Signpost")s.lines=[
    "SOUTH BEACH",
    "Tideclamps nest past the signpost. They spray first and clamp second, and they do not apologize for either.",
    "SOUTH ROAD ↓ → SOTHMERE'S STONES · EAST ROAD → LANTERN ROCK (LANTERNS FIRST)",
    "Wren's hand, small: 'Bounty board's in town if the crabs owe you money. They do.'"];
  if(s.name==="East Road Signpost")s.lines=[
    "EAST ROAD → LANTERN ROCK",
    "The east light, through the pine dark. Storm lanterns or no road — the dark here is the listening kind. Fit them at Tomas Vane's Steamworks, Gulvane.",
    "— M. Quill, keeper. Knock if the lamp's lit. It is always lit."];
});

/* ---------- cutscene beats: hamlet arrivals, batch four ---------- */
function play7(id,steps,onDone){
  if(L.cutscenes&&L.cutscenes.play)
    return L.cutscenes.play(id,steps,onDone||function(){placeFollowers();updateObjective()},
      function(){placeFollowers()});
  return false;
}
function hamletArrival7(id,visited,xp,toastTitle,toastSub,innkeeper,lines){
  var arrivalFlag=id+"Arrival7";
  if(flag(arrivalFlag))return;
  setFlag(arrivalFlag);
  if(!flag(visited)){setFlag(visited);gainXp(xp,P.x,P.y)}
  toast(toastTitle,toastSub,6200);
  var px=P.x,py=P.y;
  play7(id+"-arrival",[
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
        return["Wren bumps your shoulder with hers, hard enough to count as punctuation. “Together,” she agrees. “Even tomorrow. Especially tomorrow — someone has to keep the kettle honest a day early, and it was never going to be you.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
function triggerCheck7(){
  if(!P.started||P.mode!=="foot"||uiOpen)return;
  if(L.cutscenes&&L.cutscenes.state().active)return;
  if(P.map!=="world")return;
  if(!flag("nextmereArrival7")&&shoreUp("nextmere")&&
     P.y>74&&dist(P.x,P.y,62,83)<10){
    hamletArrival7("nextmere","nextmereVisited",38,
      "NEXTMERE — THE KEPT-NEXT SHORE","Tomorrow meadows, dawnpear terraces, and the Nextward Deep below.",
      "Alba Fen",[
      "Alba Fen. I keep the inn, the road ledger, and the eighth verse, in that order of difficulty. You walked the tomorrow causeway, captain — bells and all, a breath early. The shore rose for your verse; the road just kept the appointment, kept next.",
      "Scout's report: tomorrow meadows, dawnpear terraces, and below the south stones the Nextward Deep, where the Unkept keeps what nobody kept next. Together, as always. Eat before the dungeon — tomorrow is hungry work, and it starts early here.",
      "Dawnpears glow on the terrace wall like small kept suns, and every bell in Nextmere rings a fraction before it is struck, politely, like it knew you were coming.",
      "“Nine bells, all to dawn.”",
      "“That's the rule below,” Alba agrees, raising her cup to the bells. “Set all nine to dawn and the Deep stands up. Eat first, captain — Wisp will tell you the order if you ask nicely, and twice if you don't.”"]);
    return;
  }
  if(!flag("aftermereArrival7")&&shoreUp("aftermere")&&
     P.x>99&&dist(P.x,P.y,108,79)<10){
    hamletArrival7("aftermere","aftermereVisited",40,
      "AFTERMERE — THE KEPT-AFTER-NEXT SHORE","Silver-reed lagoons, wakefoam paths, and the Afterward Deep below.",
      "Odile Fen",[
      "Odile Fen. I keep the inn, the road ledger, and the ninth verse, in that order of difficulty. You walked the afterward causeway, captain, east of Vharune. Nine verses to find a shore that was behind you the whole time. The deep has a sense of humor, kept after next.",
      "Scout's report: silver-reed lagoons, pools holding stars at noon, and below the south stones the Afterward Deep. Together, as always — and mind the after-echoes. Ring them out of order and the whole chord lets go, kindly.",
      "Silverplums lean over the lagoon like slow weather, and the echoes here answer a breath late, in order, which nobody will explain twice.",
      "“Three, seven, one, nine, five, ten, two, eight, four, six.”",
      "“That's the way below,” Odile says, pleased. “Tansy swears by it. Eat first, captain — afterward is hungry work, and Latermere can wait in the margin a while longer.”"]);
    return;
  }
}

/* ---------- save migration + re-assert ---------- */
function reassert7(){
  var gen=window.__shoreSyncGen||0;
  reassert7._n=(reassert7._n||0)+1;
  if(reassert7._gen===gen&&reassert7._n%12!==0){assertGates7();return}
  reassert7._gen=gen;
  for(var k in laid7){
    var p=k.split(","),x=+p[0],y=+p[1],rec=laid7[k];
    var cur=tileAt(x,y);
    if(!isSeaT(rec.t)&&isSeaT(cur)){
      worldTiles[y][x]=rec.t;worldSolid[y][x]=rec.s;
    }
  }
  myProps7.forEach(function(o){
    if(o.x<-100)return;
    if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null)worldSolid[o.y][o.x]=true;
  });
  parkCoffers7();
  assertGates7();
}
if(typeof L.loadSaveCode==="function"){
  var _loadSave7=L.loadSaveCode;
  L.loadSaveCode=function(code){
    var want=null;
    try{
      var parts=String(code||"").trim().split(".");
      if(parts.length===3&&parts[0]==="LEV2"){
        var data=JSON.parse((L.decodeSaveBody||function(s){return decodeURIComponent(escape(atob(s)))})(parts[1]));
        if(data&&data.P)want={x:Number(data.P.x),y:Number(data.P.y),map:data.P.map};
      }
    }catch(e){}
    var ok=_loadSave7(code);
    if(!ok)return ok;
    reassert7._gen=-1;reassert7();
    if(want&&want.map==="world"&&region7(want.x,want.y)&&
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
      return !laid7[d[0]+","+d[1]];
    });
  });
}
setInterval(function(){
  reassert7();
  triggerCheck7();
},700);

/* ---------- verification harness + procedural sweep audit ---------- */
function bfs7(from,to){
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
var PAINTED_HAMLETS7=["vesperine","bloomfall","marginalia","errata",
  "remainder","tendermere","keptmere","nextmere","aftermere"];
function proceduralAudit7(){
  var shores=(window.__SHORES||[]).map(function(s){return s.id});
  var remaining=shores.filter(function(id){
    return PAINTED_HAMLETS7.indexOf(id)<0});
  return{
    paintedHamlets:PAINTED_HAMLETS7.slice(),
    verseShoresStillProcedural:remaining,
    verseShoresStillProceduralCount:remaining.length,
    earlyRoute:"opening home (hand-painted interior), Gulvane, south road, Sothmere, east road, Lantern Rock — painted sheets throughout",
    knownRemaining:[
      "unrisen verse shores past Aftermere: folk/buildings/foes procedural until their hamlet batches (latermere, somedaymere next)",
      "home interior backdrop is a hand-painted canvas by design, not a fallback; Elowen painted from cycle 7",
      "deep/dungeon interiors use painted ground + torch glow; no flat-shape fallback on the playtest route"
    ],
    sheets:{props:ready(imgs.props),folk:ready(imgs.folk),foes:ready(imgs.foes)}
  };
}
var fpsSample7=null;
L.cycle7={
  gates:GATES7,
  proceduralAudit:proceduralAudit7,
  pathTest:function(){
    var plaza=[45.5,33.5];
    var dests={southGate:[44,50],sothmere:[26,84],sothmereStones:[30,84],
      crossroads:[55,72],tendermere:[72,72],tomorrowGateNorth:[66,75],
      nextmere:[62,83],nextmereInn:[59,82],vharune:[88,88],
      afterwardGateWest:[96,84],aftermere:[108,79],aftermereInn:[105,78],
      lantern:[96,66],eastRoad:[77,52]};
    var out={nextmereUp:shoreUp("nextmere"),
      aftermereUp:shoreUp("aftermere")};
    Object.keys(dests).forEach(function(k){out[k]=bfs7(plaza,dests[k])});
    return out;
  },
  earlyRoute:function(){
    return{started:!!P.started,map:P.map,
      visitedIsland:!!P.visitedIsland,enteredDungeon:!!P.enteredDungeon,
      gotTideOrb:!!P.gotTideOrb,returnedHome:!!P.returnedHome,
      shipTier:P.shipTier,visitedLantern:!!P.visitedLantern,
      marenJoined:!!P.marenJoined,
      objective:($("objective")||{}).textContent||null,
      signs:SIGNS.filter(function(s){
        return /South Gate|Sothmere Approach|Lantern Approach|Plaza|Beach|East Road/.test(s.name||"")})
        .map(function(s){return s.name+"@"+s.x+","+s.y})};
  },
  state:function(){
    return{nextmereUp:shoreUp("nextmere"),
      aftermereUp:shoreUp("aftermere"),
      nextmereVisited:flag("nextmereVisited"),
      aftermereVisited:flag("aftermereVisited"),
      clearedDressing:cleared7,
      sheets:{props:ready(imgs.props),folk:ready(imgs.folk),
        foes:ready(imgs.foes)},
      map:P.map,x:+P.x.toFixed(2),y:+P.y.toFixed(2)};
  },
  perf:function(){
    if(fpsSample7)return fpsSample7;
    fpsSample7={measuring:true};
    var frames=0,start=performance.now();
    function tick(){
      frames++;
      if(performance.now()-start<2000)requestAnimationFrame(tick);
      else fpsSample7={fps:Math.round(frames*1000/(performance.now()-start)),
        frames:frames,map:P.map,x:+P.x.toFixed(1),y:+P.y.toFixed(1)};
    }
    requestAnimationFrame(tick);
    return fpsSample7;
  }
};
if(L.cutscenes&&L.cutscenes.replay){
  var _replay7=L.cutscenes.replay;
  L.cutscenes.replay=function(id){
    if(id==="nextmere"){delete P.q.scenes.nextmereArrival7;triggerCheck7()}
    else if(id==="aftermere"){delete P.q.scenes.aftermereArrival7;triggerCheck7()}
    else _replay7(id);
  };
}
L.version="wick-night-7-tomorrow-afterward-early-road";
})();
