export type UserRole = 'owner' | 'manager' | 'barista' | 'cashier';

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  shopId: string;
  avatar: string;
  createdAt: Date;
}

export interface Shop {
  id: string;
  name: string;
  address: string;
  phone: string;
  owner: string;
  businessHours: {
    open: string;
    close: string;
  };
  taxRate: number;
  currency: string;
  logo: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  available: boolean;
  prepTime: number;
}

export type MenuCategory = 'coffee' | 'tea' | 'pastry' | 'sandwich' | 'dessert' | 'beverage';

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled' | 'refunded';

export type PaymentMethod = 'cash' | 'card' | 'mobile';

export interface OrderItem {
  id: string;
  menuItemId: string;
  menuItem: MenuItem;
  quantity: number;
  customizations: string[];
  price: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  status: OrderStatus;
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: PaymentMethod;
  createdBy: string;
  createdAt: Date;
  completedAt?: Date;
  notes?: string;
  customerName?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: InventoryCategory;
  quantity: number;
  unit: string;
  reorderLevel: number;
  costPrice: number;
  supplier: string;
  lastRestocked: Date;
}

export type InventoryCategory = 'beans' | 'dairy' | 'syrup' | 'cups' | 'food' | 'supplies';

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  hireDate: Date;
  active: boolean;
}

export interface Shift {
  id: string;
  employeeId: string;
  employee: Employee;
  date: Date;
  startTime: string;
  endTime: string;
  status: 'scheduled' | 'active' | 'completed';
}

export interface DailySales {
  id: string;
  date: Date;
  totalRevenue: number;
  totalOrders: number;
  paymentBreakdown: {
    cash: number;
    card: number;
    mobile: number;
  };
}

export interface Analytics {
  todayRevenue: number;
  todayOrders: number;
  weekRevenue: number;
  weekOrders: number;
  monthRevenue: number;
  monthOrders: number;
  topItems: { item: MenuItem; count: number }[];
  revenueByHour: { hour: number; revenue: number }[];
}