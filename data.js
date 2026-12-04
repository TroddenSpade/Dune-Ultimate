// Auto-generated base-game data (Dune: Imperium)
window.DATA = window.DATA || {};
DATA.SPACES = [
 {
  "id": "imperial-favor",
  "name": "Conspire",
  "area": "emperor",
  "icon": "emperor",
  "cost": [
   {
    "kind": "spice",
    "n": 4,
    "arg": ""
   }
  ],
  "gain": [
   {
    "kind": "solari",
    "n": 5,
    "arg": ""
   },
   {
    "kind": "troops",
    "n": 2,
    "arg": ""
   },
   {
    "kind": "intrigue",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "emperor",
  "req": "",
  "maker": false,
  "control": "",
  "text": "Pay 4 spice: 5 Solari, 2 troops and an intrigue card.",
  "module": ""
 },
 {
  "id": "court-stipend",
  "name": "Wealth",
  "area": "emperor",
  "icon": "emperor",
  "cost": [],
  "gain": [
   {
    "kind": "solari",
    "n": 2,
    "arg": ""
   }
  ],
  "combat": false,
  "faction": "emperor",
  "req": "",
  "maker": false,
  "control": "",
  "text": "2 Solari.",
  "module": ""
 },
 {
  "id": "heighliner",
  "name": "Heighliner",
  "area": "guild",
  "icon": "guild",
  "cost": [
   {
    "kind": "spice",
    "n": 6,
    "arg": ""
   }
  ],
  "gain": [
   {
    "kind": "troops",
    "n": 5,
    "arg": ""
   },
   {
    "kind": "water",
    "n": 2,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "guild",
  "req": "",
  "maker": false,
  "control": "",
  "text": "Pay 6 spice: 5 troops and 2 water.",
  "module": ""
 },
 {
  "id": "foldspace",
  "name": "Foldspace",
  "area": "guild",
  "icon": "guild",
  "cost": [],
  "gain": [
   {
    "kind": "foldspace",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": false,
  "faction": "guild",
  "req": "",
  "maker": false,
  "control": "",
  "text": "Take a Foldspace card: it opens any space.",
  "module": ""
 },
 {
  "id": "breeding",
  "name": "Selective Breeding",
  "area": "bg",
  "icon": "bg",
  "cost": [
   {
    "kind": "spice",
    "n": 2,
    "arg": ""
   }
  ],
  "gain": [
   {
    "kind": "draw",
    "n": 2,
    "arg": ""
   },
   {
    "kind": "trash",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": false,
  "faction": "bg",
  "req": "",
  "maker": false,
  "control": "",
  "text": "Pay 2 spice: draw 2 cards, then trash a card.",
  "module": ""
 },
 {
  "id": "secrets",
  "name": "Secrets",
  "area": "bg",
  "icon": "bg",
  "cost": [],
  "gain": [
   {
    "kind": "intrigue",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "secrets",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": false,
  "faction": "bg",
  "req": "",
  "maker": false,
  "control": "",
  "text": "An intrigue card, and one from every rival holding 4 or more.",
  "module": ""
 },
 {
  "id": "warriors",
  "name": "Hardy Warriors",
  "area": "fremen",
  "icon": "fremen",
  "cost": [
   {
    "kind": "water",
    "n": 1,
    "arg": ""
   }
  ],
  "gain": [
   {
    "kind": "troops",
    "n": 2,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "fremen",
  "req": "",
  "maker": false,
  "control": "",
  "text": "Pay 1 water: 2 troops.",
  "module": ""
 },
 {
  "id": "stillsuits",
  "name": "Stillsuits",
  "area": "fremen",
  "icon": "fremen",
  "cost": [],
  "gain": [
   {
    "kind": "water",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "fremen",
  "req": "",
  "maker": false,
  "control": "",
  "text": "1 water.",
  "module": ""
 },
 {
  "id": "oratory",
  "name": "Hall of Oratory",
  "area": "landsraad",
  "icon": "landsraad",
  "cost": [],
  "gain": [
   {
    "kind": "troops",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "",
  "req": "",
  "maker": false,
  "control": "",
  "text": "1 troop and 1 persuasion this round.",
  "module": ""
 },
 {
  "id": "swordmaster",
  "name": "Swordmaster",
  "area": "landsraad",
  "icon": "landsraad",
  "cost": [],
  "gain": [],
  "combat": false,
  "faction": "",
  "req": "noswordmaster",
  "maker": false,
  "control": "",
  "options": [
   {
    "label": "8 Solari",
    "cost": [
     {
      "kind": "solari",
      "n": 8,
      "arg": ""
     }
    ],
    "gain": [
     {
      "kind": "swordmaster",
      "n": 1,
      "arg": ""
     }
    ]
   },
   {
    "label": "6 spice",
    "cost": [
     {
      "kind": "spice",
      "n": 6,
      "arg": ""
     }
    ],
    "gain": [
     {
      "kind": "swordmaster",
      "n": 1,
      "arg": ""
     }
    ]
   },
   {
    "label": "4 water",
    "cost": [
     {
      "kind": "water",
      "n": 4,
      "arg": ""
     }
    ],
    "gain": [
     {
      "kind": "swordmaster",
      "n": 1,
      "arg": ""
     }
    ]
   },
   {
    "label": "1 victory point",
    "cost": [
     {
      "kind": "vp",
      "n": 1,
      "arg": ""
     }
    ],
    "gain": [
     {
      "kind": "swordmaster",
      "n": 1,
      "arg": ""
     }
    ]
   }
  ],
  "text": "Pay 8 Solari, 6 spice, 4 water or 1 victory point: your third agent, from now on.",
  "module": ""
 },
 {
  "id": "mentat",
  "name": "Mentat",
  "area": "landsraad",
  "icon": "landsraad",
  "cost": [
   {
    "kind": "solari",
    "n": 2,
    "arg": ""
   }
  ],
  "gain": [
   {
    "kind": "draw",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "mentat",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": false,
  "faction": "",
  "req": "",
  "maker": false,
  "control": "",
  "text": "Pay 2 Solari: draw a card and take the Mentat, an extra agent this round.",
  "module": ""
 },
 {
  "id": "rally",
  "name": "Rally Troops",
  "area": "landsraad",
  "icon": "landsraad",
  "cost": [
   {
    "kind": "solari",
    "n": 4,
    "arg": ""
   }
  ],
  "gain": [
   {
    "kind": "troops",
    "n": 4,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "",
  "req": "",
  "maker": false,
  "control": "",
  "text": "Pay 4 Solari: 4 troops.",
  "module": ""
 },
 {
  "id": "council",
  "name": "High Council",
  "area": "landsraad",
  "icon": "landsraad",
  "cost": [
   {
    "kind": "solari",
    "n": 5,
    "arg": ""
   }
  ],
  "gain": [
   {
    "kind": "council",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": false,
  "faction": "",
  "req": "nocouncil",
  "maker": false,
  "control": "",
  "text": "Pay 5 Solari: a seat on the Council, worth 2 persuasion every time you reveal.",
  "module": ""
 },
 {
  "id": "sell",
  "name": "Sell Melange",
  "area": "choam",
  "icon": "spice",
  "cost": [],
  "gain": [],
  "combat": false,
  "faction": "",
  "req": "",
  "maker": false,
  "control": "",
  "options": [
   {
    "label": "2 spice → 6 Solari",
    "cost": [
     {
      "kind": "spice",
      "n": 2,
      "arg": ""
     }
    ],
    "gain": [
     {
      "kind": "solari",
      "n": 6,
      "arg": ""
     }
    ]
   },
   {
    "label": "3 spice → 8 Solari",
    "cost": [
     {
      "kind": "spice",
      "n": 3,
      "arg": ""
     }
    ],
    "gain": [
     {
      "kind": "solari",
      "n": 8,
      "arg": ""
     }
    ]
   },
   {
    "label": "4 spice → 10 Solari",
    "cost": [
     {
      "kind": "spice",
      "n": 4,
      "arg": ""
     }
    ],
    "gain": [
     {
      "kind": "solari",
      "n": 10,
      "arg": ""
     }
    ]
   },
   {
    "label": "5 spice → 12 Solari",
    "cost": [
     {
      "kind": "spice",
      "n": 5,
      "arg": ""
     }
    ],
    "gain": [
     {
      "kind": "solari",
      "n": 12,
      "arg": ""
     }
    ]
   }
  ],
  "text": "Sell 2 to 5 spice for Solari.",
  "module": ""
 },
 {
  "id": "contract",
  "name": "Secure Contract",
  "area": "choam",
  "icon": "spice",
  "cost": [],
  "gain": [
   {
    "kind": "solari",
    "n": 3,
    "arg": ""
   }
  ],
  "combat": false,
  "faction": "",
  "req": "",
  "maker": false,
  "control": "",
  "text": "3 Solari.",
  "module": ""
 },
 {
  "id": "arrakeen",
  "name": "Arrakeen",
  "area": "city",
  "icon": "city",
  "cost": [],
  "gain": [
   {
    "kind": "troops",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "draw",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "",
  "req": "",
  "maker": false,
  "control": "solari",
  "text": "1 troop and a card. Whoever controls Arrakeen gets 1 Solari.",
  "module": ""
 },
 {
  "id": "carthag",
  "name": "Carthag",
  "area": "city",
  "icon": "city",
  "cost": [],
  "gain": [
   {
    "kind": "troops",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "intrigue",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "",
  "req": "",
  "maker": false,
  "control": "solari",
  "text": "1 troop and an intrigue card. Whoever controls Carthag gets 1 Solari.",
  "module": ""
 },
 {
  "id": "research",
  "name": "Research Station",
  "area": "city",
  "icon": "city",
  "cost": [
   {
    "kind": "water",
    "n": 2,
    "arg": ""
   }
  ],
  "gain": [
   {
    "kind": "draw",
    "n": 3,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "",
  "req": "",
  "maker": false,
  "control": "",
  "text": "Pay 2 water: draw 3 cards.",
  "module": ""
 },
 {
  "id": "sietch",
  "name": "Sietch Tabr",
  "area": "city",
  "icon": "city",
  "cost": [],
  "gain": [
   {
    "kind": "troops",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "water",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "",
  "req": "fremen2",
  "maker": false,
  "control": "",
  "text": "Needs 2 Fremen influence: 1 troop and 1 water.",
  "module": ""
 },
 {
  "id": "imperial-basin",
  "name": "Imperial Basin",
  "area": "desert",
  "icon": "spice",
  "cost": [],
  "gain": [
   {
    "kind": "spice",
    "n": 1,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "",
  "req": "",
  "maker": true,
  "control": "spice",
  "text": "1 spice, plus any spice the makers left. Whoever controls it gets 1 spice.",
  "module": ""
 },
 {
  "id": "hagga",
  "name": "Hagga Basin",
  "area": "desert",
  "icon": "spice",
  "cost": [
   {
    "kind": "water",
    "n": 1,
    "arg": ""
   }
  ],
  "gain": [
   {
    "kind": "spice",
    "n": 2,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "",
  "req": "",
  "maker": true,
  "control": "",
  "text": "Pay 1 water: 2 spice, plus any the makers left.",
  "module": ""
 },
 {
  "id": "great-flat",
  "name": "The Great Flat",
  "area": "desert",
  "icon": "spice",
  "cost": [
   {
    "kind": "water",
    "n": 2,
    "arg": ""
   }
  ],
  "gain": [
   {
    "kind": "spice",
    "n": 3,
    "arg": ""
   }
  ],
  "combat": true,
  "faction": "",
  "req": "",
  "maker": true,
  "control": "",
  "text": "Pay 2 water: 3 spice, plus any the makers left.",
  "module": ""
 }
];
DATA.CARDS = [
 {
  "id": "convincing-argument",
  "name": "Convincing Argument",
  "cost": 0,
  "faction": "",
  "icons": [],
  "agent": [],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "starter",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "dagger",
  "name": "Dagger",
  "cost": 0,
  "faction": "",
  "icons": [
   "landsraad"
  ],
  "agent": [],
  "reveal": [
   {
    "kind": "swords",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "starter",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "diplomacy",
  "name": "Diplomacy",
  "cost": 0,
  "faction": "",
  "icons": [
   "emperor",
   "guild",
   "bg",
   "fremen"
  ],
  "agent": [],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "starter",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "dune-planet",
  "name": "Dune, the Desert Planet",
  "cost": 0,
  "faction": "",
  "icons": [
   "spice"
  ],
  "agent": [],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "starter",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "reconnaissance",
  "name": "Reconnaissance",
  "cost": 0,
  "faction": "",
  "icons": [
   "city"
  ],
  "agent": [],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "starter",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "seek-allies",
  "name": "Seek Allies",
  "cost": 0,
  "faction": "",
  "icons": [
   "emperor",
   "guild",
   "bg",
   "fremen"
  ],
  "agent": [
   {
    "kind": "trashself",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "starter",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "signet-ring",
  "name": "Signet Ring",
  "cost": 0,
  "faction": "",
  "icons": [
   "landsraad",
   "city",
   "spice"
  ],
  "agent": [
   {
    "kind": "signet",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "starter",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "liaison",
  "name": "Arrakis Liaison",
  "cost": 2,
  "faction": "fremen",
  "icons": [
   "landsraad",
   "city"
  ],
  "agent": [],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "reserve",
  "text": "",
  "copies": 8,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "monopoly",
  "name": "The Spice Must Flow",
  "cost": 9,
  "faction": "",
  "icons": [],
  "agent": [],
  "reveal": [
   {
    "kind": "spice",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [
   {
    "kind": "vp",
    "n": 1,
    "arg": ""
   }
  ],
  "kind": "reserve",
  "text": "",
  "copies": 10,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "foldspace-card",
  "name": "Foldspace",
  "cost": 0,
  "faction": "",
  "icons": [
   "emperor",
   "guild",
   "bg",
   "fremen",
   "landsraad",
   "city",
   "spice"
  ],
  "agent": [
   {
    "kind": "draw",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "trashself",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "foldspace",
  "text": "",
  "copies": 6,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "arrakis-recruiter",
  "name": "Arrakis Recruiter",
  "cost": 2,
  "faction": "",
  "icons": [
   "city"
  ],
  "agent": [
   {
    "kind": "troops",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "swords",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "assassination-mission",
  "name": "Assassination Mission",
  "cost": 1,
  "faction": "",
  "icons": [],
  "agent": [],
  "reveal": [
   {
    "kind": "swords",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "solari",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "onTrash": [
   {
    "kind": "solari",
    "n": 4,
    "arg": ""
   }
  ],
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "bg-initiate",
  "name": "Bene Gesserit Initiate",
  "cost": 3,
  "faction": "bg",
  "icons": [
   "landsraad",
   "city",
   "spice"
  ],
  "agent": [
   {
    "kind": "draw",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "sister",
  "name": "Bene Gesserit Sister",
  "cost": 3,
  "faction": "bg",
  "icons": [
   "bg",
   "landsraad"
  ],
  "agent": [],
  "reveal": [
   {
    "kind": "or",
    "n": 1,
    "arg": "",
    "or": [
     [
      {
       "kind": "persuasion",
       "n": 2,
       "arg": ""
      }
     ],
     [
      {
       "kind": "swords",
       "n": 2,
       "arg": ""
      }
     ]
    ]
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "carryall",
  "name": "Carryall",
  "cost": 5,
  "faction": "",
  "icons": [
   "spice"
  ],
  "agent": [
   {
    "kind": "carryall",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "spice",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "chani",
  "name": "Chani",
  "cost": 5,
  "faction": "fremen",
  "icons": [
   "fremen",
   "city",
   "spice"
  ],
  "agent": [],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   },
   {
    "kind": "retreat",
    "n": 99,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [
   {
    "kind": "water",
    "n": 1,
    "arg": ""
   }
  ],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "choam-directorship",
  "name": "CHOAM Directorship",
  "cost": 8,
  "faction": "",
  "icons": [],
  "agent": [],
  "reveal": [
   {
    "kind": "solari",
    "n": 3,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [
   {
    "kind": "inf",
    "n": 1,
    "arg": "emperor"
   },
   {
    "kind": "inf",
    "n": 1,
    "arg": "guild"
   },
   {
    "kind": "inf",
    "n": 1,
    "arg": "bg"
   },
   {
    "kind": "inf",
    "n": 1,
    "arg": "fremen"
   }
  ],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "crysknife",
  "name": "Crysknife",
  "cost": 3,
  "faction": "fremen",
  "icons": [
   "fremen",
   "spice"
  ],
  "agent": [
   {
    "kind": "solari",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "swords",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "if",
    "n": 1,
    "arg": "card:fremen",
    "then": [
     {
      "kind": "inf",
      "n": 1,
      "arg": "fremen"
     }
    ]
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "dr-yueh",
  "name": "Dr. Yueh",
  "cost": 1,
  "faction": "",
  "icons": [
   "city"
  ],
  "agent": [
   {
    "kind": "draw",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "duncan-idaho",
  "name": "Duncan Idaho",
  "cost": 4,
  "faction": "",
  "icons": [
   "city"
  ],
  "agent": [
   {
    "kind": "pay",
    "n": 1,
    "arg": "",
    "then": [
     {
      "kind": "troops",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "draw",
      "n": 1,
      "arg": ""
     }
    ],
    "cost": [
     {
      "kind": "water",
      "n": 1,
      "arg": ""
     }
    ]
   }
  ],
  "reveal": [
   {
    "kind": "water",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "swords",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "fedaykin",
  "name": "Fedaykin Death Commando",
  "cost": 3,
  "faction": "fremen",
  "icons": [
   "city",
   "spice"
  ],
  "agent": [
   {
    "kind": "trash",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "if",
    "n": 1,
    "arg": "card:fremen",
    "then": [
     {
      "kind": "swords",
      "n": 3,
      "arg": ""
     }
    ]
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "firm-grip",
  "name": "Firm Grip",
  "cost": 4,
  "faction": "emperor",
  "icons": [
   "emperor",
   "landsraad"
  ],
  "agent": [
   {
    "kind": "pay",
    "n": 1,
    "arg": "",
    "then": [
     {
      "kind": "or",
      "n": 1,
      "arg": "",
      "or": [
       [
        {
         "kind": "inf",
         "n": 1,
         "arg": "guild"
        }
       ],
       [
        {
         "kind": "inf",
         "n": 1,
         "arg": "bg"
        }
       ],
       [
        {
         "kind": "inf",
         "n": 1,
         "arg": "fremen"
        }
       ]
      ]
     }
    ],
    "cost": [
     {
      "kind": "solari",
      "n": 2,
      "arg": ""
     }
    ]
   }
  ],
  "reveal": [
   {
    "kind": "if",
    "n": 1,
    "arg": "ally:emperor",
    "then": [
     {
      "kind": "persuasion",
      "n": 4,
      "arg": ""
     }
    ]
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "fremen-camp",
  "name": "Fremen Camp",
  "cost": 4,
  "faction": "fremen",
  "icons": [
   "spice"
  ],
  "agent": [
   {
    "kind": "pay",
    "n": 1,
    "arg": "",
    "then": [
     {
      "kind": "troops",
      "n": 3,
      "arg": ""
     }
    ],
    "cost": [
     {
      "kind": "spice",
      "n": 2,
      "arg": ""
     }
    ]
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   },
   {
    "kind": "swords",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "gene-manipulation",
  "name": "Gene Manipulation",
  "cost": 3,
  "faction": "bg",
  "icons": [
   "landsraad",
   "city"
  ],
  "agent": [
   {
    "kind": "trash",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "if",
    "n": 1,
    "arg": "card:bg",
    "then": [
     {
      "kind": "spice",
      "n": 2,
      "arg": ""
     }
    ]
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "guild-administrator",
  "name": "Guild Administrator",
  "cost": 2,
  "faction": "guild",
  "icons": [
   "guild",
   "spice"
  ],
  "agent": [
   {
    "kind": "trash",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "guild-ambassador",
  "name": "Guild Ambassador",
  "cost": 4,
  "faction": "guild",
  "icons": [
   "landsraad"
  ],
  "agent": [
   {
    "kind": "or",
    "n": 1,
    "arg": "",
    "or": [
     [
      {
       "kind": "inf",
       "n": 1,
       "arg": "guild"
      }
     ],
     [
      {
       "kind": "spice",
       "n": 2,
       "arg": ""
      }
     ]
    ]
   }
  ],
  "reveal": [
   {
    "kind": "if",
    "n": 1,
    "arg": "ally:guild",
    "then": [
     {
      "kind": "pay",
      "n": 1,
      "arg": "",
      "then": [
       {
        "kind": "vp",
        "n": 1,
        "arg": ""
       }
      ],
      "cost": [
       {
        "kind": "spice",
        "n": 3,
        "arg": ""
       }
      ]
     }
    ]
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "guild-bankers",
  "name": "Guild Bankers",
  "cost": 3,
  "faction": "guild",
  "icons": [
   "emperor",
   "guild",
   "landsraad"
  ],
  "agent": [],
  "reveal": [
   {
    "kind": "smf",
    "n": 3,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "gun-thopter",
  "name": "Gun Thopter",
  "cost": 4,
  "faction": "",
  "icons": [
   "city",
   "spice"
  ],
  "agent": [
   {
    "kind": "oppgarrison",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "swords",
    "n": 3,
    "arg": ""
   },
   {
    "kind": "deployx",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "gurney-halleck",
  "name": "Gurney Halleck",
  "cost": 6,
  "faction": "",
  "icons": [
   "city"
  ],
  "agent": [
   {
    "kind": "troops",
    "n": 2,
    "arg": ""
   },
   {
    "kind": "draw",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   },
   {
    "kind": "pay",
    "n": 1,
    "arg": "",
    "then": [
     {
      "kind": "troops",
      "n": 2,
      "arg": ""
     },
     {
      "kind": "deployx",
      "n": 2,
      "arg": ""
     }
    ],
    "cost": [
     {
      "kind": "solari",
      "n": 3,
      "arg": ""
     }
    ]
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "imperial-spy",
  "name": "Imperial Spy",
  "cost": 2,
  "faction": "emperor",
  "icons": [
   "emperor"
  ],
  "agent": [
   {
    "kind": "pay",
    "n": 1,
    "arg": "",
    "then": [
     {
      "kind": "intrigue",
      "n": 1,
      "arg": ""
     }
    ],
    "cost": [
     {
      "kind": "trashself",
      "n": 1,
      "arg": ""
     }
    ]
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "swords",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "kwisatz-haderach",
  "name": "Kwisatz Haderach",
  "cost": 8,
  "faction": "bg",
  "icons": [],
  "agent": [
   {
    "kind": "kwisatz",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "draw",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "lady-jessica",
  "name": "Lady Jessica",
  "cost": 7,
  "faction": "bg",
  "icons": [
   "bg",
   "landsraad",
   "city",
   "spice"
  ],
  "agent": [
   {
    "kind": "draw",
    "n": 2,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 3,
    "arg": ""
   },
   {
    "kind": "swords",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [
   {
    "kind": "infany",
    "n": 1,
    "arg": ""
   }
  ],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "liet-kynes",
  "name": "Liet Kynes",
  "cost": 5,
  "faction": "emperor",
  "icons": [
   "fremen",
   "city"
  ],
  "agent": [],
  "reveal": [
   {
    "kind": "perfaction",
    "n": 2,
    "arg": "fremen"
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [
   {
    "kind": "inf",
    "n": 1,
    "arg": "emperor"
   }
  ],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "fremen",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "missionaria",
  "name": "Missionaria Protectiva",
  "cost": 1,
  "faction": "bg",
  "icons": [
   "city"
  ],
  "agent": [
   {
    "kind": "if",
    "n": 1,
    "arg": "card:bg",
    "then": [
     {
      "kind": "infany",
      "n": 1,
      "arg": ""
     }
    ]
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "opulence",
  "name": "Opulence",
  "cost": 6,
  "faction": "emperor",
  "icons": [
   "emperor"
  ],
  "agent": [
   {
    "kind": "solari",
    "n": 3,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "pay",
    "n": 1,
    "arg": "",
    "then": [
     {
      "kind": "vp",
      "n": 1,
      "arg": ""
     }
    ],
    "cost": [
     {
      "kind": "solari",
      "n": 6,
      "arg": ""
     }
    ]
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "other-memory",
  "name": "Other Memory",
  "cost": 4,
  "faction": "bg",
  "icons": [
   "city",
   "spice"
  ],
  "agent": [
   {
    "kind": "or",
    "n": 1,
    "arg": "",
    "or": [
     [
      {
       "kind": "draw",
       "n": 1,
       "arg": ""
      }
     ],
     [
      {
       "kind": "bgdiscard",
       "n": 1,
       "arg": ""
      }
     ]
    ]
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "piter-de-vries",
  "name": "Piter De Vries",
  "cost": 5,
  "faction": "",
  "icons": [
   "landsraad",
   "city"
  ],
  "agent": [
   {
    "kind": "intrigue",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 3,
    "arg": ""
   },
   {
    "kind": "swords",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "power-play",
  "name": "Power Play",
  "cost": 5,
  "faction": "",
  "icons": [
   "emperor",
   "guild",
   "bg",
   "fremen"
  ],
  "agent": [
   {
    "kind": "spaceinf",
    "n": 2,
    "arg": ""
   },
   {
    "kind": "trashself",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 3,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "mohiam",
  "name": "Reverend Mother Mohiam",
  "cost": 6,
  "faction": "emperor",
  "icons": [
   "emperor",
   "bg"
  ],
  "agent": [
   {
    "kind": "if",
    "n": 1,
    "arg": "card:bg",
    "then": [
     {
      "kind": "oppdiscard",
      "n": 2,
      "arg": ""
     }
    ]
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   },
   {
    "kind": "spice",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "bg",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "sardaukar-infantry",
  "name": "Sardaukar Infantry",
  "cost": 1,
  "faction": "emperor",
  "icons": [],
  "agent": [],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "swords",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "legion",
  "name": "Sardaukar Legion",
  "cost": 5,
  "faction": "emperor",
  "icons": [
   "emperor",
   "landsraad"
  ],
  "agent": [
   {
    "kind": "troops",
    "n": 2,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "deployx",
    "n": 3,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "scout",
  "name": "Scout",
  "cost": 1,
  "faction": "",
  "icons": [
   "city",
   "spice"
  ],
  "agent": [],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "swords",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "retreat",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "shifting-allegiances",
  "name": "Shifting Allegiances",
  "cost": 3,
  "faction": "",
  "icons": [
   "landsraad",
   "spice"
  ],
  "agent": [
   {
    "kind": "pay",
    "n": 1,
    "arg": "",
    "then": [
     {
      "kind": "infany",
      "n": 2,
      "arg": ""
     }
    ],
    "cost": [
     {
      "kind": "loseinf",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "spice",
      "n": 2,
      "arg": ""
     }
    ]
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "sietch-reverend-mother",
  "name": "Sietch Reverend Mother",
  "cost": 4,
  "faction": "bg",
  "icons": [
   "bg",
   "fremen"
  ],
  "agent": [
   {
    "kind": "trash",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "if",
    "n": 1,
    "arg": "card:fremen",
    "then": [
     {
      "kind": "persuasion",
      "n": 3,
      "arg": ""
     },
     {
      "kind": "spice",
      "n": 1,
      "arg": ""
     }
    ]
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "fremen",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "smugglers-thopter",
  "name": "Smuggler's Thopter",
  "cost": 4,
  "faction": "guild",
  "icons": [
   "spice"
  ],
  "agent": [
   {
    "kind": "if",
    "n": 1,
    "arg": "inf:guild:2",
    "then": [
     {
      "kind": "draw",
      "n": 2,
      "arg": ""
     }
    ]
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "spice",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "space-travel",
  "name": "Space Travel",
  "cost": 3,
  "faction": "guild",
  "icons": [
   "guild"
  ],
  "agent": [
   {
    "kind": "draw",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "spice-hunter",
  "name": "Spice Hunter",
  "cost": 2,
  "faction": "fremen",
  "icons": [
   "fremen",
   "spice"
  ],
  "agent": [],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "swords",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "if",
    "n": 1,
    "arg": "card:fremen",
    "then": [
     {
      "kind": "spice",
      "n": 1,
      "arg": ""
     }
    ]
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "spice-smugglers",
  "name": "Spice Smugglers",
  "cost": 2,
  "faction": "guild",
  "icons": [
   "city"
  ],
  "agent": [
   {
    "kind": "pay",
    "n": 1,
    "arg": "",
    "then": [
     {
      "kind": "inf",
      "n": 1,
      "arg": "guild"
     },
     {
      "kind": "solari",
      "n": 3,
      "arg": ""
     }
    ],
    "cost": [
     {
      "kind": "spice",
      "n": 2,
      "arg": ""
     }
    ]
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "swords",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "stilgar",
  "name": "Stilgar",
  "cost": 5,
  "faction": "fremen",
  "icons": [
   "fremen",
   "city",
   "spice"
  ],
  "agent": [
   {
    "kind": "water",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   },
   {
    "kind": "swords",
    "n": 3,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "test-of-humanity",
  "name": "Test of Humanity",
  "cost": 3,
  "faction": "bg",
  "icons": [
   "bg",
   "landsraad",
   "city"
  ],
  "agent": [
   {
    "kind": "oppchoose",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "voice",
  "name": "The Voice",
  "cost": 2,
  "faction": "bg",
  "icons": [
   "city",
   "spice"
  ],
  "agent": [
   {
    "kind": "voice",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 2,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 2,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "thufir-hawat",
  "name": "Thufir Hawat",
  "cost": 5,
  "faction": "",
  "icons": [
   "emperor",
   "guild",
   "bg",
   "fremen",
   "city",
   "spice"
  ],
  "agent": [
   {
    "kind": "draw",
    "n": 1,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "persuasion",
    "n": 1,
    "arg": ""
   },
   {
    "kind": "intrigue",
    "n": 1,
    "arg": ""
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 },
 {
  "id": "worm-riders",
  "name": "Worm Riders",
  "cost": 6,
  "faction": "fremen",
  "icons": [
   "city",
   "spice"
  ],
  "agent": [
   {
    "kind": "spice",
    "n": 2,
    "arg": ""
   }
  ],
  "reveal": [
   {
    "kind": "if",
    "n": 1,
    "arg": "inf:fremen:2",
    "then": [
     {
      "kind": "swords",
      "n": 4,
      "arg": ""
     }
    ]
   },
   {
    "kind": "if",
    "n": 1,
    "arg": "ally:fremen",
    "then": [
     {
      "kind": "swords",
      "n": 2,
      "arg": ""
     }
    ]
   }
  ],
  "bond": [],
  "bondFaction": "",
  "acquire": [],
  "kind": "imperium",
  "text": "",
  "copies": 1,
  "module": "",
  "graft": false,
  "faction2": "",
  "unload": false,
  "iconCond": ""
 }
];
DATA.FACTIONS = {
 "emperor": {
  "name": "Emperor",
  "short": "Emperor",
  "color": "#d8b64a",
  "bonus": {
   "kind": "troops",
   "n": 2
  },
  "icon": "emperor"
 },
 "guild": {
  "name": "Spacing Guild",
  "short": "Guild",
  "color": "#d9463f",
  "bonus": {
   "kind": "solari",
   "n": 3
  },
  "icon": "guild"
 },
 "bg": {
  "name": "Bene Gesserit",
  "short": "B.Gesserit",
  "color": "#b06fd0",
  "bonus": {
   "kind": "intrigue",
   "n": 1
  },
  "icon": "bg"
 },
 "fremen": {
  "name": "Fremen",
  "short": "Fremen",
  "color": "#4aa3e0",
  "bonus": {
   "kind": "water",
   "n": 1
  },
  "icon": "fremen"
 }
};
DATA.CONTROL = {
 "arrakeen": {
  "name": "Arrakeen",
  "bonus": {
   "kind": "solari",
   "n": 1
  }
 },
 "carthag": {
  "name": "Carthag",
  "bonus": {
   "kind": "solari",
   "n": 1
  }
 },
 "imperial-basin": {
  "name": "Imperial Basin",
  "bonus": {
   "kind": "spice",
   "n": 1
  }
 }
};
DATA.CONFLICTS = [
 {
  "id": 423,
  "name": "Skirmish IIII",
  "level": 1,
  "rewards": [
   [
    {
     "k": "vp",
     "n": 1
    }
   ],
   [
    {
     "k": "intrigue",
     "n": 1
    },
    {
     "k": "solari",
     "n": 2
    }
   ],
   [
    {
     "k": "solari",
     "n": 2
    }
   ]
  ]
 },
 {
  "id": 424,
  "name": "Skirmish III",
  "level": 1,
  "rewards": [
   [
    {
     "k": "vp",
     "n": 1
    }
   ],
   [
    {
     "k": "water",
     "n": 1
    }
   ],
   [
    {
     "k": "spice",
     "n": 1
    }
   ]
  ]
 },
 {
  "id": 425,
  "name": "Skirmish II",
  "level": 1,
  "rewards": [
   [
    {
     "k": "infany",
     "n": 1
    },
    {
     "k": "spice",
     "n": 1
    }
   ],
   [
    {
     "k": "spice",
     "n": 2
    }
   ],
   [
    {
     "k": "spice",
     "n": 1
    }
   ]
  ]
 },
 {
  "id": 426,
  "name": "Skirmish I",
  "level": 1,
  "rewards": [
   [
    {
     "k": "infany",
     "n": 1
    },
    {
     "k": "solari",
     "n": 2
    }
   ],
   [
    {
     "k": "solari",
     "n": 3
    }
   ],
   [
    {
     "k": "solari",
     "n": 2
    }
   ]
  ]
 },
 {
  "id": 427,
  "name": "Desert Power",
  "level": 2,
  "rewards": [
   [
    {
     "k": "vp",
     "n": 1
    },
    {
     "k": "water",
     "n": 1
    }
   ],
   [
    {
     "k": "water",
     "n": 1
    },
    {
     "k": "spice",
     "n": 1
    }
   ],
   [
    {
     "k": "spice",
     "n": 1
    }
   ]
  ]
 },
 {
  "id": 428,
  "name": "Raid Stockpiles",
  "level": 2,
  "rewards": [
   [
    {
     "k": "intrigue",
     "n": 1
    },
    {
     "k": "spice",
     "n": 3
    }
   ],
   [
    {
     "k": "spice",
     "n": 2
    }
   ],
   [
    {
     "k": "spice",
     "n": 1
    }
   ]
  ]
 },
 {
  "id": 429,
  "name": "Cloak and Dagger",
  "level": 2,
  "rewards": [
   [
    {
     "k": "infany",
     "n": 1
    },
    {
     "k": "intrigue",
     "n": 2
    }
   ],
   [
    {
     "k": "intrigue",
     "n": 1
    },
    {
     "k": "spice",
     "n": 1
    }
   ],
   [
    {
     "k": "choice",
     "options": [
      [
       {
        "k": "intrigue",
        "n": 1
       }
      ],
      [
       {
        "k": "spice",
        "n": 1
       }
      ]
     ]
    }
   ]
  ]
 },
 {
  "id": 430,
  "name": "Machinations",
  "level": 2,
  "rewards": [
   [
    {
     "k": "choosetwo",
     "options": [
      [
       {
        "k": "inf",
        "arg": "emperor",
        "n": 1
       }
      ],
      [
       {
        "k": "inf",
        "arg": "guild",
        "n": 1
       }
      ],
      [
       {
        "k": "inf",
        "arg": "bg",
        "n": 1
       }
      ],
      [
       {
        "k": "inf",
        "arg": "fremen",
        "n": 1
       }
      ]
     ]
    }
   ],
   [
    {
     "k": "water",
     "n": 1
    },
    {
     "k": "solari",
     "n": 2
    }
   ],
   [
    {
     "k": "water",
     "n": 1
    }
   ]
  ]
 },
 {
  "id": 431,
  "name": "Sort Through the Chaos",
  "level": 2,
  "rewards": [
   [
    {
     "k": "mentat",
     "n": 1
    },
    {
     "k": "intrigue",
     "n": 1
    },
    {
     "k": "solari",
     "n": 2
    }
   ],
   [
    {
     "k": "intrigue",
     "n": 1
    },
    {
     "k": "solari",
     "n": 2
    }
   ],
   [
    {
     "k": "solari",
     "n": 2
    }
   ]
  ]
 },
 {
  "id": 432,
  "name": "Terrible Purpose",
  "level": 2,
  "rewards": [
   [
    {
     "k": "vp",
     "n": 1
    },
    {
     "k": "trash",
     "n": 1
    }
   ],
   [
    {
     "k": "water",
     "n": 1
    },
    {
     "k": "spice",
     "n": 1
    }
   ],
   [
    {
     "k": "spice",
     "n": 1
    }
   ]
  ]
 },
 {
  "id": 433,
  "name": "Guild Bank Raid",
  "level": 2,
  "rewards": [
   [
    {
     "k": "solari",
     "n": 6
    }
   ],
   [
    {
     "k": "solari",
     "n": 4
    }
   ],
   [
    {
     "k": "solari",
     "n": 2
    }
   ]
  ]
 },
 {
  "id": 434,
  "name": "Siege of Arrakeen",
  "level": 2,
  "rewards": [
   [
    {
     "k": "vp",
     "n": 1
    },
    {
     "k": "control",
     "arg": "arrakeen"
    }
   ],
   [
    {
     "k": "solari",
     "n": 4
    }
   ],
   [
    {
     "k": "solari",
     "n": 2
    }
   ]
  ]
 },
 {
  "id": 435,
  "name": "Siege of Carthag",
  "level": 2,
  "rewards": [
   [
    {
     "k": "vp",
     "n": 1
    },
    {
     "k": "control",
     "arg": "carthag"
    }
   ],
   [
    {
     "k": "intrigue",
     "n": 1
    },
    {
     "k": "spice",
     "n": 1
    }
   ],
   [
    {
     "k": "spice",
     "n": 1
    }
   ]
  ]
 },
 {
  "id": 436,
  "name": "Secure Imperial Basin",
  "level": 2,
  "rewards": [
   [
    {
     "k": "vp",
     "n": 1
    },
    {
     "k": "control",
     "arg": "imperial-basin"
    }
   ],
   [
    {
     "k": "water",
     "n": 2
    }
   ],
   [
    {
     "k": "water",
     "n": 1
    }
   ]
  ]
 },
 {
  "id": 437,
  "name": "Battle for Imperial Basin",
  "level": 3,
  "rewards": [
   [
    {
     "k": "vp",
     "n": 2
    },
    {
     "k": "control",
     "arg": "imperial-basin"
    }
   ],
   [
    {
     "k": "solari",
     "n": 5
    }
   ],
   [
    {
     "k": "solari",
     "n": 3
    }
   ]
  ]
 },
 {
  "id": 438,
  "name": "Grand Vision",
  "level": 3,
  "rewards": [
   [
    {
     "k": "influence2",
     "arg": "any"
    },
    {
     "k": "intrigue",
     "n": 1
    }
   ],
   [
    {
     "k": "intrigue",
     "n": 1
    },
    {
     "k": "spice",
     "n": 3
    }
   ],
   [
    {
     "k": "spice",
     "n": 3
    }
   ]
  ]
 },
 {
  "id": 439,
  "name": "Battle for Carthag",
  "level": 3,
  "rewards": [
   [
    {
     "k": "vp",
     "n": 2
    },
    {
     "k": "control",
     "arg": "carthag"
    }
   ],
   [
    {
     "k": "intrigue",
     "n": 1
    },
    {
     "k": "spice",
     "n": 3
    }
   ],
   [
    {
     "k": "spice",
     "n": 3
    }
   ]
  ]
 },
 {
  "id": 440,
  "name": "Battle for Arrakeen",
  "level": 3,
  "rewards": [
   [
    {
     "k": "vp",
     "n": 2
    },
    {
     "k": "control",
     "arg": "arrakeen"
    }
   ],
   [
    {
     "k": "choosetwo",
     "options": [
      [
       {
        "k": "intrigue",
        "n": 1
       }
      ],
      [
       {
        "k": "spice",
        "n": 2
       }
      ],
      [
       {
        "k": "solari",
        "n": 3
       }
      ]
     ]
    }
   ],
   [
    {
     "k": "intrigue",
     "n": 1
    },
    {
     "k": "solari",
     "n": 2
    }
   ]
  ]
 }
];
DATA.LEADERS = [
 {
  "id": "baron",
  "name": "Baron Vladimir Harkonnen",
  "house": "House Harkonnen",
  "complexity": 3,
  "ability": "Masterstroke: At the start of the game, secretly choose 2 Factions. When you deploy 4+ troops to the Conflict in a turn, reveal your choices and gain one Influence with each.",
  "signet": "Pay 1 Solari: Gain an Intrigue card.",
  "signetCost": {
   "solari": 1
  }
 },
 {
  "id": "paul",
  "name": "Paul Atreides",
  "house": "House Atreides",
  "complexity": 1,
  "ability": "Prescience: You may look at the top card of your deck at any time.",
  "signet": "Draw a card.",
  "signetCost": {}
 },
 {
  "id": "ariana",
  "name": "Countess Ariana Thorvald",
  "house": "House Thorvald",
  "complexity": 3,
  "ability": "Spice Addict: Whenever you harvest spice, gain 1 less and draw a card.",
  "signet": "Gain 1 water.",
  "signetCost": {}
 },
 {
  "id": "memnon",
  "name": "Earl Memnon Thorvald",
  "house": "House Thorvald",
  "complexity": 1,
  "ability": "Connections: When you take a High Council seat, gain 1 Influence with any Faction.",
  "signet": "Gain 1 spice.",
  "signetCost": {}
 },
 {
  "id": "ilban",
  "name": "Count Ilban Richese",
  "house": "House Richese",
  "complexity": 1,
  "ability": "Ruthless Negotiator: Whenever you pay Solari for the cost of a board space, draw a card.",
  "signet": "Gain 1 Solari.",
  "signetCost": {}
 },
 {
  "id": "helena",
  "name": "Helena Richese",
  "house": "House Richese",
  "complexity": 2,
  "ability": "Eyes Everywhere: Enemy Agents don't block your Agents at Landsraad or City board spaces.",
  "signet": "Manipulate: Remove and replace a card in the Imperium Row. During your Reveal turn this round, you may acquire the removed card for 1 Persuasion less.",
  "signetCost": {}
 },
 {
  "id": "rabban",
  "name": "Glossu \"The Beast\" Rabban",
  "house": "House Harkonnen",
  "complexity": 1,
  "ability": "Arrakis Fiefdom: You start the game with 1 spice and 1 Solari.",
  "signet": "Gain 1 troop, or 2 troops if you have at least one Faction Alliance.",
  "signetCost": {}
 },
 {
  "id": "leto",
  "name": "Duke Leto Atreides",
  "house": "House Atreides",
  "complexity": 2,
  "ability": "Landsraad Popularity: Sending an Agent to a Landsraad board space costs you 1 Solari less.",
  "signet": "Pay 1 spice: Gain 1 Influence with a Faction where an opponent has more Influence than you.",
  "signetCost": {
   "spice": 1
  }
 }
];
DATA.INTRIGUES = [
 {
  "id": "bribery",
  "name": "Bribery",
  "type": "plot",
  "copies": 1,
  "text": "Pay 2 Solari: Gain 1 Influence with any Faction.",
  "special": "bribery"
 },
 {
  "id": "refocus",
  "name": "Refocus",
  "type": "plot",
  "copies": 1,
  "text": "Shuffle your discard pile into your deck, then draw a card.",
  "special": "refocus"
 },
 {
  "id": "ambush",
  "name": "Ambush",
  "type": "combat",
  "copies": 2,
  "text": "+4 strength.",
  "effect": [
   {
    "k": "swords",
    "n": 4
   }
  ]
 },
 {
  "id": "allied-armada",
  "name": "Allied Armada",
  "type": "combat",
  "copies": 1,
  "text": "If you have a Faction Alliance: Spend 2 spice for +8 strength.",
  "special": "alliedArmada"
 },
 {
  "id": "favored-subject",
  "name": "Favored Subject",
  "type": "plot",
  "copies": 1,
  "text": "Gain 1 Influence with the Emperor.",
  "effect": [
   {
    "k": "inf",
    "arg": "emperor",
    "n": 1
   }
  ]
 },
 {
  "id": "demand-respect",
  "name": "Demand Respect",
  "type": "combat",
  "copies": 1,
  "text": "When you win a Conflict: Gain 1 Influence with any Faction.",
  "special": "demandRespect"
 },
 {
  "id": "poison-snooper",
  "name": "Poison Snooper",
  "type": "plot",
  "copies": 2,
  "text": "Look at the top card of your deck. Draw or trash it.",
  "special": "poisonSnooper"
 },
 {
  "id": "guild-authorization",
  "name": "Guild Authorization",
  "type": "plot",
  "copies": 1,
  "text": "Gain 1 Influence with the Spacing Guild.",
  "effect": [
   {
    "k": "inf",
    "arg": "guild",
    "n": 1
   }
  ]
 },
 {
  "id": "dispatch-envoy",
  "name": "Dispatch an Envoy",
  "type": "plot",
  "copies": 2,
  "text": "The card you play this turn has all Faction icons.",
  "special": "dispatchEnvoy"
 },
 {
  "id": "infiltrate",
  "name": "Infiltrate",
  "type": "plot",
  "copies": 1,
  "text": "Enemy Agents don't block your next Agent at board spaces this turn.",
  "special": "infiltrate"
 },
 {
  "id": "know-their-ways",
  "name": "Know Their Ways",
  "type": "plot",
  "copies": 1,
  "text": "Gain 1 Influence with the Fremen.",
  "effect": [
   {
    "k": "inf",
    "arg": "fremen",
    "n": 1
   }
  ]
 },
 {
  "id": "master-tactician",
  "name": "Master Tactician",
  "type": "combat",
  "copies": 3,
  "text": "+3 strength OR Retreat up to three of your troops.",
  "special": "masterTactician"
 },
 {
  "id": "plans-within-plans",
  "name": "Plans Within Plans",
  "type": "endgame",
  "copies": 1,
  "text": "If you have 3+ Influence on three Faction tracks: gain 1 VP. OR If you have 3+ Influence on four Faction tracks: gain 2 VP.",
  "special": "plansWithinPlans"
 },
 {
  "id": "private-army",
  "name": "Private Army",
  "type": "combat",
  "copies": 2,
  "text": "Spend 2 spice: +5 strength.",
  "special": "privateArmy"
 },
 {
  "id": "double-cross",
  "name": "Double Cross",
  "type": "plot",
  "copies": 1,
  "text": "Pay 1 Solari: An opponent of your choice loses one troop in the Conflict and you deploy one troop from your supply to the Conflict.",
  "special": "doubleCross"
 },
 {
  "id": "councilors-dispensation",
  "name": "Councilor's Dispensation",
  "type": "plot",
  "copies": 1,
  "text": "If you have a seat on the High Council: gain 2 spice.",
  "special": "councilor"
 },
 {
  "id": "corner-the-market",
  "name": "Corner the Market",
  "type": "endgame",
  "copies": 1,
  "text": "If you have at least two The Spice Must Flow: gain 1 VP. If you have more The Spice Must Flow than each opponent: gain 1 VP.",
  "special": "cornerMarket"
 },
 {
  "id": "charisma",
  "name": "Charisma",
  "type": "plot",
  "copies": 1,
  "text": "Gain 2 water during your Reveal turn this round.",
  "special": "charisma"
 },
 {
  "id": "calculated-hire",
  "name": "Calculated Hire",
  "type": "plot",
  "copies": 1,
  "text": "Spend 1 spice: Take the Mentat from its designated space in the Landsraad.",
  "special": "calculatedHire"
 },
 {
  "id": "choam-shares",
  "name": "CHOAM Shares",
  "type": "plot",
  "copies": 1,
  "text": "Spend 7 Solari: gain 1 VP.",
  "special": "choamShares"
 },
 {
  "id": "bypass-protocol",
  "name": "Bypass Protocol",
  "type": "plot",
  "copies": 1,
  "text": "Acquire a card that costs 3 Persuasion or less. OR Spend 2 spice: Acquire a card that costs 5 Persuasion or less to the top of your deck.",
  "special": "bypassProtocol"
 },
 {
  "id": "recruitment-mission",
  "name": "Recruitment Mission",
  "type": "plot",
  "copies": 1,
  "text": "Gain 1 water during your Reveal turn this round. You may put cards you acquire on top of your deck.",
  "special": "recruitmentMission"
 },
 {
  "id": "reinforcements",
  "name": "Reinforcements",
  "type": "plot",
  "copies": 1,
  "text": "Spend 3 Solari: gain 3 troops. If it's your Reveal turn, you may deploy any of these troops to the Conflict.",
  "special": "reinforcements"
 },
 {
  "id": "bindu-suspension",
  "name": "Bindu Suspension",
  "type": "plot",
  "copies": 1,
  "text": "At the start of your turn: draw a card. You may pass your turn instead of taking an Agent or Reveal turn.",
  "special": "binduSuspension"
 },
 {
  "id": "secret-of-sisterhood",
  "name": "Secret of the Sisterhood",
  "type": "plot",
  "copies": 1,
  "text": "Gain 1 Influence with the Bene Gesserit.",
  "effect": [
   {
    "k": "inf",
    "arg": "bg",
    "n": 1
   }
  ]
 },
 {
  "id": "rapid-mobilization",
  "name": "Rapid Mobilization",
  "type": "plot",
  "copies": 1,
  "text": "Deploy any number of your garrisoned troops to the Conflict.",
  "special": "rapidMobilization"
 },
 {
  "id": "staged-incident",
  "name": "Staged Incident",
  "type": "combat",
  "copies": 1,
  "text": "Lose three of your troops in the Conflict: gain 1 VP.",
  "special": "stagedIncident"
 },
 {
  "id": "sleeper",
  "name": "The Sleeper Must Awaken",
  "type": "plot",
  "copies": 1,
  "text": "Spend 4 spice: gain 1 VP.",
  "special": "sleeper"
 },
 {
  "id": "tiebreaker",
  "name": "Tiebreaker",
  "type": "combo",
  "copies": 1,
  "text": "+2 strength. OR At the end of the game: gain 10 spice.",
  "special": "tiebreaker"
 },
 {
  "id": "to-the-victor",
  "name": "To The Victor...",
  "type": "combat",
  "copies": 1,
  "text": "When you win a Conflict: gain 3 spice.",
  "special": "toTheVictor"
 },
 {
  "id": "water-peddlers-union",
  "name": "Water Peddlers Union",
  "type": "plot",
  "copies": 1,
  "text": "Gain 1 water.",
  "effect": [
   {
    "k": "water",
    "n": 1
   }
  ]
 },
 {
  "id": "windfall",
  "name": "Windfall",
  "type": "plot",
  "copies": 1,
  "text": "Gain 2 Solari.",
  "effect": [
   {
    "k": "solari",
    "n": 2
   }
  ]
 },
 {
  "id": "water-of-life",
  "name": "Water of Life",
  "type": "plot",
  "copies": 1,
  "text": "Spend 1 water and 1 spice: draw 3 cards.",
  "special": "waterOfLife"
 },
 {
  "id": "urgent-mission",
  "name": "Urgent Mission",
  "type": "plot",
  "copies": 1,
  "text": "Recall one of your Agents.",
  "special": "urgentMission"
 }
];
window.DATA.VARIANT = window.DATA.VARIANT || 'imperium';
window.DATA_VARIANTS = window.DATA_VARIANTS || {};
window.DATA_VARIANTS.imperium = window.DATA;
