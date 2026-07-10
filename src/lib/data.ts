import type { Category, Metric, Order, Product } from "@/types";

export const categories: Category[] = [
  {
    id: "coffee",
    name: "Signature Coffee",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
    color: "#B8F2E6",
    productCount: 16
  },
  {
    id: "breakfast",
    name: "Breakfast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
    color: "#FFD166",
    productCount: 24
  },
  {
    id: "lunch",
    name: "Chef Plates",
    image: "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?auto=format&fit=crop&w=900&q=80",
    color: "#FF7A7A",
    productCount: 31
  },
  {
    id: "dessert",
    name: "Desserts",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
    color: "#C7D2FE",
    productCount: 12
  }
];

export const products: Product[] = [
  {
    id: "p-001",
    name: "Cloud Macchiato",
    description: "Velvety espresso, vanilla cloud foam, caramel glass drizzle.",
    categoryId: "coffee",
    price: 6.8,
    discountPrice: 5.9,
    images: ["https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"],
    thumbnail: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80",
    available: true,
    featured: true,
    sku: "COF-CLOUD-MAC",
    ingredients: ["Espresso", "Milk", "Vanilla", "Caramel"],
    allergens: ["Milk"],
    calories: 210,
    preparationTime: 4,
    tags: ["featured", "hot", "loyalty"]
  },
  {
    id: "p-002",
    name: "Nordic Salmon Toast",
    description: "Sourdough, smoked salmon, dill labneh, cucumber ribbons.",
    categoryId: "breakfast",
    price: 14.5,
    images: ["https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=900&q=80"],
    thumbnail: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=500&q=80",
    available: true,
    featured: true,
    sku: "BRK-SAL-TOAST",
    ingredients: ["Sourdough", "Salmon", "Labneh", "Dill"],
    allergens: ["Fish", "Gluten", "Milk"],
    calories: 420,
    preparationTime: 8,
    tags: ["protein", "brunch"]
  },
  {
    id: "p-003",
    name: "Fire Garden Bowl",
    description: "Charred vegetables, saffron rice, herb tahini, crispy chickpeas.",
    categoryId: "lunch",
    price: 12.9,
    images: ["https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80"],
    thumbnail: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80",
    available: true,
    featured: false,
    sku: "LUN-FIRE-BOWL",
    ingredients: ["Rice", "Chickpeas", "Tahini", "Vegetables"],
    allergens: ["Sesame"],
    calories: 510,
    preparationTime: 10,
    tags: ["vegan", "lunch"]
  },
  {
    id: "p-004",
    name: "Glass Berry Pavlova",
    description: "Crisp meringue, citrus cream, berries, sugar-glass shard.",
    categoryId: "dessert",
    price: 8.4,
    images: ["https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80"],
    thumbnail: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80",
    available: true,
    featured: true,
    sku: "DES-PAV-BERRY",
    ingredients: ["Meringue", "Cream", "Berries"],
    allergens: ["Egg", "Milk"],
    calories: 330,
    preparationTime: 6,
    tags: ["sweet", "signature"]
  }
];

export const orders: Order[] = [
  {
    id: "o-1008",
    orderNumber: "R-1008",
    tableNumber: "A7",
    type: "dine-in",
    status: "preparing",
    priority: "rush",
    createdAt: "2026-07-10T09:34:00+06:00",
    customer: "Nadia Rahman",
    cashier: "Ari",
    items: [
      { id: "oi-1", name: "Cloud Macchiato", quantity: 2, price: 6.8 },
      { id: "oi-2", name: "Nordic Salmon Toast", quantity: 1, notes: "No cucumber", price: 14.5 }
    ],
    subtotal: 28.1,
    discount: 2,
    vat: 1.96,
    serviceCharge: 2.2,
    tip: 3,
    paymentMethod: "card"
  },
  {
    id: "o-1009",
    orderNumber: "R-1009",
    type: "takeaway",
    status: "new",
    priority: "normal",
    createdAt: "2026-07-10T09:41:00+06:00",
    customer: "Walk-in",
    cashier: "Mira",
    items: [
      { id: "oi-3", name: "Fire Garden Bowl", quantity: 2, notes: "Extra tahini", price: 12.9 },
      { id: "oi-4", name: "Glass Berry Pavlova", quantity: 1, price: 8.4 }
    ],
    subtotal: 34.2,
    discount: 0,
    vat: 2.39,
    serviceCharge: 0,
    tip: 0
  },
  {
    id: "o-1010",
    orderNumber: "R-1010",
    tableNumber: "B2",
    type: "dine-in",
    status: "ready",
    priority: "vip",
    createdAt: "2026-07-10T09:45:00+06:00",
    customer: "Corporate Table",
    cashier: "Ari",
    items: [
      { id: "oi-5", name: "Cloud Macchiato", quantity: 6, price: 6.8 },
      { id: "oi-6", name: "Glass Berry Pavlova", quantity: 4, price: 8.4 }
    ],
    subtotal: 74.4,
    discount: 7.44,
    vat: 4.69,
    serviceCharge: 5.95,
    tip: 8
  }
];

export const metrics: Metric[] = [
  { label: "Today's Revenue", value: "$12,842", delta: "+18.4%", tone: "green" },
  { label: "Orders", value: "386", delta: "+9.2%", tone: "blue" },
  { label: "Customers", value: "2,418", delta: "+12.1%", tone: "green" },
  { label: "Avg. Order", value: "$33.27", delta: "+4.6%", tone: "amber" }
];

export const hourlySales = [
  { hour: "8a", revenue: 420 },
  { hour: "10a", revenue: 980 },
  { hour: "12p", revenue: 1740 },
  { hour: "2p", revenue: 1320 },
  { hour: "4p", revenue: 1180 },
  { hour: "6p", revenue: 2260 },
  { hour: "8p", revenue: 1840 }
];
