/* Leviathan game script 158 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build except standalone path/text tweaks noted in README.md. */
/* =====================================================================
   WICK FIX CYCLE — playtest repairs, no new shore.
   1. Real save files: SAVE tab + title Continue, three slots with
      summaries, download/import save files, working code backup.
   2. Open water: verse-shores rest below the surface until charted,
      so the early sea is sea again; wider landing prompts, channel
      buoys, a slimmer hull for docking.
   3. One message board on the Gulvane dock road; the thirty pier
      boards become postings on it. Other town boards work the same.
   4. Tideclamps can no longer wedge in walls.
   5. Opening cutscene: the captain, Wren, and the Gullwing's debts.
   6. HD pixel art sample at concept density (960x720, authored backdrop
      + sprite sheets), beside the current art. Mike: the concept is the bar.
   Canon held: bright coast, dark underneath, listening not killing.
   ===================================================================== */
(function(){
"use strict";
if(window.__shorePost)__shorePost("cupmere");
var L=window.LEVIATHAN||{};
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function isSeaTile(t){return t===T.SEA||t===T.SHALLOW}

/* ---------- styles ---------- */
var st=document.createElement("style");
st.textContent=
"#toast{z-index:40!important}"+
".fixOverlay{position:fixed;inset:0;z-index:30;display:none;align-items:center;justify-content:center;padding:14px;background:rgba(10,36,66,.55)}"+
".fixOverlay.show{display:flex}"+
".fixSheet{width:min(700px,96vw);max-height:calc(100dvh - 36px);overflow:auto;padding:18px 20px 20px}"+
".fixSheet h2{font-family:Cinzel,serif;margin:0;font-size:22px;letter-spacing:.1em;color:#fff3d0}"+
".fixHead{display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid rgba(242,205,114,.55);padding-bottom:11px;margin-bottom:12px}"+
".slotCard{border:1.5px solid rgba(242,205,114,.55);border-radius:9px;padding:12px 14px;margin:10px 0;background:rgba(255,255,255,.05)}"+
".slotCard .slotTop{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}"+
".slotCard .slotName{font-family:Cinzel,serif;font-weight:800;letter-spacing:.08em;color:#ffe08a}"+
".slotCard .slotMeta{color:#d8f0fa;font-size:14px;margin-top:3px;line-height:1.45}"+
".slotCard .slotEmpty{color:#9fc6da;font-style:italic;font-family:Alegreya,serif}"+
".btnRow{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}"+
".fixBtn{min-height:44px;padding:9px 16px;border-radius:7px;border:2px solid #f2cd72;background:rgba(242,205,114,.16);color:#fff3d0;font-weight:800;font-size:13px;letter-spacing:.04em}"+
".fixBtn.primary{background:linear-gradient(180deg,#ffe9a8,#f2cd72);color:#4a3208;border-color:#9a7420}"+
".fixBtn.danger{border-color:#e08a7a;background:rgba(224,101,79,.18)}"+
".fixBtn:disabled{opacity:.38;cursor:default}"+
".fixStatus{min-height:22px;margin:10px 0 2px;font-weight:700;color:#b8f0c8;font-size:14.5px;line-height:1.4}"+
".fixStatus.err{color:#ffb09a}"+
".fixNote{font-family:Alegreya,serif;font-style:italic;color:#c8e8f5;line-height:1.5;font-size:15px;margin:8px 0}"+
".posting{border-bottom:1px solid rgba(242,205,114,.28);padding:10px 2px}"+
".posting summary{cursor:pointer;list-style:none;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}"+
".posting summary::-webkit-details-marker{display:none}"+
".posting .pTag{font-size:11px;font-weight:800;letter-spacing:.14em;color:#0e2c48;background:#f2cd72;border-radius:4px;padding:2px 7px;text-transform:uppercase}"+
".posting .pTag.quest{background:#8fce7a}.posting .pTag.board{background:#a8dcf5}"+
".posting .pTitle{font-weight:800;color:#fdf6e0;font-size:16px}"+
".posting .pBody{font-family:Alegreya,serif;color:#e4f2f8;line-height:1.55;font-size:15.5px;margin:8px 0 2px;white-space:pre-wrap}"+
".boardGroup{margin:14px 0 4px;font-family:Cinzel,serif;letter-spacing:.14em;font-size:13px;color:#ffe08a}"+
"#tracked{position:absolute;top:calc(178px + env(safe-area-inset-top,0px));left:12px;max-width:252px;padding:7px 11px;font-size:13px;line-height:1.35;color:#eaf7ff;background:rgba(24,80,52,.82);border-left:3px solid #8fce7a;border-radius:0 8px 8px 0;display:none}"+
"#tracked.show{display:block}#tracked b{color:#b8f0c8}"+
"#skipIntro{position:fixed;right:16px;bottom:calc(118px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));z-index:26;display:none;min-height:44px;padding:9px 18px;border-radius:8px;border:2px solid #f2cd72;background:rgba(16,44,84,.92);color:#fff3d0;font-weight:800;letter-spacing:.08em}"+
"#skipIntro.show{display:block}"+
".artCanvas{width:min(100%,900px,76dvh);height:auto;display:block;margin:0 auto;border-radius:4px;border:2px solid rgba(242,205,114,.7);background:#2a3a52}"+
"#artOverlay .fixSheet{width:min(980px,97vw)}"+
".titleBtns{display:flex;gap:9px;flex-wrap:wrap;justify-content:center;margin-top:10px}"+
"#continueFilesBtn,#artTestBtn{min-height:48px;padding:10px 22px;border-radius:8px;border:2px solid #f2cd72;background:rgba(24,64,110,.85);color:#fff3d0;font-weight:800;letter-spacing:.08em;font-size:14px}"+
"@media (max-width:560px){#tracked{display:none!important}.fixSheet{padding:14px}}";
document.head.appendChild(st);

/* toast above every overlay, so save feedback is never hidden */
var _ensureHUD=ensureHUD;
ensureHUD=function(){
  _ensureHUD();
  var t=$("toast");
  if(t&&t.parentNode!==document.body)document.body.appendChild(t);
  if(t){t.style.position="fixed";t.style.zIndex="40"}
  var hud=$("hud");
  if(hud&&!$("tracked")){
    var tr=document.createElement("div");tr.id="tracked";hud.appendChild(tr);
  }
};

/* ================= 2. OPEN WATER ================= */
/* message-board conversion happens before shore collection, so board
   interacts on a verse-shore park and rise with their shore. */
var boardDrawList=[],pierPostings=[],harborSign=null;
(function convertBoards(){
  SIGNS.forEach(function(s){
    if(!/Board$/.test(s.name))return;
    var isHarbor=s.name==="Harbor Board";
    if(isHarbor)harborSign=s;
    var sign=s,ox=s.x,oy=s.y;
    s.x-=1000;s.y-=1000;                       /* signpost retired; board drawn instead */
    var shoreId=null;
    (window.__SHORES||[]).forEach(function(sh){
      var ex=(ox+.5-sh.x)/(sh.rx+2),ey=(oy+.5-sh.y)/(sh.ry+2);
      if(ex*ex+ey*ey<1)shoreId=sh.id;
    });
    boardDrawList.push({x:ox,y:oy,big:isHarbor,shore:shoreId});
    staticInteract.push({map:"world",x:ox+.5,y:oy+.5,r:2.7,
      label:isHarbor?"Read the Gulvane message board":"Read the "+s.name.toLowerCase(),
      verb:"READ",
      fn:isHarbor?function(){openMessageBoard()}
                 :function(){openGenericBoard(sign)}});
  });
  /* the pier's thirty boards become postings on the message board */
  staticInteract.forEach(function(it){
    if(it.map!=="world")return;
    if(it.x>=57&&it.x<=70&&it.y>=56&&it.y<=64&&!/^Fish/.test(it.label)){
      pierPostings.push({label:it.label,verb:it.verb,fn:it.fn});
      it.x-=1000;it.y-=1000;
    }
  });
})();

/* ---- verse-shores rest below the surface until charted ---- */
var FOLLOWERS={"Wren Halloway":1,"Maren Quill":1,"Tova Renn":1,"Ser Briony Hart":1,"Odessa Rusk":1};
var shoreState={},shoreParked={},pendingAnnounce=[];
var shoreClaimed=new Set();
function collectShore(sh){
  var diff=(window.__shoreDiffs||{})[sh.id]||[];
  var diffMap={};
  diff.forEach(function(d){diffMap[d[0]+","+d[1]]=d});
  var list=[];
  function consider(obj,x,y,kind,forcePark){
    if(x<-100||y<-100||shoreClaimed.has(obj))return;
    var tx=Math.floor(x),ty=Math.floor(y);
    if(!worldTiles[ty]||worldTiles[ty][tx]==null)return;
    var d=diffMap[tx+","+ty],cur=worldTiles[ty][tx],park=false;
    if(d&&isSeaTile(d[2])&&!isSeaTile(d[4]))park=true;      /* land this shore made */
    else if(isSeaTile(cur)){                                /* dock-edge / over-water */
      var ex=(x-sh.x)/(sh.rx+1.2),ey=(y-sh.y)/(sh.ry+1.2);
      park=ex*ex+ey*ey<1;
    }
    if(park||forcePark){
      shoreClaimed.add(obj);
      list.push({obj:obj,kind:kind,x:obj.x,y:obj.y,
        homeX:obj.homeX,homeY:obj.homeY,shipX:obj.shipX,shipY:obj.shipY,
        waypoints:obj.waypoints||null});
    }
  }
  BUILDINGS.forEach(function(b){consider(b,b.x+b.w/2,b.y+b.h/2,"xy")});
  [TREES,PALMS,LAMPS,SIGNS,CRATES,ROCKS].forEach(function(arr){
    arr.forEach(function(o){consider(o,o.x+.5,o.y+.5,"xy")})});
  npcs.forEach(function(n){if(!FOLLOWERS[n.name])consider(n,n.x,n.y,"npc")});
  enemies.forEach(function(e){
    if(e.map!=="world")return;
    /* a verse-shore foe haunting old land where the ellipses overlap */
    var ex=(e.homeX-sh.x)/(sh.rx+4.5),ey=(e.homeY-sh.y)/(sh.ry+3.5);
    var mereFoe=e.kind&&["tideclamp","wraith","mossback","shellbrute"].indexOf(e.kind)<0;
    consider(e,e.homeX,e.homeY,"enemy",mereFoe&&ex*ex+ey*ey<1);
  });
  chests.forEach(function(c){if(c.map==="world")consider(c,c.x,c.y,"xy")});
  pickups.forEach(function(p){if(p.map==="world")consider(p,p.x,p.y,"xy")});
  staticInteract.forEach(function(it){if(it.map==="world")consider(it,it.x,it.y,"xy")});
  LANDINGS.forEach(function(l){if(l.id===sh.id)list.push({obj:l,kind:"landing",
    x:l.x,y:l.y,shipX:l.shipX,shipY:l.shipY})});
  SEA_GATES.forEach(function(g){
    var ex=(g.x-sh.x)/(sh.rx+2),ey=(g.y-sh.y)/(sh.ry+2);
    if(ex*ex+ey*ey<1)list.push({obj:g,kind:"xy",x:g.x,y:g.y});
  });
  return list;
}
function parkShore(sh,park){
  (shoreParked[sh.id]||[]).forEach(function(rec){
    var o=rec.obj,d=park?-1000:1000;
    if(rec.kind==="landing"){o.x+=d;o.y+=d;o.shipX+=d;o.shipY+=d}
    else if(rec.kind==="enemy"){o.x+=d;o.y+=d;o.homeX+=d;o.homeY+=d}
    else if(rec.kind==="npc"){o.x+=d;o.y+=d;o.waypoints=park?null:rec.waypoints}
    else{o.x+=d;o.y+=d}
  });
}
function syncShores(announce){
  (window.__SHORES||[]).forEach(function(sh){
    var up=window.__shoreUp?__shoreUp(sh.id):true;
    if(shoreState[sh.id]===up)return;
    if(!shoreParked[sh.id])shoreParked[sh.id]=collectShore(sh);
    var diff=(window.__shoreDiffs||{})[sh.id]||[];
    diff.forEach(function(d){
      worldTiles[d[1]][d[0]]=up?d[4]:d[2];
      worldSolid[d[1]][d[0]]=!!(up?d[5]:d[3]);
    });
    parkShore(sh,!up);
    if(up&&typeof auditEnemySpawns==="function")
      auditEnemySpawns((shoreParked[sh.id]||[]).filter(function(r){return r.kind==="enemy"})
        .map(function(r){return r.obj}));
    shoreState[sh.id]=up;
    if(announce&&up&&P.started)pendingAnnounce.push(sh);
  });
  rescueIfStranded();
}
function rescueIfStranded(){
  if(!P.started||P.map!=="world")return;
  if(P.mode==="foot"&&isSeaTile(worldTiles[Math.floor(P.y)]&&worldTiles[Math.floor(P.y)][Math.floor(P.x)])){
    P.x=65.5;P.y=60.5;placeFollowers();
    toast("The tide sets you down","Whatever shore that was, it isn't on the chart yet. Gulvane pier, captain.");
  }
  if(P.mode==="sail"&&shipCollides(ship.x,ship.y)){
    ship.x=SHIP_HOME.x;ship.y=SHIP_HOME.y;P.x=ship.x;P.y=ship.y;ship.speed=0;
    toast("The current carries her home","The Gullwing is moored at the Gulvane pier.");
  }
}
syncShores(false);
setInterval(function(){
  syncShores(true);
  if(pendingAnnounce.length&&!uiOpen&&P.started){
    var sh=pendingAnnounce.shift();
    toast("A NEW SHORE ON THE CHART",sh.name+" has risen where the chart was blank. Sail and see, captain.",6200);
    SFX.level();updateObjective();
  }
  updateTracked();
},900);
/* save loading syncs shores via loadVoyage + the interval above */

/* ---- sailing room: slimmer hull, wider water, generous landings ---- */
shipCollides=function(x,y){
  var r=.82;
  return sailingSolid(x-r,y)||sailingSolid(x+r,y)||sailingSolid(x,y-r)||sailingSolid(x,y+r)||
         sailingSolid(x-r*.7,y-r*.7)||sailingSolid(x+r*.7,y-r*.7)||
         sailingSolid(x-r*.7,y+r*.7)||sailingSolid(x+r*.7,y+r*.7);
};
var _seaLimits=seaLimits;
seaLimits=function(){
  var lim=_seaLimits();
  return{minX:Math.max(3.5,lim.minX-3),maxX:Math.min(MW-4.5,lim.maxX+3),
         maxY:Math.min(MH-4.5,lim.maxY+3)};
};
var _currentInteract=currentInteract;
currentInteract=function(){
  var it=_currentInteract();
  if(it||P.mode!=="sail")return it;
  var best=null,bestD=10.5;                 /* dock approaches forgive */
  LANDINGS.forEach(function(sp){
    var d=dist(ship.x,ship.y,sp.shipX,sp.shipY);
    if(d<bestD){bestD=d;best=sp}
  });
  if(best)return{label:best.label,verb:best.verb,mx:best.x,my:best.y-2,
    fn:function(){landAt(best)}};
  return null;
};
/* longer dock fingers at Gulvane and Sothmere, easier boarding */
[[68,59],[68,60],[68,61],[68,62],[46,83],[46,84],[46,85]].forEach(function(p){
  worldTiles[p[1]][p[0]]=T.DOCK;worldSolid[p[1]][p[0]]=false;
});

/* ================= 4. NO CRAB LEFT IN A WALL ================= */
function nearestFree(map,x,y){
  for(var r=0;r<=5;r++)
    for(var dy=-r;dy<=r;dy++)for(var dx=-r;dx<=r;dx++){
      if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;
      var tx=Math.floor(x)+dx,ty=Math.floor(y)+dy;
      if(!tileSolid(map,tx,ty))return{x:tx+.5,y:ty+.5};
    }
  return null;
}
function auditEnemySpawns(list){           /* spawn audit, every shore */
  (list||enemies).forEach(function(e){
    if(e.x<-100)return;
    if(tileSolid(e.map,Math.floor(e.homeX),Math.floor(e.homeY))){
      var f=nearestFree(e.map,e.homeX,e.homeY);
      if(f){e.homeX=f.x;e.homeY=f.y;e.x=f.x;e.y=f.y}
    }
  });
}
auditEnemySpawns();   /* after submerging: parked foes stay parked */
var _updateEnemies=updateEnemies;
updateEnemies=function(dt){
  _updateEnemies(dt);
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0||e.x<-100)return;
    if(tileSolid(e.map,Math.floor(e.x),Math.floor(e.y))){
      var f=nearestFree(e.map,e.x,e.y);
      if(f){e.x=f.x;e.y=f.y;e.hitDx=e.hitDy=0}
      return;
    }
    /* wedged against a wall while hunting: sidestep out of the corner */
    if(e.state==="aggro"&&P.mode==="foot"){
      var moved=dist(e.x,e.y,e.__lx==null?e.x:e.__lx,e.__ly==null?e.y:e.__ly);
      e.__stuckT=moved<.004?(e.__stuckT||0)+dt:0;
      if(e.__stuckT>.65&&dist(e.x,e.y,P.x,P.y)>1.9){
        var a=Math.atan2(P.y-e.y,P.x-e.x)+Math.PI/2;
        var dirs=[[Math.cos(a),Math.sin(a)],[-Math.cos(a),-Math.sin(a)],
                  [Math.cos(a+1.2),Math.sin(a+1.2)],[Math.cos(a-1.2),Math.sin(a-1.2)]];
        for(var i=0;i<dirs.length;i++){
          var ox=e.x,oy=e.y;
          moveEntity(e,dirs[i][0]*.55,dirs[i][1]*.55,.42,e.map);
          if(dist(e.x,e.y,ox,oy)>.2)break;
        }
        e.__stuckT=0;
      }
    }else e.__stuckT=0;
    e.__lx=e.x;e.__ly=e.y;
  });
};

/* ================= 1. SAVE FILES =================
   This page is static: it has no server and keeps nothing between
   visits on its own. So save files are real files — download a slot
   to your device and import it back any visit — plus in-visit slots
   for quick saves, and the LEV2 code as a copy/paste backup. */
var saveSlots=[null,null,null];
var saveStatusMsg="",saveStatusErr=false;
function locationName(x,y,map){
  if(map&&map!=="world")return map.replace(/ward$/,"ward Deep").replace(/^./,function(c){return c.toUpperCase()});
  var best=null,bestD=1e9;
  (L.chartDests||[]).forEach(function(d){
    var dd=dist(x,y,d.x,d.y)-Math.max(d.rx,d.ry);
    if(dd<bestD){bestD=dd;best=d}
  });
  if(best&&bestD<7)return best.name;
  if(y>56)return"Open sea";
  return"Gulvane Harbor";
}
function parseCodeLocal(code){
  var parts=String(code||"").trim().split(".");
  if(parts.length!==3||parts[0]!=="LEV2")throw new Error("not a LEV2 code");
  return JSON.parse(decodeURIComponent(escape(atob(parts[1]))));
}
function slotSummary(code){
  try{
    var data=parseCodeLocal(code),p=data.P;
    return"Lv "+p.lv+" · ◆ "+p.gold+" · "+locationName(p.x,p.y,p.map)+
      (p.mode==="sail"?" · aboard the Gullwing":"")+
      " · refit "+(p.shipTier||0)+"/3";
  }catch(e){return"Unreadable save"}
}
function setSaveStatus(msg,err){
  saveStatusMsg=msg;saveStatusErr=!!err;
  document.querySelectorAll(".fixStatus").forEach(function(el){
    el.textContent=msg;el.classList.toggle("err",!!err);
  });
}
function downloadSave(slotIdx){
  var slot=saveSlots[slotIdx];if(!slot)return;
  var payload=JSON.stringify({game:"Leviathan",slot:slotIdx+1,
    savedAt:slot.savedAt,summary:slot.summary,code:slot.code},null,2);
  try{
    var blob=new Blob([payload],{type:"application/json"});
    var url=URL.createObjectURL(blob);
    var a=document.createElement("a");
    a.href=url;a.download="leviathan-save-slot"+(slotIdx+1)+".json";
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(url)},4000);
    setSaveStatus("Slot "+(slotIdx+1)+" downloaded as leviathan-save-slot"+(slotIdx+1)+".json — keep it somewhere safe, captain.");
    SFX.coin();
  }catch(e){
    setSaveStatus("Download was blocked here — use Copy code below instead.",true);SFX.deny();
  }
}
function loadVoyage(code,fromTitle){
  try{
    parseCodeLocal(code);            /* shape check before touching state */
    if(!L.loadSaveCode(code))throw new Error("the code is damaged — paste the whole thing");
    syncShores(false);
    if(!P.started){
      P.started=true;audio();startMusic();
      $("start").classList.add("gone");ensureHUD();
      cam.x=P.x*TILE;cam.y=P.y*TILE;
      setMusicLevel(P.map==="world"?.85:.4);
    }
    closeOverlays();closeFixOverlays();
    updateHUD();updateObjective();
    setSaveStatus("Voyage restored — welcome back, captain.");
    toast("VOYAGE RESTORED","Welcome back, captain. The Gullwing remembers you.",5200);
    SFX.level();return true;
  }catch(err){
    setSaveStatus("Couldn't load that save: "+err.message,true);
    toast("Couldn't load that save",err.message,6000);SFX.deny();return false;
  }
}
function saveToSlot(i,btn){
  if(saveSlots[i]&&btn&&btn.dataset.confirm!=="1"){
    btn.dataset.confirm="1";btn.textContent="OVERWRITE SLOT "+(i+1)+"? TAP AGAIN";
    btn.classList.add("danger");
    setTimeout(function(){if(btn.isConnected){btn.dataset.confirm="";refreshSaveUI()}},3500);
    return;
  }
  var code=L.makeSaveCode();
  saveSlots[i]={code:code,savedAt:new Date().toISOString(),summary:slotSummary(code)};
  setSaveStatus("Saved to slot "+(i+1)+" — "+saveSlots[i].summary+". Kept in this browser; download the file for a portable backup.");
  toast("SAVED — SLOT "+(i+1),saveSlots[i].summary,4200);SFX.coin();
  refreshSaveUI();
}
function savePanelHTML(){
  var html='<p class="fixNote">Three save files, classic style. Slots are kept in this browser between visits; '+
    '<b>Download</b> keeps a slot as a file on your device, and <b>Import</b> brings it back on any visit. '+
    'The code at the bottom is a copy-and-paste backup of wherever you stand right now.</p>';
  for(var i=0;i<3;i++){
    var s=saveSlots[i];
    html+='<div class="slotCard"><div class="slotTop"><span class="slotName">SLOT '+(i+1)+'</span>'+
      (s?'<span class="slotMeta">'+esc(new Date(s.savedAt).toLocaleString())+'</span>':"")+'</div>'+
      (s?'<div class="slotMeta">'+esc(s.summary)+'</div>'
        :'<div class="slotMeta slotEmpty">Empty — no voyage filed here yet.</div>')+
      '<div class="btnRow">'+
      (P.started?'<button class="fixBtn primary" data-save-slot="'+i+'">SAVE HERE</button>':"")+
      '<button class="fixBtn" data-load-slot="'+i+'" '+(s?"":"disabled")+'>LOAD</button>'+
      '<button class="fixBtn" data-dl-slot="'+i+'" '+(s?"":"disabled")+'>DOWNLOAD FILE</button>'+
      '<button class="fixBtn danger" data-del-slot="'+i+'" '+(s?"":"disabled")+'>DELETE</button>'+
      '</div></div>';
  }
  html+='<div class="btnRow">'+
    '<button class="fixBtn primary" data-import-file="1">IMPORT SAVE FILE…</button>'+
    (P.started?'<button class="fixBtn" data-replay-intro="1">REPLAY OPENING</button>':"")+
    '</div>'+
    '<div class="slotlabel" style="margin-top:16px">Save code — backup</div>'+
    '<textarea class="saveBoxCls" data-code-box="1" spellcheck="false" aria-label="Save code" placeholder="Paste a LEV2. save code here, or copy the current one"></textarea>'+
    '<div class="btnRow"><button class="fixBtn" data-copy-code="1">COPY CURRENT CODE</button>'+
    '<button class="fixBtn" data-load-code="1">LOAD FROM CODE</button></div>'+
    '<div class="fixStatus'+(saveStatusErr?" err":"")+'" role="status">'+esc(saveStatusMsg)+'</div>';
  return html;
}
function bindSavePanel(root){
  if(!root)return;
  var box=root.querySelector("[data-code-box]");
  if(box&&P.started)box.value=L.makeSaveCode();
  root.querySelectorAll("[data-save-slot]").forEach(function(b){
    b.addEventListener("click",function(){audio();saveToSlot(+b.dataset.saveSlot,b)})});
  root.querySelectorAll("[data-load-slot]").forEach(function(b){
    b.addEventListener("click",function(){
      var s=saveSlots[+b.dataset.loadSlot];
      if(s)loadVoyage(s.code,!P.started);
    })});
  root.querySelectorAll("[data-dl-slot]").forEach(function(b){
    b.addEventListener("click",function(){audio();downloadSave(+b.dataset.dlSlot)})});
  root.querySelectorAll("[data-del-slot]").forEach(function(b){
    b.addEventListener("click",function(){
      var i=+b.dataset.delSlot;
      if(b.dataset.confirm!=="1"){b.dataset.confirm="1";b.textContent="DELETE SLOT "+(i+1)+"? TAP AGAIN";return}
      saveSlots[i]=null;setSaveStatus("Slot "+(i+1)+" cleared.");SFX.blip();refreshSaveUI();
    })});
  var imp=root.querySelector("[data-import-file]");
  if(imp)imp.addEventListener("click",function(){
    audio();
    var input=document.createElement("input");
    input.type="file";input.accept=".json,.txt,.levsave,application/json,text/plain";
    input.addEventListener("change",function(){
      var f=input.files&&input.files[0];if(!f)return;
      var reader=new FileReader();
      reader.onload=function(){
        var text=String(reader.result||"");
        var m=text.match(/LEV2\.[A-Za-z0-9+/=]+\.[a-z0-9]+/);
        if(!m){setSaveStatus("That file doesn't hold a Leviathan save code.",true);SFX.deny();return}
        /* file it into the first empty slot, then load it */
        var idx=saveSlots.indexOf(null);if(idx<0)idx=0;
        saveSlots[idx]={code:m[0],savedAt:new Date().toISOString(),summary:slotSummary(m[0])};
        setSaveStatus("Imported into slot "+(idx+1)+" — "+saveSlots[idx].summary);
        loadVoyage(m[0],!P.started);
      };
      reader.onerror=function(){setSaveStatus("Couldn't read that file.",true);SFX.deny()};
      reader.readAsText(f);
    });
    input.click();
  });
  var copy=root.querySelector("[data-copy-code]");
  if(copy)copy.addEventListener("click",function(){
    if(!P.started){setSaveStatus("Begin the voyage first — then the code is yours to copy.",true);return}
    box.value=L.makeSaveCode();box.focus();box.select();
    var done=function(){setSaveStatus("Save code copied — paste it somewhere safe, captain.");SFX.coin()};
    if(navigator.clipboard&&navigator.clipboard.writeText)
      navigator.clipboard.writeText(box.value).then(done,function(){
        setSaveStatus("Code selected above — copy it with your keyboard or long-press.")});
    else setSaveStatus("Code selected above — copy it with your keyboard or long-press.");
  });
  var load=root.querySelector("[data-load-code]");
  if(load)load.addEventListener("click",function(){
    var code=(box.value||"").trim();
    if(!code){setSaveStatus("Paste a LEV2. code into the box first.",true);SFX.deny();box.focus();return}
    loadVoyage(code,!P.started);
  });
  var replay=root.querySelector("[data-replay-intro]");
  if(replay)replay.addEventListener("click",function(){closeOverlays();closeFixOverlays();replayIntro()});
}
function refreshSaveUI(){
  var body=$("saveOverlayBody");
  if(body&&$("saveOverlay").classList.contains("show")){body.innerHTML=savePanelHTML();bindSavePanel(body)}
  if(menuTab==="save"&&$("menuOverlay").classList.contains("show"))renderSaveTab($("tabBody"));
}
function renderSaveTab(body){
  body.innerHTML='<div class="slotlabel">Save files</div>'+savePanelHTML();
  bindSavePanel(body);
}
/* overlays shared by title + board + art */
function makeOverlay(id,title){
  var ov=document.createElement("div");
  ov.className="fixOverlay";ov.id=id;
  ov.innerHTML='<div class="sheet panel fixSheet"><div class="fixHead"><h2>'+title+'</h2>'+
    '<button class="closeBtn" data-fix-close="1">CLOSE ✕</button></div><div id="'+id+'Body"></div></div>';
  document.body.appendChild(ov);
  ov.querySelector("[data-fix-close]").addEventListener("click",function(){audio();SFX.blip();closeFixOverlays()});
  ov.addEventListener("pointerdown",function(e){if(e.target===ov)closeFixOverlays()});
  return ov;
}
var saveOverlay=makeOverlay("saveOverlay","SAVE FILES");
var boardOverlay=makeOverlay("boardOverlay","MESSAGE BOARD");
var artOverlay=makeOverlay("artOverlay","ART TEST");
function closeFixOverlays(){
  [saveOverlay,boardOverlay,artOverlay].forEach(function(o){o.classList.remove("show")});
  if(P.started&&!$("dialogue").classList.contains("show")&&
     !$("menuOverlay").classList.contains("show")&&!$("shopOverlay").classList.contains("show"))
    uiOpen=false;
}
function openSaveOverlay(){
  audio();SFX.blip();
  var body=$("saveOverlayBody");
  body.innerHTML=savePanelHTML();bindSavePanel(body);
  saveOverlay.classList.add("show");
  if(P.started)uiOpen=true;
}
/* title screen: Continue + Art test, replacing the old paste box */
(function titleButtons(){
  var old=$("continueBtn");if(old)old.remove();
  var wrap=$("continueWrap");if(wrap)wrap.remove();
  var card=$("startCard");if(!card)return;
  var row=document.createElement("div");row.className="titleBtns";
  row.innerHTML='<button id="continueFilesBtn" type="button">CONTINUE — SAVE FILES</button>'+
    '<button id="artTestBtn" type="button">ART TEST · HD PIXEL</button>';
  card.appendChild(row);
  row.querySelector("#continueFilesBtn").addEventListener("click",openSaveOverlay);
  row.querySelector("#artTestBtn").addEventListener("click",function(){openArtOverlay()});
})();
/* menu tabs: SAVE + ART TEST; journal keeps the story */
(function menuTabs(){
  var tabs=document.querySelector(".tabs");if(!tabs)return;
  tabs.querySelectorAll(".tab").forEach(function(t){
    if(t.dataset.tab==="journal")t.textContent="JOURNAL";
  });
  [["save","SAVE"],["art","ART TEST"]].forEach(function(pair){
    var b=document.createElement("button");
    b.className="tab";b.dataset.tab=pair[0];b.textContent=pair[1];
    b.addEventListener("click",function(){audio();SFX.blip();openMenu(pair[0])});
    tabs.appendChild(b);
  });
})();
var _renderMenuFix=renderMenu;
renderMenu=function(){
  if(menuTab==="save"){renderSaveTab($("tabBody"));return}
  if(menuTab==="art"){renderArtTab($("tabBody"));return}
  _renderMenuFix();
};

/* ================= 3. THE MESSAGE BOARD ================= */
var tracked=null;   /* {id,text} shown under the objective */
function updateTracked(){
  var el=$("tracked");if(!el)return;
  if(!tracked){el.classList.remove("show");return}
  var extra="";
  if(tracked.id==="bounty")extra=" ("+Math.min(4,P.q.bountyKills)+" / 4)";
  if(tracked.id==="herbs")extra=" ("+Math.min(3,P.inv.herb)+" / 3 in satchel)";
  el.innerHTML="<b>Tracked:</b> "+esc(tracked.text)+esc(extra);
  el.classList.add("show");
}
function boardActions(){return window.__boardActs||[]}
function postingHTML(p,i){
  return '<details class="posting"'+(p.open?" open":"")+'><summary>'+
    '<span class="pTag '+(p.tagCls||"")+'">'+esc(p.tag)+'</span>'+
    '<span class="pTitle">'+esc(p.title)+'</span></summary>'+
    '<div class="pBody">'+esc(p.body)+'</div>'+
    (p.actions&&p.actions.length?'<div class="btnRow">'+p.actions.map(function(a,j){
      return '<button class="fixBtn'+(a.primary?" primary":"")+'" data-board-act="'+i+":"+j+'">'+esc(a.label)+'</button>';
    }).join("")+'</div>':"")+
    '</details>';
}
function renderBoard(title,groups){
  boardOverlay.querySelector("h2").textContent=title;
  var acts=[];
  var html="";
  groups.forEach(function(g){
    if(!g.postings.length)return;
    html+='<div class="boardGroup">'+esc(g.name)+'</div>';
    g.postings.forEach(function(p){
      var i=acts.length;acts.push(p.actions||[]);
      html+=postingHTML(p,i);
    });
  });
  if(!html)html='<p class="fixNote">Nothing pinned here but weather.</p>';
  window.__boardActs=acts;
  var body=$("boardOverlayBody");
  body.innerHTML=html;
  body.querySelectorAll("[data-board-act]").forEach(function(b){
    b.addEventListener("click",function(){
      var parts=b.dataset.boardAct.split(":");
      var a=(acts[+parts[0]]||[])[+parts[1]];
      if(a&&a.fn)a.fn();
    });
  });
  boardOverlay.classList.add("show");uiOpen=true;
}
function undertakingPostings(){
  var q=P.q,out=[];
  if(q.bounty!==1)out.push({tag:"Undertaking",tagCls:"quest",title:"Watch bounty — beach Tideclamps",
    body:"By order of Watchman Rook: four Tideclamps off the south beach, ◆90 on report. Spray first, clamp second — keep moving and mind the telegraph.\n— The town watch",
    actions:[{label:"TAKE THE CHIT",primary:true,fn:function(){
      q.bounty=1;q.bountyKills=0;tracked={id:"bounty",text:"Watch bounty — 4 beach Tideclamps"};
      updateTracked();updateObjective();SFX.coin();
      toast("Bounty taken","Four beach Tideclamps, then report to Watchman Rook. Tracked under your objective.");
      openMessageBoard();
    }}]});
  else out.push({tag:"Undertaking",tagCls:"quest",title:"Watch bounty — in hand ("+Math.min(4,q.bountyKills)+" / 4)",
    body:q.bountyKills>=4?"Four counted and confirmed. Report to Watchman Rook for ◆90."
                         :"South beach, past the signpost. "+(4-q.bountyKills)+" to go, captain.",
    actions:[{label:"TRACK",fn:function(){tracked={id:"bounty",text:"Watch bounty — 4 beach Tideclamps"};updateTracked();SFX.blip();toast("Tracked","Watch bounty, under your objective.")}}]});
  if(q.herbs===0)out.push({tag:"Undertaking",tagCls:"quest",title:"Bitter herbs for Mother Vess",
    body:"Three bundles of bitter herb for the garden-short season. They grow by garden walls and in damp corners; Ondine sells them too, but where's the romance in that?\n— Mother Vess, herb-wife",
    actions:[{label:"TAKE THE NOTE",primary:true,fn:function(){
      q.herbs=1;tracked={id:"herbs",text:"Bitter herbs for Mother Vess"};
      updateTracked();SFX.coin();toast("Note taken","Three bundles for Mother Vess. Tracked under your objective.");
      openMessageBoard();
    }}]});
  else if(q.herbs===1)out.push({tag:"Undertaking",tagCls:"quest",title:"Bitter herbs — gathering ("+Math.min(3,P.inv.herb)+" / 3)",
    body:"Mother Vess waits with a tied bundle and a short garden. Three bundles, captain.",
    actions:[{label:"TRACK",fn:function(){tracked={id:"herbs",text:"Bitter herbs for Mother Vess"};updateTracked();SFX.blip();toast("Tracked","Bitter herbs, under your objective.")}}]});
  if(q.msg===1)out.push({tag:"Undertaking",tagCls:"quest",title:"A letter for Ilya Marrow",
    body:"Sealed with blue wax, addressed in a hand that brooks no argument. Ilya watches the water on Gulvane's south beach.\n— Sefra Marrow, Vharune",
    actions:[{label:"TRACK",fn:function(){tracked={id:"letter",text:"Deliver Sefra's letter to Ilya (south beach)"};updateTracked();SFX.blip();toast("Tracked","Sefra's letter, under your objective.")}}]});
  if(P.shipTier<3)out.push({tag:"Harbor",title:"Gullwing refit fund — ◆ "+P.shipFund+" / "+P.shipGoal,
    body:"Storm lanterns, fuel tanks, then the Mk II engine — in that order, and Tomas Vane fits each stage at the Steamworks with the Gullwing moored in Gulvane. Gold and brass both welcome. No vessel sails the dark water on a tired boiler.\n— Harbormaster's notice",
    actions:[{label:"TRACK",fn:function(){tracked={id:"refit",text:"Refit fund ◆ "+P.shipFund+" / "+P.shipGoal+" — Tomas Vane, Steamworks"};updateTracked();SFX.blip();toast("Tracked","The refit fund, under your objective.")}}]});
  if(!P.visitedIsland)out.push({tag:"Chart",title:"Sothmere Isle, southwest",
    body:"Standing stones over a door that has not shut in living memory. The Gullwing is moored at the pier's east side, bow to open water. Sail southwest — you can't miss the stones, even if you'd like to.\n— A careful hand",
    actions:[{label:"TRACK",fn:function(){tracked={id:"sothmere",text:"Sail southwest to Sothmere Isle"};updateTracked();SFX.blip();toast("Tracked","Sothmere, under your objective.")}}]});
  return out;
}
function openMessageBoard(){
  audio();SFX.blip();
  var lines=harborSign?harborSign.lines.slice():[];
  var notices=[];
  if(lines.length)notices.push({tag:"Harbor",title:"Chart & harbor directions",open:true,
    body:lines.slice(0,3).join("\n")});
  /* every later hand on the board is its own posting, newest first */
  lines.slice(3).reverse().forEach(function(line){
    notices.push({tag:"Chart notice",title:line.replace(/^—\s*/,"").slice(0,64)+"…",body:line});
  });
  var pier=[],rematch=[];
  pierPostings.forEach(function(p){
    var post={tag:"Pier board",tagCls:"board",title:p.label,
      body:"Pinned here now, where a captain can read it without climbing over thirty boards. The gulls keep score regardless.",
      actions:[{label:p.verb+" — OPEN",primary:true,fn:function(){
        closeFixOverlays();p.fn();
      }}]};
    if(/Rematch/.test(p.label))rematch.push(post);else pier.push(post);
  });
  renderBoard("GULVANE MESSAGE BOARD",[
    {name:"Undertakings",postings:undertakingPostings()},
    {name:"Harbor notices",postings:notices},
    {name:"From the pier boards",postings:pier},
    {name:"Rematch seasons",postings:rematch}
  ]);
}
function openGenericBoard(sign){
  audio();SFX.blip();
  var lines=sign.lines.slice();
  var posts=[{tag:"Board",tagCls:"board",title:lines[0]||sign.name,open:true,
    body:lines.slice(1).join("\n")}];
  renderBoard(sign.name.toUpperCase(),[{name:"Postings",postings:posts}]);
}

/* ---- drawn boards + channel buoys ---- */
var BUOYS=[[72.5,63.5],[72.5,69.5],[50.5,79.5],[50.5,88.5],[83.5,61.5],
           [83.5,71.5],[53.5,90.5],[63.5,90.5],[24.5,58.5]];
function drawBoardProp(x,y,big,t){
  var bx=(x+.5)*TILE,by=(y+1)*TILE,w=big?86:56,h=big?58:40;
  ell(bx,by+4,w*.55,7,"rgba(20,50,80,.3)");
  R(bx-w/2+6,by-h-14,7,h+16,"#6e4a2c");R(bx+w/2-13,by-h-14,7,h+16,"#6e4a2c");
  R(bx-w/2-4,by-h-26,w+8,12,"#7a4a28");                 /* little roof */
  R(bx-w/2,by-h-16,w,h,"#5e3a14");
  R(bx-w/2+5,by-h-11,w-10,h-10,"#8a6a44");
  var papers=big?6:3;
  for(var i=0;i<papers;i++){
    var px=bx-w/2+10+(i%3)*(w/3-2),py=by-h-7+Math.floor(i/3)*(h/2-2);
    var pw=w/3-14,ph=h/2-12,tilt=Math.sin(i*2.7)*.06;
    ctx.save();ctx.translate(px+pw/2,py+ph/2);ctx.rotate(tilt);
    R(-pw/2,-ph/2,pw,ph,i%2?"#fff6e8":"#f2e4c8");
    ctx.strokeStyle="rgba(90,70,50,.55)";ctx.lineWidth=1.4;
    for(var l=0;l<3;l++){ctx.beginPath();
      ctx.moveTo(-pw/2+3,-ph/2+5+l*5);ctx.lineTo(pw/2-3,-ph/2+5+l*5);ctx.stroke()}
    circ(0,-ph/2+2,2.4,i===0?"#d84a3a":"#2a6e8a");
    ctx.restore();
  }
  if(big&&(P.q.bounty!==1||P.q.herbs===0)){
    var bob=Math.sin(t*3)*2;
    circ(bx+w/2-2,by-h-30+bob,9,"#d84a3a");
    ctx.fillStyle="#fff";ctx.font="800 13px 'Alegreya Sans',sans-serif";
    ctx.textAlign="center";ctx.fillText("!",bx+w/2-2,by-h-25+bob);
  }
}
var _renderFix=render;
render=function(t){
  _renderFix(t);
  if(P.map!=="world")return;
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  boardDrawList.forEach(function(b){
    if(b.shore&&window.__shoreUp&&!__shoreUp(b.shore))return;
    if(dist(P.x,P.y,b.x,b.y)<34||dist(ship.x,ship.y,b.x,b.y)<34)
      drawBoardProp(b.x,b.y,b.big,t);
  });
  BUOYS.forEach(function(b,i){
    if(dist(ship.x,ship.y,b[0],b[1])>36&&dist(P.x,P.y,b[0],b[1])>36)return;
    var bx=b[0]*TILE,by=b[1]*TILE+Math.sin(t*1.8+i*1.7)*3;
    ell(bx,by+10,17,5,"rgba(20,60,90,.35)");
    ctx.fillStyle=i%2?"#2a9d8f":"#d84a3a";
    ctx.beginPath();ctx.moveTo(bx-11,by+9);ctx.lineTo(bx,by-13);ctx.lineTo(bx+11,by+9);
    ctx.closePath();ctx.fill();
    R(bx-8,by-2,16,5,"#fff6e8");
    circ(bx,by-16,4.5,Math.sin(t*2.4+i)>0?"#ffe9a8":"#c8a84a");
  });
};

/* ================= 5. OPENING CUTSCENE ================= */
var introPlaying=false,introSkipTimer=null;
var skipBtn=document.createElement("button");
skipBtn.id="skipIntro";skipBtn.type="button";skipBtn.textContent="SKIP ▸▸";
document.body.appendChild(skipBtn);
function introLines(){
  return[
  {who:"Gulvane Harbor",text:"Dawn, and the mail packet is already shrinking past the breakwater. It left you a sword with empty sockets, eighty-five gold, and a letter sealed in blue wax: the Gullwing is yours now — hull, debts, tired boiler and all."},
  {who:"Wren Halloway",text:"You're awake. Good. I was about to start without you, and we both know how that ends — me, up a mast, explaining myself to gulls."},
  {who:"Gulvane Harbor",text:"Wren Halloway: scout, slinger, and the other half of this crew since you were both knee-high and stealing plums off the inn roof. She has been up for hours. She is always up for hours."},
  {who:"Wren Halloway",text:"Read it again? I have. 'She's yours, if you want her. Debts and all. Don't sail her alone.' The old captain knew us too well, that's the trouble. Took us aboard as kids, taught you the sword and me the sling, and left us the ship like a dare."},
  {who:"You",text:"The Gullwing waits at the pier, bow to open water. Your ship. Your debts. Your crew of two.",choice:[
    {label:"“Then we pay her off together. Same as always.”",effect:function(){
      P.q.aff["Wren Halloway"]=(P.q.aff["Wren Halloway"]||0)+2;
      return["“Same as always.” She bumps your shoulder with hers, hard enough to count as punctuation. “Split what we earn, put the rest toward her refit. Lanterns, tanks, engine — Tomas has the list and most of our dignity already.”"]}},
    {label:"“You could still walk away, Wren.”",effect:function(){
      P.q.aff["Wren Halloway"]=(P.q.aff["Wren Halloway"]||0)+1;
      return["She stares at you like you've suggested swimming to Sothmere. “Walk away? Captain, I have been crew since I was nine and hiding in her sail locker. You're stuck with me. The gulls have voted.”"]}},
    {label:"“First, breakfast. Then destiny.”",effect:function(){
      P.q.aff["Wren Halloway"]=(P.q.aff["Wren Halloway"]||0)+1;
      return["“Hessa's broth, then destiny.” She is already walking. “This is why you're captain. Priorities. Also the old captain wrote the same thing in the margin, so it runs in the ship.”"]}}
  ]},
  {who:"Wren Halloway",text:"And there's the chart. One island circled, southwest of the harbor — Sothmere, under its standing stones — and underneath, in that careful hand: 'Start there. Don't go alone.'"},
  {who:"Wren Halloway",text:"Sailors say the stones hum. In G, if Old Pell's ears still work, and they do — he hears a fish think. Whatever's under there has been waiting politely for someone to come and listen."},
  {who:"Gulvane Harbor",text:"The town is waking around you: Hessa at the Drowned Bell, Tomas already arguing with a boiler at the Steamworks, the message board filling with other people's errands. Yours is circled on the chart."},
  {who:"Wren Halloway",text:"So. Gear up in the shops, read the board if you're feeling civic, mind the Tideclamps on the south beach — and when you're ready, she's moored at the pier, east side. Southwest, captain. Together, as always."}
  ];
}
function playIntro(replay){
  if(introPlaying)return;
  introPlaying=true;
  if(typeof wrenNPC!=="undefined"&&wrenNPC){
    wrenNPC.x=P.x+1.7;wrenNPC.y=P.y+.2;wrenNPC.dir="left";
  }
  P.dir="right";
  skipBtn.classList.add("show");
  var done=function(){
    introPlaying=false;
    skipBtn.classList.remove("show");
    if(introSkipTimer){clearInterval(introSkipTimer);introSkipTimer=null}
    placeFollowers();
    if(P.q&&P.q.scenes)P.q.scenes.introSeen=true;
    updateObjective();
    if(!replay)toast("GULVANE HARBOR","Explore freely — shops around the plaza, message board on the dock road, the Gullwing at the pier. Talk to Wren anytime.",5600);
  };
  if(L.playScene)L.playScene(introLines(),done);
  else{showDialogue("Gulvane Harbor",introLines().map(function(l){return l.text}),done)}
}
window.__introScene=function(){playIntro(false)};
function replayIntro(){playIntro(true)}
skipBtn.addEventListener("click",function(){
  if(!introPlaying||introSkipTimer)return;
  audio();SFX.blip();
  var clicks=0;
  introSkipTimer=setInterval(function(){
    clicks++;
    var choice=document.querySelector("#choicePanel.show .choiceBtn");
    if(choice){choice.click();return}
    if($("dialogue").classList.contains("show")){$("dlgNext").click();return}
    if(!introPlaying||clicks>80){clearInterval(introSkipTimer);introSkipTimer=null}
  },40);
});
document.addEventListener("keydown",function(e){
  if(introPlaying&&e.key==="Escape"){e.stopPropagation();skipBtn.click()}
},true);

/* ================= 6. ART SAMPLE — HD PIXEL, CONCEPT DENSITY =================
   Mike's verdict on the 320x180 sample, screenshot in hand: "See the
   difference in how this looks versus your example which was PERFECT."
   He was right. The concept was never authentic SNES resolution — it is
   HD pixel art: 3/4 depth, layered foreground/background, large
   expressive sprites, dense hand-placed detail, warm storybook light.
   So this sample stops shrinking the target and builds at its density:
   - 960x720 canvas; an authored Gulvane plaza backdrop (the concept
     scene itself, figures lifted out) at 1440x1080
   - captain / Wren / Tideclamp as authored HD sprite sheets (walk,
     sword swing, sling, scuttle, claw snap), chroma-keyed and trimmed
     into atlases under assets/, composited and animated live
   - fountain + harbor sparkle, lantern glow, drifting petals, soft
     contact shadows — the scene breathes
   The old 320x180 pixel engine stays below as a fallback if the HD
   assets ever fail to load. Sample only: the game itself is untouched
   until Mike says go. */
var artMode="hd",artRAF=null;
function artPanelHTML(){
  return '<p class="fixNote">Gulvane plaza at concept density — HD pixel art with 3/4 depth: '+
    'the half-timbered inn, produce stall, tiered fountain and harbor, every cobblestone and '+
    'roof tile placed, warm light in the windows. The captain and Wren walk in as large '+
    'hand-drawn sprites; watch for the sword swing, the sling, and the Tideclamp answering '+
    'back. Flip between the two and tell Wren which one is Leviathan.</p>'+
    '<div class="btnRow"><button class="fixBtn" data-art-mode="current">CURRENT ART</button>'+
    '<button class="fixBtn primary" data-art-mode="hd">HD PIXEL SAMPLE</button>'+
    '<button class="fixBtn" data-art-pause="1">PAUSE</button></div>'+
    '<canvas class="artCanvas" width="960" height="720" aria-label="Animated HD pixel-art sample: Gulvane plaza, inn, market stall, fountain and harbor"></canvas>'+
    '<p class="fixNote" data-art-caption="1"></p>'+
    '<p class="fixNote">If this is the bar, the honest production path is authored scenes like '+
    'this one for towns — backdrop, props and sprite sheets made per place — while the open '+
    'sea and wilds keep the top-down chart. One plaza proves the look; the archipelago is '+
    'then an asset pipeline, not a filter.</p>';
}
function fitArtCanvas(cv){cv.style.width="";cv.style.maxWidth="920px";cv.style.margin="0 auto"}
function bindArtPanel(root){
  var cv=root.querySelector(".artCanvas");if(!cv)return;
  var caption=root.querySelector("[data-art-caption]");
  var paused=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  function syncBtns(){
    root.querySelectorAll("[data-art-mode]").forEach(function(b){
      b.classList.toggle("primary",b.dataset.artMode===artMode)});
    var pb=root.querySelector("[data-art-pause]");
    if(pb)pb.textContent=paused?"PLAY":"PAUSE";
    if(caption)caption.textContent=artMode==="hd"
      ?"New sample: HD pixel art at the concept's own density — 3/4 depth, layered plaza and harbor, large detailed sprites with walk, sword, sling and claw-snap animation, fountain sparkle and lantern light."
      :"Current: clean flat shapes and simple color — readable, but soft and blocky beside the HD sample's dense, hand-placed detail.";
  }
  root.querySelectorAll("[data-art-mode]").forEach(function(b){
    b.addEventListener("click",function(){artMode=b.dataset.artMode;audio();SFX.blip();syncBtns();drawArtFrame(cv,performance.now()/1000);fitArtCanvas(cv)})});
  var pb=root.querySelector("[data-art-pause]");
  if(pb)pb.addEventListener("click",function(){paused=!paused;syncBtns()});
  syncBtns();
  if(artRAF)cancelAnimationFrame(artRAF);
  var loop=function(now){
    if(!cv.isConnected||!cv.offsetParent){artRAF=null;return}
    if(!paused)drawArtFrame(cv,now/1000);
    artRAF=requestAnimationFrame(loop);
  };
  drawArtFrame(cv,performance.now()/1000);
  fitArtCanvas(cv);
  var onResize=function(){
    if(!cv.isConnected){window.removeEventListener("resize",onResize);return}
    fitArtCanvas(cv);
  };
  window.addEventListener("resize",onResize);
  artRAF=requestAnimationFrame(loop);
}
function openArtOverlay(){
  audio();SFX.blip();
  var body=$("artOverlayBody");
  body.innerHTML=artPanelHTML();bindArtPanel(body);
  artOverlay.classList.add("show");
  if(P.started)uiOpen=true;
}
function renderArtTab(body){
  body.innerHTML='<div class="slotlabel">Art test — HD pixel sample</div>'+artPanelHTML();
  bindArtPanel(body);
}
function drawArtFrame(cv,t){
  var c=cv.getContext("2d");
  if(artMode==="hd"){
    if(cv.width!==960||cv.height!==720){cv.width=960;cv.height=720}
    c.setTransform(1,0,0,1,0,0);
    c.imageSmoothingEnabled=true;
    drawHDScene(c,t);
  }else{
    if(cv.width!==960||cv.height!==540){cv.width=960;cv.height=540}
    c.setTransform(2,0,0,2,0,0);
    c.imageSmoothingEnabled=true;
    drawArtCurrent(c,t);
  }
}

/* ---- HD sample: authored backdrop + sprite-sheet atlases ---- */
var HD_FILES={bg:"assets/gulvane-plaza-hd.webp",captain:"assets/captain-hd.webp",
  wren:"assets/wren-hd.webp",crab:"assets/tideclamp-hd.webp"};
var HD_IMG={};
Object.keys(HD_FILES).forEach(function(k){
  var im=new Image();im.src=HD_FILES[k];HD_IMG[k]=im;
});
function hdReady(im){return im&&im.complete&&im.naturalWidth>0}
function hdLerp(a,b,u){return a+(b-a)*Math.max(0,Math.min(1,u))}
function hdSeg(t,a,b){return Math.max(0,Math.min(1,(t-a)/(b-a)))}
function hdShadow(c,x,y,w,a){
  c.save();c.globalAlpha=a==null?.28:a;c.fillStyle="#1c2a44";
  c.beginPath();c.ellipse(x,y,w,w*.22,0,0,6.283);c.fill();c.restore();
}
function hdSprite(c,im,row,col,x,baseY,h,face){
  if(!hdReady(im))return;
  var cw=im.naturalWidth/4,ch=im.naturalHeight/2,w=cw*h/ch;
  c.save();c.translate(x,baseY);if(face<0)c.scale(-1,1);
  c.drawImage(im,col*cw,row*ch,cw,ch,-w/2,-h,w,h);c.restore();
}
function hdSparkles(c,t,x0,y0,x1,y1,n,seed){
  c.save();
  for(var i=0;i<n;i++){
    var fx=((i*73+seed*131)%97)/97,fy=((i*41+seed*57)%89)/89;
    var tw=Math.sin(t*2.6+i*1.7+seed);
    if(tw<.25)continue;
    c.globalAlpha=(tw-.25)*.9;c.fillStyle="#eaf7ff";
    var x=x0+fx*(x1-x0),y=y0+fy*(y1-y0),r=1.4+((i*7)%3);
    c.fillRect(x-r,y-.7,r*2,1.4);c.fillRect(x-.7,y-r,1.4,r*2);
  }
  c.restore();
}
function drawHDScene(c,t){
  if(!hdReady(HD_IMG.bg)){
    c.fillStyle="#16324f";c.fillRect(0,0,960,720);
    c.fillStyle="#fff3d0";c.font="italic 26px Georgia,serif";c.textAlign="center";
    c.fillText("Painting Gulvane…",480,366);
    return;
  }
  c.drawImage(HD_IMG.bg,0,0,960,720);
  /* lantern warmth */
  [[58,392],[267,277],[545,166],[859,202]].forEach(function(p,i){
    var fl=.16+.05*Math.sin(t*7+i*2.3)+.03*Math.sin(t*13+i);
    var g=c.createRadialGradient(p[0],p[1],2,p[0],p[1],52);
    g.addColorStop(0,"rgba(255,196,96,"+fl+")");
    g.addColorStop(1,"rgba(255,196,96,0)");
    c.fillStyle=g;c.beginPath();c.arc(p[0],p[1],52,0,6.283);c.fill();
  });
  /* fountain + harbor life */
  hdSparkles(c,t,470,330,625,455,42,3);
  hdSparkles(c,t,640,560,955,715,38,9);
  c.save();c.fillStyle="rgba(255,255,255,.75)";
  for(var d=0;d<26;d++){
    var ph=(t*.55+d/26)%1,ang=d*2.399;
    var dx=548+Math.cos(ang)*(6+ph*34),dy=338-ph*46+ph*ph*52;
    c.globalAlpha=.75*(1-ph);c.fillRect(dx,dy,2.2,3.2);
  }
  c.restore();

  /* choreography: a 16.4s loop in the plaza */
  var T=t%16.4,walkF=Math.floor(t*7)%4;
  var cap={x:285,y:592,row:1,col:3,face:1},wre={x:197,y:600,row:1,col:3,face:1};
  var crab={x:700,y:614,row:0,col:walkF,hop:0};
  if(T<3.4){ /* walk in */
    var u=hdSeg(T,0,3.4);
    cap.x=hdLerp(-50,285,u);wre.x=hdLerp(-138,197,u);
    cap.row=wre.row=0;cap.col=wre.col=walkF;
    crab.x=hdLerp(730,640,hdSeg(T,2.2,3.4));
  }else if(T<4.2){ /* face off; crab snaps */
    crab.x=640;crab.row=1;crab.col=Math.floor((T-3.4)*5)%2;
  }else if(T<5.0){ /* captain swings; crab hops back */
    cap.row=1;cap.col=Math.min(3,Math.floor((T-4.2)/.2));
    var hu=hdSeg(T,4.45,5.0);
    crab.x=hdLerp(640,700,hu);crab.hop=Math.sin(hu*3.1416)*34;
    crab.row=1;crab.col=2;
  }else if(T<6.0){ /* Wren's sling */
    wre.row=1;wre.col=Math.min(3,Math.floor((T-5.0)/.25));
    crab.x=700;crab.row=1;crab.col=T<5.55?0:1;
    if(T>5.62&&T<5.95){ /* the stone flies */
      var su=hdSeg(T,5.62,5.95);
      var sx=hdLerp(228,672,su),sy=hdLerp(478,548,su)-Math.sin(su*3.1416)*70;
      c.save();c.strokeStyle="rgba(255,243,208,.55)";c.lineWidth=2;
      c.beginPath();c.moveTo(sx-26,sy+8);c.lineTo(sx,sy);c.stroke();
      c.fillStyle="#8a6a4a";c.beginPath();c.arc(sx,sy,5,0,6.283);c.fill();c.restore();
    }
    if(T>=5.95)crab.hop=Math.sin(hdSeg(T,5.95,6.0)*3.1416)*10;
  }else if(T<7.2){ /* breathe; crab scuttles in place */
    crab.x=700+Math.sin((T-6.0)*5)*7;
  }else if(T<10.6){ /* stroll toward the harbor */
    var u2=hdSeg(T,7.2,10.6);
    cap.x=hdLerp(285,452,u2);wre.x=hdLerp(197,364,u2);
    cap.row=wre.row=0;cap.col=wre.col=walkF;
    crab.x=hdLerp(700,742,u2);
  }else if(T<11.4){ /* pause at the quay */
    cap.x=452;wre.x=364;crab.x=742;crab.row=1;crab.col=3;
  }else if(T<15.6){ /* walk home, flipped */
    var u3=hdSeg(T,11.4,15.6);
    cap.x=hdLerp(452,-50,u3);wre.x=hdLerp(364,-138,u3);
    cap.face=wre.face=-1;cap.row=wre.row=0;cap.col=wre.col=walkF;
    crab.x=hdLerp(742,730,u3);
  }else{ /* offstage beat; crab settles */
    cap.x=-50;wre.x=-138;crab.x=730;
  }
  var walking=(cap.row===0),bob=walking?Math.abs(Math.sin(t*14))*2.5:Math.sin(t*2.2)*1.2;
  var wb=walking?Math.abs(Math.sin(t*14+1.2))*2.5:Math.sin(t*2.2+1)*1.2;
  hdShadow(c,cap.x,cap.y+4,42);hdShadow(c,wre.x,wre.y+4,36);
  hdShadow(c,crab.x,crab.y+4,52,crab.hop>4?.16:.26);
  hdSprite(c,HD_IMG.crab,crab.row,crab.col,crab.x,crab.y-crab.hop,112,1);
  hdSprite(c,HD_IMG.captain,cap.row,cap.col,cap.x,cap.y-bob,162,cap.face);
  hdSprite(c,HD_IMG.wren,wre.row,wre.col,wre.x,wre.y-wb,152,wre.face);
  /* drifting petals on the harbor air */
  c.save();c.fillStyle="rgba(255,214,224,.8)";
  for(var p2=0;p2<14;p2++){
    var px=((p2*173+t*(14+(p2%4)*4))%1010)-25;
    var py=90+((p2*97)%430)+Math.sin(t*1.4+p2*2.1)*12;
    c.globalAlpha=.35+.3*Math.sin(t*2+p2);
    c.beginPath();c.ellipse(px,py,3.4,2,Math.sin(t+p2),0,6.283);c.fill();
  }
  c.restore();
  /* gentle vignette to seat the scene */
  var v=c.createRadialGradient(480,350,330,480,360,760);
  v.addColorStop(0,"rgba(16,32,58,0)");v.addColorStop(1,"rgba(16,32,58,.20)");
  c.fillStyle=v;c.fillRect(0,0,960,720);
}
function R2(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function ell2(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.283);c.fill()}
function circ2(c,x,y,r,col){ell2(c,x,y,r,r,col)}
function tri2(c,x1,y1,x2,y2,x3,y3,col){c.fillStyle=col;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineTo(x3,y3);c.closePath();c.fill()}
function line2(c,x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineWidth=w||2;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}

/* ---- the current flat look, kept for honest comparison ---- */
function drawArtCurrent(c,t){
  R2(c,0,0,480,150,"#7ec8e8");R2(c,0,150,480,120,"#8ad86a");
  circ2(c,420,42,22,"#fff3b0");
  ell2(c,90,40,42,13,"#ffffff");ell2(c,300,30,52,15,"#ffffff");
  R2(c,330,118,150,34,"#3a9ad8");
  for(var i=0;i<8;i++)R2(c,340+i*17,126+(i%3)*7,10,3,"#b8e8f8");
  R2(c,40,78,150,76,"#fff2d8");
  tri2(c,30,80,115,38,200,80,"#e0654f");
  R2(c,100,112,28,42,"#7a4a28");R2(c,58,96,24,24,"#a8dcf5");R2(c,148,96,24,24,"#a8dcf5");
  R2(c,66,84,98,14,"#7a3a2e");
  c.fillStyle="#fff3d0";c.font="800 10px sans-serif";c.textAlign="center";
  c.fillText("DROWNED BELL INN",115,94);
  R2(c,0,196,480,74,"#d8c8a8");
  for(var x=0;x<480;x+=40)line2(c,x,196,x,270,"#b8a888",2);
  ell2(c,240,224,58,15,"#9ab8c8");ell2(c,240,220,52,12,"#6fd3f2");
  R2(c,234,182,12,36,"#9ab8c8");ell2(c,240,182,22,6,"#6fd3f2");
  var px=((t*30)%560)-40,py=238+Math.abs(Math.sin(t*7))*2;
  drawFlatPerson(c,px,py,"#2a6e8a","#4a3423",t);
  drawFlatPerson(c,px-36,py+4,"#d85a7a","#8a3a2a",t+1);
  var cx=392+Math.sin(t*.8)*40;
  ell2(c,cx,246,20,11,"#e0654f");circ2(c,cx-22,238,8,"#e0654f");circ2(c,cx+22,238,8,"#e0654f");
  circ2(c,cx-6,232,3,"#222");circ2(c,cx+6,232,3,"#222");
  c.fillStyle="rgba(16,44,84,.85)";c.fillRect(10,10,118,22);
  c.fillStyle="#fff3d0";c.font="800 11px sans-serif";c.textAlign="left";
  c.fillText("CURRENT ART",18,25);
}
function drawFlatPerson(c,x,y,tunic,hair,t){
  var step=Math.sin(t*7)*6;
  R2(c,x-7,y-16+Math.max(0,step)*.3,6,16,"#4a4a6a");
  R2(c,x+2,y-16+Math.max(0,-step)*.3,6,16,"#4a4a6a");
  R2(c,x-9,y-38,18,24,tunic);
  circ2(c,x,y-46,9,"#f2c49a");R2(c,x-9,y-56,18,8,hair);
  line2(c,x+9,y-34,x+20,y-22,"#d8d8e8",3);
}

/* PIXEL-ENGINE-START */
/* =====================================================================
   The pixel pipeline. Everything below draws with 1x1 (or integer
   rect) hard pixels only — no arcs, no gradients, no alpha fades.
   This is the reusable proof: tile atlas + sprite maps + palette
   ramps + dithering, pre-rendered offscreen, stamped per frame.
   ===================================================================== */
var PW=320,PH=180;
function px(c,x,y,col){c.fillStyle=col;c.fillRect(x|0,y|0,1,1)}
function pr(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x|0,y|0,w|0,h|0)}
function hash2(x,y){
  var n=(x*374761393+y*668265263)|0;
  n=((n^(n>>13))*1274126177)|0;
  return ((n^(n>>16))>>>0)/4294967295;
}
function makeCanvas(w,h){
  var cv=document.createElement("canvas");cv.width=w;cv.height=h;return cv;
}
/* authored pixel map -> sprite canvas; flip pre-renders the mirror */
var SPRITE_PAL={
  K:"#2b1d24",H:"#6b3a22",h:"#9a5a30",Y:"#c98a4a",S:"#f2c096",s:"#d89a6c",
  E:"#241c20",C:"#1e6f8e",c:"#144c66",T:"#35a0bc",W:"#f7ecd2",G:"#f2cd72",
  B:"#6e4525",b:"#4a2c18",P:"#33415e",p:"#232d45",R:"#2a5fa8",r:"#1c4076",
  M:"#dfeaf2",m:"#9fb6c6",D:"#3a2a4a",d:"#241a38",Z:"#4a5a9a",J:"#f2a08a",
  Q:"#b83a48",q:"#8a2432",A:"#f2e2c4",a:"#d8bc8e",N:"#7a4a2c",n:"#54301a",
  O:"#e0654f",o:"#b8482f",u:"#f28a6a",X:"#fff6e8",V:"#2a8a7a",v:"#1c5e52"
};
function makeSprite(rows,flip){
  var w=0,i,j;
  for(j=0;j<rows.length;j++)w=Math.max(w,rows[j].length);
  var cv=makeCanvas(w,rows.length),c=cv.getContext("2d");
  for(j=0;j<rows.length;j++)for(i=0;i<rows[j].length;i++){
    var col=SPRITE_PAL[rows[j][i]];
    if(col)px(c,flip?w-1-i:i,j,col);
  }
  return cv;
}
function stamp(c,spr,x,y){c.drawImage(spr,Math.round(x),Math.round(y))}

/* ---- captain: body (no sword arm) + arm overlays + leg frames ---- */
var CAP_BODY=[
".....K..KK...K..K.........",
"....KHK.KHHK.KHK.KHK......",
"...KHHHKHHHHKHHHKHHK......",
"...KHHHHhHHHHHHHHHK.......",
"..KHHYHHhHHHHHHHHHHK......",
"..KHYYHHHHHHHHHHHHK.......",
"..KHHHHHHHHHHHHHHHK.......",
"...KHHKHKHHKHKHHK.........",
"...KHKSSSSSSSSSSK.........",
"...KSSSSSSSSSSSSK.........",
"...KSSEESSSSEESsK.........",
"...KSSEESSSSEESsK.........",
"...KSSSSSsSSSSsK..........",
"....KJSSSSSSJK............",
".....KSSSSSSK.............",
"..RRR.KKKKKK..............",
".RRRRRKRRRRK..............",
"RRrRRKCWTTWCcK............",
".RrRKCCWWWWCcK............",
"..RKCCCWWWCcK.............",
"....KCCCCCCcK.............",
"...KCcCCCCcCK.............",
"...KCcCGGGCcK.............",
"..KCCBBBBBBcK.............",
"..KcCBGGGGBcK.............",
"..KccCCCCCCcK.............",
".KcCKKKKKKKcK.............",
".........................."];
var CAP_ARM_DOWN={x:12,y:19,rows:[
"..KK........",
".KCcK.......",
".KCcK.......",
"KCcK.K......",
"KKK.KSK.....",
"....KMMK....",
"...KMmMK....",
"...KMmK.....",
"..KMK......."]};
var CAP_ARM_BACK={x:12,y:19,rows:[
"..KK........",
".KCcK.......",
"KCcK........",
"KcK.K.......",
"KK.KSK......",
"...KMMK.....",
"..KMmMK.....",
"..KMmK......",
".KMK........"]};
var CAP_ARM_UP={x:12,y:2,rows:[
"..........KK",
".........KMK",
"........KMmK",
".......KMmK.",
"......KMMK..",
".....KGGK...",
"....KSK.....",
"...KCcK.....",
"..KCcK......",
".KCcK.......",
".KCcK.......",
"..KK........"]};
var CAP_ARM_SLASH={x:12,y:14,rows:[
"............",
"............",
"..KK........",
".KCcKKKK....",
".KCCCCCCKSKK",
"..KKKKKKKKGGK",
"...........KMMMMMMMMK",
"..........KMmmmmmmmmK",
"...........KKKKKKKKK."]};
var CAP_LEGS=[
["....KPPK....KppK..........",
 "...KPPPK...KppK...........",
 "...KPPK....KpK............",
 "..KPPK......KpK...........",
 "..KPK........KpK..........",
 ".KBBK.........KBBK........",
 "KbbBK..........KbbK.......",
 "KKKK............KKK......."],
[".....KPPKKppK.............",
 ".....KPPKpK...............",
 ".....KPPKpK...............",
 "......KPKpK...............",
 "......KPKpK...............",
 ".....KBBKBBK..............",
 "....KbbBKbbK..............",
 "....KKKK.KKK.............."],
["....KppK....KPPK..........",
 "....KppK...KPPPK..........",
 ".....KpK....KPPK..........",
 ".....KpK.....KPPK.........",
 "......KpK.....KPK.........",
 ".....KBBK......KBBK.......",
 ".....KbbK.......KbbBK.....",
 "......KKK........KKKK....."]];
/* ---- Wren: body + arm/sling overlays + leg frames ---- */
var WREN_BODY=[
"......KKKKKKKKK...........",
"....KKDDDDDDDDDKKKQQQ.....",
"...KDDDZddddDDDDDKQQQQQ...",
"..KDDDZddddddddDDDKQQK....",
"..KDDZddddddddddDDK.......",
"..KDDZddddddddDDDK........",
"..KDDKKKKKKKKKKDDK........",
"..KDDSSSSSSSSSSDDK........",
"..KDDSSSSSSSSSSsDK........",
"..KDDSSEESSEESsDK.........",
"..KDDSSEESSEESsDK.........",
"..KDDSSSSSsSSSSDK.........",
"...KDDJSSSSSSJDDK.........",
"...KDDDKKKKKKDDDK.........",
"..QQQKAAAAAAAAKDDK........",
".QQQQKAAWWAAaK.KDK........",
"..QQKAAWWWWaAK.KDK........",
"....KAAAAAAAaK.KDK........",
"..KKKAAANNNNaKKDK.........",
".KNNNKQQQQQQQQKDK.........",
".KNnNKQqQQQQqQK...........",
"..KKKQqQQQQqQK............",
"...KQqKQQQKqQK............",
"...KK.KKKKK.KK............",
"..........................",
"..........................",
"..........................",
".........................."];
var WREN_ARM_DOWN={x:15,y:17,rows:[
"KDK.........",
"KDK.KK......",
".KDKAK......",
".KK.KSK.....",
"....KNNK....",
"...KNnNK....",
"....KK......"]};
var WREN_SLING=[{x:15,y:8,rows:[
".....KNNK...",
"....KNnNK...",
".....KK.....",
"....K.......",
"...K........",
"..K.........",
"KDK.K.......",
"KDKK........",
".KAK........",
".KAK........",
".KSK........"]},
{x:15,y:8,rows:[
"........KNNK",
".......KNnNK",
"........KK..",
".......K....",
"......K.....",
".....K......",
"KDK.K.......",
"KDKK........",
".KAK........",
".KAK........",
".KSK........"]},
{x:15,y:8,rows:[
"............",
"............",
"............",
".........KNNK",
"........KNnNK",
".........KK.",
"KDK..K......",
"KDKK........",
".KAK........",
".KAK........",
".KSK........"]},
{x:15,y:8,rows:[
"............",
"............",
"............",
"............",
"............",
"............",
"KDK.........",
"KDKK..KK....",
".KAK.KNNK...",
".KAKKNnNK...",
".KSK.KK....."]}];
var WREN_LEGS=[
["....KSSK....KssK..........",
 "...KSSK....KssK...........",
 "...KSK......KsK...........",
 "..KBBK.......KBBK.........",
 ".KbbBK........KbbK........",
 ".KKKK..........KKK........",
 "..........................",
 ".........................."],
[".....KSSKKssK.............",
 ".....KSSKsK...............",
 "......KSKsK...............",
 ".....KBBKBBK..............",
 "....KbbBKbbK..............",
 "....KKKK.KKK..............",
 "..........................",
 ".........................."],
["....KssK....KSSK..........",
 "....KssK....KSSK..........",
 ".....KsK.....KSK..........",
 "....KBBK......KBBK........",
 "....KbbK.......KbbBK......",
 ".....KKK........KKKK......",
 "..........................",
 ".........................."]];
/* ---- Tideclamp: two claw frames ---- */
var CRAB_A=[
"............KK......KK............",
"...........KXXK....KXXK...........",
"...........KXEK....KXEK...........",
"............KK......KK............",
"..KKK........K......K........KKK..",
".KuuuK......KKKKKKKKKK......KuuuK.",
"KuOOOuK...KOOOOOOOOOOOOK...KuOOOuK",
"KOoOoOK..KOuuOOOOOOOOooOK..KOoOoOK",
"KOOooOK.KOuuOOOOOOOOOOooOK.KOOooOK",
".KoooKKOOOOooOOOOOOooOOOOOKKoooK..",
"..KKK.KOOooOOOOOOOOOOOOooOOK.KKK..",
".....KOOooKOOOOOOOOOOKooOOK.......",
"....KOOoK.KooooKKKKooooK.KoOOK....",
"...KoK.....KKKK....KKKK.....KoK...",
"..KooK......................KooK..",
"..KoK........................KoK..",
".KooK........................KooK.",
".KK............................KK."];
var CRAB_B=[
"..KKK......KK......KK......KKK....",
".KuuuK....KXXK....KXXK....KuuuK...",
"KuOOOuK...KXEK....KXEK...KuOOOuK..",
"KOoOoOK....KK......KK....KOoOoOK..",
"KOOooOK.....K......K.....KOOooOK..",
".KoooK.....KKKKKKKKKK.....KoooK...",
"..KKK....KOOOOOOOOOOOOK....KKK....",
"........KOuuOOOOOOOOooOK..........",
".......KOuuOOOOOOOOOOooOK.........",
"......KOOOOooOOOOOOooOOOOOK.......",
".....KOOooOOOOOOOOOOOOooOOK.......",
".....KOOooKOOOOOOOOOOKooOOK.......",
"....KOOoK.KooooKKKKooooK.KoOOK....",
"...KoK.....KKKK....KKKK.....KoK...",
"..KooK......................KooK..",
"..KoK........................KoK..",
".KooK........................KooK.",
".KK............................KK."];
/* market vendor, peeking over the stall counter */
var VENDOR=[
"....KKKKKK....",
"..KKVVVVVVKK..",
".KVVVVVVVVVVK.",
"..KSSSSSSSSK..",
"..KSSEESSESK..",
"..KSSSSSSSSK..",
"...KJSSSSJK...",
"....KSSSSK....",
"..KKAAAAAAKK..",
".KAAKWWWWKAAK.",
".KAKAAAAAAKAK.",
"..KKAAAAAAKK.."];
/* gull on a post, two head frames */
var GULL_A=[
"......KKK...",
".....KXXXKK.",
"....KXEXXGGK",
"....KXXXXKK.",
"...KXXXXK...",
"..KXXXXXXK..",
".KXmmmmmmXK.",
"KXmmmmmmmmK.",
".KKXXXXXXKK.",
"...K.KK.K...",
"...G....G..."];
var GULL_B=[
"............",
"......KKK...",
".....KXXXKK.",
"....KXEXXGGK",
"...KXXXXKK..",
"..KXXXXXXK..",
".KXmmmmmmXK.",
"KXmmmmmmmmK.",
".KKXXXXXXKK.",
"...K.KK.K...",
"...G....G..."];

function composeSprite(body,legs,overlay,flip){
  var rows=body.concat(legs);
  var base=makeSprite(rows,false);
  var w=base.width;
  if(overlay)overlay.rows.forEach(function(r){w=Math.max(w,overlay.x+r.length)});
  var cv=makeCanvas(w,base.height),c=cv.getContext("2d");
  c.drawImage(base,0,0);
  if(overlay){
    var ov=makeSprite(overlay.rows,false);
    c.drawImage(ov,overlay.x,overlay.y);
  }
  if(!flip)return cv;
  var fc=makeCanvas(cv.width,cv.height),fx=fc.getContext("2d");
  for(var y=0;y<cv.height;y++)for(var x=0;x<cv.width;x++)
    fx.drawImage(cv,x,y,1,1,cv.width-1-x,y,1,1);
  return fc;
}
var SPRITES=null;
function buildSprites(){
  if(SPRITES)return SPRITES;
  function capSet(flip){
    return{
      walk:[composeSprite(CAP_BODY,CAP_LEGS[0],CAP_ARM_DOWN,flip),
            composeSprite(CAP_BODY,CAP_LEGS[1],CAP_ARM_BACK,flip),
            composeSprite(CAP_BODY,CAP_LEGS[2],CAP_ARM_DOWN,flip),
            composeSprite(CAP_BODY,CAP_LEGS[1],CAP_ARM_DOWN,flip)],
      idle:composeSprite(CAP_BODY,CAP_LEGS[1],CAP_ARM_DOWN,flip),
      windup:composeSprite(CAP_BODY,CAP_LEGS[0],CAP_ARM_UP,flip),
      slash:composeSprite(CAP_BODY,CAP_LEGS[2],CAP_ARM_SLASH,flip)
    };
  }
  function wrenSet(flip){
    return{
      walk:[composeSprite(WREN_BODY,WREN_LEGS[0],WREN_ARM_DOWN,flip),
            composeSprite(WREN_BODY,WREN_LEGS[1],WREN_ARM_DOWN,flip),
            composeSprite(WREN_BODY,WREN_LEGS[2],WREN_ARM_DOWN,flip),
            composeSprite(WREN_BODY,WREN_LEGS[1],WREN_ARM_DOWN,flip)],
      idle:composeSprite(WREN_BODY,WREN_LEGS[1],WREN_ARM_DOWN,flip),
      sling:WREN_SLING.map(function(o){return composeSprite(WREN_BODY,WREN_LEGS[1],o,flip)})
    };
  }
  SPRITES={
    capR:capSet(false),capL:capSet(true),
    wrenR:wrenSet(false),wrenL:wrenSet(true),
    crabA:makeSprite(CRAB_A,false),crabB:makeSprite(CRAB_B,false),
    vendor:makeSprite(VENDOR,false),
    gullA:makeSprite(GULL_A,false),gullB:makeSprite(GULL_B,false)
  };
  return SPRITES;
}

/* ---- tile atlas: 16x16 variants, stamped like a real tileset ---- */
function stoneBlob(c,cx,cy,rx,ry,base,hi,sh,seed){
  for(var y=-ry;y<=ry;y++){
    var t=y/ry,half=Math.floor(rx*Math.sqrt(Math.max(0,1-t*t)));
    for(var x=-half;x<=half;x++){
      var col=base;
      if(y<=-ry+1&&x<half-1)col=hi;
      else if(y>=ry-1||x>=half-1)col=sh;
      else if(hash2(cx+x+seed*31,cy+y)<.08)col=hi;
      else if(hash2(cx+x,cy+y+seed*17)<.06)col=sh;
      px(c,cx+x,cy+y,col);
    }
  }
}
function cobbleTile(v){
  var cv=makeCanvas(16,16),c=cv.getContext("2d");
  pr(c,0,0,16,16,"#424f63");                       /* mortar */
  for(var y=0;y<16;y++)for(var x=0;x<16;x++)
    if(hash2(x+v*40,y)<.12)px(c,x,y,"#4e5c72");
  var tones=[["#77849c","#98a6bc","#59667e"],["#6e7c94","#8e9cb2","#525f76"],
             ["#828fa4","#a4b2c4","#606e84"],["#74829a","#94a4ba","#56647a"]];
  var off=(v%3)*4-2,off2=((v+1)%3)*4-2;
  var stones=[[3+off,3,4,3],[11-off,4,5,3],[0+off2,10,3,3],[7-off2,11,5,3],[14,10,3,3],[5+off,15,4,2]];
  stones.forEach(function(s,i){
    var t=tones[(v+i)%4];
    stoneBlob(c,s[0],s[1],s[2],s[3],t[0],t[1],t[2],v*7+i);
  });
  /* cracks + moss in the joints */
  if(v%3===0){px(c,6,7,"#3e4a5e");px(c,7,8,"#3e4a5e");px(c,7,9,"#3e4a5e")}
  if(v%2===0){px(c,13,8,"#5a8a4a");px(c,14,8,"#6da856");px(c,13,7,"#6da856")}
  if(v===4){px(c,2,14,"#5a8a4a");px(c,3,14,"#7ab864");px(c,3,13,"#5a8a4a")}
  return cv;
}
function grassTile(v){
  var cv=makeCanvas(16,16),c=cv.getContext("2d");
  pr(c,0,0,16,16,"#4e9442");
  var x,y;
  for(y=0;y<16;y++)for(x=0;x<16;x++){
    var h=hash2(x+v*23,y*3);
    if(h<.16)px(c,x,y,"#5da84e");
    else if(h<.24)px(c,x,y,"#3e7c34");
    else if(h<.28)px(c,x,y,"#6db85a");
  }
  for(var i=0;i<7;i++){                            /* tuft blades */
    var gx=Math.floor(hash2(v*9+i,3)*15),gy=4+Math.floor(hash2(i,v*5)*11);
    px(c,gx,gy,"#7ac864");px(c,gx,gy-1,"#8ad878");px(c,gx+1,gy,"#5da84e");
    if(hash2(i,v)>.5)px(c,gx,gy-2,"#a8e88a");
  }
  if(v%2===0){px(c,4,6,"#f2d98a");px(c,4,5,"#fff6e8");px(c,11,12,"#f2a8c8");px(c,11,11,"#fff6e8")}
  if(v===3){px(c,8,4,"#ffffff");px(c,13,9,"#f2d98a")}
  return cv;
}
function waterTile(v){
  var cv=makeCanvas(16,16),c=cv.getContext("2d");
  pr(c,0,0,16,16,"#1450b8");
  var x,y;
  for(y=0;y<16;y++)for(x=0;x<16;x++){
    var wave=Math.sin((x+v*5+y*2.2)*.9);
    if(wave>.72)px(c,x,y,"#2a7ad8");
    else if(wave<-.78)px(c,x,y,"#0e3a8a");
    else if(hash2(x+v*31,y)<.05)px(c,x,y,"#1c62c8");
  }
  for(var i=0;i<3;i++){
    var sx=Math.floor(hash2(v*7+i,11)*13),sy=Math.floor(hash2(i,v*3)*15);
    pr(c,sx,sy,3,1,"#7ac8f2");px(c,sx+1,sy-1,"#c8f2ff");
  }
  return cv;
}
function shingleColor(x,y){
  var row=Math.floor(y/5),off=(row%2)*5;
  var sx=((x+off)%10+10)%10,sy=y%5;
  var v=hash2(Math.floor((x+off)/10),row*3);
  if(sy===4)return"#163a7a";
  if(sx===9)return"#1c4488";
  if(sy===0)return v>.5?"#4a8ae0":"#3a7ad2";
  if(sx===0)return"#5a9ae8";
  return v>.66?"#2a62b8":v>.33?"#2456a8":"#1e4c9c";
}
function stoneWallTile(v){
  var cv=makeCanvas(16,16),c=cv.getContext("2d");
  pr(c,0,0,16,16,"#6e7c8c");
  for(var y=0;y<16;y++)for(var x=0;x<16;x++){
    var row=Math.floor(y/5),off=(row%2)*6;
    if(y%5===4||((x+off)%12)===11)px(c,x,y,"#4e5a68");
    else if(y%5===0)px(c,x,y,"#93a4b4");
    else if(hash2(x+v*19,y)<.09)px(c,x,y,"#7e8ea0");
  }
  return cv;
}
function plankTile(v){
  var cv=makeCanvas(16,16),c=cv.getContext("2d");
  pr(c,0,0,16,16,"#8a5e34");
  for(var y=0;y<16;y++)for(var x=0;x<16;x++){
    if(x%8===7)px(c,x,y,"#5e3c1e");
    else if(x%8===0)px(c,x,y,"#a87848");
    else if(hash2(x,y+v*13)<.07)px(c,x,y,"#75502c");
    else if(hash2(x*3,y+v)<.04)px(c,x,y,"#9c6c3c");
  }
  px(c,3,4,"#4a2c18");px(c,11,12,"#4a2c18");
  return cv;
}
var ATLAS=null;
function buildAtlas(){
  if(ATLAS)return ATLAS;
  ATLAS={cobble:[],grass:[],water:[],stone:[],plank:[]};
  for(var i=0;i<6;i++){ATLAS.cobble.push(cobbleTile(i));ATLAS.grass.push(grassTile(i));ATLAS.water.push(waterTile(i))}
  for(var j=0;j<3;j++){ATLAS.stone.push(stoneWallTile(j));ATLAS.plank.push(plankTile(j))}
  return ATLAS;
}
function tileAt(c,set,x,y,seed){
  var v=Math.floor(hash2(x/16+seed*7,y/16)*set.length)%set.length;
  stamp(c,set[v],x,y);
}
/* dithered shade: checker of two tones, the SNES way */
function dither(c,x,y,w,h,colA,colB){
  for(var j=0;j<h;j++)for(var i=0;i<w;i++)
    if(((i+j)&1)===0)px(c,x+i,y+j,colA);else if(colB)px(c,x+i,y+j,colB);
}
function blob(c,cx,cy,rx,ry,col){
  for(var y=-ry;y<=ry;y++){
    var t=y/ry,half=Math.floor(rx*Math.sqrt(Math.max(0,1-t*t)));
    pr(c,cx-half,cy+y,half*2+1,1,col);
  }
}
function pLine(c,x1,y1,x2,y2,col){
  var steps=Math.max(Math.abs(x2-x1),Math.abs(y2-y1),1);
  for(var i=0;i<=steps;i++)
    px(c,Math.round(x1+(x2-x1)*i/steps),Math.round(y1+(y2-y1)*i/steps),col);
}
function pRect(c,x,y,w,h,col){
  pr(c,x,y,w,1,col);pr(c,x,y+h-1,w,1,col);pr(c,x,y,1,h,col);pr(c,x+w-1,y,1,h,col);
}
function shadowBlob(c,cx,cy,rx,ry){
  for(var y=-ry;y<=ry;y++){
    var t=y/ry,half=Math.floor(rx*Math.sqrt(Math.max(0,1-t*t)));
    for(var x=-half;x<=half;x++)
      if(((x+y)&1)===0)px(c,cx+x,cy+y,"#3e4a66");
  }
}

/* ---- props, all placed pixels ---- */
function drawBarrel(c,x,y){ /* x,y = top-left, 14x18 */
  blob(c,x+7,y+2,6,2,"#a87848");
  for(var j=2;j<17;j++){
    var bulge=j<5||j>13?5:6;
    for(var i=-bulge;i<=bulge;i++){
      var col=i<=-bulge+1?"#9c6c3c":i>=bulge-1?"#5e3c1e":"#7a5230";
      if((i+bulge)%4===0)col="#654326";
      px(c,x+7+i,y+j,col);
    }
  }
  pr(c,x+1,y+5,13,2,"#3a3f4a");pr(c,x+1,y+12,13,2,"#3a3f4a");
  px(c,x+3,y+5,"#8a94a4");px(c,x+11,y+12,"#8a94a4");
  blob(c,x+7,y+2,4,1,"#c89858");
}
function drawCrate(c,x,y,s){
  pr(c,x,y,s,s,"#9c6c3c");
  for(var j=0;j<s;j++)for(var i=0;i<s;i++)
    if(hash2(x+i,y+j)<.08)px(c,x+i,y+j,"#8a5e34");
  pRect(c,x,y,s,s,"#5e3c1e");pRect(c,x+2,y+2,s-4,s-4,"#75502c");
  pLine(c,x+2,y+2,x+s-3,y+s-3,"#654326");pLine(c,x+s-3,y+2,x+2,y+s-3,"#654326");
  px(c,x+1,y+1,"#c89858");px(c,x+s-2,y+1,"#c89858");
}
function drawLanternPost(c,x,y){ /* y = base */
  pr(c,x-1,y-34,3,34,"#2e2a33");pr(c,x-1,y-34,1,34,"#4a4450");
  pr(c,x-4,y-2,9,2,"#2e2a33");
  pLine(c,x,y-34,x+6,y-38,"#2e2a33");pLine(c,x+6,y-38,x+6,y-35,"#2e2a33");
  pr(c,x+2,y-35,9,2,"#1e1a24");pr(c,x+3,y-33,7,9,"#ffd98a");
  pr(c,x+4,y-32,2,7,"#fff0bc");px(c,x+7,y-30,"#f2a83a");px(c,x+7,y-28,"#f2a83a");
  pRect(c,x+2,y-34,9,11,"#1e1a24");
  pr(c,x+3,y-23,7,2,"#1e1a24");
}
function drawBush(c,cx,cy,rx,ry,seed){
  blob(c,cx,cy,rx,ry,"#2e6e2e");
  for(var y=-ry;y<=ry;y++)for(var x=-rx;x<=rx;x++){
    var t=(x*x)/(rx*rx)+(y*y)/(ry*ry);
    if(t>1)continue;
    var h=hash2(cx+x+seed*13,cy+y);
    if(h<.22)px(c,cx+x,cy+y,"#3e8a3a");
    else if(h<.3&&y<0)px(c,cx+x,cy+y,"#5da84e");
    else if(h>.93)px(c,cx+x,cy+y,"#f2a8c8");
    else if(h>.9)px(c,cx+x,cy+y,"#fff6e8");
  }
  blob(c,cx-rx*.4,cy-ry*.5,rx*.45,ry*.4,"#4e9c42");
  for(var i=0;i<rx;i++){
    var hx=cx-rx+Math.floor(hash2(i,seed)*rx*1.4),hy=cy-ry+Math.floor(hash2(seed,i)*ry);
    px(c,hx,hy,"#7ac864");
  }
}
function drawTree(c,x,y,s,seed){ /* y = trunk base */
  pr(c,x-3,y-26*s,7,26*s,"#5e3c1e");pr(c,x-3,y-26*s,2,26*s,"#7a5230");
  pLine(c,x,y-20*s,x-12*s,y-34*s,"#5e3c1e");pLine(c,x,y-22*s,x+12*s,y-36*s,"#5e3c1e");
  drawBush(c,x,y-44*s,26*s,20*s,seed);
  drawBush(c,x-16*s,y-34*s,16*s,13*s,seed+3);
  drawBush(c,x+16*s,y-36*s,17*s,14*s,seed+5);
}
function drawFlowerPot(c,x,y){
  pr(c,x,y,10,3,"#a85a34");pr(c,x+1,y+3,8,5,"#8a4526");pr(c,x+1,y+3,8,1,"#c87848");
  drawBush(c,x+5,y-3,7,5,x);
  px(c,x+1,y-6,"#e85a7a");px(c,x+5,y-8,"#f2d98a");px(c,x+8,y-5,"#e85a7a");px(c,x+3,y-4,"#ffffff");
}
function drawBench(c,x,y){
  pr(c,x,y-12,34,3,"#8a5e34");pr(c,x,y-8,34,3,"#75502c");
  pr(c,x+2,y-14,3,14,"#5e3c1e");pr(c,x+29,y-14,3,14,"#5e3c1e");
  pr(c,x-1,y-4,36,3,"#9c6c3c");pr(c,x-1,y-4,36,1,"#c89858");
  pr(c,x+2,y-1,3,5,"#4a2c18");pr(c,x+29,y-1,3,5,"#4a2c18");
}
function drawWindow(c,x,y,w,h){
  pr(c,x-2,y-2,w+4,h+4,"#5e3c1e");
  pr(c,x,y,w,h,"#ffd98a");
  for(var j=0;j<h;j++)for(var i=0;i<w;i++){
    if(j<3)px(c,x+i,y+j,"#fff0bc");
    else if(hash2(x+i,y+j)<.1)px(c,x+i,y+j,"#f2b85a");
  }
  pr(c,x+Math.floor(w/2)-1,y,2,h,"#5e3c1e");
  pr(c,x,y+Math.floor(h/2)-1,w,2,"#5e3c1e");
  px(c,x+2,y+2,"#ffffff");px(c,x+3,y+2,"#ffffff");
  pr(c,x-3,y+h+2,w+6,4,"#6e4525");
  for(var f=0;f<w+4;f+=3){
    px(c,x-2+f,y+h+1,"#3e8a3a");
    px(c,x-1+f,y+h,f%6?"#e85a7a":"#f2a8c8");
  }
}
var PIXEL_FONT={
  G:["111","100","101","101","111"],U:["101","101","101","101","111"],
  L:["100","100","100","100","111"],V:["101","101","101","101","010"],
  A:["010","101","111","101","101"],N:["101","111","111","101","101"],
  E:["111","100","110","100","111"],P:["110","101","110","100","100"],
  Z:["111","001","010","100","111"]," ":["000","000","000","000","000"]};
function pixelText(c,text,x,y,col){
  for(var i=0;i<text.length;i++){
    var glyph=PIXEL_FONT[text[i]]||PIXEL_FONT[" "];
    for(var j=0;j<5;j++)for(var k=0;k<3;k++)
      if(glyph[j][k]==="1")px(c,x+i*4+k,y+j,col);
  }
}
function drawInn(c){
  var x,y;
  /* blue shingled roof: stepped trapezoid, per-shingle shading */
  for(y=6;y<44;y++){
    var t=(y-6)/38,half=Math.floor(44+t*30);
    for(x=76-half;x<=76+half;x++)px(c,x,y,shingleColor(x,y));
    px(c,76-half,y,"#163a7a");px(c,76+half,y,"#0e2c5e");
  }
  pr(c,32,4,88,4,"#2456a8");pr(c,32,4,88,1,"#5a9ae8");pr(c,32,7,88,1,"#163a7a");
  /* chimney */
  for(y=0;y<20;y++)for(x=112;x<124;x++){
    var row=Math.floor(y/4);
    px(c,x,y,(y%4===3||((x+(row%2)*4)%8)===7)?"#6e6258":"#a89a8c");
  }
  pr(c,110,0,16,3,"#7a6e60");
  pr(c,4,42,144,4,"#4a2c18");pr(c,4,42,144,1,"#6e4525");   /* eaves */
  /* half-timbered facade */
  pr(c,12,46,128,50,"#f2e2c4");
  for(y=46;y<96;y++)for(x=12;x<140;x++){
    var h=hash2(x,y*2);
    if(h<.07)px(c,x,y,"#e8d4ae");
    else if(h<.1)px(c,x,y,"#fbf0d8");
    if(y>88&&((x+y)&1)===0)px(c,x,y,"#e0c8a0");
  }
  pr(c,12,46,128,4,"#6e4525");pr(c,12,88,128,3,"#6e4525");
  [12,44,76,108,135].forEach(function(bx){
    pr(c,bx,46,5,50,"#7a5230");pr(c,bx,46,1,50,"#9c6c3c");
  });
  pLine(c,17,88,44,52,"#7a5230");pLine(c,18,88,45,52,"#7a5230");
  pLine(c,135,88,113,52,"#7a5230");pLine(c,134,88,112,52,"#7a5230");
  /* stone foundation */
  for(y=91;y<98;y++)for(x=10;x<142;x++){
    var row2=Math.floor((y-91)/4);
    px(c,x,y,((y-91)%4===3||((x+(row2%2)*6)%12)===11)?"#5d6c7c":"#93a4b4");
  }
  drawWindow(c,22,56,16,20);
  drawWindow(c,116,56,16,20);
  drawWindow(c,54,54,13,15);
  /* arched plank door */
  for(y=62;y<96;y++){
    var inset=y<66?(66-y):0;
    for(x=82+inset;x<102-inset;x++){
      var col=(x-82)%5===4?"#4a2c18":x<86?"#8a5e34":"#75502c";
      if(hash2(x,y)<.06)col="#654326";
      px(c,x,y,col);
    }
  }
  pLine(c,82,66,86,62,"#3a2412");pLine(c,101,66,97,62,"#3a2412");
  pr(c,86,62,12,2,"#3a2412");
  pr(c,83,70,18,2,"#2e2a33");pr(c,83,86,18,2,"#2e2a33");
  px(c,84,70,"#8a94a4");px(c,99,86,"#8a94a4");
  blob(c,97,79,2,2,"#f2cd72");px(c,96,78,"#fff0bc");
  /* little shingled awning over the door */
  for(y=56;y<63;y++)for(x=78-(y-56);x<106+(y-56);x++)px(c,x,y,shingleColor(x,y+20));
  pr(c,70,62,44,2,"#163a7a");
  /* hanging sign with a gold anchor */
  pr(c,104,50,16,2,"#2e2a33");px(c,118,52,"#2e2a33");px(c,106,52,"#2e2a33");
  pr(c,103,53,18,16,"#6e4525");pRect(c,103,53,18,16,"#4a2c18");
  pr(c,105,55,14,12,"#8a5e34");
  var anchor=["..G..",".GGG.","..G..","..G..","G.G.G",".GGG.","..G.."];
  anchor.forEach(function(row,j){
    for(var i=0;i<row.length;i++)if(row[i]==="G")px(c,110+i,56+j,"#f2cd72");
  });
  /* warm lantern by the door */
  pr(c,74,66,7,9,"#ffd98a");pRect(c,73,65,9,11,"#1e1a24");px(c,76,68,"#fff0bc");
  drawFlowerPot(c,16,94);drawFlowerPot(c,128,94);drawFlowerPot(c,60,94);
}
function drawStall(c,spr){
  var x,y;
  /* back wall shadow + posts */
  pr(c,204,44,92,52,"#4a3a2c");
  dither(c,204,44,92,52,"#54422f",null);
  pr(c,200,34,5,62,"#6e4525");pr(c,200,34,1,62,"#9c6c3c");
  pr(c,295,34,5,62,"#6e4525");pr(c,295,34,1,62,"#9c6c3c");
  /* vendor behind the counter */
  stamp(c,spr.vendor,262,50);
  /* shelves of jars behind */
  pr(c,208,54,44,3,"#7a5230");
  var jarCols=["#c85a72","#e8a83a","#5da84e","#7a5aa8","#d84a3a","#e8d84a"];
  for(var jI=0;jI<6;jI++){
    var jx=210+jI*7;
    pr(c,jx,46,5,8,jarCols[jI]);pr(c,jx,46,5,2,"#f2e2c4");px(c,jx+1,49,"#ffffff");
  }
  /* striped awning, sloped with scalloped hem */
  for(y=24;y<48;y++){
    var t=(y-24)/24,half=Math.floor(40+t*16);
    for(x=250-half;x<=250+half;x++){
      var stripe=Math.floor((x-194)/9)%2===0;
      var col=stripe?"#d84a3a":"#f7ecd2";
      if(y>42)col=stripe?"#b83a2c":"#e8d4ae";
      if((x-194)%9===8)col=stripe?"#9c2c20":"#d8bc8e";
      if(y===24)col=stripe?"#f2785a":"#fff8e8";
      px(c,x,y,col);
    }
  }
  for(x=194;x<307;x++){
    var sc=Math.abs(((x-194)%12)-6);
    if(sc<4)pr(c,x,48,1,3-sc>0?3-Math.floor(sc/2):1,Math.floor((x-194)/9)%2===0?"#b83a2c":"#e8d4ae");
  }
  pr(c,210,22,80,3,"#8a5e34");pr(c,210,22,80,1,"#c89858");
  /* hanging lanterns */
  [[202,52],[296,52]].forEach(function(l){
    px(c,l[0]+2,l[1]-4,"#1e1a24");
    pr(c,l[0],l[1]-3,6,8,"#ffd98a");pRect(c,l[0]-1,l[1]-4,8,10,"#1e1a24");
    px(c,l[0]+2,l[1]-1,"#fff0bc");
  });
  /* counter with produce */
  pr(c,198,72,104,5,"#a87848");pr(c,198,72,104,1,"#c89858");
  for(y=77;y<97;y++)for(x=200;x<300;x++){
    var col=(x-200)%13===12?"#5e3c1e":hash2(x,y)<.07?"#75502c":"#8a5e34";
    px(c,x,y,col);
  }
  pr(c,200,77,100,2,"#654326");
  [206,232,258,284].forEach(function(panelX){pRect(c,panelX,82,20,12,"#654326")});
  blob(c,210,94,7,5,"#c8a86a");blob(c,210,92,5,3,"#d8bc82");px(c,210,88,"#8a6c3c");
  blob(c,288,94,7,5,"#b89858");blob(c,288,92,5,3,"#c8a86a");px(c,288,88,"#8a6c3c");
  var produce=[
    {x:204,cols:["#f28a2a","#e8761e","#ffb84a"]},   /* oranges */
    {x:226,cols:["#d83a3a","#b82c2c","#f26a5a"]},   /* apples */
    {x:248,cols:["#5da84e","#3e8a3a","#8ad878"]},   /* greens */
    {x:270,cols:["#7a5aa8","#5e4490","#9a7ac8"]}];  /* grapes */
  produce.forEach(function(p){
    pr(c,p.x,66,20,7,"#75502c");pRect(c,p.x,66,20,7,"#4a2c18");
    for(var i=0;i<14;i++){
      var fx=p.x+2+Math.floor(hash2(p.x,i)*16),fy=60+Math.floor(hash2(i,p.x)*6);
      blob(c,fx,fy,2,2,p.cols[i%3]);px(c,fx-1,fy-1,"#ffffff");
    }
  });
  /* bread + sacks at the side */
  blob(c,294,68,6,3,"#e8b86a");blob(c,292,65,5,2,"#f2cc8a");
  pLine(c,290,64,294,66,"#c89858");
  drawBarrel(c,306,78);
  drawCrate(c,182,82,15);
}
function drawFountain(c){
  var x,y;
  shadowBlob(c,160,140,50,8);
  /* octagonal stone basin */
  for(y=112;y<138;y++){
    var t=(y-112)/26,half=Math.floor(34+Math.sin(Math.min(1,t*1.15)*Math.PI*.62)*14);
    for(x=160-half;x<=160+half;x++){
      var col;
      if(y<118)col="#aebfd2";
      else if(y<121)col="#8a9cb2";
      else{
        var row=Math.floor((y-121)/6);
        col=((y-121)%6===5||((x+(row%2)*8)%16)===15)?"#5d6c7c":x<140?"#93a4b4":"#7e8ea0";
      }
      px(c,x,y,col);
    }
  }
  /* water surface */
  for(y=114;y<126;y++){
    var t2=(y-114)/12,half2=Math.floor(40-Math.abs(t2-.45)*16);
    for(x=160-half2;x<=160+half2;x++){
      var col2=hash2(x,y)<.1?"#2a9ad8":y<117?"#6fd3f2":"#3a9ad8";
      if((x+y)%13===0)col2="#a8e8ff";
      px(c,x,y,col2);
    }
  }
  pr(c,118,112,84,2,"#c8d8e8");pr(c,118,112,84,1,"#eef6fc");
  /* central pillar + upper tier */
  pr(c,153,92,14,24,"#8a9cb2");pr(c,153,92,4,24,"#aebfd2");pr(c,163,92,4,24,"#66788c");
  pr(c,151,104,18,3,"#7e8ea0");
  for(y=86;y<94;y++){
    var half3=Math.floor(13+(y-86)*1.7);
    for(x=160-half3;x<=160+half3;x++)
      px(c,x,y,y<89?"#aebfd2":"#7e8ea0");
  }
  for(y=84;y<88;y++){
    var half4=Math.floor(15-Math.abs(y-86)*2);
    for(x=160-half4;x<=160+half4;x++)
      px(c,x,y,hash2(x,y)<.2?"#a8e8ff":"#55b6e8");
  }
  pr(c,158,76,4,9,"#93a4b4");blob(c,160,75,4,3,"#aebfd2");px(c,158,73,"#eef6fc");
}
function drawQuay(c,atlas){
  var x,y;
  /* harbor water, bottom-right, stepped diagonal edge */
  for(y=108;y<180;y++)for(x=220;x<320;x++){
    var edge=320-(y-108)*1.28;
    if(x>edge+6)px(c,x,y,hash2(x,y)<.06?"#1c62c8":"#1450b8");
  }
  for(y=112;y<180;y+=16)for(x=224;x<320;x+=16){
    var edge2=320-(y-108)*1.28;
    if(x>edge2-4){
      var tile=atlas.water[Math.floor(hash2(x,y)*6)%6];
      for(var j=0;j<16;j++)for(var i=0;i<16;i++){
        var wx=x+i,wy=y+j;
        if(wx<320&&wy<180&&wx>320-(wy-108)*1.28+6){
          var src=tile.getContext("2d");
          c.drawImage(tile,i,j,1,1,wx,wy,1,1);
        }
      }
    }
  }
  /* stone quay edge + wall face */
  for(y=108;y<180;y++){
    var e=Math.floor(320-(y-108)*1.28);
    for(var k=0;k<7;k++){
      var col=k===0?"#c8d8e8":k<3?"#93a4b4":k<6?"#66788c":"#4e5a68";
      if(k>=3&&((y+k)%6===0))col="#3e4a58";
      px(c,e+k,y,col);
    }
    if(y%9===0)px(c,e+1,y,"#5a8a4a");
  }
  /* wooden dock into the water */
  for(y=140;y<154;y++)for(x=278;x<320;x++){
    var col2=(y-140)%4===3?"#4a2c18":hash2(x,y)<.08?"#75502c":"#9c6c3c";
    if((x-278)%14===13)col2="#5e3c1e";
    px(c,x,y,col2);
  }
  pr(c,278,140,42,1,"#c89858");
  [[282,136],[306,136],[282,152],[312,152]].forEach(function(p){
    pr(c,p[0],p[1],5,10,"#6e4525");pr(c,p[0],p[1],5,2,"#9c6c3c");pr(c,p[0],p[1]+4,5,1,"#4a2c18");
  });
  /* little boat with a cream sail */
  for(y=162;y<176;y++){
    var t=(y-162)/14,half=Math.floor(24-t*9);
    for(x=296-half;x<=296+half;x++){
      var col3=y<165?"#a87848":y>172?"#5e3c1e":(x-272)%7===6?"#654326":"#8a5e34";
      px(c,x,y,col3);
    }
  }
  pr(c,272,160,48,3,"#c89858");pr(c,272,160,48,1,"#e8c888");
  pr(c,294,128,3,34,"#6e4525");
  for(y=130;y<158;y++){
    var w2=Math.floor((y-130)*.72);
    for(x=297;x<297+w2;x++)
      px(c,x,y,(x-297)%6===5?"#e0c8a0":hash2(x,y)<.05?"#f2e2c4":"#fbf0d8");
  }
  pLine(c,297,130,317,158,"#8a7a68");pLine(c,295,128,276,160,"#8a7a68");
  px(c,295,126,"#d84a3a");px(c,296,126,"#d84a3a");px(c,295,127,"#d84a3a");
  /* rope coil + crates on the quay */
  blob(c,258,132,8,4,"#c8a86a");blob(c,258,131,6,3,"#a88850");blob(c,258,131,3,2,"#8a6c3c");
  drawCrate(c,238,140,14);drawCrate(c,244,128,12);
  drawBarrel(c,226,146);
}

var PIXEL_BG=null;
function buildPixelBG(){
  if(PIXEL_BG)return PIXEL_BG;
  var atlas=buildAtlas(),spr=buildSprites();
  var cv=makeCanvas(PW,PH),c=cv.getContext("2d");
  var x,y;
  /* cobbled plaza everywhere, then grass where the town lets it grow */
  for(y=0;y<PH;y+=16)for(x=0;x<PW;x+=16)tileAt(c,atlas.cobble,x,y,1);
  for(y=0;y<32;y+=16)for(x=144;x<PW;x+=16)tileAt(c,atlas.grass,x,y,2);
  for(y=144;y<PH;y+=16)for(x=0;x<80;x+=16)tileAt(c,atlas.grass,x,y,3);
  /* ragged grass edges over the cobbles */
  for(y=26;y<40;y++)for(x=144;x<PW;x++)
    if(hash2(x,y)<(40-y)/22)px(c,x,y,hash2(x*2,y)<.5?"#4e9442":"#5da84e");
  for(y=136;y<152;y++)for(x=0;x<88;x++)
    if(hash2(x,y)<(y-134)/24)px(c,x,y,hash2(x,y*2)<.5?"#4e9442":"#5da84e");
  for(y=144;y<PH;y++)for(x=72;x<96;x++)
    if(hash2(x,y)<(96-x)/34)px(c,x,y,hash2(x*3,y)<.5?"#4e9442":"#5da84e");
  /* warm morning light, dithered, pooling on the west plaza */
  for(y=96;y<168;y++)for(x=0;x<210;x++){
    var d=Math.sqrt((x-70)*(x-70)+((y-130)*1.7)*((y-130)*1.7));
    if(d<80&&hash2(x,y)<(80-d)/950)px(c,x,y,"#cfc0a0");
  }
  drawQuay(c,atlas);
  /* fence + bench + bushes along the green */
  for(x=148;x<198;x+=10){
    pr(c,x,16,3,16,"#7a5230");pr(c,x,16,3,2,"#9c6c3c");
  }
  pr(c,146,20,54,3,"#8a5e34");pr(c,146,27,54,3,"#75502c");
  drawBench(c,156,44);
  drawBush(c,150,36,13,8,7);drawBush(c,192,38,11,7,9);
  /* building shadows, dithered blue-grey */
  dither(c,14,96,128,7,"#54627c",null);
  dither(c,200,95,102,7,"#54627c",null);
  drawInn(c);
  drawStall(c,spr);
  drawTree(c,8,44,.9,4);
  drawTree(c,310,40,.85,11);
  drawBush(c,152,92,12,7,13);
  drawBush(c,196,100,10,6,15);
  drawFountain(c);
  /* plaza props */
  drawBench(c,10,124);
  drawLanternPost(c,36,138);
  drawLanternPost(c,222,116);
  drawBarrel(c,136,86);drawCrate(c,178,96,13);
  drawFlowerPot(c,104,132);drawFlowerPot(c,204,132);
  drawBush(c,96,140,10,5,17);drawBush(c,216,146,9,5,19);
  /* grass tufts + flowers scattered through the cobble joints */
  for(var i=0;i<90;i++){
    var gx=Math.floor(hash2(i,41)*316)+2,gy=100+Math.floor(hash2(41,i)*74);
    if(gx>108&&gx<212&&gy>104&&gy<142)continue;      /* keep the fountain clear */
    if(gx>238&&gy>116)continue;                       /* keep the quay clear */
    px(c,gx,gy,"#5da84e");px(c,gx,gy-1,"#7ac864");px(c,gx+1,gy,"#4e9442");
    if(hash2(i,7)>.82)px(c,gx,gy-2,hash2(i,9)>.5?"#f2d98a":"#f2a8c8");
  }
  /* wooden signpost, bottom-left */
  pr(c,16,150,4,26,"#6e4525");pr(c,16,150,1,26,"#9c6c3c");
  pr(c,4,146,40,13,"#8a5e34");pRect(c,4,146,40,13,"#4a2c18");
  pr(c,6,148,36,9,"#75502c");
  pixelText(c,"GULVANE",7,150,"#ffe9a8");
  px(c,6,147,"#c89858");px(c,41,147,"#c89858");
  PIXEL_BG=cv;
  return cv;
}
function sparkle(c,x,y,col){
  px(c,x,y,col);px(c,x-1,y,col);px(c,x+1,y,col);px(c,x,y-1,col);px(c,x,y+1,col);
}
function drawPixelScene(c,t){
  var spr=buildSprites();
  c.drawImage(buildPixelBG(),0,0);
  var i,x,y;
  /* harbor sparkle */
  for(i=0;i<26;i++){
    var ph=(t*.7+hash2(i,3))%1;
    if(ph>.45)continue;
    x=238+Math.floor(hash2(i,5)*78);y=118+Math.floor(hash2(5,i)*58);
    if(x<320-(y-108)*1.28+10)continue;
    if(x>276&&y>138&&y<156)continue;
    pr(c,x,y,3,1,ph<.2?"#c8f2ff":"#7ac8f2");
  }
  /* fountain: spray arcs, falling streams, ripples, sparkle */
  for(i=0;i<52;i++){
    var p=(t*1.15+i/52)%1,side=i%2?1:-1;
    x=Math.round(160+side*p*30);
    y=Math.round(74-Math.sin(p*Math.PI)*13+p*p*42);
    px(c,x,y,p<.4?"#eafaff":"#9adcf6");
    if(i%3===0)px(c,x,y+1,"#6fc8f2");
  }
  for(i=0;i<12;i++){
    var p2=(t*1.6+i/12)%1;
    px(c,146+Math.floor(hash2(i,2)*28),Math.round(88+p2*26),"#c8f2ff");
  }
  for(i=0;i<3;i++){
    var rr=Math.floor(((t*16+i*13)%36));
    for(x=-rr;x<=rr;x+=2){
      var yy=Math.round(Math.sqrt(Math.max(0,1-(x*x)/Math.max(1,rr*rr)))*rr*.24);
      if(rr>4){px(c,160+x,120+yy,"#a8e8ff");px(c,160+x,120-yy,"#a8e8ff")}
    }
  }
  for(i=0;i<7;i++){
    if(Math.sin(t*5+i*2.4)>.55)
      sparkle(c,128+Math.floor(hash2(i,8)*64),116+Math.floor(hash2(8,i)*8),"#ffffff");
  }
  /* chimney smoke: hard little pixel puffs */
  for(i=0;i<5;i++){
    var sp=(t*.32+i*.2)%1;
    x=Math.round(117+sp*13+Math.sin(t*2+i)*2);y=Math.round(2-sp*2);
    if(y<0)continue;
    blob(c,x,Math.max(2,y),2+Math.floor(sp*3),1+Math.floor(sp*2),sp<.5?"#f4f8fc":"#d8e4ee");
  }
  /* lantern glow: dithered halo, flickering */
  [[42,108],[228,86]].forEach(function(l,li){
    var flick=Math.sin(t*9+li*3)>.2?1:0;
    for(y=-9;y<=9;y++)for(x=-9;x<=9;x++){
      var d=x*x+y*y;
      if(d<64&&d>16&&((x+y+flick)&1)===0&&hash2(l[0]+x,l[1]+y)>.62)
        px(c,l[0]+x,l[1]+y,"#ffe0a0");
    }
  });
  /* gull on the dock post */
  stamp(c,Math.sin(t*1.7)>.4?spr.gullB:spr.gullA,304,125);
  /* ---- choreography: a 12-second loop ---- */
  var p=t%12;
  var capX,dir=1,walking=true;
  if(p<4.5){capX=56+(122-56)*(p/4.5)}
  else if(p<7.5){capX=122;walking=false}
  else{capX=122-(122-56)*((p-7.5)/4.5);dir=-1}
  var capFeet=158,wrenFeet=162;
  var frame=Math.floor(t*7)%4;
  var bob=walking&&(frame===1||frame===3)?-1:0;
  var wrenX=capX-dir*30;
  var capSet=dir>0?spr.capR:spr.capL;
  var wrenSet=dir>0?spr.wrenR:spr.wrenL;
  /* Tideclamp: scuttles, snaps its claws up when the sword lands */
  var swing1=p>5.15&&p<5.75,swing2=p>6.35&&p<6.95;
  var hit=(p>5.5&&p<6.1)||(p>6.7&&p<7.3);
  var crabX=164+Math.sin(t*1.3)*5+(hit?7:0);
  var crabY=160-(hit?Math.abs(Math.sin((p%1.2)*9))*3:0);
  shadowBlob(c,Math.round(crabX)+17,163,16,3);
  stamp(c,hit||Math.sin(t*2.2)>.78?spr.crabB:spr.crabA,crabX,crabY-18);
  /* Wren, trailing the captain; twirls her sling during the duel */
  shadowBlob(c,Math.round(wrenX)+13,wrenFeet+2,11,3);
  var wrenSpr=walking?wrenSet.walk[frame]
    :(swing1||swing2||hit)?wrenSet.sling[Math.floor(t*9)%4]:wrenSet.idle;
  stamp(c,wrenSpr,wrenX,wrenFeet-36+bob);
  /* captain */
  shadowBlob(c,Math.round(capX)+13,capFeet+2,11,3);
  var capSpr,slashPhase=null;
  if(swing1||swing2){
    var sp2=swing1?(p-5.15)/.6:(p-6.35)/.6;
    if(sp2<.38)capSpr=capSet.windup;
    else{capSpr=capSet.slash;slashPhase=(sp2-.38)/.62}
  }else capSpr=walking?capSet.walk[frame]:capSet.idle;
  stamp(c,capSpr,capX,capFeet-36+bob);
  /* slash arc: stepped white pixels + sparkles, never a smooth curve */
  if(slashPhase!==null){
    var hx=capX+26,hy=capFeet-20;
    for(i=0;i<26;i++){
      var a=-1.25+slashPhase*2.1-i*.045;
      x=Math.round(hx+Math.cos(a)*19);y=Math.round(hy+Math.sin(a)*16);
      px(c,x,y,i<7?"#ffffff":"#b8e8ff");px(c,x+1,y,i<7?"#ffffff":"#9adcf6");
      if(i<7)px(c,x,y+1,"#7ac8f2");
    }
    if(slashPhase>.55&&slashPhase<.9){
      sparkle(c,Math.round(crabX)+6,144,"#fff6c8");
      sparkle(c,Math.round(crabX)+26,150,"#ffffff");
    }
  }
}
/* PIXEL-ENGINE-END */
L.fixCycle={saveSlots:saveSlots,syncShores:syncShores,shoreState:shoreState,
  openMessageBoard:openMessageBoard,openSaveOverlay:openSaveOverlay,
  pierPostings:pierPostings,drawArtFrame:drawArtFrame,
  setArtMode:function(m){artMode=m},introLines:introLines,drawPixelScene:drawPixelScene,pixelSample:{width:960,height:720},version:"fix-cycle-3-hd-pixel-art"};
})();
