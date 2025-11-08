const axios = require('axios');
require('dotenv').config();

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

async function sendPaymentNotification(payment, action='created'){
  if(!BOT_TOKEN || !CHAT_ID) return null;
  try{
    const text = `Payment ${action}: ID=${payment.id}\nUser=${payment.user_email}\nAmountRange=${payment.amount_min || ''}-${payment.amount_max || ''} ${payment.currency || ''}\nStatus=${payment.status}`;
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    const res = await axios.post(url, { chat_id: CHAT_ID, text });
    return res.data;
  }catch(err){
    console.error('Telegram send failed', err.message);
    return null;
  }
}

module.exports = { sendPaymentNotification };
