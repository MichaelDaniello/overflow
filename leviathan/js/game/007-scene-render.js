/* Leviathan game script 007 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ---------- scene render ---------- */
var projectiles=[];
function render(t){
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle=P.map==="deep"?"#141c30":P.map!=="world"?"#232c38":"#5cc8dc";
  ctx.fillRect(0,0,cv.width,cv.height);
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var m=MAPS[P.map];
  var halfW=(VW*dpr/SCALE)/2,halfH=(VH*dpr/SCALE)/2;
  var tx0=Math.max(0,Math.floor((cam.x-halfW)/TILE)-1),tx1=Math.min(m.w-1,Math.ceil((cam.x+halfW)/TILE)+1);
  var ty0=Math.max(0,Math.floor((cam.y-halfH)/TILE)-1),ty1=Math.min(m.h-1,Math.ceil((cam.y+halfH)/TILE)+1);
  if(window.__groundChunks)__groundChunks(t,tx0,tx1,ty0,ty1);
  else for(var ty=ty0;ty<=ty1;ty++)for(var tx=tx0;tx<=tx1;tx++)drawTile(P.map,tx,ty,t);
  if(P.map==="world"){
    cloudShadows.forEach(function(c){if(vis(c.x,c.y))ell(c.x*TILE,c.y*TILE,c.r*TILE,c.r*TILE*.42,"rgba(30,80,110,.10)")});
  }
  /* y-sorted drawables */
  var draws=[];
  function add(baseY,fn){draws.push({y:baseY,fn:fn})}
  /* viewport culling: the world is 200+ tiles wide with 100+ folk;
     drawing every one of them offscreen every frame was the stutter */
  var vx0=tx0-7,vx1=tx1+7,vy0=ty0-8,vy1=ty1+4;
  function vis(x,y){return x>vx0&&x<vx1&&y>vy0&&y<vy1}
  if(P.map==="world"){
    BUILDINGS.forEach(function(b){if(vis(b.x+b.w/2,b.y+b.h))add(b.y+b.h,function(){drawBuilding(b,t)})});
    TREES.forEach(function(tr){if(vis(tr.x,tr.y+1))add(tr.y+1,function(){drawTree(tr,t)})});
    PALMS.forEach(function(p){if(vis(p.x,p.y+1))add(p.y+1,function(){drawPalm(p,t)})});
    LAMPS.forEach(function(l){if(vis(l.x,l.y+1))add(l.y+1,function(){drawLamp(l,t)})});
    STALLS.forEach(function(s){if(vis(s.x+1.5,s.y+2.2))add(s.y+2.2,function(){drawStall(s)})});
    SIGNS.forEach(function(s){if(vis(s.x,s.y+1))add(s.y+1,function(){drawSign(s)})});
    CRATES.forEach(function(c){if(!vis(c.x,c.y+1))return;add(c.y+1,function(){if(window.__crateProp&&__crateProp(c))return;
      var x=(c.x+.5)*TILE,y=(c.y+1)*TILE;shadow(c.x+.5,c.y+1,.44);
      if(c.barrel){ell(x,y-24,14,7,"#a8784e");R(x-14,y-24,28,24,"#bc8a5c");
        ctx.strokeStyle="#6e6a72";ctx.lineWidth=3;
        ctx.beginPath();ctx.moveTo(x-14,y-16);ctx.lineTo(x+14,y-16);ctx.stroke();
        ctx.beginPath();ctx.moveTo(x-14,y-6);ctx.lineTo(x+14,y-6);ctx.stroke();}
      else{R(x-15,y-30,30,30,"#c89864");ctx.strokeStyle="#8a5f3a";ctx.lineWidth=2.4;
        ctx.strokeRect(x-15,y-30,30,30);
        ctx.beginPath();ctx.moveTo(x-15,y-30);ctx.lineTo(x+15,y);ctx.moveTo(x+15,y-30);ctx.lineTo(x-15,y);ctx.stroke();}
    })});
    ROCKS.forEach(function(r){if(!vis(r.x,r.y+1))return;add(r.y+1,function(){if(window.__rockProp&&__rockProp(r))return;
      var x=(r.x+.5)*TILE,y=(r.y+1)*TILE;shadow(r.x+.5,r.y+1,.6*r.s);
      ell(x,y-12*r.s,22*r.s,15*r.s,"#9aa4ae");ell(x-8*r.s,y-18*r.s,13*r.s,10*r.s,"#b4bec6");
      circ(x+9*r.s,y-22*r.s,4,"#58a84a");
    })});
    STONES.forEach(function(s){if(vis(s.x,s.y))add(s.y+.7,function(){drawStone(s)})});
    if(vis(45.5,26.4))add(26.4,function(){drawFountain(t)});
    add(26.6,function(){drawShrine(t)});
    add(77.2,function(){drawDoorArch(t)});
    add(96.2,function(){drawDoorArch(t,88.5,96)});
    add(101.5,function(){drawPortal(58.5,100.5,t)});
    add(6.4,function(){drawGate()});
    add(67.2,function(){drawLighthouse(t)});
    if(vis(ship.x,ship.y))add(ship.y+1.4,function(){drawShip(t)});
    if(window.__extraProps)__extraProps(add,vis,t);
    npcs.forEach(function(n){
      if(!vis(n.x,n.y))return;
      if(n===wrenNPC&&P.wrenJoined)return;
      if(typeof marenNPC!=="undefined"&&n===marenNPC&&P.marenJoined)return;
      add(n.y,function(){
        drawPerson(n.x,n.y,n.look,n.dir,n.walkPh,n.moving,
          {staff:n.staff,lantern:n.lantern,carry:n.carry,rod:n.rod});
      });
    });
  }else{
    (MAPS[P.map].pillars||[]).forEach(function(p){
      add(p[1]+1,function(){drawPillar(p[0],p[1])});
    });
    if(P.map==="deep")add(22.5,function(){drawPortal(18,21.5,t)});
    /* sanctum tablet */
    var tabletAt={dungeon:[26.5,7],grotto:[22.5,7],deep:[18,7]}[P.map];
    if(tabletAt)add(tabletAt[1],function(){
      var x=tabletAt[0]*TILE,y=tabletAt[1]*TILE;
      ell(x,y+4,20,6,"rgba(0,0,0,.35)");
      R(x-15,y-40,30,42,"#6e7a88");R(x-15,y-40,10,42,"#8894a2");
      ctx.strokeStyle="#6fd8c8";ctx.lineWidth=2.2;
      ctx.beginPath();ctx.arc(x,y-26,8,0,6.283);ctx.stroke();
      ctx.beginPath();ctx.moveTo(x-9,y-12);ctx.lineTo(x+9,y-12);ctx.moveTo(x-7,y-6);ctx.lineTo(x+7,y-6);ctx.stroke();
    });
  }
  pickups.forEach(function(p){
    if(p.map!==P.map||p.taken||!vis(p.x,p.y))return;
    add(p.y,function(){drawPickup(p,t)});
  });
  chests.forEach(function(c){
    if(c.map!==P.map||!vis(c.x,c.y))return;
    add(c.y+.5,function(){drawChest(c,t)});
  });
  enemies.forEach(function(e){
    if(e.map!==P.map||e.dead>0&&e.hp<=0||!vis(e.x,e.y))return;
    add(e.y,function(){
      if(e.type==="wraith")drawWraith(e,t);else drawTideclamp(e,t);
    });
  });
  if(P.wrenJoined&&P.mode==="foot"){
    add(wrenNPC.y,function(){
      drawPerson(wrenNPC.x,wrenNPC.y,wrenNPC.look,wrenNPC.dir,wrenNPC.walkPh,wrenNPC.moving,{satchel:true});
    });
  }
  if(P.marenJoined&&P.mode==="foot"&&typeof marenNPC!=="undefined"&&marenNPC){
    add(marenNPC.y,function(){
      drawPerson(marenNPC.x,marenNPC.y,marenNPC.look,marenNPC.dir,marenNPC.walkPh,marenNPC.moving,{lantern:true,satchel:true});
    });
  }
  if(P.mode==="foot"||P.map!=="world"){
    add(P.y+.01,function(){
      drawPerson(P.x,P.y,PLAYER_LOOK,P.dir,P.walkPh,P.moving,
        {sword:true,swing:P.swingT>0,castArm:P.castAnimT>0,flash:P.hurtCd>.55});
      if(P.swingT>0)drawSwing(P.x,P.y,P.dir,1-P.swingT/.3);
    });
  }
  /* aboard: the Gullwing herself is the party sprite — one vessel, no figures
     pivoting around her deck as she turns */
  draws.sort(function(a,b){return a.y-b.y});
  draws.forEach(function(d){d.fn()});
  /* projectiles */
  projectiles.forEach(function(p){
    var x=p.x*TILE,y=p.y*TILE-16;
    var col={ember:"#f07a3a",tide:"#3aa8d8",gale:"#7ad8a8",frost:"#b8f2ff",umbral:"#9a7ae8",wraith:"#6fd8e8"}[p.kind]||"#c8b8a0";
    var glow=ctx.createRadialGradient(x,y,1,x,y,20);
    glow.addColorStop(0,col);glow.addColorStop(1,"rgba(255,255,255,0)");
    ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y,20,0,6.283);ctx.fill();
    circ(x,y,p.kind==="pebble"?4.4:6.4,col);
    circ(x-2,y-2,2.2,"#ffffff");
  });
  /* particles */
  particles.forEach(function(p){
    if(p.map!==P.map)return;
    var a=clamp(1-p.t/p.life,0,1);
    ctx.globalAlpha=p.puff?a*.4:a;
    circ(p.x*TILE,p.y*TILE-10,p.size*TILE*(p.puff?1+p.t*.9:1),p.color);
    ctx.globalAlpha=1;
  });
  /* gulls */
  if(P.map==="world"){
    ctx.strokeStyle="#ffffff";ctx.lineWidth=3;ctx.lineCap="round";
    gulls.forEach(function(g){
      var a=t*g.sp+g.ph;
      var gx=(g.cx+Math.cos(a)*g.r)*TILE,gy=(g.cy+Math.sin(a)*g.r*.5)*TILE-40;
      var flap=Math.sin(t*7+g.ph)*7;
      ctx.beginPath();
      ctx.moveTo(gx-13,gy-flap);ctx.quadraticCurveTo(gx-4,gy+2,gx,gy);
      ctx.quadraticCurveTo(gx+4,gy+2,gx+13,gy-flap);ctx.stroke();
      circ(gx,gy+1,3,"#ffffff");
    });
  }
  if(P.map!=="world"){
    (MAP_TORCHES[P.map]||[]).forEach(function(tc){drawTorch(tc[0],tc[1],t)});
    /* darkness with a pool of light around the player */
    ctx.setTransform(1,0,0,1,0,0);
    var ps=worldToScreen(P.x,P.y-.6),dpr2=cv.dataset.dpr||1;
    var grad=ctx.createRadialGradient(ps.x*dpr2,ps.y*dpr2,60*dpr2,ps.x*dpr2,ps.y*dpr2,Math.max(VW,VH)*.62*dpr2);
    grad.addColorStop(0,"rgba(8,14,26,0)");
    grad.addColorStop(.55,"rgba(8,14,26,.34)");
    grad.addColorStop(1,P.map==="deep"?"rgba(6,8,24,.88)":"rgba(8,14,26,.78)");
    ctx.fillStyle=grad;ctx.fillRect(0,0,cv.width,cv.height);
  }
  if(P.mode==="sail"&&P.map==="world"){
    var far=clamp(Math.max((ship.y-88)/15,(ship.x-82)/16,(16-ship.x)/10),0,1);
    if(far>0){
      ctx.setTransform(1,0,0,1,0,0);
      var dpr3=cv.dataset.dpr||1;
      var sp2=worldToScreen(ship.x,ship.y);
      var darkA=far*(P.shipTier>=1?.16:.62);
      var dg=ctx.createRadialGradient(sp2.x*dpr3,sp2.y*dpr3,(P.shipTier>=1?300:110)*dpr3,
        sp2.x*dpr3,sp2.y*dpr3,Math.max(VW,VH)*.72*dpr3);
      dg.addColorStop(0,"rgba(6,14,34,"+(darkA*.25)+")");
      dg.addColorStop(1,"rgba(6,14,34,"+darkA+")");
      ctx.fillStyle=dg;ctx.fillRect(0,0,cv.width,cv.height);
    }
  }
  /* interact marker */
  var it=(P.started&&!uiOpen)?currentInteract():null;
  if(it&&it.mx!=null){
    ctx.setTransform(SCALE,0,0,SCALE,VW*(cv.dataset.dpr||1)/2-cam.x*SCALE,VH*(cv.dataset.dpr||1)/2-cam.y*SCALE);
    var mx=it.mx*TILE,my=(it.my-1.9+Math.sin(t*4)*.12)*TILE;
    ctx.fillStyle="#ffe08a";ctx.strokeStyle="rgba(90,60,10,.8)";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(mx-9,my);ctx.lineTo(mx+9,my);ctx.lineTo(mx,my+13);ctx.closePath();
    ctx.fill();ctx.stroke();
  }
  if(clickTarget&&P.mode==="foot"){
    ctx.setTransform(SCALE,0,0,SCALE,VW*(cv.dataset.dpr||1)/2-cam.x*SCALE,VH*(cv.dataset.dpr||1)/2-cam.y*SCALE);
    var cxp=clickTarget.x*TILE,cyp=clickTarget.y*TILE;
    ctx.strokeStyle="rgba(255,224,138,"+(.55+Math.sin(t*6)*.3)+")";ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(cxp,cyp,11+Math.sin(t*6)*2.4,0,6.283);ctx.stroke();
  }
}
var PLAYER_LOOK={skin:"#e8b88a",hair:"#5e3a22",headband:"#e0452f",tunic:"#2a9d8f",pants:"#6a5a42",cloak:"#c8483a",satchel:true};
function rot2(x,y,a){return{x:x*Math.cos(a)-y*Math.sin(a),y:x*Math.sin(a)+y*Math.cos(a)}}
function headingDir(h){
  var dx=Math.cos(h),dy=Math.sin(h);
  if(Math.abs(dx)>Math.abs(dy))return dx>0?"right":"left";
  return dy>0?"down":"up";
}
function dirVec(dir){return{up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[dir]}
