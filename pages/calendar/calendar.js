// pages/calendar/calendar.js

// 1. 定义补零工具 (必须放在 Page 外面)
const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

Page({
  data: {
    currentYear: new Date().getFullYear(),
    currentMonth: new Date().getMonth() + 1,
    days: [],         // 日历格子数据
    emptyGrids: [],   // 月初空白格
    selectedDate: '', // 当前选中的日期 Key (例如 '2025-05-05')
    records: {},      // 所有记录数据
    currentRecord: null // 当前选中日期的详细记录
  },

  // 页面加载
  onLoad() {
    const records = wx.getStorageSync('calendarRecords') || {};
    this.setData({ records });
    this.initCalendar(); 
  },

  // 页面显示 (每次从 record 页面回来都会触发)
  onShow() {
    const records = wx.getStorageSync('calendarRecords') || {};
    this.setData({ records });
    
    // 1. 刷新日历上的小黑点 (确保刚记完回来能看到点)
    this.refreshDaysStatus(records);

    // 2. 如果之前选中了某一天，回来后也要刷新那一天的详情
    if (this.data.selectedDate) {
      this.setData({
        currentRecord: records[this.data.selectedDate] || null
      });
    }
  },

  // --- 核心：初始化日历 ---
  initCalendar() {
    const { currentYear, currentMonth } = this.data;

    // 1. 计算当月有多少天
    const thisMonthDays = new Date(currentYear, currentMonth, 0).getDate();
    
    // 2. 计算当月第一天是星期几
    const firstDayOfWeek = new Date(currentYear, currentMonth - 1, 1).getDay();

    // 3. 生成空白格 (用于占位)
    const emptyGrids = new Array(firstDayOfWeek).fill(0);

    // 4. 生成日期格
    const days = [];
    for (let i = 1; i <= thisMonthDays; i++) {
      days.push({
        day: i,
        isSelected: false,
        hasRecord: false
      });
    }

    this.setData({ days, emptyGrids });

    // 5. 初始化完立刻刷新状态 (画小黑点)
    this.refreshDaysStatus(this.data.records);
  },

  // --- 核心：刷新每一天的状态 (画小黑点) ---
  refreshDaysStatus(records) {
    const { days, currentYear, currentMonth } = this.data;
    
    const newDays = days.map(item => {
      // 补零操作，确保 2025-5-5 变成 2025-05-05
      const y = currentYear;
      const m = formatNumber(currentMonth);
      const d = formatNumber(item.day);
      
      const dateKey = `${y}-${m}-${d}`; 
      const hasRecord = !!records[dateKey]; // 检查是否有记录
      
      return { 
        ...item, 
        hasRecord: hasRecord 
      };
    });

    this.setData({ days: newDays });
  },

  // --- 点击日期 ---
  handleDayClick(e) {
    const clickDay = Number(e.currentTarget.dataset.day);
    const { currentYear, currentMonth, records, days } = this.data;
    
    // 生成标准的 key (例如 2025-05-01)
    const y = currentYear;
    const m = formatNumber(currentMonth);
    const d = formatNumber(clickDay);
    const dateKey = `${y}-${m}-${d}`;

    // 更新选中样式 (排他思想：只有点击的这个变 true)
    const newDays = days.map(item => ({
      ...item,
      isSelected: item.day === clickDay
    }));

    this.setData({
      days: newDays,
      selectedDate: dateKey,
      currentRecord: records[dateKey] || null
    });
  },

  // --- 切换上个月 ---
  handlePrevMonth() {
    let { currentYear, currentMonth } = this.data;
    if (currentMonth === 1) {
      currentYear--;
      currentMonth = 12;
    } else {
      currentMonth--;
    }
    
    // ⚠️ 关键修改：切月份时，清空选中状态和详情，防止显示错误数据
    this.setData({ 
      currentYear, 
      currentMonth,
      selectedDate: '', 
      currentRecord: null 
    });
    
    this.initCalendar();
  },

  // --- 切换下个月 ---
  handleNextMonth() {
    let { currentYear, currentMonth } = this.data;
    if (currentMonth === 12) {
      currentYear++;
      currentMonth = 1;
    } else {
      currentMonth++;
    }

    // ⚠️ 关键修改：切月份时，清空选中状态和详情
    this.setData({ 
      currentYear, 
      currentMonth,
      selectedDate: '', 
      currentRecord: null 
    });

    this.initCalendar();
  }
});
