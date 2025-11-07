
import { Product } from '../models/productModel.js';

export const createProduct = (data) => Product.create(data);
export const getProducts = () => Product.find().populate('category');
export const getProductById = (id) => Product.findById(id).populate('category');
export const updateProduct = (id, data) => Product.findByIdAndUpdate(id, data, { new: true }).populate('category');
export const deleteProduct = (id) => Product.findByIdAndDelete(id);
