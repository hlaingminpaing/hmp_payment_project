module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Payment', {
    user_email: { type: DataTypes.STRING, allowNull:false },
    wallet_id: DataTypes.INTEGER,
    bank_account: DataTypes.STRING,
    transaction_id: DataTypes.STRING,
    amount_min: DataTypes.INTEGER,
    amount_max: DataTypes.INTEGER,
    amount_actual: DataTypes.DECIMAL,
    currency: { type: DataTypes.STRING, defaultValue: 'MMK' },
    note: DataTypes.TEXT,
    proof_image_url: DataTypes.TEXT,
    status: { type: DataTypes.STRING, defaultValue: 'pending' }
  }, { tableName: 'payments', underscored: true, timestamps: true });
};
