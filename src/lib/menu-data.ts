export interface MenuItem {
  name: string;
  description: string;
  price: "[PRICE]";
  veg: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  description: string;
  image: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "north-indian",
    label: "North Indian",
    description:
      "Tandoor-fired classics and slow-simmered gravies, finished chulha-style with smoked ghee.",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=1200",
    items: [
      {
        name: "Paneer Lababdar",
        description: "Cottage cheese simmered in a rich tomato-cashew gravy.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Dal Chulha Village",
        description: "Slow-cooked black lentils finished with smoked ghee, chulha-style.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Murgh Makhani",
        description: "Tandoor-roasted chicken in a velvety butter and tomato gravy.",
        price: "[PRICE]",
        veg: false,
      },
      {
        name: "Tandoori Gobhi",
        description: "Cauliflower marinated in yogurt and spices, char-grilled.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Amritsari Kulcha",
        description: "Stuffed leavened bread from the tandoor, served with chole.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Mutton Rogan Josh",
        description: "Slow-braised mutton in an aromatic Kashmiri chili gravy.",
        price: "[PRICE]",
        veg: false,
      },
    ],
  },
  {
    id: "maharashtrian",
    label: "Maharashtrian",
    description:
      "Gaon-style comfort food — spiced misal, stuffed bhakri, and street-food favourites from Maharashtra.",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=1200",
    items: [
      {
        name: "Misal Pav",
        description: "Spiced sprouted lentil curry topped with farsan, served with pav.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Kolhapuri Chicken Rassa",
        description: "Fiery Kolhapuri-style chicken curry with a coconut base.",
        price: "[PRICE]",
        veg: false,
      },
      {
        name: "Zunka Bhakri",
        description: "Gram-flour zunka with jowar bhakri, gaon style.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Vada Pav",
        description: "Spiced potato fritter in a soft pav with chutneys.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Puran Poli",
        description: "Sweet lentil-stuffed flatbread with a hint of nutmeg.",
        price: "[PRICE]",
        veg: true,
      },
    ],
  },
  {
    id: "chinese",
    label: "Chinese",
    description:
      "Wok-charred Indo-Chinese favourites — smoky, tangy, and fired up on high heat.",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1200",
    items: [
      {
        name: "Village Style Chilli Paneer",
        description: "Crisp paneer tossed in a smoky chilli-garlic sauce.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Chicken Manchurian",
        description: "Fried chicken tossed in a tangy soy-chilli glaze.",
        price: "[PRICE]",
        veg: false,
      },
      {
        name: "Veg Hakka Noodles",
        description: "Wok-tossed noodles with garden vegetables.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Schezwan Fried Rice",
        description: "Fiery Schezwan-style fried rice, wok-charred.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Honey Chilli Potato",
        description: "Crisp fried potatoes glazed in sweet-spicy honey chilli sauce.",
        price: "[PRICE]",
        veg: true,
      },
    ],
  },
  {
    id: "biryani-main-course",
    label: "Biryani & Main Course",
    description:
      "Dum-sealed biryanis and hearty thali mains, slow-cooked over embers the traditional way.",
    image:
      "https://images.unsplash.com/photo-1642821373181-696a54913e93?q=80&w=1200",
    items: [
      {
        name: "Chulha Village Dum Biryani",
        description: "Slow dum-cooked basmati rice with aromatic whole spices.",
        price: "[PRICE]",
        veg: false,
      },
      {
        name: "Veg Dum Biryani",
        description: "Garden vegetables and basmati rice, sealed and slow-cooked.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Butter Chicken",
        description: "Classic tandoori chicken in a creamy tomato-butter gravy.",
        price: "[PRICE]",
        veg: false,
      },
      {
        name: "Shahi Paneer",
        description: "Cottage cheese in a royal cashew and saffron gravy.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Dal Baati Churma",
        description: "Baked wheat dumplings with dal and sweet churma, gaon thali style.",
        price: "[PRICE]",
        veg: true,
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    description:
      "Warm, syrup-soaked sweets to close the meal the way every gaon thali should.",
    image:
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=1200",
    items: [
      {
        name: "Gulab Jamun",
        description: "Warm milk-solid dumplings soaked in cardamom syrup.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Malpua with Rabri",
        description: "Sweet pancakes served with thickened saffron milk.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Kulfi Falooda",
        description: "Traditional kulfi layered with falooda and rose syrup.",
        price: "[PRICE]",
        veg: true,
      },
      {
        name: "Gud Ka Halwa",
        description: "Wheat halwa sweetened with jaggery, finished with ghee and nuts.",
        price: "[PRICE]",
        veg: true,
      },
    ],
  },
];

export interface ChefPick {
  name: string;
  category: string;
  description: string;
  price: "[PRICE]";
  image: string;
  imageAlt: string;
}

export const chefsPicks: ChefPick[] = [
  {
    name: "Chulha Village Dum Biryani",
    category: "Biryani & Main Course",
    description: "Our signature dum biryani, sealed and slow-cooked over embers.",
    price: "[PRICE]",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1200",
    imageAlt: "Fragrant dum biryani served in copper handis",
  },
  {
    name: "Dal Chulha Village",
    category: "North Indian",
    description: "Smoked black lentils, finished chulha-style with ghee.",
    price: "[PRICE]",
    image: "https://images.unsplash.com/photo-1567337710282-00832b415979?q=80&w=1200",
    imageAlt: "Dal served with roti on a traditional thali",
  },
  {
    name: "Kolhapuri Chicken Rassa",
    category: "Maharashtrian",
    description: "Fiery, coconut-based Kolhapuri curry — a house favourite.",
    price: "[PRICE]",
    image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?q=80&w=1200",
    imageAlt: "Fiery Kolhapuri-style curry garnished with cream",
  },
  {
    name: "Village Style Chilli Paneer",
    category: "Chinese",
    description: "Smoky, crisp paneer in a bold chilli-garlic glaze.",
    price: "[PRICE]",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=1200",
    imageAlt: "Char-grilled chilli paneer skewers",
  },
  {
    name: "Dal Baati Churma",
    category: "Main Course",
    description: "Baked wheat dumplings with dal and sweet churma.",
    price: "[PRICE]",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/%22Delectable_Dal_Baati_Churma%22.jpg/960px-%22Delectable_Dal_Baati_Churma%22.jpg",
    imageAlt: "Baked wheat baati served with dal and churma",
  },
  {
    name: "Malpua with Rabri",
    category: "Desserts",
    description: "Sweet pancakes with thickened saffron milk, served warm.",
    price: "[PRICE]",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Rabri_Malpua.jpg",
    imageAlt: "Malpua sweet pancakes garnished with nuts",
  },
];
