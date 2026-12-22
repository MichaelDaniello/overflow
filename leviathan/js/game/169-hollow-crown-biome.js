/* =====================================================================
   WICK — THE HOLLOW CROWN, A FULL BIOME (islands are biomes, not stops)
   Third biome after Lantern Rock and Vharune, from the HD prep brief
   (stone ring + Listening Deep concepts). The Mk II engine gate, the
   Three Notes, the Umbral Orb and the listening mystery are untouched:
   Leviathan is never shown, never killable — only answered.
   - the islet grown into a painted stone-ring overworld: north dock
     (dynamic Gullwing mooring kept), cobble paths with breathing
     room, seven spiral-carved ring stones around a star-pool portal,
     coin cairn, violet lanterns, tidepool, fishing shore, foes kept
     to the rim away from the dock
   - NEW: the Crown Tower, the dark tower east of the ring — base,
     landing, a bell wraith, and the roofless crown: leave a coin,
     or just listen. The Lantern/Vharune choice echoed, darker.
   - the Listening Deep grown into a cave system: antechamber wings
     west (lore tablet + rope-ladder shortcut back to the south
     shore) and east (treasure), bell-pillars, portal arch, the
     Umbral Orb on its painted pedestal with a state sprite
   - the Listening Heart: great drowned bell, bell-pillars, painted
     note stones that glow with the Three Notes sequence, and the
     Drowned Bell Warden on his own painted sheet (idle sway +
     bell-toll attack), ~2x captain height
   - painted props atlas (373 KB) + Warden sheet (182 KB), lazy-loaded
     on approach; ground/wraith art shared with earlier layers.
     60fps budget: baked ground chunks (existing), cached glow
     sprites, no per-frame gradients, staggered far updates (perf
     layer). Saves: new flags ride in P.q.scenes, chests/pickups/
     foes appended — old LEV2 codes load unchanged. No softlocks:
     every chamber walks back out, death still wakes at the inn,
     the ship is never stranded. — Wick
   ===================================================================== */
(function(){
"use strict";
var HH={version:"hollow-biome-1",assets:{},loadMs:{},loaded:false};
window.__hollowBiome=HH;
if(window.LEVIATHAN)LEVIATHAN.hollowBiome=HH;
function flag(k){return !!(P.q&&P.q.scenes&&P.q.scenes[k])}
function setFlag(k){if(P.q&&P.q.scenes)P.q.scenes[k]=true}
function dark(){return clamp(-Math.sin(((P.q?P.q.dayT:.32)-.25)*Math.PI*2),0,1)}

/* ---------- lazy assets: nothing fetched until the Crown is near ---------- */
var imgs={};
function loadImg(key,src){
  if(imgs[key])return imgs[key];
  var im=new Image(),t0=performance.now();
  im.onload=function(){
    var done=function(){HH.assets[key]=true;HH.loadMs[key]=Math.round(performance.now()-t0)};
    if(im.decode)im.decode().then(done,done);else done();
  };
  im.onerror=function(){HH.assets[key]="failed"};
  im.src=src;imgs[key]=im;return im;
}
function ready(im){return im&&im.complete&&im.naturalWidth>0}
function loadHollowArt(){
  if(HH.loaded)return;HH.loaded=true;
  loadImg("props","assets/hollow-props-hd.webp");   /* 373 KB */
  loadImg("warden","assets/warden-hd.webp");        /* 182 KB */
  loadImg("wraith","assets/bell-wraith-hd.webp");   /* shared, cached */
  loadImg("ground","assets/undercroft-ground-hd.webp");/* shared, cached */
  if(window.__hdSothmere&&__hdSothmere.load)__hdSothmere.load();
}
HH.load=loadHollowArt;
function nearHollow(){
  if(P.map==="deep"||P.map==="heart"||P.map==="crowntower")return true;
  if(P.map!=="world")return false;
  return dist(P.x,P.y,58.5,100)<55||dist(ship.x,ship.y,58.5,100)<55;
}
var _landAtH=landAt;
landAt=function(sp){if(sp.id==="hollow")loadHollowArt();_landAtH(sp)};
var _enterDeepH=enterDeep;
enterDeep=function(){loadHollowArt();_enterDeepH()};

/* =====================================================================
   GEOGRAPHY — the ring islet grown into a biome
   Dock, mooring, portal, Crown Stone and the south exit keep their
   coordinates (saves land sane); the islet grows around them. Only
   sea/shallow tiles are claimed, and shallow straits sever the
   Crown from Kettlemere west, Porchmere east and Port Serein south,
   so no later shore can be walked into early.
   ===================================================================== */
(function carveHollow(){
  var x,y;
  for(y=93;y<=105;y++)for(x=52;x<=67;x++){
    var ex=(x+.5-58.5)/8.6,ey=(y+.5-100)/5.6,ed=ex*ex+ey*ey;
    var t=worldTiles[y][x];
    if(ed<1&&(t===T.SEA||t===T.SHALLOW)){
      worldTiles[y][x]=ed<.80?T.IGRASS:T.ISAND;
      worldSolid[y][x]=false;
    }else if(ed<.80&&t===T.ISAND){
      worldTiles[y][x]=T.IGRASS;   /* grass heart, sand only at the rim */
    }else if(ed>=1&&ed<1.18&&t===T.SEA){
      worldTiles[y][x]=T.SHALLOW;worldSolid[y][x]=true;
    }
  }
  function path(x1,y1,x2,y2,r,v){
    var steps=Math.ceil(dist(x1,y1,x2,y2)*2);
    for(var i=0;i<=steps;i++){
      var px=lerp(x1,x2,i/steps),py=lerp(y1,y2,i/steps);
      for(var j=Math.floor(py-r);j<=py+r;j++)for(var k=Math.floor(px-r);k<=px+r;k++){
        if(!worldTiles[j]||worldTiles[j][k]==null)continue;
        var tt=worldTiles[j][k];
        if(dist(k+.5,j+.5,px,py)<=r+.4&&tt!==T.SEA&&tt!==T.SHALLOW&&tt!==T.DOCK)
          worldTiles[j][k]=v;
      }
    }
  }
  path(58.5,96.5,57,98.2,1.0,T.PATH);      /* dock -> ring, north gap */
  path(57,98.2,58.5,100.5,.95,T.PATH);     /* into the ring */
  path(58.5,100.5,58.5,103.2,.95,T.PATH);  /* ring -> south shore */
  path(60.8,99.6,63.6,98.8,.9,T.DIRT);     /* ring -> Crown Tower */
  path(56.2,101.2,54.4,102.4,.85,T.DIRT);  /* ring -> coin cairn */
  path(54.4,102.4,55.6,103.6,.8,T.DIRT);   /* cairn -> ladder shore */
  path(60.6,101.8,63.4,102.8,.85,T.DIRT);  /* ring -> tidepool */
  path(58.5,103.4,61.5,103.6,.8,T.DIRT);   /* south shore stroll */
  function solid(px,py){if(worldSolid[py]&&worldSolid[py][px]!=null)worldSolid[py][px]=true}
  /* Crown Tower base, ring stones, cairn, lanterns, pines */
  solid(64,96);solid(65,96);solid(64,97);solid(65,97);
  [[55,102],[55,100],[56,98],[60,98],[62,100],[61,102],[59,103]]
    .forEach(function(p){solid(p[0],p[1])});
  solid(54,102);                            /* coin cairn */
  LAMPS.push({x:56,y:96},{x:60,y:103});
  solid(56,96);solid(60,103);
  solid(53,97);solid(65,101);               /* windswept pines */
  /* straits: the Crown keeps its own shore on three sides */
  for(y=95;y<=104;y++){worldTiles[y][52]=T.SHALLOW;worldSolid[y][52]=true}
  for(y=96;y<=104;y++){worldTiles[y][67]=T.SHALLOW;worldSolid[y][67]=true}
  for(x=53;x<=66;x++){worldTiles[105][x]=T.SHALLOW;worldSolid[105][x]=true}
  for(x=54;x<=65;x++){worldTiles[104][x]=T.SHALLOW;worldSolid[104][x]=true}
  /* dressing that the biome layout now stands on moves to the rim */
  PALMS.forEach(function(p){
    if(p.x===54&&p.y===98){p.x=53;p.y=99;worldSolid[99][53]=true}
    if(p.x===62&&p.y===101){p.x=66;p.y=99;worldSolid[99][66]=true}
  });
  ROCKS.forEach(function(r){
    if(r.x===54&&r.y===101){r.x=53;r.y=103;worldSolid[103][53]=true}
    if(r.x===63&&r.y===98){r.x=66;r.y=102;worldSolid[102][66]=true}
  });
  SIGNS.forEach(function(s){
    if(s.name==="Crown Stone"){
      s.x=57;s.y=97;worldSolid[97][57]=true;
      if(s.lines.length<4)s.lines.push(
        "Fresh chalk underneath, in Maren's hand: 'RING CENTRE FOR THE DEEP · TOWER EAST · CAIRN WEST · LEAVE A COIN OR LEAVE A LISTENING. BOTH COUNT.'");
    }
  });
  /* foes out of the ring, onto the rim: dock and portal stay clear */
  enemies.forEach(function(e){
    if(e.map!=="world")return;
    if(Math.abs(e.homeX-55.5)<.1&&Math.abs(e.homeY-101.5)<.1&&e.type==="wraith"){
      e.x=e.homeX=54.5;e.y=e.homeY=98.5;}
    if(Math.abs(e.homeX-61.5)<.1&&Math.abs(e.homeY-101.5)<.1&&e.type==="tideclamp"){
      e.x=e.homeX=63.5;e.y=e.homeY=103.5;}
    if(Math.abs(e.homeX-57.5)<.1&&Math.abs(e.homeY-102.5)<.1){
      e.x=e.homeX=61.5;e.y=e.homeY=103.2;}
  });
  if(window.LEVIATHAN&&LEVIATHAN.chartDests)
    LEVIATHAN.chartDests.forEach(function(d){
      if(d.id==="hollow"){d.rx=8.6;d.ry=5.6}
    });
})();

/* ---------- the Crown Tower map (the dark tower) ---------- */
MAPS.crowntower=makeCavern(24,22,
  [[8,16,8,5],[12,10,7,6],[7,4,9,6],
   [11,14,2,3],[10,8,2,3]],
  [],
  [[9,17],[14,17],[13,11],[17,11],[8,5],[14,5]]);
MAP_TORCHES.crowntower=[[9,17],[14,17],[13,11],[18,11],[8,5],[14,8]];

/* ---------- the Listening Deep, grown: antechamber wings ---------- */
(function growDeep(){
  var m=MAPS.deep;
  function carve(x,y,w,h){
    for(var j=y;j<y+h;j++)for(var i=x;i<x+w;i++)
      if(m.tiles[j]&&m.tiles[j][i]!=null){
        m.tiles[j][i]=T.DFLOOR;m.solid[j][i]=false;
      }
  }
  carve(3,19,6,5);          /* west wing: lore + ladder shortcut */
  carve(8,20,7,2);          /* west corridor to the antechamber */
  carve(27,19,6,5);         /* east wing: treasure */
  carve(21,20,7,2);         /* east corridor */
  m.pillars.push([4,20],[31,20]);
  m.solid[20][4]=true;m.solid[20][31]=true;
  if(MAP_TORCHES.deep)MAP_TORCHES.deep.push([4,20],[31,20]);
})();

/* ---------- foes, treasure, pickups (appended: save indices hold) ---------- */
var towerWraithH=addEnemy("wraith","crowntower",15,12,1.3);
towerWraithH.kind="bellwraith";towerWraithH.hp=towerWraithH.maxHp=Math.round(60*1.3);
addEnemy("tideclamp","deep",29,21,1.35);
addEnemy("wraith","deep",5,21,1.3);
addChest("crowntower",8,5,{gold:180},"Coin-taker's cache");
addChest("deep",30,22,{item:"elixir",amount:1},"Antechamber reliquary");
addPickup("shell","world",63,103,1);
addPickup("herb","world",54,99,2);
addPickup("potion","crowntower",17,14,1);
addPickup("tonic","deep",4,22,1);
var umbralChest=chests.filter(function(c){return c.loot&&c.loot.orb==="umbral"})[0];

/* ---------- transitions ---------- */
function enterTowerH(){
  loadHollowArt();
  fadeSwap(function(){
    P.map="crowntower";P.x=12;P.y=19.6;P.dir="up";clickTarget=null;
    placeFollowers();
    if(!flag("crownTower")){
      setFlag("crownTower");gainXp(10,P.x,P.y);
      toast("THE CROWN TOWER","A roofless ring of stone above the ring of stones. Something up here collects coins.",5600);
    }else toast("The Crown Tower","The stairs remember your step. So does the dark.");
    setMusicLevel(.34);updateObjective();
  });
}
function exitTowerH(){
  fadeSwap(function(){
    P.map="world";P.x=64.5;P.y=98.8;P.dir="down";clickTarget=null;
    placeFollowers();toast("Back under the open sky","The ring below, the sea beyond, the light standing in both.");
    setMusicLevel(.45);updateObjective();
  });
}
function deepShortcut(){
  fadeSwap(function(){
    P.map="world";P.x=55.6;P.y=103.6;P.dir="down";clickTarget=null;
    placeFollowers();SFX.cast();
    toast("Up the listening ladder","You surface on the Crown's south shore, blinking, with starlight on your boots.");
    setMusicLevel(.45);updateObjective();
  });
}
HH.enterTower=enterTowerH;HH.exitTower=exitTowerH;

/* ---------- the crown choice: leave a coin, or just listen ---------- */
function affH(name,n){
  if(P.q&&P.q.aff)P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0&&typeof dmgNumber==="function")
    dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" \u2665","heal");
}
function crownChoice(){
  if(flag("crownChoice")){
    showDialogue("The Crown",[
      flag("crownCoin")?
        "Your coin is gone from the parapet. In its place, arranged with terrible neatness: seven smaller coins, in a ring. You decide not to count them twice.":
        "You listen the way you did before. Under the wind, under the gulls, the note below G keeps its slow time — and from up here you can hear the ring below answering it, stone by stone.",
      P.marenJoined?"Maren rests a hand on the parapet. “Charted, heard, and left standing. That's the keeper's way, captain.”":
                    "Wren leans on the broken merlon. “Whatever collects the coins, captain, it has excellent taste in real estate.”"]);
    return;
  }
  window.LEVIATHAN.playScene([{who:"The Crown",
    text:"The tower top is a roofless ring of jagged stone — a crown, hollow as the islet's name. On the parapet, in a shallow worn groove, sailors' coins have been left for a hundred years. None of them are here now. Below, the ring of stones holds its unreflected light, and the sea holds its breath.",
    choice:[{label:"Leave a coin, sailor-fashion",
      effect:function(){
        setFlag("crownChoice");setFlag("crownCoin");
        if(P.gold>=10)P.gold-=10;
        gainXp(16,P.x,P.y);updateHUD();
        tone(1318,1.4,"sine",.1);tone(98,2,"sine",.12,null,.4);
        spawnBurst(P.x,P.y-1.2,"#c9a8ff",30,2.2,1.1,.09,-1.2);
        return["You set a coin in the groove. It does not clink. Coins are supposed to clink. This one lands like it was expected, and somewhere below — in the ring, in the Deep, in the water past the straits — something vast and patient turns one page of its attention toward you. Politely. (◆10)",
          "Wren, very quietly: “Captain. Whatever that bought, I think we just got our money's worth.”"];
      }},
     {label:"Just listen, a while",
      effect:function(){
        setFlag("crownChoice");setFlag("crownListened");
        gainXp(16,P.x,P.y);
        P.inv.elixir=(P.inv.elixir||0)+1;updateHUD();
        if(P.marenJoined)affH("Maren Quill",1);
        affH("Wren Halloway",1);
        tone(98,2.4,"sine",.14);tone(147,1.8,"sine",.08,null,.6);
        tone(196,1.6,"sine",.06,null,1.2);
        return["You leave nothing. You stand in the crown of the tower with the wind going through the merlons like breath through teeth, and listen: gulls, rigging far below, the ring stones humming their spiral marks awake one by one — and under it all, below G, the Deep keeping time. It is not threatening. It is not kind. It is listening back, and now it knows your step on the stairs.",
          "On the parapet where a coin would go, someone — something — has left a tide elixir, still cold. Payment for a listening, rendered exactly. (Tide Elixir +1)"];
      }}]}]);
}
function crownView(){
  var first=!flag("crownView");
  if(first){setFlag("crownView");gainXp(8,P.x,P.y)}
  var night=dark()>.35;
  showDialogue("The Crown Window",night?[
    "Dark water in every direction, Vharune's tower bell a thumbnail of lamplight to the northeast, and below you the ring holding a light the sea refuses to reflect. South, past the strait, Port Serein glitters like a held sunset.",
    "Wren, quietly: “Every shore we've stood on is listening to every other one, captain. We're just the crew that learned the tune.”"]:[
    "The whole southern voyage in one frame: Vharune's bells northeast, Kettlemere's steam west, Porchmere's lamps east, Serein's prisms south — and directly below, seven stones around a pool of unreflected light.",
    "From up here the Crown looks like what it is: not a place, but an ear the coast grew. Maren would chart it. Wren would name it. You just stand in it a while."]);
}
function coinCairn(){
  if(!flag("coinCairn")){
    setFlag("coinCairn");gainXp(6,P.x,P.y);gainGold(25,P.x,P.y);
    showDialogue("The Coin Cairn",[
      "Flat stones stacked by a hundred careful hands, gold coins tucked in the seams, a small bronze bell green with weather. Sailors leave a coin at the Crown and do not stay to watch it taken.",
      "One coin sits on top, apart from the rest, still warm. It is exactly the fare home, whatever home costs. You take it as it was clearly left to be taken. (◆25)"]);
  }else showDialogue("The Coin Cairn",[
    "The little bell ticks against the stones when the wind moves, keeping time with something below G. The coins in the seams are fewer than yesterday. Nobody saw them go. Nobody ever does."]);
}

/* ---------- interacts ---------- */
staticInteract.push(
  {map:"world",x:64.5,y:98.6,r:2.3,label:"Climb the Crown Tower",verb:"CLIMB",fn:enterTowerH},
  {map:"world",x:54.5,y:103.2,r:2.2,label:"The coin cairn",verb:"LOOK",fn:coinCairn},
  {map:"crowntower",x:12,y:20.6,r:2.2,label:"Step back out to the ring",verb:"LEAVE",fn:exitTowerH},
  {map:"crowntower",x:15.6,y:11.4,r:2.2,label:"Look out the crown window",verb:"LOOK",fn:crownView},
  {map:"crowntower",x:11.5,y:5.6,r:2.5,label:"The hollow crown",verb:"LISTEN",fn:crownChoice},
  {map:"deep",x:5.5,y:22.6,r:2.2,label:"Take the listening ladder up",verb:"CLIMB",fn:deepShortcut},
  {map:"deep",x:5.5,y:19.8,r:2.1,label:"Read the antechamber tablet",verb:"READ",fn:function(){
    if(!flag("deepTablet")){setFlag("deepTablet");gainXp(8,P.x,P.y)}
    showDialogue("The Antechamber Tablet",[
      "'WE DID NOT BUILD THE RING TO KEEP IT OUT. WE BUILT THE RING TO HEAR IT COMING, THE WAY YOU CUP AN EAR.'",
      "'THE TOWER ABOVE COLLECTS COINS. THE DEEP BELOW COLLECTS LISTENINGS. BOTH ARE FARES. NEITHER IS A PRICE. — W.'",
      "Underneath, newer, in a hand you almost recognize: 'ladder's west if the portal's being dramatic. — also W.'"]);}}
);
var crownSpot={x:53.8,y:101.2,zone:"island",label:"Fish the Crown's west shore"};
if(typeof FISH_SPOTS!=="undefined")FISH_SPOTS.push(crownSpot);
staticInteract.push({map:"world",x:crownSpot.x,y:crownSpot.y,r:2.3,
  label:crownSpot.label,verb:"FISH",fn:function(){
    if(window.LEVIATHAN&&LEVIATHAN.startFishing)LEVIATHAN.startFishing(crownSpot)}});

/* =====================================================================
   PAINTED PROPS + DRESSING
   ===================================================================== */
var PROP={stoneA:[0,0],stoneB:[1,0],tower:[2,0],arch:[3,0],
  cairn:[0,1],lantern:[1,1],pine:[2,1],tidepool:[3,1],
  noteTide:[0,2],noteGale:[1,2],noteUmbral:[2,2],pillar:[3,2],
  greatbell:[0,3],pedestal:[1,3],orb:[2,3],tablet:[3,3]};
function glowSpriteH(kind){
  if(glowSpriteH.cache&&glowSpriteH.cache[kind])return glowSpriteH.cache[kind];
  glowSpriteH.cache=glowSpriteH.cache||{};
  var c=document.createElement("canvas");c.width=c.height=128;
  var g=c.getContext("2d");
  var stops={violet:["rgba(205,180,255,.9)","rgba(154,122,232,.34)","rgba(154,122,232,0)"],
             teal:["rgba(150,245,235,.85)","rgba(80,205,215,.32)","rgba(80,205,215,0)"],
             gold:["rgba(255,230,160,.9)","rgba(242,205,114,.35)","rgba(242,205,114,0)"],
             green:["rgba(190,255,205,.9)","rgba(110,225,160,.35)","rgba(110,225,160,0)"]}[kind];
  var gr=g.createRadialGradient(64,64,2,64,64,64);
  gr.addColorStop(0,stops[0]);gr.addColorStop(.4,stops[1]);gr.addColorStop(1,stops[2]);
  g.fillStyle=gr;g.fillRect(0,0,128,128);
  glowSpriteH.cache[kind]=c;return c;
}
function glowH(kind,x,y,r,alpha){
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowSpriteH(kind),x-r,y-r,r*2,r*2);ctx.restore();
}
function drawCellH(cell,cxTile,baseYTile,hTiles,opts){
  opts=opts||{};
  if(!ready(imgs.props))return false;
  var h=hTiles*TILE,w=h;
  ctx.save();
  if(opts.alpha!=null)ctx.globalAlpha=opts.alpha;
  ctx.translate(cxTile*TILE,baseYTile*TILE);
  if(opts.rot)ctx.rotate(opts.rot);
  if(opts.flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(imgs.props,cell[0]*320,cell[1]*320,320,320,-w/2,-h*(312/320),w,h);
  ctx.restore();
  return true;
}
function drawPropH(name,cx,baseY,h,opts){return drawCellH(PROP[name],cx,baseY,h,opts)}
function behindH(x,y,halfW){
  return P.mode==="foot"&&P.y<y-.15&&P.y>y-3.6&&Math.abs(P.x-x)<halfW;
}
/* the star-pool portal replaces the procedural ring of stones */
var _drawPortalH=drawPortal;
drawPortal=function(cx,cy,t){
  if((P.map==="deep"||P.map==="heart")&&cx===18&&cy===21.5)
    return;   /* deep/heart: painted arch in the overlay */
  if(!(P.map==="world"&&cx===58.5&&cy===100.5)){
    /* every other portal: painted arch + glow, never the old
       grey-pillar procedural ring */
    ell(cx*TILE,(cy+1.55)*TILE,52,12,"rgba(20,40,60,.35)");
    glowH("teal",cx*TILE,(cy+.2)*TILE,64,.4+.12*Math.sin(t*2.2));
    drawPropH("arch",cx,cy+1.65,3.7,{});
    return;
  }
  /* the Hollow portal is the painted star-pool */
  var x=cx*TILE,y=cy*TILE;
  ell(x,y+10,3.1*TILE,1.55*TILE,"rgba(24,20,64,.55)");
  ell(x,y+8,2.85*TILE,1.38*TILE,"#1c2450");
  ell(x,y+6,2.55*TILE,1.2*TILE,"#2a2a6e");
  for(var i=0;i<3;i++){
    var ph=((t*.22+i/3)%1);
    ctx.strokeStyle="rgba(190,220,255,"+(.5*(1-ph))+")";
    ctx.lineWidth=2.2;
    ctx.beginPath();
    ctx.ellipse(x,y+6,ph*2.5*TILE+10,(ph*2.5*TILE+10)*.46,0,0,6.283);
    ctx.stroke();
  }
  for(i=0;i<16;i++){
    var sx=x+(hash2(i,7)-.5)*4.6*TILE,sy=y+6+(hash2(7,i)-.5)*1.9*TILE;
    var tw=Math.sin(t*3+i*2.4);
    if(tw>.2)circ(sx,sy,1.6+tw*1.2,"rgba(255,255,255,.95)");
  }
  glowH("violet",x,y-30,86,.5+.14*Math.sin(t*2.2));
  glowH("teal",x,y-6,64,.34+.1*Math.sin(t*2.8+1));
};
/* dressing, y-sorted with everything else */
var DRESS_H=[ /* spacing II: ring stones pushed outward */
  ["stoneA",54.4,102.9,3.6],["stoneB",54.0,100.6,3.3],
  ["stoneA",55.4,98.6,3.9],["stoneB",61.6,98.6,3.7],
  ["stoneA",62.8,100.6,3.4],["stoneB",62.4,102.9,3.2],
  ["stoneA",59.9,104.1,3.0],
  ["tower",64.5,98.1,6.6],
  ["cairn",53.5,103.6,2.0],
  ["lantern",55.5,96.6,2.5],["lantern",61.5,104.2,2.5],
  ["pine",52.8,97.6,4.2],["pine",65.2,102.1,4.0],
  ["tidepool",64.6,103.4,2.3]
];
var _extraPropsH=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraPropsH)_extraPropsH(add,vis,t);
  if(P.map!=="world"||!ready(imgs.props))return;
  DRESS_H.forEach(function(p){
    if(!vis(p[1],p[2]))return;
    add(p[2],function(){
      shadow(p[1],p[2]+.04,p[3]*.34);
      var alpha=(p[0]==="tower"&&behindH(p[1],p[2],3.2))?.45:1;
      var rot=p[0]==="pine"?Math.sin(t*1.15+p[1]*1.7)*.009:0;
      drawPropH(p[0],p[1],p[2]+.05,p[3],
        {alpha:alpha,rot:rot,flip:hash2(p[1],p[2])>.5&&p[0]!=="tower"});
      if(p[0]==="lantern")
        glowH("violet",p[1]*TILE,(p[2]-1.9)*TILE,44,.55+.1*Math.sin(t*7+p[1]*3));
      if(p[0]==="tower"&&alpha===1){
        glowH("violet",p[1]*TILE,(p[2]-3.4)*TILE,52,.4+.22*dark()+.07*Math.sin(t*5));
        if(flag("crownListened")&&Math.sin(t*2.2)>.55)
          glowH("teal",p[1]*TILE,(p[2]-5.6)*TILE,60,.36);
      }
      if((p[0]==="stoneA"||p[0]==="stoneB")&&dark()>.25)
        glowH(p[0]==="stoneA"?"teal":"violet",p[1]*TILE,(p[2]-1.7)*TILE,40,
          .3*dark()+.08*Math.sin(t*2.4+p[1]));
      if(p[0]==="cairn")
        glowH("gold",p[1]*TILE,(p[2]-1)*TILE,34,.32+.08*Math.sin(t*3));
    });
  });
};

/* ---------- the Drowned Bell Warden, painted ---------- */
var _drawWraithH=drawWraith;
drawWraith=function(e,t){
  if(e.kind!=="warden"){_drawWraithH(e,t);return}
  if(!ready(imgs.warden)){ell(e.x*TILE,e.y*TILE+14,40,10,"rgba(8,20,44,.45)");return}
  var cx=e.x*TILE;
  var hover=Math.sin(t*2.1+e.t)*4;
  var feet=e.y*TILE+10+hover;
  ell(cx,e.y*TILE+14,40,10,"rgba(8,20,44,.45)");
  glowH("violet",cx,feet-74,96,.34+.08*Math.sin(t*2.6+e.t));
  var attacking=e.telegraph>0||e.lunge>0;
  var row=attacking?1:0;
  var col=attacking?Math.floor(t*5.5+e.t)%4
                   :Math.floor(t*1.9+e.t*1.7)%4;
  var h=4.7*TILE,w=h;
  ctx.save();
  ctx.translate(cx,feet);
  if(e.dir==="left")ctx.scale(-1,1);
  if(e.flash>0)ctx.globalAlpha=.74;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(imgs.warden,col*256,row*256,256,256,-w/2,-h,w,h);
  ctx.restore();
  if(e.flash>0){
    ctx.fillStyle="rgba(230,220,255,.22)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.5,w*.28,h*.42,0,0,6.283);ctx.fill();
  }
  if(e.telegraph>0){
    ctx.strokeStyle="rgba(201,168,255,.9)";ctx.lineWidth=2.8;
    ctx.beginPath();ctx.arc(cx,feet-h*.72,34+Math.sin(t*16)*5,0,6.283);ctx.stroke();
  }
  if(e.hp<e.maxHp&&e.hp>0){
    R(cx-34,feet-h-14,68,7,"rgba(10,16,40,.85)");
    R(cx-33,feet-h-13,66*clamp(e.hp/e.maxHp,0,1),5,"#c9a8ff");
  }
};

/* =====================================================================
   ATMOSPHERE — light column, motes, gulls; Deep/Heart painted dressing
   ===================================================================== */
function overlayDressingH(t){
  if(!ready(imgs.props))return;
  if(P.map==="deep"){
    /* portal arch home, listening tablet, bell-pillars */
    if(dist(P.x,P.y,18,21.5)<17){
      drawPropH("arch",18,23.1,4.8,{alpha:behindH(18,23.1,2.2)?.5:1});
      glowH("violet",18*TILE,20.6*TILE,74,.5+.12*Math.sin(t*2.4));
    }
    if(dist(P.x,P.y,18,7)<17){
      drawPropH("tablet",18,7.7,2.3,{alpha:behindH(18,7.7,1.4)?.5:1});
      glowH("teal",18*TILE,6.6*TILE,44,.34+.08*Math.sin(t*2.4));
    }
    [[11.5,11.1],[24.5,11.1],[11.5,17.1],[24.5,17.1],
     [4.5,21.1],[31.5,21.1]].forEach(function(p){
      if(dist(P.x,P.y,p[0],p[1])>17)return;
      shadow(p[0],p[1]+.04,.8);
      drawPropH("pillar",p[0],p[1]+.05,3.4,
        {alpha:behindH(p[0],p[1],1.5)?.55:1,flip:p[0]>18});
      glowH("teal",p[0]*TILE,(p[1]-2.4)*TILE,46,.36+.08*Math.sin(t*2.6+p[0]));
    });
    /* the Umbral Orb on its pedestal: state sprite until taken */
    if(dist(P.x,P.y,17.5,4.5)<17){
      drawPropH("pedestal",17.5,5.1,2.4,{});
      if(umbralChest&&!umbralChest.opened){
        var bob=Math.sin(t*2.2)*.07;
        drawPropH("orb",17.5,4.15+bob,1.7,{});
        glowH("violet",17.5*TILE,3.3*TILE,78,.52+.14*Math.sin(t*2.6));
        for(var i=0;i<3;i++){
          var ph=((t*.2+i/3)%1);
          ctx.strokeStyle="rgba(201,168,255,"+(.34*(1-ph))+")";
          ctx.lineWidth=2.4;
          ctx.beginPath();
          ctx.ellipse(17.5*TILE,5.3*TILE,ph*130+14,(ph*130+14)*.42,0,0,6.283);
          ctx.stroke();
        }
      }else glowH("violet",17.5*TILE,4.2*TILE,48,.22+.06*Math.sin(t*2.2));
    }
    /* ladder + antechamber tablet, west wing */
    if(dist(P.x,P.y,5.5,21.5)<17){
      glowH("gold",5.5*TILE,21.2*TILE,44,.42+.08*Math.sin(t*6));
      drawPropH("tablet",5.5,20.5,2.0,{alpha:behindH(5.5,20.5,1.2)?.5:1});
    }
  }
  if(P.map==="heart"){
    /* the great drowned bell over the sanctum */
    if(dist(P.x,P.y,18,7)<19){
      ell(18*TILE,6.6*TILE,64,14,"rgba(0,0,0,.45)");
      var sway=Math.sin(t*.8)*.008;
      drawPropH("greatbell",18,6.7,5.2,{rot:sway});
      glowH("teal",18*TILE,3.4*TILE,92,.4+.1*Math.sin(t*2.2));
      /* light shaft, baked sprite stretched — no per-frame gradient */
      ctx.save();ctx.globalAlpha=.16+.04*Math.sin(t*1.8);
      ctx.drawImage(glowSpriteH("teal"),18*TILE-70,-2*TILE,140,7.5*TILE);
      ctx.restore();
    }
    [[11.5,11.1],[24.5,11.1],[11.5,17.1],[24.5,17.1]].forEach(function(p){
      if(dist(P.x,P.y,p[0],p[1])>17)return;
      shadow(p[0],p[1]+.04,.8);
      drawPropH("pillar",p[0],p[1]+.05,3.4,
        {alpha:behindH(p[0],p[1],1.5)?.55:1,flip:p[0]>18});
      glowH("gold",p[0]*TILE,(p[1]-2.4)*TILE,44,.34+.08*Math.sin(t*2.6+p[0]));
    });
    /* painted note stones: dim, lit in sequence, resonant when done */
    var notes=[{id:"tide",x:6.5,y:12.5},{id:"gale",x:29.5,y:12.5},{id:"umbral",x:18,y:6.2}];
    var seq=(P.q&&P.q.notes)||[];
    notes.forEach(function(n){
      if(dist(P.x,P.y,n.x,n.y)>17)return;
      var cell=n.id==="tide"?"noteTide":n.id==="gale"?"noteGale":"noteUmbral";
      var lit=P.q&&(P.q.notesDone||seq.indexOf(n.id)>=0);
      var kind=n.id==="tide"?"teal":n.id==="gale"?"green":"violet";
      shadow(n.x,n.y+.55,.7);
      drawPropH(cell,n.x,n.y+.62,2.9,{alpha:behindH(n.x,n.y+.62,1.4)?.55:1});
      glowH(kind,n.x*TILE,(n.y-1.1)*TILE,lit?72:44,
        lit?.58+.16*Math.sin(t*3+n.x):.3+.08*Math.sin(t*2.2+n.x));
      if(lit){
        ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=2;
        ctx.beginPath();
        ctx.ellipse(n.x*TILE,(n.y+.7)*TILE,44+Math.sin(t*2.6+n.x)*6,
          (44+Math.sin(t*2.6+n.x)*6)*.4,0,0,6.283);
        ctx.stroke();
      }
    });
    if(dist(P.x,P.y,18,21.5)<17){
      drawPropH("arch",18,23.1,4.8,{alpha:behindH(18,23.1,2.2)?.5:1});
      glowH("violet",18*TILE,20.6*TILE,74,.5+.12*Math.sin(t*2.4));
    }
  }
  if(P.map==="crowntower"){
    if(dist(P.x,P.y,11.5,6)<16){
      drawPropH("cairn",11.5,6.6,2.0,{});
      glowH("gold",11.5*TILE,5.6*TILE,42,.36+.08*Math.sin(t*3));
      glowH("violet",11.5*TILE,4.6*TILE,66,.3+.1*Math.sin(t*2.2));
    }
    if(dist(P.x,P.y,12,20)<16)
      glowH("violet",12*TILE,19.4*TILE,48,.4+.08*Math.sin(t*6));
  }
}
function overlayH(t){
  var dpr=cv.dataset.dpr||1;
  var hd=window.__hdGulvane||{};
  var camX=cam.x+(hd.lookX||0),camY=cam.y+(hd.lookY||0);
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-camX*SCALE,VH*dpr/2-camY*SCALE);
  overlayDressingH(t);
  if(P.map==="world"&&nearHollow()){
    /* the standing light: column over the pool, visible from the dock */
    if(dist(P.x,P.y,58.5,100.5)<26||dist(ship.x,ship.y,58.5,100.5)<26){
      ctx.save();ctx.globalAlpha=.20+.05*Math.sin(t*1.9)+.12*dark();
      ctx.drawImage(glowSpriteH("violet"),58.5*TILE-46,100.5*TILE-330,92,340);
      ctx.restore();
      for(var i=0;i<12;i++){
        var ph=((t*.14+i/12)%1);
        ctx.globalAlpha=.7*(1-ph);
        circ(58.5*TILE+Math.sin(i*7+t*2)*26,100.2*TILE-ph*190,
          2.2-ph*1.1,i%2?"#e6dcff":"#b8f2ff");
        ctx.globalAlpha=1;
      }
    }
    /* gulls circling the crown tower */
    ctx.strokeStyle="rgba(255,255,255,.92)";ctx.lineWidth=2.8;ctx.lineCap="round";
    for(i=0;i<3;i++){
      var ga=t*(.16+i*.04)+i*2.2;
      var gx=(64.5+Math.cos(ga)*(4.4+i*1.8))*TILE;
      var gy=(97.5+Math.sin(ga)*(2.4+i*.6))*TILE-86-i*14;
      var flap=Math.sin(t*7+i*2)*6.5;
      ctx.beginPath();
      ctx.moveTo(gx-12,gy-flap);ctx.quadraticCurveTo(gx-4,gy+2,gx,gy);
      ctx.quadraticCurveTo(gx+4,gy+2,gx+12,gy-flap);ctx.stroke();
      circ(gx,gy+1,2.8,"#ffffff");
    }
    /* mooring rope to the Gullwing */
    if(P.mode==="foot"&&dist(ship.x,ship.y,58.5,91.5)<3.4){
      var sx=ship.x*TILE+26,sy=ship.y*TILE+18;
      var tx2=60.2*TILE,ty2=94.6*TILE;
      ctx.strokeStyle="rgba(216,188,140,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.moveTo(sx,sy);
      ctx.quadraticCurveTo((sx+tx2)/2,(sy+ty2)/2+24,tx2,ty2);ctx.stroke();
      glowH("gold",sx-18,sy-30,40,.38+.08*Math.sin(t*6));
    }
  }
  if(P.map==="deep"||P.map==="heart"){
    /* drifting motes + channel shimmer, culled to the player */
    for(var mI=0;mI<14;mI++){
      var mx2=(4+((mI*197+t*(4+(mI%3)*2))%920)/32)*TILE;
      var my2=(3+((mI*89)%660)/32)*TILE+Math.sin(t*.8+mI*2)*8;
      if(dist(P.x,P.y,mx2/TILE,my2/TILE)>16)continue;
      ctx.globalAlpha=.35+.3*Math.sin(t*2+mI*1.7);
      circ(mx2,my2,1.8,mI%2?"#c9a8ff":"#b8f2ff");
    }
    ctx.globalAlpha=1;
  }
  if(P.map==="crowntower"&&dist(P.x,P.y,11.5,6)<15){
    for(var wI=0;wI<12;wI++){
      var wx=(7+((wI*173+t*(10+(wI%4)*4))%300)/32)*TILE;
      var wy=(3.6+((wI*79)%140)/32)*TILE+Math.sin(t*1.6+wI*2)*7;
      ctx.globalAlpha=.3+.3*Math.sin(t*2.4+wI*1.7);
      circ(wx,wy,1.7,"#e6dcff");
    }
    ctx.globalAlpha=1;
  }
}
var frameNoH=0;
var _renderH=render;
render=function(t){
  frameNoH++;
  if(!HH.loaded&&frameNoH%24===0&&P.started&&nearHollow())loadHollowArt();
  _renderH(t);
  if(P.started&&(HH.loaded||nearHollow()))overlayH(t);
};

/* ---------- objective + location label ---------- */
var _updateObjectiveH=updateObjective;
updateObjective=function(){
  if(P.map==="crowntower"){
    setObjective("The <b>Crown Tower</b>: a roofless crown above the ring. Mind the landing — and decide what the parapet is owed.");
    return;
  }
  if(P.map==="heart"&&P.q&&!P.q.notesDone){
    setObjective("The <b>Listening Heart</b>: three note stones — <b>G</b> (Tide), <b>the bell</b> (Gale), <b>below G</b> (Umbral) — sounded in that order. The Warden is listening for it.");
    return;
  }
  if(P.map==="deep"){
    setObjective("The <b>Listening Deep</b>: antechamber wings west and east, the <b>Umbral Orb</b> north, the Heart below the sanctum — and the portal home stands south.");
    return;
  }
  if(P.map==="world"&&P.mode==="foot"&&P.visitedHollow&&dist(P.x,P.y,58.5,100)<15&&
     (!flag("crownTower")||!P.enteredDeep)){
    setObjective("The <b>Hollow Crown</b> is a whole biome, captain — seven stones around the star-pool, the <b>Crown Tower</b> east, the coin cairn west, and the <b>Listening Deep</b> through the light.");
    return;
  }
  _updateObjectiveH();
};
var _updatePromptH=updatePrompt;
updatePrompt=function(){
  _updatePromptH();
  var label=null;
  if(P.map==="crowntower")label="The Crown Tower";
  else if(P.map==="heart")label="The Listening Heart";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,58.5,100)<13)
    label="The Hollow Crown";
  else if(P.mode==="sail"&&dist(ship.x,ship.y,58.5,100)<11)
    label="Hollow Crown Water";
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};

/* ---------- verification harness ---------- */
function walkPathH(map,points,speed){
  var e={x:points[0][0],y:points[0][1]},maxPen=0,steps=0;
  for(var i=1;i<points.length;i++){
    var guard=0;
    while(dist(e.x,e.y,points[i][0],points[i][1])>.22&&guard++<1800){
      var dx=points[i][0]-e.x,dy=points[i][1]-e.y,d=Math.hypot(dx,dy)||1;
      moveEntity(e,dx/d*speed/60,dy/d*speed/60,.32,map);
      steps++;
      if(circleHitsSolid(map,e.x,e.y,.30))maxPen++;
    }
    if(guard>=1800)return{ok:false,at:[+e.x.toFixed(2),+e.y.toFixed(2)],
      target:points[i],steps:steps};
  }
  return{ok:true,end:[+e.x.toFixed(2),+e.y.toFixed(2)],steps:steps,solidFrames:maxPen};
}
HH.pathTest=function(){
  return{
    dockToRing:walkPathH("world",[[58.5,96.5],[57.4,98.4],[58.5,100.5]],3.6),
    ringToTower:walkPathH("world",[[58.5,100.5],[60.6,99.6],[62.6,99],[64.5,98.8]],3.6),
    ringToCairn:walkPathH("world",[[58.5,100.5],[56.4,101.4],[54.9,102.6]],3.6),
    ringToSouthShore:walkPathH("world",[[58.5,100.5],[58.5,102.4],[58.5,103.6]],3.6),
    southShoreToDock:walkPathH("world",[[58.5,103.6],[58.5,101],[57.4,98.4],[58.5,96.5]],3.6),
    dockToWestShore:walkPathH("world",[[58.5,96.5],[56,97.6],[54.6,99],[54.2,101]],3.6),
    ringToTidepool:walkPathH("world",[[58.5,100.5],[60.8,101.8],[63,102.8]],3.6),
    deepPortalToSanctum:walkPathH("deep",
      [[18,23],[18,20.5],[18,17.5],[18,14.5],[18,11.5],[18,8],[18,5.6]],3.6),
    deepWestWing:walkPathH("deep",
      [[18,20.5],[12,20.5],[8,20.5],[5.5,21.5]],3.6),
    deepEastWing:walkPathH("deep",
      [[18,20.5],[24,20.5],[28,20.5],[30.5,21.5]],3.6),
    deepSanctumToPortal:walkPathH("deep",
      [[18,5.6],[18,8],[18,11.5],[18,14.5],[18,17.5],[18,20.5],[18,22.4]],3.6),
    heartPortalToNotes:walkPathH("heart",
      [[18,23],[18,19.5],[18,15.5],[18,11.5],[18,8.4]],3.6),
    heartWestNote:walkPathH("heart",
      [[18,15.5],[12,14.5],[8,13.4],[6.8,12.8]],3.6),
    heartEastNote:walkPathH("heart",
      [[18,15.5],[24,14.5],[27.5,13.4],[29.2,12.8]],3.6),
    towerBaseToCrown:walkPathH("crowntower",
      [[12,19.6],[11.5,16.5],[12,14.5],[13.5,12.5],[12,10.5],
       [10.8,8.8],[11,6.8],[11.5,6]],3.6),
    towerCrownToExit:walkPathH("crowntower",
      [[11.5,6],[11,6.8],[10.8,8.8],[12,10.5],[13.5,12.5],
       [12,14.5],[11.5,16.5],[12,19.8]],3.6)
  };
};
HH.collisionTest=function(){
  function scrape(sx,sy,dx,dy,frames,map){
    var e={x:sx,y:sy},solid=0;
    for(var i=0;i<frames;i++){
      moveEntity(e,dx/60,dy/60,.32,map);
      if(circleHitsSolid(map,e.x,e.y,.30))solid++;
    }
    return{from:[sx,sy],to:[+e.x.toFixed(2),+e.y.toFixed(2)],
      travelled:+dist(sx,sy,e.x,e.y).toFixed(2),solidFrames:solid};
  }
  return{
    ringStoneDiagonal:scrape(54.2,101.8,3.2,-2.4,90,"world"),
    towerDiagonal:scrape(63.2,99.4,3.2,-3.2,90,"world"),
    cairnScrape:scrape(53.4,103.8,3.4,-1.2,90,"world"),
    westStrait:scrape(54,100.5,-3.6,0,120,"world"),
    southStrait:scrape(58.5,103.8,0,3.6,120,"world"),
    eastStrait:scrape(65.8,100.5,3.6,0,120,"world"),
    deepPillar:scrape(10.2,12.4,3.2,-3.2,90,"deep"),
    deepBridge:scrape(15.5,13.5,3.6,.4,90,"deep"),
    heartPillar:scrape(10.2,12.4,3.2,-3.2,90,"heart"),
    towerWall:scrape(9.2,18.6,3.2,-3.2,90,"crowntower")
  };
};
HH.state=function(){
  return{version:HH.version,loaded:HH.loaded,assets:HH.assets,loadMs:HH.loadMs,
    player:{x:+P.x.toFixed(2),y:+P.y.toFixed(2),map:P.map,mode:P.mode,dir:P.dir},
    ship:{x:+ship.x.toFixed(2),y:+ship.y.toFixed(2),tier:P.shipTier},
    notes:{seq:(P.q&&P.q.notes)||[],done:!!(P.q&&P.q.notesDone),
      bossAwake:!!(P.q&&P.q.bossAwake),bossDefeated:!!(P.q&&P.q.bossDefeated),
      umbralOwned:P.orbsOwned.umbral||0,
      reliquaryOpened:umbralChest?!!umbralChest.opened:null},
    flags:{tower:flag("crownTower"),choice:flag("crownChoice"),
      coin:flag("crownCoin"),listened:flag("crownListened"),
      cairn:flag("coinCairn"),deepTablet:flag("deepTablet")},
    prompt:(function(){var it=currentInteract();return it?it.label:null})(),
    perf:(window.__hdFinish&&__hdFinish.perf)?__hdFinish.perf():null};
};
})();
