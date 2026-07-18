const CLASSES={
 Marine:{weapon:'Assault Rifle',health:125,speed:220,perk:'+25% health · reduced recoil'},
 Engineer:{weapon:'Shotgun',health:100,speed:210,perk:'Faster repairs · cheaper ammo'},
 Medic:{weapon:'SMG',health:100,speed:215,medkits:3,perk:'Extra medkits · faster healing'},
 Recon:{weapon:'Pistol',health:90,speed:255,perk:'Fast · quiet · silenced pistol'}
};
const WEAPONS={
 Pistol:{damage:24,rate:.28,clip:12,reserve:60,spread:.035,range:580,color:'#a8e2dd'},
 'SMG':{damage:12,rate:.085,clip:30,reserve:120,spread:.09,range:490,color:'#87d5cf'},
 'Assault Rifle':{damage:18,rate:.12,clip:30,reserve:120,spread:.055,range:620,color:'#d7e5c5'},
 Shotgun:{damage:12,pellets:7,rate:.7,clip:6,reserve:30,spread:.28,range:330,color:'#f0c77b'},
 'Harpoon Gun':{damage:90,rate:1.2,clip:1,reserve:10,spread:.015,range:800,color:'#cae9e4'},
 'Sniper Rifle':{damage:110,rate:1,clip:5,reserve:20,spread:.006,range:1000,color:'#d8f3ef'},
 Flamethrower:{damage:5,rate:.045,clip:60,reserve:180,spread:.2,range:190,color:'#ff793f'},
 'Experimental Plasma Rifle':{damage:48,rate:.35,clip:12,reserve:36,spread:.025,range:760,color:'#65f4ff'}
};
// Resist values below 1 are vulnerabilities; above 1 are resistances.
const ENEMIES={
 crawler:{name:'Vent Crawler',hp:48,speed:150,damage:11,radius:14,color:'#829b75',xp:22,pattern:'ambush',resist:{Shotgun:.7}},
 drowned:{name:'The Drowned',hp:175,speed:42,damage:17,radius:21,color:'#587f72',xp:38,pattern:'group',resist:{Pistol:1.35,Flamethrower:.65}},
 stalker:{name:'Pale Stalker',hp:82,speed:105,damage:24,radius:18,color:'#d0d4bd',xp:42,pattern:'watch',resist:{'Sniper Rifle':.6}},
 host:{name:'Leech Host',hp:105,speed:54,damage:13,radius:20,color:'#876b67',xp:45,pattern:'host',resist:{Flamethrower:.55}},
 brute:{name:'Bulkhead Brute',hp:360,speed:38,damage:39,radius:31,color:'#586b72',xp:95,pattern:'charge',resist:{SMG:1.5,'Harpoon Gun':.55}},
 screamer:{name:'Sonar Screamer',hp:72,speed:67,damage:8,radius:17,color:'#9a7e9d',xp:50,pattern:'scream',resist:{Pistol:.8}},
 mimic:{name:'Carrion Mimic',hp:88,speed:120,damage:22,radius:17,color:'#91765b',xp:48,pattern:'mimic',resist:{Shotgun:.7}},
 hunter:{name:'Glassfin Hunter',hp:115,speed:175,damage:20,radius:18,color:'#538b92',xp:62,pattern:'circle',resist:{SMG:.75}},
 deepone:{name:'The Deep One',hp:255,speed:58,damage:36,radius:25,color:'#304f50',xp:105,pattern:'silent',resist:{Flamethrower:1.4,'Experimental Plasma Rifle':.55}},
 angler:{name:'The Angler',hp:145,speed:76,damage:31,radius:23,color:'#192c30',xp:80,pattern:'lure',resist:{'Assault Rifle':.75}},
 parasite:{name:'Lamprey Parasite',hp:20,speed:145,damage:4,radius:8,color:'#ad6b62',xp:9,pattern:'latch',resist:{Shotgun:1.4,Flamethrower:.4}},
 leviathan:{name:'THE LEVIATHAN',hp:1600,speed:48,damage:42,radius:62,color:'#77374c',xp:600,pattern:'leviathan',resist:{Pistol:1.6,'Experimental Plasma Rifle':.65}}
};
const UPGRADES={vitality:{name:'Reinforced Suit',text:'+10 starting health'},damage:{name:'Hollow Points',text:'+8% weapon damage'},capacity:{name:'Deep Pockets',text:'+10% ammunition'},oxygen:{name:'Rebreather',text:'+15 oxygen'}};
