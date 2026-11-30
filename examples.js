// Current v13 iPhone results for all five examples and all three languages, with matching native light/dark artwork.
const scentNotes = {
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
  "Earth": {
    "id": "earth",
    "names": {
      "zh-Hans": "土壤",
      "zh-Hant": "土壤",
      "en": "Earth"
    },
    "light": "#61442E",
    "dark": "#573B26",
    "family": "material",
    "lightP3": "color(display-p3 0.37338374 0.26675023 0.17556093)",
    "darkP3": "color(display-p3 0.33430367 0.23147671 0.14479543)"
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
  "Gardenia": {
    "id": "fd8c1e308b44d0dc",
    "names": {
      "zh-Hans": "栀子花",
      "zh-Hant": "梔子花",
      "en": "Gardenia"
    },
    "light": "#F7F2DF",
    "dark": "#D3CFBE",
    "family": "whiteFloral",
    "lightP3": "color(display-p3 0.96654923 0.94980865 0.87678714)",
    "darkP3": "color(display-p3 0.82574060 0.81242657 0.74752257)"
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
  "Hay": {
    "id": "4e30ea25cda1c18c",
    "names": {
      "zh-Hans": "干草",
      "zh-Hant": "乾草",
      "en": "Hay"
    },
    "light": "#C2A761",
    "dark": "#A58E52",
    "family": "green",
    "lightP3": "color(display-p3 0.75726199 0.65590148 0.36522330)",
    "darkP3": "color(display-p3 0.64407663 0.55773711 0.30857443)"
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
  "Grapefruit": {
    "id": "e30970665ed2e345",
    "names": {
      "zh-Hans": "葡萄柚",
      "zh-Hant": "葡萄柚",
      "en": "Grapefruit"
    },
    "light": "#FAA88C",
    "dark": "#D68F77",
    "family": "citrus",
    "lightP3": "color(display-p3 0.96390576 0.65598560 0.53394792)",
    "darkP3": "color(display-p3 0.82494246 0.55831385 0.45365964)"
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
  "Aldehydes": {
    "id": "aldehydes",
    "names": {
      "zh-Hans": "醛香",
      "zh-Hant": "醛香",
      "en": "Aldehydes"
    },
    "light": "#E6EFF0",
    "dark": "#BCCED0",
    "family": "material",
    "lightP3": "color(display-p3 0.90775828 0.93632169 0.94057317)",
    "darkP3": "color(display-p3 0.74793280 0.80645084 0.81518928)"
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
  "Coconut": {
    "id": "23ebce72c4424e81",
    "names": {
      "zh-Hans": "椰子",
      "zh-Hant": "椰子",
      "en": "Coconut"
    },
    "light": "#F9F1DE",
    "dark": "#D5CEBD",
    "family": "fruit",
    "lightP3": "color(display-p3 0.97292778 0.94607626 0.87268562)",
    "darkP3": "color(display-p3 0.83206748 0.80871223 0.74346426)"
  }
};

const examples = [
  {
    "id": "0B5F03D9-715F-4498-B0AF-7BC8E965C129",
    "copy": {
      "zh-Hant": {
        "title": "純真夏日的記憶",
        "expression": "將來她一定真能夠同愁他們孩子們的小愁ㄦ，同樂他們孩子們的小快樂，總還常常戀記著她自己小時候的情景，和那些快活的夏季天。",
        "interpretation": "土壤與青草的結合喚醒了純真的回憶，廣藿香則象徵著與孩子共度的快樂時刻。",
        "portions": [
          {
            "note": "Grass",
            "percentage": 52
          },
          {
            "note": "Earth",
            "percentage": 45
          },
          {
            "note": "Patchouli",
            "percentage": 3
          }
        ],
        "source": "《阿麗思漫遊奇境記》",
        "artwork": "assets/examples/01.jpg?v=8ba10df2ed",
        "lightArtwork": "assets/examples/01-light.jpg?v=c2d4af6818"
      },
      "zh-Hans": {
        "title": "童年回忆",
        "expression": "将来她一定真能够同愁他们孩子们的小愁ㄦ，同乐他们孩子们的小快乐，总还常常恋记着她自己小时候的情景，和那些快活的夏季天。",
        "interpretation": "青草与桉树的组合勾勒出阳光洒满的场景，栀子花的加入则象征轻松愉悦的时光。",
        "portions": [
          {
            "note": "Grass",
            "percentage": 51
          },
          {
            "note": "Gardenia",
            "percentage": 45
          },
          {
            "note": "Eucalyptus",
            "percentage": 4
          }
        ],
        "source": "《阿丽思漫游奇境记》",
        "artwork": "assets/examples/01-zh-Hans.jpg?v=932940710d",
        "lightArtwork": "assets/examples/01-zh-Hans-light.jpg?v=3f899f739e"
      },
      "en": {
        "title": "Sunlit Childhood",
        "expression": "How she would feel with all their simple sorrows, and find a pleasure in all their simple joys, remembering her own child-life, and the happy summer days.",
        "interpretation": "Hay and grass weave through carrot notes, grounding the recollection in warmth and simplicity.",
        "portions": [
          {
            "note": "Hay",
            "percentage": 89
          },
          {
            "note": "Grass",
            "percentage": 6
          },
          {
            "note": "Carrot",
            "percentage": 5
          }
        ],
        "source": "Alice’s Adventures in Wonderland",
        "artwork": "assets/examples/01-en.jpg?v=852449ecff",
        "lightArtwork": "assets/examples/01-en-light.jpg?v=c4a4518648"
      }
    }
  },
  {
    "id": "8FCEC884-013F-4EFE-A256-06EC54A7C0B5",
    "copy": {
      "zh-Hant": {
        "title": "抗衡與前進的氣息",
        "expression": "明天我們會跑得更快一點，兩手伸得更遠一點⋯⋯總有一天——於是我們繼續往前掙扎，像逆流中的扁舟，被浪頭不斷地後推入過去。",
        "interpretation": "廣藿香與海水構成的阻力，與土壤與海水的動力交織，呈現出踏足挑戰與追逐的複雜氛圍。",
        "portions": [
          {
            "note": "Patchouli",
            "percentage": 51
          },
          {
            "note": "Sea water",
            "percentage": 45
          },
          {
            "note": "Earth",
            "percentage": 4
          }
        ],
        "source": "《大亨小傳》",
        "artwork": "assets/examples/02.jpg?v=d6389d0949",
        "lightArtwork": "assets/examples/02-light.jpg?v=96fe015641"
      },
      "zh-Hans": {
        "title": "前进的阻力与持续的努力",
        "expression": "明天我们会跑得更快一点，两手伸得更远一点……总有一天——于是我们继续往前挣扎，像逆流中的扁舟，被浪头不断地后推入过去。",
        "interpretation": "广藿香与海水的组合回应原文中身体被浪头推动的反复挣扎，支撑持续的努力；土壤的加入则赋予奔跑带来的状态更坚实的基础。",
        "portions": [
          {
            "note": "Sea water",
            "percentage": 56
          },
          {
            "note": "Patchouli",
            "percentage": 40
          },
          {
            "note": "Earth",
            "percentage": 4
          }
        ],
        "source": "《大亨小传》",
        "artwork": "assets/examples/02-zh-Hans.jpg?v=248b1bc839",
        "lightArtwork": "assets/examples/02-zh-Hans-light.jpg?v=2787ab0b03"
      },
      "en": {
        "title": "River's Passage",
        "expression": "Tomorrow we will run faster, stretch out our arms farther…And then one fine morning—So we beat on, boats against the current, borne back ceaselessly into the past.",
        "interpretation": "Ink traces the river's momentum, while Metal anchors the boats' structural drive, with Spikenard absorbing the past's weight and Sea water softening the liminal light.",
        "portions": [
          {
            "note": "Ink",
            "percentage": 34
          },
          {
            "note": "Sea water",
            "percentage": 26
          },
          {
            "note": "Spikenard",
            "percentage": 22
          },
          {
            "note": "Metal",
            "percentage": 18
          }
        ],
        "source": "The Great Gatsby",
        "artwork": "assets/examples/02-en.jpg?v=232fc28087",
        "lightArtwork": "assets/examples/02-en-light.jpg?v=209d121ce7"
      }
    }
  },
  {
    "id": "C2897D8F-C53A-48DE-A280-7F0E36A34834",
    "copy": {
      "zh-Hant": {
        "title": "破碎想像的滋味",
        "expression": "那時我們有夢想，關於文學，關於愛情，關於穿越世界的旅行。如今我們深夜飲酒，杯子碰到一起，都是夢碎的聲音。",
        "interpretation": "羊皮紙與龍涎香的結合，透過白酒與葡萄柚的層次，呈現破碎的期待與迷失感，並激發探索的衝動與潛意識的渴望。",
        "portions": [
          {
            "note": "Ambergris",
            "percentage": 30
          },
          {
            "note": "Baijiu",
            "percentage": 27
          },
          {
            "note": "Parchment",
            "percentage": 23
          },
          {
            "note": "Grapefruit",
            "percentage": 20
          }
        ],
        "source": "《波蘭來客》",
        "artwork": "assets/examples/03.jpg?v=6d8114f9dc",
        "lightArtwork": "assets/examples/03-light.jpg?v=51d1e3e88e"
      },
      "zh-Hans": {
        "title": "情感的交织",
        "expression": "那时我们有梦想，关于文学，关于爱情，关于穿越世界的旅行。如今我们深夜饮酒，杯子碰到一起，都是梦碎的声音。",
        "interpretation": "白酒与威士忌的组合，通过碰撞与沉浸回应情感的连接与失落。",
        "portions": [
          {
            "note": "Baijiu",
            "percentage": 53
          },
          {
            "note": "Whiskey",
            "percentage": 47
          }
        ],
        "source": "《波兰来客》",
        "artwork": "assets/examples/03-zh-Hans.jpg?v=ce8781ca2c",
        "lightArtwork": "assets/examples/03-zh-Hans-light.jpg?v=3c262a3344"
      },
      "en": {
        "title": "Whispers of the Night",
        "expression": "We had dreams back then, about literature and love, about travelling across the world. Now, deep in the night, we drink, clinking our glasses together—the sound of dreams shattering.",
        "interpretation": "Parchment cradles the fragile weight of dreams, while metal grounds the silent echo of clinking glasses against the stillness of night.",
        "portions": [
          {
            "note": "Metal",
            "percentage": 42
          },
          {
            "note": "Spikenard",
            "percentage": 31
          },
          {
            "note": "Parchment",
            "percentage": 27
          }
        ],
        "source": "Visitor from Poland",
        "artwork": "assets/examples/03-en.jpg?v=4d57302603",
        "lightArtwork": "assets/examples/03-en-light.jpg?v=89f69109ab"
      }
    }
  },
  {
    "id": "60E5E34C-023A-4C77-BB93-A35369551AE7",
    "copy": {
      "zh-Hant": {
        "title": "孤寂的軌跡",
        "expression": "每當火車來而復去，鐵軌兩旁的矮屋就顯得更其矮小，蒼鬱的綠野舒展成為全部的天地。遠去的笛聲揭開了天空的奧秘。只有這時，你心甘情願做成了小孩。",
        "interpretation": "煙與松焦油交織，構成對距離的感知與探索的氛圍，尤加利則帶出遠去時的空靈感。",
        "portions": [
          {
            "note": "Smoke",
            "percentage": 51
          },
          {
            "note": "Pine tar",
            "percentage": 45
          },
          {
            "note": "Eucalyptus",
            "percentage": 4
          }
        ],
        "source": "《奔跑的母親》",
        "artwork": "assets/examples/04.jpg?v=cbd5dcbcb3",
        "lightArtwork": "assets/examples/04-light.jpg?v=4cda6a15fc"
      },
      "zh-Hans": {
        "title": "空间与神秘的交织",
        "expression": "每当火车来而复去，铁轨两旁的矮屋就显得更其矮小，苍郁的绿野舒展成为全部的天地。远去的笛声揭开了天空的奥秘。只有这时，你心甘情愿做成了小孩。",
        "interpretation": "青草与松木的组合营造出广阔与隐秘的氛围，广藿香则增添了难以捉摸的深度。",
        "portions": [
          {
            "note": "Grass",
            "percentage": 51
          },
          {
            "note": "Pine",
            "percentage": 45
          },
          {
            "note": "Patchouli",
            "percentage": 4
          }
        ],
        "source": "《奔跑的母亲》",
        "artwork": "assets/examples/04-zh-Hans.jpg?v=4b7b97be8b",
        "lightArtwork": "assets/examples/04-zh-Hans-light.jpg?v=991723d2b0"
      },
      "en": {
        "title": "Edge of Journey",
        "expression": "The small houses by the railroad tracks appeared even smaller whenever the trains came and went, and the lush, green fields unfolded, expanding to fill heaven and earth. The fading whistle revealed the mystery of the sky. Only at such moments did you wish you were a child again.",
        "interpretation": "Aldehydes trace the fading whistle as ink marks the boundary where trains become whispers, while grass absorbs the lush fields as a canvas stretching toward unknown horizons.",
        "portions": [
          {
            "note": "Ink",
            "percentage": 38
          },
          {
            "note": "Grass",
            "percentage": 33
          },
          {
            "note": "Aldehydes",
            "percentage": 29
          }
        ],
        "source": "Running Mother",
        "artwork": "assets/examples/04-en.jpg?v=b2c7e78523",
        "lightArtwork": "assets/examples/04-en-light.jpg?v=ad8e89be71"
      }
    }
  },
  {
    "id": "5DFA2CA3-C0F2-4690-8EC3-F05123FBCDB8",
    "copy": {
      "zh-Hant": {
        "title": "記憶與阻礙的交織",
        "expression": "盛放在這淡黃色碗中的我的記憶。蓋子掀起的瞬間，氤氳而上的水汽，飄散在暖色燈光的小房間，居住在這裡的我的記憶。酸酸的，在我的耳邊說著我聽不懂的泰語。",
        "interpretation": "通寧水與黑醋栗的組合，透過濕潤的氣息與濃郁的酸澀，呈現記憶的沉重與溝通的阻礙。椴樹花的加入，為這份複雜感增添了一絲隱匿的細膩。",
        "portions": [
          {
            "note": "Tonic water",
            "percentage": 51
          },
          {
            "note": "Blackcurrant",
            "percentage": 45
          },
          {
            "note": "Linden blossom",
            "percentage": 4
          }
        ],
        "artwork": "assets/examples/05.jpg?v=47e12863fe",
        "lightArtwork": "assets/examples/05-light.jpg?v=e047c3a605"
      },
      "zh-Hans": {
        "title": "记忆与阻碍的交织",
        "expression": "盛放在这淡黄色碗中的我的记忆。盖子掀起的瞬间，氤氲而上的水汽，飘散在暖色灯光的小房间，居住在这里的我的记忆。酸酸的，在我的耳边说着我听不懂的泰语。",
        "interpretation": "黑加仑与雨水在空间中流动，与椴树花的微细气息结合，回应记忆与空间的连接，同时被难以理解的声音所阻碍。",
        "portions": [
          {
            "note": "Rain",
            "percentage": 51
          },
          {
            "note": "Blackcurrant",
            "percentage": 45
          },
          {
            "note": "Linden blossom",
            "percentage": 4
          }
        ],
        "artwork": "assets/examples/05-zh-Hans.jpg?v=b00cac3904",
        "lightArtwork": "assets/examples/05-zh-Hans-light.jpg?v=ffbbe7360e"
      },
      "en": {
        "title": "Lingering Echo",
        "expression": "My memories, held in this pale yellow bowl. The moment the lid is lifted, steam rises and drifts through the small, warmly lit room—the memories of my life here. Tangy, they whisper in my ear in Thai, in words I cannot understand.",
        "interpretation": "Coconut and Ink intertwine with Amber to shape the tension of cultural echo and emotional residue, while the interplay suggests a quiet persistence in atmospheric memory.",
        "portions": [
          {
            "note": "Ink",
            "percentage": 46
          },
          {
            "note": "Amber",
            "percentage": 30
          },
          {
            "note": "Coconut",
            "percentage": 24
          }
        ],
        "artwork": "assets/examples/05-en.jpg?v=0a78149301",
        "lightArtwork": "assets/examples/05-en-light.jpg?v=269bc717d9"
      }
    }
  }
];
