/**
 * Simply Banh Mi — Single Source of Truth for Menu, Pricing & Business Details
 * All prices in NZD ($). In-store takeaway pricing vs Delivereasy delivery pricing.
 */

window.SIMPLY_BANH_MI_DATA = {
  business: {
    name: "Simply Banh Mi",
    tagline: "Simply Fresh. Simply Banh Mi.",
    address: "292 High Street, Hutt Central, Lower Hutt 5010, New Zealand",
    shortAddress: "292 High Street, Lower Hutt 5010",
    phoneDisplay: "+64 21 0868 5826",
    phoneHref: "tel:+642108685826",
    email: "simplybanhminz@gmail.com",
    delivereasyUrl: "https://www.delivereasy.co.nz/simply-banh-mi-lower-hutt-delivery",
    ubereatsUrl: "https://www.ubereats.com/nz/store/simply-banh-mi/h1Lz2eAgVVCJnpuqmqDrKQ",
    doordashUrl: "https://www.doordash.com/store/simply-banh-mi-lower-hutt-31536385/",
    instagramUrl: "https://www.instagram.com/simply_banhmi?gwpx=MTN3c2I4MHZ2NnN0NA==",
    facebookUrl: "https://www.facebook.com/share/14xvy3oevHi/",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=292+High+Street,+Lower+Hutt+5010,+New+Zealand",
    hours: [
      { days: "Monday – Friday", time: "9:00am – 9:00pm" },
      { days: "Saturday", time: "9:00am – 7:00pm" },
      { days: "Sunday", time: "Closed" }
    ],
    sundayNote: "Sunday Food Truck at Brewtown Market"
  },

  deliveryPartners: [
    {
      id: "delivereasy",
      name: "Delivereasy",
      note: "Local NZ Delivery",
      url: "https://www.delivereasy.co.nz/simply-banh-mi-lower-hutt-delivery"
    },
    {
      id: "ubereats",
      name: "Uber Eats",
      note: "Lower Hutt Delivery",
      url: "https://www.ubereats.com/nz/store/simply-banh-mi/h1Lz2eAgVVCJnpuqmqDrKQ"
    },
    {
      id: "doordash",
      name: "DoorDash",
      note: "Delivery & Pickup",
      url: "https://www.doordash.com/store/simply-banh-mi-lower-hutt-31536385/"
    }
  ],

  categories: [
    { id: "all", label: "All Dishes" },
    { id: "banh-mi", label: "Artisanal Banh Mi" },
    { id: "pho", label: "Pho & Noodle Soups" },
    { id: "noodle-bowls", label: "Noodle Bowls" },
    { id: "treats", label: "Rolls, Dumplings & Treats" }
  ],

  items: [
    {
      id: "lemongrass-beef-banh-mi",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "Lemongrass Beef",
      subtitle: "Bánh Mì Bò Xào Sả",
      inStorePrice: 13.0,
      deliveryPrice: 16.9,
      description:
        "Tender marinated lemongrass beef with house-made mayo, crisp cucumber, pickled daikon and carrot, finished with fresh coriander on a locally baked daily baguette.",
      image: "/assets/images/menu/lemongrass-beef.jpg",
      badge: "Signature",
      tags: ["Daily Baked Baguette"],
      vegetarian: false,
      featured: true
    },
    {
      id: "lemongrass-chicken-banh-mi",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "Lemongrass Chicken",
      subtitle: "Bánh Mì Gà Nướng Sả",
      inStorePrice: 13.0,
      deliveryPrice: 16.9,
      description:
        "Tender marinated lemongrass chicken with house-made mayo, crisp cucumber, pickled daikon and carrot, topped with fragrant fresh coriander.",
      image: "/assets/images/menu/lemongrass-chicken.jpg",
      badge: null,
      tags: ["Daily Baked Baguette"],
      vegetarian: false,
      featured: false
    },
    {
      id: "bbq-pork-banh-mi",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "BBQ Pork",
      subtitle: "Bánh Mì Thịt Nướng",
      inStorePrice: 13.0,
      deliveryPrice: 16.9,
      description:
        "House-made caramelised BBQ pork and savoury pâté with house-made mayo, cucumber, pickled daikon and carrot, topped with fresh coriander.",
      image: "/assets/images/menu/bbq-pork.jpg",
      badge: "Popular",
      tags: ["House Pâté"],
      vegetarian: false,
      featured: true
    },
    {
      id: "breakfast-banh-mi",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "Breakfast Banh Mi",
      subtitle: "Bánh Mì Ốp La",
      inStorePrice: 11.5,
      deliveryPrice: 14.3,
      description:
        "Crispy grilled bacon and fried egg cooked on the grill with fresh vine tomato, house-made mayo, and fragrant coriander.",
      image: "/assets/images/menu/breakfast-banh-mi.jpg",
      badge: null,
      tags: ["Morning Favourite"],
      vegetarian: false,
      featured: false
    },
    {
      id: "works-deluxe-banh-mi",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "Works Deluxe",
      subtitle: "Bánh Mì Đặc Biệt",
      inStorePrice: 14.0,
      deliveryPrice: 18.2,
      description:
        "Traditional Saigon banh mi layered with assorted cold cuts, savoury pâté, house-made mayo, crisp cucumber, pickled daikon and carrot, and coriander.",
      image: "/assets/images/menu/works-deluxe.jpg",
      badge: "House Deluxe",
      tags: ["Traditional Cold Cuts"],
      vegetarian: false,
      featured: true
    },
    {
      id: "vegetarian-tofu-banh-mi",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "Vegetarian Tofu",
      subtitle: "Bánh Mì Đậu Hũ Chay",
      inStorePrice: 12.5,
      deliveryPrice: 16.3,
      description:
        "Sautéed golden tofu with house-made mayo, crisp cucumber, pickled daikon and carrot, topped with fresh coriander.",
      image: "/assets/images/menu/vegetarian-tofu.jpg",
      badge: null,
      tags: ["Vegetarian"],
      vegetarian: true,
      featured: false
    },
    {
      id: "banh-mi-xiu-mai",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "Banh Mi Xiu Mai",
      subtitle: "Bánh Mì Xíu Mại · Vietnamese Meatball Banh Mi",
      inStorePrice: 15.0,
      deliveryPrice: null,
      description:
        "Homemade tender Vietnamese pork meatballs simmered in rich tomato sauce on a daily baked baguette with house-made mayo, crisp cucumber, pickled daikon and carrot, and fresh coriander.",
      image: "/assets/images/menu/banh-mi-xiu-mai.jpg",
      badge: "House Special",
      tags: ["Homemade Meatballs", "Daily Baked Baguette"],
      vegetarian: false,
      featured: true
    },
    {
      id: "traditional-beef-pho",
      category: "pho",
      categoryLabel: "Pho & Noodle Soups",
      name: "Traditional Beef Pho",
      subtitle: "Phở Bò Truyền Thống",
      inStorePrice: 18.0,
      deliveryPrice: 23.4,
      description:
        "Tender Vietnamese beef slices and flat rice noodles in a fragrant, slow-simmered traditional broth topped with fresh herbs and served with house chilli dipping sauce.",
      image: "/assets/images/menu/beef-pho.jpg",
      badge: "Slow-Simmered",
      tags: ["House Chilli Sauce"],
      addon: {
        id: "pho-meatballs",
        label: "Add Beef Meatballs",
        price: 1.0
      },
      vegetarian: false,
      featured: true
    },
    {
      id: "bun-bo-hue",
      category: "pho",
      categoryLabel: "Pho & Noodle Soups",
      name: "Bun Bo Hue",
      subtitle: "Spicy Beef Noodle Soup · Bún Bò Huế",
      inStorePrice: 20.0,
      deliveryPrice: null,
      description:
        "Aromatic central Vietnamese spicy lemongrass beef noodle soup with thick rice vermicelli, tender sliced beef, Vietnamese pork sausage (chả lụa), spring onions, and crisp sliced onion ribbons.",
      image: "/assets/images/menu/bun-bo-hue.jpg",
      badge: "Spicy Signature",
      tags: ["Lemongrass Broth"],
      vegetarian: false,
      featured: true
    },
    {
      id: "kuy-teav",
      category: "pho",
      categoryLabel: "Pho & Noodle Soups",
      name: "Kuy Teav",
      subtitle: "Vietnamese Clear Noodle Soup · Hủ Tiếu",
      inStorePrice: 20.0,
      deliveryPrice: null,
      description:
        "Delicate slow-simmered clear savoury broth poured over silky rice noodles with tender sliced pork, sweet prawns, fresh garlic chives, bean sprouts, and crispy shallots.",
      image: "/assets/images/menu/kuy-teav.jpg",
      badge: "Chef's Soup",
      tags: ["Clear Savoury Broth"],
      vegetarian: false,
      featured: true
    },
    {
      id: "beef-noodle-bowl",
      category: "noodle-bowls",
      categoryLabel: "Noodle Bowls",
      name: "Beef Noodle Bowl",
      subtitle: "Bún Bò Xào Sả",
      inStorePrice: 15.0,
      deliveryPrice: 19.5,
      description:
        "Fragrant lemongrass beef over vermicelli rice noodles with crisp lettuce, cucumber, house pickles, crushed roasted peanuts, and Virginia's signature sauce.",
      image: "/assets/images/menu/beef-noodle-bowl.jpg",
      badge: null,
      tags: ["Virginia's Sauce"],
      vegetarian: false,
      featured: true
    },
    {
      id: "chicken-noodle-bowl",
      category: "noodle-bowls",
      categoryLabel: "Noodle Bowls",
      name: "Chicken Noodle Bowl",
      subtitle: "Bún Gà Nướng",
      inStorePrice: 15.0,
      deliveryPrice: 19.5,
      description:
        "Tender lemongrass chicken over vermicelli rice noodles with crisp lettuce, cucumber, house pickles, crushed roasted peanuts, and Virginia's signature sauce.",
      image: "/assets/images/menu/chicken-noodle-bowl.jpg",
      badge: null,
      tags: ["Virginia's Sauce"],
      vegetarian: false,
      featured: false
    },
    {
      id: "summer-rolls",
      category: "treats",
      categoryLabel: "Rolls, Dumplings & Treats",
      name: "Fresh Summer Rolls (2 Pack)",
      subtitle: "Gỏi Cuốn Tôm Thịt",
      inStorePrice: 8.0,
      deliveryPrice: 10.4,
      description:
        "Your choice of prawn or pork with rice noodles, crisp lettuce, carrot, and fresh coriander hand-rolled in translucent rice paper, served with Virginia's secret peanut dipping sauce.",
      image: "/assets/images/menu/summer-rolls.jpg?v=2",
      badge: null,
      tags: ["Choice of Prawn or Pork", "2 Rolls"],
      variantOptions: ["Prawn", "Pork"],
      vegetarian: false,
      featured: true
    },
    {
      id: "dumplings",
      category: "treats",
      categoryLabel: "Rolls, Dumplings & Treats",
      name: "Dumplings",
      subtitle: "Chicken or Pork · 5 pcs ($7) or 10 pcs ($14)",
      inStorePrice: 7.0,
      deliveryPrice: null,
      description:
        "Juicy handcrafted dumplings served hot with house dipping sauce. Choose Chicken or Pork in a 5-piece ($7.00) or 10-piece ($14.00) serving.",
      image: "/assets/images/menu/dumplings.jpg",
      badge: "5 or 10 pcs",
      tags: ["Chicken or Pork"],
      sizeOptions: [
        { label: "5 pcs", price: 7.0 },
        { label: "10 pcs", price: 14.0 }
      ],
      variantOptions: ["Chicken", "Pork"],
      vegetarian: false,
      featured: true
    },
    {
      id: "virginias-caramel-flan",
      category: "treats",
      categoryLabel: "Rolls, Dumplings & Treats",
      name: "Virginia's Caramel Flan",
      subtitle: "Bánh Flan Cốt Dừa",
      inStorePrice: 6.5,
      deliveryPrice: null,
      inStoreExclusive: true,
      description:
        "Silky, rich caramelised custard crafted from Virginia's beloved family recipe. Recommended alongside an iced Vietnamese coffee.",
      image: "/assets/images/editorial-flan-coffee.jpg",
      imagePosition: "object-left",
      badge: "Virginia's Recipe",
      tags: ["Vegetarian", "In-Store Exclusive"],
      vegetarian: true,
      featured: true
    },
    {
      id: "vietnamese-coffee",
      category: "treats",
      categoryLabel: "Rolls, Dumplings & Treats",
      name: "Vietnamese Coffee",
      subtitle: "Cà Phê Sữa Nóng / Đá",
      inStorePrice: 5.5,
      deliveryPrice: 7.2,
      description:
        "Bold barista espresso poured over velvety sweetened condensed milk. Available hot (Cà Phê Sữa Nóng) or over ice (Cà Phê Sữa Đá).",
      image: "/assets/images/editorial-flan-coffee.jpg",
      imagePosition: "object-right",
      badge: null,
      tags: ["Vegetarian", "Hot or Iced"],
      variantOptions: ["Iced", "Hot"],
      vegetarian: true,
      featured: true
    }
  ],

  extras: [
    {
      id: "garlic-bread",
      category: "Sides",
      name: "Freshly Grilled Garlic Bread (1 Slice)",
      description: "Crisp toasted baguette brushed with aromatic garlic butter, freshly grilled to order.",
      deliveryPrice: 3.3
    },
    {
      id: "soft-drinks-330",
      category: "Chilled Cans · 330ml",
      name: "Classic Soft Drinks (330ml)",
      description: "Coca-Cola, Coke No Sugar, Sprite, Sprite Zero Sugar, or New Zealand classic L&P.",
      deliveryPrice: 3.3
    },
    {
      id: "bundaberg-375",
      category: "Craft Brews · 375ml",
      name: "Bundaberg Craft Brews (375ml)",
      description: "Ginger Beer, Diet Ginger Beer, or Lemon, Lime & Bitters.",
      deliveryPrice: 5.9
    }
  ]
};
