
import mongoose from 'mongoose';

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI no está definido en .env');
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri);
  console.log('Conectado a MongoDB');
};
