const { Sequelize } = require('sequelize');
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false
});

const User = require('./user')(sequelize);
const Employee = require('./employee')(sequelize);
const Team = require('./team')(sequelize);
const EmployeeTeam = require('./employeeTeam')(sequelize);
const Log = require('./log')(sequelize);

// associations
User.hasMany(Log, { foreignKey: 'userId' });
Log.belongsTo(User, { foreignKey: 'userId' });

Employee.belongsToMany(Team, { through: EmployeeTeam });
Team.belongsToMany(Employee, { through: EmployeeTeam });

module.exports = {
  sequelize,
  User, Employee, Team, EmployeeTeam, Log
};
