// record.js
const app = getApp()

Page({
  data: {
    date: new Date().toISOString().substring(0, 10), // 默认今天
    cocktailName: '',
    amount: 1,
    
    // 配置项数据
    moodOptions: [
      { emoji: '😄', label: '开心' },
      { emoji: '😌', label: '放松' },
      { emoji: '😔', label: 'EMO' },
      { emoji: '🥴', label: '微醺' },
      { emoji: '🥳', label: '狂欢' },
      { emoji: '🌑', label: '孤独' },
      { emoji: '😶‍🌫️', label: '放空' }
    ],
    sceneOptions: [
      '家中独酌', '朋友聚会', '酒吧探店', '双人约会', '露营野餐', '商务应酬', '旅行途中'
    ],
    
    // 选中状态
    selectedMood: '放松',
    selectedScene: '家中独酌',
    note: '', // 📝 记录瞬间的文字
    photoPath: ''// 📷 照片路径
  },

  selectMood(e) {
    // 获取点击的对象
    const item = e.currentTarget.dataset.item;
    this.setData({ currentMood: item.name });
  },

  // === 选择场景 (处理字符串) ===
  selectScene(e) {
    // 直接获取字符串值
    const value = e.currentTarget.dataset.value;
    this.setData({ currentScene: value });
  },


  // 日期改变
  bindDateChange(e) {
    this.setData({ date: e.detail.value })
  },

  // 增加数量
  addAmount() {
    this.setData({ amount: this.data.amount + 1 })
  },

  // 减少数量
  minusAmount() {
    if (this.data.amount > 1) {
      this.setData({ amount: this.data.amount - 1 })
    }
  },

  // 选择心情
  selectMood(e) {
    this.setData({ selectedMood: e.currentTarget.dataset.mood })
  },

  // 选择场景
  selectScene(e) {
    this.setData({ selectedScene: e.currentTarget.dataset.scene })
  },

  // 选择图片
  chooseImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFiles[0].tempFilePath
        this.setData({ photoPath: tempFilePath })
      }
    })
  },


  bindNameInput(e) {
    this.setData({ cocktailName: e.detail.value })
  },

  // 👇 新增：记录瞬间的文字输入
  bindNoteInput(e) {
    this.setData({ note: e.detail.value })
  },

  // 👇 核心：保存所有数据
  saveRecord() {
    // 1. 校验：至少要写个酒名吧？
    if (!this.data.cocktailName) {
      wx.showToast({ title: '喝了什么酒呀？', icon: 'none' });
      return;
    }

    // 2. 打包数据对象
    const recordData = {
      cocktailName: this.data.cocktailName,
      amount: this.data.amount,
      mood: this.data.selectedMood, // 存的是 '放松'
      scene: this.data.selectedScene,
      note: this.data.note,
      photoPath: this.data.photoPath
    };

    // 3. 获取旧缓存
    const allRecords = wx.getStorageSync('calendarRecords') || {};
    
    // 4. 按日期存入
    allRecords[this.data.date] = recordData;
    
    // 5. 写入缓存
    wx.setStorageSync('calendarRecords', allRecords);

    // 6. 提示并返回
    wx.showToast({ title: '已记录', icon: 'success' });
    setTimeout(() => {
      wx.navigateBack(); // 保存完自动返回日历页
    }, 1500);
  }
  
});
