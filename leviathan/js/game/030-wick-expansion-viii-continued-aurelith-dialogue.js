/* Wick Expansion VIII, continued — Aurelith dialogue, the chart,
   menu, journal, objectives, and drawing the ninth shore */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff8(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function hasOrb8(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness8(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}

/* ---------- Aurelith dialogue, the charter, old friends react ---------- */
var _talkTo8=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Queen Alis Vaelmere"&&flag("audience")&&
     window.LEVIATHAN.intrigueStage&&window.LEVIATHAN.intrigueStage()>=2){
    var cstage=window.LEVIATHAN.charterStage();
    if(cstage===0){face();window.LEVIATHAN.charterOffer();return}
    if(cstage===1){
      face();
      showDialogue("Queen Alis Vaelmere — Castle Vaelmere",[
        "The plum-seal charter, captain. Three crates under seal — "+
        (window.LEVIATHAN.charterRoute()===2?
          "prism sand from Anouk at Port Serein to Corin here at Vaelmere.":
          "vaelberry crates from Iseult's scales to Anouk at Port Serein.")+
        " You are carrying "+(P.inv[window.LEVIATHAN.charterRoute()===2?"cargoPrism":"cargoVael"]||0)+".",
        "Deliver, then come back and tell me what a court is for. Nico keeps the ledger. Maud keeps Nico."]);
      return;
    }
    if(cstage===2){face();window.LEVIATHAN.charterFinale();return}
    face();
    showDialogue("Queen Alis Vaelmere — Castle Vaelmere",[
      "The charter route pays its own, captain — fifteen percent under the plum seal, on every shore. The court knows what it is for now, and the banners gossip about pies.",
      "Sail well. And if the dawn ever argues a channel open, I expect to hear it announced properly."]);
    return;
  }
  if(window.LEVIATHAN.charterStage&&window.LEVIATHAN.charterStage()===1&&
     ((window.LEVIATHAN.charterRoute()===1&&name==="Anouk Ferre")||
      (window.LEVIATHAN.charterRoute()===2&&name==="Corin Ashdown"))){
    face();
    window.LEVIATHAN.charterDeliver(name);
    return;
  }
  if(name==="Nico Fenwick"&&window.LEVIATHAN.charterStage&&
     window.LEVIATHAN.charterStage()>=1){
    face();
    showDialogue("Nico Fenwick — Page · Castle Vaelmere",
      window.LEVIATHAN.charterStage()>=3?
      ["Keeper of the seal, keeper of the ledger, keeper of the route, captain. Under Maud's eye, with the kettle's permission.",
       "The pies were good. The cargo was better. Tell every shore the court knows what it is for."]:
      ["Captain! The charter is real this time — plum seal, three crates, my ledger, Maud watching the whole thing like a kettle watches water.",
       "Whatever you deliver — the crew eats well, right? That part matters. Tell her that part."]);
    return;
  }
  if(name==="Iona Vale"||name==="Cassian Rue"||name==="Ruth Calder"||
     name==="Jonah Bright"||name==="Perrin Vale"){
    var ccount=face();
    if(name==="Iona Vale"){
      showDialogue("Iona Vale — Innkeeper · Dawn & Drift",
        flag("aboveBoss")?["The First Listener is silent and the dawn is whole, captain. Aurelith's chimes fly for the Gullwing now — that is not a small thing, whatever my guests argue.",
          "Beds, broth, cloudberries. Shells and brass I buy glad."]:
        n.lines,
        function(){openShop("dawnDrift")});
    }else if(name==="Cassian Rue"){
      showDialogue("Cassian Rue — Star-chart keeper · Aurel Observatory",
        flag("chimesDone")?["You rang them true — tide, gale, below G, prism, above. The Dawnblade holds the whole chord in one edge, and now it's yours to keep in tune.",
          "Dawncloth coats, dawn charms, and cargo prices that respect a captain. Sail well."]:
        n.lines,
        function(){openShop("aurelObs")});
    }else if(name==="Ruth Calder"){
      showDialogue("Ruth Calder — Provisioner · Aurelith",n.lines,
        function(){openShop("ruth")});
    }else if(name==="Jonah Bright"){
      showDialogue("Jonah Bright — Fisher · Aurelith dock",
        flag("rematchChampion")?["Champion of the Rail, captain — every rival beaten one at a time. The board at Gulvane pier says so in the big letters, and the gulls have opinions about every one of them.",
          "Dawnfin off this dock, glassfin at Serein, crownfin at Vaelmere, golden gullfish if the weather loves you. Strike quick, whatever the hour."]:
        n.lines,function(){openShop("jonah")});
    }else{
      if(ccount===1){
        scene([
          {who:"Perrin Vale",text:n.lines[0]},
          {who:"Perrin Vale",text:n.lines[1],choice:[
            {label:"“Sing me the chime rhyme, chime-runner.”",
             effect:function(){aff8(name,2);return["“Tide, gale, below G, prism, above! Azure, green, violet, bright, gold!” It scans like a kite string in a gale. “Ring them true and the reliquary opens. And something stands up. I mentioned that part, right?”"]}},
            {label:"“Can a kite reach the glass chimes?”",
             effect:function(){aff8(name,1);return["“Tried. Twice. The light up there has a schedule and opinions.” He squints at the chimes. “You have to be announced, captain. Iona holds audience. Mostly.”"]}},
            {label:"Wren: “He's right about the standing up part.”",
             effect:function(){aff8(name,1);aff8("Wren Halloway",1);return["Perrin points at Wren with both hands. “SEE? Crew of the Gullwing agrees with me. Aunt Cassian owes me a cloudberry.”"]}}]}]);
      }else{
        showDialogue("Perrin Vale — Chime-runner · Aurelith",[
          "Tide, gale, below G, prism, above. I sing it to the gulls, captain. They sing it back at sunrise.",
          flag("aboveBoss")?"You silenced the First Listener and the chimes stayed up. The dawn noticed. I noticed. Iona pretended not to.":
          "When all five chimes stand true, something below stands up. Eat before the dungeon. Every shore's rule travels."]);
      }
    }
    return;
  }
  if(name==="Tomas Vane"&&flag("aboveVisited")&&!flag("tomasAbove")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasAbove");
    showDialogue("Tomas Vane — Steamwright",[
      "Nine shores. Nine. Captain, the Gullwing's boiler just changed key again — still G, but with harmony, prism light, and, unless my ears lie, a little sunrise in it. Machinery notices a voyage.",
      "Aurelith, ninth shore. Wren said you'd collect shore-keepers. Wren was underselling it by about six shores. And if the cargo trade wants room, I can widen her hold — eighteen, twenty-four, thirty crates, fitted here with her moored in Gulvane."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb8("aurel")&&!flag("ysoltAurel")){
    face();setFlag("ysoltAurel");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Aurel Orb, humming in G, and the bell, and below G, and prism, and first light. I am not jealous. I am merely... taking notes at speed, in five notes.",
      "Slot it and listen to what it dreams. If the dreams ever ring at sunrise, come to me before you look at them."],
      function(){openShop("magic")});
    return;
  }
  _talkTo8(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective8=updateObjective;
updateObjective=function(){
  _updateObjective8();
  var personal2=window.LEVIATHAN.personalQuests2||[];
  var activeQ=null;
  personal2.forEach(function(q){
    if(!activeQ&&window.LEVIATHAN.personal2Stage(q.id)===3)activeQ=q;
  });
  if(P.map==="belfry"&&!flag("chimesDone"))
    setObjective("The <b>Unstruck Belfry</b>: ring the five chimes — <b>tide, gale, below G, prism, above</b> ("+num("#chimeSeq")+" / 5).");
  else if(P.map==="belfry"&&flag("chimesDone")&&!flag("aboveBoss"))
    setObjective("The <b>First Listener</b> is awake in the dawn. Stand true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the first light.");
  else if(window.LEVIATHAN.epilogueStage&&window.LEVIATHAN.epilogueStage()===1&&P.map==="world")
    setObjective("<b>The Epilogue Voyage:</b> stand on every shore with the whole chord — <b>"+
      window.LEVIATHAN.epilogueCount()+" / "+window.LEVIATHAN.epilogue.length+"</b> heard. Next: "+
      window.LEVIATHAN.epilogueRemaining().map(function(s){return s.name}).slice(0,3).join(", ")+
      (window.LEVIATHAN.epilogueRemaining().length>3?"…":"."));
  else if(window.LEVIATHAN.rematchActive&&window.LEVIATHAN.rematchActive()&&P.map==="world")
    setObjective("<b>Festival rematch vs "+window.LEVIATHAN.rematchChallenger().name+":</b> "+
      num("#rematchCatches")+" / 3 catches, <b>"+num("#rematchScore")+" / "+
      window.LEVIATHAN.rematchChallenger().target+" points</b>. Rarity scores.");
  else if(window.LEVIATHAN.charterStage&&window.LEVIATHAN.charterStage()===1&&P.map==="world")
    setObjective("<b>The plum-seal charter:</b> deliver <b>3 "+
      (window.LEVIATHAN.charterRoute()===2?"prism sand sacks to Corin at Vaelmere":"vaelberry crates to Anouk at Port Serein")+
      "</b> — carrying "+(P.inv[window.LEVIATHAN.charterRoute()===2?"cargoPrism":"cargoVael"]||0)+" / 3.");
  else if(window.LEVIATHAN.charterStage&&window.LEVIATHAN.charterStage()===2&&P.map==="world")
    setObjective("<b>The plum-seal charter</b> is delivered. Return to <b>Queen Alis</b> at Castle Vaelmere and name what a court is for.");
  else if(activeQ&&P.map==="world")
    setObjective("<b>"+activeQ.title+" (second chapter):</b> "+activeQ.crew+" is waiting on Aurelith — "+
      activeQ.resolve.label.replace("Personal II: ","")+". Together, as always.");
  else if(flag("aboveVisited")&&!flag("chimesDone")&&P.map==="world")
    setObjective("<b>Aurelith:</b> gear and grub ashore, then the <b>Unstruck Belfry</b> below the south chimes — tide, gale, below G, prism, above.");
  else if(flag("unheardBoss")&&!flag("aboveVisited"))
    setObjective("The above-current opens: <b>Aurelith, the Listening Above</b> lies southeast, past Port Serein — or step through from below the Deep. Press <b>C</b> for the great chart.");
  else if(flag("aboveBoss")&&window.LEVIATHAN.epilogueStage&&window.LEVIATHAN.epilogueStage()===0)
    setObjective("The <b>chord is whole, above and below</b>. Begin the <b>Epilogue Voyage</b> at Aurelith's chime green or Gulvane's shrine stones — every shore, stood upon.");
  else if(flag("audience")&&window.LEVIATHAN.intrigueStage&&
          window.LEVIATHAN.intrigueStage()>=2&&window.LEVIATHAN.charterStage&&
          window.LEVIATHAN.charterStage()===0)
    setObjective("<b>Queen Alis</b> is issuing the plum-seal trade charter properly. Hold audience at <b>Castle Vaelmere</b>, captain.");
  else if(flag("epilogueDone"))
    setObjective("The <b>Epilogue Voyage is complete</b> — every shore, one chord, above and below. Sail on, captain. Press <b>C</b> for the great chart.");
  else if(flag("aboveBoss"))
    setObjective("The <b>First Listener</b> is silent and the dawn gives back its treasures. Nine shores charted — sail on, captain. Press <b>C</b> for the great chart.");
};
var _updatePrompt8=updatePrompt;
updatePrompt=function(){
  _updatePrompt8();
  var label=null;
  if(P.map==="belfry")label="The Unstruck Belfry";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,94,113)<14)
    label=dist(P.x,P.y,94,111)<8?"Aurelith":"Dawn Meadow";
  else if(P.map==="world"&&P.mode==="sail"&&ship.x>76&&ship.x<110&&ship.y>103)label="The Above-Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(window.LEVIATHAN.chartDests){
  window.LEVIATHAN.chartDests.push(
    {id:"aurelith",name:"Aurelith",x:94,y:113,rx:9.5,ry:6,color:"#ffd98a",
     known:function(){return !!P.q.scenes.unheardBoss||!!P.q.scenes.aboveVisited},
     visited:function(){return !!P.q.scenes.aboveVisited},
     gate:"Above-current — after the Unheard",
     desc:"Aurelith, the Listening Above, the ninth shore, southeast past Port Serein: Iona's inn holding the sunrise, Cassian's observatory, Ruth's provisions, and the Unstruck Belfry below the south chimes."});
}

/* ---------- menu: second chapters, journal, status ---------- */
var _renderMenu8=renderMenu;
renderMenu=function(){
  _renderMenu8();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="crew"){
    var div=document.createElement("div");
    var rows=(window.LEVIATHAN.personalQuests2||[]).map(function(q){
      var st=window.LEVIATHAN.personal2Stage(q.id);
      var ds=st>=4?q.title+" — second chapter done, at sunrise. Together, as always.":
        st===3?q.title+" — second chapter begun. "+q.crew+" waits on Aurelith: "+
          q.resolve.label.replace("Personal II: ","")+".":
        st>=2?q.title+" — second chapter waiting. It starts at "+q.start.label.replace("Personal II: ","")+".":
        q.title+" — second chapter locked behind the first. See the first personal matter through.";
      return '<div class="row"><div class="icon">'+iconSVG("moon",st>=4?"#ffd98a":st===3?"#b8e8e2":"#7a9ab0")+'</div>'+
        '<div class="grow"><div class="nm">'+q.crew+' · personal II</div>'+
        '<div class="ds">'+ds+'</div></div></div>';
    }).join("");
    div.innerHTML=rows;
    body.appendChild(div);
  }
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("aboveVisited"))extra.push("Made port at <b>Aurelith, the Listening Above</b>, the ninth shore.");
    if(flag("enteredBelfry"))extra.push("Descended into the <b>Unstruck Belfry</b> below Aurelith.");
    if(flag("chimesDone"))extra.push("Rang the <b>five chimes</b> true — tide, gale, below G, prism, above.");
    if(flag("aboveBoss"))extra.push("Silenced the <b>First Listener</b> in the dawn.");
    if(hasOrb8("aurel"))extra.push("Claimed the <b>Aurel Orb</b>, first light in a stone.");
    (window.LEVIATHAN.personalQuests2||[]).forEach(function(q){
      if(window.LEVIATHAN.personal2Stage(q.id)>=4)
        extra.push("Saw <b>"+q.title+"</b> through with <b>"+q.crew+"</b> — a second chapter, done properly at sunrise.");
    });
    if(window.LEVIATHAN.charterStage&&window.LEVIATHAN.charterStage()>=3)
      extra.push("Honored <b>the plum-seal trade charter</b> at Castle Vaelmere — cargo under seal now earns a 15% charter bonus on every shore.");
    else if(window.LEVIATHAN.charterStage&&window.LEVIATHAN.charterStage()===2)
      extra.push("Delivered <b>the plum-seal charter</b> — three crates under seal, ledger signed in a page's hand.");
    if(window.LEVIATHAN.holdTier&&window.LEVIATHAN.holdTier()>0)
      extra.push("Tomas widened the Gullwing's hold to <b>"+window.LEVIATHAN.holdCap()+" crates</b>. Measured twice; Wren measured Tomas.");
    if(flag("rematchChampion"))extra.push("Became <b>Champion of the Rail</b> — every festival rival beaten one at a time, three catches each.");
    else if(window.LEVIATHAN.rematchRecord&&REMATCH_WINS8()>0)
      extra.push("Festival rival rematches won: <b>"+REMATCH_WINS8()+"</b>. The board chalks itself patiently.");
    if(window.LEVIATHAN.epilogueStage&&window.LEVIATHAN.epilogueStage()>=2)
      extra.push("Sailed the <b>Epilogue Voyage</b> — every shore stood upon with the whole chord, above and below.");
    else if(window.LEVIATHAN.epilogueStage&&window.LEVIATHAN.epilogueStage()===1)
      extra.push("Sailing the <b>Epilogue Voyage</b>: "+window.LEVIATHAN.epilogueCount()+" / "+
        window.LEVIATHAN.epilogue.length+" shores heard with the whole chord.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("unheardBoss")&&!flag("aboveVisited"))
      undertakings.push("Sail the above-current southeast past Port Serein to <b>Aurelith</b>, the ninth shore — or step through from below the Deep.");
    if(flag("aboveVisited")&&!flag("chimesDone"))
      undertakings.push("Ring the <b>five chimes</b> of the Unstruck Belfry — tide, gale, below G, prism, above.");
    (window.LEVIATHAN.personalQuests2||[]).forEach(function(q){
      var st=window.LEVIATHAN.personal2Stage(q.id);
      if(st===3)undertakings.push("<b>"+q.title+" (II):</b> "+q.crew+" waits at "+
        q.resolve.label.replace("Personal II: ","")+".");
      else if(st===2)undertakings.push("Begin <b>"+q.title+"</b>, second chapter, with "+q.crew+" at "+
        q.start.label.replace("Personal II: ","")+".");
    });
    if(flag("audience")&&window.LEVIATHAN.intrigueStage&&window.LEVIATHAN.intrigueStage()>=2&&
       window.LEVIATHAN.charterStage&&window.LEVIATHAN.charterStage()===0)
      undertakings.push("Hold audience with <b>Queen Alis</b> — the plum-seal trade charter is being issued properly, with consequences.");
    if(window.LEVIATHAN.charterStage&&window.LEVIATHAN.charterStage()===1)
      undertakings.push("<b>The plum-seal charter:</b> deliver 3 "+
        (window.LEVIATHAN.charterRoute()===2?"prism sand sacks to Corin at Vaelmere":"vaelberry crates to Anouk at Port Serein")+
        " under seal.");
    if(window.LEVIATHAN.charterStage&&window.LEVIATHAN.charterStage()===2)
      undertakings.push("Return to <b>Queen Alis</b> and name what a court is for — the charter is delivered.");
    if(window.LEVIATHAN.holdTier&&window.LEVIATHAN.holdTier()<3)
      undertakings.push("Expand the Gullwing's <b>hold</b> at Tomas's Steamworks — now "+
        window.LEVIATHAN.holdCap()+" crates, next "+(window.LEVIATHAN.holdCap()+6)+
        ". She must be moored in Gulvane.");
    if(window.LEVIATHAN.rematchActive&&window.LEVIATHAN.rematchActive())
      undertakings.push("<b>Festival rematch vs "+window.LEVIATHAN.rematchChallenger().name+"</b> in progress: "+
        num("#rematchCatches")+" / 3 catches, "+num("#rematchScore")+" / "+
        window.LEVIATHAN.rematchChallenger().target+". Rarity scores.");
    else if(num("#festBest")>0&&!flag("rematchChampion"))
      undertakings.push("Fish the <b>festival rival rematches</b> at Gulvane pier — Pell, Bryn, Rhea, Sister Lowtide and Odo, three catches each.");
    if(window.LEVIATHAN.epilogueStage&&window.LEVIATHAN.epilogueStage()===1)
      undertakings.push("<b>The Epilogue Voyage:</b> "+window.LEVIATHAN.epilogueCount()+" / "+
        window.LEVIATHAN.epilogue.length+" shores heard. Remaining: "+
        window.LEVIATHAN.epilogueRemaining().map(function(s){return s.name}).join(", ")+".");
    else if(flag("aboveBoss")&&window.LEVIATHAN.epilogueStage&&window.LEVIATHAN.epilogueStage()===0)
      undertakings.push("Begin the <b>Epilogue Voyage</b> at Aurelith's chime green or Gulvane's shrine stones — every shore, stood upon with the whole chord.");
    if(labels.length>1){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
    ["Iona Vale","Cassian Rue","Ruth Calder","Jonah Bright","Perrin Vale"].forEach(function(folk){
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
    if(window.LEVIATHAN.holdTier&&window.LEVIATHAN.holdTier()>0)
      bits.push("Hold expanded: "+window.LEVIATHAN.holdCap()+" crates.");
    if(flag("charterHonored"))bits.push("Plum-seal charter honored: +15% on cargo sales.");
    if(window.LEVIATHAN.rematchActive&&window.LEVIATHAN.rematchActive())
      bits.push("Rematch vs "+window.LEVIATHAN.rematchChallenger().name+": "+
        num("#rematchCatches")+"/3 catches, "+num("#rematchScore")+" / "+
        window.LEVIATHAN.rematchChallenger().target+".");
    else if(flag("rematchChampion"))bits.push("Champion of the Rail.");
    if(window.LEVIATHAN.epilogueStage&&window.LEVIATHAN.epilogueStage()===1)
      bits.push("Epilogue Voyage: "+window.LEVIATHAN.epilogueCount()+" / "+
        window.LEVIATHAN.epilogue.length+" shores heard.");
    else if(flag("epilogueDone"))bits.push("The Epilogue Voyage is complete — every shore, one chord.");
    else if(flag("aboveBoss"))bits.push("The chord is whole, above and below.");
    if(bits.length){
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
function REMATCH_WINS8(){
  return ["pell","bryn","rhea","lowtide","odo"].reduce(function(a,id){
    return a+num("#rematchWin_"+id)},0);
}
var _updateHUD8=updateHUD;
updateHUD=function(){
  _updateHUD8();
  var bl=$("buffLabel");
  if(!bl)return;
  var extra="";
  if(window.LEVIATHAN.rematchActive&&window.LEVIATHAN.rematchActive())
    extra="Rematch vs "+window.LEVIATHAN.rematchChallenger().name+" "+
      num("#rematchCatches")+"/3 · "+num("#rematchScore")+" / "+
      window.LEVIATHAN.rematchChallenger().target;
  else if(window.LEVIATHAN.epilogueStage&&window.LEVIATHAN.epilogueStage()===1)
    extra="Epilogue "+window.LEVIATHAN.epilogueCount()+" / "+
      window.LEVIATHAN.epilogue.length+" shores";
  if(extra)bl.textContent=(bl.textContent?bl.textContent+" · ":"")+extra;
};

/* ---------- drawing: Aurelith, the chimes, the rematch board ---------- */
function drawChime8(b,t){
  var x=b.x*TILE,y=b.y*TILE;
  var step=num("#chimeSeq");
  var order=["tide","gale","umbral","prism","above"].indexOf(b.id);
  var done=flag("chimesDone")||order<step;
  ell(x,y+8,20,6,"rgba(0,0,0,.4)");
  R(x-3,y-52,6,58,"#8a7a5e");
  R(x-13,y-6,26,8,"#a8926e");
  ctx.strokeStyle=done?b.color:"#c8d4de";ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(x,y-62,13,0,6.283);ctx.stroke();
  circ(x,y-62,4.5,done?b.color:"#e8eef2");
  ctx.fillStyle=done?b.color:"#c8d4de";
  ctx.beginPath();
  ctx.moveTo(x,y-92);ctx.lineTo(x+11,y-74);ctx.lineTo(x,y-64);ctx.lineTo(x-11,y-74);
  ctx.closePath();ctx.fill();
  var g=ctx.createRadialGradient(x,y-64,2,x,y-64,done?58:34);
  g.addColorStop(0,b.color);g.addColorStop(1,"rgba(255,255,255,0)");
  ctx.globalAlpha=done?.48:.24;ctx.fillStyle=g;
  ctx.beginPath();ctx.arc(x,y-64,done?58:34,0,6.283);ctx.fill();ctx.globalAlpha=1;
  if(dist(b.x,b.y,P.x,P.y)<9){
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    var label=b.id+" chime"+(done?" · true":"");
    ctx.strokeText(label,x,y-102);
    ctx.fillStyle="#fff3d0";ctx.fillText(label,x,y-102);
  }
}
function drawMeadowFire8(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+4,20,6,"rgba(20,60,40,.3)");
  [-12,0,12].forEach(function(o){circ(bx+o,by+2,5,"#9aa4ae")});
  var fl=Math.sin(t*11+x)*3;
  ctx.fillStyle="#e07a3a";ctx.beginPath();
  ctx.moveTo(bx-9,by+2);ctx.quadraticCurveTo(bx-4,by-16+fl,bx,by-24-fl);
  ctx.quadraticCurveTo(bx+5,by-14-fl,bx+9,by+2);ctx.closePath();ctx.fill();
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(bx-5,by+2);ctx.quadraticCurveTo(bx,by-12-fl,bx+5,by+2);ctx.closePath();ctx.fill();
  ell(bx,by-13,10,4,"#3a3a44");
  R(bx+8,by-15,12,3,"#3a3a44");
}
function drawBoard8(x,y,t,word){{if(typeof P!=="undefined"&&P.map==="world"&&typeof worldTiles!=="undefined"){var _bt=worldTiles[Math.floor(y)]&&worldTiles[Math.floor(y)][Math.floor(x)];if(_bt===T.SEA||_bt===T.SHALLOW)return;}}
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#2e5a44");
  R(bx-20,by-54,40,24,"#f2e4c8");
  ctx.strokeStyle="#e8a13a";ctx.lineWidth=2.4;
  for(var i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*6);ctx.lineTo(bx+14,by-48+i*6);ctx.stroke();
  }
  circ(bx+10,by-36,3,"#ffd98a");
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e4630";ctx.fillText(word,bx,by-30);
}
var _render8=render;
render=function(t){
  _render8(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness8();
  if(P.map==="world"){
    if(dist(P.x,P.y,94,113)<38||dist(ship.x,ship.y,94,113)<38){
      var tintA=1-dark*.6;
      for(var gy=107;gy<120;gy++)for(var gx=85;gx<104;gx++){
        var ex=(gx+.5-94)/9.5,ey=(gy+.5-113)/6;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*3,gy*7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(255,227,168,"+(.5*tintA).toFixed(3)+")");
      }
      ell(97.5*TILE,114.6*TILE,2*TILE,1.1*TILE,"rgba(255,217,138,.8)");
      ell(97.5*TILE,114.6*TILE,1.25*TILE,.7*TILE,"rgba(255,255,255,.9)");
      TREES.forEach(function(tr){
        if(!tr.aurel)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-50*tr.s,18*tr.s,9*tr.s,"rgba(242,168,200,"+(.45*tintA).toFixed(3)+")");
      });
      ROCKS.forEach(function(r){
        if(!r.aurel)return;
        var rx=(r.x+.5)*TILE,ry=(r.y+1)*TILE;
        ctx.fillStyle="rgba(255,227,168,.92)";ctx.beginPath();
        ctx.moveTo(rx-12*r.s,ry);ctx.lineTo(rx+2*r.s,ry-46*r.s);ctx.lineTo(rx+12*r.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(242,168,200,.9)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+2*r.s,ry-46*r.s);ctx.lineTo(rx+4*r.s,ry-14*r.s);ctx.stroke();
        circ(rx+2*r.s,ry-48*r.s,3.4,"#ffffff");
      });
      drawDoorArch(t,94.5,118.4);
      drawMeadowFire8(92.5,115.5,t);
      drawPortal(96.5,113.5,t);
      [[90,116],[91,117],[90,117]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#6a9a4a");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#f2a8c8");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#ffd98a");
      });
      ctx.strokeStyle="rgba(255,248,230,.85)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(89+bi*4)*TILE,by0=(112.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#3aa8d8","#7ad8a8","#9a7ae8","#ffd98a"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
    }
    if(dist(P.x,P.y,86.5,111.5)<30)drawBoard8(86.5,111.5,t,"TRADE");
    if(dist(P.x,P.y,60.5,61.5)<30){
      0;
      if(num("#festBest")>0){
        ctx.font="800 12px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
        ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.6;
        ctx.strokeText(flag("rematchChampion")?"CHAMPION OF THE RAIL":"RIVAL REMATCHES",64*TILE,59.2*TILE);
        ctx.fillStyle="#fff3d0";
        ctx.fillText(flag("rematchChampion")?"CHAMPION OF THE RAIL":"RIVAL REMATCHES",64*TILE,59.2*TILE);
      }
    }
    /* hold crates ride the deck once Tomas has widened her */
    if(P.mode==="sail"&&window.LEVIATHAN.holdTier&&window.LEVIATHAN.holdTier()>0){
      var tier=window.LEVIATHAN.holdTier();
      for(var ci=0;ci<tier;ci++){
        var back=rot2(-1.1+ci*.55,.75,ship.heading);
        var cx=(ship.x+back.x)*TILE,cy=(ship.y+back.y)*TILE;
        R(cx-7,cy-7,14,14,"#a8845e");
        ctx.strokeStyle="#6e4a2c";ctx.lineWidth=2;
        ctx.strokeRect(cx-7,cy-7,14,14);
        ctx.beginPath();ctx.moveTo(cx-7,cy);ctx.lineTo(cx+7,cy);ctx.stroke();
      }
    }
    /* second-chapter, charter and epilogue markers, gentle gold */
    var markers=[];
    (window.LEVIATHAN.personalQuests2||[]).forEach(function(q){
      var st=window.LEVIATHAN.personal2Stage(q.id);
      if(st===2)markers.push(q.start);
      else if(st===3)markers.push(q.resolve);
    });
    if(window.LEVIATHAN.charterStage&&window.LEVIATHAN.charterStage()===1){
      markers.push(window.LEVIATHAN.charterRoute()===2?{x:15.5,y:115.5}:{x:59.5,y:113.5});
    }
    if(window.LEVIATHAN.epilogueStage&&window.LEVIATHAN.epilogueStage()===0&&flag("aboveBoss")){
      markers.push({x:94.5,y:110.5});markers.push({x:14.5,y:21.5});
    }
    markers.forEach(function(mk){
      if(dist(mk.x,mk.y,P.x,P.y)>26)return;
      var lx=mk.x*TILE,ly=mk.y*TILE-18+Math.sin(t*2.4+mk.x)*2;
      var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
      g.addColorStop(0,"rgba(255,217,138,.65)");g.addColorStop(1,"rgba(255,217,138,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
      circ(lx,ly,3.6,"#fff3d0");
    });
  }else if(P.map==="belfry"){
    if(window.LEVIATHAN.chimes)
      window.LEVIATHAN.chimes.forEach(function(b){drawChime8(b,t)});
  }else if(P.map==="below"){
    if(flag("unheardBoss"))drawPortal(16.5,5.5,t);
  }
  if(P.map==="belfry"){
    var nova=window.LEVIATHAN.nova8State?window.LEVIATHAN.nova8State():null;
    if(nova&&nova.phase==="warn"){
      var nx=nova.x*TILE,ny=nova.y*TILE;
      ctx.strokeStyle="rgba(255,217,138,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx,ny,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(255,217,138,.26)";
      ctx.beginPath();ctx.arc(nx,ny,1.9*TILE,0,6.283);ctx.fill();
    }
  }
  /* Briony, in the Belfry */
  if(P.map==="belfry"&&flag("brionyJoined")&&P.mode==="foot"){
    var bn=npcs.filter(function(n){return n.name==="Ser Briony Hart"})[0];
    if(bn)drawPerson(bn.x,bn.y,bn.look,bn.dir,bn.walkPh,bn.moving,
      {lantern:true,satchel:true});
  }
  var ally8=window.LEVIATHAN.ally8State?window.LEVIATHAN.ally8State():null;
  if(ally8&&P.mode==="foot"){
    drawPerson(ally8.x,ally8.y,ally8.look,ally8.dir,ally8.walkPh,ally8.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally8.x*TILE,(ally8.y-2.1)*TILE);
    ctx.fillStyle="#ffd8de";ctx.fillText("Odessa Rusk",ally8.x*TILE,(ally8.y-2.1)*TILE);
  }
};
var _drawTideclamp8=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp8(e,t);
  if(e.kind!=="dawnclamp"&&e.kind!=="cloudbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(x,y-52*s);ctx.lineTo(x+13*s,y-30*s);ctx.lineTo(x,y-20*s);ctx.lineTo(x-13*s,y-30*s);
  ctx.closePath();ctx.fill();
  circ(x-10*s,y-30*s,3*s,"#f2a8c8");circ(x+12*s,y-27*s,2.6*s,"#ffffff");
};
var _drawWraith8=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="firstlistener"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.95,1.95);ctx.translate(-wx,-wy);
    _drawWraith8(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="#ffd98a";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,40,0,6.283);ctx.stroke();
    ctx.fillStyle="#ffd98a";ctx.beginPath();
    ctx.moveTo(x,y-108);ctx.lineTo(x+16,y-74);ctx.lineTo(x,y-58);ctx.lineTo(x-16,y-74);
    ctx.closePath();ctx.fill();
    circ(x,y-66,7,"#ffd98a");circ(x,y-66,3.4,"#ffffff");
    return;
  }
  _drawWraith8(e,t);
  if(e.kind!=="chimewraith")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  ctx.fillStyle="#ffd98a";ctx.beginPath();
  ctx.moveTo(ax,ay-46*s);ctx.lineTo(ax+12*s,ay-28*s);ctx.lineTo(ax,ay-18*s);ctx.lineTo(ax-12*s,ay-28*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(90,60,20,.45)");
};
window.LEVIATHAN.version="wick-expansion-8";
})();
