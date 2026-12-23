/* =====================================================================
   TERN — CYCLE 12: SEREIN/DAWN + DESKTOP SWEEP, HAMLET BATCH FIVE
   First the unverified list from the audit: Port Serein and the Dawn
   Causeway screenshot-swept live (mobile + desktop), desktop Gulvane
   swept, jank found fixed in this layer. Then verse hamlets, batch
   five: Latermere (tenth verse) west of Sothmere over the later
   causeway, Somedaymere (eleventh verse) north of Errata over the
   someday causeway. Both painted HD on foot — buildings, folk (new
   hamlet5 sheet), foes, ground tints, arrival cutscenes with Wren
   beats. Welcomemere and Returnmere stay charted beyond washed-out
   lanes. Eleven of twenty-five verse shores are road hamlets now.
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
    folk:"hamlet5-npcs-hd.webp",foes:"south-foes-hd.webp"}[k];
  imgs[k]=im;
});
function ready(im){return im&&im.complete&&im.naturalWidth>0}
var APROP={inn:[0,0],observatory:[1,0],provisions:[2,0],belfry:[3,0],
  arch:[0,1],pine:[1,1],cloudberry:[2,1],fountain:[3,1],
  sign:[0,2],crates:[1,2],bench:[2,2],stall:[3,2],
  umbrella:[0,3],buoy:[1,3],reliquary:[2,3],workshop:[3,3]};
var cellCache12={},cellCache12N=0;
function cachedCell(im,sx,sy,sw,sh,dw,dh,hue){
  var key=im.src+"|"+sx+","+sy+"|"+Math.round(dw)+"x"+Math.round(dh)+"|"+(hue||0);
  if(cellCache12[key])return cellCache12[key];
  var scale=Math.min(2.4,(typeof SCALE==="number"?SCALE:1.6)*1.25);
  var c=document.createElement("canvas");
  c.width=Math.max(2,Math.round(dw*scale));c.height=Math.max(2,Math.round(dh*scale));
  var g=c.getContext("2d");g.imageSmoothingEnabled=true;
  if(hue)g.filter="hue-rotate("+hue+"deg) saturate(1.05)";
  g.drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);
  if(++cellCache12N>240){cellCache12={};cellCache12N=0}
  cellCache12[key]=c;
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
var glowCache12={};
function glow(kind,x,y,r,alpha){
  if(!glowCache12[kind]){
    var c=document.createElement("canvas");c.width=c.height=128;
    var g=c.getContext("2d");
    var stops={warm:["rgba(255,222,150,.85)","rgba(255,205,120,0)"],
      opal:["rgba(240,220,248,.9)","rgba(190,150,235,0)"],
      rose:["rgba(253,238,244,.9)","rgba(242,168,200,0)"],
      teal:["rgba(120,240,230,.85)","rgba(70,200,210,0)"]}[kind];
    var gr=g.createRadialGradient(64,64,2,64,64,64);
    gr.addColorStop(0,stops[0]);gr.addColorStop(1,stops[1]);
    g.fillStyle=gr;g.fillRect(0,0,128,128);
    glowCache12[kind]=c;
  }
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowCache12[kind],x-r,y-r,r*2,r*2);ctx.restore();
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
function region12(x,y){
  var dx,dy;
  dx=(x-10)/10.5;dy=(y-98)/5.8;if(dx*dx+dy*dy<1)return"later";
  dx=(x-115)/10.5;dy=(y-6)/5.8;if(dx*dx+dy*dy<1)return"someday";
  return null;
}
function regionUp12(rg){
  return (rg==="later"&&shoreUp("latermere"))||(rg==="someday"&&shoreUp("somedaymere"));
}
var HUE12={later:-100,someday:-55};
var GLOW12={later:"opal",someday:"rose"};

/* clear continent dressing grown over the hamlet sites.
   Shore-owned props park at x-1000 until risen, so anything inside
   a hamlet ellipse at load is continent dressing. */
var cleared12=0;
function clearProp12(arr,keep){
  for(var i=arr.length-1;i>=0;i--){
    var o=arr[i];
    if(o.x<-100)continue;
    if(keep(o))continue;
    if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null&&
       worldTiles[o.y][o.x]!==T.SEA&&worldTiles[o.y][o.x]!==T.SHALLOW)
      worldSolid[o.y][o.x]=false;
    arr.splice(i,1);cleared12++;
  }
}
[TREES,PALMS,ROCKS].forEach(function(arr){
  clearProp12(arr,function(o){return !region12(o.x+.5,o.y+.5)});
});

/* ---------- geography: the later + someday causeways ---------- */
function tileAt(x,y){return worldTiles[y]?worldTiles[y][x]:T.SEA}
function isSeaT(t){return t===T.SEA||t===T.SHALLOW}
var laid12={};
function lay(x,y,t,solid){
  if(x<0||y<0||x>=MW||y>=MH)return;
  worldTiles[y][x]=t;worldSolid[y][x]=!!solid;
  laid12[x+","+y]={t:t,s:!!solid};
}
function stampRoad12(points,r,tile){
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
var ROADS12=[
  /* Sothmere's west shore down to Latermere's east quay */
  {pts:[[26,92],[22,95],[19.5,98]],r:1.6,tile:T.DIRT},
  /* Errata's north terraces up to Somedaymere's south stones */
  {pts:[[116,13.5],[115.5,10.5],[115,7]],r:1.6,tile:T.DIRT},
  /* hamlet lanes */
  {pts:[[2,98],[10,98],[19,98]],r:1.2,tile:T.DIRT},
  {pts:[[107,6],[115,6],[124,6]],r:1.2,tile:T.DIRT}
];
ROADS12.forEach(function(rd){stampRoad12(rd.pts,rd.r,rd.tile)});
stampRoad12([[23,94],[20,97.5]],1.6,T.BRIDGE);
stampRoad12([[115.8,12],[115.2,9]],1.6,T.BRIDGE);

/* ---------- road gates: the verse must be answered first ---------- */
function rectTiles(x0,y0,x1,y1){
  var a=[];for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)a.push([x,y]);return a;
}
var GATES12=[
  {id:"latergate",x:21.5,y:96.5,ix:24.5,iy:94.5,tiles:rectTiles(20,95,22,97),
   name:"The Later Causeway",label:"Examine the later causeway gate",
   rg:"later",
   openFn:function(){return shoreUp("latermere")},
   why:"Later-echoes hang across the causeway gate, unanswered in a row, and the road beyond them is mirrorfoam mist and blank chart. Lumen's chalk on the post: “Latermere is kept after after into the chart, not walked to before its verse. The deep answers ten times, captain. Then come later.”",
   open:"The later-echoes answer, all eleven, a breath late and in order. Latermere holds its opal terraces west, and the causeway walks over to it like a held note settling."},
  {id:"somedaygate",x:115.5,y:11,ix:116.5,iy:13.5,tiles:rectTiles(114,10,116,11),
   name:"The Someday Causeway",label:"Examine the someday causeway gate",
   rg:"someday",
   openFn:function(){return shoreUp("somedaymere")},
   why:"Someday-echoes hang across the causeway gate, unanswered in a row, and the road beyond them is starfoam mist and blank chart. Mira's chalk on the post: “Somedaymere is kept after after after into the chart, not walked to before its verse. The deep answers eleven times, captain. Then come someday.”",
   open:"The someday-echoes answer, all twelve, a breath late and in order. Somedaymere holds its starfall terraces north, and the causeway walks up to it like a promise kept on schedule."}
];
function assertGates12(){
  GATES12.forEach(function(g){
    var open=g.openFn();
    g.tiles.forEach(function(t){
      if(worldTiles[t[1]]&&worldTiles[t[1]][t[0]]!=null)
        worldSolid[t[1]][t[0]]=!open;
    });
  });
}
GATES12.forEach(function(g){
  staticInteract.push({map:"world",x:g.ix,y:g.iy,r:3.6,label:g.label,verb:"EXAMINE",
    fn:function(){
      showDialogue(g.name,[g.openFn()?g.open:g.why]);
      if(!g.openFn())SFX.deny();
    }});
});
assertGates12();

/* ---------- dressing: signs, rest stops, treasure ---------- */
var myProps12=[];
function placeSign12(s){
  var spots=[[s.x,s.y],[s.x-2,s.y],[s.x+2,s.y],[s.x,s.y-2],[s.x,s.y+2],
    [s.x-3,s.y],[s.x+3,s.y],[s.x-2,s.y-2],[s.x+2,s.y+2],
    [s.x-4,s.y],[s.x+4,s.y],[s.x,s.y-4],[s.x,s.y+4],
    [s.x-5,s.y-2],[s.x+5,s.y+2],[s.x-6,s.y],[s.x+6,s.y]];
  for(var i=0;i<spots.length;i++){
    var t=tileAt(spots[i][0],spots[i][1]);
    if(isSeaT(t)||t===T.DIRT||t===T.BRIDGE||t===T.DOCK)continue;
    if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
    s.x=spots[i][0];s.y=spots[i][1];
    SIGNS.push(s);myProps12.push(s);
    if(worldSolid[s.y])worldSolid[s.y][s.x]=true;
    return true;
  }
  return false;
}
[
  {x:25,y:91,name:"Later Causeway Signpost",lines:["LATER CAUSEWAY — MENDED","Latermere west over the causeway, when the later-echoes stand aside. Inn and laterwright north, provisions southeast, and the Laterward Deep below the south stones.","Lumen's chalk: 'Tenth verse, captain. Then come later.'"]},
  {x:118,y:14,name:"Someday Causeway Signpost",lines:["SOMEDAY CAUSEWAY — MENDED","Somedaymere north over the causeway, when the someday-echoes stand aside. Inn and somedaywright north, provisions southeast, and the Somedayward Deep below the south stones.","Mira's chalk: 'Eleventh verse. Then come someday.'"]},
  {x:126,y:9,name:"Welcome Lane Signpost",lines:["WELCOME & RETURN — WASHED OUT","The lanes run on in the margin, charted and waiting. The mending is another matter.","Lark's carving: 'Next batch, captain. The road crew is still arguing with someday.'"]}
].forEach(placeSign12);
SIGNS.forEach(function(s){
  if(s.name==="Latermere Board")s.lines=[
    "LATERMERE — THE KEPT-AFTER-AFTER SHORE, NINETEENTH SHORE",
    "Inn and laterwright's bothy north, provisions southeast, and the Laterward Deep below the south stones. The later causeway walks east to Sothmere, when the verse lets it. Mind the later-echoes: four, nine, two, eleven, six, one, eight, three, ten, five, seven.",
    "— L. Fen, innkeeper. Visitors who walked the later causeway get the good prices, kept after after."];
  if(s.name==="Somedaymere Board")s.lines=[
    "SOMEDAYMERE — THE KEPT-AFTER-AFTER-AFTER SHORE, TWENTIETH SHORE",
    "Inn and somedaywright's bothy north, provisions southeast, and the Somedayward Deep below the south stones. The someday causeway walks south to Errata, when the verse lets it. Mind the someday-echoes: five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight.",
    "— M. Solace, innkeeper. Visitors who walked the someday causeway get the good prices, someday."];
  if(s.name==="Latermere Lane Signpost")s.lines=[
    "LATER & SOMEDAY — MENDED",
    "West of Sothmere: the later causeway to Latermere, when its verse is answered. North of Errata: the someday causeway to Somedaymere, when its verse is. The lanes are road now, not margin.",
    "Wisp's carving, updated: 'Told you. Tomorrow lost the argument.'"];
  if(s.name==="Aftermere Board"&&s.lines.length<4)s.lines.push(
    "West of Sothmere the later causeway waits on the tenth verse, and north of Errata the someday causeway on the eleventh. Mind the echoes — they answer a breath late, and so do Lumen and Mira.");
});
function restStop12(x,y,name,line){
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
restStop12(25.5,93.5,"the later causeway kettle",
  "A roadside kettle at the head of the later causeway, kept by whoever passed last — or later, the chalk is ambiguous. East the stones, west later, and the kettle exactly between, warming both tenses.");
restStop12(118.5,13.5,"the someday causeway bench",
  "A listening bench where the someday causeway leaves Errata's north terraces, facing the starfoam mist. Someone has carved twelve small echoes in the armrest, in order, a breath apart.");
addChest("world",26,90,{gold:560},"Later lane cache");
addChest("world",119,15,{item:"elixir",amount:1},"Someday lane cache");
addPickup("opalplum","world",24,89,2);
addPickup("pearlplum","world",120,14,2);

/* the two hamlet coffers park until their shores rise */
var COFFERS12=[
  {label:"Latermere coffer",shore:"latermere",x:null,y:null},
  {label:"Somedaymere coffer",shore:"somedaymere",x:null,y:null}
];
function parkCoffers12(){
  COFFERS12.forEach(function(rec){
    var c=null;
    chests.forEach(function(o){if(o.label===rec.label)c=o});
    if(!c)return;
    if(rec.x==null&&c.x>-100){rec.x=c.x;rec.y=c.y}
    if(rec.x==null)return;
    if(shoreUp(rec.shore)){c.x=rec.x;c.y=rec.y}
    else{c.x=rec.x-1000;c.y=rec.y-1000}
  });
}
parkCoffers12();

/* ---------- HD drawing: buildings, trees, lamps, signs, crates ---------- */
var BUILDING_CELL12={
  "THE TENTH VERSE":["inn","TENTH VERSE","#5e3a7a",7.6,-100],
  "THE LATERWRIGHT'S BOTHY":["workshop","LATERWRIGHT","#4a2e66",7.2,-100],
  "NOEL'S PROVISIONS":["provisions","NOEL'S PROVISIONS","#6e2e4e",7.0,-100],
  "THE ELEVENTH VERSE":["inn","ELEVENTH VERSE","#7a2e52",7.6,-55],
  "THE SOMEDAYWRIGHT'S BOTHY":["workshop","SOMEDAYWRIGHT","#5e243e",7.2,-55],
  "AMOS'S PROVISIONS":["provisions","AMOS'S PROVISIONS","#6e2e4e",7.0,-55]
};
var _drawBuilding12=drawBuilding;
drawBuilding=function(b,t){
  var def=BUILDING_CELL12[b.sign];
  if(!def){_drawBuilding12(b,t);return}
  var rg=region12(b.x+b.w/2,b.y+b.h);
  if(rg&&!regionUp12(rg))return;
  var cx=b.x+b.w/2,baseY=b.y+b.h+.95;
  ell(cx*TILE,(baseY-.1)*TILE,(b.w+2.6)*TILE*.46,15,"rgba(24,44,64,.30)");
  var alpha=behind(cx,baseY,4.6)?.45:1;
  if(!drawCell(APROP[def[0]],cx,baseY,def[3],{alpha:alpha,hue:def[4]}))return;
  if(alpha<1)return;
  glow(def[4]<-80?"opal":"rose",
    (cx+1.6)*TILE,(baseY-2.4)*TILE,64,.42+.12*Math.sin(t*8+cx));
  plaque(cx*TILE,baseY*TILE,def[1],def[2]);
};
var _drawTree12=drawTree;
drawTree=function(tr,t){
  var rg=region12(tr.x,tr.y);
  if(!rg||!regionUp12(rg)){_drawTree12(tr,t);return}
  shadow(tr.x+.5,tr.y+1.02,.78*tr.s);
  var sway=Math.sin(t*1.6+tr.x*1.7)*.01;
  drawCell(hash2(tr.x,tr.y)>.45?APROP.cloudberry:APROP.pine,
    tr.x+.5,tr.y+1.06,3.15*tr.s,
    {rot:sway,flip:hash2(tr.x,tr.y)>.5,hue:HUE12[rg]});
};
var _drawPalm12=drawPalm;
drawPalm=function(p,t){
  var rg=region12(p.x,p.y);
  if(!rg||!regionUp12(rg)){_drawPalm12(p,t);return}
  shadow(p.x+.5,p.y+1.02,.7);
  drawCell(APROP.cloudberry,p.x+.5,p.y+1.06,3.0,{hue:HUE12[rg]});
};
var _drawLamp12=drawLamp;
drawLamp=function(l,t){
  var rg=region12(l.x,l.y);
  if(!rg||!regionUp12(rg)){_drawLamp12(l,t);return}
  var x=(l.x+.5)*TILE,y=(l.y+1)*TILE;
  glow(GLOW12[rg],x,y-72,56,.6+.08*Math.sin(t*7+l.x*3+l.y));
  ell(x,y+2,13,5,"rgba(24,44,64,.30)");
  drawCell(APROP.sign,l.x+.5,l.y+1.04,2.4,{flip:hash2(l.x,l.y)>.5,hue:HUE12[rg]});
  circ(x,y-74,5,"#ffe9a8");
};
var _drawSign12=drawSign;
drawSign=function(s){
  var rg=region12(s.x,s.y);
  if(!rg||!regionUp12(rg)||/board/i.test(s.name||"")){_drawSign12(s);return}
  shadow(s.x+.5,s.y+1.02,.42);
  drawCell(APROP.sign,s.x+.5,s.y+1.05,2.2,{flip:hash2(s.x,s.y)>.5,hue:HUE12[rg]});
};
var _crateProp12=window.__crateProp,_rockProp12=window.__rockProp;
window.__crateProp=function(c){
  var rg=region12(c.x,c.y);
  if(rg&&regionUp12(rg)){
    shadow(c.x+.5,c.y+1.02,.5);
    drawCell(APROP.crates,c.x+.5,c.y+1.06,1.9,{flip:hash2(c.x,c.y)>.5,hue:HUE12[rg]});
    return true;
  }
  return _crateProp12?_crateProp12(c):false;
};
window.__rockProp=function(r){
  var rg=region12(r.x,r.y);
  if(rg&&regionUp12(rg)){
    shadow(r.x+.5,r.y+1.02,.62*r.s);
    drawCell(APROP.pine,r.x+.5,r.y+1.06,1.7*r.s,
      {flip:hash2(r.x,r.y)>.5,alpha:.96,hue:HUE12[rg]});
    return true;
  }
  return _rockProp12?_rockProp12(r):false;
};
var DRESS12=[
  ["arch",2.5,99.4,4.4,"later"],
  ["bench",5.5,99.4,2.6,"later"],
  ["fountain",10.5,96.4,3.2,"later"],
  ["stall",17.5,99.4,3.2,"later"],
  ["umbrella",3.5,96.4,2.8,"later"],
  ["arch",107.5,7.4,4.4,"someday"],
  ["bench",110.5,7.4,2.6,"someday"],
  ["fountain",115.5,4.4,3.2,"someday"],
  ["stall",122.5,7.4,3.2,"someday"],
  ["umbrella",108.5,4.4,2.8,"someday"]
];
var _extraProps12=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraProps12)_extraProps12(add,vis,t);
  if(P.map!=="world")return;
  DRESS12.forEach(function(p){
    if(!regionUp12(p[4]))return;
    if(!vis(p[1],p[2]))return;
    add(p[2],function(){
      shadow(p[1],p[2]+.04,p[3]*.36);
      drawCell(APROP[p[0]],p[1],p[2]+.05,p[3],
        {hue:HUE12[p[4]],flip:hash2(p[1],p[2])>.5&&p[0]!=="arch"});
      if(p[0]==="arch")
        glow(GLOW12[p[4]],p[1]*TILE,(p[2]-2.2)*TILE,66,
          .5+.16*Math.sin(t*2.4+p[1]));
      if(p[0]==="fountain")
        glow("teal",p[1]*TILE,(p[2]-1.4)*TILE,48,.4+.12*Math.sin(t*3+p[1]));
    });
  });
  GATES12.forEach(function(g){
    if(!vis(g.x,g.y))return;
    add(g.y+1.2,function(){
      var open=g.openFn();
      shadow(g.x,g.y+1.24,1.4);
      drawCell(APROP.sign,g.x-1.8,g.y+1.3,3.0,{hue:HUE12[g.rg]});
      drawCell(APROP.sign,g.x+1.8,g.y+1.3,3.0,{flip:true,hue:HUE12[g.rg]});
      if(!open){
        drawCell(APROP.arch,g.x,g.y+1.3,3.8,{alpha:.97,hue:HUE12[g.rg]});
        glow(GLOW12[g.rg],g.x*TILE,(g.y-.8)*TILE,66,.55+.14*Math.sin(t*2.4));
      }else glow(GLOW12[g.rg],g.x*TILE,(g.y-.4)*TILE,54,.5+.1*Math.sin(t*7));
    });
  });
};

/* hamlet ground tints, baked per chunk over the painted ground */
var tintCache12={};
function tintChunk12(cx,cy){
  var key=cx+":"+cy+":"+(shoreUp("latermere")?1:0)+(shoreUp("somedaymere")?1:0);
  if(tintCache12[key]!==undefined)return tintCache12[key];
  var c=document.createElement("canvas");c.width=c.height=8*48;
  var g=c.getContext("2d"),any=false;
  for(var ly=0;ly<8;ly++)for(var lx=0;lx<8;lx++){
    var tx=cx*8+lx,ty=cy*8+ly;
    var rg=region12(tx,ty);if(!rg||!regionUp12(rg))continue;
    var t=tileAt(tx,ty);
    if(isSeaT(t)||t===T.DOCK||t===T.PLAZA||t===T.PATH)continue;
    var col=rg==="later"
      ?(t===T.DIRT||t===T.BRIDGE?"rgba(240,225,250,.16)":
        t===T.ISAND?"rgba(248,240,252,.16)":"rgba(205,180,240,.11)")
      :(t===T.DIRT||t===T.BRIDGE?"rgba(253,238,244,.16)":
        t===T.ISAND?"rgba(252,244,238,.16)":"rgba(240,190,215,.11)");
    g.fillStyle=col;
    g.beginPath();g.ellipse(lx*48+24,ly*48+24,44,44,0,0,6.283);g.fill();
    g.fillStyle="rgba(255,255,255,.03)";
    g.beginPath();
    g.ellipse(lx*48+24,ly*48+26,34,24,hash2(tx,ty)*.6,0,6.283);
    g.fill();
    for(var i=0;i<7;i++){
      var hx=lx*48+hash2(tx*7+i,ty)*44+2,hy=ly*48+hash2(tx,ty*7+i)*44+2;
      g.fillStyle=rg==="later"?(i%3?"rgba(170,140,225,.5)":"rgba(255,240,250,.6)")
                             :(i%3?"rgba(235,160,195,.5)":"rgba(255,250,235,.6)");
      g.beginPath();g.ellipse(hx,hy,6,2.6,0,0,6.283);g.fill();
    }
    any=true;
  }
  tintCache12[key]=any?c:null;
  return tintCache12[key];
}
var _groundChunks12=window.__groundChunks;
if(_groundChunks12){
  window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
    _groundChunks12(t,tx0,tx1,ty0,ty1);
    if(P.map!=="world")return;
    var cx0=Math.max(0,Math.floor(tx0/8)),cx1=Math.min(27,Math.floor(tx1/8));
    var cy0=Math.max(0,Math.floor(ty0/8)),cy1=Math.min(15,Math.floor(ty1/8));
    for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
      if(!((cx<=3&&cy>=11)||(cy<=1&&cx>=12&&cx<=16)))continue;
      var ov=tintChunk12(cx,cy);
      if(ov)ctx.drawImage(ov,cx*8*TILE,cy*8*TILE,8*TILE+.6,8*TILE+.6);
    }
  };
}

/* ---------- painted folk (hamlet5 sheet, rows in hamlet order) ---------- */
var folkLook12=new Map();
function mapFolk(name,row){
  var n=npcs.filter(function(o){
    return o.name===name})[0]; /* name-only: verse folk park at x-1000 until risen */
  if(n)folkLook12.set(n.look,row);
}
mapFolk("Lumen Fen",0);
mapFolk("Cedar Quire",1);
mapFolk("Noel Holt",2);
mapFolk("Petal Fen",3);
mapFolk("Mira Solace",4);
mapFolk("Tamsin Quire",5);
mapFolk("Amos Holt",6);
mapFolk("Lark Fen",7);
var _drawPerson12=drawPerson;
drawPerson=function(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  var row=folkLook12.get(look);
  if(row==null){_drawPerson12(x,y,look,dir,walkPh,moving,opts);return}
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

/* ---------- painted later + someday foes ---------- */
var FOE12={laterclamp:[9,-100],laterwraith:[10,-100],laterbrute:[11,-100],
  unlatered:[10,-100],somedayclamp:[9,-55],somedaywraith:[10,-55],
  somedaybrute:[11,-55],unsomeday:[10,-55]};
var foeTintCache12={};
function tintedFoeRow12(row,hue){
  var key=row+":"+hue;
  if(foeTintCache12[key])return foeTintCache12[key];
  if(!ready(imgs.foes))return null;
  var c=document.createElement("canvas");c.width=1024;c.height=256;
  var g=c.getContext("2d");
  g.filter="hue-rotate("+hue+"deg) saturate(1.12)";
  g.drawImage(imgs.foes,0,row*256,1024,256,0,0,1024,256);
  foeTintCache12[key]=c;
  return c;
}
function drawFoe12(e,t){
  var def=FOE12[e.kind];
  if(!def)return false;
  var sheet=tintedFoeRow12(def[0],def[1]);
  if(!sheet||!ready(imgs.foes)){
    ell(e.x*TILE,e.y*TILE+12,24*e.scale,7*e.scale,"rgba(8,34,44,.4)");
    return true;
  }
  var boss=/unlatered|unsomeday/.test(e.kind)&&e.scale>1.8;
  var big=boss?1.55:1;
  var cx=e.x*TILE;
  var hover=/wraith|unlatered|unsomeday/.test(e.kind)?
    Math.sin(t*2.4+e.t)*4.5-8:0;
  var feet=e.y*TILE+10+hover;
  ell(cx,e.y*TILE+12,26*e.scale*big,7*e.scale,"rgba(8,34,44,.4)");
  glow(def[1]<-80?"opal":"rose",cx,feet-50*e.scale*big,56*e.scale*big,.32);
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
var _drawTideclamp12=drawTideclamp,_drawWraith12=drawWraith;
drawTideclamp=function(e,t){if(drawFoe12(e,t))return;_drawTideclamp12(e,t)};
drawWraith=function(e,t){if(drawFoe12(e,t))return;_drawWraith12(e,t)};

/* ---------- sailing-dialogue sweep (later + someday roads) ---------- */
var SWEEP12=[
  [/later current/g,"later causeway"],
  [/Later current/g,"Later causeway"],
  [/someday current/g,"someday causeway"],
  [/Someday current/g,"Someday causeway"],
  [/Latermere dock/g,"Latermere quay"],
  [/Somedaymere dock/g,"Somedaymere quay"]
];
function sweepText12(s){
  if(typeof s!=="string")return s;
  for(var i=0;i<SWEEP12.length;i++)s=s.replace(SWEEP12[i][0],SWEEP12[i][1]);
  return s;
}
npcs.forEach(function(n){
  if(!region12(n.x,n.y))return;
  if(n.lines)n.lines=n.lines.map(sweepText12);
  if(n.role)n.role=sweepText12(n.role);
});
var _showDialogue12=showDialogue;
showDialogue=function(name,lines,onDone){
  _showDialogue12(sweepText12(name),(lines||[]).map(sweepText12),onDone);
};

/* ---------- chart, objective, labels ---------- */
if(L.chartDests){
  L.chartDests.forEach(function(d){
    if(d.id==="latermere"){
      d.gate="Later causeway west from Sothmere — when its verse is answered";
      d.desc="Latermere, the Kept-After-After Shore: opal salt terraces, mirror pools, Lumen's inn, Cedar's laterwright's bothy, and the Laterward Deep below. A road hamlet now, west of Sothmere.";
    }
    if(d.id==="somedaymere"){
      d.gate="Someday causeway north from Errata — when its verse is answered";
      d.desc="Somedaymere, the Kept-After-After-After Shore: starfall terraces, nacre pools, Mira's inn, Tamsin's somedaywright's bothy, and the Somedayward Deep below. A road hamlet now, north of Errata.";
    }
    if(d.id==="aftermere")
      d.desc="Aftermere, the Kept-After-Next Shore: silver-reed lagoons, wakefoam paths, Odile's inn, Alder's afterwright's bothy, and the Afterward Deep below. A road hamlet; Latermere and Somedaymere walk on from it, when their verses let them.";
  });
}
var _updateObjective12=updateObjective;
updateObjective=function(){
  _updateObjective12();
  if(P.map!=="world")return;
  if(flag("aftermereVisited")&&shoreUp("latermere")&&!flag("latermereVisited")){
    setObjective("The later-echoes have charted the <b>later causeway</b>: <b>Latermere, the Kept-After-After Shore</b> lies west of Sothmere. Press <b>C</b> for the great chart.");
    return;
  }
  if(flag("latermereVisited")&&shoreUp("somedaymere")&&!flag("somedaymereVisited")){
    setObjective("The someday-echoes have lit the <b>someday causeway</b>: <b>Somedaymere, the Kept-After-After-After Shore</b> waits north of Errata. Press <b>C</b> for the great chart.");
    return;
  }
};
var _updatePrompt12=updatePrompt;
updatePrompt=function(){
  _updatePrompt12();
  if(P.map!=="world"||P.mode!=="foot"||!P.started)return;
  var label=null;
  if(dist(P.x,P.y,10,98)<13&&shoreUp("latermere"))
    label=dist(P.x,P.y,10,98)<8?"Latermere":"The Later Causeway";
  else if(dist(P.x,P.y,115,6)<13&&shoreUp("somedaymere"))
    label=dist(P.x,P.y,115,6)<8?"Somedaymere":"The Someday Causeway";
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};

/* ---------- town safe zones for the new hamlets ---------- */
var SAFE12=[[10,98,8,"Latermere"],[115,6,8,"Somedaymere"],[134,54.9,8,"Vesperine"],[132,41,8,"Bloomfall"],[129,27,8,"Marginalia"],[116,16,8,"Errata"],[138,15.5,8,"Remainder"],[36,62,8,"Keptmere"]];
function leashTowns12(){
  if(typeof enemies==="undefined"||typeof P==="undefined")return;
  if(P.map!=="world"||!P.started)return;
  var pz=null;
  for(var i=0;i<SAFE12.length;i++)
    if(Math.hypot(P.x-SAFE12[i][0],P.y-SAFE12[i][1])<SAFE12[i][2])pz=SAFE12[i];
  if(!pz)return;
  enemies.forEach(function(e){
    if(e.map!=="world"||e.dead>0||e.hp<=0)return;
    if(Math.hypot(e.x-pz[0],e.y-pz[1])>=pz[2]+3.5)return;
    e.state="idle";e.telegraph=0;e.lunge=0;
    var hx=(e.homeX==null?e.x:e.homeX),hy=(e.homeY==null?e.y:e.homeY);
    if(Math.hypot(hx-pz[0],hy-pz[1])>=pz[2]){
      e.x=hx;e.y=hy;e.moving=false;
    }else{
      var dx=e.x-pz[0],dy=e.y-pz[1],d=Math.hypot(dx,dy)||1;
      e.x=pz[0]+dx/d*(pz[2]+4);e.y=pz[1]+dy/d*(pz[2]+4);
      e.homeX=e.x;e.homeY=e.y;e.moving=false;
    }
  });
}

/* ---------- cutscene beats: hamlet arrivals, batch five ---------- */
function play12(id,steps,onDone){
  if(L.cutscenes&&L.cutscenes.play)
    return L.cutscenes.play(id,steps,onDone||function(){placeFollowers();updateObjective()},
      function(){placeFollowers()});
  return false;
}
function hamletArrival12(id,visited,xp,toastTitle,toastSub,innkeeper,lines){
  var arrivalFlag=id+"Arrival12";
  if(flag(arrivalFlag))return;
  setFlag(arrivalFlag);
  if(!flag(visited)){setFlag(visited);gainXp(xp,P.x,P.y)}
  toast(toastTitle,toastSub,6200);
  var px=P.x,py=P.y;
  play12(id+"-arrival",[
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
        return["Wren bumps your shoulder with hers, hard enough to count as punctuation. “Together,” she agrees. “Even later. Especially someday — someone has to keep the kettle honest a day late, and it was never going to be you.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
function triggerCheck12(){
  if(!P.started||P.mode!=="foot"||uiOpen)return;
  if(L.cutscenes&&L.cutscenes.state().active)return;
  if(P.map!=="world")return;
  if(!flag("latermereArrival12")&&shoreUp("latermere")&&
     P.x<20&&dist(P.x,P.y,10,98)<10){
    hamletArrival12("latermere","latermereVisited",42,
      "LATERMERE — THE KEPT-AFTER-AFTER SHORE","Opal salt terraces, mirror pools, and the Laterward Deep below.",
      "Lumen Fen",[
      "Lumen Fen. I keep the inn, the road ledger, and the tenth verse, in that order of difficulty. You walked the later causeway, captain — echoes and all, a breath late. The shore rose for your verse; the road just kept the appointment, kept after after.",
      "Scout's report: opal salt terraces, mirror pools holding the sky twice, and below the south stones the Laterward Deep, where the Unlatered keeps what nobody kept after after. Together, as always. Eat before the dungeon — later is hungry work, and it starts whenever it likes here.",
      "Opalplums glow on the terrace wall like small kept moons, and every echo in Latermere answers a fraction after it is struck, politely, like it knew you were coming and waited to be sure.",
      "“Four, nine, two, eleven, six, one, eight, three, ten, five, seven.”",
      "“That's the order below,” Lumen agrees, raising her cup to the echoes. “Ring all eleven so and the Deep stands up. Eat first, captain — Petal will tell you the order if you ask nicely, and twice if you don't.”"]);
    return;
  }
  if(!flag("somedaymereArrival12")&&shoreUp("somedaymere")&&
     P.y<12&&dist(P.x,P.y,115,6)<10){
    hamletArrival12("somedaymere","somedaymereVisited",44,
      "SOMEDAYMERE — THE KEPT-AFTER-AFTER-AFTER SHORE","Starfall terraces, nacre pools, and the Somedayward Deep below.",
      "Mira Solace",[
      "Mira Solace. I keep the inn, the road ledger, and the eleventh verse, in that order of difficulty. You walked the someday causeway, captain, north of Errata. Eleven verses to find a shore that was ahead of you the whole time. The deep has a sense of humor, kept after after after.",
      "Scout's report: starfall terraces, nacre pools holding stars at noon, and below the south stones the Somedayward Deep. Together, as always — and mind the someday-echoes. Ring them out of order and the whole chord lets go, kindly.",
      "Pearlplums lean over the terrace like slow weather, and the echoes here answer a breath late, in order, which nobody will explain twice.",
      "“Five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight.”",
      "“That's the way below,” Mira says, pleased. “Lark swears by it. Eat first, captain — someday is hungry work, and Welcomemere can wait in the margin a while longer.”"]);
    return;
  }
}

/* ---------- save migration + re-assert ---------- */
function reassert12(){
  var gen=window.__shoreSyncGen||0;
  reassert12._n=(reassert12._n||0)+1;
  if(reassert12._gen===gen&&reassert12._n%12!==0){assertGates12();return}
  reassert12._gen=gen;
  for(var k in laid12){
    var p=k.split(","),x=+p[0],y=+p[1],rec=laid12[k];
    var cur=tileAt(x,y);
    if(!isSeaT(rec.t)&&isSeaT(cur)){
      worldTiles[y][x]=rec.t;worldSolid[y][x]=rec.s;
    }
  }
  myProps12.forEach(function(o){
    if(o.x<-100)return;
    if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null)worldSolid[o.y][o.x]=true;
  });
  parkCoffers12();
  assertGates12();
}
if(typeof L.loadSaveCode==="function"){
  var _loadSave12=L.loadSaveCode;
  L.loadSaveCode=function(code){
    var want=null;
    try{
      var parts=String(code||"").trim().split(".");
      if(parts.length===3&&parts[0]==="LEV2"){
        var data=JSON.parse((L.decodeSaveBody||function(s){return decodeURIComponent(escape(atob(s)))})(parts[1]));
        if(data&&data.P)want={x:Number(data.P.x),y:Number(data.P.y),map:data.P.map};
      }
    }catch(e){}
    var ok=_loadSave12(code);
    if(!ok)return ok;
    reassert12._gen=-1;reassert12();
    if(want&&want.map==="world"&&region12(want.x,want.y)&&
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
      return !laid12[d[0]+","+d[1]];
    });
  });
}
setInterval(function(){
  reassert12();
  leashTowns12();
  triggerCheck12();
},700);

/* ---------- verification harness + procedural sweep audit ---------- */
function bfs12(from,to){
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
var PAINTED_HAMLETS12=["vesperine","bloomfall","marginalia","errata",
  "remainder","tendermere","keptmere","nextmere","aftermere",
  "latermere","somedaymere"];
function proceduralAudit12(){
  var shores=(window.__SHORES||[]).map(function(s){return s.id});
  var remaining=shores.filter(function(id){
    return PAINTED_HAMLETS12.indexOf(id)<0});
  return{
    paintedHamlets:PAINTED_HAMLETS12.slice(),
    verseShoresStillProcedural:remaining,
    verseShoresStillProceduralCount:remaining.length,
    knownRemaining:[
      "unrisen verse shores past Somedaymere: folk/buildings/foes procedural until their hamlet batches (welcomemere, returnmere next)",
      "home interior backdrop is a hand-painted canvas by design, not a fallback",
      "deep/dungeon interiors use painted ground + torch glow; no flat-shape fallback on the playtest route"
    ],
    sheets:{props:ready(imgs.props),folk:ready(imgs.folk),foes:ready(imgs.foes)}
  };
}
var fpsSample12=null;
L.cycle12={
  gates:GATES12,
  proceduralAudit:proceduralAudit12,
  pathTest:function(){
    var plaza=[45.5,33.5];
    var dests={sothmere:[26,84],laterGateEast:[25,93],latermere:[10,98],
      latermereInn:[7,97],errata:[116,16],somedayGateSouth:[116,13],
      somedaymere:[115,6],somedaymereInn:[112,5],serein:[62,112],
      dawnCauseway:[81,113]};
    var out={latermereUp:shoreUp("latermere"),
      somedaymereUp:shoreUp("somedaymere")};
    Object.keys(dests).forEach(function(k){out[k]=bfs12(plaza,dests[k])});
    return out;
  },
  sweep:function(){
    function wet(arr){
      return (arr||[]).filter(function(o){
        if(o.map!=="world")return false;
        var t=tileAt(Math.floor(o.x),Math.floor(o.y));
        return t===T.SEA||t===T.SHALLOW;
      }).length;
    }
    return{
      chestsInWater:wet(typeof chests!=="undefined"?chests:[]),
      pickupsInWater:wet(typeof pickups!=="undefined"?pickups:[]),
      map:P.map,x:+P.x.toFixed(2),y:+P.y.toFixed(2),
      started:!!P.started,
      objective:($("objective")||{}).textContent||null,
      location:($("location")||{}).textContent||null
    };
  },
  state:function(){
    return{latermereUp:shoreUp("latermere"),
      somedaymereUp:shoreUp("somedaymere"),
      latermereVisited:flag("latermereVisited"),
      somedaymereVisited:flag("somedaymereVisited"),
      clearedDressing:cleared12,
      sheets:{props:ready(imgs.props),folk:ready(imgs.folk),
        foes:ready(imgs.foes)},
      map:P.map,x:+P.x.toFixed(2),y:+P.y.toFixed(2)};
  },
  perf:function(){
    if(fpsSample12)return fpsSample12;
    fpsSample12={measuring:true};
    var frames=0,start=performance.now();
    function tick(){
      frames++;
      if(performance.now()-start<2000)requestAnimationFrame(tick);
      else fpsSample12={fps:Math.round(frames*1000/(performance.now()-start)),
        frames:frames,map:P.map,x:+P.x.toFixed(1),y:+P.y.toFixed(1)};
    }
    requestAnimationFrame(tick);
    return fpsSample12;
  }
};
if(L.cutscenes&&L.cutscenes.replay){
  var _replay12=L.cutscenes.replay;
  L.cutscenes.replay=function(id){
    if(id==="latermere"){delete P.q.scenes.latermereArrival12;triggerCheck12()}
    else if(id==="somedaymere"){delete P.q.scenes.somedaymereArrival12;triggerCheck12()}
    else _replay12(id);
  };
}
L.version="tern-cycle-12-serein-sweep-hamlet-batch-five";
})();
