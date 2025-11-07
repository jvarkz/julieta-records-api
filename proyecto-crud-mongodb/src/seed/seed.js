
import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import { Category } from '../models/categoryModel.js';
import { Product } from '../models/productModel.js';
import { User } from '../models/userModel.js';

dotenv.config();

const run = async () => {
  await connectDB();

  // Limpieza sencilla para idempotencia de la seed
  await Product.deleteMany({});
  await Category.deleteMany({});
  // No borramos todos los usuarios para no pisar cuentas; creamos/actualizamos admin más abajo

  // Categorías
  const cats = await Category.insertMany([
    { name: 'Rock Nacional', description: 'Rock argentino' },
    { name: 'Pop', description: 'Pop internacional' },
    { name: 'Rock Internacional', description: 'Rock fuera de Argentina' }
  ]);

  const catIndex = Object.fromEntries(cats.map(c => [c.name, c._id]));

  // Productos solicitados
  const items = [
    {
      name: 'Signos',
      description: 'Álbum de Soda Stereo',
      artist: 'Soda Stereo',
      year: 1986,
      price: 19999,
      stock: 20,
      category: catIndex['Rock Nacional'],
      imageUrl: ''
    },
    {
      name: 'Canción Animal',
      description: 'Álbum de Soda Stereo',
      artist: 'Soda Stereo',
      year: 1990,
      price: 21999,
      stock: 20,
      category: catIndex['Rock Nacional'],
      imageUrl: ''
    },
    {
      name: '1989',
      description: 'Álbum de Taylor Swift',
      artist: 'Taylor Swift',
      year: 2014,
      price: 25999,
      stock: 25,
      category: catIndex['Pop'],
      imageUrl: ''
    },
    {
      name: 'Speak Now',
      description: 'Álbum de Taylor Swift',
      artist: 'Taylor Swift',
      year: 2010,
      price: 23999,
      stock: 25,
      category: catIndex['Pop'],
      imageUrl: ''
    },
    {
      name: 'Use Your Illusion I',
      description: 'Álbum de Guns N’ Roses',
      artist: 'Guns N’ Roses',
      year: 1991,
      price: 27999,
      stock: 15,
      category: catIndex['Rock Internacional'],
      imageUrl: ''
    },
    {
      name: 'Use Your Illusion II',
      description: 'Álbum de Guns N’ Roses',
      artist: 'Guns N’ Roses',
      year: 1991,
      price: 27999,
      stock: 15,
      category: catIndex['Rock Internacional'],
      imageUrl: ''
    }
  ];

  await Product.insertMany(items);

  // Usuario admin por defecto (idempotente)
  const email = 'admin@ecommerce.com';
  const existing = await User.findOne({ email });
  if (!existing) {
    await User.create({
      name: 'Admin',
      email,
      password: 'admin123',
      role: 'admin'
    });
    console.log('Usuario admin creado:', email, 'pass: admin123');
  } else {
    console.log('Usuario admin ya existe:', email);
  }

  console.log('Seed completada.');
  process.exit(0);
};

run().catch(err => {
  console.error(err);
  process.exit(1);
});
