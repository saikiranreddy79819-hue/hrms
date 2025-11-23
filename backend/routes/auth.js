const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

// signup (create organisation account)
router.post('/signup', async (req, res) => {
  const { orgName, email, password } = req.body;
  if(!orgName || !email || !password) return res.status(400).json({error:'Missing fields'});
  try {
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ orgName, email, passwordHash: hash });
    // audit
    if(req.audit) await req.audit(user.id, "created organisation account", `org=${orgName}`);
    return res.json({ok:true, userId: user.id});
  } catch (err) {
    return res.status(400).json({error: err.message});
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if(!email || !password) return res.status(400).json({error:'Missing fields'});
  const user = await User.findOne({ where: { email } });
  if(!user) return res.status(400).json({error:'Invalid credentials'});
  const ok = await user.checkPassword(password);
  if(!ok) return res.status(400).json({error:'Invalid credentials'});
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '8h' });
  if(req.audit) await req.audit(user.id, "logged in", "");
  return res.json({ token });
});

router.post('/logout', async (req, res) => {
  // stateless JWT: just audit logout if user provided token
  try {
    const auth = req.headers.authorization;
    if(auth){
      const token = auth.split(' ')[1];
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      if(req.audit) await req.audit(payload.userId, "logged out", "");
    }
  } catch(e){}
  return res.json({ok:true});
});

module.exports = router;
