// Auto-generated Dune: Imperium – Uprising data
window.DATA_UPRISING = {
 "VARIANT": "uprising",
 "NAME": "Dune: Imperium – Uprising",
 "FACTIONS": {
  "emperor": {
   "name": "Emperor",
   "short": "Emperor",
   "color": "var(--emperor)",
   "bonus": {
    "kind": "spy",
    "n": 1
   }
  },
  "guild": {
   "name": "Spacing Guild",
   "short": "Guild",
   "color": "var(--guild)",
   "bonus": {
    "kind": "solari",
    "n": 3
   }
  },
  "bg": {
   "name": "Bene Gesserit",
   "short": "B.G.",
   "color": "var(--bgf)",
   "bonus": {
    "kind": "intrigue",
    "n": 1
   }
  },
  "fremen": {
   "name": "Fremen",
   "short": "Fremen",
   "color": "var(--fremen)",
   "bonus": {
    "kind": "water",
    "n": 1
   }
  }
 },
 "CONTROL": {
  "arrakeen": {
   "name": "Arrakeen",
   "bonus": {
    "kind": "solari",
    "n": 1
   }
  },
  "spice-refinery": {
   "name": "Spice Refinery",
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
 },
 "SPACES": [
  {
   "id": "imperial-privilege",
   "name": "Imperial Privilege",
   "area": "landsraad",
   "icon": "landsraad",
   "req": "inf:emperor:2",
   "cost": [
    {
     "kind": "solari",
     "n": 3
    }
   ],
   "gain": [
    {
     "kind": "exchangeintrigue",
     "n": 1,
     "arg": ""
    },
    {
     "kind": "recallagent",
     "n": 1,
     "arg": "other"
    },
    {
     "kind": "draw",
     "n": 1,
     "arg": ""
    }
   ],
   "text": "Requires 2 Emperor Influence. Pay 3 Solari: you may discard an Intrigue card to draw an Intrigue card. Recall one of your other Agents and draw a card.",
   "faction": "",
   "img": "uprising-location-imperial-privilege.webp",
   "module": false
  },
  {
   "id": "assembly-hall",
   "name": "Assembly Hall",
   "area": "landsraad",
   "icon": "landsraad",
   "gain": [
    {
     "kind": "intrigue",
     "n": 1
    }
   ],
   "revealBonus": [
    {
     "kind": "persuasion",
     "n": 1,
     "arg": ""
    }
   ],
   "text": "Draw an Intrigue card. During your Reveal turn, gain 1 Persuasion if you have an Agent here.",
   "cost": [],
   "faction": "",
   "img": "uprising-location-assembly-hall.webp",
   "module": false
  },
  {
   "id": "high-council",
   "name": "High Council",
   "area": "landsraad",
   "icon": "landsraad",
   "cost": [
    {
     "kind": "solari",
     "n": 5
    }
   ],
   "gain": [
    {
     "kind": "highcouncilvisit",
     "n": 1,
     "arg": ""
    }
   ],
   "text": "Pay 5 Solari. First visit: take a Council seat (+2 Persuasion each Reveal). Each later visit: gain 2 spice, draw an Intrigue card and recruit 3 troops.",
   "faction": "",
   "img": "uprising-location-hight-council.webp",
   "module": false
  },
  {
   "id": "swordmaster",
   "name": "Swordmaster",
   "area": "landsraad",
   "icon": "landsraad",
   "cost": [
    {
     "kind": "solari",
     "n": 8
    }
   ],
   "gain": [
    {
     "kind": "swordmaster",
     "n": 1,
     "arg": ""
    }
   ],
   "text": "Pay 8 Solari (6 once any player has their Swordmaster): gain your third Agent. Once per game.",
   "faction": "",
   "img": "uprising-location-swordmaster.webp",
   "module": false
  },
  {
   "id": "gather-support",
   "name": "Gather Support",
   "area": "landsraad",
   "icon": "landsraad",
   "options": [
    {
     "label": "0 Solari: recruit 2 troops",
     "cost": [],
     "gain": [
      {
       "kind": "troops",
       "n": 2,
       "arg": ""
      }
     ]
    },
    {
     "label": "2 Solari: recruit 2 troops and gain 1 water",
     "cost": [
      {
       "kind": "solari",
       "n": 2,
       "arg": ""
      }
     ],
     "gain": [
      {
       "kind": "troops",
       "n": 2,
       "arg": ""
      },
      {
       "kind": "water",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "text": "Recruit 2 troops; or pay 2 Solari for 2 troops and 1 water.",
   "gain": [],
   "cost": [],
   "faction": "",
   "img": "uprising-location-gather-support.webp",
   "module": false
  },
  {
   "id": "accept-contract",
   "name": "Accept Contract",
   "area": "choam",
   "icon": "spice",
   "gain": [
    {
     "kind": "draw",
     "n": 1
    },
    {
     "kind": "contract"
    }
   ],
   "text": "Draw a card. If playing with CHOAM, take a Contract (or gain 2 Solari if none remain); otherwise gain 2 Solari.",
   "cost": [],
   "faction": "",
   "img": "uprising-location-accept-contract.webp",
   "module": false
  },
  {
   "id": "sardaukar",
   "name": "Sardaukar",
   "area": "emperor",
   "icon": "emperor",
   "faction": "emperor",
   "cost": [
    {
     "kind": "spice",
     "n": 4
    }
   ],
   "gain": [
    {
     "kind": "intrigue",
     "n": 1,
     "arg": ""
    },
    {
     "kind": "troops",
     "n": 4,
     "arg": ""
    }
   ],
   "text": "Pay 4 spice: gain 1 Emperor Influence, draw an Intrigue card and recruit 4 troops. Not a Combat space.",
   "img": "uprising-location-sardaukar.webp",
   "module": false
  },
  {
   "id": "dutiful-service",
   "name": "Dutiful Service",
   "area": "emperor",
   "icon": "emperor",
   "faction": "emperor",
   "gain": [
    {
     "kind": "contract"
    }
   ],
   "text": "Gain 1 Emperor Influence, then take a Contract (or gain 2 Solari).",
   "cost": [],
   "img": "uprising-location-dutiful-service.webp",
   "module": false
  },
  {
   "id": "heighliner",
   "name": "Heighliner",
   "area": "guild",
   "icon": "guild",
   "faction": "guild",
   "combat": true,
   "cost": [
    {
     "kind": "spice",
     "n": 5
    }
   ],
   "gain": [
    {
     "kind": "troops",
     "n": 5
    }
   ],
   "text": "Pay 5 spice: gain 1 Guild Influence, recruit 5 troops.",
   "img": "uprising-location-heighliner.webp",
   "module": false
  },
  {
   "id": "deliver-supplies",
   "name": "Deliver Supplies",
   "area": "guild",
   "icon": "guild",
   "faction": "guild",
   "gain": [
    {
     "kind": "water",
     "n": 1
    }
   ],
   "text": "Gain 1 Guild Influence and 1 water.",
   "cost": [],
   "img": "uprising-location-deliver-supplies.webp",
   "module": false
  },
  {
   "id": "shipping",
   "name": "Shipping",
   "area": "choam",
   "icon": "spice",
   "req": "inf:guild:2",
   "cost": [
    {
     "kind": "spice",
     "n": 3
    }
   ],
   "gain": [
    {
     "kind": "solari",
     "n": 5
    },
    {
     "kind": "infany",
     "n": 1
    }
   ],
   "text": "Requires 2 Guild Influence. Pay 3 spice: 5 Solari and 1 Influence with any Faction.",
   "faction": "",
   "img": "uprising-location-shipping.webp",
   "module": false
  },
  {
   "id": "espionage",
   "name": "Espionage",
   "area": "bg",
   "icon": "bg",
   "faction": "bg",
   "cost": [
    {
     "kind": "spice",
     "n": 1
    }
   ],
   "gain": [
    {
     "kind": "draw",
     "n": 1
    },
    {
     "kind": "spy",
     "n": 1
    }
   ],
   "text": "Pay 1 spice: gain 1 B.G. Influence, draw a card and place a Spy.",
   "img": "uprising-location-espionage.webp",
   "module": false
  },
  {
   "id": "secrets",
   "name": "Secrets",
   "area": "bg",
   "icon": "bg",
   "faction": "bg",
   "gain": [
    {
     "kind": "intrigue",
     "n": 1
    }
   ],
   "text": "Gain 1 B.G. Influence and draw an Intrigue card, then steal an Intrigue card from an opponent with 4 or more.",
   "cost": [],
   "img": "uprising-location-secrets.webp",
   "module": false
  },
  {
   "id": "research-station",
   "name": "Research Station",
   "area": "city",
   "icon": "city",
   "combat": true,
   "cost": [
    {
     "kind": "water",
     "n": 2
    }
   ],
   "gain": [
    {
     "kind": "troops",
     "n": 2
    },
    {
     "kind": "draw",
     "n": 2
    }
   ],
   "text": "Pay 2 water: recruit 2 troops and draw 2 cards.",
   "img": "uprising-location-research-station.webp",
   "module": false
  },
  {
   "id": "arrakeen",
   "name": "Arrakeen",
   "area": "city",
   "icon": "city",
   "combat": true,
   "control": "arrakeen",
   "gain": [
    {
     "kind": "troops",
     "n": 1
    },
    {
     "kind": "draw",
     "n": 1
    }
   ],
   "text": "Recruit a troop and draw a card. Controller gains 1 Solari.",
   "cost": [],
   "img": "uprising-location-arakeen.webp",
   "module": false
  },
  {
   "id": "spice-refinery",
   "name": "Spice Refinery",
   "area": "city",
   "icon": "city",
   "combat": true,
   "control": "spice-refinery",
   "options": [
    {
     "label": "0 spice: 2 Solari",
     "cost": [],
     "gain": [
      {
       "kind": "solari",
       "n": 2
      }
     ]
    },
    {
     "label": "1 spice: 4 Solari",
     "cost": [
      {
       "kind": "spice",
       "n": 1
      }
     ],
     "gain": [
      {
       "kind": "solari",
       "n": 4
      }
     ]
    }
   ],
   "text": "Gain 2 Solari, or 4 Solari if you paid 1 spice. Controller gains 1 Solari.",
   "gain": [],
   "cost": [],
   "img": "uprising-location-spice-refinery.webp",
   "module": false
  },
  {
   "id": "sietch-tabr",
   "name": "Sietch Tabr",
   "area": "city",
   "icon": "city",
   "combat": true,
   "req": "inf:fremen:2",
   "options": [
    {
     "label": "Maker Hooks, 1 troop and 1 water",
     "cost": [],
     "gain": [
      {
       "kind": "makerhook",
       "n": 1,
       "arg": ""
      },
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
     ]
    },
    {
     "label": "1 water and optionally remove Shield Wall",
     "cost": [],
     "gain": [
      {
       "kind": "water",
       "n": 1,
       "arg": ""
      },
      {
       "kind": "detonate",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "text": "Requires 2 Fremen Influence. Choose: take Maker Hooks (if you do not already have them), recruit 1 troop and gain 1 water — OR — gain 1 water and you may remove the Shield Wall token.",
   "gain": [],
   "cost": [],
   "img": "uprising-location-sietch-tabr.webp",
   "module": false
  },
  {
   "id": "imperial-basin",
   "name": "Imperial Basin",
   "area": "spice",
   "icon": "spice",
   "combat": true,
   "maker": true,
   "control": "imperial-basin",
   "gain": [
    {
     "kind": "spice",
     "n": 1
    }
   ],
   "text": "Gain 1 spice plus any bonus spice here. Controller gains 1 spice.",
   "cost": [],
   "faction": "",
   "img": "uprising-location-imperial-basin.webp",
   "module": false
  },
  {
   "id": "deep-desert",
   "name": "Deep Desert",
   "area": "spice",
   "icon": "spice",
   "combat": true,
   "maker": true,
   "cost": [
    {
     "kind": "water",
     "n": 3
    }
   ],
   "options": [
    {
     "label": "Gain 4 spice",
     "cost": [],
     "gain": [
      {
       "kind": "spice",
       "n": 4,
       "arg": ""
      }
     ]
    },
    {
     "label": "With Maker Hooks: summon 2 sandworms",
     "cost": [],
     "gain": [
      {
       "kind": "sandworm",
       "n": 2,
       "arg": ""
      }
     ],
     "req": "makerhook"
    }
   ],
   "text": "Cost 3 water. Gain any bonus spice here, then choose: gain 4 spice OR, with Maker Hooks, summon two sandworms (if allowed by the Shield Wall).",
   "gain": [],
   "faction": "",
   "img": "uprising-location-deet-desert.webp",
   "module": false
  },
  {
   "id": "hagga-basin",
   "name": "Hagga Basin",
   "area": "spice",
   "icon": "spice",
   "combat": true,
   "maker": true,
   "cost": [
    {
     "kind": "water",
     "n": 1
    }
   ],
   "options": [
    {
     "label": "Gain 2 spice",
     "cost": [],
     "gain": [
      {
       "kind": "spice",
       "n": 2,
       "arg": ""
      }
     ]
    },
    {
     "label": "With Maker Hooks: summon 1 sandworm",
     "cost": [],
     "gain": [
      {
       "kind": "sandworm",
       "n": 1,
       "arg": ""
      }
     ],
     "req": "makerhook"
    }
   ],
   "text": "Cost 1 water. Gain any bonus spice here, then choose: gain 2 spice OR, with Maker Hooks, summon one sandworm (if allowed by the Shield Wall).",
   "gain": [],
   "faction": "",
   "img": "uprising-location-hagga-basin.webp",
   "module": false
  },
  {
   "id": "desert-tactics",
   "name": "Desert Tactics",
   "area": "fremen",
   "icon": "fremen",
   "faction": "fremen",
   "combat": true,
   "cost": [
    {
     "kind": "water",
     "n": 1
    }
   ],
   "gain": [
    {
     "kind": "troops",
     "n": 1
    },
    {
     "kind": "trash"
    }
   ],
   "text": "Cost 1 water: gain 1 Fremen Influence, recruit a troop and trash a card.",
   "img": "uprising-location-desert-tactics.webp",
   "module": false
  },
  {
   "id": "fremkit",
   "name": "Fremkit",
   "area": "fremen",
   "icon": "fremen",
   "faction": "fremen",
   "combat": true,
   "gain": [
    {
     "kind": "draw",
     "n": 1
    }
   ],
   "text": "Gain 1 Fremen Influence and draw a card.",
   "cost": [],
   "img": "uprising-location-fremkit.webp",
   "module": false
  }
 ],
 "POSTS": [
  {
   "id": "post-emperor",
   "spaces": [
    "sardaukar",
    "dutiful-service"
   ]
  },
  {
   "id": "post-guild",
   "spaces": [
    "deliver-supplies",
    "heighliner"
   ]
  },
  {
   "id": "post-bg",
   "spaces": [
    "espionage",
    "secrets"
   ]
  },
  {
   "id": "post-fremen",
   "spaces": [
    "desert-tactics",
    "fremkit"
   ]
  },
  {
   "id": "post-council1",
   "spaces": [
    "high-council",
    "imperial-privilege",
    "swordmaster"
   ]
  },
  {
   "id": "post-council2",
   "spaces": [
    "assembly-hall",
    "gather-support"
   ]
  },
  {
   "id": "post-choam",
   "spaces": [
    "accept-contract",
    "shipping"
   ]
  },
  {
   "id": "post-sietch",
   "spaces": [
    "sietch-tabr",
    "research-station"
   ]
  },
  {
   "id": "post-research",
   "spaces": [
    "research-station",
    "spice-refinery"
   ]
  },
  {
   "id": "post-refinery",
   "spaces": [
    "spice-refinery",
    "arrakeen"
   ]
  },
  {
   "id": "post-deep-desert",
   "spaces": [
    "deep-desert"
   ]
  },
  {
   "id": "post-hagga",
   "spaces": [
    "hagga-basin"
   ]
  },
  {
   "id": "post-imperial-basin",
   "spaces": [
    "imperial-basin"
   ]
  }
 ],
 "CARDS": [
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
   "text": "Reveal: Gain 2 Persuasion.",
   "copies": 2,
   "module": "",
   "graft": false,
   "faction2": "",
   "unload": false,
   "iconCond": "",
   "card_set": "uprising"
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
   "text": "Reveal: Gain 1 sword.",
   "copies": 2,
   "module": "",
   "graft": false,
   "faction2": "",
   "unload": false,
   "iconCond": "",
   "card_set": "uprising"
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
   "text": "Reveal: Gain 1 Persuasion.",
   "copies": 1,
   "module": "",
   "graft": false,
   "faction2": "",
   "unload": false,
   "iconCond": "",
   "card_set": "uprising"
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
   "text": "Reveal: Gain 1 Persuasion.",
   "copies": 2,
   "module": "",
   "graft": false,
   "faction2": "",
   "unload": false,
   "iconCond": "",
   "card_set": "uprising"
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
   "text": "Reveal: Gain 1 Persuasion.",
   "copies": 1,
   "module": "",
   "graft": false,
   "faction2": "",
   "unload": false,
   "iconCond": "",
   "card_set": "uprising"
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
   "text": "Agent: Trash this card. (Provides all four Faction Agent icons; no Reveal effect.)",
   "copies": 1,
   "module": "",
   "graft": false,
   "faction2": "",
   "unload": false,
   "iconCond": "",
   "card_set": "uprising"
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
   "text": "Agent: Use your Leader's Signet Ring ability. Reveal: Gain 1 Persuasion.",
   "copies": 1,
   "module": "",
   "graft": false,
   "faction2": "",
   "unload": false,
   "iconCond": "",
   "card_set": "uprising"
  },
  {
   "id": "bene-gesserit-operative",
   "name": "Bene Gesserit Operative",
   "cost": 3,
   "faction": "bg",
   "icons": [
    "bg"
   ],
   "agent": [
    {
     "kind": "spy",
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
     "arg": "spies:2",
     "then": [
      {
       "kind": "persuasion",
       "n": 2,
       "arg": ""
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: place a Spy. Reveal: 1 persuasion, plus 2 with at least two Spies on the board.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-bene-gesserit-operative.webp"
  },
  {
   "id": "branching-path",
   "name": "Branching Path",
   "cost": 3,
   "faction": "bg",
   "icons": [
    "bg",
    "city"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "ally:bg",
     "then": [
      {
       "kind": "pay",
       "n": 1,
       "arg": "",
       "cost": [
        {
         "kind": "trashintrigue",
         "n": 1,
         "arg": ""
        }
       ],
       "then": [
        {
         "kind": "intrigue",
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
   "acquire": [],
   "kind": "imperium",
   "text": "With the Bene Gesserit alliance, trash an Intrigue to gain an Intrigue and 2 spice. Reveal: 2 persuasion.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-branching-path.webp"
  },
  {
   "id": "calculus-of-power",
   "name": "Calculus of Power",
   "cost": 3,
   "faction": "emperor",
   "icons": [
    "city",
    "spy"
   ],
   "agent": [
    {
     "kind": "trashcard",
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
     "kind": "if",
     "n": 1,
     "arg": "card:emperor",
     "then": [
      {
       "kind": "pay",
       "n": 1,
       "arg": "",
       "cost": [
        {
         "kind": "trashcard",
         "n": 1,
         "arg": "emperor"
        }
       ],
       "then": [
        {
         "kind": "swords",
         "n": 3,
         "arg": ""
        }
       ]
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: trash one card. Reveal: 2 persuasion; trash another Emperor card in play for 3 strength.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-calculus-of-power.webp"
  },
  {
   "id": "captured-mentat",
   "name": "Captured Mentat",
   "cost": 5,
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
     "cost": [
      {
       "kind": "discard",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "intrigue",
       "n": 1,
       "arg": ""
      },
      {
       "kind": "draw",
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
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "loseinf",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "infany",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Discard a card to draw an Intrigue and a card. Reveal: 1 persuasion; lose 1 influence with a faction to gain 1 with another.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-captured-mentat.webp"
  },
  {
   "id": "cargo-runner",
   "name": "Cargo Runner",
   "cost": 3,
   "faction": "guild",
   "icons": [
    "landsraad",
    "city",
    "spice"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "contracts:2",
     "then": [
      {
       "kind": "draw",
       "n": 1,
       "arg": ""
      }
     ]
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "contracts:4",
     "then": [
      {
       "kind": "draw",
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
   "acquire": [],
   "kind": "imperium",
   "text": "Draw one card with at least two completed contracts, and another with at least four. Reveal: 1 persuasion.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-cargo-runner.webp",
   "module": "choam"
  },
  {
   "id": "chani-clever-tactician",
   "name": "Chani, Clever Tactician",
   "cost": 5,
   "faction": "fremen",
   "icons": [
    "fremen",
    "city",
    "spice"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "units:3",
     "then": [
      {
       "kind": "intrigue",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "retreat",
       "n": 2,
       "arg": ""
      }
     ],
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
     "arg": "bond:fremen",
     "then": [
      {
       "kind": "persuasion",
       "n": 2,
       "arg": ""
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "With at least three units in the Conflict, draw an Intrigue. Reveal: retreat two troops for 4 strength; Fremen Bond adds 2 persuasion.",
   "copies": 1,
   "faction2": "",
   "bond": true,
   "card_set": "uprising",
   "img": "uprising-imperium-chani-clever-tactician.webp"
  },
  {
   "id": "corrinth-city",
   "name": "Corrinth City",
   "cost": 6,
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
     "cost": [
      {
       "kind": "discard",
       "n": 2,
       "arg": ""
      },
      {
       "kind": "solari",
       "n": 5,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "vp",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "or",
     "n": 1,
     "arg": "",
     "or": [
      [
       {
        "kind": "solari",
        "n": 5,
        "arg": ""
       }
      ],
      [
       {
        "kind": "pay",
        "n": 1,
        "arg": "",
        "cost": [
         {
          "kind": "solari",
          "n": 5,
          "arg": ""
         }
        ],
        "then": [
         {
          "kind": "council",
          "n": 1,
          "arg": ""
         }
        ]
       }
      ]
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Discard two cards and pay 5 Solari for 1 victory point. Reveal: gain 5 Solari, or pay 5 for a High Council seat if you lack one.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-corrinth-city.webp"
  },
  {
   "id": "covert-operation",
   "name": "Covert Operation",
   "cost": 3,
   "faction": "",
   "icons": [
    "spy"
   ],
   "agent": [
    {
     "kind": "oppdiscardall",
     "n": 1,
     "arg": ""
    }
   ],
   "reveal": [
    {
     "kind": "spy",
     "n": 2,
     "arg": ""
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Each opponent discards one card. Reveal: place two Spies.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-covert-operation.webp"
  },
  {
   "id": "dangerous-rhetoric",
   "name": "Dangerous Rhetoric",
   "cost": 3,
   "faction": "",
   "icons": [
    "landsraad",
    "spy"
   ],
   "agent": [
    {
     "kind": "infany",
     "n": 1,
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
    },
    {
     "kind": "swords",
     "n": 1,
     "arg": ""
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: gain 1 influence with any faction, then trash this card. Reveal: 1 persuasion and 1 strength.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-dangerous-rhetoric.webp"
  },
  {
   "id": "delivery-agreement",
   "name": "Delivery Agreement",
   "cost": 5,
   "faction": "guild",
   "icons": [
    "city"
   ],
   "agent": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "discard",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "contract",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "or",
     "n": 1,
     "arg": "",
     "or": [
      [
       {
        "kind": "spice",
        "n": 1,
        "arg": ""
       }
      ],
      [
       {
        "kind": "if",
        "n": 1,
        "arg": "contracts:4",
        "then": [
         {
          "kind": "pay",
          "n": 1,
          "arg": "",
          "cost": [
           {
            "kind": "trashself",
            "n": 1,
            "arg": ""
           }
          ],
          "then": [
           {
            "kind": "vp",
            "n": 1,
            "arg": ""
           }
          ]
         }
        ]
       }
      ]
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: Discard a card to take a Contract. Reveal: Gain 1 spice, or if you have completed four or more contracts, trash this card to gain 1 Victory Point.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-delivery-agreement.webp",
   "module": "choam"
  },
  {
   "id": "desert-power",
   "name": "Desert Power",
   "cost": 6,
   "faction": "fremen",
   "icons": [
    "spice"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "makerthis",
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
        "kind": "if",
        "n": 1,
        "arg": "makerhook",
        "then": [
         {
          "kind": "pay",
          "n": 1,
          "arg": "",
          "cost": [
           {
            "kind": "water",
            "n": 1,
            "arg": ""
           }
          ],
          "then": [
           {
            "kind": "sandworm",
            "n": 1,
            "arg": ""
           }
          ]
         }
        ]
       }
      ]
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Gain 2 spice if you visited a Maker space this turn. Reveal: 2 persuasion, or with Maker Hooks pay 1 water to summon a sandworm.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-desert-power.webp"
  },
  {
   "id": "desert-survival",
   "name": "Desert Survival",
   "cost": 2,
   "faction": "fremen",
   "icons": [
    "spice"
   ],
   "agent": [
    {
     "kind": "trashcard",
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
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: trash one card. Reveal: 1 persuasion and 1 strength.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-desert-survival.webp"
  },
  {
   "id": "double-agent",
   "name": "Double Agent",
   "cost": 3,
   "faction": "emperor",
   "icons": [
    "landsraad",
    "city",
    "spice"
   ],
   "agent": [
    {
     "kind": "spyhere",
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
   "acquire": [],
   "kind": "imperium",
   "text": "Place a Spy watching the space visited, even on an observation post occupied by an opponent. Reveal: 1 persuasion and 1 strength.",
   "copies": 2,
   "faction2": "guild",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-double-agent.webp"
  },
  {
   "id": "ecological-testing-station",
   "name": "Ecological Testing Station",
   "cost": 3,
   "faction": "fremen",
   "icons": [
    "fremen",
    "city"
   ],
   "agent": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "water",
       "n": 2,
       "arg": ""
      }
     ],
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
     "kind": "if",
     "n": 1,
     "arg": "bond:fremen",
     "then": [
      {
       "kind": "water",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Pay 2 water to draw two cards. Reveal: 1 persuasion; Fremen Bond adds 1 water.",
   "copies": 1,
   "faction2": "",
   "bond": true,
   "card_set": "uprising",
   "img": "uprising-imperium-ecological-testing-station.webp"
  },
  {
   "id": "fedaykin-stilltent",
   "name": "Fedaykin Stilltent",
   "cost": 2,
   "faction": "fremen",
   "icons": [
    "spice"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "makerthis",
     "then": [
      {
       "kind": "troops",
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
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Recruit 1 troop if you sent an Agent to a Maker space this turn. Reveal: 1 water.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-fedaykin-stilltent.webp"
  },
  {
   "id": "guild-envoy",
   "name": "Guild Envoy",
   "cost": 3,
   "faction": "guild",
   "icons": [
    "emperor",
    "guild",
    "bg",
    "fremen"
   ],
   "agent": [
    {
     "kind": "discard",
     "n": 1,
     "arg": "",
     "then": [
      {
       "kind": "if",
       "n": 1,
       "arg": "discarded:guild",
       "then": [
        {
         "kind": "draw",
         "n": 2,
         "arg": ""
        }
       ]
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
   "acquire": [],
   "kind": "imperium",
   "text": "Discard one card; if it is a Spacing Guild card, draw two. Reveal: 1 persuasion.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-guild-envoy.webp"
  },
  {
   "id": "guild-spy",
   "name": "Guild Spy",
   "cost": 3,
   "faction": "guild",
   "icons": [
    "spy"
   ],
   "agent": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "discard",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "draw",
       "n": 1,
       "arg": ""
      },
      {
       "kind": "if",
       "n": 1,
       "arg": "discarded:guild",
       "then": [
        {
         "kind": "intrigue",
         "n": 1,
         "arg": ""
        }
       ]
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
   "acquire": [
    {
     "kind": "spy",
     "n": 1,
     "arg": ""
    }
   ],
   "kind": "imperium",
   "text": "Acquire: Place a Spy. Agent: Discard a card to draw 1 card; if it was a Spacing Guild card, draw 1 Intrigue. Reveal: Gain 2 Persuasion. If you acquire The Spice Must Flow this turn, gain 1 Influence with each Faction you are spying on.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-guild-spy.webp"
  },
  {
   "id": "hidden-missive",
   "name": "Hidden Missive",
   "cost": 2,
   "faction": "bg",
   "icons": [
    "landsraad"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "inf:bg:2",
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
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: If you have 2 Bene Gesserit Influence, recruit 1 troop and draw 1 card. Reveal: Gain 1 Persuasion and 1 sword.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-hidden-missive.webp"
  },
  {
   "id": "imperial-spymaster",
   "name": "Imperial Spymaster",
   "cost": 2,
   "faction": "emperor",
   "icons": [
    "emperor",
    "spy"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "recalledspy",
     "then": [
      {
       "kind": "intrigue",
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
   "acquire": [],
   "kind": "imperium",
   "text": "Draw one Intrigue if you recalled a Spy this turn. Reveal: 1 persuasion and 1 strength.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-imperial-spymaster.webp"
  },
  {
   "id": "in-high-places",
   "name": "In High Places",
   "cost": 5,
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
       "kind": "draw",
       "n": 1,
       "arg": ""
      },
      {
       "kind": "spy",
       "n": 1,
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
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "recallspy",
       "n": 2,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "persuasion",
       "n": 3,
       "arg": ""
      }
     ]
    }
   ],
   "acquire": [
    {
     "kind": "spy",
     "n": 1,
     "arg": ""
    }
   ],
   "kind": "imperium",
   "text": "Acquire: Place a Spy. Agent: If you have another Bene Gesserit card in play, draw 1 card and place a Spy. Reveal: Gain 2 Persuasion; pay Recall 2 Spies to gain 3 Persuasion.",
   "copies": 1,
   "faction2": "bg",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-in-high-places.webp"
  },
  {
   "id": "interstellar-trade",
   "name": "Interstellar Trade",
   "cost": 7,
   "faction": "guild",
   "icons": [
    "landsraad",
    "city",
    "spice"
   ],
   "agent": [
    {
     "kind": "infany",
     "n": 1,
     "arg": ""
    }
   ],
   "reveal": [
    {
     "kind": "percontract",
     "n": 1,
     "arg": ""
    }
   ],
   "acquire": [
    {
     "kind": "contract",
     "n": 1,
     "arg": ""
    }
   ],
   "kind": "imperium",
   "text": "Acquire: Take a Contract. Agent: Gain 1 Influence with any Faction. Reveal: Gain 1 Persuasion for each contract you have completed.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-interstellar-trade.webp",
   "module": "choam"
  },
  {
   "id": "junction-headquarters",
   "name": "Junction Headquarters",
   "cost": 6,
   "faction": "guild",
   "icons": [
    "landsraad",
    "city",
    "spice"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "ally:guild",
     "then": [
      {
       "kind": "pay",
       "n": 1,
       "arg": "",
       "cost": [
        {
         "kind": "trashintrigue",
         "n": 1,
         "arg": ""
        },
        {
         "kind": "spice",
         "n": 2,
         "arg": ""
        }
       ],
       "then": [
        {
         "kind": "vp",
         "n": 1,
         "arg": ""
        }
       ]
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
     "kind": "water",
     "n": 1,
     "arg": ""
    },
    {
     "kind": "troops",
     "n": 1,
     "arg": ""
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "With the Guild alliance, trash an Intrigue and pay 2 spice for 1 victory point. Reveal: 1 persuasion, 1 water and 1 troop.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-junction-headquaters.webp"
  },
  {
   "id": "leadership",
   "name": "Leadership",
   "cost": 5,
   "faction": "fremen",
   "icons": [
    "fremen",
    "spice"
   ],
   "agent": [
    {
     "kind": "drawworms",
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
     "n": 1,
     "arg": ""
    },
    {
     "kind": "swordsperother",
     "n": 1,
     "arg": ""
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Draw a card for each sandworm you have in the Conflict. Reveal: 2 persuasion and 1 strength, plus 1 strength for each other revealed card providing strength.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-leadership.webp"
  },
  {
   "id": "long-live-the-fighters",
   "name": "Long Live the Fighters",
   "cost": 7,
   "faction": "fremen",
   "icons": [
    "fremen",
    "city"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "deck:3",
     "then": [
      {
       "kind": "inspect3",
       "n": 1,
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
     "n": 3,
     "arg": ""
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: If your deck has 3 or more cards, look at the top 3; draw one, discard one, and trash one. Reveal: Gain 2 Persuasion and 3 swords.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-long-live-the-fighters.webp"
  },
  {
   "id": "maker-keeper",
   "name": "Maker Keeper",
   "cost": 2,
   "faction": "bg",
   "icons": [
    "city"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "inf:bg:2",
     "then": [
      {
       "kind": "water",
       "n": 1,
       "arg": ""
      }
     ]
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "inf:fremen:2",
     "then": [
      {
       "kind": "spice",
       "n": 1,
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
   "acquire": [],
   "kind": "imperium",
   "text": "Gain 1 water at 2 Bene Gesserit influence and 1 spice at 2 Fremen influence. Reveal: 2 persuasion.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-maker-keeper.webp"
  },
  {
   "id": "maula-pistol",
   "name": "Maula Pistol",
   "cost": 3,
   "faction": "fremen",
   "icons": [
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
     "kind": "swords",
     "n": 1,
     "arg": ""
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: draw one card. Reveal: 1 persuasion and 1 strength.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-maula-pistol.webp"
  },
  {
   "id": "northern-watermaster",
   "name": "Northern Watermaster",
   "cost": 3,
   "faction": "fremen",
   "icons": [
    "city"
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
     "n": 1,
     "arg": ""
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "bond:fremen",
     "then": [
      {
       "kind": "spice",
       "n": 2,
       "arg": ""
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: gain 1 water. Reveal: 1 persuasion; Fremen Bond adds 2 spice.",
   "copies": 1,
   "faction2": "",
   "bond": true,
   "card_set": "uprising",
   "img": "uprising-imperium-northern-watermaster.webp"
  },
  {
   "id": "overthrow",
   "name": "Overthrow",
   "cost": 8,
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
     "n": 2,
     "arg": ""
    },
    {
     "kind": "troops",
     "n": 1,
     "arg": ""
    }
   ],
   "acquire": [
    {
     "kind": "intrigue",
     "n": 1
    }
   ],
   "kind": "imperium",
   "text": "Acquire: an Intrigue; gain 2 faction influence instead of 1. Reveal: 2 persuasion, 2 strength and 1 troop.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-overthrow.webp"
  },
  {
   "id": "paracompass",
   "name": "Paracompass",
   "cost": 4,
   "faction": "",
   "icons": [
    "city"
   ],
   "agent": [
    {
     "kind": "solari",
     "n": 2,
     "arg": ""
    }
   ],
   "reveal": [
    {
     "kind": "if",
     "n": 1,
     "arg": "council",
     "then": [
      {
       "kind": "persuasion",
       "n": 2,
       "arg": ""
      },
      {
       "kind": "if",
       "n": 1,
       "arg": "swordmaster",
       "then": [
        {
         "kind": "persuasion",
         "n": 1,
         "arg": ""
        }
       ]
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: 2 Solari. Reveal: 2 persuasion with a High Council seat, plus 1 if you also have a Swordmaster.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-paracompass.webp"
  },
  {
   "id": "price-is-no-object",
   "name": "Price is No Object",
   "cost": 6,
   "faction": "emperor",
   "icons": [
    "emperor",
    "bg"
   ],
   "agent": [
    {
     "kind": "buysolari",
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
     "kind": "solari",
     "n": 2,
     "arg": ""
    }
   ],
   "acquire": [
    {
     "kind": "solari",
     "n": 2,
     "arg": ""
    }
   ],
   "kind": "imperium",
   "text": "Acquire: 2 Solari. Buy a card directly to hand with Solari instead of persuasion; reveal: 2 persuasion and 2 Solari.",
   "copies": 1,
   "faction2": "bg",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-price-is-no-object.webp"
  },
  {
   "id": "priority-contracts",
   "name": "Priority Contracts",
   "cost": 6,
   "faction": "guild",
   "icons": [
    "landsraad",
    "spice"
   ],
   "agent": [
    {
     "kind": "contract",
     "n": 1,
     "arg": ""
    }
   ],
   "reveal": [
    {
     "kind": "or",
     "n": 1,
     "arg": "",
     "or": [
      [
       {
        "kind": "spice",
        "n": 2,
        "arg": ""
       }
      ],
      [
       {
        "kind": "if",
        "n": 1,
        "arg": "contracts:4",
        "then": [
         {
          "kind": "pay",
          "n": 1,
          "arg": "",
          "cost": [
           {
            "kind": "trashself",
            "n": 1,
            "arg": ""
           }
          ],
          "then": [
           {
            "kind": "vp",
            "n": 1,
            "arg": ""
           }
          ]
         }
        ]
       }
      ]
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: Take a Contract. Reveal: Gain 2 spice, or if you have completed four or more contracts, trash this card to gain 1 Victory Point.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-priority-contracts.webp",
   "module": "choam"
  },
  {
   "id": "public-spectacle",
   "name": "Public Spectacle",
   "cost": 4,
   "faction": "emperor",
   "icons": [
    "spy"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "recalledspy",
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
    },
    {
     "kind": "spy",
     "n": 1,
     "arg": ""
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Gain 1 influence with any faction if you recalled a Spy this turn. Reveal: 1 persuasion and a Spy.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-public-spectacle.webp"
  },
  {
   "id": "rebel-supplier",
   "name": "Rebel Supplier",
   "cost": 3,
   "faction": "fremen",
   "icons": [
    "city"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "recalledspy",
     "then": [
      {
       "kind": "troops",
       "n": 2,
       "arg": ""
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "spice",
     "n": 1,
     "arg": ""
    },
    {
     "kind": "swords",
     "n": 1,
     "arg": ""
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Recruit 2 troops if you recalled a Spy this turn. Reveal: 1 spice and 1 strength.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-rebel-supplier.webp"
  },
  {
   "id": "reliable-informant",
   "name": "Reliable Informant",
   "cost": 2,
   "faction": "guild",
   "icons": [
    "guild"
   ],
   "agent": [
    {
     "kind": "spy",
     "n": 1,
     "arg": "emperor,bg,fremen"
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1,
     "arg": ""
    },
    {
     "kind": "solari",
     "n": 1,
     "arg": ""
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Place a Spy on the Emperor, Bene Gesserit or Fremen. Reveal: 1 persuasion and 1 Solari.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-reliable-informant.webp"
  },
  {
   "id": "sardaukar-coordination",
   "name": "Sardaukar Coordination",
   "cost": 4,
   "faction": "emperor",
   "icons": [
    "emperor",
    "landsraad"
   ],
   "agent": [
    {
     "kind": "deployall",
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
     "kind": "swordsemperors",
     "n": 1,
     "arg": ""
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: You may deploy any troops you recruit this turn to the Conflict. Reveal: Gain 2 Persuasion and 1 sword for each Emperor card you revealed (including this one).",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-sardaukar-coordination.webp"
  },
  {
   "id": "sardaukar-soldier",
   "name": "Sardaukar Soldier",
   "cost": 1,
   "faction": "emperor",
   "icons": [
    "city"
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
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Reveal for 1 persuasion and 1 strength. When trashed, draw one Intrigue card.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-sardaukar-soldier.webp",
   "trashFx": [
    {
     "kind": "intrigue",
     "n": 1,
     "arg": ""
    }
   ]
  },
  {
   "id": "shishakli",
   "name": "Shishakli",
   "cost": 4,
   "faction": "fremen",
   "icons": [
    "city",
    "spice"
   ],
   "agent": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "trashcard",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "draw",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "swords",
     "n": 2,
     "arg": ""
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "bond:fremen",
     "then": [
      {
       "kind": "inf",
       "n": 1,
       "arg": "fremen"
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Trash one card to draw one. Reveal: 2 strength; Fremen Bond adds 1 Fremen influence.",
   "copies": 1,
   "faction2": "",
   "bond": true,
   "card_set": "uprising",
   "img": "uprising-imperium-shishakli.webp"
  },
  {
   "id": "smugglers-harvester",
   "name": "Smuggler's Harvester",
   "cost": 1,
   "faction": "guild",
   "icons": [
    "spice"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "makerthis",
     "then": [
      {
       "kind": "spice",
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
   "acquire": [],
   "kind": "imperium",
   "text": "Gain 1 spice if you sent an Agent to a Maker space this turn. Reveal: 1 persuasion.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-smuggler-s-harvester.webp"
  },
  {
   "id": "smugglers-haven",
   "name": "Smuggler's Haven",
   "cost": 4,
   "faction": "guild",
   "icons": [
    "guild",
    "spice"
   ],
   "agent": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "spice",
       "n": 4,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "vp",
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
     "kind": "if",
     "n": 1,
     "arg": "spymaker",
     "then": [
      {
       "kind": "spice",
       "n": 2,
       "arg": ""
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Pay 4 spice for 1 victory point. Reveal: 1 persuasion, plus 2 spice if spying on a Maker space.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-smuggler-s-haven.webp"
  },
  {
   "id": "southern-elders",
   "name": "Southern Elders",
   "cost": 4,
   "faction": "bg",
   "icons": [
    "bg",
    "fremen"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "card:bg",
     "then": [
      {
       "kind": "troops",
       "n": 2,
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
     "kind": "if",
     "n": 1,
     "arg": "bond:fremen",
     "then": [
      {
       "kind": "persuasion",
       "n": 2,
       "arg": ""
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Recruit 2 troops with another Bene Gesserit card in play. Reveal: 1 water; Fremen Bond adds 2 persuasion.",
   "copies": 1,
   "faction2": "fremen",
   "bond": true,
   "card_set": "uprising",
   "img": "uprising-imperium-southern-elders.webp"
  },
  {
   "id": "space-time-folding",
   "name": "Space-Time Folding",
   "cost": 1,
   "faction": "guild",
   "icons": [
    "guild"
   ],
   "agent": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "discard",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "draw",
       "n": 1,
       "arg": ""
      },
      {
       "kind": "if",
       "n": 1,
       "arg": "discarded:guild",
       "then": [
        {
         "kind": "draw",
         "n": 1,
         "arg": ""
        }
       ]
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
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: Discard a card to draw 1 card, and draw 1 more if it was a Spacing Guild card. Reveal: Gain 1 Persuasion.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-space-time-folding.webp"
  },
  {
   "id": "spacing-guilds-favor",
   "name": "Spacing Guild's Favor",
   "cost": 5,
   "faction": "",
   "icons": [
    "guild",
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
     "n": 2,
     "arg": ""
    },
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "spice",
       "n": 3,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "infany",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: draw one; when discarded, gain 2 spice. Reveal: 2 persuasion; pay 3 spice for 1 influence with any faction.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-spacing-guild-s-favor.webp",
   "discardFx": [
    {
     "kind": "spice",
     "n": 2,
     "arg": ""
    }
   ]
  },
  {
   "id": "spy-network",
   "name": "Spy Network",
   "cost": 2,
   "faction": "emperor",
   "icons": [],
   "agent": [],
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
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "spies:2",
     "then": [
      {
       "kind": "pay",
       "n": 1,
       "arg": "",
       "cost": [
        {
         "kind": "recallspy",
         "n": 1,
         "arg": ""
        }
       ],
       "then": [
        {
         "kind": "intrigue",
         "n": 1,
         "arg": ""
        }
       ]
      }
     ]
    }
   ],
   "acquire": [
    {
     "kind": "spy",
     "n": 1,
     "arg": ""
    }
   ],
   "kind": "imperium",
   "text": "Acquire: place a Spy. Reveal: 2 persuasion and 1 strength; with at least two Spies on the board, recall one to draw one Intrigue.",
   "copies": 1,
   "faction2": "guild",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-spy-network.webp"
  },
  {
   "id": "steersman",
   "name": "Steersman",
   "cost": 8,
   "faction": "guild",
   "icons": [
    "guild",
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
     "kind": "recallagent",
     "n": 1,
     "arg": "other"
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
   "acquire": [
    {
     "kind": "inf",
     "n": 1,
     "arg": "guild"
    }
   ],
   "kind": "imperium",
   "text": "Acquire: Gain 1 Guild Influence. Agent: Draw 1 card and recall a different Agent (not the one just sent). Reveal: Gain 2 Persuasion and 2 spice.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-steersman.webp"
  },
  {
   "id": "stilgar-the-devoted",
   "name": "Stilgar, The Devoted",
   "cost": 6,
   "faction": "fremen",
   "icons": [
    "fremen",
    "city",
    "spice"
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
     "kind": "perfaction",
     "n": 2,
     "arg": "fremen"
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: recruit 2 troops. Reveal: 2 persuasion per Fremen card in play, including this one.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-stilgar-the-devoted.webp"
  },
  {
   "id": "strike-fleet",
   "name": "Strike Fleet",
   "cost": 5,
   "faction": "",
   "icons": [
    "spy"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "recalledspy",
     "then": [
      {
       "kind": "troops",
       "n": 3,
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
     "n": 3,
     "arg": ""
    }
   ],
   "acquire": [
    {
     "kind": "spy",
     "n": 1,
     "arg": ""
    }
   ],
   "kind": "imperium",
   "text": "Acquire: a Spy; recruit 3 troops if you recalled a Spy this turn. Reveal: 1 persuasion and 3 strength.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-strike-fleet.webp"
  },
  {
   "id": "subversive-advisor",
   "name": "Subversive Advisor",
   "cost": 5,
   "faction": "",
   "icons": [
    "spy"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "spacefaction",
     "then": [
      {
       "kind": "spaceinfbonus",
       "n": 1,
       "arg": ""
      },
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
    }
   ],
   "acquire": [
    {
     "kind": "spy",
     "n": 1,
     "arg": ""
    }
   ],
   "kind": "imperium",
   "text": "Acquire: a Spy. Visiting a faction space grants 2 influence instead of 1, then trashes this card; reveal: 1 persuasion.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-subversive-advisor.webp"
  },
  {
   "id": "treacherous-maneuver",
   "name": "Treacherous Maneuver",
   "cost": 5,
   "faction": "emperor",
   "icons": [
    "emperor",
    "guild",
    "bg",
    "fremen"
   ],
   "agent": [
    {
     "kind": "treacherous",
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
   "acquire": [],
   "kind": "imperium",
   "text": "Trash this and an Emperor card from hand to gain 2 influence instead of 1. Reveal: 1 persuasion and an Intrigue.",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-theacherous-maneuver.webp"
  },
  {
   "id": "tread-in-darkness",
   "name": "Tread in Darkness",
   "cost": 4,
   "faction": "bg",
   "icons": [
    "landsraad",
    "city",
    "spice"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "card:bg",
     "then": [
      {
       "kind": "pay",
       "n": 1,
       "arg": "",
       "cost": [
        {
         "kind": "trashcard",
         "n": 1,
         "arg": ""
        }
       ],
       "then": [
        {
         "kind": "draw",
         "n": 1,
         "arg": ""
        }
       ]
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
   "acquire": [],
   "kind": "imperium",
   "text": "With another Bene Gesserit card in play, trash a card and draw a card. Reveal: 2 persuasion and 1 strength.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-tread-in-darkness.webp"
  },
  {
   "id": "truthtrance",
   "name": "Truthtrance",
   "cost": 4,
   "faction": "bg",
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
   "acquire": [],
   "kind": "imperium",
   "text": "Provides all four faction Agent icons. Reveal: 1 persuasion.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-truthtrance.webp"
  },
  {
   "id": "undercover-asset",
   "name": "Undercover Asset",
   "cost": 2,
   "faction": "emperor",
   "icons": [
    "landsraad",
    "city",
    "spice",
    "spy"
   ],
   "agent": [
    {
     "kind": "ignoreinf",
     "n": 1,
     "arg": ""
    }
   ],
   "reveal": [
    {
     "kind": "or",
     "n": 1,
     "arg": "",
     "or": [
      [
       {
        "kind": "spy",
        "n": 1,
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
   "acquire": [],
   "kind": "imperium",
   "text": "Ignore influence requirements on the space visited this turn. Reveal: place a Spy or gain 2 strength.",
   "copies": 1,
   "faction2": "guild",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-undercover-asset.webp"
  },
  {
   "id": "unswerving-loyalty",
   "name": "Unswerving Loyalty",
   "cost": 1,
   "faction": "fremen",
   "icons": [],
   "agent": [],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1,
     "arg": ""
    },
    {
     "kind": "troops",
     "n": 1,
     "arg": ""
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "bond:fremen",
     "then": [
      {
       "kind": "or",
       "n": 1,
       "arg": "",
       "or": [
        [
         {
          "kind": "deployx",
          "n": 1,
          "arg": ""
         }
        ],
        [
         {
          "kind": "retreat",
          "n": 1,
          "arg": ""
         }
        ]
       ]
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Reveal: Gain 1 Persuasion and 1 troop. Fremen Bond: You may deploy or retreat 1 of your troops.",
   "copies": 2,
   "faction2": "",
   "bond": true,
   "card_set": "uprising",
   "img": "uprising-imperium-unswerving-loyalty.webp"
  },
  {
   "id": "weirding-woman",
   "name": "Weirding Woman",
   "cost": 1,
   "faction": "bg",
   "icons": [
    "city",
    "spice"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "card:bg",
     "then": [
      {
       "kind": "returnself",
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
   "acquire": [],
   "kind": "imperium",
   "text": "With another Bene Gesserit card in play, return this card to your hand. Reveal: 1 persuasion and 1 strength.",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-weirding-woman.webp"
  },
  {
   "id": "wheels-within-wheels",
   "name": "Wheels within Wheels",
   "cost": 2,
   "faction": "emperor",
   "icons": [
    "spy"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "inf:emperor:2",
     "then": [
      {
       "kind": "solari",
       "n": 2,
       "arg": ""
      }
     ]
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "inf:guild:2",
     "then": [
      {
       "kind": "spice",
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
     "kind": "spy",
     "n": 1,
     "arg": ""
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "Agent: If you have 2 Emperor Influence, gain 2 Solari. If you have 2 Guild Influence, gain 1 spice. Reveal: Gain 1 Persuasion and place a Spy.",
   "copies": 1,
   "faction2": "guild",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-wheels-within-wheels.webp"
  },
  {
   "id": "prepare-the-way",
   "name": "Prepare the Way",
   "cost": 2,
   "faction": "",
   "icons": [
    "landsraad",
    "city"
   ],
   "agent": [
    {
     "kind": "if",
     "n": 1,
     "arg": "inf:bg:2",
     "then": [
      {
       "kind": "draw",
       "n": 1,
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
   "acquire": [],
   "kind": "reserve",
   "text": "Agent: If you have 2 Bene Gesserit Influence, draw 1 card. Reveal: Gain 2 Persuasion.",
   "copies": 8,
   "card_set": "uprising",
   "img": "uprising-other-prepare-the-way.webp"
  },
  {
   "id": "the-spice-must-flow",
   "name": "The Spice Must Flow",
   "cost": 9,
   "faction": "",
   "icons": [],
   "agent": [],
   "reveal": [
    {
     "kind": "spice",
     "n": 1
    }
   ],
   "acquire": [
    {
     "kind": "vp",
     "n": 1
    }
   ],
   "kind": "reserve",
   "text": "Reveal: Gain 1 spice. Acquire: Gain 1 Victory Point.",
   "copies": 10,
   "card_set": "uprising",
   "img": "uprising-other-the-spice-must-flow.webp"
  }
 ],
 "LEADERS": [
  {
   "id": "muaddib",
   "name": "Muad'Dib",
   "house": "Atreides",
   "complexity": 1,
   "ability": "Unpredictable Foe: Reveal Turn: If you have one or more sandworms in the Conflict, draw 1 Intrigue.",
   "signet": "Lead the Way: Draw 1 card.",
   "signetCost": [],
   "abilityFx": [],
   "signetFx": [
    {
     "kind": "draw",
     "n": 1,
     "arg": ""
    }
   ],
   "card_set": "uprising",
   "img": "uprising-leader-muad-dib.webp"
  },
  {
   "id": "gurney-halleck",
   "name": "Gurney Halleck",
   "house": "Atreides",
   "complexity": 1,
   "ability": "Always Smiling: Reveal Turn: If you have 6 or more strength in the Conflict (10 in a six-player game), gain 1 Persuasion.",
   "signet": "Warmaster: Recruit 1 troop.",
   "signetCost": [],
   "abilityFx": [],
   "signetFx": [
    {
     "kind": "troops",
     "n": 1,
     "arg": ""
    }
   ],
   "card_set": "uprising",
   "img": "uprising-leader-gurney-halleck.webp"
  },
  {
   "id": "lady-jessica",
   "name": "Lady Jessica",
   "house": "Atreides",
   "complexity": 2,
   "ability": "Other Memories: When you send an Agent to a Bene Gesserit board space, you may return all your memories to your supply, drawing a card for each. Then flip this Leader to Reverend Mother Jessica.",
   "signet": "Spice Agony: Pay 1 spice to draw 1 Intrigue and place 1 troop from your supply as a memory on the Bene Gesserit area of the board.",
   "signetCost": [
    {
     "kind": "spice",
     "n": 1,
     "arg": ""
    }
   ],
   "abilityFx": [],
   "signetFx": [],
   "card_set": "uprising",
   "img": "uprising-leader-lady-jessica.webp"
  },
  {
   "id": "shaddam-corrino-iv",
   "name": "Shaddam Corrino IV",
   "house": "Corrino",
   "complexity": 2,
   "ability": "Sardaukar Commander: Set aside both Sardaukar contracts. Only you can acquire them during the game.",
   "signet": "Emperor of the Known Universe: Units cannot be deployed to the Conflict this turn. Gain 1 Solari and recruit 1 troop OR pay 3 Solari to gain 1 Influence.",
   "signetCost": [],
   "abilityFx": [],
   "signetFx": [],
   "card_set": "uprising",
   "img": "uprising-leader-shaddam-corrino-iv.webp",
   "module": "choam"
  },
  {
   "id": "princess-irulan",
   "name": "Princess Irulan",
   "house": "Corrino",
   "complexity": 2,
   "ability": "Imperial Birthright: When you reach 2 Influence with the Emperor, draw 1 Intrigue.",
   "signet": "Chronicler's Insight: Acquire a card costing 1 Persuasion or less to your hand OR trash a card from your hand. If that card costs 1 or more Persuasion, gain 2 Spice.",
   "signetCost": [],
   "abilityFx": [],
   "signetFx": [],
   "card_set": "uprising",
   "img": "uprising-leader-princess-irulan.webp"
  },
  {
   "id": "lady-margot-fenring",
   "name": "Lady Margot Fenring",
   "house": "Fenring",
   "complexity": 1,
   "ability": "Loyalty: When you reach 2 Influence with the Bene Gesserit, gain 2 Spice.",
   "signet": "Arrakis Informant: Place 1 Spy on an unoccupied observation post connected to a City space.",
   "signetCost": [],
   "abilityFx": [],
   "signetFx": [],
   "card_set": "uprising",
   "img": "uprising-leader-lady-margot-fenring.webp"
  },
  {
   "id": "feyd-rautha-harkonnen",
   "name": "Feyd-Rautha Harkonnen",
   "house": "Harkonnen",
   "complexity": 1,
   "ability": "Devious Strength: Reveal Turn: You may recall 1 Spy to gain 2 strength.",
   "signet": "Personal Training: Advance your Feyd token one space on your Training track and take its reward.",
   "signetCost": [],
   "abilityFx": [],
   "signetFx": [],
   "card_set": "uprising",
   "img": "uprising-leader-feyd-rautha-harkonnen.webp"
  },
  {
   "id": "lady-amber-metulli",
   "name": "Lady Amber Metulli",
   "house": "Metulli",
   "complexity": 1,
   "ability": "Desert Scouts: Reveal Turn: You may retreat 1 of your troops.",
   "signet": "Fill Coffers: Gain 1 Solari, plus 1 Spice if you hold an Alliance.",
   "signetCost": [],
   "abilityFx": [],
   "signetFx": [],
   "card_set": "uprising",
   "img": "uprising-leader-lady-amber-metulli.webp"
  },
  {
   "id": "staban-tuek",
   "name": "Staban Tuek",
   "house": "—",
   "complexity": 3,
   "ability": "Smuggle Spice: Whenever another player sends an Agent to a Maker board space you are spying on, gain 1 Spice. You start without Diplomacy.",
   "signet": "Unseen Network: Place 1 Spy. If placed on a Landsraad post, you may pay 1 spice for 3 Solari. If placed on a Faction post, you may pay 2 Solari for 1 Intrigue.",
   "signetCost": [],
   "abilityFx": [],
   "signetFx": [],
   "card_set": "uprising",
   "img": "uprising-leader-staban-tuek.webp"
  }
 ],
 "CONFLICTS": [
  {
   "id": "battle-for-arrakeen",
   "name": "Battle for Arrakeen",
   "level": 3,
   "rewards": [
    [
     {
      "kind": "vp",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "control",
      "n": 1,
      "arg": "arrakeen"
     },
     {
      "kind": "pay",
      "n": 1,
      "arg": "",
      "cost": [
       {
        "kind": "recallspy",
        "n": 2,
        "arg": ""
       }
      ],
      "then": [
       {
        "kind": "vp",
        "n": 1,
        "arg": ""
       }
      ]
     }
    ],
    [
     {
      "kind": "intrigue",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "spice",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "solari",
      "n": 3,
      "arg": ""
     }
    ],
    [
     {
      "kind": "spice",
      "n": 2,
      "arg": ""
     },
     {
      "kind": "solari",
      "n": 2,
      "arg": ""
     }
    ]
   ],
   "battleIcon": "crysknife",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-battle-for-arrakeen.webp"
  },
  {
   "id": "battle-for-imperial-basin",
   "name": "Battle for Imperial Basin",
   "level": 3,
   "rewards": [
    [
     {
      "kind": "vp",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "control",
      "n": 1,
      "arg": "imperial-basin"
     },
     {
      "kind": "pay",
      "n": 1,
      "arg": "",
      "cost": [
       {
        "kind": "spice",
        "n": 4,
        "arg": ""
       }
      ],
      "then": [
       {
        "kind": "vp",
        "n": 1,
        "arg": ""
       }
      ]
     }
    ],
    [
     {
      "kind": "spice",
      "n": 5,
      "arg": ""
     }
    ],
    [
     {
      "kind": "spice",
      "n": 3,
      "arg": ""
     }
    ]
   ],
   "battleIcon": "ornithopter",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-battle-for-imperial-basin.webp"
  },
  {
   "id": "battle-for-spice-refinery",
   "name": "Battle for Spice Refinery",
   "level": 3,
   "rewards": [
    [
     {
      "kind": "vp",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "control",
      "n": 1,
      "arg": "spice-refinery"
     },
     {
      "kind": "pay",
      "n": 1,
      "arg": "",
      "cost": [
       {
        "kind": "solari",
        "n": 6,
        "arg": ""
       }
      ],
      "then": [
       {
        "kind": "vp",
        "n": 1,
        "arg": ""
       }
      ]
     }
    ],
    [
     {
      "kind": "intrigue",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "spice",
      "n": 3,
      "arg": ""
     }
    ],
    [
     {
      "kind": "spice",
      "n": 3,
      "arg": ""
     }
    ]
   ],
   "battleIcon": "desertmouse",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-battle-for-spice-refinery.webp"
  },
  {
   "id": "choam-security",
   "name": "Choam Security",
   "level": 2,
   "rewards": [
    [
     {
      "kind": "inf",
      "n": 1,
      "arg": "guild"
     },
     {
      "kind": "contract",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "troops",
      "n": 1,
      "arg": ""
     }
    ],
    [
     {
      "kind": "water",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "solari",
      "n": 2,
      "arg": ""
     },
     {
      "kind": "troops",
      "n": 2,
      "arg": ""
     }
    ],
    [
     {
      "kind": "intrigue",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "troops",
      "n": 1,
      "arg": ""
     }
    ]
   ],
   "battleIcon": "crysknife",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-choam-security.webp"
  },
  {
   "id": "propaganda",
   "name": "Propaganda",
   "level": 3,
   "rewards": [
    [
     {
      "kind": "infchoose2",
      "n": 1,
      "arg": ""
     }
    ],
    [
     {
      "kind": "intrigue",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "spice",
      "n": 3,
      "arg": ""
     }
    ],
    [
     {
      "kind": "spice",
      "n": 3,
      "arg": ""
     }
    ]
   ],
   "battleIcon": "wild",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-propaganda.webp"
  },
  {
   "id": "protect-the-sietchies",
   "name": "Protect the Sietchies",
   "level": 2,
   "rewards": [
    [
     {
      "kind": "inf",
      "arg": "fremen",
      "n": 1
     },
     {
      "kind": "water",
      "n": 1
     },
     {
      "kind": "troops",
      "n": 1
     }
    ],
    [
     {
      "kind": "spice",
      "n": 3
     },
     {
      "kind": "troops",
      "n": 1
     }
    ],
    [
     {
      "kind": "spice",
      "n": 2
     }
    ]
   ],
   "battleIcon": "desertmouse",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-protect-the-sietches.webp"
  },
  {
   "id": "secure-imperial-basin",
   "name": "Secure Imperial Basin",
   "level": 2,
   "rewards": [
    [
     {
      "kind": "control",
      "arg": "imperial-basin"
     },
     {
      "kind": "spice",
      "n": 2
     },
     {
      "kind": "troops",
      "n": 1
     }
    ],
    [
     {
      "kind": "water",
      "n": 2
     },
     {
      "kind": "troops",
      "n": 1
     }
    ],
    [
     {
      "kind": "water",
      "n": 1
     },
     {
      "kind": "troops",
      "n": 1
     }
    ]
   ],
   "battleIcon": "desertmouse",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-secure-imperial-basin.webp"
  },
  {
   "id": "seize-spice-refinery",
   "name": "Seize Spice Refinery",
   "level": 2,
   "rewards": [
    [
     {
      "kind": "control",
      "n": 1,
      "arg": "spice-refinery"
     },
     {
      "kind": "spy",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "spice",
      "n": 2,
      "arg": ""
     }
    ],
    [
     {
      "kind": "intrigue",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "spice",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "troops",
      "n": 1,
      "arg": ""
     }
    ],
    [
     {
      "kind": "spice",
      "n": 2,
      "arg": ""
     }
    ]
   ],
   "battleIcon": "crysknife",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-seize-spice-refinery.webp"
  },
  {
   "id": "shadow-contest",
   "name": "Shadow Contest",
   "level": 2,
   "rewards": [
    [
     {
      "kind": "inf",
      "arg": "bg",
      "n": 1
     },
     {
      "kind": "intrigue",
      "n": 1
     }
    ],
    [
     {
      "kind": "intrigue",
      "n": 1
     },
     {
      "kind": "spice",
      "n": 1
     },
     {
      "kind": "troops",
      "n": 1
     }
    ],
    [
     {
      "kind": "spice",
      "n": 1
     },
     {
      "kind": "troops",
      "n": 1
     }
    ]
   ],
   "battleIcon": "ornithopter",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-shadow-contest.webp"
  },
  {
   "id": "siege-of-arrakeen",
   "name": "Siege of Arrakeen",
   "level": 2,
   "rewards": [
    [
     {
      "kind": "control",
      "arg": "arrakeen"
     },
     {
      "kind": "solari",
      "n": 2
     },
     {
      "kind": "troops",
      "n": 2
     }
    ],
    [
     {
      "kind": "solari",
      "n": 4
     },
     {
      "kind": "troops",
      "n": 1
     }
    ],
    [
     {
      "kind": "solari",
      "n": 3
     }
    ]
   ],
   "battleIcon": "ornithopter",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-siege-of-arrakeen.webp"
  },
  {
   "id": "skirmish-crysknife",
   "name": "Skirmish",
   "level": 1,
   "rewards": [
    [
     {
      "kind": "infany",
      "n": 1
     }
    ],
    [
     {
      "kind": "intrigue",
      "n": 1
     },
     {
      "kind": "spice",
      "n": 1
     }
    ],
    [
     {
      "kind": "spice",
      "n": 1
     }
    ]
   ],
   "battleIcon": "crysknife",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-skirmish-crysknife.webp"
  },
  {
   "id": "skirmish-ornithopter",
   "name": "Skirmish",
   "level": 1,
   "rewards": [
    [
     {
      "kind": "intrigue",
      "n": 1
     },
     {
      "kind": "solari",
      "n": 1
     }
    ],
    [
     {
      "kind": "intrigue",
      "n": 1
     },
     {
      "kind": "solari",
      "n": 2
     }
    ],
    [
     {
      "kind": "intrigue",
      "n": 1
     }
    ]
   ],
   "battleIcon": "ornithopter",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-skirmish-ornithopter.webp"
  },
  {
   "id": "skirmish-desertmouse",
   "name": "Skirmish",
   "level": 1,
   "rewards": [
    [
     {
      "kind": "solari",
      "n": 2
     }
    ],
    [
     {
      "kind": "solari",
      "n": 3
     }
    ],
    [
     {
      "kind": "solari",
      "n": 2
     }
    ]
   ],
   "battleIcon": "desertmouse",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-skirmish-desert-mouse.webp"
  },
  {
   "id": "spice-freighters",
   "name": "Spice Freighters",
   "level": 2,
   "rewards": [
    [
     {
      "kind": "infany",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "pay",
      "n": 1,
      "arg": "",
      "cost": [
       {
        "kind": "spice",
        "n": 3,
        "arg": ""
       }
      ],
      "then": [
       {
        "kind": "vp",
        "n": 1,
        "arg": ""
       }
      ]
     }
    ],
    [
     {
      "kind": "water",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "spice",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "troops",
      "n": 1,
      "arg": ""
     }
    ],
    [
     {
      "kind": "spice",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "troops",
      "n": 1,
      "arg": ""
     }
    ]
   ],
   "battleIcon": "crysknife",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-spice-freighters.webp"
  },
  {
   "id": "test-of-loyalty",
   "name": "Test of Loyalty",
   "level": 2,
   "rewards": [
    [
     {
      "kind": "inf",
      "n": 1,
      "arg": "emperor"
     },
     {
      "kind": "spy",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "solari",
      "n": 2,
      "arg": ""
     }
    ],
    [
     {
      "kind": "solari",
      "n": 4,
      "arg": ""
     },
     {
      "kind": "troops",
      "n": 1,
      "arg": ""
     }
    ],
    [
     {
      "kind": "solari",
      "n": 3,
      "arg": ""
     }
    ]
   ],
   "battleIcon": "ornithopter",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-test-of-loyalty.webp"
  },
  {
   "id": "trade-dispute",
   "name": "Trade Dispute",
   "level": 2,
   "rewards": [
    [
     {
      "kind": "contract",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "water",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "trashcard",
      "n": 1,
      "arg": ""
     }
    ],
    [
     {
      "kind": "water",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "spice",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "trashcard",
      "n": 1,
      "arg": ""
     }
    ],
    [
     {
      "kind": "water",
      "n": 1,
      "arg": ""
     },
     {
      "kind": "troops",
      "n": 1,
      "arg": ""
     }
    ]
   ],
   "battleIcon": "desertmouse",
   "text": "",
   "card_set": "uprising",
   "img": "uprising-conflict-trade-dispute.webp"
  }
 ],
 "INTRIGUES": [
  {
   "id": "backed-by-choam",
   "name": "Backed by CHOAM",
   "type": "plot",
   "copies": 1,
   "text": "Plot: lose 1 influence for 4 Solari. Combat: gain 4 strength with at least two completed contracts.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "loseinf",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "solari",
       "n": 4,
       "arg": ""
      }
     ]
    }
   ],
   "combat": [
    {
     "kind": "if",
     "n": 1,
     "arg": "contracts:2",
     "then": [
      {
       "kind": "swords",
       "n": 4,
       "arg": ""
      }
     ]
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-backed-by-choam.webp",
   "module": "choam"
  },
  {
   "id": "buy-access",
   "name": "Buy Access",
   "type": "plot",
   "copies": 1,
   "text": "Plot: pay 5 Solari; choose two different Factions to gain 1 Influence with each.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "solari",
       "n": 5,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "infchoose2",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-buy-access.webp"
  },
  {
   "id": "call-to-arms",
   "name": "Call to Arms",
   "type": "plot",
   "copies": 1,
   "text": "Plot: during your Reveal turn this round, recruit 1 troop whenever you acquire a card.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "calltoarms",
     "n": 1,
     "arg": ""
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-call-to-arms.webp"
  },
  {
   "id": "change-allegiences",
   "name": "Change Allegiences",
   "type": "plot",
   "copies": 1,
   "text": "Plot: lose 1 Faction influence to gain 1 Influence; you may also pay 3 spice to gain 1 more.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "loseinf",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "infany",
       "n": 1,
       "arg": ""
      },
      {
       "kind": "pay",
       "n": 1,
       "arg": "",
       "cost": [
        {
         "kind": "spice",
         "n": 3,
         "arg": ""
        }
       ],
       "then": [
        {
         "kind": "infany",
         "n": 1,
         "arg": ""
        }
       ]
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-change-allegiances.webp"
  },
  {
   "id": "choam-profits",
   "name": "CHOAM Profits",
   "type": "endgame",
   "copies": 1,
   "text": "Endgame: gain 1 VP with at least four completed contracts.",
   "card_set": "uprising",
   "plot": [],
   "combat": [],
   "endgame": [
    {
     "kind": "if",
     "n": 1,
     "arg": "contracts:4",
     "then": [
      {
       "kind": "vp",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "img": "uprising-intrigue-choam-profits.webp",
   "module": "choam"
  },
  {
   "id": "contingency-plan",
   "name": "Contingency Plan",
   "type": "combo",
   "copies": 3,
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "solari",
     "n": 2,
     "arg": ""
    }
   ],
   "combat": [
    {
     "kind": "swords",
     "n": 3,
     "arg": ""
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-contingency-plan.webp"
  },
  {
   "id": "councilors-ambition",
   "name": "Councilor's Ambition",
   "type": "plot",
   "copies": 1,
   "text": "Plot: gain 2 water if you have a High Council seat.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "if",
     "n": 1,
     "arg": "council",
     "then": [
      {
       "kind": "water",
       "n": 2,
       "arg": ""
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-councilor-s-ambition.webp"
  },
  {
   "id": "crysknife",
   "name": "Crysknife",
   "type": "plot",
   "copies": 1,
   "text": "Plot: gain 1 spice. Endgame: flip one face-up Crysknife or wild Conflict/Objective card for 1 VP.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "spice",
     "n": 1,
     "arg": ""
    }
   ],
   "combat": [],
   "endgame": [
    {
     "kind": "flipicon",
     "n": 1,
     "arg": "crysknife"
    }
   ],
   "img": "uprising-intrigue-crysknife.webp"
  },
  {
   "id": "cunning",
   "name": "Cunning",
   "type": "plot",
   "copies": 1,
   "text": "Plot: draw 1 card, or pay 1 spice to draw 1 and trash 1.",
   "card_set": "uprising",
   "plot": [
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
        "kind": "pay",
        "n": 1,
        "arg": "",
        "cost": [
         {
          "kind": "spice",
          "n": 1,
          "arg": ""
         }
        ],
        "then": [
         {
          "kind": "draw",
          "n": 1,
          "arg": ""
         },
         {
          "kind": "trashcard",
          "n": 1,
          "arg": ""
         }
        ]
       }
      ]
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-cunning.webp"
  },
  {
   "id": "depart-for-arrakis",
   "name": "Depart for Arrakis",
   "type": "plot",
   "copies": 1,
   "text": "Plot: pay 2 spice to recruit 3 troops; at 3 Guild influence also draw a card.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "spice",
       "n": 2,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "troops",
       "n": 3,
       "arg": ""
      },
      {
       "kind": "if",
       "n": 1,
       "arg": "inf:guild:3",
       "then": [
        {
         "kind": "draw",
         "n": 1,
         "arg": ""
        }
       ]
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-depart-for-arrakis.webp"
  },
  {
   "id": "desert-mouse",
   "name": "Desert Mouse",
   "type": "plot",
   "copies": 1,
   "text": "Plot: gain 1 spice. Endgame: flip one face-up Desert Mouse or wild Conflict/Objective card for 1 VP.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "spice",
     "n": 1,
     "arg": ""
    }
   ],
   "combat": [],
   "endgame": [
    {
     "kind": "flipicon",
     "n": 1,
     "arg": "desertmouse"
    }
   ],
   "img": "uprising-intrigue-desert-mouse.webp"
  },
  {
   "id": "detonation",
   "name": "Detonation",
   "type": "plot",
   "copies": 2,
   "text": "Plot: destroy the Shield Wall OR deploy up to 4 troops from your garrison.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "or",
     "n": 1,
     "arg": "",
     "or": [
      [
       {
        "kind": "detonate",
        "n": 1,
        "arg": ""
       }
      ],
      [
       {
        "kind": "deployx",
        "n": 4,
        "arg": ""
       }
      ]
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-detonation.webp"
  },
  {
   "id": "devour",
   "name": "Devour",
   "type": "combat",
   "copies": 1,
   "text": "Combat: gain 2 strength; with a sandworm in the Conflict gain 2 more strength and trash a card.",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "swords",
     "n": 2,
     "arg": ""
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "worm",
     "then": [
      {
       "kind": "swords",
       "n": 2,
       "arg": ""
      },
      {
       "kind": "trashcard",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-devour.webp"
  },
  {
   "id": "distraction",
   "name": "Distraction",
   "type": "plot",
   "copies": 2,
   "text": "Plot: when deploying at least three units in one turn this round, place a Spy, even on an opponent’s observation post.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "distraction",
     "n": 1,
     "arg": ""
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-distraction.webp"
  },
  {
   "id": "find-weakness",
   "name": "Find Weakness",
   "type": "combat",
   "copies": 1,
   "text": "Combat: gain 2 strength; recall a Spy for 3 additional strength.",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "swords",
     "n": 2,
     "arg": ""
    },
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "recallspy",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "swords",
       "n": 3,
       "arg": ""
      }
     ]
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-find-weakness.webp"
  },
  {
   "id": "go-to-ground",
   "name": "Go to Ground",
   "type": "combat",
   "copies": 1,
   "text": "Combat: retreat one or two troops to place a Spy.",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "retreatspy",
     "n": 1,
     "arg": ""
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-go-to-ground.webp"
  },
  {
   "id": "imperium-politics",
   "name": "Imperium Politics",
   "type": "plot",
   "copies": 1,
   "text": "Plot: pay 1 Solari to gain 1 Emperor or Guild influence.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "solari",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "infchoice",
       "n": 1,
       "arg": "emperor,guild"
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-imperium-politics.webp"
  },
  {
   "id": "impress",
   "name": "Impress",
   "type": "combat",
   "copies": 1,
   "text": "Combat: gain 2 strength and acquire a card costing 3 or less.",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "swords",
     "n": 2,
     "arg": ""
    },
    {
     "kind": "acquire",
     "n": 3,
     "arg": "",
     "mandatory": true
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-impress.webp"
  },
  {
   "id": "inspire-awe",
   "name": "Inspire Awe",
   "type": "plot",
   "copies": 1,
   "text": "Plot: acquire a card costing 3 or less; with a sandworm in the Conflict, put it into your hand.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "acquire3worm",
     "n": 1,
     "arg": ""
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-inspire-awe.webp"
  },
  {
   "id": "intelligence-report",
   "name": "Intelligence Report",
   "type": "plot",
   "copies": 1,
   "text": "Plot: draw a card, plus another if you have at least two Spies on the board.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "draw",
     "n": 1,
     "arg": ""
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "spies:2",
     "then": [
      {
       "kind": "draw",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-intelligence-report.webp"
  },
  {
   "id": "leverage",
   "name": "Leverage",
   "type": "plot",
   "copies": 1,
   "text": "Plot: If you gained spice this turn, take a Contract and gain 1 Solari.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "if",
     "n": 1,
     "arg": "gainedspice",
     "then": [
      {
       "kind": "contract",
       "n": 1,
       "arg": ""
      },
      {
       "kind": "solari",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-leverage.webp",
   "module": "choam"
  },
  {
   "id": "manipulate",
   "name": "Manipulate",
   "type": "plot",
   "copies": 1,
   "text": "Plot: remove and replace an Imperium Row card; during your Reveal turn this round you may acquire it for 1 less persuasion.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "manipulate",
     "n": 1,
     "arg": ""
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-manipulate.webp"
  },
  {
   "id": "market-opportunity",
   "name": "Market Opportunity",
   "type": "plot",
   "copies": 1,
   "text": "Plot: pay 2 spice for 5 Solari, or pay 5 Solari for 5 spice.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "or",
     "n": 1,
     "arg": "",
     "or": [
      [
       {
        "kind": "pay",
        "n": 1,
        "arg": "",
        "cost": [
         {
          "kind": "spice",
          "n": 2,
          "arg": ""
         }
        ],
        "then": [
         {
          "kind": "solari",
          "n": 5,
          "arg": ""
         }
        ]
       }
      ],
      [
       {
        "kind": "pay",
        "n": 1,
        "arg": "",
        "cost": [
         {
          "kind": "solari",
          "n": 5,
          "arg": ""
         }
        ],
        "then": [
         {
          "kind": "spice",
          "n": 5,
          "arg": ""
         }
        ]
       }
      ]
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-market-opportunity.webp"
  },
  {
   "id": "mercenaries",
   "name": "Mercenaries",
   "type": "plot",
   "copies": 1,
   "text": "Plot: pay 3 Solari to draw an Intrigue and recruit 2 troops.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "solari",
       "n": 3,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "intrigue",
       "n": 1,
       "arg": ""
      },
      {
       "kind": "troops",
       "n": 2,
       "arg": ""
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-mercenaries.webp"
  },
  {
   "id": "opportunism",
   "name": "Opportunism",
   "type": "plot",
   "copies": 1,
   "text": "Plot: lose 2 Faction influence and pay 2 Solari to gain 1 VP.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "loseinf",
       "n": 2,
       "arg": ""
      },
      {
       "kind": "solari",
       "n": 2,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "vp",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-opportunism.webp"
  },
  {
   "id": "ornithopter",
   "name": "Ornithopter",
   "type": "plot",
   "copies": 1,
   "text": "Plot: gain 1 spice. Endgame: flip one face-up Ornithopter or wild Conflict/Objective card for 1 VP.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "spice",
     "n": 1,
     "arg": ""
    }
   ],
   "combat": [],
   "endgame": [
    {
     "kind": "flipicon",
     "n": 1,
     "arg": "ornithopter"
    }
   ],
   "img": "uprising-intrigue-ornitopter.webp"
  },
  {
   "id": "questionable-methods",
   "name": "Questionable Methods",
   "type": "combat",
   "copies": 1,
   "text": "Combat: gain 1 strength; lose 1 Faction influence for 4 additional strength.",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "swords",
     "n": 1,
     "arg": ""
    },
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "loseinf",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "swords",
       "n": 4,
       "arg": ""
      }
     ]
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-questionable-methods.webp"
  },
  {
   "id": "reach-agreement",
   "name": "Reach Agreement",
   "type": "combat",
   "copies": 1,
   "text": "Combat: retreat one or two troops to complete a contract.",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "retreatcontract",
     "n": 1,
     "arg": ""
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-reach-agreement.webp",
   "module": "choam"
  },
  {
   "id": "secure-spice-trade",
   "name": "Secure Spice Trade",
   "type": "endgame",
   "copies": 1,
   "text": "Endgame: with at least two The Spice Must Flow cards, gain 1 VP and 2 spice.",
   "card_set": "uprising",
   "plot": [],
   "combat": [],
   "endgame": [
    {
     "kind": "if",
     "n": 1,
     "arg": "smf:2",
     "then": [
      {
       "kind": "vp",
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
   "img": "uprising-intrigue-secure-spice-trade.webp"
  },
  {
   "id": "shaddams-favor",
   "name": "Shaddam's Favor",
   "type": "plot",
   "copies": 1,
   "text": "Plot: recruit 1 troop; at 3 Emperor influence also gain 3 Solari.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "troops",
     "n": 1,
     "arg": ""
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "inf:emperor:3",
     "then": [
      {
       "kind": "solari",
       "n": 3,
       "arg": ""
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-shaddam-s-favor.webp"
  },
  {
   "id": "shadow-alliance",
   "name": "Shadow Alliance",
   "type": "endgame",
   "copies": 1,
   "text": "Endgame: gain 1 VP if you have at least 4 influence with a Faction whose alliance an opponent holds.",
   "card_set": "uprising",
   "plot": [],
   "combat": [],
   "endgame": [
    {
     "kind": "if",
     "n": 1,
     "arg": "shadowalliance",
     "then": [
      {
       "kind": "vp",
       "n": 1,
       "arg": ""
      }
     ]
    }
   ],
   "img": "uprising-intrigue-shadow-alliance.webp"
  },
  {
   "id": "sietch-ritual",
   "name": "Sietch Ritual",
   "type": "plot",
   "copies": 1,
   "text": "Plot: discard a card to gain 1 Bene Gesserit or Fremen influence.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "discard",
       "n": 1,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "infchoice",
       "n": 1,
       "arg": "bg,fremen"
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-sietch-ritual.webp"
  },
  {
   "id": "special-mission",
   "name": "Special Mission",
   "type": "plot",
   "copies": 2,
   "text": "Plot: place a Spy on a City observation post, OR recall a Spy to destroy the Shield Wall and gain 2 spice.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "specialmission",
     "n": 1,
     "arg": ""
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-special-mission.webp"
  },
  {
   "id": "spice-is-power",
   "name": "Spice is Power",
   "type": "combat",
   "copies": 1,
   "text": "Combat: retreat 3 troops for 3 spice, or pay 3 spice for 6 strength.",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "or",
     "n": 1,
     "arg": "",
     "or": [
      [
       {
        "kind": "pay",
        "n": 1,
        "arg": "",
        "cost": [
         {
          "kind": "retreat",
          "n": 3,
          "arg": ""
         }
        ],
        "then": [
         {
          "kind": "spice",
          "n": 3,
          "arg": ""
         }
        ]
       }
      ],
      [
       {
        "kind": "pay",
        "n": 1,
        "arg": "",
        "cost": [
         {
          "kind": "spice",
          "n": 3,
          "arg": ""
         }
        ],
        "then": [
         {
          "kind": "swords",
          "n": 6,
          "arg": ""
         }
        ]
       }
      ]
     ]
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-spice-is-power.webp"
  },
  {
   "id": "spring-the-trap",
   "name": "Spring the Trap",
   "type": "combat",
   "copies": 1,
   "text": "Combat: recall two Spies to gain 7 strength.",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "recallspy",
       "n": 2,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "swords",
       "n": 7,
       "arg": ""
      }
     ]
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-spring-the-trap.webp"
  },
  {
   "id": "strategic-stockpiling",
   "name": "Strategic Stockpiling",
   "type": "plot",
   "copies": 1,
   "text": "Plot: pay 5 spice for 1 VP; at 3 Fremen influence you may also pay 3 water for 1 VP.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "spice",
       "n": 5,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "vp",
       "n": 1,
       "arg": ""
      }
     ]
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "inf:fremen:3",
     "then": [
      {
       "kind": "pay",
       "n": 1,
       "arg": "",
       "cost": [
        {
         "kind": "water",
         "n": 3,
         "arg": ""
        }
       ],
       "then": [
        {
         "kind": "vp",
         "n": 1,
         "arg": ""
        }
       ]
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-strategic-stockpiling.webp"
  },
  {
   "id": "tactical-option",
   "name": "Tactical Option",
   "type": "combat",
   "copies": 1,
   "text": "Combat: gain 2 strength OR retreat any number of your troops.",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "or",
     "n": 1,
     "arg": "",
     "or": [
      [
       {
        "kind": "swords",
        "n": 2,
        "arg": ""
       }
      ],
      [
       {
        "kind": "retreatany",
        "n": 1,
        "arg": ""
       }
      ]
     ]
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-tactical-option.webp"
  },
  {
   "id": "unexpected-allies",
   "name": "Unexpected Allies",
   "type": "plot",
   "copies": 1,
   "text": "Plot: pay 2 water to destroy the Shield Wall and summon a sandworm.",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "n": 1,
     "arg": "",
     "cost": [
      {
       "kind": "water",
       "n": 2,
       "arg": ""
      }
     ],
     "then": [
      {
       "kind": "destroywall",
       "n": 1,
       "arg": ""
      },
      {
       "kind": "sandworm",
       "n": 1,
       "arg": "",
       "nohooks": true
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-unexpected-allies.webp"
  },
  {
   "id": "weirding-combat",
   "name": "Weirding Combat",
   "type": "combat",
   "copies": 1,
   "text": "Combat: gain 3 strength, plus 2 at 3 Bene Gesserit influence.",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "swords",
     "n": 3,
     "arg": ""
    },
    {
     "kind": "if",
     "n": 1,
     "arg": "inf:bg:3",
     "then": [
      {
       "kind": "swords",
       "n": 2,
       "arg": ""
      }
     ]
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-weirding-combat.webp"
  }
 ],
 "OBJECTIVES": [
  {
   "id": "obj-knife",
   "name": "Crysknife Objective",
   "battleIcon": "crysknife",
   "counts": "all",
   "firstPlayer": false,
   "text": "Counts as a Crysknife Conflict card you have already won. Pair it with a matching battle icon for 1 Victory Point."
  },
  {
   "id": "obj-mouse-first",
   "name": "Desert Mouse / First Player Objective",
   "battleIcon": "desertmouse",
   "counts": "all",
   "firstPlayer": true,
   "text": "Counts as a Desert Mouse Conflict card you have already won. Pair it with a matching battle icon for 1 Victory Point. Shows the First Player marker."
  },
  {
   "id": "obj-ornithopter",
   "name": "Ornithopter Objective",
   "battleIcon": "ornithopter",
   "counts": "1-3",
   "firstPlayer": false,
   "text": "Counts as an Ornithopter Conflict card you have already won. Pair it with a matching battle icon for 1 Victory Point."
  },
  {
   "id": "obj-knife-46",
   "name": "Crysknife Objective (4/6P)",
   "battleIcon": "crysknife",
   "counts": "4-6",
   "firstPlayer": false,
   "text": "Counts as a Crysknife Conflict card you have already won. Pair it with a matching battle icon for 1 Victory Point."
  },
  {
   "id": "obj-mouse-46",
   "name": "Desert Mouse Objective (4/6P)",
   "battleIcon": "desertmouse",
   "counts": "4-6",
   "firstPlayer": false,
   "text": "Counts as a Desert Mouse Conflict card you have already won. Pair it with a matching battle icon for 1 Victory Point."
  }
 ],
 "CONTRACTS": [
  {
   "id": "immediate",
   "name": "Immediate",
   "condition": {
    "type": "immediate"
   },
   "reward": [
    {
     "kind": "solari",
     "n": 2,
     "arg": ""
    }
   ],
   "img": "uprising-contract-immediate.webp",
   "count": 1,
   "module": "choam",
   "text": "Complete immediately when taken; gain 2 Solari."
  },
  {
   "id": "sardaukar-ii",
   "name": "Sardaukar II",
   "condition": {
    "type": "space",
    "spaceId": "sardaukar"
   },
   "reward": [
    {
     "kind": "recallagent",
     "n": 1,
     "arg": "other"
    }
   ],
   "img": "uprising-contract-sardaukar-ii.webp",
   "count": 1,
   "module": "choam",
   "shaddam": true,
   "text": "Visit Sardaukar to complete; recall another of your Agents."
  },
  {
   "id": "sardaukar-i",
   "name": "Sardaukar I",
   "condition": {
    "type": "space",
    "spaceId": "sardaukar"
   },
   "reward": [
    {
     "kind": "draw",
     "n": 2,
     "arg": ""
    }
   ],
   "img": "uprising-contract-sardaukar-i.webp",
   "count": 1,
   "module": "choam",
   "shaddam": true,
   "text": "Visit Sardaukar to complete; draw two cards."
  },
  {
   "id": "heighliner-ii",
   "name": "Heighliner II",
   "condition": {
    "type": "space",
    "spaceId": "heighliner"
   },
   "reward": [
    {
     "kind": "troops",
     "n": 2,
     "arg": ""
    }
   ],
   "img": "uprising-contract-heighliner-ii.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit Heighliner to complete; recruit 2 troops."
  },
  {
   "id": "heighliner-i",
   "name": "Heighliner I",
   "condition": {
    "type": "space",
    "spaceId": "heighliner"
   },
   "reward": [
    {
     "kind": "water",
     "n": 2,
     "arg": ""
    }
   ],
   "img": "uprising-contract-heighliner-i.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit Heighliner to complete; gain 2 water."
  },
  {
   "id": "espionage-i",
   "name": "Espionage I",
   "condition": {
    "type": "space",
    "spaceId": "espionage"
   },
   "reward": [
    {
     "kind": "solari",
     "n": 3,
     "arg": ""
    }
   ],
   "img": "uprising-contract-espionage-i.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit Espionage to complete; gain 3 Solari."
  },
  {
   "id": "harvest-4",
   "name": "Harvest 4+",
   "condition": {
    "type": "harvest",
    "n": 4
   },
   "reward": [
    {
     "kind": "solari",
     "n": 4,
     "arg": ""
    }
   ],
   "img": "uprising-contract-harvest-4.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit a Maker space and gain at least 4 spice that turn; gain 4 Solari."
  },
  {
   "id": "harvest-3",
   "name": "Harvest 3+",
   "condition": {
    "type": "harvest",
    "n": 3
   },
   "reward": [
    {
     "kind": "solari",
     "n": 3,
     "arg": ""
    }
   ],
   "img": "uprising-contract-harvest-3.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit a Maker space and gain at least 3 spice that turn; gain 3 Solari."
  },
  {
   "id": "research-station-ii",
   "name": "Research Station II",
   "condition": {
    "type": "space",
    "spaceId": "research-station"
   },
   "reward": [
    {
     "kind": "solari",
     "n": 3,
     "arg": ""
    }
   ],
   "img": "uprising-contract-research-station-ii.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit Research Station to complete; gain 3 Solari."
  },
  {
   "id": "research-station-i",
   "name": "Research Station I",
   "condition": {
    "type": "space",
    "spaceId": "research-station"
   },
   "reward": [
    {
     "kind": "solari",
     "n": 2,
     "arg": ""
    },
    {
     "kind": "spy",
     "n": 1,
     "arg": ""
    }
   ],
   "img": "uprising-contract-research-station-i.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit Research Station to complete; gain 2 Solari and place a Spy."
  },
  {
   "id": "arrakeen-ii",
   "name": "Arrakeen II",
   "condition": {
    "type": "space",
    "spaceId": "arrakeen"
   },
   "reward": [
    {
     "kind": "troops",
     "n": 1,
     "arg": ""
    },
    {
     "kind": "spy",
     "n": 1,
     "arg": ""
    }
   ],
   "img": "uprising-contract-arrakeen-ii.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit Arrakeen to complete; recruit 1 troop and place a Spy."
  },
  {
   "id": "arrakeen-i",
   "name": "Arrakeen I",
   "condition": {
    "type": "space",
    "spaceId": "arrakeen"
   },
   "reward": [
    {
     "kind": "water",
     "n": 1,
     "arg": ""
    }
   ],
   "img": "uprising-contract-arrakeen-i.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit Arrakeen to complete; gain 1 water."
  },
  {
   "id": "spice-refinery-i",
   "name": "Spice Refinery I",
   "condition": {
    "type": "space",
    "spaceId": "spice-refinery"
   },
   "reward": [
    {
     "kind": "draw",
     "n": 2,
     "arg": ""
    }
   ],
   "img": "uprising-contract-spice-refinery-ii.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit Spice Refinery to complete; draw two cards."
  },
  {
   "id": "spice-refinery-ii",
   "name": "Spice Refinery II",
   "condition": {
    "type": "space",
    "spaceId": "spice-refinery"
   },
   "reward": [
    {
     "kind": "water",
     "n": 1,
     "arg": ""
    }
   ],
   "img": "uprising-contract-spice-refinery-ii.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit Spice Refinery to complete; gain 1 water."
  },
  {
   "id": "high-council-ii",
   "name": "High Council II",
   "condition": {
    "type": "space",
    "spaceId": "high-council"
   },
   "reward": [
    {
     "kind": "solari",
     "n": 3,
     "arg": ""
    }
   ],
   "img": "uprising-contract-high-council-ii.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit High Council to complete; gain 3 Solari."
  },
  {
   "id": "high-council-i",
   "name": "High Council I",
   "condition": {
    "type": "space",
    "spaceId": "high-council"
   },
   "reward": [
    {
     "kind": "inf",
     "n": 1,
     "arg": "bg"
    }
   ],
   "img": "uprising-contract-high-council-i.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit High Council to complete; gain 1 Bene Gesserit influence."
  },
  {
   "id": "acquire-smf",
   "name": "Acquire The Spice Must Flow",
   "condition": {
    "type": "acquireSmf"
   },
   "reward": [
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
   "img": "uprising-contract-acquire.webp",
   "count": 1,
   "module": "choam",
   "text": "Complete when you next acquire The Spice Must Flow; gain 1 Guild influence and 3 Solari."
  },
  {
   "id": "deliver-supplies",
   "name": "Deliver Supplies",
   "condition": {
    "type": "space",
    "spaceId": "deliver-supplies"
   },
   "reward": [
    {
     "kind": "solari",
     "n": 3,
     "arg": ""
    }
   ],
   "img": "uprising-contract-deliver-supplies.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit Deliver Supplies to complete; gain 3 Solari."
  },
  {
   "id": "secrets",
   "name": "Secrets",
   "condition": {
    "type": "space",
    "spaceId": "secrets"
   },
   "reward": [
    {
     "kind": "contract",
     "n": 1,
     "arg": ""
    }
   ],
   "img": "uprising-contract-secrets.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit Secrets to complete; take a Contract."
  },
  {
   "id": "smuggling",
   "name": "Smuggling",
   "condition": {
    "type": "area",
    "area": "spice"
   },
   "reward": [
    {
     "kind": "contract",
     "n": 1,
     "arg": ""
    }
   ],
   "img": "uprising-contract-smuggling.webp",
   "count": 1,
   "module": "choam",
   "text": "Visit a Spice Trade space to complete; take a Contract."
  }
 ],
 "REVEREND_MOTHER_JESSICA": {
  "id": "reverend-mother-jessica",
  "name": "Reverend Mother Jessica",
  "house": "Atreides",
  "complexity": 2,
  "ability": "Once per turn at a Bene Gesserit or Fremen board space, you may spend 1 water to repeat the printed space effects (not the Influence for sending an Agent).",
  "signet": "Spice Agony: Pay 1 spice to gain 1 water.",
  "signetCost": [
   {
    "kind": "spice",
    "n": 1
   }
  ],
  "signetFx": [
   {
    "kind": "water",
    "n": 1,
    "arg": ""
   }
  ],
  "img": "uprising-leader-reverend-mother-jessica.webp"
 }
};
window.DATA_VARIANTS = window.DATA_VARIANTS || {};
window.DATA_VARIANTS[window.DATA_UPRISING.VARIANT] = window.DATA_UPRISING;
