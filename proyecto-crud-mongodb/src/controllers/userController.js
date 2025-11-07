
import jwt from 'jsonwebtoken';
import * as service from '../services/userService.js';

export const register = async (req, res) => {
  try {
    const user = await service.createUser(req.body);
    res.status(201).json({ id: user._id, email: user.email });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await service.getUserByEmail(email);
    if (!user) return res.status(400).json({ message: 'Credenciales inválidas' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(400).json({ message: 'Credenciales inválidas' });
    const token = jwt.sign({ uid: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ token });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
