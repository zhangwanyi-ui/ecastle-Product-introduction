import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import crypto from 'crypto';
import WebSocket from 'ws';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const app = express();
const port = 3001;

// 讯飞语音 WebSocket API 配置（从截图中获取）
const APPID = '6d02d0aa';
const API_KEY = '2cd3781c82b91b73f42af7758bdd144d';
const API_SECRET = 'MWJkOTFiYzljZWI5ZmE4NjQ4NGZjMjlj';
const WSS_URL = 'wss://tts-api.xfyun.cn/v2/tts';

// 验证配置信息
console.log('--- 讯飞配置信息验证 ---');
console.log('APPID:', APPID);
console.log('API_KEY:', API_KEY);
console.log('API_SECRET:', API_SECRET);
console.log('API_SECRET长度:', API_SECRET.length);
console.log('--- 配置信息验证结束 ---');

app.use(cors());
app.use(express.json());

// 生成 WebSocket 认证签名 - 严格按照讯飞API文档实现
const generateWebSocketSignature = () => {
  // 1. 获取当前时间
  const date = new Date().toUTCString();
  
  // 2. 拼接签名原始字符串
  // 注意：必须严格按照这个顺序和格式，使用CRLF作为换行符
  const signatureOrigin = `host: tts-api.xfyun.cn\r\ndate: ${date}\r\nGET /v2/tts HTTP/1.1`;
  
  console.log('--- 讯飞 WebSocket 签名生成 ---');
  console.log('签名原始串:', signatureOrigin.replace(/\r\n/g, '\\r\\n'));
  
  try {
    // 3. 计算 HMAC-SHA256 签名
    const hmac = crypto.createHmac('sha256', API_SECRET);
    hmac.write(signatureOrigin);
    hmac.end();
    const signatureSha = hmac.read().toString('base64');
    
    console.log('HMAC-SHA256 签名:', signatureSha);
    
    // 4. 构建最终的 authorization 字符串
    const authorization = `hmac-sha256 algorithm=hmac-sha256;headers=host date request-line;signature=${signatureSha}`;
    
    console.log('最终 authorization:', authorization);
    console.log('--- 签名生成结束 ---');
    
    return {
      date,
      authorization
    };
  } catch (error) {
    console.error('生成签名时发生错误:', error);
    throw error;
  }
};

// 语音合成接口（使用 WebSocket API）
app.post('/api/tts', (req, res) => {
  const { text, voice_name = 'aisjiuxu' } = req.body;
  
  if (!text) {
    return res.status(400).json({ error: '缺少文本参数' });
  }

  console.log('--- 讯飞 WebSocket API 调用 ---');
  console.log('文本:', text);
  console.log('语音:', voice_name);
  
  // 生成 WebSocket 连接 URL
  const { date, authorization } = generateWebSocketSignature();
  
  // 构建完整的WebSocket连接URL
  const url = `${WSS_URL}?host=tts-api.xfyun.cn&date=${encodeURIComponent(date)}&authorization=${encodeURIComponent(authorization)}`;
  
  console.log('WebSocket 连接 URL:', url);
  
  // 创建 WebSocket 连接
  const ws = new WebSocket(url);
  
  // 设置响应头，准备返回音频流
  res.set('Content-Type', 'audio/mpeg');
  
  // WebSocket 连接打开事件
  ws.on('open', () => {
    console.log('WebSocket 连接已打开');
    
    // 构建合成请求数据，严格按照讯飞文档格式
    const requestData = {
      common: {
        app_id: APPID
      },
      business: {
        aue: 'lame',  // 音频编码格式，lame为mp3
        vcn: voice_name, // 语音名称
        speed: 50,    // 语速，50为默认
        volume: 50,   // 音量，50为默认
        pitch: 50,    // 音调，50为默认
        bgs: 0,       // 背景音，0为无
        tte: 'utf8'   // 文本编码，utf8为默认
      },
      data: {
        status: 2,   // 文本状态，2为合成全部文本
        text: Buffer.from(text).toString('base64') // 文本内容，必须base64编码
      }
    };
    
    console.log('发送合成请求:', JSON.stringify(requestData));
    ws.send(JSON.stringify(requestData));
  });
  
  // WebSocket 消息接收事件
  ws.on('message', (data) => {
    try {
      const response = JSON.parse(data);
      console.log('收到 WebSocket 消息:', JSON.stringify(response));
      
      // 检查响应状态码
      if (response.code !== 0) {
        console.error('WebSocket 错误:', response);
        ws.close();
        res.status(500).json({ error: '语音合成失败', details: response.desc });
        return;
      }
      
      // 处理音频数据
      if (response.data && response.data.audio) {
        const audioBuffer = Buffer.from(response.data.audio, 'base64');
        // 实时发送音频数据给客户端
        res.write(audioBuffer);
      }
      
      // 检查合成是否结束
      if (response.data && response.data.status === 2) {
        console.log('语音合成结束');
        ws.close();
        res.end();
      }
    } catch (error) {
      console.error('处理 WebSocket 消息错误:', error);
    }
  });
  
  // WebSocket 关闭事件
  ws.on('close', () => {
    console.log('WebSocket 连接已关闭');
    // 确保响应已结束
    if (!res.headersSent) {
      res.status(500).json({ error: 'WebSocket 连接意外关闭' });
    }
  });
  
  // WebSocket 错误事件
  ws.on('error', (error) => {
    console.error('WebSocket 错误:', error);
    ws.close();
    if (!res.headersSent) {
      res.status(500).json({ error: 'WebSocket 连接失败', details: error.message });
    }
  });
});

app.listen(port, () => {
  console.log(`服务器运行在 http://localhost:${port}`);
});
