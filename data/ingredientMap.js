// data/ingredientMap.js

const colorMap = {
  // =========================
  // 🥃 基酒 Base Spirits (透明/浅色系)
  // =========================
  "金酒": "#E8EAF6",        // 冷调白 (Gin)
  "老汤姆金酒": "#E8EAF6",
  "伏特加": "#FAFAFA",      // 纯净白 (Vodka)
  "白朗姆酒": "#F5F5F5",    // 暖调白 (White Rum)
  "龙舌兰": "#FFF9C4",      // 极淡金 (Tequila Blanco)
  "皮斯科": "#F3E5F5",      // 极淡紫白 (Pisco)
  "卡夏萨": "#F1F8E9",      // 极淡青白 (Cachaca)
  "梅斯卡尔": "#ECEFF1",    // 烟熏灰白 (Mezcal)
  "白酒": "#FAFAFA",

  // =========================
  // 🪵 陈酿/深色烈酒 (琥珀/褐色系)
  // =========================
  "威士忌": "#FFB74D",        // 标准琥珀 (Whiskey)
  "波本威士忌": "#FFA726",    // 浓郁橙金 (Bourbon)
  "黑麦威士忌": "#FF9800",    // 深金 (Rye)
  "苏格兰威士忌": "#FFCC80",  // 麦芽金 (Scotch)
  "爱尔兰威士忌": "#FFE0B2",  // 柔和金 (Irish)
  "泥煤威士忌": "#EF6C00",    // 深烟熏色 (Peated)
  
  "白兰地": "#E65100",        // 深赤褐 (Brandy)
  "干邑": "#EF6C00",          // 贵族金 (Cognac)
  "陈酿朗姆酒": "#FFAB00",    // 金朗姆 (Aged Rum)
  "黑朗姆酒": "#3E2723",      // 深褐黑 (Dark Rum)
  "海军朗姆酒": "#4E342E",    // 浓缩褐 (Navy Rum)
  "陈酿龙舌兰": "#FFD54F",    // 金龙舌兰 (Reposado)

  // =========================
  // 🍷 加强酒 & 味美思 (红/白/黑)
  // =========================
  "干味美思": "#F0F4C3",      // 淡草绿 (Dry Vermouth)
  "甜味美思": "#8D6E63",      // 红褐 (Sweet Vermouth)
  "利莱白": "#FFF59D",        // 淡金 (Lillet Blanc)
  "干雪莉酒": "#FFE082",      // 琥珀 (Sherry)
  "波特酒": "#880E4F",        // 深红 (Port)
  "香槟": "#FFF176",          // 气泡金 (Champagne)
  "普罗塞克": "#FFF59D",      // 浅金 (Prosecco)

  // =========================
  // 🍹 利口酒 Liqueurs (色彩斑斓)
  // =========================
  "君度橙酒": "#FAFAFA",      // 透明 (Cointreau)
  "橙皮酒": "#FAFAFA",        // 透明 (Triple Sec)
  "蓝橙酒": "#00B0FF",        // 亮蓝 (Blue Curacao)
  "金巴利": "#D50000",        // 鲜红 (Campari)
  "阿佩罗": "#FF6D00",        // 夕阳橙 (Aperol)
  "阿玛罗": "#4E342E",        // 深苦褐 (Amaro)
  "费尔内特": "#212121",      // 黑色 (Fernet)
  "苦艾酒": "#C6FF00",        // 荧光绿 (Absinthe)
  "绿查特酒": "#76FF03",      // 宝石绿 (Green Chartreuse)
  "黄色查特酒": "#FFEA00",    // 宝石黄 (Yellow Chartreuse)
  "紫罗兰利口酒": "#E040FB",  // 紫色 (Violette)
  "黑樱桃利口酒": "#FAFAFA",  // 透明 (Maraschino - 它是透明的!)
  "樱桃利口酒": "#B71C1C",    // 深红 (Cherry Heering)
  "咖啡利口酒": "#3E2723",    // 深咖 (Kahlua)
  "百利甜": "#D7CCC8",        // 奶咖色 (Baileys)
  "杏仁利口酒": "#FFD180",    // 杏仁黄 (Amaretto)
  "薄荷利口酒": "#00E676",    // 薄荷绿 (Crème de Menthe)
  "白可可利口酒": "#FAFAFA",  // 透明
  "棕可可利口酒": "#5D4037",  // 棕色
  "加利安奴": "#FFEB3B",      // 亮黄 (Galliano)
  "廊酒": "#FFC107",          // 琥珀 (Bénédictine)
  "黑莓利口酒": "#4A148C",    // 深紫 (Crème de Mûre)
  "黑加仑利口酒": "#880E4F",  // 深紫红 (Cassis)
  "桃子利口酒": "#FFAB91",    // 桃粉 (Peach Schnapps)
  "椰浆": "#FAFAFA",          // 椰奶白 (Coconut Cream)

  // =========================
  // 🍋 果汁 & 辅料 Mixers
  // =========================
  "柠檬汁": "#FFF9C4",        // 柠檬黄 (Lemon)
  "青柠汁": "#F0F4C3",        // 青柠绿 (Lime)
  "橙汁": "#FF9800",          // 橙色 (Orange)
  "西柚汁": "#FFCCBC",        // 柔粉 (Grapefruit)
  "菠萝汁": "#FFF176",        // 亮黄 (Pineapple)
  "蔓越莓汁": "#C2185B",      // 蔓越莓红 (Cranberry)
  "番茄汁": "#D32F2F",        // 番茄红 (Tomato)
  "姜汁啤酒": "#FFE0B2",      // 浑浊金 (Ginger Beer)
  "可乐": "#263238",          // 近乎黑 (Coke)
  "苏打水": "#E1F5FE",        // 气泡蓝白 (Soda)
  "汤力水": "#E0F7FA",        // 奎宁蓝白 (Tonic)
  "西柚汽水": "#FFAB91",      // 粉汽水 (Squirt/Paloma)
  "热咖啡": "#3E2723",        // 黑咖
  "浓缩咖啡": "#3E2723",      // 黑咖
  "鲜奶油": "#FFFFFF",        // 纯白 (Cream)
  "稀奶油": "#FAFAFA",        // 纯白
  "蛋清": "#FFFDE7",          // 蛋清色
  "牛奶": "#FFFFFF",

  // =========================
  // 🍯 糖浆 & 苦精 Syrups & Bitters
  // =========================
  "糖浆": "#FAFAFA",          // 透明 (Simple Syrup)
  "蜂蜜糖浆": "#FFD54F",      // 蜜黄 (Honey)
  "龙舌兰糖浆": "#FFCC80",    // 琥珀 (Agave)
  "红石榴糖浆": "#D50000",    // 深红 (Grenadine)
  "覆盆子糖浆": "#C2185B",    // 莓红 (Raspberry)
  "百香果糖浆": "#FFAB00",    // 橙黄 (Passion Fruit)
  "杏仁糖浆": "#FFF59D",      // 乳白微黄 (Orgeat)
  "苦精": "#3E2723",          // 深褐 (Bitters)
  "安格斯特拉苦精": "#3E2723",
  "裴肖氏苦精": "#D32F2F",    // 亮红 (Peychaud's)
  "橙味苦精": "#FF6F00",      // 橙褐

  // =========================
  // 🧊 固体/装饰 (如果有分层需求)
  // =========================
  "方糖": "#FFFFFF",
  "薄荷叶": "#4CAF50",
  "盐": "#FFFFFF",
  "珍珠洋葱": "#FAFAFA",
  
  // 兜底色
  "default": "#EEEEEE"
};

module.exports = {
  getColor: (name) => {
    if (!name) return colorMap['default'];

    // 1. 精确匹配 (优先)
    if (colorMap[name]) {
      return colorMap[name];
    }

    // 2. 智能模糊匹配 (按优先级顺序)
    // 注意：顺序很重要，比如 "黑朗姆" 必须在 "朗姆" 之前匹配
    const rules = [
      { key: '黑朗姆', color: colorMap['黑朗姆酒'] },
      { key: '陈酿朗姆', color: colorMap['陈酿朗姆酒'] },
      { key: '朗姆', color: colorMap['白朗姆酒'] }, // 默认朗姆为白
      
      { key: '青柠', color: colorMap['青柠汁'] },
      { key: '柠檬', color: colorMap['柠檬汁'] },
      
      { key: '黑麦', color: colorMap['黑麦威士忌'] },
      { key: '波本', color: colorMap['波本威士忌'] },
      { key: '威士忌', color: colorMap['威士忌'] },
      
      { key: '红石榴', color: colorMap['红石榴糖浆'] },
      { key: '糖浆', color: colorMap['糖浆'] }, // 其他糖浆默认透明
      
      { key: '苦精', color: colorMap['苦精'] },
      { key: '苏打', color: colorMap['苏打水'] },
      { key: '汤力', color: colorMap['汤力水'] },
      { key: '姜汁', color: colorMap['姜汁啤酒'] },
      { key: '味美思', color: colorMap['干味美思'] }, // 默认
      { key: '雪莉', color: colorMap['干雪莉酒'] },
      { key: '香槟', color: colorMap['香槟'] },
      { key: '可乐', color: colorMap['可乐'] },
      { key: '咖啡', color: colorMap['咖啡利口酒'] },
      { key: '茶', color: '#D7CCC8' }, // 长岛冰茶里的茶色其实是可乐带来的，这里防守一下
    ];

    for (const rule of rules) {
      if (name.includes(rule.key)) {
        return rule.color;
      }
    }

    // 3. 实在找不到，返回默认灰
    return colorMap['default'];
  }
}
