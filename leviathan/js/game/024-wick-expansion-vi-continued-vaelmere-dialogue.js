/* Leviathan game script 024 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion VI, continued — Vaelmere dialogue, the chart, menu,
   journal, objectives, and drawing the seventh shore */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff6(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function hasOrb6(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function crewCount6(){
  return 1+(P.wrenJoined?1:0)+(P.marenJoined?1:0)+(P.q.tovaJoined?1:0)+
    (flag("brionyJoined")?1:0);
}
function darkness6(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}

/* ---------- Vaelmere dialogue & crew talk ---------- */
var _talkTo6=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Queen Alis Vaelmere"){
    var count=face();
    if(!flag("audience")){
      scene([
        {who:"Queen Alis Vaelmere",text:n.lines[0]},
        {who:"Queen Alis Vaelmere",text:n.lines[1],choice:[
          {label:"“Storm, frost, ember, tide. Consider the banners raised.”",
           effect:function(){aff6(name,2);return["“Weather, cold, hearth, home.” The Queen counts them off on ringed fingers. “The Herald keeps the order, captain, and the grudge. Mind the announcement — it lands where you stand.”"]}},
          {label:"“What's in the Drowned Court, Your Majesty?”",
           effect:function(){aff6(name,1);return["“The Crown Orb, and my house's blade, and the fourth note of the deep's chord. Four banners guard them: storm, frost, ember, tide.” She shrugs like weather changing. “The court teaches the order to anyone who listens. Or reads the sign.”"]}},
          {label:"Wren: “We sail toward humming things. Interested?”",
           effect:function(){aff6(name,2);aff6("Wren Halloway",1);return["The Queen looks at Wren, at Maren's lantern, at Briony's standard, at you. “A full crew's worth of humming, by the sound of it — and a fifth berth, if my herald has her way. She usually does.”"]}}]}],
        function(){
          if(!flag("audience")){
            setFlag("audience");gainXp(20,P.x,P.y);SFX.level();
            toast("AUDIENCE GRANTED","The Drowned Court is open to the Gullwing — and Ser Briony is watching your lanterns.",6200);
          }
          updateObjective();
        });
    }else{
      showDialogue("Queen Alis Vaelmere — Castle Vaelmere",
        flag("heraldBoss")?
        ["The Herald is silent and the chord is whole, captain. Vaelmere's banners fly for the Gullwing now — that is not a small thing, whatever my heralds argue.",
         flag("brionyJoined")?"Ser Briony sails with you, and the castle is poorer and prouder for it. Bring her home sometimes. Bring yourselves home sometimes.":
         "My herald still watches your lanterns, captain. Fifth berth, if the Gullwing has one. She usually gets her way."]:
        ["Storm, frost, ember, tide — the banners are waiting, captain, and so is the Herald who keeps them.",
         "Provisions northwest, armory southwest, Maud's kettle southeast. Eat before the dungeon. Every shore says it because every shore is right."]);
    }
    return;
  }
  if(name==="Ser Briony Hart"){
    var bcount=face();
    if(!flag("brionyJoined")){
      if(flag("audience")){window.LEVIATHAN.joinBriony();return}
      if(bcount===1){
        scene([
          {who:"Ser Briony Hart",text:n.lines[0]},
          {who:"Ser Briony Hart",text:n.lines[1],choice:[
            {label:"“A fifth berth, herald. After the Queen.”",
             effect:function(){aff6(name,2);return["“After the Queen.” She stands herald-straight and tries not to grin. “That's the order of things, captain. Audience first — then ask me again, and watch me pretend to deliberate.”"]}},
            {label:"“What's in the Drowned Court, Briony?”",
             effect:function(){aff6(name,1);return["“The Crown Orb, my house's blade, and the Herald who guards the fourth note. Four banners: storm, frost, ember, tide.” She shrugs. “The court teaches the order to anyone who listens. Or reads the sign.”"]}},
            {label:"Wren: “We sail toward humming things. Interested?”",
             effect:function(){aff6(name,2);aff6("Wren Halloway",1);return["Briony looks at Wren, at Maren's lantern, at you. “A full crew's worth of humming, by the sound of it.” She smiles like weather changing. “Audience with the Queen, captain, and ask me again.”"]}}]}]);
      }else{
        showDialogue("Ser Briony Hart — Tide-knight & herald · Castle Vaelmere",[
          "Audience first, captain — Queen Alis, here in the courtyard. That's the order of things, and my house is very old and very particular.",
          "Then ask me about the fifth berth. I throw a fair standard-spark, and I chart the listening current like print."]);
      }
      return;
    }
    var stage=flag("deepChord")?
      ["Five berths, seven shores, one chord. Captain, whatever shore is next, I want to be the one who announces us there."]:
      flag("heraldBoss")?
      ["The Crown Orb in your sockets and the Vaelmere Blade at your hip. The deep is going to have opinions about our colors, captain. Let it."]:
      P.map==="court"?
      ["Storm, frost, ember, tide. I can hear the banners holding their breath, captain. Raise them true."]:
      P.map==="deck"?
      ["Two crews, one deck, and Odessa Rusk at the stern. Stand true, captain — I have the announcement."]:
      ["Listening current behind us, whole sea ahead. She handles better with five, doesn't she? Ships notice a full crew. So does the weather."];
    if(bcount%3===0){
      showDialogue("Ser Briony Hart — your crew",stage,function(){
        scene([{who:"Ser Briony Hart",text:"She falls in on your weather side, the way heralds do. “Honestly, captain — castle water or dark water, which scares you more?”",choice:[
          {label:"“Dark. Castle at least announces itself.”",
           effect:function(){aff6(name,2);return["“Ha. Maren said you'd say that.” She bumps your shoulder. “Between her lantern and my standard, we'll manage both.”"]}},
          {label:"“Neither, with a full crew.”",
           effect:function(){aff6(name,2);return["“Full crew — five berths.” She says it like a proclamation. “Alright, captain. Neither.”"]}},
          {label:"“The quiet water. It's listening.”",
           effect:function(){aff6(name,1);return["She goes quiet herself, considering. “...Yeah. The banners do that too. Watch. Politely.” A pause. “We watch back. That's the arrangement.”"]}}]}]);
      });
    }else showDialogue("Ser Briony Hart — your crew",stage);
    return;
  }
  if(name==="Maud Fenwick"||name==="Corin Ashdown"||name==="Iseult Marr"||name==="Rhea Salt"||name==="Nico Fenwick"){
    var ccount=face();
    if(name==="Maud Fenwick"){
      showDialogue("Maud Fenwick — Castellan & innkeeper · Crown & Kettle",
        flag("brionyJoined")?["Ser Briony Hart, sailing with the Gullwing. The castle will miss her and the banners will gossip. Trade fair, captain — she's family to half this shore.",
          "Beds, broth, vaelberries. Shells and brass I buy glad."]:
        n.lines,
        function(){openShop("crownkettle")});
    }else if(name==="Corin Ashdown"){
      showDialogue("Corin Ashdown — Armorer · Castle Vaelmere",
        flag("bannersDone")?["You raised them true — storm, frost, ember, tide. The Vaelmere Blade hums in weather and cold and hearth-fire, and now it's yours to keep in tune.",
          "Castle steel, herald's coats, and charms that weigh what promises weigh. Sail well, captain."]:
        n.lines,
        function(){openShop("corin")});
    }else if(name==="Iseult Marr"){
      showDialogue("Iseult Marr — Provisioner · Castle Vaelmere",n.lines,
        function(){openShop("iseult")});
    }else if(name==="Rhea Salt"){
      showDialogue("Rhea Salt — Fisher · Vaelmere dock",
        num("#ladderBest")>0?["Ladder board says your best is "+num("#ladderBest")+" points, captain, and the gulls have opinions about every one of them. Seasons beaten: "+(window.LEVIATHAN.ladderRung?window.LEVIATHAN.ladderRung():0)+". Climb again — rarity is out there.",
          "Crownfin off this dock, gloomfish after dark, golden gullfish if the weather loves you. Strike quick, whatever the hour."]:
        n.lines,function(){openShop("rhea")});
    }else{
      if(ccount===1){
        scene([
          {who:"Nico Fenwick",text:n.lines[0]},
          {who:"Nico Fenwick",text:n.lines[1],choice:[
            {label:"“Sing me the banner rhyme, page.”",
             effect:function(){aff6(name,2);return["“Storm, frost, ember, tide!” It scans like a kite string in a gale. “Raise them true and the reliquary opens. And something stands up. I mentioned that part, right?”"]}},
            {label:"“Can a kite reach the castle tower?”",
             effect:function(){aff6(name,1);return["“Tried. Twice. The wind up there has a schedule and opinions.” He squints at the banners. “You have to be announced, captain. The Queen holds audience. Mostly.”"]}},
            {label:"Wren: “He's right about the standing up part.”",
             effect:function(){aff6(name,1);aff6("Wren Halloway",1);return["Nico points at Wren with both hands. “SEE? Crew of the Gullwing agrees with me. Aunt Maud owes me a vaelberry.”"]}}]}]);
      }else{
        showDialogue("Nico Fenwick — Page · Castle Vaelmere",[
          "Storm, frost, ember, tide. I sing it to the gulls, captain. They sing it back in weather.",
          flag("heraldBoss")?"You silenced the Herald and the castle stayed up. The banners noticed. I noticed. Aunt Maud pretended not to.":
          "When all four banners stand true, something below stands up. Eat before the dungeon. Every shore's rule travels."]);
      }
    }
    return;
  }
  if(name==="Odessa Rusk"&&flag("seaBattleDone")&&!flag("odessaDeckTalk")){
    face();setFlag("odessaDeckTalk");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Allies, Gullwing. Two crews, one deck, and the dark sent home with a scheduling error. I tell that story in every port now. Manners impeccable, violence otherwise.",
      "When the next Warden stands up, press H and I come over your rail. Once per Warden. Then I need my own weather back.",
      "Eat before the dungeon, captain. Juna's rule. It's a good rule."]);
    return;
  }
  if(name==="Tomas Vane"&&flag("brionyJoined")&&!flag("tomasBriony")&&
     !(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("tomasBriony");
    showDialogue("Tomas Vane — Steamwright",[
      "Five berths. Five. Captain, the Gullwing's boiler just changed key — still G, but with harmony. Machinery notices a crew, and a herald most of all.",
      "Castle Vaelmere, seventh shore. Wren said you'd collect shore-keepers. Wren was underselling it. Sail her well, captain."],
      function(){openShop("workshop")});
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb6("crown")&&!flag("ysoltCrown")){
    face();setFlag("ysoltCrown");
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Crown Orb, humming in G, and in weather, and in cold, and in hearth-fire. I am not jealous. I am merely... taking notes at speed, in four colors.",
      "Slot it and listen to what it dreams. If the dreams ever announce you, come to me before you answer them."],
      function(){openShop("magic")});
    return;
  }
  _talkTo6(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective6=updateObjective;
updateObjective=function(){
  _updateObjective6();
  var sb=window.LEVIATHAN.seaBattleState?window.LEVIATHAN.seaBattleState():null;
  if(P.map==="deck"&&sb&&sb.phase>=1)
    setObjective("<b>Boarders over the rail!</b> Odessa holds the stern — cannon amidships, <b>E</b> to fire. Together, as always.");
  else if(P.map==="court"&&!flag("bannersDone"))
    setObjective("The <b>Drowned Court</b>: raise the four banners — <b>storm, frost, ember, tide</b> ("+num("#bannerSeq")+" / 4).");
  else if(P.map==="court"&&flag("bannersDone")&&!flag("heraldBoss"))
    setObjective("The <b>Drowned Herald</b> is awake. Stand true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the announcement.");
  else if(window.LEVIATHAN.ladderActive&&window.LEVIATHAN.ladderActive()&&P.map==="world")
    setObjective("<b>Seasonal Ladder — "+window.LEVIATHAN.ladderSeason().season+":</b> "+
      num("#ladderCatches")+" / 5 catches, <b>"+num("#ladderScore")+" / "+
      window.LEVIATHAN.ladderSeason().target+" points</b> vs "+window.LEVIATHAN.ladderSeason().rival+". Rarity scores.");
  else if(flag("castleVisited")&&!flag("audience"))
    setObjective("<b>Castle Vaelmere:</b> Queen Alis holds <b>audience</b> in the courtyard — provisions, armory, and kettle around her. Eat before the dungeon.");
  else if(flag("audience")&&!flag("brionyJoined"))
    setObjective("<b>Ser Briony Hart</b> watches your lanterns in the courtyard. Fifth berth, captain — ask her.");
  else if(flag("castleVisited")&&!flag("bannersDone"))
    setObjective("<b>Castle Vaelmere:</b> gear and grub ashore, then the <b>Drowned Court</b> below the south stones — storm, frost, ember, tide.");
  else if(window.LEVIATHAN.deepChordReady&&window.LEVIATHAN.deepChordReady())
    setObjective("Every Warden silent, every banner true. Return to the <b>Listening Deep</b> through the Hollow Crown — the chord is waiting to be heard whole.");
  else if(flag("tempestBoss")&&!flag("castleVisited"))
    setObjective("The listening current opens: <b>Castle Vaelmere</b> lies southwest, past Sothmere. Press <b>C</b> for the great chart.");
  else if(flag("deepChord"))
    setObjective("The <b>listening chord</b> is whole — storm, ember, frost, banners, and the Three Notes in tune. Sail on, captain. Press <b>C</b> for the great chart.");
  else if(flag("heraldBoss"))
    setObjective("The <b>Drowned Herald</b> is silent and the court gives back its treasures. Seven shores charted — sail on, captain. Press <b>C</b> for the great chart.");
};
var _updatePrompt6=updatePrompt;
updatePrompt=function(){
  _updatePrompt6();
  var label=null;
  if(P.map==="court")label="The Drowned Court";
  else if(P.map==="deck")label="The Gullwing — Deck";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,24,112)<16)
    label=dist(P.x,P.y,24,109)<8?"Castle Vaelmere":"Vaelmere Shore";
  else if(P.map==="world"&&P.mode==="sail"&&ship.x<48&&ship.y>100)label="The Listening Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(window.LEVIATHAN.chartDests){
  window.LEVIATHAN.chartDests.push(
    {id:"vaelmere",name:"Castle Vaelmere",x:24,y:112,rx:13.5,ry:8.2,color:"#c86a9a",
     known:function(){return !!P.q.scenes.tempestBoss||!!P.q.scenes.castleVisited},
     visited:function(){return !!P.q.scenes.castleVisited},
     gate:"Listening current — after the Tempest Warden",
     desc:"Castle Vaelmere on the seventh shore, southwest past Sothmere: Queen Alis holding audience, Ser Briony Hart watching your lanterns, shops and kettle, and the Drowned Court below the south stones."});
}

/* ---------- menu: fifth berth, journal, status ---------- */
var _renderMenu6=renderMenu;
renderMenu=function(){
  _renderMenu6();
  var body=$("tabBody");if(!body)return;
  /* crew count, five berths now — text nodes only, so the buttons
     the earlier layers wired up keep their listeners */
  var walker6=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);
  var node6;
  while((node6=walker6.nextNode())){
    if(node6.nodeValue.indexOf("Crew: ")>=0&&node6.nodeValue.indexOf("/ 4")>=0)
      node6.nodeValue=node6.nodeValue.replace(/Crew: \d+ \/ 4/,"Crew: "+crewCount6()+" / 5");
    else if(/^\d+ \/ 4$/.test(node6.nodeValue.trim()))
      node6.nodeValue=crewCount6()+" / 5";
  }
  if(menuTab==="crew"){
    var div=document.createElement("div");
    div.innerHTML=flag("brionyJoined")?
      '<div class="row"><div class="icon">'+iconSVG("moon","#f2c85a")+'</div>'+
      '<div class="grow"><div class="nm">Ser Briony Hart · Lv '+P.lv+'</div>'+
      '<div class="ds">Tide-knight and herald of Castle Vaelmere. Charts the listening current, throws standard-sparks, and announces the crew properly. Five berths — a fuller crew than full.</div></div></div>'
      :(flag("castleVisited")?
      '<div class="row"><div class="icon">'+iconSVG("moon","#7a9ab0")+'</div>'+
      '<div class="grow"><div class="nm">— fifth berth —</div>'+
      '<div class="ds">A tide-knight at Castle Vaelmere is watching your lanterns. Audience with Queen Alis first, captain — that is the order of things.</div></div></div>'
      :"");
    if(div.innerHTML)body.appendChild(div);
  }
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("castleVisited"))extra.push("Made port at <b>Castle Vaelmere</b>, the seventh shore, under plum banners.");
    if(flag("audience"))extra.push("Held <b>audience with Queen Alis Vaelmere</b> in the castle courtyard.");
    if(flag("brionyJoined"))extra.push("<b>Ser Briony Hart</b>, tide-knight and herald, took the fifth berth.");
    if(flag("enteredCourt"))extra.push("Descended into the <b>Drowned Court</b> below Castle Vaelmere.");
    if(flag("bannersDone"))extra.push("Raised the <b>four banners</b> true — storm, frost, ember, tide.");
    if(flag("heraldBoss"))extra.push("Silenced the <b>Drowned Herald</b> below the castle.");
    if(hasOrb6("crown"))extra.push("Claimed the <b>Crown Orb</b>, herald-gold in a stone.");
    if(flag("seaBattleDone"))extra.push("Fought <b>boarders on the Gullwing's deck</b> with <b>Captain Odessa Rusk</b> at the stern. Two crews, one deck.");
    if(num("#ladderBest")>0)extra.push("Seasonal Fishing Ladder: best <b>"+num("#ladderBest")+" points</b>, "+
      (window.LEVIATHAN.ladderRung?window.LEVIATHAN.ladderRung():0)+" season"+
      ((window.LEVIATHAN.ladderRung&&window.LEVIATHAN.ladderRung()===1)?"":"s")+
      " beaten. The gulls keep score.");
    var leave2Done=window.LEVIATHAN.shoreLeave2?window.LEVIATHAN.shoreLeave2.filter(function(sl){
      return flag("leave2_"+sl.id)}).length:0;
    if(leave2Done)extra.push("Took <b>second-chapter shore leave</b> with the crew in "+leave2Done+
      " place"+(leave2Done>1?"s":"")+" — the voyage between dungeons is the point, too.");
    if(flag("deepChord"))extra.push("Heard the <b>listening chord</b> whole in the Deep — storm, ember, frost, banners, and the Three Notes in tune.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(flag("tempestBoss")&&!flag("castleVisited"))
      undertakings.push("Sail the listening current southwest past Sothmere to <b>Castle Vaelmere</b>, the seventh shore.");
    if(flag("castleVisited")&&!flag("audience"))
      undertakings.push("Hold <b>audience with Queen Alis</b> in the Vaelmere courtyard.");
    if(flag("audience")&&!flag("brionyJoined"))
      undertakings.push("Ask <b>Ser Briony Hart</b> about the fifth berth.");
    if(flag("castleVisited")&&!flag("bannersDone"))
      undertakings.push("Raise the <b>four banners</b> of the Drowned Court — storm, frost, ember, tide.");
    if(window.LEVIATHAN.seaBattleReady&&window.LEVIATHAN.seaBattleReady())
      undertakings.push("Sail <b>open water</b> with Odessa as your ally — the listening dark has boarders, and the Knife sails your weather.");
    if(window.LEVIATHAN.ladderActive&&window.LEVIATHAN.ladderActive())
      undertakings.push("<b>Seasonal Ladder</b> in progress: "+num("#ladderCatches")+" / 5 catches, "+
        num("#ladderScore")+" / "+window.LEVIATHAN.ladderSeason().target+" vs "+
        window.LEVIATHAN.ladderSeason().rival+". Rarity scores.");
    else undertakings.push("Climb the <b>Seasonal Fishing Ladder</b> — four seasons, four rival fishers (Pell, Bryn, Rhea, Sister Lowtide), five catches a rung, at Pell's pier, Bryn's shack, or Rhea's dock.");
    if(leave2Done<5)undertakings.push("Take <b>second-chapter shore leave</b> with the crew ("+leave2Done+
      " / 5) — castle garden, portal ring, courtyard, shrine stones. Chapter one first.");
    if(window.LEVIATHAN.deepChordReady&&window.LEVIATHAN.deepChordReady())
      undertakings.push("Return to the <b>Listening Deep</b> through the Hollow Crown and hear the chord whole.");
    if(labels.length>1){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
    ["Queen Alis Vaelmere","Ser Briony Hart","Maud Fenwick","Rhea Salt","Nico Fenwick"].forEach(function(folk){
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
    if(flag("brionyJoined"))bits.push("Ser Briony Hart announces the crew — five berths.");
    if(window.LEVIATHAN.ladderActive&&window.LEVIATHAN.ladderActive())
      bits.push("Ladder: "+num("#ladderCatches")+"/5 catches, "+num("#ladderScore")+" / "+
        window.LEVIATHAN.ladderSeason().target+" vs "+window.LEVIATHAN.ladderSeason().rival+".");
    else if(num("#ladderBest")>0)
      bits.push("Ladder best: "+num("#ladderBest")+" points, "+
        (window.LEVIATHAN.ladderRung?window.LEVIATHAN.ladderRung():0)+" seasons beaten.");
    if(flag("seaBattleDone"))bits.push("Odessa Rusk fought boarders on your deck. Two crews, one deck.");
    if(flag("deepChord"))bits.push("The listening chord is whole.");
    if(bits.length){
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};
var _updateHUD6=updateHUD;
updateHUD=function(){
  _updateHUD6();
  var bl=$("buffLabel");
  if(bl&&window.LEVIATHAN.ladderActive&&window.LEVIATHAN.ladderActive())
    bl.textContent=(bl.textContent?bl.textContent+" · ":"")+
      "Ladder "+num("#ladderCatches")+"/5 · "+num("#ladderScore")+" / "+
      window.LEVIATHAN.ladderSeason().target+" vs "+window.LEVIATHAN.ladderSeason().rival;
};

/* Odessa answers the Herald too, not only the older Wardens */
var ally6=null,ally6CooldownUntil=0,ally6SummonedFor={};
function heraldNear6(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="drownedherald"||e.map!==P.map||e.hp<=0||!flag("bannersDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa6=window.LEVIATHAN.summonOdessa;
function summonOdessa6(){
  var boss=heraldNear6();
  if(!boss||!flag("rivalAlly"))return _summonOdessa6();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally6){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally6SummonedFor.drownedherald||performance.now()<ally6CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally6SummonedFor.drownedherald=true;
  ally6CooldownUntil=performance.now()+90000;
  var odessa=npcs.filter(function(n){return n.name==="Odessa Rusk"})[0];
  ally6={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally6.x,ally6.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,38+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Herald. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
window.LEVIATHAN.summonOdessa=summonOdessa6;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&heraldNear6()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa6();
  }
},true);
var _ensureHUD6c=ensureHUD;
ensureHUD=function(){
  _ensureHUD6c();
  var b=$("allyBtn");
  if(b&&!b.dataset.heraldHook){
    b.dataset.heraldHook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&heraldNear6()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa6();
      }
    },true);
  }
};
var _updatePlayer6c=updatePlayer;
updatePlayer=function(dt){
  _updatePlayer6c(dt);
  if(!ally6)return;
  ally6.t-=dt;ally6.shotCd-=dt;ally6.walkPh+=dt*4;
  if(ally6.t<=0||P.mode!=="foot"){
    spawnBurst(ally6.x,ally6.y-.8,"#c83a4a",30,2.6,.9,.09,-1.4);
    toast("The Knife dwindles astern","Odessa salutes with a cutlass. “Next Warden, Gullwing.”");
    ally6=null;updateHUD();
    return;
  }
  var tx=P.x+1.7,ty=P.y+.7;
  var dx=tx-ally6.x,dy=ty-ally6.y,d=Math.sqrt(dx*dx+dy*dy);
  ally6.moving=false;
  if(d>13){ally6.x=tx;ally6.y=ty;d=0}
  if(d>.6){
    var sp=clamp(d*2.6,2.4,8.2);
    moveEntity(ally6,dx/d*sp*dt,dy/d*sp*dt,.3,P.map);
    ally6.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    ally6.moving=true;ally6.walkPh+=dt*sp*2.3;
  }
  var target=null,bd=11.5;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dd=dist(ally6.x,ally6.y,e.x,e.y);
    if(dd<bd){bd=dd;target=e}
  });
  if(target){
    ally6.dir=Math.abs(target.x-ally6.x)>Math.abs(target.y-ally6.y)?
      (target.x>ally6.x?"right":"left"):(target.y>ally6.y?"down":"up");
    if(ally6.shotCd<=0){
      ally6.shotCd=1.7;
      spawnProjectile(ally6.x,ally6.y-.8,target.x,target.y-.4,"pebble",
        Math.round(rand(14,20))+P.lv,1.2,true);
      noiseSfx(.1,.05,1500);tone(880,.18,"triangle",.045,660);
    }
  }
};
window.LEVIATHAN.ally6State=function(){return ally6};

/* ---------- drawing: Vaelmere, the Court, the deck, the ladder ---------- */
function drawBanner(b,t){
  var x=b.x*TILE,y=b.y*TILE;
  var step=num("#bannerSeq");
  var order=["storm","frost","ember","tide"].indexOf(b.id);
  var done=flag("bannersDone")||order<step;
  ell(x,y+8,20,6,"rgba(0,0,0,.4)");
  R(x-3,y-58,6,64,"#5e4a3a");
  R(x-13,y-6,26,8,"#6e5a44");
  var wave=Math.sin(t*2.6+b.x)*3;
  ctx.fillStyle=done?b.color:"#8a94a2";
  ctx.beginPath();
  ctx.moveTo(x+3,y-56);
  ctx.quadraticCurveTo(x+20,y-52+wave,x+30,y-44+wave);
  ctx.quadraticCurveTo(x+18,y-38+wave,x+3,y-34);
  ctx.closePath();ctx.fill();
  circ(x,y-58,5,done?b.color:"#c8d4de");
  circ(x,y-58,2.2,"#ffffff");
  var g=ctx.createRadialGradient(x,y-46,2,x,y-46,done?56:34);
  g.addColorStop(0,b.color);g.addColorStop(1,"rgba(255,255,255,0)");
  ctx.globalAlpha=done?.5:.26;ctx.fillStyle=g;
  ctx.beginPath();ctx.arc(x,y-46,done?56:34,0,6.283);ctx.fill();ctx.globalAlpha=1;
  if(dist(b.x,b.y,P.x,P.y)<9){
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    var label=b.id+" banner"+(done?" · true":"");
    ctx.strokeText(label,x,y-72);
    ctx.fillStyle="#fff3d0";ctx.fillText(label,x,y-72);
  }
}
function drawLadderBoard(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#5e3a4a");
  R(bx-20,by-54,40,24,"#f2e4c8");
  ctx.strokeStyle="#a83a5e";ctx.lineWidth=2.4;
  for(var i=0;i<4;i++){
    ctx.beginPath();ctx.moveTo(bx-14,by-48+i*5);ctx.lineTo(bx+14,by-48+i*5);ctx.stroke();
  }
  circ(bx+10,by-48-(window.LEVIATHAN.ladderRung?Math.min(3,window.LEVIATHAN.ladderRung()):0)*5,3,"#f2c85a");
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e4630";ctx.fillText("LADDER",bx,by-30);
  if(window.LEVIATHAN.ladderActive&&window.LEVIATHAN.ladderActive()){
    var g=ctx.createRadialGradient(bx,by-42,2,bx,by-42,44);
    g.addColorStop(0,"rgba(242,200,90,.55)");g.addColorStop(1,"rgba(242,200,90,0)");
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(bx,by-42,44,0,6.283);ctx.fill();
  }
}
function drawGardenFire(x,y,t){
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
var _render6=render;
render=function(t){
  _render6(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness6();
  if(P.map==="world"){
    if(dist(P.x,P.y,24,112)<42||dist(ship.x,ship.y,24,112)<42){
      var tintA=1-dark*.65;
      for(var gy=104;gy<121;gy++)for(var gx=11;gx<38;gx++){
        var ex=(gx+.5-24)/13.5,ey=(gy+.5-112)/8.2;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*3,gy*7)>.45)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(232,200,220,"+(.4*tintA).toFixed(3)+")");
      }
      ell(28.5*TILE,117.3*TILE,2.2*TILE,1.2*TILE,"rgba(140,200,238,.8)");
      ell(28.5*TILE,117.3*TILE,1.4*TILE,.75*TILE,"rgba(220,244,255,.85)");
      TREES.forEach(function(tr){
        if(!tr.castle)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx,ty-52*tr.s,19*tr.s,9*tr.s,"rgba(168,58,94,"+(.55*tintA).toFixed(3)+")");
      });
      ROCKS.forEach(function(r){
        if(!r.castle)return;
        var rx=(r.x+.5)*TILE,ry=(r.y+1)*TILE;
        ctx.fillStyle="#6e5a6a";ctx.beginPath();
        ctx.moveTo(rx-13*r.s,ry);ctx.lineTo(rx+3*r.s,ry-40*r.s);ctx.lineTo(rx+13*r.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(242,200,90,.9)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+3*r.s,ry-40*r.s);ctx.lineTo(rx+5*r.s,ry-14*r.s);ctx.stroke();
      });
      /* castle towers and banners over the roofs */
      [[19.5,103],[28.5,103]].forEach(function(tw,ti){
        var tx2=tw[0]*TILE,ty2=tw[1]*TILE;
        R(tx2-18,ty2-58,36,86,"#efe2cc");
        R(tx2-18,ty2-58,10,86,"rgba(122,58,94,.3)");
        ctx.fillStyle="#7a3a5e";ctx.beginPath();
        ctx.moveTo(tx2-24,ty2-56);ctx.lineTo(tx2,ty2-104);ctx.lineTo(tx2+24,ty2-56);
        ctx.closePath();ctx.fill();
        R(tx2-2,ty2-128,4,26,"#5e4a3a");
        var wave=Math.sin(t*2.8+ti*2)*3;
        ctx.fillStyle=ti?"#f2c85a":"#a83a5e";ctx.beginPath();
        ctx.moveTo(tx2+2,ty2-128);
        ctx.quadraticCurveTo(tx2+18,ty2-124+wave,tx2+28,ty2-116+wave);
        ctx.quadraticCurveTo(tx2+16,ty2-110+wave,tx2+2,ty2-106);
        ctx.closePath();ctx.fill();
        R(tx2-7,ty2-42,14,20,"#6e4a2c");R(tx2-4,ty2-39,8,14,"#ffe9a8");
      });
      drawDoorArch(t,24.5,118.4);
      drawGardenFire(26.5,113.5,t);
      /* vaelberry garden */
      [[27,114],[28,115],[27,116]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#4a7a5e");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#a83a5e");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#c85a7a");
      });
      /* banner bunting over the courtyard */
      ctx.strokeStyle="rgba(255,248,230,.8)";ctx.lineWidth=1.6;
      for(var bi=0;bi<3;bi++){
        var bx0=(20+bi*4)*TILE,by0=(109.4+Math.sin(t*1.4+bi)*.08)*TILE;
        ctx.beginPath();ctx.moveTo(bx0,by0);
        ctx.quadraticCurveTo(bx0+2*TILE,by0+16,bx0+4*TILE,by0);ctx.stroke();
        for(var bj=0;bj<4;bj++){
          ctx.fillStyle=["#6ab8f2","#b8f2ff","#f28a4a","#3aa8d8"][(bi+bj)%4];
          var fx=bx0+(bj+.5)*TILE,fy=by0+10+Math.sin((bj+.5)/4*Math.PI)*6;
          ctx.beginPath();ctx.moveTo(fx-8,fy);ctx.lineTo(fx+8,fy);ctx.lineTo(fx,fy+14);
          ctx.closePath();ctx.fill();
        }
      }
    }
    if(dist(P.x,P.y,65.5,58.5)<30)0;
    if(dist(P.x,P.y,116.5,113.5)<30)drawLadderBoard(116.5,113.5,t);
    if(dist(P.x,P.y,35.5,109.5)<30)drawLadderBoard(35.5,109.5,t);
    if(window.LEVIATHAN.shoreLeave2){
      window.LEVIATHAN.shoreLeave2.forEach(function(sl){
        if(flag("leave2_"+sl.id)||dist(sl.x,sl.y,P.x,P.y)>26)return;
        var lx=sl.x*TILE,ly=sl.y*TILE-18+Math.sin(t*2.4+sl.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(242,200,90,.65)");g.addColorStop(1,"rgba(242,200,90,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#ffe9a8");
      });
    }
  }else if(P.map==="court"){
    if(window.LEVIATHAN.banners)
      window.LEVIATHAN.banners.forEach(function(b){drawBanner(b,t)});
    var nova=window.LEVIATHAN.heraldNovaState?window.LEVIATHAN.heraldNovaState():null;
    if(nova&&nova.phase==="warn"){
      var nx=nova.x*TILE,ny=nova.y*TILE;
      ctx.strokeStyle="rgba(242,200,90,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(nx,ny,1.9*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(242,200,90,.26)";
      ctx.beginPath();ctx.arc(nx,ny,1.9*TILE,0,6.283);ctx.fill();
      ctx.strokeStyle="rgba(255,255,255,.9)";ctx.lineWidth=2.4;
      ctx.beginPath();ctx.moveTo(nx,ny-120);
      ctx.lineTo(nx-12,ny-66);ctx.lineTo(nx+4,ny-66);ctx.lineTo(nx-8,ny-8);
      ctx.stroke();
    }
  }else if(P.map==="deck"){
    /* sea around the hull, rails, mast, cannon, lanterns */
    ctx.fillStyle="rgba(42,122,184,.9)";
    ctx.fillRect(0,0,38*TILE,3*TILE);ctx.fillRect(0,21*TILE,38*TILE,3*TILE);
    ctx.fillRect(0,0,3*TILE,24*TILE);ctx.fillRect(35*TILE,0,3*TILE,24*TILE);
    ctx.strokeStyle="rgba(190,230,255,.6)";ctx.lineWidth=2.4;ctx.lineCap="round";
    for(var wi=0;wi<26;wi++){
      var wx2=1+((hash2(wi,43)*36+t*(1.6+hash2(43,wi)))%36);
      var wy2=wi%2?1.4+hash2(wi,47)*1.2:21.4+hash2(wi,47)*1.2;
      ctx.beginPath();
      ctx.moveTo(wx2*TILE,wy2*TILE);
      ctx.quadraticCurveTo((wx2+.8)*TILE,(wy2-.18)*TILE,(wx2+1.6)*TILE,wy2*TILE);
      ctx.stroke();
    }
    ctx.strokeStyle="#5e4630";ctx.lineWidth=7;
    ctx.strokeRect(3*TILE,3*TILE,32*TILE,18*TILE);
    ctx.strokeStyle="rgba(242,205,114,.85)";ctx.lineWidth=2.4;
    ctx.strokeRect(3.25*TILE,3.25*TILE,31.5*TILE,17.5*TILE);
    /* deck planks */
    ctx.strokeStyle="rgba(94,70,48,.4)";ctx.lineWidth=2;
    for(var pi=4;pi<35;pi+=2){
      ctx.beginPath();ctx.moveTo(pi*TILE,3*TILE);ctx.lineTo(pi*TILE,21*TILE);ctx.stroke();
    }
    /* mast and sail */
    var mx2=18.5*TILE,my2=11.5*TILE;
    R(mx2-4,my2-150,8,170,"#5e4630");
    ctx.fillStyle="rgba(255,246,224,.94)";ctx.beginPath();
    ctx.moveTo(mx2+5,my2-142);
    ctx.quadraticCurveTo(mx2+74,my2-104+Math.sin(t*1.8)*4,mx2+5,my2-58);
    ctx.closePath();ctx.fill();
    ctx.fillStyle="#c83a4a";ctx.beginPath();
    ctx.moveTo(mx2+5,my2-112);
    ctx.quadraticCurveTo(mx2+48,my2-92,mx2+5,my2-72);
    ctx.closePath();ctx.fill();
    circ(mx2,my2-156,6,"#ffe9a8");
    /* cannon amidships */
    var cx2=18.5*TILE,cy2=13.5*TILE;
    ell(cx2,cy2+8,30,8,"rgba(10,40,70,.35)");
    R(cx2-8,cy2-26,52,15,"#3a3a44");
    R(cx2+34,cy2-29,12,21,"#2a2a34");
    circ(cx2-12,cy2+2,11,"#6e4a2c");circ(cx2+14,cy2+2,11,"#6e4a2c");
    circ(cx2-12,cy2+2,4,"#c8983a");circ(cx2+14,cy2+2,4,"#c8983a");
    ctx.font="800 11px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.4;
    ctx.strokeText("CANNON · E",cx2,cy2-40);
    ctx.fillStyle="#fff3d0";ctx.fillText("CANNON · E",cx2,cy2-40);
    /* the Polite Knife alongside, north rail */
    var kx=24*TILE,ky=1.2*TILE+Math.sin(t*1.3+2)*2.2;
    ctx.save();ctx.translate(kx,ky);ctx.rotate(Math.PI/2);
    ell(0,16,30,10,"rgba(10,50,80,.35)");
    ctx.fillStyle="#2a2a34";ctx.beginPath();
    ctx.moveTo(-17,26);ctx.quadraticCurveTo(-20,-6,0,-40);
    ctx.quadraticCurveTo(20,-6,17,26);ctx.quadraticCurveTo(0,34,-17,26);
    ctx.closePath();ctx.fill();
    ctx.fillStyle="#c83a4a";ctx.beginPath();
    ctx.moveTo(0,-30);ctx.lineTo(0,4);ctx.lineTo(-16,3);ctx.closePath();ctx.fill();
    R(-2,-38,4,58,"#5e4630");circ(0,-40,4.4,"#ffe9a8");
    ctx.restore();
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("the Polite Knife",kx,ky-34);
    ctx.fillStyle="#ffd8de";ctx.fillText("the Polite Knife",kx,ky-34);
  }
  /* Briony, in the dungeons and on deck */
  if(P.map!=="world"&&flag("brionyJoined")&&P.mode==="foot"){
    var bn=npcs.filter(function(n){return n.name==="Ser Briony Hart"})[0];
    if(bn)drawPerson(bn.x,bn.y,bn.look,bn.dir,bn.walkPh,bn.moving,
      {lantern:true,satchel:true});
  }
  /* Odessa, on deck */
  var sb=window.LEVIATHAN.seaBattleState?window.LEVIATHAN.seaBattleState():null;
  if(sb&&sb.odessa&&P.map==="deck"&&P.mode==="foot"){
    drawPerson(sb.odessa.x,sb.odessa.y,sb.odessa.look,sb.odessa.dir,
      sb.odessa.walkPh,sb.odessa.moving,{lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",sb.odessa.x*TILE,(sb.odessa.y-2.1)*TILE);
    ctx.fillStyle="#ffd8de";ctx.fillText("Odessa Rusk",sb.odessa.x*TILE,(sb.odessa.y-2.1)*TILE);
  }
  if(ally6&&P.mode==="foot"){
    drawPerson(ally6.x,ally6.y,ally6.look,ally6.dir,ally6.walkPh,ally6.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally6.x*TILE,(ally6.y-2.1)*TILE);
    ctx.fillStyle="#ffd8de";ctx.fillText("Odessa Rusk",ally6.x*TILE,(ally6.y-2.1)*TILE);
  }
};
/* court and deck on the foe sprites */
var _drawTideclamp6=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp6(e,t);
  if(e.kind!=="courtclamp"&&e.kind!=="heraldbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.fillStyle="#a83a5e";ctx.beginPath();
  ctx.moveTo(x,y-44*s);ctx.lineTo(x+20*s,y-36*s);ctx.lineTo(x,y-28*s);
  ctx.closePath();ctx.fill();
  R(x-2*s,y-46*s,4*s,20*s,"#5e4a3a");
  circ(x-10*s,y-30*s,3*s,"#f2c85a");circ(x+12*s,y-27*s,2.6*s,"#f2c85a");
};
var _drawWraith6=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="drownedherald"||e.kind==="deckcaptain"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.8,1.8);ctx.translate(-wx,-wy);
    _drawWraith6(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    var col=e.kind==="drownedherald"?"#f2c85a":"#6fd8e8";
    ctx.strokeStyle=col;ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,36,0,6.283);ctx.stroke();
    /* a little crown of light */
    ctx.fillStyle=col;ctx.beginPath();
    ctx.moveTo(x-16,y-78);ctx.lineTo(x-16,y-94);ctx.lineTo(x-6,y-84);
    ctx.lineTo(x,y-98);ctx.lineTo(x+6,y-84);ctx.lineTo(x+16,y-94);
    ctx.lineTo(x+16,y-78);ctx.closePath();ctx.fill();
    circ(x,y-60,7,col);circ(x,y-60,3.4,"#ffffff");
    return;
  }
  _drawWraith6(e,t);
  if(e.kind!=="bannerwraith"&&e.kind!=="boarder")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  var col2=e.kind==="bannerwraith"?"#a83a5e":"#6fd8e8";
  ctx.fillStyle=col2;ctx.beginPath();
  ctx.moveTo(ax,ay-40*s);ctx.lineTo(ax+18*s,ay-33*s);ctx.lineTo(ax,ay-26*s);
  ctx.closePath();ctx.fill();
  ell(ax,ay-8*s,16*s,7*s,"rgba(90,40,70,.45)");
};
window.LEVIATHAN.version="wick-expansion-6";
})();
