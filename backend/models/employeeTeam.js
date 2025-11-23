const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('EmployeeTeam', {
    id: { type: DataTypes.INTEGER, autoIncrement:true, primaryKey:true }
  }, { timestamps:true });
};
