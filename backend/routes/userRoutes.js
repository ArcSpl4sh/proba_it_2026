import express from 'express';
import User from '../models/User.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body || {};


    const newUser = await User.create({ name, email, phone, password });


    const userResponse = newUser.toObject();
    delete userResponse.password;

    res.status(201).json({
      message: 'Utilizator creat',
      user: userResponse
    });
  } catch (err) {

    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern)[0];
      return res.status(400).json({ error: `${field} ii deja folosit uai.` });
    }

    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    res.status(500).json({ error: 'Eroare de la sv bai' });
  }
});


router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;


    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Email sau parola nu e ok man' });
    }

    res.status(200).json({
      message: 'Login successful',
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone }
    });
  } catch (err) {
    res.status(500).json({ error: 'Eroare de la sv bai' });
  }
});


router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'Nu te-am gasit bai' });

    res.status(200).json(user);
  } catch (err) {
    res.status(400).json({ error: 'ID de user n-o mers' });
  }
});

export default router;