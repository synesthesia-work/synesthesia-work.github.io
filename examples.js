// Current v16 iPhone results for all five examples and all three languages, with matching native light/dark artwork.
const scentNotes = {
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
  "Ambrette": {
    "id": "ambrette",
    "names": {
      "zh-Hans": "黄葵籽",
      "zh-Hant": "黃葵籽",
      "en": "Ambrette"
    },
    "light": "#C1AF71",
    "dark": "#A4955F",
    "family": "animal",
    "lightP3": "color(display-p3 0.75531913 0.68774331 0.43002970)",
    "darkP3": "color(display-p3 0.64196933 0.58560868 0.36122547)"
  },
  "Geranium": {
    "id": "434209de94d2e7ea",
    "names": {
      "zh-Hans": "天竺葵",
      "zh-Hant": "天竺葵",
      "en": "Geranium"
    },
    "light": "#D1637E",
    "dark": "#B2536B",
    "family": "floral",
    "lightP3": "color(display-p3 0.79918087 0.37916468 0.48587329)",
    "darkP3": "color(display-p3 0.68039636 0.31758632 0.41263792)"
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
  "Green pepper": {
    "id": "green-pepper",
    "names": {
      "zh-Hans": "青椒",
      "zh-Hant": "青椒",
      "en": "Green pepper"
    },
    "light": "#51933E",
    "dark": "#447D34",
    "family": "fruit",
    "lightP3": "color(display-p3 0.35453347 0.58018209 0.23568680)",
    "darkP3": "color(display-p3 0.29850587 0.49340036 0.19751408)"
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
  "Rubber": {
    "id": "rubber",
    "names": {
      "zh-Hans": "橡胶",
      "zh-Hant": "橡膠",
      "en": "Rubber"
    },
    "light": "#3A3937",
    "dark": "#302F2D",
    "family": "material",
    "lightP3": "color(display-p3 0.22679296 0.22365881 0.21638913)",
    "darkP3": "color(display-p3 0.18757911 0.18444318 0.17717363)"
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
  "Oak": {
    "id": "df877645404747cb",
    "names": {
      "zh-Hans": "橡木",
      "zh-Hant": "橡木",
      "en": "Oak"
    },
    "light": "#A6904B",
    "dark": "#8D7A3F",
    "family": "wood",
    "lightP3": "color(display-p3 0.64859958 0.56566562 0.27993675)",
    "darkP3": "color(display-p3 0.55086151 0.47925451 0.23490120)"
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
  "Flint": {
    "id": "flint",
    "names": {
      "zh-Hans": "火石",
      "zh-Hant": "火石",
      "en": "Flint"
    },
    "light": "#5F7587",
    "dark": "#506372",
    "family": "material",
    "lightP3": "color(display-p3 0.38270225 0.45717800 0.53106108)",
    "darkP3": "color(display-p3 0.32328386 0.38674933 0.44753074)"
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
  "Freesia": {
    "id": "7edb41f85be4ccad",
    "names": {
      "zh-Hans": "小苍兰",
      "zh-Hant": "小蒼蘭",
      "en": "Freesia"
    },
    "light": "#EFDB9E",
    "dark": "#CCBB86",
    "family": "floral",
    "lightP3": "color(display-p3 0.93519913 0.86053177 0.60598577)",
    "darkP3": "color(display-p3 0.79831305 0.73482406 0.51370648)"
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
  "Guaiac Wood": {
    "id": "146902cc262d0a00",
    "names": {
      "zh-Hans": "愈创木",
      "zh-Hant": "愈創木",
      "en": "Guaiac Wood"
    },
    "light": "#915444",
    "dark": "#7B4639",
    "family": "wood",
    "lightP3": "color(display-p3 0.55716566 0.32649500 0.25610810)",
    "darkP3": "color(display-p3 0.47239482 0.27193470 0.21451531)"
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
  "Champagne": {
    "id": "7b5105d80367eca4",
    "names": {
      "zh-Hans": "香槟",
      "zh-Hant": "香檳",
      "en": "Champagne"
    },
    "light": "#F1DEA1",
    "dark": "#CEBD89",
    "family": "drink",
    "lightP3": "color(display-p3 0.94331344 0.87235790 0.61782871)",
    "darkP3": "color(display-p3 0.80610825 0.74266290 0.52561051)"
  }
};

const examples = [
  {
    "id": "BD859A19-F7C1-4413-973A-41BA2F94CE27",
    "copy": {
      "zh-Hant": {
        "title": "溫暖的記憶",
        "expression": "將來她一定真能夠同愁他們孩子們的小愁ㄦ，同樂他們孩子們的小快樂，總還常常戀記著她自己小時候的情景，和那些快活的夏季天。",
        "interpretation": "黃葵籽與尤加利的組合，透過季節與記憶的交織，呈現孩子們在陪伴中感受的輕微壓力與歡樂。",
        "portions": [
          {
            "note": "Eucalyptus",
            "percentage": 53
          },
          {
            "note": "Ambrette",
            "percentage": 47
          }
        ],
        "source": "《阿麗思漫遊奇境記》",
        "artwork": "assets/examples/01.jpg?v=c3a0296089",
        "lightArtwork": "assets/examples/01-light.jpg?v=3427aca81e"
      },
      "zh-Hans": {
        "title": "回忆与夏日的芬芳",
        "expression": "将来她一定真能够同愁他们孩子们的小愁ㄦ，同乐他们孩子们的小快乐，总还常常恋记着她自己小时候的情景，和那些快活的夏季天。",
        "interpretation": "天竺葵与青草组合回应了回忆童年场景的纯真与夏季愉悦的轻松自在。",
        "portions": [
          {
            "note": "Geranium",
            "percentage": 57
          },
          {
            "note": "Grass",
            "percentage": 43
          }
        ],
        "source": "《阿丽思漫游奇境记》",
        "artwork": "assets/examples/01-zh-Hans.jpg?v=8a3ee7eec8",
        "lightArtwork": "assets/examples/01-zh-Hans-light.jpg?v=c54bb3fa8d"
      },
      "en": {
        "title": "Sunlit Childhood",
        "expression": "How she would feel with all their simple sorrows, and find a pleasure in all their simple joys, remembering her own child-life, and the happy summer days.",
        "interpretation": "Parchment cradles the warmth of sunlit afternoons, while Amber weaves gentle contrast through quiet moments, and Green pepper grounds the memory of open play in soft nostalgia.",
        "portions": [
          {
            "note": "Green pepper",
            "percentage": 35
          },
          {
            "note": "Parchment",
            "percentage": 33
          },
          {
            "note": "Amber",
            "percentage": 32
          }
        ],
        "source": "Alice’s Adventures in Wonderland",
        "artwork": "assets/examples/01-en.jpg?v=4dbe215108",
        "lightArtwork": "assets/examples/01-en-light.jpg?v=1557279b08"
      }
    }
  },
  {
    "id": "B6CF6945-6BA1-4CD7-A44D-D43D995CF75C",
    "copy": {
      "zh-Hant": {
        "title": "推進與掙扎的香氣",
        "expression": "明天我們會跑得更快一點，兩手伸得更遠一點⋯⋯總有一天——於是我們繼續往前掙扎，像逆流中的扁舟，被浪頭不斷地後推入過去。",
        "interpretation": "廣藿香與海水的組合，呈現出因奔跑的努力而產生的推進感，同時也隱含了身體被浪頭壓迫、陷入過去狀態的阻礙感。",
        "portions": [
          {
            "note": "Patchouli",
            "percentage": 56
          },
          {
            "note": "Sea water",
            "percentage": 44
          }
        ],
        "source": "《大亨小傳》",
        "artwork": "assets/examples/02.jpg?v=85963c88af",
        "lightArtwork": "assets/examples/02-light.jpg?v=c64f2bd368"
      },
      "zh-Hans": {
        "title": "阻力与加速",
        "expression": "明天我们会跑得更快一点，两手伸得更远一点……总有一天——于是我们继续往前挣扎，像逆流中的扁舟，被浪头不断地后推入过去。",
        "interpretation": "橡胶与海水组合，展现阻碍与推动的双重动态。",
        "portions": [
          {
            "note": "Rubber",
            "percentage": 55
          },
          {
            "note": "Sea water",
            "percentage": 45
          }
        ],
        "source": "《大亨小传》",
        "artwork": "assets/examples/02-zh-Hans.jpg?v=e51da91d01",
        "lightArtwork": "assets/examples/02-zh-Hans-light.jpg?v=a0da0d0e50"
      },
      "en": {
        "title": "Dynamic Passage",
        "expression": "Tomorrow we will run faster, stretch out our arms farther…And then one fine morning—So we beat on, boats against the current, borne back ceaselessly into the past.",
        "interpretation": "Carrot and Oak pulse with the force of movement, while Sea water bears the weight of history, shaping resistance and momentum as the past resurfaces.",
        "portions": [
          {
            "note": "Carrot",
            "percentage": 35
          },
          {
            "note": "Oak",
            "percentage": 33
          },
          {
            "note": "Sea water",
            "percentage": 32
          }
        ],
        "source": "The Great Gatsby",
        "artwork": "assets/examples/02-en.jpg?v=6498ce4fae",
        "lightArtwork": "assets/examples/02-en-light.jpg?v=19916424bd"
      }
    }
  },
  {
    "id": "5460BF69-C0DC-4C8E-A13F-ADBD82758B1B",
    "copy": {
      "zh-Hant": {
        "title": "夜晚的想像與儀式",
        "expression": "那時我們有夢想，關於文學，關於愛情，關於穿越世界的旅行。如今我們深夜飲酒，杯子碰到一起，都是夢碎的聲音。",
        "interpretation": "羊皮紙與龍涎香構成懷舊的文學氛圍，與威士忌與尤加利結合，形成飲酒時的儀式感與旅行的願景。",
        "portions": [
          {
            "note": "Parchment",
            "percentage": 32
          },
          {
            "note": "Whiskey",
            "percentage": 28
          },
          {
            "note": "Eucalyptus",
            "percentage": 24
          },
          {
            "note": "Ambergris",
            "percentage": 16
          }
        ],
        "source": "《波蘭來客》",
        "artwork": "assets/examples/03.jpg?v=641db6ce61",
        "lightArtwork": "assets/examples/03-light.jpg?v=b5d4fde57b"
      },
      "zh-Hans": {
        "title": "梦境的沉重",
        "expression": "那时我们有梦想，关于文学，关于爱情，关于穿越世界的旅行。如今我们深夜饮酒，杯子碰到一起，都是梦碎的声音。",
        "interpretation": "龙涎香与墨水、白酒的组合，以迷离的声响象征理想与失落，映射夜晚沉重的氛围与希望的消散。",
        "portions": [
          {
            "note": "Ink",
            "percentage": 39
          },
          {
            "note": "Baijiu",
            "percentage": 33
          },
          {
            "note": "Ambergris",
            "percentage": 28
          }
        ],
        "source": "《波兰来客》",
        "artwork": "assets/examples/03-zh-Hans.jpg?v=99df8004ab",
        "lightArtwork": "assets/examples/03-zh-Hans-light.jpg?v=da4c141dc9"
      },
      "en": {
        "title": "Whispers of Distance",
        "expression": "We had dreams back then, about literature and love, about travelling across the world. Now, deep in the night, we drink, clinking our glasses together—the sound of dreams shattering.",
        "interpretation": "Parchment cradles Ink’s quiet intensity, Flint sharpens the ritual echo of clinking glasses, and Sea water lingers like the fragile aftermath of shattered dreams, all converging on the aspirational trace of travel.",
        "portions": [
          {
            "note": "Parchment",
            "percentage": 27
          },
          {
            "note": "Ink",
            "percentage": 26
          },
          {
            "note": "Flint",
            "percentage": 24
          },
          {
            "note": "Sea water",
            "percentage": 23
          }
        ],
        "source": "Visitor from Poland",
        "artwork": "assets/examples/03-en.jpg?v=2456f08493",
        "lightArtwork": "assets/examples/03-en-light.jpg?v=907626c433"
      }
    }
  },
  {
    "id": "0EA5ED1E-8F67-4A18-855C-8A97351DA6CE",
    "copy": {
      "zh-Hant": {
        "title": "結構與懷舊的交織",
        "expression": "每當火車來而復去，鐵軌兩旁的矮屋就顯得更其矮小，蒼鬱的綠野舒展成為全部的天地。遠去的笛聲揭開了天空的奧秘。只有這時，你心甘情願做成了小孩。",
        "interpretation": "廣藿香與柯巴脂的組合，透過松焦油與金屬的層次，呈現結構性壓迫與懷舊感之間的複雜張力。",
        "portions": [
          {
            "note": "Copal resin",
            "percentage": 29
          },
          {
            "note": "Pine tar",
            "percentage": 26
          },
          {
            "note": "Patchouli",
            "percentage": 24
          },
          {
            "note": "Metal",
            "percentage": 21
          }
        ],
        "source": "《奔跑的母親》",
        "artwork": "assets/examples/04.jpg?v=12e18007b1",
        "lightArtwork": "assets/examples/04-light.jpg?v=ea4b1ad3ad"
      },
      "zh-Hans": {
        "title": "空间隐喻",
        "expression": "每当火车来而复去，铁轨两旁的矮屋就显得更其矮小，苍郁的绿野舒展成为全部的天地。远去的笛声揭开了天空的奥秘。只有这时，你心甘情愿做成了小孩。",
        "interpretation": "松露与金属构建的组合，回应火车来回中空间感的错觉，桉树则在苍郁自然背景中引导远去声中空间提示。",
        "portions": [
          {
            "note": "Metal",
            "percentage": 42
          },
          {
            "note": "Truffle",
            "percentage": 33
          },
          {
            "note": "Eucalyptus",
            "percentage": 25
          }
        ],
        "source": "《奔跑的母亲》",
        "artwork": "assets/examples/04-zh-Hans.jpg?v=c4ee778af9",
        "lightArtwork": "assets/examples/04-zh-Hans-light.jpg?v=ec696c99af"
      },
      "en": {
        "title": "Echoes of Movement",
        "expression": "The small houses by the railroad tracks appeared even smaller whenever the trains came and went, and the lush, green fields unfolded, expanding to fill heaven and earth. The fading whistle revealed the mystery of the sky. Only at such moments did you wish you were a child again.",
        "interpretation": "Green pepper mingles with metal beneath the fading train whistle, while ozone traces the fleeting expanse of lush fields.",
        "portions": [
          {
            "note": "Metal",
            "percentage": 50
          },
          {
            "note": "Ozone",
            "percentage": 37
          },
          {
            "note": "Green pepper",
            "percentage": 13
          }
        ],
        "source": "Running Mother",
        "artwork": "assets/examples/04-en.jpg?v=a80bacf8c8",
        "lightArtwork": "assets/examples/04-en-light.jpg?v=7b718bff5e"
      }
    }
  },
  {
    "id": "9E52D85E-09AC-4DF4-814D-8E61C9B1A878",
    "copy": {
      "zh-Hant": {
        "title": "溫暖的提醒",
        "expression": "盛放在這淡黃色碗中的我的記憶。蓋子掀起的瞬間，氤氳而上的水汽，飄散在暖色燈光的小房間，居住在這裡的我的記憶。酸酸的，在我的耳邊說著我聽不懂的泰語。",
        "interpretation": "通寧水包裹著通透的龍涎香，黑醋栗則以凝重的聲音為氛圍帶來沉澱與困惑。",
        "portions": [
          {
            "note": "Ambergris",
            "percentage": 39
          },
          {
            "note": "Blackcurrant",
            "percentage": 33
          },
          {
            "note": "Tonic water",
            "percentage": 28
          }
        ],
        "artwork": "assets/examples/05.jpg?v=c70d869f9d",
        "lightArtwork": "assets/examples/05-light.jpg?v=4c72163919"
      },
      "zh-Hans": {
        "title": "记忆的氤氲",
        "expression": "盛放在这淡黄色碗中的我的记忆。盖子掀起的瞬间，氤氲而上的水汽，飘散在暖色灯光的小房间，居住在这里的我的记忆。酸酸的，在我的耳边说着我听不懂的泰语。",
        "interpretation": "愈创木与小苍兰的组合回应了“淡黄色碗中盛放的记忆”与“盖子掀起时升起的水汽”，而椴树花的加入则延续了“暖色灯光照在房间里”与“耳边飘荡的泰语声音”的氛围与语言记忆。",
        "portions": [
          {
            "note": "Freesia",
            "percentage": 39
          },
          {
            "note": "Linden blossom",
            "percentage": 33
          },
          {
            "note": "Guaiac Wood",
            "percentage": 28
          }
        ],
        "artwork": "assets/examples/05-zh-Hans.jpg?v=83dfd14788",
        "lightArtwork": "assets/examples/05-zh-Hans-light.jpg?v=8913ca7029"
      },
      "en": {
        "title": "Echoes of the Bowl",
        "expression": "My memories, held in this pale yellow bowl. The moment the lid is lifted, steam rises and drifts through the small, warmly lit room—the memories of my life here. Tangy, they whisper in my ear in Thai, in words I cannot understand.",
        "interpretation": "Tonic water grounds the memory within its glassy confines, while Champagne captures the fleeting steam, and Amber weaves the tang of lingering whispers into a warmly diffused ambient glow, layered with the quiet strength of Matcha.",
        "portions": [
          {
            "note": "Amber",
            "percentage": 33
          },
          {
            "note": "Matcha",
            "percentage": 28
          },
          {
            "note": "Tonic water",
            "percentage": 24
          },
          {
            "note": "Champagne",
            "percentage": 15
          }
        ],
        "artwork": "assets/examples/05-en.jpg?v=70c4ddbe6a",
        "lightArtwork": "assets/examples/05-en-light.jpg?v=d0dc5b5e7e"
      }
    }
  }
];
