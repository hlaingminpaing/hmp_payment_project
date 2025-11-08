const Sequelize = require('sequelize');
const sequelize = require('../config/db');

const Admin = require('./admin')(sequelize, Sequelize.DataTypes);
const Wallet = require('./wallet')(sequelize, Sequelize.DataTypes);
const Payment = require('./payment')(sequelize, Sequelize.DataTypes);

Wallet.hasMany(Payment, { foreignKey: 'wallet_id' });
Payment.belongsTo(Wallet, { foreignKey: 'wallet_id' });
Admin.hasMany(Payment, { foreignKey: 'admin_id' });
Payment.belongsTo(Admin, { foreignKey: 'admin_id' });

module.exports = {
  sequelize,
  Sequelize,
  Admin,
  Wallet,
  Payment
};
