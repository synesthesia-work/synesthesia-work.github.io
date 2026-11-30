// Current v14 iPhone results for all five examples and all three languages, with matching native light/dark artwork.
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
  "Lotus": {
    "id": "6013de0381f648b7",
    "names": {
      "zh-Hans": "莲花",
      "zh-Hant": "蓮花",
      "en": "Lotus"
    },
    "light": "#E5B3BF",
    "dark": "#C398A3",
    "family": "floral",
    "lightP3": "color(display-p3 0.88510653 0.69942854 0.74619527)",
    "darkP3": "color(display-p3 0.75188813 0.59483555 0.63713119)"
  },
  "Cactus blossom": {
    "id": "3335c37eb93cc262",
    "names": {
      "zh-Hans": "仙人掌花",
      "zh-Hant": "仙人掌花",
      "en": "Cactus blossom"
    },
    "light": "#D5A3D2",
    "dark": "#B68BB3",
    "family": "floral",
    "lightP3": "color(display-p3 0.82037905 0.63345059 0.82945966)",
    "darkP3": "color(display-p3 0.70091592 0.54019482 0.70694674)"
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
  "Jasmine": {
    "id": "6d1c5859550824d4",
    "names": {
      "zh-Hans": "茉莉",
      "zh-Hant": "茉莉",
      "en": "Jasmine"
    },
    "light": "#F6F2E0",
    "dark": "#D2CFBF",
    "family": "whiteFloral",
    "lightP3": "color(display-p3 0.96304805 0.94971316 0.88084945)",
    "darkP3": "color(display-p3 0.82226892 0.81232620 0.75152698)"
  },
  "Bakula flower": {
    "id": "bakula-flower",
    "names": {
      "zh-Hans": "香榄花",
      "zh-Hant": "香欖花",
      "en": "Bakula flower"
    },
    "light": "#F2DA97",
    "dark": "#CFBA80",
    "family": "floral",
    "lightP3": "color(display-p3 0.94619997 0.85651905 0.57720167)",
    "darkP3": "color(display-p3 0.80926463 0.73079512 0.48899877)"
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
  "Oakmoss": {
    "id": "fb51ff952202c1e0",
    "names": {
      "zh-Hans": "橡木苔",
      "zh-Hant": "橡木苔",
      "en": "Oakmoss"
    },
    "light": "#74805A",
    "dark": "#626C4C",
    "family": "wood",
    "lightP3": "color(display-p3 0.46125919 0.50372503 0.34786353)",
    "darkP3": "color(display-p3 0.38988759 0.42467201 0.29602187)"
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
  "Cinnamon": {
    "id": "6011d7a8f33ed8ec",
    "names": {
      "zh-Hans": "肉桂",
      "zh-Hant": "肉桂",
      "en": "Cinnamon"
    },
    "light": "#B67F55",
    "dark": "#9B6C47",
    "family": "spice",
    "lightP3": "color(display-p3 0.70331601 0.49669246 0.31919472)",
    "darkP3": "color(display-p3 0.59896968 0.42240934 0.26616438)"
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
  },
  "Sour cherry": {
    "id": "9e1659d5a47ec1e3",
    "names": {
      "zh-Hans": "酸樱桃",
      "zh-Hant": "酸櫻桃",
      "en": "Sour cherry"
    },
    "light": "#AF3545",
    "dark": "#952C3A",
    "family": "fruit",
    "lightP3": "color(display-p3 0.66851629 0.19247131 0.25648933)",
    "darkP3": "color(display-p3 0.56899095 0.15938855 0.21538767)"
  }
};

const examples = [
  {
    "id": "F42C3AC2-0E1A-4155-9362-1924864EE148",
    "copy": {
      "zh-Hant": {
        "title": "夏日活潑與幸福的香氣",
        "expression": "將來她一定真能夠同愁他們孩子們的小愁ㄦ，同樂他們孩子們的小快樂，總還常常戀記著她自己小時候的情景，和那些快活的夏季天。",
        "interpretation": "蓮花與尤加利的組合，透過溫暖的氣息與活潑的氛圍，呈現孩童快樂的景象。",
        "portions": [
          {
            "note": "Eucalyptus",
            "percentage": 60
          },
          {
            "note": "Lotus",
            "percentage": 40
          }
        ],
        "source": "《阿麗思漫遊奇境記》",
        "artwork": "assets/examples/01.jpg?v=9ddca2f71d",
        "lightArtwork": "assets/examples/01-light.jpg?v=4dfe76a058"
      },
      "zh-Hans": {
        "title": "童年活力",
        "expression": "将来她一定真能够同愁他们孩子们的小愁ㄦ，同乐他们孩子们的小快乐，总还常常恋记着她自己小时候的情景，和那些快活的夏季天。",
        "interpretation": "仙人掌花与天竺葵的组合，通过清新的气息唤醒记忆中的童年快活，回应了夏季时光的活力。",
        "portions": [
          {
            "note": "Cactus blossom",
            "percentage": 50
          },
          {
            "note": "Geranium",
            "percentage": 50
          }
        ],
        "source": "《阿丽思漫游奇境记》",
        "artwork": "assets/examples/01-zh-Hans.jpg?v=d9f7004507",
        "lightArtwork": "assets/examples/01-zh-Hans-light.jpg?v=38e872b162"
      },
      "en": {
        "title": "Echoes of Youth",
        "expression": "How she would feel with all their simple sorrows, and find a pleasure in all their simple joys, remembering her own child-life, and the happy summer days.",
        "interpretation": "Jasmine weaves warmth through the memory, while Bakula flower lends a gentle, wistful depth to childhood recollections.",
        "portions": [
          {
            "note": "Jasmine",
            "percentage": 51
          },
          {
            "note": "Bakula flower",
            "percentage": 49
          }
        ],
        "source": "Alice’s Adventures in Wonderland",
        "artwork": "assets/examples/01-en.jpg?v=5bdbcaeedf",
        "lightArtwork": "assets/examples/01-en-light.jpg?v=6bfc5aa0d2"
      }
    }
  },
  {
    "id": "EA684800-4A77-4CE0-B8BF-37CDD4C72C60",
    "copy": {
      "zh-Hant": {
        "title": "被浪頭驅動的旅程",
        "expression": "明天我們會跑得更快一點，兩手伸得更遠一點⋯⋯總有一天——於是我們繼續往前掙扎，像逆流中的扁舟，被浪頭不斷地後推入過去。",
        "interpretation": "火石與牡蠣的組合，如同被浪頭推動的感覺，呈現出不斷前進的能量。",
        "portions": [
          {
            "note": "Flint",
            "percentage": 50
          },
          {
            "note": "Oyster",
            "percentage": 50
          }
        ],
        "source": "《大亨小傳》",
        "artwork": "assets/examples/02.jpg?v=0ff93ee7bd",
        "lightArtwork": "assets/examples/02-light.jpg?v=484a512e83"
      },
      "zh-Hans": {
        "title": "前进的阻力",
        "expression": "明天我们会跑得更快一点，两手伸得更远一点……总有一天——于是我们继续往前挣扎，像逆流中的扁舟，被浪头不断地后推入过去。",
        "interpretation": "广藿香与土壤的组合，通过广藿香的驱动力与土壤的支撑，回应了在挣扎中催生前进的动态。",
        "portions": [
          {
            "note": "Patchouli",
            "percentage": 51
          },
          {
            "note": "Earth",
            "percentage": 49
          }
        ],
        "source": "《大亨小传》",
        "artwork": "assets/examples/02-zh-Hans.jpg?v=fed8f2bdb4",
        "lightArtwork": "assets/examples/02-zh-Hans-light.jpg?v=5b1d1f5aef"
      },
      "en": {
        "title": "Renewing Current",
        "expression": "Tomorrow we will run faster, stretch out our arms farther…And then one fine morning—So we beat on, boats against the current, borne back ceaselessly into the past.",
        "interpretation": "Oakmoss grounds the morning's renewal, while sea water amplifies the narrative of struggle and momentum against the flow.",
        "portions": [
          {
            "note": "Oakmoss",
            "percentage": 50
          },
          {
            "note": "Sea water",
            "percentage": 50
          }
        ],
        "source": "The Great Gatsby",
        "artwork": "assets/examples/02-en.jpg?v=dcc240669f",
        "lightArtwork": "assets/examples/02-en-light.jpg?v=18665c4be7"
      }
    }
  },
  {
    "id": "D93BCE25-DEAC-457B-99C3-1534443A6815",
    "copy": {
      "zh-Hant": {
        "title": "夜間的混亂與破碎",
        "expression": "那時我們有夢想，關於文學，關於愛情，關於穿越世界的旅行。如今我們深夜飲酒，杯子碰到一起，都是夢碎的聲音。",
        "interpretation": "黑醋栗與威士忌的組合，呈現出飲酒時杯子碰撞的聲響所帶來的混亂感，並象徵深夜飲酒場景下的夢想破碎。",
        "portions": [
          {
            "note": "Blackcurrant",
            "percentage": 50
          },
          {
            "note": "Whiskey",
            "percentage": 50
          }
        ],
        "source": "《波蘭來客》",
        "artwork": "assets/examples/03.jpg?v=7501fd9a94",
        "lightArtwork": "assets/examples/03-light.jpg?v=d0edef53c0"
      },
      "zh-Hans": {
        "title": "夜饮的余韵",
        "expression": "那时我们有梦想，关于文学，关于爱情，关于穿越世界的旅行。如今我们深夜饮酒，杯子碰到一起，都是梦碎的声音。",
        "interpretation": "白酒与威士忌的组合，在深夜饮酒的沉浸感中，通过碰撞带来的缓冲效果，营造出独特的氛围。",
        "portions": [
          {
            "note": "Baijiu",
            "percentage": 50
          },
          {
            "note": "Whiskey",
            "percentage": 50
          }
        ],
        "source": "《波兰来客》",
        "artwork": "assets/examples/03-zh-Hans.jpg?v=876c060cdd",
        "lightArtwork": "assets/examples/03-zh-Hans-light.jpg?v=e805b47d55"
      },
      "en": {
        "title": "Boundaries of Reflection",
        "expression": "We had dreams back then, about literature and love, about travelling across the world. Now, deep in the night, we drink, clinking our glasses together—the sound of dreams shattering.",
        "interpretation": "Ink traces the edges of narrative, while Metal resonates with the finality of clinking vessels, shaping the closure of thought.",
        "portions": [
          {
            "note": "Ink",
            "percentage": 50
          },
          {
            "note": "Metal",
            "percentage": 50
          }
        ],
        "source": "Visitor from Poland",
        "artwork": "assets/examples/03-en.jpg?v=5b43932031",
        "lightArtwork": "assets/examples/03-en-light.jpg?v=ed13dc91bf"
      }
    }
  },
  {
    "id": "415D6C21-29D5-4891-88ED-82DE63D709F1",
    "copy": {
      "zh-Hant": {
        "title": "旅程中的氣息",
        "expression": "每當火車來而復去，鐵軌兩旁的矮屋就顯得更其矮小，蒼鬱的綠野舒展成為全部的天地。遠去的笛聲揭開了天空的奧秘。只有這時，你心甘情願做成了小孩。",
        "interpretation": "柯巴脂與青椒的組合，透過層次感，呈現火車行經矮屋與綠野間的視角與遠處的聲音，勾勒出空間的廣闊與隱喻。",
        "portions": [
          {
            "note": "Green pepper",
            "percentage": 53
          },
          {
            "note": "Copal resin",
            "percentage": 47
          }
        ],
        "source": "《奔跑的母親》",
        "artwork": "assets/examples/04.jpg?v=1d35b6cb13",
        "lightArtwork": "assets/examples/04-light.jpg?v=ad873ae561"
      },
      "zh-Hans": {
        "title": "空间与自然的对话",
        "expression": "每当火车来而复去，铁轨两旁的矮屋就显得更其矮小，苍郁的绿野舒展成为全部的天地。远去的笛声揭开了天空的奥秘。只有这时，你心甘情愿做成了小孩。",
        "interpretation": "松露与椴树花的组合，通过对比与流动，回应了空间感与自然节奏的暗示。",
        "portions": [
          {
            "note": "Truffle",
            "percentage": 50
          },
          {
            "note": "Linden blossom",
            "percentage": 50
          }
        ],
        "source": "《奔跑的母亲》",
        "artwork": "assets/examples/04-zh-Hans.jpg?v=7683c62023",
        "lightArtwork": "assets/examples/04-zh-Hans-light.jpg?v=9c4139d82e"
      },
      "en": {
        "title": "Tracks and Wilderness",
        "expression": "The small houses by the railroad tracks appeared even smaller whenever the trains came and went, and the lush, green fields unfolded, expanding to fill heaven and earth. The fading whistle revealed the mystery of the sky. Only at such moments did you wish you were a child again.",
        "interpretation": "Coal tar grounds the scene in industrial transit, while green pepper accentuates the vitality of the expanding fields.",
        "portions": [
          {
            "note": "Coal tar",
            "percentage": 50
          },
          {
            "note": "Green pepper",
            "percentage": 50
          }
        ],
        "source": "Running Mother",
        "artwork": "assets/examples/04-en.jpg?v=6912afbe2e",
        "lightArtwork": "assets/examples/04-en-light.jpg?v=8e95238e04"
      }
    }
  },
  {
    "id": "60B107B6-4833-4A41-B112-27F535F920C8",
    "copy": {
      "zh-Hant": {
        "title": "溫暖的懷舊時刻",
        "expression": "盛放在這淡黃色碗中的我的記憶。蓋子掀起的瞬間，氤氳而上的水汽，飄散在暖色燈光的小房間，居住在這裡的我的記憶。酸酸的，在我的耳邊說著我聽不懂的泰語。",
        "interpretation": "通寧水與肉桂的組合，透過溫暖的氣息與記憶的暗示，營造出燈光下的記憶氛圍，並伴隨著黑醋栗的層次感，喚醒隱藏的記憶。",
        "portions": [
          {
            "note": "Tonic water",
            "percentage": 38
          },
          {
            "note": "Cinnamon",
            "percentage": 33
          },
          {
            "note": "Blackcurrant",
            "percentage": 29
          }
        ],
        "artwork": "assets/examples/05.jpg?v=cdd638daae",
        "lightArtwork": "assets/examples/05-light.jpg?v=f4903f566c"
      },
      "zh-Hans": {
        "title": "记忆与语言的迷雾",
        "expression": "盛放在这淡黄色碗中的我的记忆。盖子掀起的瞬间，氤氲而上的水汽，飘散在暖色灯光的小房间，居住在这里的我的记忆。酸酸的，在我的耳边说着我听不懂的泰语。",
        "interpretation": "香槟与雨水组合，通过模糊的记忆与语言障碍的困惑，回应了记忆模糊与信息接收困难的象征意义。",
        "portions": [
          {
            "note": "Rain",
            "percentage": 62
          },
          {
            "note": "Champagne",
            "percentage": 38
          }
        ],
        "artwork": "assets/examples/05-zh-Hans.jpg?v=bfdcb3b244",
        "lightArtwork": "assets/examples/05-zh-Hans-light.jpg?v=bc84a7a99c"
      },
      "en": {
        "title": "Memories Unsealed",
        "expression": "My memories, held in this pale yellow bowl. The moment the lid is lifted, steam rises and drifts through the small, warmly lit room—the memories of my life here. Tangy, they whisper in my ear in Thai, in words I cannot understand.",
        "interpretation": "Tonic water and sour cherry intertwine, releasing tangy fragments that stir the surface of recollection.",
        "portions": [
          {
            "note": "Tonic water",
            "percentage": 50
          },
          {
            "note": "Sour cherry",
            "percentage": 50
          }
        ],
        "artwork": "assets/examples/05-en.jpg?v=871e3a658d",
        "lightArtwork": "assets/examples/05-en-light.jpg?v=1e0c29cd48"
      }
    }
  }
];
