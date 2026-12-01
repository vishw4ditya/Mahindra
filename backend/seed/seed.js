// One-time migration of the original MySQL data into MongoDB.
// Run with: npm run seed
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");

const Admin = require("../models/Admin");
const Branch = require("../models/Branch");
const Product = require("../models/Product");

const branches = [
  { name: "BIRATNAGAR", address: "Biratnagar, Morang District, Koshi Province, Nepal" },
  { name: "DHARAN", address: "Dharan, Sunsari District, Koshi Province, Nepal" },
  { name: "DHANKUTA", address: "Dhankuta, Dhankuta District, Koshi Province, Nepal" },
  { name: "BHOJPUR", address: "Bhojpur, Bhojpur District, Koshi Province, Nepal" },
  { name: "BIRATCHOWK", address: "Biratchowk, Morang District, Koshi Province, Nepal" },
  { name: "URLABARI", address: "Urlabari, Morang District, Koshi Province, Nepal" },
  { name: "DHAMAK", address: "Dhamak, Jhapa District, Koshi Province, Nepal" },
  { name: "BIRTAMOD", address: "Birtamod, Jhapa District, Koshi Province, Nepal" },
  { name: "DHULABARI", address: "Dhulabari, Jhapa District, Koshi Province, Nepal" },
  { name: "CHANDRAGADHI", address: "Chandragadhi, Jhapa District, Koshi Province, Nepal" },
].map((b) => ({ ...b, phone: "18001371862", email: "info@mahindrazone.in" }));

// Extra gallery images from the old `product_image` table, keyed by product_code
const galleryByCode = {
  91095: ["30752-tube.jpg"],
  89293: ["91182-solenoid-valve.jpg", "37465-solenoid-valve.jpg"],
  10387: ["55684-product-8-sm.jpg"],
  9681: ["82202-pressure-switch.jpg"],
  67390: ["19281-clamp.jpg"],
  60908: ["47114-frp-vessel-tank.jpg"],
  77989: ["38262-flow-restrictor.jpg"],
  3895: ["48727-C-304.jpg"],
  84280: ["92514-C-278-3-s.jpg"],
  35767: ["76364-C-275-s.jpg"],
  76866: ["4478-C-101-124.jpg"],
  48111: ["93863-product-7-sm.jpg"],
  9905: ["24561-131.jpg"],
  49117: ["31151-brass-ball-valve.jpg"],
  93447: ["73514-automatic-shut-off-valves.jpg"],
  44501: ["51483-C-228.jpg"],
};

const products = [
  { productCode: "56883", type: "Domestic Filter", productName: "MZ1103 PREMIUM", model: "MZ1103 PREMIUM", purificationBy: "RO,UF,MINRAL,COPPER,TDS CONTROLER", storageVol: "12 LTR", details: "MULTI STAGE FILTER", mainImage: "76094-4.png", price: 27000 },
  { productCode: "62998", type: "Domestic Filter", productName: "MZ1102 PREMIUM PLUS", model: "MZ1102 PREMIUM PLUS", purificationBy: "RO,UF,MINRAL,COPPER,TDS CONTROLER", activatedMineralCartridgeMode: "HOT & NORMAL", storageVol: "12 LTR", details: "MULTI STAGE FILTER", mainImage: "55615-2.png", price: 30500 },
  { productCode: "67159", type: "Domestic Filter", productName: "MZ1101 PREMIUM CROWN", model: "MZ1101 PREMIUM CROWN", purificationBy: "ALKALINE,RO,UF,MINRAL,COPPER,TDS CONTROLER", activatedMineralCartridgeMode: "MINRAL", storageVol: "12 LTR", details: "MULTI STAGE FILTER", mainImage: "32517-3.png", price: 27500 },
  { productCode: "23077", type: "Industrial Plant", productName: "MZ1112 SEMI COMMERCIAL", model: "MZ1112 SEMI COMMERCIAL", purificationBy: "RO,TDS CONTROLER", storageVol: "150 LPH", mainImage: "64154-1.png", price: 250000 },
  { productCode: "30559", type: "Industrial Plant", productName: "MZ2202 PREMIUM COMMERCIAL", model: "MZ1110 PREMIUM COMMERCIAL", purificationBy: "RO,UF,MINRAL,COPPER,TDS CONTROLER", storageVol: "250 LPH", mainImage: "30065-5.png", price: 250000 },
  { productCode: "44501", type: "Domestic Parts", productName: "Hot Cold Nippal Set", mainImage: "53123-C-228.jpg" },
  { productCode: "93447", type: "Domestic Parts", productName: "Automatic Shut-Off Valves", mainImage: "77427-automatic-shut-off-valves.jpg" },
  { productCode: "30986", type: "Domestic Filter", productName: "Jumbo Housing", mainImage: "8240-B12.jpg" },
  { productCode: "5844", type: "Domestic Parts", productName: "Ball Valve", mainImage: "20795-ball-valve.jpg" },
  { productCode: "49117", type: "Domestic Parts", productName: "Brass Ball Valve", mainImage: "19878-brass-ball-valve.jpg" },
  { productCode: "9905", type: "Domestic Parts", productName: "Elbow Fitting", mainImage: "10728-131.jpg" },
  { productCode: "76866", type: "Domestic Parts", productName: "Pressure Tank", mainImage: "40525-C-101-124.jpg" },
  { productCode: "48111", type: "Domestic Parts", productName: "Housing", mainImage: "40970-B10.jpg" },
  { productCode: "16167", type: "Industrial Parts", productName: "Flow Meter", details: "<p>Domestic Parts</p>", mainImage: "55208-C-263-s.jpg" },
  { productCode: "35767", type: "Domestic Parts", productName: "TDS Meter", mainImage: "6766-C-275-s.jpg" },
  { productCode: "84280", type: "Domestic Parts", productName: "Electrolizer Meter", mainImage: "52661-C-278-3-s.jpg" },
  { productCode: "3895", type: "Industrial Parts", productName: "Pressure Gauge", details: "<p>Domestic Parts</p>", mainImage: "23324-C-304.jpg" },
  { productCode: "77989", type: "Domestic Parts", productName: "Flow Restrictor", mainImage: "47661-flow-restrictor.jpg" },
  { productCode: "60908", type: "Industrial Parts", productName: "FRP Vessel Tank", details: "<p>Domestic Parts</p>", mainImage: "54904-frp-vessel-tank.jpg" },
  { productCode: "67390", type: "Domestic Parts", productName: "Clamp", mainImage: "65405-clamp.jpg" },
  { productCode: "9681", type: "Domestic Parts", productName: "Pressure Switch", mainImage: "26193-pressure-switch.jpg" },
  { productCode: "89293", type: "Domestic Parts", productName: "Solenoid Valve", mainImage: "67744-solenoid-valve.jpg" },
  { productCode: "91095", type: "Domestic Parts", productName: "RO Pipe Tube", mainImage: "46462-tube.jpg" },
  { productCode: "10387", type: "Domestic Parts", productName: "Product 8", mainImage: "78069-product-8-sm.jpg" },
];

async function run() {
  await connectDB();

  console.log("Clearing existing Admin, Branch and Product collections...");
  await Promise.all([Admin.deleteMany({}), Branch.deleteMany({}), Product.deleteMany({})]);

  console.log("Seeding admin user...");
  const hashed = await bcrypt.hash("123@mahindrazone.in", 10);
  await Admin.create({ username: "mahindrazone", password: hashed, name: "Shivam Singh", role: "Admin" });

  console.log("Seeding branches...");
  await Branch.insertMany(branches);

  console.log("Seeding products...");
  for (const p of products) {
    await Product.create({
      ...p,
      status: "Yes",
      images: galleryByCode[p.productCode] || [],
    });
  }

  console.log("Seed complete.");
  console.log("Admin login -> username: mahindrazone | password: 123@mahindrazone.in");
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
