/* Leviathan game script 015 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion III — frost on the foe sprites */
(function(){
"use strict";
var _drawTideclamp3=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp3(e,t);
  if(e.kind!=="frostclamp"&&e.kind!=="icebrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="rgba(200,238,255,.92)";
  [[-20,-34],[0,-44],[20,-34],[-9,-40],[11,-41]].forEach(function(p){
    ctx.beginPath();
    ctx.moveTo(x+(p[0]-7)*s,y+(p[1]+12)*s);
    ctx.lineTo(x+p[0]*s,y+p[1]*s);
    ctx.lineTo(x+(p[0]+7)*s,y+(p[1]+12)*s);
    ctx.closePath();ctx.fill();
  });
  ell(x,y-20*s,30*s,12*s,"rgba(244,250,255,.5)");
};
var _drawWraith3=drawWraith;
drawWraith=function(e,t){
  _drawWraith3(e,t);
  if(e.kind!=="rimewraith")return;
  var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4,s=e.scale;
  ctx.fillStyle="rgba(200,238,255,.95)";
  [[-13,-46],[0,-56],[13,-46]].forEach(function(p){
    ctx.beginPath();
    ctx.moveTo(x+(p[0]-6)*s,y+(p[1]+14)*s);
    ctx.lineTo(x+p[0]*s,y+p[1]*s);
    ctx.lineTo(x+(p[0]+6)*s,y+(p[1]+14)*s);
    ctx.closePath();ctx.fill();
  });
};
})();
