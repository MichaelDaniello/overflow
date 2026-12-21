/* Leviathan game script 005 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ---------- sprites (original, drawn in code) ---------- */
function shadow(x,y,rx){ell(x*TILE,y*TILE,rx*TILE,rx*TILE*.36,"rgba(20,60,40,.28)")}
function drawPerson(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  var cx=x*TILE,feet=y*TILE,u=2.05;                            /* sprite pixel */
  var bob=moving?Math.abs(Math.sin(walkPh))*1.6:Math.sin(walkPh*.5)*.5;
  var top=feet-24*u-bob;
  function px(gx,gy,w,h,c){R(cx+gx*u,top+gy*u,w*u,h*u,c)}
  shadow(x,y,.42);
  var legSwing=moving?Math.sin(walkPh)*2.2:0;
  var armSwing=moving?Math.sin(walkPh)*1.8:0;
  var skin=look.skin,hair=look.hair,tunic=look.tunic;
  var pants=look.pants||"#5e4a34";
  if(dir==="left"||dir==="right"){
    var f=dir==="right"?1:-1;
    if(look.cloak)px(-f*6,8,5,13,look.cloak);
    /* legs stride */
    px(-3+legSwing*.7,17,3,6,pants);px(1-legSwing*.7,17,3,6,pants);
    px(-3.4+legSwing*.7,22.4,4,1.8,"#4a3423");px(.6-legSwing*.7,22.4,4,1.8,"#4a3423");
    if(look.skirt){px(-4.5,13,9,4,look.skirt);px(-5.5,16.4,11,2.6,look.skirt)}
    px(-4,9,8,8,tunic);px(-4,15,8,2,"#6e4a2c");              /* torso + belt */
    if(look.apron)px(f>0?1:-4,10,3.4,7,look.apron);
    if(look.satchel)px(-f*6.4,13,3.4,4,"#a8845e");
    /* arm */
    var ay=10+armSwing*.55;
    px(f*3.4,ay,2.6,5.4,tunic);px(f*3.4,ay+5.4,2.6,2.2,skin);
    if(opts.sword&&!opts.swing){                              /* sword at hip */
      ctx.save();ctx.translate(cx+f*5*u,top+15*u);ctx.rotate(f*.7);
      R(-1.4,0,2.8,13,"#d8e4ea");R(-3.4,-2.4,6.8,2.4,"#c8983a");ctx.restore();
    }
    /* head */
    px(-3.6+f*.8,1,7.6,8,skin);
    if(look.hood){px(-4.6+f*.4,-.6,9.4,4,look.hood);px(-f*5.4,2,3.4,8,look.hood)}
    else if(look.hat){px(-6,1.4,12,1.8,look.hat);px(-3.4,-1.8,6.8,3.4,look.hat)}
    else{px(-4.2+f*.4,-.4,8.4,3.6,hair);px(-f*4.6,2.4,3,5.6,hair);
      if(look.bun)px(-f*5.6,-1.6,3.6,3.4,hair);}
    if(look.headband)px(-4+f*.6,2,8,2,look.headband);
    if(!look.hood)px(f*2.6,4.6,1.3,2,"#2a2118");             /* eye */
    if(look.beard)px(f>0?1.4:-4.6,6.4,3.4,4.4,hair);
    if(opts.staff){R(cx+f*7.4*u,top-2*u,2.6,27*u,"#6e4a2c");circ(cx+f*7.4*u+1.3,top-3.4*u,4.6,"#b8a8f2");circ(cx+f*7.4*u,top-4.6*u,1.7,"#ffffff")}
    if(opts.lantern){R(cx+f*6*u,top+13*u,7,9,"#8a6a3a");R(cx+f*6*u+1.6,top+14.6*u,3.8,5.8,"#ffe9a8")}
    if(opts.carry){R(cx-7*u,top+8*u,14*u,9*u,"#c89864");ctx.strokeStyle="#8a5f3a";ctx.lineWidth=2;ctx.strokeRect(cx-7*u,top+8*u,14*u,9*u)}
  }else{
    var back=dir==="up";
    if(look.cloak)px(-6.4,8,12.8,13.4,look.cloak);
    /* legs */
    px(-4.2,17-Math.max(0,legSwing)*.35,3.2,6,pants);
    px(1,17-Math.max(0,-legSwing)*.35,3.2,6,pants);
    px(-4.6,22.4-Math.max(0,legSwing)*.35,4,1.8,"#4a3423");
    px(.6,22.4-Math.max(0,-legSwing)*.35,4,1.8,"#4a3423");
    if(look.skirt){px(-5.4,13,10.8,4,look.skirt);px(-6.4,16.4,12.8,2.8,look.skirt)}
    /* arms */
    var aL=opts.carry||opts.rod?-1.4:armSwing*.5,aR=opts.carry?1.4:-armSwing*.5;
    if(opts.castArm)aR=-6;
    px(-7.4,9.6+aL,2.8,6,tunic);px(-7.4,15.4+aL,2.8,2.4,skin);
    px(4.6,9.6+aR,2.8,6,tunic);px(4.6,15.4+aR,2.8,2.4,skin);
    /* torso */
    px(-5,9,10,8,tunic);px(-5,15,10,2,"#6e4a2c");px(-1,15.2,2,1.6,"#f2cd72");
    if(look.apron&&!back)px(-3.2,10,6.4,7.4,look.apron);
    if(look.satchel)px(back?3.4:-6.8,13,3.4,4,"#a8845e");
    if(opts.sword&&back){                                     /* sword across the back */
      ctx.save();ctx.translate(cx,top+11*u);ctx.rotate(.72);
      R(-1.5,-15,3,19,"#d8e4ea");R(-3.6,3.4,7.2,2.6,"#c8983a");R(-1.3,6,2.6,4.4,"#6e4a2c");ctx.restore();
    }
    /* head */
    px(-4.2,1,8.4,8,skin);
    if(look.hood){
      px(-5.4,-.8,10.8,4.2,look.hood);px(-5.4,2,2.6,8,look.hood);px(2.8,2,2.6,8,look.hood);
      if(back)px(-5.4,1,10.8,9,look.hood);
    }else if(look.hat){
      px(-6.4,1.6,12.8,1.9,look.hat);px(-3.6,-1.9,7.2,3.6,look.hat);
      if(back)px(-4.2,3.4,8.4,5.6,hair);
    }else if(look.bald){
      px(-4.2,3.4,2,5,hair);px(2.2,3.4,2,5,hair);
      if(back)px(-4.2,1,8.4,8,hair);
    }else{
      px(-4.6,-.5,9.2,3.8,hair);px(-4.6,2.6,2.2,5.4,hair);px(2.4,2.6,2.2,5.4,hair);
      if(look.bun)px(-2,-2.4,4,3.2,hair);
      if(back)px(-4.6,1,9.2,9,hair);
    }
    if(look.headband)px(-4.4,2.2,8.8,2,look.headband);
    if(!back){
      px(-2.7,4.8,1.3,2.1,"#2a2118");px(1.4,4.8,1.3,2.1,"#2a2118");
      px(-3.9,6.6,1.7,1.1,"rgba(240,140,120,.75)");px(2.2,6.6,1.7,1.1,"rgba(240,140,120,.75)");
      if(look.beard){px(-3.4,6.6,6.8,4.6,hair);px(-1,7.2,2,1.2,skin)}
      else px(-.8,7.4,1.7,.9,"#a85a4a");
    }
    if(opts.staff){R(cx+7.6*u,top-2*u,2.6,27*u,"#6e4a2c");circ(cx+7.6*u+1.3,top-3.4*u,4.6,"#b8a8f2");circ(cx+7.6*u,top-4.6*u,1.7,"#ffffff")}
    if(opts.lantern){R(cx+6.4*u,top+13*u,7,9,"#8a6a3a");R(cx+6.4*u+1.6,top+14.6*u,3.8,5.8,"#ffe9a8")}
    if(opts.carry){R(cx-7*u,top+8*u,14*u,9*u,"#c89864");ctx.strokeStyle="#8a5f3a";ctx.lineWidth=2;ctx.strokeRect(cx-7*u,top+8*u,14*u,9*u)}
    if(opts.rod){ctx.strokeStyle="#6e4a2c";ctx.lineWidth=2.4;ctx.beginPath();
      ctx.moveTo(cx+5*u,top+13*u);ctx.lineTo(cx+15*u,top+1*u);ctx.stroke();
      ctx.strokeStyle="rgba(255,255,255,.7)";ctx.lineWidth=1;ctx.beginPath();
      ctx.moveTo(cx+15*u,top+1*u);ctx.lineTo(cx+15*u,top+13*u);ctx.stroke();}
  }
  if(opts.flash){ctx.fillStyle="rgba(255,90,70,.45)";
    ctx.beginPath();ctx.ellipse(cx,top+12*u,9*u,13*u,0,0,6.283);ctx.fill();}
}
function drawSwing(x,y,dir,t01){
  var cx=x*TILE,cy=y*TILE-14;
  var base={down:Math.PI/2,up:-Math.PI/2,left:Math.PI,right:0}[dir];
  var a=base-1.65+t01*3.1;
  ctx.save();
  ctx.strokeStyle="rgba(255,255,255,.9)";ctx.lineWidth=5;ctx.lineCap="round";
  ctx.beginPath();ctx.arc(cx,cy,54,base-1.65,base-1.65+t01*3.1);ctx.stroke();
  ctx.strokeStyle="rgba(255,224,138,.85)";ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*12,cy+Math.sin(a)*12);
  ctx.lineTo(cx+Math.cos(a)*64,cy+Math.sin(a)*64);ctx.stroke();
  ctx.restore();
}
function drawTideclamp(e,t){
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  shadow(e.x,e.y,.85*s);
  var scut=e.moving?Math.sin(e.walkPh)*3:Math.sin(t*2+e.t)*1;
  ctx.strokeStyle="#6e4630";ctx.lineWidth=3.4;ctx.lineCap="round";
  [-1,1].forEach(function(side){for(var i=0;i<3;i++){
    ctx.beginPath();
    ctx.moveTo(x+side*17*s,y-6+i*7*s);
    ctx.lineTo(x+side*(30+((i%2)?scut:-scut))*s,y+4+i*6*s);
    ctx.stroke();
  }});
  /* shell */
  var flash=e.flash>0;
  ell(x,y-13*s,27*s,19*s,flash?"#e88a7a":"#a86a4a");
  ell(x,y-19*s,22*s,14*s,flash?"#f0a08e":"#bc7c54");
  ell(x,y-24*s,15*s,9.5*s,flash?"#f5b09e":"#c98a5e");
  ctx.strokeStyle="rgba(110,70,48,.65)";ctx.lineWidth=2.4;
  [-14,0,14].forEach(function(off){ctx.beginPath();ctx.arc(x+off*s,y-16*s,10*s,3.4,6);ctx.stroke()});
  ctx.fillStyle="#58a84a";
  [[-13,-27],[4,-30],[14,-24],[-4,-21]].forEach(function(p){circ(x+p[0]*s,y+p[1]*s,3.4*s,"#58a84a")});
  /* eye stalks */
  [-1,1].forEach(function(side){
    ctx.strokeStyle="#6e4630";ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(x+side*8*s,y-26*s);ctx.lineTo(x+side*10*s,y-38*s);ctx.stroke();
    circ(x+side*10*s,y-40*s,5*s,"#2a3438");
    circ(x+side*10*s+1.6,y-41.6*s,1.7,"#ffe9a8");
  });
  /* claws */
  var raise=e.telegraph>0?-13:Math.sin(t*3+e.t)*2;
  function claw(side,big){
    var cxp=x+side*30*s,cyp=y-8*s+raise*s*(big?1:.6);
    ctx.strokeStyle="#8a5a3e";ctx.lineWidth=6*s;ctx.beginPath();
    ctx.moveTo(x+side*18*s,y-10*s);ctx.lineTo(cxp,cyp);ctx.stroke();
    var r=(big?14:10)*s,open=e.telegraph>0?.85:.42;
    ctx.save();ctx.translate(cxp,cyp);ctx.rotate(side*.5);
    ell(0,0,r,r*.78,flash?"#e88a7a":"#bc7c54");
    ctx.save();ctx.rotate(-open);ell(r*.72,-r*.34,r*.78,r*.34,"#c98a5e");ctx.restore();
    ctx.save();ctx.rotate(open*.7);ell(r*.72,r*.36,r*.7,r*.3,"#a86a4a");ctx.restore();
    ctx.restore();
  }
  claw(-1,false);claw(1,true);
  if(e.telegraph>0){
    ctx.fillStyle="#e0452f";ctx.font="800 26px 'Alegreya Sans',sans-serif";
    ctx.textAlign="center";ctx.fillText("!",x,y-52*s);
  }
  if(e.hp<e.maxHp&&e.hp>0){
    R(x-22,y-56*s,44,6,"rgba(20,40,60,.75)");
    R(x-21,y-55*s,42*clamp(e.hp/e.maxHp,0,1),4,"#f28a5a");
  }
}
function drawWraith(e,t){
  var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
  shadow(e.x,e.y,.5);
  var flash=e.flash>0;
  ctx.fillStyle=flash?"#c8f2f8":"#2e6e7e";
  ctx.beginPath();
  ctx.moveTo(x-17,y+14);
  ctx.quadraticCurveTo(x-19,y-24,x,y-34);
  ctx.quadraticCurveTo(x+19,y-24,x+17,y+14);
  for(var i=0;i<4;i++)ctx.lineTo(x+12-i*8,y+8+((i%2)?7:0));
  ctx.closePath();ctx.fill();
  ctx.fillStyle=flash?"#e2fafd":"#3a8a9e";
  ctx.beginPath();ctx.ellipse(x,y-16,12,15,0,0,6.283);ctx.fill();
  ell(x,y-15,8.4,10.4,"#17333e");
  circ(x-3.6,y-17,2.1,"#8af2ff");circ(x+3.6,y-17,2.1,"#8af2ff");
  ell(x,y-8,2.4,3.4,"#0e2832");
  ctx.strokeStyle=flash?"#c8f2f8":"#2e6e7e";ctx.lineWidth=5;ctx.lineCap="round";
  var wav=Math.sin(t*3+e.t)*4;
  ctx.beginPath();ctx.moveTo(x-14,y-4);ctx.quadraticCurveTo(x-24,y+2+wav,x-27,y+10+wav);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+14,y-4);ctx.quadraticCurveTo(x+24,y+2-wav,x+27,y+10-wav);ctx.stroke();
  if(e.hp<e.maxHp&&e.hp>0){
    R(x-22,y-52,44,6,"rgba(20,40,60,.75)");
    R(x-21,y-51,42*clamp(e.hp/e.maxHp,0,1),4,"#6fd3f2");
  }
}
function drawShip(t){
  var x=ship.x*TILE,y=ship.y*TILE+Math.sin(t*1.4)*2.2;
  ell(x,y+16,52,17,"rgba(16,70,100,.3)");
  ctx.save();ctx.translate(x,y);ctx.rotate(ship.heading+Math.PI/2);
  /* hull, bow up */
  ctx.fillStyle="#8a5a3e";
  ctx.beginPath();
  ctx.moveTo(0,-58);ctx.quadraticCurveTo(27,-30,25,18);ctx.quadraticCurveTo(23,48,12,56);
  ctx.lineTo(-12,56);ctx.quadraticCurveTo(-23,48,-25,18);ctx.quadraticCurveTo(-27,-30,0,-58);
  ctx.fill();
  ctx.fillStyle="#c89864";
  ctx.beginPath();
  ctx.moveTo(0,-50);ctx.quadraticCurveTo(21,-26,19,16);ctx.quadraticCurveTo(18,42,9,48);
  ctx.lineTo(-9,48);ctx.quadraticCurveTo(-18,42,-19,16);ctx.quadraticCurveTo(-21,-26,0,-50);
  ctx.fill();
  ctx.strokeStyle="rgba(138,95,58,.7)";ctx.lineWidth=2;
  [-34,-18,-2,14,30].forEach(function(yy){ctx.beginPath();ctx.moveTo(-18,yy);ctx.lineTo(18,yy);ctx.stroke()});
  R(-26,-6,52,9,"#e0654f");                                     /* trim stripe */
  /* cabin */
  R(-15,8,30,30,"#fff2d8");R(-17,5,34,7,"#4a7ab8");
  R(-11,17,8,9,"#ffe9a8");R(3,17,8,9,"#ffe9a8");
  ctx.strokeStyle="#8a6a4a";ctx.lineWidth=2;ctx.strokeRect(-11,17,8,9);ctx.strokeRect(3,17,8,9);
  /* smokestack */
  circ(0,28,8,"#3a4452");circ(0,28,5.4,"#222a34");circ(-2,26,2,"#8a94a4");
  /* mast + sail */
  R(-2,-44,4,52,"#6e4a2c");
  ctx.fillStyle="#fff6e0";
  ctx.beginPath();ctx.moveTo(3,-42);ctx.quadraticCurveTo(24,-26,20,-8);ctx.lineTo(3,-10);ctx.closePath();ctx.fill();
  ctx.fillStyle="#e0654f";
  ctx.beginPath();ctx.moveTo(3,-30);ctx.quadraticCurveTo(17,-24,19,-15);ctx.lineTo(3,-16);ctx.closePath();ctx.fill();
  /* paddle wheels */
  [-1,1].forEach(function(side){
    ctx.save();ctx.translate(side*29,16);ctx.rotate(t*(2+Math.abs(ship.speed)*2.4));
    ctx.strokeStyle="#a8784e";ctx.lineWidth=4;
    ctx.beginPath();ctx.arc(0,0,13,0,6.283);ctx.stroke();
    for(var i=0;i<4;i++){var a=i*Math.PI/4;
      ctx.beginPath();ctx.moveTo(Math.cos(a)*-13,Math.sin(a)*-13);ctx.lineTo(Math.cos(a)*13,Math.sin(a)*13);ctx.stroke();}
    ctx.restore();
  });
  circ(0,-54,4.4,"#ffe9a8");                                    /* bow lantern */
  if(P.shipTier>=1){                                             /* refit 1: storm lantern array */
    [-17,17].forEach(function(lx){
      var lg=ctx.createRadialGradient(lx,-38,1,lx,-38,26);
      lg.addColorStop(0,"rgba(255,233,168,.85)");lg.addColorStop(1,"rgba(255,233,168,0)");
      ctx.fillStyle=lg;ctx.beginPath();ctx.arc(lx,-38,26,0,6.283);ctx.fill();
      R(lx-3,-44,6,9,"#8a6a3a");circ(lx,-39.5,3.4,"#fff3c8");
    });
  }
  if(P.shipTier>=2){                                             /* refit 2: long-range fuel tanks */
    [-1,1].forEach(function(side){
      ell(side*19,34,7,15,"#b8763e");ell(side*19,22,7,4,"#d89a58");
      ctx.strokeStyle="#7a4a24";ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(side*12,34);ctx.lineTo(side*26,34);ctx.stroke();
    });
  }
  if(P.shipTier>=3){                                             /* refit 3: Mk II brass boiler */
    circ(0,28,10.5,"#c8983a");circ(0,28,7,"#8a6a24");circ(-2.5,25,2.4,"#ffe9a8");
    R(-13,-2,26,5,"#c8983a");
  }
  ctx.restore();
}
