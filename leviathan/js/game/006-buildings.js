/* Leviathan game script 006 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
function drawBuilding(b,t){
  var x=b.x*TILE,y=b.y*TILE,w=b.w*TILE,h=b.h*TILE;
  ell(x+w/2,y+h+8,w*.56,15,"rgba(20,60,40,.22)");
  var wallTop=y+h*.34;
  R(x,wallTop,w,h*.66,b.wall);                                  /* walls */
  ctx.fillStyle="rgba(138,106,74,.55)";                         /* timber beams */
  for(var i=0;i<=b.w;i+=2)ctx.fillRect(x+i*TILE-2,wallTop,4,h*.66);
  ctx.fillRect(x,y+h-16,w,16);                                  /* stone base */
  ctx.fillStyle="#b8a888";
  for(var sx=0;sx<b.w;sx++)ctx.fillRect(x+sx*TILE+4,y+h-12,22,7);
  /* roof */
  ctx.fillStyle=b.roof;
  ctx.beginPath();
  ctx.moveTo(x-12,wallTop+6);ctx.lineTo(x+w*.16,y-14);ctx.lineTo(x+w*.84,y-14);ctx.lineTo(x+w+12,wallTop+6);
  ctx.closePath();ctx.fill();
  ctx.fillStyle=b.roofD;
  ctx.beginPath();
  ctx.moveTo(x+w*.16,y-14);ctx.lineTo(x+w*.84,y-14);ctx.lineTo(x+w+12,wallTop+6);ctx.lineTo(x+w*.62,wallTop+6);
  ctx.closePath();ctx.fill();
  ctx.strokeStyle="rgba(0,0,0,.14)";ctx.lineWidth=2.4;
  for(var ry=0;ry<3;ry++){var yy=y-2+ry*((wallTop-y)/3.4);
    ctx.beginPath();ctx.moveTo(x-6+ry*7,yy+8);ctx.lineTo(x+w+6-ry*7,yy+8);ctx.stroke();}
  R(x+w*.14,y-19,w*.72,7,"#6e4a2c");                            /* ridge */
  if(b.chimney){R(x+w*.74,y-34,17,26,"#b8765e");R(x+w*.74-2,y-38,21,7,"#8a5a48")}
  /* windows */
  var doorX=x+w/2;
  for(var wi=0;wi<b.w-1;wi+=2){
    var wx=x+16+wi*TILE;
    if(Math.abs(wx+13-doorX)<34)continue;
    R(wx,wallTop+22,26,30,"#6e4a2c");
    R(wx+3,wallTop+25,20,24,"#ffe9a8");
    ctx.fillStyle="#fff6d8";ctx.fillRect(wx+5,wallTop+27,7,9);
    ctx.fillStyle="#6e4a2c";ctx.fillRect(wx+12,wallTop+25,2.6,24);ctx.fillRect(wx+3,wallTop+36,20,2.6);
    R(wx-3,wallTop+52,32,6,"#8a5f3a");
    circ(wx+6,wallTop+50,3.4,"#e0657a");circ(wx+15,wallTop+48,3.4,"#f2a13a");circ(wx+24,wallTop+50,3.4,"#ff8ab0");
  }
  /* door */
  R(doorX-17,y+h-58,34,44,b.door);
  ctx.fillStyle=b.door;ctx.beginPath();ctx.arc(doorX,y+h-58,17,Math.PI,0);ctx.fill();
  ctx.strokeStyle="rgba(0,0,0,.25)";ctx.lineWidth=2.4;ctx.strokeRect(doorX-17,y+h-58,34,44);
  circ(doorX+10,y+h-36,3.2,"#f2cd72");
  R(doorX-22,y+h-14,44,7,"#b8a888");
  /* awning */
  if(b.awning){
    for(var ai=0;ai<8;ai++){ctx.fillStyle=ai%2?b.awning:"#fff6e0";
      ctx.beginPath();
      var ax=doorX-58+ai*14.5;
      ctx.moveTo(ax,y+h-72);ctx.lineTo(ax+14.5,y+h-72);ctx.lineTo(ax+17,y+h-56);ctx.lineTo(ax-2.5,y+h-56);
      ctx.closePath();ctx.fill();}
  }
  /* sign */
  if(b.sign){
    var sw=Math.min(w-18,230),sh=30,sx2=x+w/2-sw/2,sy2=wallTop-2;
    R(sx2-3,sy2-3,sw+6,sh+6,"#5e4630");
    R(sx2,sy2,sw,sh,b.signBg);
    ctx.strokeStyle="#f2cd72";ctx.lineWidth=2;ctx.strokeRect(sx2+3,sy2+3,sw-6,sh-6);
    ctx.fillStyle="#fff3d0";ctx.textAlign="center";ctx.textBaseline="middle";
    var fs=17;ctx.font="800 "+fs+"px Cinzel,serif";
    while(ctx.measureText(b.sign).width>sw-16&&fs>9){fs--;ctx.font="800 "+fs+"px Cinzel,serif"}
    ctx.fillText(b.sign,x+w/2,sy2+sh/2+1);
  }
  if(b.tower){                                                  /* magic turret */
    var tx2=x+w-16,ty2=y+h*.42;
    R(tx2-24,ty2-58,48,120,"#e8ddf2");
    ctx.fillStyle="rgba(122,90,200,.35)";ctx.fillRect(tx2-24,ty2-58,10,120);
    ctx.fillStyle="#7a5ac8";
    ctx.beginPath();ctx.moveTo(tx2-32,ty2-56);ctx.lineTo(tx2,ty2-112);ctx.lineTo(tx2+32,ty2-56);ctx.closePath();ctx.fill();
    circ(tx2,ty2-118,7+Math.sin(t*2.4)*1.2,"#b8a8f2");circ(tx2-2,ty2-121,2.4,"#ffffff");
    R(tx2-9,ty2-44,18,24,"#6e4a2c");R(tx2-6,ty2-41,12,18,"#ffe9a8");
  }
  if(b.workshop){                                               /* gears + boiler pipe */
    [[x+34,y+h-44,20,1],[x+70,y+h-30,14,-1.4]].forEach(function(gr){
      ctx.save();ctx.translate(gr[0],gr[1]);ctx.rotate(t*gr[3]);
      ctx.fillStyle="#c8983a";
      for(var gi2=0;gi2<8;gi2++){ctx.save();ctx.rotate(gi2*Math.PI/4);ctx.fillRect(-4,-gr[2]-5,8,10);ctx.restore()}
      circ(0,0,gr[2],"#d8a84a");circ(0,0,gr[2]*.42,"#8a6a3a");
      ctx.restore();
    });
    R(x+w-44,y-44,20,66,"#a85a48");R(x+w-47,y-50,26,9,"#7a4234"); /* stack */
    ctx.strokeStyle="#c8983a";ctx.lineWidth=6;ctx.beginPath();
    ctx.moveTo(x+w-34,y+18);ctx.lineTo(x+w-34,y+h-30);ctx.lineTo(x+w-70,y+h-30);ctx.stroke();
  }
}
function drawTree(tr,t){
  var x=(tr.x+.5)*TILE,y=(tr.y+1)*TILE;
  shadow(tr.x+.5,tr.y+1,.62*tr.s);
  R(x-4,y-26*tr.s,8,26*tr.s,"#7a5234");
  if(tr.pine){
    ctx.fillStyle="#2e8a52";
    [[34,58],[27,80],[19,100]].forEach(function(lv){
      ctx.beginPath();
      ctx.moveTo(x-lv[0]*tr.s,y-14*tr.s);ctx.lineTo(x,y-lv[1]*tr.s);ctx.lineTo(x+lv[0]*tr.s,y-14*tr.s);
      ctx.closePath();ctx.fill();
      ctx.fillStyle="#37a05e";
    });
  }else{
    var sway=Math.sin(t*1.3+tr.x)*1.6;
    circ(x-19*tr.s+sway,y-48*tr.s,22*tr.s,"#3e9a52");
    circ(x+19*tr.s+sway,y-48*tr.s,22*tr.s,"#46aa5c");
    circ(x+sway,y-68*tr.s,27*tr.s,"#52ba68");
    circ(x-9*tr.s+sway,y-76*tr.s,8*tr.s,"#6fce78");
    circ(x+13*tr.s+sway,y-58*tr.s,3.4,"#e0654f");circ(x-20*tr.s+sway,y-42*tr.s,3.4,"#e0654f");
  }
}
function drawPalm(p,t){
  var x=(p.x+.5)*TILE,y=(p.y+1)*TILE;
  shadow(p.x+.5,p.y+1,.55);
  ctx.strokeStyle="#a8845e";ctx.lineWidth=7;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(x,y);
  ctx.quadraticCurveTo(x+p.lean*46,y-44,x+p.lean*86,y-78);ctx.stroke();
  var tx2=x+p.lean*86,ty2=y-78;
  ctx.strokeStyle="#3e9a52";ctx.lineWidth=5;
  for(var i=0;i<7;i++){
    var a=-.25-i*.42+Math.sin(t*1.6+p.x+i)*.05;
    ctx.beginPath();ctx.moveTo(tx2,ty2);
    ctx.quadraticCurveTo(tx2+Math.cos(a)*30,ty2+Math.sin(a)*24-13,tx2+Math.cos(a)*48,ty2+Math.sin(a)*34+9);
    ctx.stroke();
  }
  circ(tx2-6,ty2+6,5,"#8a6a44");circ(tx2+6,ty2+7,5,"#7a5c3a");
}
function drawLamp(l,t){
  var x=(l.x+.5)*TILE,y=(l.y+1)*TILE;
  var glow=ctx.createRadialGradient(x,y-52,2,x,y-52,44);
  glow.addColorStop(0,"rgba(255,220,140,.5)");glow.addColorStop(1,"rgba(255,220,140,0)");
  ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y-52,44,0,6.283);ctx.fill();
  R(x-2.4,y-50,4.8,50,"#3a4a5e");
  R(x-8,y-66,16,18,"#3a4a5e");R(x-5.4,y-63,10.8,12,"#ffe9a8");
  ctx.fillStyle="#2e3c4c";ctx.beginPath();
  ctx.moveTo(x-11,y-66);ctx.lineTo(x,y-76);ctx.lineTo(x+11,y-66);ctx.closePath();ctx.fill();
  ell(x,y,10,4,"#8a94a4");
}
function drawStall(s){
  var x=s.x*TILE,y=s.y*TILE,w=3*TILE;
  ell(x+w/2,y+66,w*.54,11,"rgba(20,60,40,.22)");
  R(x+6,y+34,w-12,30,"#a8784e");
  R(x,y+28,w,10,"#c89864");
  s.goods.forEach(function(c,i){for(var j=0;j<3;j++)circ(x+18+i*30+j*8,y+24-(j%2)*5,6.4,c)});
  R(x+8,y+2,5,34,"#7a5234");R(x+w-13,y+2,5,34,"#7a5234");
  for(var i=0;i<8;i++){ctx.fillStyle=i%2?s.canopy:"#fff6e0";
    ctx.beginPath();
    var ax=x-6+i*((w+12)/8);
    ctx.moveTo(ax,y+8);ctx.lineTo(ax+(w+12)/8,y+8);ctx.lineTo(ax+(w+12)/8+4,y-14);ctx.lineTo(ax+4,y-14);
    ctx.closePath();ctx.fill();}
  R(x+2,y+64,26,26,"#c89864");ctx.strokeStyle="#8a5f3a";ctx.lineWidth=2;ctx.strokeRect(x+2,y+64,26,26);
}
function drawFountain(t){
  var x=45.5*TILE,y=25.5*TILE;
  ell(x,y+34,58,15,"rgba(20,60,40,.25)");
  ell(x,y+18,56,24,"#b8c4cc");ell(x,y+13,56,24,"#d8e2e8");
  ell(x,y+13,47,19,"#4ab8dc");
  ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){ctx.beginPath();
    ctx.ellipse(x,y+13,14+i*12+Math.sin(t*2.6+i)*2.4,6+i*4.6,0,0,6.283);ctx.stroke();}
  R(x-6,y-16,12,30,"#a8b4bc");ell(x,y-18,24,9,"#c8d4da");ell(x,y-20,19,7,"#5cc8e8");
  /* verdigris serpent */
  ctx.strokeStyle="#3a9a8a";ctx.lineWidth=9;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(x,y-20);
  ctx.quadraticCurveTo(x+16,y-38,x+2,y-52);
  ctx.quadraticCurveTo(x-9,y-63,x+6,y-70);ctx.stroke();
  ell(x+10,y-72,11,7.4,"#3a9a8a");
  circ(x+13,y-75,2.2,"#ffe9a8");
  ctx.fillStyle="#2e7a6e";
  ctx.beginPath();ctx.moveTo(x-2,y-62);ctx.lineTo(x-16,y-70);ctx.lineTo(x-4,y-50);ctx.closePath();ctx.fill();
  /* falling water sparkles */
  ctx.fillStyle="rgba(210,245,255,.9)";
  for(var j=0;j<14;j++){
    var ph=(t*.75+hash2(j,3))%1,a=hash2(3,j)*6.283;
    ctx.fillRect(x+Math.cos(a)*(6+ph*34),y-20+ph*30,2.6,4.4);
  }
}
function drawShrine(t){
  var cx=14.5*TILE,cy=24.5*TILE;
  for(var a=0;a<7;a++){
    var sa=a/7*Math.PI*2,sx=cx+Math.cos(sa)*2.2*TILE,sy=cy+Math.sin(sa)*2*TILE;
    var hh=34+hash2(a,9)*22;
    R(sx-9,sy-hh,18,hh,"#9aa4ae");R(sx-9,sy-hh,7,hh,"#b4bec6");
    ell(sx,sy+3,13,4.4,"rgba(20,60,40,.25)");
  }
  ell(cx,cy+8,20,8,"#a8b4bc");
  var glow=ctx.createRadialGradient(cx,cy-16,2,cx,cy-16,38);
  glow.addColorStop(0,"rgba(140,240,220,.65)");glow.addColorStop(1,"rgba(140,240,220,0)");
  ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy-16,38,0,6.283);ctx.fill();
  circ(cx,cy-16+Math.sin(t*1.8)*3,9,"#6fd8c8");circ(cx-3,cy-20+Math.sin(t*1.8)*3,3,"#ffffff");
}
function drawStone(s){
  var x=s.x*TILE,y=(s.y+.6)*TILE,hh=s.h*TILE;
  ell(x,y+4,20,6,"rgba(20,60,40,.28)");
  ctx.save();ctx.translate(x,y);ctx.rotate(s.lean);
  R(-12,-hh,24,hh,"#9aa4ae");R(-12,-hh,9,hh,"#bcc6ce");
  ctx.fillStyle="#7e8894";ctx.beginPath();
  ctx.moveTo(-12,-hh);ctx.lineTo(4,-hh-9);ctx.lineTo(12,-hh+3);ctx.lineTo(12,-hh);ctx.closePath();ctx.fill();
  ctx.strokeStyle="rgba(70,90,80,.8)";ctx.lineWidth=2.2;
  ctx.beginPath();ctx.moveTo(-4,-hh+16);ctx.lineTo(3,-hh+34);ctx.lineTo(-3,-hh+52);ctx.stroke();
  circ(5,-hh+22,4.4,"#58a84a");circ(-6,-30,5,"#4e9a54");
  ctx.restore();
}
function drawPortal(cx,cy,t){
  var x=cx*TILE,y=cy*TILE;
  for(var a=0;a<7;a++){
    var sa=a/7*Math.PI*2,sx=x+Math.cos(sa)*2.3*TILE,sy=y+Math.sin(sa)*1.7*TILE;
    var hh=40+hash2(a,4)*26;
    R(sx-9,sy-hh,18,hh,"#8a94a8");R(sx-9,sy-hh,7,hh,"#aeb8cc");
    ell(sx,sy+3,13,4.4,"rgba(20,40,60,.3)");
  }
  var pulse=.75+Math.sin(t*2.4)*.25;
  var glow=ctx.createRadialGradient(x,y-34,2,x,y-34,64*pulse);
  glow.addColorStop(0,"rgba(190,170,255,.9)");
  glow.addColorStop(.45,"rgba(120,220,240,.55)");
  glow.addColorStop(1,"rgba(120,220,240,0)");
  ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y-34,64*pulse,0,6.283);ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.85)";ctx.lineWidth=3;
  for(var i=0;i<3;i++){
    ctx.beginPath();
    ctx.arc(x,y-34,14+i*11,t*(1.2+i*.5)+i*2.1,t*(1.2+i*.5)+i*2.1+3.6);
    ctx.stroke();
  }
  circ(x,y-34,7,"#ffffff");
}
function drawDoorArch(t,ax,ay){
  var x=(ax==null?26.5:ax)*TILE,y=(ay==null?77:ay)*TILE;
  ell(x,y+8,44,11,"rgba(20,60,40,.3)");
  R(x-40,y-78,22,82,"#8a94a0");R(x+18,y-78,22,82,"#8a94a0");
  R(x-40,y-78,9,82,"#aeb8c0");R(x+18,y-78,9,82,"#aeb8c0");
  R(x-48,y-96,96,24,"#9aa4ae");R(x-48,y-96,96,8,"#bcc6ce");
  R(x-18,y-72,36,76,"#14202c");
  var glow=ctx.createRadialGradient(x,y-36,3,x,y-36,52);
  glow.addColorStop(0,"rgba(110,220,230,"+(.34+Math.sin(t*2.2)*.1)+")");glow.addColorStop(1,"rgba(110,220,230,0)");
  ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y-36,52,0,6.283);ctx.fill();
  circ(x,y-84,6,"#6fd8c8");circ(x-2,y-86,2,"#ffffff");
}
function drawChest(c,t){
  var x=c.x*TILE,y=c.y*TILE;
  ell(x,y+13,24,7,"rgba(20,60,40,.3)");
  R(x-21,y-8,42,22,"#a86a3e");
  ctx.strokeStyle="#6e4526";ctx.lineWidth=2.4;ctx.strokeRect(x-21,y-8,42,22);
  var lidLift=c.opened?c.lidT*17:0;
  R(x-23,y-24-lidLift,46,17,"#bc7c46");
  ctx.strokeStyle="#6e4526";ctx.strokeRect(x-23,y-24-lidLift,46,17);
  R(x-23,y-13-lidLift,46,5,"#8a5a34");
  R(x-4,y-13-lidLift,8,11,"#f2cd72");
  if(c.opened){circ(x,y-16-lidLift*.4,7,"rgba(255,233,168,.9)")}
  else if(Math.sin(t*3+c.x)>.72){circ(x+13,y-27,2.6,"#ffffff")}
}
function drawPickup(p,t){
  var x=p.x*TILE,y=p.y*TILE+Math.sin(t*2.8+p.ph)*3.4;
  ell(p.x*TILE,p.y*TILE+11,13,4.4,"rgba(20,60,40,.25)");
  if(p.kind==="potion"||p.kind==="tonic"){
    var c=p.kind==="potion"?"#e0452f":"#2a8ad8";
    circ(x,y+2,10,"#f2f8fa");ell(x,y+6,8.4,6,c);R(x-3,y-13,6,7,"#c89864");
    circ(x-3.4,y-2,2.6,"#ffffff");
  }else if(p.kind==="herb"){
    ctx.strokeStyle="#3e9a52";ctx.lineWidth=3.4;ctx.lineCap="round";
    for(var i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(x,y+9);
      ctx.quadraticCurveTo(x+i*4,y-2,x+i*6,y-11-Math.abs(i)*-2);ctx.stroke();}
    circ(x,y-6,3.6,"#8ad86a");
  }else if(p.kind==="gold"){
    ell(x,y+4,12,10,"#c89864");R(x-4,y-11,8,7,"#a8784e");
    circ(x+8,y+9,5,"#f2cd72");circ(x-8,y+10,4.4,"#ffe08a");
  }else if(p.kind==="shell"){
    ctx.strokeStyle="#f2d8c0";ctx.lineWidth=4.4;
    ctx.beginPath();ctx.arc(x,y,9,.6,5.6);ctx.stroke();
    ctx.beginPath();ctx.arc(x+1,y,5,1.2,6);ctx.stroke();
    circ(x+8,y+6,3.6,"#e8b8a0");
  }else if(p.kind==="gear"){
    ctx.save();ctx.translate(x,y);ctx.rotate(t*1.2+p.ph);
    ctx.fillStyle="#d8a84a";
    for(var gi3=0;gi3<8;gi3++){ctx.save();ctx.rotate(gi3*Math.PI/4);ctx.fillRect(-3,-14,6,8);ctx.restore()}
    circ(0,0,10,"#e8bc4e");circ(0,0,4.4,"#8a6a3a");
    ctx.restore();
  }else if(p.kind==="bread"){
    ell(x,y+2,14,9,"#e0aa64");
    ctx.strokeStyle="#b87f42";ctx.lineWidth=2.4;
    [-7,0,7].forEach(function(off){ctx.beginPath();ctx.moveTo(x+off-3,y-4);ctx.lineTo(x+off+3,y+2);ctx.stroke()});
  }
}
function drawSign(s){
  var x=(s.x+.5)*TILE,y=(s.y+1)*TILE;
  shadow(s.x+.5,s.y+1,.34);
  R(x-2.6,y-40,5.2,40,"#7a5234");
  R(x-24,y-58,48,21,"#a8784e");
  ctx.strokeStyle="#6e4a2c";ctx.lineWidth=2.4;ctx.strokeRect(x-24,y-58,48,21);
  ctx.fillStyle="#fff3d0";ctx.font="800 14px 'Alegreya Sans',sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("← →",x,y-47);
  R(x-19,y-35,38,15,"#bc8a5c");ctx.strokeRect(x-19,y-35,38,15);
}
function drawGate(){
  var x=45*TILE,y=6*TILE;
  [-2.4,2.4].forEach(function(off){
    R(x+off*TILE-14,y-58,28,72,"#b8c0c6");R(x+off*TILE-14,y-58,10,72,"#d0d8de");
    R(x+off*TILE-18,y-68,36,12,"#9aa4ae");
    circ(x+off*TILE,y-44,5,"#ffe9a8");
  });
  R(x-2.4*TILE,y-84,4.8*TILE,17,"#7a5234");
  ctx.fillStyle="#fff3d0";ctx.font="800 15px Cinzel,serif";
  ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText("GULVANE HARBOR",x,y-75);
}
function drawLighthouse(t){
  var x=92.5*TILE,y=67*TILE;
  ell(x,y+8,30,9,"rgba(16,70,100,.3)");
  R(x-13,y-72,26,76,"#ffffff");
  R(x-13,y-56,26,15,"#e0452f");R(x-13,y-26,26,15,"#e0452f");
  R(x-9,y-88,18,17,"#ffe9a8");ctx.strokeStyle="#5e6a74";ctx.lineWidth=2.4;ctx.strokeRect(x-9,y-88,18,17);
  ctx.fillStyle="#3a4a5e";ctx.beginPath();
  ctx.moveTo(x-14,y-88);ctx.lineTo(x,y-104);ctx.lineTo(x+14,y-88);ctx.closePath();ctx.fill();
  var beamA=t*.5;
  ctx.save();ctx.globalAlpha=.16;ctx.fillStyle="#fff3b0";
  ctx.beginPath();ctx.moveTo(x,y-80);
  ctx.lineTo(x+Math.cos(beamA)*190,y-80+Math.sin(beamA)*44-24);
  ctx.lineTo(x+Math.cos(beamA)*190,y-80+Math.sin(beamA)*44+24);
  ctx.closePath();ctx.fill();ctx.restore();
}
function drawPillar(px,py){
  var x=(px+.5)*TILE,y=(py+1)*TILE;
  ell(x,y+3,17,5,"rgba(0,0,0,.35)");
  R(x-11,y-56,22,58,"#8a94a4");R(x-11,y-56,8,58,"#a8b2be");
  R(x-15,y-64,30,10,"#78828f");R(x-15,y-8,30,9,"#78828f");
  circ(x+5,y-34,4.4,"#58a87a");
}
function drawTorch(tx,ty,t){
  var x=(tx+.5)*TILE,y=(ty+.5)*TILE;
  var glow=ctx.createRadialGradient(x,y-8,2,x,y-8,58);
  glow.addColorStop(0,"rgba(255,190,90,.55)");glow.addColorStop(1,"rgba(255,190,90,0)");
  ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y-8,58,0,6.283);ctx.fill();
  R(x-2.4,y-2,4.8,15,"#6e4a2c");
  var fl=Math.sin(t*11+tx*3+ty)*2;
  ell(x+fl*.4,y-10,6.4,10+fl,"#f28a3a");
  ell(x+fl*.3,y-8,3.6,6.4,"#ffe08a");
}
