module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Wallet', {
    provider: { type: DataTypes.STRING, allowNull:false },
    display_name: { type: DataTypes.STRING, allowNull:false },
    account_number: DataTypes.STRING,
    qr_image_url: DataTypes.TEXT,
    status: { type: DataTypes.STRING, defaultValue: 'active' }
  }, { tableName: 'wallets', underscored: true, timestamps: true });
};
