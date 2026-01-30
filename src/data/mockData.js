export const dashboardStats = {
  totalProducts: 48,
  todaySales: 12450,
  monthlyRevenue: 238000,
  lowStock: 6,
};

export const salesData = [
  { day: "Mon", sales: 12000 },
  { day: "Tue", sales: 9000 },
  { day: "Wed", sales: 15000 },
  { day: "Thu", sales: 8000 },
  { day: "Fri", sales: 17000 },
  { day: "Sat", sales: 14000 },
  { day: "Sun", sales: 11000 },
];


export const productsData = [
  {
    id: 1,
    name: "Paracetamol",
    sku: "MED001",
    price: 20,
    stock: 120,
    minStock: 30,
  },
  {
    id: 2,
    name: "Vitamin C",
    sku: "MED002",
    price: 150,
    stock: 18,
    minStock: 25,
  },
  {
    id: 3,
    name: "Face Mask",
    sku: "ACC101",
    price: 10,
    stock: 300,
    minStock: 50,
  },
];


export const customersData = [
  {
    id: 1,
    name: "Rahul Sharma",
    phone: "9876543210",
    gst: "32ABCDE1234F1Z5",
    totalPurchases: 24500,
  },
  {
    id: 2,
    name: "Anita Traders",
    phone: "9123456780",
    gst: "32FGHIJ5678K2Z9",
    totalPurchases: 78000,
  },
];



export const invoicesData = [
  {
    id: "INV001",
    customer: "Rahul Sharma",
    date: "2026-01-20",
    total: 2450,
    status: "Paid",
  },
  {
    id: "INV002",
    customer: "Anita Traders",
    date: "2026-01-21",
    total: 7800,
    status: "Unpaid",
  },
];
