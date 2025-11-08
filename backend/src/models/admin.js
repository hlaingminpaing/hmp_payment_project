const bcrypt = require('bcrypt');

module.exports = (sequelize, DataTypes) => {
  const Admin = sequelize.define('Admin', {
    email: { type: DataTypes.STRING, allowNull:false, unique:true },
    password_hash: { type: DataTypes.TEXT, allowNull:false },
    name: DataTypes.STRING,
    role: { type: DataTypes.STRING, defaultValue: 'admin' }
  }, { tableName: 'admins', underscored: true, timestamps: true });

  Admin.beforeCreate(async (admin, opts)=>{
    if(admin.password){
      const salt = await bcrypt.genSalt(10);
      admin.password_hash = await bcrypt.hash(admin.password, salt);
    }
  });

  Admin.prototype.verifyPassword = function(password){
    return bcrypt.compare(password, this.password_hash);
  };

  return Admin;
};
