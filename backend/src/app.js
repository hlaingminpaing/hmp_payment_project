const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const paymentRoutes = require('./routes/payments');
const adminRoutes = require('./routes/admin');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended:true }));

// static uploads
app.use('/uploads', express.static(path.join(__dirname, '..', process.env.UPLOAD_DIR || 'uploads')));

// routes
app.use('/auth', authRoutes);
app.use('/payments', paymentRoutes);
app.use('/admin', adminRoutes);

// simple health
app.get('/', (req,res)=> res.json({ ok:true, version:'cmw-payment v1' }));

module.exports = app;
