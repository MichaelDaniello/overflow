/* =====================================================================
   FPS METER — small smoothed counter, top centre, in game only.
   On by default so slowdown is easy to confirm; toggle in SETTINGS
   (the speaker button). Session-only: every load starts ON.
   ===================================================================== */
(function(){
"use strict";
var enabled=true,fps=60,seeded=false,last=0,shownAt=0,el=null;
function ensureEl(){
  if(el&&el.isConnected)return el;
  el=document.createElement("div");
  el.id="fpsMeter";el.setAttribute("aria-hidden","true");
  el.textContent="\u2014 FPS";
  document.body.appendChild(el);
  return el;
}
var toggleBtn=null,toggleShown=null;
function syncToggle(){
  if(toggleShown===enabled&&toggleBtn&&toggleBtn.isConnected)return;
  var b=document.getElementById("fpsToggle");
  if(b){
    toggleBtn=b;toggleShown=enabled;
    b.textContent="FPS COUNTER: "+(enabled?"ON":"OFF");
    b.setAttribute("aria-pressed",enabled?"true":"false");
  }
}
document.addEventListener("click",function(e){
  var b=e.target&&e.target.closest?e.target.closest("#fpsToggle"):null;
  if(!b)return;
  enabled=!enabled;syncToggle();
  if(el)el.style.display=enabled?"":"none";
});
function frame(now){
  requestAnimationFrame(frame);
  if(last){
    var dt=(now-last)/1000;
    if(dt>0&&dt<.5){
      if(!seeded){fps=1/dt;seeded=true}
      else fps=fps*.92+(1/dt)*.08;
    }
  }
  last=now;
  var inGame=typeof P!=="undefined"&&P&&P.started;
  if(!enabled||!inGame){
    if(el&&el.style.display!=="none")el.style.display="none";
    return;
  }
  ensureEl();
  if(el.style.display==="none")el.style.display="";
  if(now-shownAt>=250){
    shownAt=now;
    var v=Math.round(fps);
    el.textContent=v+" FPS";
    el.className=v<25?"low":(v<45?"warn":"");
    syncToggle();
  }
}
requestAnimationFrame(frame);
var api={
  get enabled(){return enabled},
  get fps(){return Math.round(fps)},
  toggle:function(){enabled=!enabled;syncToggle();return enabled},
  set:function(on){enabled=!!on;syncToggle();return enabled}
};
window.__fpsMeter=api;
if(window.LEVIATHAN)LEVIATHAN.fpsMeter=api;
})();
