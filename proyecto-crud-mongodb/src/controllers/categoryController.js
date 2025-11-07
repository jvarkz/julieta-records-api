
import * as service from '../services/categoryService.js';

export const create = async (req, res) => {
  try {
    const cat = await service.createCategory(req.body);
    res.status(201).json(cat);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const list = async (req, res) => {
  try {
    const cats = await service.getCategories();
    res.json(cats);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const get = async (req, res) => {
  try {
    const cat = await service.getCategoryById(req.params.id);
    if (!cat) return res.status(404).json({ message: 'Categoría no encontrada' });
    res.json(cat);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const update = async (req, res) => {
  try {
    const cat = await service.updateCategory(req.params.id, req.body);
    if (!cat) return res.status(404).json({ message: 'Categoría no encontrada' });
    res.json(cat);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const remove = async (req, res) => {
  try {
    const cat = await service.deleteCategory(req.params.id);
    if (!cat) return res.status(404).json({ message: 'Categoría no encontrada' });
    res.json({ message: 'Categoría eliminada' });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};
