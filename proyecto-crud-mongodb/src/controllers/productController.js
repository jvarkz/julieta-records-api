
import * as service from '../services/productService.js';

export const create = async (req, res) => {
  try {
    const item = await service.createProduct(req.body);
    res.status(201).json(item);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const list = async (req, res) => {
  try {
    const items = await service.getProducts();
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const get = async (req, res) => {
  try {
    const item = await service.getProductById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(item);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const update = async (req, res) => {
  try {
    const item = await service.updateProduct(req.params.id, req.body);
    if (!item) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(item);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const remove = async (req, res) => {
  try {
    const item = await service.deleteProduct(req.params.id);
    if (!item) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json({ message: 'Producto eliminado' });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};
