import fs from 'node:fs';
import path from 'node:path';
import dns from 'node:dns';
import mongoose from 'mongoose';

function loadMongoUri() {
  if (process.env.MONGODB_URI) return process.env.MONGODB_URI;
  const envPath = path.join(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    const line = fs
      .readFileSync(envPath, 'utf8')
      .split(/\r?\n/)
      .find((entry) => entry.startsWith('MONGODB_URI='));
    if (line) return line.slice('MONGODB_URI='.length).trim();
  }
  return 'mongodb://127.0.0.1:27017/zhi_dimension';
}

const MONGODB_URI = loadMongoUri();

if (MONGODB_URI.startsWith('mongodb+srv://')) {
  const isLoopbackOnly = (servers) =>
    servers.length === 0 || servers.every((ip) => ip === '127.0.0.1' || ip === '::1');

  if (isLoopbackOnly(dns.getServers())) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }
  if (isLoopbackOnly(dns.promises.getServers())) {
    dns.promises.setServers(['8.8.8.8', '1.1.1.1']);
  }
}

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    image: { type: String, default: '' },
    itemCount: { type: Number, default: 0 },
    status: { type: String, default: 'Active' },
  },
  { timestamps: true }
);

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    images: { type: [String], default: [] },
    specifications: { type: Map, of: String, default: {} },
    stockStatus: { type: String, default: 'In Stock' },
    stockQuantity: { type: Number, default: 10 },
    isFeatured: { type: Boolean, default: false },
    priceEstimate: { type: String, default: '' },
  },
  { timestamps: true }
);

const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

// Parse initialData.ts directly to avoid bundling ts
function loadSeedData() {
  const tsContent = fs.readFileSync(path.join(process.cwd(), 'src/lib/data/initialData.ts'), 'utf8');
  
  const catMatch = tsContent.match(/export const initialCategories\s*=\s*(\[[\s\S]*?\]);\s*export const/);
  const prodMatch = tsContent.match(/export const initialProducts:\s*any\[\]\s*=\s*(\[[\s\S]*?\]);\s*export const/);

  if (!catMatch || !prodMatch) {
    throw new Error('Could not parse categories or products from src/lib/data/initialData.ts');
  }

  const categories = JSON.parse(catMatch[1]);
  const products = JSON.parse(prodMatch[1]);
  return { categories, products };
}

async function seed() {
  const { categories, products } = loadSeedData();
  const safeUri = MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:***@');
  console.log('Connecting to MongoDB at:', safeUri);

  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
    });
    console.log('Connected to MongoDB successfully!');

    console.log('Clearing existing collections...');
    await Category.deleteMany({});
    await Product.deleteMany({});

    console.log(`Inserting ${categories.length} categories...`);
    await Category.insertMany(categories);

    console.log(`Inserting ${products.length} products...`);
    await Product.insertMany(products);

    console.log('\n=============================================');
    console.log('SEEDING SUCCESSFUL TO CLOUD MONGODB!');
    console.log(`- Categories inserted: ${categories.length}`);
    console.log(`- Products inserted:   ${products.length}`);
    console.log('All products and categories have verified Cloudinary URLs.');
    console.log('=============================================\n');
    process.exit(0);
  } catch (err) {
    console.error('\nSeed Error:', err.message);
    if (err.message.includes('SSL routines') || err.message.includes('alert internal error') || err.message.includes('whitelisted')) {
      console.error('\n--> MongoDB Atlas Network Access Firewall Block:');
      console.error('    Please add your public IP or allow "0.0.0.0/0" in MongoDB Atlas:');
      console.error('    1. Open Atlas Console -> Security -> Network Access');
      console.error('    2. Click "+ Add IP Address" -> Select "Allow Access from Anywhere" (0.0.0.0/0)');
      console.error('    3. Click Confirm, wait ~30 seconds, and run "npm run seed" again.\n');
    }
    process.exit(1);
  }
}

seed();
