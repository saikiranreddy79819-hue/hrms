require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const { sequelize } = require('./models');
const authRouter = require('./routes/auth');
const employeeRouter = require('./routes/employees');
const teamRouter = require('./routes/teams');
const audit = require('./middleware/audit');
const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(morgan('dev'));
app.use(audit); // audit middleware logs actions (reads custom header 'x-audit-action' if provided)

app.use('/auth', authRouter);
app.use('/employees', employeeRouter);
app.use('/teams', teamRouter);

// health
app.get('/', (req, res) => res.json({ok:true}));

sequelize.sync({ alter: true }).then(() => {
  console.log('DB synced');
  app.listen(PORT, () => console.log('Server running on', PORT));
}).catch(err => {
  console.error('Failed to sync DB:', err);
});
