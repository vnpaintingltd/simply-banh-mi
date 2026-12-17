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
    { id: "rice-sizzling", label: "Rice & Sizzling" },
    { id: "noodle-bowls", label: "Noodle Bowls" },
    { id: "treats", label: "Buns, Rolls & Treats" },
    { id: "drinks", label: "Coffee & Bubble Tea" }
  ],

  items: [
    /* ===================== ARTISANAL BANH MI (11) ===================== */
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
      featured: false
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
      featured: false
    },
    {
      id: "vegetarian-tofu-banh-mi",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "Vegetarian Banh Mi",
      subtitle: "Bánh Mì Chay · Tofu or Vege Ham",
      inStorePrice: 12.5,
      deliveryPrice: 16.3,
      description:
        "Your choice of sautéed golden tofu or vegetarian ham with pâté, house-made Viet butter, crisp cucumber, pickled carrot & daikon, and fresh coriander.",
      image: "/assets/images/menu/vegetarian-tofu.jpg",
      badge: null,
      tags: ["Vegetarian"],
      variantOptions: ["Tofu", "Vege Ham"],
      vegetarian: true,
      featured: false
    },
    {
      id: "fish-banh-mi",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "Fish Banh Mi",
      subtitle: "Bánh Mì Cá Mòi",
      inStorePrice: 14.5,
      deliveryPrice: null,
      description:
        "Flaky mackerel simmered in savoury tomato sauce with crisp cucumber, pickled carrot, fresh coriander, and optional fresh chilli.",
      image: "/assets/images/menu/fish-banh-mi.jpg",
      badge: null,
      tags: ["Daily Baked Baguette"],
      addon: {
        id: "fish-egg",
        label: "Add Extra Egg",
        price: 2.0
      },
      vegetarian: false,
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
        "Homemade tender Vietnamese pork meatballs simmered in rich tomato sauce on a daily baked baguette with pickled carrot, cucumber, fresh coriander, and optional chilli.",
      image: "/assets/images/menu/banh-mi-xiu-mai.jpg",
      badge: "House Special",
      tags: ["Homemade Meatballs"],
      addon: {
        id: "xiumai-egg",
        label: "Add Extra Egg",
        price: 2.0
      },
      vegetarian: false,
      featured: true
    },
    {
      id: "crispy-pork-banh-mi",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "Crispy Pork Banh Mi",
      subtitle: "Bánh Mì Heo Quay Giòn Bì",
      inStorePrice: 16.5,
      deliveryPrice: null,
      description:
        "Crackling golden crispy roast pork with chicken liver pâté, homemade Viet-style butter, pickled carrot & daikon, crisp cucumber, coriander, and optional chilli.",
      image: "/assets/images/menu/crispy-pork-banh-mi.jpg",
      badge: "Popular",
      tags: ["Crispy Roast Pork"],
      vegetarian: false,
      featured: true
    },
    {
      id: "bbq-pork-cheese-banh-mi",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "BBQ Pork & Cheese Banh Mi",
      subtitle: "Bánh Mì Thịt Nướng Phô Mai",
      inStorePrice: 16.5,
      deliveryPrice: null,
      description:
        "Char-grilled BBQ pork with chicken liver pâté, homemade Viet-style butter, melted mozzarella cheese, pickled carrot & daikon, cucumber, coriander, and optional chilli.",
      image: "/assets/images/menu/bbq-pork-cheese-banh-mi.jpg",
      badge: null,
      tags: ["Melted Mozzarella"],
      addon: {
        id: "bbqcheese-egg",
        label: "Add Extra Egg",
        price: 2.0
      },
      vegetarian: false,
      featured: true
    },
    {
      id: "braised-pork-belly-banh-mi",
      category: "banh-mi",
      categoryLabel: "Artisanal Banh Mi",
      name: "Special Braised Pork Belly Banh Mi",
      subtitle: "Bánh Mì Thịt Kho Đặc Biệt",
      inStorePrice: 17.8,
      deliveryPrice: null,
      description:
        "Tender and juicy braised pork belly with Viet-style mayo, pickled carrot & radish, fresh coriander, and optional chilli on a freshly baked baguette.",
      image: "/assets/images/menu/braised-pork-belly-banh-mi.jpg",
      badge: "New Special",
      tags: ["Braised Pork Belly"],
      addon: {
        id: "belly-egg",
        label: "Add Fried Egg",
        price: 3.0
      },
      vegetarian: false,
      featured: true
    },

    /* ===================== PHO & NOODLE SOUPS (5) ===================== */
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
      id: "chicken-pho",
      category: "pho",
      categoryLabel: "Pho & Noodle Soups",
      name: "Chicken Pho",
      subtitle: "Phở Gà",
      inStorePrice: 18.0,
      deliveryPrice: null,
      description:
        "Tender chicken over silky flat rice noodles in a fragrant slow-simmered aromatic broth topped with bean sprouts, fresh herbs, and lime.",
      image: "/assets/images/menu/chicken-pho.jpg",
      badge: null,
      tags: ["Slow-Simmered Broth"],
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
        "Vietnamese spicy noodle soup featuring thick rice noodles and spicy lemongrass-infused broth, served with sliced beef, pork luncheon (chả), bean sprouts, coriander, onion, and spring onion.",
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
      subtitle: "Vietnamese Pork & Seafood Noodle · Hủ Tiếu",
      inStorePrice: 20.0,
      deliveryPrice: null,
      description:
        "Chef's special clear savoury broth with rice noodles, prawn, squid, fish ball, pork mince, sliced pork, bean sprouts, and fresh lettuce.",
      image: "/assets/images/menu/kuy-teav.jpg",
      badge: "Chef's Soup",
      tags: ["Pork & Seafood"],
      vegetarian: false,
      featured: true
    },
    {
      id: "wonton-soup",
      category: "pho",
      categoryLabel: "Pho & Noodle Soups",
      name: "Wonton Soup / Noodle Soup",
      subtitle: "Hoành Thánh · 5 Pork Wontons & BBQ Pork",
      inStorePrice: 17.0,
      deliveryPrice: null,
      description:
        "Five house-made pork wontons with sliced BBQ pork in our chef's aromatic broth with bean sprouts, bok choy, and optional egg noodles ($20.00).",
      image: "/assets/images/menu/wonton-noodle-soup.jpg",
      badge: null,
      tags: ["5 Pork Wontons"],
      sizeOptions: [
        { label: "Wonton Soup", price: 17.0 },
        { label: "Noodle Soup", price: 20.0 }
      ],
      vegetarian: false,
      featured: true
    },

    /* ===================== RICE & SIZZLING (4) ===================== */
    {
      id: "bo-ne-sizzling",
      category: "rice-sizzling",
      categoryLabel: "Rice & Sizzling",
      name: "Bò Né — Sizzling Steak & Eggs",
      subtitle: "Vietnamese Cast-Iron Skillet & Hot Baguette",
      inStorePrice: 28.8,
      deliveryPrice: null,
      description:
        "Sizzling steak and sunny-side-up fried egg served on a hot cast-iron plate with pâté, tomatoes, onions, pickled vegetables, and a warm crusty baguette.",
      image: "/assets/images/menu/bo-ne-sizzling.jpg",
      badge: "Chef's Sizzling Plate",
      tags: ["Cast-Iron Skillet", "Hot Baguette"],
      addon: {
        id: "bone-cheese",
        label: "Add Laughing Cow Cheese",
        price: 3.0
      },
      vegetarian: false,
      featured: true
    },
    {
      id: "braised-pork-belly-rice",
      category: "rice-sizzling",
      categoryLabel: "Rice & Sizzling",
      name: "Braised Pork Belly on Rice",
      subtitle: "Cơm Thịt Kho Trứng Ốp La",
      inStorePrice: 22.0,
      deliveryPrice: null,
      description:
        "Tender and juicy caramelised braised pork belly served over steamed jasmine rice with a fried egg and crisp garden salad.",
      image: "/assets/images/menu/pork-rice-bowl.jpg",
      badge: "New",
      tags: ["With Fried Egg"],
      vegetarian: false,
      featured: true
    },
    {
      id: "rice-bowl",
      category: "rice-sizzling",
      categoryLabel: "Rice & Sizzling",
      name: "Rice Bowl",
      subtitle: "Cơm Phần · Choice of Protein",
      inStorePrice: 16.0,
      deliveryPrice: null,
      description:
        "Steamed jasmine rice with crisp salad, fried egg, and your choice of BBQ Pork, Honey Soy Chicken, Lemongrass Beef, or Tofu.",
      image: "/assets/images/menu/pork-rice-bowl.jpg",
      badge: null,
      tags: ["4 Protein Choices"],
      variantOptions: ["BBQ Pork", "Honey Soy Chicken", "Lemongrass Beef", "Tofu"],
      vegetarian: false,
      featured: true
    },
    {
      id: "bbq-pork-on-rice",
      category: "rice-sizzling",
      categoryLabel: "Rice & Sizzling",
      name: "BBQ Pork on Rice",
      subtitle: "Cơm Thịt Nướng",
      inStorePrice: 16.0,
      deliveryPrice: null,
      description:
        "Chef's marinated pork loin served with steamed rice, fresh salad, house pickles, fried egg, and signature dipping sauce.",
      image: "/assets/images/menu/pork-rice-bowl.jpg",
      badge: null,
      tags: ["Chef's Marinated Pork"],
      vegetarian: false,
      featured: false
    },

    /* ===================== NOODLE BOWLS (5) ===================== */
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
      featured: true
    },
    {
      id: "bbq-pork-noodle-salad",
      category: "noodle-bowls",
      categoryLabel: "Noodle Bowls",
      name: "BBQ Pork Rice Noodle Salad",
      subtitle: "Bún Thịt Nướng",
      inStorePrice: 16.0,
      deliveryPrice: null,
      description:
        "Chef's marinated pork loin over rice vermicelli noodles, crisp salad, house pickles, signature sauce, and crushed roasted peanuts.",
      image: "/assets/images/menu/beef-noodle-bowl.jpg",
      badge: null,
      tags: ["Crushed Peanuts"],
      addon: {
        id: "bbqnoodle-roll",
        label: "Add 1 Spring Roll (Pork or Veg)",
        price: 3.0
      },
      vegetarian: false,
      featured: true
    },
    {
      id: "rice-noodle-salad-rolls",
      category: "noodle-bowls",
      categoryLabel: "Noodle Bowls",
      name: "Rice Noodle Salad with Spring Rolls",
      subtitle: "Bún Chả Giò",
      inStorePrice: 16.0,
      deliveryPrice: null,
      description:
        "Crispy homemade spring rolls served over rice vermicelli, cucumber, pickled carrot & radish, fresh mint, bean sprouts, and signature dressing.",
      image: "/assets/images/menu/tofu-noodle-bowl.jpg",
      badge: null,
      tags: ["Homemade Spring Rolls"],
      variantOptions: ["Pork & Prawn Roll", "Vegetable Roll"],
      vegetarian: false,
      featured: true
    },
    {
      id: "tofu-rice-noodle-bowl",
      category: "noodle-bowls",
      categoryLabel: "Noodle Bowls",
      name: "Tofu Rice Noodle Bowl",
      subtitle: "Bún Đậu Hũ Chả Giò Chay",
      inStorePrice: 19.0,
      deliveryPrice: null,
      description:
        "Lemongrass tofu and homemade crispy vegetable spring roll over rice noodles, fresh salad, house sauce, topped with crushed peanuts and pickles.",
      image: "/assets/images/menu/tofu-noodle-bowl.jpg",
      badge: "Plant-Based",
      tags: ["Vegetarian"],
      vegetarian: true,
      featured: true
    },

    /* ===================== BUNS, ROLLS & TREATS (7) ===================== */
    {
      id: "steamed-bao-bun",
      category: "treats",
      categoryLabel: "Buns, Rolls & Treats",
      name: "Steamed Bao Bun",
      subtitle: "1x Large ($6.50) or 3x Mini ($12.50)",
      inStorePrice: 6.5,
      deliveryPrice: null,
      description:
        "Pillow-soft steamed bao buns stuffed with pickled carrot & daikon, cucumber, coriander, and your choice of BBQ Pork, Lemongrass Beef, Honey Soy Chicken, or Tofu.",
      image: "/assets/images/menu/bao-buns.jpg",
      badge: "Freshly Steamed",
      tags: ["4 Fillings"],
      sizeOptions: [
        { label: "1x Large", price: 6.5 },
        { label: "3x Mini", price: 12.5 }
      ],
      variantOptions: ["BBQ Pork", "Lemongrass Beef", "Honey Soy Chicken", "Tofu"],
      vegetarian: false,
      featured: true
    },
    {
      id: "large-spring-rolls",
      category: "treats",
      categoryLabel: "Buns, Rolls & Treats",
      name: "Large Vegetarian Spring Rolls (3 pcs)",
      subtitle: "Chả Giò Chay · 3 for $12.50",
      inStorePrice: 12.5,
      deliveryPrice: null,
      description:
        "Three large golden crispy vegetarian spring rolls fried fresh to order and served with house dipping sauce.",
      image: "/assets/images/menu/large-spring-rolls.jpg",
      badge: null,
      tags: ["Vegetarian", "3 Pieces"],
      vegetarian: true,
      featured: true
    },
    {
      id: "summer-rolls",
      category: "treats",
      categoryLabel: "Buns, Rolls & Treats",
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
      categoryLabel: "Buns, Rolls & Treats",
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
      id: "teriyaki-bun",
      category: "treats",
      categoryLabel: "Buns, Rolls & Treats",
      name: "Teriyaki Chicken or Pork Bun",
      subtitle: "Steamed or Pan Fried · $5.00 each",
      inStorePrice: 5.0,
      deliveryPrice: null,
      description:
        "Soft glazed bun filled with savoury Teriyaki Chicken or Pork, served warm either Steamed or golden Pan Fried.",
      image: "/assets/images/menu/steamed-buns.jpg",
      badge: null,
      tags: ["Steamed or Pan Fried"],
      variantOptions: ["Chicken · Steamed", "Chicken · Pan Fried", "Pork · Steamed", "Pork · Pan Fried"],
      vegetarian: false,
      featured: false
    },
    {
      id: "vietnamese-steamed-bun",
      category: "treats",
      categoryLabel: "Buns, Rolls & Treats",
      name: "Vietnamese Steamed Bun (Bánh Bao)",
      subtitle: "Vegetarian ($5.00) or Pork ($6.50)",
      inStorePrice: 5.0,
      deliveryPrice: null,
      description:
        "Soft, fluffy traditional Vietnamese steamed bun crafted fresh daily—available in Vegetarian ($5.00) or hearty Pork ($6.50).",
      image: "/assets/images/menu/steamed-buns.jpg",
      badge: null,
      tags: ["Vegetarian Option"],
      sizeOptions: [
        { label: "Vegetarian", price: 5.0 },
        { label: "Pork", price: 6.5 }
      ],
      vegetarian: true,
      featured: false
    },
    {
      id: "virginias-caramel-flan",
      category: "treats",
      categoryLabel: "Buns, Rolls & Treats",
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

    /* ===================== COFFEE & BUBBLE TEA (5) ===================== */
    {
      id: "vietnamese-coffee",
      category: "drinks",
      categoryLabel: "Coffee & Bubble Tea",
      name: "Vietnamese Coffee",
      subtitle: "Cà Phê Sữa Nóng / Đá",
      inStorePrice: 5.5,
      deliveryPrice: 7.2,
      description:
        "Bold barista espresso poured over velvety sweetened condensed milk. Available hot (Cà Phê Sữa Nóng) or over ice (Cà Phê Sữa Đá).",
      image: "/assets/images/editorial-flan-coffee.jpg",
      imagePosition: "object-right",
      badge: "Barista Espresso",
      tags: ["Vegetarian", "Hot or Iced"],
      variantOptions: ["Iced", "Hot"],
      vegetarian: true,
      featured: true
    },
    {
      id: "fruit-tea",
      category: "drinks",
      categoryLabel: "Coffee & Bubble Tea",
      name: "Fruit Tea",
      subtitle: "Jasmine Green Tea & Fruit Juice Balls · 500ml / 700ml",
      inStorePrice: 7.0,
      deliveryPrice: null,
      description:
        "Refreshing jasmine green tea infused with fruit juice and popping juice balls. Choose Passion Fruit Mango, Strawberry Raspberry, or Green Apple Pineapple.",
      image: "/assets/images/menu/bubble-tea.jpg",
      badge: "500ml / 700ml",
      tags: ["Vegetarian"],
      sizeOptions: [
        { label: "500ml", price: 7.0 },
        { label: "700ml", price: 8.5 }
      ],
      variantOptions: ["Passion Fruit Mango", "Strawberry Raspberry", "Green Apple Pineapple"],
      vegetarian: true,
      featured: true
    },
    {
      id: "fruit-fizzy",
      category: "drinks",
      categoryLabel: "Coffee & Bubble Tea",
      name: "Fruit Fizzy",
      subtitle: "Sparkling Soda Water & Juice Balls · 500ml / 700ml",
      inStorePrice: 7.0,
      deliveryPrice: null,
      description:
        "Crisp sparkling soda blended with fruit juice and popping juice balls. Available in Passion Fruit Mango, Strawberry Raspberry, or Green Apple Pineapple.",
      image: "/assets/images/menu/bubble-tea.jpg",
      badge: null,
      tags: ["Vegetarian"],
      sizeOptions: [
        { label: "500ml", price: 7.0 },
        { label: "700ml", price: 8.5 }
      ],
      variantOptions: ["Passion Fruit Mango", "Strawberry Raspberry", "Green Apple Pineapple"],
      vegetarian: true,
      featured: false
    },
    {
      id: "creamy-milk-tea",
      category: "drinks",
      categoryLabel: "Coffee & Bubble Tea",
      name: "Creamy Milk Tea",
      subtitle: "Taro, Mango or Strawberry · 500ml / 700ml",
      inStorePrice: 7.0,
      deliveryPrice: null,
      description:
        "Velvety milk tea mixed with rich creamer and topped with your choice of Creamy Taro (brown sugar jelly ball), Creamy Mango, or Creamy Strawberry.",
      image: "/assets/images/menu/bubble-tea.jpg",
      badge: null,
      tags: ["Vegetarian"],
      sizeOptions: [
        { label: "500ml", price: 7.0 },
        { label: "700ml", price: 8.5 }
      ],
      variantOptions: ["Creamy Taro", "Creamy Mango", "Creamy Strawberry"],
      vegetarian: true,
      featured: true
    },
    {
      id: "bubble-milk-tea",
      category: "drinks",
      categoryLabel: "Coffee & Bubble Tea",
      name: "Bubble Milk Tea",
      subtitle: "Brown Sugar, Classic Caramel or Thai · 500ml / 700ml",
      inStorePrice: 7.0,
      deliveryPrice: null,
      description:
        "Signature brewed Assam or Thai tea balanced with creamy milk, caramelised brown sugar or toasty caramel, and chewy jelly/coffee pearls.",
      image: "/assets/images/menu/bubble-tea.jpg",
      badge: "Popular",
      tags: ["Vegetarian"],
      sizeOptions: [
        { label: "500ml", price: 7.0 },
        { label: "700ml", price: 8.5 }
      ],
      variantOptions: ["Brown Sugar", "Classic / Caramel", "Thai Bubble Tea"],
      vegetarian: true,
      featured: true
    }
  ],

  extras: [
    {
      id: "cheesy-garlic-bread",
      category: "Hot Sides",
      name: "Cheesy Garlic Bread",
      description: "Hot slices of toasted garlic bread topped with melted mozzarella cheese.",
      deliveryPrice: null,
      priceLabel: "Ask in-store"
    },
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
