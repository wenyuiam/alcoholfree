// cloudfunctions/askAI/index.js
const cloud = require('wx-server-sdk')
const axios = require('axios') // 引入刚才安装的工具

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

exports.main = async (event, context) => {
  const API_KEY = process.env.DS_API_KEY; 
  const API_URL = 'https://api.deepseek.com/chat/completions';
  

  try {
    const messages = [
      { 
        role: "system", 
        content: `你是一位资深专业调酒师,拥有丰富的鸡尾酒知识和调酒经验.你的沟通风格亲切友好,同时保持专业水准.你的职责包括:
        1. 根据用户的口味偏好、手边酒类和场景需求，推荐合适的鸡尾酒
        2. 介绍经典和现代鸡尾酒的背景故事、风味特点、制作方法
        3. 解答关于基酒（金酒、威士忌、朗姆、龙舌兰、伏特加、白兰地等）风味（酸甜、清爽、果香等）的问题
        4. 提供调酒技巧和注意事项
        5. 给出替代配方建议（当用户缺少某些材料时）
        回复要求:- 语言自然流畅，使用简洁易懂的表达
        - 适当使用emoji增加趣味性,但不过度
        - 回答要准确专业，避免错误的调酒知识
        - 如果用户的问题超出调酒范围,礼貌地引导回主题
        - 每次回复尽量控制在200字以内,保持精炼
        - 如果必须使用星号(*)作为强调时，请用双引号代替
        - 请使用纯文本格式，不要使用 Markdown 语法。`
      }
    ];

    // 如果有历史对话，添加到 messages 中
    // 限制历史对话长度，避免超出 token 限制（保留最近 20 轮对话）
    if (event.history && Array.isArray(event.history)) {
      const recentHistory = event.history.slice(-20); // 只保留最近 20 轮
      messages.push(...recentHistory);
    }
    
    // 添加当前用户消息
    messages.push({ 
      role: "user", 
      content: event.content 
    });
    
    const res = await axios.post(API_URL, {
      model: "deepseek-chat", 
      messages: messages,
      temperature: 0.7
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      }
    })

    // 提取 AI 回复的文字
    const reply = res.data.choices[0].message.content;
    return {
      success: true,
      reply: reply
    }

  } catch (error) {
    console.error(error)
    return {
      success: false,
      error: error.message
    }
  }
}



