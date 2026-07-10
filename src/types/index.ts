export type OrderType = "dine-in" | "takeaway" | "delivery";
export type OrderStatus = "new" | "accepted" | "preparing" | "ready" | "completed";
export type PaymentMethod = "cash" | "card" | "mobile-banking" | "partial";
export type Role = "owner" | "admin" | "manager" | "cashier" | "kitchen";

export type Category = {
  id: string;
  name: string;
  image: string;
  color: string;
  productCount: number;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  price: number;
  discountPrice?: number;
  images: string[];
  thumbnail: string;
  available: boolean;
  featured: boolean;
  sku: string;
  ingredients: string[];
  allergens: string[];
  calories: number;
  preparationTime: number;
  tags: string[];
};

export type CartItem = {
  product: Product;
  quantity: number;
  notes?: string;
};

export type OrderItem = {
  id: string;
  name: string;
  quantity: number;
  notes?: string;
  price: number;
};

export type Order = {
  id: string;
  orderNumber: string;
  tableNumber?: string;
  type: OrderType;
  status: OrderStatus;
  priority: "normal" | "rush" | "vip";
  createdAt: string;
  customer: string;
  cashier?: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  vat: number;
  serviceCharge: number;
  tip: number;
  paymentMethod?: PaymentMethod;
};

export type Metric = {
  label: string;
  value: string;
  delta: string;
  tone: "green" | "amber" | "red" | "blue";
};
