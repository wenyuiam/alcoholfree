// data/cocktails.js
const list = [
  {
    "id": "c001",
    "name": "金汤力 Gin Tonic",
    "pinyin": "JinTangLi",
    "desc": "气泡中炸裂的杜松子香，夏日解暑首选。",
    "tags": ["清爽", "易饮"],
    "category": "classic",
    "base": "gin",
    "flavor": "refreshing",
    "ingredients": [
      { "name": "金酒", "amount": 45, "measure": "45ml" },
      { "name": "汤力水", "amount": 120, "measure": "补满" },
      { "name": "青柠", "amount": 0, "measure": "1角" }
    ],
    "steps": [
      "在海波杯（Highball Glass）中加满冰块。",
      "倒入金酒。",
      "挤入少许青柠汁，并将青柠角投入杯中。",
      "沿杯壁缓慢注入汤力水至满。",
      "使用吧勺轻微提拉搅拌（不要过度搅拌以免气泡流失）。"
    ]
  },
  {
    "id": "c002",
    "name": "马天尼 Martini",
    "pinyin": "MaTianNi",
    "desc": "鸡尾酒之王，冷冽锋利。",
    "tags": ["烈酒", "经典"],
    "category": "classic",
    "base": "gin",
    "flavor": "dry",
    "ingredients": [
      { "name": "金酒", "amount": 60, "measure": "60ml" },
      { "name": "干味美思", "amount": 10, "measure": "10ml" },
      { "name": "橄榄", "amount": 0, "measure": "1颗" },
      { "name": "柠檬皮", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "将马天尼杯（Martini Glass）放入冰箱或加冰预冷。",
      "在搅拌杯中加入大量冰块。",
      "倒入金酒和干味美思。",
      "使用吧勺快速搅拌约 30-45 秒，直至杯壁起雾。",
      "滤去冰块，将酒液倒入冰好的酒杯中。",
      "放入橄榄或扭挤柠檬皮油进行装饰。"
    ]
  },
  {
    "id": "c003",
    "name": "古典 Old Fashioned",
    "pinyin": "GuDian",
    "desc": "时间沉淀的琥珀色优雅。",
    "tags": ["浓郁", "回甘"],
    "category": "classic",
    "base": "whiskey",
    "flavor": "bitter-sweet",
    "ingredients": [
      { "name": "波本威士忌", "amount": 45, "measure": "45ml" },
      { "name": "苦精", "amount": 2, "measure": "2 dash" },
      { "name": "方糖", "amount": 0, "measure": "1块" },
      { "name": "水", "amount": 5, "measure": "少许" },
      { "name": "橙皮", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "在古典杯（Rocks Glass）中放入方糖。",
      "滴入苦精和少许水（或苏打水），捣碎方糖直至溶解。",
      "加入大冰块。",
      "倒入威士忌。",
      "搅拌约 20-30 秒，使酒液降温并适当稀释。",
      "扭挤橙皮释放香气，放入杯中装饰。"
    ]
  },
  {
    "id": "c004",
    "name": "内格罗尼 Negroni",
    "pinyin": "NeiGeLuoNi",
    "desc": "苦甜交织的意式风情。",
    "tags": ["苦甜", "草本"],
    "category": "classic",
    "base": "gin",
    "flavor": "bitter",
    "ingredients": [
      { "name": "金酒", "amount": 30, "measure": "30ml" },
      { "name": "金巴利", "amount": 30, "measure": "30ml" },
      { "name": "甜味美思", "amount": 30, "measure": "30ml" },
      { "name": "橙皮", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "在古典杯中加入大冰块。",
      "依次倒入金酒、金巴利和甜味美思。",
      "使用吧勺搅拌均匀，使酒液充分混合并降温。",
      "扭挤橙皮油喷在酒液表面，然后将橙皮放入杯中。",
      "（进阶版：也可在搅拌杯中搅拌后滤入加冰的杯子）。"
    ]
  },
  {
    "id": "c005",
    "name": "莫吉托 Mojito",
    "pinyin": "MoJiTuo",
    "desc": "古巴夏日的薄荷清风。",
    "tags": ["清爽", "酸甜"],
    "category": "classic",
    "base": "rum",
    "flavor": "refreshing",
    "ingredients": [
      { "name": "白朗姆酒", "amount": 45, "measure": "45ml" },
      { "name": "青柠汁", "amount": 20, "measure": "20ml" },
      { "name": "薄荷叶", "amount": 0, "measure": "8-10片" },
      { "name": "白砂糖", "amount": 0, "measure": "2勺" },
      { "name": "苏打水", "amount": 60, "measure": "补满" }
    ],
    "steps": [
      "在坚固的杯中放入薄荷叶、白砂糖和青柠汁。",
      "轻轻捣压薄荷叶（不要捣烂，以免产生苦味），释放香气。",
      "加入白朗姆酒，搅拌使糖溶解。",
      "加入碎冰至满杯。",
      "倒入苏打水补满。",
      "使用吧勺上下提拉搅拌，最后插上一株新鲜薄荷装饰。"
    ]
  },
  {
    "id": "c006",
    "name": "玛格丽特 Margarita",
    "pinyin": "MaGeLiTa",
    "desc": "盐边留下的微咸之吻。",
    "tags": ["酸甜", "微咸"],
    "category": "classic",
    "base": "tequila",
    "flavor": "sour",
    "ingredients": [
      { "name": "龙舌兰", "amount": 35, "measure": "35ml" },
      { "name": "君度橙酒", "amount": 20, "measure": "20ml" },
      { "name": "青柠汁", "amount": 15, "measure": "15ml" },
      { "name": "盐", "amount": 0, "measure": "适量" }
    ],
    "steps": [
      "用青柠涂抹碟形杯（Coupe Glass）杯口，蘸取一圈细盐做盐边。",
      "在雪克壶中加入冰块。",
      "倒入龙舌兰、君度橙酒和青柠汁。",
      "用力摇和（Shake）约 10-15 秒，直至雪克壶表面结霜。",
      "滤去冰块，将酒液倒入做好的盐边杯中。"
    ]
  },
  {
    "id": "c007",
    "name": "曼哈顿 Manhattan",
    "pinyin": "ManHaDun",
    "desc": "鸡尾酒王后，都会夜色。",
    "tags": ["浓烈", "香甜"],
    "category": "classic",
    "base": "whiskey",
    "flavor": "sweet",
    "ingredients": [
      { "name": "黑麦威士忌", "amount": 50, "measure": "50ml" },
      { "name": "甜味美思", "amount": 20, "measure": "20ml" },
      { "name": "苦精", "amount": 2, "measure": "2 dash" },
      { "name": "糖渍樱桃", "amount": 0, "measure": "1颗" }
    ],
    "steps": [
      "预冷碟形杯或马天尼杯。",
      "在搅拌杯中加入冰块。",
      "倒入威士忌、甜味美思和苦精。",
      "平稳搅拌约 30 秒，保持酒体丝滑。",
      "滤入冰好的酒杯中。",
      "沉入一颗糖渍樱桃装饰。"
    ]
  },
  {
    "id": "c008",
    "name": "威士忌酸 Whiskey Sour",
    "pinyin": "WeiShiJiSuan",
    "desc": "酸甜平衡的丝滑触感。",
    "tags": ["酸甜", "柔顺"],
    "category": "classic",
    "base": "whiskey",
    "flavor": "sour",
    "ingredients": [
      { "name": "波本威士忌", "amount": 45, "measure": "45ml" },
      { "name": "柠檬汁", "amount": 30, "measure": "30ml" },
      { "name": "糖浆", "amount": 15, "measure": "15ml" },
      { "name": "蛋清", "amount": 15, "measure": "15ml" },
      { "name": "苦精", "amount": 0, "measure": "3滴" }
    ],
    "steps": [
      "在雪克壶中加入威士忌、柠檬汁、糖浆和蛋清。",
      "不加冰进行干摇（Dry Shake）约 10 秒，使蛋清乳化产生泡沫。",
      "打开壶加入冰块，再次用力摇和。",
      "双重过滤（滤网+滤冰器）倒入加冰的古典杯或冰镇的碟形杯。",
      "在泡沫表面滴几滴苦精装饰并去腥。"
    ]
  },
  {
    "id": "c009",
    "name": "戴吉利 Daiquiri",
    "pinyin": "DaiJiLi",
    "desc": "海明威钟爱的纯粹酸甜。",
    "tags": ["酸甜", "平衡"],
    "category": "classic",
    "base": "rum",
    "flavor": "sour",
    "ingredients": [
      { "name": "白朗姆酒", "amount": 45, "measure": "45ml" },
      { "name": "青柠汁", "amount": 25, "measure": "25ml" },
      { "name": "糖浆", "amount": 15, "measure": "15ml" }
    ],
    "steps": [
      "预冷碟形杯。",
      "在雪克壶中加入冰块。",
      "倒入朗姆酒、青柠汁和糖浆。",
      "用力摇和直至雪克壶壁冰冷。",
      "双重过滤滤入冰好的酒杯中（防止碎冰渣影响口感）。"
    ]
  },
  {
    "id": "c010",
    "name": "血腥玛丽 Bloody Mary",
    "pinyin": "XueXingMaLi",
    "desc": "宿醉后的辛辣救赎。",
    "tags": ["咸鲜", "辛辣"],
    "category": "classic",
    "base": "vodka",
    "flavor": "savory",
    "ingredients": [
      { "name": "伏特加", "amount": 45, "measure": "45ml" },
      { "name": "番茄汁", "amount": 90, "measure": "90ml" },
      { "name": "柠檬汁", "amount": 15, "measure": "15ml" },
      { "name": "辣酱油", "amount": 2, "measure": "2 dash" },
      { "name": "辣椒仔", "amount": 2, "measure": "2 dash" },
      { "name": "盐", "amount": 0, "measure": "少许" },
      { "name": "黑胡椒", "amount": 0, "measure": "少许" },
      { "name": "西芹", "amount": 0, "measure": "1根" }
    ],
    "steps": [
      "在海波杯中加满冰块。",
      "倒入伏特加、柠檬汁、辣酱油、辣椒仔、盐和胡椒。",
      "倒入番茄汁。",
      "使用“滚动法”（Rolling）或用吧勺充分搅拌（避免剧烈摇晃导致番茄汁起泡变稀）。",
      "插入一根西芹作为装饰。"
    ]
  },
  {
    "id": "c011",
    "name": "莫斯科骡子 Moscow Mule",
    "pinyin": "MoSiKeLuoZi",
    "desc": "铜杯里的姜味冰爽。",
    "tags": ["清爽", "辛辣"],
    "category": "classic",
    "base": "vodka",
    "flavor": "refreshing",
    "ingredients": [
      { "name": "伏特加", "amount": 45, "measure": "45ml" },
      { "name": "姜汁啤酒", "amount": 120, "measure": "补满" },
      { "name": "青柠汁", "amount": 10, "measure": "10ml" },
      { "name": "青柠角", "amount": 0, "measure": "1个" }
    ],
    "steps": [
      "准备一只铜马克杯（或海波杯）并加满冰块。",
      "倒入伏特加和青柠汁。",
      "注满姜汁啤酒。",
      "轻轻搅拌混合。",
      "挤入少许青柠汁并将青柠角放入杯中装饰。"
    ]
  },
  {
    "id": "c012",
    "name": "长岛冰茶 Long Island Iced Tea",
    "pinyin": "ChangDaoBingCha",
    "desc": "披着茶香外衣的失身酒。",
    "tags": ["易饮", "高醉"],
    "category": "modern",
    "base": "mix",
    "flavor": "sweet",
    "ingredients": [
      { "name": "伏特加", "amount": 15, "measure": "15ml" },
      { "name": "朗姆酒", "amount": 15, "measure": "15ml" },
      { "name": "金酒", "amount": 15, "measure": "15ml" },
      { "name": "龙舌兰", "amount": 15, "measure": "15ml" },
      { "name": "君度橙酒", "amount": 15, "measure": "15ml" },
      { "name": "柠檬汁", "amount": 25, "measure": "25ml" },
      { "name": "糖浆", "amount": 15, "measure": "15ml" },
      { "name": "可乐", "amount": 40, "measure": "补色" }
    ],
    "steps": [
      "在海波杯中加满冰块。",
      "除可乐外，将所有烈酒、利口酒和酸甜辅料倒入杯中（或在雪克壶中摇和后倒入）。",
      "最后注入可乐，产生茶色渐变。",
      "轻轻搅拌，放入柠檬片装饰。"
    ]
  },
  {
    "id": "c013",
    "name": "大都会 Cosmopolitan",
    "pinyin": "DaDuHui",
    "desc": "都市女性的粉红时尚。",
    "tags": ["酸甜", "果香"],
    "category": "modern",
    "base": "vodka",
    "flavor": "fruity",
    "ingredients": [
      { "name": "伏特加", "amount": 40, "measure": "40ml" },
      { "name": "君度橙酒", "amount": 15, "measure": "15ml" },
      { "name": "青柠汁", "amount": 15, "measure": "15ml" },
      { "name": "蔓越莓汁", "amount": 30, "measure": "30ml" },
      { "name": "橙皮", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "预冷马天尼杯。",
      "在雪克壶中加入冰块。",
      "倒入所有液体材料。",
      "用力摇和直至壶壁结霜。",
      "滤入酒杯中。",
      "在杯口上方挤压橙皮释放香气，然后投入杯中。"
    ]
  },
  {
    "id": "c014",
    "name": "侧车 Sidecar",
    "pinyin": "CeChe",
    "desc": "干邑与橙香的完美共舞。",
    "tags": ["酸甜", "浓郁"],
    "category": "classic",
    "base": "brandy",
    "flavor": "sour",
    "ingredients": [
      { "name": "白兰地", "amount": 50, "measure": "50ml" },
      { "name": "君度橙酒", "amount": 20, "measure": "20ml" },
      { "name": "柠檬汁", "amount": 20, "measure": "20ml" },
      { "name": "白砂糖", "amount": 0, "measure": "糖边" }
    ],
    "steps": [
      "用柠檬湿润碟形杯口，蘸取白砂糖制作糖边（可选）。",
      "在雪克壶中加入冰块。",
      "倒入白兰地、君度橙酒和柠檬汁。",
      "充分摇和。",
      "滤入酒杯中。"
    ]
  },
  {
    "id": "c015",
    "name": "迈泰 Mai Tai",
    "pinyin": "MaiTai",
    "desc": "热带海岛的 Tiki 狂欢。",
    "tags": ["果香", "浓郁"],
    "category": "classic",
    "base": "rum",
    "flavor": "fruity",
    "ingredients": [
      { "name": "陈酿朗姆酒", "amount": 40, "measure": "40ml" },
      { "name": "白朗姆酒", "amount": 20, "measure": "20ml" },
      { "name": "橙皮酒", "amount": 15, "measure": "15ml" },
      { "name": "青柠汁", "amount": 15, "measure": "15ml" },
      { "name": "杏仁糖浆", "amount": 10, "measure": "10ml" },
      { "name": "薄荷叶", "amount": 0, "measure": "1株" }
    ],
    "steps": [
      "在雪克壶中加入碎冰。",
      "倒入除薄荷外的所有材料。",
      "摇和至冷却。",
      "将酒液连同碎冰一起倒入古典杯（或 Tiki 杯）中。",
      "再加满碎冰，拍醒薄荷叶装饰，营造热带丛林感。"
    ]
  },
  {
    "id": "c016",
    "name": "龙舌兰日出 Tequila Sunrise",
    "pinyin": "LongSheLanRiChu",
    "desc": "杯中升起的绚烂朝阳。",
    "tags": ["甜美", "果香"],
    "category": "modern",
    "base": "tequila",
    "flavor": "sweet",
    "ingredients": [
      { "name": "龙舌兰", "amount": 45, "measure": "45ml" },
      { "name": "橙汁", "amount": 90, "measure": "90ml" },
      { "name": "红石榴糖浆", "amount": 15, "measure": "15ml" }
    ],
    "steps": [
      "在海波杯中加满冰块。",
      "倒入龙舌兰和橙汁，搅拌均匀。",
      "沿杯壁缓慢沉入红石榴糖浆。",
      "不要搅拌，让糖浆自然沉底形成日出分层效果。",
      "可用橙片或樱桃装饰。"
    ]
  },
  {
    "id": "c017",
    "name": "琴魁 Gimlet",
    "pinyin": "QinKui",
    "desc": "雷蒙德·钱德勒的硬汉酒。",
    "tags": ["酸甜", "锐利"],
    "category": "classic",
    "base": "gin",
    "flavor": "sour",
    "ingredients": [
      { "name": "金酒", "amount": 60, "measure": "60ml" },
      { "name": "青柠汁", "amount": 30, "measure": "30ml" },
      { "name": "糖浆", "amount": 15, "measure": "15ml" },
      { "name": "青柠片", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "在雪克壶中加入冰块。",
      "倒入金酒、青柠汁和糖浆。",
      "用力摇和。",
      "滤入冰好的碟形杯或加冰的古典杯中。",
      "放入青柠片装饰。"
    ]
  },
  {
    "id": "c018",
    "name": "教父 Godfather",
    "pinyin": "JiaoFu",
    "desc": "杏仁与威士忌的甘甜博弈。",
    "tags": ["甜口", "浓烈"],
    "category": "classic",
    "base": "whiskey",
    "flavor": "sweet",
    "ingredients": [
      { "name": "苏格兰威士忌", "amount": 45, "measure": "45ml" },
      { "name": "杏仁利口酒", "amount": 15, "measure": "15ml" }
    ],
    "steps": [
      "在古典杯中加入大冰块。",
      "倒入威士忌和杏仁利口酒。",
      "轻轻搅拌混合即可（比例可根据口味调整，通常 3:1 或 2:1）。"
    ]
  },
  {
    "id": "c019",
    "name": "新加坡司令 Singapore Sling",
    "pinyin": "XinJiaPoSiLing",
    "desc": "莱佛士酒店的东方谜题。",
    "tags": ["复杂", "果香"],
    "category": "classic",
    "base": "gin",
    "flavor": "fruity",
    "ingredients": [
      { "name": "金酒", "amount": 30, "measure": "30ml" },
      { "name": "樱桃白兰地", "amount": 15, "measure": "15ml" },
      { "name": "菠萝汁", "amount": 120, "measure": "120ml" },
      { "name": "青柠汁", "amount": 15, "measure": "15ml" },
      { "name": "红石榴糖浆", "amount": 5, "measure": "5ml" },
      { "name": "苏打水", "amount": 0, "measure": "少许" }
    ],
    "steps": [
      "在雪克壶中加入冰块。",
      "倒入除苏打水外的所有材料。",
      "用力摇和产生泡沫。",
      "滤入加满冰的海波杯中。",
      "顶层补少许苏打水，用菠萝角和樱桃装饰。"
    ]
  },
  {
    "id": "c020",
    "name": "白色佳人 White Lady",
    "pinyin": "BaiSeJiaRen",
    "desc": "如丝绸般滑过的白色幽灵。",
    "tags": ["酸甜", "优雅"],
    "category": "classic",
    "base": "gin",
    "flavor": "sour",
    "ingredients": [
      { "name": "金酒", "amount": 45, "measure": "45ml" },
      { "name": "君度橙酒", "amount": 30, "measure": "30ml" },
      { "name": "柠檬汁", "amount": 20, "measure": "20ml" }
    ],
    "steps": [
      "预冷碟形杯。",
      "在雪克壶中加入冰块。",
      "倒入金酒、君度橙酒和柠檬汁。",
      "充分摇和（如想口感更绵密，可加入少许蛋清进行干摇）。",
      "滤入酒杯中，挤压柠檬皮油增香。"
    ]
  },
  {
    "id": "c021",
    "name": "萨泽拉克 Sazerac",
    "pinyin": "SaZeLaKe",
    "desc": "新奥尔良的官方药剂。",
    "tags": ["药草", "经典"],
    "category": "classic",
    "base": "whiskey",
    "flavor": "bitter-sweet",
    "ingredients": [
      { "name": "黑麦威士忌", "amount": 60, "measure": "60ml" },
      { "name": "苦艾酒", "amount": 5, "measure": "洗杯" },
      { "name": "裴肖氏苦精", "amount": 3, "measure": "3 dash" },
      { "name": "方糖", "amount": 0, "measure": "1块" },
      { "name": "水", "amount": 5, "measure": "少许" },
      { "name": "柠檬皮", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "在古典杯中加冰预冷，或放入冰箱。",
      "在另一个搅拌杯中放入方糖，滴入苦精和水捣碎。",
      "加入威士忌和冰块，搅拌冷却。",
      "倒掉古典杯中的冰块，倒入苦艾酒涮满杯壁后倒出（洗杯）。",
      "将搅拌好的酒液滤入洗过杯的古典杯中（不加冰）。",
      "扭挤柠檬皮油并丢弃（传统做法）或作为装饰。"
    ]
  },
  {
    "id": "c022",
    "name": "老广场 Vieux Carré",
    "pinyin": "LaoGuangChang",
    "desc": "威士忌与白兰地的复杂共舞。",
    "tags": ["浓烈", "复杂"],
    "category": "classic",
    "base": "mix",
    "flavor": "bitter-sweet",
    "ingredients": [
      { "name": "黑麦威士忌", "amount": 30, "measure": "30ml" },
      { "name": "白兰地", "amount": 30, "measure": "30ml" },
      { "name": "甜味美思", "amount": 30, "measure": "30ml" },
      { "name": "廊酒", "amount": 5, "measure": "5ml" },
      { "name": "裴肖氏苦精", "amount": 2, "measure": "2 dash" },
      { "name": "苦精", "amount": 2, "measure": "2 dash" }
    ],
    "steps": [
      "在古典杯中加入大冰块。",
      "依次倒入所有材料。",
      "搅拌均匀直至冷却。",
      "挤压柠檬皮油并放入杯中装饰。"
    ]
  },
  {
    "id": "c023",
    "name": "花花公子 Boulevardier",
    "pinyin": "HuaHuaGongZi",
    "desc": "内格罗尼的深沉表亲。",
    "tags": ["苦甜", "厚重"],
    "category": "classic",
    "base": "whiskey",
    "flavor": "bitter",
    "ingredients": [
      { "name": "波本威士忌", "amount": 45, "measure": "45ml" },
      { "name": "金巴利", "amount": 30, "measure": "30ml" },
      { "name": "甜味美思", "amount": 30, "measure": "30ml" },
      { "name": "橙皮", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "在搅拌杯中加入冰块。",
      "倒入威士忌、金巴利和甜味美思。",
      "搅拌约 30 秒。",
      "滤入加了大冰块的古典杯中。",
      "扭挤橙皮装饰。"
    ]
  },
  {
    "id": "c024",
    "name": "法兰西75 French 75",
    "pinyin": "FaLanXi75",
    "desc": "如75mm加农炮般的后劲。",
    "tags": ["气泡", "庆祝"],
    "category": "classic",
    "base": "gin",
    "flavor": "sour",
    "ingredients": [
      { "name": "金酒", "amount": 30, "measure": "30ml" },
      { "name": "柠檬汁", "amount": 15, "measure": "15ml" },
      { "name": "糖浆", "amount": 15, "measure": "15ml" },
      { "name": "香槟", "amount": 90, "measure": "补满" }
    ],
    "steps": [
      "在雪克壶中加入冰块，倒入金酒、柠檬汁和糖浆。",
      "摇和均匀。",
      "滤入香槟杯（Flute Glass）中。",
      "缓慢注入冰镇香槟至满。",
      "用柠檬皮卷装饰。"
    ]
  },
  {
    "id": "c025",
    "name": "航空 Aviation",
    "pinyin": "HangKong",
    "desc": "天空般的紫罗兰色泽。",
    "tags": ["花香", "颜值"],
    "category": "classic",
    "base": "gin",
    "flavor": "floral",
    "ingredients": [
      { "name": "金酒", "amount": 45, "measure": "45ml" },
      { "name": "黑樱桃利口酒", "amount": 15, "measure": "15ml" },
      { "name": "紫罗兰利口酒", "amount": 10, "measure": "10ml" },
      { "name": "柠檬汁", "amount": 15, "measure": "15ml" },
      { "name": "糖渍樱桃", "amount": 0, "measure": "1颗" }
    ],
    "steps": [
      "预冷碟形杯。",
      "在雪克壶中加入冰块。",
      "倒入所有液体材料。",
      "用力摇和。",
      "双重过滤滤入酒杯。",
      "沉入一颗樱桃装饰。"
    ]
  },
  {
    "id": "c026",
    "name": "最后一语 Last Word",
    "pinyin": "ZuiHouYiYu",
    "desc": "绿色的草本平衡艺术。",
    "tags": ["草本", "平衡"],
    "category": "classic",
    "base": "gin",
    "flavor": "herbal",
    "ingredients": [
      { "name": "金酒", "amount": 20, "measure": "20ml" },
      { "name": "绿查特酒", "amount": 20, "measure": "20ml" },
      { "name": "黑樱桃利口酒", "amount": 20, "measure": "20ml" },
      { "name": "青柠汁", "amount": 20, "measure": "20ml" }
    ],
    "steps": [
      "将所有材料按等比例（1:1:1:1）倒入加冰的雪克壶。",
      "用力摇和直至壶壁结霜。",
      "双重过滤滤入冰好的碟形杯中。",
      "通常不加装饰，或加一颗糖渍樱桃。"
    ]
  },
  {
    "id": "c027",
    "name": "亡者复活2号 Corpse Reviver #2",
    "pinyin": "WangZheFuHuo2Hao",
    "desc": "足以唤醒宿醉亡灵。",
    "tags": ["酸甜", "草本"],
    "category": "classic",
    "base": "gin",
    "flavor": "sour",
    "ingredients": [
      { "name": "金酒", "amount": 20, "measure": "20ml" },
      { "name": "君度橙酒", "amount": 20, "measure": "20ml" },
      { "name": "利莱白", "amount": 20, "measure": "20ml" },
      { "name": "柠檬汁", "amount": 20, "measure": "20ml" },
      { "name": "苦艾酒", "amount": 2, "measure": "洗杯" }
    ],
    "steps": [
      "用苦艾酒涮洗冰好的碟形杯，倒出多余液体。",
      "在雪克壶中加入冰块和其余所有材料。",
      "摇和均匀。",
      "滤入酒杯中。",
      "用橙皮卷装饰。"
    ]
  },
  {
    "id": "c028",
    "name": "三叶草俱乐部 Clover Club",
    "pinyin": "SanYeCaoJuLeBu",
    "desc": "覆盆子泡沫的绵密触感。",
    "tags": ["果香", "柔顺"],
    "category": "classic",
    "base": "gin",
    "flavor": "fruity",
    "ingredients": [
      { "name": "金酒", "amount": 45, "measure": "45ml" },
      { "name": "柠檬汁", "amount": 15, "measure": "15ml" },
      { "name": "覆盆子糖浆", "amount": 15, "measure": "15ml" },
      { "name": "蛋清", "amount": 15, "measure": "15ml" },
      { "name": "覆盆子", "amount": 0, "measure": "装饰" }
    ],
    "steps": [
      "加入所有材料至雪克壶。",
      "不加冰干摇（Dry Shake）使蛋清乳化。",
      "加入冰块再次用力摇和。",
      "双重过滤滤入碟形杯。",
      "用新鲜覆盆子穿刺装饰。"
    ]
  },
  {
    "id": "c029",
    "name": "拉莫斯金菲士 Ramos Gin Fizz",
    "pinyin": "LaMoSiJinFeiShi",
    "desc": "摇断手臂换来的云朵口感。",
    "tags": ["奶香", "费力"],
    "category": "classic",
    "base": "gin",
    "flavor": "creamy",
    "ingredients": [
      { "name": "金酒", "amount": 60, "measure": "60ml" },
      { "name": "奶油", "amount": 15, "measure": "15ml" },
      { "name": "蛋清", "amount": 15, "measure": "1个" },
      { "name": "柠檬汁", "amount": 15, "measure": "15ml" },
      { "name": "青柠汁", "amount": 15, "measure": "15ml" },
      { "name": "糖浆", "amount": 30, "measure": "30ml" },
      { "name": "橙花水", "amount": 3, "measure": "3滴" },
      { "name": "苏打水", "amount": 30, "measure": "补满" }
    ],
    "steps": [
      "除苏打水外，所有材料加入雪克壶干摇 1-2 分钟。",
      "加入冰块，继续用力摇和 2-3 分钟直至极度绵密。",
      "在海波杯中先倒入少量苏打水（防止结块）。",
      "滤入酒液，最后在顶部补足苏打水，使泡沫高出杯口。"
    ]
  },
  {
    "id": "c030",
    "name": "汤姆科林斯 Tom Collins",
    "pinyin": "TangMuKeLinSi",
    "desc": "成年人的高级柠檬水。",
    "tags": ["清爽", "夏日"],
    "category": "classic",
    "base": "gin",
    "flavor": "refreshing",
    "ingredients": [
      { "name": "老汤姆金酒", "amount": 45, "measure": "45ml" },
      { "name": "柠檬汁", "amount": 30, "measure": "30ml" },
      { "name": "糖浆", "amount": 15, "measure": "15ml" },
      { "name": "苏打水", "amount": 90, "measure": "补满" },
      { "name": "柠檬片", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "在海波杯中加满冰块。",
      "倒入金酒、柠檬汁和糖浆。",
      "搅拌均匀。",
      "注满苏打水。",
      "放入柠檬片和糖渍樱桃装饰。"
    ]
  },
  {
    "id": "c031",
    "name": "薄荷朱利普 Mint Julep",
    "pinyin": "BoHeZhuLiPu",
    "desc": "银杯里盛满的碎冰与薄荷。",
    "tags": ["冰爽", "赛马"],
    "category": "classic",
    "base": "whiskey",
    "flavor": "refreshing",
    "ingredients": [
      { "name": "波本威士忌", "amount": 60, "measure": "60ml" },
      { "name": "薄荷叶", "amount": 10, "measure": "10-12片" },
      { "name": "糖浆", "amount": 10, "measure": "10ml" },
      { "name": "碎冰", "amount": 0, "measure": "满杯" }
    ],
    "steps": [
      "在银杯（Julep Cup）或岩石杯中放入薄荷叶和糖浆。",
      "轻轻捣压薄荷叶，使其释放香气但不要捣烂。",
      "加入波本威士忌。",
      "填满碎冰。",
      "快速搅拌至杯壁结霜。",
      "堆成圆顶状的碎冰，插上丰盛的薄荷枝装饰。"
    ]
  },
  {
    "id": "c032",
    "name": "浓缩咖啡马天尼 Espresso Martini",
    "pinyin": "NongSuoKaFeiMaTianNi",
    "desc": "让人清醒，也让人微醺。",
    "tags": ["咖啡", "提神"],
    "category": "modern",
    "base": "vodka",
    "flavor": "bitter-sweet",
    "ingredients": [
      { "name": "伏特加", "amount": 40, "measure": "40ml" },
      { "name": "咖啡利口酒", "amount": 20, "measure": "20ml" },
      { "name": "浓缩咖啡", "amount": 30, "measure": "30ml" },
      { "name": "糖浆", "amount": 5, "measure": "5ml" },
      { "name": "咖啡豆", "amount": 0, "measure": "3颗" }
    ],
    "steps": [
      "萃取一份新鲜的浓缩咖啡（Espresso）。",
      "在雪克壶中加入大量冰块。",
      "倒入所有液体材料（热咖啡最后倒）。",
      "大力摇和（Hard Shake）以产生丰富的泡沫层。",
      "双重过滤滤入冰冻的马天尼杯。",
      "在泡沫上摆放 3 颗咖啡豆装饰（象征健康、财富和幸福）。"
    ]
  },
  {
    "id": "c033",
    "name": "白俄罗斯 White Russian",
    "pinyin": "BaiELeSi",
    "desc": "督爷（The Dude）的最爱。",
    "tags": ["甜美", "奶香"],
    "category": "modern",
    "base": "vodka",
    "flavor": "creamy",
    "ingredients": [
      { "name": "伏特加", "amount": 40, "measure": "40ml" },
      { "name": "咖啡利口酒", "amount": 20, "measure": "20ml" },
      { "name": "鲜奶油", "amount": 30, "measure": "30ml" }
    ],
    "steps": [
      "在古典杯中加满冰块。",
      "倒入伏特加和咖啡利口酒，搅拌均匀。",
      "缓慢将鲜奶油倒在冰块上（或用勺背引流漂浮在表面）。",
      "可以直接饮用感受分层，或搅拌后饮用。"
    ]
  },
  {
    "id": "c034",
    "name": "绿色蚱蜢 Grasshopper",
    "pinyin": "LvSeZhaMeng",
    "desc": "液态的薄荷巧克力冰淇淋。",
    "tags": ["甜点", "薄荷"],
    "category": "classic",
    "base": "mix",
    "flavor": "sweet",
    "ingredients": [
      { "name": "薄荷利口酒", "amount": 30, "measure": "30ml" },
      { "name": "白可可利口酒", "amount": 30, "measure": "30ml" },
      { "name": "稀奶油", "amount": 30, "measure": "30ml" },
      { "name": "薄荷叶", "amount": 0, "measure": "装饰" }
    ],
    "steps": [
      "在雪克壶中加入冰块。",
      "倒入所有材料（1:1:1 比例）。",
      "用力摇和。",
      "滤入冰好的碟形杯或马天尼杯中。",
      "可用薄荷叶或巧克力碎装饰。"
    ]
  },
  {
    "id": "c035",
    "name": "亚历山大 Alexander",
    "pinyin": "YaLiShanDa",
    "desc": "餐后的一抹顺滑甜美。",
    "tags": ["甜点", "浓郁"],
    "category": "classic",
    "base": "brandy",
    "flavor": "sweet",
    "ingredients": [
      { "name": "白兰地", "amount": 30, "measure": "30ml" },
      { "name": "棕可可利口酒", "amount": 30, "measure": "30ml" },
      { "name": "稀奶油", "amount": 30, "measure": "30ml" },
      { "name": "肉豆蔻粉", "amount": 0, "measure": "少许" }
    ],
    "steps": [
      "在雪克壶中加入冰块。",
      "倒入白兰地、可可利口酒和稀奶油。",
      "充分摇和。",
      "滤入冰好的酒杯中。",
      "撒上少许肉豆蔻粉增香。"
    ]
  },
  {
    "id": "c036",
    "name": "皮斯科酸 Pisco Sour",
    "pinyin": "PiSiKeSuan",
    "desc": "秘鲁国宝，酸度明亮。",
    "tags": ["异域", "酸爽"],
    "category": "classic",
    "base": "brandy",
    "flavor": "sour",
    "ingredients": [
      { "name": "皮斯科", "amount": 60, "measure": "60ml" },
      { "name": "青柠汁", "amount": 30, "measure": "30ml" },
      { "name": "糖浆", "amount": 20, "measure": "20ml" },
      { "name": "蛋清", "amount": 15, "measure": "15ml" },
      { "name": "苦精", "amount": 3, "measure": "3滴" }
    ],
    "steps": [
      "将除苦精外的所有材料加入雪克壶。",
      "干摇（Dry Shake）使蛋清发泡。",
      "加冰用力摇和。",
      "滤入冰好的酒杯（通常是酸酒杯或碟形杯）。",
      "在泡沫表面滴 3 滴苦精装饰。"
    ]
  },
  {
    "id": "c037",
    "name": "凯匹林纳 Caipirinha",
    "pinyin": "KaiPiLinNa",
    "desc": "巴西乡间的粗犷青柠味。",
    "tags": ["清爽", "直接"],
    "category": "classic",
    "base": "rum",
    "flavor": "sour",
    "ingredients": [
      { "name": "卡夏萨", "amount": 60, "measure": "60ml" },
      { "name": "青柠", "amount": 40, "measure": "半个" },
      { "name": "白砂糖", "amount": 15, "measure": "2勺" }
    ],
    "steps": [
      "将青柠切成小块，放入古典杯中。",
      "加入白砂糖，用力捣压出汁液并与糖混合。",
      "加入碎冰至满杯。",
      "倒入卡夏萨（Cachaça）。",
      "充分搅拌均匀即可。"
    ]
  },
  {
    "id": "c038",
    "name": "月黑风高 Dark 'n' Stormy",
    "pinyin": "YueHeiFengGao",
    "desc": "百慕大风暴前的宁静。",
    "tags": ["辛辣", "分层"],
    "category": "modern",
    "base": "rum",
    "flavor": "spicy",
    "ingredients": [
      { "name": "黑朗姆酒", "amount": 60, "measure": "60ml" },
      { "name": "姜汁啤酒", "amount": 100, "measure": "补满" },
      { "name": "青柠汁", "amount": 10, "measure": "10ml" },
      { "name": "青柠角", "amount": 0, "measure": "1个" }
    ],
    "steps": [
      "在海波杯中加满冰块。",
      "先倒入姜汁啤酒和青柠汁。",
      "缓慢将黑朗姆酒漂浮在顶层，形成深色风暴云层效果。",
      "用青柠角装饰，饮用前搅拌。"
    ]
  },
  {
    "id": "c039",
    "name": "帕洛玛 Paloma",
    "pinyin": "PaLuoMa",
    "desc": "墨西哥人其实更爱喝这个。",
    "tags": ["柚子", "气泡"],
    "category": "modern",
    "base": "tequila",
    "flavor": "refreshing",
    "ingredients": [
      { "name": "龙舌兰", "amount": 45, "measure": "45ml" },
      { "name": "西柚汽水", "amount": 120, "measure": "补满" },
      { "name": "青柠汁", "amount": 10, "measure": "10ml" },
      { "name": "盐", "amount": 0, "measure": "盐边" }
    ],
    "steps": [
      "用青柠湿润海波杯口，做半圈盐边。",
      "加满冰块。",
      "倒入龙舌兰和青柠汁。",
      "注满西柚汽水（如无汽水，可用鲜榨西柚汁+苏打水+糖浆代替）。",
      "轻轻提拉搅拌。"
    ]
  },
  {
    "id": "c040",
    "name": "自由古巴 Cuba Libre",
    "pinyin": "ZiYouGuBa",
    "desc": "不仅仅是朗姆可乐。",
    "tags": ["简单", "快乐"],
    "category": "classic",
    "base": "rum",
    "flavor": "sweet",
    "ingredients": [
      { "name": "白朗姆酒", "amount": 50, "measure": "50ml" },
      { "name": "可乐", "amount": 120, "measure": "补满" },
      { "name": "青柠汁", "amount": 10, "measure": "10ml" },
      { "name": "青柠角", "amount": 0, "measure": "1个" }
    ],
    "steps": [
      "在海波杯中加满冰块。",
      "挤入青柠汁，并将青柠角投入杯中（这是它区别于朗姆可乐的关键）。",
      "倒入朗姆酒。",
      "注满可乐。",
      "轻轻搅拌。"
    ]
  },
  {
    "id": "c041",
    "name": "阿佩罗橙光 Aperol Spritz",
    "pinyin": "APeiLuoChengGuang",
    "desc": "意大利广场的落日余晖。",
    "tags": ["开胃", "低度"],
    "category": "modern",
    "base": "mix",
    "flavor": "bitter-sweet",
    "ingredients": [
      { "name": "阿佩罗", "amount": 60, "measure": "60ml" },
      { "name": "普罗塞克", "amount": 90, "measure": "90ml" },
      { "name": "苏打水", "amount": 30, "measure": "30ml" },
      { "name": "橙片", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "在红酒杯（或大肚杯）中加满冰块。",
      "倒入普罗塞克起泡酒。",
      "倒入阿佩罗（Aperol）。",
      "加入少许苏打水。",
      "轻轻搅拌混合，放入橙片装饰。（经典的 3:2:1 比例：3份起泡酒，2份阿佩罗，1份苏打水）。"
    ]
  },
  {
    "id": "c042",
    "name": "贝利尼 Bellini",
    "pinyin": "BeiLiNi",
    "desc": "白桃与气泡的纯粹欢愉。",
    "tags": ["果香", "早午餐"],
    "category": "classic",
    "base": "mix",
    "flavor": "fruity",
    "ingredients": [
      { "name": "桃子果泥", "amount": 45, "measure": "45ml" },
      { "name": "普罗塞克", "amount": 90, "measure": "90ml" }
    ],
    "steps": [
      "在香槟杯中先倒入冷藏的白桃果泥。",
      "缓慢注入冰镇普罗塞克（Prosecco），防止气泡溢出。",
      "用吧勺轻轻提拉搅拌均匀即可。"
    ]
  },
  {
    "id": "c043",
    "name": "皇家基尔 Kir Royale",
    "pinyin": "HuangJiaJiEr",
    "desc": "黑加仑亲吻过的香槟。",
    "tags": ["优雅", "仪式感"],
    "category": "classic",
    "base": "mix",
    "flavor": "sweet",
    "ingredients": [
      { "name": "黑加仑利口酒", "amount": 15, "measure": "15ml" },
      { "name": "香槟", "amount": 120, "measure": "补满" }
    ],
    "steps": [
      "在香槟杯底部倒入黑加仑利口酒（Crème de Cassis）。",
      "倾斜杯身，缓慢注入冰镇香槟。",
      "通常不需要搅拌，让气泡自然混合颜色。"
    ]
  },
  {
    "id": "c044",
    "name": "盘尼西林 Penicillin",
    "pinyin": "PanNiXiLin",
    "desc": "烟熏与生姜的灵魂解药。",
    "tags": ["烟熏", "辛辣"],
    "category": "modern",
    "base": "whiskey",
    "flavor": "spicy",
    "ingredients": [
      { "name": "苏格兰威士忌", "amount": 50, "measure": "50ml" },
      { "name": "柠檬汁", "amount": 20, "measure": "20ml" },
      { "name": "蜂蜜姜汁糖浆", "amount": 20, "measure": "20ml" },
      { "name": "泥煤威士忌", "amount": 7, "measure": "漂浮" },
      { "name": "糖渍姜片", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "在雪克壶中加入除泥煤威士忌外的所有材料。",
      "加冰摇和均匀。",
      "滤入加了大冰块的古典杯中。",
      "用吧勺背面引流，将泥煤威士忌（如 Laphroaig）漂浮在酒液表面。",
      "放上糖渍姜片装饰。"
    ]
  },
  {
    "id": "c045",
    "name": "纸飞机 Paper Plane",
    "pinyin": "ZhiFeiJi",
    "desc": "现代经典，苦甜的飞行。",
    "tags": ["平衡", "现代"],
    "category": "modern",
    "base": "whiskey",
    "flavor": "bitter-sweet",
    "ingredients": [
      { "name": "波本威士忌", "amount": 20, "measure": "20ml" },
      { "name": "阿佩罗", "amount": 20, "measure": "20ml" },
      { "name": "阿玛罗", "amount": 20, "measure": "20ml" },
      { "name": "柠檬汁", "amount": 20, "measure": "20ml" }
    ],
    "steps": [
      "所有材料按等比例（1:1:1:1）加入雪克壶。",
      "加冰用力摇和。",
      "双重过滤滤入冰好的碟形杯中。",
      "折一个小纸飞机作为装饰（可选）。"
    ]
  },
  {
    "id": "c046",
    "name": "荆棘 Bramble",
    "pinyin": "JingJi",
    "desc": "碎冰上晕开的黑莓色。",
    "tags": ["果香", "颜值"],
    "category": "modern",
    "base": "gin",
    "flavor": "fruity",
    "ingredients": [
      { "name": "金酒", "amount": 45, "measure": "45ml" },
      { "name": "柠檬汁", "amount": 25, "measure": "25ml" },
      { "name": "糖浆", "amount": 15, "measure": "15ml" },
      { "name": "黑莓利口酒", "amount": 15, "measure": "15ml" },
      { "name": "黑莓", "amount": 0, "measure": "2颗" }
    ],
    "steps": [
      "在古典杯中加满碎冰。",
      "在雪克壶中摇和金酒、柠檬汁和糖浆，滤入杯中。",
      "沿杯壁缓慢淋入黑莓利口酒（Crème de Mûre），使其渗透碎冰形成大理石纹路。",
      "用黑莓和柠檬片装饰。"
    ]
  },
  {
    "id": "c047",
    "name": "韦斯珀 Vesper",
    "pinyin": "WeiSiPo",
    "desc": "邦德发明，摇匀不要搅拌。",
    "tags": ["烈酒", "电影"],
    "category": "modern",
    "base": "mix",
    "flavor": "dry",
    "ingredients": [
      { "name": "金酒", "amount": 45, "measure": "45ml" },
      { "name": "伏特加", "amount": 15, "measure": "15ml" },
      { "name": "利莱白", "amount": 10, "measure": "10ml" },
      { "name": "柠檬皮", "amount": 0, "measure": "1长条" }
    ],
    "steps": [
      "在雪克壶中加入大冰块。",
      "倒入所有酒液。",
      "用力摇和直至非常冰冷（虽然传统马天尼是搅拌，但邦德要求摇和）。",
      "滤入香槟碟形杯（Champagne Goblet）。",
      "放入一条长长的柠檬皮卷。"
    ]
  },
  {
    "id": "c048",
    "name": "锈钉 Rusty Nail",
    "pinyin": "XiuDing",
    "desc": "蜂蜜与烟熏的缓慢交融。",
    "tags": ["老派", "简单"],
    "category": "classic",
    "base": "whiskey",
    "flavor": "sweet",
    "ingredients": [
      { "name": "苏格兰威士忌", "amount": 45, "measure": "45ml" },
      { "name": "蜂蜜威士忌利口酒", "amount": 25, "measure": "25ml" }
    ],
    "steps": [
      "在古典杯中加入大冰块。",
      "倒入苏打兰威士忌和蜂蜜威士忌利口酒（Drambuie）。",
      "轻轻搅拌混合。",
      "通常不加装饰，或加一片柠檬皮。"
    ]
  },
  {
    "id": "c049",
    "name": "罗伯罗伊 Rob Roy",
    "pinyin": "LuoBoLuoYi",
    "desc": "换了苏格兰芯的曼哈顿。",
    "tags": ["浓郁", "麦芽"],
    "category": "classic",
    "base": "whiskey",
    "flavor": "sweet",
    "ingredients": [
      { "name": "苏格兰威士忌", "amount": 50, "measure": "50ml" },
      { "name": "甜味美思", "amount": 20, "measure": "20ml" },
      { "name": "苦精", "amount": 2, "measure": "2 dash" },
      { "name": "糖渍樱桃", "amount": 0, "measure": "1颗" }
    ],
    "steps": [
      "预冷酒杯。",
      "在搅拌杯中加冰，倒入威士忌、甜味美思和苦精。",
      "搅拌冷却。",
      "滤入冰好的马天尼杯或碟形杯。",
      "沉入一颗樱桃装饰。"
    ]
  },
  {
    "id": "c050",
    "name": "马丁内斯 Martinez",
    "pinyin": "MaDingNeiSi",
    "desc": "马天尼失散多年的祖先。",
    "tags": ["复古", "甜美"],
    "category": "classic",
    "base": "gin",
    "flavor": "sweet",
    "ingredients": [
      { "name": "老汤姆金酒", "amount": 45, "measure": "45ml" },
      { "name": "甜味美思", "amount": 45, "measure": "45ml" },
      { "name": "黑樱桃利口酒", "amount": 5, "measure": "5ml" },
      { "name": "苦精", "amount": 2, "measure": "2 dash" },
      { "name": "橙皮", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "在搅拌杯中加入冰块。",
      "倒入所有液体材料。",
      "搅拌均匀。",
      "滤入冰好的酒杯。",
      "扭挤橙皮装饰。"
    ]
  },
  {
    "id": "c051",
    "name": "僵尸 Zombie",
    "pinyin": "JiangShi",
    "desc": "每人限购两杯的烈性警告。",
    "tags": ["Tiki", "极烈"],
    "category": "classic",
    "base": "rum",
    "flavor": "fruity",
    "ingredients": [
      { "name": "陈酿朗姆酒", "amount": 30, "measure": "30ml" },
      { "name": "黑朗姆酒", "amount": 30, "measure": "30ml" },
      { "name": "高度朗姆酒", "amount": 15, "measure": "15ml" },
      { "name": "青柠汁", "amount": 20, "measure": "20ml" },
      { "name": "菠萝汁", "amount": 20, "measure": "20ml" },
      { "name": "百香果糖浆", "amount": 15, "measure": "15ml" },
      { "name": "苦精", "amount": 2, "measure": "2 dash" },
      { "name": "薄荷叶", "amount": 0, "measure": "1株" }
    ],
    "steps": [
      "在雪克壶中加入大量碎冰。",
      "除高度朗姆酒（151）外，倒入所有材料。",
      "用力摇和。",
      "连冰倒入 Tiki 杯或大号海波杯中，再加满碎冰。",
      "将高度朗姆酒漂浮在顶层（可选点火，需注意安全）。",
      "插上薄荷枝和水果装饰。"
    ]
  },
  {
    "id": "c052",
    "name": "丛林鸟 Jungle Bird",
    "pinyin": "CongLinNiao",
    "desc": "当金巴利遇上热带风情。",
    "tags": ["Tiki", "苦甜"],
    "category": "modern",
    "base": "rum",
    "flavor": "bitter-sweet",
    "ingredients": [
      { "name": "黑朗姆酒", "amount": 45, "measure": "45ml" },
      { "name": "金巴利", "amount": 20, "measure": "20ml" },
      { "name": "菠萝汁", "amount": 45, "measure": "45ml" },
      { "name": "青柠汁", "amount": 15, "measure": "15ml" },
      { "name": "糖浆", "amount": 15, "measure": "15ml" },
      { "name": "菠萝叶", "amount": 0, "measure": "2片" }
    ],
    "steps": [
      "在雪克壶中加入冰块。",
      "倒入所有液体材料。",
      "用力摇和。",
      "滤入加满碎冰的古典杯或 Tiki 杯中。",
      "用菠萝叶和菠萝角装饰，模仿鸟的形状。"
    ]
  },
  {
    "id": "c053",
    "name": "椰林飘香 Piña Colada",
    "pinyin": "YeLinPiaoXiang",
    "desc": "如果你喜欢在雨中漫步。",
    "tags": ["奶香", "度假"],
    "category": "modern",
    "base": "rum",
    "flavor": "creamy",
    "ingredients": [
      { "name": "白朗姆酒", "amount": 60, "measure": "60ml" },
      { "name": "椰浆", "amount": 30, "measure": "30ml" },
      { "name": "菠萝汁", "amount": 90, "measure": "90ml" },
      { "name": "菠萝角", "amount": 0, "measure": "1块" }
    ],
    "steps": [
      "方法一（摇和）：雪克壶加冰，倒入材料摇匀，滤入加满碎冰的飓风杯。",
      "方法二（冰沙）：将材料与一杯碎冰放入搅拌机，打成绵密冰沙状。",
      "倒入飓风杯。",
      "用菠萝角和樱桃装饰。"
    ]
  },
  {
    "id": "c054",
    "name": "飓风 Hurricane",
    "pinyin": "JuFeng",
    "desc": "新奥尔良的红色风暴。",
    "tags": ["果味", "派对"],
    "category": "classic",
    "base": "rum",
    "flavor": "fruity",
    "ingredients": [
      { "name": "黑朗姆酒", "amount": 60, "measure": "60ml" },
      { "name": "白朗姆酒", "amount": 60, "measure": "60ml" },
      { "name": "百香果糖浆", "amount": 30, "measure": "30ml" },
      { "name": "柠檬汁", "amount": 30, "measure": "30ml" },
      { "name": "橙汁", "amount": 30, "measure": "30ml" },
      { "name": "红石榴糖浆", "amount": 15, "measure": "15ml" }
    ],
    "steps": [
      "在雪克壶中加入冰块。",
      "倒入所有材料。",
      "用力摇和。",
      "滤入加满冰块的飓风杯中。",
      "用橙片和樱桃装饰。"
    ]
  },
  {
    "id": "c055",
    "name": "蜜蜂之膝 Bee's Knees",
    "pinyin": "MiFengZhiXi",
    "desc": "禁酒令时期的甜蜜伪装。",
    "tags": ["蜂蜜", "简单"],
    "category": "classic",
    "base": "gin",
    "flavor": "sweet",
    "ingredients": [
      { "name": "金酒", "amount": 60, "measure": "60ml" },
      { "name": "柠檬汁", "amount": 25, "measure": "25ml" },
      { "name": "蜂蜜糖浆", "amount": 20, "measure": "20ml" },
      { "name": "柠檬皮", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "提前用 1:1 的热水和蜂蜜制作蜂蜜糖浆并冷却。",
      "在雪克壶中加入冰块。",
      "倒入金酒、柠檬汁和蜂蜜糖浆。",
      "用力摇和。",
      "滤入冰好的碟形杯，扭挤柠檬皮装饰。"
    ]
  },
  {
    "id": "c056",
    "name": "南方 Southside",
    "pinyin": "NanFang",
    "desc": "阿尔·卡彭最爱的金酒特饮。",
    "tags": ["薄荷", "清爽"],
    "category": "classic",
    "base": "gin",
    "flavor": "refreshing",
    "ingredients": [
      { "name": "金酒", "amount": 60, "measure": "60ml" },
      { "name": "青柠汁", "amount": 30, "measure": "30ml" },
      { "name": "糖浆", "amount": 15, "measure": "15ml" },
      { "name": "薄荷叶", "amount": 6, "measure": "6-8片" }
    ],
    "steps": [
      "在雪克壶中放入薄荷叶和糖浆。",
      "轻轻捣压。",
      "加入金酒、青柠汁和冰块。",
      "用力摇和。",
      "双重过滤滤入冰好的马天尼杯或碟形杯（防止碎叶渣残留）。",
      "拍醒一片薄荷叶漂浮装饰。"
    ]
  },
  {
    "id": "c057",
    "name": "美国佬 Americano",
    "pinyin": "MeiGuoLao",
    "desc": "内格罗尼的父亲，更轻盈。",
    "tags": ["气泡", "苦甜"],
    "category": "classic",
    "base": "mix",
    "flavor": "bitter",
    "ingredients": [
      { "name": "金巴利", "amount": 30, "measure": "30ml" },
      { "name": "甜味美思", "amount": 30, "measure": "30ml" },
      { "name": "苏打水", "amount": 60, "measure": "补满" },
      { "name": "橙片", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "在海波杯或古典杯中加满冰块。",
      "倒入金巴利和甜味美思。",
      "注满苏打水。",
      "轻轻搅拌混合。",
      "放入橙片装饰。"
    ]
  },
  {
    "id": "c058",
    "name": "竹子 Bamboo",
    "pinyin": "ZhuZi",
    "desc": "雪莉酒与味美思的低度优雅。",
    "tags": ["低度", "干型"],
    "category": "classic",
    "base": "mix",
    "flavor": "dry",
    "ingredients": [
      { "name": "干雪莉酒", "amount": 45, "measure": "45ml" },
      { "name": "干味美思", "amount": 45, "measure": "45ml" },
      { "name": "橙味苦精", "amount": 2, "measure": "2 dash" },
      { "name": "苦精", "amount": 1, "measure": "1 dash" },
      { "name": "柠檬皮", "amount": 0, "measure": "1片" }
    ],
    "steps": [
      "在搅拌杯中加入冰块。",
      "倒入雪莉酒、干味美思和苦精。",
      "搅拌冷却。",
      "滤入冰好的酒杯。",
      "扭挤柠檬皮装饰。"
    ]
  },
  {
    "id": "c059",
    "name": "含羞草 Mimosa",
    "pinyin": "HanXiuCao",
    "desc": "没有它，早午餐就不存在。",
    "tags": ["简单", "早午餐"],
    "category": "classic",
    "base": "mix",
    "flavor": "fruity",
    "ingredients": [
      { "name": "香槟", "amount": 75, "measure": "75ml" },
      { "name": "橙汁", "amount": 75, "measure": "75ml" }
    ],
    "steps": [
      "确保橙汁和香槟都已充分冷藏。",
      "在香槟杯中先倒入橙汁。",
      "缓慢注入香槟至满。",
      "无需搅拌（或极轻微提拉），即可饮用。"
    ]
  },
  {
    "id": "c060",
    "name": "B-52轰炸机 B-52",
    "pinyin": "B52",
    "desc": "小心烫嘴的分层艺术。",
    "tags": ["分层", "短饮"],
    "category": "modern",
    "base": "mix",
    "flavor": "sweet",
    "ingredients": [
      { "name": "咖啡利口酒", "amount": 15, "measure": "1/3杯" },
      { "name": "百利甜", "amount": 15, "measure": "1/3杯" },
      { "name": "橙皮酒", "amount": 15, "measure": "1/3杯" }
    ],
    "steps": [
      "使用子弹杯（Shot Glass）。",
      "先倒入底层的咖啡利口酒。",
      "将吧勺背面对准杯壁或液面，极其缓慢地引流倒入百利甜，使其漂浮。",
      "同样方法，缓慢倒入顶层的橙皮酒（Grand Marnier）。",
      "点火饮用（需用吸管快速吸入）或直接一口闷。"
    ]
  },
  {
    "id": "c061",
    "name": "蓝色泻湖 Blue Lagoon",
    "pinyin": "LanSeXieHu",
    "desc": "梦幻般的湛蓝海域。",
    "tags": ["视觉", "清爽"],
    "category": "modern",
    "base": "vodka",
    "flavor": "sweet",
    "ingredients": [
      { "name": "伏特加", "amount": 30, "measure": "30ml" },
      { "name": "蓝橙力娇酒", "amount": 30, "measure": "30ml" },
      { "name": "柠檬汁", "amount": 15, "measure": "15ml" },
      { "name": "雪碧", "amount": 90, "measure": "补满" }
    ],
    "steps": [
      "在海波杯或飓风杯中加满冰块。",
      "倒入伏特加、蓝橙酒和柠檬汁。",
      "注满雪碧（或苏打水加糖浆）。",
      "轻轻搅拌产生渐变或全蓝效果。",
      "用柠檬片或樱桃装饰。"
    ]
  },
  {
    "id": "c062",
    "name": "性感海滩 Sex on the Beach",
    "pinyin": "XingGanHaiTan",
    "desc": "假日海滩的暧昧果香。",
    "tags": ["果香", "派对"],
    "category": "modern",
    "base": "vodka",
    "flavor": "fruity",
    "ingredients": [
      { "name": "伏特加", "amount": 40, "measure": "40ml" },
      { "name": "桃子利口酒", "amount": 20, "measure": "20ml" },
      { "name": "橙汁", "amount": 40, "measure": "40ml" },
      { "name": "蔓越莓汁", "amount": 40, "measure": "40ml" }
    ],
    "steps": [
      "在海波杯中加满冰块。",
      "倒入所有材料。",
      "搅拌均匀。",
      "（也可以分层倒入：先倒伏特加、桃子酒和橙汁，最后浮上蔓越莓汁）。",
      "用橙片装饰。"
    ]
  },
  {
    "id": "c063",
    "name": "黑俄罗斯 Black Russian",
    "pinyin": "HeiELeSi",
    "desc": "咖啡与伏特加的深沉独白。",
    "tags": ["浓烈", "甜口"],
    "category": "modern",
    "base": "vodka",
    "flavor": "sweet",
    "ingredients": [
      { "name": "伏特加", "amount": 50, "measure": "50ml" },
      { "name": "咖啡利口酒", "amount": 20, "measure": "20ml" }
    ],
    "steps": [
      "在古典杯中加入大冰块。",
      "倒入伏特加和咖啡利口酒。",
      "充分搅拌冷却。",
      "通常不加装饰。"
    ]
  },
  {
    "id": "c064",
    "name": "杏仁酸酒 Amaretto Sour",
    "pinyin": "XingRenSuanJiu",
    "desc": "像液态的杏仁豆腐。",
    "tags": ["酸甜", "香气"],
    "category": "modern",
    "base": "liqueur",
    "flavor": "sour",
    "ingredients": [
      { "name": "杏仁利口酒", "amount": 45, "measure": "45ml" },
      { "name": "波本威士忌", "amount": 15, "measure": "15ml" },
      { "name": "柠檬汁", "amount": 30, "measure": "30ml" },
      { "name": "糖浆", "amount": 10, "measure": "10ml" },
      { "name": "蛋清", "amount": 15, "measure": "15ml" }
    ],
    "steps": [
      "将所有材料加入雪克壶（加少许波本能增加酒体厚度，不加亦可）。",
      "干摇（不加冰）使蛋清乳化。",
      "加冰用力摇和。",
      "滤入加冰的古典杯。",
      "用糖渍樱桃和柠檬皮装饰。"
    ]
  },
  {
    "id": "c065",
    "name": "脏马天尼 Dirty Martini",
    "pinyin": "ZangMaTianNi",
    "desc": "橄榄爱好者的终极归宿。",
    "tags": ["咸鲜", "重口"],
    "category": "classic",
    "base": "gin",
    "flavor": "savory",
    "ingredients": [
      { "name": "金酒", "amount": 60, "measure": "60ml" },
      { "name": "干味美思", "amount": 10, "measure": "10ml" },
      { "name": "橄榄卤汁", "amount": 10, "measure": "10ml" },
      { "name": "橄榄", "amount": 0, "measure": "3颗" }
    ],
    "steps": [
      "在搅拌杯中加入冰块。",
      "倒入金酒、干味美思和橄榄罐头里的卤汁（Brine）。",
      "搅拌冷却。",
      "滤入冰好的马天尼杯。",
      "用牙签串上 1-3 颗橄榄放入杯中。"
    ]
  },
  {
    "id": "c066",
    "name": "吉普森 Gibson",
    "pinyin": "JiPuSen",
    "desc": "用珍珠洋葱点睛的马天尼。",
    "tags": ["干烈", "经典"],
    "category": "classic",
    "base": "gin",
    "flavor": "dry",
    "ingredients": [
      { "name": "金酒", "amount": 60, "measure": "60ml" },
      { "name": "干味美思", "amount": 10, "measure": "10ml" },
      { "name": "珍珠洋葱", "amount": 0, "measure": "1颗" }
    ],
    "steps": [
      "在搅拌杯中加入冰块。",
      "倒入金酒和干味美思。",
      "搅拌冷却。",
      "滤入冰好的马天尼杯。",
      "沉入一颗腌渍珍珠洋葱（Cocktail Onion）。"
    ]
  },
  {
    "id": "c067",
    "name": "敢死队 Kamikaze",
    "pinyin": "GanSiDui",
    "desc": "一口闷下的酸爽冲击。",
    "tags": ["派对", "短饮"],
    "category": "modern",
    "base": "vodka",
    "flavor": "sour",
    "ingredients": [
      { "name": "伏特加", "amount": 30, "measure": "30ml" },
      { "name": "君度橙酒", "amount": 30, "measure": "30ml" },
      { "name": "青柠汁", "amount": 30, "measure": "30ml" }
    ],
    "steps": [
      "在雪克壶中加入冰块。",
      "倒入所有材料（1:1:1 比例）。",
      "用力摇和。",
      "滤入子弹杯（Shot）作为一口饮，或滤入马天尼杯作为鸡尾酒饮用。",
      "用青柠角装饰。"
    ]
  },
  {
    "id": "c068",
    "name": "爱尔兰咖啡 Irish Coffee",
    "pinyin": "AiErLanKaFei",
    "desc": "温暖身心的完美热饮。",
    "tags": ["热饮", "咖啡"],
    "category": "classic",
    "base": "whiskey",
    "flavor": "sweet",
    "ingredients": [
      { "name": "爱尔兰威士忌", "amount": 40, "measure": "40ml" },
      { "name": "热咖啡", "amount": 120, "measure": "120ml" },
      { "name": "黄糖", "amount": 0, "measure": "2勺" },
      { "name": "鲜奶油", "amount": 30, "measure": "30ml" }
    ],
    "steps": [
      "用热水预热耐热玻璃杯。",
      "倒掉热水，加入热咖啡和黄糖，搅拌至糖溶解。",
      "加入威士忌。",
      "将轻度打发的鲜奶油（流动状）沿勺背缓慢铺在咖啡表面。",
      "不要搅拌，透过冷奶油喝热咖啡。"
    ]
  },
  {
    "id": "c069",
    "name": "热托迪 Hot Toddy",
    "pinyin": "ReTuoDi",
    "desc": "冬日里的治愈良方。",
    "tags": ["热饮", "养生"],
    "category": "classic",
    "base": "whiskey",
    "flavor": "sweet",
    "ingredients": [
      { "name": "威士忌", "amount": 45, "measure": "45ml" },
      { "name": "蜂蜜", "amount": 20, "measure": "20ml" },
      { "name": "柠檬汁", "amount": 15, "measure": "15ml" },
      { "name": "热水", "amount": 120, "measure": "补满" },
      { "name": "肉桂棒", "amount": 0, "measure": "1根" }
    ],
    "steps": [
      "在耐热杯中加入蜂蜜、柠檬汁和威士忌。",
      "冲入热水，搅拌均匀。",
      "放入肉桂棒、丁香或柠檬片装饰并增香。",
      "（基酒也可用白兰地或朗姆酒）。"
    ]
  },
  {
    "id": "c070",
    "name": "桑格利亚 Sangria",
    "pinyin": "SangGeLiYa",
    "desc": "西班牙国酒，水果狂欢。",
    "tags": ["红酒", "分享"],
    "category": "modern",
    "base": "wine",
    "flavor": "fruity",
    "ingredients": [
      { "name": "红葡萄酒", "amount": 90, "measure": "90ml" },
      { "name": "白兰地", "amount": 15, "measure": "15ml" },
      { "name": "橙汁", "amount": 30, "measure": "30ml" },
      { "name": "切块水果", "amount": 0, "measure": "适量" },
      { "name": "苏打水", "amount": 30, "measure": "少许" }
    ],
    "steps": [
      "在红酒杯中放入苹果、橙子等切块水果。",
      "加入冰块。",
      "倒入白兰地、橙汁和红酒。",
      "搅拌均匀。",
      "最后补入少许苏打水增加清爽感。"
    ]
  }
  
];
module.exports = { cocktails: list }
