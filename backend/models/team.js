const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Team', {
    id: { type: DataTypes.INTEGER, autoIncrement:true, primaryKey:true },
    name: { type: DataTypes.STRING, allowNull:false },
    description: { type: DataTypes.TEXT }
  }, { timestamps:true });
};
