/* Leviathan game script 021 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion V, continued — Galehaven dialogue, the chart, menu,
   journal, the tick, and drawing the storm */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff5(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function hasOrb5(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness5(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}

/* ---------- Galehaven dialogue, Odessa's alliance, Tomas's bench ---------- */
var _talkTo5=talkTo;
talkTo=function(n){
  var name=n.name;
  function face(){
    var dx=P.x-n.x,dy=P.y-n.y;
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.wait=Math.max(n.wait,2.5);
    P.q.talk[name]=(P.q.talk[name]||0)+1;
    return P.q.talk[name];
  }
  if(name==="Sanna Vey"||name==="Petter Lund"||name==="Bryn Hallow"||name==="Lio Vey"){
    var count=face();
    if(name==="Sanna Vey"){
      if(count===1){
        scene([
          {who:"Sanna Vey",text:n.lines[0]},
          {who:"Sanna Vey",text:n.lines[1],choice:[
            {label:"“Dawn east, aurora north, deep south, hearth west.”",
             effect:function(){aff5(name,2);return["“Word perfect.” She shakes out a stormweave sail and the loft smells of rain. “Turn each vane to its point, captain. The reliquary — and whatever stands up with it — will know you meant it.”"]}},
            {label:"“Stormweave sails. Tomas will have opinions.”",
             effect:function(){aff5(name,1);return["“Tomas Vane has opinions the way the sea has water.” She grins. “His fitting bench can hang my canvas on your Gullwing, captain. Faster, and twice as handsome. Slightly less argumentative crew, mind.”"]}},
            {label:"Maren: “She charts weather. I chart dark. Deal?”",
             effect:function(){aff5(name,2);aff5("Maren Quill",1);return["“Deal.” Sanna shakes Maren's hand, then Wren's, then yours — a treaty in three parts. “Shore-keepers, captain. We collect each other.”"]}}]}],
          function(){openShop("sanna")});
      }else{
        showDialogue("Sanna Vey — Storm-warden & sailmaker · Galehaven",
          flag("vanesDone")?["You pointed them true — dawn east, aurora north, deep south, hearth west. The Stormglass rings with rain in it, and now it's yours to keep in tune.",
            "Canvas, coats, and charms, captain. Everything here has survived weather with opinions."]:
          ["Dawn east, aurora north, deep south, hearth west. The vanes are waiting, captain — and so is whatever stands up with them.",
           "Canvas, coats, and charms in the loft. Trade fair, sail interestingly."],
          function(){openShop("sanna")});
      }
    }else if(name==="Petter Lund"){
      showDialogue("Petter Lund — Innkeeper · The Squall & Kettle",n.lines,
        function(){openShop("squall")});
    }else if(name==="Bryn Hallow"){
      showDialogue("Bryn Hallow — Fisher · Galehaven dock",
        num("#tournBest")>0?["Tournament board says your best is "+num("#tournBest")+" points, captain, and the gulls have opinions about every one of them. Enter again — rarity is out there.",
          "Stormfin off this dock, gloomfish after dark, golden gullfish if the weather loves you. Strike quick, whatever the hour."]:
        n.lines,function(){openShop("bryn")});
    }else{
      if(count===1){
        scene([
          {who:"Lio Vey",text:n.lines[0]},
          {who:"Lio Vey",text:n.lines[1],choice:[
            {label:"“Sing me the vane rhyme, kite-runner.”",
             effect:function(){aff5(name,2);return["“Dawn east, aurora north, deep south, hearth west!” It scans like a kite string in a gale. “Turn them true and the reliquary opens. And something stands up. I mentioned that part, right?”"]}},
            {label:"“Can a kite reach the sky-island?”",
             effect:function(){aff5(name,1);return["“Tried. Twice. The wind up there has a schedule and opinions.” He squints east at the ring. “You have to step through, captain. The sky holds you. Mostly.”"]}},
            {label:"Wren: “He's right about the standing up part.”",
             effect:function(){aff5(name,1);aff5("Wren Halloway",1);return["Lio points at Wren with both hands. “SEE? Crew of the Gullwing agrees with me. Aunt Sanna owes me a stormplum.”"]}}]}]);
      }else{
        showDialogue("Lio Vey — Kite-runner · Galehaven",
          ["Dawn east, aurora north, deep south, hearth west. I sing it to the kites, captain. They sing it back in weather.",
           flag("tempestBoss")?"You silenced the Warden and the sky stayed up. The kites noticed. I noticed. Aunt Sanna pretended not to.":"When all four vanes point true, something up there stands up. Eat before the dungeon. Juna's rule travels."]);
      }
    }
    return;
  }
  if(name==="Odessa Rusk"&&window.LEVIATHAN.rivalStage&&
     window.LEVIATHAN.rivalStage()>=5&&!flag("rivalAlly")){
    face();
    scene([
      {who:"Captain Odessa Rusk",text:"Kilnwatch dock, the Polite Knife moored astern, and a captain who chose duels and bragging over treaties. “Gullwing. Still rivals, then — the good kind. Unless the chart has a new word in it after all?”",choice:[
        {label:"“Allies, Odessa. Sail my weather — even into boss fights.”",
         effect:function(){aff5(name,3);setFlag("rivalAlly");gainXp(24,P.x,P.y);
           return["A long silence, then lanterns unhooding like eyes opening. “Allies, then. When a Warden stands up, press H and the Knife's captain comes over your rail. Once per Warden, Gullwing — manners impeccable, cutlass otherwise.”"]}},
        {label:"“Rivals. The good kind. Race you to the storm shore.”",
         effect:function(){aff5(name,1);return["“The good kind.” She raises her mug to the mountain and the blank part of the chart. “Galehaven, Gullwing, when the Ember Warden's silent. Bring that crew — and eat first.”"]}}]}],
      function(){updateObjective()});
    return;
  }
  if(name==="Odessa Rusk"&&flag("rivalAlly")&&!flag("odessaSummonHint")&&
     window.LEVIATHAN.rivalStage&&window.LEVIATHAN.rivalStage()>=5){
    face();setFlag("odessaSummonHint");
    showDialogue("Captain Odessa Rusk — the Polite Knife",[
      "Allies, Gullwing. Two ships, one chart — and one more arrangement, since Wardens keep standing up in your weather.",
      "In a boss fight, press H — or the KNIFE button — and I come over your rail: a cutlass volley, a held shoulder, twenty seconds of impeccable violence. Once per Warden. Then I need my own weather back.",
      "Eat before the dungeon, captain. Juna's rule. It's a good rule."]);
    return;
  }
  if(name==="Tomas Vane"&&shipAtHarbor()&&P.shipTier>=1&&
     !flag("customHint")&&!(P.hasHeart&&!P.heartDelivered)){
    face();setFlag("customHint");
    scene([
      {who:"Tomas Vane",text:"Captain. Refit's one thing — lanterns, tanks, engine, the water they open. But a ship should also look like her crew. Fitting bench, east end: hull, sail, and lantern options, each with a price and a tradeoff you'll feel."},
      {who:"Tomas Vane",text:"Ironwood plating or a swift keel. Stormweave or Polite-Knife crimson. Aurora glass or ember glass. Buy once, swap free, with the Gullwing moored here in Gulvane. MENU → CREW & SHIP lists them — or use the bench by the Steamworks door.",choice:[
        {label:"“Show me the bench, Tomas.”",
         effect:function(){aff5(name,1);return["“Knew you'd ask.” He is already pretending not to hover. “Hull, sail, lantern, captain. Make her yours.”"]}},
        {label:"“She's handsome as she is.”",
         effect:function(){aff5(name,1);return["“She is.” Tomas pats the boiler like a dog. “Bench will wait. Ships notice a crew, captain — and a crew's colors most of all.”"]}}]}],
      function(){openMenu("crew")});
    return;
  }
  _talkTo5(n);
};

/* ---------- objective, location, chart ---------- */
var _updateObjective5=updateObjective;
updateObjective=function(){
  _updateObjective5();
  if(P.map==="sky"&&!flag("vanesDone")){
    var trueCount=window.LEVIATHAN.vanes?window.LEVIATHAN.vanes.filter(function(v){
      return window.LEVIATHAN.vaneDir(v)===v.sol}).length:0;
    setObjective("The <b>Stormspire Isles</b>: turn the four vanes true — <b>dawn east, aurora north, deep south, hearth west</b> ("+trueCount+" / 4).");
  }
  else if(P.map==="sky"&&flag("vanesDone")&&!flag("tempestBoss"))
    setObjective("The <b>Tempest Warden</b> is awake. Point true, captain — together. Combo <b>G</b>"+(flag("rivalAlly")?", and Odessa answers with <b>H</b>":"")+". Mind the lightning.");
  else if(window.LEVIATHAN.tournActive&&window.LEVIATHAN.tournActive()&&P.map==="world")
    setObjective("<b>Harbor Fishing Tournament:</b> "+num("#tournCatches")+" / 5 catches, <b>"+num("#tournScore")+" points</b>. Rarity scores — choose your waters wisely.");
  else if(flag("stormVisited")&&!flag("vanesDone"))
    setObjective("<b>Galehaven:</b> sail loft, inn, and fish shack for gear and grub, then the <b>portal ring</b> east — dawn east, aurora north, deep south, hearth west. Eat before the dungeon.");
  else if(flag("tempestBoss"))
    setObjective("The <b>Tempest Warden</b> is silent and the storm gives back its treasures. Cold, warm, and storm shores charted — sail on, captain. Press <b>C</b> for the great chart.");
  else if(flag("kilnBoss")&&!flag("stormVisited"))
    setObjective("The currents argue a channel open: <b>Galehaven</b> on the <b>Tempest Reach</b> lies south-southeast, past Frostmere. Press <b>C</b> for the great chart.");
};
var _updatePrompt5=updatePrompt;
updatePrompt=function(){
  _updatePrompt5();
  var label=null;
  if(P.map==="sky")label="The Stormspire Isles";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,124,116)<15)
    label=dist(P.x,P.y,123,115)<8?"Galehaven":"Tempest Reach";
  else if(P.map==="world"&&P.mode==="sail"&&ship.y>104&&ship.x>100)label="The Storm Current";
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};
if(window.LEVIATHAN.chartDests){
  window.LEVIATHAN.chartDests.push(
    {id:"galehaven",name:"Galehaven",x:124,y:116,rx:12,ry:6.8,color:"#7ab8e8",
     known:function(){return !!P.q.scenes.kilnBoss||!!P.q.scenes.stormVisited},
     visited:function(){return !!P.q.scenes.stormVisited},
     gate:"Storm current — after the Ember Warden",
     desc:"Galehaven on the Tempest Reach, south-southeast past Frostmere: sail loft, inn, fish shack, and a portal ring to the sky-island Stormspire."});
}

/* ---------- menu: customization in CREW, the new voyage in the journal ---------- */
var _renderMenu5=renderMenu;
renderMenu=function(){
  _renderMenu5();
  var body=$("tabBody");if(!body)return;
  if(menuTab==="crew"&&window.LEVIATHAN.custom){
    var div=document.createElement("div");
    var html='<div class="slotlabel">Gullwing customization — fitted at Vane Steamworks, Gulvane</div>';
    html+='<p class="flavor" style="margin:0 0 8px">'
      +(shipAtHarbor()
        ?"The Gullwing is moored in Gulvane and Tomas is pretending not to hover. Buy an option once, swap free forever — every choice is a tradeoff the crew can feel, and you'll see it on her."
        :"Fitting needs the ship herself: she's "+shipLocation().toLowerCase()+". Bring her home to Gulvane Harbor and Tomas will fit hull, sail, and lantern options at the Steamworks bench.")
      +'</p>';
    Object.keys(window.LEVIATHAN.custom).forEach(function(cat){
      var group=window.LEVIATHAN.custom[cat];
      html+='<div class="slotlabel">'+group.label+'</div>';
      group.options.forEach(function(o,idx){
        var owned=idx===0||flag("own_"+cat+"_"+idx);
        var sel=window.LEVIATHAN.customSel(cat)===idx;
        var cant=!shipAtHarbor()||(!owned&&P.gold<o.price);
        html+='<div class="row"><div class="icon">'+iconSVG(cat==="lantern"?"moon":cat==="sail"?"ship":"armor",o.color)+'</div>'
          +'<div class="grow"><div class="nm">'+o.name
          +' <span style="color:#a8dcf5;font-size:12px">'+(owned?(sel?"· fitted":"· owned"):"· ◆"+o.price)+'</span></div>'
          +'<div class="ds">'+o.desc+'</div></div>'
          +'<button class="rowbtn'+(sel?" equipped":"")+'" data-custom="'+cat+":"+idx+'" '
          +((sel||cant)?"disabled":"")+'>'+(sel?"FITTED":owned?"FIT":"BUY & FIT")+'</button></div>';
      });
    });
    var t=window.LEVIATHAN.customTotals();
    html+='<p class="flavor">Current trim: '+(t.atk?"ATK "+(t.atk>0?"+":"")+t.atk+" · ":"")
      +(t.def?"DEF "+(t.def>0?"+":"")+t.def+" · ":"")
      +(t.maxHp?"Max HP "+(t.maxHp>0?"+":"")+t.maxHp+" · ":"")
      +(t.maxMp?"Max MP "+(t.maxMp>0?"+":"")+t.maxMp+" · ":"")
      +"sailing "+(t.sail>0?"+":"")+Math.round(t.sail*100)+"%"
      +(flag("rivalAlly")?" · Odessa Rusk answers boss fights with <b>H</b>.":"")
      +'</p>';
    div.innerHTML=html;
    body.appendChild(div);
    div.querySelectorAll("[data-custom]").forEach(function(b){
      b.addEventListener("click",function(){
        var parts=b.dataset.custom.split(":");
        if(window.LEVIATHAN.fitCustom(parts[0],+parts[1]))renderMenu();
      });
    });
  }
  if(menuTab==="journal"){
    var labels=body.querySelectorAll(".slotlabel");
    var extra=[];
    if(flag("stormVisited"))extra.push("Made port at <b>Galehaven</b> on the Tempest Reach, under weather with opinions.");
    if(flag("enteredSky"))extra.push("Stepped through the ring to the <b>Stormspire Isles</b> — an island in the sky.");
    if(flag("vanesDone"))extra.push("Turned the <b>four vanes</b> true — dawn east, aurora north, deep south, hearth west.");
    if(flag("tempestBoss"))extra.push("Silenced the <b>Tempest Warden</b> above the clouds.");
    if(hasOrb5("tempest"))extra.push("Claimed the <b>Tempest Orb</b>, weather in a stone.");
    if(flag("customAny"))extra.push("Customized the <b>Gullwing</b> at Tomas's fitting bench — hull, sail, and lantern in the crew's colors.");
    if(num("#tournBest")>0)extra.push("Harbor Fishing Tournament: best <b>"+num("#tournBest")+" points</b>"+(num("#tournWins")?", "+num("#tournWins")+" title"+(num("#tournWins")>1?"s":""):"")+". The gulls keep score.");
    var leaveDone=window.LEVIATHAN.shoreLeave?window.LEVIATHAN.shoreLeave.filter(function(sl){
      return flag("leave_"+sl.id)}).length:0;
    if(leaveDone)extra.push("Took <b>shore leave</b> with the crew in "+leaveDone+" town"+(leaveDone>1?"s":"")+" — the voyage between dungeons is the point, too.");
    if(flag("odessaSummoned"))extra.push("<b>Captain Odessa Rusk</b> came over the rail in a boss fight. Allies, indeed.");
    if(extra.length&&labels.length>1){
      var anchor=labels[1],frag=document.createElement("div");
      frag.innerHTML=extra.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      while(frag.firstChild)anchor.parentNode.insertBefore(frag.firstChild,anchor);
    }
    var undertakings=[];
    if(!flag("customAny"))undertakings.push("Customize the <b>Gullwing</b> at Tomas's fitting bench in Gulvane — hull, sail, and lantern options, each a tradeoff, with her moored at the pier.");
    if(window.LEVIATHAN.tournActive&&window.LEVIATHAN.tournActive())
      undertakings.push("<b>Tournament</b> in progress: "+num("#tournCatches")+" / 5 catches, "+num("#tournScore")+" points. Rarity scores.");
    else undertakings.push("Enter the <b>Harbor Fishing Tournament</b> (◆50, five catches, points for rarity) at Pell's pier board or Bryn's Galehaven board.");
    var mastered=0,bestMeal=null,bestCount=0;
    ["grilledFin","perchChowder","eelSoup","koiSkewer","gloomSupper","captainsFeast","stormPie"].forEach(function(meal){
      var c=window.LEVIATHAN.cookCount?window.LEVIATHAN.cookCount(meal):0;
      if(c>bestCount){bestCount=c;bestMeal=meal}
      if(window.LEVIATHAN.masteryTier&&window.LEVIATHAN.masteryTier(meal)>0)mastered++;
    });
    undertakings.push(mastered?
      "<b>Recipe mastery:</b> "+mastered+" dish"+(mastered>1?"es":"")+" mastered to a tier (best: "+bestCount+" cooks). Stars ride the dish's name at any cook-fire.":
      "Cook the same dish <b>3 / 6 / 10 times</b> for recipe mastery — stronger buffs and extra portions. Eat before the dungeon.");
    if(leaveDone<9)undertakings.push("Take <b>shore leave</b> with the crew in towns ("+leaveDone+" / 9) — markets, shrines, foundries, springs. Regard is earned ashore, too.");
    undertakings.push(flag("rivalAlly")?
      "<b>Odessa Rusk</b> answers boss fights: press <b>H</b> when a Warden stands up. Once per Warden.":
      "Settle it with <b>Captain Odessa Rusk</b> at Kilnwatch dock — allies sail each other's weather, even into boss fights.");
    if(labels.length>1){
      var uAnchor=labels[2]||null,uFrag=document.createElement("div");
      uFrag.innerHTML=undertakings.map(function(s){
        return '<div class="heartRow"><span>'+s+'</span></div>'}).join("");
      if(uAnchor)while(uFrag.firstChild)uAnchor.parentNode.insertBefore(uFrag.firstChild,uAnchor);
    }
    ["Sanna Vey","Bryn Hallow","Lio Vey"].forEach(function(folk){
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
    if(flag("customAny")&&window.LEVIATHAN.customTotals){
      var t2=window.LEVIATHAN.customTotals();
      bits.push("Gullwing trim: sailing "+(t2.sail>0?"+":"")+Math.round(t2.sail*100)+"%"
        +(t2.atk?", ATK "+(t2.atk>0?"+":"")+t2.atk:"")
        +(t2.def?", DEF "+(t2.def>0?"+":"")+t2.def:"")+".");
    }
    if(window.LEVIATHAN.tournActive&&window.LEVIATHAN.tournActive())
      bits.push("Tournament: "+num("#tournCatches")+"/5 catches, "+num("#tournScore")+" points.");
    else if(num("#tournBest")>0)
      bits.push("Tournament best: "+num("#tournBest")+" points"+(num("#tournWins")?", "+num("#tournWins")+" title"+(num("#tournWins")>1?"s":""):"")+".");
    if(flag("rivalAlly"))bits.push("Odessa Rusk answers boss fights with <b>H</b>.");
    if(bits.length){
      sdiv.innerHTML='<p class="flavor">'+bits.join(" ")+'</p>';
      body.appendChild(sdiv);
    }
  }
};

/* ---------- the tick: announcements, the ally, meal names ---------- */
var tickAcc5=0,mealSig="";
var _updatePlayer5=updatePlayer;
updatePlayer=function(dt){
  _updatePlayer5(dt);
  if(!P.started)return;
  if(window.LEVIATHAN.tickAlly)window.LEVIATHAN.tickAlly(dt);
  tickAcc5+=dt;
  if(tickAcc5>=1){
    tickAcc5=0;
    updateHUD();
    var sig=["grilledFin","perchChowder","eelSoup","koiSkewer","gloomSupper",
      "captainsFeast","stormPie"].map(function(m){return num("#cook_"+m)}).join(",");
    if(sig!==mealSig){
      mealSig=sig;
      if(window.LEVIATHAN.updateMealNames)window.LEVIATHAN.updateMealNames();
    }
    if(flag("kilnBoss")&&!flag("stormVisited")&&!flag("stormAnnounced")&&
       P.map==="world"&&P.mode==="sail"&&!uiOpen){
      setFlag("stormAnnounced");
      scene([
        {who:P.q.tovaJoined?"Tova Renn":"Wren Halloway",text:P.q.tovaJoined?
          "Captain. Past Frostmere, south-southeast, the warm and cold currents have started arguing a channel open. Galehaven, on the Tempest Reach: sail loft, inn, fish shack, and a portal ring holding a piece of sky. I charted it from the braziers and the ash.":
          "Captain — past Frostmere, south-southeast, the currents argue and make weather. Whatever the Emberdeep did to the chart, there's a shore out there now: Galehaven, on the Tempest Reach."},
        {who:"Wren Halloway",text:"New shore, storm this time, and the great chart has a fresh margin. Press C and look, captain. Then let's go and fill it in — and eat before the dungeon. Juna's rule travels."}],
        function(){updateObjective()});
    }
  }
};

/* ---------- drawing: Galehaven, the sky isles, boards, the ally ---------- */
function drawVane(v,t){
  var x=v.x*TILE,y=v.y*TILE;
  var dir=window.LEVIATHAN.vaneDir?window.LEVIATHAN.vaneDir(v):0;
  var ang=[-Math.PI/2,0,Math.PI/2,Math.PI][dir];
  var done=flag("vanesDone")||dir===v.sol;
  ell(x,y+8,20,6,"rgba(20,50,80,.3)");
  R(x-3,y-52,6,58,"#5e6e7e");
  R(x-13,y-6,26,8,"#6e7a88");
  var px=x+Math.cos(ang)*30,py=y-46+Math.sin(ang)*30;
  ctx.strokeStyle=done?v.color:"#c8d4de";ctx.lineWidth=4;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(x-Math.cos(ang)*18,y-46-Math.sin(ang)*18);
  ctx.lineTo(px,py);ctx.stroke();
  ctx.fillStyle=v.color;ctx.beginPath();
  ctx.moveTo(px,py);
  ctx.lineTo(px-Math.cos(ang)*16-Math.sin(ang)*8,py-Math.sin(ang)*16+Math.cos(ang)*8);
  ctx.lineTo(px-Math.cos(ang)*16+Math.sin(ang)*8,py-Math.sin(ang)*16-Math.cos(ang)*8);
  ctx.closePath();ctx.fill();
  circ(x,y-46,6,done?v.color:"#eef4f8");
  circ(x,y-46,2.6,"#ffffff");
  var g=ctx.createRadialGradient(x,y-46,2,x,y-46,done?58:36);
  g.addColorStop(0,v.color);g.addColorStop(1,"rgba(255,255,255,0)");
  ctx.globalAlpha=done?.5:.28;ctx.fillStyle=g;
  ctx.beginPath();ctx.arc(x,y-46,done?58:36,0,6.283);ctx.fill();ctx.globalAlpha=1;
  if(dist(v.x,v.y,P.x,P.y)<9){
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    var label=v.id+" vane · "+["north","east","south","west"][dir];
    ctx.strokeText(label,x,y-66);
    ctx.fillStyle="#fff3d0";ctx.fillText(label,x,y-66);
  }
}
function drawTournBoard(x,y,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,18,5,"rgba(20,50,80,.3)");
  R(bx-3,by-30,6,36,"#6e4a2c");
  R(bx-24,by-58,48,32,"#7a5a3a");
  R(bx-20,by-54,40,24,"#f2e4c8");
  ctx.fillStyle="#4a6a9a";ctx.beginPath();
  ctx.moveTo(bx-14,by-42);ctx.quadraticCurveTo(bx-4,by-50,bx+8,by-44);
  ctx.quadraticCurveTo(bx+14,by-41,bx+8,by-38);
  ctx.quadraticCurveTo(bx-4,by-34,bx-14,by-42);ctx.fill();
  circ(bx+5,by-43,1.8,"#12314e");
  ctx.font="800 10px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
  ctx.fillStyle="#5e4630";ctx.fillText("TOURNAMENT",bx,by-30);
  if(window.LEVIATHAN.tournActive&&window.LEVIATHAN.tournActive()){
    var g=ctx.createRadialGradient(bx,by-42,2,bx,by-42,44);
    g.addColorStop(0,"rgba(242,205,114,.55)");g.addColorStop(1,"rgba(242,205,114,0)");
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(bx,by-42,44,0,6.283);ctx.fill();
  }
}
function drawPlazaFire(x,y,t){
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
var _render5=render;
render=function(t){
  _render5(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  var dark=darkness5();
  if(P.map==="world"){
    if(dist(P.x,P.y,124,116)<42||dist(ship.x,ship.y,124,116)<42){
      var tintA=1-dark*.65;
      for(var gy=110;gy<123;gy++)for(var gx=113;gx<136;gx++){
        var ex=(gx+.5-124)/12,ey=(gy+.5-116)/6.8;
        if(ex*ex+ey*ey>=1)continue;
        if(hash2(gx*3,gy*7)>.42)
          ell((gx+.5)*TILE,(gy+.62)*TILE,17,7,"rgba(190,214,238,"+(.45*tintA).toFixed(3)+")");
      }
      ell(129.5*TILE,120.3*TILE,2.3*TILE,1.25*TILE,"rgba(140,200,238,.8)");
      ell(129.5*TILE,120.3*TILE,1.5*TILE,.8*TILE,"rgba(220,244,255,.85)");
      TREES.forEach(function(tr){
        if(!tr.storm)return;
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        ell(tx+8,ty-54*tr.s,19*tr.s,8*tr.s,"rgba(150,190,220,"+(.7*tintA).toFixed(3)+")");
      });
      ROCKS.forEach(function(r){
        if(!r.storm)return;
        var rx=(r.x+.5)*TILE,ry=(r.y+1)*TILE;
        ctx.fillStyle="#54687e";ctx.beginPath();
        ctx.moveTo(rx-13*r.s,ry);ctx.lineTo(rx+4*r.s,ry-44*r.s);ctx.lineTo(rx+13*r.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(168,216,242,.9)";ctx.lineWidth=2.2;
        ctx.beginPath();ctx.moveTo(rx+4*r.s,ry-44*r.s);ctx.lineTo(rx+6*r.s,ry-16*r.s);ctx.stroke();
      });
      [[118,110,6],[126,110,6],[117,118,5]].forEach(function(b){
        R(b[0]*TILE,(b[1]+.4)*TILE,b[2]*TILE,6,"rgba(190,214,238,"+(.9*tintA).toFixed(3)+")");
      });
      drawPortal(132.5,115.5,t);
      drawPlazaFire(123.5,116.5,t);
      /* kite strings over the roofs */
      ctx.strokeStyle="rgba(255,248,230,.75)";ctx.lineWidth=1.6;
      for(var ki=0;ki<4;ki++){
        var kx=(118+ki*4+Math.sin(t*.9+ki*1.7)*1.2)*TILE;
        var ky=(108.6+Math.cos(t*.7+ki)*.5)*TILE;
        ctx.beginPath();ctx.moveTo(kx,ky+52);
        ctx.quadraticCurveTo(kx+16,ky+26,kx,ky);ctx.stroke();
        ctx.fillStyle=["#e0654f","#f2cd72","#7ab8e8","#8ad86a"][ki];
        ctx.beginPath();ctx.moveTo(kx,ky-13);ctx.lineTo(kx+10,ky);
        ctx.lineTo(kx,ky+15);ctx.lineTo(kx-10,ky);ctx.closePath();ctx.fill();
      }
      /* wind streaks, always */
      ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=2.4;ctx.lineCap="round";
      for(var wi=0;wi<26;wi++){
        var wx2=110+((hash2(wi,13)*30+t*(3.2+hash2(13,wi)*2))%30);
        var wy2=109+hash2(wi,19)*15+Math.sin(t*2+wi)*.3;
        ctx.beginPath();
        ctx.moveTo(wx2*TILE,wy2*TILE);
        ctx.quadraticCurveTo((wx2+.8)*TILE,(wy2-.18)*TILE,(wx2+1.6)*TILE,wy2*TILE);
        ctx.stroke();
      }
      /* plum garden */
      [[125,120],[126,121],[124,121]].forEach(function(p){
        circ((p[0]+.5)*TILE,(p[1]+.6)*TILE,8,"#4a7a5e");
        circ((p[0]+.35)*TILE,(p[1]+.5)*TILE,3,"#7a6ac8");
        circ((p[0]+.65)*TILE,(p[1]+.68)*TILE,3,"#9a8ae8");
      });
    }
    if(dist(P.x,P.y,66.5,60.5)<30)0;
    if(dist(P.x,P.y,114.5,113.5)<30)drawTournBoard(114.5,113.5,t);
    /* shore-leave lanterns: a warm light where the crew can rest */
    if(window.LEVIATHAN.shoreLeave){
      window.LEVIATHAN.shoreLeave.forEach(function(sl){
        if(flag("leave_"+sl.id)||dist(sl.x,sl.y,P.x,P.y)>26)return;
        var lx=sl.x*TILE,ly=sl.y*TILE-18+Math.sin(t*2.4+sl.x)*2;
        var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34);
        g.addColorStop(0,"rgba(255,214,130,.65)");g.addColorStop(1,"rgba(255,214,130,0)");
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,34,0,6.283);ctx.fill();
        circ(lx,ly,3.6,"#ffe9a8");
      });
    }
    /* fitting bench by the Steamworks door */
    if(dist(P.x,P.y,75.5,44.5)<26){
      var bx2=75.5*TILE,by2=44.5*TILE;
      ell(bx2,by2+8,30,7,"rgba(20,50,80,.3)");
      R(bx2-28,by2-12,56,10,"#8a6a4a");
      R(bx2-24,by2-2,7,14,"#6e5238");R(bx2+17,by2-2,7,14,"#6e5238");
      circ(bx2-16,by2-18,8,"#c83a4a");circ(bx2,by2-20,8,"#5a7aa8");
      circ(bx2+16,by2-18,8,"#8af5c8");
      ctx.font="800 11px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
      ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=3.4;
      ctx.strokeText("FITTING BENCH",bx2,by2-34);
      ctx.fillStyle="#fff3d0";ctx.fillText("FITTING BENCH",bx2,by2-34);
    }
  }else if(P.map==="sky"){
    /* clouds below and around the island */
    for(var ci=0;ci<34;ci++){
      var cx2=((hash2(ci,23)*52+t*(.55+hash2(23,ci)*.5))%52)-4;
      var cy2=hash2(ci,29)*34-1;
      var ex2=(cx2-22)/19,ey2=(cy2-16)/13;
      if(ex2*ex2+ey2*ey2<.72)continue;
      ell(cx2*TILE,cy2*TILE,(2.2+hash2(ci,31)*2.4)*TILE,20,"rgba(255,255,255,.82)");
      ell((cx2+.8)*TILE,(cy2-.35)*TILE,1.7*TILE,15,"rgba(255,255,255,.9)");
    }
    /* the Stormspire itself, north */
    var sx=22*TILE,sy=7.4*TILE;
    ctx.fillStyle="rgba(84,104,126,.96)";ctx.beginPath();
    ctx.moveTo(sx-2.6*TILE,sy);ctx.lineTo(sx-.5*TILE,sy-4.6*TILE);
    ctx.lineTo(sx+.5*TILE,sy-4.6*TILE);ctx.lineTo(sx+2.6*TILE,sy);
    ctx.closePath();ctx.fill();
    ctx.fillStyle="rgba(122,160,200,.96)";ctx.beginPath();
    ctx.moveTo(sx-.5*TILE,sy-4.6*TILE);ctx.lineTo(sx+.5*TILE,sy-4.6*TILE);
    ctx.lineTo(sx+1.2*TILE,sy-1.8*TILE);ctx.lineTo(sx,sy-1.8*TILE);
    ctx.closePath();ctx.fill();
    circ(sx,sy-4.85*TILE,9,"#a8d8f2");circ(sx,sy-4.85*TILE,4.4,"#ffffff");
    var sg=ctx.createRadialGradient(sx,sy-4.85*TILE,2,sx,sy-4.85*TILE,86);
    sg.addColorStop(0,"rgba(106,184,242,"+(.45+.16*Math.sin(t*2.4)).toFixed(3)+")");
    sg.addColorStop(1,"rgba(106,184,242,0)");
    ctx.fillStyle=sg;ctx.beginPath();ctx.arc(sx,sy-4.85*TILE,86,0,6.283);ctx.fill();
    if(window.LEVIATHAN.skyDecor){
      window.LEVIATHAN.skyDecor.trees.forEach(function(tr){
        var tx=(tr.x+.5)*TILE,ty=(tr.y+1)*TILE;
        R(tx-3,ty-20*tr.s,6,20*tr.s,"#6e4a2c");
        ell(tx+7,ty-38*tr.s,21*tr.s,11*tr.s,"#3e8a5e");
        ell(tx+11,ty-50*tr.s,15*tr.s,9*tr.s,"#58a86e");
      });
      window.LEVIATHAN.skyDecor.rocks.forEach(function(r){
        var rx=(r.x+.5)*TILE,ry=(r.y+1)*TILE;
        ctx.fillStyle="#6e86a0";ctx.beginPath();
        ctx.moveTo(rx-13*r.s,ry);ctx.lineTo(rx+3*r.s,ry-38*r.s);ctx.lineTo(rx+13*r.s,ry);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle="rgba(200,232,255,.9)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(rx+3*r.s,ry-38*r.s);ctx.lineTo(rx+5*r.s,ry-14*r.s);ctx.stroke();
      });
    }
    if(window.LEVIATHAN.vanes)
      window.LEVIATHAN.vanes.forEach(function(v){drawVane(v,t)});
    drawPortal(22.5,26.5,t);
    /* wind streaks over the grass */
    ctx.strokeStyle="rgba(255,255,255,.6)";ctx.lineWidth=2.4;ctx.lineCap="round";
    for(var wi2=0;wi2<22;wi2++){
      var wx3=2+((hash2(wi2,37)*42+t*(3.6+hash2(37,wi2)*2))%42);
      var wy3=3+hash2(wi2,41)*26+Math.sin(t*2+wi2)*.3;
      ctx.beginPath();
      ctx.moveTo(wx3*TILE,wy3*TILE);
      ctx.quadraticCurveTo((wx3+.8)*TILE,(wy3-.18)*TILE,(wx3+1.6)*TILE,wy3*TILE);
      ctx.stroke();
    }
    /* lightning telegraph */
    var bolt=window.LEVIATHAN.lightningState?window.LEVIATHAN.lightningState():null;
    if(bolt&&bolt.phase==="warn"){
      var lx2=bolt.x*TILE,ly2=bolt.y*TILE;
      ctx.strokeStyle="rgba(200,232,255,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(lx2,ly2,1.7*TILE,0,6.283);ctx.stroke();
      ctx.fillStyle="rgba(106,184,242,.28)";
      ctx.beginPath();ctx.arc(lx2,ly2,1.7*TILE,0,6.283);ctx.fill();
      ctx.strokeStyle="rgba(255,255,255,.9)";ctx.lineWidth=2.4;
      ctx.beginPath();ctx.moveTo(lx2,ly2-120);
      ctx.lineTo(lx2-12,ly2-66);ctx.lineTo(lx2+4,ly2-66);ctx.lineTo(lx2-8,ly2-8);
      ctx.stroke();
    }
    /* brighten the sky against the dungeon dark */
    ctx.setTransform(1,0,0,1,0,0);
    var ps=worldToScreen(P.x,P.y-.6);
    var grad=ctx.createRadialGradient(ps.x*dpr,ps.y*dpr,40*dpr,
      ps.x*dpr,ps.y*dpr,Math.max(VW,VH)*.72*dpr);
    grad.addColorStop(0,"rgba(190,228,255,.20)");
    grad.addColorStop(1,"rgba(120,180,240,.10)");
    ctx.fillStyle=grad;ctx.fillRect(0,0,cv.width,cv.height);
    ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  }
  /* Odessa, at your shoulder */
  var ally=window.LEVIATHAN.allyState?window.LEVIATHAN.allyState():null;
  if(ally&&P.mode==="foot"){
    drawPerson(ally.x,ally.y,ally.look,ally.dir,ally.walkPh,ally.moving,
      {lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText("Odessa Rusk",ally.x*TILE,(ally.y-2.1)*TILE);
    ctx.fillStyle="#ffd8de";ctx.fillText("Odessa Rusk",ally.x*TILE,(ally.y-2.1)*TILE);
  }
  /* lantern customization: her light, in the crew's colors, at night */
  if(P.map==="world"&&dark>.05&&window.LEVIATHAN.customSel){
    var lantern=window.LEVIATHAN.customSel("lantern");
    if(lantern>0){
      var px2=(P.mode==="sail"?ship.x:P.x)*TILE;
      var py2=(P.mode==="sail"?ship.y:P.y)*TILE-18;
      var radius=(P.mode==="sail"?150:96)*(lantern===1?1.25:1);
      var lc=lantern===1?"138,245,200":"242,138,74";
      var lg=ctx.createRadialGradient(px2,py2,2,px2,py2,radius);
      lg.addColorStop(0,"rgba("+lc+","+(dark*.5).toFixed(3)+")");
      lg.addColorStop(1,"rgba("+lc+",0)");
      ctx.fillStyle=lg;ctx.beginPath();ctx.arc(px2,py2,radius,0,6.283);ctx.fill();
    }
  }
};
/* storm on the foe sprites */
var _drawTideclamp5=drawTideclamp;
drawTideclamp=function(e,t){
  _drawTideclamp5(e,t);
  if(e.kind!=="stormclamp"&&e.kind!=="thunderbrute")return;
  var x=e.x*TILE,y=e.y*TILE,s=e.scale;
  ctx.strokeStyle="rgba(168,216,242,.95)";ctx.lineWidth=2.4*s;ctx.lineCap="round";
  [[-16,-32,-6,-18],[2,-38,6,-20],[16,-30,8,-16]].forEach(function(p){
    ctx.beginPath();ctx.moveTo(x+p[0]*s,y+p[1]*s);
    ctx.lineTo(x+p[2]*s,y+p[3]*s);ctx.stroke();
  });
  ell(x,y-20*s,28*s,11*s,"rgba(84,104,126,.45)");
  circ(x-10*s,y-30*s,3*s,"#a8d8f2");circ(x+12*s,y-27*s,2.6*s,"#6ab8f2");
};
var _drawWraith5=drawWraith;
drawWraith=function(e,t){
  if(e.kind==="tempestwarden"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.8,1.8);ctx.translate(-wx,-wy);
    _drawWraith5(e,t);ctx.restore();
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4;
    ctx.strokeStyle="rgba(106,184,242,.85)";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(x,y-26,36,0,6.283);ctx.stroke();
    ctx.strokeStyle="rgba(200,232,255,.9)";ctx.lineWidth=2.2;
    ctx.beginPath();ctx.moveTo(x,y-92);ctx.lineTo(x-10,y-66);
    ctx.lineTo(x+3,y-66);ctx.lineTo(x-6,y-44);ctx.stroke();
    circ(x,y-60,7,"#6ab8f2");circ(x,y-60,3.4,"#ffffff");
    return;
  }
  _drawWraith5(e,t);
  if(e.kind!=="galewing")return;
  var ax=e.x*TILE,ay=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale;
  [[-14,-34],[0,-42],[14,-34]].forEach(function(p){
    circ(ax+p[0]*s,ay+p[1]*s,3.2*s,"rgba(168,216,242,.95)");
  });
  ell(ax,ay-8*s,16*s,7*s,"rgba(84,104,126,.5)");
};
window.LEVIATHAN.version="wick-expansion-5";
})();
