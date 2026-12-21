/* Leviathan game script 010 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ---------- entity updates ---------- */
var keys={},joyVec={x:0,y:0},clickTarget=null;
function inputVector(){
  var x=0,y=0;
  if(keys["w"]||keys["arrowup"])y-=1;
  if(keys["s"]||keys["arrowdown"])y+=1;
  if(keys["a"]||keys["arrowleft"])x-=1;
  if(keys["d"]||keys["arrowright"])x+=1;
  x+=joyVec.x;y+=joyVec.y;
  var d=Math.sqrt(x*x+y*y);
  if(d>1){x/=d;y/=d}
  return{x:x,y:y,mag:Math.min(1,d)};
}
function updatePlayer(dt){
  P.atkCd-=dt;P.castCd-=dt;P.hurtCd-=dt;P.slowT-=dt;
  if(P.swingT>0)P.swingT-=dt;
  if(P.castAnimT>0)P.castAnimT-=dt;
  if(P.mode==="sail"){updateSailing(dt);P.moving=false;return}
  var iv=inputVector();
  var mx=iv.x,my=iv.y;
  if(iv.mag>.12)clickTarget=null;
  else if(clickTarget){
    var dx=clickTarget.x-P.x,dy=clickTarget.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<.28)clickTarget=null;
    else{mx=dx/d;my=dy/d;iv.mag=1}
  }
  var run=(keys["shift"]||iv.mag>.94)?1.42:1;
  var speed=4.6*run*(P.slowT>0?.55:1);
  P.moving=iv.mag>.12;
  P.speed=P.moving?speed*Math.min(1,iv.mag*1.5):0;
  if(P.moving){
    if(Math.abs(mx)>Math.abs(my))P.dir=mx>0?"right":"left";
    else P.dir=my>0?"down":"up";
    var ox=P.x,oy=P.y;
    moveEntity(P,mx*P.speed*dt,my*P.speed*dt,.32,P.map);
    if(Math.abs(P.x-ox)<.0001&&Math.abs(P.y-oy)<.0001&&clickTarget){
      /* slide around the obstacle toward the click */
      moveEntity(P,-my*P.speed*dt*.8,mx*P.speed*dt*.8,.32,P.map);
      if(dist(P.x,P.y,clickTarget.x,clickTarget.y)<.6)clickTarget=null;
    }
    P.walkPh+=dt*P.speed*2.3;
  }
  if(P.map==="world")npcs.forEach(function(n){
    if(n===wrenNPC&&P.wrenJoined)return;
    var dx=P.x-n.x,dy=P.y-n.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<.62&&d>.01)moveEntity(P,dx/d*(.62-d),dy/d*(.62-d),.32,P.map);
  });
  if(P.mp<stats().maxMp){P.mp=Math.min(stats().maxMp,P.mp+dt*.35);if(Math.random()<dt*2)updateHUD()}
}
var wrenSlingCd=0;
function updateNPCs(dt){
  if(P.map!=="world")return;
  npcs.forEach(function(n){
    if(n===wrenNPC&&P.wrenJoined)return;
    if(n===marenNPC&&P.marenJoined)return;
    n.moving=false;
    var nearPlayer=P.mode==="foot"&&dist(n.x,n.y,P.x,P.y)<2.6;
    if(n.waypoints&&!nearPlayer){
      if(n.wait>0)n.wait-=dt;
      else{
        var wp=n.waypoints[n.wpIndex];
        var dx=wp[0]-n.x,dy=wp[1]-n.y,d=Math.sqrt(dx*dx+dy*dy);
        if(d<.3){n.wpIndex=(n.wpIndex+1)%n.waypoints.length;n.wait=rand(1.5,4)}
        else{
          moveEntity(n,dx/d*n.speed*dt,dy/d*n.speed*dt,.3,"world");
          n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
          n.moving=true;n.walkPh+=dt*n.speed*2.3;
        }
      }
    }else if(nearPlayer){
      var dx2=P.x-n.x,dy2=P.y-n.y;
      n.dir=Math.abs(dx2)>Math.abs(dy2)?(dx2>0?"right":"left"):(dy2>0?"down":"up");
    }
  });
}
var marenSparkCd=0;
function updateMaren(dt){
  if(!P.marenJoined||P.mode!=="foot")return;
  var n=marenNPC;marenSparkCd-=dt;
  var dv=dirVec(P.dir);
  var tx=P.x-dv[0]*2.6+dv[1]*1.1,ty=P.y-dv[1]*2.6-dv[0]*1.1+.25;
  var dx=tx-n.x,dy=ty-n.y,d=Math.sqrt(dx*dx+dy*dy);
  if(d>15){n.x=tx;n.y=ty;d=0}
  n.moving=false;
  if(d>.55){
    var sp=clamp(d*2.4,2.2,7.8);
    moveEntity(n,dx/d*sp*dt,dy/d*sp*dt,.3,P.map);
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.moving=true;n.walkPh+=dt*sp*2.3;
  }
  var target=nearestEnemy(10);
  if(target&&marenSparkCd<=0){
    marenSparkCd=3.1;
    spawnProjectile(n.x,n.y-.8,target.x,target.y-.4,"frost",Math.round(rand(6,10)),.8,true);
    tone(1180,.22,"sine",.045,1760);
  }
}
function updateFollower(dt){
  updateMaren(dt);
  if(!P.wrenJoined||P.mode!=="foot")return;
  var n=wrenNPC;
  wrenSlingCd-=dt;
  var dv=dirVec(P.dir);
  var tx=P.x-dv[0]*1.7,ty=P.y-dv[1]*1.7+.25;
  var dx=tx-n.x,dy=ty-n.y,d=Math.sqrt(dx*dx+dy*dy);
  if(d>15){n.x=tx;n.y=ty;d=0}
  n.moving=false;
  if(d>.55){
    var sp=clamp(d*2.4,2.2,7.8);
    moveEntity(n,dx/d*sp*dt,dy/d*sp*dt,.3,P.map);
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.moving=true;n.walkPh+=dt*sp*2.3;
  }else{
    var e=nearestEnemy(9);
    if(e)n.dir=Math.abs(e.x-n.x)>Math.abs(e.y-n.y)?(e.x>n.x?"right":"left"):(e.y>n.y?"down":"up");
  }
  var target=nearestEnemy(9.5);
  if(target&&wrenSlingCd<=0){
    wrenSlingCd=2.7;
    spawnProjectile(n.x,n.y-.8,target.x,target.y-.4,"pebble",Math.round(rand(4,7)),.6,true);
    noiseSfx(.1,.04,1800);
  }
}
function updateEnemies(dt){
  enemies.forEach(function(e){
    if(e.dead>0){
      e.dead-=dt;
      if(e.dead<=0){
        e.hp=e.maxHp;e.x=e.homeX;e.y=e.homeY;e.state="idle";e.hitDx=e.hitDy=0;
        if(e.map===P.map)spawnBurst(e.x,e.y-.4,"#8ad8e8",18,2,.8,.08,-1);
      }
      return;
    }
    if(e.map!==P.map)return;
    e.t+=dt;e.sprayCd-=dt;e.clampCd-=dt;e.idleSfxCd-=dt;
    if(e.flash>0)e.flash-=dt;
    if(e.stunT>0){
      e.stunT-=dt;e.moving=false;
      if(Math.abs(e.hitDx)>.02||Math.abs(e.hitDy)>.02){
        moveEntity(e,e.hitDx*dt,e.hitDy*dt,.42,e.map);
        e.hitDx*=Math.pow(.008,dt);e.hitDy*=Math.pow(.008,dt);
      }
      return;
    }
    var dx=P.x-e.x,dy=P.y-e.y,d=Math.sqrt(dx*dx+dy*dy);
    var playerHere=P.mode==="foot";
    if(playerHere&&d<7.5&&e.state!=="aggro")e.state="aggro";
    if(e.state==="aggro"&&(!playerHere||d>12.5))e.state="idle";
    var moveX=0,moveY=0,spd=0;
    e.moving=false;
    if(e.state==="aggro"){
      e.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
      if(e.type==="wraith"){
        if(e.telegraph>0){
          e.telegraph-=dt;
          if(e.telegraph<=0){
            spawnProjectile(e.x,e.y-.9,P.x,P.y-.5,"wraith",Math.round(rand(7,11)),0,false);
            tone(720,.34,"sine",.06*atten(e.x,e.y,13),320);
          }
        }else if(d<3.4){moveX=-dx/d;moveY=-dy/d;spd=1.7}
        else if(d>6.2){moveX=dx/d;moveY=dy/d;spd=2}
        else{
          moveX=-dy/d*Math.sin(e.t*1.1);moveY=dx/d*Math.sin(e.t*1.1);spd=1;
          if(e.sprayCd<=0){e.sprayCd=2.9;e.telegraph=.45;
            dmgNumber(e.x,e.y-1.9,"!","hurt");}
        }
      }else{
        if(e.telegraph>0){
          e.telegraph-=dt;
          if(e.telegraph<=0){
            SFX.spray(atten(e.x,e.y,13));
            for(var i=0;i<22;i++){
              var spread=rand(-.22,.22),a=Math.atan2(dy,dx)+spread;
              particles.push({x:e.x+Math.cos(a)*.7,y:e.y-.4+Math.sin(a)*.4,
                vx:Math.cos(a)*rand(3,5.4),vy:Math.sin(a)*rand(3,5.4),
                t:0,life:.55,color:"#6fd3f2",size:.07,map:P.map});
            }
            if(d<5.6){
              var dodge=P.speed>5.6&&Math.random()<.45;
              if(!dodge){P.slowT=2.2;hurtPlayer(rand(6,10),e.x,e.y);
                toast("Tideclamp spray!","You're soaked and slowed — keep moving.");}
              else dmgNumber(P.x,P.y-1.8,"dodged","xp");
            }
          }
        }else if(d>3.6){moveX=dx/d;moveY=dy/d;spd=1.95}
        else if(d<1.65){
          if(e.clampCd<=0){
            e.clampCd=1.7;e.lunge=.32;SFX.clamp(atten(e.x,e.y,13));
            if(d<1.8)hurtPlayer(rand(9,14),e.x,e.y);
          }
          moveX=-dx/d*.4;moveY=-dy/d*.4;spd=.8;
        }else{
          moveX=-dy/d*Math.sin(e.t*.9);moveY=dx/d*Math.sin(e.t*.9);spd=1.1;
          if(e.sprayCd<=0){e.sprayCd=3.4;e.telegraph=.5;
            dmgNumber(e.x,e.y-1.9,"!","hurt");}
        }
        if(e.lunge>0){e.lunge-=dt;moveX=dx/d;moveY=dy/d;spd=5.4}
      }
    }else{
      if(Math.random()<dt*.25)e.wanderA=rand(0,6.283);
      var hx=e.homeX-e.x,hy=e.homeY-e.y,hd=Math.sqrt(hx*hx+hy*hy);
      var a2=hd>3.4?Math.atan2(hy,hx):e.wanderA;
      moveX=Math.cos(a2);moveY=Math.sin(a2);spd=e.type==="wraith"?.5:.62;
      /* idle claw snap: sound only near the player, rate-limited per crab —
         the old build popped ~2x/sec at full volume from anywhere */
      if(e.type==="tideclamp"&&Math.random()<dt*.16){
        var vol=atten(e.x,e.y,9);
        if(vol>.02&&e.idleSfxCd<=0){SFX.clamp(vol*.8);e.idleSfxCd=rand(1.8,3.6)}
      }
      if(e.type==="wraith"&&Math.random()<dt*.05){
        var wv=atten(e.x,e.y,10);
        if(wv>.02&&e.idleSfxCd<=0){
          tone(rand(520,640),.7,"sine",.028*wv,rand(300,380));
          e.idleSfxCd=rand(3,6);
        }
      }
    }
    if(e.slowT>0){e.slowT-=dt;spd*=.42}
    if(spd>0){
      moveEntity(e,moveX*spd*dt,moveY*spd*dt,.42,e.map);
      e.moving=true;e.walkPh+=dt*spd*3.2;
    }
    if(Math.abs(e.hitDx)>.02||Math.abs(e.hitDy)>.02){
      moveEntity(e,e.hitDx*dt,e.hitDy*dt,.42,e.map);
      e.hitDx*=Math.pow(.008,dt);e.hitDy*=Math.pow(.008,dt);
    }
  });
}
function updatePickups(){
  pickups.forEach(function(p){
    if(p.map!==P.map||p.taken)return;
    if(P.mode==="foot"&&dist(P.x,P.y,p.x,p.y)<.85){
      p.taken=true;SFX.pickup();
      spawnBurst(p.x,p.y-.4,"#f2cd72",18,2,.7,.08,-1.2);
      if(p.kind==="gold"){gainGold(p.amount,p.x,p.y);toast("Found ◆ "+p.amount+" gold")}
      else{P.inv[p.kind]+=p.amount;
        if(p.kind==="gear")toast("Picked up a Brass Gear","Tomas fits these into the Gullwing's refit — ◆20 of work each, at the Steamworks.");
        else toast("Picked up "+ITEMS[p.kind].name+(p.amount>1?" × "+p.amount:""),"See MENU → ITEMS")}
      updateHUD();
    }
  });
  chests.forEach(function(c){if(c.opened&&c.lidT<1)c.lidT=Math.min(1,c.lidT+.045)});
}
function updateAmbient(dt,t){
  for(var i=particles.length-1;i>=0;i--){
    var p=particles[i];p.t+=dt;
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(!p.puff)p.vy+=2.6*dt;
    if(p.t>=p.life)particles.splice(i,1);
  }
  cloudShadows.forEach(function(c){
    c.x+=c.sp*dt;if(c.x>118)c.x=-8;
  });
  if(P.map!=="world")return;
  BUILDINGS.forEach(function(b){
    if((b.chimney||b.workshop)&&Math.random()<dt*2.2){
      var sx=b.workshop?b.x+b.w-1.05:b.x+b.w*.74+.27;
      var sy=b.workshop?b.y-1.2:b.y-1.1;
      if(dist(sx,sy,P.x,P.y)<30)spawnPuff(sx,sy,"#f4f8f8",.24,2.6,-.6);
    }
  });
  if(Math.random()<dt*3&&dist(45.5,25.5,P.x,P.y)<22)
    spawnBurst(45.5+rand(-.8,.8),25.2,"#c8f2ff",2,.7,.7,.06,-1.4);
}

/* ---------- prompt & location ---------- */
var lastLabel="";
function updatePrompt(){
  var el=$("prompt");if(!el)return;
  var it=(P.started&&!uiOpen)?currentInteract():null;
  if(it){
    el.innerHTML='<span class="key">E</span>'+it.label;
    el.classList.add("show");
    $("talkLabel").textContent=it.verb;
  }else{
    el.classList.remove("show");
    $("talkLabel").textContent="TALK";
  }
  var label;
  if(P.map==="dungeon")label="The Drowned Undercroft";
  else if(P.map==="grotto")label="The Sunken Choir";
  else if(P.map==="deep")label="The Listening Deep";
  else if(P.mode==="sail")label="Open Sea — The Gullwing";
  else if(dist(P.x,P.y,96,66)<9)label="Lantern Rock";
  else if(dist(P.x,P.y,88,88)<14)label="Vharune";
  else if(dist(P.x,P.y,58,99)<9)label="The Hollow Crown";
  else if(dist(P.x,P.y,ISLAND.x,ISLAND.y)<19)label="Sothmere Isle";
  else if(P.y>57)label="Harbor Dock";
  else if(P.y>47.5)label="South Beach";
  else if(dist(P.x,P.y,76,40)<11)label="Vane Steamworks";
  else if(dist(P.x,P.y,45.5,25.5)<11)label="Gulvane Plaza";
  else if(P.y<10)label="North Road";
  else label="Gulvane Harbor";
  if(label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
}

/* ---------- input ---------- */
addEventListener("keydown",function(e){
  var k=e.key.toLowerCase();
  if(["arrowup","arrowdown","arrowleft","arrowright"," "].indexOf(k)>=0)e.preventDefault();
  keys[k]=true;audio();
  if(!P.started&&(e.key===" "||e.key==="Enter")){startGame();return}
  if($("dialogue").classList.contains("show")&&(k==="e"||k==="enter"||k===" ")){
    e.preventDefault();$("dlgNext").click();return;
  }
  if(k==="escape"){closeOverlays();return}
  if(uiOpen||!P.started||e.repeat)return;
  if(k==="e")doInteract();
  else if(k==="f"||k==="j"||k===" ")playerAttack();
  else if(k==="r")castSpell();
  else if(k==="t")cycleOrb();
  else if(k==="q")useItem("potion");
  else if(k==="m")openMenu();
});
addEventListener("keyup",function(e){keys[e.key.toLowerCase()]=false});
cv.addEventListener("pointerdown",function(e){
  audio();
  if(!P.started||uiOpen||P.mode!=="foot")return;
  var dpr=cv.dataset.dpr||1,s=SCALE/dpr;
  var wx=(e.clientX-VW/2)/s+cam.x,wy=(e.clientY-VH/2)/s+cam.y;
  clickTarget={x:wx/TILE,y:wy/TILE};
});
function ensureHUD(){
  if($("hud"))return;
  document.body.insertBefore($("hudTpl").content.firstElementChild.cloneNode(true),$("start"));
  bindHUD();updateHUD();updateObjective();
}
function bindHUD(){
  var joy=$("joy"),knob=$("joyKnob"),active=null;
  function setKnob(dx,dy){knob.style.transform="translate(calc(-50% + "+dx+"px),calc(-50% + "+dy+"px))"}
  function handle(e){
    var r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    var dx=e.clientX-cx,dy=e.clientY-cy,d=Math.sqrt(dx*dx+dy*dy),max=r.width/2-8;
    if(d>max){dx*=max/d;dy*=max/d}
    joyVec.x=dx/max;joyVec.y=dy/max;setKnob(dx,dy);
  }
  joy.addEventListener("pointerdown",function(e){audio();active=e.pointerId;joy.setPointerCapture(active);handle(e);e.preventDefault()});
  joy.addEventListener("pointermove",function(e){if(e.pointerId===active)handle(e)});
  ["pointerup","pointercancel"].forEach(function(ev){
    joy.addEventListener(ev,function(e){
      if(e.pointerId===active){active=null;joyVec.x=joyVec.y=0;setKnob(0,0)}
    });
  });
  function bindAction(id,fn){
    $(id).addEventListener("pointerdown",function(e){
      e.preventDefault();audio();
      if(P.started&&!uiOpen)fn();
    });
  }
  bindAction("atkBtn",function(){playerAttack()});
  bindAction("castBtn",function(){castSpell()});
  bindAction("talkBtn",function(){doInteract()});
  bindAction("useBtn",function(){useItem("potion")});
  $("muteBtn").addEventListener("click",function(){
    audio();
    var panel=$("volPanel"),open=!panel.classList.contains("show");
    panel.classList.toggle("show",open);
    $("muteBtn").setAttribute("aria-expanded",open?"true":"false");
    SFX.blip();
  });
  $("musicVol").addEventListener("input",function(){
    setMusicVolume(this.value/100);$("musicVolOut").textContent=this.value+"%";
  });
  $("sfxVol").addEventListener("input",function(){
    setSfxVolume(this.value/100);$("sfxVolOut").textContent=this.value+"%";
  });
  $("sfxVol").addEventListener("change",function(){audio();SFX.coin()});
  $("muteToggle").addEventListener("click",function(){
    audio();setMuted(!muted);if(!muted)SFX.blip();
    toast(muted?"Sound off":"Sound on");
  });
  $("menuBtn").addEventListener("click",function(){audio();if(P.started)openMenu()});
}

/* ---------- start & main loop ---------- */
function startGame(){
  if(P.started)return;
  P.started=true;audio();startMusic();
  $("start").classList.add("gone");ensureHUD();
  cam.x=P.x*TILE;cam.y=P.y*TILE;
  SFX.level();
  if(window.__introScene){window.__introScene();return}
  showDialogue("Gulvane Harbor",[
    "The mail packet left you at dawn with a sword, eighty-five gold, and a letter: the Gullwing is yours now — hull, debts, tired boiler and all.",
    "Her old captain circled one island on the chart — Sothmere, southwest of the harbor — and wrote underneath: 'Start there. Don't go alone.'",
    "Wren Halloway — scout, slinger, and the other half of this crew since you were both knee-high — is already up, already armed, and already pointing at Sothmere on the chart.",
    "The town is waking up around you. Talk to people, gear up in the shops, then take the Gullwing southwest. Together, as always."],
    function(){toast("GULVANE HARBOR","Explore freely — shops north and south of the plaza, beach and dock to the south. Talk to Wren anytime.")});
}
$("beginBtn").addEventListener("click",startGame);
var clockT=0,lastMs=performance.now();
function frame(now){
  try{
    var dt=Math.min(1/30,(now-lastMs)/1000);lastMs=now;clockT+=dt;
    var t=clockT;
    if(P.started&&!uiOpen){
      updatePlayer(dt);
      updateNPCs(dt);
      updateFollower(dt);
      updateEnemies(dt);
      updateProjectiles(dt);
      updatePickups();
    }else if(!P.started){
      updateNPCs(dt);
      enemies.forEach(function(e){e.walkPh+=dt*2});
    }
    updateAmbient(dt,t);
    /* camera */
    var tx,ty;
    if(!P.started){
      tx=(45.5+Math.sin(t*.11)*7)*TILE;
      ty=(29+Math.cos(t*.083)*5)*TILE;
    }else if(P.mode==="sail"){
      tx=ship.x*TILE;ty=ship.y*TILE;
    }else{
      tx=P.x*TILE;ty=P.y*TILE;
    }
    var k=1-Math.pow(.0018,dt);
    cam.x=lerp(cam.x,tx,k);cam.y=lerp(cam.y,ty,k);
    var m=MAPS[P.map];
    var halfW=(VW*(cv.dataset.dpr||1)/SCALE)/2,halfH=(VH*(cv.dataset.dpr||1)/SCALE)/2;
    cam.x=clamp(cam.x,Math.min(halfW,m.w*TILE/2),Math.max(m.w*TILE-halfW,m.w*TILE/2));
    cam.y=clamp(cam.y,Math.min(halfH,m.h*TILE/2),Math.max(m.h*TILE-halfH,m.h*TILE/2));
    render(t);
    if(P.started)updatePrompt();
  }catch(err){
    var el=$("err");el.style.display="block";el.textContent="Error: "+err.message;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
