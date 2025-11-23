const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');
module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, autoIncrement:true, primaryKey:true },
    orgName: { type: DataTypes.STRING, allowNull:false },
    email: { type: DataTypes.STRING, allowNull:false, unique:true },
    passwordHash: { type: DataTypes.STRING, allowNull:false }
  }, { timestamps:true });

  User.prototype.checkPassword = function(password) {
    return bcrypt.compare(password, this.passwordHash);
  };
  return User;
};
