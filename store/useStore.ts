import { create } from 'zustand';
import {
  Order,
  OrderStatus,
  MenuItem,
  InventoryItem,
  Employee,
  DailySales,
  Analytics,
  OrderItem,
  PaymentMethod,
} from '@/types';

interface StoreState {
  // Orders
  orders: Order[];
  activeOrder: Order | null;
  cartItems: OrderItem[];
  
  // Menu
  menuItems: MenuItem[];
  
  // Inventory
  inventoryItems: InventoryItem[];
  
  // Employees
  employees: Employee[];
  
  // Analytics
  dailySales: DailySales[];
  analytics: Analytics | null;
  
  // Actions - Orders
  addToCart: (item: MenuItem, quantity: number, customizations?: string[]) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  createOrder: (paymentMethod: PaymentMethod, customerName?: string, notes?: string) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  setActiveOrder: (order: Order | null) => void;
  
  // Actions - Inventory
  addInventoryItem: (item: Omit<InventoryItem, 'id' | 'lastRestocked'>) => void;
  updateInventoryItem: (id: string, data: Partial<InventoryItem>) => void;
  updateStock: (id: string, quantity: number) => void;
  
  // Actions - Analytics
  fetchAnalytics: () => Promise<void>;
  
  // Loading states
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

// Mock Menu Items
const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Espresso',
    description: 'Rich and bold single shot of pure coffee essence',
    price: 3.50,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400',
    available: true,
    prepTime: 2,
  },
  {
    id: '2',
    name: 'Cappuccino',
    description: 'Perfect balance of espresso, steamed milk, and foam',
    price: 4.50,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
    available: true,
    prepTime: 4,
  },
  {
    id: '3',
    name: 'Caramel Latte',
    description: 'Smooth espresso with steamed milk and caramel drizzle',
    price: 5.50,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400',
    available: true,
    prepTime: 5,
  },
  {
    id: '4',
    name: 'Matcha Latte',
    description: 'Ceremonial grade matcha whisked with creamy oat milk',
    price: 5.00,
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400',
    available: true,
    prepTime: 4,
  },
  {
    id: '5',
    name: 'Croissant',
    description: 'Buttery, flaky French pastry baked fresh daily',
    price: 3.50,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
    available: true,
    prepTime: 1,
  },
  {
    id: '6',
    name: 'Avocado Toast',
    description: 'Smashed avocado on artisan sourdough with everything seasoning',
    price: 8.50,
    category: 'sandwich',
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400',
    available: true,
    prepTime: 6,
  },
  {
    id: '7',
    name: 'Chocolate Brownie',
    description: 'Rich, fudgy brownie with a crackly top',
    price: 4.00,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400',
    available: true,
    prepTime: 1,
  },
  {
    id: '8',
    name: 'Cold Brew',
    description: '20-hour steeped cold brew with smooth, chocolatey notes',
    price: 4.50,
    category: 'beverage',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400',
    available: true,
    prepTime: 1,
  },
];

// Mock Orders
const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: '#1247',
    items: [
      {
        id: '1-1',
        menuItemId: '2',
        menuItem: mockMenuItems[1],
        quantity: 2,
        customizations: ['Extra hot', 'Oat milk'],
        price: 9.00,
      },
      {
        id: '1-2',
        menuItemId: '5',
        menuItem: mockMenuItems[4],
        quantity: 1,
        customizations: [],
        price: 3.50,
      },
    ],
    status: 'preparing',
    subtotal: 12.50,
    tax: 1.00,
    total: 13.50,
    paymentMethod: 'card',
    createdBy: '1',
    createdAt: new Date(Date.now() - 10 * 60000),
    customerName: 'Emily Chen',
  },
  {
    id: '2',
    orderNumber: '#1248',
    items: [
      {
        id: '2-1',
        menuItemId: '3',
        menuItem: mockMenuItems[2],
        quantity: 1,
        customizations: ['Iced', 'Extra caramel'],
        price: 5.50,
      },
    ],
    status: 'pending',
    subtotal: 5.50,
    tax: 0.44,
    total: 5.94,
    paymentMethod: 'cash',
    createdBy: '1',
    createdAt: new Date(Date.now() - 2 * 60000),
    customerName: 'Michael Ross',
  },
  {
    id: '3',
    orderNumber: '#1246',
    items: [
      {
        id: '3-1',
        menuItemId: '8',
        menuItem: mockMenuItems[7],
        quantity: 3,
        customizations: [],
        price: 13.50,
      },
      {
        id: '3-2',
        menuItemId: '6',
        menuItem: mockMenuItems[5],
        quantity: 2,
        customizations: ['Add bacon'],
        price: 17.00,
      },
    ],
    status: 'ready',
    subtotal: 30.50,
    tax: 2.44,
    total: 32.94,
    paymentMethod: 'mobile',
    createdBy: '1',
    createdAt: new Date(Date.now() - 25 * 60000),
    customerName: 'Jessica Wang',
  },
  {
    id: '4',
    orderNumber: '#1245',
    items: [
      {
        id: '4-1',
        menuItemId: '1',
        menuItem: mockMenuItems[0],
        quantity: 1,
        customizations: ['Double shot'],
        price: 3.50,
      },
    ],
    status: 'completed',
    subtotal: 3.50,
    tax: 0.28,
    total: 3.78,
    paymentMethod: 'card',
    createdBy: '1',
    createdAt: new Date(Date.now() - 45 * 60000),
    completedAt: new Date(Date.now() - 40 * 60000),
    customerName: 'David Kim',
  },
];

// Mock Inventory
const mockInventory: InventoryItem[] = [
  {
    id: '1',
    name: 'Ethiopian Yirgacheffe Beans',
    category: 'beans',
    quantity: 8,
    unit: 'kg',
    reorderLevel: 10,
    costPrice: 28.50,
    supplier: 'Blue Mountain Imports',
    lastRestocked: new Date(Date.now() - 7 * 24 * 60 * 60000),
  },
  {
    id: '2',
    name: 'Colombian Supremo Beans',
    category: 'beans',
    quantity: 15,
    unit: 'kg',
    reorderLevel: 10,
    costPrice: 22.00,
    supplier: 'Blue Mountain Imports',
    lastRestocked: new Date(Date.now() - 3 * 24 * 60 * 60000),
  },
  {
    id: '3',
    name: 'Whole Milk',
    category: 'dairy',
    quantity: 24,
    unit: 'liters',
    reorderLevel: 20,
    costPrice: 3.50,
    supplier: 'Local Dairy Co.',
    lastRestocked: new Date(Date.now() - 1 * 24 * 60 * 60000),
  },
  {
    id: '4',
    name: 'Oat Milk',
    category: 'dairy',
    quantity: 12,
    unit: 'liters',
    reorderLevel: 15,
    costPrice: 4.50,
    supplier: 'Oatly Wholesale',
    lastRestocked: new Date(Date.now() - 2 * 24 * 60 * 60000),
  },
  {
    id: '5',
    name: 'Vanilla Syrup',
    category: 'syrup',
    quantity: 6,
    unit: 'bottles',
    reorderLevel: 5,
    costPrice: 12.00,
    supplier: 'Monin USA',
    lastRestocked: new Date(Date.now() - 14 * 24 * 60 * 60000),
  },
  {
    id: '6',
    name: 'Caramel Syrup',
    category: 'syrup',
    quantity: 3,
    unit: 'bottles',
    reorderLevel: 5,
    costPrice: 12.00,
    supplier: 'Monin USA',
    lastRestocked: new Date(Date.now() - 14 * 24 * 60 * 60000),
  },
  {
    id: '7',
    name: '12oz Paper Cups',
    category: 'cups',
    quantity: 450,
    unit: 'pieces',
    reorderLevel: 500,
    costPrice: 0.15,
    supplier: 'EcoPack Solutions',
    lastRestocked: new Date(Date.now() - 5 * 24 * 60 * 60000),
  },
  {
    id: '8',
    name: 'Croissants (Frozen)',
    category: 'food',
    quantity: 36,
    unit: 'pieces',
    reorderLevel: 24,
    costPrice: 1.80,
    supplier: 'French Bakery Supply',
    lastRestocked: new Date(Date.now() - 2 * 24 * 60 * 60000),
  },
];

// Mock Employees
const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    email: 'sarah@brewmaster.com',
    phone: '+1 555-0123',
    role: 'owner',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    hireDate: new Date('2023-01-15'),
    active: true,
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    email: 'marcus@brewmaster.com',
    phone: '+1 555-0124',
    role: 'manager',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    hireDate: new Date('2023-03-20'),
    active: true,
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    email: 'emma@brewmaster.com',
    phone: '+1 555-0125',
    role: 'barista',
    avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
    hireDate: new Date('2023-06-10'),
    active: true,
  },
  {
    id: '4',
    name: 'Tyler Kim',
    email: 'tyler@brewmaster.com',
    phone: '+1 555-0126',
    role: 'barista',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    hireDate: new Date('2023-08-01'),
    active: true,
  },
  {
    id: '5',
    name: 'Nina Patel',
    email: 'nina@brewmaster.com',
    phone: '+1 555-0127',
    role: 'cashier',
    avatar: 'https://randomuser.me/api/portraits/women/52.jpg',
    hireDate: new Date('2023-09-15'),
    active: true,
  },
];

// Mock Analytics
const mockAnalytics: Analytics = {
  todayRevenue: 1847.50,
  todayOrders: 89,
  weekRevenue: 12456.80,
  weekOrders: 623,
  monthRevenue: 48234.50,
  monthOrders: 2456,
  topItems: [
    { item: mockMenuItems[1], count: 156 },
    { item: mockMenuItems[2], count: 134 },
    { item: mockMenuItems[7], count: 98 },
    { item: mockMenuItems[3], count: 87 },
    { item: mockMenuItems[4], count: 76 },
  ],
  revenueByHour: [
    { hour: 7, revenue: 234.50 },
    { hour: 8, revenue: 456.80 },
    { hour: 9, revenue: 523.20 },
    { hour: 10, revenue: 389.40 },
    { hour: 11, revenue: 298.60 },
    { hour: 12, revenue: 567.80 },
    { hour: 13, revenue: 445.30 },
    { hour: 14, revenue: 312.40 },
    { hour: 15, revenue: 278.90 },
    { hour: 16, revenue: 345.60 },
    { hour: 17, revenue: 423.70 },
    { hour: 18, revenue: 289.50 },
  ],
};

// Mock Daily Sales
const mockDailySales: DailySales[] = Array.from({ length: 7 }, (_, i) => ({
  id: `day-${i}`,
  date: new Date(Date.now() - i * 24 * 60 * 60000),
  totalRevenue: 1500 + Math.random() * 500,
  totalOrders: 70 + Math.floor(Math.random() * 30),
  paymentBreakdown: {
    cash: 300 + Math.random() * 200,
    card: 800 + Math.random() * 300,
    mobile: 400 + Math.random() * 150,
  },
}));

export const useStore = create<StoreState>((set, get) => ({
  // Initial State
  orders: mockOrders,
  activeOrder: null,
  cartItems: [],
  menuItems: mockMenuItems,
  inventoryItems: mockInventory,
  employees: mockEmployees,
  dailySales: mockDailySales,
  analytics: mockAnalytics,
  isLoading: false,

  // Cart Actions
  addToCart: (item: MenuItem, quantity: number, customizations: string[] = []) => {
    set((state) => {
      const existingItem = state.cartItems.find(
        (ci) => ci.menuItemId === item.id && 
        JSON.stringify(ci.customizations) === JSON.stringify(customizations)
      );

      if (existingItem) {
        return {
          cartItems: state.cartItems.map((ci) =>
            ci.id === existingItem.id
              ? { ...ci, quantity: ci.quantity + quantity, price: (ci.quantity + quantity) * item.price }
              : ci
          ),
        };
      }

      const newCartItem: OrderItem = {
        id: `cart-${Date.now()}`,
        menuItemId: item.id,
        menuItem: item,
        quantity,
        customizations,
        price: quantity * item.price,
      };

      return { cartItems: [...state.cartItems, newCartItem] };
    });
  },

  removeFromCart: (itemId: string) => {
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.id !== itemId),
    }));
  },

  updateCartQuantity: (itemId: string, quantity: number) => {
    set((state) => ({
      cartItems: state.cartItems.map((item) =>
        item.id === itemId
          ? { ...item, quantity, price: quantity * item.menuItem.price }
          : item
      ),
    }));
  },

  clearCart: () => set({ cartItems: [] }),

  createOrder: (paymentMethod: PaymentMethod, customerName?: string, notes?: string) => {
    const state = get();
    const subtotal = state.cartItems.reduce((sum, item) => sum + item.price, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    const newOrder: Order = {
      id: `order-${Date.now()}`,
      orderNumber: `#${1249 + state.orders.length}`,
      items: [...state.cartItems],
      status: 'pending',
      subtotal,
      tax,
      total,
      paymentMethod,
      createdBy: '1',
      createdAt: new Date(),
      customerName,
      notes,
    };

    set((state) => ({
      orders: [newOrder, ...state.orders],
      cartItems: [],
    }));

    return newOrder;
  },

  updateOrderStatus: (orderId: string, status: OrderStatus) => {
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status,
              completedAt: status === 'completed' ? new Date() : order.completedAt,
            }
          : order
      ),
    }));
  },

  setActiveOrder: (order: Order | null) => set({ activeOrder: order }),

  // Inventory Actions
  addInventoryItem: (item: Omit<InventoryItem, 'id' | 'lastRestocked'>) => {
    const newItem: InventoryItem = {
      ...item,
      id: `inv-${Date.now()}`,
      lastRestocked: new Date(),
    };

    set((state) => ({
      inventoryItems: [...state.inventoryItems, newItem],
    }));
  },

  updateInventoryItem: (id: string, data: Partial<InventoryItem>) => {
    set((state) => ({
      inventoryItems: state.inventoryItems.map((item) =>
        item.id === id ? { ...item, ...data } : item
      ),
    }));
  },

  updateStock: (id: string, quantity: number) => {
    set((state) => ({
      inventoryItems: state.inventoryItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + quantity, lastRestocked: new Date() }
          : item
      ),
    }));
  },

  // Analytics
  fetchAnalytics: async () => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1000));
    set({ analytics: mockAnalytics, isLoading: false });
  },

  // Loading
  setLoading: (loading: boolean) => set({ isLoading: loading }),
}));