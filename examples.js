// Current iPhone records and fresh on-device results; each language uses its own formula and native light/dark artwork.
const scentNotes = {
  "Yuzu": {
    "id": "yuzu",
    "names": {
      "zh-Hans": "日本柚子",
      "zh-Hant": "日本柚子",
      "en": "Yuzu"
    },
    "light": "#EFDB3C",
    "dark": "#D8C41C",
    "family": "citrus",
    "lightP3": "color(display-p3 0.93865217 0.86060496 0.20361126)",
    "darkP3": "color(display-p3 0.84813276 0.77001425 0.05443517)"
  },
  "Patchouli": {
    "id": "a1f407b43ac8085b",
    "names": {
      "zh-Hans": "广藿香",
      "zh-Hant": "廣藿香",
      "en": "Patchouli"
    },
    "light": "#7B855E",
    "dark": "#68714F",
    "family": "wood",
    "lightP3": "color(display-p3 0.48801059 0.52334901 0.36309283)",
    "darkP3": "color(display-p3 0.41302860 0.44442614 0.30692624)"
  },
  "Coffee": {
    "id": "37290d74ac4d186e",
    "names": {
      "zh-Hans": "咖啡",
      "zh-Hant": "咖啡",
      "en": "Coffee"
    },
    "light": "#704B35",
    "dark": "#5F3F2C",
    "family": "drink",
    "lightP3": "color(display-p3 0.43205244 0.29307204 0.19939109)",
    "darkP3": "color(display-p3 0.36515157 0.24679637 0.16720052)"
  },
  "Rain": {
    "id": "rain",
    "names": {
      "zh-Hans": "雨水",
      "zh-Hant": "雨水",
      "en": "Rain"
    },
    "light": "#79B8DF",
    "dark": "#65A2C7",
    "family": "material",
    "lightP3": "color(display-p3 0.49658190 0.71859592 0.89002208)",
    "darkP3": "color(display-p3 0.41828158 0.63235150 0.79520239)"
  },
  "Grass": {
    "id": "f6cc5b085b61387a",
    "names": {
      "zh-Hans": "青草",
      "zh-Hant": "青草",
      "en": "Grass"
    },
    "light": "#3FAE59",
    "dark": "#269745",
    "family": "green",
    "lightP3": "color(display-p3 0.32338950 0.68699412 0.34293905)",
    "darkP3": "color(display-p3 0.24062769 0.59637050 0.26526227)"
  },
  "Ginger": {
    "id": "08ddff4ebe39249a",
    "names": {
      "zh-Hans": "生姜",
      "zh-Hant": "生薑",
      "en": "Ginger"
    },
    "light": "#D8BF7D",
    "dark": "#B8A36A",
    "family": "spice",
    "lightP3": "color(display-p3 0.84390447 0.75034973 0.47556175)",
    "darkP3": "color(display-p3 0.71899527 0.64039175 0.40311307)"
  },
  "Eucalyptus": {
    "id": "eucalyptus",
    "names": {
      "zh-Hans": "桉树",
      "zh-Hant": "尤加利",
      "en": "Eucalyptus"
    },
    "light": "#6EAE9A",
    "dark": "#4F8675",
    "family": "green",
    "lightP3": "color(display-p3 0.45981976 0.68470648 0.60491529)",
    "darkP3": "color(display-p3 0.33521319 0.52745938 0.45963828)"
  },
  "Carrot": {
    "id": "b96482290a873ee9",
    "names": {
      "zh-Hans": "胡萝卜",
      "zh-Hant": "紅蘿蔔",
      "en": "Carrot"
    },
    "light": "#F18837",
    "dark": "#CE732D",
    "family": "fruit",
    "lightP3": "color(display-p3 0.92767143 0.52746125 0.18220985)",
    "darkP3": "color(display-p3 0.79276342 0.44584956 0.14730389)"
  },
  "Star anise": {
    "id": "star-anise",
    "names": {
      "zh-Hans": "八角",
      "zh-Hant": "八角",
      "en": "Star anise"
    },
    "light": "#9C6739",
    "dark": "#85572F",
    "family": "spice",
    "lightP3": "color(display-p3 0.60222919 0.40224070 0.20874233)",
    "darkP3": "color(display-p3 0.51330390 0.33970432 0.17145286)"
  },
  "Clove": {
    "id": "cabdd39f4f4ce08f",
    "names": {
      "zh-Hans": "丁香",
      "zh-Hant": "丁香",
      "en": "Clove"
    },
    "light": "#7B523B",
    "dark": "#684531",
    "family": "spice",
    "lightP3": "color(display-p3 0.47440505 0.32035378 0.22223999)",
    "darkP3": "color(display-p3 0.40053669 0.26985261 0.18512698)"
  },
  "Hyrax": {
    "id": "hyrax",
    "names": {
      "zh-Hans": "蹄兔",
      "zh-Hant": "蹄兔",
      "en": "Hyrax"
    },
    "light": "#7D4C2F",
    "dark": "#6A4027",
    "family": "animal",
    "lightP3": "color(display-p3 0.48128809 0.29606454 0.17292619)",
    "darkP3": "color(display-p3 0.40803484 0.24931068 0.14316785)"
  },
  "Cumin": {
    "id": "cumin",
    "names": {
      "zh-Hans": "孜然",
      "zh-Hant": "孜然",
      "en": "Cumin"
    },
    "light": "#AB7433",
    "dark": "#91622A",
    "family": "spice",
    "lightP3": "color(display-p3 0.66109097 0.45326366 0.18109462)",
    "darkP3": "color(display-p3 0.56051425 0.38293282 0.14848977)"
  },
  "Amber": {
    "id": "amber",
    "names": {
      "zh-Hans": "琥珀",
      "zh-Hant": "琥珀",
      "en": "Amber"
    },
    "light": "#C7802F",
    "dark": "#A56723",
    "family": "resin",
    "lightP3": "color(display-p3 0.76836458 0.49917158 0.15784188)",
    "darkP3": "color(display-p3 0.63659592 0.40129734 0.11392870)"
  },
  "Sesame": {
    "id": "d0c04f4b1951e4ae",
    "names": {
      "zh-Hans": "芝麻",
      "zh-Hant": "芝麻",
      "en": "Sesame"
    },
    "light": "#DACBA1",
    "dark": "#BAAD89",
    "family": "spice",
    "lightP3": "color(display-p3 0.85293006 0.79751634 0.62238643)",
    "darkP3": "color(display-p3 0.72687224 0.67973279 0.53228012)"
  },
  "Sea water": {
    "id": "sea-water",
    "names": {
      "zh-Hans": "海水",
      "zh-Hant": "海水",
      "en": "Sea water"
    },
    "light": "#1D83B7",
    "dark": "#036E9D",
    "family": "material",
    "lightP3": "color(display-p3 0.18172660 0.50768888 0.73880998)",
    "darkP3": "color(display-p3 0.11297813 0.42567111 0.63494676)"
  },
  "Peat": {
    "id": "peat",
    "names": {
      "zh-Hans": "泥炭",
      "zh-Hant": "泥炭",
      "en": "Peat"
    },
    "light": "#413A32",
    "dark": "#383129",
    "family": "material",
    "lightP3": "color(display-p3 0.25116595 0.22821033 0.19802793)",
    "darkP3": "color(display-p3 0.21592081 0.19291183 0.16273816)"
  },
  "Oyster": {
    "id": "oyster",
    "names": {
      "zh-Hans": "牡蛎",
      "zh-Hant": "牡蠣",
      "en": "Oyster"
    },
    "light": "#BDBAA8",
    "dark": "#A19E8F",
    "family": "gourmand",
    "lightP3": "color(display-p3 0.74008261 0.73003233 0.66113915)",
    "darkP3": "color(display-p3 0.63007808 0.62013787 0.56324146)"
  },
  "Whiskey": {
    "id": "c60aac4fce685ecd",
    "names": {
      "zh-Hans": "威士忌",
      "zh-Hant": "威士忌",
      "en": "Whiskey"
    },
    "light": "#BE8737",
    "dark": "#A2722D",
    "family": "drink",
    "lightP3": "color(display-p3 0.73584006 0.52811051 0.19401632)",
    "darkP3": "color(display-p3 0.62720520 0.44588289 0.15762727)"
  },
  "Smoke": {
    "id": "04d588cb41b8022d",
    "names": {
      "zh-Hans": "烟",
      "zh-Hant": "煙",
      "en": "Smoke"
    },
    "light": "#575365",
    "dark": "#4D4A5B",
    "family": "material",
    "lightP3": "color(display-p3 0.33863097 0.32496050 0.39526471)",
    "darkP3": "color(display-p3 0.29992462 0.28968131 0.35594898)"
  },
  "Parchment": {
    "id": "5a0956fce6f663f6",
    "names": {
      "zh-Hans": "羊皮纸",
      "zh-Hant": "羊皮紙",
      "en": "Parchment"
    },
    "light": "#DDCAA2",
    "dark": "#BDAC8A",
    "family": "material",
    "lightP3": "color(display-p3 0.86332019 0.79342684 0.62667664)",
    "darkP3": "color(display-p3 0.73713474 0.67573003 0.53643606)"
  },
  "Baijiu": {
    "id": "baijiu",
    "names": {
      "zh-Hans": "白酒",
      "zh-Hant": "白酒",
      "en": "Baijiu"
    },
    "light": "#E6E9E1",
    "dark": "#C4C7C0",
    "family": "drink",
    "lightP3": "color(display-p3 0.90393783 0.91351818 0.88424537)",
    "darkP3": "color(display-p3 0.77060673 0.78015886 0.75464115)"
  },
  "Truffle": {
    "id": "truffle",
    "names": {
      "zh-Hans": "松露",
      "zh-Hant": "松露",
      "en": "Truffle"
    },
    "light": "#584136",
    "dark": "#4E382D",
    "family": "gourmand",
    "lightP3": "color(display-p3 0.33674782 0.25603897 0.21135565)",
    "darkP3": "color(display-p3 0.29794251 0.22072243 0.17623303)"
  },
  "Ambergris": {
    "id": "60dd31fa343d17dd",
    "names": {
      "zh-Hans": "龙涎香",
      "zh-Hant": "龍涎香",
      "en": "Ambergris"
    },
    "light": "#B4B2A0",
    "dark": "#999788",
    "family": "animal",
    "lightP3": "color(display-p3 0.70531208 0.69859349 0.62976550)",
    "darkP3": "color(display-p3 0.59924877 0.59261117 0.53578755)"
  },
  "Ink": {
    "id": "b728b7e775f708fa",
    "names": {
      "zh-Hans": "墨水",
      "zh-Hant": "墨水",
      "en": "Ink"
    },
    "light": "#29394F",
    "dark": "#213045",
    "family": "material",
    "lightP3": "color(display-p3 0.16716075 0.22144790 0.31333224)",
    "darkP3": "color(display-p3 0.13561290 0.18619314 0.27375687)"
  },
  "Ozone": {
    "id": "ozone",
    "names": {
      "zh-Hans": "臭氧",
      "zh-Hant": "臭氧",
      "en": "Ozone"
    },
    "light": "#637FAF",
    "dark": "#506A98",
    "family": "material",
    "lightP3": "color(display-p3 0.39425760 0.49291898 0.70177190)",
    "darkP3": "color(display-p3 0.31929876 0.41042864 0.61102166)"
  },
  "Pine tar": {
    "id": "pine-tar",
    "names": {
      "zh-Hans": "松焦油",
      "zh-Hant": "松焦油",
      "en": "Pine tar"
    },
    "light": "#342A28",
    "dark": "#2B2220",
    "family": "material",
    "lightP3": "color(display-p3 0.19857360 0.16574016 0.15760054)",
    "darkP3": "color(display-p3 0.16377995 0.13429631 0.12625311)"
  },
  "Metal": {
    "id": "metal",
    "names": {
      "zh-Hans": "金属",
      "zh-Hant": "金屬",
      "en": "Metal"
    },
    "light": "#87929B",
    "dark": "#727C84",
    "family": "material",
    "lightP3": "color(display-p3 0.53580339 0.57147862 0.60626783)",
    "darkP3": "color(display-p3 0.45299587 0.48528656 0.51610659)"
  },
  "Bamboo": {
    "id": "bamboo",
    "names": {
      "zh-Hans": "竹子",
      "zh-Hant": "竹子",
      "en": "Bamboo"
    },
    "light": "#88C071",
    "dark": "#73A45F",
    "family": "wood",
    "lightP3": "color(display-p3 0.56058335 0.75704123 0.43424375)",
    "darkP3": "color(display-p3 0.47489781 0.64669993 0.36482647)"
  },
  "Pine": {
    "id": "pine",
    "names": {
      "zh-Hans": "松木",
      "zh-Hant": "松木",
      "en": "Pine"
    },
    "light": "#3F805E",
    "dark": "#367555",
    "family": "wood",
    "lightP3": "color(display-p3 0.28212447 0.50473325 0.36684136)",
    "darkP3": "color(display-p3 0.24683404 0.46142907 0.33172978)"
  },
  "Coal tar": {
    "id": "coal-tar",
    "names": {
      "zh-Hans": "煤焦油",
      "zh-Hant": "煤焦油",
      "en": "Coal tar"
    },
    "light": "#211F25",
    "dark": "#19171D",
    "family": "material",
    "lightP3": "color(display-p3 0.12812860 0.12168340 0.14386206)",
    "darkP3": "color(display-p3 0.09676528 0.09030280 0.11253672)"
  },
  "Vetiver": {
    "id": "54fafc540ce24618",
    "names": {
      "zh-Hans": "香根草",
      "zh-Hant": "香根草",
      "en": "Vetiver"
    },
    "light": "#8F9069",
    "dark": "#797A59",
    "family": "wood",
    "lightP3": "color(display-p3 0.56328386 0.56623497 0.40635041)",
    "darkP3": "color(display-p3 0.47649149 0.47956227 0.34679698)"
  },
  "Spikenard": {
    "id": "spikenard",
    "names": {
      "zh-Hans": "甘松",
      "zh-Hant": "甘松",
      "en": "Spikenard"
    },
    "light": "#755F46",
    "dark": "#63503A",
    "family": "wood",
    "lightP3": "color(display-p3 0.45251343 0.37339044 0.27173069)",
    "darkP3": "color(display-p3 0.38214991 0.31467256 0.22644133)"
  },
  "Tonic water": {
    "id": "570a730a063b82ef",
    "names": {
      "zh-Hans": "汤力水",
      "zh-Hant": "通寧水",
      "en": "Tonic water"
    },
    "light": "#DEEBEA",
    "dark": "#BDC9C8",
    "family": "drink",
    "lightP3": "color(display-p3 0.87871049 0.92040378 0.91751256)",
    "darkP3": "color(display-p3 0.74874826 0.78714255 0.78419125)"
  },
  "Blackcurrant": {
    "id": "7019275bf53483f2",
    "names": {
      "zh-Hans": "黑加仑",
      "zh-Hant": "黑醋栗",
      "en": "Blackcurrant"
    },
    "light": "#54316B",
    "dark": "#4A2860",
    "family": "fruit",
    "lightP3": "color(display-p3 0.31848717 0.18109664 0.43169427)",
    "darkP3": "color(display-p3 0.27985030 0.14526798 0.38821527)"
  },
  "Copal resin": {
    "id": "copal-resin",
    "names": {
      "zh-Hans": "柯巴脂",
      "zh-Hant": "柯巴脂",
      "en": "Copal resin"
    },
    "light": "#D2AA5E",
    "dark": "#B3914F",
    "family": "resin",
    "lightP3": "color(display-p3 0.81717318 0.66700643 0.35092348)",
    "darkP3": "color(display-p3 0.69660779 0.56895342 0.29452878)"
  },
  "Linden blossom": {
    "id": "linden-blossom",
    "names": {
      "zh-Hans": "椴树花",
      "zh-Hant": "椴樹花",
      "en": "Linden blossom"
    },
    "light": "#D8DE8F",
    "dark": "#AFB86D",
    "family": "floral",
    "lightP3": "color(display-p3 0.85353652 0.87357692 0.54711000)",
    "darkP3": "color(display-p3 0.69343674 0.72429400 0.41522714)"
  },
  "Matcha": {
    "id": "matcha",
    "names": {
      "zh-Hans": "抹茶",
      "zh-Hant": "抹茶",
      "en": "Matcha"
    },
    "light": "#93BD50",
    "dark": "#7DA143",
    "family": "drink",
    "lightP3": "color(display-p3 0.59825999 0.74503664 0.30091126)",
    "darkP3": "color(display-p3 0.50888425 0.63469496 0.25167531)"
  },
  "Tarragon": {
    "id": "tarragon",
    "names": {
      "zh-Hans": "龙蒿",
      "zh-Hant": "龍蒿",
      "en": "Tarragon"
    },
    "light": "#7C9751",
    "dark": "#698044",
    "family": "green",
    "lightP3": "color(display-p3 0.49996447 0.59507520 0.30838268)",
    "darkP3": "color(display-p3 0.42343447 0.50446467 0.25869905)"
  }
};

const examples = [
  {
    "id": "A5FC4CE1-6239-42F4-AA6C-F958B4DF699B",
    "copy": {
      "zh-Hant": {
        "title": "回憶中的童年",
        "expression": "將來她一定真能夠同愁他們孩子們的小愁ㄦ，同樂他們孩子們的小快樂，總還常常戀記著她自己小時候的情景，和那些快活的夏季天。",
        "interpretation": "咖啡與廣藿香的組合，透過雨水與日本柚子的清新，回應對孩童的憂慮與歡樂，並強化自由奔跑的活潑感。",
        "portions": [
          {
            "note": "Yuzu",
            "percentage": 28
          },
          {
            "note": "Patchouli",
            "percentage": 26
          },
          {
            "note": "Coffee",
            "percentage": 25
          },
          {
            "note": "Rain",
            "percentage": 21
          }
        ],
        "artwork": "assets/examples/01.png?v=9e7152cdc2",
        "lightArtwork": "assets/examples/01-light.png?v=a293bfd15c",
        "source": "《阿麗思漫遊奇境記》"
      },
      "zh-Hans": {
        "title": "夏日童年",
        "expression": "将来她一定真能够同愁他们孩子们的小愁ㄦ，同乐他们孩子们的小快乐，总还常常恋记着她自己小时候的情景，和那些快活的夏季天。",
        "interpretation": "生姜与青草的组合唤醒了夏季的活跃感，桉树则增添了欢快的氛围。",
        "portions": [
          {
            "note": "Grass",
            "percentage": 51
          },
          {
            "note": "Ginger",
            "percentage": 45
          },
          {
            "note": "Eucalyptus",
            "percentage": 4
          }
        ],
        "artwork": "assets/examples/01-zh-Hans.png?v=3e6dc93947",
        "lightArtwork": "assets/examples/01-zh-Hans-light.png?v=be94d4d398",
        "source": "《阿丽思漫游奇境记》"
      },
      "en": {
        "title": "Echoes of Innocence",
        "expression": "How she would feel with all their simple sorrows, and find a pleasure in all their simple joys, remembering her own child-life, and the happy summer days.",
        "interpretation": "Carrot grounds the memory with earthy quietude, while Clove and Star anise weave the warmth of summer into the tender shadow of simple sorrows.",
        "portions": [
          {
            "note": "Carrot",
            "percentage": 39
          },
          {
            "note": "Star anise",
            "percentage": 33
          },
          {
            "note": "Clove",
            "percentage": 28
          }
        ],
        "artwork": "assets/examples/01-en.png?v=ecd1aca201",
        "lightArtwork": "assets/examples/01-en-light.png?v=0459e47dba",
        "source": "Alice in wonderland"
      }
    }
  },
  {
    "id": "6B3EC38C-2841-4053-9558-3BCD42580228",
    "copy": {
      "zh-Hant": {
        "title": "運動與時間的張力",
        "expression": "明天我們會跑得更快一點，兩手伸得更遠一點⋯⋯總有一天——於是我們繼續往前掙扎，像逆流中的扁舟，被浪頭不斷地後推入過去。",
        "interpretation": "琥珀與孜然構成穩定的基礎，結合芝麻與蹄兔，呈現壓迫感與混亂感，並透過支持力量與激勵動力，回應挑戰下的警示狀態與努力的阻力。",
        "portions": [
          {
            "note": "Hyrax",
            "percentage": 42
          },
          {
            "note": "Cumin",
            "percentage": 24
          },
          {
            "note": "Amber",
            "percentage": 21
          },
          {
            "note": "Sesame",
            "percentage": 13
          }
        ],
        "artwork": "assets/examples/02.png?v=6e5b1fa685",
        "lightArtwork": "assets/examples/02-light.png?v=baa3534449",
        "source": "《大亨小傳》"
      },
      "zh-Hans": {
        "title": "奔跑的节奏",
        "expression": "明天我们会跑得更快一点，两手伸得更远一点⋯⋯总有一天——于是我们继续往前挣扎，像逆流中的扁舟，被浪头不断地后推入过去。",
        "interpretation": "广藿香与雨水的组合，在广藿香的动力感与雨水的阻力象征中，展现出被浪头推动的冲劲与身体在奔跑时的姿态。海水的清新感则进一步增强前进的积极氛围。",
        "portions": [
          {
            "note": "Rain",
            "percentage": 38
          },
          {
            "note": "Sea water",
            "percentage": 33
          },
          {
            "note": "Patchouli",
            "percentage": 29
          }
        ],
        "artwork": "assets/examples/02-zh-Hans.png?v=09b424fa1a",
        "lightArtwork": "assets/examples/02-zh-Hans-light.png?v=b1e5a6a923",
        "source": "《大亨小传》"
      },
      "en": {
        "title": "Dawn's Drift",
        "expression": "Tomorrow we will run faster, stretch out our arms farther…And then one fine morning—So we beat on, boats against the current, borne back ceaselessly into the past.",
        "interpretation": "Oyster and sea water cradle the fading oil slick, while peat and wind-swept canvas echo the boat-borne nostalgia of displacement.",
        "portions": [
          {
            "note": "Peat",
            "percentage": 38
          },
          {
            "note": "Oyster",
            "percentage": 33
          },
          {
            "note": "Sea water",
            "percentage": 29
          }
        ],
        "artwork": "assets/examples/02-en.png?v=8df52f93ee",
        "lightArtwork": "assets/examples/02-en-light.png?v=53451d678c",
        "source": "The Great Gatsby"
      }
    }
  },
  {
    "id": "D4301EA5-031B-4459-8C19-B18305A32B1E",
    "copy": {
      "zh-Hant": {
        "title": "破碎的想像",
        "expression": "那時我們有夢想，關於文學，關於愛情，關於穿越世界的旅行。如今我們深夜飲酒，杯子碰到一起，都是夢碎的聲音。",
        "interpretation": "煙與威士忌的組合，透過破碎的現實與深夜的空虛，勾勒出探索理想模糊的旅程。",
        "portions": [
          {
            "note": "Whiskey",
            "percentage": 30
          },
          {
            "note": "Smoke",
            "percentage": 27
          },
          {
            "note": "Parchment",
            "percentage": 23
          },
          {
            "note": "Sea water",
            "percentage": 20
          }
        ],
        "artwork": "assets/examples/03.png?v=b7e7a95d9d",
        "lightArtwork": "assets/examples/03-light.png?v=2cd976ff25",
        "source": "《波蘭來客》"
      },
      "zh-Hans": {
        "title": "记忆与渴望的交织",
        "expression": "那时我们有梦想，关于文学，关于爱情，关于穿越世界的旅行。如今我们深夜饮酒，杯子碰到一起，都是梦碎的声音。",
        "interpretation": "松露、龙涎香与羊皮纸的组合回应了记忆与现实的连接，白酒则增添了夜晚的神秘感，共同勾勒出关于文学、爱情与旅行的内心渴望。",
        "portions": [
          {
            "note": "Baijiu",
            "percentage": 30
          },
          {
            "note": "Parchment",
            "percentage": 27
          },
          {
            "note": "Truffle",
            "percentage": 23
          },
          {
            "note": "Ambergris",
            "percentage": 20
          }
        ],
        "artwork": "assets/examples/03-zh-Hans.png?v=cf04b4f21e",
        "lightArtwork": "assets/examples/03-zh-Hans-light.png?v=670a5f5fde",
        "source": "《波兰来客》"
      },
      "en": {
        "title": "Echoes of Collapse",
        "expression": "We had dreams back then, about literature and love, about travelling across the world. Now, deep in the night, we drink, clinking our glasses together—the sound of dreams shattering.",
        "interpretation": "Parchment and ink converge beneath ozone’s weight, tracing the fractured edge of sea water’s distant whisper, where crumbling pages dissolve into midnight’s boundary.",
        "portions": [
          {
            "note": "Ink",
            "percentage": 30
          },
          {
            "note": "Ozone",
            "percentage": 27
          },
          {
            "note": "Parchment",
            "percentage": 23
          },
          {
            "note": "Sea water",
            "percentage": 20
          }
        ],
        "artwork": "assets/examples/03-en.png?v=ea4c04e6de",
        "lightArtwork": "assets/examples/03-en-light.png?v=718d6ee146",
        "source": "Visitor from Poland"
      }
    }
  },
  {
    "id": "DAD6351C-6AB0-44BA-B7EB-73853D8A779D",
    "copy": {
      "zh-Hant": {
        "title": "壓迫與疏離的交織",
        "expression": "每當火車來而復去，鐵軌兩旁的矮屋就顯得更其矮小，蒼鬱的綠野舒展成為全部的天地。遠去的笛聲揭開了天空的奧秘。只有這時，你心甘情願做成了小孩。",
        "interpretation": "煙與松焦油結合，呈現壓迫感與疏離感；竹子與金屬則增添神秘與不安的質感。",
        "portions": [
          {
            "note": "Smoke",
            "percentage": 32
          },
          {
            "note": "Pine tar",
            "percentage": 27
          },
          {
            "note": "Metal",
            "percentage": 23
          },
          {
            "note": "Bamboo",
            "percentage": 18
          }
        ],
        "artwork": "assets/examples/04.png?v=bb4d65b380",
        "lightArtwork": "assets/examples/04-light.png?v=65de998c12",
        "source": "《奔跑的母親》"
      },
      "zh-Hans": {
        "title": "空间与秘密的交织",
        "expression": "每当火车来而复去，铁轨两旁的矮屋就显得更其矮小，苍郁的绿野舒展成为全部的天地。远去的笛声揭开了天空的奥秘。只有这时，你心甘情愿做成了小孩。",
        "interpretation": "煤焦油与金属的组合暗示旅程的痕迹，松木则回应了远处的笛声，勾勒出空间与未知之间的联系。",
        "portions": [
          {
            "note": "Pine",
            "percentage": 38
          },
          {
            "note": "Metal",
            "percentage": 33
          },
          {
            "note": "Coal tar",
            "percentage": 29
          }
        ],
        "artwork": "assets/examples/04-zh-Hans.png?v=4d6d63aa03",
        "lightArtwork": "assets/examples/04-zh-Hans-light.png?v=99cdc78398",
        "source": "《奔跑的母亲》"
      },
      "en": {
        "title": "Railroad Reverie",
        "expression": "The small houses by the railroad tracks appeared even smaller whenever the trains came and went, and the lush, green fields unfolded, expanding to fill heaven and earth. The fading whistle revealed the mystery of the sky. Only at such moments did you wish you were a child again.",
        "interpretation": "Ink weaves through Vetiver’s depth, while Spikenard softens the fading whistle’s enigma against the lush, green expanse.",
        "portions": [
          {
            "note": "Ink",
            "percentage": 38
          },
          {
            "note": "Vetiver",
            "percentage": 33
          },
          {
            "note": "Spikenard",
            "percentage": 29
          }
        ],
        "artwork": "assets/examples/04-en.png?v=d4b48ad027",
        "lightArtwork": "assets/examples/04-en-light.png?v=3fb0479ba3",
        "source": "Running Mother"
      }
    }
  },
  {
    "id": "2CC8276D-49CE-4776-8592-C738EFEBD83C",
    "copy": {
      "zh-Hant": {
        "title": "記憶的交織",
        "expression": "盛放在這淡黃色碗中的我的記憶。蓋子掀起的瞬間，氤氳而上的水汽，飄散在暖色燈光的小房間，居住在這裡的我的記憶。酸酸的，在我的耳邊說著我聽不懂的泰語。",
        "interpretation": "通寧水與黑醋栗的組合，透過水汽與記憶的連結，與語言與物質的互動共同建構記憶空間，柯巴脂則象徵記憶的沉澱與穩定。",
        "portions": [
          {
            "note": "Tonic water",
            "percentage": 38
          },
          {
            "note": "Blackcurrant",
            "percentage": 33
          },
          {
            "note": "Copal resin",
            "percentage": 29
          }
        ],
        "artwork": "assets/examples/05.png?v=159b95e22c",
        "lightArtwork": "assets/examples/05-light.png?v=04b6f8e42d"
      },
      "zh-Hans": {
        "title": "记忆的氛围",
        "expression": "盛放在这淡黄色碗中的我的记忆。盖子掀起的瞬间，氤氲而上的水汽，飘散在暖色灯光的小房间，居住在这里的我的记忆。酸酸的，在我的耳边说着我听不懂的泰语。",
        "interpretation": "黑加仑、雨水与椴树花的组合，通过水汽与微弱光线营造出连接记忆与空间的氛围，同时通过不明语言声唤醒记忆碎片。",
        "portions": [
          {
            "note": "Rain",
            "percentage": 64
          },
          {
            "note": "Blackcurrant",
            "percentage": 32
          },
          {
            "note": "Linden blossom",
            "percentage": 4
          }
        ],
        "artwork": "assets/examples/05-zh-Hans.png?v=b0c637a456",
        "lightArtwork": "assets/examples/05-zh-Hans-light.png?v=f1bbbb26c1"
      },
      "en": {
        "title": "Reflections of Memory",
        "expression": "My memories, held in this pale yellow bowl. The moment the lid is lifted, steam rises and drifts through the small, warmly lit room—the memories of my life here. Tangy, they whisper in my ear in Thai, in words I cannot understand.",
        "interpretation": "Amber grounds the recollection, while Tarragon sharpens the fragment, and Matcha lends warmth to the historical container beneath a soft glow.",
        "portions": [
          {
            "note": "Amber",
            "percentage": 42
          },
          {
            "note": "Matcha",
            "percentage": 31
          },
          {
            "note": "Tarragon",
            "percentage": 27
          }
        ],
        "artwork": "assets/examples/05-en.png?v=82a52b6cb5",
        "lightArtwork": "assets/examples/05-en-light.png?v=c52b91a4f2"
      }
    }
  }
];
