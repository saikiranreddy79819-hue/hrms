const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Employee', {
    id: { type: DataTypes.INTEGER, autoIncrement:true, primaryKey:true },
    firstName: { type: DataTypes.STRING, allowNull:false },
    lastName: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING, unique:true },
    role: { type: DataTypes.STRING }
  }, { timestamps:true });
};
