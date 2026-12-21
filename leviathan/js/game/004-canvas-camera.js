/* Leviathan game script 004 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ---------- canvas & camera ---------- */
var cv=$("cv"),ctx=cv.getContext("2d");
var TILE=32,VW=0,VH=0,SCALE=1.6;
var cam={x:45.5*TILE,y:27*TILE};
function resize(){
  VW=innerWidth;VH=innerHeight;
  var dpr=Math.min(window.devicePixelRatio||1,2);
  cv.width=VW*dpr;cv.height=VH*dpr;
  var tileScreen=clamp(Math.min(VW,VH*1.25)/15,34,62);
  SCALE=tileScreen/TILE*dpr;
  cv.dataset.dpr=dpr;
}
addEventListener("resize",resize);resize();
function viewW(){return VW/(SCALE/ (cv.dataset.dpr||1))}       /* world px visible */
function worldToScreen(wx,wy){                                  /* tile coords → css px */
  var dpr=cv.dataset.dpr||1,s=SCALE/dpr;
  return{x:(wx*TILE-cam.x)*s+VW/2,y:(wy*TILE-cam.y)*s+VH/2};
}
function R(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}    /* world-px rect */
function circ(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill()}
function ell(x,y,rx,ry,c){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,6.283);ctx.fill()}

/* ---------- particles & ambient critters ---------- */
var particles=[];
function spawnBurst(x,y,color,n,speed,life,size,up){
  for(var i=0;i<n;i++){
    var a=Math.random()*6.283,s=speed*rand(.3,1);
    particles.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-(up||0),
      t:0,life:life*rand(.6,1.1),color:color,size:size||.09,map:P.map});
  }
}
function spawnPuff(x,y,color,size,life,vy){
  particles.push({x:x+rand(-.08,.08),y:y,vx:rand(.05,.22),vy:vy||-.55,
    t:0,life:life||2.2,color:color,size:size||.22,map:P.map,puff:true});
}
var gulls=[];
for(var gi=0;gi<7;gi++)gulls.push({x:rand(20,90),y:rand(44,66),r:rand(6,16),sp:rand(.08,.16)*(gi%2?1:-1),ph:rand(0,6.28),cx:rand(30,75),cy:rand(48,60)});
var cloudShadows=[];
for(var ci=0;ci<5;ci++)cloudShadows.push({x:rand(10,100),y:rand(8,52),r:rand(7,13),sp:rand(.25,.5)});

/* ---------- tile painting ---------- */
function drawTile(map,tx,ty,t){
  var m=MAPS[map],type=m.tiles[ty][tx],x=tx*TILE,y=ty*TILE,h=hash2(tx,ty);
  var i;
  if(type===T.GRASS||type===T.IGRASS){
    R(x,y,TILE,TILE,h>.72?"#63c26e":(h>.36?"#58b862":"#4fae5c"));
    ctx.fillStyle=h>.5?"#6fce78":"#47a354";
    for(i=0;i<5;i++){var gx=x+4+hash2(tx*7+i,ty)*24,gy=y+5+hash2(tx,ty*7+i)*22;
      ctx.fillRect(gx,gy,2,5);ctx.fillRect(gx+3,gy+2,2,4);}
    if(h>.9){circ(x+8+h*14,y+9+h*12,2.6,["#ff8ab0","#fff3b0","#ffffff"][tx%3]);circ(x+8+h*14,y+9+h*12,1.1,"#f2a13a")}
  }else if(type===T.PATH||type===T.PLAZA){
    R(x,y,TILE,TILE,type===T.PLAZA?"#ecd9ac":"#e2cc9c");
    ctx.fillStyle=type===T.PLAZA?"#e0c996":"#d6bc88";
    for(var cy=0;cy<3;cy++)for(var cx=0;cx<3;cx++){
      ctx.beginPath();
      ctx.ellipse(x+6+cx*11+(cy%2?3:-1),y+6+cy*11,4.6,3.8,0,0,6.283);ctx.fill();
    }
    ctx.fillStyle="rgba(255,255,255,.3)";
    ctx.fillRect(x+4+h*18,y+5,5,2);
  }else if(type===T.DIRT){
    R(x,y,TILE,TILE,h>.5?"#c8a878":"#bd9c6c");
    ctx.fillStyle="#a8845a";
    for(i=0;i<4;i++)ctx.fillRect(x+4+hash2(tx+i,ty*3)*24,y+4+hash2(tx*3,ty+i)*24,4,3);
  }else if(type===T.SAND||type===T.ISAND){
    R(x,y,TILE,TILE,h>.5?"#f6dd9e":"#f2d492");
    ctx.fillStyle="#e4c27e";
    for(i=0;i<5;i++)ctx.fillRect(x+3+hash2(tx*5+i,ty)*26,y+3+hash2(tx,ty*5+i)*26,3,2);
    if(h>.93){circ(x+16,y+16,4,"#fff0e0");circ(x+16,y+16,2,"#f2b8a0")}
  }else if(type===T.SEA||type===T.SHALLOW){
    var deep=type===T.SEA;
    R(x,y,TILE,TILE,deep?(h>.5?"#2a9ec8":"#2796c0"):"#5cc8dc");
    ctx.strokeStyle=deep?"rgba(255,255,255,.4)":"rgba(255,255,255,.65)";
    ctx.lineWidth=2;ctx.beginPath();
    var wy=y+9+((h*20+t*14)%18);
    ctx.moveTo(x+4,wy);ctx.quadraticCurveTo(x+11,wy-3.4,x+18,wy);
    ctx.quadraticCurveTo(x+24,wy+3,x+29,wy);ctx.stroke();
    if(h>.86){ctx.fillStyle="rgba(255,255,255,.8)";ctx.fillRect(x+6+h*16,y+6+((h*30+t*10)%20),4,2)}
    /* foam where water meets land */
    ctx.fillStyle="rgba(255,255,255,.75)";
    var foamOff=Math.sin(t*2.2+tx*.7+ty)*2;
    if(ty>0&&m.tiles[ty-1][tx]!==T.SEA&&m.tiles[ty-1][tx]!==T.SHALLOW)ctx.fillRect(x,y+foamOff,TILE,3.4);
    if(tx>0&&m.tiles[ty][tx-1]!==T.SEA&&m.tiles[ty][tx-1]!==T.SHALLOW)ctx.fillRect(x+foamOff,y,3.4,TILE);
    if(tx<m.w-1&&m.tiles[ty][tx+1]!==T.SEA&&m.tiles[ty][tx+1]!==T.SHALLOW)ctx.fillRect(x+TILE-3.4-foamOff,y,3.4,TILE);
  }else if(type===T.DOCK){
    R(x,y,TILE,TILE,"#b8845a");
    ctx.fillStyle=h>.5?"#c89264":"#a8784e";
    ctx.fillRect(x,y+2,TILE,13);ctx.fillRect(x,y+17,TILE,13);
    ctx.fillStyle="#8a5f3a";ctx.fillRect(x,y+15,TILE,2);ctx.fillRect(x,y+30,TILE,2);
    ctx.fillStyle="#6e4a2c";
    ctx.fillRect(x+3,y+6,3,3);ctx.fillRect(x+26,y+21,3,3);
  }else if(type===T.HILL){
    R(x,y,TILE,TILE,"#3e9a52");
    ell(x+16,y+19,15,11,"#358a46");
    ell(x+11,y+13,9,8,"#46aa5c");ell(x+22,y+12,8,7,"#3f9e54");
    ctx.fillStyle="#2e7a3c";ctx.fillRect(x+14,y+22,4,7);
    if(h>.8)circ(x+9+h*12,y+10,2.4,"#ff8ab0");
  }else if(type===T.DFLOOR){
    R(x,y,TILE,TILE,h>.5?"#8a94a4":"#7e8898");
    ctx.strokeStyle="#646e7e";ctx.lineWidth=2;
    ctx.strokeRect(x+1,y+1,TILE-2,TILE-2);
    ctx.beginPath();ctx.moveTo(x+(h>.5?16:0),y);ctx.lineTo(x+(h>.5?16:32),y+32);ctx.stroke();
    if(h>.88){ctx.fillStyle="#5e9a7a";ctx.fillRect(x+6+h*14,y+20,7,4)}
  }else if(type===T.DWALL){
    var below=ty<m.h-1?m.tiles[ty+1][tx]:T.DWALL;
    if(below===T.DFLOOR||below===T.DWATER||below===T.BRIDGE){
      R(x,y,TILE,TILE,"#5e6878");                              /* brick face */
      ctx.fillStyle="#4c5464";
      ctx.fillRect(x,y+10,TILE,3);ctx.fillRect(x,y+21,TILE,3);
      ctx.fillRect(x+((tx%2)*16),y,3,10);ctx.fillRect(x+(((tx+1)%2)*16),y+13,3,8);
      R(x,y,TILE,5,"#78828f");
    }else{
      R(x,y,TILE,TILE,h>.5?"#424c5c":"#3a4452");               /* wall top */
      ctx.fillStyle="#323c4a";
      if(h>.6)ctx.fillRect(x+5+h*16,y+8,8,4);
      if(h>.85)circ(x+10+h*12,y+18,3,"#4a7a68");
    }
  }else if(type===T.DWATER){
    R(x,y,TILE,TILE,"#1f7a9e");
    ctx.strokeStyle="rgba(190,240,255,.55)";ctx.lineWidth=2;ctx.beginPath();
    var dwy=y+10+((h*18+t*11)%14);
    ctx.moveTo(x+3,dwy);ctx.quadraticCurveTo(x+11,dwy-3,x+19,dwy);ctx.quadraticCurveTo(x+25,dwy+2.6,x+30,dwy);ctx.stroke();
  }else if(type===T.BRIDGE){
    R(x,y,TILE,TILE,"#1f7a9e");
    R(x+2,y,28,TILE,"#b8845a");
    ctx.fillStyle="#8a5f3a";
    for(i=0;i<4;i++)ctx.fillRect(x+2,y+4+i*8,28,2.4);
    ctx.fillStyle="#6e4a2c";ctx.fillRect(x+2,y,3,TILE);ctx.fillRect(x+27,y,3,TILE);
  }
}
