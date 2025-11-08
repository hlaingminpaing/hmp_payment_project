const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { Admin } = require('../models');

router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  const admin = await Admin.findOne({ where: { email } });
  if(!admin) return res.status(401).json({ ok:false, error:'Invalid credentials' });
  const valid = await admin.verifyPassword(password);
  if(!valid) return res.status(401).json({ ok:false, error:'Invalid credentials' });
  const token = jwt.sign({ id: admin.id, email: admin.email, role: admin.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
  res.json({ ok:true, token, admin: { id: admin.id, email: admin.email, name: admin.name, role: admin.role } });
});

module.exports = router;
