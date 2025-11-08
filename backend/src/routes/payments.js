const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { Payment, Wallet } = require('../models');
const { sendPaymentNotification } = require('../services/telegram');

const uploadDir = path.join(__dirname, '..', process.env.UPLOAD_DIR || '../uploads');
const storage = multer.diskStorage({
  destination: function(req,file,cb){ cb(null, uploadDir); },
  filename: function(req,file,cb){ cb(null, Date.now() + '-' + file.originalname); }
});
const upload = multer({ storage });

router.post('/', upload.single('proof'), async (req,res)=>{
  try{
    const { user_email, wallet_id, bank_account, transaction_id, amount_min, amount_max, note } = req.body;
    const proof_image_url = req.file ? `/uploads/${req.file.filename}` : null;
    const payment = await Payment.create({ user_email, wallet_id, bank_account, transaction_id, amount_min, amount_max, note, proof_image_url });
    await sendPaymentNotification(payment, 'created');
    res.json({ ok:true, payment });
  }catch(e){ console.error(e); res.status(500).json({ ok:false, error: e.message }); }
});

router.get('/', async (req,res)=>{
  const payments = await Payment.findAll({ include: [{ model: Wallet }], order: [['created_at','DESC']] });
  res.json({ ok:true, payments });
});

router.put('/:id/status', async (req,res)=>{
  try{
    const { id } = req.params;
    const { status, admin_id } = req.body;
    const payment = await Payment.findByPk(id);
    if(!payment) return res.status(404).json({ ok:false, error:'Not found' });
    payment.status = status;
    payment.admin_id = admin_id || null;
    await payment.save();
    await sendPaymentNotification(payment, status);
    res.json({ ok:true, payment });
  }catch(e){ console.error(e); res.status(500).json({ ok:false, error: e.message }); }
});

module.exports = router;
