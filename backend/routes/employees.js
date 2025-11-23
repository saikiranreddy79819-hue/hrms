const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { Employee, Team } = require('../models');

router.use(auth);

// list
router.get('/', async (req, res) => {
  const list = await Employee.findAll({ include: Team });
  res.json(list);
});
// create
router.post('/', async (req, res) => {
  const e = await Employee.create(req.body);
  if(req.audit) await req.audit(req.user.id, `added a new employee with ID ${e.id}`, JSON.stringify(e));
  res.json(e);
});
// update
router.put('/:id', async (req, res) => {
  const e = await Employee.findByPk(req.params.id);
  if(!e) return res.status(404).json({error:'Not found'});
  await e.update(req.body);
  if(req.audit) await req.audit(req.user.id, `updated employee ${e.id}`, JSON.stringify(req.body));
  res.json(e);
});
// delete
router.delete('/:id', async (req, res) => {
  const e = await Employee.findByPk(req.params.id);
  if(!e) return res.status(404).json({error:'Not found'});
  await e.destroy();
  if(req.audit) await req.audit(req.user.id, `deleted employee ${e.id}`, '');
  res.json({ok:true});
});
// assign to team (add)
router.post('/:id/teams/:teamId', async (req, res) => {
  const e = await Employee.findByPk(req.params.id);
  const t = await Team.findByPk(req.params.teamId);
  if(!e || !t) return res.status(404).json({error:'Not found'});
  await e.addTeam(t);
  if(req.audit) await req.audit(req.user.id, `assigned employee ${e.id} to team ${t.id}`, '');
  res.json({ok:true});
});
// remove from team
router.delete('/:id/teams/:teamId', async (req, res) => {
  const e = await Employee.findByPk(req.params.id);
  const t = await Team.findByPk(req.params.teamId);
  if(!e || !t) return res.status(404).json({error:'Not found'});
  await e.removeTeam(t);
  if(req.audit) await req.audit(req.user.id, `removed employee ${e.id} from team ${t.id}`, '');
  res.json({ok:true});
});

module.exports = router;
