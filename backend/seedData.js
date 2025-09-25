const ProductModel = require('./model/ProductModel');
const userModel = require('./model/userModel');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: './config/config.env' });

// Sample hydraulics and pneumatics products - 36 total (3 per category)
const sampleProducts = [
  // HYDRAULICS - HOSES (3 products)
  {
    name: "High Pressure Hydraulic Hose - R2AT",
    category: "Hydraulics > Hoses",
    price: 1850,
    Stock: 45,
    brand: "Parker",
    sku: "HOSE-R2AT-12",
    isFeatured: true,
    description: "Two-wire spiral hydraulic hose for high pressure applications in construction and mining equipment.",
    info: "Premium quality SAE 100R2AT compliant hydraulic hose with excellent abrasion resistance.",
    images: [
      {
        product_id: "hose001",
        url: "https://www.flexiblerubberhoses.com/photo/pl16722026-sae_100_r2at_din_en_853_2sn_high_pressure_hydraulic_hose_in_smooth_surface.jpg"
      }
    ],
    specs: {
      pressureRating: "5800 PSI",
      diameter: "1/2 inch",
      flowRate: "25 LPM",
      material: "Steel Wire Reinforced Rubber",
      connectionType: "JIC/NPT",
      temperatureRange: "-40°C to 120°C"
    },
    ratings: 4.7,
    numOfReviews: 18,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Medium Pressure Hydraulic Hose - R1AT",
    category: "Hydraulics > Hoses",
    price: 980,
    Stock: 60,
    brand: "Gates",
    sku: "HOSE-R1AT-08",
    isFeatured: false,
    description: "Single-wire braided hydraulic hose for medium pressure hydraulic systems.",
    info: "SAE 100R1AT standard hose suitable for general purpose hydraulic applications.",
    images: [
      {
        product_id: "hose002",
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlc5Jh4xdgldVTrfwsEFpbo7jdCmAmOAdfIA&s"
      }
    ],
    specs: {
      pressureRating: "3200 PSI",
      diameter: "3/8 inch",
      flowRate: "18 LPM",
      material: "Steel Wire Braided Rubber",
      connectionType: "NPT",
      temperatureRange: "-40°C to 100°C"
    },
    ratings: 4.3,
    numOfReviews: 14,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Compact Hydraulic Hose - R6",
    category: "Hydraulics > Hoses",
    price: 750,
    Stock: 80,
    brand: "Eaton",
    sku: "HOSE-R6-06",
    isFeatured: false,
    description: "Low pressure return line hydraulic hose for compact mobile equipment.",
    info: "SAE 100R6 specification hose ideal for suction and return applications.",
    images: [
      {
        product_id: "hose003",
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpFJO28swKsQ50EgOJ6hw6529lktELYgcQ9w&s"
      }
    ],
    specs: {
      pressureRating: "300 PSI",
      diameter: "1 inch",
      flowRate: "45 LPM",
      material: "Textile Braided Rubber",
      connectionType: "Hose Clamps",
      temperatureRange: "-40°C to 100°C"
    },
    ratings: 4.1,
    numOfReviews: 9,
    user: "admin_user_id_here",
    reviews: []
  },
  // HYDRAULICS - FITTINGS (3 products)
  {
    name: "JIC Hydraulic Fitting - Male Connector",
    category: "Hydraulics > Fittings",
    price: 180,
    Stock: 150,
    brand: "Parker",
    sku: "FIT-JIC-M12",
    isFeatured: false,
    description: "37° JIC male hydraulic fitting for high pressure connections.",
    info: "Precision machined steel fitting with zinc plating for corrosion resistance.",
    images: [
      {
        product_id: "fitting001",
        url: "https://cdn.ready-market.com.tw/66ebd90a/Templates/pic/m/JIC-37-degree-Flare-Hydraulic-Fittings-Male-Connectors-with-O-ring-Design.jpg?v=a46a8ce9"
      }
    ],
    specs: {
      pressureRating: "6000 PSI",
      diameter: "3/4 inch",
      material: "Carbon Steel",
      connectionType: "JIC 37°",
      temperatureRange: "-54°C to 204°C"
    },
    ratings: 4.6,
    numOfReviews: 22,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "NPT Hydraulic Elbow - 90 Degree",
    category: "Hydraulics > Fittings",
    price: 95,
    Stock: 200,
    brand: "Gates",
    sku: "FIT-NPT-EL90",
    isFeatured: false,
    description: "90-degree elbow fitting for NPT threaded hydraulic connections.",
    info: "Forged brass construction with excellent durability and leak-proof performance.",
    images: [
      {
        product_id: "fitting002",
        url: "https://m.media-amazon.com/images/I/61PI-XbGkHL.jpg"
      }
    ],
    specs: {
      pressureRating: "3000 PSI",
      diameter: "1/2 inch",
      material: "Forged Brass",
      connectionType: "NPT",
      temperatureRange: "-40°C to 150°C"
    },
    ratings: 4.4,
    numOfReviews: 16,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "BSP Hydraulic Adapter - Straight",
    category: "Hydraulics > Fittings",
    price: 125,
    Stock: 120,
    brand: "Eaton",
    sku: "FIT-BSP-ST16",
    isFeatured: false,
    description: "BSP threaded straight hydraulic adapter for metric connections.",
    info: "Stainless steel construction suitable for corrosive environments.",
    images: [
      {
        product_id: "fitting003",
        url: "https://5.imimg.com/data5/SELLER/Default/2022/6/PU/XA/RI/143896201/hydraulic-bsp-straight-fitting-500x500.jpg"
      }
    ],
    specs: {
      pressureRating: "4500 PSI",
      diameter: "5/8 inch",
      material: "Stainless Steel 316",
      connectionType: "BSP",
      temperatureRange: "-40°C to 200°C"
    },
    ratings: 4.5,
    numOfReviews: 11,
    user: "admin_user_id_here",
    reviews: []
  },

  // HYDRAULICS - CYLINDERS (3 products)
  {
    name: "Heavy Duty Hydraulic Cylinder - Welded",
    category: "Hydraulics > Cylinders",
    price: 12500,
    Stock: 8,
    brand: "Rexroth",
    sku: "CYL-HD-WE200",
    isFeatured: true,
    description: "Welded construction hydraulic cylinder for heavy industrial applications.",
    info: "High strength steel construction with chrome plated rod and precision seals.",
    images: [
      {
        product_id: "cylinder001",
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrdsQIY06kKRYbpEsDi24Lq_k2UVZGzAMBLA&s"
      }
    ],
    specs: {
      pressureRating: "3500 PSI",
      diameter: "200 mm",
      strokeLength: "800 mm",
      material: "Welded Steel",
      connectionType: "SAE Flange",
      temperatureRange: "-30°C to 110°C"
    },
    ratings: 4.8,
    numOfReviews: 6,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Tie Rod Hydraulic Cylinder - Standard",
    category: "Hydraulics > Cylinders",
    price: 6800,
    Stock: 15,
    brand: "Parker",
    sku: "CYL-TR-ST100",
    isFeatured: false,
    description: "NFPA tie rod hydraulic cylinder for general industrial use.",
    info: "NFPA standard mounting with replaceable wear bands and seals.",
    images: [
      {
        product_id: "cylinder002",
        url: "https://5.imimg.com/data5/FJ/ON/FW/SELLER-1622400/hydraulic-tie-rod-cylinders-500x500.jpg"
      }
    ],
    specs: {
      pressureRating: "3000 PSI",
      diameter: "100 mm",
      strokeLength: "500 mm",
      material: "Tie Rod Steel",
      connectionType: "NFPA Mount",
      temperatureRange: "-20°C to 100°C"
    },
    ratings: 4.5,
    numOfReviews: 12,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Compact Hydraulic Cylinder - Single Acting",
    category: "Hydraulics > Cylinders",
    price: 3200,
    Stock: 25,
    brand: "Eaton",
    sku: "CYL-CP-SA50",
    isFeatured: false,
    description: "Single acting compact hydraulic cylinder for space-constrained applications.",
    info: "Spring return design with compact footprint and reliable operation.",
    images: [
      {
        product_id: "cylinder003",
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqsZzDN0tk96YXPmRsUHSIaUd1gINz6_m8hA&s"
      }
    ],
    specs: {
      pressureRating: "2500 PSI",
      diameter: "50 mm",
      strokeLength: "200 mm",
      material: "Aluminum Body",
      connectionType: "Threaded",
      temperatureRange: "-10°C to 80°C"
    },
    ratings: 4.2,
    numOfReviews: 8,
    user: "admin_user_id_here",
    reviews: []
  },

  // HYDRAULICS - PUMPS (3 products)
  {
    name: "Variable Displacement Piston Pump",
    category: "Hydraulics > Pumps",
    price: 18500,
    Stock: 5,
    brand: "Rexroth",
    sku: "PUMP-VD-PIS140",
    isFeatured: true,
    description: "Variable displacement axial piston pump for precise flow control.",
    info: "High efficiency pump with load sensing control for optimal energy savings.",
    images: [
      {
        product_id: "pump001",
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZx950NMiOB-IKnMQOmx9u9csbmASqYJW8XA&s"
      }
    ],
    specs: {
      pressureRating: "350 Bar",
      flowRate: "140 LPM",
      material: "Cast Iron",
      connectionType: "SAE Flange",
      temperatureRange: "-30°C to 100°C"
    },
    ratings: 4.9,
    numOfReviews: 4,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "External Gear Hydraulic Pump",
    category: "Hydraulics > Pumps",
    price: 8500,
    Stock: 12,
    brand: "Parker",
    sku: "PUMP-EG-GP80",
    isFeatured: false,
    description: "External gear pump for medium pressure hydraulic systems.",
    info: "Robust gear pump design with excellent volumetric efficiency.",
    images: [
      {
        product_id: "pump002",
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf4cwlkElhN4wXvFKqNSBwfkPM3FISzISGNw&s"
      }
    ],
    specs: {
      pressureRating: "250 Bar",
      flowRate: "80 LPM",
      material: "Cast Iron",
      connectionType: "BSP",
      temperatureRange: "-20°C to 90°C"
    },
    ratings: 4.6,
    numOfReviews: 9,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Hand Operated Hydraulic Pump",
    category: "Hydraulics > Pumps",
    price: 2800,
    Stock: 20,
    brand: "Enerpac",
    sku: "PUMP-HO-HP35",
    isFeatured: false,
    description: "Manual hydraulic pump for portable hydraulic tools and testing.",
    info: "Lightweight aluminum construction with pressure gauge and relief valve.",
    images: [
      {
        product_id: "pump003",
        url: "https://m.media-amazon.com/images/I/51FzcYW895L._UF1000,1000_QL80_.jpg"
      }
    ],
    specs: {
      pressureRating: "700 Bar",
      flowRate: "1.5 LPM",
      material: "Aluminum Alloy",
      connectionType: "Quick Connect",
      temperatureRange: "-10°C to 60°C"
    },
    ratings: 4.3,
    numOfReviews: 7,
    user: "admin_user_id_here",
    reviews: []
  },
  // HYDRAULICS - VALVES (3 products)
  {
    name: "Directional Control Valve - 4/3 Way",
    category: "Hydraulics > Valves",
    price: 4200,
    Stock: 18,
    brand: "Rexroth",
    sku: "VALVE-DC-43-NG10",
    isFeatured: false,
    description: "4/3 way directional control valve with spring return to center.",
    info: "NG10 valve with manual override and position indicator for reliable operation.",
    images: [
      {
        product_id: "valve001",
        url: "https://5.imimg.com/data5/SELLER/Default/2021/8/TR/ME/TK/7800887/4-2-and-4-3-way-directional-valves.jpg"
      }
    ],
    specs: {
      pressureRating: "315 Bar",
      flowRate: "100 LPM",
      material: "Steel Body",
      connectionType: "NG10 Subplate",
      temperatureRange: "-30°C to 80°C"
    },
    ratings: 4.7,
    numOfReviews: 13,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Pressure Relief Valve - Pilot Operated",
    category: "Hydraulics > Valves",
    price: 1850,
    Stock: 35,
    brand: "Parker",
    sku: "VALVE-PR-PO250",
    isFeatured: false,
    description: "Pilot operated pressure relief valve for system protection.",
    info: "Accurate pressure control with stable operation and low pressure drop.",
    images: [
      {
        product_id: "valve002",
        url: "https://www.trilliumflow.com/wp-content/uploads/2020/06/Sarasin_78_Series_Pilot_Operated_Pressure_Relief_Valve_7.png"
      }
    ],
    specs: {
      pressureRating: "350 Bar",
      flowRate: "200 LPM",
      material: "Steel Body",
      connectionType: "NG16 Subplate",
      temperatureRange: "-30°C to 100°C"
    },
    ratings: 4.5,
    numOfReviews: 19,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Flow Control Valve - Throttle Check",
    category: "Hydraulics > Valves",
    price: 980,
    Stock: 45,
    brand: "Eaton",
    sku: "VALVE-FC-TC08",
    isFeatured: false,
    description: "Throttle check valve for precise flow control in one direction.",
    info: "Brass construction with fine adjustment for accurate speed control.",
    images: [
      {
        product_id: "valve003",
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTShzr_hSCtfMETQ-L7dS2jrmJDxCUB8O-4Bw&s"
      }
    ],
    specs: {
      pressureRating: "250 Bar",
      flowRate: "40 LPM",
      material: "Brass Body",
      connectionType: "NPT",
      temperatureRange: "-20°C to 80°C"
    },
    ratings: 4.3,
    numOfReviews: 15,
    user: "admin_user_id_here",
    reviews: []
  },

  // HYDRAULICS - FILTERS (3 products)
  {
    name: "Return Line Filter - High Flow",
    category: "Hydraulics > Filters",
    price: 1650,
    Stock: 25,
    brand: "Parker",
    sku: "FILTER-RL-HF120",
    isFeatured: false,
    description: "High flow return line filter for contamination control.",
    info: "Bypass valve and visual indicator for maintenance scheduling.",
    images: [
      {
        product_id: "filter001",
        url: "https://www.zinga.com/wp-content/uploads/2025/05/high-flow-single-element-tank-mounted-return-filter-96gpm.jpg"
      }
    ],
    specs: {
      pressureRating: "25 Bar",
      flowRate: "120 LPM",
      material: "Cast Iron Housing",
      connectionType: "SAE Flange",
      temperatureRange: "-30°C to 100°C"
    },
    ratings: 4.4,
    numOfReviews: 12,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Pressure Line Filter - Duplex",
    category: "Hydraulics > Filters",
    price: 3200,
    Stock: 15,
    brand: "Rexroth",
    sku: "FILTER-PL-DX60",
    isFeatured: false,
    description: "Duplex pressure line filter with changeover capability.",
    info: "Continuous operation during filter element replacement with bypass option.",
    images: [
      {
        product_id: "filter002",
        url: "https://www.parker.com/content/dam/Parker-com/Online/Product-Images/Hydraulic-Filter-Division-Europe/zoom_1000x1000/High-Pressure-In-Line-Duplex-Filter---22PD-32PD-Series_zm.jpg"
      }
    ],
    specs: {
      pressureRating: "350 Bar",
      flowRate: "60 LPM",
      material: "Steel Housing",
      connectionType: "BSP",
      temperatureRange: "-30°C to 100°C"
    },
    ratings: 4.6,
    numOfReviews: 8,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Suction Strainer - Tank Mount",
    category: "Hydraulics > Filters",
    price: 450,
    Stock: 50,
    brand: "Eaton",
    sku: "FILTER-SS-TM100",
    isFeatured: false,
    description: "Tank mounted suction strainer for pump protection.",
    info: "Stainless steel mesh construction with large filtration area.",
    images: [
      {
        product_id: "filter003",
        url: "https://3.imimg.com/data3/BD/QX/MY-684555/suction-strainer-tank-mounted-500x500.jpg"
      }
    ],
    specs: {
      pressureRating: "5 Bar",
      flowRate: "100 LPM",
      material: "Stainless Steel 316",
      connectionType: "BSP Thread",
      temperatureRange: "-20°C to 100°C"
    },
    ratings: 4.2,
    numOfReviews: 11,
    user: "admin_user_id_here",
    reviews: []
  },

  // HYDRAULICS - ACCUMULATORS (3 products)
  {
    name: "Bladder Accumulator - Nitrogen Charged",
    category: "Hydraulics > Accumulators",
    price: 5500,
    Stock: 10,
    brand: "Parker",
    sku: "ACC-BL-N2-5L",
    isFeatured: false,
    description: "Nitrogen charged bladder accumulator for energy storage.",
    info: "High quality bladder material with long service life and leak-free operation.",
    images: [
      {
        product_id: "accumulator001",
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyzZWto9x3ZN7jdycXRH6Iti8sE74EF-P_mw&s"
      }
      ],
    specs: {
      pressureRating: "350 Bar",
      material: "Carbon Steel Shell",
      connectionType: "SAE Flange",
      temperatureRange: "-30°C to 100°C"
    },
    ratings: 4.7,
    numOfReviews: 6,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Piston Accumulator - Heavy Duty",
    category: "Hydraulics > Accumulators",
    price: 7200,
    Stock: 8,
    brand: "Rexroth",
    sku: "ACC-PS-HD-10L",
    isFeatured: false,
    description: "Heavy duty piston accumulator for high volume applications.",
    info: "Forged steel construction with gas-tight sealing and position indicator.",
    images: [
      {
        product_id: "accumulator002",
        url: "https://tiimg.tistatic.com/fp/1/005/887/piston-accumulator-830.jpg"
      }
    ],
    specs: {
      pressureRating: "420 Bar",
      material: "Forged Steel",
      connectionType: "BSP",
      temperatureRange: "-20°C to 120°C"
    },
    ratings: 4.8,
    numOfReviews: 4,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Diaphragm Accumulator - Compact",
    category: "Hydraulics > Accumulators",
    price: 2800,
    Stock: 20,
    brand: "Eaton",
    sku: "ACC-DI-CP-2L",
    isFeatured: false,
    description: "Compact diaphragm accumulator for pulsation dampening.",
    info: "Elastomeric diaphragm with excellent fatigue resistance for long life.",
    images: [
      {
        product_id: "accumulator003",
        url: "https://images-cdn.ubuy.co.in/63701f951cc3b4102a011144-diaphragm-accumulator-30-cu-in-2300.jpg"
      }
    ],
    specs: {
      pressureRating: "200 Bar",
      material: "Aluminum Body",
      connectionType: "NPT",
      temperatureRange: "-10°C to 80°C"
    },
    ratings: 4.3,
    numOfReviews: 9,
    user: "admin_user_id_here",
    reviews: []
  },
  // PNEUMATICS - AIR COMPRESSORS (3 products)
  {
    name: "Rotary Screw Air Compressor - 15HP",
    category: "Pneumatics > Air Compressors",
    price: 45000,
    Stock: 3,
    brand: "Atlas Copco",
    sku: "COMP-RS-15HP",
    isFeatured: true,
    description: "Variable speed rotary screw compressor for industrial applications.",
    info: "Energy efficient VSD technology with integrated air treatment and smart controls.",
    images: [
      {
        product_id: "compressor001",
        url: "https://s.alicdn.com/@sc04/kf/H1464af1fbd304e96823c5f12a242455cw.jpg"
      }
    ],
    specs: {
      pressureRating: "10 Bar",
      flowRate: "2100 LPM",
      material: "Cast Iron Block",
      connectionType: "Flange",
      temperatureRange: "5°C to 46°C"
    },
    ratings: 4.9,
    numOfReviews: 3,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Reciprocating Air Compressor - 5HP",
    category: "Pneumatics > Air Compressors",
    price: 18500,
    Stock: 8,
    brand: "Ingersoll Rand",
    sku: "COMP-RC-5HP",
    isFeatured: false,
    description: "Two-stage reciprocating air compressor with vertical tank.",
    info: "Cast iron construction with splash lubrication and pressure switch control.",
    images: [
      {
        product_id: "compressor002",
        url: "https://www.elgi.com/in/wp-content/uploads/2020/06/TS-10-LD-Product-Image.png"
      }
    ],
    specs: {
      pressureRating: "8 Bar",
      flowRate: "680 LPM",
      material: "Cast Iron",
      connectionType: "NPT",
      temperatureRange: "0°C to 40°C"
    },
    ratings: 4.5,
    numOfReviews: 12,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Portable Air Compressor - Oil Free",
    category: "Pneumatics > Air Compressors",
    price: 8500,
    Stock: 15,
    brand: "California Air Tools",
    sku: "COMP-PO-OF",
    isFeatured: false,
    description: "Oil-free portable air compressor for clean air applications.",
    info: "Ultra-quiet operation with aluminum tank and thermal overload protection.",
    images: [
      {
        product_id: "compressor003",
        url: "https://m.media-amazon.com/images/I/61vb4UCAsFL._UF1000,1000_QL80_.jpg"
      }
    ],
    specs: {
      pressureRating: "8 Bar",
      flowRate: "320 LPM",
      material: "Aluminum Tank",
      connectionType: "Quick Connect",
      temperatureRange: "0°C to 40°C"
    },
    ratings: 4.4,
    numOfReviews: 18,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Pneumatic Cylinder - Single Acting",
    category: "Pneumatics > Cylinders",
    price: 1800,
    Stock: 40,
    brand: "SMC",
    sku: "PCYL-SA-32",
    isFeatured: false,
    description: "Single acting pneumatic cylinder for automation applications.",
    info: "Precision pneumatic cylinder ideal for automation and control systems with consistent performance.",
    images: [
      {
        product_id: "pneucylinder001",
        url: "https://image.made-in-china.com/202f0j00NbLhuqmCLMzH/Single-Acting-Pneumatic-Air-Cylinder.webp"
      }
    ],
    specs: {
      pressureRating: "8 Bar",
      diameter: "32 mm",
      strokeLength: "200 mm",
      material: "Stainless Steel",
      connectionType: "Threaded",
      temperatureRange: "-10°C to 60°C"
    },
    ratings: 4.4,
    numOfReviews: 6,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Pneumatic Valve - 5/2 Way Solenoid",
    category: "Pneumatics > Valves",
    price: 2500,
    Stock: 30,
    brand: "Festo",
    sku: "PVAL-52-SOL",
    isFeatured: true,
    description: "Electrically actuated 5/2 way pneumatic valve for directional control.",
    info: "High quality solenoid valve with reliable operation and precise control for pneumatic systems.",
    images: [
      {
        product_id: "valve001",
        url: "https://www.industrywala.co/wp-content/uploads/2022/10/airmax-ad-20-5.jpg"
      }
    ],
    specs: {
      pressureRating: "10 Bar",
      flowRate: "1000 L/min",
      material: "Aluminum",
      connectionType: "BSP",
      temperatureRange: "0°C to 50°C"
    },
    ratings: 4.7,
    numOfReviews: 14,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Hydraulic Filter - Return Line",
    category: "Hydraulics > Filters",
    price: 850,
    Stock: 60,
    brand: "Parker",
    description: "High efficiency return line filter for hydraulic systems contamination control.",
    info: "Advanced filtration technology to maintain hydraulic fluid cleanliness and system reliability.",
    images: [
      {
        product_id: "filter001",
        url: "https://images.unsplash.com/photo-1562114809-3df31b38c0aa?w=400&h=300&fit=crop&crop=center"
      }
    ],
    specs: {
      pressureRating: "25 Bar",
      flowRate: "100 LPM",
      material: "Steel Housing",
      connectionType: "Flange",
      temperatureRange: "-20°C to 100°C"
    },
    ratings: 4.3,
    numOfReviews: 8,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Pneumatic FRL Unit - Filter Regulator Lubricator",
    category: "Pneumatics > FRL Units",
    price: 1200,
    Stock: 25,
    brand: "SMC",
    description: "Complete air preparation unit with filter, regulator, and lubricator for pneumatic systems.",
    info: "All-in-one air treatment solution ensuring clean, regulated, and lubricated compressed air supply.",
    images: [
      {
        product_id: "frl001",
        url: "https://images.unsplash.com/photo-1581094796930-5ad33b1ff3b6?w=400&h=300&fit=crop&crop=center"
      }
    ],
    specs: {
      pressureRating: "10 Bar",
      flowRate: "1500 L/min",
      material: "Aluminum Body",
      connectionType: "NPT",
      temperatureRange: "5°C to 60°C"
    },
    ratings: 4.6,
    numOfReviews: 11,
    user: "admin_user_id_here",
    reviews: []
  },

  // PNEUMATICS - PNEUMATIC CYLINDERS (3 products)
  {
    name: "ISO Standard Pneumatic Cylinder - 80mm Bore",
    category: "Pneumatics > Pneumatic Cylinders",
    price: 4200,
    Stock: 12,
    brand: "SMC",
    sku: "CYL-ISO-80",
    isFeatured: true,
    description: "ISO 15552 standard double acting pneumatic cylinder with magnetic piston.",
    info: "High precision cylinder with integrated cushioning and position sensing capability.",
    images: [
      {
        product_id: "cylinder001",
        url: "https://via.placeholder.com/400x300/0F4C81/ffffff?text=ISO+Pneumatic+Cylinder"
      }
    ],
    specs: {
      pressureRating: "10 Bar",
      strokeLength: "200mm",
      material: "Anodized Aluminum",
      connectionType: "G1/4 Thread",
      temperatureRange: "-10°C to 80°C"
    },
    ratings: 4.9,
    numOfReviews: 8,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Compact Pneumatic Cylinder - 32mm Bore",
    category: "Pneumatics > Pneumatic Cylinders",
    price: 1850,
    Stock: 25,
    brand: "Festo",
    sku: "CYL-CP-32",
    isFeatured: false,
    description: "Space-saving compact cylinder for light duty applications.",
    info: "Self-aligning piston rod with integrated cushioning for smooth operation.",
    images: [
      {
        product_id: "cylinder002",
        url: "https://via.placeholder.com/400x300/2B2B2B/ffffff?text=Compact+Cylinder"
      }
    ],
    specs: {
      pressureRating: "8 Bar",
      strokeLength: "50mm",
      material: "Aluminum Body",
      connectionType: "M5 Thread",
      temperatureRange: "-5°C to 60°C"
    },
    ratings: 4.6,
    numOfReviews: 15,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Rodless Pneumatic Cylinder - 25mm Bore",
    category: "Pneumatics > Pneumatic Cylinders",
    price: 6800,
    Stock: 6,
    brand: "Parker",
    sku: "CYL-RL-25",
    isFeatured: false,
    description: "Magnetic coupling rodless cylinder for long stroke applications.",
    info: "Space-efficient design with external slide carriage and magnetic coupling.",
    images: [
      {
        product_id: "cylinder003",
        url: "https://via.placeholder.com/400x300/F59E0B/ffffff?text=Rodless+Cylinder"
      }
    ],
    specs: {
      pressureRating: "10 Bar",
      strokeLength: "500mm",
      material: "Extruded Aluminum",
      connectionType: "G1/8 Thread",
      temperatureRange: "0°C to 60°C"
    },
    ratings: 4.7,
    numOfReviews: 4,
    user: "admin_user_id_here",
    reviews: []
  },

  // PNEUMATICS - AIR VALVES (3 products)
  {
    name: "5/2 Way Pneumatic Solenoid Valve",
    category: "Pneumatics > Air Valves",
    price: 2450,
    Stock: 18,
    brand: "SMC",
    sku: "VALVE-52-SOL",
    isFeatured: true,
    description: "5/2 way double solenoid valve with manual override.",
    info: "Direct operated valve with LED status indication and manual override option.",
    images: [
      {
        product_id: "airvalve001",
        url: "https://via.placeholder.com/400x300/0F4C81/ffffff?text=Solenoid+Valve"
      }
    ],
    specs: {
      pressureRating: "10 Bar",
      flowRate: "1200 L/min",
      material: "Aluminum Body",
      connectionType: "G1/4",
      temperatureRange: "0°C to 60°C"
    },
    ratings: 4.8,
    numOfReviews: 12,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Pneumatic Ball Valve - Full Bore",
    category: "Pneumatics > Air Valves",
    price: 850,
    Stock: 35,
    brand: "Parker",
    sku: "VALVE-BALL-FB",
    isFeatured: false,
    description: "Full bore ball valve for pneumatic applications.",
    info: "Quarter-turn operation with PTFE seats for reliable sealing.",
    images: [
      {
        product_id: "airvalve002",
        url: "https://via.placeholder.com/400x300/2B2B2B/ffffff?text=Ball+Valve"
      }
    ],
    specs: {
      pressureRating: "16 Bar",
      flowRate: "High Flow",
      material: "Brass Body",
      connectionType: "NPT",
      temperatureRange: "-20°C to 80°C"
    },
    ratings: 4.5,
    numOfReviews: 23,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Pneumatic Check Valve - Spring Loaded",
    category: "Pneumatics > Air Valves",
    price: 320,
    Stock: 50,
    brand: "Festo",
    sku: "VALVE-CHECK-SL",
    isFeatured: false,
    description: "Spring loaded check valve to prevent reverse flow.",
    info: "Low cracking pressure with stainless steel spring for long service life.",
    images: [
      {
        product_id: "airvalve003",
        url: "https://via.placeholder.com/400x300/F59E0B/ffffff?text=Check+Valve"
      }
    ],
    specs: {
      pressureRating: "10 Bar",
      flowRate: "800 L/min",
      material: "Brass",
      connectionType: "G1/8",
      temperatureRange: "-10°C to 70°C"
    },
    ratings: 4.4,
    numOfReviews: 18,
    user: "admin_user_id_here",
    reviews: []
  },

  // PNEUMATICS - AIR FILTERS (3 products)
  {
    name: "Compressed Air Filter - Coalescing",
    category: "Pneumatics > Air Filters",
    price: 1250,
    Stock: 22,
    brand: "SMC",
    sku: "FILTER-COA-5M",
    isFeatured: true,
    description: "High efficiency coalescing filter for compressed air.",
    info: "Removes oil aerosols and water droplets with 0.1 micron filtration.",
    images: [
      {
        product_id: "airfilter001",
        url: "https://via.placeholder.com/400x300/0F4C81/ffffff?text=Coalescing+Filter"
      }
    ],
    specs: {
      pressureRating: "10 Bar",
      flowRate: "2000 L/min",
      material: "Aluminum Bowl",
      connectionType: "G1/4",
      temperatureRange: "5°C to 60°C"
    },
    ratings: 4.7,
    numOfReviews: 9,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Pneumatic Particulate Filter - 40 Micron",
    category: "Pneumatics > Air Filters",
    price: 680,
    Stock: 28,
    brand: "Parker",
    sku: "FILTER-PART-40M",
    isFeatured: false,
    description: "General purpose particulate filter for compressed air systems.",
    info: "Sintered bronze element with automatic drain for reliable operation.",
    images: [
      {
        product_id: "airfilter002",
        url: "https://via.placeholder.com/400x300/2B2B2B/ffffff?text=Particulate+Filter"
      }
    ],
    specs: {
      pressureRating: "16 Bar",
      flowRate: "1800 L/min",
      material: "Polycarbonate Bowl",
      connectionType: "NPT",
      temperatureRange: "0°C to 50°C"
    },
    ratings: 4.3,
    numOfReviews: 16,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Activated Carbon Air Filter",
    category: "Pneumatics > Air Filters",
    price: 1850,
    Stock: 14,
    brand: "Festo",
    sku: "FILTER-CARB-AC",
    isFeatured: false,
    description: "Activated carbon filter for odor and vapor removal.",
    info: "Removes oil vapors and odors from compressed air with activated carbon element.",
    images: [
      {
        product_id: "airfilter003",
        url: "https://via.placeholder.com/400x300/F59E0B/ffffff?text=Carbon+Filter"
      }
    ],
    specs: {
      pressureRating: "10 Bar",
      flowRate: "1200 L/min",
      material: "Aluminum Housing",
      connectionType: "G1/4",
      temperatureRange: "5°C to 50°C"
    },
    ratings: 4.6,
    numOfReviews: 7,
    user: "admin_user_id_here",
    reviews: []
  },

  // PNEUMATICS - REGULATORS (3 products)
  {
    name: "Precision Pressure Regulator",
    category: "Pneumatics > Regulators",
    price: 2100,
    Stock: 16,
    brand: "SMC",
    sku: "REG-PREC-PR200",
    isFeatured: true,
    description: "High precision pressure regulator with pressure gauge.",
    info: "Pilot operated regulator with excellent repeatability and low hysteresis.",
    images: [
      {
        product_id: "regulator001",
        url: "https://via.placeholder.com/400x300/0F4C81/ffffff?text=Precision+Regulator"
      }
    ],
    specs: {
      pressureRating: "10 Bar Input",
      outputPressure: "0.05-8.5 Bar",
      material: "Aluminum Body",
      connectionType: "G1/4",
      temperatureRange: "5°C to 60°C"
    },
    ratings: 4.9,
    numOfReviews: 5,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "General Purpose Air Regulator",
    category: "Pneumatics > Regulators",
    price: 950,
    Stock: 30,
    brand: "Parker",
    sku: "REG-GP-R120",
    isFeatured: false,
    description: "Standard air pressure regulator for general applications.",
    info: "Self-relieving design with lockable adjustment knob and pressure gauge port.",
    images: [
      {
        product_id: "regulator002",
        url: "https://via.placeholder.com/400x300/2B2B2B/ffffff?text=Air+Regulator"
      }
    ],
    specs: {
      pressureRating: "16 Bar Input",
      outputPressure: "0.5-12 Bar",
      material: "Zinc Die Cast",
      connectionType: "NPT",
      temperatureRange: "-10°C to 60°C"
    },
    ratings: 4.4,
    numOfReviews: 21,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Miniature Pressure Regulator",
    category: "Pneumatics > Regulators",
    price: 580,
    Stock: 40,
    brand: "Festo",
    sku: "REG-MINI-MR50",
    isFeatured: false,
    description: "Compact miniature regulator for space-constrained applications.",
    info: "Direct operated regulator with integrated gauge connection.",
    images: [
      {
        product_id: "regulator003",
        url: "https://via.placeholder.com/400x300/F59E0B/ffffff?text=Mini+Regulator"
      }
    ],
    specs: {
      pressureRating: "10 Bar Input",
      outputPressure: "0.5-7 Bar",
      material: "Brass Body",
      connectionType: "G1/8",
      temperatureRange: "0°C to 50°C"
    },
    ratings: 4.5,
    numOfReviews: 14,
    user: "admin_user_id_here",
    reviews: []
  },

  // PNEUMATICS - LUBRICATORS (3 products)
  {
    name: "Micro-Mist Air Lubricator",
    category: "Pneumatics > Lubricators",
    price: 1450,
    Stock: 20,
    brand: "SMC",
    sku: "LUB-MIST-ML300",
    isFeatured: true,
    description: "Micro-mist lubricator for pneumatic tool lubrication.",
    info: "Adjustable oil drop rate with sight feed dome for visual monitoring.",
    images: [
      {
        product_id: "lubricator001",
        url: "https://via.placeholder.com/400x300/0F4C81/ffffff?text=Micro+Mist+Lubricator"
      }
    ],
    specs: {
      pressureRating: "10 Bar",
      flowRate: "2500 L/min",
      material: "Aluminum Body",
      connectionType: "G1/4",
      temperatureRange: "5°C to 60°C"
    },
    ratings: 4.8,
    numOfReviews: 8,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Oil-Fog Air Lubricator",
    category: "Pneumatics > Lubricators",
    price: 890,
    Stock: 25,
    brand: "Parker",
    sku: "LUB-FOG-OF150",
    isFeatured: false,
    description: "Oil-fog lubricator for general pneumatic applications.",
    info: "Venturi-operated lubricator with polycarbonate bowl and adjustable drip rate.",
    images: [
      {
        product_id: "lubricator002",
        url: "https://via.placeholder.com/400x300/2B2B2B/ffffff?text=Oil+Fog+Lubricator"
      }
    ],
    specs: {
      pressureRating: "16 Bar",
      flowRate: "1800 L/min",
      material: "Polycarbonate Bowl",
      connectionType: "NPT",
      temperatureRange: "0°C to 50°C"
    },
    ratings: 4.5,
    numOfReviews: 13,
    user: "admin_user_id_here",
    reviews: []
  },
  {
    name: "Forced-Feed Air Lubricator",
    category: "Pneumatics > Lubricators",
    price: 2200,
    Stock: 12,
    brand: "Festo",
    sku: "LUB-FORCE-FF100",
    isFeatured: false,
    description: "Forced-feed lubricator for heavy-duty pneumatic equipment.",
    info: "Positive displacement pump ensures consistent lubrication regardless of flow rate.",
    images: [
      {
        product_id: "lubricator003",
        url: "https://via.placeholder.com/400x300/F59E0B/ffffff?text=Forced+Feed+Lubricator"
      }
    ],
    specs: {
      pressureRating: "10 Bar",
      flowRate: "3000 L/min",
      material: "Aluminum Body",
      connectionType: "G3/8",
      temperatureRange: "5°C to 60°C"
    },
    ratings: 4.7,
    numOfReviews: 6,
    user: "admin_user_id_here",
    reviews: []
  }
];

// Function to create/get admin user
const createAdminUser = async () => {
  try {
    // Check if admin user already exists
    let adminUser = await userModel.findOne({ email: 'admin@sabarihydro.com' });
    
    if (!adminUser) {
      // Create default admin user
      adminUser = await userModel.create({
        name: 'Sabari Admin',
        email: 'admin@sabarihydro.com',
        password: 'admin123', // This will be hashed automatically by the model
        role: 'admin',
        avatar: {
          public_id: 'default_admin',
          url: 'https://via.placeholder.com/150x150.png?text=Admin'
        }
      });
      console.log('✅ Created default admin user');
    } else {
      console.log('✅ Admin user already exists');
    }
    
    return adminUser._id;
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    throw error;
  }
};

// Function to seed the database
const seedProducts = async () => {
  try {
    // First create/get admin user
    const adminId = await createAdminUser();
    
    // Clear existing products
    await ProductModel.deleteMany({});
    console.log('Cleared existing products');

    // Update all products with the admin user ID and generate SKUs if missing
    const productsWithAdmin = sampleProducts.map((product, index) => {
      let updatedProduct = {
        ...product,
        user: adminId
      };
      
      // Generate SKU if missing
      if (!updatedProduct.sku) {
        // Generate SKU based on name and index
        const namePrefix = updatedProduct.name
          .replace(/[^A-Za-z0-9\s]/g, '') // Remove special characters
          .split(' ')
          .slice(0, 3) // Take first 3 words
          .map(word => word.substring(0, 3).toUpperCase()) // Take first 3 characters of each word
          .join('');
        updatedProduct.sku = `${namePrefix}-${String(index + 1).padStart(3, '0')}`;
        console.log(`🔧 Generated SKU for "${updatedProduct.name}": ${updatedProduct.sku}`);
      }
      
      // Add isFeatured if missing
      if (updatedProduct.isFeatured === undefined) {
        updatedProduct.isFeatured = false;
      }
      
      return updatedProduct;
    });

    // Insert new products one by one to identify issues
    console.log(`📦 Attempting to seed ${productsWithAdmin.length} products...`);
    
    for (let i = 0; i < productsWithAdmin.length; i++) {
      try {
        await ProductModel.create(productsWithAdmin[i]);
        console.log(`✅ Product ${i + 1}: ${productsWithAdmin[i].name}`);
      } catch (error) {
        console.error(`❌ Product ${i + 1} failed: ${productsWithAdmin[i].name}`);
        console.error('Error details:', error.message);
        console.error('Product data:', JSON.stringify(productsWithAdmin[i], null, 2));
        throw error;
      }
    }
    
    console.log('✅ Successfully seeded all hydraulics and pneumatics products');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
};

// Export for use in other files or run directly
if (require.main === module) {
  // Connect to MongoDB and run seeder
  const mongoUri = process.env.DB_LINK || 'mongodb://localhost:27017/sabari-hydro-pneumatics';
  console.log('Connecting to MongoDB...');
  
  mongoose.connect(mongoUri)
    .then(() => {
      console.log('✅ Connected to MongoDB successfully');
      console.log('🌱 Starting seed process...');
      seedProducts();
    })
    .catch(err => {
      console.error('❌ Database connection error:', err);
      process.exit(1);
    });
}

module.exports = { sampleProducts, seedProducts };