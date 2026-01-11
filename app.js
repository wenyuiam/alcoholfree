// app.js
App({
  onLaunch: function () {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力')
    } else {
      // 启动云服务
      wx.cloud.init({
        // 必填：请把下面的 '你的环境ID' 换成你真实的环境 ID
        // 格式通常是：cloud1-0g5xxxx...
        env: 'cloud1-8gf5uwuc88e49c8c', 
        traceUser: true,
      })
    }
    
    this.globalData = {}
  }
})
