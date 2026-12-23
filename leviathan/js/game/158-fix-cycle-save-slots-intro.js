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
".titleBtns{display:flex;gap:9px;flex-wrap:wrap;justify-content:center;margin-top:10px}"+
"#continueFilesBtn{min-height:48px;padding:10px 22px;border-radius:8px;border:2px solid #f2cd72;background:rgba(24,64,110,.85);color:#fff3d0;font-weight:800;letter-spacing:.08em;font-size:14px}"+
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
  var decode=L.decodeSaveBody||function(s){return decodeURIComponent(escape(atob(s)))};
  var data=JSON.parse(decode(parts[1]));
  if(L.migrateSaveData)data=L.migrateSaveData(data);
  return data;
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
  setSaveStatus("Saved to slot "+(i+1)+" — "+saveSlots[i].summary+". Download the file to keep it between visits.");
  toast("SAVED — SLOT "+(i+1),saveSlots[i].summary,4200);SFX.coin();
  refreshSaveUI();
}
function savePanelHTML(){
  var html='<p class="fixNote">Three save files, classic style. Slots hold your voyage for this visit; '+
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
/* overlays shared by title + board */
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
function closeFixOverlays(){
  [saveOverlay,boardOverlay].forEach(function(o){o.classList.remove("show")});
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
/* title screen: Continue, replacing the old paste box */
(function titleButtons(){
  var old=$("continueBtn");if(old)old.remove();
  var wrap=$("continueWrap");if(wrap)wrap.remove();
  var card=$("startCard");if(!card)return;
  var row=document.createElement("div");row.className="titleBtns";
  row.innerHTML='<button id="continueFilesBtn" type="button">CONTINUE — SAVE FILES</button>';
  card.appendChild(row);
  row.querySelector("#continueFilesBtn").addEventListener("click",openSaveOverlay);
})();
/* menu tabs: SAVE; journal keeps the story */
(function menuTabs(){
  var tabs=document.querySelector(".tabs");if(!tabs)return;
  tabs.querySelectorAll(".tab").forEach(function(t){
    if(t.dataset.tab==="journal")t.textContent="JOURNAL";
  });
  [["save","SAVE"]].forEach(function(pair){
    var b=document.createElement("button");
    b.className="tab";b.dataset.tab=pair[0];b.textContent=pair[1];
    b.addEventListener("click",function(){audio();SFX.blip();openMenu(pair[0])});
    tabs.appendChild(b);
  });
})();
var _renderMenuFix=renderMenu;
renderMenu=function(){
  if(menuTab==="save"){renderSaveTab($("tabBody"));return}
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
var BUOYS=[]; /* night mode: the cone buoys are gone — roads now, not channels */
function drawBoardProp(x,y,big,t){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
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
  {who:"You",text:"The Gullwing waits at the pier, lanterns lit, kettle on. Your ship. Your debts. Your crew of two — and a whole coast of roads to walk them off on.",choice:[
    {label:"“Then we pay her off together. Same as always.”",effect:function(){
      P.q.aff["Wren Halloway"]=(P.q.aff["Wren Halloway"]||0)+2;
      return["“Same as always.” She bumps your shoulder with hers, hard enough to count as punctuation. “Split what we earn, put the rest toward the expedition fund. Lanterns for the dark road, stores for the bridges, the Mk II for the Crown pumps — Tomas has the list and most of our dignity already.”"]}},
    {label:"“You could still walk away, Wren.”",effect:function(){
      P.q.aff["Wren Halloway"]=(P.q.aff["Wren Halloway"]||0)+1;
      return["She stares at you like you've suggested walking to Sothmere barefoot. “Walk away? Captain, I have been crew since I was nine and hiding in her sail locker. You're stuck with me. The gulls have voted.”"]}},
    {label:"“First, breakfast. Then destiny.”",effect:function(){
      P.q.aff["Wren Halloway"]=(P.q.aff["Wren Halloway"]||0)+1;
      return["“Hessa's broth, then destiny.” She is already walking. “This is why you're captain. Priorities. Also the old captain wrote the same thing in the margin, so it runs in the ship.”"]}}
  ]},
  {who:"Wren Halloway",text:"And there's the chart. One town circled, southwest down the south road — Sothmere, under its standing stones — and underneath, in that careful hand: 'Start there. Don't go alone.'"},
  {who:"Wren Halloway",text:"Sailors say the stones hum. In G, if Old Pell's ears still work, and they do — he hears a fish think. Whatever's under there has been waiting politely for someone to come and listen."},
  {who:"Gulvane Harbor",text:"The town is waking around you: Hessa at the Drowned Bell, Tomas already arguing with a boiler at the Steamworks, the message board filling with other people's errands. Yours is circled on the chart."},
  {who:"Wren Halloway",text:"So. Gear up in the shops, read the board if you're feeling civic, mind the Tideclamps on the south beach — and when you're ready, the south road runs from the beach straight to Sothmere. Southwest, captain. Together, as always."}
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
    if(!replay)toast("GULVANE HARBOR","Explore freely — shops around the plaza, message board on the dock road, the Gullwing home at the pier, and the south road when you're ready. Talk to Wren anytime.",5600);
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

L.fixCycle={saveSlots:saveSlots,syncShores:syncShores,shoreState:shoreState,
  openMessageBoard:openMessageBoard,openSaveOverlay:openSaveOverlay,
  pierPostings:pierPostings,introLines:introLines,version:"fix-cycle-4-clean-title"};
})();
