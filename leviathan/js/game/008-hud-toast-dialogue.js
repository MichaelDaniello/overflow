/* ---------- HUD / toast / dialogue ---------- */
var uiOpen=false,toastTimer=null;
function toast(main,sub,ms){
  var el=$("toast");if(!el)return;
  el.innerHTML=main+(sub?"<small>"+sub+"</small>":"");
  el.classList.add("show");clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){el.classList.remove("show")},ms||3400);
}
function setObjective(html){var o=$("objective");if(o)o.innerHTML=html}
function updateObjective(){
  if(P.enteredDeep)
    setObjective("The <b>Listening Deep</b> hums below every chart. Whatever sleeps here, the portal home stands south.");
  else if(P.visitedHollow)
    setObjective("The <b>Hollow Crown</b>'s ring holds a standing light. Step in, if the crew is ready — Wren is watching you decide.");
  else if(P.enteredGrotto)
    setObjective("The <b>Sunken Choir</b> sings below Vharune. Bells, black water, and something the tide left behind.");
  else if(P.visitedVharune)
    setObjective("<b>Vharune</b>: bell foundry, Sefra's stores, and the <b>Sunken Choir</b> below the south cliff. Anselm and Sefra know these roads.");
  else if(P.visitedLantern&&!P.marenJoined)
    setObjective("<b>Maren Quill</b> keeps the east light on Lantern Rock — and charts the roads past it. Talk to her.");
  else if(P.shipTier>=3)
    setObjective("The expedition is fully fitted and every early road is open. The <b>Hollow Crown</b> waits due south, over the causeway.");
  else if(P.gotTideOrb&&P.returnedHome)
    setObjective("The <b>Tide Orb</b> hums in G in your satchel. The expedition fund still wants its next fitting — <b>"+SHIP_STAGES[P.shipTier].name+"</b>, at Tomas Vane's Steamworks. Then the roads open further.");
  else if(P.gotTideOrb)
    setObjective("You have the <b>Tide Orb</b>. Walk the south road home to Gulvane Harbor — Tomas will want to hear about the undercroft.");
  else if(P.enteredDungeon)
    setObjective("The <b>Drowned Undercroft</b> hums below the stones. Something old glints in the north sanctum — mind the wraiths.");
  else if(P.visitedIsland)
    setObjective("Sothmere's <b>standing stones</b> ring an open door, and something hums below them.");
  else
    setObjective("You and <b>Wren</b> inherited the <b>Gullwing</b> and her debts. Talk to the townsfolk, gear up in the shops, then take the <b>south road</b> to <b>Sothmere</b> and its standing stones.");
}
function updateHUD(){
  if(!$("hpfill"))return;
  var s=stats();
  P.hp=clamp(P.hp,0,s.maxHp);P.mp=clamp(P.mp,0,s.maxMp);
  $("hpfill").style.width=(P.hp/s.maxHp*100)+"%";
  $("mpfill").style.width=(P.mp/s.maxMp*100)+"%";
  $("hptext").textContent="HP "+Math.ceil(P.hp)+" / "+s.maxHp;
  $("mptext").textContent="MP "+Math.floor(P.mp)+" / "+s.maxMp;
  $("lvLabel").textContent="Lv "+P.lv;
  $("goldLabel").textContent="◆ "+P.gold+" gold";
  $("xpLabel").textContent="XP "+P.xp+" / "+P.xpNext;
  $("potionCount").textContent="× "+P.inv.potion+" · Q";
  var spell=currentSpell();
  $("castBtn").disabled=!spell;
  $("castLabel").textContent=spell?ORBS[spell].spell.split(" ")[0].toUpperCase():"CAST";
  $("castSub").textContent=spell?ORBS[spell].spell+" · "+ORBS[spell].mp+" MP · R":"no Orb slotted";
  if($("menuGold"))$("menuGold").textContent="◆ "+P.gold+" gold";
  if($("shopGold"))$("shopGold").textContent="◆ "+P.gold+" gold";
}
var dlgQueue=[],dlgDone=null;
function showDialogue(name,lines,onDone){
  dlgQueue=lines.slice();dlgDone=onDone||null;uiOpen=true;
  $("dlgName").textContent=name;
  $("dlgText").textContent=dlgQueue.shift();
  $("dlgNext").textContent=dlgQueue.length?"NEXT ▸":"CLOSE ▸";
  $("dialogue").classList.add("show");SFX.blip();
}
$("dlgNext").addEventListener("click",function(){
  audio();SFX.blip();
  if(dlgQueue.length){
    $("dlgText").textContent=dlgQueue.shift();
    $("dlgNext").textContent=dlgQueue.length?"NEXT ▸":"CLOSE ▸";
  }else{
    $("dialogue").classList.remove("show");uiOpen=false;
    var cb=dlgDone;dlgDone=null;if(cb)cb();
  }
});
function dmgNumber(wx,wy,text,cls){
  var v=worldToScreen(wx,wy);
  var el=document.createElement("div");
  el.className="dmg "+(cls||"");el.textContent=text;
  el.style.left=v.x+"px";el.style.top=v.y+"px";
  document.body.appendChild(el);
  requestAnimationFrame(function(){el.style.transform="translate(-50%,-210%)";el.style.opacity="0"});
  setTimeout(function(){el.remove()},850);
}
function gainXp(n,x,y){
  P.xp+=n;dmgNumber(x==null?P.x:x,(y==null?P.y:y)-1.6,"+"+n+" XP","xp");
  while(P.xp>=P.xpNext){
    P.xp-=P.xpNext;P.lv++;P.xpNext=Math.round(P.xpNext*1.55);
    var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;
    toast("LEVEL "+P.lv,"The sea notices you a little more. HP and MP restored.");
    SFX.level();spawnBurst(P.x,P.y-.8,"#f2cd72",36,2.6,1,.1,-1.6);
  }
  updateHUD();
}
function gainGold(n,x,y){
  P.gold+=n;
  if(n>0)dmgNumber(x==null?P.x:x,(y==null?P.y:y)-1.4,"+"+n+" gold","xp");
  updateHUD();
}
function healPlayer(n){
  var s=stats();if(P.hp>=s.maxHp)return false;
  P.hp=Math.min(s.maxHp,P.hp+n);
  dmgNumber(P.x,P.y-1.7,"+"+n,"heal");SFX.heal();
  spawnBurst(P.x,P.y-.7,"#8af5a8",18,1.6,.8,.08,-1.2);
  updateHUD();return true;
}
function restoreMp(n){
  var s=stats();if(P.mp>=s.maxMp)return false;
  P.mp=Math.min(s.maxMp,P.mp+n);
  dmgNumber(P.x,P.y-1.7,"+"+n+" MP","xp");SFX.heal();updateHUD();return true;
}
function useItem(id){
  var it=ITEMS[id];if(!it||!it.use||!P.inv[id])return false;
  if(it.use()){P.inv[id]--;updateHUD();return true}
  SFX.deny();toast("No effect right now");return false;
}
var SHIP_STAGES=[
  {at:50,name:"Storm Lantern Array",
   desc:"Twin storm lanterns, burning steady in any weather — for the road, and for her bow.",
   now:"The dark road east is lit now, and Lantern Rock is a walk away. Its keeper, Maren Quill, charts roads nobody else will. The marsh bridge still wants stores and timber; that's next."},
  {at:100,name:"Long-Range Stores & Tanks",
   desc:"Brass saddle tanks, expedition stores, and Tomas's bridge crew paid in full.",
   now:"The bridges are mended: Vharune, southeast, is a walk away — bell foundry, stores, and the Sunken Choir below its south cliff. The Crown causeway still wants its pumps."},
  {at:150,name:"Boiler Mk II Engine",
   desc:"A brass-hearted Mk II boiler. She sounds like a ship with opinions, and she drives the causeway pumps.",
   now:"Fully fitted: the Crown causeway is pumped dry, and the Hollow Crown, due south, is a walk away — where the ring of stones holds a light that isn't reflected in the marsh."}
];
function shipCapabilities(){
  return["The south and west roads are open. The dark road east, the marsh bridges and the Crown causeway all turn the crew around — for now.",
    "Storm lanterns fitted — the dark road east is lit, and Lantern Rock is a walk away. Vharune still wants its bridges mended; the Crown still wants its pumps.",
    "Lanterns and long-range stores — the bridges hold, and Vharune is a walk away. Only the Crown causeway still argues.",
    "Fully fitted — light, stores and engine all answered. Every early road is open, and the Hollow Crown is a walk away."][P.shipTier];
}
function addFund(n){
  if(P.shipTier>=3)return;
  var before=P.shipTier;
  P.shipFund=Math.min(P.shipGoal,P.shipFund+n);
  while(P.shipTier<3&&P.shipFund>=SHIP_STAGES[P.shipTier].at){
    var st=SHIP_STAGES[P.shipTier];P.shipTier++;
    SFX.level();spawnBurst(ship.x,ship.y-1,"#f2cd72",40,3,1.1,.1,-1.6);
    toast("EXPEDITION FITTED: "+st.name.toUpperCase()+" ("+P.shipTier+" / 3)",
      st.now,6500);
  }
  if(P.shipTier===before&&P.shipTier<3)
    toast("Expedition fund: ◆ "+P.shipFund+" / "+P.shipGoal,
      "◆ "+(SHIP_STAGES[P.shipTier].at-P.shipFund)+" more fits the "+SHIP_STAGES[P.shipTier].name+".");
  updateHUD();updateObjective();
}
function contributeShip(gold,gears){
  if(P.shipTier>=3){toast("The expedition is fully fitted");return false}
  if(!shipAtHarbor()){
    SFX.deny();
    toast("Tomas needs the Gullwing home","The Gullwing is "+shipLocation().toLowerCase()+". Expedition work happens with her moored in Gulvane Harbor.",5200);
    return false;
  }
  if(gold){if(P.gold<gold){SFX.deny();toast("Not enough gold");return false}P.gold-=gold;addFund(gold)}
  if(gears){
    if(P.inv.gear<gears){SFX.deny();toast("No Brass Gear in your satchel","Tomas sells them, and the odd one turns up around the Steamworks.");return false}
    P.inv.gear-=gears;SFX.coin();addFund(20*gears);
  }
  updateHUD();return true;
}

/* ---------- menu ---------- */
var menuTab="status";
function openMenu(tab){
  menuTab=tab||menuTab;uiOpen=true;
  var vp=$("volPanel");if(vp)vp.classList.remove("show");
  document.querySelectorAll(".tab").forEach(function(t){t.classList.toggle("on",t.dataset.tab===menuTab)});
  renderMenu();$("menuOverlay").classList.add("show");updateHUD();
}
function closeOverlays(){
  $("menuOverlay").classList.remove("show");$("shopOverlay").classList.remove("show");
  if(!$("dialogue").classList.contains("show"))uiOpen=false;
}
document.querySelectorAll(".tab").forEach(function(t){
  t.addEventListener("click",function(){audio();SFX.blip();openMenu(t.dataset.tab)});
});
document.querySelectorAll("[data-close]").forEach(function(b){
  b.addEventListener("click",function(){audio();SFX.blip();closeOverlays()});
});
function rowHTML(icon,color,name,desc,right){
  return '<div class="row"><div class="icon">'+iconSVG(icon,color)+'</div><div class="grow"><div class="nm">'+name+'</div><div class="ds">'+desc+'</div></div>'+(right||"")+'</div>';
}
function renderMenu(){
  var s=stats(),body=$("tabBody"),html="";
  if(menuTab==="status"){
    html='<div class="statgrid">'
      +'<div><span>Level</span><b>'+P.lv+'</b></div>'
      +'<div><span>Experience</span><b>'+P.xp+' / '+P.xpNext+'</b></div>'
      +'<div><span>HP</span><b>'+Math.ceil(P.hp)+' / '+s.maxHp+'</b></div>'
      +'<div><span>MP</span><b>'+Math.floor(P.mp)+' / '+s.maxMp+'</b></div>'
      +'<div><span>Attack</span><b>'+s.atk+'</b></div>'
      +'<div><span>Defense</span><b>'+s.def+'</b></div>'
      +'<div><span>Gold</span><b>◆ '+P.gold+'</b></div>'
      +'<div><span>Crew</span><b>'+(1+(P.wrenJoined?1:0)+(P.marenJoined?1:0))+' / 4</b></div></div>'
      +'<div class="slotlabel">Equipped</div>'
      +rowHTML("sword",GEAR[P.equipped.weapon].color,GEAR[P.equipped.weapon].name+' &nbsp;'+socketDots("weapon"),GEAR[P.equipped.weapon].desc)
      +rowHTML("armor",GEAR[P.equipped.armor].color,GEAR[P.equipped.armor].name+' &nbsp;'+socketDots("armor"),GEAR[P.equipped.armor].desc)
      +(P.equipped.charm?rowHTML("charm",GEAR[P.equipped.charm].color,GEAR[P.equipped.charm].name,GEAR[P.equipped.charm].desc)
        :rowHTML("charm","#7a9ab0","No charm","Corvath at Arms &amp; Armor sells charms worth the gold."))
      +'<p class="flavor">A new captain of Gulvane Harbor — sword in hand, sockets humming, ship home in her bay. The world of Leviathan is wide: roads between bright towns, a continent underfoot, and it all starts here.</p>';
  }else if(menuTab==="items"){
    var any=false;
    Object.keys(ITEMS).forEach(function(id){
      var n=P.inv[id];if(!n)return;any=true;var it=ITEMS[id];
      html+=rowHTML(it.icon,it.color,it.name+' <span class="count">× '+n+'</span>',it.desc,
        it.use?'<button class="rowbtn" data-use="'+id+'">USE</button>':"");
    });
    if(P.hasHeart&&!P.heartDelivered)
      html+=rowHTML("gear","#e8bc4e","Brass Heart","A steam-heart from the undercroft, still warm. Tomas Vane at the Steamworks will know what to do with it.");
    if(!any&&!P.hasHeart)html='<div class="empty">Your satchel is empty. Ondine at Salt &amp; Remedy can fix that.</div>';
    html+='<p class="flavor">Quick-use a potion anytime with Q or the POTION button.</p>';
  }else if(menuTab==="gear"){
    ["weapon","armor","charm"].forEach(function(slot){
      html+='<div class="slotlabel">'+slot+(slot!=="charm"?' &nbsp;'+socketDots(slot):"")+'</div>';
      Object.keys(GEAR).forEach(function(id){
        var g=GEAR[id];if(g.slot!==slot||!P.ownedGear[id])return;
        var eq=P.equipped[slot]===id;
        html+=rowHTML(g.icon,g.color,g.name+(g.sockets?' &nbsp;<span style="color:#a8dcf5;font-size:12px">'+g.sockets+' Orb socket'+(g.sockets>1?"s":"")+'</span>':""),
          g.desc,'<button class="rowbtn'+(eq?" equipped":"")+'" data-equip="'+id+'" '+(eq?"disabled":"")+'>'+(eq?"EQUIPPED":"EQUIP")+'</button>');
      });
    });
    html+='<p class="flavor">Better gear waits at Arms &amp; Armor — and stranger things wait on the roads between towns, and in the old places under them.</p>';
  }else if(menuTab==="orbs"){
    html+='<p class="flavor" style="margin:0 0 10px">Orbs are power gathered by nature until it hardens — common ones are bought and sold in every magic shop, rare ones are sought across the world. Slot them into weapon and armor sockets; cast with R, cycle with T.</p>';
    html+='<div class="slotlabel">Slotted — '+GEAR[P.equipped.weapon].name+' '+socketDots("weapon")+' &nbsp;·&nbsp; '+GEAR[P.equipped.armor].name+' '+socketDots("armor")+'</div>';
    var sl=slottedOrbs();
    if(!sl.length)html+='<div class="empty">No Orbs slotted. The sockets hum, waiting.</div>';
    sl.forEach(function(sx){
      var o=ORBS[sx.orb],active=currentSpell()===sx.orb;
      html+=rowHTML("orb",o.color,o.name+' — '+o.spell+' <span style="color:#a8dcf5;font-size:12px">in '+sx.slot+'</span>',o.desc,
        (active?'<span class="price">ACTIVE</span>':'<button class="rowbtn" data-active="'+sx.orb+'">SET ACTIVE</button>')
        +'<button class="rowbtn" data-unslot="'+sx.slot+':'+sx.index+'">UNSLOT</button>');
    });
    html+='<div class="slotlabel">In your satchel</div>';
    var anyOrb=false;
    Object.keys(ORBS).forEach(function(id){
      var n=P.orbsOwned[id];if(!n)return;anyOrb=true;var o=ORBS[id];
      var canW=P.sockets.weapon.indexOf(null)>=0,canA=P.sockets.armor.indexOf(null)>=0;
      html+=rowHTML("orb",o.color,o.name+' <span class="count">× '+n+'</span>',o.desc,
        '<button class="rowbtn" data-slot="weapon:'+id+'" '+(canW?"":"disabled")+'>→ SWORD</button>'
        +'<button class="rowbtn" data-slot="armor:'+id+'" '+(canA?"":"disabled")+'>→ ARMOR</button>');
    });
    if(!anyOrb)html+='<div class="empty">No loose Orbs. Ysolt at The Ninth Tide sells them — and the island undercroft keeps an older one.</div>';
  }else if(menuTab==="crew"){
    html+='<div class="slotlabel">Party</div>';
    html+=rowHTML("sword","#6fd8c8","The Adventurer · Lv "+P.lv,"Captain of the Gullwing, by inheritance and nerve. HP "+Math.ceil(P.hp)+"/"+s.maxHp+" · MP "+Math.floor(P.mp)+"/"+s.maxMp);
    html+=rowHTML("herb","#8ad86a","Wren Halloway · Lv "+P.lv,"Scout &amp; slinger, your crew since childhood. Covers you in a fight and knows every path out of town.");
    html+=P.marenJoined?
      rowHTML("moon","#a8e2f8","Maren Quill · Lv "+P.lv,"Keeper of the east light, chart-maker of dark water. Throws frost-sparks and reads weather like print.")
      :rowHTML("moon","#7a9ab0","— a place kept —","A lantern-keeper on Lantern Rock, east past the dark water, charts roads she has never walked.");
    html+=rowHTML("orb","#7a9ab0","— a place kept —","Others will join at other towns, castles, and focal points of the journey.");
    html+='<div class="slotlabel">The Gullwing — refit '+P.shipTier+' / 3 systems</div>';
    html+=rowHTML("ship","#e8bc4e",P.shipTier>=3?"Refitted &amp; eager":"Sound hull, tired systems",
      "<b>"+shipLocation()+".</b> "+shipCapabilities());
    SHIP_STAGES.forEach(function(st,i){
      var done=P.shipTier>i;
      html+=rowHTML(i===0?"moon":i===1?"meal":"gear",done?"#8ad86a":"#7a9ab0",
        (done?"✓ FITTED — ":"")+st.name+' <span style="color:#a8dcf5;font-size:12px">◆'+st.at+'</span>',
        st.desc+(done?" <b>"+st.now+"</b>":""));
    });
    var pct=Math.min(100,P.shipFund/P.shipGoal*100);
    html+='<div style="margin:10px 4px 4px;font-weight:800;color:#fff3d0">Refit fund: ◆ '+P.shipFund+' / '+P.shipGoal+'</div>'
      +'<div class="bar" style="height:14px"><i style="width:'+pct+'%;background:linear-gradient(90deg,#c8983a,#ffe08a)"></i></div>';
    if(P.shipTier<3){
      html+='<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:13px">'
        +'<button class="rowbtn" id="fundGold" '+((P.gold>=25&&shipAtHarbor())?"":"disabled")+'>PAY ◆25 TOWARD REFIT</button>'
        +'<button class="rowbtn" id="fundGear" '+((P.inv.gear>0&&shipAtHarbor())?"":"disabled")+'>FIT BRASS GEAR ×'+P.inv.gear+' (◆20 refit credit)</button></div>'
        +'<p class="flavor">'+(shipAtHarbor()
          ?"Tomas does the fitting at the Steamworks, with the Gullwing home in her bay. Each ◆50 fits the next system — lanterns for the dark road, stores for the bridges, the Mk II for the Crown pumps — and the roads open as he works."
          :"Refit work needs the ship herself: she's "+shipLocation().toLowerCase()+". Bring her home to Gulvane and Tomas will fit the next system.")+'</p>';
    }else html+='<p class="flavor">The crew did this together. Next refit will need rarer parts from further shores.</p>';
  }
  body.innerHTML=html;
  body.querySelectorAll("[data-use]").forEach(function(b){b.addEventListener("click",function(){useItem(b.dataset.use);renderMenu()})});
  body.querySelectorAll("[data-equip]").forEach(function(b){b.addEventListener("click",function(){
    var g=GEAR[b.dataset.equip];P.equipped[g.slot]=b.dataset.equip;ensureSockets();
    SFX.buy();toast(g.name+" equipped");updateHUD();renderMenu();})});
  body.querySelectorAll("[data-slot]").forEach(function(b){b.addEventListener("click",function(){
    var parts=b.dataset.slot.split(":"),slot=parts[0],orb=parts[1];
    var idx=P.sockets[slot].indexOf(null);if(idx<0||!P.orbsOwned[orb])return;
    P.sockets[slot][idx]=orb;P.orbsOwned[orb]--;if(!P.activeOrb)P.activeOrb=orb;
    SFX.pickup();toast(ORBS[orb].name+" slotted into your "+slot,ORBS[orb].spell+" ready — cast with R");
    spawnBurst(P.x,P.y-.8,ORBS[orb].color,26,2.2,.9,.09,-1.4);
    updateHUD();renderMenu();})});
  body.querySelectorAll("[data-unslot]").forEach(function(b){b.addEventListener("click",function(){
    var parts=b.dataset.unslot.split(":"),slot=parts[0],idx=+parts[1];
    var orb=P.sockets[slot][idx];if(!orb)return;
    P.sockets[slot][idx]=null;P.orbsOwned[orb]++;ensureSockets();SFX.blip();updateHUD();renderMenu();})});
  body.querySelectorAll("[data-active]").forEach(function(b){b.addEventListener("click",function(){
    P.activeOrb=b.dataset.active;SFX.blip();updateHUD();renderMenu();})});
  var fg=$("fundGold"),fgear=$("fundGear");
  if(fg)fg.addEventListener("click",function(){contributeShip(25,0);renderMenu()});
  if(fgear)fgear.addEventListener("click",function(){contributeShip(0,1);renderMenu()});
}

/* ---------- shops ---------- */
var currentShop=null;
function openShop(id){
  currentShop=id;uiOpen=true;
  var vp=$("volPanel");if(vp)vp.classList.remove("show");
  $("shopTitle").textContent=SHOPS[id].title;
  $("shopGreet").textContent=id==="workshop"?
    "Tomas shouts over the boiler. “Brass, fittings, and the Gullwing fund — that's the shop!” The Gullwing is "+shipLocation().toLowerCase()+"."
    :SHOPS[id].greet;
  renderShop();$("shopOverlay").classList.add("show");updateHUD();
}
function renderShop(){
  var shop=SHOPS[currentShop],html="";
  shop.entries.forEach(function(e,i){
    var name,desc,icon,color,btn;
    if(e.kind==="item"){var it=ITEMS[e.id];name=it.name+' <span class="count">· in satchel × '+P.inv[e.id]+'</span>';desc=it.desc;icon=it.icon;color=it.color}
    else if(e.kind==="gear"){var g=GEAR[e.id];name=g.name;desc=g.desc;icon=g.icon;color=g.color}
    else if(e.kind==="orb"){var o=ORBS[e.id];
      var held=P.orbsOwned[e.id]+slottedOrbs().filter(function(s){return s.orb===e.id}).length;
      name=o.name+' <span class="count">· in satchel × '+held+'</span>';desc=o.desc;icon="orb";color=o.color}
    else if(e.kind==="sell"){var si=ITEMS[e.id];name="Sell: "+si.name+' <span class="count">· in satchel × '+P.inv[e.id]+'</span>';
      desc:e.id==="gear"?"Ondine pays ◆"+e.price+" each — or Tomas fits one into the Gullwing's refit for ◆20 of work. Your call.":"Ondine pays ◆"+e.price+" each, no questions.";icon=si.icon;color=si.color}
    else{name=e.name;desc=e.desc;icon=e.icon;color=e.color}
    var owned=e.kind==="gear"&&P.ownedGear[e.id];
    var cant=e.kind==="sell"?P.inv[e.id]<=0:
      e.id==="fitGear"?(P.inv.gear<=0||!shipAtHarbor()||P.shipTier>=3):
      e.id==="fund"?!shipAtHarbor()||P.shipTier>=3:P.gold<e.price;
    btn='<span class="price">'+(e.id==="fitGear"?"◆20 credit":"◆ "+e.price)+'</span><button class="rowbtn" data-buy="'+i+'" '+((owned||cant)?"disabled":"")+'>'
      +(owned?"OWNED":e.kind==="sell"?"SELL":e.id==="fitGear"?"FIT GEAR":e.kind==="service"?"PAY":"BUY")+'</button>';
    html+=rowHTML(icon,color,name,desc,btn);
  });
  $("shopBody").innerHTML=html;
  $("shopBody").querySelectorAll("[data-buy]").forEach(function(b){
    b.addEventListener("click",function(){buyEntry(shop.entries[+b.dataset.buy])});
  });
}
function buyEntry(e){
  if(e.kind==="sell"){
    if(P.inv[e.id]<=0){SFX.deny();return}
    P.inv[e.id]--;P.gold+=e.price;SFX.coin();toast("Sold "+ITEMS[e.id].name,"◆ "+P.gold+" gold");
  }else{
    if(e.id!=="fitGear"&&P.gold<e.price){SFX.deny();toast("Not enough gold");return}
    if(e.kind==="service"&&e.id==="rest"){
      var s=stats();
      if(P.hp>=s.maxHp&&P.mp>=s.maxMp){toast("You're already fully rested");SFX.deny();return}
      P.gold-=e.price;fadeRest();
    }else if(e.kind==="service"&&e.id==="meal"){
      if(P.hp>=stats().maxHp){toast("You're full to bursting");SFX.deny();return}
      P.gold-=e.price;healPlayer(16);SFX.buy();
    }else if(e.kind==="service"&&e.id==="fund"){
      if(P.shipTier>=3){toast("The refit is already done");return}
      contributeShip(e.price,0);
    }else if(e.kind==="service"&&e.id==="fitGear"){
      var tierBefore=P.shipTier;
      if(contributeShip(0,1)&&P.shipTier===tierBefore)toast("Brass Gear fitted","◆20 of refit work, worked into her boiler by Tomas's own hands.");
    }else{
      P.gold-=e.price;SFX.buy();
      if(e.kind==="item"){P.inv[e.id]++;toast(ITEMS[e.id].name+" added to your satchel")}
      else if(e.kind==="gear"){P.ownedGear[e.id]=true;toast(GEAR[e.id].name+" acquired","Equip it from MENU → GEAR")}
      else if(e.kind==="orb"){P.orbsOwned[e.id]++;toast(ORBS[e.id].name+" acquired","Slot it from MENU → ORBS")}
    }
  }
  updateHUD();renderShop();
}
function fadeRest(){
  var f=$("fade");f.style.opacity="1";SFX.heal();
  setTimeout(function(){
    var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();renderShop();
    toast("You wake to gulls and morning light","HP and MP fully restored.");
    f.style.opacity="0";
  },750);
}
