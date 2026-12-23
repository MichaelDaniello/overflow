/* =====================================================================
   WICK — NIGHT MODE CYCLE 5: THE LISTENING ROAD, BATCH TWO
   The chain Bloomfall began walks on: Marginalia north to Errata
   (correction causeway, gated by the third verse), Errata east to
   Remainder (wild causeway, gated by the fourth). Both hamlets
   painted HD on foot — buildings, folk (new sheet), foes, ground
   tints, arrival cutscenes with Wren beats. Somedaymere and
   Welcomemere stay charted beyond a washed-out causeway north.
   Also: the Squall Caves coffer no longer duplicates Sanna's
   Tempest Charm (it holds the Squall Charm now), and a painted-
   biome performance pass (spatial prop buckets in render, shore-
   flip-gated re-asserts, cached plaques — see edits in place).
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
    folk:"hamlet2-npcs-hd.webp",foes:"south-foes-hd.webp"}[k];
  imgs[k]=im;
});
function ready(im){return im&&im.complete&&im.naturalWidth>0}
var APROP={inn:[0,0],observatory:[1,0],provisions:[2,0],belfry:[3,0],
  arch:[0,1],pine:[1,1],cloudberry:[2,1],fountain:[3,1],
  sign:[0,2],crates:[1,2],bench:[2,2],stall:[3,2],
  umbrella:[0,3],buoy:[1,3],reliquary:[2,3],workshop:[3,3]};
var cellCache5={},cellCache5N=0;
function cachedCell(im,sx,sy,sw,sh,dw,dh,hue){
  var key=im.src+"|"+sx+","+sy+"|"+Math.round(dw)+"x"+Math.round(dh)+"|"+(hue||0);
  if(cellCache5[key])return cellCache5[key];
  var scale=Math.min(2.4,(typeof SCALE==="number"?SCALE:1.6)*1.25);
  var c=document.createElement("canvas");
  c.width=Math.max(2,Math.round(dw*scale));c.height=Math.max(2,Math.round(dh*scale));
  var g=c.getContext("2d");g.imageSmoothingEnabled=true;
  if(hue)g.filter="hue-rotate("+hue+"deg) saturate(1.05)";
  g.drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);
  if(++cellCache5N>240){cellCache5={};cellCache5N=0}
  cellCache5[key]=c;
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
var glowCache5={};
function glow(kind,x,y,r,alpha){
  if(!glowCache5[kind]){
    var c=document.createElement("canvas");c.width=c.height=128;
    var g=c.getContext("2d");
    var stops={warm:["rgba(255,222,150,.85)","rgba(255,205,120,0)"],
      coral:["rgba(255,190,200,.85)","rgba(240,140,170,0)"],
      leaf:["rgba(190,255,190,.85)","rgba(120,220,150,0)"],
      teal:["rgba(120,240,230,.85)","rgba(70,200,210,0)"]}[kind];
    var gr=g.createRadialGradient(64,64,2,64,64,64);
    gr.addColorStop(0,stops[0]);gr.addColorStop(1,stops[1]);
    g.fillStyle=gr;g.fillRect(0,0,128,128);
    glowCache5[kind]=c;
  }
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowCache5[kind],x-r,y-r,r*2,r*2);ctx.restore();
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
function region5(x,y){
  var dx,dy;
  dx=(x-116)/10.5;dy=(y-16)/5.6;if(dx*dx+dy*dy<1)return"err";
  dx=(x-138)/9.5;dy=(y-15.5)/5.4;if(dx*dx+dy*dy<1)return"rem";
  return null;
}
function regionUp5(rg){
  return (rg==="err"&&shoreUp("errata"))||(rg==="rem"&&shoreUp("remainder"));
}
var HUE5={err:-38,rem:52};
var GLOW5={err:"coral",rem:"leaf"};

/* ---------- geography: the correction + wild causeways ---------- */
function tileAt(x,y){return worldTiles[y]?worldTiles[y][x]:T.SEA}
function isSeaT(t){return t===T.SEA||t===T.SHALLOW}
var laid5={};
function lay(x,y,t,solid){
  if(x<0||y<0||x>=MW||y>=MH)return;
  worldTiles[y][x]=t;worldSolid[y][x]=!!solid;
  laid5[x+","+y]={t:t,s:!!solid};
}
function stampRoad5(points,r,tile){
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
var ROADS5=[
  /* Marginalia north to Errata, over the correction channel */
  {pts:[[127,24],[125,22],[123,20],[121,19]],r:1.7,tile:T.DIRT},
  /* Errata east to Remainder, over the wild channel */
  {pts:[[124,16],[127,16],[130,16],[132,16]],r:1.7,tile:T.DIRT},
  /* hamlet lanes: Errata terrace loop + Remainder hedge loop */
  {pts:[[113,17],[116,17],[119,18]],r:1.2,tile:T.DIRT},
  {pts:[[135,16],[138,16],[141,18]],r:1.2,tile:T.DIRT}
];
ROADS5.forEach(function(rd){stampRoad5(rd.pts,rd.r,rd.tile)});
stampRoad5([[126,23],[122.5,19.8]],1.7,T.BRIDGE);
stampRoad5([[125,16],[131,16]],1.7,T.BRIDGE);

/* ---------- road gates: the verse must be answered first ---------- */
function rectTiles(x0,y0,x1,y1){
  var a=[];for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)a.push([x,y]);return a;
}
var GATES5=[
  {id:"correctiongate",x:124.5,y:21.5,ix:126.5,iy:23.5,tiles:rectTiles(122,20,126,22),
   name:"The Correction Causeway",label:"Examine the correction causeway gate",
   rg:"err",
   openFn:function(){return shoreUp("errata")},
   why:"Coral ribbons hang across the causeway gate, four of them, at four careful heights, and the road beyond is open water. Willa's hand, chalked on the post: “Errata is corrected into the chart, not walked to before its verse. The deep answers three times, captain. Then read the road.”",
   open:"The ribbons hang true — gold lowest, teal highest — and stand aside. Errata holds its terraces northwest, corrected and inhabited, and the Listening Road walks to it."},
  {id:"wildgate",x:128,y:16,ix:125.5,iy:16,tiles:rectTiles(126,14,130,18),
   name:"The Wild Causeway",label:"Examine the wild causeway gate",
   rg:"rem",
   openFn:function(){return shoreUp("remainder")},
   why:"Wild hedges bank the causeway gate, unpruned and patient, and the road beyond them is water. Prudence's chalk, already half grown over: “Remainder is what the correction left. It grows when the fourth verse is answered. Until then, captain, the hedges keep it.”",
   open:"The hedges have parted like a held breath let go — blooming, all five, in no order anyone corrected. Remainder grows east, and the Listening Road walks through the green."}
];
function assertGates5(){
  GATES5.forEach(function(g){
    var open=g.openFn();
    g.tiles.forEach(function(t){
      if(worldTiles[t[1]]&&worldTiles[t[1]][t[0]]!=null)
        worldSolid[t[1]][t[0]]=!open;
    });
  });
}
GATES5.forEach(function(g){
  staticInteract.push({map:"world",x:g.ix,y:g.iy,r:3.6,label:g.label,verb:"EXAMINE",
    fn:function(){
      showDialogue(g.name,[g.openFn()?g.open:g.why]);
      if(!g.openFn())SFX.deny();
    }});
});
assertGates5();

/* ---------- dressing: signs, rest stops, treasure ---------- */
var myProps5=[];
var SIGNS5=[
  {x:127,y:25,name:"Correction Causeway Signpost",lines:["CORRECTION CAUSEWAY — MENDED","Errata northwest over the causeway, when the ribbons stand aside. Beyond it, Remainder east over the wild causeway, when the hedges do.","Willa's hand: 'Third verse, then fourth. In that order, captain. Errata insists.'"]},
  {x:138,y:11,name:"Someday Causeway Signpost",lines:["SOMEDAY & WELCOME — WASHED OUT","The Listening Road runs north past Remainder in the margin, charted and waiting. The causeway is another matter.","Bramble's carving: 'Next batch, captain. The road crew is still arguing with the hedges.'"]}
];
SIGNS5.forEach(function(s){
  var spots=[[s.x,s.y],[s.x-2,s.y],[s.x+2,s.y],[s.x,s.y-2],[s.x,s.y+2],[s.x-3,s.y],[s.x+3,s.y]];
  for(var i=0;i<spots.length;i++){
    var t=tileAt(spots[i][0],spots[i][1]);
    if(isSeaT(t)||t===T.DIRT||t===T.BRIDGE||t===T.DOCK)continue;
    if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
    s.x=spots[i][0];s.y=spots[i][1];
    SIGNS.push(s);myProps5.push(s);
    if(worldSolid[s.y])worldSolid[s.y][s.x]=true;
    return;
  }
});
SIGNS.forEach(function(s){
  if(s.name==="Errata Board")s.lines=[
    "ERRATA — THE SHORE OF CORRECTIONS, TWELFTH SHORE",
    "Inn and proofworks north, provisions southeast, and the Corrected Deep below the south stones. The Listening Road walks southeast to Marginalia and east to Remainder, when the verses let it. Mind the ribbons: gold lowest, teal highest.",
    "— I. Marr, innkeeper. Visitors who walked the correction causeway get the good prices."];
  if(s.name==="Remainder Board")s.lines=[
    "REMAINDER — THE UNCORRECTED SHORE, THIRTEENTH SHORE",
    "Inn and unpruned north, provisions southeast, and the Unrevised Deep below the south stones. The Listening Road walks west to Errata; Someday and Welcome wait north, washed out for now. Mind the hedges.",
    "— B. Quinn, innkeeper. Visitors who walked the wild causeway get the good prices, uncorrected."];
  if(s.name==="Marginalia Board")s.lines=[
    "MARGINALIA — THE ANNOTATED SHORE",
    "The Postscript west, Willa's Charts east, Bram's provisions southeast, and the Margin Vault below. The Listening Road walks south to Bloomfall and north to Errata, then Remainder, when the verses let it.",
    "— H. Fen, innkeeper. Read the margins, captain."];
  if(s.name==="Errata Causeway Signpost")s.lines=[
    "ERRATA & REMAINDER — MENDED",
    "The Listening Road runs north past Marginalia: Errata over the correction causeway, Remainder east of it over the wild causeway, each when its verse is answered.",
    "Willa's hand: 'Annotated, corrected, and left growing. In that order.'"];
});
function restStop5(x,y,name,line){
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
restStop5(126.5,24.5,"the correction causeway kettle",
  "A roadside kettle at the foot of the correction causeway, kept by whoever passed last. South the margin, north the correction, and the kettle exactly between, revised twice and proud of it.");
restStop5(127.5,13.5,"the wild causeway bench",
  "A listening bench where the wild causeway meets Errata's east terrace, facing the hedges. Nothing here has been pruned, including the view.");
addChest("world",109,19,{gold:420},"Correction terrace cache");
addChest("world",147,14,{item:"elixir",amount:1},"Wild terrace cache");
addPickup("proofberry","world",110,13,2);
addPickup("wildberry","world",145,18,2);

/* ---------- the Squall coffer stops duplicating Sanna's charm ---------- */
GEAR.squallcharm={slot:"charm",name:"Squall Charm",icon:"charm",color:"#5ac8b8",
  maxHp:14,maxMp:12,atk:4,def:2,
  desc:"Black glass from the Squall Caves, still humming in G when the weather turns. The storm-sealed coffer kept it for whoever came down listening. Max HP +14, Max MP +12, ATK +4, DEF +2."};
chests.forEach(function(c){
  if(c.label==="Storm-sealed coffer"&&c.loot&&c.loot.gear==="tempestcharm")
    c.loot={gear:"squallcharm"};
});

/* ---------- HD drawing: buildings, trees, lamps, signs, crates ---------- */
var BUILDING_CELL5={
  "THE SECOND DRAFT":["inn","THE SECOND DRAFT","#6e2438",7.6,-38],
  "VALE PROOFWORKS":["workshop","VALE PROOFWORKS","#3a2e72",7.2,-38],
  "OREN'S PROVISIONS":["provisions","OREN'S PROVISIONS","#6e4a1e",7.0,-38],
  "THE FIRST DRAFT":["inn","THE FIRST DRAFT","#234e33",7.6,52],
  "THE UNPRUNED":["observatory","THE UNPRUNED","#4e2438",7.8,52],
  "ROWAN'S PROVISIONS":["provisions","ROWAN'S PROVISIONS","#6e4a1e",7.0,52]
};
var _drawBuilding5=drawBuilding;
drawBuilding=function(b,t){
  var def=BUILDING_CELL5[b.sign];
  if(!def){_drawBuilding5(b,t);return}
  var rg=region5(b.x+b.w/2,b.y+b.h);
  if(rg&&!regionUp5(rg))return;
  var cx=b.x+b.w/2,baseY=b.y+b.h+.95;
  ell(cx*TILE,(baseY-.1)*TILE,(b.w+2.6)*TILE*.46,15,"rgba(24,44,64,.30)");
  var alpha=behind(cx,baseY,4.6)?.45:1;
  if(!drawCell(APROP[def[0]],cx,baseY,def[3],{alpha:alpha,hue:def[4]}))return;
  if(alpha<1)return;
  glow(def[4]<0?"coral":"leaf",
    (cx+1.6)*TILE,(baseY-2.4)*TILE,64,.42+.12*Math.sin(t*8+cx));
  plaque(cx*TILE,baseY*TILE,def[1],def[2]);
};
var _drawTree5=drawTree;
drawTree=function(tr,t){
  var rg=region5(tr.x,tr.y);
  if(!rg||!regionUp5(rg)){_drawTree5(tr,t);return}
  shadow(tr.x+.5,tr.y+1.02,.78*tr.s);
  var sway=Math.sin(t*1.6+tr.x*1.7)*.01;
  drawCell(hash2(tr.x,tr.y)>.45?APROP.cloudberry:APROP.pine,
    tr.x+.5,tr.y+1.06,3.15*tr.s,
    {rot:sway,flip:hash2(tr.x,tr.y)>.5,hue:HUE5[rg]});
};
var _drawPalm5=drawPalm;
drawPalm=function(p,t){
  var rg=region5(p.x,p.y);
  if(!rg||!regionUp5(rg)){_drawPalm5(p,t);return}
  shadow(p.x+.5,p.y+1.02,.7);
  drawCell(APROP.cloudberry,p.x+.5,p.y+1.06,3.0,{hue:HUE5[rg]});
};
var _drawLamp5=drawLamp;
drawLamp=function(l,t){
  var rg=region5(l.x,l.y);
  if(!rg||!regionUp5(rg)){_drawLamp5(l,t);return}
  var x=(l.x+.5)*TILE,y=(l.y+1)*TILE;
  glow(GLOW5[rg],x,y-72,56,.6+.08*Math.sin(t*7+l.x*3+l.y));
  ell(x,y+2,13,5,"rgba(24,44,64,.30)");
  drawCell(APROP.sign,l.x+.5,l.y+1.04,2.4,{flip:hash2(l.x,l.y)>.5,hue:HUE5[rg]});
  circ(x,y-74,5,"#ffe9a8");
};
var _drawSign5=drawSign;
drawSign=function(s){
  var rg=region5(s.x,s.y);
  if(!rg||!regionUp5(rg)||/board/i.test(s.name||"")){_drawSign5(s);return}
  shadow(s.x+.5,s.y+1.02,.42);
  drawCell(APROP.sign,s.x+.5,s.y+1.05,2.2,{flip:hash2(s.x,s.y)>.5,hue:HUE5[rg]});
};
var _crateProp5=window.__crateProp,_rockProp5=window.__rockProp;
window.__crateProp=function(c){
  var rg=region5(c.x,c.y);
  if(rg&&regionUp5(rg)){
    shadow(c.x+.5,c.y+1.02,.5);
    drawCell(APROP.crates,c.x+.5,c.y+1.06,1.9,{flip:hash2(c.x,c.y)>.5,hue:HUE5[rg]});
    return true;
  }
  return _crateProp5?_crateProp5(c):false;
};
window.__rockProp=function(r){
  var rg=region5(r.x,r.y);
  if(rg&&regionUp5(rg)){
    shadow(r.x+.5,r.y+1.02,.62*r.s);
    drawCell(APROP.pine,r.x+.5,r.y+1.06,1.7*r.s,
      {flip:hash2(r.x,r.y)>.5,alpha:.96,hue:HUE5[rg]});
    return true;
  }
  return _rockProp5?_rockProp5(r):false;
};
var DRESS5=[
  ["arch",116.5,18.4,4.4,"err"],
  ["bench",112.5,16.4,2.6,"err"],
  ["fountain",121.5,13.4,3.2,"err"],
  ["stall",114.5,19.4,3.2,"err"],
  ["umbrella",108.5,17.4,2.8,"err"],
  ["arch",138.5,17.4,4.4,"rem"],
  ["bench",134.5,15.4,2.6,"rem"],
  ["fountain",143.5,12.4,3.2,"rem"],
  ["stall",136.5,19.4,3.2,"rem"],
  ["umbrella",146.5,16.4,2.8,"rem"]
];
var _extraProps5=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraProps5)_extraProps5(add,vis,t);
  if(P.map!=="world")return;
  DRESS5.forEach(function(p){
    if(!regionUp5(p[4]))return;
    if(!vis(p[1],p[2]))return;
    add(p[2],function(){
      shadow(p[1],p[2]+.04,p[3]*.36);
      drawCell(APROP[p[0]],p[1],p[2]+.05,p[3],
        {hue:HUE5[p[4]],flip:hash2(p[1],p[2])>.5&&p[0]!=="arch"});
      if(p[0]==="arch")
        glow(GLOW5[p[4]],p[1]*TILE,(p[2]-2.2)*TILE,66,
          .5+.16*Math.sin(t*2.4+p[1]));
      if(p[0]==="fountain")
        glow("teal",p[1]*TILE,(p[2]-1.4)*TILE,48,.4+.12*Math.sin(t*3+p[1]));
    });
  });
  GATES5.forEach(function(g){
    if(!vis(g.x,g.y))return;
    add(g.y+1.2,function(){
      var open=g.openFn();
      shadow(g.x,g.y+1.24,1.4);
      drawCell(APROP.sign,g.x-1.8,g.y+1.3,3.0,{hue:HUE5[g.rg]});
      drawCell(APROP.sign,g.x+1.8,g.y+1.3,3.0,{flip:true,hue:HUE5[g.rg]});
      if(!open){
        drawCell(APROP.arch,g.x,g.y+1.3,3.8,{alpha:.97,hue:HUE5[g.rg]});
        glow(GLOW5[g.rg],g.x*TILE,(g.y-.8)*TILE,66,.55+.14*Math.sin(t*2.4));
      }else glow(GLOW5[g.rg],g.x*TILE,(g.y-.4)*TILE,54,.5+.1*Math.sin(t*7));
    });
  });
};

/* hamlet ground tints, baked per chunk over the painted ground */
var tintCache5={};
function tintChunk5(cx,cy){
  var key=cx+":"+cy;
  if(tintCache5[key]!==undefined)return tintCache5[key];
  var c=document.createElement("canvas");c.width=c.height=8*48;
  var g=c.getContext("2d"),any=false;
  for(var ly=0;ly<8;ly++)for(var lx=0;lx<8;lx++){
    var tx=cx*8+lx,ty=cy*8+ly;
    var rg=region5(tx,ty);if(!rg)continue;
    var t=tileAt(tx,ty);
    if(isSeaT(t)||t===T.DOCK||t===T.PLAZA||t===T.PATH)continue;
    var col=rg==="err"
      ?(t===T.DIRT||t===T.BRIDGE?"rgba(245,205,190,.5)":
        t===T.ISAND?"rgba(252,232,215,.5)":"rgba(215,170,160,.34)")
      :(t===T.DIRT||t===T.BRIDGE?"rgba(215,205,165,.45)":
        t===T.ISAND?"rgba(240,238,200,.45)":"rgba(120,195,110,.36)");
    g.fillStyle=col;
    g.beginPath();g.ellipse(lx*48+24,ly*48+24,37,37,0,0,6.283);g.fill();
    g.fillStyle="rgba(255,255,255,.04)";
    g.beginPath();
    g.ellipse(lx*48+24,ly*48+26,34,24,hash2(tx,ty)*.6,0,6.283);
    g.fill();
    for(var i=0;i<7;i++){
      var hx=lx*48+hash2(tx*7+i,ty)*44+2,hy=ly*48+hash2(tx,ty*7+i)*44+2;
      g.fillStyle=rg==="err"?(i%3?"rgba(190,120,130,.5)":"rgba(255,200,215,.6)")
                             :(i%3?"rgba(80,150,80,.5)":"rgba(200,240,170,.6)");
      g.beginPath();g.ellipse(hx,hy,6,2.6,0,0,6.283);g.fill();
    }
    any=true;
  }
  tintCache5[key]=any?c:null;
  return tintCache5[key];
}
var _groundChunks5=window.__groundChunks;
if(_groundChunks5){
  window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
    _groundChunks5(t,tx0,tx1,ty0,ty1);
    if(P.map!=="world")return;
    var cx0=Math.max(0,Math.floor(tx0/8)),cx1=Math.min(27,Math.floor(tx1/8));
    var cy0=Math.max(0,Math.floor(ty0/8)),cy1=Math.min(15,Math.floor(ty1/8));
    for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
      if(cy>3)continue;               /* hamlets live in the north margin */
      var ov=tintChunk5(cx,cy);
      if(ov)ctx.drawImage(ov,cx*8*TILE,cy*8*TILE,8*TILE+.6,8*TILE+.6);
    }
  };
}

/* ---------- painted folk (hamlet2 sheet, rows in hamlet order) ---------- */
var folkLook5=new Map();
function mapFolk(name,x,y,row){
  var n=npcs.filter(function(o){
    return o.name===name})[0]; /* name-only: verse folk park at x-1000 until risen */
  if(n)folkLook5.set(n.look,row);
}
mapFolk("Ivo Marr",113,15,0);
mapFolk("Prudence Vale",121,15,1);
mapFolk("Oren Tallow",119,20,2);
mapFolk("Kit Sorn",116,18,3);
mapFolk("Briar Quinn",135,14,4);
mapFolk("Agatha Moss",143,14,5);
mapFolk("Rowan Pike",141,20,6);
mapFolk("Bramble Quinn",138,17,7);
var _drawPerson5=drawPerson;
drawPerson=function(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  var row=folkLook5.get(look);
  if(row==null){_drawPerson5(x,y,look,dir,walkPh,moving,opts);return}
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

/* ---------- painted correction + wild foes ---------- */
var FOE5={errataclamp:[9,-40],proofwraith:[10,-40],erratabrute:[11,-40],
  proofreader:[10,-40],wildclamp:[9,60],wildwraith:[10,60],
  wildbrute:[11,60],unrevised:[10,60]};
var foeTintCache5={};
function tintedFoeRow5(row,hue){
  var key=row+":"+hue;
  if(foeTintCache5[key])return foeTintCache5[key];
  if(!ready(imgs.foes))return null;
  var c=document.createElement("canvas");c.width=1024;c.height=256;
  var g=c.getContext("2d");
  g.filter="hue-rotate("+hue+"deg) saturate(1.12)";
  g.drawImage(imgs.foes,0,row*256,1024,256,0,0,1024,256);
  foeTintCache5[key]=c;
  return c;
}
function drawFoe5(e,t){
  var def=FOE5[e.kind];
  if(!def)return false;
  var sheet=tintedFoeRow5(def[0],def[1]);
  if(!sheet||!ready(imgs.foes)){
    ell(e.x*TILE,e.y*TILE+12,24*e.scale,7*e.scale,"rgba(8,34,44,.4)");
    return true;
  }
  var boss=/proofreader|unrevised/.test(e.kind)&&e.scale>1.8;
  var big=boss?1.55:1;
  var cx=e.x*TILE;
  var hover=/wraith|proofreader|unrevised/.test(e.kind)?
    Math.sin(t*2.4+e.t)*4.5-8:0;
  var feet=e.y*TILE+10+hover;
  ell(cx,e.y*TILE+12,26*e.scale*big,7*e.scale,"rgba(8,34,44,.4)");
  glow(def[1]<0?"coral":"leaf",cx,feet-50*e.scale*big,56*e.scale*big,.32);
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
var _drawTideclamp5=drawTideclamp,_drawWraith5=drawWraith;
drawTideclamp=function(e,t){if(drawFoe5(e,t))return;_drawTideclamp5(e,t)};
drawWraith=function(e,t){if(drawFoe5(e,t))return;_drawWraith5(e,t)};

/* ---------- sailing-dialogue sweep (correction + wild roads) ---------- */
var SWEEP5=[
  [/correction-current/g,"correction causeway"],
  [/Correction-current/g,"Correction causeway"],
  [/uncorrected current/g,"wild causeway"],
  [/Uncorrected current/g,"Wild causeway"],
  [/Errata dock/g,"Errata quay"],
  [/Remainder dock/g,"Remainder quay"]
];
function sweepText5(s){
  if(typeof s!=="string")return s;
  for(var i=0;i<SWEEP5.length;i++)s=s.replace(SWEEP5[i][0],SWEEP5[i][1]);
  return s;
}
npcs.forEach(function(n){
  if(!region5(n.x,n.y))return;
  if(n.lines)n.lines=n.lines.map(sweepText5);
  if(n.role)n.role=sweepText5(n.role);
});
var _showDialogue5=showDialogue;
showDialogue=function(name,lines,onDone){
  _showDialogue5(sweepText5(name),(lines||[]).map(sweepText5),onDone);
};

/* ---------- chart, objective, labels ---------- */
if(L.chartDests){
  L.chartDests.forEach(function(d){
    if(d.id==="errata"){
      d.gate="Listening Road north from Marginalia — when its verse is answered";
      d.desc="Errata, the Shore of Corrections: saltglass terraces, coral ribbons, Ivo's inn, Prudence's proofworks, and the Corrected Deep below. A road hamlet now, on the Listening Road.";
    }
    if(d.id==="remainder"){
      d.gate="Listening Road east from Errata — when its verse is answered";
      d.desc="Remainder, the Uncorrected Shore: wild terraces, unpruned hedges, Briar's inn, Agatha's unpruned, and the Unrevised Deep below. A road hamlet at the end of the Listening Road, for now.";
    }
    if(d.id==="marginalia")
      d.desc="Marginalia, the annotated shore: the Postscript, Willa's Charts, and the Margin Vault below. A road hamlet; Errata and Remainder walk north of it, when their verses let them.";
  });
}
var _updateObjective5=updateObjective;
updateObjective=function(){
  _updateObjective5();
  if(flag("marginVisited")&&shoreUp("errata")&&!flag("errataVisited")&&P.map==="world")
    setObjective("The ribbons have charted the <b>correction causeway</b>: <b>Errata, the Shore of Corrections</b> lies north from Marginalia. Press <b>C</b> for the great chart.");
  else if(flag("errataVisited")&&shoreUp("remainder")&&!flag("remainderVisited")&&P.map==="world")
    setObjective("The hedges have parted on the <b>wild causeway</b>: <b>Remainder, the Uncorrected Shore</b> grows east from Errata. Press <b>C</b> for the great chart.");
};
var _updatePrompt5=updatePrompt;
updatePrompt=function(){
  _updatePrompt5();
  if(P.map!=="world"||P.mode!=="foot"||!P.started)return;
  var label=null;
  if(dist(P.x,P.y,116,16)<13&&shoreUp("errata"))
    label=dist(P.x,P.y,116,16)<8?"Errata":"The Listening Road";
  else if(dist(P.x,P.y,138,15.5)<13&&shoreUp("remainder"))
    label=dist(P.x,P.y,138,15.5)<8?"Remainder":"The Listening Road";
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};

/* ---------- cutscene beats: hamlet arrivals, batch two ---------- */
function play5(id,steps,onDone){
  if(L.cutscenes&&L.cutscenes.play)
    return L.cutscenes.play(id,steps,onDone||function(){placeFollowers();updateObjective()},
      function(){placeFollowers()});
  return false;
}
function hamletArrival5(id,visited,xp,toastTitle,toastSub,innkeeper,lines){
  if(flag(visited))return;
  setFlag(visited);gainXp(xp,P.x,P.y);
  toast(toastTitle,toastSub,6200);
  var px=P.x,py=P.y;
  play5(id+"-arrival",[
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
        return["Wren bumps your shoulder with hers, hard enough to count as punctuation. “Together,” she agrees. “Even to the end of the Listening Road. Especially there — someone has to keep the kettle honest.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
function triggerCheck5(){
  if(!P.started||P.mode!=="foot"||uiOpen)return;
  if(L.cutscenes&&L.cutscenes.state().active)return;
  if(P.map!=="world")return;
  if(!flag("errataVisited")&&shoreUp("errata")&&dist(P.x,P.y,116,16)<12){
    hamletArrival5("errata","errataVisited",30,
      "ERRATA — THE SHORE OF CORRECTIONS","Saltglass terraces, an inn, and the Corrected Deep below.",
      "Ivo Marr",[
      "Ivo Marr. I keep the inn, the road ledger, and the second draft, in that order of difficulty. You walked the correction causeway, captain — ribbons and all. The shore rose for your verse; the road just kept the appointment, corrected.",
      "Scout's report: saltglass terraces, coral ribbons at four careful heights, and below us the Corrected Deep, where the Proofreader keeps the draft. Together, as always. Eat before the dungeon — corrections are hungry work.",
      "Proofberries stain the terrace wall coral-red, and every sign in Errata has been revised once, kindly, in a second hand.",
      "“Gold lowest, teal highest.”",
      "“That's the rule below,” Ivo agrees, raising his cup to the ribbons. “Hang them true and the correction stands up. Eat first, captain.”"]);
    return;
  }
  if(!flag("remainderVisited")&&shoreUp("remainder")&&dist(P.x,P.y,138,15.5)<12){
    hamletArrival5("remainder","remainderVisited",32,
      "REMAINDER — THE UNCORRECTED SHORE","Wild terraces, an inn, and the Unrevised Deep below.",
      "Briar Quinn",[
      "Briar Quinn. I keep the inn, the road ledger, and the first draft, in that order of difficulty. You walked the wild causeway, captain, and the hedges let you. Nobody corrected your arrival. Agatha checked twice, out of habit.",
      "Scout's report: everything grows, including, briefly, the signpost. Below the south stones, the Unrevised Deep. Together, as always — and mind the hedges. Touch one, wake its neighbors.",
      "Wildberries lean over the road hamlet like slow weather, and the light here has a schedule and no editor.",
      "“Sleeping ends, sleeping middle.”",
      "“That's the way below,” Briar says, pleased. “Bramble swears by it. Eat first, captain — growing is hungry work, and Someday can wait north a while longer.”"]);
    return;
  }
}

/* ---------- save migration + re-assert ---------- */
function reassert5(){
  var gen=window.__shoreSyncGen||0;
  reassert5._n=(reassert5._n||0)+1;
  if(reassert5._gen===gen&&reassert5._n%12!==0){assertGates5();return}
  reassert5._gen=gen;
  for(var k in laid5){
    var p=k.split(","),x=+p[0],y=+p[1],rec=laid5[k];
    var cur=tileAt(x,y);
    if(!isSeaT(rec.t)&&isSeaT(cur)){
      worldTiles[y][x]=rec.t;worldSolid[y][x]=rec.s;
    }
  }
  myProps5.forEach(function(o){
    if(o.x<-100)return;
    if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null)worldSolid[o.y][o.x]=true;
  });
  assertGates5();
}
if(typeof L.loadSaveCode==="function"){
  var _loadSave5=L.loadSaveCode;
  L.loadSaveCode=function(code){
    var want=null;
    try{
      var parts=String(code||"").trim().split(".");
      if(parts.length===3&&parts[0]==="LEV2"){
        var data=JSON.parse((L.decodeSaveBody||function(s){return decodeURIComponent(escape(atob(s)))})(parts[1]));
        if(data&&data.P)want={x:Number(data.P.x),y:Number(data.P.y),map:data.P.map};
      }
    }catch(e){}
    var ok=_loadSave5(code);
    if(!ok)return ok;
    reassert5._gen=-1;reassert5();
    if(want&&want.map==="world"&&region5(want.x,want.y)&&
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
      return !laid5[d[0]+","+d[1]];
    });
  });
}
setInterval(function(){
  reassert5();
  triggerCheck5();
},700);

/* ---------- verification harness ---------- */
function bfs5(from,to){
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
var fpsSample=null;
L.cycle5={
  gates:GATES5,
  pathTest:function(){
    var plaza=[45.5,33.5];
    var dests={marginalia:[129,27],correctionGateSouth:[126,24],
      errata:[116,16],errataInn:[113,16],wildGateWest:[124,16],
      remainder:[138,15],remainderInn:[135,15],aurelith:[94,113],
      belfryDoor:[94,117]};
    var out={errataUp:shoreUp("errata"),remainderUp:shoreUp("remainder")};
    Object.keys(dests).forEach(function(k){out[k]=bfs5(plaza,dests[k])});
    return out;
  },
  charmAudit:function(){
    var sources=[];
    Object.keys(SHOPS).forEach(function(id){
      (SHOPS[id].entries||[]).forEach(function(e){
        if(e.kind==="gear"&&e.id==="tempestcharm")sources.push("shop:"+id);
      });
    });
    chests.forEach(function(c){
      if(c.loot&&c.loot.gear==="tempestcharm")sources.push("chest:"+c.label);
      if(c.loot&&c.loot.gear==="squallcharm")sources.push("squallcharm:"+c.label);
    });
    return sources;
  },
  state:function(){
    return{errataUp:shoreUp("errata"),remainderUp:shoreUp("remainder"),
      errataVisited:flag("errataVisited"),
      remainderVisited:flag("remainderVisited"),
      sheets:{props:ready(imgs.props),folk:ready(imgs.folk),
        foes:ready(imgs.foes)},
      map:P.map,x:+P.x.toFixed(2),y:+P.y.toFixed(2)};
  },
  perf:function(){
    if(fpsSample)return fpsSample;
    fpsSample={measuring:true};
    var frames=0,start=performance.now();
    function tick(){
      frames++;
      if(performance.now()-start<2000)requestAnimationFrame(tick);
      else fpsSample={fps:Math.round(frames*1000/(performance.now()-start)),
        frames:frames,map:P.map,x:+P.x.toFixed(1),y:+P.y.toFixed(1)};
    }
    requestAnimationFrame(tick);
    return fpsSample;
  }
};
if(L.cutscenes&&L.cutscenes.replay){
  var _replay5=L.cutscenes.replay;
  L.cutscenes.replay=function(id){
    if(id==="errata"){delete P.q.scenes.errataVisited;triggerCheck5()}
    else if(id==="remainder"){delete P.q.scenes.remainderVisited;triggerCheck5()}
    else _replay5(id);
  };
}
L.version="wick-night-5-listening-road-batch-two";
})();
