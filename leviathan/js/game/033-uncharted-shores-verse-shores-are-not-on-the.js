/* Leviathan game script 033 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ===== uncharted shores: verse-shores are not on the water until the
   deep answers them into the chart. Snapshot each shore's carve so it
   can rest below the surface — open sea where it will one day stand —
   and rise, whole, the moment it is charted. ===== */
window.__SHORES=[{id:"vesperine",name:"Vesperine",x:134,y:54.9,rx:10,ry:3.9},{id:"marginalia",name:"Marginalia",x:129,y:27,rx:10.5,ry:5.2},{id:"errata",name:"Errata",x:116,y:16,rx:9,ry:4.6},{id:"remainder",name:"Remainder",x:138,y:15.5,rx:8,ry:4.4},{id:"bloomfall",name:"Bloomfall",x:132,y:41,rx:9,ry:4.6},{id:"tendermere",name:"Tendermere",x:72,y:72,rx:9,ry:4.6},{id:"keptmere",name:"Keptmere",x:36,y:62,rx:9,ry:4.6},{id:"nextmere",name:"Nextmere",x:62,y:83,rx:9,ry:4.6},{id:"aftermere",name:"Aftermere",x:108,y:79,rx:9,ry:4.6},{id:"latermere",name:"Latermere",x:10,y:98,rx:9,ry:4.6},{id:"somedaymere",name:"Somedaymere",x:115,y:6,rx:9,ry:4.6},{id:"welcomemere",name:"Welcomemere",x:137,y:6,rx:8.5,ry:4.6},{id:"returnmere",name:"Returnmere",x:137,y:84,rx:8.5,ry:4.6},{id:"homemere",name:"Homemere",x:14,y:70,rx:8.5,ry:4.6},{id:"windowmere",name:"Windowmere",x:97,y:101,rx:8.5,ry:4.6},{id:"kettlemere",name:"Kettlemere",x:44,y:101,rx:8.5,ry:4.6},{id:"tablemere",name:"Tablemere",x:115,y:58,rx:8.5,ry:4.6},{id:"latchmere",name:"Latchmere",x:47,y:72,rx:8.5,ry:4.6},{id:"porchmere",name:"Porchmere",x:79,y:104,rx:8.5,ry:4.6},{id:"stepmere",name:"Stepmere",x:116,y:38,rx:8.5,ry:4.6},{id:"matmere",name:"Matmere",x:72,y:94,rx:8.5,ry:4.6},{id:"hookmere",name:"Hookmere",x:157,y:62,rx:8.5,ry:4.6},{id:"drymere",name:"Drymere",x:175,y:62,rx:8.5,ry:4.6},{id:"chairmere",name:"Chairmere",x:193,y:62,rx:8.5,ry:4.6},{id:"cupmere",name:"Cupmere",x:211,y:62,rx:8.5,ry:4.6}];
window.__shoreDiffs={};
var __shorePreState={};
window.__shorePre=function(id){
  __shorePreState[id]={tiles:worldTiles.map(function(r){return r.slice()}),
                       solid:worldSolid.map(function(r){return r.slice()})};
};
window.__shorePost=function(id){
  var pre=__shorePreState[id];if(!pre)return;
  var sh=null;window.__SHORES.forEach(function(o){if(o.id===id)sh=o});
  var diff=[];
  if(sh){
    var x0=Math.max(0,Math.floor(sh.x-sh.rx-4)),x1=Math.min(MW-1,Math.ceil(sh.x+sh.rx+4));
    var y0=Math.max(0,Math.floor(sh.y-sh.ry-4)),y1=Math.min(MH-1,Math.ceil(sh.y+sh.ry+4));
    for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){
      var ex=(x+.5-sh.x)/(sh.rx+3.2),ey=(y+.5-sh.y)/(sh.ry+3.2);
      if(ex*ex+ey*ey>=1)continue;
      if(pre.tiles[y][x]!==worldTiles[y][x]||pre.solid[y][x]!==worldSolid[y][x])
        diff.push([x,y,pre.tiles[y][x],pre.solid[y][x]?1:0,worldTiles[y][x],worldSolid[y][x]?1:0]);
    }
  }
  window.__shoreDiffs[id]=diff;delete __shorePreState[id];
};
window.__shoreUp=function(id){
  var L=window.LEVIATHAN;
  if(!L||!L.chartDests)return true;
  for(var i=0;i<L.chartDests.length;i++)
    if(L.chartDests[i].id===id){try{return !!L.chartDests[i].known()}catch(e){return true}}
  return true;
};
