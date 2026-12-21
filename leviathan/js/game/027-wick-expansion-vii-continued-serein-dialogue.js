/* Leviathan game script 027 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion VII, continued — Serein dialogue, the chart, menu,
   journal, objectives, and drawing the eighth shore */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff7(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function hasOrb7(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness7(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}

/* ---------- Serein dialogue, the intrigue, old friends react ---------- */
var _talkTo7=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Queen Alis Vaelmere"&&flag("audience")){
    var stage=window.LEVIATHAN.intrigueStage();
    if(stage===0){face();window.LEVIATHAN.intrigueStart();return}
    if(stage===1){
      face();
      if(window.LEVIATHAN.intrigueClues()>=3){window.LEVIATHAN.intrigueFinale();return}
      showDialogue("Queen Alis Vaelmere — Castle Vaelmere",[
        "The Plum Seal, captain. Clues in hand: "+window.LEVIATHAN.intrigueClues()+" / 3 — Maud's kettle ledger southeast, Corin's armory rack southwest, Iseult's provision scales northwest.",
        "Examine them all, then name it. What a court does with the truth is the interesting part."]);
      return;
    }
    /* settled: fall through to the earlier layers' Queen */
  }
  if(name==="Odile Serein"||name==="Cressida Lume"||name==="Anouk Ferre"||
     name==="Odo Brine"||name==="Pippa Lume"){
    var ccount=face();
    if(name==="Odile Serein"){
      showDialogue("Odile Serein — Innkeeper · Mirage & Mug",
        flag("prismBoss")?["The Mirage Warden is silent and the light is whole, captain. Port Serein's spires fly for the Gullwing now — that is not a small thing, whatever my guests argue.",
          "Beds, broth, sungrapes. Shells and brass I buy glad."]:
        n.lines,
        function(){openShop("mirageMug")});
    }else if(name==="Cressida Lume"){
      showDialogue("Cressida Lume — Glassblower · Lume Glassworks",
        flag("prismsDone")?["You raised them true — dawn, noon, sea, dusk. The Saltglass Blade holds the whole day in one edge, and now it's yours to keep in tune.",
          "Saltglass coats, prism charms, and cargo prices that respect a captain. Sail well."]:
        n.lines,
        function(){openShop("lume")});
    }else if(name==="Anouk Ferre"){
      showDialogue("Anouk Ferre — Provisioner · Port Serein",n.lines,
        function(){openShop("anouk")});
    }else if(name==="Odo Brine"){
      showDialogue("Odo Brine — Fisher · Serein dock",
        num("#festBest")>0?["Festival board says your best finals score is "+num("#festBest")+" points, captain, and the gulls have opinions about every one of them. Finals won: "+num("#festWins")+". Fish the pier again — rarity is out there.",
          "Glassfin off this dock, crownfin at Vaelmere, golden gullfish if the weather loves you. Strike quick, whatever the hour."]:
        n.lines,function(){openShop("odo")});
    }else{
      if(ccount===1){
        scene([
          {who:"Pippa Lume",text:n.lines[0]},
          {who:"Pippa Lume",text:n.lines[1],choice:[
            {label:"“Sing me the prism rhyme, kite-runner.”",
             effect:function(){aff7(name,2);return["“Dawn, noon, sea, dusk! Rose, gold, azure, violet!” It scans like a kite string in a gale. “Raise them true and the reliquary opens. And something stands up. I mentioned that part, right?”"]}},
            {label:"“Can a kite reach the glass spires?”",
             effect:function(){aff7(name,1);return["“Tried. Twice. The light up there has a schedule and opinions.” She squints at the spires. “You have to be announced, captain. Odile holds audience. Mostly.”"]}},
            {label:"Wren: “She's right about the standing up part.”",
             effect:function(){aff7(name,1);aff7("Wren Halloway",1);return["Pippa points at Wren with both hands. “SEE? Crew of the Gullwing agrees with me. Aunt Cressida owes me a sungrape.”"]}}]}]);
      }else{
        showDialogue("Pippa Lume — Kite-runner · Port Serein",[
          "Dawn, noon, sea, dusk. I sing it to the gulls, captain. They sing it back in color.",
          flag("prismBoss")?"You silenced the Mirage Warden and the spires stayed up. The light noticed. I noticed. Odile pretended not to.":
          "When all four prisms stand true, something below stands up. Eat before the dungeon. Every shore's rule travels."]);
      }
    }
    return;
  }
  if(name==="Tomas Vane"&&flag("saltVisited")&&!flag("tomasSalt")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasSalt");
    showDialogue("Tomas Vane — Steamwright",[
      "Eight shores. Eight. Captain, the Gullwing's boiler just changed key again — still G, but with harmony and, unless my ears lie, a little prism light in it. Machinery notices a voyage.",
      "Port Serein, eighth shore. Wren said you'd collect shore-keepers. Wren was underselling it by about five shores. Sail her well, captain."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb7("prism")&&!flag("ysoltPrism")){
    face();setFlag("ysoltPrism");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Prism Orb, humming in G, and in dawn, and in noon, and in dusk. I am not jealous. I am merely... taking notes at speed, in four colors.",
      "Slot it and listen to what it dreams. If the dreams ever split the light, come to me before you look at them."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb7("leviathan")&&!flag("ysoltLeviathan")){
    face();setFlag("ysoltLeviathan");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "Captain. That hum is not in G. It is in G, and the bell, and below G, and prism light — the whole chord, in your satchel, answering to you.",
      "The Leviathan Orb. I have taken notes at speed for thirty years and I am putting the pen down. Whatever it dreams, dream with it politely."],
      function(){openShop("magic")});
    return;
  }
  if(name==="Nico Fenwick"&&window.LEVIATHAN.intrigueStage()===1){
    face();
    showDialogue("Nico Fenwick — Page · Castle Vaelmere",[
      "Captain! The Queen has you examining the court, and the banners are gossiping, and Maud is watching me like a kettle watches water.",
      "Whatever you find — the pies were good, right? The crew ate well. That part matters. Tell her that part."]);
    return;
  }
  _talkTo7(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective7=updateObjective;
updateObjective=function(){
  _updateObjective7();
  var personal=window.LEVIATHAN.personalQuests||[];
  var activeQ=null;
  personal.forEach(function(q){
    if(!activeQ&&window.LEVIATHAN.personalStage(q.id)===1)activeQ=q;
  });
  if(P.map==="below"&&!flag("notes7Done"))
    setObjective("The <b>Listening Below</b>: sound the four notes — <b>tide, gale, below G, prism</b> ("+num("#note7Seq")+" / 4).");
  else if(P.map==="below"&&flag("notes7Done")&&!flag("unheardBoss"))
    setObjective("The <b>Unheard</b> is awake below the name. Stand true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the silence between notes.");
  else if(P.map==="conservatory"&&!flag("prismsDone"))
    setObjective("The <b>Sunken Conservatory</b>: raise the four prisms — <b>dawn, noon, sea, dusk</b> ("+num("#prismSeq")+" / 4).");
  else if(P.map==="conservatory"&&flag("prismsDone")&&!flag("prismBoss"))
    setObjective("The <b>Mirage Warden</b> is awake. Stand true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the brightness.");
  else if(window.LEVIATHAN.festivalActive&&window.LEVIATHAN.festivalActive()&&P.map==="world")
    setObjective("<b>Ladder Finals Festival:</b> "+num("#festCatches")+" / 5 catches, <b>"+
      num("#festScore")+" / "+window.LEVIATHAN.festivalTarget()+" points</b> vs every rival at once. Rarity scores.");
  else if(window.LEVIATHAN.intrigueStage&&window.LEVIATHAN.intrigueStage()===1&&P.map==="world")
    setObjective("<b>The Plum Seal:</b> examine the court — kettle ledger, armory rack, provision scales (<b>"+
      window.LEVIATHAN.intrigueClues()+" / 3 clues</b>), then name it to <b>Queen Alis</b>.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+":</b> "+activeQ.crew+" is waiting on the second place — "+
      activeQ.resolve.label.replace("Personal: ","")+". Together, as always.");
  else if(flag("saltVisited")&&!flag("prismsDone")&&P.map==="world")
    setObjective("<b>Port Serein:</b> gear and grub ashore, then the <b>Sunken Conservatory</b> below the south spires — dawn, noon, sea, dusk.");
  else if(flag("deepChord")&&flag("prismBoss")&&!flag("unheardBoss"))
    setObjective("The chord is whole and the light has answered it. <b>Descend below the Listening Deep</b> — through the Hollow Crown, down through the Deep, and below it.");
  else if(flag("heraldBoss")&&!flag("saltVisited"))
    setObjective("The prism current opens: <b>Port Serein</b> on the Saltglass Flats lies south, past the Hollow Crown. Press <b>C</b> for the great chart.");
  else if(flag("unheardBoss"))
    setObjective("The <b>chord is whole</b> — eight shores, five berths, tide, gale, below G, and prism light in tune. Sail on, captain. Press <b>C</b> for the great chart.");
  else if(flag("prismBoss"))
    setObjective("The <b>Mirage Warden</b> is silent and the light gives back its treasures. Eight shores charted — sail on, captain. Press <b>C</b> for the great chart.");
};
var _updatePrompt7=updatePrompt;
updatePrompt=function(){
  _updatePrompt7();
  var label=null;
  if(P.map==="conservatory")label="The Sunken Conservatory";
  else if(P.map==="below")label="The Listening Below";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,62,112)<15)
    label=dist(P.x,P.y,62,110)<8?"Port Serein":"Saltglass Flats";
  else if(P.map==="world"&&P.mode==="sail"&&ship.x>44&&ship.x<82&&ship.y>103)label="The Prism Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(window.LEVIATHAN.chartDests){
  window.LEVIATHAN.chartDests.push(
    {id:"serein",name:"Port Serein",x:62,y:112,rx:11,ry:7,color:"#f2b85a",
     known:function(){return !!P.q.scenes.heraldBoss||!!P.q.scenes.saltVisited},
     visited:function(){return !!P.q.scenes.saltVisited},
     gate:"Prism current — after the Drowned Herald",
     desc:"Port Serein on the Saltglass Flats, the eighth shore, south past the Hollow Crown: Odile's inn holding the sunset, Cressida's glassworks, Anouk's provisions, and the Sunken Conservatory below the south spires."});
}

/* ---------- menu: personal quests, journal, status ---------- */
var _renderMenu7=renderMenu;
renderMenu=function(){
  _renderMenu7();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="crew"){
    var div=document.createElement("div");
    var rows=(window.LEVIATHAN.personalQuests||[]).map(function(q){
      var st=window.LEVIATHAN.personalStage(q.id);
      var ds=st>=2?q.title+" — done, and done properly. Together, as always.":
        st===1?q.title+" — begun. "+q.crew+" waits on the second place: "+
          q.resolve.label.replace("Personal: ","")+".":
        q.title+" — not yet begun. It starts at "+q.start.label.replace("Personal: ","")+".";
      return '<div class="row"><div class="icon">'+iconSVG("moon",st>=2?"#f2c85a":st===1?"#b8e8e2":"#7a9ab0")+'</div>'+
        '<div class="grow"><div class="nm">'+q.crew+' · personal</div>'+
        '<div class="ds">'+ds+'</div></div></div>';
    }).join("");
    div.innerHTML=rows;
    body.appendChild(div);
  }
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("saltVisited"))extra.push("Made port at <b>Port Serein</b>, the eighth shore, on the Saltglass Flats.");
    if(flag("enteredConservatory"))extra.push("Descended into the <b>Sunken Conservatory</b> below Port Serein.");
    if(flag("prismsDone"))extra.push("Raised the <b>four prisms</b> true — dawn, noon, sea, dusk.");
    if(flag("prismBoss"))extra.push("Silenced the <b>Mirage Warden</b> below the flats.");
    if(hasOrb7("prism"))extra.push("Claimed the <b>Prism Orb</b>, split light in a stone.");
    (window.LEVIATHAN.personalQuests||[]).forEach(function(q){
      if(window.LEVIATHAN.personalStage(q.id)>=2)
        extra.push("Saw <b>"+q.title+"</b> through with <b>"+q.crew+"</b> — a personal matter, done properly.");
    });
    if(window.LEVIATHAN.intrigueStage&&window.LEVIATHAN.intrigueStage()>=2)
      extra.push("Settled <b>the Plum Seal</b> at Castle Vaelmere — a page, a seal, five pies, and a court that knows what it is for.");
    if(num("#cargoSold")>0)extra.push("Traded cargo between the shores: <b>"+num("#cargoSold")+
      " crates sold</b>, ◆"+num("#cargoProfit")+" profit over origin prices. The chart is a market now.");
    if(num("#festBest")>0)extra.push("Ladder Finals Festival: best <b>"+num("#festBest")+" points</b>, "+
      num("#festWins")+" final"+(num("#festWins")===1?"":"s")+" won. The gulls keep score.");
    if(flag("enteredBelow"))extra.push("Descended <b>below the Listening Deep</b>, to the underside of the name.");
    if(flag("notes7Done"))extra.push("Sounded the <b>four notes</b> true — tide, gale, below G, prism.");
    if(flag("unheardBoss"))extra.push("Silenced the <b>Unheard</b> and heard the <b>chord whole</b>, above and below.");
    if(hasOrb7("leviathan"))extra.push("Claimed the <b>Leviathan Orb</b> — the whole chord, answering to the crew.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("heraldBoss")&&!flag("saltVisited"))
      undertakings.push("Sail the prism current south past the Hollow Crown to <b>Port Serein</b>, the eighth shore.");
    if(flag("saltVisited")&&!flag("prismsDone"))
      undertakings.push("Raise the <b>four prisms</b> of the Sunken Conservatory — dawn, noon, sea, dusk.");
    (window.LEVIATHAN.personalQuests||[]).forEach(function(q){
      var st=window.LEVIATHAN.personalStage(q.id);
      if(st===1)undertakings.push("<b>"+q.title+":</b> "+q.crew+" waits at "+
        q.resolve.label.replace("Personal: ","")+".");
      else if(st===0)undertakings.push("Begin <b>"+q.title+"</b> with "+q.crew+" at "+
        q.start.label.replace("Personal: ","")+".");
    });
    if(flag("audience")&&window.LEVIATHAN.intrigueStage&&window.LEVIATHAN.intrigueStage()===0)
      undertakings.push("Hold audience with <b>Queen Alis</b> — the court has a quiet matter, and it smells of vaelberry pies.");
    if(window.LEVIATHAN.intrigueStage&&window.LEVIATHAN.intrigueStage()===1)
      undertakings.push("<b>The Plum Seal:</b> "+window.LEVIATHAN.intrigueClues()+
        " / 3 clues examined — kettle ledger, armory rack, provision scales — then name it to the Queen.");
    undertakings.push("Run <b>cargo</b> between the shores — buy where it is made, sell where it is wanted. Hold: "+
      (window.LEVIATHAN.cargo?window.LEVIATHAN.cargo.hold():0)+" / "+(window.LEVIATHAN.cargo?window.LEVIATHAN.cargo.cap():12)+" crates. Trade boards at Gulvane pier, Port Serein dock, and Aurelith.");
    if(window.LEVIATHAN.festivalActive&&window.LEVIATHAN.festivalActive())
      undertakings.push("<b>Ladder Finals Festival</b> in progress: "+num("#festCatches")+" / 5 catches, "+
        num("#festScore")+" / "+window.LEVIATHAN.festivalTarget()+" vs every rival at once. Rarity scores.");
    else if(window.LEVIATHAN.ladderRung&&window.LEVIATHAN.ladderRung()>=4)
      undertakings.push("Fish the <b>Ladder Finals Festival</b> at Gulvane pier — five catches against Pell, Bryn, Rhea and Sister Lowtide at once.");
    if(flag("deepChord")&&flag("prismBoss")&&!flag("unheardBoss"))
      undertakings.push("<b>Descend below the Listening Deep</b> — through the Hollow Crown, down through the Deep, and below it. Sound tide, gale, below G, prism.");
    if(labels.length>1){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
    ["Odile Serein","Cressida Lume","Anouk Ferre","Odo Brine","Pippa Lume"].forEach(function(folk){
      var aff=P.q.aff[folk]||0;
      if(!aff)return;
      var folkLabel=null;
      labels.forEach(function(l){if(l.textContent.indexOf("regard")>=0)folkLabel=l});
      if(folkLabel){
        var row=document.createElement("div");row.className="heartRow";
        var hearts="";for(var h=0;h<5;h++)hearts+=h<Math.min(5,aff)?"♥":"♡";
        row.innerHTML="<span>"+folk+"</span><b>"+hearts+"</b>";
        folkLabel.parentNode.insertBefore(row,folkLabel.nextSibling);
      }
    });
  }
  if(menuTab==="status"){
    var sdiv=document.createElement("div");
    var bits=[];
    if(window.LEVIATHAN.cargo&&window.LEVIATHAN.cargo.hold()>0)
      bits.push("Hold: "+window.LEVIATHAN.cargo.hold()+" / "+window.LEVIATHAN.cargo.cap()+" crates of cargo.");
    if(num("#cargoSold")>0)bits.push("Cargo sold: "+num("#cargoSold")+" crates, ◆"+num("#cargoProfit")+" profit.");
    if(window.LEVIATHAN.festivalActive&&window.LEVIATHAN.festivalActive())
      bits.push("Festival: "+num("#festCatches")+"/5 catches, "+num("#festScore")+" / "+
        window.LEVIATHAN.festivalTarget()+" vs every rival.");
    else if(num("#festWins")>0)bits.push("Ladder Finals won: "+num("#festWins")+".");
    if(flag("unheardBoss"))bits.push("The chord is whole, above and below.");
    else if(flag("prismBoss"))bits.push("The Mirage Warden is silent; the light is whole.");
    if(bits.length){
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD7=updateHUD;
updateHUD=function(){
  _updateHUD7();
  var bl=$("buffLabel");
  if(bl&&window.LEVIATHAN.festivalActive&&window.LEVIATHAN.festivalActive())
    bl.textContent=(bl.textContent?bl.textContent+" · ":"")+
      "Festival "+num("#festCatches")+"/5 · "+num("#festScore")+" / "+
      window.LEVIATHAN.festivalTarget()+" vs every rival";
};

/* ---------- drawing: Serein, the prisms, the notes, the festival ---------- */
function drawPrism7(b,t){
  var x=b.x*TILE,y=b.y*TILE;
  var step=num("#prismSeq");
  var order=["dawn","noon","sea","dusk"].indexOf(b.id);
  var done=flag("prismsDone")||order<step;
  ell(x,y+8,20,6,"rgba(0,0,0,.4)");
  R(x-3,y-52,6,58,"#8a7a5e");
  R(x-13,y-6,26,8,"#a8926e");
  ctx.fillStyle=done?b.color:"#c8d4de";
  ctx.beginPath();
  ctx.moveTo(x,y-84);ctx.lineTo(x+15,y-52);ctx.lineTo(x,y-34);ctx.lineTo(x-15,y-52);
  ctx.closePath();ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.65)";
  ctx.beginPath();
  ctx.moveTo(x,y-84);ctx.lineTo(x+7,y-52);ctx.lineTo(x,y-40);ctx.lineTo(x-7,y-52);
  ctx.closePath();ctx.fill();
  var g=ctx.createRadialGradient(x,y-56,2,x,y-56,done?60:36);
  g.addColorStop(0,b.color);g.addColorStop(1,"rgba(255,255,255,0)");
  ctx.globalAlpha=done?.5:.26;ctx.fillStyle=g;
  ctx.beginPath();ctx.arc(x,y-56,done?60:36,0,6.283);ctx.fill();ctx.globalAlpha=1;
  if(dist(b.x,b.y,P.x,P.y)<9){
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    var label=b.id+" prism"+(done?" · true":"");
    ctx.strokeText(label,x,y-96);
    ctx.fillStyle="#fff3d0";ctx.fillText(label,x,y-96);
  }
}
function drawNote7(b,t){
  var x=b.x*TILE,y=b.y*TILE;
  var step=num("#note7Seq");
  var order=["tide","gale","umbral","prism"].indexOf(b.id);
  var done=flag("notes7Done")||order<step;
  ell(x,y+8,20,6,"rgba(0,0,0,.45)");
  R(x-14,y-56,28,62,"#4a5468");
  R(x-14,y-56,10,62,"#5e6a80");
  ctx.strokeStyle=done?b.color:"#8a94a4";ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(x,y-38,11,0,6.283);ctx.stroke();
  circ(x,y-38,4,done?b.color:"#c8d4de");
  var g=ctx.createRadialGradient(x,y-38,2,x,y-38,done?56:32);
  g.addColorStop(0,b.color);g.addColorStop(1,"rgba(255,255,255,0)");
  ctx.globalAlpha=done?.45:.22;ctx.fillStyle=g;
  ctx.beginPath();ctx.arc(x,y-38,done?56:32,0,6.283);ctx.fill();ctx.globalAlpha=1;
  if(dist(b.x,b.y,P.x,P.y)<9){
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,20,50,.9)";ctx.lineWidth=4;
    var label=b.id+" note"+(done?" · true":"");
    ctx.strokeText(label,x,y-70);
    ctx.fillStyle="#eaf7ff";ctx.fillText(label,x,y-70);
  }
}
function drawGardenFire7(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+4,20,6,"rgba(20,60,40,.3)");
  [-12,0,12].forEach(function(o){circ(bx+o,by+2,5,"#9aa4ae")});
  var fl=Math.sin(t*11+x)*3;
  ctx.fillStyle="#e07a3a";ctx.beginPath();
  ctx.moveTo(bx-9,by+2);ctx.quadraticCurveTo(bx-4,by-16+fl,bx,by-24-fl);
  ctx.quadraticCurveTo(bx+5,by-14-fl,bx+9,by+2);ctx.closePath();ctx.fill();
  ctx.fillStyle="#f2cd72";ctx.beginPath();
  ctx.moveTo(bx-5,by+2);ctx.quadraticCurveTo(bx,by-12-fl,bx+5,by+2);ctx.closePath();ctx.fill();
  ell(bx,by-13,10,4,"#3a3a44");
  R(bx+8,by-15,12,3,"#3a3a44");
}
function drawTradeBoard7(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#2e5a44");
  R(bx-20,by-54,40,24,"#f2e4c8");
  ctx.strokeStyle="#2a9d8f";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  circ(bx+10,by-36,3,"#f2c85a");
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e4630";ctx.fillText("TRADE",bx,by-30);
}
var _render7=render;
render=function(t){
  _render7(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness7();
  if(P.map==="world"){
    if(dist(P.x,P.y,62,112)<40||dist(ship.x,ship.y,62,112)<40){
      var tintA=1-dark*.65;
      for(var gy=106;gy<120;gy++)for(var gx=52;gx<74;gx++){
        var ex=(gx+.5-62)/11,ey=(gy+.5-112)/7;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*3,gy*7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,244,220,"+(.5*tintA).toFixed(3)+")");
      }
      ell(67.5*TILE,116.3*TILE,2.2*TILE,1.2*TILE,"rgba(184,232,226,.85)");
      ell(67.5*TILE,116.3*TILE,1.4*TILE,.75*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.salt)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(242,184,90,"+(.5*tintA).toFixed(3)+")");
      });
      ROCKS.forEach(function(r){
        if(!r.salt)return;
        var rx=(r.x+.5)*TILE,ry=(r.y+1)*TILE;
        ctx.fillStyle="rgba(184,232,226,.9)";ctx.beginPath();
        ctx.moveTo(rx-12*r.s,ry);ctx.lineTo(rx+2*r.s,ry-46*r.s);ctx.lineTo(rx+12*r.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(242,138,176,.9)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*r.s,ry-46*r.s);ctx.lineTo(rx+4*r.s,ry-14*r.s);ctx.stroke();
        circ(rx+2*r.s,ry-48*r.s,3.4,"#ffffff");
      });
      drawDoorArch(t,62.5,118.4);
      drawGardenFire7(60.5,113.5,t);
      [[65,115],[66,116],[65,116]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#6a9a4a");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#f2b85a");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#f2d98a");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(57+bi*4)*TILE,by0=(110.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#f28ab0","#f2c85a","#3aa8d8","#9a7ae8"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
    }
    if(dist(P.x,P.y,53.5,110.5)<30)drawTradeBoard7(53.5,110.5,t);
    if(dist(P.x,P.y,66.5,61.5)<30)0;
    /* festival bunting over Gulvane pier, once the ladder is beaten */
    if(window.LEVIATHAN.ladderRung&&window.LEVIATHAN.ladderRung()>=4&&
       dist(P.x,P.y,63.5,57.5)<34){
      ctx.strokeStyle="rgba(255,248,230,.9)";ctx.lineWidth=1.8;
      for(var fi=0;fi<3;fi++){
        var fx0=(59+fi*4)*TILE,fy0=(56.4+Math.sin(t*1.6+fi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(fx0,fy0);
        ctx.quadraticCurveTo(fx0+2*TILE,fy0+18,fx0+4*TILE,fy0);ctx.stroke();
        for(var fj=0;fj<4;fj++){
          ctx.fillStyle=["#e0654f","#f2c85a","#2a9d8f","#7a5ac8"][(fi+fj)%4];
          var ffx=fx0+(fj+.5)*TILE,ffy=fy0+11+Math.sin((fj+.5)/4*Math.PI)*7;
          ctx.beginPath();ctx.moveTo(ffx-8,ffy);ctx.lineTo(ffx+8,ffy);ctx.lineTo(ffx,ffy+15);
          ctx.closePath();ctx.fill();
        }
      }
      ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
      ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
      ctx.strokeText("FINALS FESTIVAL",63.5*TILE,55.6*TILE);
      ctx.fillStyle="#fff3d0";ctx.fillText("FINALS FESTIVAL",63.5*TILE,55.6*TILE);
    }
    /* personal quest and intrigue markers, gentle gold */
    var markers=[];
    (window.LEVIATHAN.personalQuests||[]).forEach(function(q){
      var st=window.LEVIATHAN.personalStage(q.id);
      if(st===0)markers.push(q.start);
      else if(st===1)markers.push(q.resolve);
    });
    if(window.LEVIATHAN.intrigueStage&&window.LEVIATHAN.intrigueStage()===1){
      [{x:27.5,y:115.5,id:"clueLedger"},{x:17.5,y:116.5,id:"clueRack"},
       {x:16.5,y:110.5,id:"clueScales"}].forEach(function(c){
        if(!flag(c.id))markers.push(c);
      });
    }
    markers.forEach(function(mk){
      if(dist(mk.x,mk.y,P.x,P.y)>26)return;
      var lx=mk.x*TILE,ly=mk.y*TILE-18+Math.sin(t*2.4+mk.x)*2;
      var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
      g.addColorStop(0,"rgba(242,200,90,.65)");g.addColorStop(1,"rgba(242,200,90,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
      circ(lx,ly,3.6,"#ffe9a8");
    });
  }else if(P.map==="conservatory"){
    if(window.LEVIATHAN.prisms)
      window.LEVIATHAN.prisms.forEach(function(b){drawPrism7(b,t)});
  }else if(P.map==="below"){
    if(window.LEVIATHAN.notes7)
      window.LEVIATHAN.notes7.forEach(function(b){drawNote7(b,t)});
    drawPortal(20.5,27.5,t);
  }else if(P.map==="deep"){
    if(flag("deepChord")&&flag("prismBoss")&&!flag("unheardBoss"))
      drawPortal(18.5,5.5,t);
  }
  if(P.map==="conservatory"||P.map==="below"){
    var nova=window.LEVIATHAN.nova7State?window.LEVIATHAN.nova7State():null;
    if(nova&&nova.phase==="warn"){
      var nx=nova.x*TILE,ny=nova.y*TILE;
      var col=nova.kind==="unheard"?"rgba(154,122,232,.95)":"rgba(184,232,226,.95)";
      ctx.strokeStyle=col;ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx,ny,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle=nova.kind==="unheard"?"rgba(154,122,232,.26)":"rgba(184,232,226,.26)";
      ctx.beginPath();ctx.arc(nx,ny,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Briony, in the new dungeons */
  if((P.map==="conservatory"||P.map==="below")&&flag("brionyJoined")&&P.mode==="foot"){
    var bn=npcs.filter(function(n){return n.name==="Ser Briony Hart"})[0];
    if(bn)drawPerson(bn.x,bn.y,bn.look,bn.dir,bn.walkPh,bn.moving,
      {lantern:true,satchel:true});
  }
  var ally7=window.LEVIATHAN.ally7State?window.LEVIATHAN.ally7State():null;
  if(ally7&&P.mode==="foot"){
    drawPerson(ally7.x,ally7.y,ally7.look,ally7.dir,ally7.walkPh,ally7.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally7.x*TILE,(ally7.y-2.1)*TILE);
    ctx.fillStyle="#ffd8de";ctx.fillText("Odessa Rusk",ally7.x*TILE,(ally7.y-2.1)*TILE);
  }
};
var _drawTideclamp7=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp7(e,t);
  if(e.kind!=="glassclamp"&&e.kind!=="spirebrute"&&e.kind!=="deepclamp")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  var col=e.kind==="deepclamp"?"#9a7ae8":"#b8e8e2";
  ctx.fillStyle=col;ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#f2c85a");circ(x+12*s,y-27*s,2.6*s,"#f28ab0");
};
var _drawWraith7=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="miragewarden"||e.kind==="unheard"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.9,1.9);ctx.translate(-wx,-wy);
    _drawWraith7(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    var col=e.kind==="unheard"?"#9a7ae8":"#b8e8e2";
    ctx.strokeStyle=col;ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,38,0,6.283);ctx.stroke();
    ctx.fillStyle=col;ctx.beginPath();
    ctx.moveTo(x,y-104);ctx.lineTo(x+16,y-72);ctx.lineTo(x,y-56);ctx.lineTo(x-16,y-72);
    ctx.closePath();ctx.fill();
    circ(x,y-64,7,col);circ(x,y-64,3.4,"#ffffff");
    return;
  }
  _drawWraith7(e,t);
  if(e.kind!=="miragewraith"&&e.kind!=="belowwraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  var col2=e.kind==="miragewraith"?"#f28ab0":"#9a7ae8";
  ctx.fillStyle=col2;ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(60,40,90,.45)");
};
window.LEVIATHAN.version="wick-expansion-7";
})();
