/**
 * Run once to sync models to DB and create a default admin + sample wallets.
 * Usage: node src/sync.js
 */
require('dotenv').config();
const { sequelize, Admin, Wallet } = require('./models');

async function sync(){
  await sequelize.sync({ alter: true });
  console.log('Synced');

  // create default admin if none
  const count = await Admin.count();
  if(count === 0){
    await Admin.create({ email: 'admin@cmw.local', password_hash: require('bcrypt').hashSync('password',10), name: 'Administrator', role: 'superadmin' });
    console.log('Created default admin: admin@cmw.local / password');
  }

  // sample wallets
  const wcount = await Wallet.count();
  if(wcount === 0){
    await Wallet.bulkCreate([
      { provider: 'KPay', display_name: 'KPay - U Aung Kyaw Kyaw (0977776)', account_number: '0977776', qr_image_url: '/uploads/sample_kpay_qr.png' },
      { provider: 'WavePay', display_name: 'WavePay - Daw Thandar (0998888)', account_number: '0998888', qr_image_url: '/uploads/sample_wave_qr.png' }
    ]);
    console.log('Created sample wallets');
  }
  process.exit(0);
}

sync().catch(e=>{ console.error(e); process.exit(1); });
