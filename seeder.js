const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Marketplace = require('./models/marketplace'); // <-- IMPORTANT: Make sure this path is correct!

// Load environment variables from .env file
dotenv.config();

// Data with all dates updated to 03/10/2025
const expandedKeralaMarketData = [
  {
    commodity: "Coconut",
    state: "Kerala",
    district: "Thrissur",
    market: "Thrissur Market",
    arrival_date: "03/10/2025",
    min_price: "3100",
    max_price: "3450",
    modal_price: "3300"
  },
  {
    commodity: "Rice",
    state: "Kerala",
    district: "Palakkad",
    market: "Palakkad APMC",
    arrival_date: "03/10/2025",
    min_price: "2400",
    max_price: "2700",
    modal_price: "2550"
  },
  {
    commodity: "Black Pepper",
    state: "Kerala",
    district: "Idukki",
    market: "Kattappana Spice Market",
    arrival_date: "03/10/2025",
    min_price: "58000",
    max_price: "62000",
    modal_price: "60500"
  },
  {
    commodity: "Rubber",
    state: "Kerala",
    district: "Kottayam",
    market: "Kottayam Rubber Board",
    arrival_date: "03/10/2025",
    min_price: "16500",
    max_price: "17200",
    modal_price: "16900"
  },
  {
    commodity: "Banana",
    state: "Kerala",
    district: "Ernakulam",
    market: "Kochi Market",
    arrival_date: "03/10/2025",
    min_price: "2800",
    max_price: "3300",
    modal_price: "3100"
  },
  {
    commodity: "Cardamom",
    state: "Kerala",
    district: "Idukki",
    market: "Vandanmedu Spices Park",
    arrival_date: "03/10/2025",
    min_price: "125000",
    max_price: "140000",
    modal_price: "133000"
  },
  {
    commodity: "Ginger",
    state: "Kerala",
    district: "Wayanad",
    market: "Kalpetta Market",
    arrival_date: "03/10/2025",
    min_price: "6500",
    max_price: "7800",
    modal_price: "7100"
  },
  {
    commodity: "Cashew Nut",
    state: "Kerala",
    district: "Kannur",
    market: "Kannur Market",
    arrival_date: "03/10/2025",
    min_price: "8500",
    max_price: "9800",
    modal_price: "9200"
  },
  {
    commodity: "Tapioca",
    state: "Kerala",
    district: "Thiruvananthapuram",
    market: "Chalai Market",
    arrival_date: "03/10/2025",
    min_price: "1600",
    max_price: "1900",
    modal_price: "1750"
  },
  {
    commodity: "Arecanut",
    state: "Kerala",
    district: "Kozhikode",
    market: "Kozhikode Valiya Angadi",
    arrival_date: "03/10/2025",
    min_price: "32000",
    max_price: "35000",
    modal_price: "33500"
  },
  {
    commodity: "Pineapple",
    state: "Kerala",
    district: "Ernakulam",
    market: "Vazhakulam Market",
    arrival_date: "03/10/2025",
    min_price: "2900",
    max_price: "3400",
    modal_price: "3200"
  },
  {
    commodity: "Coffee",
    state: "Kerala",
    district: "Wayanad",
    market: "Sulthan Bathery",
    arrival_date: "03/10/2025",
    min_price: "7500",
    max_price: "8200",
    modal_price: "7900"
  },
  {
    commodity: "Tea (Green Leaf)",
    state: "Kerala",
    district: "Idukki",
    market: "Munnar Tea Auction",
    arrival_date: "03/10/2025",
    min_price: "1100",
    max_price: "1400",
    modal_price: "1250"
  },
  {
    commodity: "Jackfruit",
    state: "Kerala",
    district: "Pathanamthitta",
    market: "Ranni Market",
    arrival_date: "03/10/2025",
    min_price: "1500",
    max_price: "1800",
    modal_price: "1650"
  },
  {
    commodity: "Tomato",
    state: "Kerala",
    district: "Palakkad",
    market: "Chittur Market",
    arrival_date: "03/10/2025",
    min_price: "2100",
    max_price: "2500",
    modal_price: "2300"
  },
  {
    commodity: "Okra (Ladies Finger)",
    state: "Kerala",
    district: "Malappuram",
    market: "Manjeri Market",
    arrival_date: "03/10/2025",
    min_price: "2400",
    max_price: "2800",
    modal_price: "2600"
  },
  {
    commodity: "Bitter Gourd",
    state: "Kerala",
    district: "Kollam",
    market: "Kollam Market",
    arrival_date: "03/10/2025",
    min_price: "2800",
    max_price: "3200",
    modal_price: "3000"
  },
  {
    commodity: "Coconut",
    state: "Kerala",
    district: "Kozhikode",
    market: "Kozhikode Market",
    arrival_date: "03/10/2025",
    min_price: "3050",
    max_price: "3400",
    modal_price: "3250"
  },
  {
    commodity: "Rice",
    state: "Kerala",
    district: "Alappuzha",
    market: "Kuttanad Market",
    arrival_date: "03/10/2025",
    min_price: "2450",
    max_price: "2750",
    modal_price: "2600"
  },
  {
    commodity: "Turmeric",
    state: "Kerala",
    district: "Idukki",
    market: "Adimali Market",
    arrival_date: "03/10/2025",
    min_price: "7200",
    max_price: "8000",
    modal_price: "7600"
  },
  {
    commodity: "Nutmeg",
    state: "Kerala",
    district: "Thrissur",
    market: "Chalakudy Market",
    arrival_date: "03/10/2025",
    min_price: "25000",
    max_price: "28000",
    modal_price: "26500"
  },
  {
    commodity: "Elephant Foot Yam",
    state: "Kerala",
    district: "Kottayam",
    market: "Pala Market",
    arrival_date: "03/10/2025",
    min_price: "2200",
    max_price: "2500",
    modal_price: "2350"
  },
  {
    commodity: "Rubber",
    state: "Kerala",
    district: "Pathanamthitta",
    market: "Thiruvalla Market",
    arrival_date: "03/10/2025",
    min_price: "16400",
    max_price: "17100",
    modal_price: "16800"
  },
  {
    commodity: "Arecanut",
    state: "Kerala",
    district: "Kasaragod",
    market: "Kasaragod Market",
    arrival_date: "03/10/2025",
    min_price: "32500",
    max_price: "35500",
    modal_price: "34000"
  },
  {
    commodity: "Cashew Nut",
    state: "Kerala",
    district: "Kollam",
    market: "Kollam Cashew Hub",
    arrival_date: "03/10/2025",
    min_price: "8800",
    max_price: "10200",
    modal_price: "9500"
  },
  {
    commodity: "Cucumber",
    state: "Kerala",
    district: "Alappuzha",
    market: "Cherthala Market",
    arrival_date: "03/10/2025",
    min_price: "1800",
    max_price: "2200",
    modal_price: "2000"
  },
  {
    commodity: "Clove",
    state: "Kerala",
    district: "Idukki",
    market: "Nedumkandam Market",
    arrival_date: "03/10/2025",
    min_price: "75000",
    max_price: "82000",
    modal_price: "79000"
  },
  {
    commodity: "Mango",
    state: "Kerala",
    district: "Palakkad",
    market: "Muthalamada Market",
    arrival_date: "03/10/2025",
    min_price: "4500",
    max_price: "6000",
    modal_price: "5200"
  },
  {
    commodity: "Black Pepper",
    state: "Kerala",
    district: "Wayanad",
    market: "Mananthavady Spice",
    arrival_date: "03/10/2025",
    min_price: "57500",
    max_price: "61500",
    modal_price: "59000"
  },
  {
    commodity: "Banana",
    state: "Kerala",
    district: "Thrissur",
    market: "Kodungallur Market",
    arrival_date: "03/10/2025",
    min_price: "2900",
    max_price: "3400",
    modal_price: "3150"
  },
  {
    commodity: "Ginger",
    state: "Kerala",
    district: "Ernakulam",
    market: "Muvattupuzha Market",
    arrival_date: "03/10/2025",
    min_price: "6700",
    max_price: "7900",
    modal_price: "7300"
  },
  {
    commodity: "Coconut",
    state: "Kerala",
    district: "Alappuzha",
    market: "Kayamkulam Market",
    arrival_date: "03/10/2025",
    min_price: "3000",
    max_price: "3350",
    modal_price: "3200"
  },
  {
    commodity: "Tapioca",
    state: "Kerala",
    district: "Kollam",
    market: "Punalur Market",
    arrival_date: "03/10/2025",
    min_price: "1650",
    max_price: "1950",
    modal_price: "1800"
  },
  {
    commodity: "Rice",
    state: "Kerala",
    district: "Thrissur",
    market: "Irinjalakuda Market",
    arrival_date: "03/10/2025",
    min_price: "2500",
    max_price: "2800",
    modal_price: "2650"
  },
  {
    commodity: "Rubber",
    state: "Kerala",
    district: "Malappuram",
    market: "Nilambur Market",
    arrival_date: "03/10/2025",
    min_price: "16200",
    max_price: "16900",
    modal_price: "16600"
  },
  {
    commodity: "Cinnamon",
    state: "Kerala",
    district: "Idukki",
    market: "Kattappana Spice Market",
    arrival_date: "03/10/2025",
    min_price: "35000",
    max_price: "38000",
    modal_price: "36500"
  },
  {
    commodity: "Brinjal",
    state: "Kerala",
    district: "Thiruvananthapuram",
    market: "Chalai Market",
    arrival_date: "03/10/2025",
    min_price: "2200",
    max_price: "2600",
    modal_price: "2400"
  }
];


// Connect to MongoDB
const connectDB = async () => {
  try {
    // Make sure your connection string is correct
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/farmfriend");
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

// Function to import data
const importData = async () => {
  try {
    // Clear existing data in the Marketplace collection
    await Marketplace.deleteMany();

    // Insert the new, updated data
    await Marketplace.insertMany(expandedKeralaMarketData);

    console.log('✅ Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error importing data: ${error}`);
    process.exit(1);
  }
};

// Function to destroy data
const destroyData = async () => {
  try {
    await Marketplace.deleteMany();
    console.log('✅ Data Destroyed Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error destroying data: ${error}`);
    process.exit(1);
  }
};

// Main execution logic
const run = async () => {
  await connectDB();

  // Check for command line arguments to decide whether to import or destroy
  if (process.argv[2] === '-d') {
    await destroyData();
  } else {
    await importData();
  }
};

run();

