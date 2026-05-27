export const products = [
  // --- SHIRTS (7 Items) ---
  {
    id: 101,
    name: "Tailored Poplin Shirt",
    price: 4990,
    category: "shirts",
    images: ["/images/product-male-shirt-front.png", "/images/product-male-shirt-back.png"],
    color: "Charcoal",
    sizes: ["S", "M", "L", "XL"],
    description: "A structured shirt crafted from premium Italian cotton poplin. Featuring a clean clean-cut collar, hidden button placket, and a curved hem for a minimal silhouette.",
    details: ["100% Organic Cotton", "Mother-of-pearl buttons", "Made in Portugal", "Dry clean only"],
    isNewArrival: true
  },
  {
    id: 102,
    name: "Casual Cotton Oxford",
    price: 3490,
    category: "shirts",
    images: ["/images/man-shirt-3.jpg"],
    color: "Light Blue",
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "An everyday wardrobe staple. This button-down shirt is cut from a midweight light blue Oxford weave, pre-washed for a soft, broken-in feel and a relaxed drape.",
    details: ["100% Cotton Oxford", "Button-down collar", "Single chest pocket", "Machine wash cold"],
    isNewArrival: false
  },
  {
    id: 103,
    name: "Textured Sheer Linen Shirt",
    price: 4490,
    category: "shirts",
    images: ["/images/shirt-navy-new.jpg"],
    color: "Navy Blue",
    sizes: ["S", "M", "L"],
    description: "Designed with an relaxed fit, this shirt is cut from a breezy semi-sheer linen in deep navy blue, ideal for warm weather styling.",
    details: ["80% Cotton, 20% Linen", "Chest patch pocket", "Relaxed wide cuffs", "Tonal buttons"],
    isNewArrival: false
  },
  {
    id: 104,
    name: "Textured Editorial Shirt",
    price: 3990,
    category: "shirts",
    images: ["/images/shirt-lightblue-new.jpg"],
    color: "Maroon",
    sizes: ["S", "M", "L", "XL"],
    description: "An editorial shirt featuring a rich textured weave in a luxury maroon/pink tone. Perfect for transition weather.",
    details: ["55% Linen, 45% Lyocell", "Point collar", "Breathable weave", "Gentle wash"],
    isNewArrival: false
  },
  {
    id: 105,
    name: "Raw Denim Utility Shirt",
    price: 5490,
    category: "shirts",
    images: ["/images/product-shirt-front.png", "/images/product-shirt-back.png"],
    color: "Slate Blue",
    sizes: ["M", "L", "XL"],
    description: "Crafted from heavy 10oz Japanese raw denim. Features utility double-stitching and metal snap-button closures for an industrial streetwear aesthetic.",
    details: ["100% Raw Denim Cotton", "Snap buttons", "Dual chest flap pockets", "Fades beautifully over time"],
    isNewArrival: false
  },


  // --- T-SHIRTS (7 Items) ---
  {
    id: 201,
    name: "Heavyweight Oversized Tee",
    price: 1990,
    category: "t-shirts",
    images: ["/images/product-male-tee-front.png", "/images/product-male-tee-back.png"],
    color: "Carbon Black",
    sizes: ["S", "M", "L", "XL"],
    description: "Our signature oversized tee. Knit from thick 280 GSM dry cotton loopback, featuring a tight mock neck rib and drop shoulders.",
    details: ["100% Organic Cotton", "280 GSM heavyweight jersey", "Shrink-free combed finish", "Made in Portugal"],
    isNewArrival: true
  },
  {
    id: 202,
    name: "Premium Supima Tee",
    price: 1490,
    category: "t-shirts",
    images: ["/images/product-tee-front.png", "/images/product-tee-back.png"],
    color: "Off-White",
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Crafted from long-staple Supima cotton for unparalleled softness and high durability. A clean regular fit that layered beautifully.",
    details: ["100% Long-Staple Supima Cotton", "Fine ribbed neck", "Silky soft touch", "Regular fit"],
    isNewArrival: false
  },
  {
    id: 207,
    name: "Classic Ribbed Tee",
    price: 1290,
    category: "t-shirts",
    images: ["/images/product-male-tee-back.png"],
    color: "Ecru",
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Slim-fit ribbed cotton tee offering a supportive stretch that shapes to the body. A great base layer under jackets.",
    details: ["95% Ribbed Cotton, 5% Elastane", "Fine vertical texture", "Breathable comfort", "Double-stitched seams"],
    isNewArrival: false
  },

  // --- SWEATSHIRTS (7 Items) ---
  {
    id: 301,
    name: "Minimalist Cotton Sweatshirt",
    price: 4290,
    category: "sweatshirts",
    images: ["/images/product-sweatshirt-front.png", "/images/product-sweatshirt-back.png"],
    color: "Ink Black",
    sizes: ["S", "M", "L", "XL"],
    description: "A premium crewneck pullover styled with drop shoulders, side-rib panel inserts, and finished with a clean clean matte appearance.",
    details: ["100% French Terry Cotton", "400 GSM heavy knit", "Ribbed side gussets", "Made in Italy"],
    isNewArrival: false
  },
  {
    id: 303,
    name: "Heavy Terry Loop Hoodie",
    price: 4990,
    category: "sweatshirts",
    images: ["/images/man-campaign-2.jpg"],
    color: "Oatmeal",
    sizes: ["S", "M", "L", "XL"],
    description: "A massive, thick hoodie featuring a double-lined hood with no drawstrings for a sleek structural look. Clean kangaroo pocket.",
    details: ["100% Organic Loopback Cotton", "450 GSM weight", "Double-lined hood", "Drop shoulders"],
    isNewArrival: false
  },
  {
    id: 304,
    name: "Relaxed Double-Knit Pullover",
    price: 4490,
    category: "sweatshirts",
    images: ["/images/man-campaign-3.jpg"],
    color: "Slate Blue",
    sizes: ["M", "L", "XL"],
    description: "An incredibly smooth double-knit fabric that holds its shape. Features clean seam work and a sporty raglan sleeve design.",
    details: ["70% Polyester, 25% Rayon, 5% Spandex", "Sleek tech fabric", "Raglan shoulders", "Hidden zip pocket"],
    isNewArrival: false
  },



  // --- PANTS ---
  {
    id: 402,
    name: "Wide-Leg Drapey Trousers",
    price: 5990,
    category: "pants",
    images: ["/images/pants-black-formal.jpg"],
    color: "Jet Black",
    sizes: ["28", "30", "32", "34"],
    description: "Fluid trousers cut with a relaxed, straight leg and a low-slung waist. Offers an effortless high-end editorial drape.",
    details: ["100% Lyocell Tencel", "Fluid silk-like drape", "Side slant pockets", "Hidden zip fly"],
    isNewArrival: false
  },
  {
    id: 403,
    name: "Slim Fit Cotton Chinos",
    price: 4490,
    category: "pants",
    images: ["/images/pants-gray-formal.jpg"],
    color: "Warm Khaki",
    sizes: ["30", "31", "32", "33", "34", "36"],
    description: "Slim-fit chinos cut from a durable stretch-cotton twill. Designed with flat-front styling and clean welt pockets at the back.",
    details: ["97% Cotton, 3% Elastane Twill", "Slight stretch", "Horn button waist", "Machine wash warm"],
    isNewArrival: false
  },
  {
    id: 404,
    name: "Relaxed Linen Pants",
    price: 4990,
    category: "pants",
    images: ["/images/product-male-trousers-front.png", "/images/product-male-trousers-back.png"],
    color: "Sand",
    sizes: ["30", "32", "34", "36"],
    description: "Essential summer linen pants featuring a comfortable elasticated drawstring waist and a relaxed, straight-leg opening.",
    details: ["100% Premium Belgian Linen", "Elastic waist with drawcord", "Breathable lightweight build", "Relaxed fit"],
    isNewArrival: true
  },

];
