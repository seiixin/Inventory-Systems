export const inventoryItems = [
  { id: 1, name: 'Beef Patty',     category: 'Meat',       unit: 'kg',  qty: 48,  reorder: 20, unitCost: 320, supplier: 'Golden Farms',    status: 'In Stock',    expiry: '2026-06-25' },
  { id: 2, name: 'Burger Buns',    category: 'Bakery',     unit: 'pcs', qty: 180, reorder: 80, unitCost: 12,  supplier: 'BakeCraft',        status: 'In Stock',    expiry: '2026-06-22' },
  { id: 3, name: 'Lettuce',        category: 'Produce',    unit: 'kg',  qty: 12,  reorder: 15, unitCost: 85,  supplier: 'FreshGro',         status: 'Low Stock',   expiry: '2026-06-20' },
  { id: 4, name: 'Tomatoes',       category: 'Produce',    unit: 'kg',  qty: 9,   reorder: 10, unitCost: 75,  supplier: 'FreshGro',         status: 'Low Stock',   expiry: '2026-06-20' },
  { id: 5, name: 'Cheddar Cheese', category: 'Dairy',      unit: 'kg',  qty: 22,  reorder: 10, unitCost: 460, supplier: 'Dairy Best',       status: 'In Stock',    expiry: '2026-07-10' },
  { id: 6, name: 'Ketchup',        category: 'Condiments', unit: 'L',   qty: 35,  reorder: 15, unitCost: 95,  supplier: 'SpiceWorld',       status: 'In Stock',    expiry: '2026-12-01' },
  { id: 7, name: 'Mayonnaise',     category: 'Condiments', unit: 'L',   qty: 28,  reorder: 12, unitCost: 120, supplier: 'SpiceWorld',       status: 'In Stock',    expiry: '2026-11-15' },
  { id: 8, name: 'Frying Oil',     category: 'Oils',       unit: 'L',   qty: 3,   reorder: 10, unitCost: 180, supplier: 'PureCook',         status: 'Critical',    expiry: '2026-09-30' },
  { id: 9, name: 'Pickle Slices',  category: 'Condiments', unit: 'kg',  qty: 14,  reorder: 6,  unitCost: 210, supplier: 'SpiceWorld',       status: 'In Stock',    expiry: '2026-10-20' },
  { id: 10,name: 'Potato (Fries)', category: 'Produce',    unit: 'kg',  qty: 0,   reorder: 30, unitCost: 65,  supplier: 'FreshGro',         status: 'Out of Stock',expiry: '2026-06-21' },
  { id: 11,name: 'Chicken Breast', category: 'Meat',       unit: 'kg',  qty: 36,  reorder: 20, unitCost: 280, supplier: 'Golden Farms',    status: 'In Stock',    expiry: '2026-06-24' },
  { id: 12,name: 'Sesame Seeds',   category: 'Bakery',     unit: 'kg',  qty: 8,   reorder: 3,  unitCost: 350, supplier: 'BakeCraft',        status: 'In Stock',    expiry: '2027-01-01' },
]

export const suppliers = [
  { id: 1, name: 'Golden Farms',  contact: '0917-123-4567', email: 'orders@goldenfarms.ph',   category: 'Meat',       rating: 5, status: 'Active' },
  { id: 2, name: 'BakeCraft',     contact: '0918-234-5678', email: 'supply@bakecraft.ph',      category: 'Bakery',     rating: 4, status: 'Active' },
  { id: 3, name: 'FreshGro',      contact: '0919-345-6789', email: 'freshgro@produce.ph',      category: 'Produce',    rating: 4, status: 'Active' },
  { id: 4, name: 'Dairy Best',    contact: '0920-456-7890', email: 'sales@dairybest.ph',       category: 'Dairy',      rating: 5, status: 'Active' },
  { id: 5, name: 'SpiceWorld',    contact: '0921-567-8901', email: 'spiceworld@condiments.ph', category: 'Condiments', rating: 3, status: 'Active' },
  { id: 6, name: 'PureCook',      contact: '0922-678-9012', email: 'orders@purecook.ph',       category: 'Oils',       rating: 4, status: 'Inactive' },
]

export const purchaseOrders = [
  { id: 'PO-20221', supplier: 'Golden Farms',  item: 'Beef Patty',     qty: 50,  total: 16000, date: '2026-06-15', status: 'Delivered' },
  { id: 'PO-20722', supplier: 'FreshGro',      item: 'Lettuce',        qty: 30,  total: 2550,  date: '2026-06-17', status: 'Pending'   },
  { id: 'PO-20297', supplier: 'PureCook',      item: 'Frying Oil',     qty: 20,  total: 3600,  date: '2026-06-18', status: 'Pending'   },
  { id: 'PO-20301', supplier: 'BakeCraft',     item: 'Burger Buns',    qty: 200, total: 2400,  date: '2026-06-12', status: 'Delivered' },
  { id: 'PO-20188', supplier: 'Dairy Best',    item: 'Cheddar Cheese', qty: 15,  total: 6900,  date: '2026-06-10', status: 'Delivered' },
  { id: 'PO-20400', supplier: 'SpiceWorld',    item: 'Ketchup',        qty: 20,  total: 1900,  date: '2026-06-19', status: 'Shipped'   },
]

export const wasteLog = [
  { id: 1, item: 'Beef Patty',     qty: 2,  unit: 'kg',  reason: 'Expired — Kitchen',    date: '2026-06-17', loggedBy: 'Staff A' },
  { id: 2, item: 'Burger Buns',    qty: 15, unit: 'pcs', reason: 'Expired — Store',       date: '2026-06-16', loggedBy: 'Staff B' },
  { id: 3, item: 'Lettuce',        qty: 3,  unit: 'kg',  reason: 'Spoiled — Delivery',    date: '2026-06-15', loggedBy: 'Staff A' },
  { id: 4, item: 'Frying Oil',     qty: 5,  unit: 'L',   reason: 'Quality Degraded',      date: '2026-06-14', loggedBy: 'Admin'   },
  { id: 5, item: 'Tomatoes',       qty: 4,  unit: 'kg',  reason: 'Expired — Store',       date: '2026-06-13', loggedBy: 'Staff C' },
  { id: 6, item: 'Cheddar Cheese', qty: 1,  unit: 'kg',  reason: 'Expired — Kitchen',    date: '2026-06-12', loggedBy: 'Staff B' },
  { id: 7, item: 'Pickle Slices',  qty: 2,  unit: 'kg',  reason: 'Expired — Store',       date: '2026-06-11', loggedBy: 'Staff A' },
]

export const depletionTrends = [
  { month: 'Jan', beef: 40, buns: 90, potatoes: 60 },
  { month: 'Feb', beef: 55, buns: 110, potatoes: 45 },
  { month: 'Mar', beef: 48, buns: 95, potatoes: 80 },
  { month: 'Apr', beef: 70, buns: 130, potatoes: 55 },
  { month: 'May', beef: 60, buns: 115, potatoes: 35 },
  { month: 'Jun', beef: 85, buns: 160, potatoes: 90 },
  { month: 'Jul', beef: 72, buns: 140, potatoes: 75 },
  { month: 'Aug', beef: 90, buns: 175, potatoes: 100 },
]

export const alerts = [
  { id: 1, type: 'critical', message: 'Frying Oil is critically low (3L remaining)',        time: '2 min ago' },
  { id: 2, type: 'warning',  message: 'Lettuce stock below reorder level',                  time: '15 min ago' },
  { id: 3, type: 'warning',  message: 'Tomatoes stock below reorder level',                 time: '15 min ago' },
  { id: 4, type: 'info',     message: 'PO-20722 is pending delivery confirmation',          time: '1 hr ago' },
  { id: 5, type: 'info',     message: 'Potato (Fries) is out of stock — reorder required',  time: '2 hrs ago' },
]

export const categories = ['All', 'Meat', 'Bakery', 'Produce', 'Dairy', 'Condiments', 'Oils']
