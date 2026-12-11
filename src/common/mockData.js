export const CATEGORIES = [
  { id: 'cat-medicines', slug: 'medicines', name: 'Medicines & Pharmacy', icon: 'Pill', color: '#16A34A', bg: '#F0FDF4' },
  { id: 'cat-baby', slug: 'kids-baby-care', name: 'Baby Care & Mom Care', icon: 'Baby', color: '#0EA5E9', bg: '#F0F9FF' },
  { id: 'cat-women', slug: 'womens-wellness', name: 'Women Care', icon: 'Flower2', color: '#DB2777', bg: '#FDF2F8' },
  { id: 'cat-men', slug: 'mens-care', name: 'Man Care', icon: 'Dumbbell', color: '#0D9488', bg: '#F0FDFA' },
  { id: 'cat-cosmetics', slug: 'cosmetics-skincare', name: 'Skin Care', icon: 'Sparkles', color: '#C026D3', bg: '#FDF4FF' },
  { id: 'cat-vitamins', slug: 'vitamins-supplements', name: 'Vitamins & Supplements', icon: 'Citrus', color: '#16A34A', bg: '#F0FDF4' },
  { id: 'cat-firstaid', slug: 'first-aid', name: 'First Aid', icon: 'Cross', color: '#DC2626', bg: '#FEF2F2' },
  { id: 'cat-hair', slug: 'hair-care', name: 'Hair Care', icon: 'Scissors', color: '#9333EA', bg: '#FAF5FF' },
  { id: 'cat-personal', slug: 'personal-care', name: 'Personal Care', icon: 'Droplets', color: '#2563EB', bg: '#EFF6FF' },
  { id: 'cat-pain', slug: 'pain-relief', name: 'Pain Relief', icon: 'Activity', color: '#EA580C', bg: '#FFF7ED' },
  { id: 'cat-pollution', slug: 'pollution-care', name: 'Pollution Care', icon: 'Wind', color: '#0284C7', bg: '#F0F9FF' },
  { id: 'cat-homeopathy', slug: 'homeopathy', name: 'Homeopathy', icon: 'Leaf', color: '#15803D', bg: '#F0FDF4' },
  { id: 'cat-sprays', slug: 'sprays-and-gels', name: 'Sprays & Gels', icon: 'SprayCan', color: '#7C3AED', bg: '#F5F3FF' },
  { id: 'cat-devices', slug: 'medical-devices', name: 'Medical Devices', icon: 'Stethoscope', color: '#0F766E', bg: '#F0FDFA' },
];

export const PHARMACIES = [
  { id: 'pharmacy-001', name: 'Wellness Forever', area: 'Dharampeth, Nagpur', rating: 4.8, isVerified: true, isOpen: true, deliveryTime: '30-45 min' },
  { id: 'pharmacy-002', name: 'MedPlus Nagpur', area: 'Sitabuldi, Nagpur', rating: 4.6, isVerified: true, isOpen: true, deliveryTime: '35-50 min' },
  { id: 'pharmacy-003', name: 'City Care Pharmacy', area: 'Civil Lines, Nagpur', rating: 4.7, isVerified: true, isOpen: true, deliveryTime: '30-60 min' },
  { id: 'pharmacy-004', name: 'Seva Medical Store', area: 'Ramdaspeth, Nagpur', rating: 4.9, isVerified: true, isOpen: true, deliveryTime: '25-45 min' },
  { id: 'pharmacy-005', name: 'Apollo Pharmacy Hub', area: 'Sadar, Nagpur', rating: 4.7, isVerified: true, isOpen: true, deliveryTime: '30-55 min' },
  { id: 'pharmacy-006', name: 'LifeLine Chemist', area: 'Wardha Road, Nagpur', rating: 4.5, isVerified: true, isOpen: true, deliveryTime: '40-60 min' },
  { id: 'pharmacy-007', name: 'Arogya Medico', area: 'Pratap Nagar, Nagpur', rating: 4.6, isVerified: true, isOpen: true, deliveryTime: '35-55 min' },
  { id: 'pharmacy-008', name: 'Nagpur Care Chemist', area: 'Manish Nagar, Nagpur', rating: 4.8, isVerified: true, isOpen: true, deliveryTime: '30-50 min' },
];

const P = (overrides) => ({
  rating: 4.5,
  stock: 100,
  isActive: true,
  requiresPrescription: false,
  discountPercentage: 10,
  ...overrides,
});

const price = (mrp, discount) => {
  const d = Math.round(mrp * (discount / 100) * 100) / 100;
  return { price: mrp, discountedPrice: Math.round((mrp - d) * 100) / 100 };
};

const mk = (n, name, categoryId, composition, manufacturer, packSize, mrp, discount, opts = {}) => {
  const { price: p, discountedPrice: dp } = price(mrp, discount);
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return P({
    id: `prod-${String(n).padStart(3, '0')}`,
    slug,
    name, categoryId, composition, manufacturer, packSize,
    price: p, discountedPrice: dp, discountPercentage: discount,
    image: opts.image ?? `/products/${slug}.png`,
    imageUrl: opts.imageUrl || '',
    description: opts.description || `${name} by ${manufacturer}. Contains ${composition}. Used as directed by your physician. Store in a cool, dry place away from direct sunlight. Keep out of reach of children. Read the label carefully before use.`,
    pharmacyId: opts.pharmacyId || 'pharmacy-001',
    rating: opts.rating ?? 4.5,
    requiresPrescription: opts.rx ?? false,
    stock: opts.stock ?? 100,
    popularity: opts.pop ?? 50,
  });
};

export const PRODUCTS = [
  // Medicines
  mk(1, 'Dolo 650 Tablet', 'cat-medicines', 'Paracetamol 650mg', 'Micro Labs', 'Strip of 15 tablets', 38.8, 10, { rx: false, pop: 98, rating: 4.8 }),
  mk(2, 'Azithral 500 Tablet', 'cat-medicines', 'Azithromycin 500mg', 'Alembic', 'Strip of 5 tablets', 62.5, 12, { rx: true, pop: 90, rating: 4.6 }),
  mk(3, 'Pan 40 Tablet', 'cat-medicines', 'Pantoprazole 40mg', 'Alkem', 'Strip of 15 tablets', 128, 14, { rx: true, pop: 88, rating: 4.7 }),
  mk(4, 'Cheston Cold Tablet', 'cat-medicines', 'Cetirizine + Paracetamol + Phenylephrine', 'Cipla', 'Strip of 10 tablets', 45.2, 8, { pop: 82 }),
  mk(5, 'Augmentin 625 Duo Tablet', 'cat-medicines', 'Amoxycillin 500mg + Clavulanic Acid 125mg', 'GSK', 'Strip of 10 tablets', 226, 10, { rx: true, pop: 85, rating: 4.7 }),
  mk(6, 'Metrogyl 400 Tablet', 'cat-medicines', 'Metronidazole 400mg', 'JB Chemicals', 'Strip of 15 tablets', 41.6, 9, { rx: true, pop: 60 }),
  mk(7, 'Zincovit Tablet', 'cat-medicines', 'Multivitamin + Multimineral + Grapeseed Extract', 'Apex Labs', 'Strip of 15 tablets', 108, 15, { pop: 86, rating: 4.6 }),
  mk(8, 'Sinarest Tablet', 'cat-medicines', 'Paracetamol + Chlorpheniramine + Phenylephrine', 'Centaur', 'Strip of 10 tablets', 52.8, 10, { pop: 70 }),
  mk(9, 'Meftal Spas Tablet', 'cat-medicines', 'Mefenamic Acid + Dicyclomine', 'Blue Cross', 'Strip of 10 tablets', 68, 11, { rx: true, pop: 64 }),
  mk(10, 'Allegra 120 Tablet', 'cat-medicines', 'Fexofenadine 120mg', 'Sanofi', 'Strip of 10 tablets', 168, 13, { pop: 66, rating: 4.5 }),
  // Vitamins & Supplements
  mk(11, 'Shelcal 500 Tablet', 'cat-vitamins', 'Calcium Carbonate + Vitamin D3', 'Torrent Pharma', 'Strip of 15 tablets', 128, 14, { pop: 92, rating: 4.7 }),
  mk(12, 'Neurobion Forte Tablet', 'cat-vitamins', 'Vitamin B Complex', 'Merck', 'Strip of 30 tablets', 38.4, 10, { pop: 89 }),
  mk(13, 'Limcee 500mg Chewable Tablet', 'cat-vitamins', 'Vitamin C 500mg', 'Abbott', 'Strip of 15 tablets', 27, 12, { pop: 75 }),
  mk(14, 'Zingavita Gummies', 'cat-vitamins', 'Zinc + Vitamin C (Orange)', 'Zydus', 'Pack of 30 gummies', 299, 20, { pop: 70, rating: 4.4 }),
  mk(15, 'Optimum Nutrition Whey Protein', 'cat-vitamins', 'Whey Protein Isolate 24g per scoop', 'ON (Glanbia)', '1 kg (Chocolate)', 3499, 18, { pop: 78, rating: 4.6 }),
  mk(16, 'Revital H Capsule', 'cat-vitamins', 'Multivitamin + Ginseng + Minerals', 'Sun Pharma', 'Strip of 10 capsules', 375, 15, { pop: 72 }),
  // Baby care
  mk(17, 'Mamaearth Milky Soft Baby Face Cream', 'cat-baby', 'Milk Protein + Murumuru Butter', 'Mamaearth', '60 g', 249, 15, { pop: 68, rating: 4.4 }),
  mk(18, 'Himalaya Baby Lotion', 'cat-baby', 'Olive Oil + Country Mallow', 'Himalaya', '200 ml', 210, 12, { pop: 74 }),
  mk(19, 'Pampers Premium Care Diapers (M)', 'cat-baby', 'Extra absorb core, size M (9-14 kg)', 'P&G', 'Pack of 44', 999, 18, { pop: 80, rating: 4.5 }),
  mk(20, 'Sebamed Baby Diaper Rash Cream', 'cat-baby', 'Panthenol + Allantoin, pH 5.5', 'Sebapharma', '100 ml', 430, 10, { pop: 55 }),
  mk(21, 'Johnson\'s Baby Powder', 'cat-baby', 'Talc + Cornstarch', 'J&J', '200 g', 199, 10, { pop: 62 }),
  // Women's wellness
  mk(22, 'Kojie San Skin Lightening Soap', 'cat-women', 'Kojic Acid', 'Beauty Elements', '65 g', 260, 15, { pop: 58 }),
  mk(23, 'Everteen Natural Cotton Tampons', 'cat-women', '100% natural cotton, regular', 'Everteen', 'Pack of 10', 285, 10, { pop: 52 }),
  mk(24, 'Streax Hair Serum Instant Shine', 'cat-women', 'Walnut Oil + Vitamin E', 'Streax', '100 ml', 165, 20, { pop: 60, categoryId: 'cat-women' }),
  mk(25, 'Whisper Ultra Clean Pads (XL)', 'cat-women', 'Sanitary pads with wings, XL', 'P&G', 'Pack of 30', 349, 12, { pop: 76 }),
  // Men's care
  mk(26, 'Beardo Godfather Beard Oil', 'cat-men', 'Argan Oil + Jojoba Oil', 'Beardo', '50 ml', 299, 25, { pop: 58, rating: 4.3 }),
  mk(27, 'Nivea Men Dark Spot Face Wash', 'cat-men', '10x Vitamin C', 'Nivea', '100 g', 175, 15, { pop: 64 }),
  mk(28, 'Gillette Mach3 Cartridges', 'cat-men', '3-blade razor cartridges', 'P&G', 'Pack of 4', 490, 12, { pop: 61 }),
  // Cosmetics & skincare
  mk(29, 'Cetaphil Gentle Skin Cleanser', 'cat-cosmetics', 'Mild, non-ionic cleanser', 'Galderma', '250 ml', 384, 14, { pop: 84, rating: 4.7 }),
  mk(30, 'La Shield Sunscreen SPF 40', 'cat-cosmetics', 'Mineral sunscreen, PA+++', 'Glenmark', '50 g', 590, 15, { pop: 79, rating: 4.6 }),
  mk(31, 'Minimalist Niacinamide 10% Serum', 'cat-cosmetics', 'Niacinamide 10% + Zinc', 'Minimalist', '30 ml', 349, 20, { pop: 81, rating: 4.6 }),
  mk(32, 'Moisturizer CeraVe Hydrating', 'cat-cosmetics', 'Ceramides + Hyaluronic Acid', 'CeraVe', '236 ml', 899, 10, { pop: 73, rating: 4.7 }),
  mk(33, 'Lakme 9to5 Lipstick (Blushing Nude)', 'cat-cosmetics', 'Matte lipstick', 'Lakme', '3.6 g', 400, 18, { pop: 57 }),
  // First aid
  mk(34, 'Dettol Antiseptic Liquid', 'cat-firstaid', 'Chloroxylenol 4.8%', 'Reckitt', '550 ml', 285, 12, { pop: 77 }),
  mk(35, 'Hansaplast Wash-Proof Bandages', 'cat-firstaid', 'Adhesive bandages, assorted', 'Beiersdorf', 'Pack of 40', 105, 10, { pop: 63 }),
  mk(36, 'Band-Aid Antibacterial Strips', 'cat-firstaid', 'Antiseptic adhesive strips', 'J&J', 'Pack of 20', 99, 8, { pop: 59 }),
  mk(37, 'Betadine Ointment 10%', 'cat-firstaid', 'Povidone-Iodine 10%', 'Win-Medicare', '20 g', 148, 10, { pop: 56 }),
  // Hair care
  mk(38, 'Minoxidil 5% Topical Solution', 'cat-hair', 'Minoxidil 5% w/v', 'Cipla', '60 ml', 599, 15, { rx: true, pop: 66, rating: 4.4 }),
  mk(39, 'Ketoscalp Lotion', 'cat-hair', 'Ketoconazole 2%', 'Salvegesic', '50 ml', 289, 12, { rx: true, pop: 54 }),
  mk(40, 'Wow Skin Science Hair Oil', 'cat-hair', 'Black Seed Oil + Almond Oil', 'Wow', '200 ml', 329, 22, { pop: 70, rating: 4.2 }),
  mk(41, 'Tresemme Keratin Smooth Shampoo', 'cat-hair', 'Keratin + Argan Oil', 'Unilever', '340 ml', 289, 15, { pop: 65 }),
  // Personal care
  mk(42, 'Colgate Sensitive Pro-Relief', 'cat-personal', 'Pro-Argin toothpaste', 'Colgate', '110 g', 215, 12, { pop: 60 }),
  mk(43, 'Listerine Cool Mint Mouthwash', 'cat-personal', 'Essential oils, alcohol-free', 'J&J', '500 ml', 299, 15, { pop: 58 }),
  mk(44, 'Dove Deep Moisture Body Wash', 'cat-personal', 'NutriumMoisture', 'Unilever', '1 L', 449, 20, { pop: 67 }),
  mk(45, 'Everest Pain Relief Balm', 'cat-personal', 'Wintergreen Oil + Camphor', 'Everest', '50 g', 96, 10, { pop: 50 }),
  // Medical devices
  mk(46, 'Omron HEM-7124 BP Monitor', 'cat-devices', 'Digital upper-arm blood pressure monitor', 'Omron', '1 unit', 1999, 20, { pop: 88, rating: 4.7 }),
  mk(47, 'Dr Trust Digital Thermometer', 'cat-devices', 'Fever alert, flexible tip', 'Dr Trust', '1 unit', 249, 25, { pop: 72, rating: 4.4 }),
  mk(48, 'Accu-Chek Active Glucometer Kit', 'cat-devices', 'Blood glucose monitoring kit', 'Roche', 'Kit with 10 strips', 1149, 15, { pop: 80, rating: 4.6 }),
  mk(49, 'Omron Nebulizer NE-C801', 'cat-devices', 'Compressor nebulizer, adults & kids', 'Omron', '1 unit', 1899, 18, { pop: 68, rating: 4.5 }),
  mk(50, 'Dr Morepen Pulse Oximeter PO-12A', 'cat-devices', 'SpO2 and pulse rate monitor', 'Dr Morepen', '1 unit', 999, 30, { pop: 74, rating: 4.3 }),
  mk(51, 'Romsons Oxygen Face Mask', 'cat-devices', 'Adult oxygen mask with tubing', 'Romsons', '1 unit', 180, 8, { pop: 40 }),
  mk(52, 'Vicks Steam Inhaler', 'cat-devices', 'Steam inhalation device', 'Vicks', '1 unit', 1299, 12, { pop: 55 }),
  mk(53, 'Digital Weight Scale (HealthSense)', 'cat-devices', 'Body composition scale', 'HealthSense', '1 unit', 1499, 20, { pop: 60, rating: 4.4 }),
  mk(54, 'Hot Water Bag (Reliance)', 'cat-devices', 'Reusable heating pad, 2 L', 'Reliance', '1 unit', 320, 15, { pop: 48 }),
  mk(55, 'Tynor Knee Cap Support', 'cat-devices', 'Compression knee support, size L', 'Tynor', '1 pair', 449, 14, { pop: 52, rating: 4.3 }),
  // Pain relief
  mk(56, 'Combiflam Tablet', 'cat-pain', 'Ibuprofen 400mg + Paracetamol 325mg', 'Sanofi', 'Strip of 20 tablets', 46, 10, { pop: 85, rating: 4.7 }),
  mk(57, 'Saridon Headache Tablet', 'cat-pain', 'Propyphenazone + Paracetamol + Caffeine', 'Bayer', 'Strip of 10 tablets', 48, 10, { pop: 80, rating: 4.6 }),
  // Pollution care
  mk(58, '3M N95 Protective Mask (Pack of 5)', 'cat-pollution', 'Particulate respirator, 95% filtration', '3M', 'Pack of 5', 399, 15, { pop: 74, rating: 4.7 }),
  mk(59, 'Nasivion Classic Nasal Spray', 'cat-pollution', 'Oxymetazoline Hydrochloride 0.05%', 'Procter & Gamble', '10 ml', 112, 12, { pop: 69, rating: 4.5 }),
  // Homeopathy
  mk(60, 'SBL Arnica Montana 30C Dilution', 'cat-homeopathy', 'Arnica Montana Homeopathic Dilution', 'SBL', '30 ml', 105, 10, { pop: 65, rating: 4.6 }),
  mk(61, 'Dr. Reckeweg R89 Hair Care Drops', 'cat-homeopathy', 'Homeopathic scalp & hair drops', 'Dr. Reckeweg', '30 ml', 310, 10, { pop: 62, rating: 4.5 }),
  // Sprays & Gels
  mk(62, 'Volini Pain Relief Spray', 'cat-sprays', 'Diclofenac Diethylamine + Methyl Salicylate', 'Sun Pharma', '100 g', 340, 15, { pop: 88, rating: 4.7 }),
  mk(63, 'Moov Pain Relief Cream Gel', 'cat-sprays', 'Wintergreen Oil + Nilgiri Oil', 'Reckitt', '50 g', 195, 12, { pop: 83, rating: 4.6 }),
];

export const BRANDS = [
  { name: 'Sun Pharma', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRNntvPDvibCwGGWAiC5k5mkvpjdWeB6KLxnUONPXJnA&s' },
  { name: 'Cipla', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Cipla_logo.svg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original' },
  { name: "Dr. Reddy's", imageUrl: 'https://www.drugdiscoverytrends.com/wp-content/uploads/2021/05/Dr-Reddys-Laboratories.png' },
  { name: 'Lupin', imageUrl: 'https://thumb.wikimedia.org/wikipedia/en/thumb/f/f7/The_Lupin_Logo.svg/1280px-The_Lupin_Logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail' },
  { name: 'Zydus', imageUrl: 'https://upload.wikimedia.org/wikipedia/en/0/0f/Zydus_Lifesciences.svg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original' },
  { name: 'Mankind', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzIn9QUPoFlB_F0Xf4VaEX8yB7j5erE5dMIbO8-dem7rMYAcyDoNpBSzs&s=10' },
  { name: 'Alkem', imageUrl: 'https://thumb.wikimedia.org/wikipedia/en/thumb/c/cf/Alkem_Laboratories.svg/1280px-Alkem_Laboratories.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail' },
  { name: 'Torrent Pharma', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqZtAkKIlL_8P7awa83yOvNsyh3EAcAurctokUlNQZdEFBzcRQBaTTheyo&s=10' },
  { name: 'Abbott', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqBh0jHxx0r75gBfONgIh-qGxb93JnOJiaJgCJfugDScqjm5ayZhWePOw&s=10' },
  { name: 'Glenmark', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA3CwGvT7U-TM3GTJmCBmRfbSMn3dlIoxGnkexdQjL0g&s=10' },
];

export const OFFERS = [
  {
    id: 'offer-first',
    title: '20% OFF on your first order',
    description: 'New to MedsSeva? Enjoy an instant 20% discount on your first medicine order.',
    code: 'FIRST20',
    accent: '#16A34A',
  },
  {
    id: 'offer-every',
    title: '10% OFF on every order',
    description: 'Because every order matters. Flat 10% off, every single time you order.',
    code: 'SEVA10',
    accent: '#0B2C5D',
  },
];

export const DELIVERY_CONFIG = {
  deliveryFee: 29,
  freeDeliveryThreshold: 199,
};

export const SUPPORT = {
  whatsapp: '+91 98765 43210',
  phone: '+91 712 000 0000',
  email: 'support@medsseva.in',
  address: 'Nagpur, Maharashtra, India',
};

export const PAYMENT_METHODS = [
  { id: 'COD', label: 'Cash on Delivery', description: 'Pay in cash when your order arrives.' },
  { id: 'UPI_ON_DELIVERY', label: 'UPI Payment', description: 'Pay via GPay, PhonePe, Paytm or UPI ID (Test UI).' },
];

export const ORDER_STATUSES = [
  'ORDER_PLACED',
  'PHARMACY_CONFIRMED',
  'PREPARING_ORDER',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
];

export const ORDER_STATUS_LABELS = {
  ORDER_PLACED: 'Order Placed',
  PHARMACY_CONFIRMED: 'Pharmacy Confirmed',
  PREPARING_ORDER: 'Preparing Order',
  OUT_FOR_DELIVERY: 'Out for Delivery',
  DELIVERED: 'Delivered',
};
