/* =====================================================================
   WICK — NIGHT MODE CYCLE 4: THE DAWN CAUSEWAY + LISTENING ROAD
   Aurelith's causeway is mended east from Port Serein (the Unheard
   silenced, or a crew that has already stood there): full biome on
   foot, spread wide, painted HD — inn, observatory, provisions,
   the Unstruck Belfry tower over its dungeon, the Aurel Orb
   reliquary, and the starry arch kept as Listening Above wrongness
   (Cassian and Perrin notice it in-world). Arrival is a real
   cutscene. Verse shores become Listening Road hamlets on foot,
   batch one: Vesperine, Bloomfall and Marginalia chained north
   from Kilnwatch, each causeway gated by its verse — the shore
   must be risen on the chart before the road lets go. Painted
   folk and props in all three hamlets; Errata and Remainder stay
   charted beyond a washed-out causeway for the next batch.
   Remaining procedural killed where it still showed: south and
   dawn foes get a dedicated painted sheet (no tinted east rows),
   regatta buoys and beach umbrellas are painted, menu icons for
   sword/armor/charm/orb/moon/meal/fish/rod/ship are painted
   cells, boards and signposts painted in the new regions too.
   Squall Caves open under Galehaven's south cliff. Saves are
   additive: flags ride P.q.scenes, indices appended.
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
function aurelOpen(){return flag("unheardBoss")||flag("aboveVisited")}
function shoreUp(id){return !window.__shoreUp||__shoreUp(id)}

/* ---------- painted sheets (lazy, held; shadow-only until decoded) ---------- */
var imgs={};
["props","folkA","folkB","folkS","foes"].forEach(function(k){
  var im=new Image();
  im.src="assets/"+{props:"aurelith-props-hd.webp",folkA:"aurelith-npcs-hd.webp",
    folkB:"hamlet-npcs-hd.webp",folkS:"south-npcs-a-hd.webp",
    foes:"south-foes-hd.webp"}[k];
  imgs[k]=im;
});
function ready(im){return im&&im.complete&&im.naturalWidth>0}
var APROP={inn:[0,0],observatory:[1,0],provisions:[2,0],belfry:[3,0],
  arch:[0,1],pine:[1,1],cloudberry:[2,1],fountain:[3,1],
  sign:[0,2],crates:[1,2],bench:[2,2],stall:[3,2],
  umbrella:[0,3],buoy:[1,3],reliquary:[2,3],workshop:[3,3]};
var cellCache4={};
function cachedCell(im,sx,sy,sw,sh,dw,dh,hue){
  var key=im.src+"|"+sx+","+sy+"|"+Math.round(dw)+"x"+Math.round(dh)+"|"+(hue||0);
  if(cellCache4[key])return cellCache4[key];
  var scale=Math.min(2.4,(typeof SCALE==="number"?SCALE:1.6)*1.25);
  var c=document.createElement("canvas");
  c.width=Math.max(2,Math.round(dw*scale));c.height=Math.max(2,Math.round(dh*scale));
  var g=c.getContext("2d");g.imageSmoothingEnabled=true;
  if(hue)g.filter="hue-rotate("+hue+"deg) saturate(1.05)";
  g.drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);
  if(Object.keys(cellCache4).length>240)cellCache4={};
  cellCache4[key]=c;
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
var glowCache4={};
function glow(kind,x,y,r,alpha){
  if(!glowCache4[kind]){
    var c=document.createElement("canvas");c.width=c.height=128;
    var g=c.getContext("2d");
    var stops={warm:["rgba(255,222,150,.85)","rgba(255,205,120,0)"],
      dawn:["rgba(255,214,150,.9)","rgba(255,170,140,0)"],
      dusk:["rgba(220,180,255,.85)","rgba(150,110,220,0)"],
      bloom:["rgba(200,255,190,.85)","rgba(120,220,150,0)"],
      ink:["rgba(170,220,255,.85)","rgba(110,160,230,0)"],
      teal:["rgba(120,240,230,.85)","rgba(70,200,210,0)"]}[kind];
    var gr=g.createRadialGradient(64,64,2,64,64,64);
    gr.addColorStop(0,stops[0]);gr.addColorStop(1,stops[1]);
    g.fillStyle=gr;g.fillRect(0,0,128,128);
    glowCache4[kind]=c;
  }
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowCache4[kind],x-r,y-r,r*2,r*2);ctx.restore();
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
function region4(x,y){
  if(x>=79&&x<=108&&y>=104)return"aurel";
  var dx,dy;
  dx=(x-134)/11;dy=(y-55)/5.2;if(dx*dx+dy*dy<1)return"vesp";
  dx=(x-132)/10;dy=(y-41)/5.5;if(dx*dx+dy*dy<1)return"bloom";
  dx=(x-129)/11.5;dy=(y-27)/6;if(dx*dx+dy*dy<1)return"marg";
  return null;
}
function regionUp(rg){
  return rg==="aurel"||(rg==="vesp"&&shoreUp("vesperine"))||
    (rg==="bloom"&&shoreUp("bloomfall"))||(rg==="marg"&&shoreUp("marginalia"));
}
var HUE4={aurel:0,vesp:160,bloom:55,marg:-25};
var GLOW4={aurel:"dawn",vesp:"dusk",bloom:"bloom",marg:"ink"};

/* ---------- geography: Aurelith spread + the dawn causeway ---------- */
function tileAt(x,y){return worldTiles[y]?worldTiles[y][x]:T.SEA}
function isSeaT(t){return t===T.SEA||t===T.SHALLOW}
var laid4={};
function lay(x,y,t,solid){
  if(x<0||y<0||x>=MW||y>=MH)return;
  worldTiles[y][x]=t;worldSolid[y][x]=!!solid;
  laid4[x+","+y]={t:t,s:!!solid};
}
function maskedAurel(x,y){
  if(x>=104)return true;                 /* east channel to Galehaven stays water */
  if(y>=122||y<=103)return true;         /* south rim + north channel */
  var shores=[[79,104,8.5,4.6],[97,101,8.5,4.6]]; /* Porchmere, Windowmere */
  for(var i=0;i<shores.length;i++){
    var dx=(x+.5-shores[i][0])/(shores[i][2]+1.6),
        dy=(y+.5-shores[i][1])/(shores[i][3]+1.6);
    if(dx*dx+dy*dy<1)return true;
  }
  return false;
}
(function stampAurelith(){
  var x,y;
  for(y=102;y<124;y++)for(x=72;x<110;x++){
    if(!isSeaT(tileAt(x,y))||maskedAurel(x,y))continue;
    var dx=(x+.5-94)/16,dy=(y+.5-113)/9,d=dx*dx+dy*dy;
    if(d>=1)continue;
    if(d>.8&&hash2(x*1.77,y*1.39)<(d-.8)*3.2)continue;
    lay(x,y,T.IGRASS,false);
  }
  var rim=[];
  for(y=102;y<124;y++)for(x=72;x<110;x++){
    if(!laid4[x+","+y]||tileAt(x,y)!==T.IGRASS)continue;
    if(isSeaT(tileAt(x+1,y))||isSeaT(tileAt(x-1,y))||
       isSeaT(tileAt(x,y+1))||isSeaT(tileAt(x,y-1)))rim.push([x,y]);
  }
  rim.forEach(function(p){lay(p[0],p[1],T.ISAND,false)});
  for(y=102;y<124;y++)for(x=72;x<110;x++){
    if(tileAt(x,y)!==T.SEA||maskedAurel(x,y))continue;
    var near=false;
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(dd){
      var nt=tileAt(x+dd[0],y+dd[1]);
      if(nt!==T.SEA&&nt!==T.SHALLOW)near=true;
    });
    if(near)lay(x,y,T.SHALLOW,true);
  }
})();
function stampRoad4(points,r,tile){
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
var ROADS4=[
  {pts:[[74,113],[80,113],[86,113],[90,113]],r:1.8,tile:T.DIRT},   /* dawn causeway */
  {pts:[[94,113],[100,111],[103,114],[100,118],[94,117]],r:1.4,tile:T.DIRT}, /* east meadow loop */
  {pts:[[88,117],[92,119],[98,119]],r:1.3,tile:T.DIRT},            /* south garden */
  {pts:[[86,111],[88,108]],r:1.2,tile:T.DIRT},                     /* dock to inn lane */
  /* the Listening Road, batch one: Kilnwatch north to Marginalia */
  {pts:[[132,64],[133,60],[134,57]],r:1.7,tile:T.DIRT},            /* to Vesperine */
  {pts:[[134,52],[133,48],[132,45]],r:1.7,tile:T.DIRT},            /* to Bloomfall */
  {pts:[[132,37],[130,34],[129,31]],r:1.7,tile:T.DIRT}             /* to Marginalia */
];
ROADS4.forEach(function(rd){stampRoad4(rd.pts,rd.r,rd.tile)});
stampRoad4([[77,113],[87,113]],1.8,T.BRIDGE);       /* causeway over the channel */
stampRoad4([[132.4,63],[133.6,58]],1.7,T.BRIDGE);
stampRoad4([[133.8,51],[132.4,46]],1.7,T.BRIDGE);
stampRoad4([[131.6,36],[129.6,32]],1.7,T.BRIDGE);

/* ---------- road gates: the verse must be answered first ---------- */
function rectTiles(x0,y0,x1,y1){
  var a=[];for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)a.push([x,y]);return a;
}
var GATES4=[
  {id:"dawngate",x:81.5,y:113,ix:78.5,iy:113,tiles:rectTiles(80,110,83,116),
   name:"The Dawn Causeway",label:"Examine the dawn causeway gate",
   openFn:aurelOpen,
   why:"Glass chimes hang across the causeway gate, still as held breath, and first light stands in the road like it is waiting to be introduced. Iona's chalk on the post: “Aurelith receives crews who have heard the whole chord from underneath. Silence the Unheard below the Deep, captain. Then dawn.”",
   open:"The chimes ring once, politely, in five notes, and stand aside. Aurelith holds its first light east, and the causeway walks into it."},
  {id:"duskgate",x:132.5,y:61.5,ix:131.5,iy:63.5,tiles:rectTiles(130,60,135,62),
   name:"The Dusk Causeway",label:"Examine the dusk causeway gate",
   openFn:function(){return shoreUp("vesperine")},
   why:"The causeway north of Kilnwatch ends in open water and lamp posts with no lamps. Maren's margin, chalked on the gate post: “Vesperine is not on the chart until the deep answers the second verse. Blank means not yet, captain. Not never.”",
   open:"Dusk lamps burn along the causeway now, and Vesperine's terraces hold the last light north. The Listening Road walks on."},
  {id:"bloomgate",x:133,y:48.5,ix:133.5,iy:50.5,tiles:rectTiles(131,47,135,49),
   name:"The Bloom Causeway",label:"Examine the bloom causeway gate",
   openFn:function(){return shoreUp("bloomfall")},
   why:"Seedbeds bank the causeway gate, green and patient, and the road beyond them is water. Hazel's chalk: “Bloomfall grows when the fifth verse is answered. Water the chart, captain. Then walk.”",
   open:"The seedbeds have parted like a held breath let go. Bloomfall blooms north, and the Listening Road walks through the green."},
  {id:"margingate",x:130.5,y:34,ix:131.5,iy:35.5,tiles:rectTiles(128,33,132,34),
   name:"The Margin Causeway",label:"Examine the margin causeway gate",
   openFn:function(){return shoreUp("marginalia")},
   why:"Chart paper is pasted across the causeway gate, blank in the middle where a shore should be. Willa's hand: “Marginalia is annotated into the chart, not walked to before its verse. Answer the deep, captain. Then read the road.”",
   open:"The margin has filled itself in, in a careful hand. Marginalia stands north, annotated and inhabited, and the road walks to it."}
];
function assertGates4(){
  GATES4.forEach(function(g){
    var open=g.openFn();
    g.tiles.forEach(function(t){
      if(worldTiles[t[1]]&&worldTiles[t[1]][t[0]]!=null)
        worldSolid[t[1]][t[0]]=!open;
    });
  });
}
GATES4.forEach(function(g){
  staticInteract.push({map:"world",x:g.ix,y:g.iy,r:3.6,label:g.label,verb:"EXAMINE",
    fn:function(){
      showDialogue(g.name,[g.openFn()?g.open:g.why]);
      if(!g.openFn())SFX.deny();
    }});
});
assertGates4();

/* ---------- dressing: painted props, spread out ---------- */
var myProps4=[];
function addProp4(arr,obj){
  arr.push(obj);myProps4.push(obj);
  if(worldSolid[obj.y]&&worldSolid[obj.y][obj.x]!=null)worldSolid[obj.y][obj.x]=true;
}
function nearRoad4(x,y){
  for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++){
    var t=tileAt(x+dx,y+dy);
    if(t===T.DIRT||t===T.BRIDGE||t===T.DOCK||t===T.PLAZA)return true;
  }
  return false;
}
(function dressAurelith(){
  var x,y,h;
  for(y=104;y<122;y++)for(x=80;x<104;x++){
    if(!laid4[x+","+y])continue;
    var t=tileAt(x,y);
    if(t!==T.IGRASS||nearRoad4(x,y)||worldSolid[y][x])continue;
    if(dist(x,y,94,113)<8.5)continue;
    h=hash2(x*3.7,y*2.9);
    if(h<.05)addProp4(TREES,{x:x,y:y,pine:hash2(x,y)>.4,s:.9+hash2(x,y*3)*.35,aurel4:true});
    else if(h>.97)addProp4(ROCKS,{x:x,y:y,s:1+hash2(y*7,x)*.5,aurel4:true});
  }
  [[82,110],[86,116],[101,109],[103,117],[90,120],[98,107]].forEach(function(p){
    var spots=[p,[p[0]-2,p[1]],[p[0]+2,p[1]],[p[0],p[1]-2],[p[0],p[1]+2]];
    for(var i=0;i<spots.length;i++){
      var t=tileAt(spots[i][0],spots[i][1]);
      if(isSeaT(t)||t===T.DIRT||t===T.BRIDGE||t===T.DOCK)continue;
      if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
      addProp4(LAMPS,{x:spots[i][0],y:spots[i][1],aurel4:true});
      return;
    }
  });
})();
var SIGNS4=[
  {x:76,y:110,name:"Dawn Causeway Signpost",lines:["DAWN CAUSEWAY — MENDED","Aurelith east over the causeway, when the chimes stand aside. Inn and observatory north, provisions southeast, the Unstruck Belfry below the south chimes.","Iona's chalk: 'The Unheard first. Then dawn.'"]},
  {x:103,y:110,name:"East Channel Signpost",lines:["EAST CHANNEL — WASHED OUT","Galehaven lies east across the channel, charted and weathered. The causeway went out with the tide and the road crew hasn't mended it yet.","Maren's margin: 'Blank on the chart means not yet, captain. Not never.'"]},
  {x:130,y:64,name:"Listening Road Signpost",lines:["THE LISTENING ROAD","North: Vesperine, when its verse is answered. Beyond it Bloomfall, then Marginalia — road hamlets now, when the chart lets them rise.","A kettle mark is carved in the post. Rest stops earn it."]},
  {x:126,y:23,name:"Errata Causeway Signpost",lines:["ERRATA & REMAINDER — WASHED OUT","The Listening Road runs north past Marginalia in the margin, charted and waiting. The causeway is another matter.","Willa's hand: 'Next batch, captain. The road crew is annotating.'"]}
];
SIGNS4.forEach(function(s){
  var spots=[[s.x,s.y],[s.x-2,s.y],[s.x+2,s.y],[s.x,s.y-2],[s.x,s.y+2],[s.x-3,s.y],[s.x+3,s.y]];
  for(var i=0;i<spots.length;i++){
    var t=tileAt(spots[i][0],spots[i][1]);
    if(isSeaT(t)||t===T.DIRT||t===T.BRIDGE||t===T.DOCK)continue;
    if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
    s.x=spots[i][0];s.y=spots[i][1];s.cycle4=region4(s.x,s.y)||"road";
    SIGNS.push(s);myProps4.push(s);
    if(worldSolid[s.y])worldSolid[s.y][s.x]=true;
    return;
  }
});
/* old washed-out signs learn the mended roads */
SIGNS.forEach(function(s){
  if(s.name==="Aurelith Causeway Signpost")s.lines=[
    "DAWN CAUSEWAY — MENDED","Aurelith east over the causeway, when the chimes stand aside. The Listening Above holds its first light there — inn, observatory, provisions, and the Unstruck Belfry below.",
    "Maren's margin: 'Blank on the chart meant not yet, captain. Not never.'"];
  if(s.name==="South Causeway Signpost")s.lines=[
    "SOUTH CAUSEWAY — MENDED","Port Serein on the Saltglass Flats, south over the prism causeway when the light lets go. Aurelith east of Serein, over the dawn causeway when the chimes do."];
  if(s.name==="Aurelith Board")s.lines=[
    "AURELITH — THE LISTENING ABOVE, NINTH SHORE",
    "Inn and observatory north, provisions southeast, and the Unstruck Belfry below the south chimes. The dawn causeway walks west to Port Serein. Mind the order: tide, gale, below G, prism, above.",
    "— I. Vale, innkeeper. Visitors who can stand the first light get the good prices. Visitors who can't get broth."];
  if(s.name==="Vesperine Board")s.lines=[
    "VESPERINE — THE LISTENING BETWEEN, TENTH SHORE",
    "Selene's inn west, Noor's lamps east, Tam's provisions southeast, and the Unrung Vespers below. The Listening Road walks south to Kilnwatch and north to Bloomfall, when the verses let it.",
    "— S. Marr, innkeeper. Visitors who can stand the dusk get the good prices."];
  if(s.name==="Bloomfall Board")s.lines=[
    "BLOOMFALL — THE GROWING SHORE",
    "Hazel's inn west, the Tender's Loft east, Fennel's provisions southeast, and the Rootward Deep below the seed stones. The Listening Road walks south to Vesperine and north to Marginalia.",
    "— H. Lowen, innkeeper. Mind what you touch; it grows."];
  if(s.name==="Marginalia Board")s.lines=[
    "MARGINALIA — THE ANNOTATED SHORE",
    "The Postscript west, Willa's Charts east, Bram's provisions southeast, and the Margin Vault below. The Listening Road walks south to Bloomfall; Errata and Remainder wait north, washed out for now.",
    "— H. Fen, innkeeper. Read the margins, captain."];
});
/* the starry arch is deliberate wrongness, and the folk know it */
(function archLines(){
  var cass=npcNamed("Cassian Rue"),perr=npcNamed("Perrin Vale");
  if(cass&&cass.lines.length<4)cass.lines.push(
    "One arch on the chime green shows stars at noon. We do not repaint it, captain, and we do not explain it. The Listening Above keeps one window open on the night, the way the deep keeps one note below G. I chart around it. Politely.");
  if(perr&&perr.lines.length<4)perr.lines.push(
    "The arch by the chime green? Stars in it, even at breakfast. Iona says don't stare. Cassian says don't chart it. I say it's the Above listening back, and it has better manners than most guests.");
})();
staticInteract.push({map:"world",x:97.8,y:115.2,r:2.6,
  label:"Examine the starry arch",verb:"EXAMINE",fn:function(){
    showDialogue("The Starry Arch",[
      "A stone arch on the chime green, hung with glass chimes — and through it, unmistakably, a starry night sky. Noon stands on this side. Midnight stands on the other. Neither apologizes.",
      "Wren, quietly: “Listening Above, captain. It was never only listening. It's looking back, a little. Together, as always — and don't step through before breakfast.”"]);
    tone(1046,1.2,"sine",.08,1568);
  }});

/* rest stops on the new roads */
function restStop4(x,y,name,line){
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
restStop4(77.5,115.5,"the dawn causeway rest",
  "A roadside kettle west of the chime gate, kept by whoever passed last. West the prisms, east the first light, and the kettle exactly between, unimpressed by both.");
restStop4(130.5,65.5,"the Listening Road kettle",
  "A kettle at the foot of the Listening Road, north of Kilnwatch. Dusk, bloom and margin all walk past it eventually, when their verses let them.");
restStop4(101.5,118.5,"the east meadow bench",
  "A listening bench on Aurelith's east meadow, facing the belfry. The chimes hold the light in five notes, and the bench holds whoever sits down to hear it.");

/* road foes + treasure in the spread (appended indices) */
function cloneFoe4(kind,x,y,scale,map){
  var tpl=null;
  for(var i=0;i<enemies.length;i++){
    var e=enemies[i];
    if(e.kind===kind&&e.map==="world"&&e.homeX>-100){tpl=e;break}
  }
  if(!tpl)return null;
  var c=Object.assign({},tpl);
  c.map=map||"world";
  c.x=c.homeX=x+.5;c.y=c.homeY=y+.5;
  if(scale){c.scale=scale;c.maxHp=Math.round(tpl.maxHp*scale/(tpl.scale||1))}
  c.hp=c.maxHp;c.dead=0;c.state="idle";c.telegraph=0;c.lunge=0;c.flash=0;c.slowT=0;
  enemies.push(c);
  return c;
}
[["dawnclamp",102,117,1.2],["chimewraith",103,111,1.2],["cloudbrute",99,120,1.35],
 ["dawnclamp",83,117,1.15]
].forEach(function(f){cloneFoe4(f[0],f[1],f[2],f[3])});
addChest("world",103,119,{gold:300},"East meadow cache");
addChest("world",85,120,{item:"elixir",amount:1},"Dawn garden cache");
addPickup("cloudberry","world",101,116,2);
addPickup("cloudberry","world",89,120,2);
addPickup("potion","world",78,112,1);

/* ---------- Squall Caves, under Galehaven's south cliff ---------- */
MAPS.squall=makeCavern(40,28,
  [[17,23,6,4],[12,14,16,8],[3,7,10,8],[27,7,10,8],[15,2,10,7],
   [19,21,2,3],[7,12,2,5],[7,13,7,2],[31,12,2,5],[26,13,7,2],[19,8,2,7]],
  [[12,18,16,1,T.DWATER],[19,18,2,1,T.BRIDGE],[16,3,8,2,T.DWATER],[19,3,2,2,T.BRIDGE]],
  [[14,15],[25,15],[14,20],[25,20],[5,9],[10,9],[29,9],[34,9],[17,6],[22,6]]);
MAP_TORCHES.squall=[[18,24],[21,24],[13,15],[26,15],[13,20],[26,20],[4,8],[11,8],[28,8],[35,8],[16,3],[23,3]];
cloneFoe4("stormclamp",14,17,1.1,"squall");
cloneFoe4("galewing",30,11,1.15,"squall");
cloneFoe4("stormclamp",24,20,1.05,"squall");
cloneFoe4("galewing",20,10,1.15,"squall");
cloneFoe4("thunderbrute",21,13,1.3,"squall");
addChest("squall",19,5,{gold:220},"Squall cache");
addChest("squall",6,9,{item:"tonic",amount:2},"Salt-crusted chest");
addChest("squall",31,9,{gear:"tempestcharm"},"Storm-sealed coffer");
addPickup("potion","squall",34,13,1);
addPickup("shell","squall",17,24,1);
function enterSquall(){
  fadeSwap(function(){
    P.map="squall";P.x=20.5;P.y=25.6;P.dir="up";clickTarget=null;
    placeFollowers();
    if(!flag("squallCaves")){
      setFlag("squallCaves");gainXp(14,P.x,P.y);
      toast("THE SQUALL CAVES","Black water under Galehaven. The weather above you is already a rumor.",5600);
      if(L.playScene)setTimeout(function(){L.playScene([
        {who:"The Squall Caves",text:"A hall the storm carved and the tide keeps, kite strings humming somewhere above the rock in a key nobody tuned. The water stands still the way a room stands still when someone in it starts listening."},
        {who:"Wren Halloway",text:"Scout's report: it's damp, it's listening, and Sanna absolutely knew this was here. Together, as always. Mind the brute — it breathes like weather."}])},650);
    }else toast("The Squall Caves","The rock breathes in, slow and salt.");
    setMusicLevel(.42);updateObjective();
  });
}
function exitSquall(){
  fadeSwap(function(){
    P.map="world";P.x=135.5;P.y=120.6;P.dir="down";clickTarget=null;
    placeFollowers();toast("Back on the south cliff","Kite strings overhead, gulls unimpressed.");
    setMusicLevel(.66);updateObjective();
  });
}
function squallShortcut(){
  fadeSwap(function(){
    P.map="world";P.x=137.5;P.y=116.6;P.dir="down";clickTarget=null;
    placeFollowers();
    toast("Up the storm ladder","You surface by the storm tower, blinking like a mole with a chart.");
    setMusicLevel(.66);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:135.5,y:120.4,r:2.4,label:"Slip into the Squall Caves",verb:"ENTER",fn:enterSquall},
  {map:"squall",x:20.5,y:26.6,r:2.2,label:"Climb back to the south cliff",verb:"LEAVE",fn:exitSquall},
  {map:"squall",x:15.6,y:3.6,r:2.2,label:"Take the storm ladder up",verb:"CLIMB",fn:squallShortcut},
  {map:"squall",x:22.5,y:6.2,r:2.1,label:"Read the squall tablet",verb:"READ",fn:function(){
    if(!flag("squallTablet")){setFlag("squallTablet");gainXp(10,P.x,P.y)}
    showDialogue("The Squall Tablet",[
      "'WE KEPT THE KITES ABOVE AND LISTENED BELOW. THE ROCK IS HOLLOW THE WAY A BELL IS HOLLOW — IT IS MEANT TO SOUND.'",
      "'IF THE WATER IN THE CAVE STANDS STILL, LEAVE. IF IT HUMS, STAY A WHILE. IT IS ONLY PRACTISING.'",
      "Underneath, newer, in Sanna's hand: 'It hums in G down here too. Weather does that. — S.V.'"]);
  }});

/* ---------- HD drawing: buildings, trees, lamps, signs, crates ---------- */
var BUILDING_CELL4={
  "DAWN & DRIFT":["inn","DAWN & DRIFT","#7a4a1e",7.6,0],
  "AUREL OBSERVATORY":["observatory","AUREL OBSERVATORY","#463078",7.8,0],
  "RUTH'S PROVISIONS":["provisions","RUTH'S PROVISIONS","#7a2c44",7.0,0],
  "THE LAST LIGHT":["inn","THE LAST LIGHT","#3a2c5e",7.6,160],
  "NOOR'S LAMPS":["workshop","NOOR'S LAMPS","#2e4466",6.8,160],
  "TAM'S PROVISIONS":["provisions","TAM'S PROVISIONS","#4a3a6e",7.0,160],
  "THE FIFTH VERSE":["inn","THE FIFTH VERSE","#2e5a44",7.6,55],
  "THE TENDER'S LOFT":["observatory","THE TENDER'S LOFT","#3a6e2e",7.8,55],
  "FENNEL'S PROVISIONS":["provisions","FENNEL'S PROVISIONS","#2e6e5a",7.0,55],
  "THE POSTSCRIPT":["inn","THE POSTSCRIPT","#3a3a5e",7.6,-25],
  "WILLA'S CHARTS":["observatory","WILLA'S CHARTS","#1f5e6e",7.8,-25],
  "BRAM'S PROVISIONS":["provisions","BRAM'S PROVISIONS","#5e4630",7.0,-25]
};
var _drawBuilding4=drawBuilding;
drawBuilding=function(b,t){
  var def=BUILDING_CELL4[b.sign];
  if(!def){_drawBuilding4(b,t);return}
  var brg=region4(b.x+b.w/2,b.y+b.h);
  if(brg&&!regionUp(brg))return;
  var cx=b.x+b.w/2,baseY=b.y+b.h+.95;
  ell(cx*TILE,(baseY-.1)*TILE,(b.w+2.6)*TILE*.46,15,"rgba(24,44,64,.30)");
  var alpha=behind(cx,baseY,4.6)?.45:1;
  if(!drawCell(APROP[def[0]],cx,baseY,def[3],{alpha:alpha,hue:def[4]}))return;
  if(alpha<1)return;
  glow(def[4]===160?"dusk":def[4]===55?"bloom":def[4]===-25?"ink":"dawn",
    (cx+1.6)*TILE,(baseY-2.4)*TILE,64,.42+.12*Math.sin(t*8+cx));
  plaque(cx*TILE,baseY*TILE,def[1],def[2]);
};
var _drawTree4=drawTree;
drawTree=function(tr,t){
  var rg=region4(tr.x,tr.y);
  if(!rg||!regionUp(rg)){_drawTree4(tr,t);return}
  shadow(tr.x+.5,tr.y+1.02,.78*tr.s);
  var sway=Math.sin(t*1.6+tr.x*1.7)*.01;
  drawCell(hash2(tr.x,tr.y)>.45?APROP.cloudberry:APROP.pine,
    tr.x+.5,tr.y+1.06,3.15*tr.s,
    {rot:sway,flip:hash2(tr.x,tr.y)>.5,hue:HUE4[rg]});
};
var _drawPalm4=drawPalm;
drawPalm=function(p,t){
  var rg=region4(p.x,p.y);
  if(!rg||!regionUp(rg)){_drawPalm4(p,t);return}
  shadow(p.x+.5,p.y+1.02,.7);
  drawCell(APROP.cloudberry,p.x+.5,p.y+1.06,3.0,{hue:HUE4[rg]});
};
var _drawLamp4=drawLamp;
drawLamp=function(l,t){
  var rg=region4(l.x,l.y);
  if(!rg||!regionUp(rg)){_drawLamp4(l,t);return}
  var x=(l.x+.5)*TILE,y=(l.y+1)*TILE;
  glow(GLOW4[rg],x,y-72,56,.6+.08*Math.sin(t*7+l.x*3+l.y));
  ell(x,y+2,13,5,"rgba(24,44,64,.30)");
  drawCell(APROP.sign,l.x+.5,l.y+1.04,2.4,{flip:hash2(l.x,l.y)>.5,hue:HUE4[rg]});
  circ(x,y-74,5,"#ffe9a8");
};
var _drawSign4=drawSign;
drawSign=function(s){
  var rg=region4(s.x,s.y);
  if(!rg||!regionUp(rg)||/board/i.test(s.name||"")){_drawSign4(s);return}
  shadow(s.x+.5,s.y+1.02,.42);
  drawCell(APROP.sign,s.x+.5,s.y+1.05,2.2,{flip:hash2(s.x,s.y)>.5,hue:HUE4[rg]});
};
var _crateProp4=window.__crateProp,_rockProp4=window.__rockProp;
window.__crateProp=function(c){
  var rg=region4(c.x,c.y);
  if(rg&&regionUp(rg)){
    shadow(c.x+.5,c.y+1.02,.5);
    drawCell(APROP.crates,c.x+.5,c.y+1.06,1.9,{flip:hash2(c.x,c.y)>.5,hue:HUE4[rg]});
    return true;
  }
  return _crateProp4?_crateProp4(c):false;
};
window.__rockProp=function(r){
  var rg=region4(r.x,r.y);
  if(rg&&regionUp(rg)){
    shadow(r.x+.5,r.y+1.02,.62*r.s);
    drawCell(APROP.pine,r.x+.5,r.y+1.06,1.7*r.s,
      {flip:hash2(r.x,r.y)>.5,alpha:.96,hue:HUE4[rg]});
    return true;
  }
  return _rockProp4?_rockProp4(r):false;
};
/* spread: thin the inherited Aurelith forest so the town can breathe */
TREES.forEach(function(tr){
  if(region4(tr.x,tr.y)!=="aurel"||tr.aurel4)return;
  var inTown=dist(tr.x,tr.y,94,113)<9;
  if(inTown||hash2(tr.x*1.37,tr.y*2.71)<.42){
    if(worldSolid[tr.y])worldSolid[tr.y][tr.x]=false;
    tr.x-=1000;tr.y-=1000;
  }
});
[LAMPS,SIGNS,CRATES,TREES,PALMS,ROCKS].forEach(function(arr){
  arr.forEach(function(o){
    if(o.x<-100||region4(o.x,o.y)!=="aurel")return;
    if(isSeaT(tileAt(o.x,o.y))){o.x-=1000;o.y-=1000}
  });
});
TREES.forEach(function(tr){if(region4(tr.x,tr.y)==="aurel")delete tr.aurel});
ROCKS.forEach(function(r){if(region4(r.x,r.y)==="aurel")delete r.aurel});

/* dressing list: belfry, starry arch, fountain, workshop, hamlet hearts */
var DRESS4=[
  ["belfry",94.5,120.4,9.5,"aurel"],
  ["arch",97.8,115.0,4.8,"aurel"],
  ["fountain",90.5,115.0,3.6,"aurel"],
  ["workshop",86.8,119.6,5.6,"aurel"],
  ["bench",101.5,113.0,2.6,"aurel"],
  ["stall",85.8,116.0,3.4,"aurel"],
  ["umbrella",84.8,110.0,2.8,"aurel"],
  ["reliquary",94.5,111.4,2.2,"aurel"],
  ["arch",134.5,59.4,4.4,"vesp"],
  ["bench",130.5,57.4,2.6,"vesp"],
  ["fountain",138.5,56.4,3.2,"vesp"],
  ["arch",132.5,45.4,4.4,"bloom"],
  ["bench",128.5,43.4,2.6,"bloom"],
  ["fountain",136.5,40.4,3.2,"bloom"],
  ["arch",129.5,31.4,4.4,"marg"],
  ["bench",125.5,29.4,2.6,"marg"],
  ["fountain",133.5,27.4,3.2,"marg"],
  /* painted beach umbrellas where the old flat ones stood */
  ["umbrella",38.5,52.6,2.8,"beach"],
  ["umbrella",52.5,53.4,2.8,"beach"],
  ["umbrella",58.5,118.6,2.8,"beach"],
  /* Squall Caves mouth on Galehaven's south cliff */
  ["arch",135.5,120.2,4.6,"squall"]
];
var _extraProps4=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraProps4)_extraProps4(add,vis,t);
  if(P.map!=="world")return;
  DRESS4.forEach(function(p){
    if(p[4]!=="beach"&&p[4]!=="squall"&&!regionUp(p[4]))return;
    if(!vis(p[1],p[2]))return;
    add(p[2],function(){
      shadow(p[1],p[2]+.04,p[3]*.36);
      var hue=p[4]==="squall"?-40:HUE4[p[4]]||0;
      var isTower=p[0]==="belfry";
      var alpha=(isTower&&behind(p[1],p[2],3.6))?.45:1;
      drawCell(APROP[p[0]],p[1],p[2]+.05,p[3],
        {alpha:alpha,hue:hue,flip:hash2(p[1],p[2])>.5&&!isTower&&p[0]!=="arch"});
      if(p[0]==="arch")
        glow(p[4]==="aurel"?"dusk":"teal",p[1]*TILE,(p[2]-2.2)*TILE,66,
          .5+.16*Math.sin(t*2.4+p[1]));
      if(p[0]==="belfry"&&alpha===1)
        glow("dawn",p[1]*TILE,(p[2]-6.2)*TILE,62,.5+.2*Math.sin(t*2.2));
      if(p[0]==="reliquary")
        glow("dawn",p[1]*TILE,(p[2]-1.6)*TILE,54,
          flag("aboveBoss")?.65+.15*Math.sin(t*2.6):.3);
      if(p[0]==="fountain")
        glow("teal",p[1]*TILE,(p[2]-1.4)*TILE,48,.4+.12*Math.sin(t*3+p[1]));
    });
  });
  /* gate posts + the wall itself, painted */
  GATES4.forEach(function(g){
    if(!vis(g.x,g.y))return;
    add(g.y+1.2,function(){
      var open=g.openFn();
      var rg=g.id==="dawngate"?"aurel":g.id==="duskgate"?"vesp":
             g.id==="bloomgate"?"bloom":"marg";
      shadow(g.x,g.y+1.24,1.4);
      drawCell(APROP.sign,g.x-1.8,g.y+1.3,3.0,{hue:HUE4[rg]});
      drawCell(APROP.sign,g.x+1.8,g.y+1.3,3.0,{flip:true,hue:HUE4[rg]});
      if(!open){
        drawCell(APROP.arch,g.x,g.y+1.3,3.8,{alpha:.97,hue:HUE4[rg]});
        glow(GLOW4[rg],g.x*TILE,(g.y-.8)*TILE,66,.55+.14*Math.sin(t*2.4));
      }else glow(GLOW4[rg],g.x*TILE,(g.y-.4)*TILE,54,.5+.1*Math.sin(t*7));
    });
  });
};
/* painted regatta buoy (hook in the sailing overlay) */
window.__paintedBuoy=function(bx,by,t,next,done){
  if(!ready(imgs.props))return false;
  if(next)glow("warm",bx,by-26,80,.55+.15*Math.sin(t*3));
  var h=2.3*TILE;
  ctx.save();
  ctx.translate(bx,by+12);
  ctx.rotate(Math.sin(t*1.7+bx)*.05);
  if(done)ctx.filter="hue-rotate(70deg) saturate(1.1)";
  else if(next)ctx.filter="hue-rotate(-30deg) saturate(1.15)";
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(cachedCell(imgs.props,APROP.buoy[0]*320,APROP.buoy[1]*320,320,320,h,h),
    -h/2,-h*(312/320),h,h);
  ctx.restore();
  return true;
};

/* dawn + hamlet ground tints, baked per chunk over the painted ground */
var tintCache4={};
function tintChunk4(cx,cy){
  var key=cx+":"+cy;
  if(tintCache4[key])return tintCache4[key];
  var c=document.createElement("canvas");c.width=c.height=8*48;
  var g=c.getContext("2d"),any=false;
  for(var ly=0;ly<8;ly++)for(var lx=0;lx<8;lx++){
    var tx=cx*8+lx,ty=cy*8+ly;
    var rg=region4(tx,ty);if(!rg)continue;
    var t=tileAt(tx,ty);
    if(isSeaT(t)||t===T.DOCK||t===T.PLAZA||t===T.PATH)continue;
    var col=null;
    if(rg==="aurel")col=t===T.DIRT||t===T.BRIDGE?"rgba(240,214,170,.5)":
      t===T.ISAND?"rgba(252,236,200,.5)":"rgba(190,220,140,.34)";
    else if(rg==="vesp")col=t===T.DIRT||t===T.BRIDGE?"rgba(150,140,190,.5)":
      t===T.ISAND?"rgba(200,190,225,.45)":"rgba(110,120,180,.4)";
    else if(rg==="bloom")col=t===T.DIRT||t===T.BRIDGE?"rgba(220,200,160,.45)":
      t===T.ISAND?"rgba(245,235,200,.45)":"rgba(130,200,120,.36)";
    else col=t===T.DIRT||t===T.BRIDGE?"rgba(200,190,175,.5)":
      t===T.ISAND?"rgba(235,230,215,.5)":"rgba(150,180,175,.36)";
    g.fillStyle=col;
    g.beginPath();g.ellipse(lx*48+24,ly*48+24,37,37,0,0,6.283);g.fill();
    g.fillStyle="rgba(255,255,255,.04)";
    g.beginPath();
    g.ellipse(lx*48+24,ly*48+26,34,24,hash2(tx,ty)*.6,0,6.283);
    g.fill();
    for(var i=0;i<7;i++){
      var hx=lx*48+hash2(tx*7+i,ty)*44+2,hy=ly*48+hash2(tx,ty*7+i)*44+2;
      g.fillStyle=rg==="aurel"?(i%3?"rgba(120,170,90,.5)":"rgba(255,190,210,.6)"):
        rg==="vesp"?(i%3?"rgba(90,90,150,.5)":"rgba(255,220,160,.55)"):
        rg==="bloom"?(i%3?"rgba(90,160,90,.5)":"rgba(255,170,200,.6)"):
        (i%3?"rgba(110,150,145,.5)":"rgba(240,235,220,.6)");
      g.beginPath();g.ellipse(hx,hy,6,2.6,0,0,6.283);g.fill();
    }
    any=true;
  }
  tintCache4[key]=any?c:null;
  return tintCache4[key];
}
var _groundChunks4=window.__groundChunks;
if(_groundChunks4){
  window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
    _groundChunks4(t,tx0,tx1,ty0,ty1);
    if(P.map!=="world")return;
    var cx0=Math.max(0,Math.floor(tx0/8)),cx1=Math.min(27,Math.floor(tx1/8));
    var cy0=Math.max(0,Math.floor(ty0/8)),cy1=Math.min(15,Math.floor(ty1/8));
    for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
      if(cx<9&&cy<12)continue;
      var ov=tintChunk4(cx,cy);
      if(ov)ctx.drawImage(ov,cx*8*TILE,cy*8*TILE,8*TILE+.6,8*TILE+.6);
    }
  };
}

/* ---------- painted folk ---------- */
var folkLook4=new Map();
function mapFolk(name,x,y,sheet,row){
  var n=npcs.filter(function(o){
    return o.name===name})[0]; /* name-only: verse folk park at x-1000 until risen */
  if(n)folkLook4.set(n.look,[sheet,row]);
}
mapFolk("Iona Vale",91,111,"folkA",0);
mapFolk("Cassian Rue",99,111,"folkA",1);
mapFolk("Ruth Calder",99,118,"folkA",2);
mapFolk("Jonah Bright",84,111,"folkA",3);
mapFolk("Perrin Vale",94,112,"folkA",4);
mapFolk("Selene Marr",131,55,"folkA",5);
mapFolk("Noor Quill",140,55,"folkA",6);
mapFolk("Tam Rook",140,57,"folkA",7);
mapFolk("Juno Marr",134,56,"folkS",3);
mapFolk("Corin Ashdown",127,58,"folkS",7);
mapFolk("Hazel Lowen",129,40,"folkB",0);
mapFolk("Juniper Solace",138,40,"folkB",1);
mapFolk("Fennel Marsh",136.5,42.5,"folkB",2);
mapFolk("Petal Lowen",132,41.5,"folkB",3);
mapFolk("Hollis Fen",125,25,"folkB",4);
mapFolk("Willa Sorn",136,25,"folkB",5);
mapFolk("Bram Tallow",136,28,"folkB",6);
mapFolk("Rue Fen",129,28,"folkB",7);
var _drawPerson4=drawPerson;
drawPerson=function(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  var def=folkLook4.get(look);
  if(!def){_drawPerson4(x,y,look,dir,walkPh,moving,opts);return}
  var im=imgs[def[0]];
  if(!ready(im)){shadow(x,y+.12,.44);return}
  var now=performance.now()/1000;
  var h=2.34*TILE,w=h,cx=x*TILE,feet=y*TILE+5;
  shadow(x,y+.12,.44);
  var col=dir==="down"?0:dir==="up"?3:dir==="left"?2:1;
  var bob=moving?Math.abs(Math.sin(walkPh*2.6))*.05*TILE
                :Math.sin(now*1.8+x*2.1)*.012*TILE;
  ctx.save();
  ctx.translate(cx,feet-bob);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(cachedCell(im,col*256,def[1]*256,256,256,w,h),-w/2,-h*(250/256),w,h);
  ctx.restore();
  if(opts.flash){
    ctx.fillStyle="rgba(255,90,70,.38)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.46,w*.30,h*.46,0,0,6.283);ctx.fill();
  }
};

/* ---------- dedicated south + dawn foes (no tinted east rows) ---------- */
var FOE4={stormclamp:[0,0],galewing:[1,0],thunderbrute:[2,0],
  tempestwarden:[2,0],courtclamp:[3,0],bannerwraith:[4,0],
  heraldbrute:[5,0],drownedherald:[5,0],glassclamp:[6,0],
  miragewraith:[7,0],miragewarden:[7,0],spirebrute:[8,0],
  dawnclamp:[9,0],chimewraith:[10,0],cloudbrute:[11,0],
  firstlistener:[10,0],
  duskclamp:[9,130],vesperwraith:[10,140],mirrorbrute:[11,60],
  betweenlistener:[10,140],marginclamp:[6,40],inkwraith:[7,80],
  palimpsestbrute:[8,30],redactor:[7,60],seedclamp:[9,70],
  bloomwraith:[10,-60],bloombrute:[11,50],tender:[10,-40]};
var foeTintCache4={};
function tintedFoeRow4(row,hue){
  if(!hue)return imgs.foes;
  var key=row+":"+hue;
  if(foeTintCache4[key])return foeTintCache4[key];
  if(!ready(imgs.foes))return null;
  var c=document.createElement("canvas");c.width=1024;c.height=256;
  var g=c.getContext("2d");
  g.filter="hue-rotate("+hue+"deg) saturate(1.12)";
  g.drawImage(imgs.foes,0,row*256,1024,256,0,0,1024,256);
  foeTintCache4[key]=c;
  return c;
}
function drawFoe4(e,t){
  var def=FOE4[e.kind];
  if(!def)return false;
  var sheet=tintedFoeRow4(def[0],def[1]);
  if(!sheet||!ready(imgs.foes)){
    ell(e.x*TILE,e.y*TILE+12,24*e.scale,7*e.scale,"rgba(8,34,44,.4)");
    return true;
  }
  var boss=/warden|herald|listener|redactor|tender/.test(e.kind)&&e.scale>1.8;
  var big=boss?1.55:1;
  var cx=e.x*TILE;
  var hover=/wing|wraith|warden|herald|listener|redactor|tender/.test(e.kind)?
    Math.sin(t*2.4+e.t)*4.5-8:0;
  var feet=e.y*TILE+10+hover;
  ell(cx,e.y*TILE+12,26*e.scale*big,7*e.scale,"rgba(8,34,44,.4)");
  glow(/glass|mirage|spire|margin|ink|palimpsest|redactor/.test(e.kind)?"ink":
       /court|banner|herald|dusk|vesper|between|mirror/.test(e.kind)?"dusk":
       /seed|bloom|tender/.test(e.kind)?"bloom":
       /dawn|chime|cloud|firstlistener/.test(e.kind)?"dawn":"teal",
       cx,feet-50*e.scale*big,56*e.scale*big,.32);
  var col=e.flash>0?3:(e.telegraph>0||e.lunge>0)?2:
    (e.moving?1+Math.floor(t*5+e.t)%2:Math.floor(t*1.6+e.t)%2);
  var h=2.15*e.scale*big*TILE,w=h*1.12;
  var sy=def[1]?0:def[0]*256;
  ctx.save();
  ctx.translate(cx,feet);
  if(e.dir==="right")ctx.scale(-1,1);
  if(e.flash>0)ctx.globalAlpha=.78;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(cachedCell(sheet,col*256,sy,256,256,w,h),-w/2,-h,w,h);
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
var _drawTideclamp4=drawTideclamp,_drawWraith4=drawWraith;
drawTideclamp=function(e,t){if(drawFoe4(e,t))return;_drawTideclamp4(e,t)};
drawWraith=function(e,t){if(drawFoe4(e,t))return;_drawWraith4(e,t)};

/* ---------- painted menu icons ---------- */
var style4=document.createElement("style");
style4.textContent=".paintIcon2{display:block;width:38px;height:38px;"+
  "background-image:url(assets/painted-icons-hd.webp);background-size:300% 300%;"+
  "background-repeat:no-repeat}";
document.head.appendChild(style4);
var ICON4={sword:[0,0],armor:[1,0],charm:[2,0],orb:[0,1],moon:[1,1],
  meal:[2,1],fish:[0,2],rod:[1,2],ship:[2,2]};
var _iconSVG4=iconSVG;
iconSVG=function(kind,color){
  var cell=ICON4[kind];
  if(!cell)return _iconSVG4(kind,color);
  return '<span class="paintIcon2" aria-hidden="true" style="background-position:'+
    (cell[0]*50)+'% '+(cell[1]*50)+'%"></span>';
};

/* ---------- sailing-dialogue sweep (dawn + Listening Road) ---------- */
var SWEEP4=[
  [/above-current/g,"dawn causeway"],
  [/Above-current/g,"Dawn causeway"],
  [/dusk current/g,"dusk causeway"],
  [/Dusk current/g,"Dusk causeway"],
  [/ink-current/g,"margin causeway"],
  [/correction-current/g,"margin causeway"],
  [/Made port at <b>Aurelith, the Listening Above<\/b>/g,"Walked into <b>Aurelith, the Listening Above</b>"],
  [/Aurelith dock/g,"Aurelith quay"],
  [/Vesperine dock/g,"Vesperine quay"],
  [/Bloomfall dock/g,"Bloomfall quay"],
  [/Marginalia dock/g,"Marginalia quay"]
];
function sweepText4(s){
  if(typeof s!=="string")return s;
  for(var i=0;i<SWEEP4.length;i++)s=s.replace(SWEEP4[i][0],SWEEP4[i][1]);
  return s;
}
npcs.forEach(function(n){
  if(!region4(n.x,n.y))return;
  if(n.lines)n.lines=n.lines.map(sweepText4);
  if(n.role)n.role=sweepText4(n.role);
});
SIGNS.forEach(function(s){if(s.lines)s.lines=s.lines.map(sweepText4)});
var _showDialogue4=showDialogue;
showDialogue=function(name,lines,onDone){
  _showDialogue4(sweepText4(name),(lines||[]).map(sweepText4),onDone);
};
if(L.playScene){
  var _playScene4=L.playScene;
  L.playScene=function(lines,onDone){
    var mapped=(lines||[]).map(function(l){
      var c=Object.assign({},l);
      if(c.text)c.text=sweepText4(c.text);
      if(c.choice)c.choice=c.choice.map(function(ch){
        var cc=Object.assign({},ch);
        if(cc.label)cc.label=sweepText4(cc.label);
        if(cc.reply)cc.reply=cc.reply.map(sweepText4);
        if(cc.effect){
          var eff=cc.effect;
          cc.effect=function(){
            var r=eff();
            return r&&r.length?r.map(sweepText4):r;
          };
        }
        return cc;
      });
      return c;
    });
    _playScene4(mapped,onDone);
  };
}

/* ---------- chart, objective, labels ---------- */
if(L.chartDests){
  L.chartDests.forEach(function(d){
    if(d.id==="aurelith"){
      d.gate="Dawn causeway east from Port Serein — mended, chimes permitting";
      d.desc="Aurelith, the Listening Above, the ninth shore: Iona's inn holding the sunrise, Cassian's observatory, Ruth's provisions, the starry arch, and the Unstruck Belfry below the south chimes.";
      d.rx=16;d.ry=9;
    }
    if(d.id==="vesperine"){
      d.gate="Listening Road north from Kilnwatch — when its verse is answered";
      d.desc="Vesperine, the Listening Between: lamp terraces, Selene's inn, Noor's lamps, and the Unrung Vespers below. A road hamlet now, first on the Listening Road.";
    }
    if(d.id==="bloomfall"){
      d.gate="Listening Road north from Vesperine — when its verse is answered";
      d.desc="Bloomfall, the growing shore: Hazel's inn, the Tender's Loft, seedbeds, and the Rootward Deep below. A road hamlet on the Listening Road.";
    }
    if(d.id==="marginalia"){
      d.gate="Listening Road north from Bloomfall — when its verse is answered";
      d.desc="Marginalia, the annotated shore: the Postscript, Willa's Charts, and the Margin Vault below. A road hamlet; Errata and Remainder wait north, washed out.";
    }
  });
}
var _updateObjective4=updateObjective;
updateObjective=function(){
  _updateObjective4();
  if(P.map==="squall")
    setObjective("The <b>Squall Caves</b>: black water under Galehaven, a storm tablet, and a ladder up by the storm tower. Mind the brute — it breathes like weather.");
  else if(P.map==="belfry"&&flag("chimesDone")&&!flag("aboveBoss"))
    setObjective("The <b>First Listener</b> stands in the dawn. Stand true, captain — tide, gale, below G, prism, above.");
  else if(flag("aboveVisited")&&!flag("chimesDone")&&P.map!=="belfry")
    setObjective("<b>Aurelith:</b> gear and grub ashore, then the <b>Unstruck Belfry</b> below the south chimes — tide, gale, below G, prism, above. Eat before the dungeon.");
  else if(flag("unheardBoss")&&!flag("aboveVisited"))
    setObjective("The chimes have charted the <b>dawn causeway</b>: <b>Aurelith, the Listening Above</b> lies east from Port Serein. Press <b>C</b> for the great chart.");
};
var _updatePrompt4=updatePrompt;
updatePrompt=function(){
  _updatePrompt4();
  if(P.map==="squall"){
    if(lastLabel!=="The Squall Caves"){
      lastLabel="The Squall Caves";
      if($("location"))$("location").textContent=lastLabel;
    }
    return;
  }
  if(P.map!=="world"||P.mode!=="foot"||!P.started)return;
  var label=null;
  if(dist(P.x,P.y,94,113)<17)
    label=dist(P.x,P.y,94,113)<9?"Aurelith":
      dist(P.x,P.y,81,113)<6?"The Dawn Causeway":"Dawn Meadow";
  else if(dist(P.x,P.y,134,55)<13&&shoreUp("vesperine"))
    label=dist(P.x,P.y,134,55)<8?"Vesperine":"The Listening Road";
  else if(dist(P.x,P.y,132,41)<13&&shoreUp("bloomfall"))
    label=dist(P.x,P.y,132,41)<8?"Bloomfall":"The Listening Road";
  else if(dist(P.x,P.y,129,27)<13&&shoreUp("marginalia"))
    label=dist(P.x,P.y,129,27)<8?"Marginalia":"The Listening Road";
  else if(P.x>126&&P.x<140&&P.y>58&&P.y<66)label="The Listening Road";
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};

/* ---------- cutscene beats: Aurelith + hamlet arrivals ---------- */
function play4(id,steps,onDone){
  if(L.cutscenes&&L.cutscenes.play)
    return L.cutscenes.play(id,steps,onDone||function(){placeFollowers();updateObjective()},
      function(){placeFollowers()});
  return false;
}
function aurelArrival(){
  if(flag("aboveVisited"))return;
  setFlag("aboveVisited");gainXp(32,P.x,P.y);
  toast("AURELITH — NINTH SHORE","An inn, an observatory, provisions, and the Unstruck Belfry below.",6200);
  var px=P.x,py=P.y;
  play4("aurelith-arrival",[
    {cam:[94,112],wait:.9},
    {fn:function(){
      var iona=npcNamed("Iona Vale");if(iona){iona.x=91;iona.y=112;iona.dir="down"}
      wrenNPC.x=px+1.6;wrenNPC.y=py+.4;wrenNPC.dir="down";
    },emote:["wren","bang"]},
    {move:["Iona Vale",[[91,113.5],[px+2.6,py+.8]]],speed:2.6},
    {face:["Iona Vale","left"],emote:["Iona Vale","note"]},
    {say:{who:"Iona Vale",text:"Iona Vale. I keep the inn, the road ledger, and the sunrise, in that order of difficulty. Five cups, captain — I count crews the way Odile counts glasses. You walked the dawn causeway. The chimes let you. They don't let everyone."}},
    {say:{who:"Wren Halloway",text:"Nine shores, captain. Nine. Dawn meadow, glass chimes holding the light in five notes, cloudberries on the garden wall — and one arch over there showing stars at noon, because this shore was getting predictable. Together, as always. Eat before the dungeon; this shore's rule travels at sunrise."}},
    {say:{who:"You",text:"First light stands in the meadow like it is waiting to be introduced, and below the south chimes a door has been knocked on, politely, for three hundred years.",choice:[
      {label:"“Tide, gale, below G, prism, above.”",effect:function(){aff("Wren Halloway",1);
        return["“Azure, green, violet, bright, gold,” Iona finishes, raising her cup to the chimes. “Perrin sings it to the gulls. When all five stand true, something below stands up. Eat first, captain.”"]}},
      {label:"“Together, as always.”",effect:function(){aff("Wren Halloway",2);
        return["Wren shades her eyes against the first light and bumps your shoulder with hers. “Together,” she says. “Even into the dawn. Especially into the dawn. And when this is done, captain — breakfast. Properly. You and me and no chimes.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
function hamletArrival(id,visited,xp,toastTitle,toastSub,innkeeper,lines){
  if(flag(visited))return;
  setFlag(visited);gainXp(xp,P.x,P.y);
  toast(toastTitle,toastSub,6200);
  var px=P.x,py=P.y;
  play4(id+"-arrival",[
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
        return["Wren bumps your shoulder with hers, hard enough to count as punctuation. “Together,” she agrees. “Even up the Listening Road. Especially up it — someone has to keep the kettle honest.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ]);
}
function triggerCheck4(){
  if(!P.started||P.mode!=="foot"||uiOpen)return;
  if(L.cutscenes&&L.cutscenes.state().active)return;
  if(P.map!=="world")return;
  if(!flag("aboveVisited")&&aurelOpen()&&dist(P.x,P.y,94,113)<13){aurelArrival();return}
  if(!flag("vesperVisited")&&shoreUp("vesperine")&&dist(P.x,P.y,134,55)<12){
    hamletArrival("vesperine","vesperVisited",24,
      "VESPERINE — THE LISTENING BETWEEN","Lamp terraces, an inn, and the Unrung Vespers below.",
      "Selene Marr",[
      "Selene Marr. I keep the inn, the road ledger, and the last light, in that order of difficulty. You walked the Listening Road, captain — dusk lamps and all. The shore rose for your verse; the road just kept the appointment.",
      "Scout's report: lamp terraces, mirror pools, and below us the Unrung Vespers arguing in six lamps. Together, as always. Eat before the dungeon — dusk rules travel too.",
      "Dusk stands on the terraces like a held note, and every lamp in Vesperine is lit against a dark that seems to be listening back.",
      "“Six lamps, then.”",
      "“Six lamps,” Selene agrees, raising her cup to the terraces. “Ring them arguing and the Between stands up. Eat first, captain.”"]);
    return;
  }
  if(!flag("bloomfallVisited")&&shoreUp("bloomfall")&&dist(P.x,P.y,132,41)<12){
    hamletArrival("bloomfall","bloomfallVisited",26,
      "BLOOMFALL — THE GROWING SHORE","Seedbeds, an inn, and the Rootward Deep below.",
      "Hazel Lowen",[
      "Hazel Lowen. I keep the inn, the road ledger, and the fifth verse, in that order of difficulty. You walked up the Listening Road through my seedbeds, captain, and nothing grew over your boots. That's manners, here.",
      "Scout's report: everything blooms, including, briefly, my satchel strap. Below the seed stones, the Rootward Deep. Together, as always — and mind what you touch. It grows.",
      "Blossom drifts over the road hamlet like slow weather, and the seedbeds lean, very slightly, toward the sound of your boots.",
      "“Touch one, grow its neighbors.”",
      "“That's the rule below,” Hazel says, pleased. “The Tender keeps it. Eat first, captain — growing is hungry work.”"]);
    return;
  }
  if(!flag("marginVisited")&&shoreUp("marginalia")&&dist(P.x,P.y,129,27)<12){
    hamletArrival("marginalia","marginVisited",28,
      "MARGINALIA — THE ANNOTATED SHORE","Charts, an inn, and the Margin Vault below.",
      "Hollis Fen",[
      "Hollis Fen. I keep the inn, the road ledger, and the postscript, in that order of difficulty. You walked the Listening Road into the margin, captain. Willa has already annotated your arrival. Twice.",
      "Scout's report: chart paper, pencil shavings, and below us the Margin Vault, where the Redactor keeps the order. Together, as always. Read the margins; eat before the dungeon.",
      "Notes are pinned to every post in Marginalia, and the newest one, in a careful hand, already describes this exact moment — kindly.",
      "“Annotate us kindly, then.”",
      "“Already done,” Hollis says, raising his cup. “Errata and Remainder wait north, washed out for now. The road crew is annotating. Eat first, captain.”"]);
    return;
  }
}

/* ---------- save migration + re-assert ---------- */
function reassert4(){
  var gen=window.__shoreSyncGen||0;
  reassert4._n=(reassert4._n||0)+1;
  if(reassert4._gen===gen&&reassert4._n%12!==0){assertGates4();return}
  reassert4._gen=gen;
  for(var k in laid4){
    var p=k.split(","),x=+p[0],y=+p[1],rec=laid4[k];
    var cur=tileAt(x,y);
    if(!isSeaT(rec.t)&&isSeaT(cur)){
      worldTiles[y][x]=rec.t;worldSolid[y][x]=rec.s;
    }
  }
  myProps4.forEach(function(o){
    if(o.x<-100)return;
    var rg=region4(o.x,o.y);
    var solid=rg?regionUp(rg):true;
    if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null)worldSolid[o.y][o.x]=solid;
  });
  assertGates4();
}
if(typeof L.loadSaveCode==="function"){
  var _loadSave4=L.loadSaveCode;
  L.loadSaveCode=function(code){
    var want=null;
    try{
      var parts=String(code||"").trim().split(".");
      if(parts.length===3&&parts[0]==="LEV2"){
        var data=JSON.parse((L.decodeSaveBody||function(s){return decodeURIComponent(escape(atob(s)))})(parts[1]));
        if(data&&data.P)want={x:Number(data.P.x),y:Number(data.P.y),map:data.P.map};
      }
    }catch(e){}
    var ok=_loadSave4(code);
    if(!ok)return ok;
    reassert4();
    if(want&&want.map==="squall"){
      P.map="squall";P.mode="foot";P.x=want.x;P.y=want.y;
      placeFollowers();cam.x=P.x*TILE;cam.y=P.y*TILE;
    }else if(want&&want.map==="world"&&region4(want.x,want.y)&&
       !isSeaT(tileAt(Math.floor(want.x),Math.floor(want.y)))&&
       !worldSolid[Math.floor(want.y)][Math.floor(want.x)]){
      P.map="world";P.mode="foot";P.x=want.x;P.y=want.y;
      placeFollowers();cam.x=P.x*TILE;cam.y=P.y*TILE;
    }
    if(P.map==="world"&&region4(P.x,P.y)&&
       isSeaT(tileAt(Math.floor(P.x),Math.floor(P.y)))){
      var gates=[[77.5,113.5],[131.5,64.5],[45.5,33.5]];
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
/* shore rise/sink diffs were recorded before the causeways were laid;
   where cycle-4 geography stands, the road wins and the diff lets go —
   otherwise sync and reassert flip the same tiles forever and the
   ground chunks rebuild every frame */
if(window.__shoreDiffs){
  Object.keys(window.__shoreDiffs).forEach(function(id){
    window.__shoreDiffs[id]=window.__shoreDiffs[id].filter(function(d){
      return !laid4[d[0]+","+d[1]];
    });
  });
}
setInterval(function(){
  reassert4();
  triggerCheck4();
},700);

/* ---------- verification harness ---------- */
function bfs4(from,to){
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
L.cycle4={
  gates:GATES4,
  pathTest:function(){
    var plaza=[45.5,33.5];
    var dests={serein:[62,111],dawnGateWest:[77,113],aurelith:[94,113],
      belfryDoor:[94,117],eastMeadow:[102,114],kilnwatch:[122,68],
      listeningRoadFoot:[131,64],vesperine:[134,55],bloomfall:[132,41],
      marginalia:[129,27],squallMouth:[135,120],galehaven:[124,116]};
    var out={aurelOpen:aurelOpen(),vespUp:shoreUp("vesperine"),
      bloomUp:shoreUp("bloomfall"),margUp:shoreUp("marginalia")};
    Object.keys(dests).forEach(function(k){out[k]=bfs4(plaza,dests[k])});
    return out;
  },
  audit:function(){
    var wet={lamps:0,signs:0,trees:0,palms:0,crates:0,rocks:0};
    function chk(arr,key){
      arr.forEach(function(o){
        if(region4(o.x,o.y)==="aurel"&&isSeaT(tileAt(o.x,o.y)))wet[key]++;
      });
    }
    chk(LAMPS,"lamps");chk(SIGNS,"signs");chk(TREES,"trees");
    chk(PALMS,"palms");chk(CRATES,"crates");chk(ROCKS,"rocks");
    return wet;
  },
  state:function(){
    return{aurelOpen:aurelOpen(),aboveVisited:flag("aboveVisited"),
      vesperUp:shoreUp("vesperine"),bloomUp:shoreUp("bloomfall"),
      margUp:shoreUp("marginalia"),squall:flag("squallCaves"),
      sheets:{props:ready(imgs.props),folkA:ready(imgs.folkA),
        folkB:ready(imgs.folkB),foes:ready(imgs.foes)},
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
  var _replay4=L.cutscenes.replay;
  L.cutscenes.replay=function(id){
    if(id==="aurelith"){delete P.q.scenes.aboveVisited;aurelArrival()}
    else if(id==="vesperine"){delete P.q.scenes.vesperVisited;triggerCheck4()}
    else if(id==="bloomfall"){delete P.q.scenes.bloomfallVisited;triggerCheck4()}
    else if(id==="marginalia"){delete P.q.scenes.marginVisited;triggerCheck4()}
    else _replay4(id);
  };
}
L.version="wick-night-4-dawn-causeway-listening-road";
})();
