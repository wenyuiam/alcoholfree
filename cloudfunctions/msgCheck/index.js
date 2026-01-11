// cloudfunctions/msgCheck/index.js
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

exports.main = async (event, context) => {
  try {
    // 检查是否收到了内容
    if (!event.content) {
      return { pass: false, reason: '内容为空' }
    }

    const result = await cloud.openapi.security.msgSecCheck({
      content: event.content
    })

    if (result.errCode === 0) {
      return { pass: true }
    } else {
      return { pass: false, reason: '微信判定违规' }
    }

  } catch (err) {
    // ⚠️ 关键修改：把错误详情返回给前端，方便调试
    return { 
      pass: false, 
      reason: '代码报错', 
      errorDetail: err 
    }
  }
}

