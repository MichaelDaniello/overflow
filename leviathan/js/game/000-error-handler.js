"use strict";
window.__levError=function(e){
  try{console.error("[Leviathan]",(e&&e.message)||e,(e&&e.stack)||"")}catch(_){}
  var now=Date.now();
  if(window.__levErrorAt&&now-window.__levErrorAt<8000)return;
  window.__levErrorAt=now;
  if(typeof toast==="function"&&window.P&&P.started)
    toast("The tide hiccuped","Something snagged below deck \u2014 your voyage is safe. Carry on, captain.",4200);
};
window.addEventListener("error",function(e){window.__levError(e.error||e)});
window.addEventListener("unhandledrejection",function(e){window.__levError(e.reason)});
