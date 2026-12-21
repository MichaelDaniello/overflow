/* Leviathan game script 003 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ---------- game state ---------- */
var P={
  x:45.5,y:33.5,dir:"up",speed:0,mode:"foot",map:"world",started:false,
  lv:1,xp:0,xpNext:30,gold:85,hp:42,mp:14,
  inv:{potion:2,tonic:1,herb:1,bread:1,shell:0,gear:0},
  ownedGear:{traveler:true,sailcloth:true},
  equipped:{weapon:"traveler",armor:"sailcloth",charm:null},
  orbsOwned:{ember:0,tide:0,mend:0,gale:0,frost:0,umbral:0},
  sockets:{weapon:[null,null],armor:[null]},
  activeOrb:null,slowT:0,atkCd:0,castCd:0,hurtCd:0,swingT:0,castAnimT:0,walkPh:0,moving:false,
  wrenJoined:true,shipFund:0,shipGoal:150,shipTier:0,visitedIsland:false,
  enteredDungeon:false,hasHeart:false,heartDelivered:false,gotTideOrb:false,returnedHome:false,farSeaWarned:false,
  tomasOrbSeen:false,tomasTierSeen:0,ysoltOrbSeen:false,pellOrbSeen:false,faints:0,
  marenJoined:false,visitedLantern:false,visitedVharune:false,visitedHollow:false,enteredGrotto:false,enteredDeep:false
};
var SHIP_HOME={x:69.5,y:60.5,heading:Math.PI/2};       /* Gulvane mooring, bow to open water */
var SHIP_ISLE={x:48,y:84,heading:0};                   /* Sothmere landing, bow to open water */
var ship={x:SHIP_HOME.x,y:SHIP_HOME.y,heading:SHIP_HOME.heading,speed:0,vx:0,vy:0};
function shipAtHarbor(){return P.mode!=="sail"&&dist(ship.x,ship.y,SHIP_HOME.x,SHIP_HOME.y)<2.5}
function shipLocation(){
  if(P.mode==="sail")return"At sea, with you at her wheel";
  if(shipAtHarbor())return"Moored at the Gulvane Harbor pier";
  var spots=[[SHIP_ISLE.x,SHIP_ISLE.y,"Sothmere Isle"],[86.2,65.5,"Lantern Rock"],
             [86.5,74.5,"Vharune"],[58.5,91.5,"the Hollow Crown"]];
  for(var i=0;i<spots.length;i++)
    if(dist(ship.x,ship.y,spots[i][0],spots[i][1])<3)return"Moored at the "+spots[i][2]+" landing";
  return"Anchored out on the water";
}
function placeFollowers(){
  if(P.wrenJoined){wrenNPC.x=P.x-1.1;wrenNPC.y=P.y+.8}
  if(P.marenJoined&&typeof marenNPC!=="undefined"&&marenNPC){marenNPC.x=P.x+1.1;marenNPC.y=P.y+.8}
}
function angleLerp(a,b,t){
  var d=(b-a)%(Math.PI*2);
  if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;
  return a+d*t;
}
function stats(){
  var w=GEAR[P.equipped.weapon],a=GEAR[P.equipped.armor],c=P.equipped.charm?GEAR[P.equipped.charm]:null;
  return{atk:6+(w.atk||0)+(P.lv-1)*2,def:2+(a.def||0)+(c&&c.def||0),
    maxHp:42+(P.lv-1)*7+(c&&c.maxHp||0),maxMp:14+(P.lv-1)*3+(c&&c.maxMp||0)};
}
function slottedOrbs(){
  var out=[];["weapon","armor"].forEach(function(slot){P.sockets[slot].forEach(function(o,i){if(o)out.push({orb:o,slot:slot,index:i})})});
  return out;
}
function currentSpell(){
  var sl=slottedOrbs();if(!sl.length)return null;
  var found=sl.filter(function(s){return s.orb===P.activeOrb});
  return found.length?found[0].orb:sl[0].orb;
}
function ensureSockets(){
  ["weapon","armor"].forEach(function(slot){
    var n=GEAR[P.equipped[slot]].sockets||0;
    while(P.sockets[slot].length<n)P.sockets[slot].push(null);
    while(P.sockets[slot].length>n){var o=P.sockets[slot].pop();if(o)P.orbsOwned[o]++}
  });
  if(P.activeOrb&&!slottedOrbs().some(function(s){return s.orb===P.activeOrb}))P.activeOrb=null;
}
function socketDots(slot){
  var out='<span style="letter-spacing:3px;font-size:15px">';
  P.sockets[slot].forEach(function(o){out+='<span style="color:'+(o?ORBS[o].color:"#7a9ab0")+'">●</span>'});
  return out+'</span>';
}

/* ---------- townsfolk ---------- */
var npcs=[];
function addNPC(o){
  o.x+=.5;o.y+=.5;o.homeX=o.x;o.homeY=o.y;o.dir=o.dir||"down";
  o.wpIndex=0;o.wait=rand(0,2);o.speed=o.speed||1.5;o.walkPh=rand(0,6);o.moving=false;
  if(o.waypoints)o.waypoints=o.waypoints.map(function(w){return[w[0]+.5,w[1]+.5]});
  npcs.push(o);return o;
}
addNPC({name:"Mother Hessa",role:"Innkeeper · Drowned Bell Inn",x:32,y:20,action:"inn",
  look:{skin:"#c98f66",hair:"#8a7a6a",bun:true,tunic:"#c85a4a",skirt:"#a8483a",apron:"#fff2d8"},
  lines:["Well now — the Gullwing's new captain, if the harbor gossip is true. Come in, come in. The Drowned Bell has beds, broth, and a roof that only leaks where it means to.",
    "You and Wren look after each other out there, you hear? She knows these waters better than anyone — and you, apparently, own a ship now. Funny how life goes.",
    "And mind you don't go listening at the harbor wall after dark. Some guests swear there's a bell under the water. I tell them it's the tide in the pilings. Mostly I believe that."]});
addNPC({name:"Ondine Pell",role:"Item Shop · Salt & Remedy",x:57,y:20,action:"shop:item",
  look:{skin:"#e8c49a",hair:"#2e4a5e",bun:true,tunic:"#2a9d8f",skirt:"#1f7a6e",apron:"#fff2d8"},
  lines:["Salt & Remedy, at your service. Potions, tonics, herbs — everything a body needs after the beach has had its say.",
    "The beach Tideclamps are bolder this season, and Sothmere's undercroft keeps its own hours. I'd rather sell you a potion than hear about you from Hessa."]});
addNPC({name:"Corvath Ironhand",role:"Weapon & Armor",x:25,y:36,action:"shop:gear",
  look:{skin:"#b8895e",hair:"#2a2118",bald:true,beard:true,tunic:"#6a7a8a",pants:"#4a4238",apron:"#8a6a4a"},
  lines:["Hm. Sword's honest enough, but honest won't keep a Tideclamp off your shins. Have a look at the racks — south side of the plaza, that's us.",
    "Everything here is forged in town. The old stuff — the stuff that turns up in the ruins out on Sothmere — that's another matter. Don't bring me anything that hums."]});
addNPC({name:"Ysolt the Pale",role:"Magic Shop · The Ninth Tide",x:65,y:36,action:"shop:magic",staff:true,
  look:{skin:"#f2e2cc",hair:"#e8e0d0",tunic:"#7a5ac8",skirt:"#5e42a8"},
  lines:["You carry a sword with empty sockets. Most people don't notice them. You did, or you wouldn't be standing in my doorway.",
    "Orbs, traveler. Nobody made them — power gathers in the wild places until it hardens into a sphere. Common ones wash up everywhere; shops like mine buy and sell them. Ember, Tide, Mend — I stock all three.",
    "The rare ones are another matter. The Tide Orb under Sothmere's stones is older and stronger than any of mine. They dream, a little, when worn."]});
addNPC({name:"Tomas Vane",role:"Steamwright · Vane Steamworks",x:72,y:45,action:"workshop",
  look:{skin:"#e0aa7e",hair:"#6a4a2e",hat:"#8a6a4a",tunic:"#c88a3a",pants:"#5e4a34",apron:"#a8845e"},
  lines:["Mind the boiler, she bites when she's cold. Tomas Vane — if it steams, smokes, or lifts, it's probably mine. Steamworks is right here, east end of town.",
    "That ship of yours, the Gullwing? Sound hull, tired everything else. She'll make Sothmere easy. Further seas are darker, longer, and push back — you'll want a stronger lantern, bigger fuel tanks, and a Mk II engine, in that order. ◆150 in the fund, gold and brass both welcome."]});
addNPC({name:"Wren Halloway",role:"Scout & slinger · your crew",x:44,y:34,action:"companion",
  look:{skin:"#e8b88a",hair:"#a85a2e",tunic:"#58a84a",pants:"#6a5a42",cloak:"#3e7a3a",satchel:true},
  lines:["Morning, captain. Gullwing's still floating, town's still standing, and I only had to chase two gulls off your hat. Good start.",
    "Plan's the same as we said: sail southwest to Sothmere and see what's humming under those standing stones. Split what we earn, put the rest toward her refit.",
    "I'll watch your back with this sling, same as always. Just say the word."]});
addNPC({name:"Fenna Moss",role:"Market stall",x:35,y:25,
  look:{skin:"#e0aa7e",hair:"#c89858",bun:true,tunic:"#e8a13a",skirt:"#c47f24",apron:"#fff2d8"},
  lines:["Bread's fresh, apples are honest, and the dried fish is... an acquired taste. That's the whole of my pitch.",
    "Inn and item shop north of the plaza, arms and magic south, steamworks east by the dock. Beach straight down the main street. The crabs down there have opinions."]});
addNPC({name:"Anke Sorrel",role:"Widow of the harbor",x:49,y:28,
  look:{skin:"#c98f66",hair:"#c8c0b2",bun:true,tunic:"#7a6a9a",skirt:"#5e5282",cloak:"#4a4266"},
  waypoints:[[49,28],[50,21],[42,20],[39,24],[40,29],[45,30]],
  lines:["I walk the fountain every morning. My husband carved that serpent, you know. Said he dreamed it first, then had to make it stop following him around.",
    "He was a good man. Most of what's under this town is good, too, I think. Just old. Old things dream loudly, that's all."]});
addNPC({name:"Sef the Lamplighter",role:"Lamplighter",x:51,y:30,lantern:true,
  look:{skin:"#b8895e",hair:"#3a2c20",hat:"#4a4238",tunic:"#e8bc4e",pants:"#5e4a34"},
  waypoints:[[51,30],[39,30],[39,20],[51,20]],speed:1.7,
  lines:["Lamps lit by dusk, lamps out by dawn, and never a one left dark on the harbor wall. That's the rule since before my grandfather.",
    "Why? Because things that swim up to look at the town should have to look at a light first. Now — mind you don't blow any out."]});
addNPC({name:"Joss Tallow",role:"Dockhand",x:63,y:47,carry:true,
  look:{skin:"#c98f66",hair:"#4a3826",tunic:"#a8845e",pants:"#5e4a34"},
  waypoints:[[63,47],[63,42],[58,41],[64,41],[64,45]],speed:1.9,
  lines:["Can't stop long — Vane wants these fittings before the tide turns. Everything in this town runs on steam and somebody's back.",
    "Your Gullwing's moored at the end of the pier, east side, bow to open water. Sothmere's southwest — you can't miss the standing stones, even if you'd like to."]});
addNPC({name:"Old Pell",role:"Fisherman",x:61,y:60,rod:true,
  look:{skin:"#b8895e",hair:"#d8d2c2",bald:true,beard:true,hat:"#c8b88a",tunic:"#4a7ab8",pants:"#4a4238"},
  lines:["Hush. They're listening under the hulls again. ...Ah, it's you. Sit a spell, the fish don't mind company.",
    "Sixty years I've fished this harbor. Sailors call the deep itself Leviathan — some swear it's only a name for the dark water. Some swear it's a creature. Lately, it's been paying attention."]});
addNPC({name:"Ilya Marrow",role:"Sailor, between ships",x:40,y:50,
  look:{skin:"#e0aa7e",hair:"#2a2118",headband:"#2a9d8f",tunic:"#e8d8a8",pants:"#4a6a8a"},
  waypoints:[[40,50],[30,51],[22,50],[32,48],[42,48]],speed:1.6,
  lines:["Between ships, me. Last captain sailed for the far biomes — forests past the hills, ice past that — and sent back one letter. No return address. Just a drawing of an eye.",
    "Your Gullwing could make Sothmere easy. Further than that? You'll want a crew, a better boiler, and gear that can argue with whatever lives out there."]});
addNPC({name:"Watchman Rook",role:"Town watch",x:47,y:46,
  look:{skin:"#c98f66",hair:"#3a2c20",hat:"#3a4a5e",tunic:"#4a6a9a",pants:"#3a4452",cloak:"#32465e"},
  lines:["Beach is south, traveler — straight down the main street. Tideclamps nest past the signpost: spray like a fire hose and claws like dock shears.",
    "North road's open as far as the hills, but the fog's taken the markers. Town first, Sothmere second, heroics third. That's the order that keeps people alive."]});
addNPC({name:"Mother Vess",role:"Herb-wife",x:56,y:37,
  look:{skin:"#e8c49a",hair:"#7a5a3a",bun:true,tunic:"#58a84a",skirt:"#427a38",apron:"#eef7e8"},
  waypoints:[[56,37],[54,40],[57,42],[59,39]],speed:1.2,
  lines:["Herbs for the inn, roots for Ondine, and a little something for Ysolt that we don't discuss. The garden gives what the town needs.",
    "You have the look of someone the sea has already noticed. Eat well, sleep at the inn when you're hurt, and don't slot an Orb you found humming louder than the others."]});
addNPC({name:"The Listener",role:"Hooded figure",x:17,y:24,
  look:{skin:"#e2d8c2",hair:"#3a342c",hood:"#3a4a44",tunic:"#3a4a44",pants:"#2e3833"},
  lines:["...You hear it too, then. Under the fountain. Under the harbor. The deep has a name, little sword-bearer, and the name is Leviathan.",
    "A name for the dark water, sailors say. Or a creature that the dark water hides. The stones on Sothmere hum the same note either way. Go and listen — together. Grow strong. Mend your ship."]});
addNPC({name:"Maren Quill",role:"Keeper of the east light · Lantern Rock",x:94,y:68,action:"companion2",lantern:true,
  look:{skin:"#e8c49a",hair:"#2e3a4a",bun:true,tunic:"#2a7a8a",pants:"#3a4a5e",cloak:"#1f5a6e",satchel:true},
  lines:["Mind the step. Maren Quill — I keep the east light, and I chart the water it can't reach. You're the Gullwing's captain. The lanterns gave you away; Tomas's work, I'd know it anywhere.",
    "Sothmere hums in G, Vharune's bells ring under water, and south of everything there's a ring of stones holding a light the sea won't reflect. I've charted all of it and sailed none of it. A keeper stays. That's the rule.",
    "...It was the rule. Take me with you, captain, and I'll chart it from the deck instead of the tower. I throw a fair spark, I read weather like print, and I know which dark water is only dark."]});
addNPC({name:"Anselm Rye",role:"Bell-founder · Vharune",x:85,y:89,
  look:{skin:"#b8895e",hair:"#4a3423",bald:true,beard:true,tunic:"#8a5a3a",pants:"#4a4238",apron:"#6e5238"},
  lines:["Anselm Rye. We cast bells on Vharune — harbor bells, ship bells, and the other kind. The kind that ring under water, for whatever listens down there.",
    "Below the south cliff is the Sunken Choir, where the old bells went when the cliff took the first foundry. Something down there still keeps time. If you go, go together, and mind the wraiths — they were ringers, once."]});
addNPC({name:"Sefra Marrow",role:"Stores · Vharune",x:92,y:90,
  look:{skin:"#c98f66",hair:"#d8d2c2",bun:true,tunic:"#4a8a6a",skirt:"#386e54",apron:"#fff2d8"},
  waypoints:[[92,90],[90,92],[93,93],[95,91]],speed:1.1,
  lines:["Sefra Marrow. My nephew Ilya sails out of Gulvane — if he's still between ships, tell him Vharune remembers him. Stores are mine: rope, oil, salt pork, and gossip at no extra charge.",
    "South of us the current turns ships aside unless their engines are strong. Past it there's a ring of stones the charts leave blank. The Hollow Crown. Sailors leave a coin there and don't stay to watch it taken."]});
addNPC({name:"Ivo Pell",role:"Net-mender · Vharune",x:88,y:92,
  look:{skin:"#e0aa7e",hair:"#2a2118",headband:"#b85a3a",tunic:"#e8d8a8",pants:"#5e6a4a"},
  waypoints:[[88,92],[84,93],[86,90],[90,90]],speed:1.4,
  lines:["Nets, sails, and other people's luck — I mend all three. Old Pell in Gulvane is my grandfather. He says the deep hums in G now. Out here it always did.",
    "Crabs on the south grass, wraiths in the Choir, and a light in the Crown stones that isn't in the sea. Vharune has everything, captain. Mind how you enjoy it."]});
var wrenNPC=npcs.filter(function(n){return n.name==="Wren Halloway"})[0];
var marenNPC=npcs.filter(function(n){return n.name==="Maren Quill"})[0];

/* ---------- enemies, pickups, chests ---------- */
var enemies=[];
function addEnemy(type,map,x,y,scale){
  var e={type:type,map:map,x:x+.5,y:y+.5,homeX:x+.5,homeY:y+.5,scale:scale||1,
    hp:Math.round((type==="wraith"?26:34)*(scale||1)),maxHp:Math.round((type==="wraith"?26:34)*(scale||1)),slowT:0,state:"idle",t:rand(0,3),
    sprayCd:rand(1,2.5),clampCd:0,idleSfxCd:rand(1,3),flash:0,dead:0,dir:"down",
    wanderA:rand(0,6.28),telegraph:0,lunge:0,stunT:0,walkPh:rand(0,6),moving:false,hitDx:0,hitDy:0};
  enemies.push(e);return e;
}
addEnemy("tideclamp","world",28,52,1);addEnemy("tideclamp","world",52,53,1.12);
addEnemy("tideclamp","world",72,51,.95);addEnemy("tideclamp","world",18,52,1.05);
addEnemy("tideclamp","world",35,85,1.1);addEnemy("tideclamp","world",17,81,1);
addEnemy("tideclamp","dungeon",28,17,1.05);addEnemy("tideclamp","dungeon",20,22,1);
addEnemy("wraith","dungeon",9,12,1);addEnemy("wraith","dungeon",38,13,1);
addEnemy("tideclamp","dungeon",21,8,1.15);addEnemy("wraith","dungeon",27,7,1.1);
addEnemy("tideclamp","world",80,92,1.15);addEnemy("tideclamp","world",95,93,1.2);
addEnemy("wraith","world",88,93,1.1);addEnemy("wraith","world",55,101,1.25);
addEnemy("tideclamp","world",61,101,1.2);
addEnemy("tideclamp","grotto",26,16,1.2);addEnemy("wraith","grotto",8,10,1.15);
addEnemy("wraith","grotto",35,11,1.15);addEnemy("tideclamp","grotto",19,9,1.3);
addEnemy("wraith","grotto",24,6,1.3);
addEnemy("wraith","deep",12,12,1.35);addEnemy("wraith","deep",24,12,1.35);
addEnemy("tideclamp","deep",18,10,1.4);addEnemy("wraith","deep",18,5,1.5);
var pickups=[];
function addPickup(kind,map,x,y,amount){
  pickups.push({kind:kind,map:map,x:x+.5,y:y+.5,amount:amount||1,taken:false,ph:rand(0,6.28)});
}
addPickup("herb","world",15,21,2);addPickup("gold","world",13,19,45);
addPickup("potion","world",47,49,1);addPickup("shell","world",24,53,1);
addPickup("gear","world",69,44,1);addPickup("tonic","world",68,38,1);
addPickup("bread","world",37,24,1);addPickup("potion","world",36,80,1);
addPickup("shell","world",14,90,1);addPickup("potion","dungeon",17,23,1);
addPickup("tonic","dungeon",41,14,1);addPickup("herb","dungeon",6,14,2);
addPickup("gear","world",93,82,1);addPickup("potion","world",84,94,1);
addPickup("tonic","world",97,64,1);addPickup("potion","grotto",13,21,1);
addPickup("tonic","grotto",38,12,1);addPickup("potion","deep",9,16,1);
addPickup("tonic","deep",26,16,1);addPickup("gear","grotto",5,12,1);
var chests=[];
function addChest(map,x,y,loot,label){
  chests.push({map:map,x:x+.5,y:y+.5,loot:loot,label:label,opened:false,lidT:0});
  MAPS[map].solid[y][x]=true;
}
addChest("world",60,59,{gold:60},"Dock chest");
addChest("world",12,19,{item:"herb",amount:2},"Old chest");
addChest("world",20,88,{gold:45},"Salt-crusted chest");
addChest("world",82,45,{item:"tonic",amount:1},"Weathered chest");
addChest("dungeon",8,11,{gold:80},"Drowned coffer");
addChest("dungeon",38,11,{heart:true},"Brass-bound chest");
addChest("dungeon",23,5,{orb:"tide"},"Stone reliquary");
addChest("world",98,67,{orb:"frost"},"Lantern-keeper's cache");
addChest("world",79,85,{gold:90},"Salt-crusted chest");
addChest("world",96,86,{item:"potion",amount:2},"Weathered chest");
addChest("grotto",8,8,{gold:110},"Drowned coffer");
addChest("grotto",35,8,{item:"tonic",amount:2},"Bell-founder's chest");
addChest("grotto",21,4,{orb:"gale"},"Choir reliquary");
addChest("deep",6,11,{gold:160},"Coin-offering coffer");
addChest("deep",17,3,{orb:"umbral"},"The listening reliquary");
