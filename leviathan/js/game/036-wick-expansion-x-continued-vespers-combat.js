/* Leviathan game script 036 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion X, continued — Vespers combat, Odessa Rusk's shore
   leave, the Regatta Season ladder, and the second verse of the
   Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff10(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed10(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle10(){return L.ngCycle?L.ngCycle():0}

/* ---------- combat: kinds, the Between Listener, Vesper Toll ---------- */
var KIND10=L.kind10;
function addKind10(kind,map,x,y,scale){
  var base=(kind==="vesperwraith"||kind==="betweenlistener")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="vesperwraith"?140:150)*(scale||1));
  return e;
}
var bossWarnAt10=0;
var _damageEnemy10=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="betweenlistener"&&!flag("lampsDone")){
    if(performance.now()-bossWarnAt10>4000){
      bossWarnAt10=performance.now();
      toast("It does not stir",
        "The Between Listener sleeps until the six lamps stand true — each lamp argues with its neighbours.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy10(e,dmg,kx,ky,knock,crit);
  if(e.kind==="betweenlistener"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE LISTENER ANNOUNCES THE DUSK":"THE LISTENER CRACKS LIKE A LAMP",
          frac>0.5?"Vesper wraiths answer the announcement!":"One more breath, captain — finish the evening!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#b88ae8",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind10("vesperwraith","vespers",14,10,1.3);
          addKind10("vesperwraith","vespers",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy10=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND10[e.kind]){
    var k=KIND10[e.kind];
    e.dead=e.kind==="betweenlistener"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#b88ae8":"#e87a9a",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"vesperberry":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="betweenlistener"&&!flag("vesperBoss")){
      setFlag("vesperBoss");
      aff10("Wren Halloway",3);aff10("Maren Quill",2);aff10("Tova Renn",2);aff10("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff10("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Between Listener",text:"...THE CREW... IS... ANNOUNCED... BETWEEN THE NAME... THE EVENING... IS... WHOLE..."},
        {who:"The Unrung Vespers",text:"The great violet of its body cracks along a seam of dusk, and the inside of the last light lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise and sunset."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, and between. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Ten shores, six berths, one chord, heard twice. There is one verse left, little sword-bearer: the Still Water is listening for it."},
        {who:"Wren Halloway",text:"Together, as always. Take the Vesper Orb, captain, and the Vesperblade — then Selene's kettle, Iona's sunrise, and every shore's supper. We eat after the tenth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, BETWEEN","Tide, gale, below G, prism, above — and the dusk between them, announced in last light.",7600)})},600);
    }
    return;
  }
  _killEnemy10(e);
};
var _castSpell10=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="vesper"){_castSpell10();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=1;P.castAnimT=.5;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,64,3.8,1.1,.11,-1.8);
  [659,587,523,440,392,330].forEach(function(f,i){tone(f,.9,"sine",.1,null,i*.09)});
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7.5){
      damageEnemy(e,Math.round(rand(30,42))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,2.4);e.stunT=Math.max(e.stunT||0,.7);hit=true;
      spawnBurst(e.x,e.y-1.4,"#b88ae8",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(14);restoreMp(4);
  toast("VESPER TOLL","Last light tolls outward — every foe close by slows, and the crew mends in the ringing.",4600);
  if(hit)SFX.hit();
};
/* the Listener sleeps through its puzzle; below two-thirds health
   it announces a ring where the captain stands — telegraphed, fair */
var nova10={phase:"idle",t:3,x:0,y:0};
var _updateEnemies10=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="betweenlistener"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("lampsDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="betweenlistener"&&e.hp>0&&!flag("lampsDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies10(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova10.phase="idle";nova10.t=3;return}
  nova10.t-=dt;
  if(nova10.phase==="idle"&&nova10.t<=0){
    nova10.phase="warn";nova10.t=1.15;
    nova10.x=P.x;nova10.y=P.y;
    dmgNumber(nova10.x,nova10.y-2,"!","hurt");
    tone(1318,.3,"sine",.06,988);
  }else if(nova10.phase==="warn"&&nova10.t<=0){
    nova10.phase="idle";nova10.t=rand(3.4,4.8);
    spawnBurst(nova10.x,nova10.y-.4,"#b88ae8",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova10.x,nova10.y)<1.9){
      hurtPlayer(rand(21,30),nova10.x,nova10.y);
      toast("The announcement lands!","It has your address, captain — keep moving.");
    }else dmgNumber(nova10.x,nova10.y-1.8,"missed","xp");
  }
};
L.nova10State=function(){return nova10};
var _openChest10=openChest;
openChest=function(c){
  if((c.loot.orb==="vesper"||c.loot.gear==="vesperblade")&&!flag("lampsDone")){
    SFX.deny();
    showDialogue("The vesper reliquary",["No lock, no keyhole — six lamp-shaped hollows in the lid, gold, rose, violet, indigo, silver, and dusk. The lamps are waiting, and they argue."]);
    return;
  }
  _openChest10(c);
};

/* Odessa answers the Between Listener too */
var ally10=null,ally10CooldownUntil=0,ally10Summoned=false;
function bossNear10(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="betweenlistener"||e.map!==P.map||e.hp<=0||!flag("lampsDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa10=L.summonOdessa;
function summonOdessa10(){
  var boss=bossNear10();
  if(!boss||!flag("rivalAlly"))return _summonOdessa10();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally10){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally10Summoned||performance.now()<ally10CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally10Summoned=true;
  ally10CooldownUntil=performance.now()+90000;
  var odessa=npcNamed10("Odessa Rusk");
  ally10={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally10.x,ally10.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,50+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Listener. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa10;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear10()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa10();
  }
},true);
var _ensureHUD10=ensureHUD;
ensureHUD=function(){
  _ensureHUD10();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden10Hook){
    b.dataset.warden10Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear10()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa10();
      }
    },true);
  }
};
L.ally10State=function(){return ally10};
L.bossNear10=bossNear10;

/* ---------- Odessa Rusk's shore leave ----------
   Three afternoons, whichever way the sixth-berth decision landed:
   a captain ashore is a captain ashore, and supper is supper. */
function odessaSettled(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
var ODESSA_LEAVE=[
  {id:"odessa_kilnwatch",x:117.5,y:72.5,label:"Shore leave with Odessa at Kilnwatch dock",
   lines:function(){return[
     {who:"Kilnwatch dock, Cindermere Coast",text:"Odessa Rusk is mending a sail with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing: no tolls, no duels, no charting anything that hums. Juna's kitchen is arguing with the pepper garden and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Juna's rules.”",
        effect:function(){aff10("Odessa Rusk",2);aff10("Juna Emberly",1);healPlayer(16);
          return["Emberkoi, emberpepper, two crews arguing about whose captain eats first until Juna settles it with a spoon. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now.”"]}},
       {label:"Help mend the sail. Manners, and canvas.",
        effect:function(){aff10("Odessa Rusk",2);gainXp(10,P.x,P.y);
          return["Her stitches are impeccable; yours are enthusiastic. She redoes two of yours without comment, which from Odessa is a love letter to the Gullwing's whole crew."]}},
       {label:"Sit on the dock and watch both ships ride.",
        effect:function(){aff10("Odessa Rusk",1);healPlayer(12);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"odessa_galehaven",x:121.5,y:113.5,label:"Shore leave with Odessa at Galehaven",
   lines:function(){return[
     {who:"Galehaven plaza, Tempest Reach",text:"Kite strings humming overhead, Petter's mugs multiplying, and Odessa Rusk holding a kite string like a cutlass she is politely not using. The wind is winning. She is letting it, for now."},
     {who:"Captain Odessa Rusk",text:"Gullwing. The storm shore teaches weather, and the weather is teaching me humility, which I shall deny in every port. Shore leave verdict?",choice:[
       {label:"“Race the kite to the breakwater. Loser buys supper.”",
        effect:function(){aff10("Odessa Rusk",2);gainXp(10,P.x,P.y);
          return["The kite wins. Both captains lose to weather with opinions, and Petter declares supper a draw, which means everybody pays and nobody minds. Lio taught the gulls to applaud. They do."]}},
       {label:"“Tell me about the Knife's first storm.”",
        effect:function(){aff10("Odessa Rusk",2);
          return["An hour of weather crosses the plaza both ways — reefs, tolls, a nameplate kept safe from gulls. “Identity, kept,” she says, quieter. “Crew, kept. That's the whole chart, Gullwing.”"]}},
       {label:"Raise a mug to the blank part of the chart.",
        effect:function(){aff10("Odessa Rusk",1);aff10("Maren Quill",1);
          return["“To the blank,” Odessa says, solemn as a treaty. “Smaller every voyage — and on the second listening, smaller still. There's a dusk shore in it, Maren swears.” The kites dip. The gulls applaud."]}}]}]}},
  {id:"odessa_vesperine",x:130.5,y:57.5,label:"Shore leave with Odessa on the Vesperine terrace",
   lines:function(){return[
     {who:"Lamp terrace, Vesperine",text:"Six lamps, mirror pools holding the sky upside down, and Odessa Rusk watching the last light the way other captains watch weather. Selene has set out six cups. She counts crews the way Iona counts sunrises."},
     {who:"Captain Odessa Rusk",text:"Ten shores, Gullwing. Tolls, races, reefs, duels, a nameplate, a berth argued over — and here we both are, past the end of the chart twice over. Settle it, captain: what do we toast?",choice:[
       {label:"“To the Gullwing — rivals, allies, and supper.”",
        effect:function(){
          aff10("Odessa Rusk",3);
          if(!P.ownedGear.odessaToast){
            P.ownedGear.odessaToast=true;
            return["She laughs, surprised out of herself, and raises her cup to the whole terrace. “Witnessed,” Selene declares, and presses a crimson-and-gold keepsake into your hand. “Odessa's Toast, captain. House rule: it sails with you.” (Odessa's Toast gained — MENU → GEAR)"];
          }
          return["“Rivals, allies, and supper,” the whole terrace repeats, and the lamps argue approvingly. Some toasts only get truer."]}},
       {label:"“To the second listening. And the third.”",
        effect:function(){aff10("Odessa Rusk",2);gainXp(12,P.x,P.y);
          return["“To listening again, harder,” Odessa agrees. “Wardens in verses, shores in dusk, and a captain who answers instead of threatens. Manners impeccable, Gullwing. Sail interestingly.”"]}},
       {label:"Watch the last light hold still, together.",
        effect:function(){aff10("Odessa Rusk",1);healPlayer(16);
          return["The dusk holds. The lamps hold. Somewhere below the terrace something vast keeps time with the boiler's hum, in G, and below G, and in the space between. Nobody reaches for a sword. Supper, eventually, argues its way in."]}}]}]}}
];
ODESSA_LEAVE.forEach(function(sl){
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!odessaSettled()){
        showDialogue("Shore leave",[
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell."]);
        return;
      }
      if(flag("leave_"+sl.id)){
        showDialogue("Shore leave",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.odessaLeave=ODESSA_LEAVE;
L.odessaSettled=odessaSettled;

/* ---------- the Regatta Season ladder ----------
   Two new routes beyond the dawn and dusk shores, and a season
   argued in points across every route: a win is ten, beating par
   is five more. The ladder is chalked from the board's own tallies,
   so every voyage's season survives in its save code. */
if(L.races){
  if(!L.races.some(function(r){return r.id==="vesperine"}))
    L.races.push({id:"vesperine",name:"Aurelith → Vesperine",from:"aurelith",to:"vesperine",
      buoys:[[104,104],[118,82]],rival:"Captain Odessa Rusk",speed:7.6,par:44,prize:900,
      known:function(){return flag("vesperVisited")},
      gate:"Second Listening water — stand on Vesperine first, past Cindermere."});
  if(!L.races.some(function(r){return r.id==="longdusk"}))
    L.races.push({id:"longdusk",name:"Vesperine → Gulvane (the Long Dusk Run)",from:"vesperine",to:"harbor",
      buoys:[[104,58],[84,62]],rival:"Captain Corin Ashdown",speed:7.8,par:38,prize:1000,
      known:function(){return flag("vesperVisited")},
      gate:"Second Listening water — stand on Vesperine first, past Cindermere."});
}
var SEASON_RIVALS=[
  {name:"Captain Odessa Rusk",pts:118},
  {name:"Bex, first mate of the Knife",pts:96},
  {name:"Captain Corin Ashdown",pts:88},
  {name:"Captain Rhea Voss",pts:74},
  {name:"Captain Bryn Halvard",pts:62}];
var SEASON_TIERS=[
  {pts:40,flag:"seasonTier1",label:"Harbor bronze",gold:300},
  {pts:80,flag:"seasonTier2",label:"Channel silver",gold:600},
  {pts:120,flag:"seasonTier3",label:"Season gold",gold:1000}];
function seasonPoints(){
  if(!L.races)return 0;
  var pts=0;
  L.races.forEach(function(r){
    if(flag("raceWin_"+r.id))pts+=10;
    var best=L.raceBest?L.raceBest(r.id):0;
    if(best&&best<=r.par)pts+=5;
  });
  return pts;
}
function seasonStanding(){
  var pts=seasonPoints(),rank=1;
  SEASON_RIVALS.forEach(function(rv){if(rv.pts>pts)rank++});
  return{pts:pts,rank:rank};
}
function openSeason(){
  var st=seasonStanding();
  var lines=["The Regatta Season, argued in points across every route: a win is ten, beating par is five more. The board chalks itself from the tallies, captain — your season survives in your save code.",
    "You — "+st.pts+" pts · standing "+st.rank+" of "+(SEASON_RIVALS.length+1)];
  SEASON_RIVALS.forEach(function(rv){
    lines.push("· "+rv.name+" — "+rv.pts+" pts"+(rv.pts>st.pts?" (ahead of you)":" (behind you)"));
  });
  if(L.races)L.races.forEach(function(r){
    var best=L.raceBest?L.raceBest(r.id):0;
    lines.push((flag("raceWin_"+r.id)?"⚓ ":"· ")+r.name+" — "+
      (flag("raceWin_"+r.id)?"won":"not yet won")+
      (best?" · best "+L.fmtTime(best)+" / par "+L.fmtTime(r.par)+(best<=r.par?" (par beaten)":""):"")+
      (r.known()?"":" · "+r.gate));
  });
  var claimable=SEASON_TIERS.filter(function(t){return st.pts>=t.pts&&!flag(t.flag)});
  var choices=[];
  if(claimable.length)choices.push({label:"Claim the season's due ("+claimable.map(function(t){return t.label}).join(", ")+")",
    effect:function(){
      var got=[];
      claimable.forEach(function(t){
        setFlag(t.flag);gainGold(t.gold,P.x,P.y);got.push(t.label+" ◆"+t.gold);
        if(t.flag==="seasonTier3"&&!P.ownedGear.seasonPennant){
          P.ownedGear.seasonPennant=true;got.push("the Season Pennant");
        }
      });
      aff10("Wren Halloway",1);SFX.level();updateHUD();
      return["The board chalks, the gulls applaud, and the season pays its due: "+got.join(", ")+". Odessa, wherever she is, is already planning the rematch."];
    }});
  choices.push({label:"“Race, then. The board can wait.”",
    effect:function(){setTimeout(function(){if(L.openRegatta)L.openRegatta()},50);return null}});
  choices.push({label:"Not today — the sea can wait.",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The season keeps.”"]}});
  scene([{who:"The Regatta Season ladder",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:66.5,y:57.5,r:2.6,label:"The Regatta Season ladder — Gulvane pier",verb:"READ",
   fn:function(){openSeason()}},
  {map:"world",x:128.5,y:57.5,r:2.6,label:"The Regatta Season ladder — Vesperine",verb:"READ",
   fn:function(){openSeason()}},
  {map:"world",x:127.5,y:55.5,r:2.6,label:"The Shore-to-Shore Regatta board — Vesperine",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}});
L.seasonPoints=seasonPoints;
L.seasonStanding=seasonStanding;
L.openSeason=openSeason;
L.seasonRivals=SEASON_RIVALS;

/* vesperglass rides the hold like any cargo */
var CARGO10=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper"];
var _buyEntry10=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&e.id==="cargoVesper"){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO10.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry10(e);
};
/* vesperfin run violet off the Vesperine dock */
var _onCatch10=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="vesper"&&caught!=="vesperfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.vesperfin=(P.inv.vesperfin||0)+1;
    caught="vesperfin";
    setTimeout(function(){
      toast("Caught: Vesperfin!","Cool as last light, violet as heralds. Tam pays ◆66 — or bake it with vesperberry.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch10)_onCatch10(caught,zone);
};

/* ---------- the Still Water: the second verse ----------
   On the second listening, with the whole chord heard again, the
   stillness asks for the answer backwards — above, prism, below G,
   gale, tide — the way dusk answers dawn. Listening, not killing;
   the mystery deepens and holds. */
var stillVerse2=null,stillVerse2Cooldown=0;
function stillVerse2Done(){return num("#stillVerse2Cycle")===ngCycle10()+1}
function stillVerse2Ready(){
  return ngCycle10()>=1&&L.chordWhole&&L.chordWhole()&&flag("leviathanMet")&&!stillVerse2Done();
}
var NOTE_ANSWER2=[
  {id:"above",label:"Answer with the above note first — first light, announced properly, backwards.",color:"#ffd98a",freq:1046},
  {id:"prism",label:"Answer with the prism note — light, folded true.",color:"#b8e8e2",freq:784},
  {id:"umbral",label:"Answer with the note below G — the one G is only the edge of.",color:"#9a7ae8",freq:98},
  {id:"gale",label:"Answer with the bell note — the gale, rung under water.",color:"#7ad8a8",freq:587},
  {id:"tide",label:"Answer with the tide note last — G, warm as a held hand.",color:"#3aa8d8",freq:392}];
function stillVerse2Step(step){
  var want=NOTE_ANSWER2[step];
  var options=NOTE_ANSWER2.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+5))%7)-((b.freq*(step+5))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in five notes, backwards. Answer them the way dusk answers dawn — above first, captain. The crew holds its breath in harmony, in reverse.":
    "Note "+(step+1)+" of five, backwards. The stillness leans closer, the way a harbor leans toward a bell it has heard before.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=4){setTimeout(function(){stillVerse2Finale()},60);return null}
          setTimeout(function(){scene([stillVerse2Step(step+1)])},60);
          return["True, backwards. The ring under the Gullwing brightens in reverse, like a chart learning dusk."];
        }
        setTimeout(function(){scene([stillVerse2Step(0)])},60);
        return["The note lands wrong — not unkindly, just forwards, like a bell rung in the first listening's order. Maren, quietly: “Above, prism, below G, gale, tide, captain. Backwards. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse2(){
  if(stillVerse2||!stillVerse2Ready())return false;
  stillVerse2={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the second verse is this listening's answer; the first verse
     will keep for another listening */
  setNum("#leviathanCycle",ngCycle10()+1);
  setNum("#stillVerse2Visits",num("#stillVerse2Visits")+1);
  [392,196,98].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still again — not calm, still, the way a room goes still when someone in it starts listening for the second time. The Gullwing's wake stops braiding, backwards. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in the space between — where the dusk shore keeps its lamps."},
    {who:"Maren Quill",text:"Captain. I charted this water once and called the chart finished. The second listening disagrees. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us a question back."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, and backwards. Whatever it is, it listened to the whole chord once and would like to hear it the way dusk hears dawn. On purpose. From us."}];
  if(flag("vesperBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in five notes reversed. Some audiences are not announced to. Some audiences are answered — twice."});
  lines.push(stillVerse2Step(0));
  scene(lines);
  return true;
}
function stillVerse2Finale(){
  scene([
    {who:"The Still Water",text:"Above. Prism. Below G. Gale. Tide. The five rings under the Gullwing close into one, backwards, and the vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard twice."},
    {who:"The Listener",text:"...You hear it too, then. Twice. Not waking. Not sleeping. Listening back — and now, asking. Little sword-bearer. Little crew. When the chart runs out a second time, what will you sail toward? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the second time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse2Withdraw()},50);return null}},
      {label:"“Toward whoever is listening. That's the whole chart.”",
       effect:function(){setTimeout(function(){stillVerse2Complete("toward")},50);return null}},
      {label:"Offer the chart itself, blank margins and all.",
       effect:function(){setTimeout(function(){stillVerse2Complete("chart")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse2Complete("silence")},50);return null}}]}]);
}
function stillVerse2Withdraw(){
  stillVerse2=null;stillVerse2Cooldown=45;
  /* the first verse keeps for this listening after all */
  setNum("#leviathanCycle",ngCycle10());
  gainXp(24,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, backwards. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the second time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. Backwards."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse2Complete(how){
  var first=!flag("stillVerse2Met");
  setFlag("stillVerse2Met");
  setNum("#stillVerse2Cycle",ngCycle10()+1);
  stillVerse2={t:0,phase:"afterglow"};
  var gold=first?1000:500;
  gainGold(gold,ship.x,ship.y);gainXp(first?180:90,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff10(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff10("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.secondVerse=true;
    rewardLine=" The Second Verse is yours — MENU → GEAR.";
  }
  if(how==="toward"&&L.addCharge)L.addCharge(100);
  if(how==="chart")gainXp(50,ship.x,ship.y);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [1046,784,98,587,392].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#b88ae8",90,4.2,1.4,.12,-1.6);
  var howLines={
    toward:[{who:"The Still Water",text:"“Toward whoever is listening.” The stillness deepens into something almost like approval, and under the hull, vast and unhurried, something harmonizes — backwards, the way dusk harmonizes with dawn. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, ten shores away, will have opinions about this for years."}],
    chart:[{who:"The Still Water",text:"The great chart goes over the rail, blank margins and all — and comes back. Not wet. Not dry. Annotated, in a careful hand that is not Maren's, with one new margin east-northeast of everything, and no name in it yet. Maren pretends her hands aren't shaking. You pretend with her."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, backwards, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, ten shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — twice. When you begin again — and you will — I will be listening for the third verse."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan backwards, and it asked us a question back, and nobody can prove a word of it. Selene's kettle. Iona's sunrise. We eat after the mystery, too. Especially after. Twice."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE SECOND VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse2Ready=stillVerse2Ready;
L.startStillVerse2=startStillVerse2;
L.stillVerse2State=function(){return stillVerse2};

/* ---------- the tick: cycle resets, verse, announcements ---------- */
var tickAcc10=0;
var _updatePlayer10=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the tenth shore's road, like every
     other shore's: lamps argue again, the Listener sleeps again */
  if(num("#vesperCycleSeen")!==ngCycle10()){
    setNum("#vesperCycleSeen",ngCycle10());
    ["vesperVisited","enteredVespers","lampsDone","vesperBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#vesperLamps",42);
  }
  if(stillVerse2Cooldown>0)stillVerse2Cooldown-=dt;
  if(stillVerse2&&stillVerse2.phase==="afterglow"){
    stillVerse2.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#b88ae8",3,1.2,1.1,.1,-.6);
    if(stillVerse2.t>26)stillVerse2=null;
  }
  /* the second verse takes this listening's Still Water first */
  if(stillVerse2Ready()&&stillVerse2Cooldown<=0&&!stillVerse2&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse2();
  }
  _updatePlayer10(dt);
  if(!P.started)return;
  tickAcc10+=dt;
  if(tickAcc10>=.5){
    tickAcc10=0;
    /* the original eight routes still earn the Pennant, even now
       that the season argues over ten */
    if(L.races&&!flag("raceChampion")){
      var original=L.races.slice(0,8);
      if(original.length===8&&original.every(function(r){return flag("raceWin_"+r.id)})){
        setFlag("raceChampion");P.ownedGear.regattaPennant=true;
        toast("CHAMPION OF THE REGATTA","Every original route, every rival — the Regatta Pennant is yours. The season ladder argues on.",7600);
        SFX.level();updateHUD();
      }
    }
    if(!uiOpen&&P.map==="world"){
      if(ngCycle10()>=1&&flag("emberVisited")&&!flag("vesperVisited")&&
         num("#vesperAnnouncedCycle")!==ngCycle10()+1&&P.mode==="sail"){
        setNum("#vesperAnnouncedCycle",ngCycle10()+1);
        scene([
          {who:"Maren Quill",text:"Captain. East-northeast past Cindermere, the dusk current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Vesperine, the Listening Between. Tenth shore. Lamp terraces, mirror pools, and a dungeon of arguing lamps."},
          {who:"Wren Halloway",text:"A shore that only exists because we listened twice. Together, as always — eat before the dungeon. This one's rule travels at sunset."}],
          function(){updateObjective()});
      }else if(stillVerse2Ready()&&num("#stillVerse2AnnouncedCycle")!==ngCycle10()+1&&
               P.mode==="sail"){
        setNum("#stillVerse2AnnouncedCycle",ngCycle10()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still again — backwards, if a stillness can be backwards. The whole chord is whole a second time, and something under that stillness is listening for the second verse."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer reversed. Together, as always. Quietly. Backwards."}],
          function(){updateObjective()});
      }
    }
  }
};
})();
