// pages/bartender/bartender.js
const db = require('../../data/cocktails.js'); 
const colorDict = require('../../data/ingredientMap.js'); 

Page({
  // 顶部搜索栏跳转
  goToChat() {
    wx.navigateTo({ url: '/pages/chat/chat' }) 
  },

  data: {
    allCocktails: [], // 原始总数据
    displayList: [],  // 当前展示的数据
    // 导航状态
    currentTab: 'classic', // classic | base | flavor
    subFilter: 'all', 
    subFiltersList: [], 
    // 字母表
    alphabet: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'W', 'X', 'Y', 'Z'],
    availableLetters: [], // 当前列表可用的字母
    scrollIntoView: '', // 添加这个用于 scroll-into-view
    // 分类配置 (必须要有这个，否则点击分类会报错)
    filterConfig: {
      base: [
        { key: 'all', name: '全部' },
        { key: 'gin', name: '金酒' },
        { key: 'whiskey', name: '威士忌' },
        { key: 'rum', name: '朗姆' },
        { key: 'tequila', name: '龙舌兰' },
        { key: 'vodka', name: '伏特加' },
        { key: 'brandy', name: '白兰地' }
      ],
      flavor: [
        { key: 'all', name: '全部' },
        { key: 'sour', name: '酸口' },
        { key: 'sweet', name: '甜口' },
        { key: 'bitter', name: '苦口' },
        { key: 'dry', name: '干烈' },
        { key: 'refreshing', name: '清爽' },
        { key: 'fruity', name: '果香' }
      ]
    },
  
    // --- 2. 新增：弹窗状态数据 ---
    showModal: false,     // 控制弹窗显示/隐藏
    currentItem: null,    // 当前点击的酒详情
    modalColor: '#EEEEEE' // 弹窗的主题色
  }, 

  onLoad() {
    // 1. 获取原始数据
    const rawList = db.cocktails;
    // 2. 魔法步骤：自动给数据填上颜色
    const processedList = rawList.map(drink => {
      // 提取拼音首字母并转换为大写
      const firstLetter = drink.pinyin ? drink.pinyin.charAt(0).toUpperCase() : '';
      drink.pinyinFirstLetter = firstLetter;

      // 确保 ingredients 存在，防止报错
      if (drink.ingredients) {
        drink.ingredients = drink.ingredients.map(ing => ({
          ...ing,
          // 自动去字典里查颜色
          color: colorDict.getColor(ing.name) 
        }));
      }
      return drink;
    });

    // 3. 存入 data 并初始化显示
    this.setData({ allCocktails: processedList });
    this.switchTab('classic'); 
  },

  // 获取拼音首字母
  getPinyinFirstLetter(pinyin) {
    if (!pinyin) return '';
    return pinyin.charAt(0).toUpperCase();
  },
  // 按拼音首字母排序
  sortList(list) {
    return list.sort((a, b) => {
      // 先按拼音首字母排序
      const letterA = a.pinyinFirstLetter || '';
      const letterB = b.pinyinFirstLetter || '';
      if (letterA !== letterB) {
        return letterA.localeCompare(letterB);
      }
      // 首字母相同则按拼音全拼排序
      return (a.pinyin || '').localeCompare(b.pinyin || '', 'zh-Hans-CN');
    });
  },
  // 更新可用字母列表
  updateAvailableLetters(list) {
    const letters = new Set();
    list.forEach(item => {
      if (item.pinyinFirstLetter) {
        letters.add(item.pinyinFirstLetter);
      }
    });
    this.setData({
      availableLetters: Array.from(letters).sort()
    });
  },

  

  // --- 交互：切换一级 Tab ---
  onTapMainTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.switchTab(tab);
  },

  switchTab(tab) {
    let list = [];
    let subFilters = [];

    if (tab === 'classic') {
      // 经典模式：筛选 category='classic'
      list = this.data.allCocktails.filter(item => item.category === 'classic');
      subFilters = []; 
    } else {
      // 基酒/风味模式：加载二级菜单，默认显示全部
      subFilters = this.data.filterConfig[tab];
      list = this.data.allCocktails; 
    }

    const sortedList = this.sortList(list);
    this.updateAvailableLetters(sortedList);

    this.setData({
      currentTab: tab,
      subFiltersList: subFilters,
      subFilter: 'all', 
      displayList: this.sortList(list)
    });
    
    // 如果不是经典模式，手动触发一次二级筛选的 'all'
    if (tab !== 'classic') {
      this.filterBySub('all');
    }
  },

  // --- 交互：点击二级胶囊 ---
  onTapSubFilter(e) {
    const key = e.currentTarget.dataset.key;
    this.filterBySub(key);
  },

  filterBySub(key) {
    const tab = this.data.currentTab;
    let rawList = this.data.allCocktails;
    let filtered = [];

    if (key === 'all') {
      // 如果选“全部”，只按一级 Tab 属性存在性过滤
      // 比如：只要有 base 属性的都显示
      filtered = rawList.filter(item => item[tab]); 
    } else {
      // 按具体的 key 过滤 (比如 base == 'gin')
      // 注意：你的数据里 base 有可能是 "mix" (长岛冰茶)，这里只匹配单个词
      filtered = rawList.filter(item => item[tab] === key);
    }
    const sortedList = this.sortList(filtered);
    this.updateAvailableLetters(sortedList);

    this.setData({
      subFilter: key,
      displayList: this.sortList(filtered)
    });
  },

  // 点击字母跳转
  onTapLetter(e) {
    const letter = e.currentTarget.dataset.letter;
    if (!letter) {
      return;
    }

    // 检查该字母是否在当前列表中可用
    if (this.data.availableLetters.indexOf(letter) === -1) {
      return;
    }
    // 在当前列表中查找第一个匹配的项
    const list = this.data.displayList;
    const index = list.findIndex(item => item.pinyinFirstLetter === letter);
    
    if (index !== -1) {
      const scrollId = `letter-${letter}`;
      // 使用 scroll-into-view 滚动到对应位置

      // 先清空，确保可以再次触发
      this.setData({
        scrollIntoView: ''
      }, () => {
        // 使用 nextTick 确保清空后再设置新值
        wx.nextTick(() => {
          this.setData({
            scrollIntoView: scrollId
          });
          
          // 滚动完成后清空，以便下次可以再次滚动到同一位置
          setTimeout(() => {
            this.setData({
              scrollIntoView: ''
            });
          }, 600);
        });
      });
    }
  },

  // 点击卡片，显示弹窗
  showDetail(e) {
    const id = e.currentTarget.dataset.id;
    // 在当前显示的列表中查找
    const target = this.data.displayList.find(item => item.id === id);
    
    if (!target) return;

    // 计算弹窗的主题色
    let themeColor = '#EEEEEE'; // 默认兜底
    if (target.tags) {
      for (let tag of target.tags) {
        // 调用工具函数获取颜色
        const color = colorDict.getColor(tag);
        // 如果找到了非灰色的颜色，就用它
        if (color !== '#EEEEEE') {
          themeColor = color;
          break; 
        }
      }
    }

    this.setData({
      currentItem: target,
      showModal: true,
      modalColor: themeColor
    });
  },

  // 关闭弹窗
  closeModal() {
    this.setData({
      showModal: false
    });
  },

  
  

  
})

      
      

 
