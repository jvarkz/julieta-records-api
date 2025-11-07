
import { Category } from '../models/categoryModel.js';

export const createCategory = (data) => Category.create(data);
export const getCategories = () => Category.find().sort({ name: 1 });
export const getCategoryById = (id) => Category.findById(id);
export const updateCategory = (id, data) => Category.findByIdAndUpdate(id, data, { new: true });
export const deleteCategory = (id) => Category.findByIdAndDelete(id);
