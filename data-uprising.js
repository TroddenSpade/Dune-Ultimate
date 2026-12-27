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
     "kind": "recallagent"
    },
    {
     "kind": "draw",
     "n": 1
    }
   ],
   "text": "Requires 2 Emperor Influence. Pay 3 Solari: recall one of your other Agents and draw a card. You may discard an Intrigue card to draw an Intrigue card.",
   "faction": "",
   "img": "uprising-location-imperial-privilege.webp"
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
     "n": 1
    }
   ],
   "text": "Draw an Intrigue card. During your Reveal turn, gain 1 Persuasion if you have an Agent here.",
   "cost": [],
   "faction": "",
   "img": "uprising-location-assembly-hall.webp"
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
     "kind": "council"
    }
   ],
   "text": "Pay 5 Solari: take a Council seat (+2 Persuasion each Reveal). If already seated: gain 2 spice, 1 Intrigue and 3 troops.",
   "faction": "",
   "img": "uprising-location-hight-council.webp"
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
     "kind": "swordmaster"
    }
   ],
   "text": "Pay 8 Solari (6 once any player has theirs): gain your third Agent. Once per game.",
   "faction": "",
   "img": "uprising-location-swordmaster.webp"
  },
  {
   "id": "gather-support",
   "name": "Gather Support",
   "area": "landsraad",
   "icon": "landsraad",
   "options": [
    {
     "label": "0 Solari: 2 troops",
     "cost": [],
     "gain": [
      {
       "kind": "troops",
       "n": 2
      }
     ]
    },
    {
     "label": "2 Solari: 2 troops and 1 water",
     "cost": [
      {
       "kind": "solari",
       "n": 2
      }
     ],
     "gain": [
      {
       "kind": "troops",
       "n": 2
      },
      {
       "kind": "water",
       "n": 1
      }
     ]
    }
   ],
   "text": "Recruit 2 troops; or pay 2 Solari for 2 troops and 1 water.",
   "gain": [],
   "cost": [],
   "faction": "",
   "img": "uprising-location-gather-support.webp"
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
   "text": "Draw a card, then take a Contract (or gain 2 Solari).",
   "cost": [],
   "faction": "",
   "img": "uprising-location-accept-contract.webp"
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
     "n": 1
    },
    {
     "kind": "troops",
     "n": 4
    }
   ],
   "text": "Pay 4 spice: gain 1 Emperor Influence, draw an Intrigue card, recruit 4 troops.",
   "img": "uprising-location-sardaukar.webp"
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
   "img": "uprising-location-dutiful-service.webp"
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
   "img": "uprising-location-heighliner.webp"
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
   "img": "uprising-location-deliver-supplies.webp"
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
   "img": "uprising-location-shipping.webp"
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
   "img": "uprising-location-espionage.webp"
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
   "img": "uprising-location-secrets.webp"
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
   "img": "uprising-location-research-station.webp"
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
   "img": "uprising-location-arakeen.webp"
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
   "img": "uprising-location-spice-refinery.webp"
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
     "label": "Maker Hooks, 1 troop, 1 water",
     "cost": [],
     "gain": [
      {
       "kind": "makerhook"
      },
      {
       "kind": "troops",
       "n": 1
      },
      {
       "kind": "water",
       "n": 1
      }
     ]
    },
    {
     "label": "1 water and recall a Spy",
     "cost": [],
     "gain": [
      {
       "kind": "water",
       "n": 1
      },
      {
       "kind": "recallspy",
       "n": 1
      }
     ]
    }
   ],
   "text": "Requires 2 Fremen Influence. Choose: Maker Hooks + 1 troop + 1 water, or 1 water and recall a Spy.",
   "gain": [],
   "cost": [],
   "img": "uprising-location-sietch-tabr.webp"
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
   "img": "uprising-location-imperial-basin.webp"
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
       "n": 4
      }
     ]
    },
    {
     "label": "If you have Maker Hooks: 2 sandworms",
     "cost": [],
     "gain": [
      {
       "kind": "if",
       "arg": "makerhook",
       "then": [
        {
         "kind": "sandworm",
         "n": 2
        }
       ]
      }
     ]
    }
   ],
   "text": "Cost 3 water. Gain bonus spice here, then either 4 spice or, with Maker Hooks, 2 sandworms.",
   "gain": [],
   "faction": "",
   "img": "uprising-location-deet-desert.webp"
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
       "n": 2
      }
     ]
    },
    {
     "label": "If you have Maker Hooks: 1 sandworm",
     "cost": [],
     "gain": [
      {
       "kind": "if",
       "arg": "makerhook",
       "then": [
        {
         "kind": "sandworm",
         "n": 1
        }
       ]
      }
     ]
    }
   ],
   "text": "Cost 1 water. Gain bonus spice here, then either 2 spice or, with Maker Hooks, 1 sandworm.",
   "gain": [],
   "faction": "",
   "img": "uprising-location-hagga-basin.webp"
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
   "img": "uprising-location-desert-tactics.webp"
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
   "img": "uprising-location-fremkit.webp"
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
   "text": "",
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
   "text": "",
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
   "text": "",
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
   "text": "",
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
   "text": "",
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
   "text": "",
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
   "text": "",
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
   "agent": [],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    },
    {
     "kind": "if",
     "arg": "spies:1",
     "then": [
      {
       "kind": "persuasion",
       "n": 2
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "arg": "always",
     "then": [
      {
       "kind": "pay",
       "cost": [
        {
         "kind": "trashintrigue"
        }
       ],
       "then": [
        {
         "kind": "intrigue",
         "n": 1
        },
        {
         "kind": "spice",
         "n": 2
        }
       ]
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "kind": "trash"
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "cost": [
      {
       "kind": "discard",
       "n": 1
      }
     ],
     "then": [
      {
       "kind": "intrigue",
       "n": 1
      },
      {
       "kind": "draw",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    },
    {
     "kind": "infany",
     "n": -1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "arg": "contracts:2",
     "then": [
      {
       "kind": "draw",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-cargo-runner.webp"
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
     "arg": "always",
     "then": [
      {
       "kind": "intrigue",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "retreat",
     "n": 4
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "cost": [
      {
       "kind": "solari",
       "n": 5
      }
     ],
     "then": [
      {
       "kind": "vp",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "or",
     "or": [
      [
       {
        "kind": "solari",
        "n": 5
       }
      ],
      [
       {
        "kind": "pay",
        "cost": [
         {
          "kind": "solari",
          "n": 5
         }
        ],
        "then": []
       }
      ]
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
   "agent": [],
   "reveal": [
    {
     "kind": "spy",
     "n": 2
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "n": 1
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "cost": [
      {
       "kind": "discard",
       "n": 1
      }
     ],
     "then": [
      {
       "kind": "contract"
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "or",
     "or": [
      [
       {
        "kind": "spice",
        "n": 1
       }
      ],
      [
       {
        "kind": "if",
        "arg": "contracts:1",
        "then": [
         {
          "kind": "trashself"
         }
        ]
       }
      ]
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-delivery-agreement.webp"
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
     "arg": "always",
     "then": [
      {
       "kind": "spice",
       "n": 2
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "or",
     "or": [
      [
       {
        "kind": "persuasion",
        "n": 2
       }
      ],
      [
       {
        "kind": "if",
        "arg": "always",
        "then": [
         {
          "kind": "water",
          "n": 1
         }
        ]
       }
      ]
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "kind": "trash"
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
   "agent": [],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
   "copies": 2,
   "faction2": "",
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
     "kind": "water",
     "n": 2
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "arg": "always",
     "then": []
    }
   ],
   "reveal": [
    {
     "kind": "water",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "n": 1
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "cost": [
      {
       "kind": "discard",
       "n": 1
      }
     ],
     "then": [
      {
       "kind": "draw",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    },
    {
     "kind": "infany",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "kind": "inf",
     "arg": "bg",
     "n": 2
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "arg": "spies:1",
     "then": [
      {
       "kind": "intrigue",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "arg": "always",
     "then": [
      {
       "kind": "draw",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    },
    {
     "kind": "pay",
     "cost": [
      {
       "kind": "recallspy",
       "n": 2
      }
     ],
     "then": [
      {
       "kind": "persuasion",
       "n": 3
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
   "copies": 1,
   "faction2": "",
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
     "n": 1
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [
    {
     "kind": "contract"
    }
   ],
   "kind": "imperium",
   "text": "",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-interstellar-trade.webp"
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
     "arg": "always",
     "then": [
      {
       "kind": "trashintrigue"
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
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
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "kind": "sandworm",
     "n": 1
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    },
    {
     "kind": "swords",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
   "agent": [],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "kind": "inf",
     "arg": "bg",
     "n": 2
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "n": 1
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "n": 1
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
   "agent": [],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    },
    {
     "kind": "troops",
     "n": 1
    }
   ],
   "acquire": [
    {
     "kind": "intrigue",
     "n": 1
    }
   ],
   "kind": "imperium",
   "text": "",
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
     "n": 2
    }
   ],
   "reveal": [
    {
     "kind": "if",
     "arg": "always",
     "then": [
      {
       "kind": "persuasion",
       "n": 2
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
   "agent": [],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    },
    {
     "kind": "solari",
     "n": 2
    }
   ],
   "acquire": [
    {
     "kind": "solari",
     "n": 2
    }
   ],
   "kind": "imperium",
   "text": "",
   "copies": 1,
   "faction2": "",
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
     "kind": "contract"
    }
   ],
   "reveal": [
    {
     "kind": "or",
     "or": [
      [
       {
        "kind": "spice",
        "n": 2
       }
      ],
      [
       {
        "kind": "if",
        "arg": "contracts:1",
        "then": [
         {
          "kind": "trashself"
         }
        ]
       }
      ]
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-priority-contracts.webp"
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
     "arg": "spies:1",
     "then": [
      {
       "kind": "infany",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "arg": "spies:1",
     "then": [
      {
       "kind": "troops",
       "n": 2
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "spice",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
   "icons": [],
   "agent": [],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    },
    {
     "kind": "solari",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
   "agent": [],
   "reveal": [
    {
     "kind": "swords",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
   "agent": [
    {
     "kind": "intrigue",
     "n": 1
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
   "copies": 1,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-sardaukar-soldier.webp"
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
     "cost": [
      {
       "kind": "trashcard"
      }
     ],
     "then": [
      {
       "kind": "draw",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "arg": "always",
     "then": []
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "kind": "spice",
     "n": 4
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    },
    {
     "kind": "if",
     "arg": "always",
     "then": [
      {
       "kind": "spice",
       "n": 2
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "arg": "always",
     "then": [
      {
       "kind": "troops",
       "n": 2
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "water",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
   "copies": 1,
   "faction2": "",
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
     "cost": [
      {
       "kind": "discard",
       "n": 1
      }
     ],
     "then": [
      {
       "kind": "draw",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "n": 1
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    },
    {
     "kind": "infany",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
   "copies": 2,
   "faction2": "",
   "bond": false,
   "card_set": "uprising",
   "img": "uprising-imperium-spacing-guild-s-favor.webp"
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
     "n": 2
    },
    {
     "kind": "if",
     "arg": "spies:1",
     "then": [
      {
       "kind": "intrigue",
       "n": 1
      }
     ]
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
   "copies": 1,
   "faction2": "",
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
     "n": 1
    },
    {
     "kind": "recallagent"
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    },
    {
     "kind": "spice",
     "n": 2
    }
   ],
   "acquire": [
    {
     "kind": "inf",
     "arg": "guild",
     "n": 1
    }
   ],
   "kind": "imperium",
   "text": "",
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
     "n": 2
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    },
    {
     "kind": "persuasion",
     "n": 2
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "arg": "spies:1",
     "then": [
      {
       "kind": "troops",
       "n": 3
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "kind": "trashself"
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "kind": "trashself"
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    },
    {
     "kind": "intrigue",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "arg": "always",
     "then": [
      {
       "kind": "trash"
      },
      {
       "kind": "draw",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
   "agent": [],
   "reveal": [],
   "acquire": [],
   "kind": "imperium",
   "text": "",
   "copies": 1,
   "faction2": "",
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
     "n": 1
    },
    {
     "kind": "troops",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
   "agent": [],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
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
     "arg": "always",
     "then": [
      {
       "kind": "solari",
       "n": 2
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 1
    }
   ],
   "acquire": [],
   "kind": "imperium",
   "text": "",
   "copies": 1,
   "faction2": "",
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
     "arg": "always",
     "then": [
      {
       "kind": "draw",
       "n": 1
      }
     ]
    }
   ],
   "reveal": [
    {
     "kind": "persuasion",
     "n": 2
    }
   ],
   "acquire": [],
   "kind": "reserve",
   "text": "",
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
   "text": "",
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
   "ability": "Unpredictable Foe: Reveal Turn: If you have one or more sandworms in the Conflict: +1 Intrigue",
   "signet": "Lead the Way: +1 Draw",
   "signetCost": [],
   "abilityFx": [
    {
     "kind": "sandworm",
     "n": 1
    }
   ],
   "signetFx": [],
   "card_set": "uprising",
   "img": "uprising-leader-muad-dib.webp"
  },
  {
   "id": "gurney-halleck",
   "name": "Gurney Halleck",
   "house": "Atreides",
   "complexity": 1,
   "ability": "Always Smiling: If you have 6 or more strength in the Conflict (10 in a six-player game): +1 Persuasion",
   "signet": "Warmaster: +1 Troop",
   "signetCost": [],
   "abilityFx": [],
   "signetFx": [],
   "card_set": "uprising",
   "img": "uprising-leader-gurney-halleck.webp"
  },
  {
   "id": "lady-jessica",
   "name": "Lady Jessica",
   "house": "Atreides",
   "complexity": 2,
   "ability": "Other Memories: When you send an Agent to a Bene Gesserit board space, you may return all your memories to your supply, drawing a card for each one. Then flip this Leader over.",
   "signet": "Spice Agony: Trade 1 Spice for 1 Intrigue card and move a troop from your supply to the Bene Gesserit area of the board. It is now a memory.",
   "signetCost": [],
   "abilityFx": [],
   "signetFx": [
    {
     "kind": "spice",
     "n": 1
    }
   ],
   "card_set": "uprising",
   "img": "uprising-leader-lady-jessica.webp"
  },
  {
   "id": "shaddam-corrino-iv",
   "name": "Shaddam Corrino IV",
   "house": "Corrino",
   "complexity": 2,
   "ability": "Sardaukar Commander: Set aside both Sardaukar contracts. Only you can acquire them during the game.",
   "signet": "Emperor of the Known Universe: Units can't be deployed to the Conflict this turn. +1 Solari and +1 Troop OR trade 3 Solari for +1 Influence",
   "signetCost": [],
   "abilityFx": [
    {
     "kind": "contract"
    }
   ],
   "signetFx": [
    {
     "kind": "or",
     "or": [
      [
       {
        "kind": "troops",
        "n": 1
       }
      ],
      []
     ]
    }
   ],
   "card_set": "uprising",
   "img": "uprising-leader-shaddam-corrino-iv.webp"
  },
  {
   "id": "princess-irulan",
   "name": "Princess Irulan",
   "house": "Corrino",
   "complexity": 2,
   "ability": "Imperial Birthright: When you reach 2 Influence with the Emperor: +1 Intrigue",
   "signet": "Chronicler's Insight: You may choose: Acquire a card that costs 1 Persuasion OR trash a card from your hand. If it has a cost of 1+ Persuasion: +2 Spice",
   "signetCost": [],
   "abilityFx": [
    {
     "kind": "inf",
     "arg": "emperor",
     "n": 2
    }
   ],
   "signetFx": [
    {
     "kind": "or",
     "or": [
      [],
      [
       {
        "kind": "trash"
       }
      ]
     ]
    }
   ],
   "card_set": "uprising",
   "img": "uprising-leader-princess-irulan.webp"
  },
  {
   "id": "lady-margot-fenring",
   "name": "Lady Margot Fenring",
   "house": "Fenring",
   "complexity": 1,
   "ability": "Loyalty: When you reach 2 Influence with the the Bene Gesserit, +2 Spice.",
   "signet": "Arrakis Informant: +1 Spy on any purple space.",
   "signetCost": [],
   "abilityFx": [
    {
     "kind": "infany",
     "n": 2
    },
    {
     "kind": "spice",
     "n": 2
    }
   ],
   "signetFx": [],
   "card_set": "uprising",
   "img": "uprising-leader-lady-margot-fenring.webp"
  },
  {
   "id": "feyd-rautha-harkonnen",
   "name": "Feyd-Rautha Harkonnen",
   "house": "Harkonnen",
   "complexity": 1,
   "ability": "Devious Strength: Reveal Turn: Recall a Spy for 2 Strength.",
   "signet": "Personal Training: Move your Feyd token one space to the right on your Training track, earning the reward on the new space.",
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
   "ability": "Desert Scouts: Reveal Turn: You may retreat one of your troops.",
   "signet": "Fill Coffers: +1 Solari and if you have an Alliance: +1 Spice",
   "signetCost": [],
   "abilityFx": [
    {
     "kind": "retreat",
     "n": 1
    }
   ],
   "signetFx": [],
   "card_set": "uprising",
   "img": "uprising-leader-lady-amber-metulli.webp"
  },
  {
   "id": "staban-tuek",
   "name": "Staban Tuek",
   "house": "—",
   "complexity": 3,
   "ability": "Smuggle Spice: Whenever another player sends an Agent to a Maker board space you are spying on: +1 Spice.",
   "signet": "Unseen Network: +1 Spy. If placed on green, you may trade 1 Spice for 3 Solari. If placed on a Faction space, you may trade 2 Solari for 1 Intrigue card.",
   "signetCost": [],
   "abilityFx": [],
   "signetFx": [
    {
     "kind": "intrigue",
     "n": 1
    }
   ],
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
      "kind": "pay",
      "cost": [
       {
        "kind": "recallspy",
        "n": 2
       }
      ],
      "then": [
       {
        "kind": "vp",
        "n": 1
       }
      ]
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
      "kind": "solari",
      "n": 3
     }
    ],
    [
     {
      "kind": "spice",
      "n": 2
     },
     {
      "kind": "solari",
      "n": 2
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
      "kind": "pay",
      "cost": [
       {
        "kind": "spice",
        "n": 4
       }
      ],
      "then": [
       {
        "kind": "vp",
        "n": 1
       }
      ]
     }
    ],
    [
     {
      "kind": "spice",
      "n": 5
     }
    ],
    [
     {
      "kind": "spice",
      "n": 3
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
      "kind": "pay",
      "cost": [
       {
        "kind": "solari",
        "n": 6
       }
      ],
      "then": [
       {
        "kind": "vp",
        "n": 1
       }
      ]
     }
    ],
    [
     {
      "kind": "intrigue",
      "n": 1
     },
     {
      "kind": "spice",
      "n": 3
     }
    ],
    [
     {
      "kind": "spice",
      "n": 3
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
      "arg": "guild",
      "n": 1
     },
     {
      "kind": "detonate"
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
      "kind": "intrigue",
      "n": 1
     },
     {
      "kind": "troops",
      "n": 1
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
    [],
    [
     {
      "kind": "intrigue",
      "n": 1
     },
     {
      "kind": "spice",
      "n": 3
     }
    ],
    [
     {
      "kind": "spice",
      "n": 3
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
      "kind": "spice",
      "n": 1
     },
     {
      "kind": "spice",
      "n": 2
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
      "n": 2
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
      "kind": "pay",
      "cost": [
       {
        "kind": "spice",
        "n": 3
       }
      ],
      "then": [
       {
        "kind": "vp",
        "n": 1
       }
      ]
     }
    ],
    [
     {
      "kind": "water",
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
      "arg": "emperor",
      "n": 1
     },
     {
      "kind": "solari",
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
   "img": "uprising-conflict-test-of-loyalty.webp"
  },
  {
   "id": "trade-dispute",
   "name": "Trade Dispute",
   "level": 2,
   "rewards": [
    [
     {
      "kind": "detonate"
     },
     {
      "kind": "water",
      "n": 1
     },
     {
      "kind": "trash"
     }
    ],
    [
     {
      "kind": "water",
      "n": 1
     },
     {
      "kind": "spice",
      "n": 1
     },
     {
      "kind": "trash"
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
   "img": "uprising-conflict-trade-dispute.webp"
  }
 ],
 "INTRIGUES": [
  {
   "id": "backed-by-choam",
   "name": "Backed by CHOAM",
   "type": "combat",
   "copies": 1,
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "cost": [
      {
       "kind": "loseinf",
       "n": 1
      }
     ],
     "then": [
      {
       "kind": "solari",
       "n": 4
      }
     ]
    }
   ],
   "combat": [
    {
     "kind": "contract"
    },
    {
     "kind": "swords",
     "n": 4
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-backed-by-choam.webp"
  },
  {
   "id": "buy-access",
   "name": "Buy Access",
   "type": "plot",
   "copies": 1,
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "cost": [
      {
       "kind": "solari",
       "n": 5
      }
     ],
     "then": [
      {
       "kind": "infany",
       "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-call-to-arms.webp"
  },
  {
   "id": "change-allegiences",
   "name": "Change Allegiences",
   "type": "plot",
   "copies": 1,
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "loseinf",
     "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [],
   "endgame": [
    {
     "kind": "if",
     "arg": "contracts:1",
     "then": [
      {
       "kind": "vp",
       "n": 1
      }
     ]
    }
   ],
   "img": "uprising-intrigue-choam-profits.webp"
  },
  {
   "id": "contingency-plan",
   "name": "Contingency Plan",
   "type": "combat",
   "copies": 3,
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "solari",
     "n": 2
    }
   ],
   "combat": [
    {
     "kind": "swords",
     "n": 3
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "if",
     "arg": "always",
     "then": [
      {
       "kind": "water",
       "n": 2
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "spice",
     "n": 1
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-crysknife.webp"
  },
  {
   "id": "cunning",
   "name": "Cunning",
   "type": "plot",
   "copies": 1,
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "or",
     "or": [
      [
       {
        "kind": "draw",
        "n": 1
       }
      ],
      [
       {
        "kind": "pay",
        "cost": [
         {
          "kind": "spice",
          "n": 1
         }
        ],
        "then": [
         {
          "kind": "draw",
          "n": 1
         },
         {
          "kind": "trash"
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "cost": [
      {
       "kind": "spice",
       "n": 2
      }
     ],
     "then": [
      {
       "kind": "troops",
       "n": 3
      },
      {
       "kind": "inf",
       "arg": "guild",
       "n": 3
      },
      {
       "kind": "draw",
       "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "spice",
     "n": 1
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-desert-mouse.webp"
  },
  {
   "id": "detonation",
   "name": "Detonation",
   "type": "plot",
   "copies": 2,
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "or",
     "or": [
      [
       {
        "kind": "detonate"
       }
      ],
      [
       {
        "kind": "deployx",
        "n": 4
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "swords",
     "n": 2
    },
    {
     "kind": "sandworm",
     "n": 1
    },
    {
     "kind": "trash"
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-distraction.webp"
  },
  {
   "id": "find-weakness",
   "name": "Find Weakness",
   "type": "combat",
   "copies": 1,
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "swords",
     "n": 2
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "retreat",
     "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "cost": [
      {
       "kind": "solari",
       "n": 1
      }
     ],
     "then": [
      {
       "kind": "infany",
       "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "swords",
     "n": 2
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "sandworm",
     "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "draw",
     "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "if",
     "arg": "always",
     "then": [
      {
       "kind": "contract"
      },
      {
       "kind": "solari",
       "n": 1
      }
     ]
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-leverage.webp"
  },
  {
   "id": "manipulate",
   "name": "Manipulate",
   "type": "plot",
   "copies": 1,
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-manipulate.webp"
  },
  {
   "id": "market-opportunity",
   "name": "Market Opportunity",
   "type": "plot",
   "copies": 1,
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "or",
     "or": [
      [
       {
        "kind": "pay",
        "cost": [
         {
          "kind": "solari",
          "n": 2
         }
        ],
        "then": [
         {
          "kind": "solari",
          "n": 5
         }
        ]
       }
      ],
      [
       {
        "kind": "pay",
        "cost": [
         {
          "kind": "solari",
          "n": 5
         }
        ],
        "then": [
         {
          "kind": "spice",
          "n": 5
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "cost": [
      {
       "kind": "solari",
       "n": 3
      }
     ],
     "then": [
      {
       "kind": "intrigue",
       "n": 1
      },
      {
       "kind": "troops",
       "n": 2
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "cost": [
      {
       "kind": "solari",
       "n": 2
      }
     ],
     "then": [
      {
       "kind": "vp",
       "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "spice",
     "n": 1
    }
   ],
   "combat": [],
   "endgame": [],
   "img": "uprising-intrigue-ornitopter.webp"
  },
  {
   "id": "questionable-methods",
   "name": "Questionable Methods",
   "type": "combat",
   "copies": 1,
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "pay",
     "cost": [
      {
       "kind": "loseinf",
       "n": 1
      }
     ],
     "then": [
      {
       "kind": "swords",
       "n": 4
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "retreat",
     "n": 1
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-reach-agreement.webp"
  },
  {
   "id": "secure-spice-trade",
   "name": "Secure Spice Trade",
   "type": "endgame",
   "copies": 1,
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [],
   "endgame": [
    {
     "kind": "vp",
     "n": 1
    },
    {
     "kind": "spice",
     "n": 2
    }
   ],
   "img": "uprising-intrigue-secure-spice-trade.webp"
  },
  {
   "id": "shaddams-favor",
   "name": "Shaddam's Favor",
   "type": "plot",
   "copies": 1,
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "troops",
     "n": 1
    },
    {
     "kind": "inf",
     "arg": "emperor",
     "n": 3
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [],
   "endgame": [
    {
     "kind": "if",
     "arg": "ally:",
     "then": [
      {
       "kind": "vp",
       "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "cost": [
      {
       "kind": "discard",
       "n": 1
      }
     ],
     "then": [
      {
       "kind": "infany",
       "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "or",
     "or": [
      [],
      [
       {
        "kind": "spice",
        "n": 2
       }
      ]
     ]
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "or",
     "or": [
      [
       {
        "kind": "retreat",
        "n": 3
       }
      ],
      [
       {
        "kind": "pay",
        "cost": [
         {
          "kind": "spice",
          "n": 3
         }
        ],
        "then": [
         {
          "kind": "swords",
          "n": 6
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "pay",
     "cost": [
      {
       "kind": "recallspy",
       "n": 2
      }
     ],
     "then": [
      {
       "kind": "swords",
       "n": 7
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "inf",
     "arg": "fremen",
     "n": 3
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "or",
     "or": [
      [
       {
        "kind": "swords",
        "n": 2
       }
      ],
      [
       {
        "kind": "retreat",
        "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [
    {
     "kind": "pay",
     "cost": [
      {
       "kind": "water",
       "n": 2
      }
     ],
     "then": [
      {
       "kind": "sandworm",
       "n": 1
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
   "text": "",
   "card_set": "uprising",
   "plot": [],
   "combat": [
    {
     "kind": "swords",
     "n": 3
    },
    {
     "kind": "inf",
     "arg": "bg",
     "n": 3
    },
    {
     "kind": "swords",
     "n": 2
    }
   ],
   "endgame": [],
   "img": "uprising-intrigue-weirding-combat.webp"
  }
 ],
 "OBJECTIVES": [
  {
   "id": "obj-spice",
   "name": "Spice Baron",
   "battleIcon": "",
   "text": "Gain 1 VP if you have the most spice at the end."
  },
  {
   "id": "obj-solari",
   "name": "Imperial Wealth",
   "battleIcon": "",
   "text": "Gain 1 VP if you have the most Solari at the end."
  },
  {
   "id": "obj-water",
   "name": "Water Steward",
   "battleIcon": "",
   "text": "Gain 1 VP if you have the most water at the end."
  },
  {
   "id": "obj-troops",
   "name": "Warlord",
   "battleIcon": "",
   "text": "Gain 1 VP if you have the most troops at the end."
  },
  {
   "id": "obj-first",
   "name": "First Player",
   "battleIcon": "",
   "text": "This Objective marks the First Player."
  }
 ],
 "CONTRACTS": [
  {
   "id": "acquire-the-spice-must-flow",
   "name": "Acquire The Spice Must Flow",
   "reward": "+1 Influence with Spacing Guild, +3 Solari",
   "count": 1
  },
  {
   "id": "arrakeen",
   "name": "Arrakeen",
   "reward": "+1 Troop, +1 Spy",
   "count": 1
  },
  {
   "id": "arrakeen",
   "name": "Arrakeen",
   "reward": "+1 Water",
   "count": 1
  },
  {
   "id": "deliver-supplies",
   "name": "Deliver Supplies",
   "reward": "+3 Solari",
   "count": 1
  },
  {
   "id": "dreadnought",
   "name": "Dreadnought",
   "reward": "+1 Ixian Ambassador, +1 Contract",
   "count": 1
  },
  {
   "id": "espionage",
   "name": "Espionage",
   "reward": "+1 Solari, +1 Contract",
   "count": 1
  },
  {
   "id": "espionage",
   "name": "Espionage",
   "reward": "+3 Solari",
   "count": 2
  },
  {
   "id": "harvest-3-spice",
   "name": "Harvest 3+ Spice",
   "reward": "+1 Contract",
   "count": 1
  },
  {
   "id": "harvest-3-spice",
   "name": "Harvest 3+ Spice",
   "reward": "+3 Solari ",
   "count": 2
  },
  {
   "id": "harvest-4-spice",
   "name": "Harvest 4+ Spice",
   "reward": "+2 Solari, +1 Contract",
   "count": 1
  },
  {
   "id": "harvest-4-spice",
   "name": "Harvest 4+ Spice",
   "reward": "+4 Solari",
   "count": 1
  },
  {
   "id": "heighliner",
   "name": "Heighliner",
   "reward": "+3 Solari, +1 Contract",
   "count": 1
  },
  {
   "id": "heighliner",
   "name": "Heighliner",
   "reward": "+2 Water",
   "count": 1
  },
  {
   "id": "heighliner",
   "name": "Heighliner",
   "reward": "+2 Troops",
   "count": 1
  },
  {
   "id": "high-council",
   "name": "High Council",
   "reward": "+3 Solari",
   "count": 1
  },
  {
   "id": "high-council",
   "name": "High Council",
   "reward": "+1 Ixian Ambassador, +1 Contract",
   "count": 1
  },
  {
   "id": "high-council",
   "name": "High Council",
   "reward": "+1 Influence with Bene Gesserit",
   "count": 1
  },
  {
   "id": "immediate",
   "name": "Immediate",
   "reward": "+2 Solari",
   "count": 1
  },
  {
   "id": "interstellar-shipping",
   "name": "Interstellar Shipping",
   "reward": "+1 Ixian Ambassador, +1 Contract",
   "count": 1
  },
  {
   "id": "research-station",
   "name": "Research Station",
   "reward": "+3 Solari",
   "count": 1
  },
  {
   "id": "research-station",
   "name": "Research Station",
   "reward": "+2 Solari, +1 Spy",
   "count": 1
  },
  {
   "id": "sardaukar",
   "name": "Sardaukar",
   "reward": "Draw 2 cards",
   "count": 1
  },
  {
   "id": "sardaukar",
   "name": "Sardaukar",
   "reward": "Recall an Agent",
   "count": 1
  },
  {
   "id": "secrets",
   "name": "Secrets",
   "reward": "+1 Contract",
   "count": 1
  },
  {
   "id": "smuggling",
   "name": "Smuggling",
   "reward": "+1 Contract",
   "count": 1
  },
  {
   "id": "spice-refinery",
   "name": "Spice Refinery",
   "reward": "Draw 2 cards",
   "count": 1
  },
  {
   "id": "spice-refinery",
   "name": "Spice Refinery",
   "reward": "+1 Water",
   "count": 1
  },
  {
   "id": "tech-negotiation",
   "name": "Tech Negotiation",
   "reward": "+1 Contract",
   "count": 1
  }
 ]
};
window.DATA_VARIANTS = window.DATA_VARIANTS || {};
window.DATA_VARIANTS[window.DATA_UPRISING.VARIANT] = window.DATA_UPRISING;
