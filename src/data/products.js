export const PRODUCTS = [
  {
    id: "r1",
    name: "Elysian Diamond Ring",
    category: "rings",
    price: 1250,
    rating: 4.9,
    reviewsCount: 24,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600&auto=format&fit=crop",
    description: "An exquisite marquise-cut solitaire diamond mounted on a delicate 18k rose gold band. The band is hand-engraved with fine milgrain detailing to offer a classic vintage silhouette with a modern brilliance.",
    sizes: ["5", "6", "7", "8"],
    metals: ["18k Rose Gold", "18k Yellow Gold", "Platinum"],
    featured: true,
    bestseller: true,
    details: [
      "Carat Weight: 1.25 ct Center stone",
      "Clarity: VVS1, Color: F",
      "Handcrafted in our signature boutique studio",
      "Conflict-free ethical diamonds"
    ],
    reviews: [
      { author: "Evelyn R.", rating: 5, date: "April 12, 2026", comment: "Absolutely breathtaking! The sparkle is unmatched, and the rose gold setting is extremely feminine and elegant." },
      { author: "Sofia M.", rating: 5, date: "May 01, 2026", comment: "My fiancé proposed with this ring and I couldn't be happier. It is a work of art." }
    ]
  },
  {
    id: "r2",
    name: "Aura Rose Quartz Ring",
    category: "rings",
    price: 680,
    rating: 4.8,
    reviewsCount: 16,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop",
    description: "A soft, pastel rose quartz cabochon surrounded by a shimmering halo of natural pink sapphires. Designed to capture the tender warmth of spring mornings.",
    sizes: ["5", "6", "7", "8"],
    metals: ["18k Rose Gold", "14k White Gold"],
    featured: true,
    bestseller: false,
    details: [
      "Gemstone: Natural Rose Quartz 3.5 ct",
      "Halo: 22 brilliant-cut pink sapphires",
      "Polished to a mirror shine",
      "Delivered in our signature velvet keepsake box"
    ],
    reviews: [
      { author: "Amelia P.", rating: 5, date: "March 18, 2026", comment: "The color of the quartz is the perfect soft baby pink. The gold weight feels substantial and luxurious." }
    ]
  },
  {
    id: "n1",
    name: "Seraphina Pearl Choker",
    category: "necklaces",
    price: 1850,
    rating: 5.0,
    reviewsCount: 32,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600&auto=format&fit=crop",
    description: "Lustrous round Akoya saltwater pearls beautifully strung and secured with an ornate floral clasp crafted in platinum and set with brilliant diamonds.",
    sizes: ["14 inch", "16 inch", "18 inch"],
    metals: ["Platinum", "18k Yellow Gold"],
    featured: true,
    bestseller: true,
    details: [
      "Pearl Type: Japanese Akoya Saltwater Pearls",
      "Pearl Grade: AAA high luster",
      "Clasp Diamond Carat: 0.45 ct",
      "Individually hand-knotted on premium silk thread"
    ],
    reviews: [
      { author: "Genevieve K.", rating: 5, date: "February 28, 2026", comment: "Exquisite luster! They reflect light with a beautiful soft pink hue. Perfect bridal accessory." }
    ]
  },
  {
    id: "n2",
    name: "Celestial Diamond Pendant",
    category: "necklaces",
    price: 920,
    rating: 4.7,
    reviewsCount: 19,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop",
    description: "A delicate starry constellation rendered in brilliant white diamonds, floating suspended on a whisper-thin platinum chain. Elegant simplicity for everyday luxury.",
    sizes: ["16 inch", "18 inch"],
    metals: ["Platinum", "18k Rose Gold", "18k Yellow Gold"],
    featured: false,
    bestseller: true,
    details: [
      "Total Carat Weight: 0.65 ct",
      "Diamond Quality: VS2, G color",
      "Adjustable loop at 16 and 18 inches",
      "Ultra-fine Italian chain link"
    ],
    reviews: [
      { author: "Scarlett T.", rating: 4, date: "April 30, 2026", comment: "Very delicate and beautiful. It catches the light perfectly. The chain is fine but feels secure." }
    ]
  },
  {
    id: "e1",
    name: "Orchid Blush Drop Earrings",
    category: "earrings",
    price: 890,
    rating: 4.9,
    reviewsCount: 14,
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600&auto=format&fit=crop",
    description: "Artfully sculpted orchid petals in 18k rose gold, featuring suspended tear-drop pink morganite stones that sway elegantly with every movement.",
    sizes: ["Standard Drop"],
    metals: ["18k Rose Gold", "18k Yellow Gold"],
    featured: true,
    bestseller: false,
    details: [
      "Gemstone: Natural Pear-cut Pink Morganites (Total 4.2 ct)",
      "Setting: 18k Rose Gold post-backs",
      "Drop Length: 1.25 inches",
      "Weightless, comfortable all-day luxury wear"
    ],
    reviews: [
      { author: "Helena G.", rating: 5, date: "May 10, 2026", comment: "So lightweight and they frame the face with such a gorgeous soft glow! I get compliments every time I wear them." }
    ]
  },
  {
    id: "e2",
    name: "Eternity Diamond Hoops",
    category: "earrings",
    price: 1450,
    rating: 4.8,
    reviewsCount: 22,
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600&auto=format&fit=crop",
    description: "Stunning inside-out huggie hoops lined with micro-pavé diamonds. Engineered to radiate infinite brilliance from every angle.",
    sizes: ["12mm Mini", "15mm Midi"],
    metals: ["Platinum", "18k Rose Gold"],
    featured: false,
    bestseller: true,
    details: [
      "Diamond Carat: 1.10 ct total weight",
      "Diamond Setting: Micro-pavé inside-out structure",
      "Secure luxury click-clasp closure",
      "Hypoallergenic precious metals"
    ],
    reviews: [
      { author: "Diana W.", rating: 5, date: "May 14, 2026", comment: "These are the perfect midi hoops. They match my diamond necklaces perfectly and never irritate my ears." }
    ]
  },
  {
    id: "b1",
    name: "Golden Hour Tennis Bracelet",
    category: "bracelets",
    price: 2100,
    rating: 4.9,
    reviewsCount: 29,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600&auto=format&fit=crop",
    description: "A continuous flow of brilliant, hand-selected round diamonds set in four-prong 18k yellow gold links. A foundational piece of high jewelry.",
    sizes: ["6.5 inch", "7.0 inch", "7.5 inch"],
    metals: ["18k Yellow Gold", "18k Rose Gold", "Platinum"],
    featured: true,
    bestseller: true,
    details: [
      "Total Carat Weight: 3.50 ct",
      "Clarity/Color: VVS2, E-F",
      "Double-security hidden folding box lock clasp",
      "Ultra-fluid flexible linkage design"
    ],
    reviews: [
      { author: "Isabella L.", rating: 5, date: "May 09, 2026", comment: "Pure elegance on the wrist. It moves so fluidly, and the yellow gold gives it an incredibly warm, wealthy look." }
    ]
  },
  {
    id: "b2",
    name: "Fleur Rose Gold Bangle",
    category: "bracelets",
    price: 790,
    rating: 4.6,
    reviewsCount: 11,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop",
    description: "An elegant, hinged oval bangle featuring a delicate wild orchid motif sculpted in high-polish rose gold and studded with micro-diamonds.",
    sizes: ["Small (6.0 in)", "Medium (6.5 in)"],
    metals: ["18k Rose Gold", "18k Yellow Gold"],
    featured: false,
    bestseller: false,
    details: [
      "Metal Weight: Approx. 14.5 grams",
      "Accent diamonds: 0.15 ct",
      "Oval shape designed to sit perfectly contouring the wrist",
      "Easy side-pinch release clasp"
    ],
    reviews: [
      { author: "Clara V.", rating: 5, date: "May 19, 2026", comment: "Stunning craftsmanship. It is slim and stacks beautifully with my other chain bracelets." }
    ]
  }
];

export const COMBOS = [
  {
    id: "c1",
    name: "Eternal Devotion Bridal Set",
    category: "combos",
    price: 3990,
    originalPrice: 4550, // Save $560!
    rating: 5.0,
    reviewsCount: 18,
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop",
    description: "The ultimate expression of pure luxury. This curated bridal combo features the Seraphina Pearl Choker, the Eternity Diamond Hoops, and the Elysian Diamond Ring. An unmatched ensemble for your special day.",
    sizes: ["Standard Set (Ring Sz 6)"],
    metals: ["Platinum Set", "18k Rose Gold Set"],
    featured: true,
    bestseller: true,
    items: [
      "Seraphina Pearl Choker ($1,850 value)",
      "Eternity Diamond Hoops ($1,450 value)",
      "Elysian Diamond Ring ($1,250 value)"
    ],
    details: [
      "Full premium high-jewelry curation",
      "Complimentary insured white-glove shipping",
      "Saves over 12% compared to individual purchases",
      "Includes customized velvet layout display vault"
    ],
    reviews: [
      { author: "Victoria P.", rating: 5, date: "April 22, 2026", comment: "The highlight of my wedding! Every single piece in this set is a showstopper. The packaging is absolutely royal." }
    ]
  },
  {
    id: "c2",
    name: "Rose Romance Queen Combo",
    category: "combos",
    price: 1250,
    originalPrice: 1470, // Save $220
    rating: 4.9,
    reviewsCount: 15,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop",
    description: "An elegant, soft-pink theme curation that stacks beautifully. Combines our premium Aura Rose Quartz Ring and the Fleur Rose Gold Bangle. The perfect soft-glam pairing for formal and editorial styles.",
    sizes: ["Medium Set (Ring Sz 6)"],
    metals: ["18k Rose Gold Set"],
    featured: true,
    bestseller: false,
    items: [
      "Aura Rose Quartz Ring ($680 value)",
      "Fleur Rose Gold Bangle ($790 value)"
    ],
    details: [
      "Specially paired soft pink sapphires & quartz harmony",
      "Luxury double-cavity boutique box",
      "Saves $220 on retail values",
      "Hand-polished with rose quartz luster treatment"
    ],
    reviews: [
      { author: "Katherine S.", rating: 5, date: "May 05, 2026", comment: "Bought this as a self-reward and I am in love. The pink quartz and the flower bangle fit together like magic!" }
    ]
  },
  {
    id: "c3",
    name: "Gilded Pearl Luxe Set",
    category: "combos",
    price: 2350,
    originalPrice: 2740, // Save $390
    rating: 4.9,
    reviewsCount: 9,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600&auto=format&fit=crop",
    description: "Imbued with classic Grace Kelly-inspired elegance, this set brings together the Seraphina Pearl Choker and the Orchid Blush Drop Earrings in high-luster AAA Akoya and pink morganite perfection.",
    sizes: ["Standard Set (Choker 16 in)"],
    metals: ["18k Yellow Gold Set", "Platinum Set"],
    featured: false,
    bestseller: true,
    items: [
      "Seraphina Pearl Choker ($1,850 value)",
      "Orchid Blush Drop Earrings ($890 value)"
    ],
    details: [
      "Matching pink-cream undertones on all pearls and gems",
      "Boutique certificate of authenticity for saltwater grade AAA",
      "Signature pink gold foil keepsake packaging",
      "Complimentary velvet polish cloth included"
    ],
    reviews: [
      { author: "Charlotte B.", rating: 5, date: "May 18, 2026", comment: "Utterly majestic. The combination of Akoya pearls and soft drop morganites is a masterclass in elegant styling." }
    ]
  }
];

export const ALL_PRODUCTS = [...PRODUCTS, ...COMBOS];
