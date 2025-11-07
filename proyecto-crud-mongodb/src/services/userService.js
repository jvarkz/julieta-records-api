
import { User } from '../models/userModel.js';

export const createUser = (data) => User.create(data);
export const getUserByEmail = (email) => User.findOne({ email });
