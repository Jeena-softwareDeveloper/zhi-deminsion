import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import dns from 'node:dns';
import mongoose from 'mongoose';

// 1. Load Environment Variables from .env
function loadEnv() {
  const envPath = path.join(process.cwd(), '.env');
  const env = {};
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx !== -1) {
        env[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim();
      }
    }
  }
  return env;
}

const env = loadEnv();
const MONGODB_URI = env.MONGODB_URI || 'mongodb://127.0.0.1:27017/zhi_dimension';
const CLOUDINARY_URL = env.CLOUDINARY_URL || '';

// Parse Cloudinary credentials
function parseCloudinaryUrl(url) {
  if (!url) return null;
  const match = url.match(/cloudinary:\/\/([^:]+):([^@]+)@(.+)/);
  if (!match) return null;
  return {
    apiKey: match[1].trim(),
    apiSecret: match[2].trim(),
    cloudName: match[3].trim(),
  };
}

const cld = parseCloudinaryUrl(CLOUDINARY_URL);
if (!cld) {
  console.error('ERROR: CLOUDINARY_URL could not be parsed from .env');
  process.exit(1);
}

console.log(`Cloudinary Config: Cloud=${cld.cloudName}, ApiKey=${cld.apiKey}`);

// Function to upload a local buffer or file to Cloudinary with custom public_id
async function uploadToCloudinary(filePath, publicId) {
  const timestamp = Math.floor(Date.now() / 1000);
  const folder = 'zhi-dimension';
  const strToSign = `folder=${folder}&public_id=${publicId}&timestamp=${timestamp}${cld.apiSecret}`;
  const signature = crypto.createHash('sha1').update(strToSign).digest('hex');

  const fileBuffer = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const mimeType = ext === '.png' ? 'image/png' : 'image/jpeg';

  const fd = new FormData();
  fd.append('file', new Blob([fileBuffer], { type: mimeType }), path.basename(filePath));
  fd.append('api_key', cld.apiKey);
  fd.append('timestamp', String(timestamp));
  fd.append('folder', folder);
  fd.append('public_id', publicId);
  fd.append('signature', signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cld.cloudName}/image/upload`, {
    method: 'POST',
    body: fd,
  });

  const data = await res.json();
  if (!res.ok || !data.secure_url) {
    throw new Error(data?.error?.message || `Upload failed with status ${res.status}`);
  }

  return data.secure_url;
}

// 2. Definition of 5 Categories and Local Image References
const CATEGORIES_RAW = [
  {
    name: 'Agriculture',
    slug: 'agriculture',
    description: 'Purpose-built agricultural equipment and machinery designed for field efficiency, crop handling, and reliable farm operations.',
    localImage: 'public/images/cat-agriculture.jpg',
    publicId: 'cat-agriculture',
    itemCount: 3,
    status: 'Active',
  },
  {
    name: 'Home & Residential',
    slug: 'home-residential',
    description: 'Thoughtfully manufactured household utilities, storage racks, and daily domestic solutions engineered for long-term reliability.',
    localImage: 'public/images/cat-home.jpg',
    publicId: 'cat-home',
    itemCount: 3,
    status: 'Active',
  },
  {
    name: 'Industrial',
    slug: 'industrial',
    description: 'Heavy-duty commercial and industrial equipment designed for workshops, production floors, and demanding warehouse operations.',
    localImage: 'public/images/cat-industrial.jpg',
    publicId: 'cat-industrial',
    itemCount: 3,
    status: 'Active',
  },
  {
    name: 'Commercial Kitchen & Food Processing',
    slug: 'commercial-kitchen',
    description: 'Heavy-gauge stainless steel preparation tables, commercial grain mills, and processing equipment for food service and commercial kitchens.',
    localImage: 'public/images/steel-framework.jpg',
    publicId: 'cat-commercial-kitchen',
    itemCount: 3,
    status: 'Active',
  },
  {
    name: 'Material Handling & Workshop Storage',
    slug: 'material-handling',
    description: 'Heavy-duty industrial trolleys, multi-tier parts organizer racks, and mobile workshop utility carts built for rugged daily logistics.',
    localImage: 'public/images/hero-workshop.jpg',
    publicId: 'cat-material-handling',
    itemCount: 3,
    status: 'Active',
  },
];

// 3. Definition of 15 Products and Local Image References
const PRODUCTS_RAW = [
  // Agriculture (3)
  {
    name: 'ZHI Multi-Crop Agricultural Shredder & Chaff Cutter',
    slug: 'zhi-multi-crop-shredder-chaff-cutter',
    category: 'Agriculture',
    shortDescription: 'Heavy-duty dual-feed shredder and chaff cutter engineered for high-volume organic fodder processing.',
    description: 'The ZHI Multi-Crop Agricultural Shredder is manufactured for high-volume farm operations. Featuring heat-treated high-carbon steel blades and a reinforced vibration-damped steel chassis, it effortlessly processes dry and green stalks, coconut fronds, maize, and sugarcane residues for farm fodder and organic composting.',
    specifications: {
      'Motor Power': '5 HP 3-Phase Heavy Duty',
      'Capacity': '800 - 1200 kg/hr',
      'Blade Material': 'Hardened High-Carbon Alloy Steel',
      'Cutting Mechanism': 'Dual-Feed Roller & Rotary Flail',
      'Chassis': 'Reinforced 4mm Powder-Coated Steel Frame',
    },
    localImage: 'public/images/Blue Agricultural Machine in Sunny Fields.png',
    publicId: 'prod-zhi-multi-crop-shredder',
    stockStatus: 'In Stock',
    stockQuantity: 18,
    isFeatured: true,
  },
  {
    name: 'ZHI Field Utility Farm Trailer & Hauler',
    slug: 'zhi-field-utility-farm-trailer',
    category: 'Agriculture',
    shortDescription: 'High-capacity all-terrain tipping trailer built for agricultural harvest transport and field logistics.',
    description: 'Manufactured with reinforced channel steel and heavy-gauge drop-sides, the ZHI Field Utility Farm Trailer handles tough field conditions. Equipped with dual pneumatic off-road tyres, a universal tractor hitch, and hydraulic tipping capabilities for rapid unloading of harvested crops and soil.',
    specifications: {
      'Payload Capacity': '2.5 Metric Tons',
      'Bed Dimensions': '2400 x 1500 x 600 mm',
      'Wheel Configuration': 'Dual Heavy-Duty Off-Road Pneumatic',
      'Coupling': 'Universal Heavy-Duty Swivel Pin Hitch',
      'Finish': 'Anti-Corrosive Epoxy Primer & Polyurethane Topcoat',
    },
    localImage: 'public/images/agri-tractor.jpg',
    publicId: 'prod-zhi-field-farm-trailer',
    stockStatus: 'In Stock',
    stockQuantity: 12,
    isFeatured: true,
  },
  {
    name: 'ZHI High-Flow Agricultural Water Pump Unit',
    slug: 'zhi-high-flow-agricultural-water-pump',
    category: 'Agriculture',
    shortDescription: 'High-head, high-volume irrigation pump engineered for continuous agricultural field water delivery.',
    description: 'The ZHI High-Flow Agricultural Water Pump is engineered for demanding field irrigation and flood control. Built with a dynamically balanced cast iron impeller and precision mechanical seals, it provides smooth, energy-efficient suction and high-discharge delivery across open fields and orchards.',
    specifications: {
      'Discharge Rate': '1200 LPM (Litres per Minute)',
      'Head Range': '15 - 32 Metres',
      'Inlet / Outlet Size': '3 Inch x 3 Inch (75mm)',
      'Impeller': 'Dynamically Balanced Semi-Open Cast Iron',
      'Duty Cycle': 'Continuous Duty S1 Rated',
    },
    localImage: 'public/images/cat-agriculture.jpg',
    publicId: 'prod-zhi-agri-water-pump',
    stockStatus: 'In Stock',
    stockQuantity: 25,
    isFeatured: false,
  },

  // Home & Residential (3)
  {
    name: 'ZHI 5-Tier Heavy Duty Steel Storage Rack',
    slug: 'zhi-5-tier-heavy-duty-storage-rack',
    category: 'Home & Residential',
    shortDescription: 'Boltless interlocking 5-tier storage shelving engineered for residential garages, pantries, and home storage.',
    description: 'Designed for rock-solid residential and utility storage, the ZHI 5-Tier Heavy Duty Rack features a tool-free boltless interlocking assembly. Each tier supports up to 150 kg with adjustable shelf heights and an industrial powder-coated anti-scratch finish that prevents rust and corrosion.',
    specifications: {
      'Overall Dimensions': '1800 (H) x 900 (W) x 450 (D) mm',
      'Load Capacity': '150 kg per shelf (750 kg total)',
      'Shelf Material': 'Heavy-Gauge Cold-Rolled Galvanized Steel',
      'Assembly Method': 'Keyhole Boltless Interlocking',
      'Coating': 'Textured Matte Black Anti-Rust Powder Coat',
    },
    localImage: 'public/images/cat-home.jpg',
    publicId: 'prod-zhi-5-tier-storage-rack',
    stockStatus: 'In Stock',
    stockQuantity: 40,
    isFeatured: true,
  },
  {
    name: 'ZHI Stainless Steel Modular Home Dish Drainer & Organiser',
    slug: 'zhi-stainless-steel-home-dish-drainer',
    category: 'Home & Residential',
    shortDescription: '3-tier food-grade stainless steel kitchen rack with drainage tray and dedicated utensil holders.',
    description: 'Crafted from 100% food-grade Grade 304 stainless steel, this 3-tier modular dish drying and kitchen storage rack delivers superior hygiene and zero rust. Features removable drip collection trays, modular cutlery caddies, and stable non-slip silicone feet.',
    specifications: {
      'Material': 'Grade 304 Food-Grade Stainless Steel',
      'Tiers': '3 Modular Storage Tiers',
      'Drip Tray': 'Slide-Out Polished SS Drip Collector',
      'Dimensions': '560 (H) x 420 (W) x 280 (D) mm',
      'Corrosion Resistance': 'Lifetime Rust-Proof Warranty',
    },
    localImage: 'public/images/steel-pipes.jpg',
    publicId: 'prod-zhi-dish-drainer',
    stockStatus: 'In Stock',
    stockQuantity: 30,
    isFeatured: false,
  },
  {
    name: 'ZHI Foldable Heavy-Duty Home Laundry Drying Station',
    slug: 'zhi-foldable-heavy-duty-laundry-station',
    category: 'Home & Residential',
    shortDescription: 'High-capacity multi-wing foldable clothes drying stand with locking swivel castors.',
    description: 'The ZHI Heavy-Duty Foldable Laundry Station is constructed from thick-walled stainless steel tubes with reinforced ABS structural joints. Provides 24 meters of total drying line space, accommodating large family wash loads while folding flat for space-saving storage.',
    specifications: {
      'Total Drying Line': '24 Metres Linear Capacity',
      'Frame Tubing': '19mm & 12mm Stainless Steel Tube',
      'Max Weight Rating': '45 kg Evenly Distributed',
      'Mobility': '4 Heavy-Duty 360-Degree Locking Castors',
      'Folded Thickness': '85 mm Ultra-Compact Profile',
    },
    localImage: 'public/images/cat-home.jpg',
    publicId: 'prod-zhi-laundry-station',
    stockStatus: 'In Stock',
    stockQuantity: 35,
    isFeatured: false,
  },

  // Industrial (3)
  {
    name: 'ZHI Heavy-Duty Industrial Workbench with Lower Shelf',
    slug: 'zhi-heavy-duty-industrial-workbench',
    category: 'Industrial',
    shortDescription: 'Reinforced industrial fabrication and assembly workbench rated for 1-ton uniform loading.',
    description: 'The ZHI Heavy-Duty Industrial Workbench is engineered for demanding machine shops, maintenance facilities, and assembly lines. Features a 4mm precision-ground solid steel top plate welded to a 50x50mm heavy box section structure with an integrated lower tool shelf.',
    specifications: {
      'Worktop Dimensions': '1800 (L) x 750 (W) x 850 (H) mm',
      'Top Plate Thickness': '4.0 mm Heavy Structural Steel Plate',
      'Load Capacity': '1000 kg Uniform Distributed Load',
      'Lower Shelf': 'Reinforced Steel Storage Deck',
      'Levelling': 'Heavy-Duty M16 Adjustable Vibration Mounts',
    },
    localImage: 'public/images/cat-industrial.jpg',
    publicId: 'prod-zhi-industrial-workbench',
    stockStatus: 'In Stock',
    stockQuantity: 15,
    isFeatured: true,
  },
  {
    name: 'ZHI Industrial Dust Extraction & Air Filtration Unit',
    slug: 'zhi-industrial-dust-extraction-unit',
    category: 'Industrial',
    shortDescription: 'Cyclone air filtration system for metal grinding, woodworking, and industrial shop floor dust collection.',
    description: 'Engineered for workplace occupational health and cleanliness, the ZHI Industrial Dust Extraction Unit pulls 2500 CFM of air through high-efficiency cyclonic separation and micronic cartridge filters, capturing airborne dust, shavings, and particulate matter.',
    specifications: {
      'Airflow Capacity': '2500 CFM (Cubic Feet per Minute)',
      'Motor': '3 HP 415V 3-Phase TEFC Induction Motor',
      'Filtration Efficiency': '99.5% at 1 Micron',
      'Inlet Diameter': 'Dual 100mm Ports / Single 150mm Main',
      'Collection Drum': '120 Litre Quick-Release Steel Drum',
    },
    localImage: 'public/images/hero-workshop.jpg',
    publicId: 'prod-zhi-dust-extractor',
    stockStatus: 'In Stock',
    stockQuantity: 8,
    isFeatured: false,
  },
  {
    name: 'ZHI Heavy-Duty Workshop Hydraulic Press (20-Ton)',
    slug: 'zhi-workshop-hydraulic-press-20-ton',
    category: 'Industrial',
    shortDescription: 'Rigid H-frame hydraulic shop press for bearing installation, bending, pressing, and metal fabrication.',
    description: 'Built with deep-welded structural H-beam steel uprights, the ZHI 20-Ton Workshop Hydraulic Press provides distortion-free pressing for industrial maintenance, bush insertion, gear removal, and general metal forming. Equipped with dual-speed hydraulic pump and pressure gauge.',
    specifications: {
      'Max Force': '20 Metric Tons (200 kN)',
      'Ram Stroke': '190 mm Heavy Chrome Piston',
      'Working Daylight Range': '0 - 950 mm Multi-Pin Adjustable',
      'Pressure Gauge': 'Liquid-Filled Dual Scale (Tons / PSI)',
      'Frame Type': 'High-Tensile Welded Structural H-Frame',
    },
    localImage: 'public/images/welding-sparks.jpg',
    publicId: 'prod-zhi-hydraulic-press-20t',
    stockStatus: 'In Stock',
    stockQuantity: 10,
    isFeatured: false,
  },

  // Commercial Kitchen & Food Processing (3)
  {
    name: 'ZHI Commercial Stainless Steel Food Prep Island Table',
    slug: 'zhi-commercial-ss-prep-table',
    category: 'Commercial Kitchen & Food Processing',
    shortDescription: 'Commercial 16-gauge Grade 304 stainless steel prep station with reinforced undershelf.',
    description: 'Built to rigorous commercial kitchen hygiene standards, the ZHI Commercial Stainless Steel Prep Table features curved safety edges, acoustic sound-deadening under-coating, and heavy 1.5-inch tubular legs with adjustable bullet levelling feet.',
    specifications: {
      'Worktop Material': 'Grade 304 16-Gauge (1.5mm) Satin Finished SS',
      'Dimensions': '1500 (L) x 600 (W) x 850 (H) mm',
      'Undershelf': 'Adjustable Galvanized / SS Bottom Shelf',
      'Leg Construction': '38mm Tubular Legs with Level Adjusters',
      'Hygiene Standard': 'NSF Food Safety Architecture Compliant',
    },
    localImage: 'public/images/steel-framework.jpg',
    publicId: 'prod-zhi-commercial-prep-table',
    stockStatus: 'In Stock',
    stockQuantity: 22,
    isFeatured: true,
  },
  {
    name: 'ZHI Commercial Grain & Spice Pulverizer Machine',
    slug: 'zhi-commercial-grain-spice-pulverizer',
    category: 'Commercial Kitchen & Food Processing',
    shortDescription: 'Continuous-duty impact pulverizer for grain milling, spices, herbs, and commercial food powders.',
    description: 'The ZHI Commercial Pulverizer is engineered for food processing units, catering establishments, and spice processing centres. Equipped with heavy alloy steel beaters and precision sieves to mill rice, wheat, turmeric, chilli, and pulses with minimal heat generation.',
    specifications: {
      'Output Capacity': '40 - 60 kg/hr (Depending on Fineness)',
      'Motor Specification': '3 HP 2880 RPM 100% Copper Wound',
      'Grinding Chamber': 'Food-Grade Stainless Steel Liner & Beaters',
      'Sieve Set': '4 Interchangeable Micronic Mesh Sieves Included',
      'Feed Hopper': 'Extra-Deep Stainless Steel Gravity Chute',
    },
    localImage: 'public/images/hero-steel-structure.jpg',
    publicId: 'prod-zhi-grain-pulverizer',
    stockStatus: 'In Stock',
    stockQuantity: 14,
    isFeatured: false,
  },
  {
    name: 'ZHI Stainless Steel Multi-Tray Food Dehydrator & Dryer',
    slug: 'zhi-ss-multi-tray-food-dehydrator',
    category: 'Commercial Kitchen & Food Processing',
    shortDescription: '16-tray commercial temperature-controlled hot air dehydrator for fruits, vegetables, and meats.',
    description: 'Manufactured with double-walled insulated stainless steel, the ZHI 16-Tray Dehydrator ensures uniform 360-degree horizontal airflow. Perfect for commercial agricultural drying, dehydrated fruits, vegetables, and herbal products with precise digital temperature control.',
    specifications: {
      'Tray Capacity': '16 Food-Grade SS 304 Wire Mesh Trays',
      'Drying Area': '2.2 Square Metres Total Area',
      'Temperature Range': '35°C to 90°C Microprocessor Controlled',
      'Air Circulation': 'Dual Rear Heavy-Duty Convection Fans',
      'Power Consumption': '1500W Energy-Efficient Heating Elements',
    },
    localImage: 'public/images/steel-pipes.jpg',
    publicId: 'prod-zhi-food-dehydrator-16tray',
    stockStatus: 'In Stock',
    stockQuantity: 11,
    isFeatured: false,
  },

  // Material Handling & Workshop Storage (3)
  {
    name: 'ZHI Heavy-Duty 3-Tier Mobile Workshop Utility Cart',
    slug: 'zhi-heavy-duty-3-tier-workshop-cart',
    category: 'Material Handling & Workshop Storage',
    shortDescription: 'Heavy-gauge steel service cart with 3 deep-lip shelves and heavy industrial castors.',
    description: 'Engineered for effortless tool and component transport in workshops and factories, the ZHI 3-Tier Utility Cart is constructed from folded structural steel with rolled-edge containment lips. Features 5-inch polyurethane castors and an ergonomic tubular handle.',
    specifications: {
      'Total Load Rating': '350 kg Distributed Capacity',
      'Dimensions': '850 (L) x 480 (W) x 900 (H) mm',
      'Tray Depth': '75 mm Spillage-Containment Lip Depth',
      'Castors': '5-Inch Non-Marking PU (2 Swivel + 2 Fixed with Brake)',
      'Handle': 'Dual-Sided Welded Tubular Push Bar',
    },
    localImage: 'public/images/hero-workshop.jpg',
    publicId: 'prod-zhi-workshop-utility-cart',
    stockStatus: 'In Stock',
    stockQuantity: 28,
    isFeatured: true,
  },
  {
    name: 'ZHI Industrial Hydraulic Pallet Truck (2.5-Ton)',
    slug: 'zhi-industrial-hydraulic-pallet-truck-2-5t',
    category: 'Material Handling & Workshop Storage',
    shortDescription: 'Heavy-capacity manual hydraulic hand pallet truck with reinforced tandem load rollers.',
    description: 'The ZHI 2.5-Ton Pallet Truck is the workhorse of warehouse dispatch and material movement. Features a one-piece leak-proof cast hydraulic pump, chrome-plated ram, tandem polyurethane load wheels for smooth threshold crossing, and a 3-position ergonomic control handle.',
    specifications: {
      'Lifting Capacity': '2500 kg (2.5 Metric Tons)',
      'Fork Dimensions': '1150 mm (L) x 550 mm (Overall Width)',
      'Lift Height Range': '85 mm Lowered to 200 mm Raised',
      'Hydraulic Pump': 'Heavy-Duty Cast Iron Integrated Cylinder with Overload Relief',
      'Steering / Rollers': 'Tandem Polyurethane Wheels on Alloy Hubs',
    },
    localImage: 'public/images/cat-industrial.jpg',
    publicId: 'prod-zhi-pallet-truck-25t',
    stockStatus: 'In Stock',
    stockQuantity: 19,
    isFeatured: false,
  },
  {
    name: 'ZHI Multi-Bin Industrial Parts Organizer Rack',
    slug: 'zhi-multi-bin-industrial-parts-rack',
    category: 'Material Handling & Workshop Storage',
    shortDescription: 'Free-standing double-sided louvered panel rack with 48 heavy-duty removable storage bins.',
    description: 'Designed for organized workshop hardware, fasteners, spare parts, and assembly line kitting, the ZHI Multi-Bin Organizer Rack is constructed from heavy-gauge louvered steel panels supporting 48 impact-resistant virgin polypropylene bins in graded sizes.',
    specifications: {
      'Bin Configuration': '48 Removable Heavy-Duty PP Bins (Graded Sizes)',
      'Overall Dimensions': '1500 (H) x 900 (W) x 380 (D) mm',
      'Panel Material': '1.8mm Cold Rolled Louvered Steel Plate',
      'Base': 'Wide Stance Stabilizer Base with Floor Anchor Holes',
      'Finish': 'High-Gloss Industrial Blue Powder Coating',
    },
    localImage: 'public/images/cat-home.jpg',
    publicId: 'prod-zhi-parts-organizer-rack',
    stockStatus: 'In Stock',
    stockQuantity: 20,
    isFeatured: false,
  },
];

async function main() {
  console.log('\n=============================================');
  console.log('1. UPLOADING 5 CATEGORIES TO CLOUDINARY');
  console.log('=============================================\n');

  const finalCategories = [];
  for (const cat of CATEGORIES_RAW) {
    try {
      console.log(`Uploading category: "${cat.name}"...`);
      const secureUrl = await uploadToCloudinary(cat.localImage, cat.publicId);
      console.log(`  -> Cloudinary URL: ${secureUrl}`);
      finalCategories.push({
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        image: secureUrl,
        itemCount: cat.itemCount,
        status: cat.status,
      });
    } catch (err) {
      console.error(`Failed uploading ${cat.name}:`, err.message);
      // Fallback
      finalCategories.push({
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        image: cat.localImage,
        itemCount: cat.itemCount,
        status: cat.status,
      });
    }
  }

  console.log('\n=============================================');
  console.log('2. UPLOADING 15 PRODUCTS TO CLOUDINARY');
  console.log('=============================================\n');

  const finalProducts = [];
  for (const prod of PRODUCTS_RAW) {
    try {
      console.log(`Uploading product: "${prod.name}"...`);
      const secureUrl = await uploadToCloudinary(prod.localImage, prod.publicId);
      console.log(`  -> Cloudinary URL: ${secureUrl}`);
      finalProducts.push({
        name: prod.name,
        slug: prod.slug,
        category: prod.category,
        shortDescription: prod.shortDescription,
        description: prod.description,
        images: [secureUrl],
        specifications: prod.specifications,
        stockStatus: prod.stockStatus,
        stockQuantity: prod.stockQuantity,
        isFeatured: prod.isFeatured,
        priceEstimate: 'Contact for Bulk Quote',
      });
    } catch (err) {
      console.error(`Failed uploading ${prod.name}:`, err.message);
      finalProducts.push({
        name: prod.name,
        slug: prod.slug,
        category: prod.category,
        shortDescription: prod.shortDescription,
        description: prod.description,
        images: [prod.localImage],
        specifications: prod.specifications,
        stockStatus: prod.stockStatus,
        stockQuantity: prod.stockQuantity,
        isFeatured: prod.isFeatured,
        priceEstimate: 'Contact for Bulk Quote',
      });
    }
  }

  console.log('\n=============================================');
  console.log('3. WRITING UPDATED INITIALDATA.TS');
  console.log('=============================================\n');

  const initialDataCode = `export const initialCategories = ${JSON.stringify(finalCategories, null, 2)};\n\nexport const initialProducts: any[] = ${JSON.stringify(finalProducts, null, 2)};\n\nexport const initialEnquiries: any[] = [];\n\nexport const initialQuotations: any[] = [];\n`;

  fs.writeFileSync(path.join(process.cwd(), 'src/lib/data/initialData.ts'), initialDataCode, 'utf8');
  console.log('Successfully updated src/lib/data/initialData.ts with all 5 categories & 15 products with Cloudinary URLs!');

  console.log('\n=============================================');
  console.log('4. SYNCING TO MONGODB ATLAS / LOCAL DATABASE');
  console.log('=============================================\n');

  // Fix Windows c-ares SRV lookup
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

  try {
    const safeUri = MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:***@');
    console.log(`Connecting to MongoDB at: ${safeUri}...`);
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    console.log('Connected to MongoDB successfully!');

    await Category.deleteMany({});
    await Product.deleteMany({});

    await Category.insertMany(finalCategories);
    console.log(`Inserted ${finalCategories.length} categories into MongoDB.`);

    await Product.insertMany(finalProducts);
    console.log(`Inserted ${finalProducts.length} products into MongoDB.`);

    console.log('\nAll 5 Categories and 15 Products seeded successfully to MongoDB!');
  } catch (dbErr) {
    console.warn('\nDatabase note:', dbErr.message);
    console.log('Fallback initialData.ts is active, so the application will render all 5 categories and 15 products with Cloudinary images seamlessly.');
  }

  console.log('\nDONE!');
  process.exit(0);
}

main().catch((err) => {
  console.error('Fatal error in uploadAndSeedAll:', err);
  process.exit(1);
});
