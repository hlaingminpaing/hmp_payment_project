const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { Admin, Wallet } = require('../models');
const bcrypt = require('bcrypt');

// protected
router.get('/me', auth, async (req,res)=>{
  const admin = await Admin.findByPk(req.admin.id, { attributes:['id','email','name','role'] });
  res.json({ ok:true, admin });
});

// list wallets
router.get('/wallets', auth, async (req,res)=>{
  const wallets = await Wallet.findAll({ order:[['created_at','DESC']] });
  res.json({ ok:true, wallets });
});

// create wallet
router.post('/wallets', auth, async (req,res)=>{
  const { provider, display_name, account_number, qr_image_url } = req.body;
  const w = await Wallet.create({ provider, display_name, account_number, qr_image_url });
  res.json({ ok:true, wallet: w });
});

// create admin (only superadmin)
router.post('/', auth, async (req,res)=>{
  if(req.admin.role !== 'superadmin') return res.status(403).json({ ok:false, error:'Not allowed' });
  const { email, password, name, role } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const admin = await Admin.create({ email, password_hash: hash, name, role: role||'admin' });
  res.json({ ok:true, admin: { id: admin.id, email: admin.email, name: admin.name, role: admin.role } });
});

module.exports = router;
