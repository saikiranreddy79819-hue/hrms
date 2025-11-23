const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Log', {
    id: { type: DataTypes.INTEGER, autoIncrement:true, primaryKey:true },
    action: { type: DataTypes.STRING, allowNull:false },
    details: { type: DataTypes.TEXT }
  }, { timestamps:true });
};
