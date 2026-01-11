// pages/chat/chat.js
Page({
  data: {
    keyboardHeight: 0, // 用于动态调整输入框和列表的位置
    scrollAnimation: false,
    inputValue: '',
    scrollToView: '', // 用于自动滚动
    messages: [
      { 
        id: 0, 
        type: 'ai', 
        content: '你好呀！我是你的 AI 调酒师。告诉我你现在手边有什么酒（比如金酒、伏特加），或者你今天想喝点什么口味的？' 
      }
    ]
  },
  
  onKeyboardHeightChange(e) {
    const height = e.detail.height;
    // 只有当高度真的变化时才更新，避免重复渲染
    if (height !== this.data.keyboardHeight) {
      this.setData({
        keyboardHeight: height,
        scrollAnimation: false
        }, () => {
      });
      
      // 如果键盘弹起了（高度>0），就滚到底部
      if (height > 0) {
        this.scrollToBottom();
      }
    }
  },

  // 1. 监听输入
  onInput(e) {
    this.setData({ inputValue: e.detail.value });
  },

  
  // 1. 聚焦：键盘弹起
  onInputFocus(e) {
    const height = e.detail.height; // 获取键盘高度
    this.setData({
      keyboardHeight: height
    });
    
    // 键盘弹起时，强制滚到底部，确保最新消息不被遮挡
    this.scrollToBottom();
    setTimeout(() => {
      this.scrollToBottom();
    }, 300);
  },

  // 2. 失焦：键盘收起
  onInputBlur() {
    this.setData({
      keyboardHeight: 0
    });
  },

  // 辅助函数：滚到底部 (如果你还没有这个函数)
  scrollToBottom() {
    this.setData({ scrollToView: '' }, () => {
      wx.nextTick(() => {
        this.setData({
          scrollToView: 'bottom-el'
        });
      });
      
    });
  },



  // 2. 发送消息
  sendMessage() {
    const text = this.data.inputValue.trim();
    if (!text) return;

    // 添加用户的消息
    const userMsg = { id: Date.now(), type: 'user', content: text };
    const newMessages = [...this.data.messages, userMsg];

    this.setData({
      messages: newMessages,
      inputValue: '', // 清空输入框
      scrollAnimation: true,
      scrollToView: `msg-${newMessages.length - 1}` // 滚到底部
    });

    // 模拟 AI 思考和回复
    this.callAI(text);
  },

  // 3. 模拟 AI 回复 
  callAI(userText) {
    // 1. 展示思考气泡
    const loadingMsg = { 
      id: 'thinking-placeholder', 
      type: 'ai', 
      content: '...', 
      isLoading: true 
    };
    const tempMessages = [...this.data.messages, loadingMsg];
    this.setData({
      messages: tempMessages,
      scrollAnimation: true, 
      scrollToView: `msg-${tempMessages.length - 1}` 
    });

    // 2. 将历史消息转换为 API 格式（排除 loading 占位符）
    const historyMessages = this.data.messages
      .filter(msg => msg.id !== 'thinking-placeholder' && !msg.isLoading)
      .map(msg => ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.content
      }));

    // 3. 安全检查
    wx.cloud.callFunction({
      name: 'msgCheck',
      data: { content: userText }
    }).then(checkRes => {
      
      // 如果安检不通过
      if (!checkRes.result.pass) {
        const cleanMessages = this.data.messages.filter(msg => msg.id !== 'thinking-placeholder');
        this.setData({
          messages: [...cleanMessages, { 
            id: Date.now(), 
            type: 'ai', 
            content: '内容包含敏感信息，无法回答。' // 换回了友好的提示
          }]
        });
        return; //  终止，不调 AI
      }

      //  安检通过，调用 AI
      return wx.cloud.callFunction({
        name: 'askAI',
        data: { 
          content: userText,
          history: historyMessages
         }
      });

    }).then(aiRes => {
      if (!aiRes) return; 

      let replyText = aiRes.result.reply; 
      // 🧹 --- 在这里插入清洗代码 --- 🧹
      if (replyText) {
        // 去除加粗的双星号 (**)
        replyText = replyText.replace(/\*\*/g, ""); 
        // 把列表的星号 (* ) 替换成短横线 (- )
        replyText = replyText.replace(/^\s*\*\s/gm, "- ");
      }
      const cleanMessages = this.data.messages.filter(msg => msg.id !== 'thinking-placeholder');
    

      this.setData({
        messages: [...cleanMessages, { 
          id: Date.now(), 
          type: 'ai', 
          content: replyText 
        }],
        scrollToView: `msg-${cleanMessages.length}` // 确保滚到底部
      });

    }).catch(err => {
      console.error('系统错误:', err);
      const cleanMessages = this.data.messages.filter(msg => msg.id !== 'thinking-placeholder');
      this.setData({
        messages: [...cleanMessages, { 
          id: Date.now(), 
          type: 'ai', 
          content: '我有点累了，请稍后再试。' 
        }]
      });
    });
  }

})

