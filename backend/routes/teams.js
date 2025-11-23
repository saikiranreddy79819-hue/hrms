const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { Team, Employee } = require('../models');

router.use(auth);

// list
router.get('/', async (req, res) => {
  const list = await Team.findAll({ include: Employee });
  res.json(list);
});
// create
router.post('/', async (req, res) => {
  const t = await Team.create(req.body);
  if(req.audit) await req.audit(req.user.id, `created team ${t.id}`, JSON.stringify(t));
  res.json(t);
});
// update
router.put('/:id', async (req, res) => {
  const t = await Team.findByPk(req.params.id);
  if(!t) return res.status(404).json({error:'Not found'});
  await t.update(req.body);
  if(req.audit) await req.audit(req.user.id, `updated team ${t.id}`, JSON.stringify(req.body));
  res.json(t);
});
// delete
router.delete('/:id', async (req, res) => {
  const t = await Team.findByPk(req.params.id);
  if(!t) return res.status(404).json({error:'Not found'});
  await t.destroy();
  if(req.audit) await req.audit(req.user.id, `deleted team ${t.id}`, '');
  res.json({ok:true});
});

module.exports = router;
