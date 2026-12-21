/* Leviathan game script 016 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION IV — Cindermere Coast, crew combos,
   fishing & cooking, and Captain Odessa Rusk =================
   A layer over the proven core and Expansions II–III, in the same
   manner: extend the data, wrap the behaviour, break nothing that
   playtested well. LEV2 save codes from earlier voyages load
   unchanged; every new field defaults in through the maps the old
   sanitizer already preserves (q.scenes / q.talk / q.aff), and new
   items, gear and Orbs ride the dynamic whitelists. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff4(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function hasOrb4(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function npcNamed4(name){return npcs.filter(function(n){return n.name===name})[0]}
/* save-safe state: booleans in q.scenes, numbers in q.talk / q.aff */
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function darkness4(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}

/* ---------- new goods: fish, meals, ember gear, the Cinder Orb ---------- */
ICON_PATHS.fish='<path d="M2 12c3.4-4.4 7.6-6.6 12-6.6 3 0 5.6 1.4 8 4.4-2.4 3-5 4.4-8 4.4C9.6 18.6 5.4 16.4 2 12z" fill="COLOR"/><path d="M3 12L1 7.5v9L3 12z" fill="COLOR" opacity=".7"/><circle cx="17" cy="10.6" r="1.5" fill="#12314e"/>';
ICON_PATHS.rod='<path d="M4 21C8 13 13 6 21 3" stroke="COLOR" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M21 3v8" stroke="#eaf7ff" stroke-width="1.4"/><circle cx="21" cy="13" r="2" fill="#e0654f"/>';
function mealUse(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    var a=heal>0?healPlayer(heal):false,b=mp>0?restoreMp(mp):false;
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. Wren approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.rod={name:"Pell's Fishing Rod",icon:"rod",color:"#c89864",
  desc:"Bamboo, brass rings, and sixty years of opinions. Fish from any pier or dock — cast, wait for the splash, strike when it bites."};
ITEMS.silverfin={name:"Silverfin",icon:"fish",color:"#b8d8e8",
  desc:"A bright harbor fish, quick as gossip. Grill it at a cook-fire, or sell it to Nils Ash on Cindermere."};
ITEMS.bellperch={name:"Bellperch",icon:"fish",color:"#e8bc4e",
  desc:"It rings very faintly when it flops. Vharune chowder was invented for this fish."};
ITEMS.rimeel={name:"Rimeel",icon:"fish",color:"#a8e2f8",
  desc:"Frostmere eel, cold as the channel it swims. Soup, with herbs, thaws the cook as much as the crew."};
ITEMS.emberkoi={name:"Emberkoi",icon:"fish",color:"#f07a3a",
  desc:"Orange as a coal, warm to the touch, and entirely unbothered by hot springs. Skewer it with emberpepper."};
ITEMS.gloomfish={name:"Gloomfish",icon:"fish",color:"#9a7ae8",
  desc:"Caught only after dark, when the listening water is polite. It glows, a little, in the pan."};
ITEMS.gullfish={name:"Golden Gullfish",icon:"fish",color:"#f2cd72",
  desc:"Rare, vain, and worth a fortune to collectors. Sister Lowtide swears the gulls applaud when one is caught."};
ITEMS.emberpepper={name:"Emberpepper",icon:"herb",color:"#e0452f",
  desc:"Cindermere's garden pride. Sweet first, then the mountain says hello. A cooking ingredient — and a dare."};
ITEMS.grilledFin={name:"Grilled Silverfin",icon:"meal",color:"#e8b88a",
  desc:"Restores 30 HP. ATK +3 for 4 minutes. Skin crisp, crew quiet, gulls jealous.",
  use:mealUse(30,0,3,0,4,"Grilled Silverfin")};
ITEMS.perchChowder={name:"Bellperch Chowder",icon:"meal",color:"#f2d98a",
  desc:"Restores 45 HP and 15 MP. DEF +3 for 4 minutes. It rings, very faintly, as you eat.",
  use:mealUse(45,15,0,3,4,"Bellperch Chowder")};
ITEMS.eelSoup={name:"Rimeel Soup",icon:"meal",color:"#a8e2f8",
  desc:"Restores 35 HP and 20 MP. ATK +2, DEF +2 for 4 minutes. Sweet, then cold, then sweet again.",
  use:mealUse(35,20,2,2,4,"Rimeel Soup")};
ITEMS.koiSkewer={name:"Emberkoi Skewer",icon:"meal",color:"#f07a3a",
  desc:"Restores 40 HP. ATK +6 for 4 minutes. The pepper and the fish agree about everything.",
  use:mealUse(40,0,6,0,4,"Emberkoi Skewer")};
ITEMS.gloomSupper={name:"Gloomfish Supper",icon:"meal",color:"#9a7ae8",
  desc:"Restores 50 HP and 25 MP. ATK +4, DEF +4 for 5 minutes. It glows, a little, on the plate.",
  use:mealUse(50,25,4,4,5,"Gloomfish Supper")};
ITEMS.captainsFeast={name:"Captain's Feast",icon:"meal",color:"#ffe08a",
  desc:"Restores 80 HP and 30 MP. ATK +8, DEF +5 for 6 minutes. Four berths, one table, no leftovers.",
  use:mealUse(80,30,8,5,6,"Captain's Feast")};
["rod","silverfin","bellperch","rimeel","emberkoi","gloomfish","gullfish",
 "emberpepper","grilledFin","perchChowder","eelSoup","koiSkewer",
 "gloomSupper","captainsFeast"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
GEAR.emberglass={slot:"weapon",name:"Emberglass Blade",icon:"sword",color:"#f28a4a",atk:19,sockets:3,
  desc:"Volcanic glass folded into bell-metal in the Emberdeep. It hums a half-note warmer than the Rimeglass. ATK +19 · 3 Orb sockets."};
GEAR.kilncoat={slot:"armor",name:"Kilnwarden Coat",icon:"armor",color:"#b85a3a",def:10,sockets:2,
  desc:"Ash-cloth, oiled canvas, and a lining that shrugs off sparks and spray alike. DEF +10 · 2 Orb sockets."};
GEAR.heartcharm={slot:"charm",name:"Heartfire Charm",icon:"charm",color:"#f07a3a",maxHp:16,maxMp:6,atk:2,
  desc:"A coal that never quite cools, set in brass by Sella Brand. Max HP +16, Max MP +6, ATK +2."};
ORBS.cinder={name:"Cinder Orb",color:"#f28a4a",spell:"Cinderfall",mp:7,
  desc:"Slot into weapon or armor to cast Cinderfall (7 MP): the mountain rains cinders on every foe close by, and they keep burning."};
if(P.orbsOwned.cinder==null)P.orbsOwned.cinder=0;
SHOPS.kilnforge={title:"SELLA'S KILNFORGE",
  greet:"Sella Brand pulls a blade from the coals and squints at your crew. “Full berths, full colors. Trade, then — mind the sparks, they have opinions.”",
  entries:[{kind:"gear",id:"kilncoat",price:420},{kind:"gear",id:"heartcharm",price:300},
           {kind:"item",id:"emberpepper",price:14},{kind:"item",id:"potion",price:18},
           {kind:"sell",id:"gear",price:36},{kind:"sell",id:"shell",price:30}]};
SHOPS.ashenrest={title:"THE ASHEN REST",
  greet:"Tamsin Vale sets out four mugs without being asked. “Beds, broth, and a hot spring out back that fixes what the mountain breaks.”",
  entries:[{kind:"service",id:"rest",price:18,name:"Rest until morning",icon:"moon",color:"#f2d98a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:10,name:"Ashen broth",icon:"meal",color:"#e8b88a",desc:"Restore 20 HP. Something in it is definitely emberkoi."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"tonic",price:28}]};
SHOPS.juna={title:"JUNA'S KITCHEN GARDEN",
  greet:"Juna Emberly tastes the soup, considers the crew, and adds pepper. “Ingredients, captain. And if you bring me fish, I'll teach the fire what to do with them.”",
  entries:[{kind:"item",id:"emberpepper",price:10},{kind:"item",id:"bread",price:7},
           {kind:"item",id:"herb",price:10},{kind:"item",id:"starfruit",price:30},
           {kind:"sell",id:"silverfin",price:16},{kind:"sell",id:"bellperch",price:22},
           {kind:"sell",id:"emberkoi",price:30}]};
SHOPS.nils={title:"NILS ASH — FISH & TACKLE",
  greet:"Nils Ash mends a net and watches the spring steam. “Rod, line, and a fair price for whatever the water gives you. Even the glowing ones. Especially those.”",
  entries:[{kind:"item",id:"rod",price:40},
           {kind:"sell",id:"silverfin",price:18},{kind:"sell",id:"bellperch",price:24},
           {kind:"sell",id:"rimeel",price:34},{kind:"sell",id:"emberkoi",price:34},
           {kind:"sell",id:"gloomfish",price:55},{kind:"sell",id:"gullfish",price:120},
           {kind:"sell",id:"shell",price:28}]};
/* older shops learn the new trade */
SHOPS.item.entries.push({kind:"item",id:"rod",price:45},
  {kind:"sell",id:"silverfin",price:14},{kind:"sell",id:"bellperch",price:20});
SHOPS.sefra.entries.push({kind:"sell",id:"silverfin",price:16});
var _renderShop4=renderShop;
renderShop=function(){
  _renderShop4();
  var who={nils:"Nils",juna:"Juna",kilnforge:"Sella"}[currentShop];
  if(!who)return;
  var body=$("shopBody");if(!body)return;
  var walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);
  var node;
  while((node=walker.nextNode())){
    if(node.nodeValue.indexOf("Ondine pays")>=0)
      node.nodeValue=node.nodeValue.split("Ondine pays").join(who+" pays");
  }
};
})();
